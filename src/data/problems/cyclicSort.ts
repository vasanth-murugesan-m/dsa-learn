import type { Problem } from '@/types';

export const cyclicSortProblems: Problem[] = [
  {
    id: 'cyclic-sort',
    patternId: 'cyclic-sort',
    title: 'Cyclic Sort',
    difficulty: 'Easy',
    leetcodeUrl: 'https://leetcode.com/problems/missing-number/',
    blurb: 'Swap each number straight to its home index — value v lives at index v−1.',
    prompt:
      'Given `nums` holding `n` **distinct** numbers from the range `1` to `n`, sort it **in place** in O(n) time and O(1) space, then return the array. Because value `v` belongs at index `v − 1`, keep swapping the number at `i` to its correct slot until `i` already holds the right value, then advance.',
    examples: [
      { input: 'nums = [3,1,5,4,2]', output: '[1,2,3,4,5]' },
      { input: 'nums = [2,6,4,3,1,5]', output: '[1,2,3,4,5,6]' },
    ],
    functionName: 'cyclicSort',
    argNames: ['nums'],
    solutionCode: `function cyclicSort(nums) {
  let i = 0;
  while (i < nums.length) {
    const correct = nums[i] - 1;
    if (nums[i] !== nums[correct]) {
      [nums[i], nums[correct]] = [nums[correct], nums[i]];
    } else {
      i++;
    }
  }
  return nums;
}`,
    testCases: [
      { input: { nums: [3, 1, 5, 4, 2] }, expected: [1, 2, 3, 4, 5] },
      { input: { nums: [2, 6, 4, 3, 1, 5] }, expected: [1, 2, 3, 4, 5, 6] },
      { input: { nums: [1, 5, 6, 4, 3, 2] }, expected: [1, 2, 3, 4, 5, 6] },
      { input: { nums: [1] }, expected: [1] },
      { input: { nums: [2, 1] }, expected: [1, 2] },
    ],
    vizInput: { nums: [3, 1, 5, 4, 2] },
    solution: (input, t) => {
      const nums = input.nums as number[];
      t.init(nums);
      let i = 0;
      t.setPointer('i', 0);
      t.step('Each value v belongs at index v−1. Swap until every slot is correct.');
      while (i < nums.length) {
        const correct = nums[i] - 1;
        t.setPointer('i', i);
        t.setPointer('j', correct);
        if (nums[i] !== nums[correct]) {
          t.compare(i, correct);
          t.step(`nums[${i}] = ${nums[i]} belongs at index ${correct} → swap.`);
          [nums[i], nums[correct]] = [nums[correct], nums[i]];
          t.clearCompare();
          t.step(`Swapped. Re-check index ${i}.`);
        } else {
          t.highlight(i);
          t.step(`nums[${i}] = ${nums[i]} is already home → advance i.`);
          t.clearHighlight();
          i++;
          t.setPointer('i', i);
        }
      }
      t.removePointer('i');
      t.removePointer('j');
      t.highlight(...nums.map((_, k) => k));
      t.setResult([...nums]);
      t.step('Every number sits at index value−1 — sorted.');
      return nums;
    },
  },
  {
    id: 'find-missing-number',
    patternId: 'cyclic-sort',
    title: 'Find the Missing Number',
    difficulty: 'Easy',
    leetcodeUrl: 'https://leetcode.com/problems/missing-number/',
    blurb: 'Cyclic-sort the range, then the first index whose value is wrong is the answer.',
    prompt:
      'Given `nums` containing `n` **distinct** numbers from the range `0` to `n` (so exactly one value in that range is missing), return the missing number. Place each value `v` at index `v` with cyclic sort, then the first index `j` where `nums[j] !== j` is the missing number. If all match, the answer is `n`.',
    examples: [
      { input: 'nums = [4,0,3,1]', output: '2' },
      { input: 'nums = [8,3,5,2,4,6,0,1]', output: '7' },
    ],
    functionName: 'findMissingNumber',
    argNames: ['nums'],
    solutionCode: `function findMissingNumber(nums) {
  const n = nums.length;
  let i = 0;
  while (i < n) {
    const correct = nums[i];
    if (nums[i] < n && nums[i] !== nums[correct]) {
      [nums[i], nums[correct]] = [nums[correct], nums[i]];
    } else {
      i++;
    }
  }
  for (let j = 0; j < n; j++) {
    if (nums[j] !== j) return j;
  }
  return n;
}`,
    testCases: [
      { input: { nums: [4, 0, 3, 1] }, expected: 2 },
      { input: { nums: [8, 3, 5, 2, 4, 6, 0, 1] }, expected: 7 },
      { input: { nums: [0] }, expected: 1 },
      { input: { nums: [1] }, expected: 0 },
      { input: { nums: [0, 1, 2] }, expected: 3 },
    ],
    vizInput: { nums: [4, 0, 3, 1] },
    solution: (input, t) => {
      const nums = input.nums as number[];
      const n = nums.length;
      t.init(nums);
      let i = 0;
      t.setPointer('i', 0);
      t.step(`Numbers come from 0…${n} with one missing. Place each value v at index v.`);
      while (i < n) {
        const correct = nums[i];
        t.setPointer('i', i);
        if (correct < n) t.setPointer('j', correct);
        else t.removePointer('j');
        if (nums[i] < n && nums[i] !== nums[correct]) {
          t.compare(i, correct);
          t.step(`nums[${i}] = ${nums[i]} belongs at index ${correct} → swap.`);
          [nums[i], nums[correct]] = [nums[correct], nums[i]];
          t.clearCompare();
          t.step(`Swapped. Re-check index ${i}.`);
        } else {
          i++;
          t.setPointer('i', i);
          t.step(
            nums[i - 1] === n
              ? `${n} can't have a home index here → skip.`
              : `Index ${i - 1} already holds ${i - 1} → advance.`,
          );
        }
      }
      t.removePointer('i');
      t.removePointer('j');
      t.step('Cyclically sorted. Scan for the first index whose value ≠ index.');
      for (let j = 0; j < n; j++) {
        t.setPointer('scan', j);
        if (nums[j] !== j) {
          t.highlight(j);
          t.setResult(j);
          t.step(`Index ${j} holds ${nums[j]} ≠ ${j} → missing number is ${j}.`);
          return j;
        }
        t.step(`Index ${j} holds ${j} ✓.`);
      }
      t.removePointer('scan');
      t.setResult(n);
      t.step(`Every index matched → the missing number is ${n}.`);
      return n;
    },
  },
  {
    id: 'find-all-missing-numbers',
    patternId: 'cyclic-sort',
    title: 'Find All Missing Numbers',
    difficulty: 'Easy',
    leetcodeUrl: 'https://leetcode.com/problems/find-all-numbers-disappeared-in-an-array/',
    blurb: 'Cyclic-sort 1…n, then every index still holding the wrong value names a missing number.',
    prompt:
      'Given `nums` of `n` numbers in the range `1` to `n` (some may repeat), return **all** numbers in `1…n` that are missing, in ascending order. Place value `v` at index `v − 1`; afterwards each index `j` where `nums[j] !== j + 1` means `j + 1` never appeared.',
    examples: [
      { input: 'nums = [4,3,2,7,8,2,3,1]', output: '[5,6]' },
      { input: 'nums = [1,1]', output: '[2]' },
    ],
    functionName: 'findAllMissingNumbers',
    argNames: ['nums'],
    solutionCode: `function findAllMissingNumbers(nums) {
  let i = 0;
  while (i < nums.length) {
    const correct = nums[i] - 1;
    if (nums[i] !== nums[correct]) {
      [nums[i], nums[correct]] = [nums[correct], nums[i]];
    } else {
      i++;
    }
  }
  const missing = [];
  for (let j = 0; j < nums.length; j++) {
    if (nums[j] !== j + 1) missing.push(j + 1);
  }
  return missing;
}`,
    testCases: [
      { input: { nums: [4, 3, 2, 7, 8, 2, 3, 1] }, expected: [5, 6] },
      { input: { nums: [1, 1] }, expected: [2] },
      { input: { nums: [2, 3, 1, 8, 2, 3, 5, 1] }, expected: [4, 6, 7] },
      { input: { nums: [1, 2, 3] }, expected: [] },
      { input: { nums: [2, 2, 2, 2] }, expected: [1, 3, 4] },
    ],
    vizInput: { nums: [4, 3, 2, 7, 8, 2, 3, 1] },
    solution: (input, t) => {
      const nums = input.nums as number[];
      const n = nums.length;
      t.init(nums);
      let i = 0;
      t.setPointer('i', 0);
      t.step('Place each value v at index v−1 with cyclic sort.');
      while (i < n) {
        const correct = nums[i] - 1;
        t.setPointer('i', i);
        t.setPointer('j', correct);
        if (nums[i] !== nums[correct]) {
          t.compare(i, correct);
          t.step(`nums[${i}] = ${nums[i]} belongs at index ${correct} → swap.`);
          [nums[i], nums[correct]] = [nums[correct], nums[i]];
          t.clearCompare();
          t.step(`Swapped. Re-check index ${i}.`);
        } else {
          i++;
          t.setPointer('i', i);
          t.step('This slot is settled → advance i.');
        }
      }
      t.removePointer('i');
      t.removePointer('j');
      t.step('Now scan: any index whose value ≠ index+1 reveals a missing number.');
      const missing: number[] = [];
      const wrong: number[] = [];
      for (let j = 0; j < n; j++) {
        t.setPointer('scan', j);
        if (nums[j] !== j + 1) {
          missing.push(j + 1);
          wrong.push(j);
          t.highlight(...wrong);
          t.setResult([...missing]);
          t.step(`Index ${j} holds ${nums[j]} ≠ ${j + 1} → ${j + 1} is missing.`);
        } else {
          t.step(`Index ${j} holds ${j + 1} ✓.`);
        }
      }
      t.removePointer('scan');
      missing.sort((a, b) => a - b);
      t.setResult([...missing]);
      t.step(`Missing numbers: [${missing.join(', ')}].`);
      return missing;
    },
  },
  {
    id: 'find-duplicate-number',
    patternId: 'cyclic-sort',
    title: 'Find the Duplicate Number',
    difficulty: 'Easy',
    leetcodeUrl: 'https://leetcode.com/problems/find-the-duplicate-number/',
    blurb: 'While cyclic-sorting, the value that wants an already-occupied home is the duplicate.',
    prompt:
      'Given `nums` with `n + 1` numbers in the range `1` to `n`, exactly one value is repeated (possibly many times) — return it **without modifying** the conceptual input and in O(1) extra space. Cyclic-sort: when the number at `i` should go to a slot that already holds that same value, it is the duplicate.',
    examples: [
      { input: 'nums = [1,3,4,2,2]', output: '2' },
      { input: 'nums = [3,1,3,4,2]', output: '3' },
    ],
    functionName: 'findDuplicate',
    argNames: ['nums'],
    solutionCode: `function findDuplicate(nums) {
  let i = 0;
  while (i < nums.length) {
    if (nums[i] !== i + 1) {
      const correct = nums[i] - 1;
      if (nums[i] !== nums[correct]) {
        [nums[i], nums[correct]] = [nums[correct], nums[i]];
      } else {
        return nums[i];
      }
    } else {
      i++;
    }
  }
  return -1;
}`,
    testCases: [
      { input: { nums: [1, 3, 4, 2, 2] }, expected: 2 },
      { input: { nums: [3, 1, 3, 4, 2] }, expected: 3 },
      { input: { nums: [2, 2, 2, 2, 2] }, expected: 2 },
      { input: { nums: [1, 2, 3, 4, 4] }, expected: 4 },
      { input: { nums: [4, 3, 1, 2, 4] }, expected: 4 },
    ],
    vizInput: { nums: [1, 3, 4, 2, 2] },
    solution: (input, t) => {
      const nums = input.nums as number[];
      t.init(nums);
      let i = 0;
      t.setPointer('i', 0);
      t.step('Cyclic-sort until a value wants a slot already holding the same value.');
      while (i < nums.length) {
        t.setPointer('i', i);
        if (nums[i] !== i + 1) {
          const correct = nums[i] - 1;
          t.setPointer('j', correct);
          if (nums[i] !== nums[correct]) {
            t.compare(i, correct);
            t.step(`nums[${i}] = ${nums[i]} belongs at index ${correct} → swap.`);
            [nums[i], nums[correct]] = [nums[correct], nums[i]];
            t.clearCompare();
            t.step(`Swapped. Re-check index ${i}.`);
          } else {
            t.compare(i, correct);
            t.highlight(i, correct);
            t.setResult(nums[i]);
            t.step(`Index ${correct} already holds ${nums[i]} → ${nums[i]} is the duplicate.`);
            return nums[i];
          }
        } else {
          i++;
          t.setPointer('i', i);
          t.step('This slot is correct → advance i.');
        }
      }
      t.setResult(-1);
      t.step('No duplicate found.');
      return -1;
    },
  },
  {
    id: 'find-all-duplicate-numbers',
    patternId: 'cyclic-sort',
    title: 'Find All Duplicate Numbers',
    difficulty: 'Easy',
    leetcodeUrl: 'https://leetcode.com/problems/find-all-duplicates-in-an-array/',
    blurb: 'After cyclic sort, any value sitting in the wrong index is a duplicate.',
    prompt:
      'Given `nums` of `n` numbers in the range `1` to `n` where some appear **twice**, return all values that appear twice, in ascending order. Cyclic-sort the array; then every index `j` whose value `nums[j] !== j + 1` is holding a duplicate.',
    examples: [
      { input: 'nums = [4,3,2,7,8,2,3,1]', output: '[2,3]' },
      { input: 'nums = [1,1,2]', output: '[1]' },
    ],
    functionName: 'findAllDuplicates',
    argNames: ['nums'],
    solutionCode: `function findAllDuplicates(nums) {
  let i = 0;
  while (i < nums.length) {
    const correct = nums[i] - 1;
    if (nums[i] !== nums[correct]) {
      [nums[i], nums[correct]] = [nums[correct], nums[i]];
    } else {
      i++;
    }
  }
  const dups = [];
  for (let j = 0; j < nums.length; j++) {
    if (nums[j] !== j + 1) dups.push(nums[j]);
  }
  return dups.sort((a, b) => a - b);
}`,
    testCases: [
      { input: { nums: [4, 3, 2, 7, 8, 2, 3, 1] }, expected: [2, 3] },
      { input: { nums: [1, 1, 2] }, expected: [1] },
      { input: { nums: [1] }, expected: [] },
      { input: { nums: [2, 2, 3, 3, 1] }, expected: [2, 3] },
      { input: { nums: [5, 4, 3, 2, 1] }, expected: [] },
    ],
    vizInput: { nums: [4, 3, 2, 7, 8, 2, 3, 1] },
    solution: (input, t) => {
      const nums = input.nums as number[];
      const n = nums.length;
      t.init(nums);
      let i = 0;
      t.setPointer('i', 0);
      t.step('Cyclic-sort so every value tries to reach index value−1.');
      while (i < n) {
        const correct = nums[i] - 1;
        t.setPointer('i', i);
        t.setPointer('j', correct);
        if (nums[i] !== nums[correct]) {
          t.compare(i, correct);
          t.step(`nums[${i}] = ${nums[i]} belongs at index ${correct} → swap.`);
          [nums[i], nums[correct]] = [nums[correct], nums[i]];
          t.clearCompare();
          t.step(`Swapped. Re-check index ${i}.`);
        } else {
          i++;
          t.setPointer('i', i);
          t.step('This slot is settled → advance i.');
        }
      }
      t.removePointer('i');
      t.removePointer('j');
      t.step('Scan: a value stuck at the wrong index is a duplicate.');
      const dups: number[] = [];
      const wrong: number[] = [];
      for (let j = 0; j < n; j++) {
        t.setPointer('scan', j);
        if (nums[j] !== j + 1) {
          dups.push(nums[j]);
          wrong.push(j);
          t.highlight(...wrong);
          t.setResult([...dups].sort((a, b) => a - b));
          t.step(`Index ${j} holds ${nums[j]} (belongs at ${nums[j] - 1}) → ${nums[j]} is a duplicate.`);
        } else {
          t.step(`Index ${j} holds ${j + 1} ✓.`);
        }
      }
      t.removePointer('scan');
      dups.sort((a, b) => a - b);
      t.setResult([...dups]);
      t.step(`Duplicates: [${dups.join(', ')}].`);
      return dups;
    },
  },
  {
    id: 'find-corrupt-pair',
    patternId: 'cyclic-sort',
    title: 'Find the Corrupt Pair',
    difficulty: 'Easy',
    leetcodeUrl: 'https://leetcode.com/problems/set-mismatch/',
    blurb: 'One number is duplicated in place of a missing one — cyclic sort exposes both.',
    prompt:
      'Given `nums` that should contain `1` to `n` but where one value is **duplicated** (overwriting another, which is now **missing**), return `[duplicated, missing]`. After cyclic sort, the single index `j` where `nums[j] !== j + 1` gives the duplicate `nums[j]` and the missing `j + 1`.',
    examples: [
      { input: 'nums = [3,1,2,5,2]', output: '[2,4]' },
      { input: 'nums = [3,1,2,3,6,4]', output: '[3,5]' },
    ],
    functionName: 'findCorruptPair',
    argNames: ['nums'],
    solutionCode: `function findCorruptPair(nums) {
  let i = 0;
  while (i < nums.length) {
    const correct = nums[i] - 1;
    if (nums[i] !== nums[correct]) {
      [nums[i], nums[correct]] = [nums[correct], nums[i]];
    } else {
      i++;
    }
  }
  for (let j = 0; j < nums.length; j++) {
    if (nums[j] !== j + 1) return [nums[j], j + 1];
  }
  return [-1, -1];
}`,
    testCases: [
      { input: { nums: [3, 1, 2, 5, 2] }, expected: [2, 4] },
      { input: { nums: [3, 1, 2, 3, 6, 4] }, expected: [3, 5] },
      { input: { nums: [4, 1, 2, 1] }, expected: [1, 3] },
      { input: { nums: [1, 2, 2, 4] }, expected: [2, 3] },
      { input: { nums: [2, 1, 3, 3, 5] }, expected: [3, 4] },
    ],
    vizInput: { nums: [3, 1, 2, 5, 2] },
    solution: (input, t) => {
      const nums = input.nums as number[];
      const n = nums.length;
      t.init(nums);
      let i = 0;
      t.setPointer('i', 0);
      t.step('Cyclic-sort to send each value toward index value−1.');
      while (i < n) {
        const correct = nums[i] - 1;
        t.setPointer('i', i);
        t.setPointer('j', correct);
        if (nums[i] !== nums[correct]) {
          t.compare(i, correct);
          t.step(`nums[${i}] = ${nums[i]} belongs at index ${correct} → swap.`);
          [nums[i], nums[correct]] = [nums[correct], nums[i]];
          t.clearCompare();
          t.step(`Swapped. Re-check index ${i}.`);
        } else {
          i++;
          t.setPointer('i', i);
          t.step('This slot is settled → advance i.');
        }
      }
      t.removePointer('i');
      t.removePointer('j');
      t.step('Scan for the one index whose value is wrong.');
      for (let j = 0; j < n; j++) {
        t.setPointer('scan', j);
        if (nums[j] !== j + 1) {
          t.highlight(j);
          t.setResult([nums[j], j + 1]);
          t.step(`Index ${j} holds ${nums[j]}, so ${nums[j]} is duplicated and ${j + 1} is missing.`);
          return [nums[j], j + 1];
        }
        t.step(`Index ${j} holds ${j + 1} ✓.`);
      }
      t.setResult([-1, -1]);
      t.step('No corruption found.');
      return [-1, -1];
    },
  },
  {
    id: 'smallest-missing-positive',
    patternId: 'cyclic-sort',
    title: 'Smallest Missing Positive Number',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/first-missing-positive/',
    blurb: 'Ignore out-of-range values; the first index that lacks its number is the answer.',
    prompt:
      'Given an unsorted `nums` (any integers), return the smallest **positive** integer that is missing. Only values in `1…n` have a home (`v` at index `v − 1`); negatives and values `> n` are skipped. After sorting, the first index `j` with `nums[j] !== j + 1` gives `j + 1`; if all match, the answer is `n + 1`.',
    examples: [
      { input: 'nums = [-3,1,5,4,2]', output: '3' },
      { input: 'nums = [3,-2,0,1,3]', output: '2' },
    ],
    functionName: 'firstMissingPositive',
    argNames: ['nums'],
    solutionCode: `function firstMissingPositive(nums) {
  const n = nums.length;
  let i = 0;
  while (i < n) {
    const correct = nums[i] - 1;
    if (nums[i] > 0 && nums[i] <= n && nums[i] !== nums[correct]) {
      [nums[i], nums[correct]] = [nums[correct], nums[i]];
    } else {
      i++;
    }
  }
  for (let j = 0; j < n; j++) {
    if (nums[j] !== j + 1) return j + 1;
  }
  return n + 1;
}`,
    testCases: [
      { input: { nums: [-3, 1, 5, 4, 2] }, expected: 3 },
      { input: { nums: [3, -2, 0, 1, 3] }, expected: 2 },
      { input: { nums: [3, 2, 5, 1] }, expected: 4 },
      { input: { nums: [1, 2, 3] }, expected: 4 },
      { input: { nums: [7, 8, 9, 11, 12] }, expected: 1 },
    ],
    vizInput: { nums: [-3, 1, 5, 4, 2] },
    solution: (input, t) => {
      const nums = input.nums as number[];
      const n = nums.length;
      t.init(nums);
      let i = 0;
      t.setPointer('i', 0);
      t.step('Only values in 1…n have a home; place each one at index value−1.');
      while (i < n) {
        const correct = nums[i] - 1;
        t.setPointer('i', i);
        if (nums[i] > 0 && nums[i] <= n) t.setPointer('j', correct);
        else t.removePointer('j');
        if (nums[i] > 0 && nums[i] <= n && nums[i] !== nums[correct]) {
          t.compare(i, correct);
          t.step(`nums[${i}] = ${nums[i]} belongs at index ${correct} → swap.`);
          [nums[i], nums[correct]] = [nums[correct], nums[i]];
          t.clearCompare();
          t.step(`Swapped. Re-check index ${i}.`);
        } else {
          i++;
          t.setPointer('i', i);
          t.step(
            nums[i - 1] > 0 && nums[i - 1] <= n
              ? 'This slot is settled → advance i.'
              : `${nums[i - 1]} is out of range 1…${n} → skip it.`,
          );
        }
      }
      t.removePointer('i');
      t.removePointer('j');
      t.step('Scan for the first index missing its number.');
      for (let j = 0; j < n; j++) {
        t.setPointer('scan', j);
        if (nums[j] !== j + 1) {
          t.highlight(j);
          t.setResult(j + 1);
          t.step(`Index ${j} holds ${nums[j]} ≠ ${j + 1} → smallest missing positive is ${j + 1}.`);
          return j + 1;
        }
        t.step(`Index ${j} holds ${j + 1} ✓.`);
      }
      t.removePointer('scan');
      t.setResult(n + 1);
      t.step(`All of 1…${n} present → answer is ${n + 1}.`);
      return n + 1;
    },
  },
  {
    id: 'first-k-missing-positive',
    patternId: 'cyclic-sort',
    title: 'First K Missing Positive Numbers',
    difficulty: 'Hard',
    leetcodeUrl: 'https://leetcode.com/problems/kth-missing-positive-number/',
    blurb: 'Cyclic-sort, collect in-range gaps, then extend past n while skipping seen extras.',
    prompt:
      'Given an unsorted `nums` and a number `k`, return the first `k` missing positive integers in ascending order. Cyclic-sort the values that fit in `1…n`; collect indices whose value is wrong as the first missing numbers (remembering the out-of-place values), then continue past `n`, skipping any number already present.',
    examples: [
      { input: 'nums = [3,-1,4,5,5], k = 3', output: '[1,2,6]' },
      { input: 'nums = [2,3,4], k = 3', output: '[1,5,6]' },
    ],
    functionName: 'findFirstKMissingPositive',
    argNames: ['nums', 'k'],
    solutionCode: `function findFirstKMissingPositive(nums, k) {
  const n = nums.length;
  let i = 0;
  while (i < n) {
    const correct = nums[i] - 1;
    if (nums[i] > 0 && nums[i] <= n && nums[i] !== nums[correct]) {
      [nums[i], nums[correct]] = [nums[correct], nums[i]];
    } else {
      i++;
    }
  }
  const missing = [];
  const extras = new Set();
  for (let j = 0; j < n && missing.length < k; j++) {
    if (nums[j] !== j + 1) {
      missing.push(j + 1);
      extras.add(nums[j]);
    }
  }
  let candidate = n + 1;
  while (missing.length < k) {
    if (!extras.has(candidate)) missing.push(candidate);
    candidate++;
  }
  return missing;
}`,
    testCases: [
      { input: { nums: [3, -1, 4, 5, 5], k: 3 }, expected: [1, 2, 6] },
      { input: { nums: [2, 3, 4], k: 3 }, expected: [1, 5, 6] },
      { input: { nums: [-2, -3, 4], k: 2 }, expected: [1, 2] },
      { input: { nums: [1, 2, 3], k: 2 }, expected: [4, 5] },
      { input: { nums: [2, 1, 3, 6, 5], k: 2 }, expected: [4, 7] },
    ],
    vizInput: { nums: [3, -1, 4, 5, 5], k: 3 },
    solution: (input, t) => {
      const nums = input.nums as number[];
      const k = input.k as number;
      const n = nums.length;
      t.init(nums);
      let i = 0;
      t.setPointer('i', 0);
      t.step(`Cyclic-sort the in-range values, then find ${k} missing positives.`);
      while (i < n) {
        const correct = nums[i] - 1;
        t.setPointer('i', i);
        if (nums[i] > 0 && nums[i] <= n) t.setPointer('j', correct);
        else t.removePointer('j');
        if (nums[i] > 0 && nums[i] <= n && nums[i] !== nums[correct]) {
          t.compare(i, correct);
          t.step(`nums[${i}] = ${nums[i]} belongs at index ${correct} → swap.`);
          [nums[i], nums[correct]] = [nums[correct], nums[i]];
          t.clearCompare();
          t.step(`Swapped. Re-check index ${i}.`);
        } else {
          i++;
          t.setPointer('i', i);
          t.step('Settled or out of range → advance i.');
        }
      }
      t.removePointer('i');
      t.removePointer('j');
      t.step('Collect in-range gaps as the first missing numbers.');
      const missing: number[] = [];
      const extras = new Set<number>();
      const wrong: number[] = [];
      for (let j = 0; j < n && missing.length < k; j++) {
        t.setPointer('scan', j);
        if (nums[j] !== j + 1) {
          missing.push(j + 1);
          extras.add(nums[j]);
          wrong.push(j);
          t.highlight(...wrong);
          t.setResult([...missing]);
          t.step(`Index ${j} lacks ${j + 1} → missing so far [${missing.join(', ')}].`);
        } else {
          t.step(`Index ${j} holds ${j + 1} ✓.`);
        }
      }
      t.removePointer('scan');
      let candidate = n + 1;
      while (missing.length < k) {
        if (!extras.has(candidate)) {
          missing.push(candidate);
          t.setResult([...missing]);
          t.step(`Beyond the array: ${candidate} is missing → [${missing.join(', ')}].`);
        } else {
          t.step(`Beyond the array: ${candidate} is already present → skip.`);
        }
        candidate++;
      }
      t.setResult([...missing]);
      t.step(`First ${k} missing positives: [${missing.join(', ')}].`);
      return missing;
    },
  },
];
