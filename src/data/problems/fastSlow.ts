import type { Problem } from '@/types';

export const fastSlowProblems: Problem[] = [
  {
    id: 'linkedlist-cycle',
    patternId: 'fast-slow',
    title: 'LinkedList Cycle',
    difficulty: 'Easy',
    leetcodeUrl: 'https://leetcode.com/problems/linked-list-cycle/',
    blurb: 'Detect a cycle using a slow and a fast pointer.',
    prompt:
      'Given the `head` of a singly linked list, return `true` if it has a cycle, otherwise `false`. A cycle exists if some node can be reached again by continuously following the `next` pointer.\n\nWalk two pointers through the list — `slow` one step at a time and `fast` two steps at a time. If the list loops, the fast pointer wraps around and eventually collides with the slow one; if it falls off the end, there is no cycle.',
    examples: [
      { input: 'head = [3,2,0,-4], tail connects to index 1', output: 'true', note: 'tail links back to the node with value 2' },
      { input: 'head = [1,2], tail connects to index 0', output: 'true' },
      { input: 'head = [1]', output: 'false', note: 'single node, no cycle' },
    ],
    functionName: 'hasCycle',
    argNames: ['head'],
    argTypes: { head: 'listCycle' },
    solutionCode: `// class ListNode { constructor(val) { this.val = val; this.next = null; } }
function hasCycle(head) {
  let slow = head, fast = head;
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
    if (slow === fast) return true;
  }
  return false;
}`,
    testCases: [
      { input: { head: { values: [3, 2, 0, -4], pos: 1 } }, expected: true },
      { input: { head: { values: [1, 2], pos: 0 } }, expected: true },
      { input: { head: { values: [1], pos: -1 } }, expected: false },
      { input: { head: { values: [1, 2, 3, 4], pos: -1 } }, expected: false },
      { input: { head: { values: [1], pos: 0 } }, expected: true },
    ],
    approach:
      'Advance `slow` by one node and `fast` by two nodes each iteration. If a cycle is present the gap between them shrinks by one every step, so `fast` is guaranteed to lap and meet `slow` inside the loop. If `fast` (or `fast.next`) becomes `null`, the list terminates and there is no cycle.',
    complexity: 'Time O(n), Space O(1)',
  },
  {
    id: 'start-of-cycle',
    patternId: 'fast-slow',
    title: 'Start of LinkedList Cycle',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/linked-list-cycle-ii/',
    blurb: 'Find the node where the cycle begins, or null if none exists.',
    prompt:
      'Given the `head` of a linked list, return the node where the cycle begins. If there is no cycle, return `null`.\n\nFirst detect a meeting point with the slow/fast technique. Then reset one pointer to the head and advance both one step at a time — they meet exactly at the cycle entrance.',
    examples: [
      { input: 'head = [3,2,0,-4], tail connects to index 1', output: 'node with value 2' },
      { input: 'head = [1,2], tail connects to index 0', output: 'node with value 1' },
      { input: 'head = [1]', output: 'null', note: 'no cycle' },
    ],
    functionName: 'detectCycle',
    argNames: ['head'],
    argTypes: { head: 'listCycle' },
    returnType: 'nodeVal',
    solutionCode: `// class ListNode { constructor(val) { this.val = val; this.next = null; } }
function detectCycle(head) {
  let slow = head, fast = head;
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
    if (slow === fast) {
      let ptr = head;
      while (ptr !== slow) {
        ptr = ptr.next;
        slow = slow.next;
      }
      return ptr;
    }
  }
  return null;
}`,
    testCases: [
      { input: { head: { values: [3, 2, 0, -4], pos: 1 } }, expected: 2 },
      { input: { head: { values: [1, 2], pos: 0 } }, expected: 1 },
      { input: { head: { values: [1], pos: -1 } }, expected: null },
      { input: { head: { values: [1, 2, 3, 4, 5], pos: 2 } }, expected: 3 },
      { input: { head: { values: [1, 2], pos: -1 } }, expected: null },
    ],
    approach:
      'Use Floyd’s algorithm to find a meeting point inside the loop. The distance from the head to the cycle start equals the distance from the meeting point to the cycle start (both measured forward). So move one pointer back to `head`, keep the other at the meeting point, and step both by one — their meeting node is the cycle’s entry.',
    complexity: 'Time O(n), Space O(1)',
  },
  {
    id: 'happy-number',
    patternId: 'fast-slow',
    title: 'Happy Number',
    difficulty: 'Easy',
    leetcodeUrl: 'https://leetcode.com/problems/happy-number/',
    blurb: 'Use fast/slow pointers on the digit-square-sum sequence to detect a loop.',
    prompt:
      'A number is **happy** if repeatedly replacing it with the sum of the squares of its digits eventually reaches `1`. Numbers that are not happy loop endlessly in a cycle that never includes `1`.\n\nTreat each number as a node whose `next` is its digit-square sum. Run a slow and a fast pointer over this implicit sequence: if they meet at `1` the number is happy, otherwise they meet inside a cycle and it is not.',
    examples: [
      { input: 'n = 19', output: 'true', note: '1²+9²=82 → 68 → 100 → 1' },
      { input: 'n = 2', output: 'false', note: 'falls into a non-1 cycle' },
    ],
    functionName: 'isHappy',
    argNames: ['n'],
    solutionCode: `function isHappy(n) {
  const squareSum = (num) => {
    let sum = 0;
    while (num > 0) {
      const d = num % 10;
      sum += d * d;
      num = Math.floor(num / 10);
    }
    return sum;
  };
  let slow = n, fast = n;
  do {
    slow = squareSum(slow);
    fast = squareSum(squareSum(fast));
  } while (slow !== fast);
  return slow === 1;
}`,
    testCases: [
      { input: { n: 19 }, expected: true },
      { input: { n: 2 }, expected: false },
      { input: { n: 1 }, expected: true },
      { input: { n: 7 }, expected: true },
      { input: { n: 4 }, expected: false },
    ],
    approach:
      'The digit-square-sum process forms a sequence that must eventually cycle (values stay bounded). Model it like a linked list where each value points to its next sum, then apply Floyd’s cycle detection. `slow` takes one square-sum step and `fast` takes two; when they meet, the number is happy iff that meeting value is `1`.',
    complexity: 'Time O(log n) per step, overall effectively O(log n), Space O(1)',
  },
  {
    id: 'middle-of-linkedlist',
    patternId: 'fast-slow',
    title: 'Middle of the LinkedList',
    difficulty: 'Easy',
    leetcodeUrl: 'https://leetcode.com/problems/middle-of-the-linked-list/',
    blurb: 'Find the middle node in one pass with two pointers.',
    prompt:
      'Given the `head` of a singly linked list, return the middle node. If there are two middle nodes (even length), return the second one.\n\nAdvance `fast` twice as quickly as `slow`. By the time `fast` runs off the end, `slow` sits at the midpoint — no length count required.',
    examples: [
      { input: 'head = [1,2,3,4,5]', output: 'node with value 3' },
      { input: 'head = [1,2,3,4,5,6]', output: 'node with value 4', note: 'second of the two middles' },
    ],
    functionName: 'middleNode',
    argNames: ['head'],
    argTypes: { head: 'list' },
    returnType: 'list',
    solutionCode: `// class ListNode { constructor(val) { this.val = val; this.next = null; } }
function middleNode(head) {
  let slow = head, fast = head;
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
  }
  return slow;
}`,
    testCases: [
      { input: { head: [1, 2, 3, 4, 5] }, expected: [3, 4, 5] },
      { input: { head: [1, 2, 3, 4, 5, 6] }, expected: [4, 5, 6] },
      { input: { head: [1] }, expected: [1] },
      { input: { head: [1, 2] }, expected: [2] },
      { input: { head: [1, 2, 3] }, expected: [2, 3] },
    ],
    approach:
      'Move `slow` one node and `fast` two nodes per iteration. When `fast` reaches the end, it has covered twice the distance of `slow`, so `slow` is at the middle. For even-length lists the loop condition naturally leaves `slow` on the second middle node.',
    complexity: 'Time O(n), Space O(1)',
  },
  {
    id: 'palindrome-linkedlist',
    patternId: 'fast-slow',
    title: 'Palindrome LinkedList',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/palindrome-linked-list/',
    blurb: 'Find the middle, reverse the second half, then compare both halves.',
    prompt:
      'Given the `head` of a singly linked list, return `true` if it reads the same forwards and backwards.\n\nUse fast/slow pointers to locate the middle, reverse the second half in place, then walk the first and reversed-second halves together comparing values. This runs in O(n) time and O(1) extra space.',
    examples: [
      { input: 'head = [1,2,2,1]', output: 'true' },
      { input: 'head = [1,2,3,2,1]', output: 'true' },
      { input: 'head = [1,2]', output: 'false' },
    ],
    functionName: 'isPalindrome',
    argNames: ['head'],
    argTypes: { head: 'list' },
    solutionCode: `// class ListNode { constructor(val) { this.val = val; this.next = null; } }
function isPalindrome(head) {
  // 1. Find the middle (slow ends at start of second half).
  let slow = head, fast = head;
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
  }
  // 2. Reverse the second half.
  let prev = null;
  while (slow) {
    const next = slow.next;
    slow.next = prev;
    prev = slow;
    slow = next;
  }
  // 3. Compare the first half with the reversed second half.
  let left = head, right = prev;
  while (right) {
    if (left.val !== right.val) return false;
    left = left.next;
    right = right.next;
  }
  return true;
}`,
    testCases: [
      { input: { head: [1, 2, 2, 1] }, expected: true },
      { input: { head: [1, 2, 3, 2, 1] }, expected: true },
      { input: { head: [1, 2] }, expected: false },
      { input: { head: [1] }, expected: true },
      { input: { head: [1, 2, 3, 4] }, expected: false },
    ],
    approach:
      'Locate the midpoint with the slow/fast walk, then reverse the list from `slow` onward so the back half points backward. Compare node values from the original head and the reversed tail in lockstep; any mismatch means it is not a palindrome. The reversed half being a shorter-or-equal length lets us stop when `right` is exhausted.',
    complexity: 'Time O(n), Space O(1)',
  },
  {
    id: 'cycle-length',
    patternId: 'fast-slow',
    title: 'LinkedList Cycle Length',
    difficulty: 'Easy',
    blurb: 'Once the pointers meet inside a cycle, loop once more to measure it.',
    prompt:
      'Given the head of a LinkedList that contains a cycle, find the **length of the cycle**. Return `0` if there is no cycle.\n\nThe input is given as `{ values, pos }`: a list of node values and the index `pos` that the last node links back to (`pos = -1` means no cycle).\n\nDetect the cycle with slow/fast pointers; from their meeting point, walk around the loop once to count its nodes.',
    examples: [
      { input: 'values = [1,2,3,4,5,6], pos = 3', output: '3', note: 'cycle is 4→5→6→4' },
      { input: 'values = [1,2,3,4,5,6], pos = 4', output: '2', note: 'cycle is 5→6→5' },
    ],
    functionName: 'findCycleLength',
    argNames: ['head'],
    argTypes: { head: 'listCycle' },
    solutionCode: `// class ListNode { constructor(val) { this.val = val; this.next = null; } }
function findCycleLength(head) {
  let slow = head, fast = head;
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
    if (slow === fast) {              // meeting point is inside the cycle
      return calculateCycleLength(slow);
    }
  }
  return 0;                          // fast hit the end → no cycle
}

function calculateCycleLength(meetingNode) {
  let current = meetingNode, count = 0;
  do {
    current = current.next;
    count++;
  } while (current !== meetingNode);  // came back around → full loop counted
  return count;
}`,
    testCases: [
      { input: { head: { values: [1, 2, 3, 4, 5, 6], pos: 3 } }, expected: 3 },
      { input: { head: { values: [1, 2, 3, 4, 5, 6], pos: 4 } }, expected: 2 },
      { input: { head: { values: [1, 2, 3, 4, 5, 6], pos: 0 } }, expected: 6 },
      { input: { head: { values: [1, 2, 3], pos: -1 } }, expected: 0 },
      { input: { head: { values: [1], pos: 0 } }, expected: 1 },
    ],
    approach:
      'Use Floyd’s tortoise-and-hare to land on a node that is guaranteed to be inside the cycle. From that meeting node, keep a single pointer moving forward and count steps until it returns to the start — that count is the cycle length. If the fast pointer ever reaches the end, there is no cycle and the length is zero.',
    complexity: 'Time O(n), Space O(1)',
  },
  {
    id: 'reorder-list',
    patternId: 'fast-slow',
    title: 'Rearrange a LinkedList',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/reorder-list/',
    blurb: 'Split at the middle, reverse the back half, then weave the two halves together.',
    prompt:
      'Given the head of a singly LinkedList, rearrange it so the nodes appear in the order `L0 → Ln → L1 → Ln-1 → L2 → Ln-2 → …`. Do it in place by only rewiring `next` pointers, then return the new head.\n\nFind the middle with slow/fast pointers, reverse the second half, and merge the two halves one node at a time.',
    examples: [
      { input: 'head = [2,4,6,8,10,12]', output: '[2,12,4,10,6,8]' },
      { input: 'head = [1,2,3,4,5]', output: '[1,5,2,4,3]' },
    ],
    functionName: 'reorder',
    argNames: ['head'],
    argTypes: { head: 'list' },
    returnType: 'list',
    solutionCode: `// class ListNode { constructor(val) { this.val = val; this.next = null; } }
function reorder(head) {
  if (!head || !head.next) return head;
  // 1. find the middle (slow stops at the start of the second half)
  let slow = head, fast = head;
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
  }
  // 2. reverse the second half
  let prev = null, curr = slow;
  while (curr) {
    const next = curr.next;
    curr.next = prev;
    prev = curr;
    curr = next;
  }
  // 3. weave first half and reversed second half together
  let first = head, second = prev;
  while (second.next) {
    let temp = first.next; first.next = second; first = temp;
    temp = second.next; second.next = first; second = temp;
  }
  return head;
}`,
    testCases: [
      { input: { head: [2, 4, 6, 8, 10, 12] }, expected: [2, 12, 4, 10, 6, 8] },
      { input: { head: [1, 2, 3, 4, 5] }, expected: [1, 5, 2, 4, 3] },
      { input: { head: [1, 2, 3, 4] }, expected: [1, 4, 2, 3] },
      { input: { head: [1, 2] }, expected: [1, 2] },
      { input: { head: [1] }, expected: [1] },
    ],
    approach:
      'Three classic sub-steps compose the answer. Slow/fast pointers locate the midpoint; reversing the back half makes its last node reachable first; then a merge interleaves one node from the front and one from the reversed back until they meet. All rewiring is in place, so it runs in O(n) time and O(1) extra space.',
    complexity: 'Time O(n), Space O(1)',
  },
  {
    id: 'circular-array-loop',
    patternId: 'fast-slow',
    title: 'Cycle in a Circular Array',
    difficulty: 'Hard',
    leetcodeUrl: 'https://leetcode.com/problems/circular-array-loop/',
    blurb: 'Run fast/slow over index jumps, valid only while the direction never flips.',
    prompt:
      'Given a circular array `arr` of non-zero integers, each value is a jump: positive moves forward, negative moves backward, wrapping around the ends. Determine if the array has a **cycle** of length greater than 1 where every move is in the **same direction**.\n\nFor each start, run slow/fast pointers over the index jumps, abandoning a path the moment the direction flips or a jump lands on its own index.',
    examples: [
      { input: 'arr = [1,2,-1,2,2]', output: 'true' },
      { input: 'arr = [2,1,-1,-2]', output: 'false', note: 'directions flip' },
    ],
    functionName: 'circularArrayLoop',
    argNames: ['arr'],
    solutionCode: `function circularArrayLoop(arr) {
  const n = arr.length;
  for (let i = 0; i < n; i++) {
    const isForward = arr[i] >= 0;     // direction this attempt must keep
    let slow = i, fast = i;
    while (true) {
      slow = findNextIndex(arr, isForward, slow);       // 1 step
      fast = findNextIndex(arr, isForward, fast);        // 2 steps
      if (fast !== -1) fast = findNextIndex(arr, isForward, fast);
      if (slow === -1 || fast === -1 || slow === fast) break;
    }
    if (slow !== -1 && slow === fast) return true;        // cycle > 1
  }
  return false;
}

function findNextIndex(arr, isForward, currentIndex) {
  const direction = arr[currentIndex] >= 0;
  if (direction !== isForward) return -1;                // changed direction
  const n = arr.length;
  const nextIndex = (((currentIndex + arr[currentIndex]) % n) + n) % n;
  if (nextIndex === currentIndex) return -1;             // single-element loop
  return nextIndex;
}`,
    testCases: [
      { input: { arr: [1, 2, -1, 2, 2] }, expected: true },
      { input: { arr: [2, 2, -1, 2] }, expected: true },
      { input: { arr: [2, 1, -1, -2] }, expected: false },
      { input: { arr: [1, 1, 1] }, expected: true },
      { input: { arr: [1, -1] }, expected: false },
    ],
    approach:
      'Treat each value as a directed jump and look for a same-direction loop. Starting from every index, advance a slow pointer one jump and a fast pointer two; a helper computes the next index with modular wrap-around and returns -1 whenever the direction flips or a jump points to itself (a length-1 loop, which is disallowed). If slow and fast ever coincide on a valid path, a qualifying cycle exists.',
    complexity: 'Time O(n²) worst case, Space O(1)',
  },
];
