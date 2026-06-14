import { useMemo, useState } from 'react';
import { Hammer, Target, Zap, Clock, type LucideProps } from 'lucide-react';
import type { ComponentType } from 'react';
import type { InteractiveProblem, SolutionKind } from '@/types';
import { solutionTiers } from '@/data/solutions';
import { CodeEditor } from '@/components/CodeEditor';

const KIND_META: Record<
  SolutionKind,
  { label: string; icon: ComponentType<LucideProps>; active: string; idle: string; dot: string }
> = {
  brute: {
    label: 'Brute force',
    icon: Hammer,
    active: 'border-rose-400/40 bg-rose-400/15 text-rose-200',
    idle: 'border-transparent text-white/45 hover:text-white',
    dot: 'bg-rose-400',
  },
  pattern: {
    label: 'Pattern',
    icon: Target,
    active: 'border-brand/50 bg-brand/15 text-brand-soft',
    idle: 'border-transparent text-white/45 hover:text-white',
    dot: 'bg-brand',
  },
  optimized: {
    label: 'Optimized',
    icon: Zap,
    active: 'border-emerald-400/40 bg-emerald-400/15 text-emerald-200',
    idle: 'border-transparent text-white/45 hover:text-white',
    dot: 'bg-emerald-400',
  },
};

/**
 * Read-only, tabbed view of a problem's solution tiers (brute / pattern /
 * optimized). The pattern tier is always present; the others appear when seeded.
 */
export function SolutionPanel({ problem }: { problem: InteractiveProblem }) {
  const tiers = useMemo(() => solutionTiers(problem), [problem]);
  const [idx, setIdx] = useState(() => {
    const p = tiers.findIndex((t) => t.kind === 'pattern');
    return p >= 0 ? p : 0;
  });
  const active = tiers[Math.min(idx, tiers.length - 1)];

  return (
    <div className="flex h-[360px] flex-col">
      <div className="flex flex-wrap items-center gap-1.5 border-b border-white/5 px-3 py-2">
        {tiers.map((t, i) => {
          const meta = KIND_META[t.kind];
          const Icon = meta.icon;
          const on = i === idx;
          return (
            <button
              key={t.kind}
              onClick={() => setIdx(i)}
              className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium transition ${
                on ? meta.active : meta.idle
              }`}
              title={t.title}
            >
              <Icon size={12} /> {meta.label}
            </button>
          );
        })}
        <span className="ml-auto rounded bg-amber-500/15 px-1.5 py-0.5 text-[11px] text-amber-300 ring-1 ring-amber-500/30">
          read-only
        </span>
      </div>

      <div className="border-b border-white/5 px-3 py-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm font-semibold text-white">{active.title}</span>
          {active.complexity && (
            <span className="inline-flex items-center gap-1 rounded-md border border-border bg-bg/50 px-2 py-0.5 font-mono text-[11px] text-white/60">
              <Clock size={11} className="text-brand-soft" /> {active.complexity}
            </span>
          )}
        </div>
        {active.insight && <p className="mt-1 text-xs leading-relaxed text-white/50">{active.insight}</p>}
      </div>

      <div className="min-h-0 flex-1">
        <CodeEditor key={active.kind} value={active.code} readOnly language="javascript" />
      </div>
    </div>
  );
}
