import type { DsaQuestion } from './types';

export const dpExtraQuestions: DsaQuestion[] = [
  // ── 5. string-dp ──────────────────────────────────────────────
  {
    id: 'longest-common-subsequence',
    title: 'Longest Common Subsequence (LCS)',
    lcNumber: 1143,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/longest-common-subsequence-1587115620/1',
    leetcodeUrl: 'https://leetcode.com/problems/longest-common-subsequence/',
    difficulty: 'Medium',
    pattern: '2-String Prefix DP',
    logicSlug: 'string-dp',
    summary: 'If a[i−1] == b[j−1], take 1 + dp[i−1][j−1]; otherwise take max(dp[i−1][j], dp[i][j−1]).',
    problemStatement: 'Given two strings s1 and s2, return the length of their longest common subsequence.',
    exampleInput: 's1 = "abcde", s2 = "ace"',
    exampleOutput: '3 ("ace")',
    hints: ['Pad table to (n+1) × (m+1) so row 0 and col 0 act as empty-string base cases = 0.'],
    approaches: [
      { name: '2D Tabulation', tag: 'Better', time: 'O(n · m)', space: 'O(n · m)', explanation: 'Also lets you walk back to print the actual LCS string.' },
      { name: 'Rolling 1D Row', tag: 'Optimal', time: 'O(n · m)', space: 'O(min(n, m))', explanation: 'Only the previous row is needed for length.' },
    ],
    keyTakeaway: '1-indexed padding eliminates every negative-index boundary check in string DP.',
    timeComplexity: 'O(n · m)',
    spaceComplexity: 'O(m)',
    codeCpp: `int lcs(string a, string b) {
    int n = a.size(), m = b.size();
    vector<int> prev(m + 1, 0), cur(m + 1, 0);
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= m; j++) {
            if (a[i - 1] == b[j - 1])
                cur[j] = 1 + prev[j - 1];
            else
                cur[j] = max(prev[j], cur[j - 1]);
        }
        swap(prev, cur);
    }
    return prev[m];
}`,
  },
  {
    id: 'longest-palindromic-subsequence',
    title: 'Longest Palindromic Subsequence (LPS)',
    lcNumber: 516,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/longest-palindromic-subsequence-1612327878/1',
    leetcodeUrl: 'https://leetcode.com/problems/longest-palindromic-subsequence/',
    difficulty: 'Medium',
    pattern: 'LCS Reduction',
    logicSlug: 'string-dp',
    summary: 'Compute LCS(s, reverse(s)) — any palindromic subsequence reads the same forwards and backwards!',
    problemStatement: 'Given a string s, return the length of the longest palindromic subsequence in s.',
    exampleInput: 's = "bbbab"',
    exampleOutput: '4 ("bbbb")',
    hints: ['Reverse a copy of s and run standard LCS!'],
    approaches: [
      { name: 'LCS(s, rev(s))', tag: 'Optimal', time: 'O(n²)', space: 'O(n)', explanation: 'Zero new recurrence needed — reuses LCS directly.' },
    ],
    keyTakeaway: 'LPS(s) = LCS(s, reverse(s)), and min insertions for palindrome = n − LPS(s).',
    timeComplexity: 'O(n²)',
    spaceComplexity: 'O(n)',
    codeCpp: `int longestPalindromeSubseq(string s) {
    string r = s;
    reverse(r.begin(), r.end());
    int n = s.size();
    vector<int> prev(n + 1, 0), cur(n + 1, 0);
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= n; j++) {
            if (s[i - 1] == r[j - 1]) cur[j] = 1 + prev[j - 1];
            else cur[j] = max(prev[j], cur[j - 1]);
        }
        swap(prev, cur);
    }
    return prev[n];
}`,
  },
  {
    id: 'edit-distance',
    title: 'Edit Distance (Levenshtein)',
    lcNumber: 72,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/edit-distance3702/1',
    leetcodeUrl: 'https://leetcode.com/problems/edit-distance/',
    difficulty: 'Medium',
    pattern: '3-Operation String DP',
    logicSlug: 'string-dp',
    summary: 'On mismatch, take 1 + min of delete (dp[i−1][j]), insert (dp[i][j−1]), and replace (dp[i−1][j−1]).',
    problemStatement: 'Find the minimum number of insert, delete, or replace operations to convert word1 into word2.',
    exampleInput: 'word1 = "horse", word2 = "ros"',
    exampleOutput: '3',
    hints: ['Base cases: dp[i][0] = i (delete all), dp[0][j] = j (insert all).'],
    approaches: [
      { name: '2D Edit Table', tag: 'Optimal', time: 'O(n · m)', space: 'O(n · m)', explanation: 'Evaluates all 3 edit options cleanly at every prefix pair.' },
    ],
    keyTakeaway: 'Delete → up (i−1, j), Insert → left (i, j−1), Replace → diagonal (i−1, j−1).',
    timeComplexity: 'O(n · m)',
    spaceComplexity: 'O(n · m)',
    codeCpp: `int minDistance(string a, string b) {
    int n = a.size(), m = b.size();
    vector<vector<int>> dp(n + 1, vector<int>(m + 1, 0));
    for (int i = 0; i <= n; i++) dp[i][0] = i;
    for (int j = 0; j <= m; j++) dp[0][j] = j;
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= m; j++) {
            if (a[i - 1] == b[j - 1])
                dp[i][j] = dp[i - 1][j - 1];
            else
                dp[i][j] = 1 + min({dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]});
        }
    }
    return dp[n][m];
}`,
  },
  {
    id: 'distinct-subsequences',
    title: 'Distinct Subsequences',
    lcNumber: 115,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/distinct-occurrences/1',
    leetcodeUrl: 'https://leetcode.com/problems/distinct-subsequences/',
    difficulty: 'Hard',
    pattern: 'Counting String DP',
    logicSlug: 'string-dp',
    summary: 'If s[i−1] == t[j−1], either match it (dp[j−1]) or skip it (dp[j]); loop j backwards in 1D.',
    problemStatement: 'Given strings s and t, return the number of distinct subsequences of s that equal t.',
    exampleInput: 's = "rabbbit", t = "rabbit"',
    exampleOutput: '3',
    hints: ['Base case: dp[0] = 1 (empty t matches in exactly 1 way). Use unsigned long long or mod to avoid overflow.'],
    approaches: [
      { name: '1D Backward Counting DP', tag: 'Optimal', time: 'O(n · m)', space: 'O(m)', explanation: 'Reading dp[j−1] from previous row via backward loop.' },
    ],
    keyTakeaway: 'When characters match in a counting DP, SUM both choices (use + skip).',
    timeComplexity: 'O(n · m)',
    spaceComplexity: 'O(m)',
    codeCpp: `int numDistinct(string s, string t) {
    int m = t.size();
    vector<unsigned long long> dp(m + 1, 0);
    dp[0] = 1;
    for (char ch : s) {
        for (int j = m; j >= 1; j--) {
            if (ch == t[j - 1]) dp[j] += dp[j - 1];
        }
    }
    return (int)dp[m];
}`,
  },

  // ── 6. lis-dp ─────────────────────────────────────────────────
  {
    id: 'longest-increasing-subsequence',
    title: 'Longest Increasing Subsequence (LIS)',
    lcNumber: 300,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/longest-increasing-subsequence-1587115620/1',
    leetcodeUrl: 'https://leetcode.com/problems/longest-increasing-subsequence/',
    difficulty: 'Medium',
    pattern: 'Patience Sorting Binary Search',
    logicSlug: 'lis-dp',
    summary: 'Keep tails[len−1] = smallest ending value for an increasing subsequence of length len; update via lower_bound.',
    problemStatement: 'Given an integer array nums, return the length of the longest strictly increasing subsequence.',
    exampleInput: 'nums = [10, 9, 2, 5, 3, 7, 101, 18]',
    exampleOutput: '4 ([2, 3, 7, 101])',
    hints: ['Use lower_bound for strictly increasing (<); use upper_bound for non-decreasing (<=).'],
    approaches: [
      { name: 'O(n²) DP Table', tag: 'Better', time: 'O(n²)', space: 'O(n)', explanation: 'Needed when reconstructing elements or counting variations.' },
      { name: 'Binary Search Tails', tag: 'Optimal', time: 'O(n log n)', space: 'O(n)', explanation: 'tails stays sorted so lower_bound places each value in O(log n).' },
    ],
    keyTakeaway: 'tails.size() is the exact LIS length (though tails itself is NOT always a valid subsequence!).',
    timeComplexity: 'O(n log n)',
    spaceComplexity: 'O(n)',
    codeCpp: `int lengthOfLIS(vector<int>& nums) {
    vector<int> tails;
    for (int x : nums) {
        auto it = lower_bound(tails.begin(), tails.end(), x);
        if (it == tails.end()) tails.push_back(x);
        else *it = x;
    }
    return tails.size();
}`,
  },
  {
    id: 'russian-doll-envelopes',
    title: 'Russian Doll Envelopes (2D LIS)',
    lcNumber: 354,
    leetcodeUrl: 'https://leetcode.com/problems/russian-doll-envelopes/',
    difficulty: 'Hard',
    pattern: 'Sort Trick + 1D LIS',
    logicSlug: 'lis-dp',
    summary: 'Sort width ASC, and break ties by height DESC — then run O(n log n) LIS on heights alone!',
    problemStatement: 'Given envelopes [w, h], return the maximum number of envelopes you can nest strictly inside one another.',
    exampleInput: 'envelopes = [[5,4],[6,4],[6,7],[2,3]]',
    exampleOutput: '3 ([2,3] → [5,4] → [6,7])',
    hints: ['Sorting equal widths by height DESC prevents picking two envelopes with the same width!'],
    approaches: [
      { name: 'Custom Sort + Binary Search LIS', tag: 'Optimal', time: 'O(n log n)', space: 'O(n)', explanation: 'Reduces 2D strict nesting cleanly to 1D LIS.' },
    ],
    keyTakeaway: 'Break ties in the second dimension DESC whenever strict inequality is required on the first.',
    timeComplexity: 'O(n log n)',
    spaceComplexity: 'O(n)',
    codeCpp: `int maxEnvelopes(vector<vector<int>>& env) {
    sort(env.begin(), env.end(), [](const auto& a, const auto& b) {
        return a[0] != b[0] ? a[0] < b[0] : a[1] > b[1];
    });
    vector<int> tails;
    for (auto& e : env) {
        auto it = lower_bound(tails.begin(), tails.end(), e[1]);
        if (it == tails.end()) tails.push_back(e[1]);
        else *it = e[1];
    }
    return tails.size();
}`,
  },
  {
    id: 'longest-bitonic-subsequence',
    title: 'Longest Bitonic Subsequence',
    gfgUrl: 'https://www.geeksforgeeks.org/problems/longest-bitonic-subsequence0823/1',
    difficulty: 'Medium',
    pattern: 'Forward LIS + Backward LDS',
    logicSlug: 'lis-dp',
    summary: 'Compute LIS ending at i and LDS starting at i; combine peak len = inc[i] + dec[i] − 1.',
    problemStatement: 'Find the longest subsequence that first strictly increases and then strictly decreases.',
    exampleInput: 'nums = [1, 11, 2, 10, 4, 5, 2, 1]',
    exampleOutput: '6',
    hints: ['On strict bitonic variants (GFG), require inc[i] > 1 && dec[i] > 1 so monotonic arrays are excluded.'],
    approaches: [
      { name: 'Prefix LIS + Suffix LDS', tag: 'Optimal', time: 'O(n²)', space: 'O(n)', explanation: 'Treats every index i as the peak of the mountain.' },
    ],
    keyTakeaway: 'Subtract 1 at the peak because index i is counted in both inc[i] and dec[i].',
    timeComplexity: 'O(n²)',
    spaceComplexity: 'O(n)',
    codeCpp: `int longestBitonic(vector<int>& nums) {
    int n = nums.size();
    vector<int> inc(n, 1), dec(n, 1);
    for (int i = 0; i < n; i++)
        for (int j = 0; j < i; j++)
            if (nums[j] < nums[i]) inc[i] = max(inc[i], inc[j] + 1);
    for (int i = n - 1; i >= 0; i--)
        for (int j = n - 1; j > i; j--)
            if (nums[j] < nums[i]) dec[i] = max(dec[i], dec[j] + 1);
    int best = 0;
    for (int i = 0; i < n; i++)
        if (inc[i] > 1 && dec[i] > 1)
            best = max(best, inc[i] + dec[i] - 1);
    return best;
}`,
  },

  // ── 7. stock-dp ───────────────────────────────────────────────
  {
    id: 'stock-buy-sell-ii',
    title: 'Best Time to Buy & Sell Stock II',
    lcNumber: 122,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/stock-buy-and-sell2611/1',
    leetcodeUrl: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock-ii/',
    difficulty: 'Medium',
    pattern: '2-State Stock DP / Greedy',
    logicSlug: 'stock-dp',
    summary: 'Track hold vs cash profit states — which simplifies to summing every positive daily rise prices[i] − prices[i−1].',
    problemStatement: 'With unlimited transactions (holding at most one share at a time), return the maximum profit possible.',
    exampleInput: 'prices = [7, 1, 5, 3, 6, 4]',
    exampleOutput: '7 ((5−1) + (6−3))',
    hints: ['Any multi-day climb equals the sum of its single-day positive steps!'],
    approaches: [
      { name: 'Sum Positive Steps / 2-State', tag: 'Optimal', time: 'O(n)', space: 'O(1)', explanation: 'Identical result to tracking hold/cash DP states.' },
    ],
    keyTakeaway: 'Unlimited free transactions always capture every upward slope.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    codeCpp: `int maxProfit(vector<int>& prices) {
    int profit = 0;
    for (int i = 1; i < (int)prices.size(); i++) {
        if (prices[i] > prices[i - 1])
            profit += prices[i] - prices[i - 1];
    }
    return profit;
}`,
  },
  {
    id: 'stock-buy-sell-iii',
    title: 'Best Time to Buy & Sell Stock III (At Most 2)',
    lcNumber: 123,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/buy-and-sell-a-share-at-most-twice/1',
    leetcodeUrl: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iii/',
    difficulty: 'Hard',
    pattern: '4-Variable State Machine DP',
    logicSlug: 'stock-dp',
    summary: 'Chain 4 states in one pass: buy1 → sell1 → buy2 → sell2, feeding sell1 profit directly into buy2.',
    problemStatement: 'Find the maximum profit completing at most two non-overlapping buy/sell transactions.',
    exampleInput: 'prices = [3, 3, 5, 0, 0, 3, 1, 4]',
    exampleOutput: '6 ((3−0) + (4−1))',
    hints: ['buy2 = max(buy2, sell1 − price) automatically reinvests transaction 1\'s profit!'],
    approaches: [
      { name: '4-State Compressed DP', tag: 'Optimal', time: 'O(n)', space: 'O(1)', explanation: 'Zero arrays needed — tracks best balance after each of the 4 moves.' },
    ],
    keyTakeaway: 'Any k-transaction cap generalizes directly to a 2k-state machine!',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    codeCpp: `int maxProfit(vector<int>& prices) {
    int buy1 = INT_MIN, sell1 = 0;
    int buy2 = INT_MIN, sell2 = 0;
    for (int p : prices) {
        buy1  = max(buy1,  -p);
        sell1 = max(sell1, buy1 + p);
        buy2  = max(buy2,  sell1 - p);
        sell2 = max(sell2, buy2 + p);
    }
    return sell2;
}`,
  },
  {
    id: 'stock-buy-sell-cooldown',
    title: 'Best Time to Buy & Sell Stock with Cooldown',
    lcNumber: 309,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/stock-buy-and-sell-with-cooldown/1',
    leetcodeUrl: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-cooldown/',
    difficulty: 'Medium',
    pattern: '3-State Machine DP',
    logicSlug: 'stock-dp',
    summary: 'Maintain three states: hold, sold (just sold today, forced cooldown tomorrow), and rest (free to buy).',
    problemStatement: 'Complete unlimited transactions with a mandatory 1-day cooldown after every sale.',
    exampleInput: 'prices = [1, 2, 3, 0, 2]',
    exampleOutput: '3 (buy 1, sell 2, cool, buy 0, sell 2)',
    hints: ['Buying today can only transition from yesterday\'s rest state (never sold).'],
    approaches: [
      { name: 'Hold / Sold / Rest DP', tag: 'Optimal', time: 'O(n)', space: 'O(1)', explanation: 'Three integer variables update simultaneously each day.' },
    ],
    keyTakeaway: 'Draw the state transition arrows first — the code becomes 4 lines.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    codeCpp: `int maxProfit(vector<int>& prices) {
    int hold = -prices[0], sold = 0, rest = 0;
    for (int i = 1; i < (int)prices.size(); i++) {
        int prevSold = sold;
        sold = hold + prices[i];
        hold = max(hold, rest - prices[i]);
        rest = max(rest, prevSold);
    }
    return max(sold, rest);
}`,
  },

  // ── 8. interval-and-tree-dp ───────────────────────────────────
  {
    id: 'matrix-chain-multiplication',
    title: 'Matrix Chain Multiplication (MCM)',
    gfgUrl: 'https://www.geeksforgeeks.org/problems/matrix-chain-multiplication0303/1',
    difficulty: 'Hard',
    pattern: 'Interval / Partition DP',
    logicSlug: 'interval-and-tree-dp',
    summary: 'Try every split point k between i and j−1; compute dp[i][k] + dp[k+1][j] + dim[i−1]*dim[k]*dim[j].',
    problemStatement: 'Given dimensions array arr of size n representing n−1 matrices, find the minimum scalar multiplications needed to multiply the whole chain.',
    exampleInput: 'arr = [2, 1, 3, 4]',
    exampleOutput: '20',
    hints: ['Fill by increasing interval length len = 2..n−1 so shorter sub-chains are always ready first!'],
    approaches: [
      { name: 'Gap-Order Interval DP', tag: 'Optimal', time: 'O(n³)', space: 'O(n²)', explanation: 'Every split k combines two already-solved smaller intervals.' },
    ],
    keyTakeaway: 'In Interval DP, always iterate by increasing sub-interval length (or use memoization).',
    timeComplexity: 'O(n³)',
    spaceComplexity: 'O(n²)',
    codeCpp: `int matrixMultiplication(vector<int>& arr) {
    int n = arr.size();
    vector<vector<int>> dp(n, vector<int>(n, 0));
    for (int len = 2; len < n; len++) {
        for (int i = 1; i + len - 1 < n; i++) {
            int j = i + len - 1;
            dp[i][j] = INT_MAX;
            for (int k = i; k < j; k++) {
                int cost = dp[i][k] + dp[k + 1][j] + arr[i - 1] * arr[k] * arr[j];
                dp[i][j] = min(dp[i][j], cost);
            }
        }
    }
    return dp[1][n - 1];
}`,
  },
  {
    id: 'burst-balloons',
    title: 'Burst Balloons',
    lcNumber: 312,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/burst-balloons/1',
    leetcodeUrl: 'https://leetcode.com/problems/burst-balloons/',
    difficulty: 'Hard',
    pattern: 'Last-Action Interval DP',
    logicSlug: 'interval-and-tree-dp',
    summary: 'Pad nums with 1 on both ends and pick which balloon k bursts LAST inside open range (l, r) so left and right stay independent!',
    problemStatement: 'Burst all balloons to maximize coins. Bursting balloon i gives nums[left] * nums[i] * nums[right].',
    exampleInput: 'nums = [3, 1, 5, 8]',
    exampleOutput: '167',
    hints: ['Picking the FIRST balloon breaks independence because neighbors merge — pick the LAST balloon k instead!'],
    approaches: [
      { name: 'Last-Burst Interval DP', tag: 'Optimal', time: 'O(n³)', space: 'O(n²)', explanation: 'When k bursts last, its neighbors are guaranteed to be a[l] and a[r].' },
    ],
    keyTakeaway: 'Reverse time: thinking about which element acts LAST decouples left and right subproblems.',
    timeComplexity: 'O(n³)',
    spaceComplexity: 'O(n²)',
    codeCpp: `int maxCoins(vector<int>& nums) {
    int n = nums.size();
    vector<int> a(n + 2, 1);
    for (int i = 0; i < n; i++) a[i + 1] = nums[i];
    vector<vector<int>> dp(n + 2, vector<int>(n + 2, 0));
    for (int len = 2; len < n + 2; len++) {
        for (int l = 0; l + len < n + 2; l++) {
            int r = l + len;
            for (int k = l + 1; k < r; k++) {
                dp[l][r] = max(dp[l][r],
                    dp[l][k] + dp[k][r] + a[l] * a[k] * a[r]);
            }
        }
    }
    return dp[0][n + 1];
}`,
  },
  {
    id: 'palindrome-partitioning-ii',
    title: 'Palindrome Partitioning II (Min Cuts)',
    lcNumber: 132,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/palindromic-patitioning4845/1',
    leetcodeUrl: 'https://leetcode.com/problems/palindrome-partitioning-ii/',
    difficulty: 'Hard',
    pattern: 'Front Partition 1D DP',
    logicSlug: 'interval-and-tree-dp',
    summary: 'Precompute isPal[i][j] in O(n²), then dp[i] = min cuts to partition suffix s[i..n−1] (returns dp[0] − 1).',
    problemStatement: 'Given a string s, return the minimum number of cuts needed so every substring is a palindrome.',
    exampleInput: 's = "aab"',
    exampleOutput: '1 ("aa" | "b")',
    hints: ['Precomputing isPal[][] drops time from O(n³) down to O(n²)!'],
    approaches: [
      { name: 'Precompute Pal + Front DP', tag: 'Optimal', time: 'O(n²)', space: 'O(n²)', explanation: 'Checks palindrome cuts in O(1) inside the DP loop.' },
    ],
    keyTakeaway: 'Whenever front-partition DP asks isPal(i, j) repeatedly, precompute the 2D table first.',
    timeComplexity: 'O(n²)',
    spaceComplexity: 'O(n²)',
    codeCpp: `int minCut(string s) {
    int n = s.size();
    vector<vector<bool>> pal(n, vector<bool>(n, false));
    for (int i = n - 1; i >= 0; i--) {
        for (int j = i; j < n; j++) {
            if (s[i] == s[j] && (j - i <= 2 || pal[i + 1][j - 1]))
                pal[i][j] = true;
        }
    }
    vector<int> dp(n + 1, 0);
    for (int i = n - 1; i >= 0; i--) {
        int best = INT_MAX;
        for (int j = i; j < n; j++) {
            if (pal[i][j]) best = min(best, 1 + dp[j + 1]);
        }
        dp[i] = best;
    }
    return dp[0] - 1;
}`,
  },
  {
    id: 'house-robber-iii',
    title: 'House Robber III (Tree DP)',
    lcNumber: 337,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/maximum-sum-of-non-adjacent-nodes/1',
    leetcodeUrl: 'https://leetcode.com/problems/house-robber-iii/',
    difficulty: 'Medium',
    pattern: 'Post-Order Pair Tree DP',
    logicSlug: 'interval-and-tree-dp',
    summary: 'Each node returns {robThis, skipThis}: robbing takes node->val + skip(L) + skip(R); skipping takes max(L) + max(R).',
    problemStatement: 'Binary tree houses trigger an alarm if two directly-linked parent/child houses are both robbed. Find the maximum loot.',
    exampleInput: 'root = [3, 2, 3, null, 3, null, 1]',
    exampleOutput: '7 (3 + 3 + 1)',
    hints: ['Return a pair<int, int> from DFS so every node is visited strictly once!'],
    approaches: [
      { name: 'Post-Order {rob, skip} DP', tag: 'Optimal', time: 'O(n)', space: 'O(h)', explanation: 'Solves overlapping tree decisions cleanly bottom-up.' },
    ],
    keyTakeaway: 'Returning {take, skip} from every node is the core template for independent-set Tree DP.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(h)',
    codeCpp: `pair<int, int> dfs(TreeNode* root) {
    if (!root) return {0, 0};
    auto L = dfs(root->left);
    auto R = dfs(root->right);
    int rob = root->val + L.second + R.second;
    int skip = max(L.first, L.second) + max(R.first, R.second);
    return {rob, skip};
}

int rob(TreeNode* root) {
    auto res = dfs(root);
    return max(res.first, res.second);
}`,
  },
];
