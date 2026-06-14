import { compareResult, decodeArg, encodeResult, NODE_DEFS } from './harness';
import type { CaseResult, RunResult, WorkerRequest } from './runnerTypes';

// Minimal view of the worker global, avoiding DOM/WebWorker lib conflicts.
const ctx = self as unknown as {
  onmessage: ((e: MessageEvent<WorkerRequest>) => void) | null;
  postMessage: (msg: RunResult) => void;
};

ctx.onmessage = (e) => {
  const { code, functionName, argNames, testCases, argTypes, returnType, unordered } = e.data;

  let fn: ((...args: unknown[]) => unknown) | undefined;
  try {
    // The user's code runs in the worker's isolated scope (no DOM access).
    // NODE_DEFS gives them LeetCode-style `ListNode` / `TreeNode` constructors.
    const factory = new Function(
      `"use strict";\n${NODE_DEFS}\n${code}\n;return typeof ${functionName} === 'function' ? ${functionName} : undefined;`,
    );
    fn = factory() as ((...args: unknown[]) => unknown) | undefined;
  } catch (err) {
    ctx.postMessage({
      status: 'error',
      message: `Syntax error: ${err instanceof Error ? err.message : String(err)}`,
    });
    return;
  }

  if (typeof fn !== 'function') {
    ctx.postMessage({
      status: 'error',
      message: `Could not find a function named "${functionName}". Declare it at the top level.`,
    });
    return;
  }

  const results: CaseResult[] = testCases.map((tc, index) => {
    // Decode each argument (plain values are deep-cloned so a mutating
    // solution can't leak state into the next test case).
    const args = argNames.map((n) => {
      const type = argTypes?.[n] ?? 'plain';
      if (type === 'plain') {
        try {
          return structuredClone(tc.input[n]);
        } catch {
          return tc.input[n];
        }
      }
      return decodeArg(tc.input[n], type);
    });
    try {
      const actual = encodeResult(fn!(...args), returnType);
      return {
        index,
        input: tc.input,
        expected: tc.expected,
        actual,
        passed: compareResult(actual, tc.expected, unordered),
      };
    } catch (err) {
      return {
        index,
        input: tc.input,
        expected: tc.expected,
        passed: false,
        error: err instanceof Error ? err.message : String(err),
      };
    }
  });

  ctx.postMessage({
    status: 'done',
    passed: results.every((r) => r.passed),
    results,
  });
};
