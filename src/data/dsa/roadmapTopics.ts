import type { DsaTopic } from './types';

export const roadmapTopics: DsaTopic[] = [
  {
    slug: 'greedy',
    name: 'Greedy Algorithms',
    shortName: 'Greedy',
    phase: 7,
    phaseLabel: 'Phase 7 · Greedy',
    days: '4–5 Days',
    targetProblems: 20,
    order: 16,
    summary: 'Activity selection, interval scheduling, Huffman coding, fractional knapsack, Jump Game, and Gas Station.',
    heroTagline: 'Always prove why a local best choice can never ruin the global optimum.',
    workedExample: {
      title: 'Gas Station — Skip Every Failed Prefix in One Jump',
      analogy: 'If you drive from station `start` and run out of fuel at station `i`, could ANY station in between have gotten you past `i`? No — you arrived at each middle station with ≥ 0 extra fuel and still failed! So jump straight to `i + 1`.',
      input: 'gas = [1, 2, 3, 4, 5], cost = [3, 4, 5, 1, 2]',
      steps: [
        'Total gas (15) ≥ total cost (15), so a valid answer is guaranteed.',
        'i=0..2: net gains are -2, -2, -2 — tank drops below 0 each time, resetting start to i+1.',
        'Start at i=3: tank = 4-1 = 3, then at i=4 tank = 3 + (5-2) = 6 → succeeds!',
      ],
      output: '3 (start at station index 3)',
      whyItClicks: 'A greedy reset eliminates entire doomed segments at once — turning O(n²) simulation into one O(n) sweep.',
    },
    prerequisites: ['Sorting Algorithms'],
    coreIdeas: ['Exchange argument validates greedy order', 'Sort by finish time for interval packing'],
    conceptMap: {
      overview: 'Prove greedy choices with exchange arguments before coding.',
      nodes: [
        { id: 'iv', label: 'Interval Scheduling', layer: 'Pattern', role: 'Sort by end time to leave maximum space for remaining activities.', tags: ['End Time', 'Proof'], logicSlug: 'interval-scheduling', x: 50, y: 45 },
      ],
      edges: [],
    },
    logics: [
      {
        slug: 'interval-scheduling',
        title: 'Interval Scheduling & Exchange Proofs',
        subtitle: 'Pick Earliest Finish Time',
        summary: 'Sorting intervals by end time maximizes the number of non-overlapping intervals selected.',
        intuition: 'If an optimal solution picked a later-finishing interval first, swapping it for the earliest-finishing interval frees extra room without adding any new overlap.',
        whenToUse: ['Activity Selection', 'Non-overlapping Intervals', 'Minimum Arrows to Burst Balloons'],
        keyInvariants: ['Compare start against `prevEnd` (strictly `<` vs `<=` depending on whether touching counts).'],
        pitfalls: ['Sorting by start time or duration fails on counter-examples!'],
        timeComplexity: 'O(n log n)',
        spaceComplexity: 'O(1) extra',
        templateTitle: 'Minimum Arrows to Burst Balloons',
        templateCpp: `int findMinArrowShots(vector<vector<int>>& points) {
    sort(points.begin(), points.end(),
         [](const auto& a, const auto& b) { return a[1] < b[1]; });
    int arrows = 1, arrowX = points[0][1];
    for (int i = 1; i < (int)points.size(); i++) {
        if (points[i][0] > arrowX) {
            arrows++;
            arrowX = points[i][1];
        }
    }
    return arrows;
}`,
        flowOverview: 'Shoot each arrow at the rightmost safe edge of the earliest-ending balloon.',
        flowSteps: [
          { step: 1, title: 'Sort by right edge', state: 'O(n log n)', input: 'intervals', output: 'ordered end', detail: 'Earliest end constrains our next choice tightest.', complexity: 'Sort', intensity: 58 },
          { step: 2, title: 'Fire only on gap', state: 'start > arrowX', input: 'next balloon', output: 'arrows++', detail: 'Reuse current arrow for every overlapping balloon.', complexity: 'O(n)', intensity: 90 },
        ],
      },
    ],
    questions: [
      {
        id: 'gas-station',
        title: 'Gas Station',
        lcNumber: 134,
        gfgUrl: 'https://www.geeksforgeeks.org/problems/circular-tour-1587115620/1',
        leetcodeUrl: 'https://leetcode.com/problems/gas-station/',
        difficulty: 'Medium',
        pattern: 'Greedy',
        logicSlug: 'interval-scheduling',
        summary: 'Reset candidate start to `i + 1` whenever running tank drops below zero.',
        problemStatement: 'Given gas[i] and cost[i] around a circular route, return the unique starting station index or -1 if impossible.',
        exampleInput: 'gas = [1, 2, 3, 4, 5], cost = [3, 4, 5, 1, 2]',
        exampleOutput: '3',
        hints: ['If total gas < total cost, return -1.', 'If starting at `start` fails at `i`, NO station in `[start..i]` can succeed — jump straight to `i + 1`!'],
        approaches: [{ name: 'Single-Pass Greedy', tag: 'Optimal', time: 'O(n)', space: 'O(1)', explanation: 'Track total surplus and current tank simultaneously.' }],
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
    ],
  },
  {
    slug: 'advanced-ds',
    name: 'Advanced Data Structures',
    shortName: 'Trie / SegTree / DSU',
    phase: 8,
    phaseLabel: 'Phase 8 · Advanced Data Structures',
    days: '7–10 Days',
    targetProblems: 55,
    order: 17,
    summary: 'Trie, Segment Tree, Fenwick Tree (BIT), and Disjoint Set Union (DSU) with path compression + union by size.',
    heroTagline: 'Unlock O(log n) mutable range queries and nearly-O(1) connectivity.',
    workedExample: {
      title: 'Spotting the Redundant Edge With Union-Find (DSU)',
      analogy: 'Think of friend groups! Each time two people connect, merge their friend circles. The very first time an edge tries to connect two people who are ALREADY in the same circle, that edge creates a cycle!',
      input: 'edges = [[1, 2], [1, 3], [2, 3]]',
      steps: [
        'Edge [1, 2]: roots differ → merge {1, 2}.',
        'Edge [1, 3]: roots differ → merge {1, 2, 3}.',
        'Edge [2, 3]: find(2) == find(3)! Already connected → redundant edge found!',
      ],
      output: '[2, 3]',
      whyItClicks: 'Path compression + union by size makes every lookup practically constant time: O(α(n)).',
    },
    prerequisites: ['Binary Tree', 'Graphs'],
    coreIdeas: ['DSU runs in O(α(n)) amortized', 'Segment Tree handles arbitrary associative range queries + updates', 'Trie indexes string prefixes in O(L)'],
    conceptMap: {
      overview: 'Go-to power tools for dynamic graphs, mutable range sums/mins, and prefix search.',
      nodes: [
        { id: 'dsu', label: 'Disjoint Set Union', layer: 'Pattern', role: 'Path compression + union by size gives O(α(n)) connectivity & Kruskal MST.', tags: ['Union-Find', 'MST'], logicSlug: 'dsu-pattern', x: 28, y: 38 },
        { id: 'seg', label: 'Segment Tree', layer: 'Technique', role: 'Binary tree over intervals supporting point/range updates and queries in O(log n).', tags: ['Range Query', 'Lazy Prop'], logicSlug: 'segment-tree', x: 72, y: 38 },
      ],
      edges: [{ from: 'dsu', to: 'seg', label: 'log/α range tools' }],
    },
    logics: [
      {
        slug: 'dsu-pattern',
        title: 'Disjoint Set Union (Union-Find)',
        subtitle: 'Path Compression + Union by Size',
        summary: 'Maintain connected components dynamically with amortized O(α(n)) `find()` and `unite()`.',
        intuition: 'Flatten parent chains directly to the root on every `find()`, and always attach the smaller tree under the larger tree.',
        whenToUse: ['Dynamic connectivity queries', 'Kruskal Minimum Spanning Tree', 'Redundant Connection / cycle in undirected graph'],
        keyInvariants: ['`parent[x] = find(parent[x])` compresses the entire lookup path.'],
        pitfalls: ['Forgetting to check `a == b` before adding sizes in `unite()`.'],
        timeComplexity: 'O(α(n)) amortized',
        spaceComplexity: 'O(n)',
        templateTitle: 'Clean DSU Struct',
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
        flowOverview: 'Two tiny optimizations flatten trees to near-constant depth.',
        flowSteps: [
          { step: 1, title: 'Path Compression', state: 'p[x] = find(p[x])', input: 'lookup x', output: 'flat tree', detail: 'Point visited nodes straight to component root.', complexity: 'O(α(n))', intensity: 72 },
          { step: 2, title: 'Union by Size', state: 'attach small→big', input: 'two roots', output: 'depth ≤ log n', detail: 'Stops trees from becoming tall one-sided chains.', complexity: 'O(1)', intensity: 92 },
        ],
      },
      {
        slug: 'segment-tree',
        title: 'Segment Tree',
        subtitle: 'Point Updates & Range Queries in O(log n)',
        summary: 'Store aggregate values over recursive halves `[l..r]` so both updates and arbitrary range queries run in O(log n).',
        intuition: 'Any range `[ql, qr]` splits cleanly into at most 2·log(n) precomputed tree segments. Never scan all elements again after an update!',
        whenToUse: ['Mutable range sum / min / max / GCD queries', 'Range updates with lazy propagation', 'Inversion counting / order statistics'],
        keyInvariants: ['Allocate size `2 * n` (iterative) or `4 * n` (recursive).'],
        pitfalls: ['Returning wrong identity element on disjoint ranges (0 for sum, +INF for min, -INF for max).'],
        timeComplexity: 'O(n) build, O(log n) update & query',
        spaceComplexity: 'O(2n) iterative',
        templateTitle: 'Iterative Segment Tree (2n space)',
        templateCpp: `struct SegTree {
    int n; vector<long long> t;
    SegTree(int n) : n(n), t(2 * n, 0) {}
    void update(int i, long long v) {
        for (t[i += n] = v; i > 1; i >>= 1)
            t[i >> 1] = t[i] + t[i ^ 1];
    }
    long long query(int l, int r) { // [l, r)
        long long res = 0;
        for (l += n, r += n; l < r; l >>= 1, r >>= 1) {
            if (l & 1) res += t[l++];
            if (r & 1) res += t[--r];
        }
        return res;
    }
};`,
        flowOverview: 'Decompose any mutable interval query into O(log n) tree nodes.',
        flowSteps: [
          { step: 1, title: 'Update leaf & bubble up', state: 'i >>= 1', input: 'index i, val v', output: 'O(log n) ancestors', detail: 'Recompute only parent segments along root path.', complexity: 'O(log n)', intensity: 72 },
          { step: 2, title: 'Combine range [l, r)', state: 'left & right edges', input: 'query [l, r)', output: 'merged aggregate', detail: 'At most 2 nodes merged per tree level.', complexity: 'O(log n)', intensity: 94 },
        ],
      },
    ],
    questions: [
      {
        id: 'redundant-connection',
        title: 'Redundant Connection',
        lcNumber: 684,
        gfgUrl: 'https://www.geeksforgeeks.org/problems/detect-cycle-using-dsu/0',
        leetcodeUrl: 'https://leetcode.com/problems/redundant-connection/',
        difficulty: 'Medium',
        pattern: 'Union Find (DSU)',
        logicSlug: 'dsu-pattern',
        summary: 'Find the first edge connecting two vertices that are already in the same DSU component.',
        problemStatement: 'Given edges of a tree with one extra edge added, return the edge that can be removed to restore a tree.',
        exampleInput: 'edges = [[1, 2], [1, 3], [2, 3]]',
        exampleOutput: '[2, 3]',
        hints: ['Iterate edges in order; call dsu.unite(u, v).', 'The first edge returning false closes the cycle!'],
        approaches: [{ name: 'DSU Cycle Edge Check', tag: 'Optimal', time: 'O(n·α(n))', space: 'O(n)', explanation: 'Adding an edge between same-root vertices guarantees a cycle.' }],
        keyTakeaway: 'Whenever adding edges sequentially and asking for cycles, reach straight for DSU.',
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
    for (auto& e : edges) {
        if (!dsu.unite(e[0], e[1])) return e;
    }
    return {};
}`,
      },
    ],
  },
];
