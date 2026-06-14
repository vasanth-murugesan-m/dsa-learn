import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Sparkles, GraduationCap, Compass } from 'lucide-react';
import { patterns } from '@/data/patterns';
import { problems, problemsByPattern } from '@/data/problems';
import { PatternIcon } from '@/components/PatternIcon';
import { ProgressRing } from '@/components/ProgressRing';
import { TiltCard } from '@/components/TiltCard';
import { useProgress } from '@/store/progress';

/** A floating, 3D-tilted glass panel that previews the sliding-window animation. */
function HeroVisual() {
  const reduce = useReducedMotion();
  const cells = [2, 1, 5, 1, 3, 2];
  return (
    <div
      className="relative hidden items-center justify-center lg:flex"
      style={{ perspective: '1200px' }}
    >
      <div className="pointer-events-none absolute h-56 w-56 rounded-full bg-brand/25 blur-3xl" />
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: reduce ? 0 : [0, -10, 0] }}
        transition={{
          opacity: { duration: 0.7 },
          y: { duration: 6, repeat: Infinity, ease: 'easeInOut' },
        }}
        style={{ rotateX: 9, rotateY: -16, transformPerspective: 1200 }}
        className="glass relative rounded-2xl p-5 shadow-premium"
      >
        <div className="mb-3 flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
          <span className="ml-1 font-mono text-[11px] text-white/40">sliding-window</span>
        </div>
        <div className="relative flex gap-2">
          {cells.map((v, i) => (
            <div
              key={i}
              className="grid h-14 w-11 place-items-center rounded-lg border border-white/10 bg-surface-2/80 font-mono text-sm font-semibold text-white/80"
            >
              {v}
            </div>
          ))}
          <motion.span
            aria-hidden
            className="absolute inset-y-0 left-0 z-10 w-[148px] rounded-lg border-2 border-brand bg-brand/10"
            animate={reduce ? {} : { x: [0, 52, 104, 156, 104, 52, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            style={{ boxShadow: '0 0 24px -4px rgba(245,158,11,0.5)' }}
          />
        </div>
        <div className="mt-3 flex items-center justify-between font-mono text-[11px]">
          <span className="text-white/40">windowSum</span>
          <span className="rounded bg-brand/15 px-1.5 py-0.5 text-brand-soft">max = 9</span>
        </div>
      </motion.div>
    </div>
  );
}

export function HomePage() {
  const records = useProgress((s) => s.records);
  const totalSolved = problems.filter((p) => records[p.id]?.status === 'solved').length;

  return (
    <div>
      <section className="glass relative overflow-hidden rounded-3xl px-7 py-12 shadow-premium sm:px-10 sm:py-16">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-accent/10 blur-3xl" />
        <div className="relative grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-surface/70 px-3 py-1 font-mono text-xs text-brand-soft shadow-premium">
              <Sparkles size={13} /> Pattern-first practice
            </span>
            <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
              Master DSA by <span className="text-aurora">pattern</span>, not by random grinding.
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-white/60">
              Each pattern comes with a plain-English explainer, an animation of how it works, and
              a ladder of problems. Write JavaScript, run it against real tests, then watch the
              algorithm execute step by step.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Link
                to={`/pattern/${patterns[0].id}`}
                className="group relative inline-flex cursor-pointer items-center gap-2 overflow-hidden rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-bg shadow-lg shadow-brand/40 transition hover:shadow-brand/60 hover:brightness-110"
              >
                <span className="absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                <span className="relative inline-flex items-center gap-2">
                  Start with {patterns[0].name} <ArrowRight size={16} />
                </span>
              </Link>
              <span className="font-mono text-sm text-white/40">
                {totalSolved} of {problems.length} problems solved
              </span>
            </div>
          </motion.div>
          <HeroVisual />
        </div>
      </section>

      {/* Learn-first entry points */}
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {[
          {
            to: '/concepts',
            icon: GraduationCap,
            eyebrow: 'New to DSA?',
            title: 'Learn the concepts from scratch',
            desc: 'Arrays, trees, heaps, Big-O — each explained with a real-world analogy before the mechanics.',
          },
          {
            to: '/how-patterns-work',
            icon: Compass,
            eyebrow: 'The meta-skill',
            title: 'How patterns actually work',
            desc: 'Core Secret, the "Aha!" cues that reveal each pattern, and a reusable code blueprint.',
          },
        ].map((card, i) => (
          <motion.div
            key={card.to}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.15 + i * 0.08 }}
            className="h-full"
          >
            <TiltCard className="h-full rounded-2xl" max={5}>
              <Link
                to={card.to}
                className="group flex h-full cursor-pointer items-start gap-4 rounded-2xl border border-white/[0.07] bg-surface/50 p-5 shadow-premium transition hover:border-brand/50"
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-brand/30 bg-brand/10">
                  <card.icon size={20} className="text-brand-soft" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wide text-brand-soft">
                    {card.eyebrow}
                  </p>
                  <h3 className="mt-0.5 flex items-center gap-1.5 text-base font-semibold text-white">
                    {card.title}
                    <ArrowRight
                      size={15}
                      className="shrink-0 -translate-x-1 opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100"
                    />
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-white/55">{card.desc}</p>
                </div>
              </Link>
            </TiltCard>
          </motion.div>
        ))}
      </div>

      <div className="mt-10 mb-4 flex items-end justify-between">
        <h2 className="text-lg font-semibold text-white">Patterns</h2>
        <span className="font-mono text-sm text-white/40">{patterns.length} patterns</span>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {patterns.map((pattern, i) => {
          const list = problemsByPattern(pattern.id);
          const solved = list.filter((p) => records[p.id]?.status === 'solved').length;
          return (
            <motion.div
              key={pattern.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="h-full"
            >
              <TiltCard className="h-full rounded-2xl">
                <Link
                  to={`/pattern/${pattern.id}`}
                  className="group relative flex h-full cursor-pointer flex-col rounded-2xl border border-white/[0.07] bg-surface/60 p-5 shadow-premium transition hover:border-brand/50"
                >
                  <div className="flex items-start justify-between">
                    <span
                      className="grid h-11 w-11 place-items-center rounded-xl shadow-lg"
                      style={{
                        background: `linear-gradient(135deg, ${pattern.gradient[0]}, ${pattern.gradient[1]})`,
                        boxShadow: `0 8px 24px -8px ${pattern.gradient[0]}80`,
                      }}
                    >
                      <PatternIcon name={pattern.icon} size={22} className="text-white" />
                    </span>
                    <ProgressRing value={solved} total={list.length} />
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-white">{pattern.name}</h3>
                  <p className="mt-1 text-sm text-white/50">{pattern.tagline}</p>
                  <div className="mt-4 flex items-center justify-between border-t border-border/60 pt-3 font-mono text-xs text-white/40">
                    <span>{list.length} problems</span>
                    <span className="inline-flex items-center gap-1 text-brand-soft opacity-0 transition group-hover:opacity-100">
                      Explore <ArrowRight size={13} />
                    </span>
                  </div>
                </Link>
              </TiltCard>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
