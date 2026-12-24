#!/usr/bin/env python3
"""Run HumanEvalSweep on loopback. Python 3.10+, standard library only."""
import argparse
import concurrent.futures
import contextlib
import http.client
import json
import mimetypes
from pathlib import Path
import queue
import socket
import threading
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.error import HTTPError
from urllib.parse import urlsplit
from urllib.request import Request, urlopen
import uuid
import webbrowser

SITE = "https://llm.ciru.ai"
PAGE = "/research/humanevalsweep/"
MAX_REPLY = 16 * 1024 * 1024


class Batch:
    def __init__(self):
        self.cancelled = threading.Event()
        self.connections = set()
        self.lock = threading.Lock()

    def cancel(self):
        self.cancelled.set()
        with self.lock:
            for conn in self.connections:
                if conn.sock:
                    with contextlib.suppress(OSError):
                        conn.sock.shutdown(socket.SHUT_RDWR)


class Launcher(BaseHTTPRequestHandler):
    def log_message(self, fmt, *args):
        pass

    def json_reply(self, code, data):
        body = json.dumps(data, separators=(",", ":")).encode()
        self.send_response(code)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def local(self, write=False):
        port = self.server.server_port
        if self.headers.get("Host") not in {f"127.0.0.1:{port}", f"localhost:{port}"}:
            self.send_error(403)
            return False
        if write and (self.headers.get("Origin") not in {f"http://127.0.0.1:{port}", f"http://localhost:{port}"}
                      or self.headers.get("X-HumanEvalSweep") != "1"):
            self.send_error(403)
            return False
        return True

    def fetch_site(self, method="GET", body=None):
        headers = {"User-Agent": "HumanEvalSweep-Launcher/1"}
        if method == "PUT":
            headers["Authorization"] = self.headers.get("Authorization", "")
            headers["Content-Type"] = "application/json"
        try:
            response = urlopen(Request(SITE + self.path, data=body, method=method, headers=headers), timeout=25)
        except HTTPError as exc:
            response = exc
        except OSError:
            return self.json_reply(502, {"error": "Could not reach the Ciru site."})
        with response:
            self.send_response(response.status)
            self.send_header("Content-Type", response.headers.get_content_type())
            self.send_header("Cache-Control", "no-store" if "/api/" in self.path else "private, max-age=300")
            self.end_headers()
            while chunk := response.read(65536):
                self.wfile.write(chunk)

    def do_GET(self):
        if not self.local():
            return
        path = urlsplit(self.path).path
        if path == "/__sweep/config":
            return self.json_reply(200, {"upstream": self.server.upstreams[0], "upstreams": self.server.upstreams, "preset": self.server.args.preset,
                                         "slots": self.server.args.slots})
        if path == "/":
            self.send_response(302)
            self.send_header("Location", PAGE)
            self.end_headers()
            return
        if path == "/api/humanevalsweep":
            return self.fetch_site()
        if path.startswith("//") or not path.startswith(("/research/", "/assets/")) or ".." in path:
            return self.send_error(404)
        if self.server.args.site_dir:
            root = Path(self.server.args.site_dir).resolve()
            local = (root / path.lstrip("/") / ("index.html" if path.endswith("/") else "")).resolve()
            if not local.is_relative_to(root) or not local.is_file():
                return self.send_error(404)
            self.send_response(200)
            self.send_header("Content-Type", mimetypes.guess_type(local.name)[0] or "application/octet-stream")
            self.send_header("Content-Length", str(local.stat().st_size))
            self.end_headers()
            with local.open("rb") as source:
                while chunk := source.read(65536):
                    self.wfile.write(chunk)
            return
        return self.fetch_site()

    def read_body(self, limit):
        n = int(self.headers.get("Content-Length", 0))
        if n < 1 or n > limit:
            raise ValueError("Unexpected request size.")
        return self.rfile.read(n)

    def do_PUT(self):
        if not self.local(write=True):
            return
        if urlsplit(self.path).path != "/api/humanevalsweep":
            return self.send_error(404)
        try:
            body = self.read_body(80000)
        except ValueError:
            return self.send_error(400)
        return self.fetch_site("PUT", body)

    def do_POST(self):
        if not self.local(write=True):
            return
        route = urlsplit(self.path).path
        if route not in {"/__sweep/batch", "/__sweep/cancel"}:
            return self.send_error(404)
        try:
            data = json.loads(self.read_body(4 * 1024 * 1024))
            job = str(uuid.UUID(data["id"]))
            if route == "/__sweep/cancel":
                with self.server.jobs_lock:
                    batch = self.server.jobs.get(job)
                if batch:
                    batch.cancel()
                return self.json_reply(200, {"cancelled": bool(batch)})
            requests = data["requests"]
            slots = data["slots"]
            mode = data["mode"]
            if (data["baseUrl"].rstrip("/") not in self.server.upstreams or mode not in {"chat", "completion"}
                or not isinstance(slots, int) or not 1 <= slots <= 164 or not isinstance(requests, list)
                or not 1 <= len(requests) <= 164 or not all(isinstance(req, dict) for req in requests)):
                raise ValueError("Invalid batch.")
            key = data.get("apiKey") or ""
            if not isinstance(key,str) or "\n" in key or "\r" in key:
                raise ValueError("Invalid key.")
        except (KeyError, TypeError, ValueError):
            return self.json_reply(400, {"error": "Invalid sweep configuration."})
        batch = Batch()
        with self.server.jobs_lock:
            if job in self.server.jobs:
                return self.send_error(409)
            self.server.jobs[job] = batch
        try:
            self.send_response(200)
            self.send_header("Content-Type", "application/x-ndjson")
            self.send_header("Cache-Control", "no-store")
            self.end_headers()
            self.stream_batch(batch, requests, slots, mode, key, data["baseUrl"])
        finally:
            batch.cancel()
            with self.server.jobs_lock:
                self.server.jobs.pop(job, None)

    def stream_batch(self, batch, requests, slots, mode, key, base_url):
        upstream = urlsplit(base_url)
        conn_type = http.client.HTTPSConnection if upstream.scheme == "https" else http.client.HTTPConnection
        path = upstream.path.rstrip("/") + ("/chat/completions" if mode == "chat" else "/completions")
        headers = {"Content-Type": "application/json", "Accept-Encoding": "identity"}
        if key:
            headers["Authorization"] = "Bearer " + key
        events = queue.Queue()
        jobs = queue.Queue()
        for i, req in enumerate(requests):
            jobs.put((i, req))

        def slot():
            conn = conn_type(upstream.hostname, upstream.port, timeout=900)
            with batch.lock:
                batch.connections.add(conn)
            try:
                while not batch.cancelled.is_set():
                    try:
                        index, req = jobs.get_nowait()
                    except queue.Empty:
                        break
                    events.put({"kind": "start", "index": index})
                    try:
                        conn.request("POST", path, json.dumps(req).encode(), headers)
                        response = conn.getresponse()
                        if response.status != 200:
                            raise ValueError(f"Model endpoint returned HTTP {response.status}. Check the endpoint, sampler and credentials.")
                        body = response.read(MAX_REPLY + 1)
                        if len(body) > MAX_REPLY:
                            raise ValueError("The model response exceeded the local response limit.")
                        events.put({"kind": "answer", "index": index, "response": json.loads(body)})
                    except (OSError, ValueError, http.client.HTTPException) as exc:
                        events.put({"kind": "error", "index": index, "message": str(exc)[:240]})
                        batch.cancel()
            finally:
                with batch.lock:
                    batch.connections.discard(conn)
                conn.close()
                events.put(None)

        count = min(slots, len(requests))
        with concurrent.futures.ThreadPoolExecutor(max_workers=count) as pool:
            for _ in range(count):
                pool.submit(slot)
            try:
                ended = 0
                while ended < count:
                    try:
                        event = events.get(timeout=1)
                    except queue.Empty:
                        self.wfile.write(b"\n")
                        self.wfile.flush()
                        continue
                    if event is None:
                        ended += 1
                    else:
                        self.wfile.write(json.dumps(event, separators=(",", ":")).encode() + b"\n")
                        self.wfile.flush()
            except (BrokenPipeError, ConnectionResetError):
                batch.cancel()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--upstream", action="append", help="Allow this model API base URL. Repeat for each server racing through this launcher.")
    parser.add_argument("--port", type=int, default=8743, help="Loopback web console port")
    parser.add_argument("--slots", type=int, choices=range(1,165), metavar="1-164")
    parser.add_argument("--preset", choices=["blackwell", "mistral-5-flash"])
    parser.add_argument("--site-dir", help="Use local static assets from a benchmark-site checkout")
    parser.add_argument("--no-browser", action="store_true")
    args = parser.parse_args()
    upstreams = [u.rstrip("/") for u in (args.upstream or ["http://127.0.0.1:18753/v1"])]
    for url in upstreams:
        target = urlsplit(url)
        if target.scheme not in ("http", "https") or not target.hostname or target.username or target.password or target.query or target.fragment:
            parser.error("Choose an HTTP(S) upstream without embedded credentials, query or fragment.")
    with ThreadingHTTPServer(("127.0.0.1", args.port), Launcher) as srv:
        srv.args, srv.jobs, srv.jobs_lock, srv.upstreams = args, {}, threading.Lock(), upstreams
        url = f"http://127.0.0.1:{srv.server_port}{PAGE}"
        print("HumanEvalSweep  " + url, flush=True)
        if not args.no_browser:
            threading.Timer(0.2, webbrowser.open, args=[url]).start()
        try:
            srv.serve_forever()
        except KeyboardInterrupt:
            pass
        finally:
            with srv.jobs_lock:
                for batch in srv.jobs.values():
                    batch.cancel()


if __name__ == "__main__":
    main()
