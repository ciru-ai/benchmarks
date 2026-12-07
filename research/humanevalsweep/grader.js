// Preflight downloads and compiles the interpreter once. Workers share this
// immutable module. Every grade instantiates a new CPython process image.
const RUNTIME_SHA256 = '85f4c9e49aad98addf2d6a66ef758e380efb8d33041818db1717c779e6233566';
const EXECUTION_MS = 3000;
const WORKER_START_MS = 45000;
const MAX_ANSWER_CHARS = 128 * 1024;

let prepared;
let compiled;

async function loadRuntime() {
  const url = new URL('./vendor/cpython-3.12.0.wasm', import.meta.url);
  const response = await fetch(url, {
    integrity: 'sha256-' + btoa(String.fromCharCode(...RUNTIME_SHA256.match(/../g).map(pair => parseInt(pair, 16)))),
    signal: AbortSignal.timeout(120000)
  });
  if (!response.ok) throw new Error('Python runtime download failed (HTTP ' + response.status + ')');
  return WebAssembly.compile(await response.arrayBuffer());
}

function abortError(signal) {
  return signal.reason || new DOMException('Grading cancelled', 'AbortError');
}

function waitFor(promise, signal) {
  if (!signal) return promise;
  if (signal.aborted) return Promise.reject(abortError(signal));
  return new Promise((resolve, reject) => {
    const abort = () => reject(abortError(signal));
    signal.addEventListener('abort', abort, { once: true });
    promise.then(resolve, reject).finally(() => signal.removeEventListener('abort', abort));
  });
}

class GraderPool {
  constructor(module) {
    this.module = module;
    this.slots = new Set();
    this.queue = [];
    this.failure = null;
  }

  async start() {
    const memory = navigator.deviceMemory || 4;
    const size = Math.min(4, Math.max(1, (navigator.hardwareConcurrency || 2) - 1),
      memory <= 2 ? 1 : memory <= 4 ? 2 : 4);
    try {
      await Promise.all(Array.from({ length: size }, () => this.addWorker()));
      return this;
    } catch (error) {
      this.fail(error);
      throw error;
    }
  }

  addWorker() {
    if (this.failure) return Promise.reject(this.failure);
    return new Promise((resolve, reject) => {
      const worker = new Worker(new URL('./grader-worker.js', import.meta.url), { type: 'module' });
      const slot = { worker, ready: false, job: null, rejectStart: reject };
      this.slots.add(slot);
      const error = reason => this.fail(reason);
      slot.timer = setTimeout(() => error(new Error('Python grader worker failed to start')), WORKER_START_MS);
      worker.onerror = event => error(new Error(event.message || 'Python grader worker failed'));
      worker.onmessageerror = () => error(new Error('Python grader worker message could not be read'));
      worker.onmessage = ({ data }) => {
        if (data.type === 'ready' && !slot.ready) {
          clearTimeout(slot.timer);
          slot.ready = true;
          slot.rejectStart = null;
          resolve();
          this.dispatch();
        } else if (data.type === 'running' && slot.job) {
          clearTimeout(slot.timer);
          slot.timer = setTimeout(() => this.replace(slot, { passed: false, detail: 'Timed out after 3 s' }), EXECUTION_MS);
        } else if (data.type === 'result' && slot.job) {
          clearTimeout(slot.timer);
          slot.job.resolve(data.result);
          slot.job = null;
          this.dispatch();
        } else {
          error(new Error(data.detail || 'Unexpected Python grader message'));
        }
      };
      try {
        worker.postMessage({ type: 'init', module: this.module });
      } catch (reason) {
        error(reason);
      }
    });
  }

  remove(slot) {
    clearTimeout(slot.timer);
    slot.worker.onmessage = null;
    slot.worker.onerror = null;
    slot.worker.onmessageerror = null;
    slot.worker.terminate();
    this.slots.delete(slot);
  }

  replace(slot, result) {
    this.remove(slot);
    if (result) slot.job.resolve(result);
    slot.job = null;
    this.addWorker().catch(error => this.fail(error));
  }

  fail(error) {
    if (this.failure) return;
    this.failure = error;
    for (const slot of this.slots) {
      this.remove(slot);
      slot.rejectStart?.(error);
      slot.job?.reject(error);
    }
    for (const job of this.queue.splice(0)) job.reject(error);
  }

  dispatch() {
    for (const slot of this.slots) {
      if (!this.queue.length) return;
      if (!slot.ready || slot.job) continue;
      const job = this.queue.shift();
      slot.job = job;
      slot.timer = setTimeout(() => this.fail(new Error('Python grader did not acknowledge a task')), WORKER_START_MS);
      try {
        slot.worker.postMessage(job.payload);
      } catch (error) {
        this.fail(error);
      }
    }
  }

  enqueue(payload, signal) {
    if (this.failure) return Promise.reject(this.failure);
    if (signal?.aborted) return Promise.reject(abortError(signal));
    return new Promise((resolve, reject) => {
      const cleanup = () => signal?.removeEventListener('abort', cancel);
      const job = {
        payload,
        resolve: value => { cleanup(); resolve(value); },
        reject: error => { cleanup(); reject(error); }
      };
      const cancel = () => {
        const index = this.queue.indexOf(job);
        if (index >= 0) this.queue.splice(index, 1);
        else {
          const slot = [...this.slots].find(current => current.job === job);
          if (slot) this.replace(slot);
        }
        job.reject(abortError(signal));
      };
      signal?.addEventListener('abort', cancel, { once: true });
      this.queue.push(job);
      this.dispatch();
    });
  }
}

export function prepareGrader() {
  if (!prepared) {
    compiled ||= loadRuntime().catch(error => { compiled = undefined; throw error; });
    prepared = compiled.then(module => new GraderPool(module).start()).catch(error => {
      prepared = undefined;
      throw error;
    });
  }
  return prepared.then(pool => {
    if (pool.failure) {
      prepared = undefined;
      throw pool.failure;
    }
    return pool;
  });
}

function chatSource(text) {
  // Select one candidate only. Ignore surrounding prose when a complete
  // Python (or unlabeled) fence exists. Preserve all code indentation.
  const open = /^[ \t]*`{3}(?:python3?|py)?[ \t]*\r?\n/im.exec(text);
  if (!open) return text;
  const body = text.slice(open.index + open[0].length);
  const close = /^[ \t]*`{3}[ \t]*\r?$/m.exec(body);
  return close ? body.slice(0, close.index) : null;
}

export async function grade(task, text, mode, signal) {
  if (signal?.aborted) throw abortError(signal);
  if (!['chat', 'completion'].includes(mode)) throw new TypeError('Unknown grader mode');
  if (!task || ['prompt', 'test', 'entry_point'].some(key => typeof task[key] !== 'string')) {
    throw new TypeError('Incomplete HumanEval task');
  }
  if (typeof text !== 'string' || !text.trim()) return { passed: false, detail: 'Empty response' };
  if (text.length > MAX_ANSWER_CHARS) return { passed: false, detail: 'Response exceeds grading size limit' };
  const source = mode === 'chat' ? chatSource(text) : text;
  if (source === null) return { passed: false, detail: 'Incomplete code fence' };
  if (!source.trim()) return { passed: false, detail: 'Empty code block' };
  const pool = await waitFor(prepareGrader(), signal);
  return pool.enqueue({ type: 'grade', task, text: source, mode }, signal);
}
