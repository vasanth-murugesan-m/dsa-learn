import type { Problem } from '@/types';

export const knapsackProblems: Problem[] = [
  {
    id: '0-1-knapsack',
    patternId: 'knapsack',
    title: '0/1 Knapsack',
    difficulty: 'Medium',
    blurb: 'Maximize value within a weight capacity, taking each item at most once.',
    prompt:
      'Given weights and matching profits of `n` items, put a subset into a knapsack of capacity `C` so the total **profit is maximized**. Each item is **0/1** — you either take it whole or leave it.\n\nUse a 1-D DP where `dp[c]` is the best profit achievable with capacity `c`, iterating capacity **downward** for each item so the item cannot be reused.',
    examples: [
      { input: 'profits = [1,6,10,16], weights = [1,2,3,5], C = 7', output: '22', note: 'items {2,3} → weight 5, profit 6+16=22' },
      { input: 'profits = [1,6,10,16], weights = [1,2,3,5], C = 6', output: '17', note: 'items {1,3} → weight 4, profit 1+16=17' },
    ],
    functionName: 'solveKnapsack',
    argNames: ['profits', 'weights', 'capacity'],
    solutionCode: `function solveKnapsack(profits, weights, capacity) {
  const dp = new Array(capacity + 1).fill(0);
  for (let i = 0; i < profits.length; i++) {
    // iterate capacity downward so item i is used at most once
    for (let c = capacity; c >= weights[i]; c--) {
      dp[c] = Math.max(dp[c], profits[i] + dp[c - weights[i]]);
    }
  }
  return dp[capacity];
}`,
    testCases: [
      { input: { profits: [1, 6, 10, 16], weights: [1, 2, 3, 5], capacity: 7 }, expected: 22 },
      { input: { profits: [1, 6, 10, 16], weights: [1, 2, 3, 5], capacity: 6 }, expected: 17 },
      { input: { profits: [1, 6, 10, 16], weights: [1, 2, 3, 5], capacity: 0 }, expected: 0 },
      { input: { profits: [60, 100, 120], weights: [10, 20, 30], capacity: 50 }, expected: 220 },
      { input: { profits: [4, 5, 6], weights: [3, 4, 5], capacity: 5 }, expected: 6 },
    ],
    approach:
      'Compress the classic 2-D table into a single `dp` array where `dp[c]` is the max profit for capacity `c`. Processing each item, sweep `c` from `capacity` down to `weights[i]`; the downward direction guarantees `dp[c - weights[i]]` still reflects rows **before** this item, enforcing the at-most-once rule. The answer is `dp[capacity]`.',
    complexity: 'Time O(n·C), Space O(C)',
  },
  {
    id: 'equal-subset-partition',
    patternId: 'knapsack',
    title: 'Equal Subset Sum Partition',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/partition-equal-subset-sum/',
    blurb: 'Can the array be split into two subsets of equal sum?',
    prompt:
      'Given a set of positive numbers, determine if it can be partitioned into **two subsets with equal sums**.\n\nIf the total is odd this is impossible; otherwise it reduces to subset-sum for `total / 2` — a boolean DP where `dp[s]` is true when some subset sums to exactly `s`.',
    examples: [
      { input: 'nums = [1,2,3,4]', output: 'true', note: '{1,4} and {2,3}' },
      { input: 'nums = [1,1,3,4,7]', output: 'true', note: '{1,3,4} and {1,7}' },
      { input: 'nums = [2,3,4,6]', output: 'false' },
    ],
    functionName: 'canPartition',
    argNames: ['nums'],
    solutionCode: `function canPartition(nums) {
  const total = nums.reduce((a, b) => a + b, 0);
  if (total % 2 !== 0) return false;
  const target = total / 2;
  const dp = new Array(target + 1).fill(false);
  dp[0] = true;
  for (const num of nums) {
    for (let s = target; s >= num; s--) {
      dp[s] = dp[s] || dp[s - num];
    }
  }
  return dp[target];
}`,
    testCases: [
      { input: { nums: [1, 2, 3, 4] }, expected: true },
      { input: { nums: [1, 1, 3, 4, 7] }, expected: true },
      { input: { nums: [2, 3, 4, 6] }, expected: false },
      { input: { nums: [1, 5, 11, 5] }, expected: true },
      { input: { nums: [1, 2, 5] }, expected: false },
    ],
    approach:
      'If the total is odd, no split exists. Otherwise it reduces to subset-sum for `total/2`: a 1-D boolean DP where `dp[s]` means some subset sums to `s`. Iterate capacity downward so each item is used at most once, and return `dp[target]`.',
    complexity: 'Time O(n·S) where S is total/2, Space O(S)',
  },
  {
    id: 'subset-sum',
    patternId: 'knapsack',
    title: 'Subset Sum',
    difficulty: 'Medium',
    blurb: 'Does any subset of the numbers add up exactly to a target sum?',
    prompt:
      'Given a set of positive numbers, determine if a **subset** exists whose elements sum to a given value `S`.\n\nThis is a direct 0/1-knapsack feasibility question: a boolean DP where `dp[s]` is true when some subset sums to exactly `s`, built by iterating capacity downward for each number.',
    examples: [
      { input: 'nums = [1,2,3,7], S = 6', output: 'true', note: '{3,2,1} or any subset summing to 6' },
      { input: 'nums = [1,2,7,1,5], S = 10', output: 'true', note: '{2,7,1}' },
      { input: 'nums = [1,3,4,8], S = 6', output: 'false' },
    ],
    functionName: 'canPartitionSum',
    argNames: ['nums', 'sum'],
    solutionCode: `function canPartitionSum(nums, sum) {
  const dp = new Array(sum + 1).fill(false);
  dp[0] = true; // the empty subset sums to 0
  for (const num of nums) {
    // iterate downward so each number contributes to at most one subset
    for (let s = sum; s >= num; s--) {
      dp[s] = dp[s] || dp[s - num];
    }
  }
  return dp[sum];
}`,
    testCases: [
      { input: { nums: [1, 2, 3, 7], sum: 6 }, expected: true },
      { input: { nums: [1, 2, 7, 1, 5], sum: 10 }, expected: true },
      { input: { nums: [1, 3, 4, 8], sum: 6 }, expected: false },
      { input: { nums: [2, 4, 6], sum: 5 }, expected: false },
      { input: { nums: [1, 2, 3, 4, 5], sum: 15 }, expected: true },
    ],
    approach:
      'Initialize `dp[0] = true` (the empty subset). For each number, sweep `s` from `sum` down to `num`, marking `dp[s]` reachable if `dp[s - num]` already was. The downward sweep is the 0/1 guard — it stops a single number from being counted twice. The answer is `dp[sum]`.',
    complexity: 'Time O(n·S), Space O(S)',
  },
  {
    id: 'minimum-subset-sum-diff',
    patternId: 'knapsack',
    title: 'Minimum Subset Sum Difference',
    difficulty: 'Hard',
    leetcodeUrl: 'https://leetcode.com/problems/last-stone-weight-ii/',
    blurb: 'Split the numbers into two subsets minimizing the difference of their sums.',
    prompt:
      'Given a set of positive numbers, partition it into two subsets `S1` and `S2` so the **absolute difference** of their sums is as small as possible, and return that minimum difference.\n\nFind every subset sum reachable up to `total / 2`; the closest reachable sum `s` to `total / 2` yields difference `total - 2·s`.',
    examples: [
      { input: 'nums = [1,2,3,9]', output: '3', note: '{1,2,3} vs {9} → |6 - 9|' },
      { input: 'nums = [1,2,7,1,5]', output: '0', note: '{1,2,5} vs {7,1}' },
      { input: 'nums = [1,3,100,4]', output: '92', note: '{1,3,4} vs {100}' },
    ],
    functionName: 'minSubsetSumDifference',
    argNames: ['nums'],
    solutionCode: `function minSubsetSumDifference(nums) {
  const total = nums.reduce((a, b) => a + b, 0);
  const half = Math.floor(total / 2);
  const dp = new Array(half + 1).fill(false);
  dp[0] = true;
  for (const num of nums) {
    for (let s = half; s >= num; s--) {
      dp[s] = dp[s] || dp[s - num];
    }
  }
  // largest reachable subset sum not exceeding half
  for (let s = half; s >= 0; s--) {
    if (dp[s]) return total - 2 * s;
  }
  return total;
}`,
    testCases: [
      { input: { nums: [1, 2, 3, 9] }, expected: 3 },
      { input: { nums: [1, 2, 7, 1, 5] }, expected: 0 },
      { input: { nums: [1, 3, 100, 4] }, expected: 92 },
      { input: { nums: [1, 2, 3, 4, 5] }, expected: 1 },
      { input: { nums: [10, 20, 30] }, expected: 0 },
    ],
    approach:
      'One subset’s sum `s` fixes the other at `total - s`, so the difference is `total - 2·s`, minimized by pushing `s` as close to `total/2` as possible **without exceeding it**. Build a boolean subset-sum DP up to `half`, then scan downward for the largest reachable `s` and return `total - 2·s`.',
    complexity: 'Time O(n·S) where S is total/2, Space O(S)',
  },
  {
    id: 'target-sum',
    patternId: 'knapsack',
    title: 'Target Sum',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/target-sum/',
    blurb: 'Count ways to assign + / - signs so the expression equals a target.',
    prompt:
      'Given an array of non-negative numbers and a target `S`, assign a `+` or `-` to each number and count how many sign assignments make the expression equal `S`.\n\nLet `P` be the positive subset; then `P - (total - P) = S`, so `P = (S + total) / 2`. The task becomes **counting subsets** that sum to that value — a 0/1-knapsack count DP.',
    examples: [
      { input: 'nums = [1,1,2,3], S = 1', output: '3', note: 'three sign assignments evaluate to 1' },
      { input: 'nums = [1,2,7,1], S = 9', output: '2', note: '+1+2+7-1 and -1+2+7+1' },
    ],
    functionName: 'findTargetSumWays',
    argNames: ['nums', 'target'],
    solutionCode: `function findTargetSumWays(nums, target) {
  const total = nums.reduce((a, b) => a + b, 0);
  // P = (target + total) / 2 must be a non-negative integer
  if (Math.abs(target) > total || (target + total) % 2 !== 0) return 0;
  const subsetSum = (target + total) / 2;
  const dp = new Array(subsetSum + 1).fill(0);
  dp[0] = 1; // one way to make sum 0: choose nothing
  for (const num of nums) {
    for (let s = subsetSum; s >= num; s--) {
      dp[s] += dp[s - num];
    }
  }
  return dp[subsetSum];
}`,
    testCases: [
      { input: { nums: [1, 1, 2, 3], target: 1 }, expected: 3 },
      { input: { nums: [1, 2, 7, 1], target: 9 }, expected: 2 },
      { input: { nums: [1, 1, 1, 1, 1], target: 3 }, expected: 5 },
      { input: { nums: [1], target: 2 }, expected: 0 },
      { input: { nums: [0, 0, 0, 0, 0, 0, 0, 0, 1], target: 1 }, expected: 256 },
    ],
    approach:
      'Splitting numbers into a positive set `P` and negative set `N` gives `P - N = S` and `P + N = total`, so `P = (S + total) / 2`. If that is not a valid non-negative integer, the answer is 0. Otherwise **count** subsets summing to `P` with `dp[s] += dp[s - num]`, sweeping capacity downward for the 0/1 constraint.',
    complexity: 'Time O(n·S) where S is (target+total)/2, Space O(S)',
  },
  {
    id: 'count-subset-sum',
    patternId: 'knapsack',
    title: 'Count of Subset Sum',
    difficulty: 'Hard',
    blurb: 'Count how many subsets of a positive-number set add up to a target sum.',
    prompt:
      'Given a set of positive numbers `nums`, find the **total number of subsets** whose sum equals a given number `sum`. Subsets formed from different array positions count separately even when the values coincide.',
    examples: [
      { input: 'nums = [1, 1, 2, 3], sum = 4', output: '3', note: 'The subsets {1,1,2}, {1,3}, {1,3} — the two 1s give two distinct {1,3}.' },
      { input: 'nums = [1, 2, 7, 1, 5], sum = 9', output: '3', note: '{2,7}, {1,7,1}, {1,2,1,5}.' },
    ],
    functionName: 'countSubsets',
    argNames: ['nums', 'sum'],
    solutionCode: `function countSubsets(nums, sum) {
  const dp = new Array(sum + 1).fill(0);
  dp[0] = 1;
  for (const num of nums) {
    for (let s = sum; s >= num; s--) {
      dp[s] += dp[s - num];
    }
  }
  return dp[sum];
}`,
    testCases: [
      { input: { nums: [1, 1, 2, 3], sum: 4 }, expected: 3 },
      { input: { nums: [1, 2, 7, 1, 5], sum: 9 }, expected: 3 },
      { input: { nums: [1, 2, 3], sum: 6 }, expected: 1 },
      { input: { nums: [1, 1, 1, 1], sum: 2 }, expected: 6 },
      { input: { nums: [2, 4, 8], sum: 6 }, expected: 1 },
    ],
    approach:
      'This is the 0/1-knapsack **counting** variant. Let `dp[s]` be the number of subsets that sum to `s`; seed `dp[0] = 1` (the empty subset). For each number, sweep capacity **downward** from `sum` to the number and accumulate `dp[s] += dp[s - num]`, which adds every way of reaching `s - num` without the current number to the ways of reaching `s` with it. The descending sweep guarantees each number is used at most once. The answer is `dp[sum]`.',
    complexity: 'Time O(n·sum), Space O(sum)',
  },
  {
    id: 'unbounded-knapsack',
    patternId: 'knapsack',
    title: 'Unbounded Knapsack',
    difficulty: 'Medium',
    blurb: 'Maximize profit within a weight capacity when each item can be used unlimited times.',
    prompt:
      'Given `profits` and `weights` for `N` items and a knapsack `capacity`, find the maximum profit whose total weight does not exceed the capacity. Unlike 0/1 knapsack, **each item may be chosen any number of times**.',
    examples: [
      {
        input: 'profits = [15, 50, 60, 90], weights = [1, 3, 4, 5], capacity = 8',
        output: '140',
        note: 'Item0 (w1,p15) ×3 + item3 (w5,p90) → weight 8, profit 45 + ... in fact best is item1+item3 = 50 + 90 = 140 at weight 8.',
      },
      {
        input: 'profits = [4, 5, 3, 7], weights = [2, 3, 1, 4], capacity = 5',
        output: '15',
        note: 'Repeat the weight-1 / profit-3 item five times → profit 15.',
      },
    ],
    functionName: 'solveUnboundedKnapsack',
    argNames: ['profits', 'weights', 'capacity'],
    solutionCode: `function solveUnboundedKnapsack(profits, weights, capacity) {
  const dp = new Array(capacity + 1).fill(0);
  for (let c = 1; c <= capacity; c++) {
    for (let i = 0; i < profits.length; i++) {
      if (weights[i] <= c) {
        dp[c] = Math.max(dp[c], profits[i] + dp[c - weights[i]]);
      }
    }
  }
  return dp[capacity];
}`,
    testCases: [
      { input: { profits: [15, 50, 60, 90], weights: [1, 3, 4, 5], capacity: 8 }, expected: 140 },
      { input: { profits: [4, 5, 3, 7], weights: [2, 3, 1, 4], capacity: 5 }, expected: 15 },
      { input: { profits: [1, 3], weights: [1, 2], capacity: 4 }, expected: 6 },
      { input: { profits: [10], weights: [3], capacity: 7 }, expected: 20 },
      { input: { profits: [5, 11, 13], weights: [2, 4, 6], capacity: 10 }, expected: 27 },
    ],
    approach:
      'Build a 1-D table where `dp[c]` is the best profit achievable with capacity `c`. For every capacity from 1 up, try **every item** and, when it fits, relax `dp[c] = max(dp[c], profit[i] + dp[c - weight[i]])`. Because the inner transition reuses `dp[c - weight[i]]` at the *same* capacity row, an item can be reselected repeatedly — exactly the unbounded behavior. Sweeping capacity upward lets earlier (smaller-capacity) optima feed later ones.',
    complexity: 'Time O(capacity·N), Space O(capacity)',
  },
  {
    id: 'rod-cutting',
    patternId: 'knapsack',
    title: 'Rod Cutting',
    difficulty: 'Medium',
    blurb: 'Cut a rod into priced pieces to maximize total revenue.',
    prompt:
      'Given a rod of length `n`, an array of piece `lengths`, and the `prices` they sell for, cut the rod to **maximize total revenue**. Each length may be cut any number of times.',
    examples: [
      {
        input: 'lengths = [1, 2, 3, 4, 5], prices = [2, 6, 7, 10, 13], n = 5',
        output: '14',
        note: 'Cut into {2, 2, 1} → 6 + 6 + 2 = 14.',
      },
      {
        input: 'lengths = [1, 2, 3, 4, 5], prices = [1, 5, 8, 9, 10], n = 5',
        output: '13',
        note: 'Cut into {2, 3} → 5 + 8 = 13.',
      },
    ],
    functionName: 'solveRodCutting',
    argNames: ['lengths', 'prices', 'n'],
    solutionCode: `function solveRodCutting(lengths, prices, n) {
  const dp = new Array(n + 1).fill(0);
  for (let len = 1; len <= n; len++) {
    for (let i = 0; i < lengths.length; i++) {
      if (lengths[i] <= len) {
        dp[len] = Math.max(dp[len], prices[i] + dp[len - lengths[i]]);
      }
    }
  }
  return dp[n];
}`,
    testCases: [
      { input: { lengths: [1, 2, 3, 4, 5], prices: [2, 6, 7, 10, 13], n: 5 }, expected: 14 },
      { input: { lengths: [1, 2, 3, 4, 5], prices: [1, 5, 8, 9, 10], n: 5 }, expected: 13 },
      { input: { lengths: [1, 2, 3], prices: [2, 5, 6], n: 3 }, expected: 7 },
      { input: { lengths: [1, 2, 3, 4], prices: [3, 5, 6, 7], n: 4 }, expected: 12 },
      { input: { lengths: [1, 5, 8, 9], prices: [1, 10, 13, 18], n: 1 }, expected: 1 },
    ],
    approach:
      'Rod cutting is unbounded knapsack in disguise: the rod length is the capacity, each cut length is an item weight, and its price is the profit. Let `dp[len]` be the best revenue for a rod of length `len`; for each length try every cut that fits and relax `dp[len] = max(dp[len], price[i] + dp[len - cut[i]])`. Sweeping length upward and reusing the same row allows a cut length to be used repeatedly, so the optimal mix of pieces emerges in `dp[n]`.',
    complexity: 'Time O(n·k) for k cut options, Space O(n)',
  },
  {
    id: 'coin-change-ways',
    patternId: 'knapsack',
    title: 'Coin Change (Count Ways)',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/coin-change-ii/',
    blurb: 'Count the distinct combinations of coins that add up to a target amount.',
    prompt:
      'Given an infinite supply of coin `denominations` and a `total` amount, find the **number of distinct combinations** of coins that sum to the amount. Combinations are unordered, so {1,2} and {2,1} count once.',
    examples: [
      {
        input: 'denominations = [1, 2, 3], total = 5',
        output: '5',
        note: '{1,1,1,1,1}, {1,1,1,2}, {1,2,2}, {1,1,3}, {2,3}.',
      },
      {
        input: 'denominations = [2, 3, 5], total = 7',
        output: '2',
        note: '{2,5} and {2,2,3}.',
      },
    ],
    functionName: 'countChangeWays',
    argNames: ['denominations', 'total'],
    solutionCode: `function countChangeWays(denominations, total) {
  const dp = new Array(total + 1).fill(0);
  dp[0] = 1;
  for (const coin of denominations) {
    for (let t = coin; t <= total; t++) {
      dp[t] += dp[t - coin];
    }
  }
  return dp[total];
}`,
    testCases: [
      { input: { denominations: [1, 2, 3], total: 5 }, expected: 5 },
      { input: { denominations: [1, 2, 5], total: 5 }, expected: 4 },
      { input: { denominations: [2, 3, 5], total: 7 }, expected: 2 },
      { input: { denominations: [1], total: 4 }, expected: 1 },
      { input: { denominations: [2], total: 3 }, expected: 0 },
    ],
    approach:
      'Count combinations (not permutations) by iterating coins in the **outer** loop and amounts in the inner loop — this fixes a coin ordering so each combination is counted once. With `dp[t]` = number of ways to form amount `t` and `dp[0] = 1`, processing a coin adds `dp[t] += dp[t - coin]` for every reachable amount, folding that coin (used any number of times) into all existing partial sums. The answer is `dp[total]`.',
    complexity: 'Time O(total·k) for k denominations, Space O(total)',
  },
  {
    id: 'coin-change-min',
    patternId: 'knapsack',
    title: 'Minimum Coin Change',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/coin-change/',
    blurb: 'Find the fewest coins needed to make a target amount, or report it is impossible.',
    prompt:
      'Given coin denominations `coins` (infinite supply) and a `total` amount, return the **minimum number of coins** needed to make the amount. If the amount cannot be formed, return `-1`.',
    examples: [
      { input: 'coins = [1, 2, 3], total = 5', output: '2', note: '{2, 3}.' },
      { input: 'coins = [1, 2, 3], total = 11', output: '4', note: '{2, 3, 3, 3}.' },
      { input: 'coins = [3, 5], total = 7', output: '-1', note: 'No combination of 3s and 5s makes 7.' },
    ],
    functionName: 'countCoinChange',
    argNames: ['coins', 'total'],
    solutionCode: `function countCoinChange(coins, total) {
  const dp = new Array(total + 1).fill(Infinity);
  dp[0] = 0;
  for (let t = 1; t <= total; t++) {
    for (const coin of coins) {
      if (coin <= t && dp[t - coin] !== Infinity) {
        dp[t] = Math.min(dp[t], dp[t - coin] + 1);
      }
    }
  }
  return dp[total] === Infinity ? -1 : dp[total];
}`,
    testCases: [
      { input: { coins: [1, 2, 3], total: 5 }, expected: 2 },
      { input: { coins: [1, 2, 3], total: 11 }, expected: 4 },
      { input: { coins: [1, 2, 3], total: 7 }, expected: 3 },
      { input: { coins: [3, 5], total: 7 }, expected: -1 },
      { input: { coins: [1, 2, 5], total: 11 }, expected: 3 },
    ],
    approach:
      'Let `dp[t]` be the fewest coins to make amount `t`, initialized to infinity except `dp[0] = 0`. For each amount upward, try every coin that fits and is reachable, relaxing `dp[t] = min(dp[t], dp[t - coin] + 1)`. Because amounts are filled in increasing order and a coin can be reused, this finds the global minimum. If `dp[total]` is still infinity at the end, the amount is impossible, so return `-1`.',
    complexity: 'Time O(total·k) for k coins, Space O(total)',
  },
  {
    id: 'maximum-ribbon-cut',
    patternId: 'knapsack',
    title: 'Maximum Ribbon Cut',
    difficulty: 'Medium',
    blurb: 'Cut a ribbon into the maximum number of pieces of the allowed lengths.',
    prompt:
      'Given allowed `ribbonLengths` and a total ribbon length `total`, cut the ribbon into the **maximum number of pieces**, where every piece must be one of the allowed lengths and the pieces must use the whole length exactly.',
    examples: [
      { input: 'ribbonLengths = [2, 3, 5], total = 5', output: '2', note: 'Pieces {2, 3}.' },
      { input: 'ribbonLengths = [2, 3], total = 7', output: '3', note: 'Pieces {2, 2, 3}.' },
      { input: 'ribbonLengths = [3, 5, 7], total = 13', output: '3', note: 'Pieces {3, 3, 7}.' },
    ],
    functionName: 'countRibbonPieces',
    argNames: ['ribbonLengths', 'total'],
    solutionCode: `function countRibbonPieces(ribbonLengths, total) {
  const dp = new Array(total + 1).fill(-Infinity);
  dp[0] = 0;
  for (let t = 1; t <= total; t++) {
    for (const len of ribbonLengths) {
      if (len <= t && dp[t - len] !== -Infinity) {
        dp[t] = Math.max(dp[t], dp[t - len] + 1);
      }
    }
  }
  return dp[total] === -Infinity ? -1 : dp[total];
}`,
    testCases: [
      { input: { ribbonLengths: [2, 3, 5], total: 5 }, expected: 2 },
      { input: { ribbonLengths: [2, 3], total: 7 }, expected: 3 },
      { input: { ribbonLengths: [3, 5, 7], total: 13 }, expected: 3 },
      { input: { ribbonLengths: [1, 2, 3], total: 7 }, expected: 7 },
      { input: { ribbonLengths: [5, 10], total: 25 }, expected: 5 },
    ],
    approach:
      'This mirrors minimum coin change but **maximizes** the piece count instead of minimizing it. Let `dp[t]` be the most pieces summing exactly to `t`, with `dp[0] = 0` and all others `-∞` (unreachable). For each length up to `total`, relax `dp[t] = max(dp[t], dp[t - len] + 1)` whenever the prefix `t - len` is itself reachable. Requiring the predecessor to be reachable enforces an exact cut; if `dp[total]` stays `-∞`, no exact cutting exists.',
    complexity: 'Time O(total·k) for k allowed lengths, Space O(total)',
  },
  {
    id: 'fibonacci-numbers',
    patternId: 'knapsack',
    title: 'Fibonacci Numbers',
    difficulty: 'Easy',
    leetcodeUrl: 'https://leetcode.com/problems/fibonacci-number/',
    blurb: 'Compute the nth Fibonacci number — the canonical DP warm-up.',
    prompt:
      'Calculate the `nth` Fibonacci number, where `Fib(n) = Fib(n-1) + Fib(n-2)`, with `Fib(0) = 0` and `Fib(1) = 1`.',
    examples: [
      { input: 'n = 5', output: '5', note: '0, 1, 1, 2, 3, 5 → the 5th is 5.' },
      { input: 'n = 6', output: '8' },
      { input: 'n = 7', output: '13' },
    ],
    functionName: 'calculateFibonacci',
    argNames: ['n'],
    solutionCode: `function calculateFibonacci(n) {
  if (n < 2) return n;
  let a = 0, b = 1;
  for (let i = 2; i <= n; i++) {
    const c = a + b;
    a = b;
    b = c;
  }
  return b;
}`,
    testCases: [
      { input: { n: 5 }, expected: 5 },
      { input: { n: 6 }, expected: 8 },
      { input: { n: 7 }, expected: 13 },
      { input: { n: 0 }, expected: 0 },
      { input: { n: 10 }, expected: 55 },
    ],
    approach:
      'Every Fibonacci number is the sum of the previous two, so instead of the exponential double recursion we keep just the **two most recent values** and roll them forward. Starting from `Fib(0) = 0` and `Fib(1) = 1`, iterate up to `n` computing each next value as `a + b` and shifting the window. This **bottom-up tabulation** runs in linear time with constant memory.',
    complexity: 'Time O(n), Space O(1)',
  },
  {
    id: 'staircase',
    patternId: 'knapsack',
    title: 'Staircase',
    difficulty: 'Easy',
    leetcodeUrl: 'https://leetcode.com/problems/climbing-stairs/',
    blurb: 'Count the ways to climb n stairs taking 1, 2, or 3 steps at a time.',
    prompt:
      'Given a staircase with `n` steps, count how many distinct ways you can reach the top if at each move you may climb **1, 2, or 3** steps.',
    examples: [
      { input: 'n = 3', output: '4', note: '{1,1,1}, {1,2}, {2,1}, {3}.' },
      { input: 'n = 4', output: '7' },
    ],
    functionName: 'countStairWays',
    argNames: ['n'],
    solutionCode: `function countStairWays(n) {
  if (n === 0) return 1;
  if (n === 1) return 1;
  if (n === 2) return 2;
  let a = 1, b = 1, c = 2;
  for (let i = 3; i <= n; i++) {
    const d = a + b + c;
    a = b;
    b = c;
    c = d;
  }
  return c;
}`,
    testCases: [
      { input: { n: 3 }, expected: 4 },
      { input: { n: 4 }, expected: 7 },
      { input: { n: 5 }, expected: 13 },
      { input: { n: 0 }, expected: 1 },
      { input: { n: 1 }, expected: 1 },
    ],
    approach:
      'To reach step `n` your final move came from step `n-1`, `n-2`, or `n-3`, so `ways(n) = ways(n-1) + ways(n-2) + ways(n-3)` — a tribonacci recurrence with base cases `ways(0) = 1`, `ways(1) = 1`, `ways(2) = 2`. Carry the **last three counts** in rolling variables and step forward to `n`, giving linear time and constant space.',
    complexity: 'Time O(n), Space O(1)',
  },
  {
    id: 'number-factors',
    patternId: 'knapsack',
    title: 'Number Factors',
    difficulty: 'Easy',
    blurb: 'Count the ways to express n as an ordered sum of 1, 3, and 4.',
    prompt:
      'Given a number `n`, count how many ways it can be expressed as a sum using only the factors **1, 3, or 4** (different orderings count separately).',
    examples: [
      { input: 'n = 4', output: '4', note: '{1,1,1,1}, {1,3}, {3,1}, {4}.' },
      { input: 'n = 5', output: '6', note: '{1,1,1,1,1}, {1,1,3}, {1,3,1}, {3,1,1}, {1,4}, {4,1}.' },
    ],
    functionName: 'countFactorWays',
    argNames: ['n'],
    solutionCode: `function countFactorWays(n) {
  if (n <= 2) return 1;
  if (n === 3) return 2;
  const dp = new Array(n + 1).fill(0);
  dp[0] = 1;
  dp[1] = 1;
  dp[2] = 1;
  dp[3] = 2;
  for (let i = 4; i <= n; i++) {
    dp[i] = dp[i - 1] + dp[i - 3] + dp[i - 4];
  }
  return dp[n];
}`,
    testCases: [
      { input: { n: 4 }, expected: 4 },
      { input: { n: 5 }, expected: 6 },
      { input: { n: 6 }, expected: 9 },
      { input: { n: 3 }, expected: 2 },
      { input: { n: 7 }, expected: 15 },
    ],
    approach:
      'The last term of any expression of `n` is 1, 3, or 4, leaving the subproblems `n-1`, `n-3`, and `n-4`, so `dp[n] = dp[n-1] + dp[n-3] + dp[n-4]`. With base counts `dp[0..2] = 1` and `dp[3] = 2`, fill the table upward. Because orderings are distinct, each subproblem contributes independently — this is the same step-counting shape as the staircase but with the move set {1, 3, 4}.',
    complexity: 'Time O(n), Space O(n)',
  },
  {
    id: 'min-jumps-to-end',
    patternId: 'knapsack',
    title: 'Minimum Jumps to Reach the End',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/jump-game-ii/',
    blurb: 'Find the fewest jumps to reach the last index given per-index max jump lengths.',
    prompt:
      'Given an array `jumps` of positive numbers where each element is the maximum forward jump from that index, find the **minimum number of jumps** to reach the last index starting from index 0. A value of `0` is a dead end you cannot move through.',
    examples: [
      { input: 'jumps = [2, 1, 1, 1, 4]', output: '3', note: 'Path 0 → 2 → 3 → 4.' },
      { input: 'jumps = [1, 1, 3, 6, 9, 3, 0, 1, 3]', output: '4', note: 'Path 0 → 1 → 2 → 3 → 8.' },
    ],
    functionName: 'countMinJumps',
    argNames: ['jumps'],
    solutionCode: `function countMinJumps(jumps) {
  const n = jumps.length;
  const dp = new Array(n).fill(Infinity);
  dp[0] = 0;
  for (let i = 0; i < n; i++) {
    if (dp[i] === Infinity) continue;
    const end = Math.min(i + jumps[i], n - 1);
    for (let j = i + 1; j <= end; j++) {
      dp[j] = Math.min(dp[j], dp[i] + 1);
    }
  }
  return dp[n - 1];
}`,
    testCases: [
      { input: { jumps: [2, 1, 1, 1, 4] }, expected: 3 },
      { input: { jumps: [1, 1, 3, 6, 9, 3, 0, 1, 3] }, expected: 4 },
      { input: { jumps: [1, 1, 1, 1] }, expected: 3 },
      { input: { jumps: [4, 1, 1, 1, 1] }, expected: 1 },
      { input: { jumps: [2, 3, 1, 1, 4] }, expected: 2 },
    ],
    approach:
      'Let `dp[i]` be the fewest jumps to reach index `i`, starting `dp[0] = 0`. Process indices left to right; from each reachable index `i` you can land anywhere in `[i+1, i + jumps[i]]`, so relax every such `dp[j] = min(dp[j], dp[i] + 1)`. Skipping indices that are still unreachable (`Infinity`) naturally handles `0` dead ends. The answer is `dp[last]`.',
    complexity: 'Time O(n·maxJump) in the worst case, Space O(n)',
  },
  {
    id: 'min-jumps-with-fee',
    patternId: 'knapsack',
    title: 'Minimum Jumps with Fee',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/min-cost-climbing-stairs/',
    blurb: 'Reach the top of a staircase for the least fee, climbing 1, 2, or 3 steps each move.',
    prompt:
      'A staircase has `n` steps; `fee[i]` is the cost charged when you step on step `i`. Starting at the first step, you may climb **1, 2, or 3** steps at a time. Find the minimum total fee to reach the top (beyond the last step).',
    examples: [
      { input: 'fee = [1, 2, 5, 2, 1, 2]', output: '3', note: 'Path 0 → 3 → top pays 1 + 2 = 3.' },
      { input: 'fee = [2, 3, 4, 5]', output: '5', note: 'Path 0 → 1 → top pays 2 + 3 = 5.' },
    ],
    functionName: 'findMinFee',
    argNames: ['fee'],
    solutionCode: `function findMinFee(fee) {
  const n = fee.length;
  const dp = new Array(n + 3).fill(0);
  for (let i = n - 1; i >= 0; i--) {
    dp[i] = fee[i] + Math.min(dp[i + 1], dp[i + 2], dp[i + 3]);
  }
  return dp[0];
}`,
    testCases: [
      { input: { fee: [1, 2, 5, 2, 1, 2] }, expected: 3 },
      { input: { fee: [2, 3, 4, 5] }, expected: 5 },
      { input: { fee: [5] }, expected: 5 },
      { input: { fee: [1, 1, 1, 1, 1, 1, 1] }, expected: 3 },
      { input: { fee: [10, 15, 20] }, expected: 10 },
    ],
    approach:
      'Work backward from the top. Let `dp[i]` be the minimum fee to reach the top *starting from* step `i` (paying `fee[i]`); any index at or beyond the top costs 0. Then `dp[i] = fee[i] + min(dp[i+1], dp[i+2], dp[i+3])`, since from step `i` you may advance 1, 2, or 3 steps. Padding the table three slots past the end makes the top-of-staircase base cases automatic. Because you start standing on step 0, the answer is `dp[0]`.',
    complexity: 'Time O(n), Space O(n)',
  },
  {
    id: 'house-thief',
    patternId: 'knapsack',
    title: 'House Thief',
    difficulty: 'Medium',
    leetcodeUrl: 'https://leetcode.com/problems/house-robber/',
    blurb: 'Maximize loot from a row of houses without robbing two adjacent ones.',
    prompt:
      'Given an array `wealth` representing money in a row of houses, find the **maximum amount** a thief can steal without robbing **two adjacent houses** (which would trigger the alarm).',
    examples: [
      { input: 'wealth = [2, 5, 1, 3, 6, 2, 4]', output: '15', note: 'Rob houses with 5 + 6 + 4.' },
      { input: 'wealth = [2, 10, 14, 8, 1]', output: '18', note: 'Rob houses with 10 + 8.' },
    ],
    functionName: 'findMaxSteal',
    argNames: ['wealth'],
    solutionCode: `function findMaxSteal(wealth) {
  let incl = 0, excl = 0;
  for (const money of wealth) {
    const newIncl = excl + money;
    const newExcl = Math.max(incl, excl);
    incl = newIncl;
    excl = newExcl;
  }
  return Math.max(incl, excl);
}`,
    testCases: [
      { input: { wealth: [2, 5, 1, 3, 6, 2, 4] }, expected: 15 },
      { input: { wealth: [2, 10, 14, 8, 1] }, expected: 18 },
      { input: { wealth: [] }, expected: 0 },
      { input: { wealth: [5] }, expected: 5 },
      { input: { wealth: [5, 3, 4, 11, 2] }, expected: 16 },
    ],
    approach:
      'At each house the thief either **robs it** — adding its money to the best total that excluded the previous house — or **skips it**, keeping the best total so far. Track two running values: `incl` (best ending in a rob of the current house) and `excl` (best that skips it). Each step computes `newIncl = excl + money` and `newExcl = max(incl, excl)`, then rolls forward. The answer is `max(incl, excl)` after the last house — linear time, constant space.',
    complexity: 'Time O(n), Space O(1)',
  },
];
