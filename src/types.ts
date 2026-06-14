export type Difficulty = 'Easy' | 'Medium' | 'Hard';

/** Languages the in-browser editor + runner support. */
export type Language = 'javascript' | 'python';

export type CellValue = number | string;
export type ResultValue = CellValue | CellValue[] | boolean | null;

/** A single frame of an algorithm animation — a self-contained snapshot. */
export interface TraceFrame {
  array: CellValue[];
  pointers: Record<string, number>;
  window: [number, number] | null;
  highlight: number[];
  compare: [number, number] | null;
  result: ResultValue;
  note: string;
}

/** The recording API that reference solutions call to emit animation frames. */
export interface TracerAPI {
  init(arr: CellValue[]): void;
  setPointer(name: string, idx: number): void;
  removePointer(name: string): void;
  setWindow(l: number, r: number): void;
  clearWindow(): void;
  highlight(...idx: number[]): void;
  clearHighlight(): void;
  compare(i: number, j: number): void;
  clearCompare(): void;
  setResult(v: ResultValue): void;
  step(note: string): void;
}

export interface TestCase {
  input: Record<string, unknown>;
  expected: unknown;
}

/**
 * How a test-case argument (or the return value) is encoded in JSON vs. handed
 * to the user's function. `plain` passes through; the others bridge JSON arrays
 * to real linked-list / tree node graphs (see `lib/harness`).
 */
export type ArgType = 'plain' | 'list' | 'tree' | 'listArray' | 'listCycle';
export type ReturnType = 'plain' | 'list' | 'tree' | 'nodeVal';

/** Fields shared by every problem, interactive or study-only. */
export interface ProblemBase {
  id: string;
  patternId: string;
  title: string;
  difficulty: Difficulty;
  leetcodeUrl?: string;
  blurb: string;
  /** Full problem statement; supports simple **bold**, `code`, and newlines. */
  prompt: string;
  /** Example shown beneath the prompt. */
  examples: { input: string; output: string; note?: string }[];
  /** Optional prose walkthrough of the approach (supports RichText). */
  approach?: string;
  /** Optional Big-O note. */
  complexity?: string;
}

/** A problem you solve in-browser: editor + real tests, with an optional gated animation. */
export interface InteractiveProblem extends ProblemBase {
  kind?: 'interactive';
  functionName: string;
  argNames: string[];
  /** Per-argument codec when an argument isn't plain JSON (e.g. a linked list or tree). */
  argTypes?: Partial<Record<string, ArgType>>;
  /** Codec for the return value when it isn't plain JSON. */
  returnType?: ReturnType;
  /** Compare results as multisets — for "return in any order" problems. */
  unordered?: boolean;
  /** The full reference solution, shown on demand via "Show solution" (never the editor default). */
  solutionCode: string;
  testCases: TestCase[];
  /** Input fed to the reference solution to generate the animation (omit when there's no animation). */
  vizInput?: Record<string, unknown>;
  /** Tracer-driven reference used only to record the array animation; omit for non-array problems. */
  solution?: (input: Record<string, unknown>, t: TracerAPI) => unknown;
}

/**
 * A study-only problem for patterns the array visualizer can't animate yet
 * (linked lists, trees, graphs, heaps, intervals, DP). Shows the statement and a
 * read-only reference solution with an explanation, plus notes + progress.
 */
export interface StudyProblem extends ProblemBase {
  kind: 'study';
  /** Reference solution shown read-only (never executed). */
  referenceCode: string;
}

export type Problem = InteractiveProblem | StudyProblem;

export const isStudyProblem = (p: Problem): p is StudyProblem => p.kind === 'study';

/** The three teaching tiers a problem's solution can be shown at. */
export type SolutionKind = 'brute' | 'pattern' | 'optimized';

/**
 * One read-only, fully-runnable solution at a given tier. `code` follows the
 * same contract as `InteractiveProblem.solutionCode` (defines `functionName`
 * taking `argNames`), so the validator runs every variant against the test
 * cases — a tier that doesn't pass is a bug, not a teaching aid.
 */
export interface SolutionVariant {
  kind: SolutionKind;
  /** Short label, e.g. "Brute force" or "Two Pointers". */
  title: string;
  code: string;
  /** Big-O for this tier, e.g. "O(n²) time · O(1) space". */
  complexity?: string;
  /** One-line idea or trade-off versus the other tiers. */
  insight?: string;
}

export type ExplainerKey =
  | 'two-pointers'
  | 'sliding-window'
  | 'fast-slow'
  | 'binary-search'
  | 'bfs'
  | 'cyclic-sort'
  | 'merge-intervals'
  | 'linkedlist-reversal'
  | 'tree-dfs'
  | 'two-heaps'
  | 'subsets'
  | 'bitwise-xor'
  | 'top-k-elements'
  | 'k-way-merge'
  | 'knapsack'
  | 'topological-sort';

export interface Pattern {
  id: string;
  name: string;
  tagline: string;
  /** lucide-react icon name */
  icon: string;
  /** gradient pair for the card accent */
  gradient: [string, string];
  summary: string;
  whenToUse: string[];
  recognitionCues: string[];
  complexity: string;
  /** Ordered, plain-English walkthrough of how the pattern mechanically works. */
  howItWorks?: string[];
  /** Bespoke animated explainer; omit for study patterns to show the concept card. */
  explainer?: ExplainerKey;
}
