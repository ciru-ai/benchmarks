#!/usr/bin/env python3
"""Compare a HumanEvalSweep run with a published one. Python 3.10+, standard library only."""
import argparse
import json
from pathlib import Path

REFERENCE = Path(__file__).resolve().parent / "results" / "mistral-5-flash-crown-v7-run.json"


def load(path):
    run = json.loads(Path(path).read_text(encoding="utf-8"))
    if run.get("benchmark") != "HumanEvalSweep" or not run.get("racers"):
        raise SystemExit(f"{path} is not a full HumanEvalSweep run. Use Export after a sweep, or run.mjs.")
    return run


def settings(run, lane):
    config = run["racers"][lane]["config"]
    return {"dataset revision": run["revision"], "API mode": config["mode"], "concurrent requests": config["slots"],
            "temperature": config["temperature"], "max output tokens": config.get("maxTokens"), **config["extra"]}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("run", help="your exported run")
    parser.add_argument("--reference", default=REFERENCE, help="run to compare with (default: Mistral 5 Flash CROWN v7)")
    parser.add_argument("--racer", type=int, default=1, help="which racer in your run, counted from 1")
    args = parser.parse_args()
    mine, ref = load(args.run), load(args.reference)
    lane = args.racer - 1
    if not 0 <= lane < len(mine["racers"]):
        parser.error("That racer is not in the run.")
    a, b = mine["snapshot"]["racers"][lane], ref["snapshot"]["racers"][0]
    speed = lambda r: f"{r['avgTps']:.2f}" if r.get("avgTps") else "not reported"
    rows = [("", "Yours", "Reference"), ("Name", a["name"], b["name"]), ("Status", a["status"], b["status"]),
            ("Passed", f"{a['passed']}/164", f"{b['passed']}/164"), ("Errors", a["errors"], b["errors"]),
            ("Time (s)", f"{a['elapsedMs'] / 1000:.1f}", f"{b['elapsedMs'] / 1000:.1f}"),
            ("Output tokens", a["tokens"], b["tokens"]), ("Average tok/s", speed(a), speed(b))]
    widths = [max(len(str(row[i])) for row in rows) for i in range(3)]
    for row in rows:
        print("  ".join(str(cell).ljust(width) for cell, width in zip(row, widths)).rstrip())
    x, y = settings(mine, lane), settings(ref, 0)
    changed = [key for key in dict.fromkeys([*y, *x]) if x.get(key) != y.get(key)]
    print("\nSettings: " + ("same as the reference" if not changed else "DIFFERENT, so this is not a like-for-like comparison"))
    for key in changed:
        print(f"  {key}: yours {x.get(key)}, reference {y.get(key)}")
    missed = [f"HumanEval/{i}" for i, state in enumerate(a["states"]) if state != "p"]
    print("Tasks you did not pass: " + (", ".join(missed) or "none"))
    if a["status"] != "completed":
        raise SystemExit("Your sweep did not finish, so its score is not final.")


if __name__ == "__main__":
    main()
