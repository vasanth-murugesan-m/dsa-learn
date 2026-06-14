import type { RunResult, WorkerMessage, WorkerRequest } from './runnerTypes';

export interface RunOptions {
  /** Timeout for the *execution* phase (Pyodide load time is excluded). */
  timeoutMs?: number;
  /** Fired when a heavy runtime (Python/Pyodide) is still downloading. */
  onLoading?: () => void;
}

/** Run the user's code against the test cases in the right language runtime. */
export function runUserCode(req: WorkerRequest, opts: RunOptions = {}): Promise<RunResult> {
  return req.language === 'python' ? runPython(req, opts) : runJs(req, opts.timeoutMs ?? 4000);
}

/**
 * JavaScript: a throwaway Web Worker per run. A main-thread timeout terminates
 * it if the code never returns (e.g. an infinite loop).
 */
function runJs(req: WorkerRequest, timeoutMs: number): Promise<RunResult> {
  return new Promise((resolve) => {
    const worker = new Worker(new URL('./codeWorker.ts', import.meta.url), { type: 'module' });

    let settled = false;
    const finish = (r: RunResult) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      worker.terminate();
      resolve(r);
    };

    const timer = setTimeout(
      () =>
        finish({
          status: 'timeout',
          message: `Timed out after ${timeoutMs} ms — your code may have an infinite loop.`,
        }),
      timeoutMs,
    );

    worker.onmessage = (e: MessageEvent<RunResult>) => finish(e.data);
    worker.onerror = (e) => finish({ status: 'error', message: e.message || 'Worker crashed.' });
    worker.postMessage(req);
  });
}

// The Python worker is expensive to spin up (it downloads Pyodide), so we keep a
// single instance alive across runs and only recreate it after a timeout kill.
let pyWorker: Worker | null = null;

function runPython(req: WorkerRequest, { timeoutMs = 8000, onLoading }: RunOptions): Promise<RunResult> {
  return new Promise((resolve) => {
    if (!pyWorker) {
      pyWorker = new Worker(new URL('./pyWorker.ts', import.meta.url), { type: 'module' });
    }
    const worker = pyWorker;

    let settled = false;
    let timer: ReturnType<typeof setTimeout> | null = null;

    const finish = (r: RunResult) => {
      if (settled) return;
      settled = true;
      if (timer) clearTimeout(timer);
      worker.removeEventListener('message', onMsg);
      worker.onerror = null;
      resolve(r);
    };

    const onMsg = (e: MessageEvent<WorkerMessage>) => {
      const d = e.data;
      if (d.status === 'loading') {
        onLoading?.();
        return;
      }
      if (d.status === 'running') {
        // Arm the execution timeout only now that Pyodide has finished loading.
        timer = setTimeout(() => {
          worker.terminate();
          pyWorker = null; // force a fresh load next time
          finish({
            status: 'timeout',
            message: `Timed out after ${timeoutMs} ms — your code may have an infinite loop.`,
          });
        }, timeoutMs);
        return;
      }
      finish(d as RunResult);
    };

    worker.addEventListener('message', onMsg);
    worker.onerror = (e) => {
      worker.terminate();
      pyWorker = null;
      finish({ status: 'error', message: e.message || 'Python worker crashed.' });
    };
    worker.postMessage(req);
  });
}
