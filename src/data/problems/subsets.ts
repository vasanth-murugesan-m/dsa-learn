import type { Problem } from '@/types';

export const subsetsProblems: Problem[] = [
  {
    id: 'subsets',
    patternId: 'subsets',
    title: 'Subsets',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/subsets/',
    blurb: 'Generate every subset by cloning existing sets and adding each new number.',
    prompt:
      'Given a set of **distinct** integers `nums`, return all possible subsets (the power set). The solution set must not contain duplicate subsets, and the subsets may be returned in any order.\n\nStart from the single empty subset. For each number, take every subset built so far, clone it, and append the number to the clone — this doubles the count and walks through the entire power set without recursion.',
    examples: [
      { input: 'nums = [1,3]', output: '[[], [1], [3], [1,3]]' },
      { input: 'nums = [1,5,3]', output: '[[], [1], [5], [1,5], [3], [1,3], [5,3], [1,5,3]]' },
    ],
    functionName: 'subsets',
    argNames: ['nums'],
    unordered: true,
    solutionCode: `function subsets(nums) {
  const result = [[]];
  for (const num of nums) {
    const n = result.length;
    for (let i = 0; i < n; i++) {
      result.push([...result[i], num]);
    }
  }
  return result;
}`,
    testCases: [
      { input: { nums: [1, 3] }, expected: [[], [1], [3], [1, 3]] },
      {
        input: { nums: [1, 5, 3] },
        expected: [[], [1], [5], [1, 5], [3], [1, 3], [5, 3], [1, 5, 3]],
      },
      { input: { nums: [] }, expected: [[]] },
      { input: { nums: [2] }, expected: [[], [2]] },
      {
        input: { nums: [1, 2, 3] },
        expected: [[], [1], [2], [1, 2], [3], [1, 3], [2, 3], [1, 2, 3]],
      },
    ],
    approach:
      'Begin with the empty subset as the only entry. Processing one number at a time, clone every subset that already exists and append the current number to each clone. Each new number doubles the total number of subsets, so after consuming all `n` numbers you have produced exactly the `2^n` subsets of the power set.',
    complexity: 'Time O(n·2^n), Space O(n·2^n)',
  },
  {
    id: 'subsets-with-duplicates',
    patternId: 'subsets',
    title: 'Subsets With Duplicates',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/subsets-ii/',
    blurb: 'Sort first, then only extend the subsets created in the previous step when a value repeats.',
    prompt:
      'Given a list of integers `nums` that **may contain duplicates**, return all possible subsets. The solution set must not contain duplicate subsets.\n\nSort the numbers so equal values are adjacent. Build subsets iteratively as in the basic version, but when the current number equals the previous one, only extend the subsets that were newly added in the previous step — this avoids generating duplicate subsets.',
    examples: [
      { input: 'nums = [1,3,3]', output: '[[], [1], [3], [1,3], [3,3], [1,3,3]]' },
      { input: 'nums = [2,1,2]', output: '[[], [1], [2], [1,2], [2,2], [1,2,2]]' },
    ],
    functionName: 'subsetsWithDup',
    argNames: ['nums'],
    unordered: true,
    solutionCode: `function subsetsWithDup(nums) {
  nums.sort((a, b) => a - b);
  const result = [[]];
  let startIndex = 0;
  for (let i = 0; i < nums.length; i++) {
    // If this value repeats, only extend subsets added last round.
    let start = 0;
    if (i > 0 && nums[i] === nums[i - 1]) {
      start = startIndex;
    }
    const end = result.length;
    startIndex = end;
    for (let j = start; j < end; j++) {
      result.push([...result[j], nums[i]]);
    }
  }
  return result;
}`,
    testCases: [
      { input: { nums: [1, 3, 3] }, expected: [[], [1], [3], [1, 3], [3, 3], [1, 3, 3]] },
      { input: { nums: [2, 1, 2] }, expected: [[], [1], [2], [1, 2], [2, 2], [1, 2, 2]] },
      { input: { nums: [] }, expected: [[]] },
      { input: { nums: [4, 4] }, expected: [[], [4], [4, 4]] },
      {
        input: { nums: [1, 5, 3, 3] },
        expected: [
          [],
          [1],
          [3],
          [1, 3],
          [3, 3],
          [1, 3, 3],
          [5],
          [1, 5],
          [3, 5],
          [1, 3, 5],
          [3, 3, 5],
          [1, 3, 3, 5],
        ],
      },
    ],
    approach:
      'Sort the array so identical numbers sit next to each other. Iterate as in the plain subsets problem, but track where the previous round of additions began. When the current number is a duplicate of the prior one, only clone-and-extend the subsets created in that previous round rather than all existing subsets, which prevents the same subset from being emitted twice.',
    complexity: 'Time O(n·2^n), Space O(n·2^n)',
  },
  {
    id: 'permutations',
    patternId: 'subsets',
    title: 'Permutations',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/permutations/',
    blurb: 'Build every ordering by inserting each new number into all positions of existing permutations.',
    prompt:
      'Given an array `nums` of **distinct** integers, return all possible permutations. You may return the answer in any order.\n\nGrow permutations one number at a time: take each permutation built so far and insert the new number into every possible position. Adding the `i`-th number turns each existing permutation into `i + 1` longer ones.',
    examples: [
      { input: 'nums = [1,3,5]', output: '[[1,3,5],[3,1,5],[3,5,1],[1,5,3],[5,1,3],[5,3,1]]' },
      { input: 'nums = [1,2]', output: '[[1,2],[2,1]]' },
    ],
    functionName: 'permute',
    argNames: ['nums'],
    unordered: true,
    solutionCode: `function permute(nums) {
  let permutations = [[]];
  for (const num of nums) {
    const next = [];
    for (const perm of permutations) {
      // Insert num at every position of the current permutation.
      for (let i = 0; i <= perm.length; i++) {
        const candidate = [...perm.slice(0, i), num, ...perm.slice(i)];
        next.push(candidate);
      }
    }
    permutations = next;
  }
  return permutations;
}`,
    testCases: [
      { input: { nums: [1, 2] }, expected: [[1, 2], [2, 1]] },
      {
        input: { nums: [1, 2, 3] },
        expected: [
          [1, 2, 3],
          [2, 1, 3],
          [2, 3, 1],
          [1, 3, 2],
          [3, 1, 2],
          [3, 2, 1],
        ],
      },
      { input: { nums: [5] }, expected: [[5]] },
      { input: { nums: [] }, expected: [[]] },
      { input: { nums: [7, 8] }, expected: [[7, 8], [8, 7]] },
    ],
    approach:
      'Maintain a collection of partial permutations, starting with one empty permutation. For each input number, rebuild the collection by inserting that number into every gap of every existing permutation. Because the numbers are distinct, each insertion produces a unique ordering, and after all numbers are placed the collection holds all `n!` permutations.',
    complexity: 'Time O(n·n!), Space O(n·n!)',
  },
  {
    id: 'string-case-permutations',
    patternId: 'subsets',
    title: 'String Permutations by Changing Case',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/letter-case-permutation/',
    blurb: 'For each letter, branch the existing strings into a lowercase and an uppercase variant.',
    prompt:
      'Given a string `s` of letters and digits, return every string that can be formed by changing the case of each **letter** (digits stay fixed). Return the permutations in any order.\n\nProcess the string character by character. When you hit a letter, duplicate every string built so far and flip the case of that position in the copy; digits leave the set unchanged. Each letter doubles the number of results.',
    examples: [
      { input: 's = "a1b2"', output: '["a1b2","A1b2","a1B2","A1B2"]' },
      { input: 's = "3z4"', output: '["3z4","3Z4"]' },
    ],
    functionName: 'letterCasePermutation',
    argNames: ['s'],
    unordered: true,
    solutionCode: `function letterCasePermutation(s) {
  let permutations = [s];
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (/[a-zA-Z]/.test(ch)) {
      const n = permutations.length;
      for (let j = 0; j < n; j++) {
        const chars = permutations[j].split('');
        // Flip the case at position i in a cloned string.
        chars[i] =
          chars[i] === chars[i].toLowerCase()
            ? chars[i].toUpperCase()
            : chars[i].toLowerCase();
        permutations.push(chars.join(''));
      }
    }
  }
  return permutations;
}`,
    testCases: [
      { input: { s: 'a1b2' }, expected: ['a1b2', 'A1b2', 'a1B2', 'A1B2'] },
      { input: { s: '3z4' }, expected: ['3z4', '3Z4'] },
      { input: { s: '12' }, expected: ['12'] },
      { input: { s: 'ab' }, expected: ['ab', 'Ab', 'aB', 'AB'] },
      { input: { s: 'C' }, expected: ['C', 'c'] },
    ],
    approach:
      'Keep a growing list of candidate strings, beginning with the original input. Scan left to right; whenever the character at the current index is a letter, clone every string already in the list and toggle the case at that index in each clone. Digits contribute no branching, so the final count is `2^(number of letters)` distinct case combinations.',
    complexity: 'Time O(n·2^n), Space O(n·2^n)',
  },
  {
    id: 'balanced-parentheses',
    patternId: 'subsets',
    title: 'Balanced Parentheses',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/generate-parentheses/',
    blurb: 'Backtrack, adding an open bracket while any remain and a close bracket only when it keeps the prefix valid.',
    prompt:
      'Given `n` pairs of parentheses, generate all combinations of well-formed (balanced) parentheses.\n\nBuild each string character by character with backtracking. You may add an opening bracket whenever fewer than `n` have been used, and a closing bracket only while the number of closes is below the number of opens — this guarantees every prefix, and the final string, is valid.',
    examples: [
      { input: 'n = 2', output: '["(())","()()"]' },
      { input: 'n = 3', output: '["((()))","(()())","(())()","()(())","()()()"]' },
    ],
    functionName: 'generateParenthesis',
    argNames: ['n'],
    unordered: true,
    solutionCode: `function generateParenthesis(n) {
  const result = [];
  const backtrack = (current, open, close) => {
    if (current.length === 2 * n) {
      result.push(current);
      return;
    }
    // Add '(' while we still have opens to spend.
    if (open < n) {
      backtrack(current + '(', open + 1, close);
    }
    // Add ')' only if it won't outnumber the opens placed so far.
    if (close < open) {
      backtrack(current + ')', open, close + 1);
    }
  };
  backtrack('', 0, 0);
  return result;
}`,
    testCases: [
      { input: { n: 1 }, expected: ['()'] },
      { input: { n: 2 }, expected: ['(())', '()()'] },
      {
        input: { n: 3 },
        expected: ['((()))', '(()())', '(())()', '()(())', '()()()'],
      },
      {
        input: { n: 4 },
        expected: [
          '(((())))',
          '((()()))',
          '((())())',
          '((()))()',
          '(()(()))',
          '(()()())',
          '(()())()',
          '(())(())',
          '(())()()',
          '()((()))',
          '()(()())',
          '()(())()',
          '()()(())',
          '()()()()',
        ],
      },
    ],
    approach:
      'Use backtracking that tracks how many opening and closing brackets have been placed. Append an opening bracket as long as fewer than `n` opens have been used, and append a closing bracket only when the close count is still less than the open count — this invariant keeps every partial string valid. When the string reaches length `2n` it is a complete, balanced combination and gets recorded.',
    complexity: 'Time O(4^n / √n) (the n-th Catalan number), Space O(n) recursion depth',
  },
  {
    id: 'generalized-abbreviation',
    patternId: 'subsets',
    title: 'Unique Generalized Abbreviations',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/generalized-abbreviation/',
    blurb: 'For every character, branch on keeping it or abbreviating it; merge runs of abbreviated characters into a count.',
    prompt:
      'Given a `word`, generate **all of its unique generalized abbreviations**. A generalized abbreviation replaces any number of non-overlapping, non-adjacent substrings with the count of characters they cover. For a word of length `n` there are exactly `2^n` abbreviations.\n\nProcess the word character by character. At each position you may either keep the character (flushing any pending abbreviation count) or abbreviate it (extending the running count).',
    examples: [
      { input: 'word = "ab"', output: '["2","1b","a1","ab"]' },
      { input: 'word = "a"', output: '["1","a"]' },
    ],
    functionName: 'generateGeneralizedAbbreviation',
    argNames: ['word'],
    unordered: true,
    solutionCode: `function generateGeneralizedAbbreviation(word) {
  const result = [];
  const recurse = (index, current, count) => {
    if (index === word.length) {
      result.push(current + (count > 0 ? count : ''));
      return;
    }
    // Abbreviate this character: extend the running count.
    recurse(index + 1, current, count + 1);
    // Keep this character: flush the count, then append it.
    recurse(index + 1, current + (count > 0 ? count : '') + word[index], 0);
  };
  recurse(0, '', 0);
  return result;
}`,
    testCases: [
      { input: { word: '' }, expected: [''] },
      { input: { word: 'a' }, expected: ['1', 'a'] },
      { input: { word: 'ab' }, expected: ['2', '1b', 'a1', 'ab'] },
      { input: { word: 'ba' }, expected: ['2', '1a', 'b1', 'ba'] },
      { input: { word: 'bat' }, expected: ['3', '2t', '1a1', '1at', 'b2', 'b1t', 'ba1', 'bat'] },
    ],
    approach:
      'Each character independently is either spelled out or folded into a number, which is the classic subsets branching applied to positions — hence `2^n` results. Carry a `count` of consecutive abbreviated characters; when you choose to keep a character you must first emit the pending count (if any) so adjacent abbreviated runs collapse into a single number. At the end of the word, flush any trailing count to finish the string.',
    complexity: 'Time O(2^n), Space O(2^n) for the output',
  },
  {
    id: 'evaluate-expression',
    patternId: 'subsets',
    title: 'Evaluate Expression',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/different-ways-to-add-parentheses/',
    blurb: 'Split at every operator, recursively evaluate both sides, and combine all left/right result pairs.',
    prompt:
      'Given a string `expression` of numbers and the operators `+`, `-`, and `*`, return **all possible results** from evaluating the expression in every possible way of grouping (parenthesizing) it. Results may repeat and can be returned in any order.\n\nFor each operator, split the expression into a left and right part, recursively compute every result each side can produce, then combine each left value with each right value through that operator. A substring with no operator is a single number — the base case.',
    examples: [
      { input: 'expression = "2-1-1"', output: '[0,2]', note: '(2-1)-1=0 and 2-(1-1)=2' },
      { input: 'expression = "2*3-4*5"', output: '[-34,-14,-10,-10,10]' },
    ],
    functionName: 'diffWaysToCompute',
    argNames: ['expression'],
    unordered: true,
    solutionCode: `function diffWaysToCompute(expression) {
  const isOperator = (c) => c === '+' || c === '-' || c === '*';
  // Base case: a pure number has exactly one value.
  let hasOp = false;
  for (const c of expression) {
    if (isOperator(c)) { hasOp = true; break; }
  }
  if (!hasOp) return [Number(expression)];
  const result = [];
  for (let i = 0; i < expression.length; i++) {
    const ch = expression[i];
    if (isOperator(ch)) {
      const left = diffWaysToCompute(expression.slice(0, i));
      const right = diffWaysToCompute(expression.slice(i + 1));
      for (const l of left) {
        for (const r of right) {
          if (ch === '+') result.push(l + r);
          else if (ch === '-') result.push(l - r);
          else result.push(l * r);
        }
      }
    }
  }
  return result;
}`,
    testCases: [
      { input: { expression: '1+1' }, expected: [2] },
      { input: { expression: '2-1-1' }, expected: [0, 2] },
      { input: { expression: '2*3-4*5' }, expected: [-34, -14, -10, -10, 10] },
      { input: { expression: '0' }, expected: [0] },
      { input: { expression: '1*2*3' }, expected: [6, 6] },
    ],
    approach:
      'Every operator is a potential outermost (last-evaluated) operation. Treating each operator as the split point, recursively gather all values the left substring and the right substring can each evaluate to, then take the Cartesian product through that operator. Substrings containing no operator bottom out as a single number. Because different split points correspond to different parenthesizations, collecting results across all operators yields every grouping — duplicates included.',
    complexity: 'Time O(Catalan(n)) results, exponential in the operator count',
  },
  {
    id: 'unique-bsts-ii',
    patternId: 'subsets',
    title: 'Structurally Unique Binary Search Trees',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/unique-binary-search-trees-ii/',
    blurb: 'Pick each value as the root, recursively build all left/right subtrees from the remaining ranges, and combine them.',
    prompt:
      'Given an integer `n`, return **all structurally unique BSTs** that store the values `1` through `n`. Each tree is serialized as a level-order array (LeetCode style, with `null` for missing children and trailing nulls trimmed).\n\nFor every value `i` in the range, make it the root: the values smaller than `i` form all possible left subtrees and the values larger form all possible right subtrees. Combine every left subtree with every right subtree to enumerate the trees rooted at `i`.',
    examples: [
      { input: 'n = 3', output: '[[1,null,2,null,3],[1,null,3,2],[2,1,3],[3,1,null,null,2],[3,2,null,1]]' },
      { input: 'n = 1', output: '[[1]]' },
    ],
    functionName: 'generateTrees',
    argNames: ['n'],
    unordered: true,
    solutionCode: `function generateTrees(n) {
  if (n === 0) return [];
  const makeNode = (val) => ({ val, left: null, right: null });
  const build = (start, end) => {
    if (start > end) return [null];
    const trees = [];
    for (let i = start; i <= end; i++) {
      const leftTrees = build(start, i - 1);
      const rightTrees = build(i + 1, end);
      for (const l of leftTrees) {
        for (const r of rightTrees) {
          const node = makeNode(i);
          node.left = l;
          node.right = r;
          trees.push(node);
        }
      }
    }
    return trees;
  };
  const serialize = (root) => {
    const out = [];
    const queue = [root];
    while (queue.length) {
      const node = queue.shift();
      if (node === null) { out.push(null); continue; }
      out.push(node.val);
      queue.push(node.left);
      queue.push(node.right);
    }
    while (out.length && out[out.length - 1] === null) out.pop();
    return out;
  };
  return build(1, n).map(serialize);
}`,
    testCases: [
      { input: { n: 1 }, expected: [[1]] },
      { input: { n: 2 }, expected: [[1, null, 2], [2, 1]] },
      {
        input: { n: 3 },
        expected: [
          [1, null, 2, null, 3],
          [1, null, 3, 2],
          [2, 1, 3],
          [3, 1, null, null, 2],
          [3, 2, null, 1],
        ],
      },
      { input: { n: 0 }, expected: [] },
    ],
    approach:
      'This is the subsets idea on tree shapes. Define `build(start, end)` returning every BST over a contiguous value range. Choosing root `i` partitions the range into a smaller-value side (all possible left subtrees) and a larger-value side (all possible right subtrees); the Cartesian product of those subtree lists, each topped with a fresh root `i`, gives every tree for the range. Empty ranges return `[null]` so a single root with a missing child is still produced. Each resulting tree is serialized to a trimmed level-order array for comparison.',
    complexity: 'Time O(n · Catalan(n)), Space O(n · Catalan(n))',
  },
  {
    id: 'count-unique-bsts',
    patternId: 'subsets',
    title: 'Count of Structurally Unique Binary Search Trees',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/unique-binary-search-trees/',
    blurb: 'Sum over each choice of root: left-count × right-count — the Catalan recurrence.',
    prompt:
      'Given an integer `n`, return **how many** structurally unique BSTs store the values `1` through `n`.\n\nIf value `i` is the root, the count of trees is the number of left subtrees (built from `i − 1` smaller values) times the number of right subtrees (built from `n − i` larger values). Summing this product over every possible root gives the total — the `n`-th Catalan number.',
    examples: [
      { input: 'n = 3', output: '5' },
      { input: 'n = 4', output: '14' },
    ],
    functionName: 'numTrees',
    argNames: ['n'],
    solutionCode: `function numTrees(n) {
  const dp = new Array(n + 1).fill(0);
  // One empty tree, one single-node tree.
  dp[0] = 1;
  dp[1] = 1;
  for (let nodes = 2; nodes <= n; nodes++) {
    for (let root = 1; root <= nodes; root++) {
      // left subtree has (root-1) values, right has (nodes-root).
      dp[nodes] += dp[root - 1] * dp[nodes - root];
    }
  }
  return dp[n];
}`,
    testCases: [
      { input: { n: 1 }, expected: 1 },
      { input: { n: 2 }, expected: 2 },
      { input: { n: 3 }, expected: 5 },
      { input: { n: 4 }, expected: 14 },
      { input: { n: 5 }, expected: 42 },
    ],
    approach:
      'Only the counts matter, so collapse the tree enumeration into a 1-D DP. Let `dp[k]` be the number of unique BSTs over `k` values; it depends only on `k`, not on which values. Picking a root splits `k` into a left group of `root-1` and a right group of `k-root`, contributing `dp[root-1] * dp[nodes-root]` trees. Summing over all roots is the Catalan recurrence, giving `dp[n]` in O(n²) time.',
    complexity: 'Time O(n^2), Space O(n)',
  },
];
