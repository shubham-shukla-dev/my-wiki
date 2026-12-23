import type { DsaPhase } from './types';

export const DSA_PHASES: DsaPhase[] = [
  {
    number: 1,
    title: 'Foundations',
    days: '8–10 Days',
    focus: 'Asymptotics, arrays, strings, sorting, and binary search over sorted or monotonic spaces.',
    targetProblems: 155,
    topicSlugs: ['time-and-space-complexity', 'arrays', 'strings', 'sorting', 'binary-search'],
  },
  {
    number: 2,
    title: 'Core Linear DS',
    days: '8–10 Days',
    focus: 'Hashing, linked lists, stacks, and queues/deques — the tools behind every advanced traversal.',
    targetProblems: 81,
    topicSlugs: ['hashmap-and-hashset', 'linked-list', 'stack', 'queue-and-deque'],
  },
  {
    number: 3,
    title: 'Recursion & Backtracking',
    days: '3–4 Days',
    focus: 'Call stack thinking, subsets, permutations, pruning, and constraint solvers before trees & graphs.',
    targetProblems: 23,
    topicSlugs: ['recursion-and-backtracking'],
  },
  {
    number: 4,
    title: 'Trees & Heaps',
    days: '8–10 Days',
    focus: 'Binary Trees, BST invariants, and Heap/Priority Queue (complete binary tree array).',
    targetProblems: 52,
    topicSlugs: ['binary-tree', 'binary-search-tree', 'heap-and-priority-queue'],
  },
  {
    number: 5,
    title: 'Graphs',
    days: '10–12 Days',
    focus: 'BFS/DFS, topological order, shortest paths, MST, bridges, and SCC.',
    targetProblems: 22,
    topicSlugs: ['graphs'],
  },
  {
    number: 6,
    title: 'Greedy Algorithms',
    days: '4–5 Days',
    focus: 'Interval scheduling, exchange arguments, jump games, Huffman coding, and greedy proofs.',
    targetProblems: 20,
    topicSlugs: ['greedy'],
  },
  {
    number: 7,
    title: 'Dynamic Programming',
    days: '15–18 Days',
    focus: 'Memoization to tabulation, 1D, Grids, Knapsack, LCS, LIS, Stocks, Interval, and Tree DP.',
    targetProblems: 28,
    topicSlugs: ['dynamic-programming'],
  },
  {
    number: 8,
    title: 'Advanced Data Structures',
    days: '7–10 Days',
    focus: 'Trie, Disjoint Set Union (DSU), Fenwick Tree (BIT), Segment Tree, and Binary Lifting.',
    targetProblems: 14,
    topicSlugs: ['advanced-ds'],
  },
];

export const WEEKLY_ROUTINE = [
  {
    day: 'Monday – Friday',
    label: 'Build & Practice',
    items: [
      'Revise one logic page deeply (invariants + complexity)',
      'Solve 1–2 curated problems without opening hints first',
      'Write mistake & edge-case notes inside the question hero page',
    ],
  },
  {
    day: 'Saturday',
    label: 'Consolidate',
    items: [
      'Re-visit tricky questions and edge cases',
      'Review pattern recognition cues across topics',
      'Re-code optimal templates from blank memory',
    ],
  },
  {
    day: 'Sunday',
    label: 'Simulate',
    items: [
      'Take one timed mock interview / contest set',
      'Analyze slow spots and edge-case bugs',
      'Update weak-topic queue for the next week',
    ],
  },
];

export const INTERVIEW_PATTERNS = [
  { name: 'Sliding Window', topicSlug: 'arrays', logicSlug: 'sliding-window', cue: 'Contiguous subarray/substring with length or sum constraint' },
  { name: 'Two Pointers', topicSlug: 'arrays', logicSlug: 'two-pointers', cue: 'Sorted array, in-place partitioning, or pair/triplet bounds' },
  { name: 'Prefix Sum + HashMap', topicSlug: 'arrays', logicSlug: 'prefix-suffix', cue: 'Subarray sum equals k with negative numbers or range queries' },
  { name: 'Hashing / Frequency', topicSlug: 'arrays', logicSlug: 'hashing', cue: 'O(1) complement lookup, uniqueness, or grouping' },
  { name: 'Kadane Variation', topicSlug: 'arrays', logicSlug: 'kadane-algorithm', cue: 'Maximum contiguous subarray sum/product or circular wrap' },
  { name: 'Amortized Analysis', topicSlug: 'time-and-space-complexity', logicSlug: 'amortized-analysis', cue: 'Occasional expensive rebuild spread over sequence of ops' },
  { name: 'Fast & Slow Pointer', topicSlug: 'linked-list', logicSlug: 'fast-slow-pointers', cue: 'Cycle detection, middle node, or k-th from end' },
  { name: 'Monotonic Stack', topicSlug: 'stack', logicSlug: 'monotonic-stack', cue: 'Next greater/smaller element, span, histogram rectangle' },
  { name: 'Monotonic Queue', topicSlug: 'queue-and-deque', logicSlug: 'monotonic-queue', cue: 'Sliding window max/min in O(n)' },
  { name: 'Binary Search on Answer', topicSlug: 'binary-search', logicSlug: 'binary-search-answer', cue: 'Minimize maximum / maximize minimum with monotonic check()' },
  { name: 'Heap / Top-K', topicSlug: 'heap-and-priority-queue', logicSlug: 'top-k-pattern', cue: 'K largest/smallest, merge k sorted streams, running median' },
  { name: 'BFS / DFS', topicSlug: 'graphs', logicSlug: 'graph-traversal', cue: 'Connected components, shortest unweighted path, flood fill' },
  { name: 'Topological Sort', topicSlug: 'graphs', logicSlug: 'topological-sort', cue: 'Dependency ordering or cycle detection in directed graphs' },
  { name: 'Shortest Path', topicSlug: 'graphs', logicSlug: 'shortest-path', cue: 'Weighted edges: Dijkstra (non-negative), Bellman-Ford (negative)' },
  { name: 'Union Find (DSU)', topicSlug: 'advanced-ds', logicSlug: 'dsu-pattern', cue: 'Dynamic connectivity, Kruskal MST, redundant edge' },
  { name: 'Tree Traversals & LCA', topicSlug: 'binary-tree', logicSlug: 'lca-and-diameter', cue: 'Post-order aggregation, ancestor queries, tree views' },
  { name: 'Backtracking', topicSlug: 'recursion-and-backtracking', logicSlug: 'decision-tree-backtracking', cue: 'Generate all valid subsets, permutations, or constraint boards' },
  { name: 'Dynamic Programming', topicSlug: 'dynamic-programming', logicSlug: 'dp-basics', cue: 'Optimal substructure + overlapping subproblems' },
  { name: 'Greedy Exchange', topicSlug: 'greedy', logicSlug: 'interval-scheduling', cue: 'Local optimal choice provably preserves global optimum' },
  { name: 'Trie / Segment Tree', topicSlug: 'advanced-ds', logicSlug: 'segment-tree', cue: 'Prefix string queries or mutable range sum/min/max queries' },
];
