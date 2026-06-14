/**
 * Beginner-friendly "DSA Concepts" content. Plain-English, analogy-first
 * explanations of the core data structures plus a Big-O primer. Rendered by
 * `pages/ConceptsPage`. Prose fields support the same mini-markdown as problem
 * prompts (**bold**, `code`, newlines).
 */

export interface BigORow {
  /** Operation name, e.g. "Access by index". */
  op: string;
  /** Big-O cost, e.g. "O(1)". */
  cost: string;
  /** Qualitative feel used to colour the chip. */
  feel: 'great' | 'good' | 'ok' | 'bad';
}

export interface ConceptCard {
  id: string;
  name: string;
  /** lucide-react icon name (mapped in the page). */
  icon: string;
  /** Accent gradient pair. */
  gradient: [string, string];
  /** One-line "what is it". */
  tagline: string;
  /** ELI5 analogy paragraph. */
  eli5: string;
  /** How it actually works / key idea (RichText). */
  how: string;
  /** Common operation costs. */
  ops?: BigORow[];
  /** What it's great at. */
  pros: string[];
  /** Where it struggles. */
  cons: string[];
  /** A real-world place you've already met it. */
  realWorld: string;
}

export interface ConceptGroup {
  id: string;
  title: string;
  blurb: string;
  concepts: ConceptCard[];
}

export const conceptGroups: ConceptGroup[] = [
  {
    id: 'linear',
    title: 'Linear structures',
    blurb:
      'Data laid out in a straight line — each item has a clear "before" and "after". These are the building blocks everything else is made from.',
    concepts: [
      {
        id: 'array',
        name: 'Array',
        icon: 'Grid3x3',
        gradient: ['#06b6d4', '#22d3ee'],
        tagline: 'A numbered row of boxes, side by side in memory.',
        eli5:
          'Think of a row of lockers, each with a number on the front. If you know the locker number you walk straight to it — you do not check every locker on the way. That instant jump is what makes arrays special.',
        how:
          'An array stores its items **next to each other** in memory. Because every box is the same size, the computer can compute exactly where item `i` lives with one multiplication — so reading `arr[i]` is instant, no matter how big the array is.\n\nThe trade-off: the boxes are packed tight. To insert in the middle you must **shift everyone over** to make room, which is slow.',
        ops: [
          { op: 'Access by index', cost: 'O(1)', feel: 'great' },
          { op: 'Search (unsorted)', cost: 'O(n)', feel: 'bad' },
          { op: 'Push / pop at end', cost: 'O(1)*', feel: 'great' },
          { op: 'Insert / delete in middle', cost: 'O(n)', feel: 'bad' },
        ],
        pros: ['Instant lookup by position', 'Cache-friendly and compact', 'Simple to reason about'],
        cons: ['Inserting/removing in the middle shifts everything', 'Fixed-size in many languages'],
        realWorld: 'The pixels on your screen, a spreadsheet row, the frames of a video.',
      },
      {
        id: 'string',
        name: 'String',
        icon: 'Type',
        gradient: ['#8b5cf6', '#a78bfa'],
        tagline: 'An array of characters that spells out text.',
        eli5:
          'A string is just a word written on a strip of fridge magnets — one letter per magnet, in order. Everything you know about arrays applies, except the boxes hold letters instead of numbers.',
        how:
          'A string is an **array of characters** with a length. In JavaScript strings are **immutable** — you cannot change one letter in place; building a new string copies the characters. That is why repeatedly doing `result += char` in a tight loop can secretly be O(n²): each `+=` rebuilds the whole thing.\n\nWhen you need to mutate, split into an array (`s.split("")`), edit, then `join("")`.',
        ops: [
          { op: 'Read character at index', cost: 'O(1)', feel: 'great' },
          { op: 'Concatenate (build new)', cost: 'O(n)', feel: 'ok' },
          { op: 'Search for substring', cost: 'O(n·m)', feel: 'bad' },
        ],
        pros: ['Natural fit for text', 'Index access like an array'],
        cons: ['Immutable — edits copy the whole string', 'Unicode makes "one character" subtle'],
        realWorld: 'Every name, URL, password, and message you type.',
      },
      {
        id: 'linked-list',
        name: 'Linked List',
        icon: 'Link2',
        gradient: ['#ec4899', '#f472b6'],
        tagline: 'A chain of nodes, each pointing to the next.',
        eli5:
          'Picture a treasure hunt: each clue tells you where the next clue is. To find clue #5 you must follow clues 1→2→3→4 first. But adding a new clue anywhere is easy — you just rewrite two notes.',
        how:
          'Each **node** holds a value plus a pointer (`next`) to the following node. The list knows only where it starts (the `head`). Nodes can live anywhere in memory — the pointers stitch them together.\n\nThe deal is the mirror image of an array: **inserting/removing is O(1)** if you already hold the node (just re-point a couple of arrows), but **finding** the n-th item means walking the chain from the head.',
        ops: [
          { op: 'Access n-th node', cost: 'O(n)', feel: 'bad' },
          { op: 'Insert / delete at head', cost: 'O(1)', feel: 'great' },
          { op: 'Insert / delete given the node', cost: 'O(1)', feel: 'great' },
        ],
        pros: ['Cheap insert/delete without shifting', 'Grows one node at a time'],
        cons: ['No instant index lookup', 'Extra memory for pointers', 'Poor cache locality'],
        realWorld: 'The undo history in an editor, a music playlist, browser "back" stack.',
      },
      {
        id: 'stack',
        name: 'Stack',
        icon: 'Layers',
        gradient: ['#0ea5e9', '#38bdf8'],
        tagline: 'Last-In, First-Out — add and remove from the same end.',
        eli5:
          'A stack of plates. You add a clean plate on top, and you take the top plate to use. The last plate you put down is the first one you pick up. You never pull from the bottom.',
        how:
          'A stack exposes just three moves: **push** (add to top), **pop** (remove the top), and **peek** (look at the top). That "last in, first out" (LIFO) rule is perfect for anything that nests or needs to be unwound in reverse.\n\nFunction calls use a stack (the *call stack*); so does matching brackets, and so does every undo button.',
        ops: [
          { op: 'Push (add to top)', cost: 'O(1)', feel: 'great' },
          { op: 'Pop (remove top)', cost: 'O(1)', feel: 'great' },
          { op: 'Peek (view top)', cost: 'O(1)', feel: 'great' },
        ],
        pros: ['Dead simple, all O(1)', 'Natural for nested / reverse-order work'],
        cons: ['Only the top is reachable', 'No searching inside'],
        realWorld: 'Undo/redo, the call stack, "back" button, matching parentheses.',
      },
      {
        id: 'queue',
        name: 'Queue',
        icon: 'ListOrdered',
        gradient: ['#10b981', '#34d399'],
        tagline: 'First-In, First-Out — add at the back, remove from the front.',
        eli5:
          'A line at a coffee shop. New people join at the back; the barista serves from the front. Whoever waited longest gets served first — fair and orderly.',
        how:
          'A queue offers **enqueue** (add to the back) and **dequeue** (remove from the front). That "first in, first out" (FIFO) order is exactly how breadth-first search explores a graph level by level, and how task schedulers hand out work.\n\n*Tip:* using a plain array and `arr.shift()` is O(n) because everything slides forward — real implementations use a ring buffer or two pointers to keep it O(1).',
        ops: [
          { op: 'Enqueue (add to back)', cost: 'O(1)', feel: 'great' },
          { op: 'Dequeue (remove front)', cost: 'O(1)', feel: 'great' },
          { op: 'Peek front', cost: 'O(1)', feel: 'great' },
        ],
        pros: ['Fair, predictable ordering', 'Backbone of BFS and scheduling'],
        cons: ['Only the front/back are reachable', 'Naive array version is secretly O(n)'],
        realWorld: 'Print queues, customer support tickets, BFS, message buffers.',
      },
    ],
  },
  {
    id: 'non-linear',
    title: 'Non-linear structures',
    blurb:
      'Here items branch and connect in many directions at once. These shapes unlock fast search, priorities, and relationships that a straight line cannot express.',
    concepts: [
      {
        id: 'hash-table',
        name: 'Hash Table',
        icon: 'Hash',
        gradient: ['#f59e0b', '#fbbf24'],
        tagline: 'Key → value lookups in roughly one step.',
        eli5:
          'A coat check. You hand over your coat and get a numbered tag; later the tag takes the attendant straight to your coat. The "hash" is the trick that turns any key into a shelf number.',
        how:
          'A hash function turns a **key** (a string, a number, anything) into an index in an internal array. So `map.get(key)` jumps almost directly to the slot — about **O(1) on average**.\n\nTwo keys can hash to the same slot (a *collision*); the table handles that with little buckets. If too many collide, lookups degrade toward O(n), which is why a good hash and resizing matter. In JS this is `Map` / `Set` / plain objects.',
        ops: [
          { op: 'Insert', cost: 'O(1)*', feel: 'great' },
          { op: 'Lookup by key', cost: 'O(1)*', feel: 'great' },
          { op: 'Delete', cost: 'O(1)*', feel: 'great' },
          { op: 'Worst case (many collisions)', cost: 'O(n)', feel: 'bad' },
        ],
        pros: ['Near-instant lookups by key', 'The go-to for counting & de-duping'],
        cons: ['No sorted order', 'Worst-case O(n)', 'Uses extra memory'],
        realWorld: 'Dictionaries, database indexes, caches, counting word frequencies.',
      },
      {
        id: 'tree',
        name: 'Tree',
        icon: 'GitFork',
        gradient: ['#22c55e', '#4ade80'],
        tagline: 'A branching hierarchy: one root, parents, and children.',
        eli5:
          'A family tree, or the folders on your computer. One thing at the top, branching down into children, which branch into their own children — and no loops back up.',
        how:
          'A tree is **nodes connected by parent→child links** with a single **root** and no cycles. A node with no children is a **leaf**. The most famous variant, the **Binary Search Tree**, keeps smaller values left and larger values right — so searching halves the problem at every step, giving **O(log n)** when balanced.\n\nWarning: a lopsided (unbalanced) tree degrades into a glorified linked list — O(n). Self-balancing trees (AVL, Red-Black) fix that.',
        ops: [
          { op: 'Search (balanced BST)', cost: 'O(log n)', feel: 'good' },
          { op: 'Insert / delete (balanced)', cost: 'O(log n)', feel: 'good' },
          { op: 'Traverse all nodes', cost: 'O(n)', feel: 'ok' },
          { op: 'Search (unbalanced)', cost: 'O(n)', feel: 'bad' },
        ],
        pros: ['Fast search/insert when balanced', 'Models hierarchy naturally', 'Keeps data ordered'],
        cons: ['Must stay balanced to be fast', 'More complex than a list'],
        realWorld: 'File systems, the HTML DOM, database indexes, autocomplete tries.',
      },
      {
        id: 'heap',
        name: 'Heap',
        icon: 'Triangle',
        gradient: ['#d97706', '#f59e0b'],
        tagline: 'A tree that keeps the best item instantly reachable at the top.',
        eli5:
          'A hospital triage board. You do not keep everyone in sorted order — you just guarantee the most urgent patient is always on top, ready to be seen next. Adding a patient quietly re-bubbles the board.',
        how:
          'A heap is a binary tree with one rule: every parent is **more extreme** than its children (smaller, in a *min-heap*; larger, in a *max-heap*). So the top is always the min or max — **peek is O(1)**.\n\nAfter you remove the top or add a value, one element "bubbles" up or down to restore the rule, touching only a single root-to-leaf path: **O(log n)**. It is the engine behind priority queues and every "Top-K" pattern.',
        ops: [
          { op: 'Peek min/max', cost: 'O(1)', feel: 'great' },
          { op: 'Push', cost: 'O(log n)', feel: 'good' },
          { op: 'Pop min/max', cost: 'O(log n)', feel: 'good' },
          { op: 'Search arbitrary value', cost: 'O(n)', feel: 'bad' },
        ],
        pros: ['Instant access to the extreme', 'Great for priorities & streaming Top-K'],
        cons: ['Not fully sorted', 'Slow to find a non-top element'],
        realWorld: 'Priority queues, task schedulers, Dijkstra, "K largest" problems.',
      },
      {
        id: 'graph',
        name: 'Graph',
        icon: 'Share2',
        gradient: ['#6366f1', '#818cf8'],
        tagline: 'Dots (nodes) joined by lines (edges) — relationships, any shape.',
        eli5:
          'A map of friendships, or cities joined by roads. Anything can connect to anything, links can be one-way or two-way, and there can be loops. A graph is the most general "things and connections" structure.',
        how:
          'A graph is a set of **vertices** connected by **edges**. Edges can be directed (one-way) or undirected, weighted (a cost) or not. A tree is just a special graph with no cycles.\n\nWe usually store it as an **adjacency list** — for each node, the list of its neighbours — using O(V + E) space. The two workhorse traversals are **BFS** (a queue, explores nearest-first) and **DFS** (a stack/recursion, dives deep first), both O(V + E).',
        ops: [
          { op: 'BFS / DFS traversal', cost: 'O(V + E)', feel: 'ok' },
          { op: 'Is there an edge u→v?', cost: 'O(deg)', feel: 'ok' },
          { op: 'Space (adjacency list)', cost: 'O(V + E)', feel: 'ok' },
        ],
        pros: ['Models almost any relationship', 'Rich algorithms: paths, flow, ordering'],
        cons: ['More moving parts', 'Cycles & directions add edge cases'],
        realWorld: 'Social networks, maps & GPS routing, the web, dependency graphs.',
      },
    ],
  },
];

export interface ComplexityClass {
  notation: string;
  name: string;
  /** Plain-English analogy. */
  eli5: string;
  /** A concrete example operation. */
  example: string;
  /** Steps for n = 1,000,000, as a feel for growth. */
  atMillion: string;
  feel: 'great' | 'good' | 'ok' | 'bad' | 'awful';
}

export const complexityClasses: ComplexityClass[] = [
  {
    notation: 'O(1)',
    name: 'Constant',
    eli5: 'Same effort no matter how big the input. One step, done.',
    example: 'Reading arr[5], pushing onto a stack, a hash-map lookup.',
    atMillion: '1 step',
    feel: 'great',
  },
  {
    notation: 'O(log n)',
    name: 'Logarithmic',
    eli5: 'Each step throws away half of what is left. Doubling the input adds just one step.',
    example: 'Binary search, balanced-tree lookup, heap push/pop.',
    atMillion: '~20 steps',
    feel: 'great',
  },
  {
    notation: 'O(n)',
    name: 'Linear',
    eli5: 'Look at each item once. Twice the data, twice the work.',
    example: 'Scanning an array, one pass of a sliding window.',
    atMillion: '1,000,000 steps',
    feel: 'good',
  },
  {
    notation: 'O(n log n)',
    name: 'Linearithmic',
    eli5: 'A linear pass that does a log-n amount of work at each item. The speed limit for sorting by comparison.',
    example: 'Merge sort, quicksort, sorting then sweeping.',
    atMillion: '~20,000,000 steps',
    feel: 'ok',
  },
  {
    notation: 'O(n²)',
    name: 'Quadratic',
    eli5: 'For every item, look at every other item. A nested loop. Gets painful fast.',
    example: 'Comparing all pairs, naive duplicate check.',
    atMillion: '1,000,000,000,000 steps',
    feel: 'bad',
  },
  {
    notation: 'O(2ⁿ)',
    name: 'Exponential',
    eli5: 'Every extra item doubles the work. Only fine for tiny inputs.',
    example: 'Trying every subset, naive recursion with no memo.',
    atMillion: 'more than atoms in the universe',
    feel: 'awful',
  },
];
