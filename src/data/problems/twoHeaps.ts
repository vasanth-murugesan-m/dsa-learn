import type { Problem } from '@/types';

export const twoHeapsProblems: Problem[] = [
  {
    id: 'find-median-stream',
    patternId: 'two-heaps',
    title: 'Find the Median of a Number Stream',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/find-median-from-data-stream/',
    blurb: 'Balance a max-heap of the smaller half against a min-heap of the larger half to read the median in O(1).',
    prompt:
      'Numbers arrive one at a time in the array `nums`. After **each** number is added, report the median of every value seen so far. Return the array of running medians (its length equals `nums.length`).\n\nKeep a **max-heap** for the smaller half of the values and a **min-heap** for the larger half. By rebalancing after every insert so the heaps differ in size by at most one, the median is either the max-heap top (odd count) or the average of both tops (even count).',
    examples: [
      { input: 'nums = [3,1,5]', output: '[3, 2, 3]', note: 'after 3 → 3; after 1 → (1+3)/2; after 5 → 3' },
      { input: 'nums = [1,2,3,4]', output: '[1, 1.5, 2, 2.5]', note: 'median recomputed after each insert' },
    ],
    functionName: 'findRunningMedian',
    argNames: ['nums'],
    solutionCode: `// Minimal binary heap. Pass (a, b) => a - b for a min-heap,
// or (a, b) => b - a for a max-heap.
class Heap {
  constructor(compare) { this.data = []; this.compare = compare; }
  size() { return this.data.length; }
  peek() { return this.data[0]; }
  push(val) {
    this.data.push(val);
    let i = this.data.length - 1;
    while (i > 0) {
      const parent = (i - 1) >> 1;
      if (this.compare(this.data[i], this.data[parent]) >= 0) break;
      [this.data[i], this.data[parent]] = [this.data[parent], this.data[i]];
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
        if (l < n && this.compare(this.data[l], this.data[smallest]) < 0) smallest = l;
        if (r < n && this.compare(this.data[r], this.data[smallest]) < 0) smallest = r;
        if (smallest === i) break;
        [this.data[i], this.data[smallest]] = [this.data[smallest], this.data[i]];
        i = smallest;
      }
    }
    return top;
  }
}

class MedianFinder {
  constructor() {
    this.maxHeap = new Heap((a, b) => b - a); // smaller half
    this.minHeap = new Heap((a, b) => a - b); // larger half
  }
  insertNum(num) {
    if (this.maxHeap.size() === 0 || num <= this.maxHeap.peek()) {
      this.maxHeap.push(num);
    } else {
      this.minHeap.push(num);
    }
    // Rebalance so sizes differ by at most one, maxHeap >= minHeap.
    if (this.maxHeap.size() > this.minHeap.size() + 1) {
      this.minHeap.push(this.maxHeap.pop());
    } else if (this.minHeap.size() > this.maxHeap.size()) {
      this.maxHeap.push(this.minHeap.pop());
    }
  }
  findMedian() {
    if (this.maxHeap.size() === this.minHeap.size()) {
      return (this.maxHeap.peek() + this.minHeap.peek()) / 2;
    }
    return this.maxHeap.peek();
  }
}

function findRunningMedian(nums) {
  const mf = new MedianFinder();
  const result = [];
  for (const num of nums) {
    mf.insertNum(num);
    result.push(mf.findMedian());
  }
  return result;
}`,
    testCases: [
      { input: { nums: [3, 1, 5] }, expected: [3, 2, 3] },
      { input: { nums: [1, 2, 3, 4] }, expected: [1, 1.5, 2, 2.5] },
      { input: { nums: [5, 15, 1, 3] }, expected: [5, 10, 5, 4] },
      { input: { nums: [2, 2, 2] }, expected: [2, 2, 2] },
      { input: { nums: [-1, -2, -3, -4, -5] }, expected: [-1, -1.5, -2, -2.5, -3] },
    ],
    approach:
      'Split the numbers into two halves: a **max-heap** holding the smaller half (so its top is the largest of the small values) and a **min-heap** holding the larger half (top is the smallest of the large values). After each insert, rebalance so the max-heap holds either the same number of elements or one more than the min-heap. The median is then the max-heap’s top for an odd count, or the average of both tops for an even count.',
    complexity: 'Time O(log n) per insert, O(1) per query, Space O(n)',
  },
  {
    id: 'sliding-window-median',
    patternId: 'two-heaps',
    title: 'Sliding Window Median',
    difficulty: 'Hard',
    leetcodeUrl: 'https://leetcode.com/problems/sliding-window-median/',
    blurb: 'Maintain two balanced heaps across the window and use lazy deletion to drop the outgoing element.',
    prompt:
      'Given an array `nums` and a window size `k`, return the median of every contiguous window of size `k` as the window slides from left to right.\n\nKeep the same two-heap structure as the median-of-a-stream problem, but each time the window advances you must also remove the element leaving the window. Use **lazy deletion** — mark the outgoing value as invalid and purge it from a heap’s top only when it surfaces — then rebalance.',
    examples: [
      { input: 'nums = [1,3,-1,-3,5,3,6,7], k = 3', output: '[1, -1, -1, 3, 5, 6]' },
      { input: 'nums = [1,2,3,4], k = 2', output: '[1.5, 2.5, 3.5]' },
    ],
    functionName: 'medianSlidingWindow',
    argNames: ['nums', 'k'],
    solutionCode: `// Two-heap sliding window median using lazy deletion.
class Heap {
  constructor(compare) { this.data = []; this.compare = compare; }
  size() { return this.data.length; }
  peek() { return this.data[0]; }
  push(val) {
    this.data.push(val);
    let i = this.data.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (this.compare(this.data[i], this.data[p]) >= 0) break;
      [this.data[i], this.data[p]] = [this.data[p], this.data[i]];
      i = p;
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
        let best = i;
        const l = 2 * i + 1, r = 2 * i + 2;
        if (l < n && this.compare(this.data[l], this.data[best]) < 0) best = l;
        if (r < n && this.compare(this.data[r], this.data[best]) < 0) best = r;
        if (best === i) break;
        [this.data[i], this.data[best]] = [this.data[best], this.data[i]];
        i = best;
      }
    }
    return top;
  }
}

function medianSlidingWindow(nums, k) {
  const small = new Heap((a, b) => b - a); // max-heap: lower half
  const large = new Heap((a, b) => a - b); // min-heap: upper half
  const delayed = new Map(); // value -> times scheduled for lazy deletion
  // Effective sizes, counting only live elements (not the delayed ones still
  // physically sitting in a heap). Balancing on these — never on heap.size() —
  // is what keeps the median correct.
  let smallSize = 0;
  let largeSize = 0;
  const result = [];

  // Drop invalidated values while they sit on a heap's top.
  const prune = (heap) => {
    while (heap.size() > 0) {
      const top = heap.peek();
      const count = delayed.get(top) || 0;
      if (count > 0) {
        delayed.set(top, count - 1);
        heap.pop();
      } else break;
    }
  };

  // Keep small equal to large (even k) or exactly one larger (odd k).
  const rebalance = () => {
    if (smallSize > largeSize + 1) {
      large.push(small.pop());
      smallSize--; largeSize++;
      prune(small);
    } else if (smallSize < largeSize) {
      small.push(large.pop());
      largeSize--; smallSize++;
      prune(large);
    }
  };

  const insert = (num) => {
    if (small.size() === 0 || num <= small.peek()) { small.push(num); smallSize++; }
    else { large.push(num); largeSize++; }
    rebalance();
  };

  const erase = (num) => {
    delayed.set(num, (delayed.get(num) || 0) + 1);
    if (num <= small.peek()) { smallSize--; if (num === small.peek()) prune(small); }
    else { largeSize--; if (num === large.peek()) prune(large); }
    rebalance();
  };

  const getMedian = () =>
    k % 2 === 1 ? small.peek() : (small.peek() + large.peek()) / 2;

  for (let i = 0; i < nums.length; i++) {
    insert(nums[i]);
    if (i >= k - 1) {
      result.push(getMedian());
      erase(nums[i - k + 1]); // element leaving the window next
    }
  }
  return result;
}`,
    testCases: [
      { input: { nums: [1, 3, -1, -3, 5, 3, 6, 7], k: 3 }, expected: [1, -1, -1, 3, 5, 6] },
      { input: { nums: [1, 2, 3, 4], k: 2 }, expected: [1.5, 2.5, 3.5] },
      { input: { nums: [1, 4, 2, 3], k: 4 }, expected: [2.5] },
      { input: { nums: [5, 5, 5], k: 1 }, expected: [5, 5, 5] },
      { input: { nums: [1, 2, 3, 4, 5], k: 3 }, expected: [2, 3, 4] },
    ],
    approach:
      'Maintain a max-heap for the lower half and a min-heap for the upper half, exactly as in the streaming median problem, so the median is always readable from the heap tops. When the window slides, insert the entering value and schedule the exiting value for **lazy deletion** in an `invalid` map; only pop it once it actually reaches a heap’s top. After every insert and deletion, rebalance the heaps so their effective sizes stay within one of each other.',
    complexity: 'Time O(n log k), Space O(k)',
  },
  {
    id: 'maximize-capital',
    patternId: 'two-heaps',
    title: 'Maximize Capital',
    difficulty: 'Hard',
    leetcodeUrl: 'https://leetcode.com/problems/ipo/',
    blurb: 'A min-heap on capital unlocks affordable projects; a max-heap on profit greedily picks the most lucrative one.',
    prompt:
      'You start with `initialCapital` and may complete at most `k` projects. Project `i` needs `capital[i]` to start and yields `profits[i]`, which is added to your capital once finished. Each project runs at most once; choose up to `k` to maximize your final capital.\n\nSort projects by required capital in a **min-heap**. At each of the `k` rounds, move every now-affordable project into a **max-heap** keyed on profit, then take the most profitable one. This greedy choice is optimal because added profit can only unlock more projects.',
    examples: [
      { input: 'k = 2, initialCapital = 0, profits = [1,2,3], capital = [0,1,1]', output: '4', note: 'take profit 1 (→1), then profit 3 (→4)' },
      { input: 'k = 3, initialCapital = 0, profits = [1,2,3], capital = [0,1,1]', output: '6', note: 'eventually all three: 1 + 3 + 2' },
    ],
    functionName: 'findMaximizedCapital',
    argNames: ['k', 'initialCapital', 'profits', 'capital'],
    solutionCode: `class Heap {
  constructor(compare) { this.data = []; this.compare = compare; }
  size() { return this.data.length; }
  peek() { return this.data[0]; }
  push(val) {
    this.data.push(val);
    let i = this.data.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (this.compare(this.data[i], this.data[p]) >= 0) break;
      [this.data[i], this.data[p]] = [this.data[p], this.data[i]];
      i = p;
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
        let best = i;
        const l = 2 * i + 1, r = 2 * i + 2;
        if (l < n && this.compare(this.data[l], this.data[best]) < 0) best = l;
        if (r < n && this.compare(this.data[r], this.data[best]) < 0) best = r;
        if (best === i) break;
        [this.data[i], this.data[best]] = [this.data[best], this.data[i]];
        i = best;
      }
    }
    return top;
  }
}

function findMaximizedCapital(k, initialCapital, profits, capital) {
  const n = profits.length;
  // Min-heap by required capital.
  const minCapital = new Heap((a, b) => a.cap - b.cap);
  // Max-heap by profit.
  const maxProfit = new Heap((a, b) => b.profit - a.profit);
  for (let i = 0; i < n; i++) {
    minCapital.push({ cap: capital[i], profit: profits[i] });
  }

  let available = initialCapital;
  for (let round = 0; round < k; round++) {
    // Unlock every project we can now afford.
    while (minCapital.size() > 0 && minCapital.peek().cap <= available) {
      maxProfit.push(minCapital.pop());
    }
    // No affordable project left — stop early.
    if (maxProfit.size() === 0) break;
    available += maxProfit.pop().profit;
  }
  return available;
}`,
    testCases: [
      { input: { k: 2, initialCapital: 0, profits: [1, 2, 3], capital: [0, 1, 1] }, expected: 4 },
      { input: { k: 3, initialCapital: 0, profits: [1, 2, 3], capital: [0, 1, 1] }, expected: 6 },
      { input: { k: 1, initialCapital: 0, profits: [1, 2, 3], capital: [0, 1, 2] }, expected: 1 },
      { input: { k: 3, initialCapital: 2, profits: [1, 2, 3], capital: [0, 1, 2] }, expected: 8 },
      { input: { k: 0, initialCapital: 5, profits: [1, 2], capital: [0, 0] }, expected: 5 },
    ],
    approach:
      'Push all projects into a **min-heap ordered by required capital** so the cheapest-to-start projects surface first. For each of the `k` allowed picks, pop every project whose capital requirement is now met into a **max-heap ordered by profit**, then complete the single most profitable available project and add its profit to your capital. Greedily grabbing the highest profit each round is optimal because more capital never removes options — it only unlocks additional projects.',
    complexity: 'Time O((n + k) log n), Space O(n)',
  },
  {
    id: 'next-interval',
    patternId: 'two-heaps',
    title: 'Next Interval',
    difficulty: 'Hard',
    leetcodeUrl: 'https://leetcode.com/problems/find-right-interval/',
    blurb: 'Two max-heaps — one of starts, one of ends — pair each interval’s end with the closest following start.',
    prompt:
      'Given an array of `intervals`, where `intervals[i] = [start_i, end_i]` and all starts are unique, the **next interval** of interval `i` is the interval `j` with the smallest start that is **greater than or equal to** `end_i`. Return an array `result` where `result[i]` is the index of the next interval of `i`, or `-1` if none exists.\n\nUse two max-heaps: one keyed by start, one keyed by end. Repeatedly take the interval with the largest end, then pop starts off the start-heap until you find the smallest start that still reaches that end.',
    examples: [
      { input: 'intervals = [[3,4],[2,3],[1,2]]', output: '[-1,0,1]', note: 'end 3 → start 3 (idx 0); end 2 → start 2 (idx 1)' },
      { input: 'intervals = [[1,4],[2,3],[3,4]]', output: '[-1,2,-1]' },
    ],
    functionName: 'findNextInterval',
    argNames: ['intervals'],
    solutionCode: `function findNextInterval(intervals) {
  const n = intervals.length;
  const result = new Array(n).fill(-1);
  // Max-heap of [key, index]; ordered by key descending.
  class MaxHeap {
    constructor() { this.data = []; }
    size() { return this.data.length; }
    peek() { return this.data[0]; }
    push(item) {
      this.data.push(item);
      let i = this.data.length - 1;
      while (i > 0) {
        const parent = (i - 1) >> 1;
        if (this.data[parent][0] >= this.data[i][0]) break;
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
        const m = this.data.length;
        while (true) {
          let largest = i;
          const l = 2 * i + 1, r = 2 * i + 2;
          if (l < m && this.data[l][0] > this.data[largest][0]) largest = l;
          if (r < m && this.data[r][0] > this.data[largest][0]) largest = r;
          if (largest === i) break;
          [this.data[largest], this.data[i]] = [this.data[i], this.data[largest]];
          i = largest;
        }
      }
      return top;
    }
  }
  const maxStartHeap = new MaxHeap();
  const maxEndHeap = new MaxHeap();
  for (let i = 0; i < n; i++) {
    maxStartHeap.push([intervals[i][0], i]);
    maxEndHeap.push([intervals[i][1], i]);
  }
  for (let k = 0; k < n; k++) {
    const [topEnd, endIndex] = maxEndHeap.pop();
    if (maxStartHeap.size() > 0 && maxStartHeap.peek()[0] >= topEnd) {
      let [topStart, startIndex] = maxStartHeap.pop();
      // Drain larger starts; the last one >= end is the closest.
      while (maxStartHeap.size() > 0 && maxStartHeap.peek()[0] >= topEnd) {
        [topStart, startIndex] = maxStartHeap.pop();
      }
      result[endIndex] = startIndex;
      // It might also be the next interval for someone else.
      maxStartHeap.push([topStart, startIndex]);
    }
  }
  return result;
}`,
    testCases: [
      { input: { intervals: [[1, 2]] }, expected: [-1] },
      { input: { intervals: [[3, 4], [2, 3], [1, 2]] }, expected: [-1, 0, 1] },
      { input: { intervals: [[1, 4], [2, 3], [3, 4]] }, expected: [-1, 2, -1] },
      { input: { intervals: [[1, 2], [3, 4]] }, expected: [1, -1] },
      { input: { intervals: [[2, 3], [1, 2]] }, expected: [-1, 0] },
    ],
    approach:
      'Index two max-heaps by start and by end. Pull the interval with the largest end first: every start still on the start-heap that is `>= end` is a candidate, and the **last** one you pop while the heap’s max start stays `>= end` is the smallest qualifying start — the true next interval. Record its index, then push it back since it may also answer other intervals. Processing ends from largest to smallest guarantees that once a start is too small for the current end, it is too small for all remaining (smaller) ends too.',
    complexity: 'Time O(n log n), Space O(n)',
  },
];
