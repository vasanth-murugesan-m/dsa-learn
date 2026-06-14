import type { ComponentType } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Grid3x3,
  Type,
  Link2,
  Layers,
  ListOrdered,
  Hash,
  GitFork,
  Triangle,
  Share2,
  Gauge,
  BookOpen,
  GraduationCap,
  ArrowRight,
  Check,
  X,
  type LucideProps,
} from 'lucide-react';
import { conceptGroups, complexityClasses, type ConceptCard, type ComplexityClass } from '@/data/concepts';
import { RichText } from '@/components/RichText';
import { ConceptAnim } from '@/components/ConceptAnim';

const iconMap: Record<string, ComponentType<LucideProps>> = {
  Grid3x3,
  Type,
  Link2,
  Layers,
  ListOrdered,
  Hash,
  GitFork,
  Triangle,
  Share2,
};

const feelChip: Record<string, string> = {
  great: 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300',
  good: 'border-cyan-400/30 bg-cyan-400/10 text-cyan-300',
  ok: 'border-amber-400/30 bg-amber-400/10 text-amber-300',
  bad: 'border-rose-400/30 bg-rose-400/10 text-rose-300',
  awful: 'border-red-500/40 bg-red-500/15 text-red-300',
};

function ConceptCardView({ c, index }: { c: ConceptCard; index: number }) {
  const Icon = iconMap[c.icon] ?? Grid3x3;
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.4, delay: (index % 2) * 0.06 }}
      className="flex flex-col rounded-2xl border border-border bg-surface/50 p-5"
    >
      <div className="flex items-center gap-3">
        <span
          className="grid h-11 w-11 shrink-0 place-items-center rounded-xl shadow-lg"
          style={{
            background: `linear-gradient(135deg, ${c.gradient[0]}, ${c.gradient[1]})`,
            boxShadow: `0 8px 24px -8px ${c.gradient[0]}80`,
          }}
        >
          <Icon size={22} className="text-white" />
        </span>
        <div>
          <h3 className="text-base font-semibold text-white">{c.name}</h3>
          <p className="text-sm text-white/50">{c.tagline}</p>
        </div>
      </div>

      <ConceptAnim id={c.id} gradient={c.gradient} />

      <div className="mt-4 rounded-xl border border-brand/20 bg-brand/5 p-3.5">
        <p className="text-[11px] font-semibold uppercase tracking-wide text-brand-soft">In plain English</p>
        <p className="mt-1 text-sm leading-relaxed text-white/70">{c.eli5}</p>
      </div>

      <RichText text={c.how} className="mt-4 text-sm leading-relaxed text-white/65" />

      {c.ops && (
        <div className="mt-4">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-white/40">Cost of common operations</p>
          <ul className="mt-2 space-y-1.5">
            {c.ops.map((o) => (
              <li key={o.op} className="flex items-center justify-between gap-3 text-sm">
                <span className="text-white/60">{o.op}</span>
                <span className={`shrink-0 rounded-md border px-2 py-0.5 font-mono text-xs ${feelChip[o.feel]}`}>
                  {o.cost}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-1.5 text-[11px] text-white/30">* amortized / average case</p>
        </div>
      )}

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div>
          <p className="flex items-center gap-1.5 text-xs font-semibold text-emerald-300">
            <Check size={13} /> Strengths
          </p>
          <ul className="mt-1.5 space-y-1">
            {c.pros.map((p) => (
              <li key={p} className="flex gap-1.5 text-[13px] text-white/55">
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-emerald-400/70" />
                {p}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="flex items-center gap-1.5 text-xs font-semibold text-rose-300">
            <X size={13} /> Watch out
          </p>
          <ul className="mt-1.5 space-y-1">
            {c.cons.map((p) => (
              <li key={p} className="flex gap-1.5 text-[13px] text-white/55">
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-rose-400/70" />
                {p}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-4 border-t border-border/60 pt-3 text-[13px] text-white/45">
        <span className="text-white/35">You already use it in: </span>
        {c.realWorld}
      </div>
    </motion.div>
  );
}

function ComplexityRow({ k, index }: { k: ComplexityClass; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -12 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className="grid grid-cols-1 gap-3 rounded-xl border border-border bg-surface/50 p-4 sm:grid-cols-[auto_1fr]"
    >
      <div className="flex items-center gap-3 sm:flex-col sm:items-start sm:gap-1">
        <span className={`rounded-lg border px-2.5 py-1 font-mono text-sm font-semibold ${feelChip[k.feel]}`}>
          {k.notation}
        </span>
        <span className="text-xs font-medium text-white/45">{k.name}</span>
      </div>
      <div>
        <p className="text-sm leading-relaxed text-white/70">{k.eli5}</p>
        <p className="mt-1.5 text-[13px] text-white/45">
          <span className="text-white/35">e.g. </span>
          {k.example}
        </p>
        <p className="mt-1 text-[12px] text-white/35">
          1,000,000 items → <span className="font-mono text-white/55">{k.atMillion}</span>
        </p>
      </div>
    </motion.div>
  );
}

export function ConceptsPage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl border border-border bg-surface/40 px-7 py-12 sm:px-10 sm:py-14">
        <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-brand/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-accent/10 blur-3xl" />
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative max-w-2xl"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1 text-xs text-brand-soft">
            <GraduationCap size={13} /> Start here · no experience needed
          </span>
          <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
            DSA{' '}
            <span className="bg-linear-to-r from-brand-soft to-accent bg-clip-text text-transparent">
              from scratch
            </span>
          </h1>
          <p className="mt-4 text-base leading-relaxed text-white/60">
            Before the patterns, get comfortable with the raw materials. Every data
            structure below is explained with a real-world analogy first, then the
            mechanics, then the costs — so you build intuition, not just memory.
          </p>
        </motion.div>
      </section>

      {/* How to read */}
      <div className="mt-6 flex items-start gap-3 rounded-2xl border border-border bg-surface/40 p-4 text-sm text-white/55">
        <BookOpen size={17} className="mt-0.5 shrink-0 text-brand-soft" />
        <p>
          A <strong className="font-semibold text-white">data structure</strong> is just a way to
          organize information so certain actions become cheap. An{' '}
          <strong className="font-semibold text-white">algorithm</strong> is the step-by-step recipe
          that acts on it. Picking the right structure is half of solving any problem — the cost
          chips below show you why.
        </p>
      </div>

      {/* Concept groups */}
      {conceptGroups.map((group) => (
        <section key={group.id} className="mt-10">
          <div className="mb-1 flex items-center gap-2">
            <h2 className="text-lg font-semibold text-white">{group.title}</h2>
            <span className="text-sm text-white/35">· {group.concepts.length}</span>
          </div>
          <p className="mb-4 max-w-3xl text-sm text-white/50">{group.blurb}</p>
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {group.concepts.map((c, i) => (
              <ConceptCardView key={c.id} c={c} index={i} />
            ))}
          </div>
        </section>
      ))}

      {/* Big-O */}
      <section className="mt-12">
        <div className="mb-1 flex items-center gap-2">
          <Gauge size={18} className="text-brand-soft" />
          <h2 className="text-lg font-semibold text-white">Big-O — measuring "how does it scale?"</h2>
        </div>
        <p className="mb-4 max-w-3xl text-sm text-white/50">
          Big-O ignores stopwatches and counts how the work <em>grows</em> as the input gets bigger.
          It is the language for comparing two solutions before you ever run them. Read it as "for an
          input of size n, roughly this many steps." Lower on this ladder is better.
        </p>
        <div className="space-y-2.5">
          {complexityClasses.map((k, i) => (
            <ComplexityRow key={k.notation} k={k} index={i} />
          ))}
        </div>
        <div className="mt-4 rounded-2xl border border-border bg-surface/40 p-4 text-sm leading-relaxed text-white/55">
          <strong className="font-semibold text-white">Space complexity</strong> works the same way,
          but counts <em>extra memory</em> instead of steps — the scratch space your algorithm
          allocates beyond the input. A common trade-off: spend O(n) memory (say, a hash set) to drop
          the time from O(n²) to O(n).
        </div>
      </section>

      {/* CTA */}
      <section className="mt-12 flex flex-col items-start justify-between gap-4 rounded-2xl border border-brand/30 bg-brand/5 p-6 sm:flex-row sm:items-center">
        <div>
          <h3 className="text-base font-semibold text-white">Got the building blocks?</h3>
          <p className="mt-1 text-sm text-white/55">
            Next, learn how the 16 patterns reuse these structures to crack whole families of problems.
          </p>
        </div>
        <Link
          to="/how-patterns-work"
          className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-bg shadow-lg shadow-brand/30 transition hover:brightness-110"
        >
          How patterns work <ArrowRight size={16} />
        </Link>
      </section>
    </div>
  );
}
