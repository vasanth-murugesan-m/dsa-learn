import { useMemo } from 'react';
import type { InteractiveProblem } from '@/types';
import { recordTrace } from '@/lib/tracer';
import { VisualizerPlayer } from '@/components/visualizer/VisualizerPlayer';

/**
 * Plays a pattern's reference algorithm on a sample input as a step-by-step
 * animation — the same engine the practice page uses, surfaced here so each
 * iteration (pointers moving, window growing/shrinking, the running result) is
 * visible without having to solve the problem first.
 */
export function PatternRunthrough({ problem }: { problem: InteractiveProblem }) {
  const frames = useMemo(
    () =>
      problem.solution && problem.vizInput
        ? recordTrace(problem.solution, problem.vizInput)
        : [],
    [problem],
  );

  return (
    <div className="rounded-xl border border-border bg-bg/40 p-4">
      <p className="mb-3 flex flex-wrap items-center gap-1.5 text-xs text-white/50">
        <span className="rounded bg-brand/15 px-1.5 py-0.5 font-mono text-[11px] text-brand-soft">
          example
        </span>
        Running <span className="font-semibold text-white/80">{problem.title}</span> on a sample
        input — step through each iteration below.
      </p>
      <VisualizerPlayer frames={frames} />
    </div>
  );
}
