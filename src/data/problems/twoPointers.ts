import type { Problem } from '@/types';

const isAlnum = (c: string) => /[a-z0-9]/i.test(c);

export const twoPointersProblems: Problem[] = [
  {
    id: 'two-sum-ii',
    patternId: 'two-pointers',
    title: 'Two Sum II — Input Array Is Sorted',
    difficulty: 'Easy',
    leetcodeUrl: 'https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/',
    blurb: 'Find the pair of indices whose values add up to the target.',
    prompt:
      'Given a **1-indexed**, non-decreasing array `numbers` and a `target`, return the two indices `[i, j]` (with `i < j`) such that `numbers[i] + numbers[j] === target`. Exactly one solution exists. Do it in `O(1)` extra space.',
    examples: [
      { input: 'numbers = [2,7,11,15], target = 9', output: '[1, 2]', note: '2 + 7 = 9' },
      { input: 'numbers = [2,3,4], target = 6', output: '[1, 3]', note: '2 + 4 = 6' },
    ],
    functionName: 'twoSum',
    argNames: ['numbers', 'target'],
    solutionCode: `function twoSum(numbers, target) {
  // numbers is sorted ascending. Return [i, j] as 1-indexed positions.
  let left = 0;
  let right = numbers.length - 1;

  while (left < right) {
    const sum = numbers[left] + numbers[right];
    if (sum === target) return [left + 1, right + 1];
    if (sum < target) left++;
    else right--;
  }
  return [];
}`,
    testCases: [
      { input: { numbers: [2, 7, 11, 15], target: 9 }, expected: [1, 2] },
      { input: { numbers: [2, 3, 4], target: 6 }, expected: [1, 3] },
      { input: { numbers: [-1, 0], target: -1 }, expected: [1, 2] },
      { input: { numbers: [1, 2, 3, 4, 4, 9, 56, 90], target: 8 }, expected: [4, 5] },
      { input: { numbers: [5, 25, 75], target: 100 }, expected: [2, 3] },
    ],
    vizInput: { numbers: [2, 7, 11, 15], target: 9 },
    solution: (input, t) => {
      const numbers = input.numbers as number[];
      const target = input.target as number;
      t.init(numbers);
      let left = 0;
      let right = numbers.length - 1;
      t.setPointer('L', left);
      t.setPointer('R', right);
      t.step(`Start with L at index 0 and R at index ${right}.`);
      while (left < right) {
        const sum = numbers[left] + numbers[right];
        t.compare(left, right);
        t.step(`Sum = ${numbers[left]} + ${numbers[right]} = ${sum} (target ${target}).`);
        if (sum === target) {
          t.clearCompare();
          t.highlight(left, right);
          t.setResult([left + 1, right + 1]);
          t.step(`Match! Return 1-indexed [${left + 1}, ${right + 1}].`);
          return [left + 1, right + 1];
        }
        if (sum < target) {
          left++;
          t.setPointer('L', left);
          t.step(`Sum < target → need a bigger value, move L right to ${left}.`);
        } else {
          right--;
          t.setPointer('R', right);
          t.step(`Sum > target → need a smaller value, move R left to ${right}.`);
        }
      }
      return [];
    },
  },
  {
    id: 'valid-palindrome',
    patternId: 'two-pointers',
    title: 'Valid Palindrome',
    difficulty: 'Easy',
    leetcodeUrl: 'https://leetcode.com/problems/valid-palindrome/',
    blurb: 'Check if a string reads the same forward and backward, ignoring case and non-letters.',
    prompt:
      'Return `true` if `s` is a palindrome after lowercasing and removing every character that is not a letter or digit. Compare characters from both ends moving inward.',
    examples: [
      { input: 's = "A man, a plan, a canal: Panama"', output: 'true' },
      { input: 's = "race a car"', output: 'false' },
    ],
    functionName: 'isPalindrome',
    argNames: ['s'],
    solutionCode: `function isPalindrome(s) {
  const clean = (c) => /[a-z0-9]/i.test(c);
  let left = 0;
  let right = s.length - 1;

  while (left < right) {
    while (left < right && !clean(s[left])) left++;
    while (left < right && !clean(s[right])) right--;
    if (s[left].toLowerCase() !== s[right].toLowerCase()) return false;
    left++;
    right--;
  }
  return true;
}`,
    testCases: [
      { input: { s: 'A man, a plan, a canal: Panama' }, expected: true },
      { input: { s: 'race a car' }, expected: false },
      { input: { s: ' ' }, expected: true },
      { input: { s: 'ab_a' }, expected: true },
      { input: { s: '0P' }, expected: false },
    ],
    vizInput: { s: "Don't nod" },
    solution: (input, t) => {
      const s = input.s as string;
      const chars = s.split('');
      t.init(chars);
      let left = 0;
      let right = s.length - 1;
      t.setPointer('L', left);
      t.setPointer('R', right);
      t.step('Scan inward from both ends.');
      while (left < right) {
        while (left < right && !isAlnum(s[left])) {
          left++;
          t.setPointer('L', left);
          t.step(`'${s[left - 1]}' is not alphanumeric → skip, L → ${left}.`);
        }
        while (left < right && !isAlnum(s[right])) {
          right--;
          t.setPointer('R', right);
          t.step(`'${s[right + 1]}' is not alphanumeric → skip, R → ${right}.`);
        }
        if (left >= right) break;
        t.compare(left, right);
        const a = s[left].toLowerCase();
        const b = s[right].toLowerCase();
        t.step(`Compare '${a}' vs '${b}'.`);
        if (a !== b) {
          t.setResult(false);
          t.step(`'${a}' ≠ '${b}' → not a palindrome.`);
          return false;
        }
        left++;
        right--;
        t.setPointer('L', left);
        t.setPointer('R', right);
        t.clearCompare();
        t.step('Match — step both pointers inward.');
      }
      t.setResult(true);
      t.step('Pointers met with no mismatch → palindrome!');
      return true;
    },
  },
  {
    id: 'container-most-water',
    patternId: 'two-pointers',
    title: 'Container With Most Water',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/container-with-most-water/',
    blurb: 'Pick two lines that, with the x-axis, hold the most water.',
    prompt:
      'Given heights `height[i]`, pick two indices forming a container. Its area is `min(height[i], height[j]) * (j - i)`. Return the **maximum** area. Start wide and always move the shorter wall inward.',
    examples: [
      { input: 'height = [1,8,6,2,5,4,8,3,7]', output: '49' },
      { input: 'height = [1,1]', output: '1' },
    ],
    functionName: 'maxArea',
    argNames: ['height'],
    solutionCode: `function maxArea(height) {
  let left = 0;
  let right = height.length - 1;
  let best = 0;

  while (left < right) {
    const area = Math.min(height[left], height[right]) * (right - left);
    best = Math.max(best, area);
    if (height[left] < height[right]) left++;
    else right--;
  }
  return best;
}`,
    testCases: [
      { input: { height: [1, 8, 6, 2, 5, 4, 8, 3, 7] }, expected: 49 },
      { input: { height: [1, 1] }, expected: 1 },
      { input: { height: [4, 3, 2, 1, 4] }, expected: 16 },
      { input: { height: [1, 2, 1] }, expected: 2 },
      { input: { height: [2, 3, 4, 5, 18, 17, 6] }, expected: 17 },
    ],
    vizInput: { height: [1, 8, 6, 2, 5, 4, 8, 3, 7] },
    solution: (input, t) => {
      const height = input.height as number[];
      t.init(height);
      let left = 0;
      let right = height.length - 1;
      let best = 0;
      t.setPointer('L', left);
      t.setPointer('R', right);
      t.step('Widest possible container first.');
      while (left < right) {
        const area = Math.min(height[left], height[right]) * (right - left);
        t.setWindow(left, right);
        t.compare(left, right);
        if (area > best) {
          best = area;
          t.setResult(best);
          t.step(`Area = min(${height[left]}, ${height[right]}) × ${right - left} = ${area} ← new best.`);
        } else {
          t.step(`Area = ${area} (best stays ${best}).`);
        }
        if (height[left] < height[right]) {
          left++;
          t.setPointer('L', left);
          t.step(`Left wall shorter → move L to ${left} hoping for a taller wall.`);
        } else {
          right--;
          t.setPointer('R', right);
          t.step(`Right wall shorter (or equal) → move R to ${right}.`);
        }
      }
      t.clearWindow();
      t.clearCompare();
      t.step(`Best area found: ${best}.`);
      return best;
    },
  },
  {
    id: 'remove-duplicates',
    patternId: 'two-pointers',
    title: 'Remove Duplicates From Sorted Array',
    difficulty: 'Easy',
    leetcodeUrl: 'https://leetcode.com/problems/remove-duplicates-from-sorted-array/',
    blurb: 'A slow write-pointer trails a fast scan, compacting unique values to the front.',
    prompt:
      'Given a sorted array `arr`, remove the duplicates **in place** so each unique value appears once, keeping their order at the front. Return the count `k` of unique elements. A slow pointer marks the next write slot while a fast pointer scans ahead.',
    examples: [
      { input: 'arr = [2,3,3,3,6,9,9]', output: '4', note: 'front becomes [2,3,6,9]' },
      { input: 'arr = [2,2,2,11]', output: '2', note: 'front becomes [2,11]' },
    ],
    functionName: 'removeDuplicates',
    argNames: ['arr'],
    solutionCode: `function removeDuplicates(arr) {
  if (arr.length === 0) return 0;
  let nextNonDup = 1;

  for (let i = 1; i < arr.length; i++) {
    if (arr[nextNonDup - 1] !== arr[i]) {
      arr[nextNonDup] = arr[i];
      nextNonDup++;
    }
  }
  return nextNonDup;
}`,
    testCases: [
      { input: { arr: [2, 3, 3, 3, 6, 9, 9] }, expected: 4 },
      { input: { arr: [2, 2, 2, 11] }, expected: 2 },
      { input: { arr: [1, 2, 3] }, expected: 3 },
      { input: { arr: [1, 1, 1, 1] }, expected: 1 },
      { input: { arr: [] }, expected: 0 },
    ],
    vizInput: { arr: [2, 3, 3, 3, 6, 9, 9] },
    solution: (input, t) => {
      const arr = input.arr as number[];
      t.init(arr);
      if (arr.length === 0) {
        t.setResult(0);
        t.step('Empty array → 0 unique.');
        return 0;
      }
      let nextNonDup = 1;
      t.setPointer('next', 1);
      t.setPointer('i', 1);
      t.step('arr[0] is always unique. Scan with i; write uniques at next.');
      for (let i = 1; i < arr.length; i++) {
        t.setPointer('i', i);
        t.compare(nextNonDup - 1, i);
        if (arr[nextNonDup - 1] !== arr[i]) {
          arr[nextNonDup] = arr[i];
          t.clearCompare();
          t.highlight(nextNonDup);
          t.step(`arr[${i}] = ${arr[i]} is new → write it at index ${nextNonDup}.`);
          nextNonDup++;
          t.setPointer('next', nextNonDup);
          t.clearHighlight();
        } else {
          t.step(`arr[${i}] = ${arr[i]} duplicates arr[${nextNonDup - 1}] → skip.`);
        }
      }
      t.clearCompare();
      t.highlight(...Array.from({ length: nextNonDup }, (_, k) => k));
      t.setResult(nextNonDup);
      t.step(`${nextNonDup} unique value(s) now sit at the front.`);
      return nextNonDup;
    },
  },
  {
    id: 'dutch-national-flag',
    patternId: 'two-pointers',
    title: 'Sort Colors (Dutch National Flag)',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/sort-colors/',
    blurb: 'Three pointers partition 0s, 1s and 2s in a single in-place pass.',
    prompt:
      'Given `nums` containing only `0`, `1` and `2`, sort it **in place** in one pass, then return the array. Keep `low` and `high` as the borders of the unsolved region and scan with `i`: send 0s to the low end, 2s to the high end, and leave 1s in the middle.',
    examples: [
      { input: 'nums = [2,0,2,1,1,0]', output: '[0,0,1,1,2,2]' },
      { input: 'nums = [2,0,1]', output: '[0,1,2]' },
    ],
    functionName: 'sortColors',
    argNames: ['nums'],
    solutionCode: `function sortColors(nums) {
  let low = 0;
  let high = nums.length - 1;
  let i = 0;

  while (i <= high) {
    if (nums[i] === 0) {
      [nums[i], nums[low]] = [nums[low], nums[i]];
      low++;
      i++;
    } else if (nums[i] === 2) {
      [nums[i], nums[high]] = [nums[high], nums[i]];
      high--;
    } else {
      i++;
    }
  }
  return nums;
}`,
    testCases: [
      { input: { nums: [2, 0, 2, 1, 1, 0] }, expected: [0, 0, 1, 1, 2, 2] },
      { input: { nums: [2, 0, 1] }, expected: [0, 1, 2] },
      { input: { nums: [0] }, expected: [0] },
      { input: { nums: [1, 0] }, expected: [0, 1] },
      { input: { nums: [2, 2, 1, 0, 0, 1] }, expected: [0, 0, 1, 1, 2, 2] },
    ],
    vizInput: { nums: [2, 0, 2, 1, 1, 0] },
    solution: (input, t) => {
      const nums = input.nums as number[];
      t.init(nums);
      let low = 0;
      let high = nums.length - 1;
      let i = 0;
      t.setPointer('low', low);
      t.setPointer('i', i);
      t.setPointer('high', high);
      t.step('low/high bound the unsorted region; i scans it.');
      while (i <= high) {
        if (nums[i] === 0) {
          t.compare(i, low);
          t.step(`nums[${i}] = 0 → swap it down into the low region.`);
          [nums[i], nums[low]] = [nums[low], nums[i]];
          low++;
          i++;
          t.setPointer('low', low);
          t.setPointer('i', i);
          t.clearCompare();
          t.step('Advance low and i.');
        } else if (nums[i] === 2) {
          t.compare(i, high);
          t.step(`nums[${i}] = 2 → swap it up into the high region.`);
          [nums[i], nums[high]] = [nums[high], nums[i]];
          high--;
          t.setPointer('high', high);
          t.clearCompare();
          t.step('Shrink high; re-examine the value swapped into i.');
        } else {
          t.step(`nums[${i}] = 1 → already in the middle, advance i.`);
          i++;
          t.setPointer('i', i);
        }
      }
      t.clearCompare();
      t.highlight(...nums.map((_, k) => k));
      t.setResult([...nums]);
      t.step('All 0s, 1s and 2s grouped — array sorted.');
      return nums;
    },
  },
  {
    id: 'squaring-a-sorted-array',
    patternId: 'two-pointers',
    title: 'Squaring a Sorted Array',
    difficulty: 'Easy',
    leetcodeUrl: 'https://leetcode.com/problems/squares-of-a-sorted-array/',
    blurb: 'Merge squares from both ends into a sorted result, largest first.',
    prompt:
      'Given a sorted array `nums` (which may contain negatives), return a new array of each number squared, in **non-decreasing** order. The largest square always sits at one of the two ends, so compare the ends and fill the result array from the back.',
    examples: [
      { input: 'nums = [-4,-1,0,3,10]', output: '[0,1,9,16,100]' },
      { input: 'nums = [-7,-3,2,3,11]', output: '[4,9,9,49,121]' },
    ],
    functionName: 'sortedSquares',
    argNames: ['nums'],
    solutionCode: `function sortedSquares(nums) {
  const n = nums.length;
  const res = new Array(n);
  let left = 0;
  let right = n - 1;

  for (let i = n - 1; i >= 0; i--) {
    const l = nums[left] * nums[left];
    const r = nums[right] * nums[right];
    if (l > r) { res[i] = l; left++; }
    else { res[i] = r; right--; }
  }
  return res;
}`,
    testCases: [
      { input: { nums: [-4, -1, 0, 3, 10] }, expected: [0, 1, 9, 16, 100] },
      { input: { nums: [-7, -3, 2, 3, 11] }, expected: [4, 9, 9, 49, 121] },
      { input: { nums: [-5, -3, -2, -1] }, expected: [1, 4, 9, 25] },
      { input: { nums: [1, 2, 3] }, expected: [1, 4, 9] },
      { input: { nums: [0] }, expected: [0] },
    ],
    vizInput: { nums: [-4, -1, 0, 3, 10] },
    solution: (input, t) => {
      const nums = input.nums as number[];
      t.init(nums);
      const n = nums.length;
      const res = new Array(n).fill(0);
      let left = 0;
      let right = n - 1;
      t.setPointer('L', left);
      t.setPointer('R', right);
      t.step('The biggest square is at one end — fill the answer from the back.');
      for (let i = n - 1; i >= 0; i--) {
        const l = nums[left] * nums[left];
        const r = nums[right] * nums[right];
        t.compare(left, right);
        if (l > r) {
          res[i] = l;
          t.step(`(${nums[left]})² = ${l} > (${nums[right]})² = ${r} → put ${l} at slot ${i}.`);
          left++;
          if (left < n) t.setPointer('L', left);
        } else {
          res[i] = r;
          t.step(`(${nums[right]})² = ${r} ≥ (${nums[left]})² = ${l} → put ${r} at slot ${i}.`);
          right--;
          if (right >= 0) t.setPointer('R', right);
        }
        t.setResult([...res]);
      }
      t.clearCompare();
      t.step(`Sorted squares: [${res.join(', ')}].`);
      return res;
    },
  },
  {
    id: 'triplet-sum-to-zero',
    patternId: 'two-pointers',
    title: 'Triplet Sum to Zero (3Sum)',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/3sum/',
    blurb: 'Fix one number, then two-pointer the rest for pairs that cancel it.',
    prompt:
      'Given an array `nums`, return all **unique** triplets `[a, b, c]` with `a + b + c === 0`. Sort the array, fix each number as the pivot, and use two pointers on the remaining range; skip duplicates so no triplet repeats. Each triplet must be in ascending order, and the list ordered by the values it was discovered in.',
    examples: [
      { input: 'nums = [-1,0,1,2,-1,-4]', output: '[[-1,-1,2],[-1,0,1]]' },
      { input: 'nums = [0,1,1]', output: '[]' },
      { input: 'nums = [0,0,0]', output: '[[0,0,0]]' },
    ],
    functionName: 'threeSum',
    argNames: ['nums'],
    solutionCode: `function threeSum(nums) {
  nums.sort((a, b) => a - b);
  const res = [];

  for (let i = 0; i < nums.length - 2; i++) {
    if (i > 0 && nums[i] === nums[i - 1]) continue;
    let left = i + 1;
    let right = nums.length - 1;
    while (left < right) {
      const sum = nums[i] + nums[left] + nums[right];
      if (sum === 0) {
        res.push([nums[i], nums[left], nums[right]]);
        left++;
        right--;
        while (left < right && nums[left] === nums[left - 1]) left++;
        while (left < right && nums[right] === nums[right + 1]) right--;
      } else if (sum < 0) {
        left++;
      } else {
        right--;
      }
    }
  }
  return res;
}`,
    testCases: [
      { input: { nums: [-1, 0, 1, 2, -1, -4] }, expected: [[-1, -1, 2], [-1, 0, 1]] },
      { input: { nums: [0, 1, 1] }, expected: [] },
      { input: { nums: [0, 0, 0] }, expected: [[0, 0, 0]] },
      { input: { nums: [-2, 0, 1, 1, 2] }, expected: [[-2, 0, 2], [-2, 1, 1]] },
      { input: { nums: [3, -2, 1, 0] }, expected: [] },
    ],
    vizInput: { nums: [-1, 0, 1, 2, -1, -4] },
    solution: (input, t) => {
      const nums = (input.nums as number[]).slice().sort((a, b) => a - b);
      t.init(nums);
      const res: number[][] = [];
      t.step('Sort first, then fix one number and two-pointer the rest.');
      for (let i = 0; i < nums.length - 2; i++) {
        if (i > 0 && nums[i] === nums[i - 1]) {
          t.step(`Skip duplicate pivot ${nums[i]}.`);
          continue;
        }
        let left = i + 1;
        let right = nums.length - 1;
        t.setPointer('i', i);
        t.setPointer('L', left);
        t.setPointer('R', right);
        t.step(`Fix ${nums[i]} at index ${i}; look for two values summing to ${-nums[i]}.`);
        while (left < right) {
          const sum = nums[i] + nums[left] + nums[right];
          t.compare(left, right);
          if (sum === 0) {
            res.push([nums[i], nums[left], nums[right]]);
            t.highlight(i, left, right);
            t.setResult(`${res.length} triplet(s)`);
            t.step(`${nums[i]} + ${nums[left]} + ${nums[right]} = 0 → record [${nums[i]}, ${nums[left]}, ${nums[right]}].`);
            left++;
            right--;
            while (left < right && nums[left] === nums[left - 1]) left++;
            while (left < right && nums[right] === nums[right + 1]) right--;
            t.setPointer('L', left);
            t.setPointer('R', right);
            t.clearHighlight();
          } else if (sum < 0) {
            t.step(`Sum ${sum} < 0 → need a larger value, move L right.`);
            left++;
            t.setPointer('L', left);
          } else {
            t.step(`Sum ${sum} > 0 → need a smaller value, move R left.`);
            right--;
            t.setPointer('R', right);
          }
        }
      }
      t.clearCompare();
      t.setResult(`${res.length} triplet(s)`);
      t.step(`Found ${res.length} unique triplet(s).`);
      return res;
    },
  },
  {
    id: 'triplet-sum-close-to-target',
    patternId: 'two-pointers',
    title: 'Triplet Sum Close to Target',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/3sum-closest/',
    blurb: 'Squeeze two pointers to find the triplet sum nearest a target.',
    prompt:
      'Given an array `nums` and a `target`, return the sum of the triplet that is **closest** to `target`. Sort the array, fix each number, and move two pointers inward; track the smallest distance `|target − sum|` seen. If two sums tie, return the first one found.',
    examples: [
      { input: 'nums = [-1,2,1,-4], target = 1', output: '2', note: '-1 + 2 + 1 = 2' },
      { input: 'nums = [1,1,1,0], target = -100', output: '2' },
    ],
    functionName: 'threeSumClosest',
    argNames: ['nums', 'target'],
    solutionCode: `function threeSumClosest(nums, target) {
  nums.sort((a, b) => a - b);
  let closest = nums[0] + nums[1] + nums[2];

  for (let i = 0; i < nums.length - 2; i++) {
    let left = i + 1;
    let right = nums.length - 1;
    while (left < right) {
      const sum = nums[i] + nums[left] + nums[right];
      if (Math.abs(target - sum) < Math.abs(target - closest)) closest = sum;
      if (sum === target) return sum;
      if (sum < target) left++;
      else right--;
    }
  }
  return closest;
}`,
    testCases: [
      { input: { nums: [-1, 2, 1, -4], target: 1 }, expected: 2 },
      { input: { nums: [1, 1, 1, 0], target: -100 }, expected: 2 },
      { input: { nums: [0, 0, 0], target: 1 }, expected: 0 },
      { input: { nums: [1, 2, 3, 4], target: 10 }, expected: 9 },
      { input: { nums: [-2, 0, 1, 2], target: 2 }, expected: 1 },
    ],
    vizInput: { nums: [-1, 2, 1, -4], target: 1 },
    solution: (input, t) => {
      const nums = (input.nums as number[]).slice().sort((a, b) => a - b);
      const target = input.target as number;
      t.init(nums);
      let closest = nums[0] + nums[1] + nums[2];
      t.setResult(closest);
      t.step(`Sort, then squeeze two pointers toward target ${target}.`);
      for (let i = 0; i < nums.length - 2; i++) {
        let left = i + 1;
        let right = nums.length - 1;
        t.setPointer('i', i);
        t.setPointer('L', left);
        t.setPointer('R', right);
        while (left < right) {
          const sum = nums[i] + nums[left] + nums[right];
          t.compare(left, right);
          if (Math.abs(target - sum) < Math.abs(target - closest)) {
            closest = sum;
            t.setResult(closest);
            t.step(`Sum ${sum} is closer to ${target} → closest = ${closest}.`);
          } else {
            t.step(`Sum ${sum} (closest stays ${closest}).`);
          }
          if (sum === target) {
            t.highlight(i, left, right);
            t.step(`Exact hit: ${sum} = ${target}.`);
            return sum;
          }
          if (sum < target) {
            left++;
            t.setPointer('L', left);
          } else {
            right--;
            t.setPointer('R', right);
          }
        }
      }
      t.clearCompare();
      t.setResult(closest);
      t.step(`Closest achievable sum = ${closest}.`);
      return closest;
    },
  },
  {
    id: 'triplets-with-smaller-sum',
    patternId: 'two-pointers',
    title: 'Triplets With Smaller Sum',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/3sum-smaller/',
    blurb: 'Count triplets whose sum stays below a target in one sweep each.',
    prompt:
      'Given an array `arr` and a `target`, count the triplets `i < j < k` with `arr[i] + arr[j] + arr[k] < target`. Sort the array; for each fixed pivot, when the two-pointer sum is below target, **every** index between `left` and `right` also works, so add `right − left` at once.',
    examples: [
      { input: 'arr = [-1,0,2,3], target = 3', output: '2', note: '[-1,0,2] and [-1,0,3]' },
      { input: 'arr = [-1,4,2,1,3], target = 5', output: '4' },
    ],
    functionName: 'tripletWithSmallerSum',
    argNames: ['arr', 'target'],
    solutionCode: `function tripletWithSmallerSum(arr, target) {
  arr.sort((a, b) => a - b);
  let count = 0;

  for (let i = 0; i < arr.length - 2; i++) {
    let left = i + 1;
    let right = arr.length - 1;
    while (left < right) {
      if (arr[i] + arr[left] + arr[right] < target) {
        count += right - left;
        left++;
      } else {
        right--;
      }
    }
  }
  return count;
}`,
    testCases: [
      { input: { arr: [-1, 0, 2, 3], target: 3 }, expected: 2 },
      { input: { arr: [-1, 4, 2, 1, 3], target: 5 }, expected: 4 },
      { input: { arr: [1, 2, 3], target: 10 }, expected: 1 },
      { input: { arr: [1, 2, 3], target: 6 }, expected: 0 },
      { input: { arr: [0, 0, 0], target: 1 }, expected: 1 },
    ],
    vizInput: { arr: [-1, 0, 2, 3], target: 3 },
    solution: (input, t) => {
      const arr = (input.arr as number[]).slice().sort((a, b) => a - b);
      const target = input.target as number;
      t.init(arr);
      let count = 0;
      t.step(`Sort, then count triplets with sum < ${target}.`);
      for (let i = 0; i < arr.length - 2; i++) {
        let left = i + 1;
        let right = arr.length - 1;
        t.setPointer('i', i);
        t.setPointer('L', left);
        t.setPointer('R', right);
        while (left < right) {
          const sum = arr[i] + arr[left] + arr[right];
          t.compare(left, right);
          if (sum < target) {
            count += right - left;
            t.setResult(count);
            t.step(`${sum} < ${target} → all ${right - left} value(s) past L also work (total ${count}).`);
            left++;
            t.setPointer('L', left);
          } else {
            t.step(`${sum} ≥ ${target} → too big, move R left.`);
            right--;
            t.setPointer('R', right);
          }
        }
      }
      t.clearCompare();
      t.setResult(count);
      t.step(`Triplets with sum < ${target}: ${count}.`);
      return count;
    },
  },
  {
    id: 'subarrays-product-less-than-target',
    patternId: 'two-pointers',
    title: 'Subarrays With Product Less Than Target',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/subarray-product-less-than-k/',
    blurb: 'A two-pointer window counts every contiguous subarray under a product cap.',
    prompt:
      'Given an array of positive numbers `nums` and a number `k`, count the contiguous subarrays whose product is **strictly less than** `k`. Grow the window on the right; whenever the product reaches `k`, divide out the left element and advance `left`. Each step adds `right − left + 1` new subarrays.',
    examples: [
      { input: 'nums = [10,5,2,6], k = 100', output: '8' },
      { input: 'nums = [1,1,1], k = 2', output: '6' },
    ],
    functionName: 'numSubarrayProductLessThanK',
    argNames: ['nums', 'k'],
    solutionCode: `function numSubarrayProductLessThanK(nums, k) {
  if (k <= 1) return 0;
  let product = 1;
  let left = 0;
  let count = 0;

  for (let right = 0; right < nums.length; right++) {
    product *= nums[right];
    while (product >= k) {
      product /= nums[left];
      left++;
    }
    count += right - left + 1;
  }
  return count;
}`,
    testCases: [
      { input: { nums: [10, 5, 2, 6], k: 100 }, expected: 8 },
      { input: { nums: [1, 1, 1], k: 2 }, expected: 6 },
      { input: { nums: [10, 9, 10, 4, 3, 8, 3, 3, 6, 2, 10, 10, 9, 3], k: 19 }, expected: 18 },
      { input: { nums: [2, 3, 4], k: 1 }, expected: 0 },
      { input: { nums: [1, 2, 3], k: 0 }, expected: 0 },
    ],
    vizInput: { nums: [10, 5, 2, 6], k: 100 },
    solution: (input, t) => {
      const nums = input.nums as number[];
      const k = input.k as number;
      t.init(nums);
      if (k <= 1) {
        t.setResult(0);
        t.step(`Target ${k} ≤ 1 → no product can be smaller. Answer 0.`);
        return 0;
      }
      let product = 1;
      let left = 0;
      let count = 0;
      t.setPointer('L', 0);
      t.step(`Count subarrays whose product stays below ${k}.`);
      for (let right = 0; right < nums.length; right++) {
        product *= nums[right];
        t.setPointer('R', right);
        t.step(`Extend right to ${nums[right]} → product = ${product}.`);
        while (product >= k) {
          const dropped = nums[left];
          product /= nums[left];
          left++;
          t.setPointer('L', left);
          t.step(`Product ≥ ${k} → divide out ${dropped}, product = ${product}.`);
        }
        t.setWindow(left, right);
        count += right - left + 1;
        t.setResult(count);
        t.step(`${right - left + 1} new subarray(s) end at index ${right} (total ${count}).`);
      }
      t.clearWindow();
      t.setResult(count);
      t.step(`Total subarrays with product < ${k}: ${count}.`);
      return count;
    },
  },
  {
    id: 'remove-element',
    patternId: 'two-pointers',
    title: 'Remove Element',
    difficulty: 'Easy',
    leetcodeUrl: 'https://leetcode.com/problems/remove-element/',
    blurb: 'A write pointer compacts the array, skipping every copy of the key.',
    prompt:
      'Given an array `arr` and a number `key`, remove all instances of `key` **in place** and return the count of remaining elements. The order of the kept elements can change and what is left beyond the count does not matter.\n\nUse a slow write pointer: copy each non-`key` element forward, advancing the writer only when you keep a value.',
    examples: [
      { input: 'arr = [3,2,3,6,3,10,9,3], key = 3', output: '4', note: 'kept: 2,6,10,9' },
      { input: 'arr = [2,11,2,2,1], key = 2', output: '2', note: 'kept: 11,1' },
    ],
    functionName: 'removeElement',
    argNames: ['arr', 'key'],
    solutionCode: `function removeElement(arr, key) {
  let next = 0;                 // slow write pointer
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] !== key) {       // keep it → write and advance
      arr[next] = arr[i];
      next++;
    }
  }
  return next;                  // count of kept elements
}`,
    testCases: [
      { input: { arr: [3, 2, 3, 6, 3, 10, 9, 3], key: 3 }, expected: 4 },
      { input: { arr: [2, 11, 2, 2, 1], key: 2 }, expected: 2 },
      { input: { arr: [1], key: 1 }, expected: 0 },
      { input: { arr: [4, 5], key: 6 }, expected: 2 },
      { input: { arr: [2, 2, 2], key: 2 }, expected: 0 },
    ],
    approach:
      'Keep two indices over one array: a fast reader scanning every element and a slow writer marking where the next kept value goes. Whenever the reader sees a value other than `key`, copy it to the writer position and bump the writer. Elements equal to `key` are simply skipped. The writer ends at the count of surviving elements, and everything is done with O(1) extra space.',
    complexity: 'Time O(n), Space O(1)',
  },
  {
    id: 'quadruple-sum-to-target',
    patternId: 'two-pointers',
    title: 'Quadruple Sum to Target (4Sum)',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/4sum/',
    blurb: 'Fix two numbers, then two-pointer the rest — skipping duplicates for unique quads.',
    prompt:
      'Given an array `nums` and a `target`, find all **unique** quadruplets `[a, b, c, d]` such that `a + b + c + d === target`.\n\nSort, fix the first two numbers with nested loops, then run a two-pointer search on the remaining range. Skip equal neighbors at every level to avoid duplicate quadruplets.',
    examples: [
      { input: 'nums = [4,1,2,-1,1,-3], target = 1', output: '[[-3,-1,1,4],[-3,1,1,2]]' },
      { input: 'nums = [2,0,-1,1,-2,2], target = 2', output: '[[-2,0,2,2],[-1,0,1,2]]' },
    ],
    functionName: 'searchQuadruplets',
    argNames: ['nums', 'target'],
    unordered: true,
    solutionCode: `function searchQuadruplets(nums, target) {
  nums.sort((a, b) => a - b);
  const quads = [];
  for (let i = 0; i < nums.length - 3; i++) {
    if (i > 0 && nums[i] === nums[i - 1]) continue;      // skip dup first
    for (let j = i + 1; j < nums.length - 2; j++) {
      if (j > i + 1 && nums[j] === nums[j - 1]) continue; // skip dup second
      let left = j + 1, right = nums.length - 1;
      while (left < right) {
        const sum = nums[i] + nums[j] + nums[left] + nums[right];
        if (sum === target) {
          quads.push([nums[i], nums[j], nums[left], nums[right]]);
          left++; right--;
          while (left < right && nums[left] === nums[left - 1]) left++;
          while (left < right && nums[right] === nums[right + 1]) right--;
        } else if (sum < target) left++;
        else right--;
      }
    }
  }
  return quads;
}`,
    testCases: [
      { input: { nums: [4, 1, 2, -1, 1, -3], target: 1 }, expected: [[-3, -1, 1, 4], [-3, 1, 1, 2]] },
      { input: { nums: [2, 0, -1, 1, -2, 2], target: 2 }, expected: [[-2, 0, 2, 2], [-1, 0, 1, 2]] },
      {
        input: { nums: [1, 0, -1, 0, -2, 2], target: 0 },
        expected: [[-2, -1, 1, 2], [-2, 0, 0, 2], [-1, 0, 0, 1]],
      },
      { input: { nums: [0, 0, 0, 0], target: 0 }, expected: [[0, 0, 0, 0]] },
      { input: { nums: [1, 2, 3, 4], target: 100 }, expected: [] },
    ],
    approach:
      'Extend the 3Sum idea by one level. After sorting, two nested loops pin the first and second numbers, and a classic two-pointer sweep finds pairs that complete the target on the remaining suffix. Duplicate quadruplets are avoided by skipping over equal neighbors at the `i`, `j`, and both pointer levels. Sorting is O(n log n); the triple-nested search is O(n³).',
    complexity: 'Time O(n³), Space O(1) beyond the output (plus sort)',
  },
  {
    id: 'backspace-compare',
    patternId: 'two-pointers',
    title: 'Comparing Strings with Backspaces',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/backspace-string-compare/',
    blurb: 'Scan both strings from the right, letting # eat the next real character.',
    prompt:
      'Given two strings `str1` and `str2` where `#` means a backspace, return `true` if they are equal after all backspaces are applied.\n\nWalk both strings from the **end**: each `#` cancels the next non-`#` character to its left. Compare the surviving characters in lockstep without ever building the edited strings.',
    examples: [
      { input: 'str1 = "xy#z", str2 = "xzz#"', output: 'true', note: 'both reduce to "xz"' },
      { input: 'str1 = "xy#z", str2 = "xyz#"', output: 'false', note: '"xz" vs "xy"' },
    ],
    functionName: 'backspaceCompare',
    argNames: ['str1', 'str2'],
    solutionCode: `function backspaceCompare(str1, str2) {
  let i = str1.length - 1, j = str2.length - 1;
  while (i >= 0 || j >= 0) {
    i = nextValidCharIndex(str1, i);
    j = nextValidCharIndex(str2, j);
    if (i < 0 && j < 0) return true;     // both exhausted together
    if (i < 0 || j < 0) return false;    // only one exhausted
    if (str1[i] !== str2[j]) return false;
    i--; j--;
  }
  return true;
}

function nextValidCharIndex(str, index) {
  let backspaces = 0;
  while (index >= 0) {
    if (str[index] === '#') backspaces++;     // pending deletion
    else if (backspaces > 0) backspaces--;    // this char gets deleted
    else break;                               // a surviving char
    index--;
  }
  return index;
}`,
    testCases: [
      { input: { str1: 'xy#z', str2: 'xzz#' }, expected: true },
      { input: { str1: 'xy#z', str2: 'xyz#' }, expected: false },
      { input: { str1: 'xp#', str2: 'xyz##' }, expected: true },
      { input: { str1: 'ab##', str2: 'c#d#' }, expected: true },
      { input: { str1: 'a##c', str2: '#a#c' }, expected: true },
    ],
    approach:
      'Building the post-backspace strings costs extra memory; instead scan both from the right with a helper that, from a given index, skips ahead past any characters cancelled by `#` and returns the next surviving character index. Compare those survivors one pair at a time. The strings match only if both run out at the same moment and every compared pair is equal — all in O(1) extra space.',
    complexity: 'Time O(n + m), Space O(1)',
  },
  {
    id: 'minimum-window-sort',
    patternId: 'two-pointers',
    title: 'Minimum Window Sort',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/shortest-unsorted-continuous-subarray/',
    blurb: 'Find the smallest middle window that, once sorted, sorts the whole array.',
    prompt:
      'Given an array `arr`, find the length of the **smallest contiguous subarray** that, if sorted, makes the entire array sorted in ascending order. Return `0` if it is already sorted.\n\nFind the first out-of-order element from each end, then widen that window to include any element outside it that is larger than the window minimum or smaller than the window maximum.',
    examples: [
      { input: 'arr = [1,2,5,3,7,10,9,12]', output: '5', note: 'sort [5,3,7,10,9]' },
      { input: 'arr = [1,3,2,0,-1,7,10]', output: '5', note: 'sort [3,2,0,-1,7]' },
    ],
    functionName: 'shortestWindowSort',
    argNames: ['arr'],
    solutionCode: `function shortestWindowSort(arr) {
  let low = 0, high = arr.length - 1;
  // 1. find the first number out of order from the left...
  while (low < arr.length - 1 && arr[low] <= arr[low + 1]) low++;
  if (low === arr.length - 1) return 0;          // already sorted
  // ...and from the right
  while (high > 0 && arr[high] >= arr[high - 1]) high--;
  // 2. find the min and max of this unsorted window
  let subMin = Infinity, subMax = -Infinity;
  for (let k = low; k <= high; k++) {
    subMin = Math.min(subMin, arr[k]);
    subMax = Math.max(subMax, arr[k]);
  }
  // 3. extend the window to include any number that breaks the order
  while (low > 0 && arr[low - 1] > subMin) low--;
  while (high < arr.length - 1 && arr[high + 1] < subMax) high++;
  return high - low + 1;
}`,
    testCases: [
      { input: { arr: [1, 2, 5, 3, 7, 10, 9, 12] }, expected: 5 },
      { input: { arr: [1, 3, 2, 0, -1, 7, 10] }, expected: 5 },
      { input: { arr: [1, 2, 3] }, expected: 0 },
      { input: { arr: [3, 2, 1] }, expected: 3 },
      { input: { arr: [1, 3, 2, 2, 2] }, expected: 4 },
    ],
    approach:
      'Scan inward from both ends to locate the first elements that violate ascending order — these bound a candidate window. Compute the minimum and maximum inside it, then stretch the window outward: any element to the left greater than the window minimum, or to the right smaller than the window maximum, must also be sorted. The final width is the answer, found in a few linear passes.',
    complexity: 'Time O(n), Space O(1)',
  },
];
