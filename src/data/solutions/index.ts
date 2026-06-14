import type { InteractiveProblem, SolutionKind, SolutionVariant } from '@/types';
import { patternById } from '@/data/patterns';
import { twoPointersSolutions } from './twoPointers';
import { slidingWindowSolutions } from './slidingWindow';
import { binarySearchSolutions } from './binarySearch';
import { bitwiseXorSolutions } from './bitwiseXor';
import { cyclicSortSolutions } from './cyclicSort';

/**
 * Extra solution tiers (brute / optimized) keyed by problem id. The `pattern`
 * tier is NOT stored here — it's synthesised from the problem's own
 * `solutionCode` by `solutionTiers`, so every problem has at least that tier and
 * we never duplicate the canonical solution.
 */
export const solutionsByProblem: Record<string, SolutionVariant[]> = {
  ...twoPointersSolutions,
  ...slidingWindowSolutions,
  ...binarySearchSolutions,
  ...bitwiseXorSolutions,
  ...cyclicSortSolutions,
};

/** Just the authored extras for a problem (no synthesised pattern tier). */
export const extraSolutionsFor = (id: string): SolutionVariant[] =>
  solutionsByProblem[id] ?? [];

const ORDER: Record<SolutionKind, number> = { brute: 0, pattern: 1, optimized: 2 };

/**
 * The full, ordered tier list shown in the UI: authored extras plus a `pattern`
 * tier built from `solutionCode` (unless an explicit `pattern` variant was
 * authored). Always returns at least one tier.
 */
export function solutionTiers(problem: InteractiveProblem): SolutionVariant[] {
  const extras = extraSolutionsFor(problem.id);
  const tiers = [...extras];
  if (!tiers.some((v) => v.kind === 'pattern')) {
    const patternName = patternById(problem.patternId)?.name;
    tiers.push({
      kind: 'pattern',
      title: patternName ?? 'Pattern solution',
      code: problem.solutionCode,
      complexity: problem.complexity,
      insight: 'The canonical pattern approach — the one this problem is here to teach.',
    });
  }
  return tiers.sort((a, b) => ORDER[a.kind] - ORDER[b.kind]);
}
