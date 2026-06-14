import type { Problem } from '@/types';

export const bitwiseXorProblems: Problem[] = [
  {
    id: 'find-missing-number-xor',
    patternId: 'bitwise-xor',
    title: 'Find the Missing Number',
    difficulty: 'Easy',
    leetcodeUrl: 'https://leetcode.com/problems/missing-number/',
    blurb: 'One number is missing from 1..n — XOR cancels every pair and leaves it.',
    prompt:
      'You are given an array `arr` of `n-1` distinct integers taken from the range `1` to `n`. Exactly one number from that range is missing. Return it.\n\nThe obvious approach — sum `1..n` and subtract every array value — works but can **overflow** for large `n`. XOR avoids that entirely: `a ^ a = 0` and `a ^ 0 = a`. XOR all of `1..n` together, then XOR in every array value. Each present number cancels with its twin from the range, leaving only the missing number — in `O(n)` time and `O(1)` space.',
    examples: [
      { input: 'arr = [1,5,2,6,4]', output: '3', note: 'Range is 1..6; 3 is absent.' },
      { input: 'arr = [1,2,3,4]', output: '5' },
      { input: 'arr = [2,3,4,5]', output: '1' },
    ],
    functionName: 'findMissingNumber',
    argNames: ['arr'],
    solutionCode: `function findMissingNumber(arr) {
  const n = arr.length + 1;
  // x1 = XOR of every number in the full range 1..n
  let x1 = 1;
  for (let i = 2; i <= n; i++) x1 ^= i;
  // x2 = XOR of every number actually present in the array
  let x2 = arr[0];
  for (let i = 1; i < arr.length; i++) x2 ^= arr[i];
  // matching values cancel; the missing one survives
  return x1 ^ x2;
}`,
    testCases: [
      { input: { arr: [1, 5, 2, 6, 4] }, expected: 3 },
      { input: { arr: [1, 2, 3, 4] }, expected: 5 },
      { input: { arr: [2, 3, 4, 5] }, expected: 1 },
      { input: { arr: [1] }, expected: 2 },
      { input: { arr: [1, 2, 3, 5, 6, 7, 8] }, expected: 4 },
    ],
    vizInput: { arr: [1, 5, 2, 6, 4] },
    solution: (input, t) => {
      const arr = input.arr as number[];
      const n = arr.length + 1;
      t.init(arr);
      let x = 0;
      t.setResult(x);
      t.step(`These ${arr.length} numbers should span 1..${n}. XOR everything together so matching pairs cancel, leaving the missing number.`);
      for (let i = 0; i < arr.length; i++) {
        t.setPointer('i', i);
        t.highlight(i);
        x ^= arr[i];
        t.setResult(x);
        t.step(`XOR in array value ${arr[i]} → running XOR = ${x}.`);
      }
      t.removePointer('i');
      t.clearHighlight();
      for (let v = 1; v <= n; v++) {
        x ^= v;
        t.setResult(x);
        t.step(`XOR in range value ${v} → running XOR = ${x}.`);
      }
      t.setResult(x);
      t.step(`Every present number cancelled with its twin — the missing number is ${x}.`);
      return x;
    },
  },
  {
    id: 'single-number',
    patternId: 'bitwise-xor',
    title: 'Single Number',
    difficulty: 'Easy',
    leetcodeUrl: 'https://leetcode.com/problems/single-number/',
    blurb: 'Every number appears twice except one — XOR them all to reveal it.',
    prompt:
      'Given a non-empty array `nums` where every element appears **exactly twice** except for one, return that single element.\n\nXOR has two magic properties: `a ^ a = 0` and `a ^ 0 = a`. XOR every value together and the pairs cancel out, leaving the lone number behind — in `O(n)` time and `O(1)` space.',
    examples: [
      { input: 'nums = [4,1,2,1,2]', output: '4' },
      { input: 'nums = [2,2,1]', output: '1' },
      { input: 'nums = [7]', output: '7' },
    ],
    functionName: 'singleNumber',
    argNames: ['nums'],
    solutionCode: `function singleNumber(nums) {
  let x = 0;
  for (const n of nums) x ^= n;
  return x;
}`,
    testCases: [
      { input: { nums: [4, 1, 2, 1, 2] }, expected: 4 },
      { input: { nums: [2, 2, 1] }, expected: 1 },
      { input: { nums: [7] }, expected: 7 },
      { input: { nums: [2, 2, 5, 5, 9, 9, 1] }, expected: 1 },
      { input: { nums: [0, 0, 11] }, expected: 11 },
    ],
    vizInput: { nums: [4, 1, 2, 1, 2] },
    solution: (input, t) => {
      const nums = input.nums as number[];
      t.init(nums);
      let x = 0;
      t.setResult(x);
      t.step('Start with running XOR = 0. Each duplicate pair will cancel itself out.');
      for (let i = 0; i < nums.length; i++) {
        t.setPointer('i', i);
        t.highlight(i);
        x ^= nums[i];
        t.setResult(x);
        t.step(`XOR in ${nums[i]} → running XOR = ${x}.`);
      }
      t.removePointer('i');
      t.clearHighlight();
      t.setResult(x);
      t.step(`Every duplicate cancelled — the single number is ${x}.`);
      return x;
    },
  },
  {
    id: 'two-single-numbers',
    patternId: 'bitwise-xor',
    title: 'Two Single Numbers',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/single-number-iii/',
    blurb: 'Two numbers appear once; split the array by one differing bit.',
    prompt:
      'In an array `nums` where **exactly two** elements appear once and every other element appears twice, find the two lone numbers. Return them sorted ascending.\n\nXOR everything to get `a ^ b`. Any set bit in that result is a bit where `a` and `b` differ, so pick the rightmost set bit and use it to split the numbers into two groups — each lone number lands in a different group, and XOR-ing each group isolates it.',
    examples: [
      { input: 'nums = [1,2,1,3,2,5]', output: '[3,5]' },
      { input: 'nums = [1,2,3,2]', output: '[1,3]' },
    ],
    functionName: 'twoSingleNumbers',
    argNames: ['nums'],
    solutionCode: `function twoSingleNumbers(nums) {
  let xorAll = 0;
  for (const n of nums) xorAll ^= n;

  // rightmost set bit: the lowest bit where the two numbers differ
  const bit = xorAll & -xorAll;

  let a = 0;
  let b = 0;
  for (const n of nums) {
    if (n & bit) a ^= n;
    else b ^= n;
  }
  return a < b ? [a, b] : [b, a];
}`,
    testCases: [
      { input: { nums: [1, 2, 1, 3, 2, 5] }, expected: [3, 5] },
      { input: { nums: [1, 2, 3, 2] }, expected: [1, 3] },
      { input: { nums: [4, 1, 2, 1, 2, 7] }, expected: [4, 7] },
      { input: { nums: [1, 2] }, expected: [1, 2] },
    ],
    vizInput: { nums: [1, 2, 1, 3, 2, 5] },
    solution: (input, t) => {
      const nums = input.nums as number[];
      t.init(nums);
      let xorAll = 0;
      t.step('First pass: XOR everything. Paired values cancel, leaving a ^ b.');
      for (let i = 0; i < nums.length; i++) {
        t.setPointer('i', i);
        t.highlight(i);
        xorAll ^= nums[i];
        t.step(`XOR in ${nums[i]} → ${xorAll}.`);
      }
      const bit = xorAll & -xorAll;
      t.removePointer('i');
      t.clearHighlight();
      t.step(`a ^ b = ${xorAll}. Its rightmost set bit (${bit}) is one place the two numbers differ.`);
      let a = 0;
      let b = 0;
      for (let i = 0; i < nums.length; i++) {
        t.setPointer('i', i);
        t.highlight(i);
        if (nums[i] & bit) {
          a ^= nums[i];
          t.step(`${nums[i]} has the bit → group A, A = ${a}.`);
        } else {
          b ^= nums[i];
          t.step(`${nums[i]} lacks the bit → group B, B = ${b}.`);
        }
      }
      t.removePointer('i');
      t.clearHighlight();
      const res = a < b ? [a, b] : [b, a];
      t.setResult(res);
      t.step(`Each group cancelled to a single value: ${res[0]} and ${res[1]}.`);
      return res;
    },
  },
  {
    id: 'complement-of-base-10-number',
    patternId: 'bitwise-xor',
    title: 'Complement of Base 10 Number',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/complement-of-base-10-integer/',
    blurb: 'Flip every bit of a number by XOR-ing with an all-ones mask.',
    prompt:
      "The **complement** of an integer flips every bit in its binary representation (e.g. `5` is `101`, so its complement is `010` = `2`). Given `num`, return its complement.\n\nBuild a mask of all 1s the same width as `num` (e.g. `111` for a 3-bit number), then XOR: `num ^ mask` flips exactly the bits that make up `num`. By convention the complement of `0` is `1`.",
    examples: [
      { input: 'num = 5', output: '2', note: '101 → 010' },
      { input: 'num = 10', output: '5', note: '1010 → 0101' },
      { input: 'num = 7', output: '0', note: '111 → 000' },
    ],
    functionName: 'bitwiseComplement',
    argNames: ['num'],
    solutionCode: `function bitwiseComplement(num) {
  if (num === 0) return 1;
  let bitCount = 0;
  let n = num;
  while (n > 0) {
    bitCount++;
    n >>= 1;
  }
  const allOnes = (1 << bitCount) - 1;
  return num ^ allOnes;
}`,
    testCases: [
      { input: { num: 5 }, expected: 2 },
      { input: { num: 10 }, expected: 5 },
      { input: { num: 7 }, expected: 0 },
      { input: { num: 1 }, expected: 0 },
      { input: { num: 0 }, expected: 1 },
    ],
    vizInput: { num: 5 },
    solution: (input, t) => {
      const num = input.num as number;
      const bits = num === 0 ? [0] : num.toString(2).split('').map(Number);
      t.init(bits);
      t.setResult(num);
      t.step(`Write ${num} in binary: ${bits.join('')}. Flip every bit by XOR-ing with 1.`);
      for (let i = 0; i < bits.length; i++) {
        t.setPointer('i', i);
        t.highlight(i);
        bits[i] = bits[i] ^ 1;
        t.setResult(parseInt(bits.join(''), 2));
        t.step(`Bit ${i} flips to ${bits[i]} → so far ${bits.join('')}.`);
      }
      t.removePointer('i');
      t.clearHighlight();
      const result = parseInt(bits.join(''), 2);
      t.setResult(result);
      t.step(`Complement of ${num} is ${bits.join('')} = ${result}.`);
      return result;
    },
  },
  {
    id: 'flip-and-invert-image',
    patternId: 'bitwise-xor',
    title: 'Flip and Invert Image',
    difficulty: 'Easy',
    leetcodeUrl: 'https://leetcode.com/problems/flipping-an-image/',
    blurb: 'Reverse each row, then invert every bit with XOR.',
    prompt:
      'Given a binary matrix `image`, first **flip** each row horizontally (reverse it), then **invert** it (replace every `0` with `1` and every `1` with `0`). Return the result.\n\nInverting is just `bit ^ 1`. You can fuse both passes: walk each row from both ends, and when you place a value into its flipped position, XOR it with 1 in the same step.',
    examples: [
      { input: 'image = [[1,1,0],[1,0,1],[0,0,0]]', output: '[[1,0,0],[0,1,0],[1,1,1]]' },
      { input: 'image = [[1,1,0,0],[1,0,0,1],[0,1,1,1],[1,0,1,0]]', output: '[[1,1,0,0],[0,1,1,0],[0,0,0,1],[1,0,1,0]]' },
    ],
    functionName: 'flipAndInvertImage',
    argNames: ['image'],
    solutionCode: `function flipAndInvertImage(image) {
  for (const row of image) {
    let lo = 0;
    let hi = row.length - 1;
    while (lo < hi) {
      // swap the two ends AND invert them in one move
      const left = row[lo] ^ 1;
      row[lo] = row[hi] ^ 1;
      row[hi] = left;
      lo++;
      hi--;
    }
    if (lo === hi) row[lo] ^= 1; // middle cell of an odd-length row
  }
  return image;
}`,
    testCases: [
      {
        input: { image: [[1, 1, 0], [1, 0, 1], [0, 0, 0]] },
        expected: [[1, 0, 0], [0, 1, 0], [1, 1, 1]],
      },
      {
        input: { image: [[1, 1, 0, 0], [1, 0, 0, 1], [0, 1, 1, 1], [1, 0, 1, 0]] },
        expected: [[1, 1, 0, 0], [0, 1, 1, 0], [0, 0, 0, 1], [1, 0, 1, 0]],
      },
      { input: { image: [[1, 0], [0, 1]] }, expected: [[1, 0], [0, 1]] },
      { input: { image: [[0]] }, expected: [[1]] },
      { input: { image: [[1, 1, 1]] }, expected: [[0, 0, 0]] },
    ],
    approach:
      'This is a **2-D** problem, so it has no 1-D step animation, but you can still run and test it. For each row, use two pointers (`lo`, `hi`) walking inward. Reversing means swapping `row[lo]` and `row[hi]`; inverting means `^ 1`. Do both at once so each value is XOR-ed with 1 as it moves into place. A row of odd length has a middle cell that stays put — invert it on its own.',
    complexity: 'Time O(n²) for an n×n image, Space O(1) in place',
  },
];
