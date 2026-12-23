import type { DsaTopic, DsaQuestion } from './types';

const greedyQuestions: DsaQuestion[] = [
  // ── 1. greedy-basics ──────────────────────────────────────────
  {
    id: 'assign-cookies',
    title: 'Assign Cookies',
    lcNumber: 455,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/assign-cookies/1',
    leetcodeUrl: 'https://leetcode.com/problems/assign-cookies/',
    difficulty: 'Easy',
    pattern: 'Sort + Two Pointers Greedy',
    logicSlug: 'greedy-basics',
    summary: 'Sort greed factors and cookie sizes ascending; always give the smallest cookie that satisfies the least greedy child.',
    problemStatement: 'Each child i needs a cookie of size >= greed[i]. Return the maximum number of children you can satisfy giving at most one cookie per child.',
    exampleInput: 'greed = [1, 2, 3], cookies = [1, 1]',
    exampleOutput: '1',
    hints: ['Never waste a huge cookie on a small-greed child when a smaller cookie works.'],
    approaches: [
      { name: 'Sort + Two Pointers', tag: 'Optimal', time: 'O(n log n)', space: 'O(1) aux', explanation: 'Matches each unsatisfied child to the smallest adequate cookie.' },
    ],
    keyTakeaway: 'Giving the cheapest valid resource preserves bigger resources for harder demands later.',
    timeComplexity: 'O(n log n)',
    spaceComplexity: 'O(1) aux',
    codeCpp: `int findContentChildren(vector<int>& g, vector<int>& s) {
    sort(g.begin(), g.end());
    sort(s.begin(), s.end());
    int child = 0, cookie = 0;
    while (child < (int)g.size() && cookie < (int)s.size()) {
        if (s[cookie] >= g[child]) child++;
        cookie++;
    }
    return child;
}`,
  },
  {
    id: 'lemonade-change',
    title: 'Lemonade Change',
    lcNumber: 860,
    leetcodeUrl: 'https://leetcode.com/problems/lemonade-change/',
    difficulty: 'Easy',
    pattern: 'Flexible Change Greedy',
    logicSlug: 'greedy-basics',
    summary: 'When making $15 change for a $20 bill, prefer spending $10 + $5 before spending three $5 bills.',
    problemStatement: 'Each lemonade costs $5. Customers pay with $5, $10, or $20 bills in order. Return true if you can provide exact change to every customer.',
    exampleInput: 'bills = [5, 5, 5, 10, 20]',
    exampleOutput: 'true',
    hints: ['$5 bills are strictly more versatile than $10 bills — save $5s whenever possible!'],
    approaches: [
      { name: 'Bill Counter Greedy', tag: 'Optimal', time: 'O(n)', space: 'O(1)', explanation: 'Tracks only five and ten bill counts.' },
    ],
    keyTakeaway: 'Always spend less-flexible units first to keep more options open.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    codeCpp: `bool lemonadeChange(vector<int>& bills) {
    int five = 0, ten = 0;
    for (int b : bills) {
        if (b == 5) five++;
        else if (b == 10) {
            if (!five) return false;
            five--; ten++;
        } else {
            if (ten && five) { ten--; five--; }
            else if (five >= 3) five -= 3;
            else return false;
        }
    }
    return true;
}`,
  },
  {
    id: 'fractional-knapsack',
    title: 'Fractional Knapsack',
    gfgUrl: 'https://www.geeksforgeeks.org/problems/fractional-knapsack-1587115620/1',
    difficulty: 'Medium',
    pattern: 'Ratio Sort Greedy',
    logicSlug: 'greedy-basics',
    summary: 'Sort items by value/weight ratio DESC and pack whole items until taking a fraction of the last one.',
    problemStatement: 'Given weights, values, and capacity W, maximize total value if items CAN be broken into fractions.',
    exampleInput: 'W = 50, items = [(60,10), (100,20), (120,30)]',
    exampleOutput: '240.0',
    hints: ['Fractional allows greedy ratio sort; 0/1 (whole items only) REQUIRES DP!'],
    approaches: [
      { name: 'Sort by val/wt DESC', tag: 'Optimal', time: 'O(n log n)', space: 'O(1) aux', explanation: 'Every kg of remaining capacity gets the highest possible value density.' },
    ],
    keyTakeaway: 'Cross-multiply (double)a.val / a.wt > (double)b.val / b.wt carefully — greedy works ONLY because fractions are allowed.',
    timeComplexity: 'O(n log n)',
    spaceComplexity: 'O(1) aux',
    codeCpp: `double fractionalKnapsack(int W, vector<pair<int, int>>& items) {
    // items[i] = {value, weight}
    sort(items.begin(), items.end(), [](const auto& a, const auto& b) {
        return (double)a.first / a.second > (double)b.first / b.second;
    });
    double ans = 0.0;
    for (auto& [val, wt] : items) {
        if (W == 0) break;
        int take = min(W, wt);
        ans += (double)val * take / wt;
        W -= take;
    }
    return ans;
}`,
  },

  // ── 2. interval-scheduling ────────────────────────────────────
  {
    id: 'n-meetings-one-room',
    title: 'N Meetings in One Room (Activity Selection)',
    gfgUrl: 'https://www.geeksforgeeks.org/problems/n-meetings-in-one-room-1587115620/1',
    difficulty: 'Easy',
    pattern: 'End-Time Sort Greedy',
    logicSlug: 'interval-scheduling',
    summary: 'Sort meetings by end time ascending; pick each meeting whose start time is strictly after the last picked end time.',
    problemStatement: 'Given start[] and end[] times of n meetings, return the maximum number of non-overlapping meetings that can fit in one room.',
    exampleInput: 'start = [1,3,0,5,8,5], end = [2,4,6,7,9,9]',
    exampleOutput: '4',
    hints: ['Sorting by start time or shortest duration fails on counter-examples — ALWAYS sort by end time!'],
    approaches: [
      { name: 'Sort by End Time', tag: 'Optimal', time: 'O(n log n)', space: 'O(n)', explanation: 'Earliest finish leaves maximum room for every future meeting.' },
    ],
    keyTakeaway: 'When maximizing non-overlapping count, sort by end time ASC.',
    timeComplexity: 'O(n log n)',
    spaceComplexity: 'O(n)',
    codeCpp: `int maxMeetings(vector<int>& start, vector<int>& end) {
    int n = start.size();
    vector<pair<int, int>> m(n);
    for (int i = 0; i < n; i++) m[i] = {end[i], start[i]};
    sort(m.begin(), m.end());
    int count = 0, lastEnd = INT_MIN;
    for (auto& [e, s] : m) {
        if (s > lastEnd) {
            count++;
            lastEnd = e;
        }
    }
    return count;
}`,
  },
  {
    id: 'non-overlapping-intervals',
    title: 'Non-Overlapping Intervals (Min Removals)',
    lcNumber: 435,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/non-overlapping-intervals/1',
    leetcodeUrl: 'https://leetcode.com/problems/non-overlapping-intervals/',
    difficulty: 'Medium',
    pattern: 'End-Time Complement Greedy',
    logicSlug: 'interval-scheduling',
    summary: 'Min removals = n − max non-overlapping intervals kept (sort by end time ASC).',
    problemStatement: 'Return the minimum number of intervals you need to remove so the rest do not overlap (touching endpoints [1,2] and [2,3] do NOT overlap).',
    exampleInput: 'intervals = [[1,2],[2,3],[3,4],[1,3]]',
    exampleOutput: '1 (remove [1,3])',
    hints: ['Use >= (not >) because touching endpoints are allowed here.'],
    approaches: [
      { name: 'Sort by End Time', tag: 'Optimal', time: 'O(n log n)', space: 'O(1) aux', explanation: 'Exact complement of Activity Selection.' },
    ],
    keyTakeaway: 'Minimizing removed intervals is identical to maximizing kept intervals.',
    timeComplexity: 'O(n log n)',
    spaceComplexity: 'O(1) aux',
    codeCpp: `int eraseOverlapIntervals(vector<vector<int>>& intervals) {
    sort(intervals.begin(), intervals.end(),
         [](const auto& a, const auto& b) { return a[1] < b[1]; });
    int kept = 0, lastEnd = INT_MIN;
    for (auto& iv : intervals) {
        if (iv[0] >= lastEnd) {
            kept++;
            lastEnd = iv[1];
        }
    }
    return (int)intervals.size() - kept;
}`,
  },
  {
    id: 'merge-intervals',
    title: 'Merge Intervals',
    lcNumber: 56,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/overlapping-intervals--170633/1',
    leetcodeUrl: 'https://leetcode.com/problems/merge-intervals/',
    difficulty: 'Medium',
    pattern: 'Start-Time Sort + Merge',
    logicSlug: 'interval-scheduling',
    summary: 'Sort by start time ASC; merge into res.back() when cur[0] <= res.back()[1], otherwise append.',
    problemStatement: 'Given an array of intervals [start, end], merge all overlapping intervals and return the disjoint result.',
    exampleInput: 'intervals = [[1,3],[2,6],[8,10],[15,18]]',
    exampleOutput: '[[1,6],[8,10],[15,18]]',
    hints: ['When merging, take max(res.back()[1], cur[1]) — do NOT overwrite blindly!'],
    approaches: [
      { name: 'Sort by Start + Linear Sweep', tag: 'Optimal', time: 'O(n log n)', space: 'O(n)', explanation: 'Sorting guarantees overlapping intervals sit consecutively.' },
    ],
    keyTakeaway: 'Merging/covering uses start time ASC; selecting max non-overlapping uses end time ASC.',
    timeComplexity: 'O(n log n)',
    spaceComplexity: 'O(n)',
    codeCpp: `vector<vector<int>> merge(vector<vector<int>>& iv) {
    sort(iv.begin(), iv.end());
    vector<vector<int>> res;
    for (auto& cur : iv) {
        if (res.empty() || cur[0] > res.back()[1]) res.push_back(cur);
        else res.back()[1] = max(res.back()[1], cur[1]);
    }
    return res;
}`,
  },
  {
    id: 'minimum-platforms',
    title: 'Minimum Platforms (Sweep Line)',
    gfgUrl: 'https://www.geeksforgeeks.org/problems/minimum-platforms-1587115620/1',
    difficulty: 'Medium',
    pattern: 'Two-Pointer Event Sweep',
    logicSlug: 'interval-scheduling',
    summary: 'Sort arrival and departure arrays separately; walk two pointers counting max concurrent trains.',
    problemStatement: 'Given arrival and departure times of n trains, find the minimum number of platforms needed so no train waits.',
    exampleInput: 'arr = [900,940,950,1100,1500,1800], dep = [910,1200,1120,1130,1900,2000]',
    exampleOutput: '3',
    hints: ['If arrival[i] <= departure[j], a new train arrives before the earliest leaves → need +1 platform!'],
    approaches: [
      { name: 'Sort arr & dep + 2 Pointers', tag: 'Optimal', time: 'O(n log n)', space: 'O(1) aux', explanation: 'Tracks peak overlap count without needing individual train IDs.' },
    ],
    keyTakeaway: 'Peak simultaneous overlap never needs to match which arrival owns which departure.',
    timeComplexity: 'O(n log n)',
    spaceComplexity: 'O(1) aux',
    codeCpp: `int findPlatform(vector<int>& arr, vector<int>& dep) {
    sort(arr.begin(), arr.end());
    sort(dep.begin(), dep.end());
    int i = 0, j = 0, cur = 0, best = 0;
    while (i < (int)arr.size()) {
        if (arr[i] <= dep[j]) { cur++; best = max(best, cur); i++; }
        else { cur--; j++; }
    }
    return best;
}`,
  },

  // ── 3. jobs-and-deadlines ─────────────────────────────────────
  {
    id: 'job-sequencing-problem',
    title: 'Job Sequencing Problem',
    gfgUrl: 'https://www.geeksforgeeks.org/problems/job-sequencing-problem-1587115620/1',
    difficulty: 'Medium',
    pattern: 'Profit Sort + Latest Slot',
    logicSlug: 'jobs-and-deadlines',
    summary: 'Sort jobs by profit DESC and place each job in the LATEST free slot <= its deadline so early slots stay free!',
    problemStatement: 'Each job takes 1 unit of time, has a deadline and a profit. Maximize total profit (and count of jobs completed).',
    exampleInput: 'jobs = [(dead=2,prof=100),(1,19),(2,27),(1,25),(3,15)]',
    exampleOutput: '3 jobs, profit = 142',
    hints: ['Scanning backwards from deadline down to 1 leaves earlier slots open for tighter-deadline jobs.'],
    approaches: [
      { name: 'Sort Profit DESC + Slot Array', tag: 'Optimal', time: 'O(n log n + n·D)', space: 'O(D)', explanation: 'Can also speed up slot finding to O(α(D)) using DSU parent pointers!' },
    ],
    keyTakeaway: 'Schedule high-profit tasks as LATE as allowed by their deadline.',
    timeComplexity: 'O(n log n + n·D)',
    spaceComplexity: 'O(D)',
    codeCpp: `pair<int, int> jobSequencing(vector<int>& deadline, vector<int>& profit) {
    int n = deadline.size(), maxD = 0;
    vector<pair<int, int>> jobs(n);
    for (int i = 0; i < n; i++) {
        jobs[i] = {profit[i], deadline[i]};
        maxD = max(maxD, deadline[i]);
    }
    sort(jobs.rbegin(), jobs.rend());
    vector<int> slot(maxD + 1, 0);
    int cnt = 0, total = 0;
    for (auto& [p, d] : jobs) {
        for (int t = d; t >= 1; t--) {
            if (!slot[t]) { slot[t] = 1; cnt++; total += p; break; }
        }
    }
    return {cnt, total};
}`,
  },
  {
    id: 'task-scheduler',
    title: 'Task Scheduler (Cooldown Idle Formula)',
    lcNumber: 621,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/task-scheduler/1',
    leetcodeUrl: 'https://leetcode.com/problems/task-scheduler/',
    difficulty: 'Medium',
    pattern: 'Bottleneck Frequency Formula',
    logicSlug: 'jobs-and-deadlines',
    summary: 'Anchor the most frequent task: (maxFreq − 1) × (n + 1) + countMax, clamped below by tasks.size().',
    problemStatement: 'Given CPU tasks and cooldown interval n between identical tasks, return the minimum total intervals needed to finish all tasks.',
    exampleInput: 'tasks = ["A","A","A","B","B","B"], n = 2',
    exampleOutput: '8 (A B idle A B idle A B)',
    hints: ['If remaining tasks fill every idle slot completely, the answer is simply tasks.size()!'],
    approaches: [
      { name: 'Max-Frequency Formula', tag: 'Optimal', time: 'O(n)', space: 'O(1)', explanation: 'Counts 26 letters and computes exact frame width in O(1).' },
    ],
    keyTakeaway: 'Place the bottleneck frequency first, then pack lighter tasks into the gaps.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    codeCpp: `int leastInterval(vector<char>& tasks, int n) {
    int freq[26] = {}, maxF = 0, maxCnt = 0;
    for (char c : tasks) maxF = max(maxF, ++freq[c - 'A']);
    for (int f : freq) if (f == maxF) maxCnt++;
    int frame = (maxF - 1) * (n + 1) + maxCnt;
    return max((int)tasks.size(), frame);
}`,
  },
  {
    id: 'candy',
    title: 'Candy (Two-Pass Slope Greedy)',
    lcNumber: 135,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/candy/1',
    leetcodeUrl: 'https://leetcode.com/problems/candy/',
    difficulty: 'Hard',
    pattern: 'Two-Pass Bidirectional Greedy',
    logicSlug: 'jobs-and-deadlines',
    summary: 'Pass left→right fixing left neighbors, then right→left taking max(cur, right + 1).',
    problemStatement: 'Each child gets >= 1 candy, and any child with a strictly higher rating than an adjacent neighbor gets more candies. Return the minimum total.',
    exampleInput: 'ratings = [1, 0, 2]',
    exampleOutput: '5 ([2, 1, 2])',
    hints: ['Solving both directions separately and taking max guarantees neither constraint breaks the other.'],
    approaches: [
      { name: 'Two-Pass L→R & R→L', tag: 'Optimal', time: 'O(n)', space: 'O(n)', explanation: 'Super clean and bug-free compared to peak-valley arithmetic.' },
    ],
    keyTakeaway: 'Split two-sided neighbor rules into one forward pass and one backward pass.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    codeCpp: `int candy(vector<int>& r) {
    int n = r.size();
    vector<int> c(n, 1);
    for (int i = 1; i < n; i++)
        if (r[i] > r[i - 1]) c[i] = c[i - 1] + 1;
    for (int i = n - 2; i >= 0; i--)
        if (r[i] > r[i + 1]) c[i] = max(c[i], c[i + 1] + 1);
    return accumulate(c.begin(), c.end(), 0);
}`,
  },

  // ── 4. jump-and-reach ─────────────────────────────────────────
  {
    id: 'jump-game',
    title: 'Jump Game (Can Reach End)',
    lcNumber: 55,
    leetcodeUrl: 'https://leetcode.com/problems/jump-game/',
    difficulty: 'Medium',
    pattern: 'Farthest Reachable Sweep',
    logicSlug: 'jump-and-reach',
    summary: 'Track farthest index reachable so far; if i ever exceeds farthest, return false.',
    problemStatement: 'Each nums[i] gives max jump length from index i. Return true if you can reach the last index.',
    exampleInput: 'nums = [2, 3, 1, 1, 4]',
    exampleOutput: 'true',
    hints: ['You only need to know whether index i is reachable — not which jump path got you there.'],
    approaches: [
      { name: 'Greedy Max Reach', tag: 'Optimal', time: 'O(n)', space: 'O(1)', explanation: 'Updates farthest = max(farthest, i + nums[i]) in one scan.' },
    ],
    keyTakeaway: 'If you can reach index R, you can reach every index 0..R.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    codeCpp: `bool canJump(vector<int>& nums) {
    int far = 0;
    for (int i = 0; i < (int)nums.size(); i++) {
        if (i > far) return false;
        far = max(far, i + nums[i]);
    }
    return true;
}`,
  },
  {
    id: 'jump-game-ii',
    title: 'Jump Game II (Minimum Jumps)',
    lcNumber: 45,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/minimum-number-of-jumps-1587115620/1',
    leetcodeUrl: 'https://leetcode.com/problems/jump-game-ii/',
    difficulty: 'Medium',
    pattern: 'BFS Layer Window Greedy',
    logicSlug: 'jump-and-reach',
    summary: 'Treat each jump like a BFS layer ending at curEnd; when i hits curEnd, increment jumps and move curEnd = farthest.',
    problemStatement: 'Return the minimum number of jumps to reach the last index (assuming it is reachable).',
    exampleInput: 'nums = [2, 3, 1, 1, 4]',
    exampleOutput: '2 (0 → 1 → 4)',
    hints: ['Stop the loop at n − 2 so you never trigger an extra unnecessary jump at the last index!'],
    approaches: [
      { name: 'Greedy Layer Sweep', tag: 'Optimal', time: 'O(n)', space: 'O(1)', explanation: 'Implicit BFS on array indices with zero queue memory.' },
    ],
    keyTakeaway: 'Think of curEnd..farthest as one implicit BFS distance level.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    codeCpp: `int jump(vector<int>& nums) {
    int jumps = 0, curEnd = 0, far = 0;
    for (int i = 0; i < (int)nums.size() - 1; i++) {
        far = max(far, i + nums[i]);
        if (i == curEnd) {
            jumps++;
            curEnd = far;
        }
    }
    return jumps;
}`,
  },
  {
    id: 'gas-station',
    title: 'Gas Station',
    lcNumber: 134,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/circular-tour-1587115620/1',
    leetcodeUrl: 'https://leetcode.com/problems/gas-station/',
    difficulty: 'Medium',
    pattern: 'Prefix Reset Greedy',
    logicSlug: 'jump-and-reach',
    summary: 'Reset candidate start to i + 1 whenever running tank drops below zero.',
    problemStatement: 'Given gas[i] and cost[i] around a circular route, return the unique starting station index or −1 if impossible.',
    exampleInput: 'gas = [1, 2, 3, 4, 5], cost = [3, 4, 5, 1, 2]',
    exampleOutput: '3',
    hints: ['If total gas < total cost, return −1.', 'If start fails at i, no station in [start..i] can succeed — jump straight to i + 1!'],
    approaches: [
      { name: 'Single-Pass Greedy', tag: 'Optimal', time: 'O(n)', space: 'O(1)', explanation: 'Tracks total surplus and current tank simultaneously.' },
    ],
    keyTakeaway: 'When a prefix runs negative, skip the entire failed segment in one jump.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    codeCpp: `int canCompleteCircuit(vector<int>& gas, vector<int>& cost) {
    int total = 0, tank = 0, start = 0;
    for (int i = 0; i < (int)gas.size(); i++) {
        int diff = gas[i] - cost[i];
        total += diff;
        tank += diff;
        if (tank < 0) {
            tank = 0;
            start = i + 1;
        }
    }
    return total < 0 ? -1 : start;
}`,
  },
  {
    id: 'valid-parenthesis-string',
    title: 'Valid Parenthesis String (* Wildcard)',
    lcNumber: 678,
    leetcodeUrl: 'https://leetcode.com/problems/valid-parenthesis-string/',
    difficulty: 'Medium',
    pattern: 'Open-Count Range Greedy',
    logicSlug: 'jump-and-reach',
    summary: 'Track [lo, hi] = min and max possible open "(" count; clamp lo to 0 and fail if hi ever turns negative.',
    problemStatement: 'String contains "(", ")", and "*" (which can be "(", ")", or empty). Return true if it can be valid.',
    exampleInput: 's = "(*))"',
    exampleOutput: 'true',
    hints: ['At the end, valid iff lo == 0 (meaning 0 open parens is inside the achievable range).'],
    approaches: [
      { name: '[lo, hi] Range Tracking', tag: 'Optimal', time: 'O(n)', space: 'O(1)', explanation: 'Avoids exponential branching on "*" wildcards completely.' },
    ],
    keyTakeaway: 'When choices shift a counter by −1 / 0 / +1, track the reachable interval [lo, hi].',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    codeCpp: `bool checkValidString(string s) {
    int lo = 0, hi = 0;
    for (char c : s) {
        if (c == '(') { lo++; hi++; }
        else if (c == ')') { lo--; hi--; }
        else { lo--; hi++; } // '*'
        if (hi < 0) return false;
        lo = max(lo, 0);
    }
    return lo == 0;
}`,
  },

  // ── 5. greedy-heap-and-huffman ────────────────────────────────
  {
    id: 'huffman-encoding',
    title: 'Huffman Encoding',
    gfgUrl: 'https://www.geeksforgeeks.org/problems/huffman-encoding3345/1',
    difficulty: 'Hard',
    pattern: 'Min-Heap Merge Tree',
    logicSlug: 'greedy-heap-and-huffman',
    summary: 'Repeatedly pop the two lowest-frequency nodes from a min-heap, merge their sum, and push back until 1 root remains.',
    problemStatement: 'Given characters and their frequencies, build the optimal prefix-free Huffman binary codes and return their preorder traversal.',
    exampleInput: 'chars = "abcdef", freq = [5, 9, 12, 13, 16, 45]',
    exampleOutput: 'Optimal prefix-free codes minimizing weighted length',
    hints: ['Assign "0" to left edge and "1" to right edge during preorder DFS.'],
    approaches: [
      { name: 'Min-Heap Tree Build', tag: 'Optimal', time: 'O(n log n)', space: 'O(n)', explanation: 'Pushes frequent symbols closest to the root for shortest codes.' },
    ],
    keyTakeaway: 'Always merging the two lightest items yields the minimum total weighted path cost.',
    timeComplexity: 'O(n log n)',
    spaceComplexity: 'O(n)',
    codeCpp: `struct Node {
    int freq;
    Node *l, *r;
    Node(int f, Node* a = nullptr, Node* b = nullptr) : freq(f), l(a), r(b) {}
};
struct Cmp { bool operator()(Node* a, Node* b) const { return a->freq > b->freq; } };

void collect(Node* root, string code, vector<string>& out) {
    if (!root->l && !root->r) { out.push_back(code); return; }
    collect(root->l, code + "0", out);
    collect(root->r, code + "1", out);
}`,
  },
  {
    id: 'minimum-cost-of-ropes',
    title: 'Minimum Cost of Ropes',
    gfgUrl: 'https://www.geeksforgeeks.org/problems/minimum-cost-of-ropes-1587115620/1',
    difficulty: 'Easy',
    pattern: 'Min-Heap Greedy Merge',
    logicSlug: 'greedy-heap-and-huffman',
    summary: 'Always connect the two shortest ropes first using a min-heap so long ropes get summed the fewest times.',
    problemStatement: 'Given rope lengths, connecting two ropes costs their sum. Return the minimum total cost to join all ropes into one.',
    exampleInput: 'arr = [4, 3, 2, 6]',
    exampleOutput: '29 ((2+3)=5, (5+4)=9, (9+6)=15 → 5+9+15)',
    hints: ['Identical greedy proof to Huffman Encoding!'],
    approaches: [
      { name: 'Min-Heap Merge', tag: 'Optimal', time: 'O(n log n)', space: 'O(n)', explanation: 'Uses priority_queue<long long, vector<long long>, greater<>>.' },
    ],
    keyTakeaway: 'Whenever merging costs sum and repeats, merge the smallest two every step.',
    timeComplexity: 'O(n log n)',
    spaceComplexity: 'O(n)',
    codeCpp: `long long minCost(vector<int>& arr) {
    priority_queue<long long, vector<long long>, greater<>> pq(arr.begin(), arr.end());
    long long cost = 0;
    while (pq.size() > 1) {
        long long a = pq.top(); pq.pop();
        long long b = pq.top(); pq.pop();
        cost += a + b;
        pq.push(a + b);
    }
    return cost;
}`,
  },
  {
    id: 'reorganize-string',
    title: 'Reorganize String (No Adjacent Equal)',
    lcNumber: 767,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/rearrange-characters4659/1',
    leetcodeUrl: 'https://leetcode.com/problems/reorganize-string/',
    difficulty: 'Medium',
    pattern: 'Max-Heap Cooldown Pairing',
    logicSlug: 'greedy-heap-and-huffman',
    summary: 'Pop the two highest-frequency characters together, append both, decrement, and push back if count > 0.',
    problemStatement: 'Rearrange string s so no two adjacent characters are the same, or return "" if impossible.',
    exampleInput: 's = "aab"',
    exampleOutput: '"aba"',
    hints: ['Impossible iff maxFreq > (n + 1) / 2!'],
    approaches: [
      { name: 'Max-Heap Pair Pop', tag: 'Optimal', time: 'O(n log 26)', space: 'O(1)', explanation: 'Always separates the heaviest remaining character immediately.' },
    ],
    keyTakeaway: 'If any item repeats more than ceil(n / 2) times, pigeonhole principle makes separation impossible.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    codeCpp: `string reorganizeString(string s) {
    int freq[26] = {};
    for (char c : s) freq[c - 'a']++;
    priority_queue<pair<int, char>> pq;
    for (int i = 0; i < 26; i++)
        if (freq[i]) pq.push({freq[i], char('a' + i)});
    string res;
    while (pq.size() >= 2) {
        auto [f1, c1] = pq.top(); pq.pop();
        auto [f2, c2] = pq.top(); pq.pop();
        res += c1; res += c2;
        if (--f1) pq.push({f1, c1});
        if (--f2) pq.push({f2, c2});
    }
    if (!pq.empty()) {
        if (pq.top().first > 1) return "";
        res += pq.top().second;
    }
    return res;
}`,
  },

  // ── 6. greedy-matching-and-two-pointer ────────────────────────
  {
    id: 'boats-to-save-people',
    title: 'Boats to Save People',
    lcNumber: 881,
    leetcodeUrl: 'https://leetcode.com/problems/boats-to-save-people/',
    difficulty: 'Medium',
    pattern: 'Lightest + Heaviest Pairing',
    logicSlug: 'greedy-matching-and-two-pointer',
    summary: 'Sort weights; try pairing the lightest person with the heaviest — otherwise send the heaviest alone.',
    problemStatement: 'Each boat holds at most 2 people with combined weight <= limit. Return the minimum number of boats needed.',
    exampleInput: 'people = [3, 2, 2, 1], limit = 3',
    exampleOutput: '3 ([1,2], [2], [3])',
    hints: ['If the lightest person cannot fit with the heaviest, nobody else can either!'],
    approaches: [
      { name: 'Sort + Opposite Two Pointers', tag: 'Optimal', time: 'O(n log n)', space: 'O(1) aux', explanation: 'Always resolves the heaviest remaining person per boat.' },
    ],
    keyTakeaway: 'Pair extreme ends (min + max) whenever a capacity limit allows at most 2 items.',
    timeComplexity: 'O(n log n)',
    spaceComplexity: 'O(1) aux',
    codeCpp: `int numRescueBoats(vector<int>& p, int limit) {
    sort(p.begin(), p.end());
    int l = 0, r = (int)p.size() - 1, boats = 0;
    while (l <= r) {
        if (p[l] + p[r] <= limit) l++;
        r--;
        boats++;
    }
    return boats;
}`,
  },
  {
    id: 'partition-labels',
    title: 'Partition Labels',
    lcNumber: 763,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/partition-labels/1',
    leetcodeUrl: 'https://leetcode.com/problems/partition-labels/',
    difficulty: 'Medium',
    pattern: 'Last-Occurrence Boundary Sweep',
    logicSlug: 'greedy-matching-and-two-pointer',
    summary: 'Record last[c] for every char, expand end = max(end, last[s[i]]), and cut whenever i == end.',
    problemStatement: 'Split string s into as many contiguous parts as possible so each letter appears in at most one part. Return the part lengths.',
    exampleInput: 's = "ababcbacadefegdehijhklij"',
    exampleOutput: '[9, 7, 8]',
    hints: ['A cut is safe the exact moment every letter inside the current window has finished appearing!'],
    approaches: [
      { name: 'Last-Index Greedy Cut', tag: 'Optimal', time: 'O(n)', space: 'O(1)', explanation: 'Two linear scans using a 26-int array.' },
    ],
    keyTakeaway: 'Cutting at the earliest safe index i == end maximizes the number of partitions.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    codeCpp: `vector<int> partitionLabels(string s) {
    int last[26] = {};
    for (int i = 0; i < (int)s.size(); i++) last[s[i] - 'a'] = i;
    vector<int> res;
    int start = 0, end = 0;
    for (int i = 0; i < (int)s.size(); i++) {
        end = max(end, last[s[i] - 'a']);
        if (i == end) {
            res.push_back(end - start + 1);
            start = i + 1;
        }
    }
    return res;
}`,
  },
  {
    id: 'remove-k-digits',
    title: 'Remove K Digits',
    lcNumber: 402,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/remove-k-digits/1',
    leetcodeUrl: 'https://leetcode.com/problems/remove-k-digits/',
    difficulty: 'Medium',
    pattern: 'Monotonic Digit Stack Greedy',
    logicSlug: 'greedy-matching-and-two-pointer',
    summary: 'Pop larger previous digits while k > 0 and cur < st.back(), then trim any leftover k from the end and strip leading zeros.',
    problemStatement: 'Given numeric string num and integer k, remove k digits to produce the smallest possible number.',
    exampleInput: 'num = "1432219", k = 3',
    exampleOutput: '"1219"',
    hints: ['Leftmost digits carry the highest place value — shrink them first!'],
    approaches: [
      { name: 'Monotonic Increasing String', tag: 'Optimal', time: 'O(n)', space: 'O(n)', explanation: 'Uses a string directly as a stack to avoid extra conversion.' },
    ],
    keyTakeaway: 'When minimizing lexicographically, delete the earliest peak digit where a[i] > a[i+1].',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    codeCpp: `string removeKdigits(string num, int k) {
    string st;
    for (char c : num) {
        while (k > 0 && !st.empty() && st.back() > c) {
            st.pop_back();
            k--;
        }
        if (!st.empty() || c != '0') st.push_back(c);
    }
    while (k > 0 && !st.empty()) { st.pop_back(); k--; }
    return st.empty() ? "0" : st;
}`,
  },
];

export const greedyTopic: DsaTopic = {
  slug: 'greedy',
  name: 'Greedy Algorithms',
  shortName: 'Greedy',
  phase: 6,
  phaseLabel: 'Phase 6 · Greedy Algorithms',
  days: '4–5 Days',
  targetProblems: 20,
  order: 15,
  summary:
    'Exchange proofs, interval scheduling & sweep lines, job deadlines, Jump Game & Gas Station resets, Huffman min-heap merging, two-pointer pairing, and monotonic digit greedy in C++.',
  heroTagline: 'Always prove why a local best choice can never ruin the global optimum.',
  workedExample: {
    title: 'Gas Station — Skip Every Failed Prefix in One Jump',
    analogy:
      'If you drive from station start and run out of fuel at station i, could any station in between have carried you past i? No — you entered each middle station with >= 0 extra fuel and still failed! Jump straight to i + 1.',
    input: 'gas = [1, 2, 3, 4, 5], cost = [3, 4, 5, 1, 2]',
    steps: [
      'Total gas (15) >= total cost (15), so a valid start is guaranteed.',
      'i = 0..2: net gains are −2, −2, −2 — tank drops below 0 each time, resetting start to i + 1.',
      'Start at i = 3: tank = 4 − 1 = 3, then at i = 4 tank = 3 + (5 − 2) = 6 → succeeds!',
    ],
    output: '3 (start at station index 3)',
    whyItClicks:
      'A greedy reset skips entire doomed segments at once — turning O(n²) simulation into one O(n) pass.',
  },
  prerequisites: ['Sorting Algorithms', 'Heap / Priority Queue'],
  coreIdeas: [
    'Use an exchange argument (or test a counter-example!) before trusting greedy',
    'Sort by END time for max non-overlapping count; START time for merging intervals',
    'Reset doomed prefixes in Jump Game / Gas Station to achieve O(n) time & O(1) space',
    'Use a min-heap whenever repeated merging sums the two lightest pieces (Huffman / Ropes)',
  ],
  conceptMap: {
    overview: 'Move from simple sorting greedy rules to interval sweeps, resets, Huffman trees, and monotonic cuts.',
    nodes: [
      { id: 'gb', step: 1, label: 'Sort & Exchange', layer: 'Foundation', role: 'Assign Cookies, Lemonade Change, Fractional Knapsack.', tags: ['Proof'], logicSlug: 'greedy-basics', x: 16, y: 26 },
      { id: 'iv', step: 2, label: 'Intervals & Sweep', layer: 'Pattern', role: 'Activity Selection, Non-Overlapping, Merge, Platforms.', tags: ['End Time'], logicSlug: 'interval-scheduling', x: 50, y: 22 },
      { id: 'jb', step: 3, label: 'Jobs & Slopes', layer: 'Pattern', role: 'Job Sequencing, Task Scheduler, Candy.', tags: ['Deadlines'], logicSlug: 'jobs-and-deadlines', x: 84, y: 26 },
      { id: 'jp', step: 4, label: 'Jumps & Resets', layer: 'Technique', role: 'Jump Game I/II, Gas Station, Valid Parens *.', tags: ['O(1) Space'], logicSlug: 'jump-and-reach', x: 20, y: 74 },
      { id: 'hf', step: 5, label: 'Heap & Huffman', layer: 'Application', role: 'Huffman Encoding, Min Cost Ropes, Reorganize.', tags: ['Min-Heap'], logicSlug: 'greedy-heap-and-huffman', x: 52, y: 76 },
      { id: 'mt', step: 6, label: 'Pair & Cut', layer: 'Application', role: 'Boats, Partition Labels, Remove K Digits.', tags: ['Two Ptr'], logicSlug: 'greedy-matching-and-two-pointer', x: 84, y: 72 },
    ],
    edges: [
      { from: 'gb', to: 'iv', label: 'sort order' },
      { from: 'iv', to: 'jb', label: 'deadlines' },
      { from: 'gb', to: 'jp', label: 'prefix skip' },
      { from: 'gb', to: 'hf', label: 'dynamic min' },
      { from: 'iv', to: 'mt', label: 'boundaries' },
    ],
  },
  logics: [
    {
      slug: 'greedy-basics',
      title: 'Greedy Basics & Exchange Proofs',
      subtitle: 'Local Best Choice · Counter-Example Test',
      summary:
        'A greedy rule works only when swapping an optimal solution\'s choice for the greedy choice never makes the answer worse. Always try to break it with a small example first!',
      intuition:
        'Coins [1, 3, 4] for target 6 breaks greedy (4+1+1 = 3 coins vs 3+3 = 2 coins!). Fractional Knapsack works because breaking items removes indivisibility.',
      whenToUse: [
        'Assign Cookies, Lemonade Change, Fractional Knapsack',
        'Whenever sorting exposes a provably dominant choice',
      ],
      keyInvariants: [
        'Test a 3-element counter-example before writing greedy code.',
      ],
      pitfalls: [
        'Using greedy on 0/1 Knapsack or arbitrary coin denominations — switch to DP!',
      ],
      timeComplexity: 'O(n log n) or O(n)',
      spaceComplexity: 'O(1) aux',
      templateTitle: 'Fractional Knapsack Template',
      templateCpp: `sort(items.begin(), items.end(), [](const auto& a, const auto& b) {
    return (double)a.first / a.second > (double)b.first / b.second;
});
double ans = 0;
for (auto& [val, wt] : items) {
    int take = min(W, wt);
    ans += (double)val * take / wt;
    W -= take;
}`,
      flowOverview: 'Sort by the dominant ratio or value and commit greedily while valid.',
      flowSteps: [
        { step: 1, title: 'Sort Dominant Key', state: 'val / wt DESC', input: 'items', output: 'best first', detail: 'Every unit of capacity earns highest possible return.', complexity: 'O(n log n)', intensity: 50 },
        { step: 2, title: 'Take & Subtract', state: 'min(W, wt)', input: 'capacity W', output: 'ans', detail: 'Stop cleanly when W hits 0.', complexity: 'O(n)', intensity: 90 },
      ],
    },
    {
      slug: 'interval-scheduling',
      title: 'Interval Scheduling & Sweep Lines',
      subtitle: 'End-Time Sort (Select) vs Start-Time Sort (Merge)',
      summary:
        'Pick the earliest-ending interval to leave maximum room for the future; sort by start time when merging overlapping blocks; use two-pointer event sweep for peak overlap.',
      intuition:
        'An interval ending at time 4 always dominates one ending at time 10 when counting non-overlapping slots.',
      whenToUse: [
        'N Meetings / Activity Selection / Non-Overlapping Intervals',
        'Merge Intervals & Minimum Platforms (peak concurrency)',
      ],
      keyInvariants: [
        'Max kept count → sort by end ASC. Merge blocks → sort by start ASC.',
      ],
      pitfalls: [
        'Mixing up < vs <= on touching endpoints (check problem statement!).',
      ],
      timeComplexity: 'O(n log n)',
      spaceComplexity: 'O(1) / O(n)',
      templateTitle: 'Activity Selection Template',
      templateCpp: `sort(intervals.begin(), intervals.end(),
     [](const auto& a, const auto& b) { return a[1] < b[1]; });
int kept = 0, lastEnd = INT_MIN;
for (auto& iv : intervals) {
    if (iv[0] >= lastEnd) { kept++; lastEnd = iv[1]; }
}`,
      flowOverview: 'Commit to the earliest finishing non-overlapping interval every step.',
      flowSteps: [
        { step: 1, title: 'Sort by End Time', state: 'iv[1] ASC', input: 'intervals', output: 'ordered', detail: 'Tightest finish time goes first.', complexity: 'O(n log n)', intensity: 55 },
        { step: 2, title: 'Keep Non-Overlapping', state: 'start >= lastEnd', input: 'iv', output: 'kept++', detail: 'Min removals = n − kept.', complexity: 'O(n)', intensity: 92 },
      ],
    },
    {
      slug: 'jobs-and-deadlines',
      title: 'Job Deadlines, Scheduler & Two-Pass Candy',
      subtitle: 'Latest Free Slot · Bottleneck Frame · L→R + R→L',
      summary:
        'Maximize profit under unit deadlines by picking highest profit first and booking the latest open slot; solve bidirectional rules with two independent sweeps.',
      intuition:
        'Placing a high-profit job at slot t = deadline keeps earlier slots open for tighter jobs that cannot move right.',
      whenToUse: [
        'Job Sequencing, CPU Task Scheduler, Candy distribution',
      ],
      keyInvariants: [
        'In Candy, taking max(leftPass, rightPass) satisfies both neighbors simultaneously.',
      ],
      pitfalls: [
        'Forgetting max((int)tasks.size(), frame) in Task Scheduler when idle slots overflow.',
      ],
      timeComplexity: 'O(n) to O(n·D)',
      spaceComplexity: 'O(1) to O(D)',
      templateTitle: 'Two-Pass Candy Core',
      templateCpp: `vector<int> c(n, 1);
for (int i = 1; i < n; i++)
    if (r[i] > r[i - 1]) c[i] = c[i - 1] + 1;
for (int i = n - 2; i >= 0; i--)
    if (r[i] > r[i + 1]) c[i] = max(c[i], c[i + 1] + 1);`,
      flowOverview: 'Resolve left and right constraints in two clean independent sweeps.',
      flowSteps: [
        { step: 1, title: 'Forward Pass', state: 'r[i] > r[i-1]', input: 'ratings', output: 'left ok', detail: 'Fixes all rising left-to-right slopes.', complexity: 'O(n)', intensity: 50 },
        { step: 2, title: 'Backward Pass', state: 'max(cur, right+1)', input: 'reverse', output: 'both ok', detail: 'Never shrinks an already satisfied count.', complexity: 'O(n)', intensity: 92 },
      ],
    },
    {
      slug: 'jump-and-reach',
      title: 'Jump Games, Gas Station & Ranges',
      subtitle: 'Reachability Horizon · Failed Prefix Reset · [lo, hi]',
      summary:
        'Track the farthest reachable index or active range [lo, hi] in one pass, skipping entire failed prefixes whenever a tank drops negative.',
      intuition:
        'Each jump level in Jump Game II acts exactly like a BFS layer — zero queue needed!',
      whenToUse: [
        'Jump Game I & II, Gas Station circular tour',
        'Valid Parenthesis String with "*" wildcards',
      ],
      keyInvariants: [
        'In Jump Game II, stop loop at n − 2 so landing on the end never adds a phantom jump.',
      ],
      pitfalls: [
        'Forgetting to clamp lo = max(lo, 0) in Valid Parenthesis String.',
      ],
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      templateTitle: 'Gas Station Reset Template',
      templateCpp: `int total = 0, tank = 0, start = 0;
for (int i = 0; i < (int)gas.size(); i++) {
    int diff = gas[i] - cost[i];
    total += diff; tank += diff;
    if (tank < 0) { tank = 0; start = i + 1; }
}
return total < 0 ? -1 : start;`,
      flowOverview: 'Advance one boundary horizon linearly in O(1) space.',
      flowSteps: [
        { step: 1, title: 'Extend Horizon', state: 'tank += diff', input: 'index i', output: 'running state', detail: 'Accumulate surplus or max reach.', complexity: 'O(1)', intensity: 45 },
        { step: 2, title: 'Reset / Jump', state: 'tank < 0', input: 'doomed prefix', output: 'start = i + 1', detail: 'Skip entire failing range safely.', complexity: 'O(n)', intensity: 92 },
      ],
    },
    {
      slug: 'greedy-heap-and-huffman',
      title: 'Min-Heap Greedy & Huffman Coding',
      subtitle: 'Merge Two Lightest · Alternate Heaviest',
      summary:
        'When merging items dynamically changes future weights, keep a priority_queue to pick the two smallest (Huffman / Ropes) or two largest (Reorganize String) every step.',
      intuition:
        'Sorting once is not enough after creating merged sums — a min-heap maintains the true minimum in O(log n).',
      whenToUse: [
        'Huffman Encoding & Minimum Cost of Ropes',
        'Reorganize String (pair top 2 frequencies)',
      ],
      keyInvariants: [
        'Reorganize String is possible iff maxFreq <= (n + 1) / 2.',
      ],
      pitfalls: [
        'Using int instead of long long for summed rope costs can overflow.',
      ],
      timeComplexity: 'O(n log n)',
      spaceComplexity: 'O(n)',
      templateTitle: 'Min Cost Ropes Template',
      templateCpp: `priority_queue<long long, vector<long long>, greater<>> pq(arr.begin(), arr.end());
long long cost = 0;
while (pq.size() > 1) {
    long long a = pq.top(); pq.pop();
    long long b = pq.top(); pq.pop();
    cost += a + b;
    pq.push(a + b);
}`,
      flowOverview: 'Pop the two cheapest elements, merge, sum cost, and push back.',
      flowSteps: [
        { step: 1, title: 'Pop Lightest Two', state: 'pq.top() × 2', input: 'min-heap', output: 'a, b', detail: 'Lightest nodes sink deepest in tree.', complexity: 'O(log n)', intensity: 50 },
        { step: 2, title: 'Merge & Push', state: 'cost += a + b', input: 'a + b', output: 'back to heap', detail: 'Repeat until 1 item remains.', complexity: 'O(n log n)', intensity: 92 },
      ],
    },
    {
      slug: 'greedy-matching-and-two-pointer',
      title: 'Pairing, Partition Labels & Digit Stack',
      subtitle: 'Extreme-End Pairing · Earliest Safe Cut · Monotonic Pop',
      summary:
        'Pair min + max under capacity limits, cut partitions right at last occurrence end, and remove early peak digits to minimize lexicographical value.',
      intuition:
        'Leftmost digits dominate place value, so popping the first digit bigger than its right neighbor always beats deleting later digits.',
      whenToUse: [
        'Boats to Save People (pair lightest + heaviest)',
        'Partition Labels (earliest i == end)',
        'Remove K Digits (monotonic increasing stack)',
      ],
      keyInvariants: [
        'Remember to strip leftover k from the END if digits were already sorted ascending (e.g. "12345").',
      ],
      pitfalls: [
        'Returning "" instead of "0" when all digits are stripped in Remove K Digits.',
      ],
      timeComplexity: 'O(n) / O(n log n)',
      spaceComplexity: 'O(1) / O(n)',
      templateTitle: 'Remove K Digits Core',
      templateCpp: `for (char c : num) {
    while (k > 0 && !st.empty() && st.back() > c) {
        st.pop_back(); k--;
    }
    if (!st.empty() || c != '0') st.push_back(c);
}
while (k > 0 && !st.empty()) { st.pop_back(); k--; }`,
      flowOverview: 'Remove the earliest larger digit so smaller digits shift left.',
      flowSteps: [
        { step: 1, title: 'Pop Peaks', state: 'st.back() > c', input: 'digit c', output: 'smaller head', detail: 'Skip leading zeros automatically.', complexity: 'O(n)', intensity: 55 },
        { step: 2, title: 'Trim Tail', state: 'k > 0', input: 'ascending tail', output: 'min number', detail: 'Fallback to "0" if empty.', complexity: 'O(n)', intensity: 90 },
      ],
    },
  ],
  questions: greedyQuestions,
};
