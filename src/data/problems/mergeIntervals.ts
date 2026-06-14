import type { Problem } from '@/types';

export const mergeIntervalsProblems: Problem[] = [
  {
    id: 'merge-intervals',
    patternId: 'merge-intervals',
    title: 'Merge Intervals',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/merge-intervals/',
    blurb: 'Sort by start, then fold each interval into the previous one when they overlap.',
    prompt:
      'Given an array of `intervals` where `intervals[i] = [start, end]`, merge all overlapping intervals and return the non-overlapping intervals that cover all the input ranges.\n\nSort the intervals by their start value. Then scan left to right: if the current interval starts before the last merged one ends, extend that merged interval’s end; otherwise begin a new merged interval.',
    examples: [
      { input: 'intervals = [[1,3],[2,6],[8,10],[15,18]]', output: '[[1,6],[8,10],[15,18]]', note: '[1,3] and [2,6] overlap into [1,6]' },
      { input: 'intervals = [[1,4],[4,5]]', output: '[[1,5]]', note: 'touching intervals merge' },
    ],
    functionName: 'merge',
    argNames: ['intervals'],
    solutionCode: `function merge(intervals) {
  if (intervals.length <= 1) return intervals;
  intervals.sort((a, b) => a[0] - b[0]);
  const merged = [intervals[0].slice()];
  for (let i = 1; i < intervals.length; i++) {
    const last = merged[merged.length - 1];
    const [start, end] = intervals[i];
    if (start <= last[1]) {
      last[1] = Math.max(last[1], end);
    } else {
      merged.push([start, end]);
    }
  }
  return merged;
}`,
    testCases: [
      { input: { intervals: [[1, 3], [2, 6], [8, 10], [15, 18]] }, expected: [[1, 6], [8, 10], [15, 18]] },
      { input: { intervals: [[1, 4], [4, 5]] }, expected: [[1, 5]] },
      { input: { intervals: [[1, 4], [0, 4]] }, expected: [[0, 4]] },
      { input: { intervals: [[1, 4], [2, 3]] }, expected: [[1, 4]] },
      { input: { intervals: [[2, 3], [4, 5], [6, 7], [8, 9], [1, 10]] }, expected: [[1, 10]] },
    ],
    approach:
      'Sorting by start guarantees that any interval able to merge with a given one appears contiguously. Keep a running `last` interval in the output; whenever the next interval’s start is `<=` `last`’s end they overlap, so widen `last.end` to the larger of the two ends. Otherwise the next interval is disjoint and starts a fresh entry.',
    complexity: 'Time O(n log n) for the sort, Space O(n) for the output',
  },
  {
    id: 'insert-interval',
    patternId: 'merge-intervals',
    title: 'Insert Interval',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/insert-interval/',
    blurb: 'Add the intervals before, merge the overlapping middle, then add the rest.',
    prompt:
      'You are given a sorted, non-overlapping list of `intervals` and a `newInterval`. Insert `newInterval` so the result stays sorted and non-overlapping, merging where necessary.\n\nBecause the input is already sorted, sweep once: copy every interval that ends before `newInterval` starts, merge all intervals that overlap `newInterval` into it, then copy the remaining intervals that start after it ends.',
    examples: [
      { input: 'intervals = [[1,3],[6,9]], newInterval = [2,5]', output: '[[1,5],[6,9]]' },
      { input: 'intervals = [[1,2],[3,5],[6,7],[8,10],[12,16]], newInterval = [4,8]', output: '[[1,2],[3,10],[12,16]]' },
    ],
    functionName: 'insert',
    argNames: ['intervals', 'newInterval'],
    solutionCode: `function insert(intervals, newInterval) {
  const result = [];
  let i = 0;
  const n = intervals.length;
  // 1. Intervals that end before newInterval starts.
  while (i < n && intervals[i][1] < newInterval[0]) {
    result.push(intervals[i]);
    i++;
  }
  // 2. Merge all intervals overlapping newInterval.
  let [start, end] = newInterval;
  while (i < n && intervals[i][0] <= end) {
    start = Math.min(start, intervals[i][0]);
    end = Math.max(end, intervals[i][1]);
    i++;
  }
  result.push([start, end]);
  // 3. Remaining intervals that start after newInterval ends.
  while (i < n) {
    result.push(intervals[i]);
    i++;
  }
  return result;
}`,
    testCases: [
      { input: { intervals: [[1, 3], [6, 9]], newInterval: [2, 5] }, expected: [[1, 5], [6, 9]] },
      { input: { intervals: [[1, 2], [3, 5], [6, 7], [8, 10], [12, 16]], newInterval: [4, 8] }, expected: [[1, 2], [3, 10], [12, 16]] },
      { input: { intervals: [], newInterval: [5, 7] }, expected: [[5, 7]] },
      { input: { intervals: [[1, 5]], newInterval: [2, 3] }, expected: [[1, 5]] },
      { input: { intervals: [[3, 5], [8, 9]], newInterval: [1, 2] }, expected: [[1, 2], [3, 5], [8, 9]] },
    ],
    approach:
      'Split the work into three phases. Phase one appends every interval strictly to the left of `newInterval` (its end is below the new start). Phase two absorbs each interval that touches or overlaps the new one, expanding `start`/`end` to the min/max bounds, then pushes the merged result. Phase three appends everything strictly to the right.',
    complexity: 'Time O(n), Space O(n)',
  },
  {
    id: 'intervals-intersection',
    patternId: 'merge-intervals',
    title: 'Intervals Intersection',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/interval-list-intersections/',
    blurb: 'Walk both sorted lists together, emitting the overlap of the current pair.',
    prompt:
      'Given two lists of closed intervals, `A` and `B`, each sorted and internally disjoint, return the intersection of the two lists.\n\nUse two pointers, one per list. For the current pair the intersection (if any) runs from the larger start to the smaller end; record it when valid, then advance the pointer whose interval ends first.',
    examples: [
      {
        input: 'A = [[0,2],[5,10],[13,23],[24,25]], B = [[1,5],[8,12],[15,24],[25,26]]',
        output: '[[1,2],[5,5],[8,10],[15,23],[24,24],[25,25]]',
      },
      { input: 'A = [[1,3],[5,9]], B = []', output: '[]' },
    ],
    functionName: 'intervalIntersection',
    argNames: ['A', 'B'],
    solutionCode: `function intervalIntersection(A, B) {
  const result = [];
  let i = 0, j = 0;
  while (i < A.length && j < B.length) {
    const start = Math.max(A[i][0], B[j][0]);
    const end = Math.min(A[i][1], B[j][1]);
    if (start <= end) {
      result.push([start, end]);
    }
    // Advance whichever interval ends first.
    if (A[i][1] < B[j][1]) i++;
    else j++;
  }
  return result;
}`,
    testCases: [
      {
        input: { A: [[0, 2], [5, 10], [13, 23], [24, 25]], B: [[1, 5], [8, 12], [15, 24], [25, 26]] },
        expected: [[1, 2], [5, 5], [8, 10], [15, 23], [24, 24], [25, 25]],
      },
      { input: { A: [[1, 3], [5, 9]], B: [] }, expected: [] },
      { input: { A: [], B: [[1, 2]] }, expected: [] },
      { input: { A: [[1, 7]], B: [[3, 10]] }, expected: [[3, 7]] },
      { input: { A: [[1, 3], [5, 9]], B: [[1, 4], [6, 8]] }, expected: [[1, 3], [6, 8]] },
    ],
    approach:
      'Two intervals overlap only on `[max(startA, startB), min(endA, endB)]`; that range is real when its start does not exceed its end. After testing the current pair, the interval with the smaller end can never overlap any later interval in the other list, so advance its pointer. This single pass consumes both lists.',
    complexity: 'Time O(m + n), Space O(m + n) for the output',
  },
  {
    id: 'conflicting-appointments',
    patternId: 'merge-intervals',
    title: 'Conflicting Appointments',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/meeting-rooms/',
    blurb: 'Sort by start; if any appointment begins before the previous ends, they conflict.',
    prompt:
      'Given an array of appointment `intervals` as `[start, end]`, determine whether a person can attend **all** of them — i.e. return `true` only if no two appointments overlap.\n\nSort the appointments by start time and compare each one to its predecessor. If the current start falls before the previous end, two appointments collide and the answer is `false`.',
    examples: [
      { input: 'intervals = [[1,4],[2,5],[7,9]]', output: 'false', note: '[1,4] and [2,5] overlap' },
      { input: 'intervals = [[6,7],[2,4],[8,12]]', output: 'true', note: 'none overlap after sorting' },
    ],
    functionName: 'canAttendAll',
    argNames: ['intervals'],
    solutionCode: `function canAttendAll(intervals) {
  intervals.sort((a, b) => a[0] - b[0]);
  for (let i = 1; i < intervals.length; i++) {
    if (intervals[i][0] < intervals[i - 1][1]) {
      return false;
    }
  }
  return true;
}`,
    testCases: [
      { input: { intervals: [[1, 4], [2, 5], [7, 9]] }, expected: false },
      { input: { intervals: [[6, 7], [2, 4], [8, 12]] }, expected: true },
      { input: { intervals: [[1, 2], [2, 3]] }, expected: true },
      { input: { intervals: [[1, 10], [2, 3]] }, expected: false },
      { input: { intervals: [[5, 8], [1, 3]] }, expected: true },
    ],
    approach:
      'After sorting by start time, the only possible conflict for any appointment is with the one immediately before it. If a later appointment’s start is strictly less than the previous appointment’s end, their times overlap and attending all of them is impossible. Surviving the full scan means every appointment is disjoint.',
    complexity: 'Time O(n log n), Space O(1) ignoring the sort',
  },
  {
    id: 'minimum-meeting-rooms',
    patternId: 'merge-intervals',
    title: 'Minimum Meeting Rooms',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/meeting-rooms-ii/',
    blurb: 'Sort starts and ends separately; sweep a timeline counting concurrent meetings.',
    prompt:
      'Given meeting time `intervals` as `[start, end]`, return the minimum number of rooms required so that no two simultaneous meetings share a room.\n\nSeparate and sort all start times and all end times. Sweep through the starts: each time a meeting begins before the earliest ongoing meeting has ended, you need another room; the peak number of concurrent meetings is the answer.',
    examples: [
      { input: 'intervals = [[0,30],[5,10],[15,20]]', output: '2', note: '[0,30] overlaps both others' },
      { input: 'intervals = [[7,10],[2,4]]', output: '1', note: 'no overlap, one room suffices' },
    ],
    functionName: 'minMeetingRooms',
    argNames: ['intervals'],
    solutionCode: `function minMeetingRooms(intervals) {
  const n = intervals.length;
  if (n === 0) return 0;
  const starts = intervals.map((iv) => iv[0]).sort((a, b) => a - b);
  const ends = intervals.map((iv) => iv[1]).sort((a, b) => a - b);
  let rooms = 0, maxRooms = 0;
  let i = 0, j = 0;
  while (i < n) {
    if (starts[i] < ends[j]) {
      rooms++;
      maxRooms = Math.max(maxRooms, rooms);
      i++;
    } else {
      rooms--;
      j++;
    }
  }
  return maxRooms;
}`,
    testCases: [
      { input: { intervals: [[0, 30], [5, 10], [15, 20]] }, expected: 2 },
      { input: { intervals: [[7, 10], [2, 4]] }, expected: 1 },
      { input: { intervals: [[1, 5], [8, 9], [8, 9]] }, expected: 2 },
      { input: { intervals: [[1, 2], [2, 3], [3, 4]] }, expected: 1 },
      { input: { intervals: [] }, expected: 0 },
    ],
    approach:
      'Decouple starts and ends into two sorted timelines. Process every start in order: if the next meeting begins before the soonest end (`starts[i] < ends[j]`), it overlaps an active meeting and needs a new room; otherwise a meeting has freed a room, so advance the end pointer and release one. Tracking the running maximum of concurrent rooms yields the minimum count.',
    complexity: 'Time O(n log n), Space O(n)',
  },
  {
    id: 'maximum-cpu-load',
    patternId: 'merge-intervals',
    title: 'Maximum CPU Load',
    difficulty: 'Hard',
    blurb: 'Sort jobs by start, keep a min-heap of end times, and track the peak summed load of overlapping jobs.',
    prompt:
      'Each job is `[start, end, load]` describing when it runs and how much CPU it consumes while running. Several jobs can overlap in time, and at any instant the total CPU load is the sum of the loads of all jobs running at that moment. Return the **maximum** total CPU load reached at any point.\n\nSort the jobs by start time and sweep through them. A min-heap keyed by end time holds the currently running jobs; before adding a new job, evict every job that has already finished (its end is at or before the new job’s start) and subtract its load. The running sum after each insertion is a candidate for the peak.',
    examples: [
      { input: 'jobs = [[1,4,3],[2,5,4],[7,9,6]]', output: '7', note: 'jobs [1,4,3] and [2,5,4] overlap → load 3+4=7' },
      { input: 'jobs = [[6,7,10],[2,4,11],[8,12,15]]', output: '15', note: 'no two jobs overlap → peak is the largest single load' },
    ],
    functionName: 'findMaxCPULoad',
    argNames: ['jobs'],
    solutionCode: `function findMaxCPULoad(jobs) {
  class MinHeap {
    constructor() { this.data = []; }
    size() { return this.data.length; }
    peek() { return this.data[0]; }
    push(job) {
      this.data.push(job);
      let i = this.data.length - 1;
      while (i > 0) {
        const parent = (i - 1) >> 1;
        if (this.data[parent][1] <= this.data[i][1]) break;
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
          if (l < n && this.data[l][1] < this.data[smallest][1]) smallest = l;
          if (r < n && this.data[r][1] < this.data[smallest][1]) smallest = r;
          if (smallest === i) break;
          [this.data[smallest], this.data[i]] = [this.data[i], this.data[smallest]];
          i = smallest;
        }
      }
      return top;
    }
  }
  const sorted = [...jobs].sort((a, b) => a[0] - b[0]);
  const heap = new MinHeap();
  let currentLoad = 0, maxLoad = 0;
  for (const job of sorted) {
    while (heap.size() > 0 && job[0] >= heap.peek()[1]) {
      currentLoad -= heap.pop()[2];
    }
    heap.push(job);
    currentLoad += job[2];
    maxLoad = Math.max(maxLoad, currentLoad);
  }
  return maxLoad;
}`,
    testCases: [
      { input: { jobs: [[1, 4, 3], [2, 5, 4], [7, 9, 6]] }, expected: 7 },
      { input: { jobs: [[6, 7, 10], [2, 4, 11], [8, 12, 15]] }, expected: 15 },
      { input: { jobs: [[1, 4, 2], [2, 4, 1], [3, 6, 5]] }, expected: 8 },
      { input: { jobs: [[1, 2, 3], [3, 4, 4]] }, expected: 4 },
      { input: { jobs: [[1, 2, 5]] }, expected: 5 },
    ],
    approach:
      'This is the meeting-rooms sweep with a twist: instead of counting concurrent jobs you sum their loads. Sort by start so jobs enter in chronological order. The min-heap ordered by end time always exposes the job that frees up soonest, so before processing a new job you pop every finished job (`job.start >= heap.peek().end`) and subtract its load. After pushing the new job and adding its load, the running total is the concurrent load over that job’s opening instant — track its maximum.',
    complexity: 'Time O(n log n), Space O(n)',
  },
  {
    id: 'employee-free-time',
    patternId: 'merge-intervals',
    title: 'Employee Free Time',
    difficulty: 'Hard',
    blurb: 'Flatten every employee’s schedule into one list, sort by start, and report the gaps between merged busy blocks.',
    prompt:
      'You are given the working `schedule` of several employees as a list, where each employee is itself a list of non-overlapping, sorted `[start, end]` busy intervals. Return the finite list of intervals representing the **free time common to all employees** — the gaps when every employee is simultaneously available.\n\nFlatten all intervals into a single list and sort by start time. Walk the sorted intervals while tracking the farthest end seen so far; whenever the next interval starts after that running end, the span between them is a shared free interval.',
    examples: [
      { input: 'schedule = [[[1,3],[5,6]],[[2,3],[6,8]]]', output: '[[3,5]]', note: 'everyone is free from 3 to 5' },
      { input: 'schedule = [[[1,3],[6,7]],[[2,4]],[[2,5],[9,12]]]', output: '[[5,6],[7,9]]' },
    ],
    functionName: 'findEmployeeFreeTime',
    argNames: ['schedule'],
    solutionCode: `function findEmployeeFreeTime(schedule) {
  const all = [];
  for (const employee of schedule) {
    for (const interval of employee) all.push(interval);
  }
  all.sort((a, b) => a[0] - b[0]);
  const result = [];
  if (all.length === 0) return result;
  let prevEnd = all[0][1];
  for (let i = 1; i < all.length; i++) {
    const start = all[i][0], end = all[i][1];
    if (start > prevEnd) {
      result.push([prevEnd, start]);
      prevEnd = end;
    } else {
      prevEnd = Math.max(prevEnd, end);
    }
  }
  return result;
}`,
    testCases: [
      { input: { schedule: [[[1, 3], [5, 6]], [[2, 3], [6, 8]]] }, expected: [[3, 5]] },
      { input: { schedule: [[[1, 3], [6, 7]], [[2, 4]], [[2, 5], [9, 12]]] }, expected: [[5, 6], [7, 9]] },
      { input: { schedule: [[[1, 3]], [[2, 4]], [[3, 5], [7, 9]]] }, expected: [[5, 7]] },
      { input: { schedule: [[[1, 2]], [[3, 4]]] }, expected: [[2, 3]] },
      { input: { schedule: [[[1, 5]], [[2, 3]]] }, expected: [] },
    ],
    approach:
      'Common free time is simply the gaps left after merging everybody’s busy intervals together — the employee grouping is irrelevant once flattened. Sort the combined list by start time and keep `prevEnd`, the rightmost busy point covered so far. If the next interval begins strictly after `prevEnd`, nobody is busy in `[prevEnd, start]`, so it is free time; otherwise the interval overlaps or abuts the current block and only extends `prevEnd`.',
    complexity: 'Time O(n log n), Space O(n)',
  },
  {
    id: 'all-conflicting-appointments',
    patternId: 'merge-intervals',
    title: 'All Conflicting Appointments',
    difficulty: 'Medium',
    blurb: 'Sort appointments by start, then collect every pair whose times actually overlap.',
    prompt:
      'Given a list of `appointments` as `[start, end]` intervals, return every pair of appointments that conflict (overlap in time). Each returned pair is `[earlier, later]`, ordered by start time.\n\nSort the appointments by start time so comparisons are directional, then test pairs: two appointments overlap when each one begins before the other ends (`a.start < b.end && b.start < a.end`).',
    examples: [
      { input: 'appointments = [[4,5],[2,3],[3,6],[5,7],[7,8]]', output: '[[[3,6],[4,5]],[[3,6],[5,7]]]', note: '[3,6] overlaps both [4,5] and [5,7]' },
      { input: 'appointments = [[1,4],[2,5],[7,9]]', output: '[[[1,4],[2,5]]]' },
    ],
    functionName: 'findAllConflictingAppointments',
    argNames: ['appointments'],
    unordered: true,
    solutionCode: `function findAllConflictingAppointments(appointments) {
  const sorted = [...appointments].sort((a, b) => a[0] - b[0]);
  const conflicts = [];
  for (let i = 0; i < sorted.length; i++) {
    for (let j = i + 1; j < sorted.length; j++) {
      if (sorted[i][0] < sorted[j][1] && sorted[j][0] < sorted[i][1]) {
        conflicts.push([sorted[i], sorted[j]]);
      }
    }
  }
  return conflicts;
}`,
    testCases: [
      { input: { appointments: [[4, 5], [2, 3], [3, 6], [5, 7], [7, 8]] }, expected: [[[3, 6], [4, 5]], [[3, 6], [5, 7]]] },
      { input: { appointments: [[1, 4], [2, 5], [7, 9]] }, expected: [[[1, 4], [2, 5]]] },
      { input: { appointments: [[1, 2], [3, 4], [5, 6]] }, expected: [] },
      { input: { appointments: [[1, 5], [2, 3], [4, 6]] }, expected: [[[1, 5], [2, 3]], [[1, 5], [4, 6]]] },
      { input: { appointments: [[1, 2]] }, expected: [] },
    ],
    approach:
      'Sorting by start time makes overlap detection one-directional: for any pair `i < j`, appointment `i` starts no later than `j`, so they conflict exactly when `j` starts before `i` ends and `i` starts before `j` ends. A double loop over the sorted list collects each conflicting pair as `[earlier, later]`. The set of conflicts is order-independent, so the grader compares it as an unordered collection.',
    complexity: 'Time O(n^2), Space O(n) for the output',
  },
];
