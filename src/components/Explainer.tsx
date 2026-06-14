import { Fragment, type ReactElement } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import type { ExplainerKey } from '@/types';
import { PatternIcon } from '@/components/PatternIcon';

const STEP = 48; // box width (40) + gap (8)

function Boxes({ values, highlight = [] }: { values: (number | string)[]; highlight?: number[] }) {
  return (
    <div className="flex gap-2">
      {values.map((v, i) => (
        <div
          key={i}
          className={`grid h-10 w-10 place-items-center rounded-lg border text-sm font-semibold transition-colors ${
            highlight.includes(i)
              ? 'border-brand bg-brand/20 text-white'
              : 'border-border bg-surface-2 text-white/70'
          }`}
        >
          {v}
        </div>
      ))}
    </div>
  );
}

function Marker({ label, color }: { label: string; color: string }) {
  return (
    <div className="flex flex-col items-center" style={{ color }}>
      <div className="h-0 w-0 border-x-[6px] border-b-[8px] border-x-transparent" style={{ borderBottomColor: color }} />
      <span className="text-[11px] font-bold">{label}</span>
    </div>
  );
}

function TwoPointersExplainer() {
  const values = [2, 5, 8, 11, 14, 18];
  return (
    <div className="relative inline-block">
      <Boxes values={values} />
      <motion.div
        className="absolute -bottom-7 left-0"
        style={{ width: 40 }}
        animate={{ x: [0, STEP, 2 * STEP, 2 * STEP, 2 * STEP, 0] }}
        transition={{ duration: 4, times: [0, 0.25, 0.5, 0.7, 0.85, 1], repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="flex justify-center">
          <Marker label="L" color="#f59e0b" />
        </div>
      </motion.div>
      <motion.div
        className="absolute -bottom-7 left-0"
        style={{ width: 40 }}
        animate={{ x: [5 * STEP, 4 * STEP, 3 * STEP, 3 * STEP, 3 * STEP, 5 * STEP] }}
        transition={{ duration: 4, times: [0, 0.25, 0.5, 0.7, 0.85, 1], repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="flex justify-center">
          <Marker label="R" color="#22d3ee" />
        </div>
      </motion.div>
    </div>
  );
}

function SlidingWindowExplainer() {
  const values = [3, 1, 4, 1, 5, 9, 2];
  const k = 3;
  const maxStart = values.length - k;
  const xs = Array.from({ length: maxStart + 1 }, (_, i) => i * STEP);
  return (
    <div className="relative inline-block pb-1">
      <motion.div
        className="absolute -top-1 -left-1 rounded-xl border-2 border-brand bg-brand/10"
        style={{ width: k * STEP - 8 + 8, height: 48 }}
        animate={{ x: [...xs, ...xs.slice(0, -1).reverse()] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
      />
      <Boxes values={values} />
    </div>
  );
}

function BinarySearchExplainer() {
  const values = [1, 3, 5, 7, 9, 11, 13];
  return (
    <div className="relative inline-block">
      <motion.div
        className="absolute -top-1 -left-1 rounded-xl bg-amber-400/10 ring-2 ring-amber-400/60"
        style={{ height: 48 }}
        animate={{ x: [0, 0, 4 * STEP, 4 * STEP], width: [7 * STEP, 7 * STEP, 3 * STEP, 3 * STEP] }}
        transition={{ duration: 4, times: [0, 0.4, 0.6, 1], repeat: Infinity, ease: 'easeInOut' }}
      />
      <Boxes values={values} highlight={[3]} />
      <div className="absolute -bottom-7 flex justify-center" style={{ left: 3 * STEP, width: 40 }}>
        <Marker label="mid" color="#fbbf24" />
      </div>
    </div>
  );
}

function FastSlowExplainer() {
  return (
    <div className="relative grid h-32 w-32 place-items-center">
      <div className="absolute h-24 w-24 rounded-full border-2 border-dashed border-border" />
      <motion.div
        className="absolute h-24 w-24"
        animate={{ rotate: 360 }}
        transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
      >
        <div className="absolute left-1/2 top-0 h-3.5 w-3.5 -translate-x-1/2 rounded-full bg-brand shadow-[0_0_12px_#f59e0b]" />
        <span className="absolute left-1/2 top-4 -translate-x-1/2 text-[10px] font-bold text-brand-soft">
          slow
        </span>
      </motion.div>
      <motion.div
        className="absolute h-24 w-24"
        animate={{ rotate: 360 }}
        transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
      >
        <div className="absolute left-1/2 top-0 h-3.5 w-3.5 -translate-x-1/2 rounded-full bg-cyan-400 shadow-[0_0_12px_#22d3ee]" />
        <span className="absolute left-1/2 top-4 -translate-x-1/2 text-[10px] font-bold text-cyan-300">
          fast
        </span>
      </motion.div>
      <span className="text-[10px] text-white/30">cycle</span>
    </div>
  );
}

function BfsExplainer() {
  const levels = [[0], [1, 2], [3, 4, 5, 6]];
  return (
    <div className="flex flex-col items-center gap-3">
      {levels.map((row, depth) => (
        <div key={depth} className="flex gap-3">
          {row.map((n) => (
            <motion.div
              key={n}
              className="grid h-8 w-8 place-items-center rounded-full border border-border bg-surface-2 text-xs font-semibold text-white/70"
              animate={{
                borderColor: ['#2a2a3a', '#34d399', '#2a2a3a'],
                backgroundColor: ['rgba(28,28,40,1)', 'rgba(52,211,153,0.25)', 'rgba(28,28,40,1)'],
              }}
              transition={{
                duration: 0.6,
                delay: depth * 0.6,
                repeat: Infinity,
                repeatDelay: 2.4 - depth * 0.6,
              }}
            >
              {n}
            </motion.div>
          ))}
        </div>
      ))}
    </div>
  );
}

function CyclicSortExplainer() {
  const values = [1, 2, 3, 4, 5];
  const times = [0, 0.12, 0.85, 1];
  return (
    <div className="relative inline-block">
      {/* The "sorted" region grows left→right as each number reaches its home index. */}
      <motion.div
        className="absolute -top-1 -left-1 rounded-xl bg-emerald-400/10 ring-2 ring-emerald-400/50"
        style={{ height: 48 }}
        animate={{ width: [0, 0, values.length * STEP, values.length * STEP] }}
        transition={{ duration: 4, times, repeat: Infinity, ease: 'easeInOut' }}
      />
      <Boxes values={values} />
      <motion.div
        className="absolute -bottom-7 left-0"
        style={{ width: 40 }}
        animate={{ x: [0, 0, (values.length - 1) * STEP, (values.length - 1) * STEP] }}
        transition={{ duration: 4, times, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="flex justify-center">
          <Marker label="i" color="#fb7185" />
        </div>
      </motion.div>
    </div>
  );
}

function MergeIntervalsExplainer() {
  const pulse = { duration: 4, times: [0, 0.3, 0.5, 0.85, 1], repeat: Infinity };
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative h-16 w-56">
        <div className="absolute bottom-0 left-0 h-px w-full bg-border" />
        <motion.div
          className="absolute top-0 h-5 rounded-full bg-teal-400/30 ring-1 ring-teal-300/60"
          style={{ left: 8, width: 96 }}
          animate={{ opacity: [1, 1, 0.2, 0.2, 1] }}
          transition={pulse}
        />
        <motion.div
          className="absolute top-7 h-5 rounded-full bg-cyan-400/30 ring-1 ring-cyan-300/60"
          style={{ left: 72, width: 110 }}
          animate={{ opacity: [1, 1, 0.2, 0.2, 1] }}
          transition={pulse}
        />
        <motion.div
          className="absolute top-3.5 h-6 rounded-full bg-emerald-400/25 ring-2 ring-emerald-300/70"
          style={{ left: 8, width: 174 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0, 1, 1, 0] }}
          transition={{ duration: 4, times: [0, 0.5, 0.6, 0.85, 1], repeat: Infinity }}
        />
      </div>
      <span className="text-[10px] text-white/35">overlapping intervals merge into one</span>
    </div>
  );
}

function LinkedListReversalExplainer() {
  const nodes = [1, 2, 3, 4];
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="flex items-center gap-1.5">
        {nodes.map((n, i) => (
          <Fragment key={n}>
            <div className="grid h-9 w-9 place-items-center rounded-full border border-violet-400/50 bg-surface-2 text-xs font-semibold text-white/80">
              {n}
            </div>
            {i < nodes.length - 1 && (
              <motion.div
                className="text-violet-300"
                animate={{ rotate: [0, 0, 180, 180, 0] }}
                transition={{
                  duration: 4.5,
                  times: [0, 0.18 + i * 0.12, 0.34 + i * 0.12, 0.9, 1],
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              >
                <ArrowRight size={16} />
              </motion.div>
            )}
          </Fragment>
        ))}
      </div>
      <span className="text-[10px] text-white/35">re-point each next pointer in place</span>
    </div>
  );
}

const treeNodeAnim = (rgb: string) => ({
  borderColor: ['#2a2a3a', rgb, '#2a2a3a'],
  backgroundColor: ['rgba(28,28,40,1)', `rgba(${rgb === '#4ade80' ? '74,222,128' : '129,140,248'},0.25)`, 'rgba(28,28,40,1)'],
  color: ['rgba(255,255,255,0.6)', 'rgba(255,255,255,0.95)', 'rgba(255,255,255,0.6)'],
});

function TreeDfsExplainer() {
  const nodes = [
    { id: 0, x: 64, y: 2, order: 0 },
    { id: 1, x: 28, y: 42, order: 1 },
    { id: 2, x: 6, y: 82, order: 2 },
    { id: 3, x: 50, y: 82, order: 3 },
    { id: 4, x: 100, y: 42, order: 4 },
  ];
  const edges = [
    [78, 16, 42, 56],
    [78, 16, 114, 56],
    [42, 56, 20, 96],
    [42, 56, 64, 96],
  ];
  const STEP = 0.55;
  const cycle = nodes.length * STEP + 1.2;
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative h-28 w-36">
        <svg viewBox="0 0 144 112" className="absolute inset-0 h-full w-full">
          {edges.map((e, i) => (
            <line key={i} x1={e[0]} y1={e[1]} x2={e[2]} y2={e[3]} stroke="#3a3a4a" strokeWidth="1.5" />
          ))}
        </svg>
        {nodes.map((nd) => (
          <motion.div
            key={nd.id}
            className="absolute grid h-7 w-7 place-items-center rounded-full border text-[11px] font-semibold"
            style={{ left: nd.x, top: nd.y }}
            animate={treeNodeAnim('#4ade80')}
            transition={{ duration: 0.55, delay: nd.order * STEP, repeat: Infinity, repeatDelay: cycle - 0.55 }}
          >
            {nd.id}
          </motion.div>
        ))}
      </div>
      <span className="text-[10px] text-white/35">dive deep, then backtrack</span>
    </div>
  );
}

function TwoHeapsExplainer() {
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="flex items-end gap-2">
        <div className="flex flex-col items-center gap-1">
          <div className="h-0 w-0 border-x-[26px] border-b-[38px] border-x-transparent border-b-brand/40" />
          <span className="text-[9px] text-brand-soft">max-heap</span>
        </div>
        <motion.div
          className="mb-4 grid h-9 w-9 place-items-center rounded-full bg-amber-400/20 text-[11px] font-bold text-amber-300 ring-2 ring-amber-400/60"
          animate={{ scale: [1, 1.18, 1] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          med
        </motion.div>
        <div className="flex flex-col items-center gap-1">
          <div className="h-0 w-0 border-x-[26px] border-b-[38px] border-x-transparent border-b-cyan-400/40" />
          <span className="text-[9px] text-cyan-300">min-heap</span>
        </div>
      </div>
      <span className="text-[10px] text-white/35">balance both halves to expose the median</span>
    </div>
  );
}

function SubsetsExplainer() {
  const rows = [['∅'], ['∅', 'a'], ['∅', 'a', 'b', 'ab']];
  return (
    <div className="flex flex-col items-center gap-2">
      {rows.map((row, r) => {
        const t = 0.12 + r * 0.22;
        return (
          <div key={r} className="flex gap-1.5">
            {row.map((s, i) => (
              <motion.span
                key={s + i}
                className="grid h-7 min-w-[28px] place-items-center rounded-md border border-orange-400/40 bg-orange-400/10 px-1.5 text-[11px] font-semibold text-orange-200"
                animate={{ opacity: [0, 0, 1, 1, 0], scale: [0.6, 0.6, 1, 1, 0.6] }}
                transition={{ duration: 4, times: [0, t, t + 0.05, 0.9, 1], repeat: Infinity }}
              >
                {`{${s === '∅' ? '' : s}}`}
              </motion.span>
            ))}
          </div>
        );
      })}
      <span className="text-[10px] text-white/35">each element doubles the sets</span>
    </div>
  );
}

function BitwiseXorExplainer() {
  const vals = [4, 1, 2, 1, 2];
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="flex gap-2">
        {vals.map((v, i) => (
          <motion.div
            key={i}
            className="grid h-9 w-9 place-items-center rounded-lg border border-border bg-surface-2 text-sm font-semibold text-white/75"
            animate={
              i === 0
                ? {
                    borderColor: ['#2a2a3a', '#22d3ee', '#2a2a3a'],
                    backgroundColor: ['rgba(28,28,40,1)', 'rgba(34,211,238,0.2)', 'rgba(28,28,40,1)'],
                  }
                : { opacity: [1, 1, 0.15, 0.15, 1] }
            }
            transition={
              i === 0
                ? { duration: 4, times: [0, 0.6, 1], repeat: Infinity }
                : { duration: 4, times: [0, 0.4, 0.6, 0.85, 1], repeat: Infinity }
            }
          >
            {v}
          </motion.div>
        ))}
      </div>
      <span className="font-mono text-[10px] text-white/35">a ^ a = 0 · pairs cancel</span>
    </div>
  );
}

function TopKElementsExplainer() {
  const kept = [9, 8, 7];
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="flex items-center gap-3">
        <motion.div
          className="grid h-8 w-8 place-items-center rounded-lg border border-yellow-400/50 bg-yellow-400/10 text-xs font-bold text-yellow-200"
          animate={{ x: [0, 22], opacity: [0, 1, 1, 0] }}
          transition={{ duration: 2, times: [0, 0.25, 0.7, 1], repeat: Infinity }}
        >
          6
        </motion.div>
        <div className="rounded-xl border border-yellow-500/30 bg-yellow-500/5 p-2">
          <p className="mb-1 text-center text-[9px] text-yellow-300/80">keep K=3</p>
          <div className="flex flex-col gap-1">
            {kept.map((v, i) => (
              <motion.div
                key={v}
                className="grid h-5 w-12 place-items-center rounded-md border border-border bg-surface-2 text-[11px] font-semibold text-white/80"
                animate={{
                  borderColor: i === kept.length - 1 ? ['#2a2a3a', '#f43f5e', '#2a2a3a'] : ['#2a2a3a', '#facc15', '#2a2a3a'],
                }}
                transition={{ duration: 2, delay: i * 0.12, repeat: Infinity }}
              >
                {v}
              </motion.div>
            ))}
          </div>
        </div>
        <motion.div
          className="grid h-8 w-8 place-items-center rounded-lg border border-rose-400/40 bg-rose-400/10 text-xs font-bold text-rose-200"
          animate={{ y: [0, 16], opacity: [1, 1, 0] }}
          transition={{ duration: 2, times: [0, 0.5, 1], repeat: Infinity }}
        >
          5
        </motion.div>
      </div>
      <span className="text-[10px] text-white/35">a size-K heap evicts the smallest</span>
    </div>
  );
}

function KWayMergeExplainer() {
  const lists = [
    [1, 4, 7],
    [2, 5, 8],
    [3, 6, 9],
  ];
  const out = [1, 2, 3, 4, 5, 6];
  return (
    <div className="flex items-center gap-2.5">
      <div className="flex flex-col gap-1">
        {lists.map((l, r) => (
          <div key={r} className="flex gap-1">
            {l.map((v, i) => (
              <div key={i} className="grid h-5 w-5 place-items-center rounded border border-border bg-surface-2 text-[10px] text-white/55">
                {v}
              </div>
            ))}
          </div>
        ))}
      </div>
      <motion.div className="text-blue-300" animate={{ x: [-2, 2, -2] }} transition={{ duration: 1.2, repeat: Infinity }}>
        <ArrowRight size={16} />
      </motion.div>
      <div className="flex flex-col items-center">
        <span className="mb-1 text-[9px] text-blue-300">merged</span>
        <div className="flex gap-1">
          {out.map((v, i) => (
            <motion.div
              key={i}
              className="grid h-5 w-5 place-items-center rounded border border-blue-400/40 bg-blue-400/10 text-[10px] font-semibold text-blue-100"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0, 1, 1, 0] }}
              transition={{ duration: 4, times: [0, 0.1 + i * 0.12, 0.16 + i * 0.12, 0.92, 1], repeat: Infinity }}
            >
              {v}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

function KnapsackExplainer() {
  const cols = 5;
  const cells = 20;
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="grid gap-1" style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}>
        {Array.from({ length: cells }).map((_, idx) => (
          <motion.div
            key={idx}
            className="h-6 w-6 rounded border border-border bg-surface-2"
            animate={{
              backgroundColor: ['rgba(28,28,40,1)', 'rgba(245,158,11,0.35)', 'rgba(245,158,11,0.16)'],
              borderColor: ['#2a2a3a', '#f59e0b', '#3a3a2a'],
            }}
            transition={{ duration: 0.5, delay: idx * 0.12, repeat: Infinity, repeatDelay: cells * 0.12 - 0.5 + 1 }}
          />
        ))}
      </div>
      <span className="text-[10px] text-white/35">fill the dp table cell by cell</span>
    </div>
  );
}

function TopologicalSortExplainer() {
  const nodes = [
    { id: 'A', x: 4, y: 40, order: 0 },
    { id: 'B', x: 60, y: 8, order: 1 },
    { id: 'C', x: 60, y: 72, order: 1 },
    { id: 'D', x: 116, y: 40, order: 2 },
  ];
  const edges = [
    [30, 47, 60, 30],
    [30, 61, 60, 78],
    [86, 29, 116, 46],
    [86, 79, 116, 62],
  ];
  const STEP = 0.7;
  const cycle = 3 * STEP + 1.2;
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative h-28 w-40">
        <svg viewBox="0 0 160 112" className="absolute inset-0 h-full w-full">
          <defs>
            <marker id="topo-arrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#4b4b5e" />
            </marker>
          </defs>
          {edges.map((e, i) => (
            <line
              key={i}
              x1={e[0]}
              y1={e[1]}
              x2={e[2]}
              y2={e[3]}
              stroke="#3a3a4a"
              strokeWidth="1.5"
              markerEnd="url(#topo-arrow)"
            />
          ))}
        </svg>
        {nodes.map((nd) => (
          <motion.div
            key={nd.id}
            className="absolute grid h-7 w-7 place-items-center rounded-full border text-[11px] font-semibold"
            style={{ left: nd.x, top: nd.y }}
            animate={treeNodeAnim('#818cf8')}
            transition={{ duration: 0.6, delay: nd.order * STEP, repeat: Infinity, repeatDelay: cycle - 0.6 }}
          >
            {nd.id}
          </motion.div>
        ))}
      </div>
      <span className="text-[10px] text-white/35">emit sources (in-degree 0) layer by layer</span>
    </div>
  );
}

const explainers: Record<ExplainerKey, () => ReactElement> = {
  'two-pointers': TwoPointersExplainer,
  'sliding-window': SlidingWindowExplainer,
  'binary-search': BinarySearchExplainer,
  'fast-slow': FastSlowExplainer,
  bfs: BfsExplainer,
  'cyclic-sort': CyclicSortExplainer,
  'merge-intervals': MergeIntervalsExplainer,
  'linkedlist-reversal': LinkedListReversalExplainer,
  'tree-dfs': TreeDfsExplainer,
  'two-heaps': TwoHeapsExplainer,
  subsets: SubsetsExplainer,
  'bitwise-xor': BitwiseXorExplainer,
  'top-k-elements': TopKElementsExplainer,
  'k-way-merge': KWayMergeExplainer,
  knapsack: KnapsackExplainer,
  'topological-sort': TopologicalSortExplainer,
};

function ConceptFallback({
  icon,
  gradient,
}: {
  icon?: string;
  gradient?: [string, string];
}) {
  return (
    <div className="flex flex-col items-center gap-3 text-center">
      <motion.span
        className="grid h-16 w-16 place-items-center rounded-2xl shadow-lg"
        style={{
          background: gradient
            ? `linear-gradient(135deg, ${gradient[0]}, ${gradient[1]})`
            : '#f59e0b',
        }}
        animate={{ scale: [1, 1.06, 1] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
      >
        {icon && <PatternIcon name={icon} size={30} className="text-white" />}
      </motion.span>
      <p className="max-w-[15rem] text-xs text-white/45">
        Study pattern — read the reference solution and walk through the approach below.
      </p>
    </div>
  );
}

export function Explainer({
  kind,
  icon,
  gradient,
}: {
  kind?: ExplainerKey;
  icon?: string;
  gradient?: [string, string];
}) {
  const Cmp = kind ? explainers[kind] : null;
  return (
    <div className="grid min-h-[160px] place-items-center rounded-2xl border border-border bg-bg/40 p-8">
      {Cmp ? <Cmp /> : <ConceptFallback icon={icon} gradient={gradient} />}
    </div>
  );
}
