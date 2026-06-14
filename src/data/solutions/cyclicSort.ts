import type { SolutionVariant } from '@/types';

export const cyclicSortSolutions: Record<string, SolutionVariant[]> = {
  'find-missing-number': [
    {
      kind: 'brute',
      title: 'Hash set',
      complexity: 'O(n) time · O(n) space',
      insight: 'Drop the values in a set, then scan 0..n for the gap. The cyclic-sort version needs no extra memory.',
      code: `function findMissingNumber(nums) {
  const present = new Set(nums);
  for (let v = 0; v <= nums.length; v++) {
    if (!present.has(v)) return v;
  }
  return nums.length;
}`,
    },
    {
      kind: 'optimized',
      title: 'Gauss sum',
      complexity: 'O(n) time · O(1) space',
      insight: 'Expected sum 0..n minus the actual sum is the missing value — one pass, no extra array, no swaps.',
      code: `function findMissingNumber(nums) {
  const n = nums.length;
  let total = (n * (n + 1)) / 2;
  for (const v of nums) total -= v;
  return total;
}`,
    },
  ],
  'find-duplicate-number': [
    {
      kind: 'brute',
      title: 'Hash set',
      complexity: 'O(n) time · O(n) space',
      insight: 'Remember what you have seen; the first repeat is the answer. Simple, but uses O(n) memory and mutates nothing.',
      code: `function findDuplicate(nums) {
  const seen = new Set();
  for (const n of nums) {
    if (seen.has(n)) return n;
    seen.add(n);
  }
  return -1;
}`,
    },
    {
      kind: 'optimized',
      title: "Floyd's cycle detection",
      complexity: 'O(n) time · O(1) space',
      insight: 'Treat each value as a "next index" pointer; the duplicate forces a cycle whose entrance is the answer — O(1) space AND leaves the array untouched.',
      code: `function findDuplicate(nums) {
  let slow = nums[0];
  let fast = nums[0];
  do {
    slow = nums[slow];
    fast = nums[nums[fast]];
  } while (slow !== fast);
  slow = nums[0];
  while (slow !== fast) {
    slow = nums[slow];
    fast = nums[fast];
  }
  return slow;
}`,
    },
  ],
};
