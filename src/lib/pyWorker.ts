import { deepEqual } from './deepEqual';
import type { CaseResult, RunResult, WorkerMessage, WorkerRequest } from './runnerTypes';

// Minimal view of the worker global, avoiding DOM/WebWorker lib conflicts.
const ctx = self as unknown as {
  onmessage: ((e: MessageEvent<WorkerRequest>) => void) | null;
  postMessage: (msg: WorkerMessage) => void;
};

const PYODIDE_VERSION = 'v0.27.7';
const PYODIDE_BASE = `https://cdn.jsdelivr.net/pyodide/${PYODIDE_VERSION}/full/`;

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Pyodide = any;

let pyodidePromise: Promise<Pyodide> | null = null;

/** Load Pyodide once from the CDN and reuse it across runs (the worker is a singleton). */
async function getPyodide(): Promise<Pyodide> {
  if (!pyodidePromise) {
    pyodidePromise = (async () => {
      const mod = await import(/* @vite-ignore */ `${PYODIDE_BASE}pyodide.mjs`);
      return mod.loadPyodide({ indexURL: PYODIDE_BASE });
    })();
  }
  return pyodidePromise;
}

ctx.onmessage = async (e) => {
  const { code, functionName, argNames, testCases } = e.data;

  let pyodide: Pyodide;
  try {
    if (!pyodidePromise) ctx.postMessage({ status: 'loading' });
    pyodide = await getPyodide();
  } catch {
    pyodidePromise = null; // allow a retry on the next run
    ctx.postMessage({
      status: 'error',
      message: 'Could not load the Python runtime. Check your internet connection and try again.',
    });
    return;
  }

  // Define the user's function in a fresh-enough global scope.
  try {
    pyodide.runPython(code);
  } catch (err) {
    ctx.postMessage({ status: 'error', message: lastLine(err) });
    return;
  }

  if (pyodide.globals.get(functionName) === undefined) {
    ctx.postMessage({
      status: 'error',
      message: `Could not find a function named "${functionName}". Define it with def ${functionName}(...).`,
    });
    return;
  }

  // User code is defined and valid — from here on, time the execution.
  ctx.postMessage({ status: 'running' });

  let raw: string;
  try {
    pyodide.globals.set('_cases_json', JSON.stringify(testCases));
    pyodide.globals.set('_argnames_json', JSON.stringify(argNames));
    raw = pyodide.runPython(harness(functionName));
  } catch (err) {
    ctx.postMessage({ status: 'error', message: lastLine(err) });
    return;
  }

  let parsed: { index: number; actual: unknown; error: string | null }[] = [];
  try {
    parsed = JSON.parse(raw);
  } catch {
    /* fall through to per-case "no result" */
  }

  const results: CaseResult[] = testCases.map((tc, index) => {
    const r = parsed.find((p) => p.index === index);
    if (!r) {
      return { index, input: tc.input, expected: tc.expected, passed: false, error: 'No result produced.' };
    }
    if (r.error) {
      return { index, input: tc.input, expected: tc.expected, passed: false, error: r.error };
    }
    return {
      index,
      input: tc.input,
      expected: tc.expected,
      actual: r.actual,
      passed: deepEqual(r.actual, tc.expected),
    };
  });

  ctx.postMessage({
    status: 'done',
    passed: results.every((r) => r.passed),
    results,
  } satisfies RunResult);
};

/**
 * Python harness: read the test cases (JSON), call the user's function on each,
 * and JSON-normalise the return value so it deep-equals our JS-side `expected`.
 * Any per-case exception or non-serialisable return becomes that case's error.
 */
function harness(fn: string): string {
  return `
import json as _json

_cases = _json.loads(_cases_json)
_argnames = _json.loads(_argnames_json)
_out = []
for _i, _tc in enumerate(_cases):
    try:
        _args = [_tc["input"][_n] for _n in _argnames]
        _val = ${fn}(*_args)
        _actual = _json.loads(_json.dumps(_val))
        _out.append({"index": _i, "actual": _actual, "error": None})
    except Exception as _e:
        _out.append({"index": _i, "actual": None, "error": repr(_e)})
_json.dumps(_out)
`;
}

/** Pyodide errors carry a long traceback; surface the final, most useful line. */
function lastLine(err: unknown): string {
  const msg = err instanceof Error ? err.message : String(err);
  const lines = msg.trim().split('\n').filter(Boolean);
  return lines[lines.length - 1] || 'Python error';
}
