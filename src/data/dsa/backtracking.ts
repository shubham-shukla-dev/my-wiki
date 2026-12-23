import type { DsaTopic, DsaQuestion } from './types';
import { backtrackingExtraQuestions } from './backtrackingExtraQuestions';

const coreBacktrackingQuestions: DsaQuestion[] = [
  // ── 1. recursion-fundamentals ─────────────────────────────────
  {
    id: 'pow-x-n',
    title: 'Pow(x, n) — Binary Exponentiation',
    lcNumber: 50,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/power-of-numbers-1587115620/1',
    leetcodeUrl: 'https://leetcode.com/problems/powx-n/',
    difficulty: 'Medium',
    pattern: 'Divide & Conquer Recursion',
    logicSlug: 'recursion-fundamentals',
    summary: 'Square half = pow(x, n / 2) to shrink exponent in half every recursive call — O(log n).',
    problemStatement: 'Implement pow(x, n) efficiently, handling large and negative exponents safely (cast n to long long to avoid INT_MIN overflow).',
    exampleInput: 'x = 2.0, n = 10',
    exampleOutput: '1024.0',
    hints: ['Negating INT_MIN as a 32-bit int overflows — always use long long!'],
    approaches: [
      { name: 'Multiply n Times', tag: 'Brute', time: 'O(n)', space: 'O(1)', explanation: 'Times out when n = 2^31 − 1.' },
      { name: 'Binary Exponentiation', tag: 'Optimal', time: 'O(log n)', space: 'O(log n)', explanation: 'Halves exponent every call: x^n = (x^(n/2))².' },
    ],
    keyTakeaway: 'Halving the problem size each call turns O(n) linear recursion into O(log n).',
    timeComplexity: 'O(log n)',
    spaceComplexity: 'O(log n)',
    codeCpp: `double fastPow(double x, long long n) {
    if (n == 0) return 1.0;
    double half = fastPow(x, n / 2);
    return (n % 2 == 0) ? half * half : half * half * x;
}

double myPow(double x, int n) {
    long long exp = n;
    if (exp < 0) { x = 1.0 / x; exp = -exp; }
    return fastPow(x, exp);
}`,
  },
  {
    id: 'tower-of-hanoi',
    title: 'Tower of Hanoi',
    gfgUrl: 'https://www.geeksforgeeks.org/problems/tower-of-hanoi-1587115621/1',
    difficulty: 'Medium',
    pattern: 'Trust-the-Subproblem Recursion',
    logicSlug: 'recursion-fundamentals',
    summary: 'Move n−1 disks to helper, move the largest disk to target, then move n−1 disks from helper to target.',
    problemStatement: 'Given n disks on source rod A, compute the minimum moves (2ⁿ − 1) to shift all disks to destination rod C using helper rod B without placing a larger disk on a smaller one.',
    exampleInput: 'n = 3',
    exampleOutput: '7 moves',
    hints: ['Recurrence: T(n) = 2·T(n − 1) + 1 = 2ⁿ − 1.'],
    approaches: [
      { name: '3-Step Recursive Move', tag: 'Optimal', time: 'O(2ⁿ)', space: 'O(n) stack', explanation: 'Breaks problem of size n into two smaller moves of size n−1.' },
    ],
    keyTakeaway: 'Never trace 8 levels deep manually — trust that the call for n−1 solves itself.',
    timeComplexity: 'O(2ⁿ)',
    spaceComplexity: 'O(n)',
    codeCpp: `long long toh(int n, int from, int to, int aux) {
    if (n == 0) return 0;
    long long left = toh(n - 1, from, aux, to);
    long long right = toh(n - 1, aux, to, from);
    return left + 1 + right;
}`,
  },
  {
    id: 'sort-stack-recursion',
    title: 'Sort a Stack Using Recursion',
    gfgUrl: 'https://www.geeksforgeeks.org/problems/sort-a-stack/1',
    difficulty: 'Medium',
    pattern: 'Hypothesis & Induction',
    logicSlug: 'recursion-fundamentals',
    summary: 'Pop the top element, recursively sort the remaining stack, then insert the popped element back in sorted order.',
    problemStatement: 'Sort a stack of integers in ascending order (largest on top) using only recursion — no extra arrays or loops.',
    exampleInput: 'st = [3, 1, 4, 2] (top = 2)',
    exampleOutput: '[1, 2, 3, 4] (top = 4)',
    hints: ['Write a second recursive helper insertSorted(st, x).'],
    approaches: [
      { name: 'Recursive Pop + Sorted Insert', tag: 'Optimal', time: 'O(n²)', space: 'O(n) stack', explanation: 'Each of the n popped items takes up to O(n) to re-insert.' },
    ],
    keyTakeaway: 'Two small single-purpose recursive functions stay much clearer than one tangled one.',
    timeComplexity: 'O(n²)',
    spaceComplexity: 'O(n)',
    codeCpp: `void insertSorted(stack<int>& st, int x) {
    if (st.empty() || st.top() <= x) {
        st.push(x);
        return;
    }
    int top = st.top(); st.pop();
    insertSorted(st, x);
    st.push(top);
}

void sortStack(stack<int>& st) {
    if (st.empty()) return;
    int top = st.top(); st.pop();
    sortStack(st);
    insertSorted(st, top);
}`,
  },
  {
    id: 'reverse-stack-recursion',
    title: 'Reverse a Stack Using Recursion',
    gfgUrl: 'https://www.geeksforgeeks.org/problems/reverse-a-stack/1',
    difficulty: 'Medium',
    pattern: 'Hypothesis & Induction',
    logicSlug: 'recursion-fundamentals',
    summary: 'Pop top, recursively reverse the rest, then push top to the very bottom with a recursive helper.',
    problemStatement: 'Reverse the elements of a stack in-place using only recursion.',
    exampleInput: 'st = [1, 2, 3, 4] (top = 4)',
    exampleOutput: '[4, 3, 2, 1] (top = 1)',
    hints: ['insertAtBottom pops until empty, pushes x, then pushes popped items back.'],
    approaches: [
      { name: 'Recursive Pop + Insert at Bottom', tag: 'Optimal', time: 'O(n²)', space: 'O(n) stack', explanation: 'Uses only the system call stack as temporary storage.' },
    ],
    keyTakeaway: 'System call stack acts as a hidden second stack during unwinding.',
    timeComplexity: 'O(n²)',
    spaceComplexity: 'O(n)',
    codeCpp: `void insertBottom(stack<int>& st, int x) {
    if (st.empty()) { st.push(x); return; }
    int top = st.top(); st.pop();
    insertBottom(st, x);
    st.push(top);
}

void reverseStack(stack<int>& st) {
    if (st.empty()) return;
    int top = st.top(); st.pop();
    reverseStack(st);
    insertBottom(st, top);
}`,
  },

  // ── 2. decision-tree-backtracking ─────────────────────────────
  {
    id: 'subsets',
    title: 'Subsets (Power Set)',
    lcNumber: 78,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/subsets-1613027340/1',
    leetcodeUrl: 'https://leetcode.com/problems/subsets/',
    difficulty: 'Medium',
    pattern: 'Choose / Explore / Unchoose',
    logicSlug: 'decision-tree-backtracking',
    summary: 'Save a snapshot of path at every node of the decision tree and loop from start..n−1.',
    problemStatement: 'Given an integer array nums of unique elements, return all possible subsets (the power set).',
    exampleInput: 'nums = [1, 2, 3]',
    exampleOutput: '[[],[1],[1,2],[1,2,3],[1,3],[2],[2,3],[3]]',
    hints: ['Pass i + 1 as next start so elements are never reused.'],
    approaches: [
      { name: 'Backtracking DFS', tag: 'Optimal', time: 'O(n · 2ⁿ)', space: 'O(n) aux', explanation: 'Mutates one shared path vector and copies at every snapshot.' },
    ],
    keyTakeaway: 'res.push_back(path) copies by value in C++ before pop_back() undoes the step.',
    timeComplexity: 'O(n · 2ⁿ)',
    spaceComplexity: 'O(n) aux',
    codeCpp: `void dfs(int start, vector<int>& nums, vector<int>& path, vector<vector<int>>& res) {
    res.push_back(path);
    for (int i = start; i < (int)nums.size(); i++) {
        path.push_back(nums[i]);
        dfs(i + 1, nums, path, res);
        path.pop_back();
    }
}

vector<vector<int>> subsets(vector<int>& nums) {
    vector<vector<int>> res;
    vector<int> path;
    dfs(0, nums, path, res);
    return res;
}`,
  },
  {
    id: 'subsets-ii',
    title: 'Subsets II (Distinct Subsets)',
    lcNumber: 90,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/subset-sum-ii/1',
    leetcodeUrl: 'https://leetcode.com/problems/subsets-ii/',
    difficulty: 'Medium',
    pattern: 'Sorted Duplicate Skip',
    logicSlug: 'decision-tree-backtracking',
    summary: 'Sort first, then skip duplicates at the same recursion level with if (i > start && nums[i] == nums[i−1]) continue;.',
    problemStatement: 'Given an integer array nums that may contain duplicates, return all possible unique subsets.',
    exampleInput: 'nums = [1, 2, 2]',
    exampleOutput: '[[],[1],[1,2],[1,2,2],[2],[2,2]]',
    hints: ['Compare i > start (NOT i > 0) so [2, 2] across different levels is still allowed!'],
    approaches: [
      { name: 'Sort + Same-Level Skip', tag: 'Optimal', time: 'O(n · 2ⁿ)', space: 'O(n) aux', explanation: 'Avoids inserting subsets into a costly set.' },
    ],
    keyTakeaway: 'Sorting + i > start && nums[i] == nums[i−1] skips duplicate siblings without killing vertical duplicates.',
    timeComplexity: 'O(n · 2ⁿ)',
    spaceComplexity: 'O(n) aux',
    codeCpp: `void dfs(int start, vector<int>& nums, vector<int>& path, vector<vector<int>>& res) {
    res.push_back(path);
    for (int i = start; i < (int)nums.size(); i++) {
        if (i > start && nums[i] == nums[i - 1]) continue;
        path.push_back(nums[i]);
        dfs(i + 1, nums, path, res);
        path.pop_back();
    }
}

vector<vector<int>> subsetsWithDup(vector<int>& nums) {
    sort(nums.begin(), nums.end());
    vector<vector<int>> res;
    vector<int> path;
    dfs(0, nums, path, res);
    return res;
}`,
  },
  {
    id: 'subset-sums',
    title: 'Subset Sums',
    gfgUrl: 'https://www.geeksforgeeks.org/problems/subset-sums2234/1',
    difficulty: 'Medium',
    pattern: 'Pick / Not-Pick Recursion',
    logicSlug: 'decision-tree-backtracking',
    summary: 'At each index make two calls: add arr[i] to sum (pick) or keep sum unchanged (not pick).',
    problemStatement: 'Given an array of integers, return the sum of every possible subset (including the empty subset with sum 0).',
    exampleInput: 'arr = [2, 3]',
    exampleOutput: '[0, 2, 3, 5]',
    hints: ['Record sum only when idx == arr.size().'],
    approaches: [
      { name: 'Pick / Not-Pick DFS', tag: 'Optimal', time: 'O(2ⁿ)', space: 'O(n) stack', explanation: 'Visits all 2ⁿ leaves directly with zero vector copies.' },
    ],
    keyTakeaway: 'Scalar parameters like sum undo themselves automatically on return — no pop needed!',
    timeComplexity: 'O(2ⁿ)',
    spaceComplexity: 'O(n)',
    codeCpp: `void dfs(int idx, int sum, const vector<int>& arr, vector<int>& res) {
    if (idx == (int)arr.size()) {
        res.push_back(sum);
        return;
    }
    dfs(idx + 1, sum + arr[idx], arr, res); // pick
    dfs(idx + 1, sum, arr, res);          // not pick
}`,
  },
  {
    id: 'generate-parentheses',
    title: 'Generate Parentheses',
    lcNumber: 22,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/generate-all-possible-parentheses/1',
    leetcodeUrl: 'https://leetcode.com/problems/generate-parentheses/',
    difficulty: 'Medium',
    pattern: 'Guarded Branch Pruning',
    logicSlug: 'decision-tree-backtracking',
    summary: 'Add "(" while open < n; add ")" only while close < open so every prefix stays balanced.',
    problemStatement: 'Given n pairs of parentheses, generate all combinations of well-formed balanced parentheses.',
    exampleInput: 'n = 3',
    exampleOutput: '["((()))","(()())","(())()","()(())","()()()"]',
    hints: ['Never add ")" if close == open — that creates an invalid prefix immediately.'],
    approaches: [
      { name: 'Pruned Balance DFS', tag: 'Optimal', time: 'O(4ⁿ / √n)', space: 'O(n) aux', explanation: 'Generates strictly valid Catalan strings with zero wasted checks.' },
    ],
    keyTakeaway: 'Pruning close < open prevents invalid states from ever entering the tree.',
    timeComplexity: 'O(4ⁿ / √n)',
    spaceComplexity: 'O(n) aux',
    codeCpp: `void dfs(int open, int close, int n, string& cur, vector<string>& res) {
    if ((int)cur.size() == 2 * n) {
        res.push_back(cur);
        return;
    }
    if (open < n) {
        cur.push_back('(');
        dfs(open + 1, close, n, cur, res);
        cur.pop_back();
    }
    if (close < open) {
        cur.push_back(')');
        dfs(open, close + 1, n, cur, res);
        cur.pop_back();
    }
}`,
  },

  // ── 3. combinations-and-sum ───────────────────────────────────
  {
    id: 'combination-sum',
    title: 'Combination Sum (Unlimited Reuse)',
    lcNumber: 39,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/combination-sum-1587115620/1',
    leetcodeUrl: 'https://leetcode.com/problems/combination-sum/',
    difficulty: 'Medium',
    pattern: 'Stay-at-i Reuse Backtracking',
    logicSlug: 'combinations-and-sum',
    summary: 'When picking candidate i, pass i (not i + 1) so the same value can be picked again until target reaches 0.',
    problemStatement: 'Given distinct positive integers candidates and target, return all unique combinations summing to target. Each number may be chosen unlimited times.',
    exampleInput: 'candidates = [2, 3, 6, 7], target = 7',
    exampleOutput: '[[2,2,3],[7]]',
    hints: ['Sort first and break out of the loop as soon as candidates[i] > target!'],
    approaches: [
      { name: 'Pick Same Index DFS', tag: 'Optimal', time: 'O(2^(T/min))', space: 'O(T/min)', explanation: 'Sorting enables immediate early termination when c[i] > target.' },
    ],
    keyTakeaway: 'Pass i to reuse an element; pass i + 1 when each element can be used at most once.',
    timeComplexity: 'O(2^(T/m))',
    spaceComplexity: 'O(T/m)',
    codeCpp: `void dfs(int start, int target, vector<int>& c, vector<int>& path, vector<vector<int>>& res) {
    if (target == 0) { res.push_back(path); return; }
    for (int i = start; i < (int)c.size(); i++) {
        if (c[i] > target) break; // sorted pruning
        path.push_back(c[i]);
        dfs(i, target - c[i], c, path, res); // reuse i!
        path.pop_back();
    }
}`,
  },
  {
    id: 'combination-sum-ii',
    title: 'Combination Sum II (Use Once + Duplicates)',
    lcNumber: 40,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/combination-sum-ii-1664263832/1',
    leetcodeUrl: 'https://leetcode.com/problems/combination-sum-ii/',
    difficulty: 'Medium',
    pattern: 'Sort + Dedup + Prune',
    logicSlug: 'combinations-and-sum',
    summary: 'Sort candidates, skip i > start && c[i] == c[i−1], break when c[i] > target, and recurse with i + 1.',
    problemStatement: 'Given candidates (possibly with duplicates) and target, find all unique combinations summing to target using each index at most once.',
    exampleInput: 'candidates = [10,1,2,7,6,1,5], target = 8',
    exampleOutput: '[[1,1,6],[1,2,5],[1,7],[2,6]]',
    hints: ['Check duplicate skip BEFORE picking c[i]; break early if c[i] > target.'],
    approaches: [
      { name: 'Sort + Sibling Skip', tag: 'Optimal', time: 'O(2ⁿ)', space: 'O(n) aux', explanation: 'Produces strictly unique combinations without a hash set.' },
    ],
    keyTakeaway: 'Combine i > start dedup + c[i] > target break + i + 1 step for Combination Sum II.',
    timeComplexity: 'O(2ⁿ)',
    spaceComplexity: 'O(n) aux',
    codeCpp: `void dfs(int start, int target, vector<int>& c, vector<int>& path, vector<vector<int>>& res) {
    if (target == 0) { res.push_back(path); return; }
    for (int i = start; i < (int)c.size(); i++) {
        if (i > start && c[i] == c[i - 1]) continue;
        if (c[i] > target) break;
        path.push_back(c[i]);
        dfs(i + 1, target - c[i], c, path, res);
        path.pop_back();
    }
}`,
  },
  {
    id: 'combination-sum-iii',
    title: 'Combination Sum III (K Digits From 1–9)',
    lcNumber: 216,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/combination-sum-iii/1',
    leetcodeUrl: 'https://leetcode.com/problems/combination-sum-iii/',
    difficulty: 'Medium',
    pattern: 'Fixed-Size Combination DFS',
    logicSlug: 'combinations-and-sum',
    summary: 'Pick strictly increasing digits from 1..9 until k == 0 and n == 0, pruning when d > n.',
    problemStatement: 'Find all valid combinations of k distinct numbers from 1 through 9 that sum up to n.',
    exampleInput: 'k = 3, n = 7',
    exampleOutput: '[[1, 2, 4]]',
    hints: ['Only 9 digits exist — at most C(9, k) combinations total!'],
    approaches: [
      { name: 'Pruned Digit Backtracking', tag: 'Optimal', time: 'O(C(9, k) · k)', space: 'O(k)', explanation: 'Tiny fixed search space with early break when d > n.' },
    ],
    keyTakeaway: 'Stop immediately when k == 0 or remaining digit exceeds target.',
    timeComplexity: 'O(C(9, k) · k)',
    spaceComplexity: 'O(k)',
    codeCpp: `void dfs(int start, int k, int target, vector<int>& path, vector<vector<int>>& res) {
    if (k == 0 && target == 0) { res.push_back(path); return; }
    if (k == 0) return;
    for (int d = start; d <= 9; d++) {
        if (d > target) break;
        path.push_back(d);
        dfs(d + 1, k - 1, target - d, path, res);
        path.pop_back();
    }
}`,
  },
  {
    id: 'letter-combinations-phone',
    title: 'Letter Combinations of a Phone Number',
    lcNumber: 17,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/possible-words-from-phone-digits-1587115620/1',
    leetcodeUrl: 'https://leetcode.com/problems/letter-combinations-of-a-phone-number/',
    difficulty: 'Medium',
    pattern: 'Cartesian Product Backtracking',
    logicSlug: 'combinations-and-sum',
    summary: 'At digit index idx, loop over the 3–4 letters mapped to digits[idx] and recurse on idx + 1.',
    problemStatement: 'Given a string containing digits 2–9, return all possible letter strings the phone keypad could represent.',
    exampleInput: 'digits = "23"',
    exampleOutput: '["ad","ae","af","bd","be","bf","cd","ce","cf"]',
    hints: ['Handle empty input "" cleanly by returning {}.'],
    approaches: [
      { name: 'Keypad Mapping DFS', tag: 'Optimal', time: 'O(n · 4ⁿ)', space: 'O(n) stack', explanation: 'Each digit expands into its 3 or 4 mapped letters.' },
    ],
    keyTakeaway: 'Fixed-depth branching over per-slot option sets is the cleanest backtracking shape.',
    timeComplexity: 'O(n · 4ⁿ)',
    spaceComplexity: 'O(n)',
    codeCpp: `void dfs(int idx, const string& digits, string& cur, vector<string>& res) {
    static const vector<string> map = {
        "", "", "abc", "def", "ghi", "jkl", "mno", "pqrs", "tuv", "wxyz"
    };
    if (idx == (int)digits.size()) { res.push_back(cur); return; }
    for (char ch : map[digits[idx] - '0']) {
        cur.push_back(ch);
        dfs(idx + 1, digits, cur, res);
        cur.pop_back();
    }
}`,
  },
];

export const backtrackingTopic: DsaTopic = {
  slug: 'recursion-and-backtracking',
  name: 'Recursion & Backtracking',
  shortName: 'Backtracking',
  phase: 3,
  phaseLabel: 'Phase 3 · Recursion & Backtracking',
  days: '3–4 Days',
  targetProblems: 23,
  order: 10,
  summary:
    'Call-stack fundamentals, pick/not-pick subsets, Combination Sum pruning, swap & unique permutations, N-Queens, Sudoku, Rat in a Maze, and palindrome/expression partitioning in C++.',
  heroTagline: 'Choose → Explore → Unchoose. Restore every change on return.',
  workedExample: {
    title: 'Building All Subsets With Choose / Explore / Unchoose',
    analogy:
      'Imagine walking past items one by one: put an item in your backpack, explore everything that follows, then pull it back out before trying the next item.',
    input: 'nums = [1, 2]',
    steps: [
      'Start empty: save [].',
      'Choose 1 → save [1]. Recurse → choose 2 → save [1, 2]. Pop 2.',
      'Pop 1. Move to index 1 → choose 2 → save [2]. Pop 2.',
    ],
    output: '[[], [1], [1, 2], [2]] (all 2² = 4 subsets)',
    whyItClicks:
      'One shared path vector walks the entire decision tree — push before recursing, pop_back() right after!',
  },
  prerequisites: ['Arrays', 'Time & Space Complexity'],
  coreIdeas: [
    'Base case stops recursion; recursive step strictly shrinks the problem',
    'Choose → Explore → Unchoose restores shared state cleanly for sibling branches',
    'Sort + i > start && a[i] == a[i−1] skips duplicates without a hash set',
    'Prune impossible branches early (c[i] > target, close < open, O(1) diagonal arrays)',
  ],
  conceptMap: {
    overview: 'Move step by step from simple call-stack induction to full constraint solvers and partitioning.',
    nodes: [
      {
        id: 'fund',
        step: 1,
        label: 'Recursion Basics',
        layer: 'Foundation',
        role: 'Base case, call stack depth, Tower of Hanoi, Pow(x,n), stack induction.',
        tags: ['Base Case', 'Stack'],
        logicSlug: 'recursion-fundamentals',
        x: 16,
        y: 26,
      },
      {
        id: 'sub',
        step: 2,
        label: 'Subsets & Pick/Skip',
        layer: 'Pattern',
        role: 'Power set, Subsets II duplicate skip, Subset Sums, Generate Parentheses.',
        tags: ['2^n', 'Dedup'],
        logicSlug: 'decision-tree-backtracking',
        x: 50,
        y: 22,
      },
      {
        id: 'comb',
        step: 3,
        label: 'Combinations & Sum',
        layer: 'Pattern',
        role: 'Unlimited reuse (i), single use (i+1), fixed-size K, phone keypad.',
        tags: ['Pruning', 'Target'],
        logicSlug: 'combinations-and-sum',
        x: 84,
        y: 26,
      },
      {
        id: 'perm',
        step: 4,
        label: 'Permutations',
        layer: 'Technique',
        role: 'Swap-in-place, sorted unique permutations, K-th factorial jump.',
        tags: ['n!', 'Swap'],
        logicSlug: 'permutations',
        x: 20,
        y: 74,
      },
      {
        id: 'board',
        step: 5,
        label: 'Constraint Solvers',
        layer: 'Application',
        role: 'Rat in a Maze, Word Search, N-Queens, Sudoku, M-Coloring.',
        tags: ['Grid', 'O(1) Diag'],
        logicSlug: 'constraint-backtracking',
        x: 52,
        y: 76,
      },
      {
        id: 'part',
        step: 6,
        label: 'Partitioning',
        layer: 'Application',
        role: 'Palindrome cuts, Word Break II sentences, Expression Add Operators.',
        tags: ['Cuts', 'Precedence'],
        logicSlug: 'partitioning-and-expressions',
        x: 84,
        y: 72,
      },
    ],
    edges: [
      { from: 'fund', to: 'sub', label: '2 choices' },
      { from: 'sub', to: 'comb', label: 'target prune' },
      { from: 'sub', to: 'perm', label: 'all orders' },
      { from: 'comb', to: 'board', label: 'rule check' },
      { from: 'comb', to: 'part', label: 'prefix cuts' },
    ],
  },
  logics: [
    {
      slug: 'recursion-fundamentals',
      title: 'Recursion Fundamentals & Call Stack',
      subtitle: 'Base Case · Hypothesis & Induction · Divide & Conquer',
      summary:
        'Every recursive function needs a clear stopping base case and a smaller subproblem call. Trust that the smaller call returns the right answer.',
      intuition:
        'Each call pushes a frame onto the program stack. Nothing executes below the call until the deeper call finishes and pops back.',
      whenToUse: [
        'Binary exponentiation (halve n every step → O(log n))',
        'Tower of Hanoi, sorting or reversing a stack without extra arrays',
      ],
      keyInvariants: [
        'Always check the base case BEFORE making another recursive call.',
        'Max stack memory equals maximum recursion depth (not total calls!).',
      ],
      pitfalls: [
        'Missing or unreachable base case causes stack overflow.',
        'Negating INT_MIN in 32-bit int overflows — cast to long long first.',
      ],
      timeComplexity: 'O(log n) to O(2ⁿ)',
      spaceComplexity: 'O(depth)',
      templateTitle: 'Safe Binary Exponentiation Template',
      templateCpp: `double fastPow(double x, long long n) {
    if (n == 0) return 1.0;
    double half = fastPow(x, n / 2);
    return (n % 2 == 0) ? half * half : half * half * x;
}`,
      flowOverview: 'Split the input smaller each step until reaching the trivial base case.',
      flowSteps: [
        { step: 1, title: 'Hit Base Case', state: 'n == 0', input: 'smallest input', output: 'direct answer', detail: 'Stops stack growth immediately.', complexity: 'O(1)', intensity: 35 },
        { step: 2, title: 'Unwind & Combine', state: 'combine(sub)', input: 'returned result', output: 'final answer', detail: 'Builds answer cleanly while popping frames.', complexity: 'O(1) / frame', intensity: 88 },
      ],
    },
    {
      slug: 'decision-tree-backtracking',
      title: 'Subsets & Pick / Not-Pick Trees',
      subtitle: 'Choose → Explore → Unchoose · Power Set',
      summary:
        'Walk every combination of elements using one shared path vector: push choice, recurse on i + 1, then pop_back() to leave state clean for siblings.',
      intuition:
        'Every element gives a binary branch — include it or skip it — creating 2ⁿ subsets in total.',
      whenToUse: [
        'Subsets I & II (distinct elements or duplicates)',
        'Subset Sums & Generate Parentheses',
      ],
      keyInvariants: [
        'Undo every mutation right after the recursive call returns.',
        'Copy snapshots with res.push_back(path) safely before pop_back().',
      ],
      pitfalls: [
        'Using i > 0 instead of i > start when skipping duplicates drops valid paths like [2, 2].',
      ],
      timeComplexity: 'O(n · 2ⁿ)',
      spaceComplexity: 'O(n) stack',
      templateTitle: 'Subsets II (Unique) Template',
      templateCpp: `void dfs(int start, vector<int>& nums, vector<int>& path, vector<vector<int>>& res) {
    res.push_back(path);
    for (int i = start; i < (int)nums.size(); i++) {
        if (i > start && nums[i] == nums[i - 1]) continue;
        path.push_back(nums[i]);
        dfs(i + 1, nums, path, res);
        path.pop_back();
    }
}`,
      flowOverview: 'Single shared path visits every subset once and restores cleanly.',
      flowSteps: [
        { step: 1, title: 'Choose & Snapshot', state: 'path.push_back', input: 'nums[i]', output: 'saved subset', detail: 'Every node in the loop tree is a valid subset.', complexity: 'O(1)', intensity: 55 },
        { step: 2, title: 'Explore & Undo', state: 'path.pop_back', input: 'return', output: 'clean state', detail: 'Sibling branch starts from exact parent state.', complexity: 'O(1)', intensity: 92 },
      ],
    },
    {
      slug: 'combinations-and-sum',
      title: 'Combinations, Reuse & Target Pruning',
      subtitle: 'Pass i (Reuse) vs i + 1 (Once) · Early Break',
      summary:
        'Sort candidates so you can stop the loop immediately once candidate > remaining target, and pick i vs i + 1 to control element reuse.',
      intuition:
        'Sorting puts identical values side-by-side (easy dedup) and guarantees every later element is even larger (safe break).',
      whenToUse: [
        'Combination Sum I (unlimited reuse), II (use once with duplicates), III (digits 1–9)',
        'Phone keypad letter combinations (slot-by-slot options)',
      ],
      keyInvariants: [
        'Reuse allowed → recurse with i. Use at most once → recurse with i + 1.',
      ],
      pitfalls: [
        'Using break on an unsorted array skips valid smaller values later in the array!',
      ],
      timeComplexity: 'O(2ⁿ) / O(2^(T/m))',
      spaceComplexity: 'O(target / min)',
      templateTitle: 'Combination Sum II Template',
      templateCpp: `void dfs(int start, int target, vector<int>& c, vector<int>& path, vector<vector<int>>& res) {
    if (target == 0) { res.push_back(path); return; }
    for (int i = start; i < (int)c.size(); i++) {
        if (i > start && c[i] == c[i - 1]) continue;
        if (c[i] > target) break;
        path.push_back(c[i]);
        dfs(i + 1, target - c[i], c, path, res);
        path.pop_back();
    }
}`,
      flowOverview: 'Prune dead branches early with sorted bounds and sibling deduplication.',
      flowSteps: [
        { step: 1, title: 'Prune & Skip Dup', state: 'c[i] > target', input: 'sorted c[]', output: 'break / continue', detail: 'Avoids pointless deeper recursion.', complexity: 'O(1)', intensity: 50 },
        { step: 2, title: 'Advance or Reuse', state: 'i vs i+1', input: 'target - c[i]', output: 'next call', detail: 'Hit target == 0 to collect valid answer.', complexity: 'O(1)', intensity: 92 },
      ],
    },
    {
      slug: 'permutations',
      title: 'Permutations (Swap, Unique & K-th)',
      subtitle: 'n! Arrangements · Swap-In-Place vs used[]',
      summary:
        'Generate all n! orderings by swapping candidates into slot idx (no extra visited array) or using sorted + used[] for duplicate inputs.',
      intuition:
        'Combinations pick WHO joins the group; permutations also decide ORDER — so every remaining unused element can fill slot idx.',
      whenToUse: [
        'All permutations of distinct array/string (swap-in-place)',
        'Unique permutations with duplicate values (sort + !used[i−1] guard)',
        'Direct K-th permutation using factorial blocks (n−1)!',
      ],
      keyInvariants: [
        'In swap-in-place, swap back after the recursive call to restore original order.',
        'In Permutations II, skip when nums[i] == nums[i−1] && !used[i−1].',
      ],
      pitfalls: [
        'Forgetting swap back scrambles remaining sibling iterations.',
        'Running n! generation for K-th permutation times out when n >= 10.',
      ],
      timeComplexity: 'O(n · n!) / O(n²) K-th',
      spaceComplexity: 'O(n) aux',
      templateTitle: 'Swap-In-Place Permutations',
      templateCpp: `void solve(int idx, vector<int>& nums, vector<vector<int>>& res) {
    if (idx == (int)nums.size()) { res.push_back(nums); return; }
    for (int i = idx; i < (int)nums.size(); i++) {
        swap(nums[idx], nums[i]);
        solve(idx + 1, nums, res);
        swap(nums[idx], nums[i]);
    }
}`,
      flowOverview: 'Lock one element per slot idx from left to right until idx == n.',
      flowSteps: [
        { step: 1, title: 'Fix Slot idx', state: 'swap(idx, i)', input: 'i in [idx..n-1]', output: 'chosen head', detail: 'Every unused value gets a turn at idx.', complexity: 'O(1)', intensity: 55 },
        { step: 2, title: 'Restore Slot', state: 'swap back', input: 'return', output: 'restored array', detail: 'Clean state before next swap candidate.', complexity: 'O(1)', intensity: 90 },
      ],
    },
    {
      slug: 'constraint-backtracking',
      title: 'Grid & Constraint Solvers',
      subtitle: 'Rat in a Maze · Word Search · N-Queens · Sudoku · M-Coloring',
      summary:
        'Check validity rules BEFORE committing a move, mark state occupied (or place queen/digit/color), recurse, and reset immediately if the branch fails.',
      intuition:
        'Backtracking becomes fast when constraints cut out illegal moves right at the top instead of waiting until the full board is filled.',
      whenToUse: [
        '2D grid paths (Rat in a Maze, Word Search)',
        'Constraint boards (N-Queens, Sudoku Solver, M-Coloring)',
      ],
      keyInvariants: [
        'N-Queens diagonals share constant (row + col) and (n − 1 + col − row).',
        'Sudoku 3×3 box cell index: 3*(r/3) + i/3 and 3*(c/3) + i%3.',
      ],
      pitfalls: [
        'Forgetting to restore board[r][c] or visited[r][c] after returning false.',
      ],
      timeComplexity: 'O(4^(n²)) / O(n!) / O(9^m)',
      spaceComplexity: 'O(n²) / O(n)',
      templateTitle: 'O(1) Diagonal Check (N-Queens)',
      templateCpp: `if (!rowUsed[row] && !d1[row + col] && !d2[n - 1 + col - row]) {
    board[row][col] = 'Q';
    rowUsed[row] = d1[row + col] = d2[n - 1 + col - row] = 1;
    solve(col + 1, ...);
    board[row][col] = '.';
    rowUsed[row] = d1[row + col] = d2[n - 1 + col - row] = 0;
}`,
      flowOverview: 'Test constraint rule in O(1), commit, recurse, and undo on backtrack.',
      flowSteps: [
        { step: 1, title: 'Validate Move', state: 'safe?', input: 'row, col, val', output: 'skip or place', detail: 'Prunes illegal partial boards instantly.', complexity: 'O(1)', intensity: 55 },
        { step: 2, title: 'Recurse & Undo', state: 'reset on fail', input: 'next slot', output: 'solution / backtrack', detail: 'Stop early once boolean solver returns true.', complexity: 'varies', intensity: 94 },
      ],
    },
    {
      slug: 'partitioning-and-expressions',
      title: 'String Partitioning & Expression Operators',
      subtitle: 'Prefix Cuts · Dictionary Match · Precedence Undo',
      summary:
        'Try every ending index end from idx..n−1; only recurse on end + 1 when the cut prefix satisfies the rule (palindrome, dictionary word, or valid integer).',
      intuition:
        'Instead of splitting the string all at once, peel off one valid piece from the left and hand the shorter suffix to recursion.',
      whenToUse: [
        'Palindrome Partitioning & Word Break II (all valid sentences)',
        'Expression Add Operators (+, −, * with precedence)',
      ],
      keyInvariants: [
        'Reject multi-digit numbers with leading zeros: if (i > idx && num[idx] == \'0\') break;.',
        'For multiplication precedence, track prev so val updates to val - prev + prev * cur.',
      ],
      pitfalls: [
        'Forgetting long long in Expression Add Operators causes signed integer overflow.',
      ],
      timeComplexity: 'O(n · 2ⁿ) to O(4ⁿ)',
      spaceComplexity: 'O(n) stack',
      templateTitle: 'Cut-Point Partition Template',
      templateCpp: `void dfs(int idx, const string& s, vector<string>& path, vector<vector<string>>& res) {
    if (idx == (int)s.size()) { res.push_back(path); return; }
    for (int end = idx; end < (int)s.size(); end++) {
        if (!isValid(s, idx, end)) continue;
        path.push_back(s.substr(idx, end - idx + 1));
        dfs(end + 1, s, path, res);
        path.pop_back();
    }
}`,
      flowOverview: 'Peel one valid prefix at a time until idx reaches the end of the string.',
      flowSteps: [
        { step: 1, title: 'Slice Prefix', state: 's[idx..end]', input: 'end >= idx', output: 'valid check', detail: 'Skip invalid cuts immediately.', complexity: 'O(len)', intensity: 50 },
        { step: 2, title: 'Recurse Suffix', state: 'dfs(end + 1)', input: 'remaining', output: 'all splits', detail: 'Collect full list when idx == n.', complexity: 'O(2^n)', intensity: 92 },
      ],
    },
  ],
  questions: [...coreBacktrackingQuestions, ...backtrackingExtraQuestions],
};
