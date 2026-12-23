import type { DsaTopic, DsaQuestion } from './types';
import { dpExtraQuestions } from './dpExtraQuestions';

const coreDpQuestions: DsaQuestion[] = [
  // ── 1. dp-basics ──────────────────────────────────────────────
  {
    id: 'climbing-stairs',
    title: 'Climbing Stairs',
    lcNumber: 70,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/count-ways-to-reach-the-nth-stair-1587115620/1',
    leetcodeUrl: 'https://leetcode.com/problems/climbing-stairs/',
    difficulty: 'Easy',
    pattern: '1D Fibonacci DP',
    logicSlug: 'dp-basics',
    summary: 'To land on stair i you stepped from i−1 or i−2, so ways[i] = ways[i−1] + ways[i−2].',
    problemStatement: 'You can climb 1 or 2 steps at a time. Return the number of distinct ways to reach the top of n stairs.',
    exampleInput: 'n = 4',
    exampleOutput: '5',
    hints: ['Only the previous two values are needed — compress to O(1) space!'],
    approaches: [
      { name: 'Rolling 2-Var DP', tag: 'Optimal', time: 'O(n)', space: 'O(1)', explanation: 'Turns exponential Fibonacci recursion into a tight O(n) loop.' },
    ],
    keyTakeaway: 'When dp[i] only reads dp[i−1] and dp[i−2], drop the array completely.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    codeCpp: `int climbStairs(int n) {
    if (n <= 2) return n;
    int prev2 = 1, prev1 = 2;
    for (int i = 3; i <= n; i++) {
        int cur = prev1 + prev2;
        prev2 = prev1;
        prev1 = cur;
    }
    return prev1;
}`,
  },
  {
    id: 'frog-jump',
    title: 'Frog Jump (Min Energy)',
    gfgUrl: 'https://www.geeksforgeeks.org/problems/geek-jump/1',
    difficulty: 'Easy',
    pattern: '1D Min-Cost DP',
    logicSlug: 'dp-basics',
    summary: 'From stair i, pick the cheaper jump coming from i−1 or i−2 using abs(h[i] − h[j]) energy.',
    problemStatement: 'Given stair heights h[], find the minimum total energy to jump from index 0 to index n−1 by 1 or 2 steps at a time.',
    exampleInput: 'h = [10, 20, 30, 10]',
    exampleOutput: '20',
    hints: ['Initialize prev1 = 0, prev2 = 0 and handle i > 1 before reading prev2.'],
    approaches: [
      { name: 'Rolling Cost DP', tag: 'Optimal', time: 'O(n)', space: 'O(1)', explanation: 'Tracks cheapest energy to reach the previous two stairs.' },
    ],
    keyTakeaway: 'Same shape as Climbing Stairs — swap count (+) for optimization (min).',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    codeCpp: `int frogJump(vector<int>& h) {
    int n = h.size();
    int prev1 = 0, prev2 = 0;
    for (int i = 1; i < n; i++) {
        int one = prev1 + abs(h[i] - h[i - 1]);
        int two = (i > 1) ? prev2 + abs(h[i] - h[i - 2]) : INT_MAX;
        int cur = min(one, two);
        prev2 = prev1;
        prev1 = cur;
    }
    return prev1;
}`,
  },
  {
    id: 'house-robber',
    title: 'House Robber',
    lcNumber: 198,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/stickler-thief-1587115621/1',
    leetcodeUrl: 'https://leetcode.com/problems/house-robber/',
    difficulty: 'Medium',
    pattern: 'Pick / Skip 1D DP',
    logicSlug: 'dp-basics',
    summary: 'At each house choose skip (prev1) vs rob (prev2 + money) in O(n) time and O(1) space.',
    problemStatement: 'Given non-negative house values, find the maximum loot without robbing two adjacent houses.',
    exampleInput: 'nums = [2, 7, 9, 3, 1]',
    exampleOutput: '12',
    hints: ['cur = max(prev1, prev2 + money).'],
    approaches: [
      { name: 'Rolling 2-Variable DP', tag: 'Optimal', time: 'O(n)', space: 'O(1)', explanation: 'Compresses dp[] down to prev2 and prev1.' },
    ],
    keyTakeaway: 'Pick/skip recurrence models every non-adjacent selection problem cleanly.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    codeCpp: `int rob(vector<int>& nums) {
    int prev2 = 0, prev1 = 0;
    for (int money : nums) {
        int cur = max(prev1, prev2 + money);
        prev2 = prev1;
        prev1 = cur;
    }
    return prev1;
}`,
  },
  {
    id: 'house-robber-ii',
    title: 'House Robber II (Circular Street)',
    lcNumber: 213,
    leetcodeUrl: 'https://leetcode.com/problems/house-robber-ii/',
    difficulty: 'Medium',
    pattern: 'Split Circular DP',
    logicSlug: 'dp-basics',
    summary: 'First and last houses touch in a circle — run linear House Robber on [0..n−2] and [1..n−1] and take max.',
    problemStatement: 'Same as House Robber, except houses are arranged in a circle so house 0 and house n−1 are adjacent.',
    exampleInput: 'nums = [2, 3, 2]',
    exampleOutput: '3',
    hints: ['Handle n == 1 edge case before splitting into two ranges!'],
    approaches: [
      { name: 'Two Linear Passes', tag: 'Optimal', time: 'O(n)', space: 'O(1)', explanation: 'Guarantees house 0 and house n−1 are never robbed together.' },
    ],
    keyTakeaway: 'Break circular constraints by solving two overlapping linear ranges.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    codeCpp: `int robRange(const vector<int>& a, int l, int r) {
    int prev2 = 0, prev1 = 0;
    for (int i = l; i <= r; i++) {
        int cur = max(prev1, prev2 + a[i]);
        prev2 = prev1;
        prev1 = cur;
    }
    return prev1;
}

int rob(vector<int>& nums) {
    int n = nums.size();
    if (n == 1) return nums[0];
    return max(robRange(nums, 0, n - 2), robRange(nums, 1, n - 1));
}`,
  },

  // ── 2. grid-dp ────────────────────────────────────────────────
  {
    id: 'unique-paths',
    title: 'Unique Paths',
    lcNumber: 62,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/number-of-unique-paths5339/1',
    leetcodeUrl: 'https://leetcode.com/problems/unique-paths/',
    difficulty: 'Medium',
    pattern: '2D Grid Counting DP',
    logicSlug: 'grid-dp',
    summary: 'Update row-by-row with dp[c] += dp[c−1] (up + left) in O(n) space.',
    problemStatement: 'Count unique paths from top-left to bottom-right in an m×n grid moving only right or down.',
    exampleInput: 'm = 3, n = 7',
    exampleOutput: '28',
    hints: ['Top row is all 1s — just run dp[c] += dp[c−1] for the remaining m−1 rows!'],
    approaches: [
      { name: '1D Rolling Row DP', tag: 'Optimal', time: 'O(m · n)', space: 'O(n)', explanation: 'Old dp[c] holds cell above; updated dp[c−1] holds cell to the left.' },
    ],
    keyTakeaway: 'Overwriting left-to-right works whenever cell (r, c) only needs (r−1, c) and (r, c−1).',
    timeComplexity: 'O(m · n)',
    spaceComplexity: 'O(n)',
    codeCpp: `int uniquePaths(int m, int n) {
    vector<int> dp(n, 1);
    for (int r = 1; r < m; r++) {
        for (int c = 1; c < n; c++) {
            dp[c] += dp[c - 1];
        }
    }
    return dp[n - 1];
}`,
  },
  {
    id: 'minimum-path-sum',
    title: 'Minimum Path Sum',
    lcNumber: 64,
    leetcodeUrl: 'https://leetcode.com/problems/minimum-path-sum/',
    difficulty: 'Medium',
    pattern: '2D Grid Min-Cost DP',
    logicSlug: 'grid-dp',
    summary: 'dp[c] = grid[r][c] + min(dp[c] from above, dp[c−1] from left).',
    problemStatement: 'Find a path from top-left to bottom-right moving only right or down that minimizes the sum of numbers along the path.',
    exampleInput: 'grid = [[1,3,1],[1,5,1],[4,2,1]]',
    exampleOutput: '7 (1→3→1→1→1)',
    hints: ['Seed row 0 as prefix sums before looping rows 1..m−1.'],
    approaches: [
      { name: '1D Rolling Row DP', tag: 'Optimal', time: 'O(m · n)', space: 'O(n)', explanation: 'Matches Unique Paths with min() instead of +.' },
    ],
    keyTakeaway: 'Same rolling row compression handles both counting and min/max grid paths.',
    timeComplexity: 'O(m · n)',
    spaceComplexity: 'O(n)',
    codeCpp: `int minPathSum(vector<vector<int>>& grid) {
    int m = grid.size(), n = grid[0].size();
    vector<int> dp(n, 0);
    dp[0] = grid[0][0];
    for (int c = 1; c < n; c++) dp[c] = dp[c - 1] + grid[0][c];
    for (int r = 1; r < m; r++) {
        dp[0] += grid[r][0];
        for (int c = 1; c < n; c++) {
            dp[c] = grid[r][c] + min(dp[c], dp[c - 1]);
        }
    }
    return dp[n - 1];
}`,
  },
  {
    id: 'triangle-min-path',
    title: 'Triangle Minimum Path Sum',
    lcNumber: 120,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/triangle-path-sum/1',
    leetcodeUrl: 'https://leetcode.com/problems/triangle/',
    difficulty: 'Medium',
    pattern: 'Bottom-Up Triangle DP',
    logicSlug: 'grid-dp',
    summary: 'Start from the bottom row and sweep upward: dp[c] = tri[r][c] + min(dp[c], dp[c+1]).',
    problemStatement: 'Given a triangle array, return the minimum path sum from top to bottom moving to index c or c+1 on the next row.',
    exampleInput: 'triangle = [[2],[3,4],[6,5,7],[4,1,8,3]]',
    exampleOutput: '11 (2→3→5→1)',
    hints: ['Going bottom-up eliminates ALL boundary checks and finishes cleanly at dp[0]!'],
    approaches: [
      { name: 'Bottom-Up 1D DP', tag: 'Optimal', time: 'O(n²)', space: 'O(n)', explanation: 'No special handling needed for left/right edges.' },
    ],
    keyTakeaway: 'When the start is fixed and destinations vary, compute bottom-up from the wide base to the tip.',
    timeComplexity: 'O(n²)',
    spaceComplexity: 'O(n)',
    codeCpp: `int minimumTotal(vector<vector<int>>& tri) {
    vector<int> dp = tri.back();
    for (int r = (int)tri.size() - 2; r >= 0; r--) {
        for (int c = 0; c <= r; c++) {
            dp[c] = tri[r][c] + min(dp[c], dp[c + 1]);
        }
    }
    return dp[0];
}`,
  },

  // ── 3. knapsack-dp ────────────────────────────────────────────
  {
    id: 'knapsack-01',
    title: '0/1 Knapsack Problem',
    gfgUrl: 'https://www.geeksforgeeks.org/problems/0-1-knapsack-problem0945/1',
    difficulty: 'Medium',
    pattern: '0/1 Knapsack 1D DP',
    logicSlug: 'knapsack-dp',
    summary: 'Loop capacity w BACKWARDS from W down to wt[i] so each item is used at most once!',
    problemStatement: 'Given weights wt[], values val[], and bag capacity W, maximize total value choosing each item at most once.',
    exampleInput: 'W = 4, wt = [4, 5, 1], val = [1, 2, 3]',
    exampleOutput: '3',
    hints: ['If you loop w forwards, dp[w − wt[i]] already includes item i (turning it into Unbounded Knapsack!).'],
    approaches: [
      { name: 'Backward 1D DP', tag: 'Optimal', time: 'O(n · W)', space: 'O(W)', explanation: 'Reads untouched previous-row values cleanly in-place.' },
    ],
    keyTakeaway: 'Backward capacity loop = 0/1 (use once); forward loop = unbounded (reuse freely).',
    timeComplexity: 'O(n · W)',
    spaceComplexity: 'O(W)',
    codeCpp: `int knapsack(int W, vector<int>& val, vector<int>& wt) {
    vector<int> dp(W + 1, 0);
    for (int i = 0; i < (int)wt.size(); i++) {
        for (int w = W; w >= wt[i]; w--) {
            dp[w] = max(dp[w], val[i] + dp[w - wt[i]]);
        }
    }
    return dp[W];
}`,
  },
  {
    id: 'subset-sum-equal-k',
    title: 'Subset Sum Equal to K',
    gfgUrl: 'https://www.geeksforgeeks.org/problems/subset-sum-problem-1611555638/1',
    difficulty: 'Medium',
    pattern: 'Boolean 0/1 Knapsack',
    logicSlug: 'knapsack-dp',
    summary: 'Seed dp[0] = true and update dp[s] = dp[s] || dp[s − x] looping s backwards from sum down to x.',
    problemStatement: 'Given an array of positive integers and target sum, return true if any subset adds up to sum.',
    exampleInput: 'arr = [3, 34, 4, 12, 5, 2], sum = 9',
    exampleOutput: 'true (4 + 5)',
    hints: ['Skip any element larger than sum immediately.'],
    approaches: [
      { name: '1D Boolean DP', tag: 'Optimal', time: 'O(n · sum)', space: 'O(sum)', explanation: 'Exact boolean version of 0/1 Knapsack.' },
    ],
    keyTakeaway: 'Every partition/target-sum problem reduces cleanly to Subset Sum DP.',
    timeComplexity: 'O(n · sum)',
    spaceComplexity: 'O(sum)',
    codeCpp: `bool isSubsetSum(vector<int>& arr, int sum) {
    vector<bool> dp(sum + 1, false);
    dp[0] = true;
    for (int x : arr) {
        for (int s = sum; s >= x; s--) {
            if (dp[s - x]) dp[s] = true;
        }
    }
    return dp[sum];
}`,
  },
  {
    id: 'partition-equal-subset-sum',
    title: 'Partition Equal Subset Sum',
    lcNumber: 416,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/subset-sum-problem2014/1',
    leetcodeUrl: 'https://leetcode.com/problems/partition-equal-subset-sum/',
    difficulty: 'Medium',
    pattern: 'Subset Sum Reduction',
    logicSlug: 'knapsack-dp',
    summary: 'If total sum is odd return false immediately; otherwise check Subset Sum for total / 2.',
    problemStatement: 'Return true if nums can be partitioned into two subsets with equal sum.',
    exampleInput: 'nums = [1, 5, 11, 5]',
    exampleOutput: 'true ([1, 5, 5] & [11])',
    hints: ['Two equal halves require total % 2 == 0 and one subset summing to total / 2.'],
    approaches: [
      { name: '1D Subset Sum DP', tag: 'Optimal', time: 'O(n · sum/2)', space: 'O(sum/2)', explanation: 'Stops early as soon as dp[half] becomes true.' },
    ],
    keyTakeaway: 'Equal partition is literally Subset Sum with target = totalSum / 2.',
    timeComplexity: 'O(n · S)',
    spaceComplexity: 'O(S)',
    codeCpp: `bool canPartition(vector<int>& nums) {
    int total = 0;
    for (int x : nums) total += x;
    if (total % 2 != 0) return false;
    int target = total / 2;
    vector<bool> dp(target + 1, false);
    dp[0] = true;
    for (int x : nums) {
        for (int s = target; s >= x; s--) {
            if (dp[s - x]) dp[s] = true;
        }
        if (dp[target]) return true;
    }
    return dp[target];
}`,
  },
  {
    id: 'target-sum',
    title: 'Target Sum (+ / − Signs)',
    lcNumber: 494,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/target-sum-1626326450/1',
    leetcodeUrl: 'https://leetcode.com/problems/target-sum/',
    difficulty: 'Medium',
    pattern: 'Algebra → Subset Count DP',
    logicSlug: 'knapsack-dp',
    summary: 'Split into positives P and negatives N: P − N = target and P + N = total ⇒ count subsets summing to (total + target) / 2!',
    problemStatement: 'Assign + or − before each integer in nums. Return the number of ways the resulting expression evaluates to target.',
    exampleInput: 'nums = [1, 1, 1, 1, 1], target = 3',
    exampleOutput: '5',
    hints: ['Check (total + target) >= 0 and even before allocating dp[].'],
    approaches: [
      { name: '1D Subset Counting DP', tag: 'Optimal', time: 'O(n · P)', space: 'O(P)', explanation: 'Handles zeros naturally because backward loop updates dp[s] += dp[s − 0].' },
    ],
    keyTakeaway: 'Algebraic reduction turns ± sign assignment into standard 0/1 Subset Sum counting.',
    timeComplexity: 'O(n · P)',
    spaceComplexity: 'O(P)',
    codeCpp: `int findTargetSumWays(vector<int>& nums, int target) {
    int total = 0;
    for (int x : nums) total += x;
    if (abs(target) > total || (total + target) % 2 != 0) return 0;
    int P = (total + target) / 2;
    vector<int> dp(P + 1, 0);
    dp[0] = 1;
    for (int x : nums) {
        for (int s = P; s >= x; s--) {
            dp[s] += dp[s - x];
        }
    }
    return dp[P];
}`,
  },

  // ── 4. unbounded-knapsack ─────────────────────────────────────
  {
    id: 'coin-change-min',
    title: 'Coin Change (Minimum Coins)',
    lcNumber: 322,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/number-of-coins1824/1',
    leetcodeUrl: 'https://leetcode.com/problems/coin-change/',
    difficulty: 'Medium',
    pattern: 'Unbounded Min DP',
    logicSlug: 'unbounded-knapsack',
    summary: 'Fill dp[0..amount] with amount + 1 sentinel; for each coin loop forward s = coin..amount updating min.',
    problemStatement: 'Given unlimited coin denominations and an amount, return the fewest coins needed to make amount (−1 if impossible).',
    exampleInput: 'coins = [1, 2, 5], amount = 11',
    exampleOutput: '3 (5 + 5 + 1)',
    hints: ['Use amount + 1 as infinity instead of INT_MAX to prevent overflow on dp[s − c] + 1!'],
    approaches: [
      { name: 'Forward 1D DP', tag: 'Optimal', time: 'O(n · amount)', space: 'O(amount)', explanation: 'Forward loop permits reusing any coin multiple times.' },
    ],
    keyTakeaway: 'Safe sentinel (amount + 1) prevents INT_MAX + 1 integer overflow bugs.',
    timeComplexity: 'O(n · A)',
    spaceComplexity: 'O(A)',
    codeCpp: `int coinChange(vector<int>& coins, int amount) {
    vector<int> dp(amount + 1, amount + 1);
    dp[0] = 0;
    for (int c : coins) {
        for (int s = c; s <= amount; s++) {
            dp[s] = min(dp[s], 1 + dp[s - c]);
        }
    }
    return dp[amount] > amount ? -1 : dp[amount];
}`,
  },
  {
    id: 'coin-change-ways',
    title: 'Coin Change II (Count Combinations)',
    lcNumber: 518,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/coin-change2448/1',
    leetcodeUrl: 'https://leetcode.com/problems/coin-change-ii/',
    difficulty: 'Medium',
    pattern: 'Outer-Coin Combinations DP',
    logicSlug: 'unbounded-knapsack',
    summary: 'Put coins in the OUTER loop and sum in the INNER forward loop so [1,2] and [2,1] are counted as ONE combination.',
    problemStatement: 'Return the number of unique combinations of coins that sum to amount (unlimited supply of each coin).',
    exampleInput: 'amount = 5, coins = [1, 2, 5]',
    exampleOutput: '4',
    hints: ['Swapping the loops (sum outer, coin inner) counts ordered permutations instead of combinations!'],
    approaches: [
      { name: 'Outer Coin Forward DP', tag: 'Optimal', time: 'O(n · amount)', space: 'O(amount)', explanation: 'Processes each coin type strictly in order to prevent duplicate permutations.' },
    ],
    keyTakeaway: 'Coins outer → combinations; Sum outer → permutations.',
    timeComplexity: 'O(n · A)',
    spaceComplexity: 'O(A)',
    codeCpp: `int change(int amount, vector<int>& coins) {
    vector<unsigned long long> dp(amount + 1, 0);
    dp[0] = 1;
    for (int c : coins) {
        for (int s = c; s <= amount; s++) {
            dp[s] += dp[s - c];
        }
    }
    return (int)dp[amount];
}`,
  },
  {
    id: 'rod-cutting',
    title: 'Rod Cutting',
    gfgUrl: 'https://www.geeksforgeeks.org/problems/rod-cutting0840/1',
    difficulty: 'Medium',
    pattern: 'Unbounded Max-Value DP',
    logicSlug: 'unbounded-knapsack',
    summary: 'Exact Unbounded Knapsack where piece length = weight (1..n) and price[len−1] = value.',
    problemStatement: 'Given a rod of length n and prices for pieces of length 1..n, find the maximum revenue obtainable by cutting and selling the pieces.',
    exampleInput: 'price = [1, 5, 8, 9, 10, 17, 17, 20]',
    exampleOutput: '22 (length 2 + length 6)',
    hints: ['Loop forward over target length so the same cut length can be chosen multiple times.'],
    approaches: [
      { name: '1D Unbounded DP', tag: 'Optimal', time: 'O(n²)', space: 'O(n)', explanation: 'Identical loop structure to Coin Change with max().' },
    ],
    keyTakeaway: 'Spot Unbounded Knapsack immediately whenever pieces/coins/items can be reused infinitely.',
    timeComplexity: 'O(n²)',
    spaceComplexity: 'O(n)',
    codeCpp: `int cutRod(vector<int>& price) {
    int n = price.size();
    vector<int> dp(n + 1, 0);
    for (int len = 1; len <= n; len++) {
        for (int rod = len; rod <= n; rod++) {
            dp[rod] = max(dp[rod], price[len - 1] + dp[rod - len]);
        }
    }
    return dp[n];
}`,
  },
];

export const dpTopic: DsaTopic = {
  slug: 'dynamic-programming',
  name: 'Dynamic Programming',
  shortName: 'DP',
  phase: 6,
  phaseLabel: 'Phase 6 · Dynamic Programming',
  days: '15–18 Days',
  targetProblems: 100,
  order: 15,
  summary:
    'The complete 4-step DP ladder (Recursion → Memo → Table → Space Opt) across 1D, Grids, 0/1 & Unbounded Knapsack, Strings (LCS / Edit Distance), LIS, Stock State Machines, Interval MCM / Burst Balloons, and Tree DP.',
  heroTagline: 'Define the state clearly, write the transition, then cache or compress.',
  workedExample: {
    title: 'House Robber — Remember Just the Last Two Decisions',
    analogy:
      'Walking past houses in a row, at each house you have only 2 choices: skip it (keep yesterday\'s best prev1) or rob it (take today\'s cash + best loot from two doors ago prev2 + money).',
    input: 'nums = [2, 7, 9, 3, 1]',
    steps: [
      'House 0 (2): best = 2.',
      'House 1 (7): max(skip=2, rob=7) = 7.',
      'House 2 (9): max(skip=7, rob=2+9=11) = 11.',
      'House 3 (3): max(skip=11, rob=7+3=10) = 11.',
      'House 4 (1): max(skip=11, rob=11+1=12) = 12!',
    ],
    output: '12 (rob houses 0, 2, 4 → 2 + 9 + 1)',
    whyItClicks:
      'Every DP is smart caching — once you see only the last 2 states matter, drop the whole array for O(1) space!',
  },
  prerequisites: ['Recursion & Backtracking', 'Arrays', 'Binary Search'],
  coreIdeas: [
    'Always define the exact meaning of dp[i] BEFORE writing loops',
    'Backward capacity loop = 0/1 Knapsack (once); forward = Unbounded (reuse)',
    'Pad string DP tables to (n+1)×(m+1) to skip boundary checks cleanly',
    'Use Patience Sorting (lower_bound) for O(n log n) LIS and reverse-time last-action for Interval DP',
  ],
  conceptMap: {
    overview: 'Progress through all 8 classic DP families from 1D rolling variables to Interval & Tree DP.',
    nodes: [
      { id: 'd1', step: 1, label: '1D DP Ladder', layer: 'Foundation', role: 'Stairs, Frog Jump, House Robber I & II.', tags: ['O(1) Space'], logicSlug: 'dp-basics', x: 14, y: 24 },
      { id: 'gr', step: 2, label: 'Grid DP', layer: 'Foundation', role: 'Unique Paths, Min Path Sum, Triangle.', tags: ['Rolling Row'], logicSlug: 'grid-dp', x: 38, y: 22 },
      { id: 'k01', step: 3, label: '0/1 Knapsack', layer: 'Pattern', role: 'Knapsack, Subset Sum, Partition, Target Sum.', tags: ['Backward'], logicSlug: 'knapsack-dp', x: 64, y: 22 },
      { id: 'unb', step: 4, label: 'Unbounded', layer: 'Pattern', role: 'Coin Change I & II, Rod Cutting.', tags: ['Forward'], logicSlug: 'unbounded-knapsack', x: 88, y: 26 },
      { id: 'str', step: 5, label: 'String DP', layer: 'Technique', role: 'LCS, LPS, Edit Distance, Distinct Subseq.', tags: ['2D Prefix'], logicSlug: 'string-dp', x: 16, y: 74 },
      { id: 'lis', step: 6, label: 'LIS & Envelopes', layer: 'Technique', role: 'O(n log n) tails, Russian Doll, Bitonic.', tags: ['Binary Search'], logicSlug: 'lis-dp', x: 40, y: 76 },
      { id: 'stk', step: 7, label: 'Stock States', layer: 'Application', role: 'Unlimited, At Most 2, Cooldown.', tags: ['State Machine'], logicSlug: 'stock-dp', x: 64, y: 76 },
      { id: 'int', step: 8, label: 'Interval & Tree', layer: 'Application', role: 'MCM, Burst Balloons, Min Cuts, Rob III.', tags: ['Gap / Post-Order'], logicSlug: 'interval-and-tree-dp', x: 88, y: 72 },
    ],
    edges: [
      { from: 'd1', to: 'gr', label: '2nd dim' },
      { from: 'gr', to: 'k01', label: 'capacity' },
      { from: 'k01', to: 'unb', label: 'loop dir' },
      { from: 'gr', to: 'str', label: 'match?' },
      { from: 'd1', to: 'lis', label: 'best prev' },
      { from: 'd1', to: 'stk', label: 'states' },
      { from: 'str', to: 'int', label: 'range [l,r]' },
    ],
  },
  logics: [
    {
      slug: 'dp-basics',
      title: '1D DP Ladder (Recursion → Space Opt)',
      subtitle: 'State · Transition · Base Case · Compress',
      summary:
        'Start from the recursive meaning of dp[i], cache overlapping calls, turn into a loop, then keep only the last 2 variables.',
      intuition:
        'House Robber never looks further back than 2 houses — so an O(n) table wastes memory that two ints (prev1, prev2) hold cleanly.',
      whenToUse: [
        'Climbing Stairs, Frog Jump, Min Cost Climbing Stairs',
        'House Robber I & II (circular street split into 2 linear ranges)',
      ],
      keyInvariants: [
        'Identify state variables BEFORE writing loops.',
        'Check n == 1 edge case on circular splits.',
      ],
      pitfalls: [
        'Jumping straight to tabulation without verifying base cases.',
      ],
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      templateTitle: 'House Robber (O(1) Space DP)',
      templateCpp: `int rob(vector<int>& nums) {
    int prev2 = 0, prev1 = 0;
    for (int money : nums) {
        int cur = max(prev1, prev2 + money);
        prev2 = prev1;
        prev1 = cur;
    }
    return prev1;
}`,
      flowOverview: 'Climb systematically from brute recursion to O(1) space.',
      flowSteps: [
        { step: 1, title: 'Define dp[i]', state: 'meaning', input: 'choices at i', output: 'recurrence', detail: 'Write what dp[i] returns in one short line.', complexity: 'Exp.', intensity: 40 },
        { step: 2, title: 'Memo / Tabulate', state: 'cache', input: 'base cases', output: 'O(n) table', detail: 'Solve every state strictly once.', complexity: 'O(n)', intensity: 76 },
        { step: 3, title: 'Compress', state: 'prev1, prev2', input: 'window=2', output: 'O(1) space', detail: 'Drop the array when only last 2 matter.', complexity: 'O(1) space', intensity: 95 },
      ],
    },
    {
      slug: 'grid-dp',
      title: '2D Grid, Paths & Triangle DP',
      subtitle: 'Cell Transitions & Rolling Row Compression',
      summary:
        'Each cell depends only on above (r−1, c) and left (r, c−1) — letting one 1D row overwrite itself left-to-right safely.',
      intuition:
        'Before overwriting dp[c], it still stores the row ABOVE; dp[c−1] already holds the newly updated cell to the LEFT.',
      whenToUse: [
        'Unique Paths, Minimum Path Sum, Obstacle Grids',
        'Triangle (sweep bottom-up from the wide base to tip dp[0])',
      ],
      keyInvariants: [
        'Seed row 0 and col 0 properly before sweeping inner cells.',
      ],
      pitfalls: [
        'Forgetting dp[0] += grid[r][0] at the start of every row update!',
      ],
      timeComplexity: 'O(m · n)',
      spaceComplexity: 'O(n)',
      templateTitle: 'Rolling Row Grid DP',
      templateCpp: `vector<int> dp(n, 1);
for (int r = 1; r < m; r++) {
    for (int c = 1; c < n; c++) {
        dp[c] += dp[c - 1];
    }
}`,
      flowOverview: 'Compress a 2D table down to one row by updating left-to-right.',
      flowSteps: [
        { step: 1, title: 'Seed Base Row', state: 'row 0', input: 'grid[0]', output: 'prefix init', detail: 'Top row moves strictly right.', complexity: 'O(n)', intensity: 40 },
        { step: 2, title: 'Sweep Rows', state: 'up + left', input: 'dp[c], dp[c-1]', output: 'new dp[c]', detail: 'Update left-to-right in place.', complexity: 'O(m·n)', intensity: 92 },
      ],
    },
    {
      slug: 'knapsack-dp',
      title: '0/1 Knapsack & Subset Partition DP',
      subtitle: 'Pick Each Item At Most Once · Backward Loop',
      summary:
        'Loop capacity backwards (W down to wt[i]) so every update reads the untouched previous row and never reuses item i twice.',
      intuition:
        'Subset Sum, Equal Partition, and Target Sum are all exact variations of 0/1 Knapsack.',
      whenToUse: [
        '0/1 Knapsack (maximize value under capacity W)',
        'Subset Sum, Equal Partition (target = sum/2), Target Sum (P = (total+target)/2)',
      ],
      keyInvariants: [
        'ALWAYS loop capacity w backwards in 1D 0/1 Knapsack!',
      ],
      pitfalls: [
        'Looping w forwards silently reuses items infinitely (wrong answer on 0/1)!',
      ],
      timeComplexity: 'O(n · W)',
      spaceComplexity: 'O(W)',
      templateTitle: '1D 0/1 Knapsack (Backward)',
      templateCpp: `vector<int> dp(W + 1, 0);
for (int i = 0; i < (int)wt.size(); i++) {
    for (int w = W; w >= wt[i]; w--) {
        dp[w] = max(dp[w], val[i] + dp[w - wt[i]]);
    }
}`,
      flowOverview: 'Reverse loop direction guarantees each item is considered strictly once.',
      flowSteps: [
        { step: 1, title: 'Pick Item i', state: 'outer loop', input: '(wt[i], val[i])', output: 'ready', detail: 'Consider adding item i.', complexity: 'O(n)', intensity: 45 },
        { step: 2, title: 'Sweep W → wt[i]', state: 'backward', input: 'dp[w - wt[i]]', output: 'max value', detail: 'Reads only untouched previous-item state.', complexity: 'O(W)', intensity: 94 },
      ],
    },
    {
      slug: 'unbounded-knapsack',
      title: 'Unbounded Knapsack, Coins & Rod Cutting',
      subtitle: 'Infinite Reuse · Forward Loop & Outer-Coin Order',
      summary:
        'Loop capacity forwards so dp[s − coin] already reflects using the same coin again. Keep coins in the outer loop to count combinations.',
      intuition:
        'One single flip (backward → forward) turns 0/1 Knapsack into Unbounded Knapsack.',
      whenToUse: [
        'Coin Change (min coins) & Coin Change II (number of combinations)',
        'Rod Cutting (maximize revenue from reusable cut lengths)',
      ],
      keyInvariants: [
        'Coins OUTER + sum INNER = combinations; sum OUTER + coins INNER = permutations.',
        'Use amount + 1 as infinity in Coin Change min to avoid INT_MAX overflow.',
      ],
      pitfalls: [
        'Using INT_MAX + 1 overflows signed int.',
      ],
      timeComplexity: 'O(n · amount)',
      spaceComplexity: 'O(amount)',
      templateTitle: 'Coin Change II (Combinations)',
      templateCpp: `vector<unsigned long long> dp(amount + 1, 0);
dp[0] = 1;
for (int c : coins) {
    for (int s = c; s <= amount; s++) {
        dp[s] += dp[s - c];
    }
}`,
      flowOverview: 'Forward sweep allows reusing the current item as many times as needed.',
      flowSteps: [
        { step: 1, title: 'Fix Coin c', state: 'outer loop', input: 'coin c', output: 'no dup orders', detail: 'Prevents counting [1,2] and [2,1] separately.', complexity: 'O(n)', intensity: 45 },
        { step: 2, title: 'Sweep c → amount', state: 'forward', input: 'dp[s - c]', output: 'updated dp[s]', detail: 'Reuses coin c freely.', complexity: 'O(A)', intensity: 92 },
      ],
    },
    {
      slug: 'string-dp',
      title: 'String DP (LCS, LPS, Edit Distance)',
      subtitle: '1-Indexed Prefix Padding & 3-Operation Match',
      summary:
        'Compare prefixes a[0..i−1] and b[0..j−1] inside a (n+1)×(m+1) table. Match steps diagonally; mismatch takes max/min of neighbors.',
      intuition:
        'Most string DP problems (LPS, Shortest Common Supersequence, Min Insertions/Deletions) reduce straight to LCS!',
      whenToUse: [
        'LCS, LPS = LCS(s, rev(s)), Min Insertions = n − LPS',
        'Edit Distance (insert / delete / replace) & Distinct Subsequences',
      ],
      keyInvariants: [
        '1-indexed padding means row 0 and col 0 cleanly hold empty-string base cases.',
      ],
      pitfalls: [
        'Using a[i] == b[j] instead of a[i−1] == b[j−1] with a (n+1)×(m+1) table causes out-of-bounds bugs.',
      ],
      timeComplexity: 'O(n · m)',
      spaceComplexity: 'O(min(n, m)) / O(n · m)',
      templateTitle: 'Space-Optimized LCS',
      templateCpp: `vector<int> prev(m + 1, 0), cur(m + 1, 0);
for (int i = 1; i <= n; i++) {
    for (int j = 1; j <= m; j++) {
        if (a[i - 1] == b[j - 1]) cur[j] = 1 + prev[j - 1];
        else cur[j] = max(prev[j], cur[j - 1]);
    }
    swap(prev, cur);
}`,
      flowOverview: 'Diagonal match + adjacent mismatch covers every classic 2-string DP.',
      flowSteps: [
        { step: 1, title: 'Match?', state: 'a[i-1]==b[j-1]', input: 'diag', output: '1 + prev[j-1]', detail: 'Extend both prefixes together.', complexity: 'O(1)', intensity: 50 },
        { step: 2, title: 'Mismatch', state: 'max / min', input: 'up / left / diag', output: 'best edit', detail: 'Skip one char or apply edit.', complexity: 'O(n·m)', intensity: 92 },
      ],
    },
    {
      slug: 'lis-dp',
      title: 'Longest Increasing Subsequence (LIS)',
      subtitle: 'O(n²) DP vs O(n log n) Patience Sorting',
      summary:
        'Maintain tails[] where tails[k] is the smallest possible ending value of an increasing subsequence of length k + 1. Update with lower_bound.',
      intuition:
        'Replacing a larger tail with a smaller value x never shrinks existing length, and only makes future extensions easier!',
      whenToUse: [
        'LIS length, Russian Doll Envelopes (sort w ASC, h DESC)',
        'Longest Bitonic Subsequence (prefix LIS + suffix LDS − 1)',
      ],
      keyInvariants: [
        'tails[] stays strictly sorted, enabling O(log n) lower_bound.',
        'tails.size() equals exact LIS length (tails itself may not be a valid subsequence!).',
      ],
      pitfalls: [
        'Using upper_bound when strict < increasing is required (upper_bound allows duplicates <=).',
      ],
      timeComplexity: 'O(n log n) / O(n²)',
      spaceComplexity: 'O(n)',
      templateTitle: 'O(n log n) LIS Template',
      templateCpp: `vector<int> tails;
for (int x : nums) {
    auto it = lower_bound(tails.begin(), tails.end(), x);
    if (it == tails.end()) tails.push_back(x);
    else *it = x;
}`,
      flowOverview: 'Greedy lower_bound replacement keeps tails minimal and sorted.',
      flowSteps: [
        { step: 1, title: 'Find Slot', state: 'lower_bound(x)', input: 'x', output: 'iterator it', detail: 'First tail >= x.', complexity: 'O(log n)', intensity: 55 },
        { step: 2, title: 'Extend or Lower', state: 'push / *it = x', input: 'it', output: 'tighter tail', detail: 'Preserves optimal length.', complexity: 'O(1)', intensity: 90 },
      ],
    },
    {
      slug: 'stock-dp',
      title: 'Stock Buy & Sell State Machines',
      subtitle: 'Hold · Cash · Cooldown · K Transactions',
      summary:
        'Model daily decisions as tiny states (hold, sold, rest, or buy1/sell1/buy2/sell2) and roll them forward in O(n) time and O(1) space.',
      intuition:
        'Each day only cares about yesterday\'s best balance in each state — never the whole price history.',
      whenToUse: [
        'Unlimited transactions (Stock II — sum positive daily gains)',
        'At most 2 or K transactions (Stock III/IV — chained buy/sell states)',
        'Cooldown 1 day (Stock 309 — hold / sold / rest)',
      ],
      keyInvariants: [
        'Always initialize hold / buy states to −prices[0] or INT_MIN (cannot sell before buying!).',
      ],
      pitfalls: [
        'Overwriting sold before updating rest in Cooldown — save prevSold first!',
      ],
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      templateTitle: 'Cooldown 3-State Machine',
      templateCpp: `int hold = -prices[0], sold = 0, rest = 0;
for (int i = 1; i < (int)prices.size(); i++) {
    int prevSold = sold;
    sold = hold + prices[i];
    hold = max(hold, rest - prices[i]);
    rest = max(rest, prevSold);
}`,
      flowOverview: 'One linear scan updating finite state variables from yesterday.',
      flowSteps: [
        { step: 1, title: 'Snapshot Old State', state: 'prevSold', input: 'day i-1', output: 'safe read', detail: 'Prevents same-day transition leaks.', complexity: 'O(1)', intensity: 40 },
        { step: 2, title: 'Advance States', state: 'hold/sold/rest', input: 'prices[i]', output: 'day i best', detail: 'Answer is max(sold, rest).', complexity: 'O(n)', intensity: 92 },
      ],
    },
    {
      slug: 'interval-and-tree-dp',
      title: 'Interval DP (MCM, Balloons) & Tree DP',
      subtitle: 'Gap-Order Ranges · Last-Action Trick · {rob, skip}',
      summary:
        'Solve smaller sub-intervals before larger ones (len = 2..n), reverse action order in Burst Balloons, and return {take, skip} pairs on trees.',
      intuition:
        'Choosing the LAST balloon to burst inside (l, r) keeps left (l, k) and right (k, r) totally independent!',
      whenToUse: [
        'Matrix Chain Multiplication, Burst Balloons, Min Cuts Palindrome',
        'House Robber III (independent set on binary trees)',
      ],
      keyInvariants: [
        'Always fill dp[l][r] in increasing interval length len order.',
        'Pad Burst Balloons with 1 at both ends.',
      ],
      pitfalls: [
        'Looping i, j in standard row-major order fails because dp[k+1][j] is not computed yet!',
      ],
      timeComplexity: 'O(n³) Interval / O(n) Tree',
      spaceComplexity: 'O(n²) / O(h)',
      templateTitle: 'Burst Balloons Core',
      templateCpp: `for (int len = 2; len < n + 2; len++) {
    for (int l = 0; l + len < n + 2; l++) {
        int r = l + len;
        for (int k = l + 1; k < r; k++) {
            dp[l][r] = max(dp[l][r],
                dp[l][k] + dp[k][r] + a[l] * a[k] * a[r]);
        }
    }
}`,
      flowOverview: 'Build small solved segments first, then merge at every split k.',
      flowSteps: [
        { step: 1, title: 'Fix Length & Ends', state: 'len, [l..r]', input: 'shorter ready', output: 'range', detail: 'Every sub-range strictly inside (l, r) is solved.', complexity: 'O(n²)', intensity: 50 },
        { step: 2, title: 'Try Last Split k', state: 'l < k < r', input: 'left + right + merge', output: 'dp[l][r]', detail: 'Exact optimum across all splits.', complexity: 'O(n³)', intensity: 94 },
      ],
    },
  ],
  questions: [...coreDpQuestions, ...dpExtraQuestions],
};
