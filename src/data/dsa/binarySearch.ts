import type { DsaTopic } from './types';

export const binarySearchTopic: DsaTopic = {
  slug: 'binary-search',
  name: 'Binary Search',
  shortName: 'Binary Search',
  phase: 3,
  phaseLabel: 'Phase 3 · Trees & Binary Search',
  days: '3 Days',
  targetProblems: 17,
  order: 12,
  summary:
    'Overflow-safe midpoint math, First-True & Last-True templates, Lower/Upper Bound, rotated sorted arrays (with & without duplicates), single-element parity, peak finding, Binary Search on Answer (Koko, Shipping, Aggressive Cows, Book Allocation, Split Array), 2D matrix flattening, and O(log min(n,m)) Median of Two Sorted Arrays.',
  heroTagline: 'Whenever the answer forms [F, F, F, T, T, T], binary search the boundary.',
  workedExample: {
    title: 'Binary Search on Answer — Guessing Koko\'s Minimum Speed',
    analogy:
      'Imagine testing shower temperatures from cold to hot until it feels warm enough. Instead of trying speed 1, 2, 3, 4… one by one, test the middle speed: if she finishes in time, try slower; if too slow, try faster!',
    input: 'piles = [3, 6, 7, 11], h = 8 hours',
    steps: [
      'Speed range is [1..11]. Try mid = 6: hours = 1+1+2+2 = 6 ≤ 8 → WORKS! Try slower (hi = 6).',
      'Try mid = 3: hours = 1+2+3+4 = 10 > 8 → TOO SLOW! Try faster (lo = 4).',
      'Try mid = 4: hours = 1+2+2+3 = 8 ≤ 8 → WORKS! Converges to lo = hi = 4.',
    ],
    output: '4 bananas / hour',
    whyItClicks:
      'Even without a sorted input array, ANY monotonic yes/no check ok(mid) unlocks O(log range) speed.',
  },
  prerequisites: ['Arrays', 'Sorting Basics'],
  coreIdeas: [
    'Overflow-safe mid = lo + (hi − lo) / 2',
    'Lower bound (>= x) vs Upper bound (> x) & zero-infinite-loop rounding',
    'Rotated sorted arrays: one half is ALWAYS sorted',
    'Parity trick for Single Element & uphill climb for Peak Element',
    'Binary Search on Answer: Minimize Max & Maximize Min',
    'Partition cut binary search for Median of Two Sorted Arrays',
  ],
  conceptMap: {
    overview:
      'Master the two bug-free boundary templates first, then handle broken/rotated arrays, then binary search directly over answer ranges and partition cuts.',
    nodes: [
      {
        id: 'bs-b',
        step: 1,
        label: 'Bounds & Templates',
        layer: 'Foundation',
        role: 'First-True, Last-True, Lower Bound (>= x), Upper Bound (> x), ranges.',
        tags: ['lo < hi', 'Safe Mid'],
        logicSlug: 'bs-bounds',
        x: 18,
        y: 26,
      },
      {
        id: 'bs-rot',
        step: 2,
        label: 'Rotated & Peaks',
        layer: 'Pattern',
        role: 'Rotated search (I & II), min pivot, single element parity, peaks.',
        tags: ['Sorted Half', 'Parity'],
        logicSlug: 'bs-rotated-and-peaks',
        x: 52,
        y: 20,
      },
      {
        id: 'bs-ans',
        step: 3,
        label: 'BS on Answer',
        layer: 'Technique',
        role: 'Koko, Ship Packages, Aggressive Cows, Book Allocation, Split Array.',
        tags: ['Min-Max', 'ok(mid)'],
        logicSlug: 'binary-search-answer',
        x: 34,
        y: 74,
      },
      {
        id: 'bs-mat',
        step: 4,
        label: 'Matrix & Partition Cut',
        layer: 'Application',
        role: 'Flattened 2D matrix search & Median of Two Sorted Arrays.',
        tags: ['2D→1D', 'Cut'],
        logicSlug: 'bs-matrix-and-partition',
        x: 74,
        y: 72,
      },
    ],
    edges: [
      { from: 'bs-b', to: 'bs-rot', label: 'eliminate half' },
      { from: 'bs-b', to: 'bs-ans', label: 'first / last T' },
      { from: 'bs-ans', to: 'bs-mat', label: 'search partition' },
    ],
  },
  logics: [
    {
      slug: 'bs-bounds',
      title: 'Lower/Upper Bound & Boundary Templates',
      subtitle: 'Zero Infinite Loops, Zero Off-By-One Bugs',
      summary:
        'Memorize just two templates — First True (round mid DOWN) and Last True (round mid UP) — and solve every boundary, occurrence, and range query effortlessly.',
      intuition:
        'Classic binary search only checks equality. Lower Bound finds the very first index where a[i] >= target; Upper Bound finds the first index where a[i] > target. Their difference is the exact count of target!',
      whenToUse: [
        'Exact lookup in a sorted array',
        'First/last occurrence or total count of target (upper − lower)',
        'Finding insertion index in sorted order',
      ],
      keyInvariants: [
        'First True (hi = mid): use floor mid = lo + (hi - lo) / 2.',
        'Last True (lo = mid): use ceil mid = lo + (hi - lo + 1) / 2!',
      ],
      pitfalls: [
        'Writing mid = (lo + hi) / 2 overflows 32-bit int when lo + hi > 2³¹ − 1.',
        'Using floor mid alongside lo = mid hangs forever when hi == lo + 1!',
      ],
      timeComplexity: 'O(log n)',
      spaceComplexity: 'O(1)',
      templateTitle: 'Lower Bound & Upper Bound (C++)',
      templateCpp: `// First index with a[i] >= target (returns n if none):
int lowerBound(const vector<int>& a, int target) {
    int lo = 0, hi = (int)a.size();
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] >= target) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}
// In STL: lower_bound(a.begin(), a.end(), x) - a.begin()
//         upper_bound(a.begin(), a.end(), x) - a.begin()`,
      flowOverview: 'Watch [lo, hi] pinch down on the exact first index >= 5 in [1, 3, 5, 5, 8].',
      arrayTrace: {
        title: 'Lower Bound for target = 5 on [1, 3, 5, 5, 8]',
        subtitle: 'Find the very first index where a[mid] >= 5',
        frames: [
          { label: 'lo=0, hi=5', values: [1, 3, 5, 5, 8], pointers: { lo: 0, m: 2 }, highlight: [2], note: 'a[2]=5 >= 5 → keep mid, set hi = 2.', stateChips: ['hi → 2'] },
          { label: 'lo=0, hi=2', values: [1, 3, 5, 5, 8], pointers: { lo: 0, m: 1 }, swapped: [1], note: 'a[1]=3 < 5 → discard left, set lo = 2.', stateChips: ['lo → 2'] },
          { label: 'Done', values: [1, 3, 5, 5, 8], pointers: { lo: 2 }, highlight: [2], note: 'lo == hi == 2 → first 5 sits at index 2!', stateChips: ['return 2'] },
        ],
      },
      flowSteps: [
        { step: 1, title: 'Set hi = n', state: 'handles > max', input: 'array size n', output: 'range [0..n]', detail: 'If target beats every element, returns n cleanly.', complexity: 'O(1)', intensity: 35 },
        { step: 2, title: 'Pinch Boundary', state: 'lo < hi', input: 'a[mid] >= x', output: 'first match', detail: 'Halves search space every turn until lo == hi.', complexity: 'O(log n)', intensity: 90 },
      ],
    },
    {
      slug: 'bs-rotated-and-peaks',
      title: 'Rotated Arrays, Parity & Peak Finding',
      subtitle: 'Halve Search Space Even Without Global Sorting',
      summary:
        'Binary search only needs a rule telling you which half CANNOT contain the answer — which works on rotated arrays, paired duplicates, and unsorted peak hills!',
      intuition:
        'In a rotated sorted array, cutting at mid leaves at least ONE side completely sorted. Check if target lies inside that sorted side — if yes go there, else discard it!',
      whenToUse: [
        'Searching or finding the minimum in a rotated sorted array',
        'Single element in a sorted array of pairs (even/odd index parity)',
        'Finding any local peak (climb whichever neighbor is higher!)',
      ],
      keyInvariants: [
        'Rotated with duplicates: when a[lo] == a[mid] == a[hi], shrink lo++ and hi-- (worst-case O(n)).',
        'Single element: before the single element, pairs start at EVEN indices (pair: (0,1), (2,3)); after it, they shift to ODD indices!',
      ],
      pitfalls: [
        'Using <= vs < incorrectly when checking if the left half is sorted (a[lo] <= a[mid]).',
        'Reading a[mid - 1] or a[mid + 1] without handling edge indices 0 and n − 1.',
      ],
      timeComplexity: 'O(log n) (O(n) worst w/ dupes)',
      spaceComplexity: 'O(1)',
      templateTitle: 'Single Element Parity Check (mid ^ 1)',
      templateCpp: `int singleNonDuplicate(const vector<int>& a) {
    int lo = 0, hi = (int)a.size() - 1;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (mid % 2 == 1) mid--; // snap to even index
        if (a[mid] == a[mid + 1]) lo = mid + 2; // pair intact → single is right
        else hi = mid;                          // broken → single is left/here
    }
    return a[lo];
}`,
      flowOverview: 'Watch which half stays sorted on [4, 5, 6, 7, 0, 1, 2].',
      flowSteps: [
        { step: 1, title: 'Find Sorted Half', state: 'a[lo] <= a[mid]', input: 'mid', output: 'sorted range', detail: 'One side of the rotation pivot is always cleanly sorted.', complexity: 'O(1)', intensity: 45 },
        { step: 2, title: 'Discard Wrong Half', state: 'target in range?', input: 'bounds check', output: 'half removed', detail: 'O(log n) guaranteed for distinct values.', complexity: 'O(log n)', intensity: 92 },
      ],
    },
    {
      slug: 'binary-search-answer',
      title: 'Binary Search on Answer',
      subtitle: 'Minimize Maximum · Maximize Minimum',
      summary:
        'Search the range [lo, hi] of possible answers directly whenever a greedy yes/no check ok(mid) flips strictly once between false and true.',
      intuition:
        'If ship capacity 15 finishes within D days, then capacities 16, 17, 18… ALL succeed too! That creates [F, F, F, T, T, T] over the answer space — binary search for the exact edge!',
      whenToUse: [
        'Minimize maximum: Koko Bananas, Ship Packages, Allocate Pages, Split Array Largest Sum',
        'Maximize minimum: Aggressive Cows (Last-True rounding UP!)',
        'Integer math: floor(sqrt(x)), nth root',
      ],
      keyInvariants: [
        'Minimize maximum → First True: while (lo < hi), floor mid, if ok(mid) hi = mid else lo = mid + 1.',
        'Maximize minimum → Last True: while (lo < hi), ceil mid, if ok(mid) lo = mid else hi = mid - 1.',
      ],
      pitfalls: [
        'Setting lo = 0 instead of max(weights) for Ship Packages / Book Allocation (one item cannot be split!).',
        'Forgetting long long for hi = sum(arr) or mid * mid in sqrt(x).',
      ],
      timeComplexity: 'O(n log(range))',
      spaceComplexity: 'O(1)',
      templateTitle: 'Both BS-on-Answer Shapes Side by Side',
      templateCpp: `// Shape A: Minimize answer (First True: F, F, T, T)
while (lo < hi) {
    long long mid = lo + (hi - lo) / 2;
    if (ok(mid)) hi = mid;
    else lo = mid + 1;
}

// Shape B: Maximize answer (Last True: T, T, F, F)
while (lo < hi) {
    long long mid = lo + (hi - lo + 1) / 2; // round UP!
    if (ok(mid)) lo = mid;
    else hi = mid - 1;
}`,
      flowOverview: 'Test feasibility at mid and tighten bounds onto the exact optimal threshold.',
      flowSteps: [
        { step: 1, title: 'Set Tight [lo, hi]', state: 'monotonic ok()', input: 'constraints', output: 'valid bounds', detail: 'Include every feasible answer inside [lo, hi].', complexity: 'O(1)', intensity: 35 },
        { step: 2, title: 'Greedy Check', state: 'O(n) scan', input: 'guess mid', output: 'true / false', detail: 'Usually a simple left-to-right greedy packing loop.', complexity: 'O(n log R)', intensity: 92 },
      ],
    },
    {
      slug: 'bs-matrix-and-partition',
      title: '2D Matrix & Median Partition Cut',
      subtitle: 'Flatten Grids · Cut Two Sorted Arrays in O(log min(n,m))',
      summary:
        'Map a strictly sorted R×C matrix index directly via (mid / C, mid % C), and binary search the split index i in the smaller array to find the median of two sorted arrays in logarithmic time.',
      intuition:
        'For Median of Two Sorted Arrays, you do NOT need to merge them! Simply pick how many elements come from the left of array A; the rest of the left half MUST come from array B. Slide the cut until maxLeft <= minRight across BOTH arrays!',
      whenToUse: [
        'Strictly sorted 2D matrix (every row start > previous row end)',
        'Median / Kth Element of Two Sorted Arrays',
      ],
      keyInvariants: [
        'Always binary search the SMALLER array so j = half − i never goes out of bounds.',
        'Use INT_MIN / INT_MAX sentinels whenever a cut sits at edge 0 or length n/m.',
      ],
      pitfalls: [
        'Searching the larger array lets j = half − i become negative.',
        'Forgetting even-length median divides by 2.0 (floating point).',
      ],
      timeComplexity: 'O(log(R·C)) / O(log min(n, m))',
      spaceComplexity: 'O(1)',
      templateTitle: 'Safe Median Partition Cut Bounds',
      templateCpp: `int l1 = (i == 0) ? INT_MIN : a[i - 1];
int r1 = (i == n) ? INT_MAX : a[i];
int l2 = (j == 0) ? INT_MIN : b[j - 1];
int r2 = (j == m) ? INT_MAX : b[j];
if (l1 <= r2 && l2 <= r1) {
    // exact partition found!
}`,
      flowOverview: 'Adjust cut i until cross-array borders satisfy l1 <= r2 && l2 <= r1.',
      flowSteps: [
        { step: 1, title: 'Ensure n <= m', state: 'swap if needed', input: 'a, b', output: 'shorter first', detail: 'Guarantees j stays inside [0..m].', complexity: 'O(1)', intensity: 35 },
        { step: 2, title: 'Slide Cut i', state: 'l1 > r2 → hi=i−1', input: 'i, j=half−i', output: 'valid split', detail: 'Exact median computed straight from max(l1,l2) & min(r1,r2).', complexity: 'O(log min)', intensity: 94 },
      ],
    },
  ],
  questions: [
    // ── 1. bs-bounds ────────────────────────────────────────────
    {
      id: 'classic-binary-search',
      title: 'Binary Search (Classic Target Lookup)',
      lcNumber: 704,
      leetcodeUrl: 'https://leetcode.com/problems/binary-search/',
      difficulty: 'Easy',
      pattern: 'Classic Halving',
      logicSlug: 'bs-bounds',
      summary: 'Search a sorted array for target using overflow-safe mid = lo + (hi − lo) / 2.',
      problemStatement: 'Given an ascending array nums and target, return target\'s index or −1 if absent in O(log n).',
      exampleInput: 'nums = [-1, 0, 3, 5, 9, 12], target = 9',
      exampleOutput: '4',
      hints: ['Use while (lo <= hi) when returning on exact equality.'],
      approaches: [
        { name: 'Iterative Binary Search', tag: 'Optimal', time: 'O(log n)', space: 'O(1)', explanation: 'Halves active interval every step.' },
      ],
      keyTakeaway: 'Always compute mid = lo + (hi - lo) / 2 to avoid signed integer overflow.',
      timeComplexity: 'O(log n)',
      spaceComplexity: 'O(1)',
      codeCpp: `int search(vector<int>& nums, int target) {
    int lo = 0, hi = (int)nums.size() - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (nums[mid] == target) return mid;
        if (nums[mid] < target) lo = mid + 1;
        else hi = mid - 1;
    }
    return -1;
}`,
    },
    {
      id: 'implement-lower-bound',
      title: 'Implement Lower Bound (First >= Target)',
      gfgUrl: 'https://www.geeksforgeeks.org/problems/implement-lower-bound/1',
      difficulty: 'Easy',
      pattern: 'First-True Template',
      logicSlug: 'bs-bounds',
      summary: 'Return the smallest index where arr[i] >= target (or arr.size() if all elements are smaller).',
      problemStatement: 'Find the lower bound index for target in a sorted array.',
      exampleInput: 'arr = [2, 3, 7, 10, 11], target = 9',
      exampleOutput: '3 (arr[3] = 10)',
      hints: ['Set hi = arr.size(), NOT n − 1!'],
      approaches: [
        { name: 'First-True Binary Search', tag: 'Optimal', time: 'O(log n)', space: 'O(1)', explanation: 'Exact behavior of std::lower_bound.' },
      ],
      keyTakeaway: 'Matches C++ STL lower_bound(a.begin(), a.end(), x) - a.begin().',
      timeComplexity: 'O(log n)',
      spaceComplexity: 'O(1)',
      codeCpp: `int lowerBound(vector<int>& arr, int target) {
    int lo = 0, hi = (int)arr.size();
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (arr[mid] >= target) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}`,
    },
    {
      id: 'implement-upper-bound',
      title: 'Implement Upper Bound (First > Target)',
      gfgUrl: 'https://www.geeksforgeeks.org/problems/implement-upper-bound/1',
      difficulty: 'Easy',
      pattern: 'First-True Template',
      logicSlug: 'bs-bounds',
      summary: 'Same as Lower Bound, swapping >= for strict > to find the first element strictly larger than target.',
      problemStatement: 'Find the upper bound index for target in a sorted array.',
      exampleInput: 'arr = [2, 3, 7, 10, 10, 11], target = 10',
      exampleOutput: '5 (arr[5] = 11)',
      hints: ['Count of target = upperBound(target) − lowerBound(target).'],
      approaches: [
        { name: 'First-True (> target)', tag: 'Optimal', time: 'O(log n)', space: 'O(1)', explanation: 'One-character change from Lower Bound.' },
      ],
      keyTakeaway: 'Frequency of any value in a sorted array is simply upperBound − lowerBound in O(log n)!',
      timeComplexity: 'O(log n)',
      spaceComplexity: 'O(1)',
      codeCpp: `int upperBound(vector<int>& arr, int target) {
    int lo = 0, hi = (int)arr.size();
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (arr[mid] > target) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}`,
    },
    {
      id: 'first-last-occurrence-bs',
      title: 'First and Last Occurrences in Sorted Array',
      lcNumber: 34,
      gfgUrl: 'https://www.geeksforgeeks.org/problems/first-and-last-occurrences-of-x3116/1',
      leetcodeUrl: 'https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/',
      difficulty: 'Medium',
      pattern: 'Lower & Upper Bound',
      logicSlug: 'bs-bounds',
      summary: 'First index is lowerBound(x); last index is upperBound(x) − 1 (return {-1, -1} if missing).',
      problemStatement: 'Find the starting and ending positions of target x in a sorted array with duplicates.',
      exampleInput: 'nums = [5, 7, 7, 8, 8, 10], target = 8',
      exampleOutput: '[3, 4]',
      hints: ['Guard missing target: if (first == n || nums[first] != target) return {-1, -1};'],
      approaches: [
        { name: 'Lower + Upper Bound', tag: 'Optimal', time: 'O(log n)', space: 'O(1)', explanation: 'Zero duplicate custom loops needed.' },
      ],
      keyTakeaway: 'Reusing lowerBound and upperBound eliminates off-by-one bugs completely.',
      timeComplexity: 'O(log n)',
      spaceComplexity: 'O(1)',
      codeCpp: `vector<int> searchRange(vector<int>& nums, int target) {
    int first = lower_bound(nums.begin(), nums.end(), target) - nums.begin();
    if (first == (int)nums.size() || nums[first] != target) return {-1, -1};
    int last = (upper_bound(nums.begin(), nums.end(), target) - nums.begin()) - 1;
    return {first, last};
}`,
    },

    // ── 2. bs-rotated-and-peaks ─────────────────────────────────
    {
      id: 'search-rotated-array-i',
      title: 'Search in Rotated Sorted Array',
      lcNumber: 33,
      gfgUrl: 'https://www.geeksforgeeks.org/problems/search-in-a-rotated-sorted-array4618/1',
      leetcodeUrl: 'https://leetcode.com/problems/search-in-rotated-sorted-array/',
      difficulty: 'Medium',
      pattern: 'Sorted-Half Elimination',
      logicSlug: 'bs-rotated-and-peaks',
      summary: 'Identify which side of mid is sorted, check if target lies inside it, and drop the other half.',
      problemStatement: 'Find the index of target inside a rotated sorted array with distinct elements, or −1.',
      exampleInput: 'nums = [4, 5, 6, 7, 0, 1, 2], target = 0',
      exampleOutput: '4',
      hints: ['If nums[lo] <= nums[mid], left half [lo..mid] is sorted!'],
      approaches: [
        { name: 'Single-Pass Rotated BS', tag: 'Optimal', time: 'O(log n)', space: 'O(1)', explanation: 'No need to locate the pivot in a separate pass.' },
      ],
      keyTakeaway: 'At least one half around mid is guaranteed sorted in every rotated array.',
      timeComplexity: 'O(log n)',
      spaceComplexity: 'O(1)',
      codeCpp: `int searchRotated(vector<int>& a, int target) {
    int lo = 0, hi = (int)a.size() - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] == target) return mid;
        if (a[lo] <= a[mid]) {
            if (a[lo] <= target && target < a[mid]) hi = mid - 1;
            else lo = mid + 1;
        } else {
            if (a[mid] < target && target <= a[hi]) lo = mid + 1;
            else hi = mid - 1;
        }
    }
    return -1;
}`,
    },
    {
      id: 'search-rotated-array-ii',
      title: 'Search in Rotated Sorted Array II (Duplicates)',
      lcNumber: 81,
      leetcodeUrl: 'https://leetcode.com/problems/search-in-rotated-sorted-array-ii/',
      difficulty: 'Medium',
      pattern: 'Shrink Ambiguous Ends',
      logicSlug: 'bs-rotated-and-peaks',
      summary: 'Same as Rotated I, adding one line: if a[lo] == a[mid] == a[hi], shrink lo++ and hi--.',
      problemStatement: 'Return true if target exists in a rotated sorted array that may contain duplicate values.',
      exampleInput: 'nums = [2, 5, 6, 0, 0, 1, 2], target = 0',
      exampleOutput: 'true',
      hints: ['When both ends equal mid, you cannot tell which half is sorted — trim one from each end safely.'],
      approaches: [
        { name: 'Rotated BS + End Trim', tag: 'Optimal', time: 'O(log n) avg / O(n) worst', space: 'O(1)', explanation: 'Worst case happens when nearly all elements are equal.' },
      ],
      keyTakeaway: 'Duplicates break uniqueness of the sorted-half test, requiring lo++, hi-- when all three match.',
      timeComplexity: 'O(log n) avg / O(n) worst',
      spaceComplexity: 'O(1)',
      codeCpp: `bool searchDup(vector<int>& a, int target) {
    int lo = 0, hi = (int)a.size() - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] == target) return true;
        if (a[lo] == a[mid] && a[mid] == a[hi]) { lo++; hi--; continue; }
        if (a[lo] <= a[mid]) {
            if (a[lo] <= target && target < a[mid]) hi = mid - 1;
            else lo = mid + 1;
        } else {
            if (a[mid] < target && target <= a[hi]) lo = mid + 1;
            else hi = mid - 1;
        }
    }
    return false;
}`,
    },
    {
      id: 'find-min-rotated-array',
      title: 'Find Minimum in Rotated Sorted Array',
      lcNumber: 153,
      gfgUrl: 'https://www.geeksforgeeks.org/problems/minimum-element-in-a-sorted-and-rotated-array3611/1',
      leetcodeUrl: 'https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/',
      difficulty: 'Medium',
      pattern: 'Compare With Right End',
      logicSlug: 'bs-rotated-and-peaks',
      summary: 'Compare a[mid] against a[hi]: if a[mid] > a[hi], the drop (minimum) lies strictly right.',
      problemStatement: 'Find the minimum element in a rotated sorted array with unique elements in O(log n).',
      exampleInput: 'nums = [3, 4, 5, 1, 2]',
      exampleOutput: '1',
      hints: ['Always compare against a[hi] (NOT a[lo]) so unrotated arrays converge cleanly to index 0!'],
      approaches: [
        { name: 'Right-End Pivot BS', tag: 'Optimal', time: 'O(log n)', space: 'O(1)', explanation: 'Zero special case needed when array is not rotated.' },
      ],
      keyTakeaway: 'Comparing against a[hi] handles sorted-0-rotation and rotated inputs identically.',
      timeComplexity: 'O(log n)',
      spaceComplexity: 'O(1)',
      codeCpp: `int findMin(vector<int>& a) {
    int lo = 0, hi = (int)a.size() - 1;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] > a[hi]) lo = mid + 1;
        else hi = mid;
    }
    return a[lo];
}`,
    },
    {
      id: 'single-element-sorted-bs',
      title: 'Single Element in a Sorted Array',
      lcNumber: 540,
      gfgUrl: 'https://www.geeksforgeeks.org/problems/element-appearing-once2552/1',
      leetcodeUrl: 'https://leetcode.com/problems/single-element-in-a-sorted-array/',
      difficulty: 'Medium',
      pattern: 'Even/Odd Index Parity',
      logicSlug: 'bs-rotated-and-peaks',
      summary: 'Snap mid to an even index: if a[mid] == a[mid + 1], pairs are intact so search right; else search left.',
      problemStatement: 'Every element appears exactly twice except one element appearing once in a sorted array. Find it in O(log n) and O(1).',
      exampleInput: 'nums = [1, 1, 2, 3, 3, 4, 4, 8, 8]',
      exampleOutput: '2',
      hints: ['Before the unique number, pairs occupy (even, odd); after it, pairs shift to (odd, even).'],
      approaches: [
        { name: 'Parity Binary Search', tag: 'Optimal', time: 'O(log n)', space: 'O(1)', explanation: 'Beats XOR O(n) by exploiting sorted grouping.' },
      ],
      keyTakeaway: 'Snapping mid even (if mid % 2 == 1 mid--) turns 4 tricky branches into 2 lines.',
      timeComplexity: 'O(log n)',
      spaceComplexity: 'O(1)',
      codeCpp: `int singleNonDuplicate(vector<int>& nums) {
    int lo = 0, hi = (int)nums.size() - 1;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (mid % 2 == 1) mid--;
        if (nums[mid] == nums[mid + 1]) lo = mid + 2;
        else hi = mid;
    }
    return nums[lo];
}`,
    },
    {
      id: 'find-peak-element-bs',
      title: 'Find Peak Element (Climb Higher Slope)',
      lcNumber: 162,
      gfgUrl: 'https://www.geeksforgeeks.org/problems/peak-element/1',
      difficulty: 'Medium',
      pattern: 'Slope Binary Search',
      logicSlug: 'bs-rotated-and-peaks',
      summary: 'If a[mid] < a[mid + 1], a peak is guaranteed to the right; otherwise a peak exists at mid or left.',
      problemStatement: 'Find the index of any element strictly/greater than its immediate neighbors in O(log n) time.',
      exampleInput: 'nums = [1, 2, 1, 3, 5, 6, 4]',
      exampleOutput: '5 (or 1)',
      hints: ['Walk uphill toward whichever side rises — since ends drop to −∞, climbing always reaches a peak!'],
      approaches: [
        { name: 'Slope Halving', tag: 'Optimal', time: 'O(log n)', space: 'O(1)', explanation: 'Works even on completely unsorted arrays!' },
      ],
      keyTakeaway: 'You do not need global sorted order to binary search — local slope guarantees a valid peak.',
      timeComplexity: 'O(log n)',
      spaceComplexity: 'O(1)',
      codeCpp: `int findPeakElement(vector<int>& nums) {
    int lo = 0, hi = (int)nums.size() - 1;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (nums[mid] < nums[mid + 1]) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}`,
    },

    // ── 3. binary-search-answer ─────────────────────────────────
    {
      id: 'floor-sqrt-bs',
      title: 'Square Root (Integer Floor)',
      lcNumber: 69,
      gfgUrl: 'https://www.geeksforgeeks.org/problems/square-root/1',
      difficulty: 'Easy',
      pattern: 'Last-True BS on Answer',
      logicSlug: 'binary-search-answer',
      summary: 'Find the largest integer m with m * m <= x using long long or division check m <= x / m.',
      problemStatement: 'Compute floor(sqrt(x)) without calling floating-point sqrt().',
      exampleInput: 'x = 8',
      exampleOutput: '2',
      hints: ['Use mid <= x / mid (or long long mid) so mid * mid never overflows!'],
      approaches: [
        { name: 'Last-True Binary Search', tag: 'Optimal', time: 'O(log x)', space: 'O(1)', explanation: 'Exact integer precision with zero rounding drift.' },
      ],
      keyTakeaway: 'Last-True binary search rounds mid UP: lo + (hi - lo + 1) / 2.',
      timeComplexity: 'O(log x)',
      spaceComplexity: 'O(1)',
      codeCpp: `int mySqrt(int x) {
    if (x < 2) return x;
    long long lo = 1, hi = x / 2;
    while (lo < hi) {
        long long mid = lo + (hi - lo + 1) / 2;
        if (mid * mid <= x) lo = mid;
        else hi = mid - 1;
    }
    return (int)lo;
}`,
    },
    {
      id: 'koko-eating-bananas',
      title: 'Koko Eating Bananas',
      lcNumber: 875,
      gfgUrl: 'https://www.geeksforgeeks.org/problems/koko-eating-bananas/1',
      leetcodeUrl: 'https://leetcode.com/problems/koko-eating-bananas/',
      difficulty: 'Medium',
      pattern: 'BS on Answer (First True)',
      logicSlug: 'binary-search-answer',
      summary: 'Binary search minimum eating speed k in [1..max(piles)] where total ceil(pile / k) <= h.',
      problemStatement: 'Return the minimum integer speed k so Koko finishes all banana piles within h hours.',
      exampleInput: 'piles = [3, 6, 7, 11], h = 8',
      exampleOutput: '4',
      hints: ['Ceiling division in integer math is (p + k - 1) / k.'],
      approaches: [
        { name: 'Binary Search on Speed', tag: 'Optimal', time: 'O(n log M)', space: 'O(1)', explanation: 'Hours decrease monotonically as speed grows.' },
      ],
      keyTakeaway: 'Turn "minimize speed" into "can Koko finish at speed mid?".',
      timeComplexity: 'O(n log M)',
      spaceComplexity: 'O(1)',
      codeCpp: `int minEatingSpeed(vector<int>& piles, int h) {
    int lo = 1, hi = *max_element(piles.begin(), piles.end());
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        long long hours = 0;
        for (int p : piles) hours += (p + mid - 1) / mid;
        if (hours <= h) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}`,
    },
    {
      id: 'capacity-ship-packages',
      title: 'Capacity To Ship Packages Within D Days',
      lcNumber: 1011,
      gfgUrl: 'https://www.geeksforgeeks.org/problems/capacity-to-ship-packages-within-d-days/1',
      leetcodeUrl: 'https://leetcode.com/problems/capacity-to-ship-packages-within-d-days/',
      difficulty: 'Medium',
      pattern: 'BS on Answer (Min Capacity)',
      logicSlug: 'binary-search-answer',
      summary: 'Search capacity in [max(weights), sum(weights)] and greedily count days needed to ship in order.',
      problemStatement: 'Packages must ship in order. Find the smallest ship weight capacity to ship everything within D days.',
      exampleInput: 'weights = [1,2,3,4,5,6,7,8,9,10], days = 5',
      exampleOutput: '15',
      hints: ['Lower bound MUST be max(weights) because a single package cannot be split!'],
      approaches: [
        { name: 'First-True BS + Greedy Load', tag: 'Optimal', time: 'O(n log S)', space: 'O(1)', explanation: 'Pack as much as fits per day and start a new day when full.' },
      ],
      keyTakeaway: 'Same exact template solves Allocate Minimum Pages and Split Array Largest Sum!',
      timeComplexity: 'O(n log S)',
      spaceComplexity: 'O(1)',
      codeCpp: `int shipWithinDays(vector<int>& w, int days) {
    long long lo = *max_element(w.begin(), w.end());
    long long hi = accumulate(w.begin(), w.end(), 0LL);
    while (lo < hi) {
        long long mid = lo + (hi - lo) / 2;
        int need = 1;
        long long load = 0;
        for (int x : w) {
            if (load + x > mid) { need++; load = x; }
            else load += x;
        }
        if (need <= days) hi = mid;
        else lo = mid + 1;
    }
    return (int)lo;
}`,
    },
    {
      id: 'aggressive-cows',
      title: 'Aggressive Cows (Maximize Minimum Distance)',
      gfgUrl: 'https://www.geeksforgeeks.org/problems/aggressive-cows/1',
      difficulty: 'Hard',
      pattern: 'BS on Answer (Last True)',
      logicSlug: 'binary-search-answer',
      summary: 'Sort stalls, then binary search the LARGEST distance d where k cows can be placed greedily.',
      problemStatement: 'Place k cows into given stall coordinates so the minimum distance between any two cows is as large as possible.',
      exampleInput: 'stalls = [1, 2, 4, 8, 9], k = 3',
      exampleOutput: '3 (at 1, 4, 8 or 1, 4, 9)',
      hints: ['Sort stalls first!', 'Shape is [T, T, F, F] → round mid UP: lo + (hi - lo + 1) / 2.'],
      approaches: [
        { name: 'Sort + Last-True BS', tag: 'Optimal', time: 'O(n log n + n log D)', space: 'O(1)', explanation: 'Always place the first cow at stalls[0] and each next cow at the earliest stall >= last + d.' },
      ],
      keyTakeaway: 'Maximize-minimum problems always flip the template to Last True (ceil mid).',
      timeComplexity: 'O(n log(n + D))',
      spaceComplexity: 'O(1)',
      codeCpp: `int aggressiveCows(vector<int>& stalls, int k) {
    sort(stalls.begin(), stalls.end());
    int lo = 1, hi = stalls.back() - stalls.front();
    auto canPlace = [&](int dist) {
        int placed = 1, last = stalls[0];
        for (size_t i = 1; i < stalls.size(); i++) {
            if (stalls[i] - last >= dist) {
                last = stalls[i];
                if (++placed >= k) return true;
            }
        }
        return false;
    };
    while (lo < hi) {
        int mid = lo + (hi - lo + 1) / 2;
        if (canPlace(mid)) lo = mid;
        else hi = mid - 1;
    }
    return lo;
}`,
    },
    {
      id: 'allocate-minimum-pages',
      title: 'Allocate Minimum Number of Pages',
      gfgUrl: 'https://www.geeksforgeeks.org/problems/allocate-minimum-number-of-pages0938/1',
      difficulty: 'Hard',
      pattern: 'BS on Answer (Min Max)',
      logicSlug: 'binary-search-answer',
      summary: 'Return −1 if students > books; else binary search the smallest max-pages budget in [max(a), sum(a)].',
      problemStatement: 'Assign contiguous books to k students so every student gets at least 1 book and the maximum pages given to any student is minimized.',
      exampleInput: 'arr = [12, 34, 67, 90], k = 2',
      exampleOutput: '113 ([12,34,67] and [90])',
      hints: ['If k > arr.size(), allocation is impossible → return −1!'],
      approaches: [
        { name: 'First-True BS on Max Pages', tag: 'Optimal', time: 'O(n log S)', space: 'O(1)', explanation: 'Greedy count of students needed for limit mid.' },
      ],
      keyTakeaway: 'Book Allocation, Painter Partition, and Split Array Largest Sum are literally the exact same problem!',
      timeComplexity: 'O(n log S)',
      spaceComplexity: 'O(1)',
      codeCpp: `int findPages(vector<int>& arr, int k) {
    if (k > (int)arr.size()) return -1;
    long long lo = *max_element(arr.begin(), arr.end());
    long long hi = accumulate(arr.begin(), arr.end(), 0LL);
    while (lo < hi) {
        long long mid = lo + (hi - lo) / 2;
        int students = 1;
        long long sum = 0;
        for (int p : arr) {
            if (sum + p > mid) { students++; sum = p; }
            else sum += p;
        }
        if (students <= k) hi = mid;
        else lo = mid + 1;
    }
    return (int)lo;
}`,
    },
    {
      id: 'split-array-largest-sum',
      title: 'Split Array Largest Sum',
      lcNumber: 410,
      gfgUrl: 'https://www.geeksforgeeks.org/problems/split-array-largest-sum--141634/1',
      leetcodeUrl: 'https://leetcode.com/problems/split-array-largest-sum/',
      difficulty: 'Hard',
      pattern: 'BS on Answer (Min Max)',
      logicSlug: 'binary-search-answer',
      summary: 'Split nums into k non-empty contiguous subarrays minimizing the largest subarray sum.',
      problemStatement: 'Given non-negative integers nums and integer k, split nums into k contiguous subarrays to minimize the maximum sum.',
      exampleInput: 'nums = [7, 2, 5, 10, 8], k = 2',
      exampleOutput: '18 ([7,2,5] and [10,8])',
      hints: ['Notice it is character-for-character identical to Allocate Minimum Pages!'],
      approaches: [
        { name: 'Binary Search on Max Sum', tag: 'Optimal', time: 'O(n log S)', space: 'O(1)', explanation: 'Range [max(nums), sum(nums)] converges to the exact minimum cap.' },
      ],
      keyTakeaway: 'Once you recognize "minimize the maximum group sum", you instantly have an O(n log S) optimal solution.',
      timeComplexity: 'O(n log S)',
      spaceComplexity: 'O(1)',
      codeCpp: `int splitArray(vector<int>& nums, int k) {
    long long lo = *max_element(nums.begin(), nums.end());
    long long hi = accumulate(nums.begin(), nums.end(), 0LL);
    while (lo < hi) {
        long long mid = lo + (hi - lo) / 2;
        int parts = 1;
        long long cur = 0;
        for (int x : nums) {
            if (cur + x > mid) { parts++; cur = x; }
            else cur += x;
        }
        if (parts <= k) hi = mid;
        else lo = mid + 1;
    }
    return (int)lo;
}`,
    },

    // ── 4. bs-matrix-and-partition ──────────────────────────────
    {
      id: 'search-sorted-2d-matrix',
      title: 'Search in a Strictly Sorted 2D Matrix',
      lcNumber: 74,
      gfgUrl: 'https://www.geeksforgeeks.org/problems/search-in-a-sorted-matrix-1587115621/1',
      leetcodeUrl: 'https://leetcode.com/problems/search-a-2d-matrix/',
      difficulty: 'Medium',
      pattern: 'Flattened 2D → 1D BS',
      logicSlug: 'bs-matrix-and-partition',
      summary: 'Treat the R×C matrix as one virtual sorted array of length R·C using row = mid / C, col = mid % C.',
      problemStatement: 'Search for target in an R×C matrix where each row is sorted and row[i][0] > row[i−1][C−1].',
      exampleInput: 'mat = [[1,3,5,7],[10,11,16,20]], target = 16',
      exampleOutput: 'true',
      hints: ['No need to flatten into a copy — convert mid directly with division and modulo!'],
      approaches: [
        { name: 'Virtual 1D Binary Search', tag: 'Optimal', time: 'O(log(R·C))', space: 'O(1)', explanation: 'Strictly faster than O(R + C) staircase search when fully sorted.' },
      ],
      keyTakeaway: 'When rows are globally ordered, index / C and index % C unlock full O(log(R·C)) binary search.',
      timeComplexity: 'O(log(R · C))',
      spaceComplexity: 'O(1)',
      codeCpp: `bool searchMatrix(vector<vector<int>>& mat, int target) {
    int R = mat.size(), C = mat[0].size();
    int lo = 0, hi = R * C - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        int val = mat[mid / C][mid % C];
        if (val == target) return true;
        if (val < target) lo = mid + 1;
        else hi = mid - 1;
    }
    return false;
}`,
    },
    {
      id: 'median-two-sorted-arrays',
      title: 'Median of Two Sorted Arrays',
      lcNumber: 4,
      gfgUrl: 'https://www.geeksforgeeks.org/problems/median-of-2-sorted-arrays-of-different-sizes/1',
      leetcodeUrl: 'https://leetcode.com/problems/median-of-two-sorted-arrays/',
      difficulty: 'Hard',
      pattern: 'Partition Cut Binary Search',
      logicSlug: 'bs-matrix-and-partition',
      summary: 'Binary search split index i in the shorter array until maxLeft <= minRight across BOTH arrays.',
      problemStatement: 'Find the median of two sorted arrays of sizes n and m in strict O(log min(n, m)) time.',
      exampleInput: 'a = [1, 3], b = [2]',
      exampleOutput: '2.0',
      hints: [
        'Swap if a.size() > b.size() so you always search the shorter array!',
        'Total left-half size is half = (n + m + 1) / 2.',
      ],
      approaches: [
        { name: 'Binary Search on Partition Cut', tag: 'Optimal', time: 'O(log min(n, m))', space: 'O(1)', explanation: 'Zero merging, zero extra arrays.' },
      ],
      keyTakeaway: 'Guard edge cuts with INT_MIN / INT_MAX so i=0, i=n, j=0, j=m need zero special branches.',
      timeComplexity: 'O(log min(n, m))',
      spaceComplexity: 'O(1)',
      codeCpp: `double findMedianSortedArrays(vector<int>& a, vector<int>& b) {
    if (a.size() > b.size()) return findMedianSortedArrays(b, a);
    int n = a.size(), m = b.size(), half = (n + m + 1) / 2;
    int lo = 0, hi = n;
    while (lo <= hi) {
        int i = lo + (hi - lo) / 2;
        int j = half - i;
        int l1 = (i == 0) ? INT_MIN : a[i - 1];
        int r1 = (i == n) ? INT_MAX : a[i];
        int l2 = (j == 0) ? INT_MIN : b[j - 1];
        int r2 = (j == m) ? INT_MAX : b[j];
        if (l1 <= r2 && l2 <= r1) {
            if ((n + m) % 2 == 1) return (double)max(l1, l2);
            return (max(l1, l2) + min(r1, r2)) / 2.0;
        } else if (l1 > r2) {
            hi = i - 1;
        } else {
            lo = i + 1;
        }
    }
    return 0.0;
}`,
    },
  ],
};
