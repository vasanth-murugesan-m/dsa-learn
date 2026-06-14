import type { SolutionVariant } from '@/types';

export const bitwiseXorSolutions: Record<string, SolutionVariant[]> = {
  'find-missing-number-xor': [
    {
      kind: 'brute',
      title: 'Hash set',
      complexity: 'O(n) time · O(n) space',
      insight: 'Drop every value in a set, then scan 1..n for the absentee. Linear, but needs extra memory.',
      code: `function findMissingNumber(arr) {
  const present = new Set(arr);
  const n = arr.length + 1;
  for (let v = 1; v <= n; v++) {
    if (!present.has(v)) return v;
  }
  return -1;
}`,
    },
    {
      kind: 'optimized',
      title: 'Gauss sum',
      complexity: 'O(n) time · O(1) space',
      insight: 'Expected sum 1..n minus the actual sum is the missing value — O(1) space, but the sum can overflow for huge n (why the XOR tier exists).',
      code: `function findMissingNumber(arr) {
  const n = arr.length + 1;
  let total = (n * (n + 1)) / 2;
  for (const v of arr) total -= v;
  return total;
}`,
    },
  ],
  'single-number': [
    {
      kind: 'brute',
      title: 'Count with a map',
      complexity: 'O(n) time · O(n) space',
      insight: 'Tally each value, then return the one seen once. The XOR tier reaches the same answer with zero extra memory.',
      code: `function singleNumber(nums) {
  const count = new Map();
  for (const n of nums) count.set(n, (count.get(n) || 0) + 1);
  for (const [n, c] of count) {
    if (c === 1) return n;
  }
  return -1;
}`,
    },
  ],
};
