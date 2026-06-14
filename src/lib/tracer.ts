import type { CellValue, ResultValue, TraceFrame, TracerAPI } from '@/types';

/**
 * Records a sequence of self-contained frames as a reference solution runs.
 * Each call to `step(note)` snapshots the current state into the frame list,
 * which the visualizer later replays as a step-by-step animation.
 */
export class Tracer implements TracerAPI {
  private array: CellValue[] = [];
  private pointers: Record<string, number> = {};
  private window: [number, number] | null = null;
  private highlighted: number[] = [];
  private compared: [number, number] | null = null;
  private result: ResultValue = null;

  readonly frames: TraceFrame[] = [];

  init(arr: CellValue[]): void {
    // Store the reference (not a copy) so in-place mutations — e.g. swaps in
    // cyclic sort or the Dutch-flag partition — are reflected when step() snapshots.
    this.array = arr;
  }

  setPointer(name: string, idx: number): void {
    this.pointers[name] = idx;
  }

  removePointer(name: string): void {
    delete this.pointers[name];
  }

  setWindow(l: number, r: number): void {
    this.window = [l, r];
  }

  clearWindow(): void {
    this.window = null;
  }

  highlight(...idx: number[]): void {
    this.highlighted = idx;
  }

  clearHighlight(): void {
    this.highlighted = [];
  }

  compare(i: number, j: number): void {
    this.compared = [i, j];
  }

  clearCompare(): void {
    this.compared = null;
  }

  setResult(v: ResultValue): void {
    this.result = v;
  }

  step(note: string): void {
    this.frames.push({
      array: [...this.array],
      pointers: { ...this.pointers },
      window: this.window ? [...this.window] : null,
      highlight: [...this.highlighted],
      compare: this.compared ? [...this.compared] : null,
      result: this.result,
      note,
    });
  }
}

/** Run a reference solution against an input and collect its animation frames. */
export function recordTrace(
  solution: (input: Record<string, unknown>, t: TracerAPI) => unknown,
  input: Record<string, unknown>,
): TraceFrame[] {
  const tracer = new Tracer();
  try {
    // Clone so a solution that mutates its array in place never corrupts the
    // original vizInput (recordTrace may run again on re-render).
    solution(structuredClone(input), tracer);
  } catch {
    // A broken reference solution shouldn't crash the UI; return what we have.
  }
  return tracer.frames;
}
