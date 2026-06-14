import { AlertTriangle, Check, Clock, X } from 'lucide-react';
import type { RunResult } from '@/lib/runnerTypes';

const fmt = (v: unknown): string => {
  try {
    return JSON.stringify(v);
  } catch {
    return String(v);
  }
};

export function TestResults({ result }: { result: RunResult | null }) {
  if (!result) {
    return (
      <div className="grid h-full place-items-center px-4 text-center text-sm text-white/35">
        Run your code to see test results, or submit to unlock the step-by-step
        animation.
      </div>
    );
  }

  if (result.status === 'error') {
    return (
      <div className="m-3 rounded-lg border border-rose-500/30 bg-rose-500/10 p-3 text-sm text-rose-200">
        <div className="mb-1 flex items-center gap-1.5 font-semibold">
          <AlertTriangle size={15} /> Error
        </div>
        <pre className="whitespace-pre-wrap font-mono text-xs text-rose-200/80">
          {result.message}
        </pre>
      </div>
    );
  }

  if (result.status === 'timeout') {
    return (
      <div className="m-3 rounded-lg border border-amber-500/30 bg-amber-500/10 p-3 text-sm text-amber-200">
        <div className="flex items-center gap-1.5 font-semibold">
          <Clock size={15} /> Time limit exceeded
        </div>
        <p className="mt-1 text-xs text-amber-200/80">{result.message}</p>
      </div>
    );
  }

  const passedCount = result.results.filter((r) => r.passed).length;
  const total = result.results.length;

  return (
    <div className="p-3">
      <div
        className={`mb-3 flex items-center justify-between rounded-lg px-3 py-2 text-sm font-semibold ${
          result.passed
            ? 'bg-emerald-500/10 text-emerald-300'
            : 'bg-rose-500/10 text-rose-300'
        }`}
      >
        <span>{result.passed ? 'All tests passed' : 'Some tests failed'}</span>
        <span className="font-mono">
          {passedCount}/{total}
        </span>
      </div>

      <ul className="space-y-1.5">
        {result.results.map((r) => (
          <li
            key={r.index}
            className={`rounded-lg border px-3 py-2 text-xs ${
              r.passed
                ? 'border-emerald-500/20 bg-emerald-500/5'
                : 'border-rose-500/25 bg-rose-500/5'
            }`}
          >
            <div className="flex items-center gap-2">
              {r.passed ? (
                <Check size={14} className="text-emerald-400" />
              ) : (
                <X size={14} className="text-rose-400" />
              )}
              <span className="font-medium text-white/80">Case {r.index + 1}</span>
            </div>
            {!r.passed && (
              <div className="mt-1.5 space-y-0.5 pl-6 font-mono text-[11px] text-white/55">
                <div>
                  <span className="text-white/35">in&nbsp;&nbsp;</span>
                  {Object.entries(r.input)
                    .map(([k, v]) => `${k} = ${fmt(v)}`)
                    .join(', ')}
                </div>
                <div>
                  <span className="text-white/35">want</span> {fmt(r.expected)}
                </div>
                <div>
                  <span className="text-white/35">got&nbsp;</span>
                  <span className="text-rose-300">
                    {r.error ? `error: ${r.error}` : fmt(r.actual)}
                  </span>
                </div>
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
