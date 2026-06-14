import type { Problem } from '@/types';

export const treeDfsProblems: Problem[] = [
  {
    id: 'path-sum',
    patternId: 'tree-dfs',
    title: 'Binary Tree Path Sum',
    difficulty: 'Easy',
    leetcodeUrl: 'https://leetcode.com/problems/path-sum/',
    blurb: 'Does any root-to-leaf path add up to the target sum?',
    prompt:
      'Given the `root` of a binary tree and an integer `targetSum`, return `true` if there is a **root-to-leaf** path whose node values add up to exactly `targetSum`.\n\nWalk down recursively, subtracting each value from the remaining sum, and check the balance only at **leaf** nodes.',
    examples: [
      { input: 'root = [5,4,8,11,null,13,4,7,2,null,null,null,1], targetSum = 22', output: 'true' },
      { input: 'root = [1,2,3], targetSum = 5', output: 'false' },
      { input: 'root = [], targetSum = 0', output: 'false' },
    ],
    functionName: 'hasPathSum',
    argNames: ['root', 'targetSum'],
    argTypes: { root: 'tree' },
    solutionCode: `// class TreeNode { constructor(val){ this.val = val; this.left = this.right = null; } }
function hasPathSum(root, targetSum) {
  if (!root) return false;
  // a leaf completes a path — check the running remainder here
  if (!root.left && !root.right) return targetSum === root.val;
  const remaining = targetSum - root.val;
  return hasPathSum(root.left, remaining) || hasPathSum(root.right, remaining);
}`,
    testCases: [
      {
        input: { root: [5, 4, 8, 11, null, 13, 4, 7, 2, null, null, null, 1], targetSum: 22 },
        expected: true,
      },
      { input: { root: [1, 2, 3], targetSum: 5 }, expected: false },
      { input: { root: [], targetSum: 0 }, expected: false },
      { input: { root: [1, 2], targetSum: 3 }, expected: true },
      { input: { root: [1, 2, 3], targetSum: 4 }, expected: true },
    ],
    approach:
      'Recurse down each branch, passing `targetSum - root.val` as the remaining sum. The check belongs at **leaves**: only when both children are null do you compare the remainder against the leaf value. Combining the left and right results with `||` short-circuits as soon as one valid path is found.',
    complexity: 'Time O(n), Space O(h) where h is the tree height',
  },
  {
    id: 'all-paths-for-sum',
    patternId: 'tree-dfs',
    title: 'All Paths for a Sum',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/path-sum-ii/',
    blurb: 'Collect every root-to-leaf path that sums to the target.',
    prompt:
      'Given the `root` of a binary tree and an integer `targetSum`, return **all root-to-leaf paths** where the sum of the node values equals `targetSum`. Each path is returned as the list of its node values.\n\nTrack the current path as you descend, record a copy when a leaf hits the target, and **backtrack** by popping the node on the way back up.',
    examples: [
      {
        input: 'root = [5,4,8,11,null,13,4,7,2,null,null,5,1], targetSum = 22',
        output: '[[5,4,11,2],[5,8,4,5]]',
      },
      { input: 'root = [1,2,3], targetSum = 5', output: '[]' },
    ],
    functionName: 'pathSum',
    argNames: ['root', 'targetSum'],
    argTypes: { root: 'tree' },
    unordered: true,
    solutionCode: `// class TreeNode { constructor(val){ this.val = val; this.left = this.right = null; } }
function pathSum(root, targetSum) {
  const result = [];
  const path = [];
  function dfs(node, remaining) {
    if (!node) return;
    path.push(node.val);
    remaining -= node.val;
    if (!node.left && !node.right && remaining === 0) {
      result.push([...path]); // copy — path keeps mutating
    } else {
      dfs(node.left, remaining);
      dfs(node.right, remaining);
    }
    path.pop(); // backtrack before returning to the parent
  }
  dfs(root, targetSum);
  return result;
}`,
    testCases: [
      {
        input: { root: [5, 4, 8, 11, null, 13, 4, 7, 2, null, null, 5, 1], targetSum: 22 },
        expected: [[5, 4, 11, 2], [5, 8, 4, 5]],
      },
      { input: { root: [1, 2, 3], targetSum: 5 }, expected: [] },
      { input: { root: [1, 2, 3], targetSum: 4 }, expected: [[1, 3]] },
      { input: { root: [1, 2, 3], targetSum: 3 }, expected: [[1, 2]] },
      { input: { root: [], targetSum: 0 }, expected: [] },
    ],
    approach:
      'Carry a mutable `path` array through the DFS, pushing each node on the way down and subtracting from `remaining`. At a leaf with `remaining === 0`, push a **copy** of `path` (a reference would later be mutated). The trailing `path.pop()` is the backtracking step that restores state for the sibling subtree.',
    complexity: 'Time O(n^2) worst case from path copies, Space O(h) for the recursion plus path',
  },
  {
    id: 'sum-of-path-numbers',
    patternId: 'tree-dfs',
    title: 'Sum of Path Numbers',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/sum-root-to-leaf-numbers/',
    blurb: 'Each root-to-leaf path spells a number; sum them all.',
    prompt:
      'You are given the `root` of a binary tree where every node holds a single digit (0–9). Each **root-to-leaf** path represents a number formed by concatenating the digits along it. Return the **total sum** of all such numbers.\n\nCarry the number built so far down the recursion as `value * 10 + digit`, and add it to the total at each leaf.',
    examples: [
      { input: 'root = [1,2,3]', output: '25', note: 'Paths 12 and 13 sum to 25.' },
      { input: 'root = [4,9,0,5,1]', output: '1026', note: '495 + 491 + 40 = 1026.' },
    ],
    functionName: 'sumNumbers',
    argNames: ['root'],
    argTypes: { root: 'tree' },
    solutionCode: `// class TreeNode { constructor(val){ this.val = val; this.left = this.right = null; } }
function sumNumbers(root) {
  function dfs(node, value) {
    if (!node) return 0;
    value = value * 10 + node.val; // extend the number with this digit
    if (!node.left && !node.right) return value; // leaf: path number is complete
    return dfs(node.left, value) + dfs(node.right, value);
  }
  return dfs(root, 0);
}`,
    testCases: [
      { input: { root: [1, 2, 3] }, expected: 25 },
      { input: { root: [4, 9, 0, 5, 1] }, expected: 1026 },
      { input: { root: [1] }, expected: 1 },
      { input: { root: [9, 8, 7] }, expected: 195 },
      { input: { root: [] }, expected: 0 },
    ],
    approach:
      'Pass the partial number down the tree, extending it with `value * 10 + node.val` at each step so digits accumulate in order. A **leaf** returns its completed path number; an internal node returns the **sum** of its left and right subtree results. The total bubbles up to the root with no extra storage beyond the recursion stack.',
    complexity: 'Time O(n), Space O(h) where h is the tree height',
  },
  {
    id: 'path-with-sequence',
    patternId: 'tree-dfs',
    title: 'Path With Given Sequence',
    difficulty: 'Medium',
    blurb: 'Does a root-to-leaf path match a given array of values?',
    prompt:
      'Given the `root` of a binary tree and an array `sequence`, return `true` if there is a **root-to-leaf** path whose node values, read top to bottom, equal `sequence` exactly.\n\nDescend with an index into `sequence`: bail out the moment a value mismatches or you run off the end, and only succeed at a leaf that lands on the final index.',
    examples: [
      { input: 'root = [1,7,9,null,null,2,9], sequence = [1,9,9]', output: 'true' },
      { input: 'root = [1,0,1,null,1,6,5], sequence = [1,0,7]', output: 'false' },
    ],
    functionName: 'findPath',
    argNames: ['root', 'sequence'],
    argTypes: { root: 'tree' },
    solutionCode: `// class TreeNode { constructor(val){ this.val = val; this.left = this.right = null; } }
function findPath(root, sequence) {
  function dfs(node, index) {
    if (!node) return false;
    // mismatch, or sequence already exhausted at this depth
    if (index >= sequence.length || node.val !== sequence[index]) return false;
    // matched the last element exactly at a leaf
    if (!node.left && !node.right && index === sequence.length - 1) return true;
    return dfs(node.left, index + 1) || dfs(node.right, index + 1);
  }
  return dfs(root, 0);
}`,
    testCases: [
      { input: { root: [1, 7, 9, null, null, 2, 9], sequence: [1, 9, 9] }, expected: true },
      { input: { root: [1, 0, 1, null, 1, 6, 5], sequence: [1, 0, 7] }, expected: false },
      { input: { root: [1, 7, 9, null, null, 2, 9], sequence: [1, 7] }, expected: true },
      { input: { root: [1, 7, 9, null, null, 2, 9], sequence: [1, 9] }, expected: false },
      { input: { root: [1], sequence: [1] }, expected: true },
    ],
    approach:
      'Recurse with an `index` that tracks how far into `sequence` you are. Two guards prune dead paths early: stop if `index` runs past the array or `node.val` differs from `sequence[index]`. Success requires a **leaf** sitting on the last index; otherwise recurse into both children with `index + 1` and combine with `||`.',
    complexity: 'Time O(n), Space O(h) where h is the tree height',
  },
  {
    id: 'count-paths-for-sum',
    patternId: 'tree-dfs',
    title: 'Count Paths for a Sum',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/path-sum-iii/',
    blurb: 'Count downward paths (not necessarily root-to-leaf) that sum to the target.',
    prompt:
      'Given the `root` of a binary tree and an integer `targetSum`, return the number of paths that sum to `targetSum`. Paths do **not** need to start at the root or end at a leaf, but must travel **downward** (parent to child).\n\nUse a running prefix sum from the root and a map of prefix-sum frequencies: at each node, the count of earlier prefixes equal to `current - targetSum` is the number of qualifying paths ending here.',
    examples: [
      { input: 'root = [10,5,-3,3,2,null,11,3,-2,null,1], targetSum = 8', output: '3' },
      { input: 'root = [5,4,8,11,null,13,4,7,2,null,null,5,1], targetSum = 22', output: '3' },
    ],
    functionName: 'pathSum',
    argNames: ['root', 'targetSum'],
    argTypes: { root: 'tree' },
    solutionCode: `// class TreeNode { constructor(val){ this.val = val; this.left = this.right = null; } }
function pathSum(root, targetSum) {
  // prefixCounts[s] = how many ancestors-to-here prefixes sum to s
  const prefixCounts = new Map([[0, 1]]);
  let total = 0;
  function dfs(node, runningSum) {
    if (!node) return;
    runningSum += node.val;
    // a path ending here sums to target iff some earlier prefix == runningSum - target
    total += prefixCounts.get(runningSum - targetSum) || 0;
    prefixCounts.set(runningSum, (prefixCounts.get(runningSum) || 0) + 1);
    dfs(node.left, runningSum);
    dfs(node.right, runningSum);
    // backtrack: remove this node's prefix so siblings don't see it
    prefixCounts.set(runningSum, prefixCounts.get(runningSum) - 1);
  }
  dfs(root, 0);
  return total;
}`,
    testCases: [
      { input: { root: [10, 5, -3, 3, 2, null, 11, 3, -2, null, 1], targetSum: 8 }, expected: 3 },
      {
        input: { root: [5, 4, 8, 11, null, 13, 4, 7, 2, null, null, 5, 1], targetSum: 22 },
        expected: 3,
      },
      { input: { root: [1], targetSum: 1 }, expected: 1 },
      { input: { root: [1, -1], targetSum: 0 }, expected: 1 },
      { input: { root: [], targetSum: 0 }, expected: 0 },
    ],
    approach:
      'Maintain `runningSum`, the prefix sum from the root to the current node, and a map counting how often each prefix sum has occurred along the current branch. Any downward path ending at this node hits `targetSum` exactly when an earlier prefix equals `runningSum - targetSum`, so add that frequency to `total`. Seed the map with `{0: 1}` for paths starting at the root, and **decrement** on the way back up so a node only affects its own subtree.',
    complexity: 'Time O(n), Space O(h) where h is the tree height',
  },
  {
    id: 'binary-tree-paths',
    patternId: 'tree-dfs',
    title: 'Binary Tree Paths',
    difficulty: 'Easy',
    leetcodeUrl: 'https://leetcode.com/problems/binary-tree-paths/',
    blurb: 'DFS to every leaf, recording the values along the way as "a->b->c" strings.',
    prompt:
      'Given the `root` of a binary tree, return **all root-to-leaf paths** as strings, where the values along a path are joined by `"->"`.\n\nWalk the tree depth-first, appending each node’s value to the current path. When you reach a leaf (no children), join the accumulated values into a string and record it, then backtrack.',
    examples: [
      { input: 'root = [1,2,3,null,5]', output: '["1->2->5","1->3"]' },
      { input: 'root = [1]', output: '["1"]' },
    ],
    functionName: 'binaryTreePaths',
    argNames: ['root'],
    argTypes: { root: 'tree' },
    solutionCode: `// class TreeNode { constructor(val){ this.val = val; this.left = this.right = null; } }
function binaryTreePaths(root) {
  const result = [];
  if (!root) return result;
  const dfs = (node, path) => {
    path.push(node.val);
    if (!node.left && !node.right) {
      result.push(path.join('->'));
    } else {
      if (node.left) dfs(node.left, path);
      if (node.right) dfs(node.right, path);
    }
    path.pop();
  };
  dfs(root, []);
  return result;
}`,
    testCases: [
      { input: { root: [1, 2, 3, null, 5] }, expected: ['1->2->5', '1->3'] },
      { input: { root: [1] }, expected: ['1'] },
      { input: { root: [] }, expected: [] },
      { input: { root: [1, 2, 3, 4, 5, 6, 7] }, expected: ['1->2->4', '1->2->5', '1->3->6', '1->3->7'] },
      { input: { root: [1, 2, null, 3] }, expected: ['1->2->3'] },
    ],
    approach:
      'Classic preorder DFS with backtracking. Push the current value onto a shared `path` array; if the node is a leaf, serialize the path with `"->"` and store it. Otherwise recurse into whichever children exist. After exploring a node, `pop` its value so sibling branches start from the correct prefix. Visiting left before right yields the paths in natural left-to-right order.',
    complexity: 'Time O(n), Space O(n) for the paths and recursion',
  },
  {
    id: 'tree-diameter',
    patternId: 'tree-dfs',
    title: 'Tree Diameter',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/diameter-of-binary-tree/',
    blurb: 'At each node, the longest path through it is left-height + right-height; track the global max.',
    prompt:
      'Given the `root` of a binary tree, return the length of its **diameter** — the number of edges on the longest path between any two nodes. The path need not pass through the root.\n\nWith a single post-order DFS, compute the height of each subtree. The longest path that bends at a node uses its left and right subtree heights combined, so update a running maximum with `leftHeight + rightHeight` at every node.',
    examples: [
      { input: 'root = [1,2,3,4,5]', output: '3', note: 'path 4→2→1→3 (or 5→2→1→3) has 3 edges' },
      { input: 'root = [1,2]', output: '1' },
    ],
    functionName: 'diameterOfBinaryTree',
    argNames: ['root'],
    argTypes: { root: 'tree' },
    solutionCode: `// class TreeNode { constructor(val){ this.val = val; this.left = this.right = null; } }
function diameterOfBinaryTree(root) {
  let diameter = 0;
  const height = (node) => {
    if (!node) return 0;
    const left = height(node.left);
    const right = height(node.right);
    // Longest path bending at this node, in edges.
    diameter = Math.max(diameter, left + right);
    // Height of this subtree, in nodes.
    return Math.max(left, right) + 1;
  };
  height(root);
  return diameter;
}`,
    testCases: [
      { input: { root: [1, 2, 3, 4, 5] }, expected: 3 },
      { input: { root: [1, 2] }, expected: 1 },
      { input: { root: [1] }, expected: 0 },
      { input: { root: [] }, expected: 0 },
      { input: { root: [1, 2, 3, 4, 5, null, null, 6, 7] }, expected: 4 },
    ],
    approach:
      'Diameter is a global property assembled from local information. A post-order helper returns each subtree’s height in nodes; for the node it is currently at, the longest path that turns there spans `leftHeight + rightHeight` edges. Compare that against the running `diameter` at every node so the answer captures paths that never touch the root. The helper itself returns `max(left, right) + 1` so parents can keep building heights.',
    complexity: 'Time O(n), Space O(h) where h is the tree height',
  },
  {
    id: 'path-with-maximum-sum',
    patternId: 'tree-dfs',
    title: 'Path with Maximum Sum',
    difficulty: 'Hard',
    leetcodeUrl: 'https://leetcode.com/problems/binary-tree-maximum-path-sum/',
    blurb: 'Each node returns its best single-branch gain; the global max also considers paths that bend through a node.',
    prompt:
      'Given the `root` of a non-empty binary tree, return the maximum **path sum**. A path is any sequence of nodes connected by parent-child edges (it need not pass through the root), and each node appears at most once. Node values may be negative.\n\nWith a post-order DFS, compute the maximum gain each child can contribute, clamping negatives to zero. The best path bending at a node is `node.val + leftGain + rightGain`; track that globally while returning only the better single branch upward.',
    examples: [
      { input: 'root = [1,2,3]', output: '6', note: '2 + 1 + 3' },
      { input: 'root = [-10,9,20,null,null,15,7]', output: '42', note: '15 + 20 + 7' },
    ],
    functionName: 'maxPathSum',
    argNames: ['root'],
    argTypes: { root: 'tree' },
    solutionCode: `// class TreeNode { constructor(val){ this.val = val; this.left = this.right = null; } }
function maxPathSum(root) {
  let maxSum = -Infinity;
  const maxGain = (node) => {
    if (!node) return 0;
    // Discard branches that would only reduce the sum.
    const left = Math.max(maxGain(node.left), 0);
    const right = Math.max(maxGain(node.right), 0);
    // Best path that peaks at this node.
    maxSum = Math.max(maxSum, node.val + left + right);
    // A path continuing upward can use only one branch.
    return node.val + Math.max(left, right);
  };
  maxGain(root);
  return maxSum;
}`,
    testCases: [
      { input: { root: [1, 2, 3] }, expected: 6 },
      { input: { root: [-10, 9, 20, null, null, 15, 7] }, expected: 42 },
      { input: { root: [-3] }, expected: -3 },
      { input: { root: [2, -1] }, expected: 2 },
      { input: { root: [-2, -1] }, expected: -1 },
    ],
    approach:
      'Two ideas combine. First, a child only helps if its best gain is positive, so clamp each child’s contribution with `Math.max(gain, 0)`. Second, the optimal path either bends at a node — using both children plus the node (`node.val + left + right`) — or continues upward through a single child. Record the bending value in a global `maxSum`, but return `node.val + max(left, right)` so the caller can extend a straight path. Starting `maxSum` at `-Infinity` correctly handles all-negative trees.',
    complexity: 'Time O(n), Space O(h) where h is the tree height',
  },
];
