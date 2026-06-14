import type { SolutionVariant } from '@/types';

/**
 * Extra solution tiers for Two Pointers problems. The canonical pattern tier is
 * synthesised from each problem's own `solutionCode`, so these files only carry
 * the *additional* brute-force / optimized approaches. Every `code` string is
 * run against the problem's test cases by `npm run validate`.
 */
export const twoPointersSolutions: Record<string, SolutionVariant[]> = {
  'two-sum-ii': [
    {
      kind: 'brute',
      title: 'Brute force',
      complexity: 'O(n²) time · O(1) space',
      insight: 'Try every pair (i, j). Simple, but quadratic — ignores that the array is sorted.',
      code: `function twoSum(numbers, target) {
  for (let i = 0; i < numbers.length; i++) {
    for (let j = i + 1; j < numbers.length; j++) {
      if (numbers[i] + numbers[j] === target) return [i + 1, j + 1];
    }
  }
  return [];
}`,
    },
    {
      kind: 'optimized',
      title: 'Hash map (one pass)',
      complexity: 'O(n) time · O(n) space',
      insight: 'Works even when the array is NOT sorted — trades O(n) memory for the sorted-only two-pointer trick.',
      code: `function twoSum(numbers, target) {
  const seen = new Map();
  for (let i = 0; i < numbers.length; i++) {
    const need = target - numbers[i];
    if (seen.has(need)) return [seen.get(need) + 1, i + 1];
    seen.set(numbers[i], i);
  }
  return [];
}`,
    },
  ],
  'container-most-water': [
    {
      kind: 'brute',
      title: 'Brute force',
      complexity: 'O(n²) time · O(1) space',
      insight: 'Measure every pair of walls. Correct but quadratic; the two-pointer sweep proves you can skip most pairs.',
      code: `function maxArea(height) {
  let best = 0;
  for (let i = 0; i < height.length; i++) {
    for (let j = i + 1; j < height.length; j++) {
      best = Math.max(best, Math.min(height[i], height[j]) * (j - i));
    }
  }
  return best;
}`,
    },
  ],
  'triplet-sum-to-zero': [
    {
      kind: 'brute',
      title: 'Brute force',
      complexity: 'O(n³) time · O(n) space',
      insight: 'Sort, then test every (i, j, k) triple, skipping duplicates at each level. The pattern replaces the inner two loops with one two-pointer scan.',
      code: `function threeSum(nums) {
  const a = nums.slice().sort((x, y) => x - y);
  const res = [];
  for (let i = 0; i < a.length - 2; i++) {
    if (i > 0 && a[i] === a[i - 1]) continue;
    for (let j = i + 1; j < a.length - 1; j++) {
      if (j > i + 1 && a[j] === a[j - 1]) continue;
      for (let k = j + 1; k < a.length; k++) {
        if (k > j + 1 && a[k] === a[k - 1]) continue;
        if (a[i] + a[j] + a[k] === 0) res.push([a[i], a[j], a[k]]);
      }
    }
  }
  return res;
}`,
    },
  ],
};
