import type { Problem } from '@/types';

export const kWayMergeProblems: Problem[] = [
  {
    id: 'merge-k-sorted-lists',
    patternId: 'k-way-merge',
    title: 'Merge K Sorted Lists',
    difficulty: 'Hard',
    leetcodeUrl: 'https://leetcode.com/problems/merge-k-sorted-lists/',
    blurb: 'Merge K sorted linked lists into one sorted list using a min-heap.',
    prompt:
      'You are given an array of `k` **sorted** linked lists, each in ascending order. Merge them into one sorted linked list and return its head.\n\nPush the head of every list into a **min-heap**, then repeatedly pop the smallest node, append it to the result, and push that node’s `next` so the heap always holds at most one candidate per list.\n\nEach `ListNode` has a numeric `val` and a `next` pointer (`new ListNode(val)`).',
    examples: [
      { input: 'lists = [[1,4,5],[1,3,4],[2,6]]', output: '[1,1,2,3,4,4,5,6]' },
      { input: 'lists = []', output: '[]' },
      { input: 'lists = [[]]', output: '[]' },
    ],
    functionName: 'mergeKLists',
    argNames: ['lists'],
    argTypes: { lists: 'listArray' },
    returnType: 'list',
    solutionCode: `// class ListNode { constructor(val){ this.val = val; this.next = null; } }
// JS has no built-in heap, so we include a tiny MinHeap keyed by a comparator.
class MinHeap {
  constructor(compare) { this.data = []; this.compare = compare; }
  get size() { return this.data.length; }
  push(item) {
    const a = this.data;
    a.push(item);
    let i = a.length - 1;
    while (i > 0) {
      const parent = (i - 1) >> 1;
      if (this.compare(a[i], a[parent]) >= 0) break;
      [a[i], a[parent]] = [a[parent], a[i]];
      i = parent;
    }
  }
  pop() {
    const a = this.data;
    const top = a[0];
    const last = a.pop();
    if (a.length) {
      a[0] = last;
      let i = 0;
      const n = a.length;
      while (true) {
        let smallest = i;
        const l = 2 * i + 1, r = 2 * i + 2;
        if (l < n && this.compare(a[l], a[smallest]) < 0) smallest = l;
        if (r < n && this.compare(a[r], a[smallest]) < 0) smallest = r;
        if (smallest === i) break;
        [a[i], a[smallest]] = [a[smallest], a[i]];
        i = smallest;
      }
    }
    return top;
  }
}

function mergeKLists(lists) {
  const heap = new MinHeap((x, y) => x.val - y.val);
  for (const node of lists) {
    if (node) heap.push(node);
  }
  const dummy = new ListNode(0);
  let tail = dummy;
  while (heap.size) {
    const node = heap.pop();
    tail.next = node;
    tail = node;
    if (node.next) heap.push(node.next);
  }
  return dummy.next;
}`,
    testCases: [
      { input: { lists: [[1, 4, 5], [1, 3, 4], [2, 6]] }, expected: [1, 1, 2, 3, 4, 4, 5, 6] },
      { input: { lists: [] }, expected: [] },
      { input: { lists: [[]] }, expected: [] },
      { input: { lists: [[1, 2, 3], [4, 5, 6]] }, expected: [1, 2, 3, 4, 5, 6] },
      { input: { lists: [[5], [1], [3]] }, expected: [1, 3, 5] },
    ],
    approach:
      'Seed a **min-heap** with the head of each non-empty list. Each iteration pops the global minimum, links it onto the result tail, and pushes the popped node’s `next` so the heap never exceeds `k` entries. A dummy head simplifies appending. This beats merging lists pairwise by keeping every comparison `O(log k)`.',
    complexity: 'Time O(N log k) where N is the total number of nodes, Space O(k)',
  },
  {
    id: 'kth-smallest-m-lists',
    patternId: 'k-way-merge',
    title: 'Kth Smallest Number in M Sorted Lists',
    difficulty: 'Medium',
    blurb: 'Find the Kth smallest element across M sorted arrays with a min-heap.',
    prompt:
      'Given `m` sorted arrays, find the **Kth smallest** number among all of them.\n\nPush the first element of every list into a **min-heap** tagged with its list and position, then pop `k` times; each pop advances that list by one. The value of the Kth pop is the answer.',
    examples: [
      { input: 'lists = [[2,6,8],[3,6,7],[1,3,4]], k = 5', output: '4' },
      { input: 'lists = [[5,8,9],[1,7]], k = 3', output: '7' },
    ],
    functionName: 'findKthSmallest',
    argNames: ['lists', 'k'],
    solutionCode: `// JS has no built-in heap; this MinHeap orders entries by their stored value.
class MinHeap {
  constructor(compare) { this.data = []; this.compare = compare; }
  get size() { return this.data.length; }
  push(item) {
    const a = this.data;
    a.push(item);
    let i = a.length - 1;
    while (i > 0) {
      const parent = (i - 1) >> 1;
      if (this.compare(a[i], a[parent]) >= 0) break;
      [a[i], a[parent]] = [a[parent], a[i]];
      i = parent;
    }
  }
  pop() {
    const a = this.data;
    const top = a[0];
    const last = a.pop();
    if (a.length) {
      a[0] = last;
      let i = 0;
      const n = a.length;
      while (true) {
        let smallest = i;
        const l = 2 * i + 1, r = 2 * i + 2;
        if (l < n && this.compare(a[l], a[smallest]) < 0) smallest = l;
        if (r < n && this.compare(a[r], a[smallest]) < 0) smallest = r;
        if (smallest === i) break;
        [a[i], a[smallest]] = [a[smallest], a[i]];
        i = smallest;
      }
    }
    return top;
  }
}

function findKthSmallest(lists, k) {
  const heap = new MinHeap((x, y) => x.val - y.val);
  for (let i = 0; i < lists.length; i++) {
    if (lists[i].length) heap.push({ val: lists[i][0], list: i, idx: 0 });
  }
  let number = 0;
  for (let count = 0; count < k && heap.size; count++) {
    const top = heap.pop();
    number = top.val;
    const nextIdx = top.idx + 1;
    if (nextIdx < lists[top.list].length) {
      heap.push({ val: lists[top.list][nextIdx], list: top.list, idx: nextIdx });
    }
  }
  return number;
}`,
    testCases: [
      { input: { lists: [[2, 6, 8], [3, 6, 7], [1, 3, 4]], k: 5 }, expected: 4 },
      { input: { lists: [[5, 8, 9], [1, 7]], k: 3 }, expected: 7 },
      { input: { lists: [[1, 2, 3]], k: 2 }, expected: 2 },
      { input: { lists: [[1], [2], [3]], k: 2 }, expected: 2 },
      { input: { lists: [[10, 20], [15, 25]], k: 4 }, expected: 25 },
    ],
    approach:
      'Push each list’s first element into a **min-heap**, storing `{ val, list, idx }` so you know where to resume. Pop `k` times; after each pop, push the next element from the **same** list. Since the heap surfaces the smallest remaining value each step, the value popped on the Kth iteration is the Kth smallest overall.',
    complexity: 'Time O(k log m), Space O(m)',
  },
  {
    id: 'kth-smallest-sorted-matrix',
    patternId: 'k-way-merge',
    title: 'Kth Smallest Element in a Sorted Matrix',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/kth-smallest-element-in-a-sorted-matrix/',
    blurb: 'Each row is sorted — treat rows as K lists and merge to the Kth element.',
    prompt:
      'Given an `n x n` matrix where **each row and each column** is sorted in ascending order, find the **Kth smallest** element (by overall order, not the Kth distinct element).\n\nTreat each row as a sorted list and run a K-way merge: a **min-heap** seeded with the first element of each row, popping `k` times while advancing within the popped element’s row.',
    examples: [
      { input: 'matrix = [[1,5,9],[10,11,13],[12,13,15]], k = 8', output: '13' },
      { input: 'matrix = [[-5]], k = 1', output: '-5' },
    ],
    functionName: 'kthSmallest',
    argNames: ['matrix', 'k'],
    solutionCode: `// JS has no built-in heap; this MinHeap orders entries by their stored value.
class MinHeap {
  constructor(compare) { this.data = []; this.compare = compare; }
  get size() { return this.data.length; }
  push(item) {
    const a = this.data;
    a.push(item);
    let i = a.length - 1;
    while (i > 0) {
      const parent = (i - 1) >> 1;
      if (this.compare(a[i], a[parent]) >= 0) break;
      [a[i], a[parent]] = [a[parent], a[i]];
      i = parent;
    }
  }
  pop() {
    const a = this.data;
    const top = a[0];
    const last = a.pop();
    if (a.length) {
      a[0] = last;
      let i = 0;
      const n = a.length;
      while (true) {
        let smallest = i;
        const l = 2 * i + 1, r = 2 * i + 2;
        if (l < n && this.compare(a[l], a[smallest]) < 0) smallest = l;
        if (r < n && this.compare(a[r], a[smallest]) < 0) smallest = r;
        if (smallest === i) break;
        [a[i], a[smallest]] = [a[smallest], a[i]];
        i = smallest;
      }
    }
    return top;
  }
}

function kthSmallest(matrix, k) {
  const n = matrix.length;
  const heap = new MinHeap((x, y) => x.val - y.val);
  // seed with the first element of each of the first min(n, k) rows
  for (let r = 0; r < Math.min(n, k); r++) {
    heap.push({ val: matrix[r][0], row: r, col: 0 });
  }
  let result = 0;
  for (let count = 0; count < k; count++) {
    const top = heap.pop();
    result = top.val;
    if (top.col + 1 < n) {
      heap.push({ val: matrix[top.row][top.col + 1], row: top.row, col: top.col + 1 });
    }
  }
  return result;
}`,
    testCases: [
      { input: { matrix: [[1, 5, 9], [10, 11, 13], [12, 13, 15]], k: 8 }, expected: 13 },
      { input: { matrix: [[-5]], k: 1 }, expected: -5 },
      { input: { matrix: [[1, 2], [3, 4]], k: 3 }, expected: 3 },
      { input: { matrix: [[1, 3, 5], [6, 7, 12], [11, 14, 14]], k: 6 }, expected: 11 },
      { input: { matrix: [[1, 2], [1, 3]], k: 2 }, expected: 1 },
    ],
    approach:
      'Each row is already sorted, so this is a K-way merge over the rows. Seed the **min-heap** with the first cell of each row (only the first `k` rows can matter), then pop `k` times, each time pushing the next cell in the popped element’s row. The Kth value popped is the answer.',
    complexity: 'Time O(k log n), Space O(n)',
  },
  {
    id: 'smallest-number-range',
    patternId: 'k-way-merge',
    title: 'Smallest Number Range',
    difficulty: 'Hard',
    leetcodeUrl: 'https://leetcode.com/problems/smallest-range-covering-elements-from-k-lists/',
    blurb: 'Find the smallest range that includes at least one number from each of K lists.',
    prompt:
      'Given `k` sorted lists of integers, find the **smallest range** `[start, end]` that contains at least one number from **every** list. A range `[a, b]` is smaller than `[c, d]` if `b - a < d - c`, or if they are equal and `a < c`.\n\nKeep a **min-heap** holding one element from each list; the current window spans the heap’s minimum to the running **maximum**. Repeatedly pop the minimum and push its list’s next element, shrinking the range as you go.',
    examples: [
      { input: 'lists = [[4,10,15,24,26],[0,9,12,20],[5,18,22,30]]', output: '[20,24]' },
      { input: 'lists = [[1,2,3],[1,2,3],[1,2,3]]', output: '[1,1]' },
    ],
    functionName: 'smallestRange',
    argNames: ['lists'],
    solutionCode: `// JS has no built-in heap; this MinHeap orders entries by their stored value.
class MinHeap {
  constructor(compare) { this.data = []; this.compare = compare; }
  get size() { return this.data.length; }
  push(item) {
    const a = this.data;
    a.push(item);
    let i = a.length - 1;
    while (i > 0) {
      const parent = (i - 1) >> 1;
      if (this.compare(a[i], a[parent]) >= 0) break;
      [a[i], a[parent]] = [a[parent], a[i]];
      i = parent;
    }
  }
  pop() {
    const a = this.data;
    const top = a[0];
    const last = a.pop();
    if (a.length) {
      a[0] = last;
      let i = 0;
      const n = a.length;
      while (true) {
        let smallest = i;
        const l = 2 * i + 1, r = 2 * i + 2;
        if (l < n && this.compare(a[l], a[smallest]) < 0) smallest = l;
        if (r < n && this.compare(a[r], a[smallest]) < 0) smallest = r;
        if (smallest === i) break;
        [a[i], a[smallest]] = [a[smallest], a[i]];
        i = smallest;
      }
    }
    return top;
  }
}

function smallestRange(lists) {
  const heap = new MinHeap((x, y) => x.val - y.val);
  let currentMax = -Infinity;
  for (let i = 0; i < lists.length; i++) {
    heap.push({ val: lists[i][0], list: i, idx: 0 });
    currentMax = Math.max(currentMax, lists[i][0]);
  }
  let rangeStart = -Infinity, rangeEnd = Infinity;
  // heap holds exactly one element per list, so its size drops below k
  // only when some list is exhausted — at which point we must stop.
  while (heap.size === lists.length) {
    const top = heap.pop();
    if (currentMax - top.val < rangeEnd - rangeStart) {
      rangeStart = top.val;
      rangeEnd = currentMax;
    }
    const nextIdx = top.idx + 1;
    if (nextIdx < lists[top.list].length) {
      const nextVal = lists[top.list][nextIdx];
      heap.push({ val: nextVal, list: top.list, idx: nextIdx });
      currentMax = Math.max(currentMax, nextVal);
    }
  }
  return [rangeStart, rangeEnd];
}`,
    testCases: [
      { input: { lists: [[4, 10, 15, 24, 26], [0, 9, 12, 20], [5, 18, 22, 30]] }, expected: [20, 24] },
      { input: { lists: [[1, 2, 3], [1, 2, 3], [1, 2, 3]] }, expected: [1, 1] },
      { input: { lists: [[1], [2], [3]] }, expected: [1, 3] },
      { input: { lists: [[10, 10], [10, 10]] }, expected: [10, 10] },
      { input: { lists: [[1, 9], [4, 12], [7, 10, 16]] }, expected: [9, 12] },
    ],
    approach:
      'Maintain a **min-heap** containing one element from each list plus a running `currentMax`. The candidate range is `[heap minimum, currentMax]`, which by construction covers every list. Pop the minimum (it constrains the range least if advanced), record the range if smaller, then push its list’s next value and update `currentMax`. Stop the moment any list runs out, since the range can no longer cover all `k`.',
    complexity: 'Time O(N log k) where N is the total number of elements, Space O(k)',
  },
  {
    id: 'merge-k-sorted-arrays',
    patternId: 'k-way-merge',
    title: 'Merge K Sorted Arrays',
    difficulty: 'Medium',
    blurb: 'Combine k individually-sorted arrays into a single fully sorted array.',
    prompt:
      'Given a list of `K` sorted arrays, merge them into one sorted array and return it.',
    examples: [
      {
        input: 'arrays = [[1, 4, 5], [1, 3, 4], [2, 6]]',
        output: '[1, 1, 2, 3, 4, 4, 5, 6]',
      },
      {
        input: 'arrays = [[5, 8, 9], [1, 7]]',
        output: '[1, 5, 7, 8, 9]',
      },
    ],
    functionName: 'mergeKSortedArrays',
    argNames: ['arrays'],
    solutionCode: `function mergeKSortedArrays(arrays) {
  class MinHeap {
    constructor() { this.data = []; }
    size() { return this.data.length; }
    push(val) {
      this.data.push(val);
      let i = this.data.length - 1;
      while (i > 0) {
        const parent = (i - 1) >> 1;
        if (this.data[parent][0] <= this.data[i][0]) break;
        [this.data[parent], this.data[i]] = [this.data[i], this.data[parent]];
        i = parent;
      }
    }
    pop() {
      const top = this.data[0];
      const last = this.data.pop();
      if (this.data.length > 0) {
        this.data[0] = last;
        let i = 0;
        const n = this.data.length;
        while (true) {
          let smallest = i;
          const l = 2 * i + 1, r = 2 * i + 2;
          if (l < n && this.data[l][0] < this.data[smallest][0]) smallest = l;
          if (r < n && this.data[r][0] < this.data[smallest][0]) smallest = r;
          if (smallest === i) break;
          [this.data[smallest], this.data[i]] = [this.data[i], this.data[smallest]];
          i = smallest;
        }
      }
      return top;
    }
  }

  const heap = new MinHeap();
  for (let a = 0; a < arrays.length; a++) {
    if (arrays[a].length > 0) {
      heap.push([arrays[a][0], a, 0]);
    }
  }
  const result = [];
  while (heap.size() > 0) {
    const [val, a, idx] = heap.pop();
    result.push(val);
    if (idx + 1 < arrays[a].length) {
      heap.push([arrays[a][idx + 1], a, idx + 1]);
    }
  }
  return result;
}`,
    testCases: [
      { input: { arrays: [[1, 4, 5], [1, 3, 4], [2, 6]] }, expected: [1, 1, 2, 3, 4, 4, 5, 6] },
      { input: { arrays: [[5, 8, 9], [1, 7]] }, expected: [1, 5, 7, 8, 9] },
      { input: { arrays: [[2, 6, 8], [3, 6, 7], [1, 3, 4]] }, expected: [1, 2, 3, 3, 4, 6, 6, 7, 8] },
      { input: { arrays: [[], [1, 2], []] }, expected: [1, 2] },
      { input: { arrays: [[1]] }, expected: [1] },
    ],
    approach:
      'Seed a **min-heap** with the first element of every non-empty array, tagging each entry with which array it came from and its index there. Repeatedly pop the global minimum, append it to the output, and push the next element from that same array. Because every array is already sorted, the heap (holding at most `k` entries — one frontier per array) always exposes the next smallest unmerged value, producing a fully sorted result.',
    complexity: 'Time O(N log k) for N total elements across k arrays, Space O(k) for the heap',
  },
  {
    id: 'median-two-sorted-arrays',
    patternId: 'k-way-merge',
    title: 'Median of Two Sorted Arrays',
    difficulty: 'Hard',
    leetcodeUrl: 'https://leetcode.com/problems/median-of-two-sorted-arrays/',
    blurb: 'Find the median of the combined order statistics of two sorted arrays.',
    prompt:
      'Given two sorted arrays `nums1` and `nums2`, find the **median** of all their numbers combined. If the total count is odd the median is the middle element; if even it is the average of the two middle elements.',
    examples: [
      {
        input: 'nums1 = [1, 3], nums2 = [2]',
        output: '2',
        note: 'Merged = [1, 2, 3]; the middle element is 2.',
      },
      {
        input: 'nums1 = [1, 2], nums2 = [3, 4]',
        output: '2.5',
        note: 'Merged = [1, 2, 3, 4]; median = (2 + 3) / 2 = 2.5.',
      },
    ],
    functionName: 'findMedianSortedArrays',
    argNames: ['nums1', 'nums2'],
    solutionCode: `function findMedianSortedArrays(nums1, nums2) {
  const total = nums1.length + nums2.length;
  const merged = [];
  let i = 0, j = 0;
  while (i < nums1.length || j < nums2.length) {
    if (j >= nums2.length || (i < nums1.length && nums1[i] <= nums2[j])) {
      merged.push(nums1[i++]);
    } else {
      merged.push(nums2[j++]);
    }
  }
  const mid = Math.floor(total / 2);
  if (total % 2 === 1) return merged[mid];
  return (merged[mid - 1] + merged[mid]) / 2;
}`,
    testCases: [
      { input: { nums1: [1, 3], nums2: [2] }, expected: 2 },
      { input: { nums1: [1, 2], nums2: [3, 4] }, expected: 2.5 },
      { input: { nums1: [], nums2: [1] }, expected: 1 },
      { input: { nums1: [1, 2, 3, 4, 5], nums2: [6, 7, 8] }, expected: 4.5 },
      { input: { nums1: [5], nums2: [2, 4, 6, 8] }, expected: 5 },
    ],
    approach:
      'The median depends only on the elements up to the middle of the merged sequence, so merge the two sorted arrays with the classic **two-pointer technique**, always taking the smaller current head. Once the merge is complete (or has passed the midpoint), index directly into the merged array: for an odd total return the middle element, and for an even total average the two central elements. A heap-free two-way merge is the simplest faithful realization of the K-way merge idea for two lists.',
    complexity: 'Time O(m + n) to merge, Space O(m + n) for the merged array',
  },
  {
    id: 'k-pairs-largest-sums',
    patternId: 'k-way-merge',
    title: "'K' Pairs with Largest Sums",
    difficulty: 'Hard',
    leetcodeUrl: 'https://leetcode.com/problems/find-k-pairs-with-smallest-sums/',
    blurb: 'Pick k pairs (one number from each array) whose sums are the largest.',
    prompt:
      'Given two arrays `nums1` and `nums2` sorted in **descending** order and a number `k`, find the `k` pairs — each with one number from each array — that have the **largest sums**. Return the list of `[a, b]` pairs (in any order).',
    examples: [
      {
        input: 'nums1 = [9, 8, 2], nums2 = [6, 3, 1], k = 3',
        output: '[[9, 6], [8, 6], [9, 3]]',
        note: 'Sums 15, 14, 12 are the three largest.',
      },
      {
        input: 'nums1 = [5, 2, 1], nums2 = [2, -1], k = 3',
        output: '[[5, 2], [5, -1], [2, 2]]',
        note: 'Sums 7, 4, 4 are the three largest.',
      },
    ],
    functionName: 'findKLargestPairs',
    argNames: ['nums1', 'nums2', 'k'],
    unordered: true,
    solutionCode: `function findKLargestPairs(nums1, nums2, k) {
  class MinHeap {
    constructor() { this.data = []; }
    size() { return this.data.length; }
    peek() { return this.data[0]; }
    push(val) {
      this.data.push(val);
      let i = this.data.length - 1;
      while (i > 0) {
        const parent = (i - 1) >> 1;
        if (this.data[parent][0] <= this.data[i][0]) break;
        [this.data[parent], this.data[i]] = [this.data[i], this.data[parent]];
        i = parent;
      }
    }
    pop() {
      const top = this.data[0];
      const last = this.data.pop();
      if (this.data.length > 0) {
        this.data[0] = last;
        let i = 0;
        const n = this.data.length;
        while (true) {
          let smallest = i;
          const l = 2 * i + 1, r = 2 * i + 2;
          if (l < n && this.data[l][0] < this.data[smallest][0]) smallest = l;
          if (r < n && this.data[r][0] < this.data[smallest][0]) smallest = r;
          if (smallest === i) break;
          [this.data[smallest], this.data[i]] = [this.data[i], this.data[smallest]];
          i = smallest;
        }
      }
      return top;
    }
  }

  const heap = new MinHeap();
  const n1 = Math.min(k, nums1.length);
  const n2 = Math.min(k, nums2.length);
  for (let i = 0; i < n1; i++) {
    for (let j = 0; j < n2; j++) {
      const sum = nums1[i] + nums2[j];
      if (heap.size() < k) {
        heap.push([sum, nums1[i], nums2[j]]);
      } else if (sum > heap.peek()[0]) {
        heap.pop();
        heap.push([sum, nums1[i], nums2[j]]);
      } else {
        break;
      }
    }
  }
  const result = [];
  while (heap.size() > 0) {
    const popped = heap.pop();
    result.push([popped[1], popped[2]]);
  }
  return result;
}`,
    testCases: [
      { input: { nums1: [9, 8, 2], nums2: [6, 3, 1], k: 3 }, expected: [[9, 3], [9, 6], [8, 6]] },
      { input: { nums1: [5, 2, 1], nums2: [2, -1], k: 3 }, expected: [[5, 2], [5, -1], [2, 2]] },
      { input: { nums1: [4, 2, 1], nums2: [5, 1], k: 2 }, expected: [[4, 5], [2, 5]] },
      { input: { nums1: [1, 1], nums2: [1], k: 1 }, expected: [[1, 1]] },
      { input: { nums1: [10, 5], nums2: [8, 3], k: 4 }, expected: [[10, 8], [10, 3], [5, 8], [5, 3]] },
    ],
    approach:
      'Keep a **min-heap of the `k` best pairs found so far**, keyed by pair sum, so the weakest survivor sits at the root. Iterate the (at most `k`) leading numbers of each array; for every combination, either fill the heap until it holds `k` pairs or, when a new sum beats the current minimum, evict the root and insert the better pair. Because both arrays are sorted descending, once a sum drops below the heap’s minimum you can **break** the inner loop early — every later pair in that row is smaller still. The heap’s contents are the answer.',
    complexity: 'Time O(k² log k) in the worst case, Space O(k) for the heap',
  },
  {
    id: 'kth-smallest-number',
    patternId: 'k-way-merge',
    title: 'Kth Smallest Number',
    difficulty: 'Medium',
    blurb: 'Find the kth smallest value in an unsorted array using a bounded heap.',
    prompt:
      'Given an unsorted array of numbers `nums` and an integer `k`, find the `Kth` smallest number in it. Duplicate values count toward the rank (so the 3rd and 4th smallest can be equal).',
    examples: [
      {
        input: 'nums = [1, 5, 12, 2, 11, 5], k = 3',
        output: '5',
        note: 'Sorted = [1, 2, 5, 5, 11, 12]; the 3rd smallest is 5.',
      },
      {
        input: 'nums = [5, 12, 11, -1, 12], k = 3',
        output: '11',
      },
    ],
    functionName: 'findKthSmallestNumber',
    argNames: ['nums', 'k'],
    solutionCode: `function findKthSmallestNumber(nums, k) {
  class MaxHeap {
    constructor() { this.data = []; }
    size() { return this.data.length; }
    peek() { return this.data[0]; }
    push(val) {
      this.data.push(val);
      let i = this.data.length - 1;
      while (i > 0) {
        const parent = (i - 1) >> 1;
        if (this.data[parent] >= this.data[i]) break;
        [this.data[parent], this.data[i]] = [this.data[i], this.data[parent]];
        i = parent;
      }
    }
    pop() {
      const top = this.data[0];
      const last = this.data.pop();
      if (this.data.length > 0) {
        this.data[0] = last;
        let i = 0;
        const n = this.data.length;
        while (true) {
          let largest = i;
          const l = 2 * i + 1, r = 2 * i + 2;
          if (l < n && this.data[l] > this.data[largest]) largest = l;
          if (r < n && this.data[r] > this.data[largest]) largest = r;
          if (largest === i) break;
          [this.data[largest], this.data[i]] = [this.data[i], this.data[largest]];
          i = largest;
        }
      }
      return top;
    }
  }

  const heap = new MaxHeap();
  for (const num of nums) {
    heap.push(num);
    if (heap.size() > k) heap.pop();
  }
  return heap.peek();
}`,
    testCases: [
      { input: { nums: [1, 5, 12, 2, 11, 5], k: 3 }, expected: 5 },
      { input: { nums: [1, 5, 12, 2, 11, 5], k: 4 }, expected: 5 },
      { input: { nums: [5, 12, 11, -1, 12], k: 3 }, expected: 11 },
      { input: { nums: [7, 10, 4, 3, 20, 15], k: 3 }, expected: 7 },
      { input: { nums: [2, 1], k: 2 }, expected: 2 },
    ],
    approach:
      'Maintain a **max-heap capped at size `k`**. Push every number; whenever the heap exceeds `k` elements, pop the maximum. This always discards the current largest, so the heap retains the `k` smallest numbers seen so far, and its root — the largest of those `k` — is exactly the `Kth` smallest of the whole array. One pass with O(log k) work per element keeps memory at O(k) regardless of input size.',
    complexity: 'Time O(n log k), Space O(k)',
  },
];
