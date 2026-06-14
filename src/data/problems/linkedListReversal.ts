import type { Problem } from '@/types';

export const linkedListReversalProblems: Problem[] = [
  {
    id: 'reverse-linkedlist',
    patternId: 'linkedlist-reversal',
    title: 'Reverse a LinkedList',
    difficulty: 'Easy',
    leetcodeUrl: 'https://leetcode.com/problems/reverse-linked-list/',
    blurb: 'Flip each next pointer in place using three running references.',
    prompt:
      'Given the `head` of a singly linked list, reverse the list and return the new head.\n\nWalk the list once, and for every node redirect its `next` pointer to the node that came before it. Track `prev`, the current node, and the upcoming `next` so the chain is never lost mid-flip.',
    examples: [
      { input: 'head = [1,2,3,4,5]', output: '[5,4,3,2,1]' },
      { input: 'head = [1,2]', output: '[2,1]' },
      { input: 'head = []', output: '[]', note: 'empty list stays empty' },
    ],
    functionName: 'reverseList',
    argNames: ['head'],
    argTypes: { head: 'list' },
    returnType: 'list',
    solutionCode: `// class ListNode { constructor(val) { this.val = val; this.next = null; } }
function reverseList(head) {
  let prev = null;
  let curr = head;
  while (curr) {
    const next = curr.next;
    curr.next = prev;
    prev = curr;
    curr = next;
  }
  return prev;
}`,
    testCases: [
      { input: { head: [1, 2, 3, 4, 5] }, expected: [5, 4, 3, 2, 1] },
      { input: { head: [1, 2] }, expected: [2, 1] },
      { input: { head: [] }, expected: [] },
      { input: { head: [7] }, expected: [7] },
      { input: { head: [1, 2, 3] }, expected: [3, 2, 1] },
    ],
    approach:
      'Maintain `prev` (already-reversed portion) and `curr` (node being processed). Each iteration stashes `curr.next` in `next`, points `curr.next` back at `prev`, then slides both pointers forward. When `curr` falls off the end, `prev` holds the new head of the fully reversed list.',
    complexity: 'Time O(n), Space O(1)',
  },
  {
    id: 'reverse-sublist',
    patternId: 'linkedlist-reversal',
    title: 'Reverse a Sub-list',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/reverse-linked-list-ii/',
    blurb: 'Reverse only the nodes between positions p and q, then reconnect the ends.',
    prompt:
      'Given the `head` of a list and two positions `p` and `q` (1-indexed, `p <= q`), reverse the nodes from position `p` to position `q` and return the modified list.\n\nWalk to the node just before `p`, reverse the segment of length `q − p + 1` in place, then stitch the reversed piece back to the untouched portions on both sides. A dummy head keeps the logic uniform when `p` is `1`.',
    examples: [
      { input: 'head = [1,2,3,4,5], p = 2, q = 4', output: '[1,4,3,2,5]' },
      { input: 'head = [5], p = 1, q = 1', output: '[5]' },
    ],
    functionName: 'reverseBetween',
    argNames: ['head', 'p', 'q'],
    argTypes: { head: 'list' },
    returnType: 'list',
    solutionCode: `// class ListNode { constructor(val) { this.val = val; this.next = null; } }
function reverseBetween(head, p, q) {
  if (!head || p === q) return head;
  const dummy = new ListNode(0);
  dummy.next = head;
  let prev = dummy;
  // Move prev to the node just before position p.
  for (let i = 0; i < p - 1; i++) {
    prev = prev.next;
  }
  // Reverse the sublist from p to q.
  const curr = prev.next;
  for (let i = 0; i < q - p; i++) {
    const next = curr.next;
    curr.next = next.next;
    next.next = prev.next;
    prev.next = next;
  }
  return dummy.next;
}`,
    testCases: [
      { input: { head: [1, 2, 3, 4, 5], p: 2, q: 4 }, expected: [1, 4, 3, 2, 5] },
      { input: { head: [5], p: 1, q: 1 }, expected: [5] },
      { input: { head: [1, 2, 3, 4, 5], p: 1, q: 5 }, expected: [5, 4, 3, 2, 1] },
      { input: { head: [1, 2, 3], p: 1, q: 2 }, expected: [2, 1, 3] },
      { input: { head: [1, 2, 3, 4], p: 2, q: 3 }, expected: [1, 3, 2, 4] },
    ],
    approach:
      'Anchor `prev` at the node directly before position `p` using a dummy head so position `1` needs no special case. The first node of the segment (`curr`) stays put while each following node is repeatedly spliced out and reinserted right after `prev` — a head-insertion that reverses the segment. `curr` naturally becomes the new tail of the reversed block, already linked to the remainder.',
    complexity: 'Time O(n), Space O(1)',
  },
  {
    id: 'reverse-k-group',
    patternId: 'linkedlist-reversal',
    title: 'Reverse every K-element Sub-list',
    difficulty: 'Hard',
    leetcodeUrl: 'https://leetcode.com/problems/reverse-nodes-in-k-group/',
    blurb: 'Reverse the list k nodes at a time, leaving any trailing remainder as-is.',
    prompt:
      'Given the `head` of a linked list, reverse the nodes `k` at a time and return the modified list. If the number of nodes is not a multiple of `k`, the leftover nodes at the end stay in their original order.\n\nProcess the list in blocks: check that `k` nodes remain, reverse that block, connect it to the previously reversed portion, and advance to the next block.',
    examples: [
      { input: 'head = [1,2,3,4,5], k = 2', output: '[2,1,4,3,5]', note: 'final node left alone' },
      { input: 'head = [1,2,3,4,5], k = 3', output: '[3,2,1,4,5]' },
    ],
    functionName: 'reverseKGroup',
    argNames: ['head', 'k'],
    argTypes: { head: 'list' },
    returnType: 'list',
    solutionCode: `// class ListNode { constructor(val) { this.val = val; this.next = null; } }
function reverseKGroup(head, k) {
  // Verify there are at least k nodes left.
  let node = head;
  for (let i = 0; i < k; i++) {
    if (!node) return head;
    node = node.next;
  }
  // Reverse the first k nodes.
  let prev = null;
  let curr = head;
  for (let i = 0; i < k; i++) {
    const next = curr.next;
    curr.next = prev;
    prev = curr;
    curr = next;
  }
  // head is now the tail of this block; link it to the recursively reversed rest.
  head.next = reverseKGroup(curr, k);
  return prev;
}`,
    testCases: [
      { input: { head: [1, 2, 3, 4, 5], k: 2 }, expected: [2, 1, 4, 3, 5] },
      { input: { head: [1, 2, 3, 4, 5], k: 3 }, expected: [3, 2, 1, 4, 5] },
      { input: { head: [1, 2, 3, 4, 5, 6], k: 2 }, expected: [2, 1, 4, 3, 6, 5] },
      { input: { head: [1, 2, 3], k: 1 }, expected: [1, 2, 3] },
      { input: { head: [1, 2], k: 3 }, expected: [1, 2] },
    ],
    approach:
      'For each block, first confirm `k` nodes exist; if not, return the block untouched. Reverse exactly `k` nodes with the standard three-pointer flip, after which `prev` is the new block head and the original `head` is the block tail. Recurse on the remaining list and attach its returned head to that tail, chaining all reversed blocks together.',
    complexity: 'Time O(n), Space O(n / k) recursion depth',
  },
  {
    id: 'rotate-linkedlist',
    patternId: 'linkedlist-reversal',
    title: 'Rotate a LinkedList',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/rotate-list/',
    blurb: 'Close the list into a ring, then break it at the new tail computed from k mod n.',
    prompt:
      'Given the `head` of a linked list, rotate the list to the right by `k` places. With large `k`, only `k % n` rotations actually matter, where `n` is the list length.\n\nMeasure the length and connect the tail to the head to form a ring. The new tail sits `n − (k % n)` nodes from the start; cut the ring just after it and the node following becomes the new head.',
    examples: [
      { input: 'head = [1,2,3,4,5], k = 2', output: '[4,5,1,2,3]' },
      { input: 'head = [0,1,2], k = 4', output: '[2,0,1]', note: 'k % 3 = 1 effective rotation' },
    ],
    functionName: 'rotateRight',
    argNames: ['head', 'k'],
    argTypes: { head: 'list' },
    returnType: 'list',
    solutionCode: `// class ListNode { constructor(val) { this.val = val; this.next = null; } }
function rotateRight(head, k) {
  if (!head || !head.next || k === 0) return head;
  // Measure length and find the current tail.
  let length = 1;
  let tail = head;
  while (tail.next) {
    tail = tail.next;
    length++;
  }
  // Effective rotations; if a multiple of length, nothing changes.
  k = k % length;
  if (k === 0) return head;
  // Make it circular, then locate the new tail.
  tail.next = head;
  let stepsToNewTail = length - k;
  let newTail = head;
  for (let i = 1; i < stepsToNewTail; i++) {
    newTail = newTail.next;
  }
  const newHead = newTail.next;
  newTail.next = null;
  return newHead;
}`,
    testCases: [
      { input: { head: [1, 2, 3, 4, 5], k: 2 }, expected: [4, 5, 1, 2, 3] },
      { input: { head: [0, 1, 2], k: 4 }, expected: [2, 0, 1] },
      { input: { head: [1, 2, 3, 4, 5], k: 0 }, expected: [1, 2, 3, 4, 5] },
      { input: { head: [1, 2], k: 3 }, expected: [2, 1] },
      { input: { head: [1], k: 99 }, expected: [1] },
    ],
    approach:
      'Count the nodes while walking to the tail, then reduce `k` modulo the length so redundant full turns are skipped. Link the tail back to the head to make a cycle, which lets any node become the new head simply by cutting in the right place. The new tail is `length − k` steps from the original head; sever its `next` and return the node after it.',
    complexity: 'Time O(n), Space O(1)',
  },
  {
    id: 'reverse-alternating-k-group',
    patternId: 'linkedlist-reversal',
    title: 'Reverse Alternating K-element Sub-list',
    difficulty: 'Medium',
    blurb: 'Reverse the first k nodes, leave the next k untouched, and keep alternating to the end.',
    prompt:
      'Given the `head` of a linked list and an integer `k`, reverse every **alternate** group of `k` nodes. Reverse the first `k` nodes, leave the next `k` as they are, reverse the following `k`, and so on. If fewer than `k` nodes remain in a group that should be reversed, reverse whatever is left.\n\nWalk the list group by group: reverse one block with the three-pointer flip, stitch it to the part before and after it, then skip the next `k` nodes without touching them before repeating.',
    examples: [
      { input: 'head = [1,2,3,4,5,6,7,8], k = 2', output: '[2,1,3,4,6,5,7,8]', note: 'reverse [1,2] and [5,6]; leave [3,4] and [7,8]' },
      { input: 'head = [1,2,3,4,5], k = 2', output: '[2,1,3,4,5]' },
    ],
    functionName: 'reverseAlternateKElements',
    argNames: ['head', 'k'],
    argTypes: { head: 'list' },
    returnType: 'list',
    solutionCode: `// class ListNode { constructor(val) { this.val = val; this.next = null; } }
function reverseAlternateKElements(head, k) {
  if (k <= 1 || !head) return head;
  let prev = null;
  let current = head;
  while (current) {
    const lastNodeOfPreviousPart = prev;
    // After reversing, this becomes the tail of the reversed block.
    const lastNodeOfSubList = current;
    // Reverse up to k nodes.
    let i = 0;
    while (current && i < k) {
      const next = current.next;
      current.next = prev;
      prev = current;
      current = next;
      i++;
    }
    // Connect the reversed block to the part before it.
    if (lastNodeOfPreviousPart) {
      lastNodeOfPreviousPart.next = prev;
    } else {
      head = prev;
    }
    // Connect the block's tail to the next (untouched) part.
    lastNodeOfSubList.next = current;
    // Skip k nodes without reversing them.
    i = 0;
    prev = lastNodeOfSubList;
    while (current && i < k) {
      prev = current;
      current = current.next;
      i++;
    }
  }
  return head;
}`,
    testCases: [
      { input: { head: [1, 2, 3, 4, 5, 6, 7, 8], k: 2 }, expected: [2, 1, 3, 4, 6, 5, 7, 8] },
      { input: { head: [1, 2, 3, 4, 5], k: 2 }, expected: [2, 1, 3, 4, 5] },
      { input: { head: [1, 2, 3, 4, 5, 6], k: 3 }, expected: [3, 2, 1, 4, 5, 6] },
      { input: { head: [1, 2, 3, 4, 5], k: 1 }, expected: [1, 2, 3, 4, 5] },
      { input: { head: [1, 2, 3], k: 5 }, expected: [3, 2, 1] },
    ],
    approach:
      'It is the K-group reversal with a skip baked in. Reverse a block of `k` with the standard three-pointer flip — afterwards `prev` is the new block head and the original first node (`lastNodeOfSubList`) is the block tail. Splice the block back in by pointing the previous part at `prev` and the block tail at the node where reversal stopped. Then advance `k` nodes without reversing, leaving `prev` on the last skipped node so the next block links up correctly.',
    complexity: 'Time O(n), Space O(1)',
  },
];
