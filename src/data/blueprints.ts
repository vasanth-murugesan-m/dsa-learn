/**
 * Per-pattern "Blueprint" content for the How Patterns Work page. The page pairs
 * each pattern (from `data/patterns`) with the intuition (`coreSecret`) and a
 * copy-pasteable code skeleton (`blueprint`). Recognition cues for the "Aha!"
 * lens are reused from the pattern's own `recognitionCues`.
 */
export interface Blueprint {
  /** The single idea that makes the pattern click. */
  coreSecret: string;
  /** A short caption shown above the code. */
  blueprintNote: string;
  /** A minimal, language-agnostic-ish JS skeleton. */
  blueprint: string;
}

export const blueprints: Record<string, Blueprint> = {
  'sliding-window': {
    coreSecret:
      "Instead of rebuilding every window from scratch, reuse the last one: add what enters on the right, subtract what leaves on the left. Work that looked like O(n·k) collapses to a single O(n) pass.",
    blueprintNote: 'Grow with the right edge, shrink from the left while the window breaks a rule.',
    blueprint: `let left = 0, best = 0, windowSum = 0;

for (let right = 0; right < arr.length; right++) {
  windowSum += arr[right];          // 1. expand: pull the right edge in
  while (/* window is invalid */) {
    windowSum -= arr[left];         // 2. contract: drop the left edge
    left++;
  }
  best = Math.max(best, right - left + 1); // 3. record the answer
}
return best;`,
  },
  'two-pointers': {
    coreSecret:
      'On sorted data the two ends tell you which way to move. Sum too big? Pull the right pointer in. Too small? Push the left pointer out. One linear sweep replaces a nested loop.',
    blueprintNote: 'Start at both ends; move the pointer that brings you closer to the target.',
    blueprint: `let left = 0, right = arr.length - 1;

while (left < right) {
  const sum = arr[left] + arr[right];
  if (sum === target) return [left, right];
  if (sum < target) left++;   // need a bigger value → move left up
  else right--;               // need a smaller value → move right down
}
return [-1, -1];`,
  },
  'fast-slow': {
    coreSecret:
      "Two runners on a loop must eventually meet. Move one twice as fast as the other: if they collide there's a cycle, and the collision point reveals the cycle's structure (midpoint, entry, length).",
    blueprintNote: 'Slow moves 1 step, fast moves 2. Meeting ⇒ cycle.',
    blueprint: `let slow = head, fast = head;

while (fast && fast.next) {
  slow = slow.next;        // tortoise: 1 step
  fast = fast.next.next;   // hare: 2 steps
  if (slow === fast) return true;   // they met → cycle exists
}
return false;              // fast ran off the end → no cycle`,
  },
  'merge-intervals': {
    coreSecret:
      'Once intervals are sorted by start, an overlap can only happen with the one you just kept. So a single sweep — comparing each interval to the previous — handles merging, inserting, and conflict-counting.',
    blueprintNote: 'Sort by start, then extend or append against the last kept interval.',
    blueprint: `intervals.sort((a, b) => a[0] - b[0]);   // sort by start
const merged = [intervals[0]];

for (let i = 1; i < intervals.length; i++) {
  const last = merged[merged.length - 1];
  if (intervals[i][0] <= last[1]) {      // overlap → extend
    last[1] = Math.max(last[1], intervals[i][1]);
  } else {
    merged.push(intervals[i]);           // gap → start a new one
  }
}
return merged;`,
  },
  'cyclic-sort': {
    coreSecret:
      "When values are 1..n, each number already knows its address: value v belongs at index v-1. Send everyone home in one pass, then whoever's sitting in the wrong seat is your missing or duplicate number.",
    blueprintNote: 'Swap each value to its home index; then scan for the mismatch.',
    blueprint: `let i = 0;
while (i < nums.length) {
  const home = nums[i] - 1;              // where nums[i] belongs
  if (nums[i] !== nums[home]) {
    [nums[i], nums[home]] = [nums[home], nums[i]]; // swap it home
  } else {
    i++;                                 // already correct → advance
  }
}
// now: first index where nums[i] !== i + 1 is the answer`,
  },
  'linkedlist-reversal': {
    coreSecret:
      'Reversing a list is just flipping each arrow to point backward. Carry three references — previous, current, and next — so you never lose the rest of the chain the moment you flip a pointer.',
    blueprintNote: 'Save next, flip current → prev, then slide both forward.',
    blueprint: `let prev = null, curr = head;

while (curr) {
  const next = curr.next;  // 1. save the rest of the list
  curr.next = prev;        // 2. flip the arrow backward
  prev = curr;             // 3. advance prev
  curr = next;             // 4. advance curr
}
return prev;               // prev is the new head`,
  },
  bfs: {
    coreSecret:
      "A queue visits a tree the way ripples spread on water: nearest-first, one level at a time. Snapshot the queue's size at the start of a level and you process exactly that level's nodes together.",
    blueprintNote: 'Drain the queue one whole level per outer iteration.',
    blueprint: `const queue = [root], result = [];

while (queue.length) {
  const count = queue.length;   // freeze this level's size
  const level = [];
  for (let i = 0; i < count; i++) {
    const node = queue.shift();
    level.push(node.val);
    if (node.left) queue.push(node.left);
    if (node.right) queue.push(node.right);
  }
  result.push(level);
}
return result;`,
  },
  'tree-dfs': {
    coreSecret:
      'Recursion is a path machine: it carries state down one root-to-leaf path, acts at the leaf, then rewinds and tries the sibling branch. Ideal for any "path from the root downward" question.',
    blueprintNote: 'Carry state down; decide at the leaf; recurse into both children.',
    blueprint: `function dfs(node, state) {
  if (!node) return;
  state = update(state, node.val);   // carry info down the path

  if (!node.left && !node.right) {
    record(state);                   // leaf → a path is complete
    return;
  }
  dfs(node.left, state);
  dfs(node.right, state);
}
dfs(root, initialState);`,
  },
  'two-heaps': {
    coreSecret:
      'Keep the smaller half of the numbers in a max-heap and the larger half in a min-heap. The two heap tops sit right at the middle, so the median is always a single peek away.',
    blueprintNote: 'Add, then rebalance so the two halves differ by at most one.',
    blueprint: `const small = new MaxHeap();   // lower half (top = its max)
const large = new MinHeap();   // upper half (top = its min)

function add(num) {
  if (small.isEmpty() || num <= small.peek()) small.push(num);
  else large.push(num);
  // rebalance sizes
  if (small.size() > large.size() + 1) large.push(small.pop());
  else if (large.size() > small.size()) small.push(large.pop());
}
function median() {
  if (small.size() > large.size()) return small.peek();
  return (small.peek() + large.peek()) / 2;
}`,
  },
  subsets: {
    coreSecret:
      'Every new element doubles the answer set: take every subset you already have, clone it, and add the new element to the copy. The whole power set falls out with no recursion.',
    blueprintNote: 'For each item, clone all existing subsets and append the item.',
    blueprint: `const subsets = [[]];

for (const num of nums) {
  const n = subsets.length;
  for (let i = 0; i < n; i++) {
    subsets.push([...subsets[i], num]); // clone + add
  }
}
return subsets;`,
  },
  'binary-search': {
    coreSecret:
      'If the search space is monotonic, the midpoint tells you which half to throw away. Halving each step turns a million items into about twenty comparisons. The art is spotting the hidden monotonic predicate.',
    blueprintNote: 'Compare the midpoint, then discard the half that cannot hold the answer.',
    blueprint: `let lo = 0, hi = arr.length - 1;

while (lo <= hi) {
  const mid = lo + ((hi - lo) >> 1);  // midpoint, overflow-safe
  if (arr[mid] === target) return mid;
  if (arr[mid] < target) lo = mid + 1; // answer is in the right half
  else hi = mid - 1;                   // answer is in the left half
}
return -1;`,
  },
  'bitwise-xor': {
    coreSecret:
      'XOR is a self-cancelling toggle: a ^ a = 0 and a ^ 0 = a. XOR every element together and the duplicate pairs vanish, leaving the odd-one-out behind — using zero extra memory.',
    blueprintNote: 'Fold the whole array with XOR; pairs erase themselves.',
    blueprint: `let acc = 0;

for (const num of nums) {
  acc ^= num;   // identical values cancel to 0
}
return acc;     // the unpaired number survives`,
  },
  'top-k-elements': {
    coreSecret:
      "You don't need everything sorted — only the best K. A min-heap of size K guards the gate: let each element in, evict the smallest whenever the heap overflows, and the survivors are your top K.",
    blueprintNote: 'Keep a heap of size K; pop the weakest each time it grows past K.',
    blueprint: `const minHeap = new MinHeap();   // top = current weakest survivor

for (const num of nums) {
  minHeap.push(num);
  if (minHeap.size() > k) {
    minHeap.pop();    // drop the smallest → keep the K largest
  }
}
return minHeap.toArray();`,
  },
  'k-way-merge': {
    coreSecret:
      'To merge K sorted lists you only ever need to compare their current heads. A min-heap holding one head per list always hands you the global smallest next — advance that list and repeat.',
    blueprintNote: "Seed the heap with every list's head; pop smallest, push its successor.",
    blueprint: `const heap = new MinHeap((a, b) => a.val - b.val);
for (const list of lists) if (list) heap.push(list); // seed heads

const dummy = new ListNode(0);
let tail = dummy;
while (!heap.isEmpty()) {
  const node = heap.pop();        // smallest across all lists
  tail.next = node;
  tail = node;
  if (node.next) heap.push(node.next); // refill from that list
}
return dummy.next;`,
  },
  knapsack: {
    coreSecret:
      'Each item is a take-it-or-leave-it choice under a capacity budget. Cache the answer to every "best value for capacity c" sub-problem and the exponential tree of choices flattens into a polynomial table sweep.',
    blueprintNote: 'Sweep capacity downward so each item is used at most once.',
    blueprint: `const dp = new Array(capacity + 1).fill(0);

for (let i = 0; i < weights.length; i++) {
  for (let c = capacity; c >= weights[i]; c--) { // downward = 0/1
    dp[c] = Math.max(dp[c], profit[i] + dp[c - weights[i]]);
  }
}
return dp[capacity];`,
  },
  'topological-sort': {
    coreSecret:
      "A task is ready only when it has no unfinished prerequisites — an in-degree of 0. Repeatedly emit every ready task and relax its dependents. If some tasks never become ready, you've found a cycle.",
    blueprintNote: "Kahn's BFS: start from in-degree-0 nodes, peel layer by layer.",
    blueprint: `const inDegree = new Array(n).fill(0);
const graph = Array.from({ length: n }, () => []);
for (const [u, v] of edges) { graph[u].push(v); inDegree[v]++; }

const queue = [];
for (let i = 0; i < n; i++) if (inDegree[i] === 0) queue.push(i);

const order = [];
while (queue.length) {
  const node = queue.shift();
  order.push(node);
  for (const next of graph[node]) {
    if (--inDegree[next] === 0) queue.push(next); // now ready
  }
}
return order.length === n ? order : []; // shorter ⇒ cycle`,
  },
};
