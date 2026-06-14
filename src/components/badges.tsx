import { Check, Circle, CircleDashed } from 'lucide-react';
import type { Difficulty } from '@/types';
import type { ProblemStatus } from '@/store/progress';

const diffStyles: Record<Difficulty, string> = {
  Easy: 'text-emerald-300 bg-emerald-500/10 ring-emerald-500/30',
  Medium: 'text-amber-300 bg-amber-500/10 ring-amber-500/30',
  Hard: 'text-rose-300 bg-rose-500/10 ring-rose-500/30',
};

export function DifficultyBadge({ difficulty }: { difficulty: Difficulty }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ${diffStyles[difficulty]}`}
    >
      {difficulty}
    </span>
  );
}

export function StatusBadge({ status }: { status: ProblemStatus }) {
  if (status === 'solved') {
    return (
      <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-300">
        <Check size={14} /> Solved
      </span>
    );
  }
  if (status === 'attempted') {
    return (
      <span className="inline-flex items-center gap-1 text-xs font-medium text-amber-300">
        <CircleDashed size={14} /> Attempted
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 text-xs font-medium text-white/40">
      <Circle size={14} /> To do
    </span>
  );
}

export function StatusDot({ status }: { status: ProblemStatus }) {
  const color =
    status === 'solved'
      ? 'bg-emerald-400'
      : status === 'attempted'
        ? 'bg-amber-400'
        : 'bg-white/20';
  return <span className={`h-2.5 w-2.5 rounded-full ${color}`} />;
}
