import { deepEqual } from './deepEqual';
import type { ArgType, ReturnType } from '@/types';

/**
 * Source for `ListNode` / `TreeNode`, prepended to the user's code so they can
 * construct nodes the LeetCode way (`new ListNode(0)`, `new TreeNode(1)`). The
 * decode/encode helpers below duck-type on `.val/.next/.left/.right`, so these
 * definitions only need to match those property names.
 */
export const NODE_DEFS = `
function ListNode(val, next) {
  this.val = val === undefined ? 0 : val;
  this.next = next === undefined ? null : next;
}
function TreeNode(val, left, right) {
  this.val = val === undefined ? 0 : val;
  this.left = left === undefined ? null : left;
  this.right = right === undefined ? null : right;
}
`;

interface ListNodeLike {
  val: unknown;
  next: ListNodeLike | null;
}
interface TreeNodeLike {
  val: unknown;
  left: TreeNodeLike | null;
  right: TreeNodeLike | null;
}

function listFromArray(arr: unknown): ListNodeLike | null {
  if (!Array.isArray(arr)) return null;
  let head: ListNodeLike | null = null;
  for (let i = arr.length - 1; i >= 0; i--) head = { val: arr[i], next: head };
  return head;
}

/** Build a linked list whose tail's `next` points back at index `pos` (or null when pos < 0). */
function cyclicListFromSpec(spec: unknown): ListNodeLike | null {
  const { values, pos } = (spec ?? {}) as { values?: unknown; pos?: number };
  if (!Array.isArray(values) || values.length === 0) return null;
  const nodes = values.map((v) => ({ val: v, next: null }) as ListNodeLike);
  for (let i = 0; i < nodes.length - 1; i++) nodes[i].next = nodes[i + 1];
  if (typeof pos === 'number' && pos >= 0 && pos < nodes.length) {
    nodes[nodes.length - 1].next = nodes[pos];
  }
  return nodes[0];
}

function listToArray(node: unknown): unknown[] {
  const out: unknown[] = [];
  let cur = node as ListNodeLike | null;
  let guard = 0;
  // Guard against accidental cycles so serialization always terminates.
  while (cur && guard++ < 100000) {
    out.push(cur.val);
    cur = cur.next;
  }
  return out;
}

function treeFromArray(arr: unknown): TreeNodeLike | null {
  if (!Array.isArray(arr) || arr.length === 0 || arr[0] === null || arr[0] === undefined) {
    return null;
  }
  const root: TreeNodeLike = { val: arr[0], left: null, right: null };
  const queue: TreeNodeLike[] = [root];
  let i = 1;
  while (i < arr.length && queue.length) {
    const node = queue.shift()!;
    if (i < arr.length) {
      const lv = arr[i++];
      if (lv !== null && lv !== undefined) {
        node.left = { val: lv, left: null, right: null };
        queue.push(node.left);
      }
    }
    if (i < arr.length) {
      const rv = arr[i++];
      if (rv !== null && rv !== undefined) {
        node.right = { val: rv, left: null, right: null };
        queue.push(node.right);
      }
    }
  }
  return root;
}

function treeToArray(root: unknown): unknown[] {
  const start = root as TreeNodeLike | null;
  if (!start) return [];
  const out: unknown[] = [];
  const queue: (TreeNodeLike | null)[] = [start];
  while (queue.length) {
    const node = queue.shift()!;
    if (node) {
      out.push(node.val);
      queue.push(node.left, node.right);
    } else {
      out.push(null);
    }
  }
  while (out.length && out[out.length - 1] === null) out.pop();
  return out;
}

/** Turn a test-case JSON argument into the value the user's function expects. */
export function decodeArg(value: unknown, type: ArgType = 'plain'): unknown {
  switch (type) {
    case 'list':
      return listFromArray(value);
    case 'listCycle':
      return cyclicListFromSpec(value);
    case 'listArray':
      return Array.isArray(value) ? value.map((v) => listFromArray(v)) : value;
    case 'tree':
      return treeFromArray(value);
    default:
      return value;
  }
}

/** Turn the user's return value back into comparable JSON. */
export function encodeResult(value: unknown, type: ReturnType = 'plain'): unknown {
  switch (type) {
    case 'list':
      return listToArray(value);
    case 'tree':
      return treeToArray(value);
    case 'nodeVal':
      return value == null ? null : (value as { val: unknown }).val;
    default:
      return value;
  }
}

/** Stable canonical key so order-insensitive comparison is deterministic. */
const canonicalKey = (x: unknown): string => JSON.stringify(x);

/**
 * Compare an actual result against the expected value. When `unordered` is set,
 * both sides are treated as multisets (sorted by a canonical key first) so
 * "return in any order" problems accept any permutation of the right answer.
 */
export function compareResult(actual: unknown, expected: unknown, unordered = false): boolean {
  if (unordered && Array.isArray(actual) && Array.isArray(expected)) {
    if (actual.length !== expected.length) return false;
    const a = [...actual].sort((x, y) => (canonicalKey(x) < canonicalKey(y) ? -1 : 1));
    const b = [...expected].sort((x, y) => (canonicalKey(x) < canonicalKey(y) ? -1 : 1));
    return deepEqual(a, b);
  }
  return deepEqual(actual, expected);
}
