import type { DsaTopic, DsaQuestion } from './types';

const advancedDsQuestions: DsaQuestion[] = [
  // ── 1. trie-prefix-tree ───────────────────────────────────────
  {
    id: 'implement-trie',
    title: 'Implement Trie (Prefix Tree)',
    lcNumber: 208,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/trie-insert-and-search/1',
    leetcodeUrl: 'https://leetcode.com/problems/implement-trie-prefix-tree/',
    difficulty: 'Medium',
    pattern: '26-Way Prefix Tree',
    logicSlug: 'trie-prefix-tree',
    summary: 'Walk one character per level through child[26]; mark isEnd = true at the final node for exact word lookup.',
    problemStatement: 'Implement a Trie supporting insert(word), search(word), and startsWith(prefix) in O(L) time.',
    exampleInput: 'insert("apple"), search("app"), startsWith("app")',
    exampleOutput: 'false, true',
    hints: ['search() checks node->isEnd; startsWith() only checks that the path exists!'],
    approaches: [
      { name: 'Array[26] Trie Node', tag: 'Optimal', time: 'O(L) per op', space: 'O(total chars × 26)', explanation: 'Zero hashing overhead; predictable O(L) prefix matching.' },
    ],
    keyTakeaway: 'Shared prefixes reuse the exact same tree nodes — making autocomplete and prefix checks O(L).',
    timeComplexity: 'O(L)',
    spaceComplexity: 'O(Σ · total chars)',
    codeCpp: `struct Trie {
    struct Node {
        Node* ch[26] = {};
        bool isEnd = false;
    };
    Node* root = new Node();

    void insert(const string& w) {
        Node* cur = root;
        for (char c : w) {
            int k = c - 'a';
            if (!cur->ch[k]) cur->ch[k] = new Node();
            cur = cur->ch[k];
        }
        cur->isEnd = true;
    }

    bool search(const string& w) {
        Node* cur = root;
        for (char c : w) {
            cur = cur->ch[c - 'a'];
            if (!cur) return false;
        }
        return cur->isEnd;
    }

    bool startsWith(const string& p) {
        Node* cur = root;
        for (char c : p) {
            cur = cur->ch[c - 'a'];
            if (!cur) return false;
        }
        return true;
    }
};`,
  },
  {
    id: 'word-search-ii',
    title: 'Word Search II (Trie + Grid DFS)',
    lcNumber: 212,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/word-boggle1552/1',
    leetcodeUrl: 'https://leetcode.com/problems/word-search-ii/',
    difficulty: 'Hard',
    pattern: 'Trie-Pruned Backtracking',
    logicSlug: 'trie-prefix-tree',
    summary: 'Insert all dictionary words into ONE Trie and walk the grid once — aborting immediately whenever no child matches.',
    problemStatement: 'Given an m×n character board and a list of words, return all words present on the board (adjacent cells, no reuse).',
    exampleInput: 'words = ["oath","pea","eat","rain"]',
    exampleOutput: '["eat","oath"]',
    hints: ['Store the whole word string on end nodes so you avoid rebuilding strings on every step!', 'Clear node->word = "" once collected to prevent duplicate matches.'],
    approaches: [
      { name: 'Single Trie + DFS', tag: 'Optimal', time: 'O(m·n·3^L)', space: 'O(total dict chars)', explanation: 'Searches ALL dictionary words simultaneously in one pass.' },
    ],
    keyTakeaway: 'When matching a grid against hundreds of words, invert the loop using a Trie.',
    timeComplexity: 'O(m·n·3^L)',
    spaceComplexity: 'O(dict chars)',
    codeCpp: `struct Node {
    Node* ch[26] = {};
    string word;
};

void dfs(vector<vector<char>>& b, int r, int c, Node* node, vector<string>& res) {
    char ch = b[r][c];
    if (ch == '#' || !node->ch[ch - 'a']) return;
    node = node->ch[ch - 'a'];
    if (!node->word.empty()) {
        res.push_back(node->word);
        node->word.clear(); // avoid duplicates
    }
    b[r][c] = '#';
    static const int dr[4] = {1, -1, 0, 0}, dc[4] = {0, 0, 1, -1};
    for (int d = 0; d < 4; d++) {
        int nr = r + dr[d], nc = c + dc[d];
        if (nr >= 0 && nr < (int)b.size() && nc >= 0 && nc < (int)b[0].size())
            dfs(b, nr, nc, node, res);
    }
    b[r][c] = ch;
}`,
  },
  {
    id: 'max-xor-two-numbers',
    title: 'Maximum XOR of Two Numbers in an Array',
    lcNumber: 421,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/maximum-xor-of-two-numbers-in-an-array/1',
    leetcodeUrl: 'https://leetcode.com/problems/maximum-xor-of-two-numbers-in-an-array/',
    difficulty: 'Medium',
    pattern: 'Bitwise Binary Trie',
    logicSlug: 'trie-prefix-tree',
    summary: 'Insert each number\'s 31 bits MSB→LSB into a 2-way Trie; query greedily preferring the opposite bit (!b) to maximize XOR!',
    problemStatement: 'Given an array of non-negative integers, return the maximum value of nums[i] ^ nums[j].',
    exampleInput: 'nums = [3, 10, 5, 25, 2, 8]',
    exampleOutput: '28 (5 ^ 25)',
    hints: ['Higher bits outweigh all lower bits combined — so always walk from bit 31 down to bit 0!'],
    approaches: [
      { name: '32-Bit Binary Trie', tag: 'Optimal', time: 'O(32 · n)', space: 'O(32 · n)', explanation: 'Instant greedy opposite-bit lookup per number.' },
    ],
    keyTakeaway: 'A binary Trie turns pairwise max-XOR from O(n²) into linear O(32·n).',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    codeCpp: `struct BitTrie {
    struct Node { int ch[2] = {-1, -1}; };
    vector<Node> t = {Node()};

    void insert(int x) {
        int u = 0;
        for (int b = 30; b >= 0; b--) {
            int bit = (x >> b) & 1;
            if (t[u].ch[bit] == -1) {
                t[u].ch[bit] = t.size();
                t.push_back(Node());
            }
            u = t[u].ch[bit];
        }
    }

    int maxXor(int x) {
        int u = 0, ans = 0;
        for (int b = 30; b >= 0; b--) {
            int bit = (x >> b) & 1, want = bit ^ 1;
            if (t[u].ch[want] != -1) {
                ans |= (1 << b);
                u = t[u].ch[want];
            } else {
                u = t[u].ch[bit];
            }
        }
        return ans;
    }
};`,
  },

  // ── 2. dsu-pattern ────────────────────────────────────────────
  {
    id: 'redundant-connection',
    title: 'Redundant Connection',
    lcNumber: 684,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/detect-cycle-using-dsu/0',
    leetcodeUrl: 'https://leetcode.com/problems/redundant-connection/',
    difficulty: 'Medium',
    pattern: 'Union Find Cycle Check',
    logicSlug: 'dsu-pattern',
    summary: 'Merge edges sequentially; the first edge whose endpoints already share a DSU root creates the cycle.',
    problemStatement: 'Given edges of a tree with one extra edge added, return the redundant edge that can be removed to restore a tree.',
    exampleInput: 'edges = [[1, 2], [1, 3], [2, 3]]',
    exampleOutput: '[2, 3]',
    hints: ['Check dsu.unite(u, v) — returning false proves both vertices are already connected!'],
    approaches: [
      { name: 'DSU Path Comp + Size', tag: 'Optimal', time: 'O(n · α(n))', space: 'O(n)', explanation: 'Nearly constant time per edge.' },
    ],
    keyTakeaway: 'When edges arrive online and you need cycle detection, DSU beats repeated DFS.',
    timeComplexity: 'O(n · α(n))',
    spaceComplexity: 'O(n)',
    codeCpp: `struct DSU {
    vector<int> p, sz;
    DSU(int n) : p(n + 1), sz(n + 1, 1) { iota(p.begin(), p.end(), 0); }
    int find(int x) { return p[x] == x ? x : p[x] = find(p[x]); }
    bool unite(int a, int b) {
        a = find(a); b = find(b);
        if (a == b) return false;
        if (sz[a] < sz[b]) swap(a, b);
        p[b] = a; sz[a] += sz[b];
        return true;
    }
};

vector<int> findRedundantConnection(vector<vector<int>>& edges) {
    DSU dsu(edges.size());
    for (auto& e : edges)
        if (!dsu.unite(e[0], e[1])) return e;
    return {};
}`,
  },
  {
    id: 'make-network-connected',
    title: 'Number of Operations to Make Network Connected',
    lcNumber: 1319,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/connecting-the-graph/1',
    leetcodeUrl: 'https://leetcode.com/problems/number-of-operations-to-make-network-connected/',
    difficulty: 'Medium',
    pattern: 'DSU Component Count',
    logicSlug: 'dsu-pattern',
    summary: 'Connecting k components needs exactly k − 1 extra cables; impossible iff total edges < n − 1.',
    problemStatement: 'You may move any redundant cable between two disconnected computers. Return the minimum moves to connect all n computers, or −1.',
    exampleInput: 'n = 4, connections = [[0,1],[0,2],[1,2]]',
    exampleOutput: '1',
    hints: ['Check connections.size() < n − 1 up front — instant O(1) impossibility check!'],
    approaches: [
      { name: 'DSU Count Components', tag: 'Optimal', time: 'O(E · α(n))', space: 'O(n)', explanation: 'Start components = n and decrement by 1 on every successful merge.' },
    ],
    keyTakeaway: 'Track live component count directly inside DSU: comps-- whenever unite() returns true.',
    timeComplexity: 'O(E · α(n))',
    spaceComplexity: 'O(n)',
    codeCpp: `int makeConnected(int n, vector<vector<int>>& edges) {
    if ((int)edges.size() < n - 1) return -1;
    vector<int> p(n);
    iota(p.begin(), p.end(), 0);
    auto find = [&](auto&& self, int x) -> int {
        return p[x] == x ? x : p[x] = self(self, p[x]);
    };
    int comps = n;
    for (auto& e : edges) {
        int a = find(find, e[0]), b = find(find, e[1]);
        if (a != b) { p[a] = b; comps--; }
    }
    return comps - 1;
}`,
  },
  {
    id: 'satisfiability-equality',
    title: 'Satisfiability of Equality Equations',
    lcNumber: 990,
    leetcodeUrl: 'https://leetcode.com/problems/satisfiability-of-equality-equations/',
    difficulty: 'Medium',
    pattern: '2-Pass DSU Equivalence',
    logicSlug: 'dsu-pattern',
    summary: 'Pass 1: unite all "a==b" pairs. Pass 2: fail immediately if any "a!=b" pair already shares the same root!',
    problemStatement: 'Given 4-character equations like "a==b" and "a!=b", return true if integers can be assigned to variables to satisfy every equation.',
    exampleInput: 'equations = ["a==b", "b!=a"]',
    exampleOutput: 'false',
    hints: ['Only 26 lowercase variables exist — DSU size is literally fixed at 26!'],
    approaches: [
      { name: '2-Pass Union-Find (26 nodes)', tag: 'Optimal', time: 'O(n · α(26))', space: 'O(1)', explanation: 'Handles transitivity (a==b, b==c ⇒ a==c) automatically.' },
    ],
    keyTakeaway: 'Process all equality merges BEFORE checking any inequality contradictions.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    codeCpp: `bool equationsPossible(vector<string>& eq) {
    int p[26];
    iota(p, p + 26, 0);
    function<int(int)> find = [&](int x) { return p[x] == x ? x : p[x] = find(p[x]); };
    for (auto& s : eq)
        if (s[1] == '=') p[find(s[0] - 'a')] = find(s[3] - 'a');
    for (auto& s : eq)
        if (s[1] == '!' && find(s[0] - 'a') == find(s[3] - 'a')) return false;
    return true;
}`,
  },
  {
    id: 'design-dsu-ops',
    title: 'Design Disjoint Set (Union-Find)',
    gfgUrl: 'https://www.geeksforgeeks.org/problems/disjoint-set-union-1/1',
    difficulty: 'Easy',
    pattern: 'DSU Core Implementation',
    logicSlug: 'dsu-pattern',
    summary: 'Write the reusable DSU struct with both path compression in find() and union by size/rank in unite().',
    problemStatement: 'Implement union and find operations over n elements supporting dynamic set merging and representative lookup.',
    exampleInput: 'unite(1, 2), unite(2, 3), find(1) == find(3)',
    exampleOutput: 'true',
    hints: ['Never forget to check a == b before adding sz[a] += sz[b]!'],
    approaches: [
      { name: 'Path Comp + Union by Size', tag: 'Optimal', time: 'O(α(n))', space: 'O(n)', explanation: 'Standard template for Kruskal MST and dynamic components.' },
    ],
    keyTakeaway: 'Keep this 10-line DSU struct memorized — it solves dozens of graph problems cleanly.',
    timeComplexity: 'O(α(n))',
    spaceComplexity: 'O(n)',
    codeCpp: `struct DSU {
    vector<int> p, sz;
    DSU(int n) : p(n), sz(n, 1) { iota(p.begin(), p.end(), 0); }
    int find(int x) { return p[x] == x ? x : p[x] = find(p[x]); }
    bool unite(int a, int b) {
        a = find(a); b = find(b);
        if (a == b) return false;
        if (sz[a] < sz[b]) swap(a, b);
        p[b] = a; sz[a] += sz[b];
        return true;
    }
};`,
  },

  // ── 3. fenwick-tree ───────────────────────────────────────────
  {
    id: 'range-sum-mutable-bit',
    title: 'Range Sum Query — Mutable (BIT)',
    lcNumber: 307,
    leetcodeUrl: 'https://leetcode.com/problems/range-sum-query-mutable/',
    difficulty: 'Medium',
    pattern: 'Fenwick Tree (BIT)',
    logicSlug: 'fenwick-tree',
    summary: 'Add delta using i += i & -i; query prefix sum using i -= i & -i — rangeSum(l, r) = pref(r) − pref(l−1).',
    problemStatement: 'Design a structure supporting point update(index, val) and sumRange(left, right) in O(log n).',
    exampleInput: 'nums = [1, 3, 5] → sum(0,2)=9, update(1,2), sum(0,2)=8',
    exampleOutput: '9, 8',
    hints: ['Fenwick Trees are strictly 1-indexed — shift input index i to i + 1!'],
    approaches: [
      { name: 'Fenwick Tree (BIT)', tag: 'Optimal', time: 'O(log n) op', space: 'O(n)', explanation: 'Half the memory and far shorter code than a Segment Tree for sums.' },
    ],
    keyTakeaway: 'When you only need invertible prefix queries (sum/XOR), pick BIT over Segment Tree.',
    timeComplexity: 'O(log n)',
    spaceComplexity: 'O(n)',
    codeCpp: `struct BIT {
    int n;
    vector<int> bit;
    BIT(int n) : n(n), bit(n + 1, 0) {}
    void add(int i, int delta) {
        for (; i <= n; i += i & -i) bit[i] += delta;
    }
    int sum(int i) {
        int s = 0;
        for (; i > 0; i -= i & -i) s += bit[i];
        return s;
    }
    int rangeSum(int l, int r) { return sum(r) - sum(l - 1); } // 1-indexed
};`,
  },
  {
    id: 'count-smaller-after-self',
    title: 'Count of Smaller Numbers After Self',
    lcNumber: 315,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/count-smaller-elements2214/1',
    leetcodeUrl: 'https://leetcode.com/problems/count-of-smaller-numbers-after-self/',
    difficulty: 'Hard',
    pattern: 'Coordinate Compression + BIT',
    logicSlug: 'fenwick-tree',
    summary: 'Coordinate-compress values into ranks 1..k, sweep right→left, query BIT sum(rank − 1), then add(rank, +1).',
    problemStatement: 'For each index i, count how many elements to its right (j > i) are strictly smaller than nums[i].',
    exampleInput: 'nums = [5, 2, 6, 1]',
    exampleOutput: '[2, 1, 1, 0]',
    hints: ['Coordinate compression handles negative values and huge 10^9 ranges cleanly!'],
    approaches: [
      { name: 'Compress + Right→Left BIT', tag: 'Optimal', time: 'O(n log n)', space: 'O(n)', explanation: 'BIT maintains live frequency counts of all elements already seen on the right.' },
    ],
    keyTakeaway: 'Sort + unique + lower_bound maps any huge value domain to tight ranks 1..n.',
    timeComplexity: 'O(n log n)',
    spaceComplexity: 'O(n)',
    codeCpp: `vector<int> countSmaller(vector<int>& nums) {
    vector<int> vals = nums;
    sort(vals.begin(), vals.end());
    vals.erase(unique(vals.begin(), vals.end()), vals.end());
    int m = vals.size();
    vector<int> bit(m + 1, 0), ans(nums.size());
    auto add = [&](int i) { for (; i <= m; i += i & -i) bit[i]++; };
    auto sum = [&](int i) { int s = 0; for (; i > 0; i -= i & -i) s += bit[i]; return s; };
    for (int i = (int)nums.size() - 1; i >= 0; i--) {
        int r = lower_bound(vals.begin(), vals.end(), nums[i]) - vals.begin() + 1;
        ans[i] = sum(r - 1);
        add(r);
    }
    return ans;
}`,
  },
  {
    id: 'count-inversions-bit',
    title: 'Count Inversions (BIT / Fenwick)',
    gfgUrl: 'https://www.geeksforgeeks.org/problems/inversion-of-array-1587115620/1',
    difficulty: 'Medium',
    pattern: 'Right-to-Left Frequency BIT',
    logicSlug: 'fenwick-tree',
    summary: 'Exact same right→left BIT pattern as Count Smaller After Self — just sum every ans[i] into a 64-bit total!',
    problemStatement: 'Count pairs (i, j) such that i < j and arr[i] > arr[j].',
    exampleInput: 'arr = [2, 4, 1, 3, 5]',
    exampleOutput: '3 ((2,1), (4,1), (4,3))',
    hints: ['Inversion count can reach n·(n−1)/2 — ALWAYS use long long!'],
    approaches: [
      { name: 'Coordinate Compress + BIT', tag: 'Optimal', time: 'O(n log n)', space: 'O(n)', explanation: 'Clean alternative to merge-sort inversion counting.' },
    ],
    keyTakeaway: 'Sweep right→left + query(rank − 1) gives total inversions directly.',
    timeComplexity: 'O(n log n)',
    spaceComplexity: 'O(n)',
    codeCpp: `long long countInversions(vector<int>& arr) {
    vector<int> vals = arr;
    sort(vals.begin(), vals.end());
    vals.erase(unique(vals.begin(), vals.end()), vals.end());
    int m = vals.size();
    vector<int> bit(m + 1, 0);
    auto add = [&](int i) { for (; i <= m; i += i & -i) bit[i]++; };
    auto sum = [&](int i) { int s = 0; for (; i > 0; i -= i & -i) s += bit[i]; return s; };
    long long inv = 0;
    for (int i = (int)arr.size() - 1; i >= 0; i--) {
        int r = lower_bound(vals.begin(), vals.end(), arr[i]) - vals.begin() + 1;
        inv += sum(r - 1);
        add(r);
    }
    return inv;
}`,
  },

  // ── 4. segment-tree ───────────────────────────────────────────
  {
    id: 'range-minimum-query',
    title: 'Range Minimum Query (Segment Tree)',
    gfgUrl: 'https://www.geeksforgeeks.org/problems/range-minimum-query/1',
    difficulty: 'Medium',
    pattern: 'Iterative Segment Tree (Min)',
    logicSlug: 'segment-tree',
    summary: 'min() has NO inverse (unlike sum), so Fenwick cannot answer arbitrary [l, r] min — use a Segment Tree!',
    problemStatement: 'Build a structure over arr[] supporting point updates and range minimum queries min(arr[l..r]) in O(log n).',
    exampleInput: 'arr = [2, 5, 1, 4, 9, 3], query(1, 4)',
    exampleOutput: '1',
    hints: ['Identity element for min() is INT_MAX (not 0!).'],
    approaches: [
      { name: 'Iterative 2n Segment Tree', tag: 'Optimal', time: 'O(log n) query', space: 'O(2n)', explanation: 'Short 15-line iterative implementation with zero recursion overhead.' },
    ],
    keyTakeaway: 'Use Segment Tree for non-invertible operations: min, max, GCD, custom merges.',
    timeComplexity: 'O(log n)',
    spaceComplexity: 'O(2n)',
    codeCpp: `struct MinSegTree {
    int n;
    vector<int> t;
    MinSegTree(const vector<int>& a) : n(a.size()), t(2 * n) {
        for (int i = 0; i < n; i++) t[n + i] = a[i];
        for (int i = n - 1; i > 0; i--) t[i] = min(t[i << 1], t[i << 1 | 1]);
    }
    void update(int i, int val) {
        for (t[i += n] = val; i > 1; i >>= 1)
            t[i >> 1] = min(t[i], t[i ^ 1]);
    }
    int query(int l, int r) { // inclusive [l, r]
        int res = INT_MAX;
        for (l += n, r += n + 1; l < r; l >>= 1, r >>= 1) {
            if (l & 1) res = min(res, t[l++]);
            if (r & 1) res = min(res, t[--r]);
        }
        return res;
    }
};`,
  },
  {
    id: 'reverse-pairs-segtree',
    title: 'Reverse Pairs (nums[i] > 2·nums[j])',
    lcNumber: 493,
    leetcodeUrl: 'https://leetcode.com/problems/reverse-pairs/',
    difficulty: 'Hard',
    pattern: 'Compressed Query + Update',
    logicSlug: 'segment-tree',
    summary: 'Compress all values nums[i] and 2LL*nums[i] into sorted ranks, then sweep querying counts strictly > 2*nums[j].',
    problemStatement: 'Count pairs (i, j) with i < j and nums[i] > 2 * nums[j] (watch for 32-bit overflow on 2 * nums[j]!).',
    exampleInput: 'nums = [1, 3, 2, 3, 1]',
    exampleOutput: '2 ((3,1), (3,1))',
    hints: ['Include 2LL * x in the compression array OR use upper_bound before querying the BIT/SegTree!'],
    approaches: [
      { name: 'Sweep + Rank BIT / SegTree', tag: 'Optimal', time: 'O(n log n)', space: 'O(n)', explanation: 'Decouples the comparison threshold (2LL * x) from stored value (x).' },
    ],
    keyTakeaway: 'Always cast 2LL * nums[i] to 64-bit long long to prevent overflow on INT_MAX / INT_MIN.',
    timeComplexity: 'O(n log n)',
    spaceComplexity: 'O(n)',
    codeCpp: `int reversePairs(vector<int>& nums) {
    vector<long long> vals(nums.begin(), nums.end());
    sort(vals.begin(), vals.end());
    vals.erase(unique(vals.begin(), vals.end()), vals.end());
    int m = vals.size();
    vector<int> bit(m + 1, 0);
    auto add = [&](int i) { for (; i <= m; i += i & -i) bit[i]++; };
    auto sum = [&](int i) { int s = 0; for (; i > 0; i -= i & -i) s += bit[i]; return s; };
    int ans = 0;
    for (int i = (int)nums.size() - 1; i >= 0; i--) {
        // elements < nums[i] / 2.0 (strictly: 2*x < nums[i])
        long long lim = (nums[i] >= 0) ? (nums[i] - 1) / 2 : (nums[i] - 2) / 2;
        int r = upper_bound(vals.begin(), vals.end(), lim) - vals.begin();
        ans += sum(r);
        int idx = lower_bound(vals.begin(), vals.end(), (long long)nums[i]) - vals.begin() + 1;
        add(idx);
    }
    return ans;
}`,
  },
  {
    id: 'my-calendar-i',
    title: 'My Calendar I (Interval Overlap Set)',
    lcNumber: 729,
    leetcodeUrl: 'https://leetcode.com/problems/my-calendar-i/',
    difficulty: 'Medium',
    pattern: 'Ordered Map / Interval Query',
    logicSlug: 'segment-tree',
    summary: 'Store intervals in std::map<start, end>; check only lower_bound(start) and its predecessor for overlap in O(log n).',
    problemStatement: 'Implement book(start, end) returning true if the half-open interval [start, end) does not overlap any existing booking.',
    exampleInput: 'book(10, 20), book(15, 25), book(20, 30)',
    exampleOutput: 'true, false, true',
    hints: ['In sorted disjoint intervals, a new interval can only collide with its immediate successor or predecessor!'],
    approaches: [
      { name: 'std::map lower_bound', tag: 'Optimal', time: 'O(log n) book', space: 'O(n)', explanation: 'Clean dynamic interval check without coordinate compression.' },
    ],
    keyTakeaway: 'Ordered maps handle sparse huge coordinates (0..10^9) cleanly in O(log n).',
    timeComplexity: 'O(log n)',
    spaceComplexity: 'O(n)',
    codeCpp: `class MyCalendar {
    map<int, int> booked; // start -> end
public:
    bool book(int start, int end) {
        auto it = booked.lower_bound(start);
        if (it != booked.end() && it->first < end) return false;
        if (it != booked.begin() && prev(it)->second > start) return false;
        booked[start] = end;
        return true;
    }
};`,
  },

  // ── 5. sparse-table-and-lifting ───────────────────────────────
  {
    id: 'kth-ancestor-lifting',
    title: 'K-th Ancestor of a Tree Node (Binary Lifting)',
    lcNumber: 1483,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/kth-ancestor-in-a-tree/1',
    leetcodeUrl: 'https://leetcode.com/problems/kth-ancestor-of-a-tree-node/',
    difficulty: 'Hard',
    pattern: 'Binary Lifting Table',
    logicSlug: 'sparse-table-and-lifting',
    summary: 'Precompute up[u][j] = 2^j-th ancestor of u; jump up by every set bit of k in O(log n) per query!',
    problemStatement: 'Given a rooted tree parent array, answer queries returning the k-th ancestor of node u (−1 if none exists).',
    exampleInput: 'parent = [-1,0,0,1,1,2,2], getKthAncestor(5, 2)',
    exampleOutput: '0',
    hints: ['Recurrence: up[u][j] = up[ up[u][j−1] ][j−1]. Stop early if node becomes −1!'],
    approaches: [
      { name: 'Binary Lifting DP Table', tag: 'Optimal', time: 'O(n log n) build, O(log n) query', space: 'O(n log n)', explanation: 'Decomposes any jump k into powers of 2.' },
    ],
    keyTakeaway: 'Every integer jump k is a sum of distinct powers of 2 — precompute jumps of 1, 2, 4, 8, ...',
    timeComplexity: 'O(log n) query',
    spaceComplexity: 'O(n log n)',
    codeCpp: `class TreeAncestor {
    int LOG = 17;
    vector<vector<int>> up;
public:
    TreeAncestor(int n, vector<int>& parent) : up(LOG, vector<int>(n, -1)) {
        up[0] = parent;
        for (int j = 1; j < LOG; j++) {
            for (int u = 0; u < n; u++) {
                int mid = up[j - 1][u];
                if (mid != -1) up[j][u] = up[j - 1][mid];
            }
        }
    }
    int getKthAncestor(int node, int k) {
        for (int j = 0; j < LOG && node != -1; j++)
            if ((k >> j) & 1) node = up[j][node];
        return node;
    }
};`,
  },
];

export const advancedDsTopic: DsaTopic = {
  slug: 'advanced-ds',
  name: 'Advanced Data Structures',
  shortName: 'Trie / SegTree / DSU',
  phase: 8,
  phaseLabel: 'Phase 8 · Advanced Data Structures',
  days: '7–10 Days',
  targetProblems: 55,
  order: 17,
  summary:
    'Prefix & Bitwise Tries, Disjoint Set Union (path compression + union by size), Fenwick Tree (BIT), Iterative Segment Trees, and Binary Lifting in C++.',
  heroTagline: 'Unlock O(log n) mutable range queries and nearly-O(1) connectivity.',
  workedExample: {
    title: 'Spotting the Redundant Edge With Union-Find (DSU)',
    analogy:
      'Think of friend groups! Each time two people connect, merge their circles. The very first time an edge tries to connect two people who are already in the same circle, that edge creates a cycle!',
    input: 'edges = [[1, 2], [1, 3], [2, 3]]',
    steps: [
      'Edge [1, 2]: roots differ → merge {1, 2}.',
      'Edge [1, 3]: roots differ → merge {1, 2, 3}.',
      'Edge [2, 3]: find(2) == find(3)! Already connected → redundant edge found!',
    ],
    output: '[2, 3]',
    whyItClicks:
      'Path compression + union by size makes every lookup practically constant time: O(α(n)).',
  },
  prerequisites: ['Binary Tree', 'Graphs'],
  coreIdeas: [
    'Trie shares prefixes in O(L) — and bitwise Trie solves max-XOR in O(32·n)',
    'DSU runs in amortized O(α(n)) with path compression + union by size',
    'Fenwick Tree (BIT) answers invertible prefix queries in 6 lines using i & -i',
    'Segment Tree handles ANY associative range query (min, max, GCD) + updates in O(log n)',
  ],
  conceptMap: {
    overview: 'Choose the lightest power structure that matches your query type.',
    nodes: [
      { id: 'trie', step: 1, label: 'Trie & Bitwise Trie', layer: 'Foundation', role: 'Prefix search, Word Search II, Max XOR.', tags: ['O(L)'], logicSlug: 'trie-prefix-tree', x: 16, y: 26 },
      { id: 'dsu', step: 2, label: 'Disjoint Set Union', layer: 'Pattern', role: 'Path compression + union by size connectivity.', tags: ['O(α(n))'], logicSlug: 'dsu-pattern', x: 48, y: 22 },
      { id: 'bit', step: 3, label: 'Fenwick Tree (BIT)', layer: 'Technique', role: 'Short 1-indexed prefix sum & inversions.', tags: ['i & -i'], logicSlug: 'fenwick-tree', x: 82, y: 26 },
      { id: 'seg', step: 4, label: 'Segment Tree', layer: 'Application', role: 'Mutable RMQ, max, GCD, interval overlaps.', tags: ['O(log n)'], logicSlug: 'segment-tree', x: 32, y: 74 },
      { id: 'lift', step: 5, label: 'Binary Lifting', layer: 'Application', role: 'K-th tree ancestor & power-of-2 jumps.', tags: ['2^j table'], logicSlug: 'sparse-table-and-lifting', x: 70, y: 74 },
    ],
    edges: [
      { from: 'trie', to: 'dsu', label: 'dynamic sets' },
      { from: 'dsu', to: 'bit', label: 'fast prefix' },
      { from: 'bit', to: 'seg', label: 'non-invertible' },
      { from: 'seg', to: 'lift', label: '2^j jumps' },
    ],
  },
  logics: [
    {
      slug: 'trie-prefix-tree',
      title: 'Trie (Prefix Tree) & Bitwise Trie',
      subtitle: 'O(L) Prefix Search & O(32·n) Max XOR',
      summary:
        'Store strings character-by-character sharing common prefixes, or integers bit-by-bit MSB→LSB to greedily pick opposite bits for maximum XOR.',
      intuition:
        'Walking from the highest bit (30) down to 0 guarantees matching the opposite bit early beats any combination of lower bits.',
      whenToUse: [
        'Autocomplete, prefix counting, Word Search II (many words on one grid)',
        'Maximum XOR of two array numbers (or prefix XOR queries)',
      ],
      keyInvariants: [
        'search() requires isEnd == true; startsWith() only requires non-null path.',
      ],
      pitfalls: [
        'Forgetting to clear node->word after matching in Word Search II causes duplicate answers.',
      ],
      timeComplexity: 'O(L) / O(32·n)',
      spaceComplexity: 'O(total chars)',
      templateTitle: 'Minimal Bitwise Trie Node',
      templateCpp: `struct Node { int ch[2] = {-1, -1}; };
// Insert from bit = 30 down to 0; query prefers want = bit ^ 1!`,
      flowOverview: 'Descend one char/bit per edge — O(depth) independent of dictionary size.',
      flowSteps: [
        { step: 1, title: 'Follow / Create Edge', state: 'ch[k]', input: 'char or bit', output: 'child node', detail: 'Reuses shared prefix nodes automatically.', complexity: 'O(1)', intensity: 45 },
        { step: 2, title: 'Mark End / Greedy XOR', state: 'isEnd / want', input: 'final step', output: 'O(L) answer', detail: 'Opposite bit maximizes XOR value.', complexity: 'O(L)', intensity: 92 },
      ],
    },
    {
      slug: 'dsu-pattern',
      title: 'Disjoint Set Union (Union-Find)',
      subtitle: 'Path Compression + Union by Size',
      summary:
        'Maintain dynamic connected components with amortized O(α(n)) find() and unite() by flattening lookup paths and attaching smaller trees under larger ones.',
      intuition:
        'Every time find(x) walks up to the root, it rewires every visited node directly to the root — keeping trees almost flat forever.',
      whenToUse: [
        'Redundant Connection, Making Network Connected, Equality Equations',
        'Kruskal MST and offline dynamic connectivity',
      ],
      keyInvariants: [
        'Always return false if find(a) == find(b) BEFORE adding tree sizes.',
      ],
      pitfalls: [
        'Forgetting path compression (return p[x] = find(p[x])) drops speed to O(log n) or O(n).',
      ],
      timeComplexity: 'O(α(n)) amortized',
      spaceComplexity: 'O(n)',
      templateTitle: 'Clean Reusable DSU Struct',
      templateCpp: `struct DSU {
    vector<int> p, sz;
    DSU(int n) : p(n), sz(n, 1) { iota(p.begin(), p.end(), 0); }
    int find(int x) { return p[x] == x ? x : p[x] = find(p[x]); }
    bool unite(int a, int b) {
        a = find(a); b = find(b);
        if (a == b) return false;
        if (sz[a] < sz[b]) swap(a, b);
        p[b] = a; sz[a] += sz[b];
        return true;
    }
};`,
      flowOverview: 'Flatten paths on lookup and attach small roots under big roots.',
      flowSteps: [
        { step: 1, title: 'Path Compress', state: 'p[x] = find(p[x])', input: 'x', output: 'root', detail: 'Flattens entire chain directly to root.', complexity: 'O(α(n))', intensity: 65 },
        { step: 2, title: 'Union by Size', state: 'small → big', input: 'two roots', output: 'merged', detail: 'Keeps height bounded tightly.', complexity: 'O(1)', intensity: 92 },
      ],
    },
    {
      slug: 'fenwick-tree',
      title: 'Fenwick Tree (Binary Indexed Tree)',
      subtitle: 'Prefix Sums & Frequency Counts via i & -i',
      summary:
        'A compact 1-indexed array supporting point add and prefix sum in O(log n) using just two 1-line bit loops.',
      intuition:
        'Each index i stores the sum of the trailing block of length (i & -i) — its lowest set bit.',
      whenToUse: [
        'Mutable range sums (Range Sum Query — Mutable)',
        'Count inversions, count smaller elements after self (with coordinate compression)',
      ],
      keyInvariants: [
        'ALWAYS 1-indexed (index 0 causes infinite loop because 0 & -0 == 0!).',
      ],
      pitfalls: [
        'Passing index 0 to add() loops forever — shift everything by +1!',
        'Trying to answer arbitrary range min/max queries (BIT only supports invertible ops like + and ^).',
      ],
      timeComplexity: 'O(log n) update & query',
      spaceComplexity: 'O(n)',
      templateTitle: '6-Line Fenwick Tree (1-Indexed)',
      templateCpp: `void add(int i, int delta) {
    for (; i <= n; i += i & -i) bit[i] += delta;
}
int sum(int i) {
    int s = 0;
    for (; i > 0; i -= i & -i) s += bit[i];
    return s;
}`,
      flowOverview: 'Climb upward to update covering blocks; strip lowest bit to sum prefixes.',
      flowSteps: [
        { step: 1, title: 'Add Delta', state: 'i += i & -i', input: '1-idx i', output: 'parent blocks', detail: 'Updates at most log n covering cells.', complexity: 'O(log n)', intensity: 55 },
        { step: 2, title: 'Prefix Sum', state: 'i -= i & -i', input: '1-idx i', output: 'sum[1..i]', detail: 'Range [l, r] = sum(r) − sum(l − 1).', complexity: 'O(log n)', intensity: 92 },
      ],
    },
    {
      slug: 'segment-tree',
      title: 'Segment Tree & Dynamic Range Queries',
      subtitle: 'O(log n) Arbitrary Associative Queries (Min/Max/GCD/Sum)',
      summary:
        'Store binary tree aggregates over segments so both point updates and non-invertible range queries (min, max, GCD) run in O(log n).',
      intuition:
        'Any query interval [l, r] splits into at most 2 nodes per level of the tree — never scanning linearly again.',
      whenToUse: [
        'Range Minimum / Maximum / GCD queries with updates',
        'Interval conflict checks (My Calendar I via std::map)',
      ],
      keyInvariants: [
        'Use identity element on empty merge: 0 (sum), INT_MAX (min), INT_MIN (max).',
        'Iterative array size = 2 * n; recursive array size = 4 * n.',
      ],
      pitfalls: [
        'Off-by-one on half-open [l, r) vs inclusive [l, r] bounds in iterative query().',
      ],
      timeComplexity: 'O(n) build, O(log n) op',
      spaceComplexity: 'O(2n) iterative',
      templateTitle: 'Iterative Min Segment Tree (2n space)',
      templateCpp: `int query(int l, int r) { // inclusive [l, r]
    int res = INT_MAX;
    for (l += n, r += n + 1; l < r; l >>= 1, r >>= 1) {
        if (l & 1) res = min(res, t[l++]);
        if (r & 1) res = min(res, t[--r]);
    }
    return res;
}`,
      flowOverview: 'Walk both boundary pointers upward, combining odd edges along the way.',
      flowSteps: [
        { step: 1, title: 'Update Leaf', state: 'i >>= 1', input: 'idx, val', output: 'bubble min/sum', detail: 'Recomputes only ancestors.', complexity: 'O(log n)', intensity: 60 },
        { step: 2, title: 'Merge Range', state: 'l & 1, r & 1', input: '[l, r]', output: 'aggregate', detail: '≤ 2 nodes combined per level.', complexity: 'O(log n)', intensity: 94 },
      ],
    },
    {
      slug: 'sparse-table-and-lifting',
      title: 'Binary Lifting & Static Sparse Table',
      subtitle: 'Jump Any k Steps in O(log n) · Powers of 2',
      summary:
        'Precompute power-of-2 jumps up[u][j] = 2^j-th ancestor so jumping k steps upward inspects only set bits of k in O(log n).',
      intuition:
        'Any jump distance k (like 13 = 8 + 4 + 1) splits into at most log₂(n) precomputed hops!',
      whenToUse: [
        'K-th Ancestor of a Tree Node & fast LCA in trees',
        'Static RMQ with zero updates (Sparse Table answers O(1) per query!)',
      ],
      keyInvariants: [
        'Guard mid != -1 before reading up[j - 1][mid].',
      ],
      pitfalls: [
        'Choosing LOG too small for max n (use ceil(log2(n)) + 1, e.g. 17 for n <= 10^5, 20 for n <= 10^6).',
      ],
      timeComplexity: 'O(n log n) build, O(log n) query',
      spaceComplexity: 'O(n log n)',
      templateTitle: 'Binary Lifting Core',
      templateCpp: `for (int j = 1; j < LOG; j++)
    for (int u = 0; u < n; u++)
        if (up[j - 1][u] != -1)
            up[j][u] = up[j - 1][up[j - 1][u]];`,
      flowOverview: 'Precompute powers-of-2 jumps once, then decompose query k by its binary bits.',
      flowSteps: [
        { step: 1, title: 'Build 2^j Jumps', state: 'up[up[u][j-1]][j-1]', input: 'parent[]', output: 'table', detail: 'Doubles reach each level.', complexity: 'O(n log n)', intensity: 55 },
        { step: 2, title: 'Jump Set Bits', state: '(k >> j) & 1', input: 'node, k', output: 'k-th ancestor', detail: 'Returns −1 immediately if above root.', complexity: 'O(log n)', intensity: 92 },
      ],
    },
  ],
  questions: advancedDsQuestions,
};
