import type { Problem } from '@/types';

export const binarySearchProblems: Problem[] = [
  {
    id: 'binary-search',
    patternId: 'binary-search',
    title: 'Binary Search',
    difficulty: 'Easy',
    leetcodeUrl: 'https://leetcode.com/problems/binary-search/',
    blurb: 'Find a target in a sorted array by halving the range each step.',
    prompt:
      'Given a sorted ascending array `nums` and a `target`, return its index, or `-1` if absent. Compare against the midpoint and discard the half that cannot contain the target. Must run in `O(log n)`.',
    examples: [
      { input: 'nums = [-1,0,3,5,9,12], target = 9', output: '4' },
      { input: 'nums = [-1,0,3,5,9,12], target = 2', output: '-1' },
    ],
    functionName: 'search',
    argNames: ['nums', 'target'],
    solutionCode: `function search(nums, target) {
  let lo = 0;
  let hi = nums.length - 1;

  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (nums[mid] === target) return mid;
    if (nums[mid] < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return -1;
}`,
    testCases: [
      { input: { nums: [-1, 0, 3, 5, 9, 12], target: 9 }, expected: 4 },
      { input: { nums: [-1, 0, 3, 5, 9, 12], target: 2 }, expected: -1 },
      { input: { nums: [5], target: 5 }, expected: 0 },
      { input: { nums: [5], target: -5 }, expected: -1 },
      { input: { nums: [2, 4, 6, 8, 10, 12, 14], target: 14 }, expected: 6 },
    ],
    vizInput: { nums: [-1, 0, 3, 5, 9, 12], target: 9 },
    solution: (input, t) => {
      const nums = input.nums as number[];
      const target = input.target as number;
      t.init(nums);
      let lo = 0;
      let hi = nums.length - 1;
      t.setWindow(lo, hi);
      t.step(`Search the whole range for ${target}.`);
      while (lo <= hi) {
        const mid = Math.floor((lo + hi) / 2);
        t.setWindow(lo, hi);
        t.setPointer('mid', mid);
        t.highlight(mid);
        t.step(`Midpoint index ${mid} holds ${nums[mid]}.`);
        if (nums[mid] === target) {
          t.setResult(mid);
          t.step(`${nums[mid]} === ${target} → found at index ${mid}.`);
          return mid;
        }
        if (nums[mid] < target) {
          lo = mid + 1;
          t.step(`${nums[mid]} < ${target} → discard left half, lo = ${lo}.`);
        } else {
          hi = mid - 1;
          t.step(`${nums[mid]} > ${target} → discard right half, hi = ${hi}.`);
        }
      }
      t.clearHighlight();
      t.clearWindow();
      t.setResult(-1);
      t.step(`Range empty → ${target} is not present, return -1.`);
      return -1;
    },
  },
  {
    id: 'ceiling-of-a-number',
    patternId: 'binary-search',
    title: 'Ceiling of a Number',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/search-insert-position/',
    blurb: 'Find the index of the smallest element that is ≥ the key.',
    prompt:
      'Given a sorted array `arr` and a `key`, return the index of its **ceiling** — the smallest element greater than or equal to `key`. If `key` is larger than every element, return `-1`. When the binary search ends without an exact hit, `lo` already points at the ceiling.',
    examples: [
      { input: 'arr = [1,3,8,10,15], key = 12', output: '4', note: 'ceiling is 15' },
      { input: 'arr = [4,6,10], key = 7', output: '2', note: 'ceiling is 10' },
    ],
    functionName: 'searchCeiling',
    argNames: ['arr', 'key'],
    solutionCode: `function searchCeiling(arr, key) {
  if (key > arr[arr.length - 1]) return -1;
  let lo = 0;
  let hi = arr.length - 1;

  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (arr[mid] === key) return mid;
    if (arr[mid] < key) lo = mid + 1;
    else hi = mid - 1;
  }
  return lo;
}`,
    testCases: [
      { input: { arr: [1, 3, 8, 10, 15], key: 12 }, expected: 4 },
      { input: { arr: [4, 6, 10], key: 6 }, expected: 1 },
      { input: { arr: [4, 6, 10], key: 7 }, expected: 2 },
      { input: { arr: [4, 6, 10], key: 17 }, expected: -1 },
      { input: { arr: [4, 6, 10], key: -1 }, expected: 0 },
    ],
    vizInput: { arr: [1, 3, 8, 10, 15], key: 12 },
    solution: (input, t) => {
      const arr = input.arr as number[];
      const key = input.key as number;
      t.init(arr);
      if (key > arr[arr.length - 1]) {
        t.setResult(-1);
        t.step(`${key} is greater than every element → no ceiling, return -1.`);
        return -1;
      }
      let lo = 0;
      let hi = arr.length - 1;
      t.setWindow(lo, hi);
      t.step(`Find the smallest element ≥ ${key}.`);
      while (lo <= hi) {
        const mid = Math.floor((lo + hi) / 2);
        t.setWindow(lo, hi);
        t.setPointer('mid', mid);
        t.highlight(mid);
        t.step(`Midpoint ${arr[mid]} at index ${mid}.`);
        if (arr[mid] === key) {
          t.setResult(mid);
          t.step(`Exact match → ceiling index ${mid}.`);
          return mid;
        }
        if (arr[mid] < key) {
          lo = mid + 1;
          t.step(`${arr[mid]} < ${key} → search right, lo = ${lo}.`);
        } else {
          hi = mid - 1;
          t.step(`${arr[mid]} > ${key} → search left, hi = ${hi}.`);
        }
      }
      t.clearHighlight();
      t.highlight(lo);
      t.setPointer('ceil', lo);
      t.setResult(lo);
      t.step(`Smallest value ≥ ${key} is ${arr[lo]} at index ${lo}.`);
      return lo;
    },
  },
  {
    id: 'next-letter',
    patternId: 'binary-search',
    title: 'Next Letter',
    difficulty: 'Easy',
    leetcodeUrl: 'https://leetcode.com/problems/find-smallest-letter-greater-than-target/',
    blurb: 'Smallest letter strictly greater than the target, wrapping around.',
    prompt:
      'Given a sorted array of lowercase `letters` and a `target` letter, return the smallest letter **strictly greater** than `target`. The letters wrap around, so if `target` is at or past the last letter, return the first letter. Binary search for the first letter that exceeds the target.',
    examples: [
      { input: 'letters = ["c","f","j"], target = "c"', output: '"f"' },
      { input: 'letters = ["c","f","j"], target = "j"', output: '"c"', note: 'wraps around' },
    ],
    functionName: 'nextGreatestLetter',
    argNames: ['letters', 'target'],
    solutionCode: `function nextGreatestLetter(letters, target) {
  let lo = 0;
  let hi = letters.length - 1;

  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (letters[mid] <= target) lo = mid + 1;
    else hi = mid - 1;
  }
  return letters[lo % letters.length];
}`,
    testCases: [
      { input: { letters: ['c', 'f', 'j'], target: 'a' }, expected: 'c' },
      { input: { letters: ['c', 'f', 'j'], target: 'c' }, expected: 'f' },
      { input: { letters: ['c', 'f', 'j'], target: 'j' }, expected: 'c' },
      { input: { letters: ['c', 'f', 'j'], target: 'k' }, expected: 'c' },
      { input: { letters: ['x', 'x', 'y', 'y'], target: 'z' }, expected: 'x' },
    ],
    vizInput: { letters: ['c', 'f', 'j'], target: 'c' },
    solution: (input, t) => {
      const letters = input.letters as string[];
      const target = input.target as string;
      t.init(letters);
      let lo = 0;
      let hi = letters.length - 1;
      t.setWindow(lo, hi);
      t.step(`Find the smallest letter greater than '${target}', wrapping if needed.`);
      while (lo <= hi) {
        const mid = Math.floor((lo + hi) / 2);
        t.setWindow(lo, hi);
        t.setPointer('mid', mid);
        t.highlight(mid);
        if (letters[mid] <= target) {
          lo = mid + 1;
          t.step(`'${letters[mid]}' ≤ '${target}' → go right, lo = ${lo}.`);
        } else {
          hi = mid - 1;
          t.step(`'${letters[mid]}' > '${target}' → candidate, go left, hi = ${hi}.`);
        }
      }
      const idx = lo % letters.length;
      const ans = letters[idx];
      t.clearHighlight();
      t.highlight(idx);
      t.setResult(ans);
      t.step(`Next greatest letter is '${ans}'.`);
      return ans;
    },
  },
  {
    id: 'number-range',
    patternId: 'binary-search',
    title: 'Find First and Last Position',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/',
    blurb: 'Two boundary binary searches pin down the range of a repeated value.',
    prompt:
      'Given a sorted array `nums` with possible duplicates and a `target`, return `[first, last]` — the first and last indices where `target` appears, or `[-1, -1]` if absent. Run binary search twice: once biased left to find the first occurrence, once biased right for the last.',
    examples: [
      { input: 'nums = [5,7,7,8,8,10], target = 8', output: '[3, 4]' },
      { input: 'nums = [5,7,7,8,8,10], target = 6', output: '[-1, -1]' },
    ],
    functionName: 'searchRange',
    argNames: ['nums', 'target'],
    solutionCode: `function searchRange(nums, target) {
  const find = (findFirst) => {
    let lo = 0;
    let hi = nums.length - 1;
    let res = -1;
    while (lo <= hi) {
      const mid = Math.floor((lo + hi) / 2);
      if (nums[mid] < target) lo = mid + 1;
      else if (nums[mid] > target) hi = mid - 1;
      else {
        res = mid;
        if (findFirst) hi = mid - 1;
        else lo = mid + 1;
      }
    }
    return res;
  };
  return [find(true), find(false)];
}`,
    testCases: [
      { input: { nums: [5, 7, 7, 8, 8, 10], target: 8 }, expected: [3, 4] },
      { input: { nums: [5, 7, 7, 8, 8, 10], target: 6 }, expected: [-1, -1] },
      { input: { nums: [], target: 0 }, expected: [-1, -1] },
      { input: { nums: [1], target: 1 }, expected: [0, 0] },
      { input: { nums: [2, 2], target: 2 }, expected: [0, 1] },
    ],
    vizInput: { nums: [5, 7, 7, 8, 8, 10], target: 8 },
    solution: (input, t) => {
      const nums = input.nums as number[];
      const target = input.target as number;
      t.init(nums);
      const find = (findFirst: boolean) => {
        let lo = 0;
        let hi = nums.length - 1;
        let res = -1;
        t.step(`Binary search for the ${findFirst ? 'first' : 'last'} ${target}.`);
        while (lo <= hi) {
          const mid = Math.floor((lo + hi) / 2);
          t.setWindow(lo, hi);
          t.setPointer('mid', mid);
          t.highlight(mid);
          if (nums[mid] < target) {
            lo = mid + 1;
            t.step(`${nums[mid]} < ${target} → go right, lo = ${lo}.`);
          } else if (nums[mid] > target) {
            hi = mid - 1;
            t.step(`${nums[mid]} > ${target} → go left, hi = ${hi}.`);
          } else {
            res = mid;
            if (findFirst) {
              hi = mid - 1;
              t.step(`Hit ${target} at ${mid}; keep going left for an earlier one.`);
            } else {
              lo = mid + 1;
              t.step(`Hit ${target} at ${mid}; keep going right for a later one.`);
            }
          }
        }
        return res;
      };
      const first = find(true);
      const last = find(false);
      t.clearHighlight();
      t.clearWindow();
      if (first !== -1) t.highlight(first, last);
      t.setResult([first, last]);
      t.step(`${target} spans indices [${first}, ${last}].`);
      return [first, last];
    },
  },
  {
    id: 'search-rotated-array',
    patternId: 'binary-search',
    title: 'Search in Rotated Sorted Array',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/search-in-rotated-sorted-array/',
    blurb: 'Half of a rotated array is always sorted — binary search that half.',
    prompt:
      'A sorted array `nums` of distinct values was rotated at an unknown pivot. Return the index of `target`, or `-1`. At each step one side of `mid` is sorted; check whether `target` falls inside that sorted side to decide which half to keep.',
    examples: [
      { input: 'nums = [4,5,6,7,0,1,2], target = 0', output: '4' },
      { input: 'nums = [4,5,6,7,0,1,2], target = 3', output: '-1' },
    ],
    functionName: 'searchRotated',
    argNames: ['nums', 'target'],
    solutionCode: `function searchRotated(nums, target) {
  let lo = 0;
  let hi = nums.length - 1;

  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (nums[mid] === target) return mid;
    if (nums[lo] <= nums[mid]) {
      if (nums[lo] <= target && target < nums[mid]) hi = mid - 1;
      else lo = mid + 1;
    } else {
      if (nums[mid] < target && target <= nums[hi]) lo = mid + 1;
      else hi = mid - 1;
    }
  }
  return -1;
}`,
    testCases: [
      { input: { nums: [4, 5, 6, 7, 0, 1, 2], target: 0 }, expected: 4 },
      { input: { nums: [4, 5, 6, 7, 0, 1, 2], target: 3 }, expected: -1 },
      { input: { nums: [1], target: 1 }, expected: 0 },
      { input: { nums: [5, 1, 3], target: 5 }, expected: 0 },
      { input: { nums: [6, 7, 1, 2, 3, 4, 5], target: 3 }, expected: 4 },
    ],
    vizInput: { nums: [4, 5, 6, 7, 0, 1, 2], target: 0 },
    solution: (input, t) => {
      const nums = input.nums as number[];
      const target = input.target as number;
      t.init(nums);
      let lo = 0;
      let hi = nums.length - 1;
      t.setWindow(lo, hi);
      t.step(`Search the rotated array for ${target}.`);
      while (lo <= hi) {
        const mid = Math.floor((lo + hi) / 2);
        t.setWindow(lo, hi);
        t.setPointer('mid', mid);
        t.highlight(mid);
        if (nums[mid] === target) {
          t.setResult(mid);
          t.step(`Found ${target} at index ${mid}.`);
          return mid;
        }
        if (nums[lo] <= nums[mid]) {
          t.step(`Left half [${lo}..${mid}] is sorted (${nums[lo]}…${nums[mid]}).`);
          if (nums[lo] <= target && target < nums[mid]) {
            hi = mid - 1;
            t.step(`${target} lies inside it → keep left, hi = ${hi}.`);
          } else {
            lo = mid + 1;
            t.step(`${target} is outside it → keep right, lo = ${lo}.`);
          }
        } else {
          t.step(`Right half [${mid}..${hi}] is sorted (${nums[mid]}…${nums[hi]}).`);
          if (nums[mid] < target && target <= nums[hi]) {
            lo = mid + 1;
            t.step(`${target} lies inside it → keep right, lo = ${lo}.`);
          } else {
            hi = mid - 1;
            t.step(`${target} is outside it → keep left, hi = ${hi}.`);
          }
        }
      }
      t.clearHighlight();
      t.clearWindow();
      t.setResult(-1);
      t.step(`${target} is not present → -1.`);
      return -1;
    },
  },
  {
    id: 'find-peak-element',
    patternId: 'binary-search',
    title: 'Find a Peak Element',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/find-peak-element/',
    blurb: 'Follow the rising slope under the midpoint to a peak in log time.',
    prompt:
      'An element is a **peak** if it is strictly greater than its neighbors (treat out-of-bounds as `−∞`). Given `nums`, return the index of any peak. Compare `mid` with `mid + 1`: if it is descending, a peak is at `mid` or to its left; otherwise climb right.',
    examples: [
      { input: 'nums = [1,2,3,1]', output: '2', note: '3 is a peak' },
      { input: 'nums = [1,2,1,3,5,6,4]', output: '5', note: '6 is a peak' },
    ],
    functionName: 'findPeakElement',
    argNames: ['nums'],
    solutionCode: `function findPeakElement(nums) {
  let lo = 0;
  let hi = nums.length - 1;

  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (nums[mid] > nums[mid + 1]) hi = mid;
    else lo = mid + 1;
  }
  return lo;
}`,
    testCases: [
      { input: { nums: [1, 2, 3, 1] }, expected: 2 },
      { input: { nums: [1, 2, 1, 3, 5, 6, 4] }, expected: 5 },
      { input: { nums: [1] }, expected: 0 },
      { input: { nums: [1, 2] }, expected: 1 },
      { input: { nums: [2, 1] }, expected: 0 },
    ],
    vizInput: { nums: [1, 2, 1, 3, 5, 6, 4] },
    solution: (input, t) => {
      const nums = input.nums as number[];
      t.init(nums);
      let lo = 0;
      let hi = nums.length - 1;
      t.setWindow(lo, hi);
      t.step('Walk uphill: the slope under mid points toward a peak.');
      while (lo < hi) {
        const mid = Math.floor((lo + hi) / 2);
        t.setWindow(lo, hi);
        t.setPointer('mid', mid);
        t.highlight(mid, mid + 1);
        if (nums[mid] > nums[mid + 1]) {
          hi = mid;
          t.step(`${nums[mid]} > ${nums[mid + 1]} → peak is at mid or left, hi = ${hi}.`);
        } else {
          lo = mid + 1;
          t.step(`${nums[mid]} < ${nums[mid + 1]} → climb right, lo = ${lo}.`);
        }
      }
      t.clearHighlight();
      t.highlight(lo);
      t.setResult(lo);
      t.step(`Peak element ${nums[lo]} sits at index ${lo}.`);
      return lo;
    },
  },
  {
    id: 'floor-of-a-number',
    patternId: 'binary-search',
    title: 'Floor of a Number',
    difficulty: 'Easy',
    leetcodeUrl: 'https://leetcode.com/problems/search-insert-position/',
    blurb: 'Binary search for the key; if absent, the high pointer lands on the largest element below it.',
    prompt:
      'Given a sorted `arr` of distinct numbers and a `key`, return the index of the **floor** of `key` — the largest element that is smaller than or equal to `key`. If no such element exists, return `-1`.\n\nRun a standard binary search. If the key is found, return its index; otherwise the search collapses with the high pointer resting on the floor.',
    examples: [
      { input: 'arr = [4,6,10], key = 6', output: '1', note: '6 itself is the floor' },
      { input: 'arr = [1,3,8,10,15], key = 12', output: '3', note: '10 is the largest value ≤ 12' },
    ],
    functionName: 'searchFloor',
    argNames: ['arr', 'key'],
    solutionCode: `function searchFloor(arr, key) {
  // Nothing is smaller than the first element.
  if (key < arr[0]) return -1;
  let lo = 0, hi = arr.length - 1;
  while (lo <= hi) {
    const mid = lo + ((hi - lo) >> 1);
    if (arr[mid] === key) return mid;
    if (arr[mid] < key) lo = mid + 1;
    else hi = mid - 1;
  }
  // hi now points to the largest element smaller than key.
  return hi;
}`,
    testCases: [
      { input: { arr: [4, 6, 10], key: 6 }, expected: 1 },
      { input: { arr: [1, 3, 8, 10, 15], key: 12 }, expected: 3 },
      { input: { arr: [4, 6, 10], key: 17 }, expected: 2 },
      { input: { arr: [4, 6, 10], key: -1 }, expected: -1 },
      { input: { arr: [4, 6, 10], key: 4 }, expected: 0 },
    ],
    approach:
      'The floor is the mirror image of the ceiling. Guard the impossible case first: if `key` is smaller than every element, there is no floor. Otherwise binary search normally — an exact hit returns immediately. When the loop ends without a match, `lo` and `hi` have crossed, and `hi` is left pointing at the greatest element still below `key`, which is exactly the floor index.',
    complexity: 'Time O(log n), Space O(1)',
  },
  {
    id: 'search-infinite-array',
    patternId: 'binary-search',
    title: 'Search in a Sorted Infinite Array',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/search-in-a-sorted-array-of-unknown-size/',
    blurb: 'Grow the search bounds exponentially until they straddle the key, then binary search within them.',
    prompt:
      'You are given a sorted array of effectively unknown size — reading past the end returns `Infinity`. Find the index of `key`, or `-1` if it is absent.\n\nSince the size is unknown, you cannot start with `hi = n − 1`. Instead, begin with a tiny window and **double** it until the right boundary’s value reaches or exceeds the key, then binary search inside that bounded window.',
    examples: [
      { input: 'arr = [4,6,8,10,14,20,22,26,28,30,38], key = 14', output: '4' },
      { input: 'arr = [1,3,8,10,15], key = 200', output: '-1' },
    ],
    functionName: 'searchInfiniteArray',
    argNames: ['arr', 'key'],
    solutionCode: `function searchInfiniteArray(arr, key) {
  // Reads beyond the end behave as +Infinity.
  const read = (i) => (i < arr.length ? arr[i] : Infinity);
  // Exponentially expand the bounds until they bracket the key.
  let start = 0, end = 1;
  while (read(end) < key) {
    const newStart = end + 1;
    end += (end - start + 1) * 2;
    start = newStart;
  }
  // Binary search within [start, end].
  while (start <= end) {
    const mid = start + ((end - start) >> 1);
    const val = read(mid);
    if (val === key) return mid;
    if (val < key) start = mid + 1;
    else end = mid - 1;
  }
  return -1;
}`,
    testCases: [
      { input: { arr: [4, 6, 8, 10, 14, 20, 22, 26, 28, 30, 38], key: 14 }, expected: 4 },
      { input: { arr: [4, 6, 8, 10, 14, 20, 22, 26, 28, 30, 38], key: 16 }, expected: -1 },
      { input: { arr: [1, 3, 8, 10, 15], key: 15 }, expected: 4 },
      { input: { arr: [1, 3, 8, 10, 15], key: 200 }, expected: -1 },
      { input: { arr: [4, 6, 8, 10, 14, 20, 22, 26, 28, 30, 38], key: 4 }, expected: 0 },
    ],
    approach:
      'Without a known length you find a workable range first. Treat out-of-bounds reads as `Infinity` so comparisons stay valid past the end. Start with a one-element window and keep doubling its span until the value at `end` is no longer smaller than the key — now the key, if present, must lie within `[start, end]`. A normal binary search over that bounded window finishes the job, all in logarithmic time relative to the key’s position.',
    complexity: 'Time O(log n), Space O(1)',
  },
  {
    id: 'minimum-difference-element',
    patternId: 'binary-search',
    title: 'Minimum Difference Element',
    difficulty: 'Medium',
    blurb: 'Binary search down to two neighbors of the key, then return whichever is closer.',
    prompt:
      'Given a sorted `arr` and a `key`, return the array element whose **absolute difference** with `key` is smallest. If two elements are equally close, return the smaller one.\n\nBinary search toward `key`. If it is present, that element has difference zero. Otherwise the loop ends with the two pointers bracketing the key — the answer is whichever of those two adjacent elements is nearer.',
    examples: [
      { input: 'arr = [4,6,10], key = 7', output: '6', note: '|6−7|=1 beats |10−7|=3' },
      { input: 'arr = [1,3,8,10,15], key = 12', output: '10' },
    ],
    functionName: 'searchMinDiffElement',
    argNames: ['arr', 'key'],
    solutionCode: `function searchMinDiffElement(arr, key) {
  // Key falls outside the array: the nearest end is the answer.
  if (key < arr[0]) return arr[0];
  if (key > arr[arr.length - 1]) return arr[arr.length - 1];
  let lo = 0, hi = arr.length - 1;
  while (lo <= hi) {
    const mid = lo + ((hi - lo) >> 1);
    if (arr[mid] === key) return arr[mid];
    if (arr[mid] < key) lo = mid + 1;
    else hi = mid - 1;
  }
  // lo and hi have crossed; arr[hi] < key < arr[lo]. Pick the closer.
  if (arr[lo] - key < key - arr[hi]) return arr[lo];
  return arr[hi];
}`,
    testCases: [
      { input: { arr: [4, 6, 10], key: 7 }, expected: 6 },
      { input: { arr: [4, 6, 10], key: 4 }, expected: 4 },
      { input: { arr: [1, 3, 8, 10, 15], key: 12 }, expected: 10 },
      { input: { arr: [4, 6, 10], key: 17 }, expected: 10 },
      { input: { arr: [4, 6, 10], key: 0 }, expected: 4 },
    ],
    approach:
      'Handle the out-of-range cases up front: if `key` is below the first or above the last element, the closest possible value is that boundary. Otherwise binary search; a direct hit has difference zero and wins outright. When the search ends, the invariant `arr[hi] < key < arr[lo]` holds with `hi = lo − 1`, so the minimum-difference element is simply the nearer of those two neighbors — ties favoring the smaller `arr[hi]`.',
    complexity: 'Time O(log n), Space O(1)',
  },
  {
    id: 'bitonic-array-maximum',
    patternId: 'binary-search',
    title: 'Bitonic Array Maximum',
    difficulty: 'Easy',
    leetcodeUrl: 'https://leetcode.com/problems/peak-index-in-a-mountain-array/',
    blurb: 'Climb toward the rising slope: the peak of a bitonic array is its single maximum.',
    prompt:
      'A **bitonic** array first strictly increases, then strictly decreases. Given such an `arr`, return its maximum value.\n\nCompare each midpoint with its right neighbor. If `arr[mid] > arr[mid + 1]` you are on the descending side, so the peak is at `mid` or to its left; otherwise you are still ascending and the peak lies to the right.',
    examples: [
      { input: 'arr = [1,3,8,12,4,2]', output: '12' },
      { input: 'arr = [3,8,3,1]', output: '8' },
    ],
    functionName: 'findBitonicMax',
    argNames: ['arr'],
    solutionCode: `function findBitonicMax(arr) {
  let lo = 0, hi = arr.length - 1;
  while (lo < hi) {
    const mid = lo + ((hi - lo) >> 1);
    if (arr[mid] > arr[mid + 1]) {
      // Descending side: peak is at mid or to the left.
      hi = mid;
    } else {
      // Ascending side: peak is to the right.
      lo = mid + 1;
    }
  }
  // lo === hi points at the peak.
  return arr[lo];
}`,
    testCases: [
      { input: { arr: [1, 3, 8, 12, 4, 2] }, expected: 12 },
      { input: { arr: [3, 8, 3, 1] }, expected: 8 },
      { input: { arr: [1, 3, 8, 12] }, expected: 12 },
      { input: { arr: [10, 9, 8] }, expected: 10 },
      { input: { arr: [5] }, expected: 5 },
    ],
    approach:
      'A bitonic array has exactly one peak, so the rising-then-falling shape lets binary search converge on it. The sign of `arr[mid] − arr[mid + 1]` reveals which slope you stand on: still climbing means the maximum is further right (`lo = mid + 1`), already falling means the maximum is here or left (`hi = mid`). The pointers meet precisely at the peak. A purely increasing or decreasing array is just the degenerate case where the peak sits at an end.',
    complexity: 'Time O(log n), Space O(1)',
  },
  {
    id: 'search-bitonic-array',
    patternId: 'binary-search',
    title: 'Search Bitonic Array',
    difficulty: 'Medium',
    blurb: 'Find the peak, then binary search the ascending half and, if needed, the descending half.',
    prompt:
      'A **bitonic** array strictly increases then strictly decreases. Given such an `arr` and a `key`, return an index where `key` appears, or `-1` if it is absent.\n\nFirst locate the peak to split the array into an ascending part and a descending part. Binary search the ascending part normally; if the key is not there, binary search the descending part (where the comparison direction is reversed).',
    examples: [
      { input: 'arr = [1,3,8,4,3], key = 4', output: '3' },
      { input: 'arr = [1,3,8,12,4,2], key = 2', output: '5' },
    ],
    functionName: 'searchBitonic',
    argNames: ['arr', 'key'],
    solutionCode: `function searchBitonic(arr, key) {
  const findMaxIndex = (a) => {
    let lo = 0, hi = a.length - 1;
    while (lo < hi) {
      const mid = lo + ((hi - lo) >> 1);
      if (a[mid] > a[mid + 1]) hi = mid;
      else lo = mid + 1;
    }
    return lo;
  };
  const binarySearch = (a, k, lo, hi, ascending) => {
    while (lo <= hi) {
      const mid = lo + ((hi - lo) >> 1);
      if (a[mid] === k) return mid;
      if (ascending) {
        if (k < a[mid]) hi = mid - 1;
        else lo = mid + 1;
      } else {
        if (k > a[mid]) hi = mid - 1;
        else lo = mid + 1;
      }
    }
    return -1;
  };
  const maxIndex = findMaxIndex(arr);
  const result = binarySearch(arr, key, 0, maxIndex, true);
  if (result !== -1) return result;
  return binarySearch(arr, key, maxIndex + 1, arr.length - 1, false);
}`,
    testCases: [
      { input: { arr: [1, 3, 8, 4, 3], key: 4 }, expected: 3 },
      { input: { arr: [3, 8, 3, 1], key: 3 }, expected: 0 },
      { input: { arr: [1, 3, 8, 12, 4, 2], key: 12 }, expected: 3 },
      { input: { arr: [1, 3, 8, 12, 4, 2], key: 5 }, expected: -1 },
      { input: { arr: [1, 3, 8, 12, 4, 2], key: 2 }, expected: 5 },
    ],
    approach:
      'Split the problem at the peak. A single binary search finds the maximum’s index, dividing the array into a strictly ascending prefix and a strictly descending suffix. Run an ordinary ascending binary search on the prefix; if it misses, run a descending binary search on the suffix, where you flip the comparison so larger keys move the high pointer left. Searching the ascending side first means earlier indices win when the key appears on both slopes.',
    complexity: 'Time O(log n), Space O(1)',
  },
  {
    id: 'search-rotated-with-duplicates',
    patternId: 'binary-search',
    title: 'Search in Rotated Array with Duplicates',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/search-in-rotated-sorted-array-ii/',
    blurb: 'Like searching a rotated array, but skip past ambiguous duplicates at both ends.',
    prompt:
      'Given a rotated sorted array `arr` that **may contain duplicates** and a `key`, return `true` if `key` exists in the array and `false` otherwise.\n\nThe usual rotated-array search inspects which half is sorted. Duplicates can make `arr[lo] === arr[mid] === arr[hi]`, hiding which half is sorted — in that case shrink both ends by one and continue.',
    examples: [
      { input: 'arr = [3,7,3,3,3], key = 7', output: 'true' },
      { input: 'arr = [2,5,6,0,0,1,2], key = 3', output: 'false' },
    ],
    functionName: 'searchRotatedWithDuplicates',
    argNames: ['arr', 'key'],
    solutionCode: `function searchRotatedWithDuplicates(arr, key) {
  let lo = 0, hi = arr.length - 1;
  while (lo <= hi) {
    const mid = lo + ((hi - lo) >> 1);
    if (arr[mid] === key) return true;
    // Ends and mid all equal: can't tell which side is sorted.
    if (arr[lo] === arr[mid] && arr[mid] === arr[hi]) {
      lo++;
      hi--;
    } else if (arr[lo] <= arr[mid]) {
      // Left half is sorted.
      if (arr[lo] <= key && key < arr[mid]) hi = mid - 1;
      else lo = mid + 1;
    } else {
      // Right half is sorted.
      if (arr[mid] < key && key <= arr[hi]) lo = mid + 1;
      else hi = mid - 1;
    }
  }
  return false;
}`,
    testCases: [
      { input: { arr: [3, 7, 3, 3, 3], key: 7 }, expected: true },
      { input: { arr: [2, 5, 6, 0, 0, 1, 2], key: 0 }, expected: true },
      { input: { arr: [2, 5, 6, 0, 0, 1, 2], key: 3 }, expected: false },
      { input: { arr: [1, 1, 1, 1, 1], key: 2 }, expected: false },
      { input: { arr: [3, 1], key: 1 }, expected: true },
    ],
    approach:
      'A rotation leaves at least one half of the array sorted, and comparing `arr[lo]` with `arr[mid]` normally tells you which. Duplicates break that signal only when `arr[lo]`, `arr[mid]`, and `arr[hi]` are all equal; then you cannot decide, so you safely discard both ends by stepping `lo` up and `hi` down. Otherwise pick the sorted half, test whether the key falls inside its range, and recurse into the appropriate side. The duplicate case is what pushes the worst case to O(n).',
    complexity: 'Time O(log n) average, O(n) worst case, Space O(1)',
  },
  {
    id: 'rotation-count',
    patternId: 'binary-search',
    title: 'Rotation Count',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/',
    blurb: 'The number of rotations equals the index of the minimum element.',
    prompt:
      'A sorted array of distinct numbers was rotated some number of times. Given the rotated `arr`, return **how many times** it was rotated — equivalently, the index of its minimum element.\n\nUse binary search: compare `arr[mid]` with `arr[hi]`. If `arr[mid] > arr[hi]`, the minimum lies to the right of `mid`; otherwise it is at `mid` or to the left.',
    examples: [
      { input: 'arr = [10,15,1,3,8]', output: '2', note: 'min 1 sits at index 2' },
      { input: 'arr = [1,3,8,10]', output: '0', note: 'not rotated' },
    ],
    functionName: 'countRotations',
    argNames: ['arr'],
    solutionCode: `function countRotations(arr) {
  let lo = 0, hi = arr.length - 1;
  while (lo < hi) {
    const mid = lo + ((hi - lo) >> 1);
    if (arr[mid] > arr[hi]) {
      // Minimum is in the right, unsorted half.
      lo = mid + 1;
    } else {
      // Minimum is at mid or in the left half.
      hi = mid;
    }
  }
  // lo is the index of the minimum = rotation count.
  return lo;
}`,
    testCases: [
      { input: { arr: [10, 15, 1, 3, 8] }, expected: 2 },
      { input: { arr: [4, 5, 7, 9, 10, -1, 2] }, expected: 5 },
      { input: { arr: [1, 3, 8, 10] }, expected: 0 },
      { input: { arr: [3, 1, 2] }, expected: 1 },
      { input: { arr: [2, 1] }, expected: 1 },
    ],
    approach:
      'Rotating a sorted array moves its minimum to index `k`, where `k` is the rotation count, so finding the minimum’s index answers the question. Anchor the comparison on `arr[hi]`: if `arr[mid]` exceeds it, everything from `lo` to `mid` is part of the larger pre-pivot run, so the minimum must be to the right (`lo = mid + 1`). Otherwise the minimum is at `mid` or left, so keep `mid` in range (`hi = mid`). The pointers converge on the minimum’s index.',
    complexity: 'Time O(log n), Space O(1)',
  },
  {
    id: 'rotation-count-with-duplicates',
    patternId: 'binary-search',
    title: 'Rotation Count with Duplicates',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/find-minimum-in-rotated-sorted-array-ii/',
    blurb: 'Find the rotation point even when equal values at both ends hide which side is sorted.',
    prompt:
      'A sorted array that **may contain duplicates** was rotated some number of times. Given the rotated `arr`, return how many times it was rotated (the index of the rotation point).\n\nBinary search for the pivot, where an element is smaller than its predecessor. When `arr[start]`, `arr[mid]`, and `arr[end]` are all equal you cannot tell which side holds the pivot, so carefully shrink both ends while watching for the drop.',
    examples: [
      { input: 'arr = [3,3,7,3]', output: '3', note: 'rotated 3 times; the drop is before index 3' },
      { input: 'arr = [10,15,1,3,8]', output: '2' },
    ],
    functionName: 'countRotationsWithDuplicates',
    argNames: ['arr'],
    solutionCode: `function countRotationsWithDuplicates(arr) {
  let start = 0, end = arr.length - 1;
  while (start < end) {
    const mid = start + ((end - start) >> 1);
    // mid is greater than its next element → mid+1 is the pivot.
    if (mid < end && arr[mid] > arr[mid + 1]) return mid + 1;
    // mid is smaller than its previous element → mid is the pivot.
    if (mid > start && arr[mid - 1] > arr[mid]) return mid;
    if (arr[start] === arr[mid] && arr[end] === arr[mid]) {
      // All equal: inch both ends inward, checking for the drop.
      if (arr[start] > arr[start + 1]) return start + 1;
      start++;
      if (arr[end - 1] > arr[end]) return end;
      end--;
    } else if (arr[start] < arr[mid] || (arr[start] === arr[mid] && arr[mid] > arr[end])) {
      // Left side sorted, pivot on the right.
      start = mid + 1;
    } else {
      // Right side sorted, pivot on the left.
      end = mid;
    }
  }
  return 0;
}`,
    testCases: [
      { input: { arr: [3, 3, 7, 3] }, expected: 3 },
      { input: { arr: [10, 15, 1, 3, 8] }, expected: 2 },
      { input: { arr: [1, 3, 8, 10] }, expected: 0 },
      { input: { arr: [3, 3, 3, 1, 3] }, expected: 3 },
      { input: { arr: [4, 5, 7, 9, 10, -1, 2] }, expected: 5 },
    ],
    approach:
      'The rotation point is the index whose value is smaller than its predecessor (or 0 if the array is unrotated). Two quick checks catch the pivot directly: `arr[mid] > arr[mid + 1]` means the pivot is `mid + 1`, and `arr[mid - 1] > arr[mid]` means it is `mid`. The hard case is `arr[start] === arr[mid] === arr[end]`, where the sorted side is hidden — there you step both ends inward one at a time, returning immediately if either step reveals the drop. Otherwise the usual sorted-half logic narrows the search, degrading to O(n) only when duplicates dominate.',
    complexity: 'Time O(log n) average, O(n) worst case, Space O(1)',
  },
];
