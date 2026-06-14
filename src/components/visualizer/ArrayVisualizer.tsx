import { motion } from 'framer-motion';
import type { TraceFrame } from '@/types';

const CELL = 46;
const GAP = 8;
const STEP = CELL + GAP;

const pointerColor = (name: string): string => {
  const map: Record<string, string> = {
    L: '#f59e0b',
    R: '#22d3ee',
    mid: '#fbbf24',
    left: '#f59e0b',
    right: '#22d3ee',
    low: '#f59e0b',
    high: '#22d3ee',
    i: '#fbbf24',
    j: '#34d399',
  };
  return map[name] ?? '#f472b6';
};

export function ArrayVisualizer({ frame }: { frame: TraceFrame }) {
  const { array, pointers, window, highlight, compare } = frame;
  const numeric = array.every((v) => typeof v === 'number');
  const maxAbs = numeric
    ? Math.max(1, ...array.map((v) => Math.abs(v as number)))
    : 1;

  const pointerEntries = Object.entries(pointers);
  // Stack pointers that share an index so labels don't overlap.
  const stackOrder: Record<number, number> = {};

  return (
    <div className="flex flex-col items-center">
      <div
        className="relative"
        style={{ width: array.length * STEP - GAP, minHeight: CELL + 46 }}
      >
        <div className="flex" style={{ gap: GAP }}>
          {array.map((v, i) => {
            const inWindow = window && i >= window[0] && i <= window[1];
            const isCompare = compare?.includes(i);
            const isHighlight = highlight.includes(i);
            const ratio = numeric ? Math.abs(v as number) / maxAbs : 0;
            return (
              <div
                key={i}
                className={`relative grid place-items-center overflow-hidden rounded-lg border text-sm font-semibold transition-colors duration-300 ${
                  isHighlight
                    ? 'border-emerald-400 bg-emerald-500/20 text-white'
                    : isCompare
                      ? 'border-cyan-400 text-white'
                      : inWindow
                        ? 'border-brand/60 bg-brand/10 text-white'
                        : 'border-border bg-surface-2 text-white/70'
                }`}
                style={{
                  width: CELL,
                  height: CELL,
                  boxShadow: isCompare ? '0 0 0 2px rgba(34,211,238,0.5)' : undefined,
                }}
              >
                {numeric && (
                  <div
                    className="absolute inset-x-0 bottom-0 bg-white/5"
                    style={{ height: `${ratio * 100}%` }}
                  />
                )}
                <span className="relative">{v}</span>
                <span className="absolute left-0.5 top-0.5 text-[9px] font-normal text-white/25">
                  {i}
                </span>
              </div>
            );
          })}
        </div>

        {/* Pointer markers slide along the row. */}
        {pointerEntries.map(([name, idx]) => {
          const order = stackOrder[idx] ?? 0;
          stackOrder[idx] = order + 1;
          return (
            <motion.div
              key={name}
              className="absolute flex flex-col items-center"
              style={{ top: CELL + 2 + order * 18, width: CELL }}
              initial={false}
              animate={{ x: idx * STEP }}
              transition={{ type: 'spring', stiffness: 360, damping: 30 }}
            >
              {order === 0 && (
                <div
                  className="h-0 w-0 border-x-[5px] border-b-[7px] border-x-transparent"
                  style={{ borderBottomColor: pointerColor(name) }}
                />
              )}
              <span
                className="text-[11px] font-bold leading-tight"
                style={{ color: pointerColor(name) }}
              >
                {name}
              </span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
