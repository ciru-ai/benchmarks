import { WASI, Fd, ConsoleStdout } from './vendor/wasi-0.4.2.js';

// Host imports are WASI preview1 only. No preopened directories, sockets,
// DOM, JS bridge, environment variables, or persistent storage reach Python.
// The standard library lives inside the module's disposable linear memory.
const OUTPUT_LIMIT = 64 * 1024;
let runtime;

class OutputLimit extends Error {}

function literal(value) {
  // Keep argv entirely ASCII; upstream WASI counts argument sizes in characters.
  return JSON.stringify(value).replace(/[^\x00-\x7f]/gu, character => {
    const cp = character.codePointAt(0);
    return cp < 65536
      ? '\\u' + cp.toString(16).padStart(4, '0')
      : '\\U' + cp.toString(16).padStart(8, '0');
  });
}

function execute(script) {
  let outputBytes = 0;
  let stdout = '';
  const decoder = new TextDecoder();
  function account(chunk) {
    outputBytes += chunk.byteLength;
    if (outputBytes > OUTPUT_LIMIT) throw new OutputLimit();
  }
  const output = new ConsoleStdout(chunk => {
    account(chunk);
    stdout += decoder.decode(chunk, { stream: true });
  });
  const sandbox = new WASI(['python', '-I', '-B', '-S', '-c', script], [],
    [new Fd(), output, new ConsoleStdout(account)], { debug: false });
  for (const name of ['sock_accept', 'sock_recv', 'sock_send', 'sock_shutdown']) {
    sandbox.wasiImport[name] = () => 52; // WASI ENOSYS
  }
  // Direct reads of stdin see EOF.
  sandbox.wasiImport.fd_read = ((original) => (fd, iovs, length, readPtr) => {
    if (fd !== 0) return original(fd, iovs, length, readPtr);
    new DataView(sandbox.inst.exports.memory.buffer).setUint32(readPtr, 0, true);
    return 0;
  })(sandbox.wasiImport.fd_read);
  const instance = new WebAssembly.Instance(runtime, { wasi_snapshot_preview1: sandbox.wasiImport });
  const status = sandbox.start(instance);
  return { status, stdout: stdout + decoder.decode() };
}

// Compile the fixture before running the candidate, keeping official helpers
// such as poly() and encode_cyclic() in the test's own namespace. Candidate
// exceptions never disclose test source or locals in the returned verdict.
function check(task, text, mode) {
  const marker = 'HES' + Array.from(crypto.getRandomValues(new Uint32Array(4)),
    n => n.toString(16).padStart(8, '0')).join('');
  const script = `
import os, sys
def evaluate(prompt, tests, entry, answer, mode):
    case = {"__name__": "__main__"}
    exec(compile(prompt, "<prompt>", "exec"), case)
    solution = case.copy()
    exec(compile(tests, "<tests>", "exec"), case)
    if mode == "chat":
        import ast
        lines = answer.splitlines(keepends=True)
        first = next((line for line in lines if line.strip() and not line.lstrip().startswith("#")), "")
        if first.startswith((" ", "\\t")):
            source = prompt + answer
        else:
            # A chat response can supply either a complete module or an
            # unindented suite. In the latter case indent the entire suite once.
            tree = ast.parse(answer)
            defines_entry = any(
                (isinstance(n, (ast.FunctionDef, ast.AsyncFunctionDef, ast.ClassDef)) and n.name == entry)
                or (isinstance(n, (ast.Import, ast.ImportFrom)) and any((a.asname or a.name) == entry for a in n.names))
                or (isinstance(n, (ast.Assign, ast.AnnAssign)) and any(isinstance(t, ast.Name) and t.id == entry for t in (n.targets if isinstance(n, ast.Assign) else [n.target])))
                for n in tree.body
            )
            source = answer if defines_entry else prompt + "".join("    " + line if line.strip() else line for line in lines)
    else:
        source = prompt + answer
    exec(compile(source, "<answer>", "exec"), solution)
    case[entry] = solution[entry]  # HumanEval/33 also calls its entry point by name.
    case["check"](solution[entry])

emit = os.write
try:
    evaluate(${literal(task.prompt)}, ${literal(task.test)}, ${literal(task.entry_point)}, ${literal(text)}, ${literal(mode)})
except BaseException as problem:
    kind = type(problem).__name__
    emit(1, ("\\n${marker}:FAIL:" + kind[:64] + "\\n").encode("ascii", "replace"))
else:
    emit(1, b"\\n${marker}:PASS\\n")
`;
  let result;
  try {
    result = execute(script);
  } catch (error) {
    if (error instanceof OutputLimit) return { passed: false, detail: 'Output limit exceeded' };
    if (error instanceof WebAssembly.RuntimeError) return { passed: false, detail: 'Python execution trapped' };
    throw error;
  }
  if (result.status === 0 && result.stdout.includes('\n' + marker + ':PASS\n')) {
    return { passed: true, detail: 'Passed official tests' };
  }
  const errorName = result.stdout.match(new RegExp('\\n' + marker + ':FAIL:([A-Za-z_][A-Za-z0-9_]{0,63})\\n'))?.[1];
  if (errorName === 'AssertionError') return { passed: false, detail: 'Failed an official assertion' };
  return { passed: false, detail: errorName || 'Python exited before completing the tests' };
}

self.onmessage = ({ data }) => {
  try {
    if (data.type === 'init') {
      runtime = data.module;
      const probe = execute('import typing, math, random, ast; print(6 * 7)');
      if (probe.status !== 0 || probe.stdout.trim() !== '42') throw new Error('CPython self-check failed');
      self.postMessage({ type: 'ready' });
      return;
    }
    if (data.type !== 'grade' || !runtime) throw new Error('Invalid grader worker state');
    self.postMessage({ type: 'running' });
    self.postMessage({ type: 'result', result: check(data.task, data.text, data.mode) });
  } catch (error) {
    self.postMessage({ type: 'error', detail: 'Grader infrastructure error: ' + String(error?.message || error).slice(0, 200) });
  }
};
