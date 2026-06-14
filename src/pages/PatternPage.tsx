import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowDownNarrowWide,
  ArrowUpNarrowWide,
  Lightbulb,
  Target,
  Clock,
  ListChecks,
} from 'lucide-react';
import { patternById } from '@/data/patterns';
import { problemsByPattern } from '@/data/problems';
import type { Difficulty } from '@/types';
import { PatternIcon } from '@/components/PatternIcon';
import { Explainer } from '@/components/Explainer';
import { RichText } from '@/components/RichText';
import { DifficultyBadge, StatusDot } from '@/components/badges';
import { useProgress } from '@/store/progress';

const DIFF_RANK: Record<Difficulty, number> = { Easy: 0, Medium: 1, Hard: 2 };
type DiffFilter = 'all' | Difficulty;
type SortMode = 'ladder' | 'asc' | 'desc';

export function PatternPage() {
  const { patternId } = useParams();
  const pattern = patternId ? patternById(patternId) : undefined;
  const records = useProgress((s) => s.records);
  const [diff, setDiff] = useState<DiffFilter>('all');
  const [sort, setSort] = useState<SortMode>('ladder');

  const list = useMemo(
    () => (pattern ? problemsByPattern(pattern.id) : []),
    [pattern],
  );
  const visible = useMemo(() => {
    const filtered = diff === 'all' ? list : list.filter((p) => p.difficulty === diff);
    if (sort === 'ladder') return filtered;
    const dir = sort === 'asc' ? 1 : -1;
    return [...filtered].sort(
      (a, b) => dir * (DIFF_RANK[a.difficulty] - DIFF_RANK[b.difficulty]),
    );
  }, [list, diff, sort]);

  if (!pattern) {
    return (
      <div className="py-20 text-center text-white/50">
        Pattern not found.{' '}
        <Link to="/" className="text-brand-soft underline">
          Back to patterns
        </Link>
      </div>
    );
  }

  return (
    <div>
      <Link
        to="/"
        className="mb-6 inline-flex items-center gap-1.5 text-sm text-white/50 transition hover:text-white"
      >
        <ArrowLeft size={15} /> All patterns
      </Link>

      <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <span
              className="grid h-12 w-12 place-items-center rounded-xl shadow-lg"
              style={{
                background: `linear-gradient(135deg, ${pattern.gradient[0]}, ${pattern.gradient[1]})`,
              }}
            >
              <PatternIcon name={pattern.icon} size={24} className="text-white" />
            </span>
            <div>
              <h1 className="text-2xl font-bold text-white">{pattern.name}</h1>
              <p className="text-sm text-white/50">{pattern.tagline}</p>
            </div>
          </div>

          <p className="mt-5 text-[15px] leading-relaxed text-white/70">{pattern.summary}</p>

          <div className="mt-4 inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-3 py-1.5 text-xs text-white/60">
            <Clock size={13} className="text-brand-soft" /> {pattern.complexity}
          </div>
        </div>

        <Explainer
          kind={pattern.explainer}
          icon={pattern.icon}
          gradient={pattern.gradient}
        />
      </div>

      {pattern.howItWorks && (
        <div className="mt-6 rounded-2xl border border-border bg-surface/50 p-5">
          <h3 className="flex items-center gap-2 text-sm font-semibold text-white">
            <ListChecks size={15} className="text-brand-soft" /> How it works, step by step
          </h3>
          <ol className="mt-4 space-y-3">
            {pattern.howItWorks.map((step, i) => (
              <li key={i} className="flex gap-3">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand/15 text-xs font-semibold text-brand-soft">
                  {i + 1}
                </span>
                <RichText text={step} className="text-sm leading-relaxed text-white/70" />
              </li>
            ))}
          </ol>
        </div>
      )}

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-border bg-surface/50 p-5">
          <h3 className="flex items-center gap-2 text-sm font-semibold text-white">
            <Target size={15} className="text-emerald-300" /> When to reach for it
          </h3>
          <ul className="mt-3 space-y-2">
            {pattern.whenToUse.map((w, i) => (
              <li key={i} className="flex gap-2 text-sm text-white/60">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-emerald-400" />
                {w}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-border bg-surface/50 p-5">
          <h3 className="flex items-center gap-2 text-sm font-semibold text-white">
            <Lightbulb size={15} className="text-amber-300" /> Recognition cues
          </h3>
          <ul className="mt-3 space-y-2">
            {pattern.recognitionCues.map((c, i) => (
              <li key={i} className="flex gap-2 text-sm text-white/60">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-amber-400" />
                {c}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-8 mb-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <h2 className="text-lg font-semibold text-white">Practice ladder</h2>
          <span className="text-sm text-white/40">
            {visible.length === list.length
              ? `${list.length} problems`
              : `${visible.length} of ${list.length}`}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-0.5 rounded-lg border border-border bg-surface/50 p-1">
            {(['all', 'Easy', 'Medium', 'Hard'] as DiffFilter[]).map((d) => {
              const n = d === 'all' ? list.length : list.filter((p) => p.difficulty === d).length;
              const active = diff === d;
              return (
                <button
                  key={d}
                  onClick={() => setDiff(d)}
                  className={`rounded-md px-2.5 py-1 text-xs font-medium transition ${
                    active ? 'bg-brand text-bg shadow' : 'text-white/55 hover:text-white'
                  }`}
                >
                  {d === 'all' ? 'All' : d}
                  <span className={active ? 'ml-1 text-white/70' : 'ml-1 text-white/30'}>{n}</span>
                </button>
              );
            })}
          </div>

          <button
            onClick={() =>
              setSort((s) => (s === 'ladder' ? 'asc' : s === 'asc' ? 'desc' : 'ladder'))
            }
            className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface/50 px-2.5 py-1.5 text-xs font-medium text-white/60 transition hover:text-white"
            title="Sort by difficulty"
          >
            {sort === 'desc' ? (
              <ArrowUpNarrowWide size={14} />
            ) : (
              <ArrowDownNarrowWide size={14} />
            )}
            {sort === 'ladder' ? 'Ladder order' : sort === 'asc' ? 'Easy → Hard' : 'Hard → Easy'}
          </button>
        </div>
      </div>

      <div className="space-y-2.5">
        {visible.length === 0 && (
          <div className="rounded-xl border border-border bg-surface/40 p-8 text-center text-sm text-white/40">
            No {diff !== 'all' ? <span className="text-white/60">{diff}</span> : null} problems in
            this pattern.
          </div>
        )}
        {visible.map((problem, i) => {
          const status = records[problem.id]?.status ?? 'todo';
          return (
            <motion.div
              key={problem.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: Math.min(i * 0.04, 0.4) }}
            >
              <Link
                to={`/problem/${problem.id}`}
                className="group flex items-center gap-4 rounded-xl border border-border bg-surface/50 px-4 py-3.5 transition hover:border-brand/50 hover:bg-surface"
              >
                <StatusDot status={status} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[15px] font-medium text-white">{problem.title}</span>
                    <DifficultyBadge difficulty={problem.difficulty} />
                  </div>
                  <p className="mt-0.5 truncate text-sm text-white/45">{problem.blurb}</p>
                </div>
                <ArrowRight
                  size={16}
                  className="shrink-0 text-white/30 transition group-hover:translate-x-0.5 group-hover:text-brand-soft"
                />
              </Link>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
