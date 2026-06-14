import type { InteractiveProblem, Language } from '@/types';

/**
 * A blank starting template for a problem in the given language — just the
 * function signature and a hint comment, never any logic. This is what the
 * editor loads by default so the user writes the solution from scratch.
 */
export function makeStub(problem: InteractiveProblem, lang: Language = 'javascript'): string {
  const args = problem.argNames.join(', ');
  if (lang === 'python') {
    return `def ${problem.functionName}(${args}):\n    # Write your solution here\n    pass`;
  }
  return `function ${problem.functionName}(${args}) {\n  // Write your solution here\n\n}`;
}
