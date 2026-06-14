import type { Problem } from '@/types';

export const topologicalSortProblems: Problem[] = [
  {
    id: 'topological-sort',
    patternId: 'topological-sort',
    title: 'Topological Sort',
    difficulty: 'Medium',
    blurb: 'Order the vertices of a DAG so every edge points forward (Kahn’s BFS).',
    prompt:
      'Given a directed acyclic graph (DAG) with `n` vertices and a list of directed edges, return a **topological ordering** of the vertices — a linear order in which every edge `[parent, child]` has `parent` appearing before `child`. If the graph has a cycle, return an empty array.\n\nUse **Kahn’s algorithm**: compute each vertex’s in-degree, start from those with in-degree 0, and repeatedly remove a source while decrementing its neighbors’ in-degrees.\n\n_The test cases use graphs that have exactly one valid ordering, so any correct algorithm produces the same answer._',
    examples: [
      { input: 'n = 4, edges = [[0,1],[1,2],[2,3]]', output: '[0,1,2,3]', note: 'a forced chain — only one valid order' },
      { input: 'n = 4, edges = [[3,1],[1,2],[2,0]]', output: '[3,1,2,0]', note: 'chain 3 → 1 → 2 → 0' },
    ],
    functionName: 'topologicalSort',
    argNames: ['n', 'edges'],
    solutionCode: `// edges as [parent, child] pairs; vertices labeled 0..n-1
function topologicalSort(n, edges) {
  const graph = Array.from({ length: n }, () => []);
  const inDegree = new Array(n).fill(0);
  for (const [parent, child] of edges) {
    graph[parent].push(child);
    inDegree[child]++;
  }
  // sources are vertices with no incoming edges
  const queue = [];
  for (let v = 0; v < n; v++) {
    if (inDegree[v] === 0) queue.push(v);
  }
  const order = [];
  while (queue.length) {
    const vertex = queue.shift();
    order.push(vertex);
    for (const child of graph[vertex]) {
      inDegree[child]--;
      if (inDegree[child] === 0) queue.push(child);
    }
  }
  // if not all vertices are ordered, the graph has a cycle
  return order.length === n ? order : [];
}`,
    testCases: [
      { input: { n: 4, edges: [[0, 1], [1, 2], [2, 3]] }, expected: [0, 1, 2, 3] },
      { input: { n: 3, edges: [[2, 0], [0, 1]] }, expected: [2, 0, 1] },
      { input: { n: 4, edges: [[3, 1], [1, 2], [2, 0]] }, expected: [3, 1, 2, 0] },
      { input: { n: 1, edges: [] }, expected: [0] },
      { input: { n: 2, edges: [[0, 1], [1, 0]] }, expected: [] },
    ],
    approach:
      'Build an adjacency list and an `inDegree` count per vertex. Seed a queue with every in-degree-0 vertex (a **source**), then pop sources one at a time, appending each to the order and decrementing its children’s in-degrees; a child becomes a new source once its in-degree hits 0. If fewer than `n` vertices come out, a cycle exists.',
    complexity: 'Time O(V + E), Space O(V + E)',
  },
  {
    id: 'tasks-scheduling',
    patternId: 'topological-sort',
    title: 'Tasks Scheduling',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/course-schedule/',
    blurb: 'Can all tasks be finished given their prerequisite dependencies?',
    prompt:
      'There are `n` tasks labeled `0..n-1`. Some tasks have **prerequisites** given as pairs `[a, b]` meaning task `b` must be done before task `a`. Determine whether it is possible to finish **all** tasks.\n\nThe tasks form a graph; you can finish them all **iff the graph has no cycle**, which Kahn’s algorithm detects when every vertex can be removed as a source.',
    examples: [
      { input: 'n = 2, prerequisites = [[1,0]]', output: 'true', note: 'do 0 then 1' },
      { input: 'n = 2, prerequisites = [[1,0],[0,1]]', output: 'false', note: 'cyclic dependency' },
      { input: 'n = 3, prerequisites = [[1,0],[2,1]]', output: 'true' },
    ],
    functionName: 'canFinish',
    argNames: ['numCourses', 'prerequisites'],
    solutionCode: `// prerequisites as [task, prerequisite] pairs → edge prerequisite -> task
function canFinish(numCourses, prerequisites) {
  const graph = Array.from({ length: numCourses }, () => []);
  const inDegree = new Array(numCourses).fill(0);
  for (const [task, prereq] of prerequisites) {
    graph[prereq].push(task);
    inDegree[task]++;
  }
  const queue = [];
  for (let v = 0; v < numCourses; v++) {
    if (inDegree[v] === 0) queue.push(v);
  }
  let processed = 0;
  while (queue.length) {
    const vertex = queue.shift();
    processed++;
    for (const next of graph[vertex]) {
      inDegree[next]--;
      if (inDegree[next] === 0) queue.push(next);
    }
  }
  // every task scheduled means no cycle blocked us
  return processed === numCourses;
}`,
    testCases: [
      { input: { numCourses: 2, prerequisites: [[1, 0]] }, expected: true },
      { input: { numCourses: 2, prerequisites: [[1, 0], [0, 1]] }, expected: false },
      { input: { numCourses: 3, prerequisites: [[1, 0], [2, 1]] }, expected: true },
      { input: { numCourses: 4, prerequisites: [[1, 0], [2, 1], [3, 2], [0, 3]] }, expected: false },
      { input: { numCourses: 5, prerequisites: [[1, 0], [2, 0], [3, 1], [4, 2]] }, expected: true },
    ],
    approach:
      'Model each prerequisite `[task, prereq]` as an edge `prereq -> task` and track in-degrees. Run Kahn’s BFS, counting how many tasks get scheduled as sources. If a cycle exists, those vertices never reach in-degree 0 and stay stuck, so `processed` falls short of `numCourses`. Return whether all tasks were processed.',
    complexity: 'Time O(V + E), Space O(V + E)',
  },
  {
    id: 'tasks-scheduling-order',
    patternId: 'topological-sort',
    title: 'Tasks Scheduling Order',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/course-schedule-ii/',
    blurb: 'Return a valid order to finish all tasks, or empty if impossible.',
    prompt:
      'There are `n` tasks labeled `0..n-1` with **prerequisites** `[a, b]` meaning `b` must precede `a`. Return **a valid ordering** to finish all tasks, or an **empty array** if no such ordering exists (the dependencies form a cycle).\n\nThis is Kahn’s algorithm again, but you collect the sources in the order they are removed; that sequence is the schedule.\n\n_The test cases use dependencies that admit exactly one valid order._',
    examples: [
      { input: 'n = 2, prerequisites = [[1,0]]', output: '[0,1]' },
      { input: 'n = 4, prerequisites = [[1,0],[2,1],[3,2]]', output: '[0,1,2,3]', note: 'a forced chain' },
      { input: 'n = 2, prerequisites = [[1,0],[0,1]]', output: '[]', note: 'cycle → impossible' },
    ],
    functionName: 'findOrder',
    argNames: ['numCourses', 'prerequisites'],
    solutionCode: `// prerequisites as [task, prerequisite] pairs → edge prerequisite -> task
function findOrder(numCourses, prerequisites) {
  const graph = Array.from({ length: numCourses }, () => []);
  const inDegree = new Array(numCourses).fill(0);
  for (const [task, prereq] of prerequisites) {
    graph[prereq].push(task);
    inDegree[task]++;
  }
  const queue = [];
  for (let v = 0; v < numCourses; v++) {
    if (inDegree[v] === 0) queue.push(v);
  }
  const order = [];
  while (queue.length) {
    const vertex = queue.shift();
    order.push(vertex);
    for (const next of graph[vertex]) {
      inDegree[next]--;
      if (inDegree[next] === 0) queue.push(next);
    }
  }
  // a complete ordering means the graph was acyclic
  return order.length === numCourses ? order : [];
}`,
    testCases: [
      { input: { numCourses: 2, prerequisites: [[1, 0]] }, expected: [0, 1] },
      { input: { numCourses: 4, prerequisites: [[1, 0], [2, 1], [3, 2]] }, expected: [0, 1, 2, 3] },
      { input: { numCourses: 2, prerequisites: [[1, 0], [0, 1]] }, expected: [] },
      { input: { numCourses: 3, prerequisites: [[2, 0], [1, 2]] }, expected: [0, 2, 1] },
      { input: { numCourses: 1, prerequisites: [] }, expected: [0] },
    ],
    approach:
      'Identical to the yes/no scheduling problem, but record the actual sequence: every time you dequeue a **source**, append it to `order`. Decrement neighbors and enqueue any that become sources. If the final `order` contains all `numCourses` tasks the graph was acyclic and the order is valid; otherwise return `[]`.',
    complexity: 'Time O(V + E), Space O(V + E)',
  },
  {
    id: 'alien-dictionary',
    patternId: 'topological-sort',
    title: 'Alien Dictionary',
    difficulty: 'Hard',
    leetcodeUrl: 'https://leetcode.com/problems/alien-dictionary/',
    blurb: 'Recover an unknown alphabet order from a sorted list of words.',
    prompt:
      'A list of `words` is sorted **lexicographically** by the rules of an unknown alien language that uses lowercase letters. Derive a valid character order for that language and return it as a string, or `""` if no valid order exists.\n\nCompare each adjacent pair of words to find the **first differing character**: that gives a directed edge between two letters. Then topologically sort the letters with Kahn’s algorithm.\n\n_The test cases fully constrain the alphabet, so the recovered order is unique._',
    examples: [
      { input: 'words = ["ba","bc","ac","cab"]', output: '"bac"', note: 'b before a, a before c' },
      { input: 'words = ["cab","aaa","aab"]', output: '"cab"' },
      { input: 'words = ["abc","ab"]', output: '""', note: 'prefix after longer word is invalid' },
    ],
    functionName: 'alienOrder',
    argNames: ['words'],
    solutionCode: `// words: array of strings, pre-sorted by the alien alphabet
function alienOrder(words) {
  const graph = new Map();   // char -> Set of chars that come after it
  const inDegree = new Map();
  for (const word of words) {
    for (const ch of word) {
      if (!graph.has(ch)) graph.set(ch, new Set());
      if (!inDegree.has(ch)) inDegree.set(ch, 0);
    }
  }
  // derive edges from each adjacent pair of words
  for (let i = 0; i + 1 < words.length; i++) {
    const w1 = words[i], w2 = words[i + 1];
    const len = Math.min(w1.length, w2.length);
    let j = 0;
    for (; j < len; j++) {
      if (w1[j] !== w2[j]) {
        if (!graph.get(w1[j]).has(w2[j])) {
          graph.get(w1[j]).add(w2[j]);
          inDegree.set(w2[j], inDegree.get(w2[j]) + 1);
        }
        break;
      }
    }
    // longer word cannot come before its own prefix
    if (j === len && w1.length > w2.length) return '';
  }
  const queue = [];
  for (const [ch, deg] of inDegree) {
    if (deg === 0) queue.push(ch);
  }
  let result = '';
  while (queue.length) {
    const ch = queue.shift();
    result += ch;
    for (const next of graph.get(ch)) {
      inDegree.set(next, inDegree.get(next) - 1);
      if (inDegree.get(next) === 0) queue.push(next);
    }
  }
  // if some letters remain, a cycle made ordering impossible
  return result.length === inDegree.size ? result : '';
}`,
    testCases: [
      { input: { words: ['ba', 'bc', 'ac', 'cab'] }, expected: 'bac' },
      { input: { words: ['cab', 'aaa', 'aab'] }, expected: 'cab' },
      { input: { words: ['abc', 'ab'] }, expected: '' },
      { input: { words: ['wrt', 'wrf', 'er', 'ett', 'rftt'] }, expected: 'wertf' },
      { input: { words: ['z', 'x'] }, expected: 'zx' },
    ],
    approach:
      'Collect every distinct letter, then scan adjacent word pairs: the **first** position where they differ yields one ordering edge `w1[j] -> w2[j]`. A word that is a longer version of the word after it is contradictory, so bail with `""`. Topologically sort the letters via Kahn’s algorithm; a cycle (leftover letters) also means no valid order.',
    complexity: 'Time O(C) where C is the total length of all words, Space O(U) for the unique letters',
  },
  {
    id: 'all-tasks-scheduling-orders',
    patternId: 'topological-sort',
    title: 'All Tasks Scheduling Orders',
    difficulty: 'Hard',
    blurb: 'Enumerate every valid ordering of tasks that respects all prerequisites.',
    prompt:
      'There are `tasks` labeled `0` to `tasks - 1`. Each prerequisite pair `[a, b]` means task `a` must be scheduled **before** task `b`. Return **all** valid orderings (topological sorts) that satisfy every prerequisite.',
    examples: [
      {
        input: 'tasks = 3, prerequisites = [[0, 1], [1, 2]]',
        output: '[[0, 1, 2]]',
        note: 'A strict chain admits a single ordering.',
      },
      {
        input: 'tasks = 4, prerequisites = [[3, 2], [3, 0], [2, 0], [2, 1]]',
        output: '[[3, 2, 0, 1], [3, 2, 1, 0]]',
        note: 'After 3 and 2 are fixed, 0 and 1 are independent.',
      },
    ],
    functionName: 'printOrders',
    argNames: ['tasks', 'prerequisites'],
    unordered: true,
    solutionCode: `function printOrders(tasks, prerequisites) {
  const result = [];
  if (tasks <= 0) return result;

  const inDegree = new Array(tasks).fill(0);
  const graph = Array.from({ length: tasks }, () => []);
  for (const pair of prerequisites) {
    const parent = pair[0], child = pair[1];
    graph[parent].push(child);
    inDegree[child]++;
  }

  function backtrack(sources, order) {
    if (order.length === tasks) {
      result.push([...order]);
      return;
    }
    const sorted = [...sources].sort((a, b) => a - b);
    for (const v of sorted) {
      const nextSources = sources.filter((x) => x !== v);
      for (const child of graph[v]) {
        inDegree[child]--;
        if (inDegree[child] === 0) nextSources.push(child);
      }
      order.push(v);
      backtrack(nextSources, order);
      order.pop();
      for (const child of graph[v]) {
        inDegree[child]++;
      }
    }
  }

  const initialSources = [];
  for (let i = 0; i < tasks; i++) {
    if (inDegree[i] === 0) initialSources.push(i);
  }
  backtrack(initialSources, []);
  return result;
}`,
    testCases: [
      { input: { tasks: 3, prerequisites: [[0, 1], [1, 2]] }, expected: [[0, 1, 2]] },
      { input: { tasks: 4, prerequisites: [[3, 2], [3, 0], [2, 0], [2, 1]] }, expected: [[3, 2, 0, 1], [3, 2, 1, 0]] },
      { input: { tasks: 3, prerequisites: [] }, expected: [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]] },
      { input: { tasks: 2, prerequisites: [[0, 1]] }, expected: [[0, 1]] },
      { input: { tasks: 4, prerequisites: [[0, 1], [0, 2], [1, 3], [2, 3]] }, expected: [[0, 1, 2, 3], [0, 2, 1, 3]] },
    ],
    approach:
      'A single topological sort gives *one* valid order; to enumerate **all** of them, backtrack over the choice of which source (in-degree 0 node) to schedule next. Maintain in-degrees and, at each step, try every currently-available source: schedule it, decrement its children’s in-degrees (queuing any that hit zero), recurse, then **undo** those changes to explore the next branch. Whenever the running order reaches `N` tasks, record a complete valid ordering. The set of all such orderings is independent of traversal order.',
    complexity: 'Time O(V! · E) in the worst case (factorial number of orderings), Space O(V + E)',
  },
  {
    id: 'reconstructing-sequence',
    patternId: 'topological-sort',
    title: 'Reconstructing a Sequence',
    difficulty: 'Hard',
    leetcodeUrl: 'https://leetcode.com/problems/sequence-reconstruction/',
    blurb: 'Decide whether an original sequence is the unique supersequence of the given subsequences.',
    prompt:
      'Given a sequence `originalSeq` and an array of `sequences`, determine whether `originalSeq` can be **uniquely reconstructed** — i.e. it is the only ordering of the numbers such that every array in `sequences` is a subsequence of it.',
    examples: [
      { input: 'originalSeq = [1, 2, 3, 4], sequences = [[1, 2], [2, 3], [3, 4]]', output: 'true', note: 'The pairs pin down exactly one order.' },
      { input: 'originalSeq = [1, 2, 3, 4], sequences = [[1, 2], [2, 3], [2, 4]]', output: 'false', note: 'After 2, both 3 and 4 are free → ambiguous.' },
      { input: 'originalSeq = [3, 1, 4, 2, 5], sequences = [[3, 1, 5], [1, 4, 2, 5]]', output: 'true' },
    ],
    functionName: 'sequenceReconstruction',
    argNames: ['originalSeq', 'sequences'],
    returnType: 'plain',
    solutionCode: `function sequenceReconstruction(originalSeq, sequences) {
  const graph = new Map();
  const inDegree = new Map();
  for (const num of originalSeq) {
    if (!graph.has(num)) graph.set(num, []);
    if (!inDegree.has(num)) inDegree.set(num, 0);
  }

  for (const seq of sequences) {
    for (let i = 0; i < seq.length; i++) {
      if (!graph.has(seq[i])) return false;
      if (i > 0) {
        const from = seq[i - 1], to = seq[i];
        graph.get(from).push(to);
        inDegree.set(to, inDegree.get(to) + 1);
      }
    }
  }

  const sources = [];
  for (const [node, deg] of inDegree) {
    if (deg === 0) sources.push(node);
  }

  const order = [];
  while (sources.length > 0) {
    if (sources.length > 1) return false;
    const v = sources.shift();
    order.push(v);
    for (const child of graph.get(v)) {
      inDegree.set(child, inDegree.get(child) - 1);
      if (inDegree.get(child) === 0) sources.push(child);
    }
  }

  if (order.length !== originalSeq.length) return false;
  for (let i = 0; i < order.length; i++) {
    if (order[i] !== originalSeq[i]) return false;
  }
  return true;
}`,
    testCases: [
      { input: { originalSeq: [1, 2, 3, 4], sequences: [[1, 2], [2, 3], [3, 4]] }, expected: true },
      { input: { originalSeq: [1, 2, 3, 4], sequences: [[1, 2], [2, 3], [2, 4]] }, expected: false },
      { input: { originalSeq: [3, 1, 4, 2, 5], sequences: [[3, 1, 5], [1, 4, 2, 5]] }, expected: true },
      { input: { originalSeq: [1, 2, 3], sequences: [[1, 2]] }, expected: false },
      { input: { originalSeq: [1], sequences: [[1]] }, expected: true },
    ],
    approach:
      'Build a directed graph from each sequence’s **consecutive pairs** and topologically sort with Kahn’s algorithm. The original sequence is the unique reconstruction only if, at **every** step, exactly one node has in-degree 0 — more than one means the next element is ambiguous, so return false. Finally the produced order must include all numbers and match `originalSeq` element-for-element (catching disconnected nodes and cycles).',
    complexity: 'Time O(V + E) over the numbers and sequence pairs, Space O(V + E)',
  },
  {
    id: 'minimum-height-trees',
    patternId: 'topological-sort',
    title: 'Minimum Height Trees',
    difficulty: 'Hard',
    leetcodeUrl: 'https://leetcode.com/problems/minimum-height-trees/',
    blurb: 'Find every root of an undirected tree that yields the minimum possible height.',
    prompt:
      'Given an undirected graph with `n` nodes (`0` to `n-1`) that forms a tree, any node can be chosen as the root. Return the list of **all roots** that produce a tree of minimum height (there are at most two).',
    examples: [
      { input: 'n = 5, edges = [[0, 1], [1, 2], [1, 3], [2, 4]]', output: '[1, 2]' },
      { input: 'n = 4, edges = [[0, 1], [0, 2], [2, 3]]', output: '[0, 2]' },
      { input: 'n = 4, edges = [[0, 1], [1, 2], [1, 3]]', output: '[1]' },
    ],
    functionName: 'findMinHeightTrees',
    argNames: ['n', 'edges'],
    solutionCode: `function findMinHeightTrees(n, edges) {
  if (n === 1) return [0];

  const graph = Array.from({ length: n }, () => new Set());
  for (const edge of edges) {
    const a = edge[0], b = edge[1];
    graph[a].add(b);
    graph[b].add(a);
  }

  let leaves = [];
  for (let i = 0; i < n; i++) {
    if (graph[i].size === 1) leaves.push(i);
  }

  let remaining = n;
  while (remaining > 2) {
    remaining -= leaves.length;
    const newLeaves = [];
    for (const leaf of leaves) {
      const neighbor = [...graph[leaf]][0];
      graph[neighbor].delete(leaf);
      if (graph[neighbor].size === 1) newLeaves.push(neighbor);
    }
    leaves = newLeaves;
  }

  return leaves.sort((a, b) => a - b);
}`,
    testCases: [
      { input: { n: 5, edges: [[0, 1], [1, 2], [1, 3], [2, 4]] }, expected: [1, 2] },
      { input: { n: 4, edges: [[0, 1], [0, 2], [2, 3]] }, expected: [0, 2] },
      { input: { n: 4, edges: [[0, 1], [1, 2], [1, 3]] }, expected: [1] },
      { input: { n: 1, edges: [] }, expected: [0] },
      { input: { n: 6, edges: [[0, 1], [0, 2], [0, 3], [3, 4], [4, 5]] }, expected: [3] },
    ],
    approach:
      'The roots of minimum-height trees are the **center(s)** of the tree, which lie at the middle of its longest path. Find them by **trimming leaves layer by layer**: build an adjacency set, collect all degree-1 nodes, remove them, and repeat with the newly exposed leaves. Stop when 2 or fewer nodes remain — those survivors are the centers (a tree’s diameter has either one or two central nodes). Sorting makes the output deterministic.',
    complexity: 'Time O(V + E) peeling each node once, Space O(V + E)',
  },
];
