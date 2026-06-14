import type { Problem } from '@/types';
import { slidingWindowProblems } from './slidingWindow';
import { twoPointersProblems } from './twoPointers';
import { fastSlowProblems } from './fastSlow';
import { mergeIntervalsProblems } from './mergeIntervals';
import { cyclicSortProblems } from './cyclicSort';
import { linkedListReversalProblems } from './linkedListReversal';
import { treeBfsProblems } from './treeBfs';
import { treeDfsProblems } from './treeDfs';
import { twoHeapsProblems } from './twoHeaps';
import { subsetsProblems } from './subsets';
import { binarySearchProblems } from './binarySearch';
import { bitwiseXorProblems } from './bitwiseXor';
import { topKElementsProblems } from './topKElements';
import { kWayMergeProblems } from './kWayMerge';
import { knapsackProblems } from './knapsack';
import { topologicalSortProblems } from './topologicalSort';

export const problems: Problem[] = [
  ...slidingWindowProblems,
  ...twoPointersProblems,
  ...fastSlowProblems,
  ...mergeIntervalsProblems,
  ...cyclicSortProblems,
  ...linkedListReversalProblems,
  ...treeBfsProblems,
  ...treeDfsProblems,
  ...twoHeapsProblems,
  ...subsetsProblems,
  ...binarySearchProblems,
  ...bitwiseXorProblems,
  ...topKElementsProblems,
  ...kWayMergeProblems,
  ...knapsackProblems,
  ...topologicalSortProblems,
];

export const problemById = (id: string): Problem | undefined =>
  problems.find((p) => p.id === id);

export const problemsByPattern = (patternId: string): Problem[] =>
  problems.filter((p) => p.patternId === patternId);
