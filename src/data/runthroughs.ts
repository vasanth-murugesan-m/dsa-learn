import type { InteractiveProblem, Problem } from '@/types';
import { problemsByPattern } from '@/data/problems';

/**
 * The clearest teaching example to animate for each pattern that has an
 * array-based step-by-step run-through. Patterns absent here (trees, graphs,
 * heaps, DP, …) have no array visualizer yet and fall back to the static
 * blueprint.
 */
const CURATED: Record<string, string> = {
  'sliding-window': 'max-sum-subarray-k',
  'two-pointers': 'two-sum-ii',
  'binary-search': 'binary-search',
  'cyclic-sort': 'cyclic-sort',
  'bitwise-xor': 'single-number',
};

/** A problem whose reference solution can drive the ArrayVisualizer animation. */
function animatable(p: Problem): p is InteractiveProblem {
  const ip = p as InteractiveProblem;
  return typeof ip.solution === 'function' && !!ip.vizInput;
}

/**
 * Pick a representative problem whose reference solution animates step by step,
 * or `undefined` if this pattern has no array-based run-through yet.
 */
export function runthroughProblemFor(patternId: string): InteractiveProblem | undefined {
  const inPattern = problemsByPattern(patternId);
  const curatedId = CURATED[patternId];
  const curated = curatedId ? inPattern.find((p) => p.id === curatedId) : undefined;
  const pick = curated ?? inPattern.find(animatable);
  return pick && animatable(pick) ? pick : undefined;
}
