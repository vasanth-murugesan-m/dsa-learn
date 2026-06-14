import type { SolutionVariant } from '@/types';

export const binarySearchSolutions: Record<string, SolutionVariant[]> = {
  'binary-search': [
    {
      kind: 'brute',
      title: 'Linear scan',
      complexity: 'O(n) time · O(1) space',
      insight: 'Check every element left to right. Correct, but ignores that the array is sorted — binary search halves the work each step.',
      code: `function search(nums, target) {
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] === target) return i;
  }
  return -1;
}`,
    },
  ],
  'ceiling-of-a-number': [
    {
      kind: 'brute',
      title: 'Linear scan',
      complexity: 'O(n) time · O(1) space',
      insight: 'Walk until the first element ≥ key. The binary-search version jumps straight to that boundary in O(log n).',
      code: `function searchCeiling(arr, key) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] >= key) return i;
  }
  return -1;
}`,
    },
  ],
};
