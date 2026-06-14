import type { Problem } from '@/types';

export const treeBfsProblems: Problem[] = [
  {
    id: 'level-order-traversal',
    patternId: 'bfs',
    title: 'Binary Tree Level Order Traversal',
    difficulty: 'Easy',
    leetcodeUrl: 'https://leetcode.com/problems/binary-tree-level-order-traversal/',
    blurb: 'Return node values level by level using a queue.',
    prompt:
      'Given the `root` of a binary tree, return its **level-order traversal** as a list of lists — one inner list per level, from top to bottom and left to right.\n\nUse a queue and process the tree breadth-first, snapshotting the queue size at the start of each level so you know exactly how many nodes belong to it.',
    examples: [
      { input: 'root = [3,9,20,null,null,15,7]', output: '[[3],[9,20],[15,7]]' },
      { input: 'root = [1]', output: '[[1]]' },
      { input: 'root = []', output: '[]' },
    ],
    functionName: 'levelOrder',
    argNames: ['root'],
    argTypes: { root: 'tree' },
    solutionCode: `// class TreeNode { constructor(val){ this.val = val; this.left = this.right = null; } }
function levelOrder(root) {
  const result = [];
  if (!root) return result;
  const queue = [root];
  while (queue.length) {
    const level = [];
    const count = queue.length;
    for (let i = 0; i < count; i++) {
      const node = queue.shift();
      level.push(node.val);
      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
    }
    result.push(level);
  }
  return result;
}`,
    testCases: [
      { input: { root: [3, 9, 20, null, null, 15, 7] }, expected: [[3], [9, 20], [15, 7]] },
      { input: { root: [1] }, expected: [[1]] },
      { input: { root: [] }, expected: [] },
      { input: { root: [1, 2, 3, 4, 5, 6, 7] }, expected: [[1], [2, 3], [4, 5, 6, 7]] },
      { input: { root: [1, 2, 3, null, 4] }, expected: [[1], [2, 3], [4]] },
    ],
    approach:
      'Run a standard **BFS** with a queue seeded by the root. Before each inner loop, snapshot `queue.length` so you drain exactly the nodes on the current level, collecting their values while enqueuing their children for the next level. Push each completed `level` array onto `result`.',
    complexity: 'Time O(n), Space O(n)',
  },
  {
    id: 'reverse-level-order',
    patternId: 'bfs',
    title: 'Reverse Level Order Traversal',
    difficulty: 'Easy',
    leetcodeUrl: 'https://leetcode.com/problems/binary-tree-level-order-traversal-ii/',
    blurb: 'Level-order traversal collected from the bottom level up.',
    prompt:
      'Given the `root` of a binary tree, return its **bottom-up level-order traversal** — the values level by level, but with the deepest level first and the root level last.\n\nBuild the levels exactly as in normal BFS, then reverse the order of levels (or prepend each new level to the front).',
    examples: [
      { input: 'root = [3,9,20,null,null,15,7]', output: '[[15,7],[9,20],[3]]' },
      { input: 'root = [1]', output: '[[1]]' },
      { input: 'root = []', output: '[]' },
    ],
    functionName: 'levelOrderBottom',
    argNames: ['root'],
    argTypes: { root: 'tree' },
    solutionCode: `// class TreeNode { constructor(val){ this.val = val; this.left = this.right = null; } }
function levelOrderBottom(root) {
  const result = [];
  if (!root) return result;
  const queue = [root];
  while (queue.length) {
    const level = [];
    const count = queue.length;
    for (let i = 0; i < count; i++) {
      const node = queue.shift();
      level.push(node.val);
      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
    }
    result.unshift(level); // prepend so deepest level ends up first
  }
  return result;
}`,
    testCases: [
      { input: { root: [3, 9, 20, null, null, 15, 7] }, expected: [[15, 7], [9, 20], [3]] },
      { input: { root: [1] }, expected: [[1]] },
      { input: { root: [] }, expected: [] },
      { input: { root: [1, 2, 3, 4, 5, 6, 7] }, expected: [[4, 5, 6, 7], [2, 3], [1]] },
      { input: { root: [1, 2, 3, null, 4] }, expected: [[4], [2, 3], [1]] },
    ],
    approach:
      'This is ordinary level-order BFS with one twist: instead of appending each completed level, **prepend** it with `result.unshift(level)`. That places the last level processed (the deepest) at the front. You could equivalently `push` then `result.reverse()` at the end.',
    complexity: 'Time O(n), Space O(n)',
  },
  {
    id: 'zigzag-traversal',
    patternId: 'bfs',
    title: 'Zigzag Traversal',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/binary-tree-zigzag-level-order-traversal/',
    blurb: 'Level-order traversal alternating left-to-right and right-to-left.',
    prompt:
      'Given the `root` of a binary tree, return its **zigzag level-order traversal**: the first level left-to-right, the next right-to-left, alternating thereafter.\n\nDo a normal BFS but track a `leftToRight` flag; when it is false, reverse the current level before adding it (or insert each value at the front of the level array).',
    examples: [
      { input: 'root = [3,9,20,null,null,15,7]', output: '[[3],[20,9],[15,7]]' },
      { input: 'root = [1]', output: '[[1]]' },
      { input: 'root = []', output: '[]' },
    ],
    functionName: 'zigzagLevelOrder',
    argNames: ['root'],
    argTypes: { root: 'tree' },
    solutionCode: `// class TreeNode { constructor(val){ this.val = val; this.left = this.right = null; } }
function zigzagLevelOrder(root) {
  const result = [];
  if (!root) return result;
  const queue = [root];
  let leftToRight = true;
  while (queue.length) {
    const count = queue.length;
    const level = new Array(count);
    for (let i = 0; i < count; i++) {
      const node = queue.shift();
      // fill from the correct end so the level reads in the right direction
      const index = leftToRight ? i : count - 1 - i;
      level[index] = node.val;
      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
    }
    result.push(level);
    leftToRight = !leftToRight;
  }
  return result;
}`,
    testCases: [
      { input: { root: [3, 9, 20, null, null, 15, 7] }, expected: [[3], [20, 9], [15, 7]] },
      { input: { root: [1] }, expected: [[1]] },
      { input: { root: [] }, expected: [] },
      { input: { root: [1, 2, 3, 4, 5, 6, 7] }, expected: [[1], [3, 2], [4, 5, 6, 7]] },
      { input: { root: [1, 2, 3, null, 4] }, expected: [[1], [3, 2], [4]] },
    ],
    approach:
      'Keep the BFS traversal order fixed (always enqueue left then right) and only change where each value lands. Preallocate `level` and write index `i` when going **left-to-right**, or `count - 1 - i` when going right-to-left. Flip `leftToRight` after every level — this avoids an O(n) reverse per level.',
    complexity: 'Time O(n), Space O(n)',
  },
  {
    id: 'level-averages',
    patternId: 'bfs',
    title: 'Level Averages in a Binary Tree',
    difficulty: 'Easy',
    leetcodeUrl: 'https://leetcode.com/problems/average-of-levels-in-binary-tree/',
    blurb: 'Return the average value of the nodes on each level.',
    prompt:
      'Given the `root` of a binary tree, return an array where the i-th element is the **average value** of the nodes on level i.\n\nUse BFS one level at a time: sum the values of the current level, then divide by the number of nodes on that level.',
    examples: [
      { input: 'root = [3,9,20,null,null,15,7]', output: '[3.0,14.5,11.0]' },
      { input: 'root = [3,9,20,15,7]', output: '[3.0,14.5,11.0]' },
    ],
    functionName: 'averageOfLevels',
    argNames: ['root'],
    argTypes: { root: 'tree' },
    solutionCode: `// class TreeNode { constructor(val){ this.val = val; this.left = this.right = null; } }
function averageOfLevels(root) {
  const result = [];
  if (!root) return result;
  const queue = [root];
  while (queue.length) {
    const count = queue.length;
    let sum = 0;
    for (let i = 0; i < count; i++) {
      const node = queue.shift();
      sum += node.val;
      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
    }
    result.push(sum / count);
  }
  return result;
}`,
    testCases: [
      { input: { root: [3, 9, 20, null, null, 15, 7] }, expected: [3, 14.5, 11] },
      { input: { root: [3, 9, 20, 15, 7] }, expected: [3, 14.5, 11] },
      { input: { root: [1] }, expected: [1] },
      { input: { root: [5, 3, 8] }, expected: [5, 5.5] },
      { input: { root: [1, 2, 3, 4, 5, 6, 7] }, expected: [1, 2.5, 5.5] },
    ],
    approach:
      'Standard level-by-level BFS. Snapshot `count = queue.length`, accumulate `sum` across exactly those nodes while enqueuing their children, then push `sum / count`. Dividing by the snapshotted count (not the post-loop queue size) is what keeps each average tied to its own level.',
    complexity: 'Time O(n), Space O(n)',
  },
  {
    id: 'minimum-depth-tree',
    patternId: 'bfs',
    title: 'Minimum Depth of a Binary Tree',
    difficulty: 'Easy',
    leetcodeUrl: 'https://leetcode.com/problems/minimum-depth-of-binary-tree/',
    blurb: 'Find the depth of the shallowest leaf using BFS.',
    prompt:
      'Given the `root` of a binary tree, return its **minimum depth** — the number of nodes along the shortest path from the root down to the nearest **leaf** (a node with no children).\n\nBFS is ideal: the first leaf you encounter is on the shallowest level, so you can return immediately instead of exploring the whole tree.',
    examples: [
      { input: 'root = [3,9,20,null,null,15,7]', output: '2' },
      { input: 'root = [2,null,3,null,4,null,5,null,6]', output: '5' },
    ],
    functionName: 'minDepth',
    argNames: ['root'],
    argTypes: { root: 'tree' },
    solutionCode: `// class TreeNode { constructor(val){ this.val = val; this.left = this.right = null; } }
function minDepth(root) {
  if (!root) return 0;
  const queue = [root];
  let depth = 0;
  while (queue.length) {
    depth++;
    const count = queue.length;
    for (let i = 0; i < count; i++) {
      const node = queue.shift();
      // first leaf reached is guaranteed to be at the minimum depth
      if (!node.left && !node.right) return depth;
      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
    }
  }
  return depth;
}`,
    testCases: [
      { input: { root: [3, 9, 20, null, null, 15, 7] }, expected: 2 },
      { input: { root: [2, null, 3, null, 4, null, 5, null, 6] }, expected: 5 },
      { input: { root: [1] }, expected: 1 },
      { input: { root: [1, 2] }, expected: 2 },
      { input: { root: [1, 2, 3, 4, 5] }, expected: 2 },
    ],
    approach:
      'Increment `depth` once per level as you start it. The moment you dequeue a node with **no children**, that leaf sits on the current (shallowest possible) level, so return `depth` right away. Because BFS visits levels in increasing order, this short-circuit beats a DFS that would have to scan every path.',
    complexity: 'Time O(n), Space O(n)',
  },
  {
    id: 'right-view',
    patternId: 'bfs',
    title: 'Right View of a Binary Tree',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/binary-tree-right-side-view/',
    blurb: 'Collect the last node of each level — what you see from the right.',
    prompt:
      'Given the `root` of a binary tree, imagine standing on its **right side**. Return the values of the nodes you can see, ordered from top to bottom.\n\nThese are exactly the **last** node of each level, so run BFS and capture the final node dequeued in each level.',
    examples: [
      { input: 'root = [1,2,3,null,5,null,4]', output: '[1,3,4]' },
      { input: 'root = [1,null,3]', output: '[1,3]' },
      { input: 'root = []', output: '[]' },
    ],
    functionName: 'rightSideView',
    argNames: ['root'],
    argTypes: { root: 'tree' },
    solutionCode: `// class TreeNode { constructor(val){ this.val = val; this.left = this.right = null; } }
function rightSideView(root) {
  const result = [];
  if (!root) return result;
  const queue = [root];
  while (queue.length) {
    const count = queue.length;
    for (let i = 0; i < count; i++) {
      const node = queue.shift();
      // the last node of this level is the one visible from the right
      if (i === count - 1) result.push(node.val);
      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
    }
  }
  return result;
}`,
    testCases: [
      { input: { root: [1, 2, 3, null, 5, null, 4] }, expected: [1, 3, 4] },
      { input: { root: [1, null, 3] }, expected: [1, 3] },
      { input: { root: [] }, expected: [] },
      { input: { root: [1, 2, 3, 4] }, expected: [1, 3, 4] },
      { input: { root: [1, 2] }, expected: [1, 2] },
    ],
    approach:
      'Do a level-by-level BFS and, within each level, push the value only when `i === count - 1` — the rightmost node on that level. Enqueue children left-then-right as usual so the last node dequeued really is the right edge. For a left view, capture `i === 0` instead.',
    complexity: 'Time O(n), Space O(n)',
  },
  {
    id: 'level-maximum',
    patternId: 'bfs',
    title: 'Level Maximum in a Binary Tree',
    difficulty: 'Easy',
    leetcodeUrl: 'https://leetcode.com/problems/find-largest-value-in-each-tree-row/',
    blurb: 'BFS level by level and record the largest value found on each level.',
    prompt:
      'Given the `root` of a binary tree, return an array containing the **largest value on each level**, ordered from the root level downward.\n\nRun a breadth-first traversal. For every level, scan all of its nodes, keep the maximum value seen, and append it to the result before descending to the next level.',
    examples: [
      { input: 'root = [12,7,1,9,2,10,5]', output: '[12,7,10]', note: 'level maxes: 12, max(7,1)=7, max(9,2,10,5)=10' },
      { input: 'root = [1,2,3,4,5,6,7]', output: '[1,3,7]' },
    ],
    functionName: 'findLevelMaximums',
    argNames: ['root'],
    argTypes: { root: 'tree' },
    solutionCode: `// class TreeNode { constructor(val){ this.val = val; this.left = this.right = null; } }
function findLevelMaximums(root) {
  const result = [];
  if (!root) return result;
  let queue = [root];
  while (queue.length) {
    let levelMax = -Infinity;
    const next = [];
    for (const node of queue) {
      levelMax = Math.max(levelMax, node.val);
      if (node.left) next.push(node.left);
      if (node.right) next.push(node.right);
    }
    result.push(levelMax);
    queue = next;
  }
  return result;
}`,
    testCases: [
      { input: { root: [12, 7, 1, 9, 2, 10, 5] }, expected: [12, 7, 10] },
      { input: { root: [1, 2, 3, 4, 5, 6, 7] }, expected: [1, 3, 7] },
      { input: { root: [] }, expected: [] },
      { input: { root: [5] }, expected: [5] },
      { input: { root: [-1, -5, -3] }, expected: [-1, -3] },
    ],
    approach:
      'Standard level-order BFS where, instead of collecting whole levels, you fold each level into a single statistic — its maximum. Process the current frontier in full, tracking `levelMax` and gathering children into the next frontier, then push that maximum. Initializing `levelMax` to `-Infinity` keeps it correct even when every value on a level is negative.',
    complexity: 'Time O(n), Space O(n)',
  },
  {
    id: 'maximum-depth-tree',
    patternId: 'bfs',
    title: 'Maximum Depth of a Binary Tree',
    difficulty: 'Easy',
    leetcodeUrl: 'https://leetcode.com/problems/maximum-depth-of-binary-tree/',
    blurb: 'Count how many levels BFS produces before the queue empties.',
    prompt:
      'Given the `root` of a binary tree, return its **maximum depth** — the number of nodes along the longest path from the root down to the farthest leaf.\n\nProcess the tree level by level. Each time you finish expanding a full level you have descended one more step, so the number of levels BFS produces is exactly the maximum depth.',
    examples: [
      { input: 'root = [3,9,20,null,null,15,7]', output: '3' },
      { input: 'root = [12,7,1,9,2,10,5]', output: '3' },
    ],
    functionName: 'maxDepth',
    argNames: ['root'],
    argTypes: { root: 'tree' },
    solutionCode: `// class TreeNode { constructor(val){ this.val = val; this.left = this.right = null; } }
function maxDepth(root) {
  if (!root) return 0;
  let depth = 0;
  let queue = [root];
  while (queue.length) {
    depth++;
    const next = [];
    for (const node of queue) {
      if (node.left) next.push(node.left);
      if (node.right) next.push(node.right);
    }
    queue = next;
  }
  return depth;
}`,
    testCases: [
      { input: { root: [3, 9, 20, null, null, 15, 7] }, expected: 3 },
      { input: { root: [12, 7, 1, 9, 2, 10, 5] }, expected: 3 },
      { input: { root: [] }, expected: 0 },
      { input: { root: [1] }, expected: 1 },
      { input: { root: [1, 2, null, 3, null, 4] }, expected: 4 },
    ],
    approach:
      'Unlike minimum depth, the maximum depth always equals the total number of levels, because the deepest leaf lives on the last level BFS reaches. Expand one full level at a time, incrementing `depth` per level and rolling all children into the next frontier. When the frontier finally empties, `depth` holds the longest root-to-leaf node count.',
    complexity: 'Time O(n), Space O(n)',
  },
  {
    id: 'level-order-successor',
    patternId: 'bfs',
    title: 'Level Order Successor',
    difficulty: 'Easy',
    blurb: 'Do a level-order traversal and return the node dequeued right after the target.',
    prompt:
      'Given the `root` of a binary tree and a node value `key`, return the value of the node that appears **immediately after** the node with value `key` in a level-order (breadth-first) traversal. If `key` is the last node visited or is not present, return `null`.\n\nRun a normal BFS. As soon as you dequeue the node matching `key`, the very next node you dequeue is its level-order successor.',
    examples: [
      { input: 'root = [12,7,1,9,2,10,5], key = 12', output: '7', note: 'level order: 12,7,1,9,2,10,5' },
      { input: 'root = [12,7,1,9,2,10,5], key = 9', output: '2' },
    ],
    functionName: 'findSuccessor',
    argNames: ['root', 'key'],
    argTypes: { root: 'tree' },
    solutionCode: `// class TreeNode { constructor(val){ this.val = val; this.left = this.right = null; } }
function findSuccessor(root, key) {
  if (!root) return null;
  const queue = [root];
  let found = false;
  while (queue.length) {
    const node = queue.shift();
    // The first node dequeued after the key is the successor.
    if (found) return node.val;
    if (node.val === key) found = true;
    if (node.left) queue.push(node.left);
    if (node.right) queue.push(node.right);
  }
  return null;
}`,
    testCases: [
      { input: { root: [12, 7, 1, 9, 2, 10, 5], key: 12 }, expected: 7 },
      { input: { root: [12, 7, 1, 9, 2, 10, 5], key: 1 }, expected: 9 },
      { input: { root: [12, 7, 1, 9, 2, 10, 5], key: 9 }, expected: 2 },
      { input: { root: [12, 7, 1, 9, 2, 10, 5], key: 5 }, expected: null },
      { input: { root: [12, 7, 1, 9, 2, 10, 5], key: 99 }, expected: null },
    ],
    approach:
      'The successor in level-order is simply the next item out of the BFS queue after the target. Walk the queue normally; keep a `found` flag that flips on the moment you dequeue the node equal to `key`. On the following dequeue, `found` is already true, so you return that node immediately. If the queue empties first — the key was last or absent — return `null`.',
    complexity: 'Time O(n), Space O(n)',
  },
  {
    id: 'connect-level-order-siblings',
    patternId: 'bfs',
    title: 'Connect Level Order Siblings',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/populating-next-right-pointers-in-each-node/',
    blurb: 'Set each node’s next pointer to its right neighbor on the same level; nulls end each level.',
    prompt:
      'Given the `root` of a binary tree, connect each node to its **right sibling on the same level** using a `next` pointer. The rightmost node of every level points to `null`.\n\nTo verify the wiring, return the tree as an array of levels, where each level is produced by starting at its leftmost node and walking the `next` pointers to the end.',
    examples: [
      { input: 'root = [12,7,1,9,2,10,5]', output: '[[12],[7,1],[9,2,10,5]]', note: '7.next=1, 9.next=2, 2.next=10, 10.next=5' },
      { input: 'root = [1,2,3,4,5,6,7]', output: '[[1],[2,3],[4,5,6,7]]' },
    ],
    functionName: 'connectLevelOrderSiblings',
    argNames: ['root'],
    argTypes: { root: 'tree' },
    solutionCode: `// class TreeNode { constructor(val){ this.val = val; this.left = this.right = this.next = null; } }
function connectLevelOrderSiblings(root) {
  if (!root) return [];
  // BFS, linking each node to the next one on its level.
  let queue = [root];
  while (queue.length) {
    const next = [];
    for (let i = 0; i < queue.length; i++) {
      queue[i].next = i + 1 < queue.length ? queue[i + 1] : null;
      if (queue[i].left) next.push(queue[i].left);
      if (queue[i].right) next.push(queue[i].right);
    }
    queue = next;
  }
  // Serialize by walking next pointers, one level at a time.
  const result = [];
  let levelStart = root;
  while (levelStart) {
    const level = [];
    let cur = levelStart;
    while (cur) { level.push(cur.val); cur = cur.next; }
    result.push(level);
    let nextStart = null;
    cur = levelStart;
    while (cur) {
      if (cur.left) { nextStart = cur.left; break; }
      if (cur.right) { nextStart = cur.right; break; }
      cur = cur.next;
    }
    levelStart = nextStart;
  }
  return result;
}`,
    testCases: [
      { input: { root: [12, 7, 1, 9, 2, 10, 5] }, expected: [[12], [7, 1], [9, 2, 10, 5]] },
      { input: { root: [12, 7, 1, null, null, 10, 5] }, expected: [[12], [7, 1], [10, 5]] },
      { input: { root: [] }, expected: [] },
      { input: { root: [1] }, expected: [[1]] },
      { input: { root: [1, 2, 3, 4, 5, 6, 7] }, expected: [[1], [2, 3], [4, 5, 6, 7]] },
    ],
    approach:
      'Run a level-aware BFS: for each frontier, link node `i` to node `i+1`, and the final node to `null`. That alone solves the problem; the returned array merely proves the pointers are right. Reconstruct each level by starting at its leftmost node and following `next` to the end, then descend by scanning that level for the first existing child to seed the next leftmost.',
    complexity: 'Time O(n), Space O(n)',
  },
  {
    id: 'connect-all-level-order-siblings',
    patternId: 'bfs',
    title: 'Connect All Level Order Siblings',
    difficulty: 'Medium',
    blurb: 'Thread next pointers through the entire tree in level-order, last node of a level linking to the first of the next.',
    prompt:
      'Given the `root` of a binary tree, connect **all** nodes in level-order using a single chain of `next` pointers: every node points to the node that follows it in a breadth-first traversal, and the last node points to `null`. Unlike the per-level version, the rightmost node of a level links to the leftmost node of the next level.\n\nReturn the values obtained by starting at the root and following `next` until `null` — this should reproduce the full level-order traversal.',
    examples: [
      { input: 'root = [12,7,1,9,2,10,5]', output: '[12,7,1,9,2,10,5]' },
      { input: 'root = [12,7,1,null,null,10,5]', output: '[12,7,1,10,5]' },
    ],
    functionName: 'connectAllSiblings',
    argNames: ['root'],
    argTypes: { root: 'tree' },
    solutionCode: `// class TreeNode { constructor(val){ this.val = val; this.left = this.right = this.next = null; } }
function connectAllSiblings(root) {
  if (!root) return [];
  const queue = [root];
  let prev = null;
  while (queue.length) {
    const node = queue.shift();
    // Link the previously seen node to the current one.
    if (prev) prev.next = node;
    prev = node;
    if (node.left) queue.push(node.left);
    if (node.right) queue.push(node.right);
  }
  // Walk the single next-chain from the root.
  const result = [];
  let cur = root;
  while (cur) { result.push(cur.val); cur = cur.next; }
  return result;
}`,
    testCases: [
      { input: { root: [12, 7, 1, 9, 2, 10, 5] }, expected: [12, 7, 1, 9, 2, 10, 5] },
      { input: { root: [12, 7, 1, null, null, 10, 5] }, expected: [12, 7, 1, 10, 5] },
      { input: { root: [] }, expected: [] },
      { input: { root: [1] }, expected: [1] },
      { input: { root: [1, 2, 3, 4, 5, 6, 7] }, expected: [1, 2, 3, 4, 5, 6, 7] },
    ],
    approach:
      'Because the chain ignores level boundaries, you do not need per-level bookkeeping — a single BFS queue suffices. Keep a `prev` reference and, for every node you dequeue, set `prev.next` to it before advancing `prev`. The queue naturally orders nodes level by level, so the resulting `next` chain is the full level-order sequence, which you then read off from the root.',
    complexity: 'Time O(n), Space O(n)',
  },
  {
    id: 'left-view',
    patternId: 'bfs',
    title: 'Left View of a Binary Tree',
    difficulty: 'Easy',
    blurb: 'Collect the first node of each level — what you see from the left.',
    prompt:
      'Given the `root` of a binary tree, imagine standing on its **left side**. Return the values of the nodes you can see, ordered from top to bottom.\n\nThese are exactly the **first** node of each level, so run BFS and capture the first node of every level.',
    examples: [
      { input: 'root = [12,7,1,9,2,10,5]', output: '[12,7,9]' },
      { input: 'root = [1,2,3,null,4,null,5]', output: '[1,2,4]' },
    ],
    functionName: 'findLeftView',
    argNames: ['root'],
    argTypes: { root: 'tree' },
    solutionCode: `// class TreeNode { constructor(val){ this.val = val; this.left = this.right = null; } }
function findLeftView(root) {
  const result = [];
  if (!root) return result;
  let queue = [root];
  while (queue.length) {
    // The first node of each level is visible from the left.
    result.push(queue[0].val);
    const next = [];
    for (const node of queue) {
      if (node.left) next.push(node.left);
      if (node.right) next.push(node.right);
    }
    queue = next;
  }
  return result;
}`,
    testCases: [
      { input: { root: [12, 7, 1, 9, 2, 10, 5] }, expected: [12, 7, 9] },
      { input: { root: [12, 7, 1, null, null, 10, 5] }, expected: [12, 7, 10] },
      { input: { root: [] }, expected: [] },
      { input: { root: [1] }, expected: [1] },
      { input: { root: [1, 2, 3, null, 4, null, 5] }, expected: [1, 2, 4] },
    ],
    approach:
      'The mirror image of the right view: instead of the last node on each level, you want the first. Process the tree one frontier at a time and push `queue[0]` — the leftmost node — before expanding children left-then-right into the next frontier. The collected firsts, top to bottom, are exactly what an observer on the left would see.',
    complexity: 'Time O(n), Space O(n)',
  },
];
