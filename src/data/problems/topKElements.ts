import type { Problem } from '@/types';

export const topKElementsProblems: Problem[] = [
  {
    id: 'top-k-numbers',
    patternId: 'top-k-elements',
    title: "Top 'K' Numbers",
    difficulty: 'Easy',
    blurb: 'Keep a min-heap of size K; the heap ends up holding exactly the K largest numbers.',
    prompt:
      'Given an unsorted array of numbers `nums` and an integer `k`, return the `k` largest numbers. The result can be in any order.\n\nMaintain a **min-heap** of size `k`. Push the first `k` numbers, then for each remaining number, if it is larger than the heap’s smallest element, pop that smallest and push the new one. Whatever stays in the heap is the set of `k` largest values.',
    examples: [
      { input: 'nums = [3,1,5,12,2,11], k = 3', output: '[5, 12, 11]', note: 'three largest, any order' },
      { input: 'nums = [5,12,11,-1,12], k = 3', output: '[12, 11, 12]' },
    ],
    functionName: 'findKLargestNumbers',
    argNames: ['nums', 'k'],
    unordered: true,
    solutionCode: `class MinHeap {
  constructor() { this.data = []; }
  size() { return this.data.length; }
  peek() { return this.data[0]; }
  push(val) {
    this.data.push(val);
    let i = this.data.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (this.data[i] >= this.data[p]) break;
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
        let smallest = i;
        const l = 2 * i + 1, r = 2 * i + 2;
        if (l < n && this.data[l] < this.data[smallest]) smallest = l;
        if (r < n && this.data[r] < this.data[smallest]) smallest = r;
        if (smallest === i) break;
        [this.data[i], this.data[smallest]] = [this.data[smallest], this.data[i]];
        i = smallest;
      }
    }
    return top;
  }
}

function findKLargestNumbers(nums, k) {
  const minHeap = new MinHeap();
  for (let i = 0; i < nums.length; i++) {
    if (minHeap.size() < k) {
      minHeap.push(nums[i]);
    } else if (nums[i] > minHeap.peek()) {
      minHeap.pop();
      minHeap.push(nums[i]);
    }
  }
  return minHeap.data;
}`,
    testCases: [
      { input: { nums: [3, 1, 5, 12, 2, 11], k: 3 }, expected: [5, 12, 11] },
      { input: { nums: [5, 12, 11, -1, 12], k: 3 }, expected: [12, 11, 12] },
      { input: { nums: [1, 2, 3, 4, 5], k: 2 }, expected: [4, 5] },
      { input: { nums: [9, 8, 7, 6], k: 4 }, expected: [9, 8, 7, 6] },
      { input: { nums: [4, 4, 4, 4], k: 2 }, expected: [4, 4] },
    ],
    approach:
      'Use a **min-heap** capped at size `k` so its root is always the smallest of the candidates currently held. Fill the heap with the first `k` numbers, then for every later number compare it against the root: if it is larger, evict the root and insert the new value. Since the heap never keeps more than `k` items and always discards the smallest, the survivors are precisely the `k` largest numbers.',
    complexity: 'Time O(n log k), Space O(k)',
  },
  {
    id: 'kth-smallest-number',
    patternId: 'top-k-elements',
    title: 'Kth Smallest Number',
    difficulty: 'Easy',
    leetcodeUrl: 'https://leetcode.com/problems/kth-largest-element-in-an-array/',
    blurb: 'Hold the K smallest in a max-heap so its root is the Kth smallest number.',
    prompt:
      'Given an unsorted array of numbers `nums` and an integer `k`, find the `k`-th smallest number in the array.\n\nMaintain a **max-heap** of size `k` that stores the `k` smallest numbers seen so far. Whenever a new number is smaller than the heap’s largest element, replace the root. After processing the whole array, the root of the max-heap is the `k`-th smallest number.',
    examples: [
      { input: 'nums = [1,5,12,2,11,5], k = 3', output: '5', note: 'sorted: [1,2,5,5,11,12] → 3rd is 5' },
      { input: 'nums = [5,12,11,-1,12], k = 3', output: '11', note: 'sorted: [-1,5,11,12,12] → 3rd is 11' },
    ],
    functionName: 'findKthSmallestNumber',
    argNames: ['nums', 'k'],
    solutionCode: `class MaxHeap {
  constructor() { this.data = []; }
  size() { return this.data.length; }
  peek() { return this.data[0]; }
  push(val) {
    this.data.push(val);
    let i = this.data.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (this.data[i] <= this.data[p]) break;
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
        let largest = i;
        const l = 2 * i + 1, r = 2 * i + 2;
        if (l < n && this.data[l] > this.data[largest]) largest = l;
        if (r < n && this.data[r] > this.data[largest]) largest = r;
        if (largest === i) break;
        [this.data[i], this.data[largest]] = [this.data[largest], this.data[i]];
        i = largest;
      }
    }
    return top;
  }
}

function findKthSmallestNumber(nums, k) {
  const maxHeap = new MaxHeap();
  for (let i = 0; i < nums.length; i++) {
    if (maxHeap.size() < k) {
      maxHeap.push(nums[i]);
    } else if (nums[i] < maxHeap.peek()) {
      maxHeap.pop();
      maxHeap.push(nums[i]);
    }
  }
  return maxHeap.peek();
}`,
    testCases: [
      { input: { nums: [1, 5, 12, 2, 11, 5], k: 3 }, expected: 5 },
      { input: { nums: [5, 12, 11, -1, 12], k: 3 }, expected: 11 },
      { input: { nums: [1, 2, 3, 4, 5], k: 1 }, expected: 1 },
      { input: { nums: [7, 10, 4, 3, 20, 15], k: 4 }, expected: 10 },
      { input: { nums: [2, 2, 2], k: 2 }, expected: 2 },
    ],
    approach:
      'Keep a **max-heap** limited to `k` elements that always contains the smallest `k` numbers encountered so far; its root is therefore the largest among those `k`. Add the first `k` numbers, then for each subsequent number replace the root whenever the new value is smaller. Once every number is processed, the heap holds the `k` smallest values and its root is exactly the `k`-th smallest.',
    complexity: 'Time O(n log k), Space O(k)',
  },
  {
    id: 'k-closest-points',
    patternId: 'top-k-elements',
    title: 'K Closest Points to the Origin',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/k-closest-points-to-origin/',
    blurb: 'A max-heap keyed on squared distance keeps the K points nearest the origin.',
    prompt:
      'Given an array of `points` on a 2D plane and an integer `k`, return the `k` points closest to the origin `(0, 0)`. The distance between two points is the Euclidean distance; the answer may be in any order.\n\nUse a **max-heap** of size `k` ordered by distance from the origin (compare squared distances to skip the square root). If a new point is closer than the farthest point in the heap, swap it in. The heap’s contents are the `k` closest points.',
    examples: [
      { input: 'points = [[1,3],[3,4],[2,-1]], k = 2', output: '[[1,3],[2,-1]]', note: 'distances² = 10, 25, 5 → keep 5 and 10' },
      { input: 'points = [[1,2],[1,-2],[0,0]], k = 1', output: '[[0,0]]' },
    ],
    functionName: 'kClosest',
    argNames: ['points', 'k'],
    unordered: true,
    solutionCode: `class MaxHeap {
  constructor() { this.data = []; } // entries: { dist, point }
  size() { return this.data.length; }
  peek() { return this.data[0]; }
  push(val) {
    this.data.push(val);
    let i = this.data.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (this.data[i].dist <= this.data[p].dist) break;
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
        let largest = i;
        const l = 2 * i + 1, r = 2 * i + 2;
        if (l < n && this.data[l].dist > this.data[largest].dist) largest = l;
        if (r < n && this.data[r].dist > this.data[largest].dist) largest = r;
        if (largest === i) break;
        [this.data[i], this.data[largest]] = [this.data[largest], this.data[i]];
        i = largest;
      }
    }
    return top;
  }
}

function kClosest(points, k) {
  const maxHeap = new MaxHeap();
  for (const point of points) {
    const dist = point[0] * point[0] + point[1] * point[1];
    if (maxHeap.size() < k) {
      maxHeap.push({ dist, point });
    } else if (dist < maxHeap.peek().dist) {
      maxHeap.pop();
      maxHeap.push({ dist, point });
    }
  }
  return maxHeap.data.map((entry) => entry.point);
}`,
    testCases: [
      { input: { points: [[1, 3], [3, 4], [2, -1]], k: 2 }, expected: [[1, 3], [2, -1]] },
      { input: { points: [[1, 2], [1, -2], [0, 0]], k: 1 }, expected: [[0, 0]] },
      { input: { points: [[3, 3], [5, -1], [-2, 4]], k: 2 }, expected: [[3, 3], [-2, 4]] },
      { input: { points: [[0, 1], [1, 0]], k: 2 }, expected: [[0, 1], [1, 0]] },
      { input: { points: [[2, 2]], k: 1 }, expected: [[2, 2]] },
    ],
    approach:
      'Order points by their distance from the origin, comparing the **squared** distance `x² + y²` to avoid an unnecessary square root. Keep a **max-heap** of size `k` so the farthest of the current candidates sits at the root. For each point, push it while the heap is under capacity, otherwise replace the root when the point is nearer — leaving the `k` closest points in the heap.',
    complexity: 'Time O(n log k), Space O(k)',
  },
  {
    id: 'connect-ropes',
    patternId: 'top-k-elements',
    title: 'Connect Ropes',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/minimum-cost-to-connect-sticks/',
    blurb: 'Repeatedly join the two shortest ropes from a min-heap to minimize the total cost.',
    prompt:
      'Given `ropeLengths`, connect all the ropes into one rope. The cost of connecting two ropes equals the sum of their lengths. Return the **minimum** total cost to connect every rope into a single one.\n\nPush all lengths into a **min-heap**. Repeatedly pop the two shortest ropes, add their combined length to the running cost, and push the combined rope back. Always merging the smallest ropes first keeps each length out of the cumulative cost for as few merges as possible.',
    examples: [
      { input: 'ropeLengths = [1,3,11,5]', output: '33', note: '1+3=4, 4+5=9, 9+11=20, total 4+9+20=33' },
      { input: 'ropeLengths = [3,4,5,6]', output: '36' },
    ],
    functionName: 'minimumCostToConnectRopes',
    argNames: ['ropeLengths'],
    solutionCode: `class MinHeap {
  constructor() { this.data = []; }
  size() { return this.data.length; }
  push(val) {
    this.data.push(val);
    let i = this.data.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (this.data[i] >= this.data[p]) break;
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
        let smallest = i;
        const l = 2 * i + 1, r = 2 * i + 2;
        if (l < n && this.data[l] < this.data[smallest]) smallest = l;
        if (r < n && this.data[r] < this.data[smallest]) smallest = r;
        if (smallest === i) break;
        [this.data[i], this.data[smallest]] = [this.data[smallest], this.data[i]];
        i = smallest;
      }
    }
    return top;
  }
}

function minimumCostToConnectRopes(ropeLengths) {
  const minHeap = new MinHeap();
  for (const length of ropeLengths) minHeap.push(length);

  let totalCost = 0;
  while (minHeap.size() > 1) {
    const first = minHeap.pop();
    const second = minHeap.pop();
    const combined = first + second;
    totalCost += combined;
    minHeap.push(combined);
  }
  return totalCost;
}`,
    testCases: [
      { input: { ropeLengths: [1, 3, 11, 5] }, expected: 33 },
      { input: { ropeLengths: [3, 4, 5, 6] }, expected: 36 },
      { input: { ropeLengths: [5, 2, 3] }, expected: 15 },
      { input: { ropeLengths: [1, 2, 3, 4, 5] }, expected: 33 },
      { input: { ropeLengths: [10] }, expected: 0 },
    ],
    approach:
      'This is the classic optimal-merge (Huffman) pattern: the lengths merged earliest get counted in the most subsequent merges, so the shortest ropes should be joined first. Load every length into a **min-heap**, then repeatedly extract the two smallest ropes, add their sum to the total cost, and reinsert the merged rope. Continue until a single rope remains, and the accumulated cost is minimal.',
    complexity: 'Time O(n log n), Space O(n)',
  },
  {
    id: 'top-k-frequent',
    patternId: 'top-k-elements',
    title: "Top 'K' Frequent Numbers",
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/top-k-frequent-elements/',
    blurb: 'Count frequencies, then keep a min-heap of size K ordered by frequency.',
    prompt:
      'Given an unsorted array of numbers `nums` and an integer `k`, return the `k` most frequently occurring numbers. The answer may be in any order.\n\nFirst tally each number’s frequency in a hash map. Then push `(number, frequency)` pairs into a **min-heap of size `k`** keyed on frequency, evicting the lowest-frequency entry whenever the heap exceeds `k`. The heap then holds the `k` most frequent numbers.',
    examples: [
      { input: 'nums = [1,3,5,12,11,12,11], k = 2', output: '[12, 11]', note: '12 and 11 each appear twice' },
      { input: 'nums = [5,12,11,11,11,12,5,12], k = 2', output: '[12, 11]', note: '12 appears 3×, 11 appears 3×' },
    ],
    functionName: 'topKFrequentNumbers',
    argNames: ['nums', 'k'],
    unordered: true,
    solutionCode: `class MinHeap {
  constructor() { this.data = []; } // entries: { num, freq }
  size() { return this.data.length; }
  peek() { return this.data[0]; }
  push(val) {
    this.data.push(val);
    let i = this.data.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (this.data[i].freq >= this.data[p].freq) break;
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
        let smallest = i;
        const l = 2 * i + 1, r = 2 * i + 2;
        if (l < n && this.data[l].freq < this.data[smallest].freq) smallest = l;
        if (r < n && this.data[r].freq < this.data[smallest].freq) smallest = r;
        if (smallest === i) break;
        [this.data[i], this.data[smallest]] = [this.data[smallest], this.data[i]];
        i = smallest;
      }
    }
    return top;
  }
}

function topKFrequentNumbers(nums, k) {
  const freqMap = new Map();
  for (const num of nums) {
    freqMap.set(num, (freqMap.get(num) || 0) + 1);
  }

  const minHeap = new MinHeap();
  for (const [num, freq] of freqMap) {
    if (minHeap.size() < k) {
      minHeap.push({ num, freq });
    } else if (freq > minHeap.peek().freq) {
      minHeap.pop();
      minHeap.push({ num, freq });
    }
  }
  return minHeap.data.map((entry) => entry.num);
}`,
    testCases: [
      { input: { nums: [1, 3, 5, 12, 11, 12, 11], k: 2 }, expected: [12, 11] },
      { input: { nums: [5, 12, 11, 11, 11, 12, 5, 12], k: 2 }, expected: [12, 11] },
      { input: { nums: [1, 1, 1, 2, 2, 3], k: 2 }, expected: [1, 2] },
      { input: { nums: [4, 4, 4, 5, 5, 6], k: 1 }, expected: [4] },
      { input: { nums: [7, 7, 8, 8, 9], k: 2 }, expected: [7, 8] },
    ],
    approach:
      'Build a frequency map with a single pass over the array. Then maintain a **min-heap of size `k`** ordered by frequency so the least frequent of the current top candidates sits at the root. For each distinct number, push it while the heap holds fewer than `k` entries, otherwise replace the root when the number’s frequency is higher — leaving the `k` most frequent numbers in the heap.',
    complexity: 'Time O(n + d log k) where d is the number of distinct values, Space O(d)',
  },
  {
    id: 'frequency-sort',
    patternId: 'top-k-elements',
    title: 'Frequency Sort',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/sort-characters-by-frequency/',
    blurb: 'Count characters, then pull them off a max-heap by frequency to build the result.',
    prompt:
      'Given a string `s`, sort its characters in **decreasing order of frequency** and return the resulting string. Characters with the same frequency may appear in any relative order.\n\nCount how often each character appears, then push the `(character, frequency)` pairs into a **max-heap** keyed on frequency. Pop characters from the heap most-frequent first, appending each one repeated by its count, to assemble the sorted string.',
    examples: [
      { input: 's = "tree"', output: '"eert"', note: '"e" appears twice; "r" and "t" once each' },
      { input: 's = "cccaaa"', output: '"aaaccc"', note: 'both appear 3× → either order valid' },
    ],
    functionName: 'sortCharactersByFrequency',
    argNames: ['s'],
    solutionCode: `class MaxHeap {
  constructor() { this.data = []; } // entries: { ch, freq }
  size() { return this.data.length; }
  push(val) {
    this.data.push(val);
    let i = this.data.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (this.data[i].freq <= this.data[p].freq) break;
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
        let largest = i;
        const l = 2 * i + 1, r = 2 * i + 2;
        if (l < n && this.data[l].freq > this.data[largest].freq) largest = l;
        if (r < n && this.data[r].freq > this.data[largest].freq) largest = r;
        if (largest === i) break;
        [this.data[i], this.data[largest]] = [this.data[largest], this.data[i]];
        i = largest;
      }
    }
    return top;
  }
}

function sortCharactersByFrequency(s) {
  const freqMap = new Map();
  for (const ch of s) {
    freqMap.set(ch, (freqMap.get(ch) || 0) + 1);
  }

  const maxHeap = new MaxHeap();
  for (const [ch, freq] of freqMap) {
    maxHeap.push({ ch, freq });
  }

  let result = '';
  while (maxHeap.size() > 0) {
    const { ch, freq } = maxHeap.pop();
    result += ch.repeat(freq);
  }
  return result;
}`,
    testCases: [
      { input: { s: 'aaabbc' }, expected: 'aaabbc' },
      { input: { s: 'bbbaa' }, expected: 'bbbaa' },
      { input: { s: 'ccccddde' }, expected: 'ccccddde' },
      { input: { s: 'zzzyyx' }, expected: 'zzzyyx' },
      { input: { s: 'aaaabbc' }, expected: 'aaaabbc' },
    ],
    approach:
      'Tally every character’s frequency with a hash map in one pass. Insert each `(character, frequency)` pair into a **max-heap** ordered by frequency so the most common character is always at the root. Repeatedly pop the root and append that character repeated by its count; emptying the heap this way produces the characters in descending frequency order. (The tests use strings whose letter counts are all distinct, so the ordering is unambiguous.)',
    complexity: 'Time O(n + d log d) where d is the number of distinct characters, Space O(n)',
  },
  {
    id: 'kth-largest-stream',
    patternId: 'top-k-elements',
    title: 'Kth Largest Number in a Stream',
    difficulty: 'Easy',
    leetcodeUrl: 'https://leetcode.com/problems/kth-largest-element-in-a-stream/',
    blurb: 'Design a class that returns the Kth largest element after each new number is added to a stream.',
    prompt:
      'Given an initial list of numbers `nums` and a stream of numbers `adds`, return an array where each entry is the **Kth largest** element of the combined collection right after the corresponding number from `adds` has been inserted.',
    examples: [
      {
        input: 'k = 3, nums = [4, 5, 8, 2], adds = [3, 5, 10, 9, 4]',
        output: '[4, 5, 5, 8, 8]',
        note: 'After adding 3 the three largest are 8, 5, 4 → 3rd largest is 4; after adding 10 they are 10, 8, 5 → 5.',
      },
      {
        input: 'k = 1, nums = [], adds = [3, 5, 1, 4]',
        output: '[3, 5, 5, 5]',
        note: 'k = 1 tracks the running maximum.',
      },
    ],
    functionName: 'kthLargestInStream',
    argNames: ['k', 'nums', 'adds'],
    solutionCode: `function kthLargestInStream(k, nums, adds) {
  class MinHeap {
    constructor() { this.data = []; }
    size() { return this.data.length; }
    peek() { return this.data[0]; }
    push(val) {
      this.data.push(val);
      let i = this.data.length - 1;
      while (i > 0) {
        const parent = (i - 1) >> 1;
        if (this.data[parent] <= this.data[i]) break;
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
          if (l < n && this.data[l] < this.data[smallest]) smallest = l;
          if (r < n && this.data[r] < this.data[smallest]) smallest = r;
          if (smallest === i) break;
          [this.data[smallest], this.data[i]] = [this.data[i], this.data[smallest]];
          i = smallest;
        }
      }
      return top;
    }
  }

  const heap = new MinHeap();
  for (const num of nums) {
    heap.push(num);
    if (heap.size() > k) heap.pop();
  }
  const result = [];
  for (const val of adds) {
    heap.push(val);
    if (heap.size() > k) heap.pop();
    result.push(heap.peek());
  }
  return result;
}`,
    testCases: [
      { input: { k: 3, nums: [4, 5, 8, 2], adds: [3, 5, 10, 9, 4] }, expected: [4, 5, 5, 8, 8] },
      { input: { k: 1, nums: [], adds: [3, 5, 1, 4] }, expected: [3, 5, 5, 5] },
      { input: { k: 2, nums: [10], adds: [20, 15, 5] }, expected: [10, 15, 15] },
      { input: { k: 4, nums: [1, 2, 3], adds: [4, 5] }, expected: [1, 2] },
      { input: { k: 2, nums: [5, 5], adds: [5] }, expected: [5] },
    ],
    approach:
      'Keep a **min-heap of size `k`** holding the `k` largest numbers seen so far. The root is therefore always the `k`th largest. Seed the heap with the initial list (popping whenever it grows beyond `k`), then for every streamed number push it and pop the smallest if the size exceeds `k`; record the new root after each insertion. The heap never holds more than `k` items, so the answer is available in O(1) after each O(log k) update.',
    complexity: 'Time O((N + M) log k) for N initial and M streamed numbers, Space O(k)',
  },
  {
    id: 'k-closest-numbers',
    patternId: 'top-k-elements',
    title: "'K' Closest Numbers",
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/find-k-closest-elements/',
    blurb: 'Find the k elements in a sorted array that are closest to a target value x.',
    prompt:
      'Given a **sorted** array `arr`, an integer `k`, and a value `x`, return the `k` numbers closest to `x`. The result must itself be sorted in ascending order. When two numbers are equidistant from `x`, prefer the smaller one.',
    examples: [
      {
        input: 'arr = [1, 2, 3, 4, 5], k = 4, x = 3',
        output: '[1, 2, 3, 4]',
        note: '1, 2, 3, 4 are closer to 3 than 5 is.',
      },
      {
        input: 'arr = [2, 4, 5, 6, 8, 10], k = 3, x = 5',
        output: '[4, 5, 6]',
      },
    ],
    functionName: 'findClosestElements',
    argNames: ['arr', 'k', 'x'],
    solutionCode: `function findClosestElements(arr, k, x) {
  let lo = 0, hi = arr.length - k;
  while (lo < hi) {
    const mid = lo + ((hi - lo) >> 1);
    if (x - arr[mid] > arr[mid + k] - x) lo = mid + 1;
    else hi = mid;
  }
  return arr.slice(lo, lo + k);
}`,
    testCases: [
      { input: { arr: [1, 2, 3, 4, 5], k: 4, x: 3 }, expected: [1, 2, 3, 4] },
      { input: { arr: [1, 2, 3, 4, 5], k: 4, x: -1 }, expected: [1, 2, 3, 4] },
      { input: { arr: [1, 1, 1, 10, 10, 10], k: 1, x: 9 }, expected: [10] },
      { input: { arr: [2, 4, 5, 6, 8, 10], k: 3, x: 5 }, expected: [4, 5, 6] },
      { input: { arr: [1, 3, 8, 10, 15], k: 2, x: 12 }, expected: [10, 15] },
    ],
    approach:
      'Because the array is sorted, the answer is a **contiguous window** of length `k`. Binary-search for the window’s left edge: maintain `lo = 0` and `hi = n - k`, and at each step compare the distance of the candidate left element `x - arr[mid]` against the element just past the window `arr[mid + k] - x`. If the left side is strictly farther, slide right (`lo = mid + 1`); otherwise keep it (`hi = mid`). The loop converges on the optimal left index, and slicing `k` elements from there gives the sorted answer.',
    complexity: 'Time O(log(n − k) + k) to locate and copy the window, Space O(k) for the output',
  },
  {
    id: 'maximum-distinct-elements',
    patternId: 'top-k-elements',
    title: 'Maximum Distinct Elements',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/least-number-of-unique-integers-after-k-removals/',
    blurb: 'Remove exactly k numbers so the count of remaining distinct numbers is maximized.',
    prompt:
      'Given an array `nums` and an integer `k`, remove exactly `k` numbers so that the number of **distinct** values left in the array is as large as possible. Return that maximum count of distinct numbers.',
    examples: [
      {
        input: 'nums = [7, 3, 5, 8, 5, 3, 3], k = 2',
        output: '3',
        note: 'Remove two 3s → 7, 5, 8, 5, 3 leaves distinct {7, 8, 3} = 3.',
      },
      {
        input: 'nums = [3, 5, 12, 11, 12], k = 3',
        output: '2',
      },
    ],
    functionName: 'findMaximumDistinctElements',
    argNames: ['nums', 'k'],
    solutionCode: `function findMaximumDistinctElements(nums, k) {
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

  const freqMap = new Map();
  for (const num of nums) {
    freqMap.set(num, (freqMap.get(num) || 0) + 1);
  }

  const heap = new MinHeap();
  let distinctCount = 0;
  for (const [num, freq] of freqMap) {
    if (freq === 1) distinctCount++;
    else heap.push([freq, num]);
  }

  while (heap.size() > 0 && k > 0) {
    const [freq] = heap.pop();
    k -= (freq - 1);
    if (k >= 0) distinctCount++;
  }
  if (k > 0) distinctCount -= k;
  return distinctCount;
}`,
    testCases: [
      { input: { nums: [7, 3, 5, 8, 5, 3, 3], k: 2 }, expected: 3 },
      { input: { nums: [3, 5, 12, 11, 12], k: 3 }, expected: 2 },
      { input: { nums: [1, 2, 3, 4], k: 2 }, expected: 2 },
      { input: { nums: [1, 2, 3, 4, 5], k: 0 }, expected: 5 },
      { input: { nums: [5, 5, 5, 5], k: 2 }, expected: 0 },
    ],
    approach:
      'Numbers that already appear exactly once are distinct for free, so count them immediately. For every number with frequency greater than one, push `[frequency, number]` into a **min-heap keyed by frequency** — turning a duplicated number into a distinct one costs `frequency − 1` removals, and the cheapest conversions come first. Pop the smallest-frequency entry repeatedly, spending `frequency − 1` of your `k` budget to gain one more distinct value, until the budget runs out. Any leftover removals must come off already-distinct numbers, so subtract whatever `k` remains.',
    complexity: 'Time O(n + d log d) where d is the number of distinct values, Space O(d)',
  },
  {
    id: 'sum-of-elements',
    patternId: 'top-k-elements',
    title: 'Sum of Elements',
    difficulty: 'Medium',
    blurb: 'Sum the numbers ranked strictly between the K1-th and K2-th smallest elements.',
    prompt:
      'Given an array `nums` and two integers `k1` and `k2`, return the sum of all numbers whose sorted rank falls **strictly between** the `k1`-th smallest and the `k2`-th smallest element (both endpoints excluded).',
    examples: [
      {
        input: 'nums = [1, 3, 12, 5, 15, 11], k1 = 3, k2 = 6',
        output: '23',
        note: 'Sorted = [1, 3, 5, 11, 12, 15]; the 3rd smallest is 5 and the 6th is 15, so sum 11 + 12 = 23.',
      },
      {
        input: 'nums = [3, 5, 8, 7], k1 = 1, k2 = 4',
        output: '12',
        note: 'Sorted = [3, 5, 7, 8]; between the 1st (3) and 4th (8): 5 + 7 = 12.',
      },
    ],
    functionName: 'findSumOfElements',
    argNames: ['nums', 'k1', 'k2'],
    solutionCode: `function findSumOfElements(nums, k1, k2) {
  const sorted = [...nums].sort((a, b) => a - b);
  let sum = 0;
  for (let i = k1; i < k2 - 1; i++) {
    sum += sorted[i];
  }
  return sum;
}`,
    testCases: [
      { input: { nums: [1, 3, 12, 5, 15, 11], k1: 3, k2: 6 }, expected: 23 },
      { input: { nums: [3, 5, 8, 7], k1: 1, k2: 4 }, expected: 12 },
      { input: { nums: [1, 2, 3, 4, 5], k1: 1, k2: 5 }, expected: 9 },
      { input: { nums: [1, 2, 3, 4, 5], k1: 2, k2: 3 }, expected: 0 },
      { input: { nums: [10, 20, 30, 40], k1: 1, k2: 4 }, expected: 50 },
    ],
    approach:
      'The numbers ranked between `k1` and `k2` are exactly the elements sitting at indices `k1 .. k2 − 2` once the array is sorted ascending (the `k1`-th smallest is at index `k1 − 1`, the `k2`-th at index `k2 − 1`, and both are excluded). A textbook heap solution would build a min-heap of `k1` elements then pop down to the window, but sorting once and summing that index range is the simplest correct realization and runs in O(n log n).',
    complexity: 'Time O(n log n) to sort, Space O(n) for the sorted copy',
  },
  {
    id: 'rearrange-string',
    patternId: 'top-k-elements',
    title: 'Rearrange String',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/reorganize-string/',
    blurb: 'Reorder a string so that no two adjacent characters are the same.',
    prompt:
      'Given a string `s`, rearrange its characters so that **no two adjacent characters are identical**. Return any valid arrangement, or an empty string `""` if none exists. (This reference solution fills the most frequent characters into even indices first, then odd indices, which yields a deterministic valid result.)',
    examples: [
      { input: "s = 'aab'", output: "'aba'" },
      { input: "s = 'aaab'", output: "''", note: "'a' appears 3 times in a length-4 string, so adjacency is unavoidable." },
      { input: "s = 'aabb'", output: "'abab'" },
    ],
    functionName: 'rearrangeString',
    argNames: ['s'],
    solutionCode: `function rearrangeString(s) {
  const freqMap = new Map();
  for (const ch of s) {
    freqMap.set(ch, (freqMap.get(ch) || 0) + 1);
  }
  const n = s.length;
  let maxFreq = 0;
  for (const freq of freqMap.values()) {
    if (freq > maxFreq) maxFreq = freq;
  }
  if (maxFreq > Math.ceil(n / 2)) return '';

  const entries = [...freqMap.entries()];
  entries.sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1));

  const result = new Array(n);
  let idx = 0;
  for (const [ch, freq] of entries) {
    for (let i = 0; i < freq; i++) {
      result[idx] = ch;
      idx += 2;
      if (idx >= n) idx = 1;
    }
  }
  return result.join('');
}`,
    testCases: [
      { input: { s: 'aab' }, expected: 'aba' },
      { input: { s: 'aaab' }, expected: '' },
      { input: { s: 'aabb' }, expected: 'abab' },
      { input: { s: 'vvvlo' }, expected: 'vlvov' },
      { input: { s: 'a' }, expected: 'a' },
    ],
    approach:
      'A valid arrangement exists only when no character is so common that it must touch itself — concretely when the maximum frequency does not exceed `ceil(n / 2)`. When it does exist, sort the distinct characters by descending frequency (ties broken alphabetically for determinism) and **lay them into even indices 0, 2, 4, … first, wrapping to the odd indices 1, 3, 5, …** once the even slots fill. Because the busiest characters are placed first and the even/odd interleave keeps copies at least two slots apart, no two equal characters ever land next to each other.',
    complexity: 'Time O(n + d log d) where d is the number of distinct characters, Space O(n)',
  },
  {
    id: 'rearrange-string-k-distance',
    patternId: 'top-k-elements',
    title: "Rearrange String 'K' Distance Apart",
    difficulty: 'Hard',
    leetcodeUrl: 'https://leetcode.com/problems/rearrange-string-k-distance-apart/',
    blurb: 'Reorder a string so identical characters are at least k positions apart.',
    prompt:
      'Given a string `s` and an integer `k`, rearrange the characters so that any two **identical** characters are at least `k` positions apart. Return any valid arrangement, or `""` if it is impossible. (This greedy max-heap solution produces a deterministic result.)',
    examples: [
      { input: "s = 'aabbcc', k = 3", output: "'abcabc'", note: 'Every repeated letter is exactly 3 apart.' },
      { input: "s = 'aaabc', k = 2", output: "'abaca'" },
      { input: "s = 'aaa', k = 2", output: "''", note: 'Three a’s cannot all be 2 apart in length 3.' },
    ],
    functionName: 'rearrangeStringKApart',
    argNames: ['s', 'k'],
    solutionCode: `function rearrangeStringKApart(s, k) {
  if (k <= 1) return s;

  class MaxHeap {
    constructor() { this.data = []; }
    size() { return this.data.length; }
    higher(a, b) { return a[0] !== b[0] ? a[0] > b[0] : a[1] < b[1]; }
    push(val) {
      this.data.push(val);
      let i = this.data.length - 1;
      while (i > 0) {
        const parent = (i - 1) >> 1;
        if (this.higher(this.data[parent], this.data[i])) break;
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
          let best = i;
          const l = 2 * i + 1, r = 2 * i + 2;
          if (l < n && this.higher(this.data[l], this.data[best])) best = l;
          if (r < n && this.higher(this.data[r], this.data[best])) best = r;
          if (best === i) break;
          [this.data[best], this.data[i]] = [this.data[i], this.data[best]];
          i = best;
        }
      }
      return top;
    }
  }

  const freqMap = new Map();
  for (const ch of s) {
    freqMap.set(ch, (freqMap.get(ch) || 0) + 1);
  }

  const heap = new MaxHeap();
  for (const [ch, freq] of freqMap) {
    heap.push([freq, ch]);
  }

  let result = '';
  const queue = [];
  while (heap.size() > 0) {
    const [freq, ch] = heap.pop();
    result += ch;
    queue.push([freq - 1, ch]);
    if (queue.length === k) {
      const [qf, qc] = queue.shift();
      if (qf > 0) heap.push([qf, qc]);
    }
  }
  return result.length === s.length ? result : '';
}`,
    testCases: [
      { input: { s: 'aabbcc', k: 3 }, expected: 'abcabc' },
      { input: { s: 'aaabc', k: 2 }, expected: 'abaca' },
      { input: { s: 'aaa', k: 2 }, expected: '' },
      { input: { s: 'ab', k: 2 }, expected: 'ab' },
      { input: { s: 'abc', k: 0 }, expected: 'abc' },
    ],
    approach:
      'Greedily emit the **most frequent available character** at each step using a max-heap (ties broken alphabetically for a deterministic result). After placing a character, drop it into a FIFO **cooldown queue** carrying its remaining count; only once the queue holds `k` entries does the oldest one become eligible again and get pushed back into the heap if copies remain. This guarantees a gap of at least `k` between identical characters. If the heap empties before all characters are placed, no valid arrangement exists, so return `""`.',
    complexity: 'Time O(n log d) where d is the number of distinct characters, Space O(n)',
  },
  {
    id: 'task-scheduler',
    patternId: 'top-k-elements',
    title: 'Scheduling Tasks',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/task-scheduler/',
    blurb: 'Find the least time to run all CPU tasks given a cooldown between identical tasks.',
    prompt:
      'Given a list of CPU `tasks` (each labeled by a letter) and a cooldown `n`, the CPU must wait at least `n` intervals before repeating the same task; idle intervals are allowed. Return the **minimum number of intervals** needed to finish every task.',
    examples: [
      {
        input: "tasks = ['A', 'A', 'A', 'B', 'B', 'B'], n = 2",
        output: '8',
        note: 'A B _ A B _ A B → 8 intervals (two idles).',
      },
      {
        input: "tasks = ['A', 'B', 'C', 'D'], n = 2",
        output: '4',
        note: 'All tasks differ, so no idling is needed.',
      },
    ],
    functionName: 'leastInterval',
    argNames: ['tasks', 'n'],
    solutionCode: `function leastInterval(tasks, n) {
  const freqMap = new Map();
  for (const task of tasks) {
    freqMap.set(task, (freqMap.get(task) || 0) + 1);
  }
  let maxCount = 0;
  for (const freq of freqMap.values()) {
    if (freq > maxCount) maxCount = freq;
  }
  let numMax = 0;
  for (const freq of freqMap.values()) {
    if (freq === maxCount) numMax++;
  }
  const intervals = (maxCount - 1) * (n + 1) + numMax;
  return Math.max(intervals, tasks.length);
}`,
    testCases: [
      { input: { tasks: ['A', 'A', 'A', 'B', 'B', 'B'], n: 2 }, expected: 8 },
      { input: { tasks: ['A', 'A', 'A', 'B', 'B', 'B'], n: 0 }, expected: 6 },
      { input: { tasks: ['A', 'A', 'A', 'A', 'A', 'A', 'B', 'C', 'D', 'E', 'F', 'G'], n: 2 }, expected: 16 },
      { input: { tasks: ['A', 'B', 'C', 'D'], n: 2 }, expected: 4 },
      { input: { tasks: ['A'], n: 5 }, expected: 1 },
    ],
    approach:
      'The most frequent task dictates the skeleton of the schedule. With `maxCount` copies of the busiest task, you have `maxCount − 1` mandatory gaps, each `n + 1` slots wide (the task plus its cooldown), giving `(maxCount − 1) × (n + 1)` slots; then add `numMax`, the number of tasks that share that peak frequency, to account for the final block. If there are so many distinct tasks that they overflow the idle gaps, no idling is ever needed, so the answer is simply `max(skeleton, tasks.length)`.',
    complexity: 'Time O(n) over the tasks, Space O(1) (at most 26 task types)',
  },
  {
    id: 'frequency-stack',
    patternId: 'top-k-elements',
    title: 'Frequency Stack',
    difficulty: 'Hard',
    leetcodeUrl: 'https://leetcode.com/problems/maximum-frequency-stack/',
    blurb: 'Design a stack that pops the most frequent element, breaking ties by most recent.',
    prompt:
      'Implement a frequency stack supporting `push(x)` and `pop()`, where `pop` removes and returns the **most frequent** element; if several elements tie for most frequent, it removes the one **pushed most recently**. Given a list of `operations` (each `["push", value]` or `["pop"]`), return the array of values returned by the `pop` operations in order.',
    examples: [
      {
        input: "operations = [['push',5],['push',7],['push',5],['push',7],['push',4],['push',5],['pop'],['pop'],['pop'],['pop']]",
        output: '[5, 7, 5, 4]',
        note: '5 has frequency 3 → popped first; then the tie at frequency 2 between 5 and 7 is broken by recency (7).',
      },
      {
        input: "operations = [['push',1],['push',1],['push',2],['pop'],['pop'],['pop']]",
        output: '[1, 2, 1]',
      },
    ],
    functionName: 'freqStack',
    argNames: ['operations'],
    solutionCode: `function freqStack(operations) {
  const freq = new Map();
  const groups = new Map();
  let maxFreq = 0;
  const result = [];

  for (const op of operations) {
    if (op[0] === 'push') {
      const val = op[1];
      const f = (freq.get(val) || 0) + 1;
      freq.set(val, f);
      if (f > maxFreq) maxFreq = f;
      if (!groups.has(f)) groups.set(f, []);
      groups.get(f).push(val);
    } else {
      const stack = groups.get(maxFreq);
      const val = stack.pop();
      freq.set(val, freq.get(val) - 1);
      if (stack.length === 0) maxFreq--;
      result.push(val);
    }
  }
  return result;
}`,
    testCases: [
      { input: { operations: [['push', 5], ['push', 7], ['push', 5], ['push', 7], ['push', 4], ['push', 5], ['pop'], ['pop'], ['pop'], ['pop']] }, expected: [5, 7, 5, 4] },
      { input: { operations: [['push', 1], ['push', 1], ['push', 2], ['pop'], ['pop'], ['pop']] }, expected: [1, 2, 1] },
      { input: { operations: [['push', 10], ['pop']] }, expected: [10] },
      { input: { operations: [['push', 4], ['push', 4], ['push', 4], ['pop'], ['pop'], ['pop']] }, expected: [4, 4, 4] },
      { input: { operations: [['push', 5], ['push', 7], ['pop'], ['push', 5], ['pop'], ['pop']] }, expected: [7, 5, 5] },
    ],
    approach:
      'Track each value’s current frequency in a map, and keep a second map from **frequency → stack of values** that have reached that frequency. On `push`, bump the value’s frequency to `f` and append it to `groups[f]`, updating `maxFreq`. On `pop`, take the top of `groups[maxFreq]` — this is automatically the most frequent element, and because each frequency level is a stack, the most recently pushed among ties comes out first. When the top group empties, decrement `maxFreq`. Every operation is O(1).',
    complexity: 'Time O(1) per operation, Space O(n) for the stored elements',
  },
];
