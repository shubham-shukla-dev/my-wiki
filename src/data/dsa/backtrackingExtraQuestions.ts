import type { DsaQuestion } from './types';

export const backtrackingExtraQuestions: DsaQuestion[] = [
  // ── 4. permutations ───────────────────────────────────────────
  {
    id: 'permutations-all',
    title: 'Permutations (Distinct Elements)',
    lcNumber: 46,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/permutations-of-a-given-array-1587115620/1',
    leetcodeUrl: 'https://leetcode.com/problems/permutations/',
    difficulty: 'Medium',
    pattern: 'Swap-In-Place Backtracking',
    logicSlug: 'permutations',
    summary: 'Fix position idx by swapping every candidate from idx..n−1 into idx, recurse on idx + 1, then swap back.',
    problemStatement: 'Given an array nums of distinct integers, return all possible permutations in any order.',
    exampleInput: 'nums = [1, 2, 3]',
    exampleOutput: '[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,2,1],[3,1,2]]',
    hints: ['No extra used[] array is needed when elements are swapped into position idx!'],
    approaches: [
      { name: 'Swap-In-Place DFS', tag: 'Optimal', time: 'O(n · n!)', space: 'O(n) stack', explanation: 'Each slot idx tries every remaining element in-place.' },
    ],
    keyTakeaway: 'Swapping into index idx produces all n! orders with zero extra visited memory.',
    timeComplexity: 'O(n · n!)',
    spaceComplexity: 'O(n) aux',
    codeCpp: `void solve(int idx, vector<int>& nums, vector<vector<int>>& res) {
    if (idx == (int)nums.size()) {
        res.push_back(nums);
        return;
    }
    for (int i = idx; i < (int)nums.size(); i++) {
        swap(nums[idx], nums[i]);
        solve(idx + 1, nums, res);
        swap(nums[idx], nums[i]);
    }
}

vector<vector<int>> permute(vector<int>& nums) {
    vector<vector<int>> res;
    solve(0, nums, res);
    return res;
}`,
  },
  {
    id: 'permutations-ii',
    title: 'Permutations II (Unique Permutations)',
    lcNumber: 47,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/permutations-of-a-given-string2041/1',
    leetcodeUrl: 'https://leetcode.com/problems/permutations-ii/',
    difficulty: 'Medium',
    pattern: 'Sorted Dedup Backtracking',
    logicSlug: 'permutations',
    summary: 'Sort first, track used[], and skip duplicate value i when nums[i] == nums[i−1] and !used[i−1].',
    problemStatement: 'Given a collection of numbers (or string characters) that may contain duplicates, return all unique permutations.',
    exampleInput: 'nums = [1, 1, 2]',
    exampleOutput: '[[1,1,2],[1,2,1],[2,1,1]]',
    hints: ['Requiring used[i−1] == true guarantees identical numbers are always picked left-to-right at the same slot.'],
    approaches: [
      { name: 'Sort + used[] Dedup', tag: 'Optimal', time: 'O(n · n!)', space: 'O(n) aux', explanation: 'Prunes duplicate sibling branches before recursing.' },
    ],
    keyTakeaway: 'if (i > 0 && nums[i] == nums[i-1] && !used[i-1]) continue; eliminates all duplicate orders cleanly.',
    timeComplexity: 'O(n · n!)',
    spaceComplexity: 'O(n) aux',
    codeCpp: `void solve(vector<int>& nums, vector<int>& used, vector<int>& path, vector<vector<int>>& res) {
    if (path.size() == nums.size()) {
        res.push_back(path);
        return;
    }
    for (int i = 0; i < (int)nums.size(); i++) {
        if (used[i]) continue;
        if (i > 0 && nums[i] == nums[i - 1] && !used[i - 1]) continue;
        used[i] = 1;
        path.push_back(nums[i]);
        solve(nums, used, path, res);
        path.pop_back();
        used[i] = 0;
    }
}

vector<vector<int>> permuteUnique(vector<int>& nums) {
    sort(nums.begin(), nums.end());
    vector<int> used(nums.size(), 0), path;
    vector<vector<int>> res;
    solve(nums, used, path, res);
    return res;
}`,
  },
  {
    id: 'kth-permutation-sequence',
    title: 'K-th Permutation Sequence',
    lcNumber: 60,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/find-the-kth-permutation-sequence-of-first-n-numbers/1',
    leetcodeUrl: 'https://leetcode.com/problems/permutation-sequence/',
    difficulty: 'Hard',
    pattern: 'Factorial Number System',
    logicSlug: 'permutations',
    summary: 'Jump straight to the k-th block using (n−1)! instead of generating all n! permutations.',
    problemStatement: 'Given n and k (1-indexed), return the k-th lexicographical permutation of numbers 1..n.',
    exampleInput: 'n = 3, k = 3',
    exampleOutput: '"213"',
    hints: ['Decrement k by 1 to make it 0-indexed.', 'Each leading digit controls exactly (rem−1)! permutations.'],
    approaches: [
      { name: 'Brute Generate All', tag: 'Brute', time: 'O(n · n!)', space: 'O(n!)', explanation: 'Times out even for n = 9+.' },
      { name: 'Factorial Block Indexing', tag: 'Optimal', time: 'O(n²)', space: 'O(n)', explanation: 'Picks one digit per iteration directly using k / fact.' },
    ],
    keyTakeaway: 'Divide k by block size (size − 1)! to pick each digit directly without recursion.',
    timeComplexity: 'O(n²)',
    spaceComplexity: 'O(n)',
    codeCpp: `string getPermutation(int n, int k) {
    int fact = 1;
    vector<int> nums;
    for (int i = 1; i < n; i++) {
        fact *= i;
        nums.push_back(i);
    }
    nums.push_back(n);
    k--; // 0-indexed
    string ans;
    while (true) {
        ans += char('0' + nums[k / fact]);
        nums.erase(nums.begin() + k / fact);
        if (nums.empty()) break;
        k %= fact;
        fact /= (int)nums.size();
    }
    return ans;
}`,
  },

  // ── 5. constraint-backtracking ────────────────────────────────
  {
    id: 'rat-in-a-maze',
    title: 'Rat in a Maze',
    gfgUrl: 'https://www.geeksforgeeks.org/problems/rat-in-a-maze-problem/1',
    difficulty: 'Medium',
    pattern: 'Grid Path Backtracking',
    logicSlug: 'constraint-backtracking',
    summary: 'Explore D, L, R, U in sorted order, mark current cell visited before recursing, and unmark on return.',
    problemStatement: 'Find all paths from (0, 0) to (n−1, n−1) in an n×n maze where 1 is open and 0 is blocked. Return path strings in sorted order.',
    exampleInput: 'mat = [[1,0,0,0],[1,1,0,1],[1,1,0,0],[0,1,1,1]]',
    exampleOutput: '["DDRDRR", "DRDDRR"]',
    hints: ['Check mat[0][0] == 1 before starting.', 'Visit directions in alphabetical order D, L, R, U so output comes out sorted.'],
    approaches: [
      { name: '4-Dir Visited Backtracking', tag: 'Optimal', time: 'O(4^(n²))', space: 'O(n²)', explanation: 'Explores every simple path without revisiting cells on the live path.' },
    ],
    keyTakeaway: 'Marking visited before entering and restoring on exit guarantees every simple path is tried once.',
    timeComplexity: 'O(4^(n²))',
    spaceComplexity: 'O(n²)',
    codeCpp: `void dfs(int r, int c, vector<vector<int>>& m, vector<vector<int>>& vis,
         string& path, vector<string>& res) {
    int n = m.size();
    if (r == n - 1 && c == n - 1) { res.push_back(path); return; }
    static const int dr[4] = {1, 0, 0, -1};
    static const int dc[4] = {0, -1, 1, 0};
    static const char mv[4] = {'D', 'L', 'R', 'U'};
    for (int d = 0; d < 4; d++) {
        int nr = r + dr[d], nc = c + dc[d];
        if (nr >= 0 && nr < n && nc >= 0 && nc < n && m[nr][nc] == 1 && !vis[nr][nc]) {
            vis[nr][nc] = 1;
            path.push_back(mv[d]);
            dfs(nr, nc, m, vis, path, res);
            path.pop_back();
            vis[nr][nc] = 0;
        }
    }
}`,
  },
  {
    id: 'word-search',
    title: 'Word Search',
    lcNumber: 79,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/word-search/1',
    leetcodeUrl: 'https://leetcode.com/problems/word-search/',
    difficulty: 'Medium',
    pattern: 'In-Place Grid DFS',
    logicSlug: 'constraint-backtracking',
    summary: 'Temporarily overwrite matched cell with # so it cannot be reused, explore 4 neighbors, then restore original char.',
    problemStatement: 'Given an m×n character grid and a string word, return true if word can be formed by sequentially adjacent horizontal/vertical cells without reusing any cell.',
    exampleInput: 'board = [["A","B","C","E"],["S","F","C","S"],["A","D","E","E"]], word = "ABCCED"',
    exampleOutput: 'true',
    hints: ['Save ch = board[r][c], set board[r][c] = \'#\', recurse, then restore board[r][c] = ch.'],
    approaches: [
      { name: 'In-Place Marker DFS', tag: 'Optimal', time: 'O(m · n · 3^L)', space: 'O(L) stack', explanation: 'Uses no separate visited matrix; at most 3 branches per step after step 1.' },
    ],
    keyTakeaway: 'Temporarily mutating board[r][c] = \'#\' saves O(m·n) visited memory cleanly.',
    timeComplexity: 'O(m · n · 3^L)',
    spaceComplexity: 'O(L)',
    codeCpp: `bool dfs(vector<vector<char>>& b, string& w, int r, int c, int k) {
    if (k == (int)w.size()) return true;
    int m = b.size(), n = b[0].size();
    if (r < 0 || r >= m || c < 0 || c >= n || b[r][c] != w[k]) return false;
    char ch = b[r][c];
    b[r][c] = '#';
    bool ok = dfs(b, w, r + 1, c, k + 1) || dfs(b, w, r - 1, c, k + 1) ||
              dfs(b, w, r, c + 1, k + 1) || dfs(b, w, r, c - 1, k + 1);
    b[r][c] = ch;
    return ok;
}`,
  },
  {
    id: 'n-queens',
    title: 'N-Queens',
    lcNumber: 51,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/n-queen-problem0315/1',
    leetcodeUrl: 'https://leetcode.com/problems/n-queens/',
    difficulty: 'Hard',
    pattern: 'Constraint Hashing Backtracking',
    logicSlug: 'constraint-backtracking',
    summary: 'Place one queen per column and check row, upper-left diagonal (n−1+col−row), and lower-left diagonal (row+col) in O(1).',
    problemStatement: 'Place n queens on an n×n chessboard so no two queens share the same row, column, or diagonal. Return all valid boards.',
    exampleInput: 'n = 4',
    exampleOutput: '2 valid boards',
    hints: ['Track three boolean/int arrays: rowUsed[r], diag1[r+c], diag2[n−1+c−r].'],
    approaches: [
      { name: 'O(n) Scan Check', tag: 'Brute', time: 'O(n · n!)', space: 'O(n²)', explanation: 'Scans leftwards along row and both diagonals every placement.' },
      { name: 'O(1) Diagonal Hashing', tag: 'Optimal', time: 'O(n!)', space: 'O(n) aux', explanation: 'Instant constant-time safety checks with 3 tiny arrays.' },
    ],
    keyTakeaway: 'Every cell on a diagonal shares either (r + c) or (n − 1 + c − r).',
    timeComplexity: 'O(n!)',
    spaceComplexity: 'O(n²)',
    codeCpp: `void solve(int col, int n, vector<string>& board,
           vector<int>& rowUsed, vector<int>& d1, vector<int>& d2,
           vector<vector<string>>& res) {
    if (col == n) { res.push_back(board); return; }
    for (int row = 0; row < n; row++) {
        if (rowUsed[row] || d1[row + col] || d2[n - 1 + col - row]) continue;
        board[row][col] = 'Q';
        rowUsed[row] = d1[row + col] = d2[n - 1 + col - row] = 1;
        solve(col + 1, n, board, rowUsed, d1, d2, res);
        board[row][col] = '.';
        rowUsed[row] = d1[row + col] = d2[n - 1 + col - row] = 0;
    }
}`,
  },
  {
    id: 'sudoku-solver',
    title: 'Sudoku Solver',
    lcNumber: 37,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/solve-the-sudoku-1587115621/1',
    leetcodeUrl: 'https://leetcode.com/problems/sudoku-solver/',
    difficulty: 'Hard',
    pattern: 'Board Constraint Backtracking',
    logicSlug: 'constraint-backtracking',
    summary: 'Fill each empty cell with digits 1..9 that pass row, col, and 3×3 box checks; stop immediately when solved.',
    problemStatement: 'Solve a 9×9 Sudoku puzzle in-place by filling every "." cell with digits 1–9 so each row, column, and 3×3 sub-box contains 1–9 once.',
    exampleInput: 'Partially filled 9×9 board',
    exampleOutput: 'Solved valid 9×9 board',
    hints: ['Box check formula: board[3*(r/3) + i/3][3*(c/3) + i%3] == ch.'],
    approaches: [
      { name: 'DFS + Undo on Failure', tag: 'Optimal', time: 'O(9^empty)', space: 'O(empty)', explanation: 'Returns true straight up the call stack on the first complete solution.' },
    ],
    keyTakeaway: 'When a sub-call returns false, undo board[r][c] = \'.\' and try the next digit.',
    timeComplexity: 'O(9^m)',
    spaceComplexity: 'O(m)',
    codeCpp: `bool valid(vector<vector<char>>& b, int r, int c, char ch) {
    for (int i = 0; i < 9; i++) {
        if (b[r][i] == ch || b[i][c] == ch) return false;
        if (b[3 * (r / 3) + i / 3][3 * (c / 3) + i % 3] == ch) return false;
    }
    return true;
}

bool solve(vector<vector<char>>& b) {
    for (int r = 0; r < 9; r++) {
        for (int c = 0; c < 9; c++) {
            if (b[r][c] != '.') continue;
            for (char ch = '1'; ch <= '9'; ch++) {
                if (!valid(b, r, c, ch)) continue;
                b[r][c] = ch;
                if (solve(b)) return true;
                b[r][c] = '.';
            }
            return false;
        }
    }
    return true;
}`,
  },
  {
    id: 'm-coloring-problem',
    title: 'M-Coloring Problem',
    gfgUrl: 'https://www.geeksforgeeks.org/problems/m-coloring-problem-1587115620/1',
    difficulty: 'Medium',
    pattern: 'Graph Coloring Backtracking',
    logicSlug: 'constraint-backtracking',
    summary: 'Assign colors 1..m to vertices 0..V−1; reject any color already used by an adjacent neighbor.',
    problemStatement: 'Given an undirected graph with V vertices and an integer m, determine if vertices can be colored with at most m colors so no two adjacent vertices share the same color.',
    exampleInput: 'V = 4, m = 3, edges = [[0,1],[1,2],[2,3],[3,0],[0,2]]',
    exampleOutput: 'true',
    hints: ['Base case: if node == V, every vertex is validly colored — return true!'],
    approaches: [
      { name: 'Vertex-by-Vertex Backtracking', tag: 'Optimal', time: 'O(m^V)', space: 'O(V)', explanation: 'Tries colors 1..m for each node, backtracking immediately on dead ends.' },
    ],
    keyTakeaway: 'Assign one constraint variable per recursion depth and reset color[node] = 0 on failure.',
    timeComplexity: 'O(m^V)',
    spaceComplexity: 'O(V)',
    codeCpp: `bool canColor(int u, int V, int m, const vector<vector<int>>& adj, vector<int>& color) {
    if (u == V) return true;
    for (int c = 1; c <= m; c++) {
        bool safe = true;
        for (int v : adj[u]) {
            if (color[v] == c) { safe = false; break; }
        }
        if (!safe) continue;
        color[u] = c;
        if (canColor(u + 1, V, m, adj, color)) return true;
        color[u] = 0;
    }
    return false;
}`,
  },

  // ── 6. partitioning-and-expressions ───────────────────────────
  {
    id: 'palindrome-partitioning',
    title: 'Palindrome Partitioning',
    lcNumber: 131,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/find-all-possible-palindromic-partitions-of-a-string/1',
    leetcodeUrl: 'https://leetcode.com/problems/palindrome-partitioning/',
    difficulty: 'Medium',
    pattern: 'Prefix Cut Backtracking',
    logicSlug: 'partitioning-and-expressions',
    summary: 'At index idx, try every ending index end; recurse only if s[idx..end] is a palindrome.',
    problemStatement: 'Given a string s, partition s such that every substring in the partition is a palindrome. Return all possible palindrome partitionings.',
    exampleInput: 's = "aab"',
    exampleOutput: '[["a","a","b"],["aa","b"]]',
    hints: ['Check palindrome in O(len) with two pointers (or precompute a DP table for speed).'],
    approaches: [
      { name: 'Cut-Point Backtracking', tag: 'Optimal', time: 'O(n · 2^n)', space: 'O(n) aux', explanation: 'Branch only on palindromic prefixes from idx onward.' },
    ],
    keyTakeaway: 'Every partition problem tries all cut indices end from idx..n−1 and recurses on end + 1.',
    timeComplexity: 'O(n · 2^n)',
    spaceComplexity: 'O(n) aux',
    codeCpp: `bool isPal(const string& s, int l, int r) {
    while (l < r) if (s[l++] != s[r--]) return false;
    return true;
}

void dfs(int idx, const string& s, vector<string>& path, vector<vector<string>>& res) {
    if (idx == (int)s.size()) { res.push_back(path); return; }
    for (int end = idx; end < (int)s.size(); end++) {
        if (!isPal(s, idx, end)) continue;
        path.push_back(s.substr(idx, end - idx + 1));
        dfs(end + 1, s, path, res);
        path.pop_back();
    }
}`,
  },
  {
    id: 'word-break-ii',
    title: 'Word Break II (All Valid Sentences)',
    gfgUrl: 'https://www.geeksforgeeks.org/problems/word-break-part-23249/1',
    difficulty: 'Hard',
    pattern: 'Dictionary Partition DFS',
    logicSlug: 'partitioning-and-expressions',
    summary: 'Try every prefix matching the dictionary set and recurse from the end of the matched word.',
    problemStatement: 'Given a string s and a dictionary of words, return all possible space-separated sentences formed using dictionary words.',
    exampleInput: 's = "catsanddog", dict = ["cat","cats","and","sand","dog"]',
    exampleOutput: '["cats and dog", "cat sand dog"]',
    hints: ['Store dictionary in an unordered_set for O(1) average lookup.', 'Add memoization on idx if overlapping suffixes repeat!'],
    approaches: [
      { name: 'Cut Backtracking + Set', tag: 'Optimal', time: 'O(2^n)', space: 'O(n + dict)', explanation: 'Explores only prefixes that exist in the dictionary.' },
    ],
    keyTakeaway: 'Same cut-point template as Palindrome Partitioning — just swap isPal() for dict.count()!',
    timeComplexity: 'O(2^n)',
    spaceComplexity: 'O(n + D)',
    codeCpp: `void dfs(int idx, const string& s, const unordered_set<string>& dict,
         string cur, vector<string>& res) {
    if (idx == (int)s.size()) { res.push_back(cur); return; }
    string word;
    for (int end = idx; end < (int)s.size(); end++) {
        word.push_back(s[end]);
        if (!dict.count(word)) continue;
        string next = cur.empty() ? word : cur + " " + word;
        dfs(end + 1, s, dict, next, res);
    }
}`,
  },
  {
    id: 'expression-add-operators',
    title: 'Expression Add Operators',
    lcNumber: 282,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/expression-add-operators/1',
    leetcodeUrl: 'https://leetcode.com/problems/expression-add-operators/',
    difficulty: 'Hard',
    pattern: 'Precedence-Aware Backtracking',
    logicSlug: 'partitioning-and-expressions',
    summary: 'Track prev (last signed term) so multiplication undoes +prev and replaces it with prev * val.',
    problemStatement: 'Given a digit string num and an integer target, return all expressions inserting +, -, or * between digits that evaluate to target. No leading zeros allowed.',
    exampleInput: 'num = "123", target = 6',
    exampleOutput: '["1+2+3", "1*2*3"]',
    hints: ['Stop extending multi-digit operands after a leading "0"!', 'For "*": newVal = val - prev + prev * cur, newPrev = prev * cur.'],
    approaches: [
      { name: 'DFS With prev Term Tracking', tag: 'Optimal', time: 'O(4^n)', space: 'O(n)', explanation: 'Handles operator precedence cleanly on the fly without building a parser.' },
    ],
    keyTakeaway: 'Subtract prev and add prev * cur to handle multiplication precedence in O(1) per branch.',
    timeComplexity: 'O(4^n)',
    spaceComplexity: 'O(n)',
    codeCpp: `void dfs(int idx, const string& num, long long target,
         long long val, long long prev, string expr, vector<string>& res) {
    if (idx == (int)num.size()) {
        if (val == target) res.push_back(expr);
        return;
    }
    long long cur = 0;
    for (int i = idx; i < (int)num.size(); i++) {
        if (i > idx && num[idx] == '0') break; // no leading zero
        cur = cur * 10 + (num[i] - '0');
        string part = num.substr(idx, i - idx + 1);
        if (idx == 0) {
            dfs(i + 1, num, target, cur, cur, part, res);
        } else {
            dfs(i + 1, num, target, val + cur, cur, expr + "+" + part, res);
            dfs(i + 1, num, target, val - cur, -cur, expr + "-" + part, res);
            dfs(i + 1, num, target, val - prev + prev * cur, prev * cur, expr + "*" + part, res);
        }
    }
}`,
  },
];
