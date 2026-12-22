import type { DsaTopic } from './types';

export const heapTopic: DsaTopic = {
  slug: 'heap-and-priority-queue',
  name: 'Heap / Priority Queue',
  shortName: 'Heap / PQ',
  phase: 2,
  phaseLabel: 'Phase 2 · Core Data Structures',
  days: '2 Days',
  targetProblems: 15,
  order: 9,
  summary:
    'Complete binary tree array math, siftUp / siftDown, O(n) bottom-up buildHeap, C++ min/max/custom priority_queue, Top-K streaming queries, k-way merge & smallest range, Two-Heap running median, IPO capital unlocking, and greedy cooldown scheduling.',
  heroTagline: 'Maintain the running top-k or extremum in O(log k) per update.',
  workedExample: {
    title: 'Why Top-K Largest Uses a MIN-Heap',
    analogy:
      'You run a VIP club holding only k = 2 highest-scoring players. You do not need the #1 player to kick someone out — you need instant access to the LOWEST scorer currently inside so you know who loses their seat when a stronger player walks in!',
    input: 'nums = [1, 1, 1, 2, 2, 3], k = 2',
    steps: [
      'Count frequencies: {1: 3, 2: 2, 3: 1}.',
      'Push (3, 1) and (2, 2) into min-heap of size 2 → weakest on top is (2, 2).',
      'Push (1, 3): size hits 3 → pop weakest (1, 3)!',
    ],
    output: '[1, 2] (top 2 most frequent)',
    whyItClicks:
      'Capping the min-heap at size k keeps every push/pop at O(log k) instead of sorting everything in O(n log n).',
  },
  prerequisites: ['Arrays & Binary Tree index intuition', 'HashMap (for Top-K Frequent)'],
  coreIdeas: [
    'Array indices: parent (i−1)/2, left 2i+1, right 2i+2',
    'Bottom-up buildHeap runs in strict O(n), not O(n log n)',
    'Min-heap for K Largest; Max-heap for K Smallest',
    'K-way merge with (val, listIdx, elemIdx) tuples',
    'Two balanced heaps give O(1) running median',
    'Greedy smallest-pair merging & cooldown scheduling',
  ],
  conceptMap: {
    overview:
      'Start with how a heap sits inside a plain array in O(1) space overhead, then unlock Top-K, k-way merges, two-heap balancing, and greedy scheduling.',
    nodes: [
      {
        id: 'hp-base',
        step: 1,
        label: 'Heap Internals',
        layer: 'Foundation',
        role: 'Array tree math, siftUp/siftDown, O(n) buildHeap, heap validation.',
        tags: ['2i+1', 'O(n) build'],
        logicSlug: 'heap-basics',
        x: 18,
        y: 22,
      },
      {
        id: 'topk',
        step: 2,
        label: 'Top-K Pattern',
        layer: 'Pattern',
        role: 'Capped heap of size k for K Largest, K Closest, and k-sorted arrays.',
        tags: ['O(n log k)', 'Stream'],
        logicSlug: 'top-k-pattern',
        x: 52,
        y: 18,
      },
      {
        id: 'kway',
        step: 3,
        label: 'K-Way Merge',
        layer: 'Technique',
        role: 'Merge k sorted arrays, matrix kth smallest, smallest range across k lists.',
        tags: ['Tuple PQ', 'Range'],
        logicSlug: 'k-way-merge',
        x: 84,
        y: 22,
      },
      {
        id: 'two-h',
        step: 4,
        label: 'Two Heaps',
        layer: 'Technique',
        role: 'Running median (max-left + min-right) and IPO capital unlocking.',
        tags: ['Median', 'Balance'],
        logicSlug: 'two-heaps',
        x: 34,
        y: 74,
      },
      {
        id: 'sched',
        step: 5,
        label: 'Greedy Scheduling',
        layer: 'Application',
        role: 'Min cost ropes, Task Scheduler cooldowns, Reorganize String.',
        tags: ['Cooldown', 'Min Pair'],
        logicSlug: 'greedy-scheduling',
        x: 72,
        y: 74,
      },
    ],
    edges: [
      { from: 'hp-base', to: 'topk', label: 'size cap k' },
      { from: 'topk', to: 'kway', label: 'k active heads' },
      { from: 'hp-base', to: 'two-h', label: 'split halves' },
      { from: 'topk', to: 'sched', label: 'pick max freq' },
    ],
  },
  logics: [
    {
      slug: 'heap-basics',
      title: 'Binary Heap Internals & O(n) buildHeap',
      subtitle: 'Complete Binary Tree Inside a Flat Array',
      summary:
        'A heap stores a complete binary tree inside a plain vector with zero child pointers — giving O(1) top(), O(log n) push/pop, and O(n) bottom-up construction.',
      intuition:
        'Because every level fills left to right without gaps, simple math replaces pointers: children of i live at 2i + 1 and 2i + 2, and its parent lives at (i − 1) / 2!',
      whenToUse: [
        'Implementing priority queues or heapify from scratch',
        'Converting a min-heap to a max-heap in O(n) time',
        'Validating whether an array obeys the heap property',
      ],
      keyInvariants: [
        'Max-Heap: a[i] >= a[left] and a[i] >= a[right] for every internal node i < n / 2.',
        'Start bottom-up heapify at the last non-leaf node: i = n / 2 - 1 down to 0.',
      ],
      pitfalls: [
        'Remember: C++ priority_queue<int> is a MAX-heap by default!',
        'Custom comparator in priority_queue is REVERSED vs std::sort: returning a > b makes a MIN-heap!',
      ],
      timeComplexity: 'O(n) build / O(log n) update',
      spaceComplexity: 'O(1) extra',
      templateTitle: 'Bottom-Up siftDown & C++ Min-Heap',
      templateCpp: `// 1. C++ Min-Heap declaration:
priority_queue<int, vector<int>, greater<int>> minPQ;

// 2. Bottom-up max-heapify (O(n) total!):
void siftDown(vector<int>& a, int n, int i) {
    while (true) {
        int best = i, l = 2 * i + 1, r = 2 * i + 2;
        if (l < n && a[l] > a[best]) best = l;
        if (r < n && a[r] > a[best]) best = r;
        if (best == i) break;
        swap(a[i], a[best]);
        i = best;
    }
}
for (int i = (int)a.size() / 2 - 1; i >= 0; i--) siftDown(a, a.size(), i);`,
      flowOverview: 'Watch siftDown fix a min-heap into a max-heap starting at i = n/2 − 1.',
      arrayTrace: {
        title: 'Index Mapping in Heap Array [9, 7, 8, 3, 2]',
        subtitle: 'Parent i=0 has children 1 & 2; parent i=1 has children 3 & 4',
        frames: [
          { label: 'Root i=0', values: [9, 7, 8, 3, 2], pointers: { p: 0, l: 1, r: 2 }, highlight: [0, 1, 2], note: '9 >= 7 and 9 >= 8 → valid max-heap root!', stateChips: ['l=2·0+1=1', 'r=2·0+2=2'] },
          { label: 'Node i=1', values: [9, 7, 8, 3, 2], pointers: { p: 1, l: 3, r: 4 }, highlight: [1, 3, 4], note: '7 >= 3 and 7 >= 2 → valid subtree!', stateChips: ['l=3', 'r=4'] },
          { label: 'Leaves 2..4', values: [9, 7, 8, 3, 2], highlight: [2, 3, 4], note: 'Leaves have no children → already valid heaps (skip in buildHeap!).', stateChips: ['start at n/2-1 = 1'] },
        ],
      },
      flowSteps: [
        { step: 1, title: 'Skip All Leaves', state: 'i = n/2 − 1 → 0', input: 'raw array', output: 'non-leaf nodes', detail: 'Half the tree is already trivial 1-node heaps.', complexity: 'O(1)', intensity: 38 },
        { step: 2, title: 'Sift Down', state: 'swap larger child', input: 'node i', output: 'valid subtree', detail: 'Most nodes live near the bottom and move only 0–1 steps → O(n) total!', complexity: 'O(n) total', intensity: 88 },
      ],
    },
    {
      slug: 'top-k-pattern',
      title: 'Top-K & Nearly Sorted Pattern',
      subtitle: 'Capped Heap of Size k → O(n log k)',
      summary:
        'Evict the weakest survivor whenever heap size exceeds k. That single trick handles Top K Frequent, Kth Largest in a Stream, K Closest Points, and sorting k-away arrays.',
      intuition:
        'Keeping only k items inside the heap ensures every single push and pop costs O(log k) instead of O(log n) — huge savings when n = 10⁶ and k = 20!',
      whenToUse: [
        'K Largest / Kth Largest in a Stream → MIN-heap of size k',
        'K Smallest / K Closest Points → MAX-heap of size k',
        'Nearly sorted array (every item at most k spots away) → MIN-heap of size k + 1',
      ],
      keyInvariants: [
        'For K Closest Points, compare squared distance (x² + y²) using long long — never call sqrt()!',
        'When pq.size() > k, pop immediately so the top is always the exact k-th boundary element.',
      ],
      pitfalls: [
        'Using the wrong heap type (max-heap for k largest keeps removing the BEST items!).',
        'Calling sqrt() for distance comparisons introduces slow floating-point precision risk.',
      ],
      timeComplexity: 'O(n log k)',
      spaceComplexity: 'O(k)',
      templateTitle: 'Min-Heap Top-K Capped Template',
      templateCpp: `priority_queue<int, vector<int>, greater<int>> pq; // MIN-heap
for (int x : nums) {
    pq.push(x);
    if ((int)pq.size() > k) pq.pop(); // drop smallest
}
// pq.top() is now the Kth largest element!`,
      flowOverview: 'Push each candidate and evict the weakest whenever size exceeds k.',
      flowSteps: [
        { step: 1, title: 'Push Candidate', state: 'O(log k)', input: 'x', output: 'size ≤ k + 1', detail: 'Heap compares against existing top-k members.', complexity: 'O(log k)', intensity: 50 },
        { step: 2, title: 'Evict Weakest', state: 'if size > k', input: 'min/max top', output: 'size == k', detail: 'Top-k champions survive in exact O(n log k) time.', complexity: 'O(log k)', intensity: 90 },
      ],
    },
    {
      slug: 'k-way-merge',
      title: 'K-Way Merge & Smallest Range',
      subtitle: 'Track One Active Head Per Sorted List',
      summary:
        'Keep the current minimum candidate from each of k sorted lists in a min-heap. Popping the smallest and pushing its successor powers Merge K Arrays, Matrix Kth Smallest, and Smallest Range Covering K Lists.',
      intuition:
        'Because each list is already sorted, the global next smallest element can ONLY be sitting at the front of one of the k lists!',
      whenToUse: [
        'Merging k sorted arrays or linked lists (O(N log k))',
        'Kth smallest in a row-and-column sorted matrix',
        'Smallest range covering at least one value from each of k sorted lists',
      ],
      keyInvariants: [
        'In Smallest Range, maintain running curMax alongside min-heap top curMin; stop the moment ANY list runs out!',
        'Store tuple {value, row, col} so advancing to the next element is O(1).',
      ],
      pitfalls: [
        'Continuing Smallest Range after one list finishes leaves that list uncovered!',
        'Using 32-bit int subtraction for (curMax - curMin) can overflow when ranges span INT_MIN..INT_MAX (use long long).',
      ],
      timeComplexity: 'O(N log k)',
      spaceComplexity: 'O(k)',
      templateTitle: 'Min-Heap Tuple Pattern for K Sorted Lists',
      templateCpp: `struct Item { int val, r, c; };
auto cmp = [](const Item& a, const Item& b) { return a.val > b.val; };
priority_queue<Item, vector<Item>, decltype(cmp)> pq(cmp);
for (int r = 0; r < k; r++) {
    if (!lists[r].empty()) pq.push({lists[r][0], r, 0});
}
while (!pq.empty()) {
    auto [val, r, c] = pq.top(); pq.pop();
    if (c + 1 < (int)lists[r].size()) pq.push({lists[r][c + 1], r, c + 1});
}`,
      flowOverview: 'Always pop the global smallest front and refill from that exact same list.',
      flowSteps: [
        { step: 1, title: 'Seed k Fronts', state: 'heap size = k', input: 'index 0 of each', output: 'ready PQ', detail: 'One active element per sorted stream.', complexity: 'O(k log k)', intensity: 40 },
        { step: 2, title: 'Pop & Advance', state: 'c + 1', input: 'global min', output: 'push successor', detail: 'Tracks exact sorted order (or [min, max] range) across all lists.', complexity: 'O(N log k)', intensity: 90 },
      ],
    },
    {
      slug: 'two-heaps',
      title: 'Two Heaps (Median & Capital Unlock)',
      subtitle: 'Balance Lower/Upper Halves in O(log n)',
      summary:
        'Split a stream into a max-heap lower half and a min-heap upper half to answer median queries in O(1) — or pair a sorted/min-heap list of locked tasks with a max-heap of unlocked profits.',
      intuition:
        'The median sits right at the border between the smaller half and the larger half. Keeping max-heap on the left and min-heap on the right exposes BOTH middle numbers at their tops in O(1)!',
      whenToUse: [
        'Find Median from Data Stream (addNum O(log n), findMedian O(1))',
        'Two-stage greedy unlocking like IPO (filter by capital <= w, pick max profit)',
      ],
      keyInvariants: [
        'Every element in left (max-heap) <= every element in right (min-heap).',
        'Keep size difference tight: left.size() == right.size() OR left.size() == right.size() + 1.',
      ],
      pitfalls: [
        'Computing (left.top() + right.top()) / 2 in integer math truncates .5! Always divide by 2.0.',
        'Forgetting to check if the unlocked max-heap is empty before picking a project in IPO.',
      ],
      timeComplexity: 'O(log n) insert / O(1) median',
      spaceComplexity: 'O(n)',
      templateTitle: 'Clean Two-Step Balance Insert (Median)',
      templateCpp: `priority_queue<int> leftMax; // lower half (may have +1 extra)
priority_queue<int, vector<int>, greater<int>> rightMin; // upper half

void addNum(int num) {
    leftMax.push(num);
    rightMin.push(leftMax.top());
    leftMax.pop();
    if (leftMax.size() < rightMin.size()) {
        leftMax.push(rightMin.top());
        rightMin.pop();
    }
}`,
      flowOverview: 'Always route through left → right, then pull back if right grows larger.',
      flowSteps: [
        { step: 1, title: 'Route Left → Right', state: 'guarantees order', input: 'num', output: 'left <= right', detail: 'Zero fragile if/else comparisons against tops!', complexity: 'O(log n)', intensity: 58 },
        { step: 2, title: 'Rebalance Size', state: '|L| == |R| or |R|+1', input: 'size check', output: 'O(1) median', detail: 'Median is left.top() (odd) or avg of both tops (even).', complexity: 'O(1) read', intensity: 92 },
      ],
    },
    {
      slug: 'greedy-scheduling',
      title: 'Greedy Merging & Cooldown Scheduling',
      subtitle: 'Huffman Ropes · Task Scheduler · Reorganize String',
      summary:
        'Use a min-heap to repeatedly merge the two smallest costs (Huffman pattern), or a max-heap to schedule the highest-frequency tasks first so no bottleneck piles up at the end.',
      intuition:
        'In Reorganize String, waiting to place your most common letter leaves leftover duplicates stuck next to each other! Always spend the most frequent available letter right now.',
      whenToUse: [
        'Minimum Cost of Ropes (Huffman merging)',
        'Reorganize String (no two equal adjacent characters)',
        'Task Scheduler (cooldown gap n between identical tasks)',
      ],
      keyInvariants: [
        'In Minimum Cost of Ropes, always store and accumulate costs in long long.',
        'In Reorganize String, if maxFreq > (n + 1) / 2, return "" immediately.',
      ],
      pitfalls: [
        'Popping only the single top task in Reorganize String puts it right back immediately — hold the previous item aside for 1 turn!',
        'Off-by-one idle calculation in Task Scheduler: cycle length is (n + 1), not n.',
      ],
      timeComplexity: 'O(n log n) or O(n log 26)',
      spaceComplexity: 'O(n) or O(1)',
      templateTitle: 'Hold-Previous Pattern (Reorganize String)',
      templateCpp: `pair<int, char> prev = {0, '#'};
string out;
while (!maxPQ.empty()) {
    auto cur = maxPQ.top(); maxPQ.pop();
    out.push_back(cur.second);
    cur.first--;
    if (prev.first > 0) maxPQ.push(prev); // previous now cooled down!
    prev = cur;
}`,
      flowOverview: 'Holding the just-used item aside for one round guarantees no adjacent duplicates.',
      flowSteps: [
        { step: 1, title: 'Pick Highest Freq', state: 'maxPQ.top()', input: 'ready pool', output: 'emit char', detail: 'Reduces the biggest bottleneck immediately.', complexity: 'O(log 26)', intensity: 52 },
        { step: 2, title: 'Return Previous', state: '1-turn cooldown', input: 'prev.cnt > 0', output: 're-enqueue', detail: 'Ensures the same character never repeats back-to-back.', complexity: 'O(log 26)', intensity: 88 },
      ],
    },
  ],
  questions: [
    // ── 1. heap-basics ──────────────────────────────────────────
    {
      id: 'does-array-represent-heap',
      title: 'Does Array Represent a Max Heap?',
      gfgUrl: 'https://www.geeksforgeeks.org/problems/does-array-represent-heap4345/1',
      difficulty: 'Easy',
      pattern: 'Array Tree Check',
      logicSlug: 'heap-basics',
      summary: 'Verify every internal node i < n / 2 is >= both children 2i + 1 and 2i + 2.',
      problemStatement: 'Given an array of size n, determine whether it represents a valid binary Max Heap.',
      exampleInput: 'arr = [90, 15, 10, 7, 12, 2]',
      exampleOutput: 'true',
      hints: ['Always check r < n before reading arr[r] (the last parent may only have a left child!).'],
      approaches: [
        {
          name: 'Check Internal Nodes',
          tag: 'Optimal',
          time: 'O(n)',
          space: 'O(1)',
          explanation: 'Stop at the first parent smaller than either child.',
        },
      ],
      keyTakeaway: 'Leaves (i >= n / 2) automatically satisfy the heap property.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      codeCpp: `bool isMaxHeap(int arr[], int n) {
    for (int i = 0; i < n / 2; i++) {
        int l = 2 * i + 1, r = 2 * i + 2;
        if (l < n && arr[i] < arr[l]) return false;
        if (r < n && arr[i] < arr[r]) return false;
    }
    return true;
}`,
    },
    {
      id: 'convert-min-to-max-heap',
      title: 'Convert Min Heap to Max Heap',
      gfgUrl: 'https://www.geeksforgeeks.org/problems/convert-min-heap-to-max-heap/1',
      difficulty: 'Medium',
      pattern: 'O(n) Bottom-Up Heapify',
      logicSlug: 'heap-basics',
      summary: 'Ignore that input is a min-heap and run bottom-up max-heapify from n/2 − 1 down to 0 in O(n).',
      problemStatement: 'Rearrange an array representing a Min Heap into a valid Max Heap in-place.',
      exampleInput: 'arr = [1, 2, 3, 4]',
      exampleOutput: '[4, 2, 3, 1]',
      hints: ['Bottom-up siftDown turns ANY arbitrary array into a max-heap in O(n)!'],
      approaches: [
        {
          name: 'Bottom-Up Max-Heapify',
          tag: 'Optimal',
          time: 'O(n)',
          space: 'O(1)',
          explanation: 'Beats sorting (O(n log n)) and repeated pushes (O(n log n)).',
        },
      ],
      keyTakeaway: 'Whenever you have all elements upfront, build the heap bottom-up in O(n).',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      codeCpp: `void siftDown(vector<int>& a, int n, int i) {
    while (true) {
        int best = i, l = 2 * i + 1, r = 2 * i + 2;
        if (l < n && a[l] > a[best]) best = l;
        if (r < n && a[r] > a[best]) best = r;
        if (best == i) break;
        swap(a[i], a[best]);
        i = best;
    }
}

void convertMinToMaxHeap(vector<int>& arr) {
    int n = arr.size();
    for (int i = n / 2 - 1; i >= 0; i--) siftDown(arr, n, i);
}`,
    },
    {
      id: 'last-stone-weight',
      title: 'Last Stone Weight',
      lcNumber: 1046,
      leetcodeUrl: 'https://leetcode.com/problems/last-stone-weight/',
      difficulty: 'Easy',
      pattern: 'Max-Heap Simulation',
      logicSlug: 'heap-basics',
      summary: 'Repeatedly pop the two heaviest stones; push back (y − x) whenever they differ.',
      problemStatement: 'Smash the two heaviest stones until at most one remains; return its weight or 0.',
      exampleInput: 'stones = [2, 7, 4, 1, 8, 1]',
      exampleOutput: '1',
      hints: ['Constructor priority_queue<int>(stones.begin(), stones.end()) builds in O(n)!'],
      approaches: [
        {
          name: 'Max-Heap Loop',
          tag: 'Optimal',
          time: 'O(n log n)',
          space: 'O(n)',
          explanation: 'Always exposes the two heaviest stones in O(log n).',
        },
      ],
      keyTakeaway: 'Construct priority_queue from iterators for automatic O(n) heapify.',
      timeComplexity: 'O(n log n)',
      spaceComplexity: 'O(n)',
      codeCpp: `int lastStoneWeight(vector<int>& stones) {
    priority_queue<int> pq(stones.begin(), stones.end());
    while (pq.size() > 1) {
        int y = pq.top(); pq.pop();
        int x = pq.top(); pq.pop();
        if (y != x) pq.push(y - x);
    }
    return pq.empty() ? 0 : pq.top();
}`,
    },

    // ── 2. top-k-pattern ────────────────────────────────────────
    {
      id: 'top-k-frequent-elements',
      title: 'Top K Frequent Elements',
      lcNumber: 347,
      gfgUrl: 'https://www.geeksforgeeks.org/problems/top-k-frequent-elements-in-array/1',
      leetcodeUrl: 'https://leetcode.com/problems/top-k-frequent-elements/',
      difficulty: 'Medium',
      pattern: 'Min-Heap Top-K',
      logicSlug: 'top-k-pattern',
      summary: 'Count frequencies, then maintain a min-heap of {freq, val} capped at size k.',
      problemStatement: 'Given an integer array nums and integer k, return the k most frequent elements.',
      exampleInput: 'nums = [1, 1, 1, 2, 2, 3], k = 2',
      exampleOutput: '[1, 2]',
      hints: ['Push {cnt, val} and pop whenever heap size > k.'],
      approaches: [
        {
          name: 'Freq Map + Min-Heap',
          tag: 'Optimal',
          time: 'O(n log k)',
          space: 'O(n)',
          explanation: 'Evicts least frequent candidate whenever heap exceeds k.',
        },
      ],
      keyTakeaway: 'For k largest, use a MIN-heap; for k smallest, use a MAX-heap.',
      timeComplexity: 'O(n log k)',
      spaceComplexity: 'O(n)',
      codeCpp: `vector<int> topKFrequent(vector<int>& nums, int k) {
    unordered_map<int, int> freq;
    for (int x : nums) freq[x]++;

    priority_queue<pair<int, int>, vector<pair<int, int>>, greater<>> pq;
    for (auto& [val, cnt] : freq) {
        pq.push({cnt, val});
        if ((int)pq.size() > k) pq.pop();
    }
    vector<int> res;
    while (!pq.empty()) { res.push_back(pq.top().second); pq.pop(); }
    return res;
}`,
    },
    {
      id: 'kth-largest-in-stream',
      title: 'Kth Largest Element in a Stream',
      lcNumber: 703,
      gfgUrl: 'https://www.geeksforgeeks.org/problems/kth-largest-element-in-a-stream2220/1',
      leetcodeUrl: 'https://leetcode.com/problems/kth-largest-element-in-a-stream/',
      difficulty: 'Easy',
      pattern: 'Streaming Min-Heap',
      logicSlug: 'top-k-pattern',
      summary: 'Keep a persistent min-heap of size k; every add(val) updates in O(log k) and returns pq.top().',
      problemStatement: 'Design a class that tracks the k-th largest element after every online insertion.',
      exampleInput: 'k = 3, nums = [4, 5, 8, 2]; add(3), add(5), add(10)',
      exampleOutput: '4, 5, 5',
      hints: ['Only push val if pq.size() < k or val > pq.top().'],
      approaches: [
        {
          name: 'Capped Min-Heap',
          tag: 'Optimal',
          time: 'O(log k) per add',
          space: 'O(k)',
          explanation: 'Memory never grows past k even on an infinite stream.',
        },
      ],
      keyTakeaway: 'A fixed-size min-heap handles unbounded streams cleanly.',
      timeComplexity: 'O(log k) per add',
      spaceComplexity: 'O(k)',
      codeCpp: `class KthLargest {
    int k;
    priority_queue<int, vector<int>, greater<int>> pq;
public:
    KthLargest(int k, vector<int>& nums) : k(k) {
        for (int x : nums) add(x);
    }
    int add(int val) {
        pq.push(val);
        if ((int)pq.size() > k) pq.pop();
        return pq.top();
    }
};`,
    },
    {
      id: 'k-closest-points-origin',
      title: 'K Closest Points to Origin',
      lcNumber: 973,
      gfgUrl: 'https://www.geeksforgeeks.org/problems/k-closest-points-to-origin--172242/1',
      leetcodeUrl: 'https://leetcode.com/problems/k-closest-points-to-origin/',
      difficulty: 'Medium',
      pattern: 'Max-Heap K Smallest',
      logicSlug: 'top-k-pattern',
      summary: 'Keep a MAX-heap of size k keyed by squared distance (x² + y²) so farthest points get evicted.',
      problemStatement: 'Return the k points closest to (0, 0) using Euclidean distance.',
      exampleInput: 'points = [[1,3],[-2,2]], k = 1',
      exampleOutput: '[[-2, 2]]',
      hints: ['Never take sqrt — comparing x*x + y*y gives identical ordering in exact integer math!'],
      approaches: [
        {
          name: 'Max-Heap of Size k',
          tag: 'Optimal',
          time: 'O(n log k)',
          space: 'O(k)',
          explanation: 'Evicts the farthest point inside the top-k candidate pool.',
        },
      ],
      keyTakeaway: 'Skip sqrt() when comparing Euclidean distances — use long long x*x + y*y.',
      timeComplexity: 'O(n log k)',
      spaceComplexity: 'O(k)',
      codeCpp: `vector<vector<int>> kClosest(vector<vector<int>>& points, int k) {
    priority_queue<pair<long long, int>> maxPQ;
    for (int i = 0; i < (int)points.size(); i++) {
        long long x = points[i][0], y = points[i][1];
        maxPQ.push({x * x + y * y, i});
        if ((int)maxPQ.size() > k) maxPQ.pop();
    }
    vector<vector<int>> res;
    while (!maxPQ.empty()) {
        res.push_back(points[maxPQ.top().second]);
        maxPQ.pop();
    }
    return res;
}`,
    },
    {
      id: 'nearly-sorted-k-away',
      title: 'Nearly Sorted (Sort a K-Sorted Array)',
      gfgUrl: 'https://www.geeksforgeeks.org/problems/nearly-sorted-1587115620/1',
      difficulty: 'Medium',
      pattern: 'Sliding Min-Heap',
      logicSlug: 'top-k-pattern',
      summary: 'The smallest element for index 0 must sit in [0..k]. Slide a min-heap of size k + 1 across the array.',
      problemStatement: 'Sort an array where every element is at most k positions away from its final sorted index.',
      exampleInput: 'arr = [6, 5, 3, 2, 8, 10, 9], k = 3',
      exampleOutput: '[2, 3, 5, 6, 8, 9, 10]',
      hints: ['Keep heap size <= k + 1; pop minimum into write++ each step.'],
      approaches: [
        {
          name: 'Window Min-Heap',
          tag: 'Optimal',
          time: 'O(n log k)',
          space: 'O(k)',
          explanation: 'Beats full sort O(n log n) when k << n.',
        },
      ],
      keyTakeaway: 'When values are bounded within ±k positions, a sliding min-heap finishes in O(n log k).',
      timeComplexity: 'O(n log k)',
      spaceComplexity: 'O(k)',
      codeCpp: `void nearlySorted(vector<int>& arr, int k) {
    priority_queue<int, vector<int>, greater<int>> pq;
    int write = 0;
    for (int x : arr) {
        pq.push(x);
        if ((int)pq.size() > k) {
            arr[write++] = pq.top();
            pq.pop();
        }
    }
    while (!pq.empty()) {
        arr[write++] = pq.top();
        pq.pop();
    }
}`,
    },

    // ── 3. k-way-merge ──────────────────────────────────────────
    {
      id: 'merge-k-sorted-arrays',
      title: 'Merge k Sorted Arrays',
      gfgUrl: 'https://www.geeksforgeeks.org/problems/merge-k-sorted-arrays/1',
      difficulty: 'Medium',
      pattern: 'Min-Heap k-Way Merge',
      logicSlug: 'k-way-merge',
      summary: 'Seed a min-heap with element 0 of each array; pop smallest and push the next item from that same array.',
      problemStatement: 'Merge k sorted arrays into one single sorted array.',
      exampleInput: 'k=3: [[1,2,3],[4,5,6],[7,8,9]]',
      exampleOutput: '[1, 2, 3, 4, 5, 6, 7, 8, 9]',
      hints: ['Push {val, row, col} so you know which array to refill from.'],
      approaches: [
        {
          name: 'Min-Heap of k Active Heads',
          tag: 'Optimal',
          time: 'O(N log k)',
          space: 'O(k)',
          explanation: 'Each of the N total elements enters and leaves the heap exactly once.',
        },
      ],
      keyTakeaway: 'Always keep exactly one active element per list inside the heap.',
      timeComplexity: 'O(N log k)',
      spaceComplexity: 'O(k)',
      codeCpp: `vector<int> mergeKArrays(vector<vector<int>>& arr) {
    using T = tuple<int, int, int>; // {val, row, col}
    priority_queue<T, vector<T>, greater<T>> pq;
    for (int r = 0; r < (int)arr.size(); r++) {
        if (!arr[r].empty()) pq.push({arr[r][0], r, 0});
    }
    vector<int> out;
    while (!pq.empty()) {
        auto [val, r, c] = pq.top(); pq.pop();
        out.push_back(val);
        if (c + 1 < (int)arr[r].size()) pq.push({arr[r][c + 1], r, c + 1});
    }
    return out;
}`,
    },
    {
      id: 'kth-smallest-sorted-matrix',
      title: 'Kth Smallest Element in a Sorted Matrix',
      lcNumber: 378,
      gfgUrl: 'https://www.geeksforgeeks.org/problems/kth-element-in-matrix/1',
      leetcodeUrl: 'https://leetcode.com/problems/kth-smallest-element-in-a-sorted-matrix/',
      difficulty: 'Medium',
      pattern: 'Min-Heap / Binary Search',
      logicSlug: 'k-way-merge',
      summary: 'Treat each row as a sorted list, pop k − 1 minimums via a min-heap (or binary search the value range).',
      problemStatement: 'Given an n×n matrix sorted in ascending order along rows and columns, return the k-th smallest element.',
      exampleInput: 'mat = [[1,5,9],[10,11,13],[12,13,15]], k = 8',
      exampleOutput: '13',
      hints: ['Seed min(n, k) rows into the min-heap; pop k times.', 'Bonus: Binary Search on value range runs in O(n log(max − min)) and O(1) space!'],
      approaches: [
        {
          name: 'Min-Heap k-Way Pop',
          tag: 'Better',
          time: 'O(k log min(n, k))',
          space: 'O(min(n, k))',
          explanation: 'Fast when k is small.',
        },
        {
          name: 'Binary Search on Answer',
          tag: 'Optimal',
          time: 'O(n log(max−min))',
          space: 'O(1)',
          explanation: 'Counts elements <= mid from bottom-left corner in O(n).',
        },
      ],
      keyTakeaway: 'Compare k against n²: heap wins for tiny k, binary search on value wins for large k.',
      timeComplexity: 'O(k log min(n, k))',
      spaceComplexity: 'O(min(n, k))',
      codeCpp: `int kthSmallest(vector<vector<int>>& mat, int k) {
    int n = mat.size();
    using T = tuple<int, int, int>;
    priority_queue<T, vector<T>, greater<T>> pq;
    for (int r = 0; r < min(n, k); r++) pq.push({mat[r][0], r, 0});
    while (--k) {
        auto [val, r, c] = pq.top(); pq.pop();
        if (c + 1 < n) pq.push({mat[r][c + 1], r, c + 1});
    }
    return get<0>(pq.top());
}`,
    },
    {
      id: 'smallest-range-k-lists',
      title: 'Smallest Range Covering Elements from K Lists',
      lcNumber: 632,
      gfgUrl: 'https://www.geeksforgeeks.org/problems/smallest-range-in-k-lists/1',
      leetcodeUrl: 'https://leetcode.com/problems/smallest-range-covering-elements-from-k-lists/',
      difficulty: 'Hard',
      pattern: 'Min-Heap + Running Max',
      logicSlug: 'k-way-merge',
      summary: 'Keep one value per list in a min-heap alongside curMax; always advance the list holding curMin to tighten the range.',
      problemStatement: 'Find the smallest range [a, b] containing at least one number from each of k sorted lists.',
      exampleInput: 'nums = [[4,10,15,24,26],[0,9,12,20],[5,18,22,30]]',
      exampleOutput: '[20, 24]',
      hints: ['To shrink (curMax − curMin), the ONLY helpful move is advancing the list holding curMin!'],
      approaches: [
        {
          name: 'Min-Heap + Track curMax',
          tag: 'Optimal',
          time: 'O(N log k)',
          space: 'O(k)',
          explanation: 'Stops immediately as soon as any list runs out.',
        },
      ],
      keyTakeaway: 'Whenever advancing the max cannot shrink a range, advance the min inside a min-heap.',
      timeComplexity: 'O(N log k)',
      spaceComplexity: 'O(k)',
      codeCpp: `vector<int> smallestRange(vector<vector<int>>& nums) {
    using T = tuple<int, int, int>;
    priority_queue<T, vector<T>, greater<T>> pq;
    int curMax = INT_MIN;
    for (int r = 0; r < (int)nums.size(); r++) {
        pq.push({nums[r][0], r, 0});
        curMax = max(curMax, nums[r][0]);
    }
    int bestL = 0, bestR = INT_MAX;
    while (true) {
        auto [curMin, r, c] = pq.top(); pq.pop();
        if ((long long)curMax - curMin < (long long)bestR - bestL) {
            bestL = curMin;
            bestR = curMax;
        }
        if (c + 1 == (int)nums[r].size()) break;
        int nxt = nums[r][c + 1];
        curMax = max(curMax, nxt);
        pq.push({nxt, r, c + 1});
    }
    return {bestL, bestR};
}`,
    },

    // ── 4. two-heaps ────────────────────────────────────────────
    {
      id: 'find-median-data-stream',
      title: 'Find Median from Data Stream',
      lcNumber: 295,
      gfgUrl: 'https://www.geeksforgeeks.org/problems/find-median-in-a-stream-1587115620/1',
      leetcodeUrl: 'https://leetcode.com/problems/find-median-from-data-stream/',
      difficulty: 'Hard',
      pattern: 'Two Balanced Heaps',
      logicSlug: 'two-heaps',
      summary: 'Balance a max-heap lower half and min-heap upper half for O(log n) inserts and O(1) median queries.',
      problemStatement: 'Design a structure supporting addNum(num) and findMedian() over a continuous data stream.',
      exampleInput: 'add(1), add(2), findMedian(), add(3), findMedian()',
      exampleOutput: '1.5, 2.0',
      hints: ['Always push left → move left.top() to right → pull right.top() back if right is larger.'],
      approaches: [
        {
          name: 'Max-Heap + Min-Heap',
          tag: 'Optimal',
          time: 'O(log n) add / O(1) median',
          space: 'O(n)',
          explanation: 'Cleanly handles negative values, duplicates, and even/odd lengths.',
        },
      ],
      keyTakeaway: 'Routing through both heaps guarantees ordering without fragile branch checks.',
      timeComplexity: 'O(log n) add / O(1) median',
      spaceComplexity: 'O(n)',
      codeCpp: `class MedianFinder {
    priority_queue<int> lo;
    priority_queue<int, vector<int>, greater<int>> hi;
public:
    void addNum(int num) {
        lo.push(num);
        hi.push(lo.top());
        lo.pop();
        if (lo.size() < hi.size()) {
            lo.push(hi.top());
            hi.pop();
        }
    }
    double findMedian() {
        if (lo.size() > hi.size()) return lo.top();
        return (lo.top() + hi.top()) / 2.0;
    }
};`,
    },
    {
      id: 'ipo-maximize-capital',
      title: 'IPO (Maximize Capital With k Projects)',
      lcNumber: 502,
      leetcodeUrl: 'https://leetcode.com/problems/ipo/',
      difficulty: 'Hard',
      pattern: 'Sort by Gate + Max-Heap',
      logicSlug: 'two-heaps',
      summary: 'Sort projects by required capital, unlock all affordable ones into a profit max-heap, and greedily pick the highest profit.',
      problemStatement: 'Pick at most k distinct projects starting with capital w (profit adds to w) to maximize final capital.',
      exampleInput: 'k=2, w=0, profits=[1,2,3], capital=[0,1,1]',
      exampleOutput: '4',
      hints: ['Because profits >= 0, capital only grows — projects unlocked once stay affordable forever!'],
      approaches: [
        {
          name: 'Sort Capital + Profit Max-Heap',
          tag: 'Optimal',
          time: 'O(n log n)',
          space: 'O(n)',
          explanation: 'Every project enters the max-heap at most once.',
        },
      ],
      keyTakeaway: 'Whenever a threshold only grows monotonically, sweep unlocked items into a max-heap.',
      timeComplexity: 'O(n log n)',
      spaceComplexity: 'O(n)',
      codeCpp: `int findMaximizedCapital(int k, int w, vector<int>& profits, vector<int>& capital) {
    int n = profits.size();
    vector<pair<int, int>> proj(n);
    for (int i = 0; i < n; i++) proj[i] = {capital[i], profits[i]};
    sort(proj.begin(), proj.end());

    priority_queue<int> avail;
    int idx = 0;
    while (k--) {
        while (idx < n && proj[idx].first <= w) avail.push(proj[idx++].second);
        if (avail.empty()) break;
        w += avail.top();
        avail.pop();
    }
    return w;
}`,
    },

    // ── 5. greedy-scheduling ────────────────────────────────────
    {
      id: 'minimum-cost-ropes',
      title: 'Minimum Cost of Ropes (Huffman Merge)',
      gfgUrl: 'https://www.geeksforgeeks.org/problems/minimum-cost-of-ropes-1587115620/1',
      difficulty: 'Easy',
      pattern: 'Greedy Min-Heap Merge',
      logicSlug: 'greedy-scheduling',
      summary: 'Repeatedly pop the two shortest ropes, add their sum to cost, and push the combined rope back.',
      problemStatement: 'Connect all ropes into one single rope where joining two ropes costs the sum of their lengths. Minimize total cost.',
      exampleInput: 'arr = [4, 3, 2, 6]',
      exampleOutput: '29',
      hints: ['Long ropes merged early get re-added over and over — always merge the two smallest first!'],
      approaches: [
        {
          name: 'Min-Heap Huffman Pattern',
          tag: 'Optimal',
          time: 'O(n log n)',
          space: 'O(n)',
          explanation: 'Use long long for rope sums and total cost.',
        },
      ],
      keyTakeaway: 'Combining the two smallest elements at every step minimizes weighted merge depth.',
      timeComplexity: 'O(n log n)',
      spaceComplexity: 'O(n)',
      codeCpp: `long long minCost(vector<int>& arr) {
    priority_queue<long long, vector<long long>, greater<long long>> pq(arr.begin(), arr.end());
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
      id: 'task-scheduler-heap',
      title: 'Task Scheduler (Cooldown n)',
      lcNumber: 621,
      gfgUrl: 'https://www.geeksforgeeks.org/problems/task-scheduler/1',
      leetcodeUrl: 'https://leetcode.com/problems/task-scheduler/',
      difficulty: 'Medium',
      pattern: 'Max-Heap / Cycle Formula',
      logicSlug: 'greedy-scheduling',
      summary: 'Run up to (n + 1) highest-frequency tasks per cooldown round — or compute max(tasks.size(), (maxF−1)*(n+1) + countMax) in O(n)!',
      problemStatement: 'Find the minimum CPU intervals to execute all tasks when identical tasks need at least n cooldown intervals between them.',
      exampleInput: 'tasks = ["A","A","A","B","B","B"], n = 2',
      exampleOutput: '8',
      hints: ['Most frequent task(s) form frames of size (n + 1); remaining tasks fill the idle slots.'],
      approaches: [
        {
          name: 'Max-Heap + Cooldown Round',
          tag: 'Better',
          time: 'O(N log 26)',
          space: 'O(1)',
          explanation: 'Simulates each cycle of length (n + 1).',
        },
        {
          name: 'Closed-Form Frame Math',
          tag: 'Optimal',
          time: 'O(N)',
          space: 'O(1)',
          explanation: 'max((int)tasks.size(), (maxFreq - 1) * (n + 1) + countMax).',
        },
      ],
      keyTakeaway: 'When you only need total time (not the actual schedule), frame math beats heap simulation.',
      timeComplexity: 'O(N)',
      spaceComplexity: 'O(1)',
      codeCpp: `int leastInterval(vector<char>& tasks, int n) {
    int freq[26] = {0}, maxF = 0, maxCnt = 0;
    for (char c : tasks) maxF = max(maxF, ++freq[c - 'A']);
    for (int f : freq) if (f == maxF) maxCnt++;
    int framed = (maxF - 1) * (n + 1) + maxCnt;
    return max((int)tasks.size(), framed);
}`,
    },
    {
      id: 'reorganize-string-heap',
      title: 'Reorganize String (No Equal Adjacent)',
      lcNumber: 767,
      gfgUrl: 'https://www.geeksforgeeks.org/problems/reorganize-string/1',
      leetcodeUrl: 'https://leetcode.com/problems/reorganize-string/',
      difficulty: 'Medium',
      pattern: 'Max-Heap Hold-Previous',
      logicSlug: 'greedy-scheduling',
      summary: 'Always pick the most frequent ready character, holding the just-placed character aside for 1 turn.',
      problemStatement: 'Rearrange string s so no two adjacent characters are identical, or return "" if impossible.',
      exampleInput: 's = "aab"',
      exampleOutput: '"aba"',
      hints: ['If any character appears more than (n + 1) / 2 times, no valid arrangement exists!'],
      approaches: [
        {
          name: 'Max-Heap + 1-Turn Hold',
          tag: 'Optimal',
          time: 'O(n log 26) = O(n)',
          space: 'O(1) extra',
          explanation: 'Never places identical letters side by side.',
        },
      ],
      keyTakeaway: 'Check maxFreq <= (n + 1) / 2 upfront before scheduling.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1) extra',
      codeCpp: `string reorganizeString(string s) {
    int freq[26] = {0}, n = s.size();
    for (char c : s) {
        if (++freq[c - 'a'] > (n + 1) / 2) return "";
    }
    priority_queue<pair<int, char>> pq;
    for (int i = 0; i < 26; i++) {
        if (freq[i] > 0) pq.push({freq[i], char('a' + i)});
    }
    string res;
    pair<int, char> prev = {0, '#'};
    while (!pq.empty()) {
        auto cur = pq.top(); pq.pop();
        res.push_back(cur.second);
        cur.first--;
        if (prev.first > 0) pq.push(prev);
        prev = cur;
    }
    return res;
}`,
    },
  ],
};
