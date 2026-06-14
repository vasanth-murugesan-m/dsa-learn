import type { ArgType, Language, ReturnType, TestCase } from '@/types';

export interface WorkerRequest {
  language: Language;
  code: string;
  functionName: string;
  argNames: string[];
  testCases: TestCase[];
  /** Per-argument codec for non-plain inputs (linked lists, trees, …). */
  argTypes?: Partial<Record<string, ArgType>>;
  /** Codec for a non-plain return value. */
  returnType?: ReturnType;
  /** Compare results as multisets, for "any order" problems. */
  unordered?: boolean;
}

export interface CaseResult {
  index: number;
  input: Record<string, unknown>;
  expected: unknown;
  actual?: unknown;
  passed: boolean;
  error?: string;
}

export type RunResult =
  | { status: 'done'; passed: boolean; results: CaseResult[] }
  | { status: 'error'; message: string }
  | { status: 'timeout'; message: string };

/**
 * Intermediate progress a worker may emit before its final RunResult.
 * `loading` = a heavy runtime (Pyodide) is still downloading/initialising;
 * `running` = user code has started executing (the moment to arm the timeout).
 */
export type WorkerProgress = { status: 'loading' } | { status: 'running' };

export type WorkerMessage = RunResult | WorkerProgress;
