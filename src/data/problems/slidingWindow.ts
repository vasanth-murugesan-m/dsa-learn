import type { Problem } from '@/types';

export const slidingWindowProblems: Problem[] = [
  {
    id: 'max-sum-subarray-k',
    patternId: 'sliding-window',
    title: 'Maximum Sum Subarray of Size K',
    difficulty: 'Easy',
    leetcodeUrl: 'https://leetcode.com/problems/maximum-average-subarray-i/',
    blurb: 'Slide a fixed-size window and track the largest running sum.',
    prompt:
      'Given an array `arr` and a window size `k`, return the maximum sum of any contiguous subarray of length `k`. Instead of recomputing each window, add the entering element and subtract the leaving one.',
    examples: [
      { input: 'arr = [2,1,5,1,3,2], k = 3', output: '9', note: 'subarray [5,1,3]' },
      { input: 'arr = [2,3,4,1,5], k = 2', output: '7', note: 'subarray [3,4]' },
    ],
    functionName: 'maxSumK',
    argNames: ['arr', 'k'],
    solutionCode: `function maxSumK(arr, k) {
  let windowSum = 0;
  for (let i = 0; i < k; i++) windowSum += arr[i];

  let best = windowSum;
  for (let end = k; end < arr.length; end++) {
    windowSum += arr[end] - arr[end - k];
    best = Math.max(best, windowSum);
  }
  return best;
}`,
    testCases: [
      { input: { arr: [2, 1, 5, 1, 3, 2], k: 3 }, expected: 9 },
      { input: { arr: [2, 3, 4, 1, 5], k: 2 }, expected: 7 },
      { input: { arr: [1, 1, 1, 1], k: 2 }, expected: 2 },
      { input: { arr: [5], k: 1 }, expected: 5 },
      { input: { arr: [-1, -2, -3, -4], k: 2 }, expected: -3 },
    ],
    vizInput: { arr: [2, 1, 5, 1, 3, 2], k: 3 },
    solution: (input, t) => {
      const arr = input.arr as number[];
      const k = input.k as number;
      t.init(arr);
      let windowSum = 0;
      for (let i = 0; i < k; i++) {
        windowSum += arr[i];
        t.setWindow(0, i);
        t.step(`Build the first window: add ${arr[i]}, sum = ${windowSum}.`);
      }
      let best = windowSum;
      t.setResult(best);
      t.step(`First window sum = ${best}.`);
      for (let end = k; end < arr.length; end++) {
        const start = end - k + 1;
        windowSum += arr[end] - arr[end - k];
        t.setWindow(start, end);
        t.step(`Slide: +${arr[end]} −${arr[end - k]} → sum = ${windowSum}.`);
        if (windowSum > best) {
          best = windowSum;
          t.setResult(best);
          t.step(`New best window sum = ${best}.`);
        }
      }
      t.step(`Maximum window sum = ${best}.`);
      return best;
    },
  },
  {
    id: 'longest-substring-no-repeat',
    patternId: 'sliding-window',
    title: 'Longest Substring Without Repeating Characters',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/longest-substring-without-repeating-characters/',
    blurb: 'Grow a window of unique characters, shrinking when a duplicate appears.',
    prompt:
      'Return the length of the longest substring of `s` with all distinct characters. Expand the window to the right; when a duplicate enters, shrink from the left until the window is unique again.',
    examples: [
      { input: 's = "abcabcbb"', output: '3', note: '"abc"' },
      { input: 's = "bbbbb"', output: '1', note: '"b"' },
      { input: 's = "pwwkew"', output: '3', note: '"wke"' },
    ],
    functionName: 'lengthOfLongestSubstring',
    argNames: ['s'],
    solutionCode: `function lengthOfLongestSubstring(s) {
  const seen = new Set();
  let left = 0;
  let best = 0;

  for (let right = 0; right < s.length; right++) {
    while (seen.has(s[right])) {
      seen.delete(s[left]);
      left++;
    }
    seen.add(s[right]);
    best = Math.max(best, right - left + 1);
  }
  return best;
}`,
    testCases: [
      { input: { s: 'abcabcbb' }, expected: 3 },
      { input: { s: 'bbbbb' }, expected: 1 },
      { input: { s: 'pwwkew' }, expected: 3 },
      { input: { s: '' }, expected: 0 },
      { input: { s: 'dvdf' }, expected: 3 },
      { input: { s: 'tmmzuxt' }, expected: 5 },
    ],
    vizInput: { s: 'abcabcbb' },
    solution: (input, t) => {
      const s = input.s as string;
      t.init(s.split(''));
      const seen = new Set<string>();
      let left = 0;
      let best = 0;
      if (s.length === 0) {
        t.setResult(0);
        t.step('Empty string → length 0.');
        return 0;
      }
      for (let right = 0; right < s.length; right++) {
        t.setPointer('R', right);
        while (seen.has(s[right])) {
          seen.delete(s[left]);
          t.step(`Duplicate '${s[right]}' → drop '${s[left]}', shrink from left.`);
          left++;
          t.setPointer('L', left);
        }
        seen.add(s[right]);
        t.setWindow(left, right);
        const len = right - left + 1;
        if (len > best) {
          best = len;
          t.setResult(best);
          t.step(`Add '${s[right]}' → window "${s.slice(left, right + 1)}" length ${len} ← new best.`);
        } else {
          t.step(`Add '${s[right]}' → window length ${len} (best ${best}).`);
        }
      }
      t.step(`Longest unique substring length = ${best}.`);
      return best;
    },
  },
  {
    id: 'smallest-subarray-sum',
    patternId: 'sliding-window',
    title: 'Smallest Subarray With a Given Sum',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/minimum-size-subarray-sum/',
    blurb: 'Grow the window until the sum is enough, then shrink it as small as possible.',
    prompt:
      'Given an array of positive numbers `nums` and a positive `target`, return the length of the **smallest** contiguous subarray whose sum is `≥ target`. Return `0` if no such subarray exists. Expand the window on the right; whenever the sum is large enough, shrink from the left to minimise the length.',
    examples: [
      { input: 'target = 7, nums = [2,1,5,2,3,2]', output: '2', note: 'subarray [5,2]' },
      { input: 'target = 7, nums = [2,1,5,2,8]', output: '1', note: 'subarray [8]' },
    ],
    functionName: 'smallestSubarrayWithSum',
    argNames: ['target', 'nums'],
    solutionCode: `function smallestSubarrayWithSum(target, nums) {
  let windowSum = 0;
  let minLen = Infinity;
  let start = 0;

  for (let end = 0; end < nums.length; end++) {
    windowSum += nums[end];
    while (windowSum >= target) {
      minLen = Math.min(minLen, end - start + 1);
      windowSum -= nums[start];
      start++;
    }
  }
  return minLen === Infinity ? 0 : minLen;
}`,
    testCases: [
      { input: { target: 7, nums: [2, 1, 5, 2, 3, 2] }, expected: 2 },
      { input: { target: 7, nums: [2, 1, 5, 2, 8] }, expected: 1 },
      { input: { target: 8, nums: [3, 4, 1, 1, 6] }, expected: 3 },
      { input: { target: 8, nums: [1, 1, 1] }, expected: 0 },
      { input: { target: 1, nums: [5] }, expected: 1 },
    ],
    vizInput: { target: 7, nums: [2, 1, 5, 2, 3, 2] },
    solution: (input, t) => {
      const target = input.target as number;
      const nums = input.nums as number[];
      t.init(nums);
      let windowSum = 0;
      let minLen = Infinity;
      let start = 0;
      t.setPointer('L', 0);
      t.step(`Find the shortest window with sum ≥ ${target}.`);
      for (let end = 0; end < nums.length; end++) {
        windowSum += nums[end];
        t.setPointer('R', end);
        t.setWindow(start, end);
        t.step(`Add ${nums[end]} → window sum = ${windowSum}.`);
        while (windowSum >= target) {
          const len = end - start + 1;
          if (len < minLen) {
            minLen = len;
            t.setResult(minLen);
            t.step(`Sum ${windowSum} ≥ ${target} → length ${len} ← new best.`);
          } else {
            t.step(`Sum ${windowSum} ≥ ${target} → length ${len} (best ${minLen}).`);
          }
          windowSum -= nums[start];
          start++;
          t.setPointer('L', start);
          if (start <= end) t.setWindow(start, end);
          else t.clearWindow();
          t.step(`Shrink: drop ${nums[start - 1]} → sum = ${windowSum}.`);
        }
      }
      const ans = minLen === Infinity ? 0 : minLen;
      t.clearWindow();
      t.setResult(ans);
      t.step(`Smallest subarray length = ${ans}.`);
      return ans;
    },
  },
  {
    id: 'longest-substring-k-distinct',
    patternId: 'sliding-window',
    title: 'Longest Substring With K Distinct Characters',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/longest-substring-with-at-most-k-distinct-characters/',
    blurb: 'Keep a window with at most K distinct characters, tracking the longest seen.',
    prompt:
      'Given a string `str` and a number `k`, return the length of the longest substring that contains **no more than `k` distinct characters**. Use a frequency map for the window; when it holds more than `k` distinct characters, shrink from the left until it fits again.',
    examples: [
      { input: 'str = "araaci", k = 2', output: '4', note: '"araa"' },
      { input: 'str = "araaci", k = 1', output: '2', note: '"aa"' },
      { input: 'str = "cbbebi", k = 3', output: '5', note: '"cbbeb" or "bbebi"' },
    ],
    functionName: 'longestSubstringKDistinct',
    argNames: ['str', 'k'],
    solutionCode: `function longestSubstringKDistinct(str, k) {
  const freq = new Map();
  let start = 0;
  let best = 0;

  for (let end = 0; end < str.length; end++) {
    const c = str[end];
    freq.set(c, (freq.get(c) || 0) + 1);
    while (freq.size > k) {
      const left = str[start];
      freq.set(left, freq.get(left) - 1);
      if (freq.get(left) === 0) freq.delete(left);
      start++;
    }
    best = Math.max(best, end - start + 1);
  }
  return best;
}`,
    testCases: [
      { input: { str: 'araaci', k: 2 }, expected: 4 },
      { input: { str: 'araaci', k: 1 }, expected: 2 },
      { input: { str: 'cbbebi', k: 3 }, expected: 5 },
      { input: { str: '', k: 2 }, expected: 0 },
      { input: { str: 'abc', k: 0 }, expected: 0 },
    ],
    vizInput: { str: 'araaci', k: 2 },
    solution: (input, t) => {
      const str = input.str as string;
      const k = input.k as number;
      t.init(str.split(''));
      const freq = new Map<string, number>();
      let start = 0;
      let best = 0;
      if (str.length === 0) {
        t.setResult(0);
        t.step('Empty string → 0.');
        return 0;
      }
      for (let end = 0; end < str.length; end++) {
        const c = str[end];
        freq.set(c, (freq.get(c) ?? 0) + 1);
        t.setPointer('R', end);
        t.step(`Add '${c}' → ${freq.size} distinct character(s) in window.`);
        while (freq.size > k) {
          const left = str[start];
          freq.set(left, (freq.get(left) ?? 0) - 1);
          if (freq.get(left) === 0) freq.delete(left);
          start++;
          t.setPointer('L', start);
          t.step(`More than ${k} distinct → drop '${left}', shrink from left.`);
        }
        if (start <= end) t.setWindow(start, end);
        const len = end - start + 1;
        if (len > best) {
          best = len;
          t.setResult(best);
          t.step(`Window "${str.slice(start, end + 1)}" length ${len} ← new best.`);
        } else {
          t.step(`Window length ${len} (best ${best}).`);
        }
      }
      t.step(`Longest substring with ≤ ${k} distinct = ${best}.`);
      return best;
    },
  },
  {
    id: 'fruits-into-baskets',
    patternId: 'sliding-window',
    title: 'Fruits Into Baskets',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/fruit-into-baskets/',
    blurb: 'Longest subarray containing at most two distinct values.',
    prompt:
      'You walk past a row of fruit trees `fruits` and carry two baskets, each holding a single type of fruit. Return the maximum number of fruits you can pick from a **contiguous** run that uses at most **2 distinct types**. This is the longest subarray with no more than two distinct values.',
    examples: [
      { input: 'fruits = ["A","B","C","B","B","C"]', output: '5', note: '["B","C","B","B","C"]' },
      { input: 'fruits = ["A","B","C","A","C"]', output: '3', note: '["C","A","C"]' },
    ],
    functionName: 'fruitsIntoBaskets',
    argNames: ['fruits'],
    solutionCode: `function fruitsIntoBaskets(fruits) {
  const freq = new Map();
  let start = 0;
  let best = 0;

  for (let end = 0; end < fruits.length; end++) {
    freq.set(fruits[end], (freq.get(fruits[end]) || 0) + 1);
    while (freq.size > 2) {
      const left = fruits[start];
      freq.set(left, freq.get(left) - 1);
      if (freq.get(left) === 0) freq.delete(left);
      start++;
    }
    best = Math.max(best, end - start + 1);
  }
  return best;
}`,
    testCases: [
      { input: { fruits: ['A', 'B', 'C', 'B', 'B', 'C'] }, expected: 5 },
      { input: { fruits: ['A', 'B', 'C', 'A', 'C'] }, expected: 3 },
      { input: { fruits: ['A', 'A', 'A', 'A'] }, expected: 4 },
      { input: { fruits: ['A', 'B'] }, expected: 2 },
      { input: { fruits: ['A'] }, expected: 1 },
    ],
    vizInput: { fruits: ['A', 'B', 'C', 'B', 'B', 'C'] },
    solution: (input, t) => {
      const fruits = input.fruits as string[];
      t.init(fruits);
      const freq = new Map<string, number>();
      let start = 0;
      let best = 0;
      t.setPointer('L', 0);
      t.step('Keep a window holding at most 2 distinct fruit types.');
      for (let end = 0; end < fruits.length; end++) {
        freq.set(fruits[end], (freq.get(fruits[end]) ?? 0) + 1);
        t.setPointer('R', end);
        t.step(`Pick '${fruits[end]}' → ${freq.size} distinct type(s) in the window.`);
        while (freq.size > 2) {
          const left = fruits[start];
          freq.set(left, (freq.get(left) ?? 0) - 1);
          if (freq.get(left) === 0) freq.delete(left);
          start++;
          t.setPointer('L', start);
          t.step(`A 3rd type appeared → drop '${left}', shrink from the left.`);
        }
        t.setWindow(start, end);
        const len = end - start + 1;
        if (len > best) {
          best = len;
          t.setResult(best);
          t.step(`Window length ${len} ← new best.`);
        } else {
          t.step(`Window length ${len} (best ${best}).`);
        }
      }
      t.step(`Most fruit collected = ${best}.`);
      return best;
    },
  },
  {
    id: 'longest-char-replacement',
    patternId: 'sliding-window',
    title: 'Longest Repeating Character Replacement',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/longest-repeating-character-replacement/',
    blurb: 'Longest run of one letter when you may replace up to K characters.',
    prompt:
      'Given a string `s` of uppercase letters and an integer `k`, you may replace at most `k` characters with any letter. Return the length of the longest substring that can become a single repeated letter. Track the most frequent letter in the window; the window is valid while `(windowLength − maxFreq) ≤ k`.',
    examples: [
      { input: 's = "AABABBA", k = 1', output: '4', note: '"AABA" → "AAAA" or "ABBB"' },
      { input: 's = "ABAB", k = 2', output: '4' },
    ],
    functionName: 'characterReplacement',
    argNames: ['s', 'k'],
    solutionCode: `function characterReplacement(s, k) {
  const freq = new Map();
  let start = 0;
  let maxFreq = 0;
  let best = 0;

  for (let end = 0; end < s.length; end++) {
    const c = s[end];
    freq.set(c, (freq.get(c) || 0) + 1);
    maxFreq = Math.max(maxFreq, freq.get(c));
    if (end - start + 1 - maxFreq > k) {
      freq.set(s[start], freq.get(s[start]) - 1);
      start++;
    }
    best = Math.max(best, end - start + 1);
  }
  return best;
}`,
    testCases: [
      { input: { s: 'AABABBA', k: 1 }, expected: 4 },
      { input: { s: 'ABAB', k: 2 }, expected: 4 },
      { input: { s: 'AAAA', k: 0 }, expected: 4 },
      { input: { s: 'ABCDE', k: 1 }, expected: 2 },
      { input: { s: 'A', k: 0 }, expected: 1 },
    ],
    vizInput: { s: 'AABABBA', k: 1 },
    solution: (input, t) => {
      const s = input.s as string;
      const k = input.k as number;
      t.init(s.split(''));
      const freq = new Map<string, number>();
      let start = 0;
      let maxFreq = 0;
      let best = 0;
      t.setPointer('L', 0);
      t.step(`Grow a window; we may replace up to ${k} character(s).`);
      for (let end = 0; end < s.length; end++) {
        const c = s[end];
        freq.set(c, (freq.get(c) ?? 0) + 1);
        maxFreq = Math.max(maxFreq, freq.get(c) ?? 0);
        t.setPointer('R', end);
        t.step(`Add '${c}'. The most common letter now appears ${maxFreq}×.`);
        if (end - start + 1 - maxFreq > k) {
          freq.set(s[start], (freq.get(s[start]) ?? 0) - 1);
          start++;
          t.setPointer('L', start);
          t.step(`Would need > ${k} replacements → slide the left edge forward.`);
        }
        t.setWindow(start, end);
        const len = end - start + 1;
        if (len > best) {
          best = len;
          t.setResult(best);
          t.step(`Window length ${len} ← new best.`);
        } else {
          t.step(`Window length ${len} (best ${best}).`);
        }
      }
      t.step(`Longest single-letter run after ≤ ${k} swaps = ${best}.`);
      return best;
    },
  },
  {
    id: 'max-consecutive-ones-iii',
    patternId: 'sliding-window',
    title: 'Max Consecutive Ones III',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/max-consecutive-ones-iii/',
    blurb: 'Longest run of 1s when you may flip at most K zeros.',
    prompt:
      'Given a binary array `nums` and an integer `k`, you may flip at most `k` zeros to ones. Return the length of the longest contiguous subarray of all ones you can obtain. Slide a window and shrink whenever it contains more than `k` zeros.',
    examples: [
      { input: 'nums = [1,1,1,0,0,0,1,1,1,1,0], k = 2', output: '6' },
      { input: 'nums = [0,0,1,1,1,0,0], k = 0', output: '3' },
    ],
    functionName: 'longestOnes',
    argNames: ['nums', 'k'],
    solutionCode: `function longestOnes(nums, k) {
  let start = 0;
  let zeros = 0;
  let best = 0;

  for (let end = 0; end < nums.length; end++) {
    if (nums[end] === 0) zeros++;
    while (zeros > k) {
      if (nums[start] === 0) zeros--;
      start++;
    }
    best = Math.max(best, end - start + 1);
  }
  return best;
}`,
    testCases: [
      { input: { nums: [1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0], k: 2 }, expected: 6 },
      { input: { nums: [0, 0, 1, 1, 1, 0, 0], k: 0 }, expected: 3 },
      { input: { nums: [1, 1, 1, 1], k: 0 }, expected: 4 },
      { input: { nums: [0, 0, 0], k: 0 }, expected: 0 },
      { input: { nums: [0], k: 1 }, expected: 1 },
    ],
    vizInput: { nums: [1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0], k: 2 },
    solution: (input, t) => {
      const nums = input.nums as number[];
      const k = input.k as number;
      t.init(nums);
      let start = 0;
      let zeros = 0;
      let best = 0;
      t.setPointer('L', 0);
      t.step(`Find the longest run of 1s after flipping ≤ ${k} zero(s).`);
      for (let end = 0; end < nums.length; end++) {
        if (nums[end] === 0) zeros++;
        t.setPointer('R', end);
        t.step(nums[end] === 0 ? `Include a 0 → ${zeros} zero(s) inside the window.` : 'Include a 1.');
        while (zeros > k) {
          if (nums[start] === 0) zeros--;
          start++;
          t.setPointer('L', start);
          t.step(`More than ${k} zeros → shrink from the left.`);
        }
        t.setWindow(start, end);
        const len = end - start + 1;
        if (len > best) {
          best = len;
          t.setResult(best);
          t.step(`Window length ${len} ← new best.`);
        } else {
          t.step(`Window length ${len} (best ${best}).`);
        }
      }
      t.step(`Longest subarray of 1s = ${best}.`);
      return best;
    },
  },
  {
    id: 'permutation-in-string',
    patternId: 'sliding-window',
    title: 'Permutation in a String',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/permutation-in-string/',
    blurb: 'Does any fixed-size window of s2 match the letter counts of s1?',
    prompt:
      'Return `true` if `s2` contains a permutation of `s1` as a contiguous substring. Maintain letter counts for `s1` and a sliding window of `s1.length` over `s2`; whenever the window\'s counts equal `s1`\'s counts, a permutation is present.',
    examples: [
      { input: 's1 = "abc", s2 = "lecabee"', output: 'true', note: '"cab" is a permutation of "abc"' },
      { input: 's1 = "ab", s2 = "eidboaoo"', output: 'false' },
    ],
    functionName: 'checkInclusion',
    argNames: ['s1', 's2'],
    solutionCode: `function checkInclusion(s1, s2) {
  if (s1.length > s2.length) return false;
  const a = 'a'.charCodeAt(0);
  const need = new Array(26).fill(0);
  const win = new Array(26).fill(0);
  for (const c of s1) need[c.charCodeAt(0) - a]++;

  const k = s1.length;
  for (let i = 0; i < s2.length; i++) {
    win[s2.charCodeAt(i) - a]++;
    if (i >= k) win[s2.charCodeAt(i - k) - a]--;
    if (i >= k - 1 && need.every((v, j) => v === win[j])) return true;
  }
  return false;
}`,
    testCases: [
      { input: { s1: 'abc', s2: 'lecabee' }, expected: true },
      { input: { s1: 'ab', s2: 'eidboaoo' }, expected: false },
      { input: { s1: 'ab', s2: 'eidbaooo' }, expected: true },
      { input: { s1: 'a', s2: 'a' }, expected: true },
      { input: { s1: 'adc', s2: 'dcda' }, expected: true },
    ],
    vizInput: { s1: 'abc', s2: 'lecabee' },
    solution: (input, t) => {
      const s1 = input.s1 as string;
      const s2 = input.s2 as string;
      t.init(s2.split(''));
      const k = s1.length;
      if (k > s2.length) {
        t.setResult(false);
        t.step(`"${s1}" is longer than "${s2}" → impossible, false.`);
        return false;
      }
      const a = 'a'.charCodeAt(0);
      const need = new Array(26).fill(0);
      const win = new Array(26).fill(0);
      for (const c of s1) need[c.charCodeAt(0) - a]++;
      t.step(`Scan every window of size ${k} for a permutation of "${s1}".`);
      for (let i = 0; i < s2.length; i++) {
        win[s2.charCodeAt(i) - a]++;
        if (i >= k) win[s2.charCodeAt(i - k) - a]--;
        if (i >= k - 1) {
          const start = i - k + 1;
          t.setWindow(start, i);
          if (need.every((v, j) => v === win[j])) {
            t.highlight(...Array.from({ length: k }, (_, x) => start + x));
            t.setResult(true);
            t.step(`Window "${s2.slice(start, i + 1)}" matches the letter counts → true.`);
            return true;
          }
          t.step(`Window "${s2.slice(start, i + 1)}" is not a permutation.`);
        } else {
          t.setWindow(0, i);
          t.step(`Filling the first window… ('${s2[i]}').`);
        }
      }
      t.setResult(false);
      t.step('No window matched → false.');
      return false;
    },
  },
  {
    id: 'find-all-anagrams',
    patternId: 'sliding-window',
    title: 'Find All Anagrams in a String',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/find-all-anagrams-in-a-string/',
    blurb: 'Collect every start index where a window of s is an anagram of p.',
    prompt:
      'Return a list (in ascending order) of the start indices of every substring of `s` that is an anagram of `p`. Slide a window of length `p.length` across `s`, comparing letter counts; record the start index of each window whose counts match `p`.',
    examples: [
      { input: 's = "cbaebabacd", p = "abc"', output: '[0, 6]', note: '"cba" and "bac"' },
      { input: 's = "abab", p = "ab"', output: '[0, 1, 2]' },
    ],
    functionName: 'findAnagrams',
    argNames: ['s', 'p'],
    solutionCode: `function findAnagrams(s, p) {
  const res = [];
  if (p.length > s.length) return res;
  const a = 'a'.charCodeAt(0);
  const need = new Array(26).fill(0);
  const win = new Array(26).fill(0);
  for (const c of p) need[c.charCodeAt(0) - a]++;

  const k = p.length;
  for (let i = 0; i < s.length; i++) {
    win[s.charCodeAt(i) - a]++;
    if (i >= k) win[s.charCodeAt(i - k) - a]--;
    if (i >= k - 1 && need.every((v, j) => v === win[j])) res.push(i - k + 1);
  }
  return res;
}`,
    testCases: [
      { input: { s: 'cbaebabacd', p: 'abc' }, expected: [0, 6] },
      { input: { s: 'abab', p: 'ab' }, expected: [0, 1, 2] },
      { input: { s: 'aa', p: 'bb' }, expected: [] },
      { input: { s: 'a', p: 'a' }, expected: [0] },
      { input: { s: 'baa', p: 'aa' }, expected: [1] },
    ],
    vizInput: { s: 'cbaebabacd', p: 'abc' },
    solution: (input, t) => {
      const s = input.s as string;
      const p = input.p as string;
      t.init(s.split(''));
      const res: number[] = [];
      const k = p.length;
      if (k > s.length) {
        t.setResult([]);
        t.step('Pattern is longer than the text → no anagrams.');
        return res;
      }
      const a = 'a'.charCodeAt(0);
      const need = new Array(26).fill(0);
      const win = new Array(26).fill(0);
      for (const c of p) need[c.charCodeAt(0) - a]++;
      t.step(`Slide a window of size ${k} looking for anagrams of "${p}".`);
      for (let i = 0; i < s.length; i++) {
        win[s.charCodeAt(i) - a]++;
        if (i >= k) win[s.charCodeAt(i - k) - a]--;
        if (i >= k - 1) {
          const start = i - k + 1;
          t.setWindow(start, i);
          if (need.every((v, j) => v === win[j])) {
            res.push(start);
            t.highlight(...Array.from({ length: k }, (_, x) => start + x));
            t.setResult([...res]);
            t.step(`"${s.slice(start, i + 1)}" is an anagram → record index ${start}.`);
            t.clearHighlight();
          } else {
            t.step(`"${s.slice(start, i + 1)}" is not an anagram.`);
          }
        } else {
          t.setWindow(0, i);
          t.step(`Filling the first window… ('${s[i]}').`);
        }
      }
      t.setResult([...res]);
      t.step(`Anagram start indices: [${res.join(', ')}].`);
      return res;
    },
  },
  {
    id: 'averages-of-subarrays',
    patternId: 'sliding-window',
    title: 'Averages of Subarrays of Size K',
    difficulty: 'Easy',
    blurb: 'Slide a fixed K-window and emit its running average at every step.',
    prompt:
      'Given an array `arr` and an integer `k`, find the average of every contiguous subarray of size `k`, and return them in order.\n\nKeep a running `windowSum`: add the entering element on the right, and once the window reaches size `k`, record `windowSum / k` and subtract the leaving element on the left.',
    examples: [
      {
        input: 'arr = [1,3,2,6,-1,4,1,8,2], k = 5',
        output: '[2.2, 2.8, 2.4, 3.6, 2.8]',
        note: 'each value is the mean of a 5-element window',
      },
      { input: 'arr = [1,2,3,4], k = 2', output: '[1.5, 2.5, 3.5]' },
    ],
    functionName: 'findAveragesOfSubarrays',
    argNames: ['arr', 'k'],
    solutionCode: `function findAveragesOfSubarrays(arr, k) {
  const result = [];
  let windowSum = 0, start = 0;
  for (let end = 0; end < arr.length; end++) {
    windowSum += arr[end];              // expand on the right
    if (end >= k - 1) {                 // window is full
      result.push(windowSum / k);       // record the average
      windowSum -= arr[start];          // shrink from the left
      start++;
    }
  }
  return result;
}`,
    testCases: [
      { input: { arr: [1, 3, 2, 6, -1, 4, 1, 8, 2], k: 5 }, expected: [2.2, 2.8, 2.4, 3.6, 2.8] },
      { input: { arr: [1, 2, 3, 4], k: 2 }, expected: [1.5, 2.5, 3.5] },
      { input: { arr: [5], k: 1 }, expected: [5] },
      { input: { arr: [2, 2, 2, 2], k: 2 }, expected: [2, 2, 2] },
      { input: { arr: [1, 1, 1], k: 3 }, expected: [1] },
    ],
    approach:
      'The brute force recomputes each window in O(k), giving O(n·k). Instead carry a single `windowSum`: each step adds the new right element, and once the window spans `k` items you record `windowSum / k` then subtract the left element before advancing. Every element is added and removed exactly once, so the whole sweep is O(n).',
    complexity: 'Time O(n), Space O(1) beyond the output',
  },
  {
    id: 'longest-substring-2-distinct',
    patternId: 'sliding-window',
    title: 'Longest Substring with At Most 2 Distinct',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/longest-substring-with-at-most-two-distinct-characters/',
    blurb: 'The K-distinct window specialized to two characters.',
    prompt:
      'Given a string `s`, find the length of the **longest substring** that contains **at most two distinct characters**.\n\nGrow a window on the right, tracking character counts in a map. Whenever the map holds more than two distinct characters, shrink from the left until only two remain.',
    examples: [
      { input: 's = "eceba"', output: '3', note: '"ece" has two distinct letters' },
      { input: 's = "ccaabbb"', output: '5', note: '"aabbb"' },
    ],
    functionName: 'lengthOfLongestSubstringTwoDistinct',
    argNames: ['s'],
    solutionCode: `function lengthOfLongestSubstringTwoDistinct(s) {
  let start = 0, maxLen = 0;
  const freq = new Map();
  for (let end = 0; end < s.length; end++) {
    freq.set(s[end], (freq.get(s[end]) || 0) + 1);
    while (freq.size > 2) {              // too many distinct → shrink
      const left = s[start];
      freq.set(left, freq.get(left) - 1);
      if (freq.get(left) === 0) freq.delete(left);
      start++;
    }
    maxLen = Math.max(maxLen, end - start + 1);
  }
  return maxLen;
}`,
    testCases: [
      { input: { s: 'eceba' }, expected: 3 },
      { input: { s: 'ccaabbb' }, expected: 5 },
      { input: { s: 'abcabcabc' }, expected: 2 },
      { input: { s: 'aaaa' }, expected: 4 },
      { input: { s: '' }, expected: 0 },
    ],
    approach:
      'This is the "Longest Substring with K Distinct Characters" pattern with `k = 2`. Expand the window to the right while counting characters in a map; the instant the map exceeds two keys, decrement and drop characters from the left until exactly two distinct characters remain. Track the maximum window width seen. Each index enters and leaves the window once, so it runs in linear time.',
    complexity: 'Time O(n), Space O(1) — at most 3 keys ever live in the map',
  },
  {
    id: 'minimum-window-substring',
    patternId: 'sliding-window',
    title: 'Minimum Window Substring',
    difficulty: 'Hard',
    leetcodeUrl: 'https://leetcode.com/problems/minimum-window-substring/',
    blurb: 'Expand to satisfy all required characters, then contract to the smallest valid window.',
    prompt:
      'Given two strings `s` and `t`, return the **smallest substring** of `s` that contains every character of `t` including duplicates. If no such window exists, return `""`.\n\nExpand the right edge until the window covers all required characters, then contract the left edge as far as possible while it stays valid — recording the shortest valid window along the way.',
    examples: [
      { input: 's = "ADOBECODEBANC", t = "ABC"', output: '"BANC"' },
      { input: 's = "a", t = "aa"', output: '""', note: 'not enough copies of "a"' },
    ],
    functionName: 'minWindow',
    argNames: ['s', 't'],
    solutionCode: `function minWindow(s, t) {
  if (!s || !t) return '';
  const need = new Map();
  for (const c of t) need.set(c, (need.get(c) || 0) + 1);
  let required = need.size, formed = 0;
  const window = new Map();
  let start = 0, minLen = Infinity, minStart = 0;
  for (let end = 0; end < s.length; end++) {
    const c = s[end];
    window.set(c, (window.get(c) || 0) + 1);
    if (need.has(c) && window.get(c) === need.get(c)) formed++;
    while (formed === required) {        // valid → try to shrink
      if (end - start + 1 < minLen) { minLen = end - start + 1; minStart = start; }
      const lc = s[start];
      window.set(lc, window.get(lc) - 1);
      if (need.has(lc) && window.get(lc) < need.get(lc)) formed--;
      start++;
    }
  }
  return minLen === Infinity ? '' : s.substring(minStart, minStart + minLen);
}`,
    testCases: [
      { input: { s: 'ADOBECODEBANC', t: 'ABC' }, expected: 'BANC' },
      { input: { s: 'a', t: 'a' }, expected: 'a' },
      { input: { s: 'a', t: 'aa' }, expected: '' },
      { input: { s: 'aa', t: 'aa' }, expected: 'aa' },
      { input: { s: 'cabwefgewcwaefgcf', t: 'cae' }, expected: 'cwae' },
    ],
    approach:
      'Count the characters `t` requires. Slide the right edge and maintain how many distinct requirements are fully satisfied (`formed`). Once `formed` equals the number of required distinct characters, the window is valid — so contract from the left, recording the shortest valid window and decrementing `formed` only when removing a character actually breaks a requirement. Each character is visited at most twice, giving linear time.',
    complexity: 'Time O(s + t), Space O(t)',
  },
  {
    id: 'words-concatenation',
    patternId: 'sliding-window',
    title: 'Words Concatenation',
    difficulty: 'Hard',
    leetcodeUrl: 'https://leetcode.com/problems/substring-with-concatenation-of-all-words/',
    blurb: 'Find indices where a concatenation of all equal-length words begins.',
    prompt:
      'Given a string `str` and a list of `words` (all the **same length**), find every starting index in `str` where a substring is a concatenation of **all** the words exactly once, in any order, with no characters in between.\n\nSlide a window of length `words.length * wordLength`. At each start, chop the window into word-sized chunks and verify the multiset of chunks matches the words.',
    examples: [
      { input: 'str = "catfoxcat", words = ["cat","fox"]', output: '[0, 3]' },
      { input: 'str = "catcatfoxfox", words = ["cat","fox"]', output: '[3]' },
    ],
    functionName: 'findWordConcatenation',
    argNames: ['str', 'words'],
    unordered: true,
    solutionCode: `function findWordConcatenation(str, words) {
  if (words.length === 0 || words[0].length === 0) return [];
  const wordFreq = new Map();
  for (const w of words) wordFreq.set(w, (wordFreq.get(w) || 0) + 1);
  const wordLen = words[0].length;
  const wordCount = words.length;
  const totalLen = wordLen * wordCount;
  const result = [];
  for (let i = 0; i + totalLen <= str.length; i++) {
    const seen = new Map();
    let j = 0;
    for (; j < wordCount; j++) {
      const idx = i + j * wordLen;
      const w = str.substr(idx, wordLen);
      if (!wordFreq.has(w)) break;            // chunk isn't a word
      seen.set(w, (seen.get(w) || 0) + 1);
      if (seen.get(w) > wordFreq.get(w)) break; // too many copies
    }
    if (j === wordCount) result.push(i);
  }
  return result;
}`,
    testCases: [
      { input: { str: 'catfoxcat', words: ['cat', 'fox'] }, expected: [0, 3] },
      { input: { str: 'catcatfoxfox', words: ['cat', 'fox'] }, expected: [3] },
      { input: { str: 'barfoothefoobarman', words: ['foo', 'bar'] }, expected: [0, 9] },
      { input: { str: 'wordgoodgoodgoodbestword', words: ['word', 'good', 'best', 'word'] }, expected: [] },
      { input: { str: '', words: ['a'] }, expected: [] },
    ],
    approach:
      'Because all words share one length, any valid concatenation occupies exactly `wordCount * wordLength` characters. For each possible start index, walk the window in word-sized steps, looking up each chunk in the required-word frequency map and bailing out the moment a chunk is unknown or appears more often than allowed. A start that consumes all words cleanly is recorded.',
    complexity: 'Time O(n · words · wordLength), Space O(words · wordLength)',
  },
];
