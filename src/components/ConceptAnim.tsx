import { type ReactElement } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

/**
 * Small looping Framer Motion vignettes, one per DSA concept card, that show the
 * structure's defining move (index jump, LIFO push/pop, key→slot, bubble-up…).
 * Looping-stagger gotcha: Framer's `delay` only applies before the first loop,
 * so the cadence is baked into keyframe `times` within one shared `duration`.
 */

type Grad = [string, string];

/** Keyframe times for a node that idles, pulses at `t`, then idles again. */
const pulseTimes = (t: number): number[] => [
  0,
  Math.max(0.001, t - 0.13),
  t,
  Math.min(0.999, t + 0.13),
  1,
];

const glow = (color: string): string[] => [
  '0 0 0 0 rgba(0,0,0,0)',
  '0 0 0 0 rgba(0,0,0,0)',
  `0 0 12px 1px ${color}`,
  '0 0 0 0 rgba(0,0,0,0)',
  '0 0 0 0 rgba(0,0,0,0)',
];

const box =
  'grid place-items-center rounded-md text-[11px] font-semibold text-white';

// ── Linear structures ──────────────────────────────────────────────────────

function ArrayAnim({ g }: { g: Grad }): ReactElement {
  const vals = [3, 8, 1, 6, 2];
  const pitch = 44; // w-9 (36) + gap-2 (8)
  return (
    <div className="relative flex gap-2">
      {vals.map((v, i) => (
        <div
          key={i}
          className={`${box} h-9 w-9 border border-white/10 bg-white/5`}
        >
          {v}
        </div>
      ))}
      <motion.div
        className="absolute left-0 top-0 h-9 w-9 rounded-md border-2"
        style={{ borderColor: g[1], boxShadow: `0 0 12px ${g[1]}` }}
        animate={{ x: [0, 2 * pitch, 4 * pitch, 1 * pitch, 3 * pitch, 0] }}
        transition={{ duration: 4, times: [0, 0.2, 0.4, 0.6, 0.8, 1], repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  );
}

function StringAnim({ g }: { g: Grad }): ReactElement {
  const letters = ['H', 'E', 'L', 'L', 'O'];
  return (
    <div className="flex gap-1.5">
      {letters.map((ch, i) => {
        const t = 0.06 + i * 0.13;
        return (
          <motion.span
            key={i}
            className={`${box} h-8 w-7`}
            style={{ background: `linear-gradient(135deg, ${g[0]}, ${g[1]})` }}
            animate={{ opacity: [0, 0, 1, 1, 0], y: [7, 7, 0, 0, 7] }}
            transition={{
              duration: 4,
              times: [0, t, Math.min(t + 0.05, 0.9), 0.92, 1],
              repeat: Infinity,
              ease: 'easeOut',
            }}
          >
            {ch}
          </motion.span>
        );
      })}
    </div>
  );
}

function LinkedListAnim({ g }: { g: Grad }): ReactElement {
  const vals = [1, 2, 3];
  return (
    <div className="flex items-center gap-1">
      {vals.map((v, i) => {
        const t = 0.18 + i * 0.32;
        return (
          <div key={i} className="flex items-center gap-1">
            <motion.div
              className={`${box} h-9 w-9 border border-white/10 bg-white/5`}
              animate={{ scale: [1, 1, 1.2, 1, 1], boxShadow: glow(g[1]) }}
              transition={{ duration: 3.2, times: pulseTimes(t), repeat: Infinity, ease: 'easeInOut' }}
            >
              {v}
            </motion.div>
            {i < vals.length - 1 && (
              <ArrowRight size={14} style={{ color: g[1] }} className="opacity-70" />
            )}
          </div>
        );
      })}
      <span className="ml-0.5 text-[11px] text-white/30">∅</span>
    </div>
  );
}

function StackAnim({ g }: { g: Grad }): ReactElement {
  const grad = `linear-gradient(135deg, ${g[0]}, ${g[1]})`;
  return (
    <div className="relative h-20 w-20">
      {[14, 22, 30].map((b) => (
        <div
          key={b}
          className="absolute left-1/2 h-3.5 w-16 -translate-x-1/2 rounded-md border border-white/10 bg-white/8"
          style={{ bottom: b }}
        />
      ))}
      <motion.div
        className="absolute left-1/2 h-3.5 w-16 -translate-x-1/2 rounded-md"
        style={{ bottom: 38, background: grad }}
        animate={{ y: [-24, -24, 0, 0, -24, -24], opacity: [0, 1, 1, 1, 0, 0] }}
        transition={{ duration: 3, times: [0, 0.15, 0.35, 0.62, 0.8, 1], repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute left-1/2 top-1 -translate-x-1/2 text-[10px] font-medium"
        style={{ color: g[1] }}
        animate={{ opacity: [1, 1, 0.3, 0.3, 1, 1] }}
        transition={{ duration: 3, times: [0, 0.15, 0.35, 0.62, 0.8, 1], repeat: Infinity }}
      >
        push ↓
      </motion.div>
    </div>
  );
}

function QueueAnim({ g }: { g: Grad }): ReactElement {
  const pitch = 40;
  return (
    <div className="relative flex h-12 w-[180px] items-center justify-between px-1 text-[9px] uppercase tracking-wide text-white/30">
      <span>front</span>
      <span>back</span>
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className="absolute top-1/2 h-9 w-9 -translate-y-1/2 rounded-md border border-dashed border-white/10"
          style={{ left: 8 + i * pitch }}
        />
      ))}
      <motion.div
        className={`${box} absolute top-1/2 h-9 w-9 -translate-y-1/2`}
        style={{ left: 8, background: `linear-gradient(135deg, ${g[0]}, ${g[1]})` }}
        animate={{ x: [3 * pitch, 3 * pitch, 2 * pitch, 1 * pitch, 0, 0, 3 * pitch], opacity: [0, 1, 1, 1, 1, 0, 0] }}
        transition={{ duration: 3.4, times: [0, 0.18, 0.4, 0.62, 0.82, 0.92, 1], repeat: Infinity, ease: 'easeInOut' }}
      >
        7
      </motion.div>
    </div>
  );
}

// ── Non-linear structures ──────────────────────────────────────────────────

function HashTableAnim({ g }: { g: Grad }): ReactElement {
  const slotX = 110;
  return (
    <div className="relative h-20 w-[180px]">
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className="absolute h-7 w-12 rounded-md border border-white/10 bg-white/5"
          style={{ left: slotX + 40, top: 8 + i * 24 }}
        />
      ))}
      <motion.div
        className="absolute h-7 w-12 rounded-md border-2"
        style={{ left: slotX + 40, top: 8 + 24, borderColor: g[1] }}
        animate={{ boxShadow: glow(g[1]) }}
        transition={{ duration: 3, times: pulseTimes(0.55), repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className={`${box} absolute top-1/2 h-8 w-9 -translate-y-1/2`}
        style={{ left: 4, background: `linear-gradient(135deg, ${g[0]}, ${g[1]})` }}
        animate={{ x: [0, 0, slotX, slotX, slotX, 0], opacity: [0, 1, 1, 1, 0, 0] }}
        transition={{ duration: 3, times: [0, 0.12, 0.5, 0.68, 0.85, 1], repeat: Infinity, ease: 'easeInOut' }}
      >
        42
      </motion.div>
    </div>
  );
}

/** Shared SVG node that idles dim and pulses bright (radius + fill) at time `t`. */
function PulseNode({
  cx,
  cy,
  label,
  t,
  duration,
  g,
}: {
  cx: number;
  cy: number;
  label: string | number;
  t: number;
  duration: number;
  g: Grad;
}): ReactElement {
  return (
    <>
      <motion.circle
        cx={cx}
        cy={cy}
        animate={{ r: [12, 12, 15, 12, 12], fill: [`${g[0]}55`, `${g[0]}55`, g[1], `${g[0]}55`, `${g[0]}55`] }}
        transition={{ duration, times: pulseTimes(t), repeat: Infinity, ease: 'easeInOut' }}
        stroke={g[1]}
        strokeWidth={1.5}
      />
      <text x={cx} y={cy + 4} textAnchor="middle" fontSize={11} fontWeight={600} fill="#fff">
        {label}
      </text>
    </>
  );
}

function TreeAnim({ g }: { g: Grad }): ReactElement {
  const e = `${g[0]}66`;
  return (
    <svg viewBox="0 0 220 96" className="h-full w-full">
      <line x1={110} y1={16} x2={70} y2={50} stroke={e} strokeWidth={2} />
      <line x1={110} y1={16} x2={150} y2={50} stroke={e} strokeWidth={2} />
      <line x1={70} y1={50} x2={42} y2={80} stroke={e} strokeWidth={2} />
      <PulseNode cx={110} cy={16} label={4} t={0.12} duration={4.4} g={g} />
      <PulseNode cx={70} cy={50} label={2} t={0.34} duration={4.4} g={g} />
      <PulseNode cx={42} cy={80} label={1} t={0.56} duration={4.4} g={g} />
      <PulseNode cx={150} cy={50} label={6} t={0.78} duration={4.4} g={g} />
    </svg>
  );
}

function GraphAnim({ g }: { g: Grad }): ReactElement {
  const e = `${g[0]}66`;
  return (
    <svg viewBox="0 0 220 96" className="h-full w-full">
      <line x1={28} y1={48} x2={92} y2={22} stroke={e} strokeWidth={2} />
      <line x1={28} y1={48} x2={92} y2={74} stroke={e} strokeWidth={2} />
      <line x1={92} y1={22} x2={92} y2={74} stroke={e} strokeWidth={2} />
      <line x1={92} y1={22} x2={158} y2={34} stroke={e} strokeWidth={2} />
      <line x1={92} y1={74} x2={158} y2={72} stroke={e} strokeWidth={2} />
      <PulseNode cx={28} cy={48} label="A" t={0.1} duration={4.6} g={g} />
      <PulseNode cx={92} cy={22} label="B" t={0.3} duration={4.6} g={g} />
      <PulseNode cx={92} cy={74} label="C" t={0.5} duration={4.6} g={g} />
      <PulseNode cx={158} cy={34} label="D" t={0.7} duration={4.6} g={g} />
      <PulseNode cx={158} cy={72} label="E" t={0.9} duration={4.6} g={g} />
    </svg>
  );
}

function HeapAnim({ g }: { g: Grad }): ReactElement {
  const e = `${g[0]}66`;
  return (
    <svg viewBox="0 0 220 96" className="h-full w-full">
      <line x1={110} y1={22} x2={70} y2={66} stroke={e} strokeWidth={2} />
      <line x1={110} y1={22} x2={150} y2={66} stroke={e} strokeWidth={2} />
      <motion.circle
        cx={110}
        cy={22}
        r={15}
        fill={`${g[0]}55`}
        stroke={g[1]}
        strokeWidth={1.5}
        animate={{ fill: [`${g[0]}55`, `${g[0]}55`, g[1], `${g[0]}55`, `${g[0]}55`] }}
        transition={{ duration: 3.6, times: pulseTimes(0.55), repeat: Infinity, ease: 'easeInOut' }}
      />
      <text x={110} y={26} textAnchor="middle" fontSize={11} fontWeight={600} fill="#fff">9</text>
      <circle cx={70} cy={66} r={14} fill={`${g[0]}33`} stroke={`${g[1]}99`} strokeWidth={1.5} />
      <text x={70} y={70} textAnchor="middle" fontSize={11} fontWeight={600} fill="#fff">5</text>
      <circle cx={150} cy={66} r={14} fill={`${g[0]}33`} stroke={`${g[1]}99`} strokeWidth={1.5} />
      <text x={150} y={70} textAnchor="middle" fontSize={11} fontWeight={600} fill="#fff">7</text>
      <motion.circle
        r={9}
        fill={g[1]}
        animate={{ cx: [70, 70, 110, 110, 110, 70], cy: [66, 66, 22, 22, 22, 66], opacity: [0, 1, 1, 1, 0, 0] }}
        transition={{ duration: 3.6, times: [0, 0.15, 0.5, 0.65, 0.8, 1], repeat: Infinity, ease: 'easeInOut' }}
      />
    </svg>
  );
}

const anims: Record<string, (g: Grad) => ReactElement> = {
  array: (g) => <ArrayAnim g={g} />,
  string: (g) => <StringAnim g={g} />,
  'linked-list': (g) => <LinkedListAnim g={g} />,
  stack: (g) => <StackAnim g={g} />,
  queue: (g) => <QueueAnim g={g} />,
  'hash-table': (g) => <HashTableAnim g={g} />,
  tree: (g) => <TreeAnim g={g} />,
  heap: (g) => <HeapAnim g={g} />,
  graph: (g) => <GraphAnim g={g} />,
};

const captions: Record<string, string> = {
  array: 'Jump to any index in one step',
  string: 'Characters lined up in order',
  'linked-list': 'Hop along the next pointers',
  stack: 'Push on top, pop off the top',
  queue: 'Enter the back, leave the front',
  'hash-table': 'A key hashes straight to its slot',
  tree: 'Branch down from a single root',
  heap: 'The max bubbles up to the top',
  graph: 'Spread out, visiting node by node',
};

export function ConceptAnim({ id, gradient }: { id: string; gradient: Grad }): ReactElement | null {
  const render = anims[id];
  if (!render) return null;
  return (
    <div className="relative mt-4 flex h-24 items-center justify-center overflow-hidden rounded-xl border border-border bg-black/20">
      {render(gradient)}
      <span className="pointer-events-none absolute inset-x-0 bottom-1.5 text-center text-[10px] text-white/35">
        {captions[id]}
      </span>
    </div>
  );
}
