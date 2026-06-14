import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { KeyRound, Zap, Code2, Compass, ArrowRight, Clock, GraduationCap, PlayCircle } from 'lucide-react';
import type { Pattern } from '@/types';
import { patterns } from '@/data/patterns';
import { blueprints } from '@/data/blueprints';
import { PatternIcon } from '@/components/PatternIcon';
import { PatternRunthrough } from '@/components/PatternRunthrough';
import { TiltCard } from '@/components/TiltCard';
import { runthroughProblemFor } from '@/data/runthroughs';

function CodeBlock({ code, note }: { code: string; note?: string }) {
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-[#0d0d14]">
      <div className="flex items-center gap-1.5 border-b border-border/60 px-3 py-2">
        <span className="h-2.5 w-2.5 rounded-full bg-rose-400/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
        <span className="ml-2 font-mono text-[11px] text-white/30">blueprint.js</span>
      </div>
      <pre className="overflow-x-auto px-4 py-3.5 font-mono text-[12.5px] leading-relaxed text-white/80">
        <code>{code}</code>
      </pre>
      {note && (
        <p className="border-t border-border/60 px-4 py-2 text-[12px] text-white/40">{note}</p>
      )}
    </div>
  );
}

const lenses = [
  {
    icon: KeyRound,
    name: 'Core Secret',
    color: '#fb7185',
    desc: 'The single insight that makes the pattern work. Understand this and the code writes itself instead of being memorized.',
  },
  {
    icon: Zap,
    name: '"Aha!" Moment',
    color: '#fbbf24',
    desc: 'The tell-tale words in a problem that should make this pattern light up in your head. Recognition is the real skill.',
  },
  {
    icon: Code2,
    name: 'Blueprint',
    color: '#34d399',
    desc: 'The reusable code skeleton. Once you spot the pattern, you start from this shape and adapt the few moving parts.',
  },
];

const steps = [
  {
    n: 1,
    title: 'Read for shape, not detail',
    body: 'What is the input — array, string, tree, graph, intervals? What is being asked — a max/min, a count, all arrangements, an ordering? Shape narrows the field fast.',
  },
  {
    n: 2,
    title: 'Catch the cues',
    body: 'Scan for trigger phrases: "contiguous", "sorted", "K largest", "all subsets", "cycle", "prerequisites". Each maps to a small set of patterns.',
  },
  {
    n: 3,
    title: 'Match a pattern',
    body: 'Pull up the Core Secret and ask "does this insight apply here?" If yes, you have a plan before writing a single line.',
  },
  {
    n: 4,
    title: 'Adapt the blueprint',
    body: 'Start from the skeleton and change only the moving parts — the window rule, the comparison, the state you carry. Most of the structure stays put.',
  },
  {
    n: 5,
    title: 'Test the edges',
    body: 'Empty input, one element, all-same, no answer. Patterns have classic edge cases; run them in your head and in the editor.',
  },
];

function CatalogueSection({ pattern, index }: { pattern: Pattern; index: number }) {
  const [open, setOpen] = useState(false);
  const bp = blueprints[pattern.id];
  const demo = runthroughProblemFor(pattern.id);
  if (!bp) return null;

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.4, delay: (index % 2) * 0.05 }}
      className="rounded-2xl border border-white/[0.07] bg-surface/50 p-5 shadow-premium sm:p-6"
    >
      <div className="flex flex-wrap items-center gap-3">
        <span
          className="grid h-11 w-11 shrink-0 place-items-center rounded-xl shadow-lg"
          style={{ background: `linear-gradient(135deg, ${pattern.gradient[0]}, ${pattern.gradient[1]})` }}
        >
          <PatternIcon name={pattern.icon} size={22} className="text-white" />
        </span>
        <div className="min-w-0">
          <h3 className="text-lg font-semibold text-white">{pattern.name}</h3>
          <p className="text-sm text-white/50">{pattern.tagline}</p>
        </div>
        <span className="ml-auto inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-2.5 py-1 text-[11px] text-white/55">
          <Clock size={12} className="text-brand-soft" /> {pattern.complexity}
        </span>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_1.05fr]">
        <div className="space-y-4">
          <div>
            <p
              className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide"
              style={{ color: '#fb7185' }}
            >
              <KeyRound size={13} /> Core Secret
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-white/70">{bp.coreSecret}</p>
          </div>
          <div>
            <p
              className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide"
              style={{ color: '#fbbf24' }}
            >
              <Zap size={13} /> Aha! — spot it when you see
            </p>
            <ul className="mt-2 space-y-1.5">
              {pattern.recognitionCues.map((cue) => (
                <li key={cue} className="flex gap-2 text-[13px] text-white/60">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-amber-400" />
                  {cue}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div>
          <p
            className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide"
            style={{ color: '#34d399' }}
          >
            <Code2 size={13} /> Blueprint
          </p>
          <CodeBlock code={bp.blueprint} note={bp.blueprintNote} />
        </div>
      </div>

      {demo && (
        <div className="mt-5 border-t border-border/60 pt-4">
          <button
            onClick={() => setOpen((o) => !o)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-brand/40 bg-brand/10 px-3 py-1.5 text-xs font-semibold text-brand-soft transition hover:bg-brand/20"
          >
            <PlayCircle size={14} /> {open ? 'Hide the run-through' : 'Watch it run, step by step'}
          </button>
          <AnimatePresence initial={false}>
            {open && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                className="overflow-hidden"
              >
                <div className="pt-4">
                  <PatternRunthrough problem={demo} />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      <div className="mt-4 flex items-center justify-between border-t border-border/60 pt-3">
        <span className="inline-flex items-center gap-1.5 text-[11px] text-white/40">
          {demo ? (
            <>
              <PlayCircle size={12} className="text-brand-soft" /> Animated walkthrough available
            </>
          ) : (
            <>
              <Clock size={12} /> Walkthrough coming soon
            </>
          )}
        </span>
        <Link
          to={`/pattern/${pattern.id}`}
          className="inline-flex items-center gap-1 text-xs font-semibold text-brand-soft transition hover:text-brand"
        >
          Practice {pattern.name} <ArrowRight size={13} />
        </Link>
      </div>
    </motion.section>
  );
}

export function HowPatternsWorkPage() {
  return (
    <div>
      {/* Hero */}
      <section className="glass relative overflow-hidden rounded-3xl px-7 py-12 shadow-premium sm:px-10 sm:py-14">
        <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-brand/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-accent/10 blur-3xl" />
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative max-w-2xl"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1 text-xs text-brand-soft">
            <Compass size={13} /> The meta-skill
          </span>
          <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
            How patterns <span className="text-aurora">actually work</span>
          </h1>
          <p className="mt-4 text-base leading-relaxed text-white/60">
            There are thousands of problems but only a couple dozen ideas. A pattern is a reusable
            line of attack that solves a whole family at once. Learn to recognize them and you stop
            memorizing solutions — you start deriving them.
          </p>
        </motion.div>
      </section>

      {/* Three lenses */}
      <section className="mt-10">
        <h2 className="text-lg font-semibold text-white">Three lenses on every pattern</h2>
        <p className="mb-4 mt-1 max-w-3xl text-sm text-white/50">
          We break each pattern into the same three parts so you can learn it the way experts
          actually use it.
        </p>
        <div className="grid gap-4 sm:grid-cols-3">
          {lenses.map((l, i) => (
            <motion.div
              key={l.name}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="h-full"
            >
              <TiltCard className="h-full rounded-2xl" max={6}>
                <div className="h-full rounded-2xl border border-white/[0.07] bg-surface/50 p-5 shadow-premium">
                  <span
                    className="grid h-10 w-10 place-items-center rounded-xl"
                    style={{ background: `${l.color}1a`, border: `1px solid ${l.color}40` }}
                  >
                    <l.icon size={19} style={{ color: l.color }} />
                  </span>
                  <h3 className="mt-3 text-base font-semibold text-white">{l.name}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-white/55">{l.desc}</p>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="mt-10 rounded-2xl border border-border bg-surface/40 p-6">
        <h2 className="text-lg font-semibold text-white">A repeatable process for any problem</h2>
        <p className="mb-5 mt-1 text-sm text-white/50">
          When you are stuck, run this loop. It works because it leans on recognition instead of
          raw cleverness.
        </p>
        <div className="space-y-3">
          {steps.map((s) => (
            <div key={s.n} className="flex gap-4">
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-brand/40 bg-brand/10 text-xs font-semibold text-brand-soft">
                {s.n}
              </span>
              <div>
                <p className="text-sm font-semibold text-white">{s.title}</p>
                <p className="mt-0.5 text-sm leading-relaxed text-white/55">{s.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Pattern catalogue */}
      <div className="mt-12 mb-4 flex items-end justify-between">
        <h2 className="text-lg font-semibold text-white">The patterns, lens by lens</h2>
        <span className="text-sm text-white/40">{patterns.length} patterns</span>
      </div>

      <div className="space-y-5">
        {patterns.map((pattern, i) => (
          <CatalogueSection key={pattern.id} pattern={pattern} index={i} />
        ))}
      </div>

      {/* CTA */}
      <section className="mt-12 flex flex-col items-start justify-between gap-4 rounded-2xl border border-brand/30 bg-brand/5 p-6 sm:flex-row sm:items-center">
        <div>
          <h3 className="text-base font-semibold text-white">Ready to drill them?</h3>
          <p className="mt-1 text-sm text-white/55">
            Each pattern has a practice ladder — write code, run real tests, and watch it animate.
          </p>
        </div>
        <Link
          to="/"
          className="group relative inline-flex shrink-0 cursor-pointer items-center gap-2 overflow-hidden rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-bg shadow-lg shadow-brand/40 transition hover:shadow-brand/60 hover:brightness-110"
        >
          <span className="absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
          <span className="relative inline-flex items-center gap-2">
            <GraduationCap size={16} /> Browse all patterns
          </span>
        </Link>
      </section>
    </div>
  );
}
