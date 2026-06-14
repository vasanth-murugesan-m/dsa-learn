import { useEffect, useState } from 'react';
import { Pause, Play, RotateCcw, SkipBack, SkipForward } from 'lucide-react';
import type { TraceFrame } from '@/types';
import { ArrayVisualizer } from './ArrayVisualizer';

const SPEEDS = [
  { label: '0.5×', ms: 1600 },
  { label: '1×', ms: 900 },
  { label: '2×', ms: 450 },
];

function formatResult(r: TraceFrame['result']): string {
  if (Array.isArray(r)) return `[${r.join(', ')}]`;
  if (typeof r === 'boolean') return r ? 'true' : 'false';
  return String(r);
}

export function VisualizerPlayer({ frames }: { frames: TraceFrame[] }) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [speedIdx, setSpeedIdx] = useState(1);

  const last = frames.length - 1;
  const frame = frames[Math.min(index, last)];

  // Restart playback whenever a fresh trace is supplied.
  useEffect(() => {
    setIndex(0);
    setPlaying(true);
  }, [frames]);

  useEffect(() => {
    if (!playing || index >= last) return;
    const t = setTimeout(() => setIndex((i) => i + 1), SPEEDS[speedIdx].ms);
    return () => clearTimeout(t);
  }, [playing, index, last, speedIdx]);

  useEffect(() => {
    if (index >= last) setPlaying(false);
  }, [index, last]);

  if (frames.length === 0) {
    return (
      <div className="grid h-40 place-items-center text-sm text-white/40">
        No animation available for this problem.
      </div>
    );
  }

  const togglePlay = () => {
    if (index >= last) {
      setIndex(0);
      setPlaying(true);
    } else {
      setPlaying((p) => !p);
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="overflow-x-auto rounded-xl border border-border bg-bg/40 px-4 py-7">
        <div className="min-w-max">
          <ArrayVisualizer frame={frame} />
        </div>
      </div>

      <div className="min-h-[3.5rem] rounded-xl border border-border bg-surface/60 px-4 py-3">
        <div className="flex items-start gap-2">
          <span className="mt-0.5 shrink-0 rounded bg-brand/15 px-1.5 py-0.5 font-mono text-[11px] text-brand-soft">
            {index + 1}/{frames.length}
          </span>
          <p className="text-sm leading-relaxed text-white/80">{frame.note}</p>
        </div>
        {frame.result !== null && frame.result !== undefined && (
          <div className="mt-2 inline-flex items-center gap-1.5 rounded-md bg-emerald-500/10 px-2 py-0.5 text-xs text-emerald-300 ring-1 ring-emerald-500/30">
            result = <span className="font-mono font-semibold">{formatResult(frame.result)}</span>
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-1">
          <button
            onClick={() => {
              setPlaying(false);
              setIndex(0);
            }}
            className="grid h-9 w-9 place-items-center rounded-lg border border-border bg-surface text-white/70 transition hover:text-white"
            title="Restart"
          >
            <RotateCcw size={15} />
          </button>
          <button
            onClick={() => {
              setPlaying(false);
              setIndex((i) => Math.max(0, i - 1));
            }}
            className="grid h-9 w-9 place-items-center rounded-lg border border-border bg-surface text-white/70 transition hover:text-white"
            title="Step back"
          >
            <SkipBack size={15} />
          </button>
          <button
            onClick={togglePlay}
            className="grid h-9 w-9 place-items-center rounded-lg bg-brand text-bg shadow-lg shadow-brand/30 transition hover:brightness-110"
            title={playing ? 'Pause' : 'Play'}
          >
            {playing ? <Pause size={16} /> : <Play size={16} />}
          </button>
          <button
            onClick={() => {
              setPlaying(false);
              setIndex((i) => Math.min(last, i + 1));
            }}
            className="grid h-9 w-9 place-items-center rounded-lg border border-border bg-surface text-white/70 transition hover:text-white"
            title="Step forward"
          >
            <SkipForward size={15} />
          </button>
        </div>

        <input
          type="range"
          min={0}
          max={last}
          value={index}
          onChange={(e) => {
            setPlaying(false);
            setIndex(Number(e.target.value));
          }}
          className="h-1.5 flex-1 cursor-pointer appearance-none rounded-full bg-border accent-brand"
        />

        <div className="flex items-center gap-1 rounded-lg border border-border bg-surface p-0.5">
          {SPEEDS.map((s, i) => (
            <button
              key={s.label}
              onClick={() => setSpeedIdx(i)}
              className={`rounded-md px-2 py-1 text-xs font-medium transition ${
                speedIdx === i ? 'bg-brand text-bg' : 'text-white/50 hover:text-white'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
