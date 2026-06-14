import type { SolutionVariant } from '@/types';

export const slidingWindowSolutions: Record<string, SolutionVariant[]> = {
  'max-sum-subarray-k': [
    {
      kind: 'brute',
      title: 'Brute force',
      complexity: 'O(n·k) time · O(1) space',
      insight: 'Re-add all k elements for every window. The pattern reuses the previous sum (+entering −leaving) to make each slide O(1).',
      code: `function maxSumK(arr, k) {
  let best = -Infinity;
  for (let i = 0; i + k <= arr.length; i++) {
    let sum = 0;
    for (let j = i; j < i + k; j++) sum += arr[j];
    best = Math.max(best, sum);
  }
  return best;
}`,
    },
  ],
  'longest-substring-no-repeat': [
    {
      kind: 'brute',
      title: 'Brute force',
      complexity: 'O(n²) time · O(n) space',
      insight: 'From each start, extend until a repeat appears. The window version never restarts — it only shrinks the left edge.',
      code: `function lengthOfLongestSubstring(s) {
  let best = 0;
  for (let i = 0; i < s.length; i++) {
    const seen = new Set();
    for (let j = i; j < s.length; j++) {
      if (seen.has(s[j])) break;
      seen.add(s[j]);
      best = Math.max(best, j - i + 1);
    }
  }
  return best;
}`,
    },
  ],
  'smallest-subarray-sum': [
    {
      kind: 'brute',
      title: 'Brute force',
      complexity: 'O(n²) time · O(1) space',
      insight: 'For each start, grow until the sum is enough. The window version shares work across starts for a single O(n) pass.',
      code: `function smallestSubarrayWithSum(target, nums) {
  let minLen = Infinity;
  for (let i = 0; i < nums.length; i++) {
    let sum = 0;
    for (let j = i; j < nums.length; j++) {
      sum += nums[j];
      if (sum >= target) {
        minLen = Math.min(minLen, j - i + 1);
        break;
      }
    }
  }
  return minLen === Infinity ? 0 : minLen;
}`,
    },
  ],
};
