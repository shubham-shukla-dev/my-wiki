import type { DsaQuestion } from './types';

export const sortingExtraQuestions: DsaQuestion[] = [
  // ── 4. heap-and-non-comparison ────────────────────────────────
  {
    id: 'heap-sort-impl',
    title: 'Heap Sort (In-Place Max-Heap)',
    gfgUrl: 'https://www.geeksforgeeks.org/problems/heap-sort/1',
    difficulty: 'Medium',
    pattern: 'Heap Sort',
    logicSlug: 'heap-and-non-comparison',
    summary: 'Build a max-heap in O(n), then repeatedly swap the root with the end and sift down in O(log n).',
    problemStatement:
      'Sort an array in ascending order using Heap Sort with strict O(n log n) worst-case time and O(1) extra space.',
    exampleInput: 'arr = [4, 1, 3, 9, 7]',
    exampleOutput: '[1, 3, 4, 7, 9]',
    hints: [
      'Children of index i sit at 2*i + 1 and 2*i + 2.',
      'Build the heap starting from n/2 - 1 down to 0 (runs in O(n) total!).',
    ],
    approaches: [
      {
        name: 'Max-Heap Build + Extract',
        tag: 'Optimal',
        time: 'O(n log n) always',
        space: 'O(1)',
        explanation: 'Never degrades to O(n²) and needs zero extra array; unstable.',
      },
    ],
    keyTakeaway: 'Heap Sort is the backup engine inside C++ std::sort (Introsort) when Quick Sort recurses too deeply.',
    timeComplexity: 'O(n log n) always',
    spaceComplexity: 'O(1)',
    codeCpp: `void heapify(vector<int>& a, int n, int i) {
    while (true) {
        int largest = i, l = 2 * i + 1, r = 2 * i + 2;
        if (l < n && a[l] > a[largest]) largest = l;
        if (r < n && a[r] > a[largest]) largest = r;
        if (largest == i) break;
        swap(a[i], a[largest]);
        i = largest;
    }
}

void heapSort(vector<int>& a) {
    int n = a.size();
    for (int i = n / 2 - 1; i >= 0; i--) heapify(a, n, i);
    for (int end = n - 1; end > 0; end--) {
        swap(a[0], a[end]);
        heapify(a, end, 0);
    }
}`,
  },
  {
    id: 'counting-sort-impl',
    title: 'Counting Sort (Alphabet / Bounded Keys)',
    gfgUrl: 'https://www.geeksforgeeks.org/problems/counting-sort/1',
    difficulty: 'Easy',
    pattern: 'Counting Sort',
    logicSlug: 'heap-and-non-comparison',
    summary: 'Count occurrences in fixed buckets, prefix-sum end indices, and write output stably in O(n + k).',
    problemStatement:
      'Sort a string of lowercase letters (or integers in a small range [0..k]) in linear time without comparing elements.',
    exampleInput: 's = "edsab"',
    exampleOutput: '"abdes"',
    hints: [
      'Prefix sums turn counts into exact output positions.',
      'For object sorting (and Radix Sort), iterate right-to-left to preserve stability.',
    ],
    approaches: [
      {
        name: '26-Bucket Counting Sort',
        tag: 'Optimal',
        time: 'O(n + k)',
        space: 'O(k)',
        explanation: 'Zero comparisons — beats Ω(n log n) whenever key range k is small.',
      },
    ],
    keyTakeaway: 'Counting Sort only works when the key range k is comparable to n.',
    timeComplexity: 'O(n + k)',
    spaceComplexity: 'O(k)',
    codeCpp: `string countSort(string s) {
    int cnt[26] = {0};
    for (char c : s) cnt[c - 'a']++;
    string res;
    res.reserve(s.size());
    for (int i = 0; i < 26; i++) {
        res.append(cnt[i], char('a' + i));
    }
    return res;
}`,
  },
  {
    id: 'radix-sort-impl',
    title: 'Radix Sort (Digit-by-Digit LSD)',
    gfgUrl: 'https://www.geeksforgeeks.org/problems/radix-sort/1',
    difficulty: 'Medium',
    pattern: 'Radix Sort',
    logicSlug: 'heap-and-non-comparison',
    summary: 'Sort non-negative integers from the ones digit up using stable base-10 Counting Sort each pass.',
    problemStatement:
      'Sort an array of non-negative integers in O(d · (n + 10)) time using Radix Sort.',
    exampleInput: 'arr = [170, 45, 75, 90, 802, 24, 2, 66]',
    exampleOutput: '[2, 24, 45, 66, 75, 90, 170, 802]',
    hints: [
      'Stop when maxVal / exp == 0 (use long long for exp to avoid overflow!).',
      'Right-to-left placement inside each digit pass is mandatory for correctness.',
    ],
    approaches: [
      {
        name: 'LSD Radix Sort',
        tag: 'Optimal',
        time: 'O(d · (n + B))',
        space: 'O(n + B)',
        explanation: 'Stable pass per digit from least significant to most significant.',
      },
    ],
    keyTakeaway: 'In CP, base B = 2¹⁶ (two passes for 32-bit ints) sorts millions of integers almost linearly.',
    timeComplexity: 'O(d · (n + B))',
    spaceComplexity: 'O(n + B)',
    codeCpp: `void radixSort(vector<int>& a) {
    if (a.empty()) return;
    int maxVal = *max_element(a.begin(), a.end());
    int n = a.size();
    vector<int> out(n);
    for (long long exp = 1; maxVal / exp > 0; exp *= 10) {
        int cnt[10] = {0};
        for (int x : a) cnt[(x / exp) % 10]++;
        for (int d = 1; d < 10; d++) cnt[d] += cnt[d - 1];
        for (int i = n - 1; i >= 0; i--) {
            int d = (a[i] / exp) % 10;
            out[--cnt[d]] = a[i];
        }
        a = out;
    }
}`,
  },
  {
    id: 'maximum-gap-buckets',
    title: 'Maximum Gap (Pigeonhole Bucket Sort)',
    lcNumber: 164,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/maximum-gap/1',
    leetcodeUrl: 'https://leetcode.com/problems/maximum-gap/',
    difficulty: 'Hard',
    pattern: 'Pigeonhole Buckets',
    logicSlug: 'heap-and-non-comparison',
    summary: 'Size buckets by ceil((max − min) / (n − 1)) so the max gap MUST lie between buckets, never inside one.',
    problemStatement:
      'Given an unsorted array nums, return the maximum difference between two successive elements in its sorted form — in O(n) time and O(n) space.',
    exampleInput: 'nums = [3, 6, 9, 1]',
    exampleOutput: '3 (sorted: [1, 3, 6, 9])',
    hints: [
      'Average gap is (max − min) / (n − 1), so the maximum gap is at least that big.',
      'Only store each bucket\'s min and max — compare curBucket.min − prevBucket.max!',
    ],
    approaches: [
      {
        name: 'Sort & Scan',
        tag: 'Brute',
        time: 'O(n log n)',
        space: 'O(1)',
        explanation: 'Sort and track max(a[i] - a[i - 1]).',
      },
      {
        name: 'Pigeonhole Bucket Min/Max',
        tag: 'Optimal',
        time: 'O(n)',
        space: 'O(n)',
        explanation: 'Skip gaps inside a bucket since bucket width < average gap.',
      },
    ],
    keyTakeaway: 'When all n numbers share range [mn, mx], pigeonhole sizing guarantees the answer jumps across empty or non-empty bucket boundaries.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    codeCpp: `int maximumGap(vector<int>& nums) {
    int n = nums.size();
    if (n < 2) return 0;
    int mn = *min_element(nums.begin(), nums.end());
    int mx = *max_element(nums.begin(), nums.end());
    if (mn == mx) return 0;

    int bSize = max(1, (mx - mn + n - 2) / (n - 1));
    int bCount = (mx - mn) / bSize + 1;
    vector<int> bMin(bCount, INT_MAX), bMax(bCount, INT_MIN);
    vector<bool> used(bCount, false);

    for (int x : nums) {
        int b = (x - mn) / bSize;
        used[b] = true;
        bMin[b] = min(bMin[b], x);
        bMax[b] = max(bMax[b], x);
    }

    int prev = mn, best = 0;
    for (int b = 0; b < bCount; b++) {
        if (!used[b]) continue;
        best = max(best, bMin[b] - prev);
        prev = bMax[b];
    }
    return best;
}`,
  },

  // ── 5. custom-comparators ─────────────────────────────────────
  {
    id: 'largest-number-concat',
    title: 'Largest Number (Custom Concatenation Order)',
    lcNumber: 179,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/largest-number-formed-from-an-array--170646/1',
    leetcodeUrl: 'https://leetcode.com/problems/largest-number/',
    difficulty: 'Medium',
    pattern: 'Custom Comparator',
    logicSlug: 'custom-comparators',
    summary: 'Sort stringified numbers with comparator (a + b) > (b + a), and guard against all-zero inputs.',
    problemStatement:
      'Given non-negative integers, arrange them so their concatenation forms the largest possible number (returned as a string).',
    exampleInput: 'nums = [3, 30, 34, 5, 9]',
    exampleOutput: '"9534330"',
    hints: [
      'Compare "3" + "30" = "330" against "30" + "3" = "303" → "3" must come first.',
      'If the sorted result starts with "0", return just "0" (not "000").',
    ],
    approaches: [
      {
        name: 'Custom String Sort',
        tag: 'Optimal',
        time: 'O(N log N · L)',
        space: 'O(N · L)',
        explanation: 'a + b > b + a defines a valid strict weak ordering.',
      },
    ],
    keyTakeaway: 'When deciding relative order between two pieces, literally compare putting a before b vs b before a.',
    timeComplexity: 'O(N log N · L)',
    spaceComplexity: 'O(N · L)',
    codeCpp: `string largestNumber(vector<int>& nums) {
    vector<string> parts;
    parts.reserve(nums.size());
    for (int x : nums) parts.push_back(to_string(x));

    sort(parts.begin(), parts.end(), [](const string& a, const string& b) {
        return a + b > b + a; // strict '>'!
    });

    if (parts.empty() || parts[0] == "0") return "0";
    string res;
    for (const string& s : parts) res += s;
    return res;
}`,
  },
  {
    id: 'sort-by-set-bit-count',
    title: 'Sort by Number of Set Bits (1-Bits)',
    lcNumber: 1356,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/sort-by-set-bit-count1153/1',
    leetcodeUrl: 'https://leetcode.com/problems/sort-integers-by-the-number-of-1-bits/',
    difficulty: 'Easy',
    pattern: 'Multi-Key / Stable Sort',
    logicSlug: 'custom-comparators',
    summary: 'Sort by __builtin_popcount(x), breaking ties either stably (GFG descending) or by numeric value.',
    problemStatement:
      'Sort integers according to their binary count of 1-bits using a custom comparator (use stable_sort when original tie order must remain intact).',
    exampleInput: 'arr = [5, 2, 3, 9, 4, 6, 7, 15, 32]',
    exampleOutput: 'Descending popcount (stable): [15, 7, 5, 3, 9, 6, 2, 4, 32]',
    hints: [
      'C++ gives O(1) bit counting via __builtin_popcount(x).',
      'Use std::stable_sort when ties must keep their original array positions.',
    ],
    approaches: [
      {
        name: 'stable_sort + popcount',
        tag: 'Optimal',
        time: 'O(n log n)',
        space: 'O(n)',
        explanation: 'Compare popcount(a) > popcount(b) with strict > inside stable_sort.',
      },
    ],
    keyTakeaway: 'Match the platform tie-breaking rule: stable_sort preserves original index order automatically.',
    timeComplexity: 'O(n log n)',
    spaceComplexity: 'O(n)',
    codeCpp: `void sortBySetBitCount(vector<int>& arr) {
    stable_sort(arr.begin(), arr.end(), [](int a, int b) {
        return __builtin_popcount(a) > __builtin_popcount(b);
    });
}`,
  },
  {
    id: 'sort-by-frequency-array',
    title: 'Sort Array Elements by Decreasing Frequency',
    lcNumber: 1636,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/sorting-elements-of-an-array-by-frequency-1587115620/1',
    leetcodeUrl: 'https://leetcode.com/problems/sort-array-by-increasing-frequency/',
    difficulty: 'Medium',
    pattern: 'Frequency Comparator',
    logicSlug: 'custom-comparators',
    summary: 'Count frequencies in a map, then sort using (freq[a] != freq[b]) ? freq[a] > freq[b] : a < b.',
    problemStatement:
      'Sort an array by how often each number appears (highest frequency first); break ties by placing the smaller value first.',
    exampleInput: 'arr = [5, 5, 4, 6, 4]',
    exampleOutput: '[4, 4, 5, 5, 6]',
    hints: [
      'Build unordered_map<int, int> freq once before calling sort.',
      'Capture freq by reference inside the lambda so you never copy the map per comparison!',
    ],
    approaches: [
      {
        name: 'Hash Map + Custom Sort',
        tag: 'Optimal',
        time: 'O(n log n)',
        space: 'O(n)',
        explanation: 'Two-level strict weak ordering comparing frequency first, then value.',
      },
    ],
    keyTakeaway: 'Always capture maps by const reference ([&freq]) in sort lambdas — capturing by value copies the map on every call!',
    timeComplexity: 'O(n log n)',
    spaceComplexity: 'O(n)',
    codeCpp: `vector<int> sortByFreq(vector<int>& arr) {
    unordered_map<int, int> freq;
    for (int x : arr) freq[x]++;
    sort(arr.begin(), arr.end(), [&](int a, int b) {
        if (freq[a] != freq[b]) return freq[a] > freq[b];
        return a < b;
    });
    return arr;
}`,
  },
  {
    id: 'relative-sort-array',
    title: 'Sort According to Another Array (Relative Sort)',
    lcNumber: 1122,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/sort-the-array-according-to-the-other/1',
    leetcodeUrl: 'https://leetcode.com/problems/relative-sort-array/',
    difficulty: 'Medium',
    pattern: 'Rank Map Comparator',
    logicSlug: 'custom-comparators',
    summary: 'Assign every element in order[] its index rank; sort unknowns after knowns in ascending order.',
    problemStatement:
      'Sort array a1 so elements appearing in a2 follow a2\'s exact relative order, and any remaining elements sit at the end in ascending order.',
    exampleInput: 'a1 = [2, 1, 2, 5, 7, 1, 9, 3, 6, 8, 8], a2 = [2, 1, 8, 3]',
    exampleOutput: '[2, 2, 1, 1, 8, 8, 3, 5, 6, 7, 9]',
    hints: [
      'Assign rank[x] = first index of x in a2 (skip duplicates in a2!).',
      'Compare rank first; if neither is ranked, compare value ascending.',
    ],
    approaches: [
      {
        name: 'Rank Map + Comparator',
        tag: 'Optimal',
        time: 'O(n log n + m)',
        space: 'O(m)',
        explanation: 'Single clean sort handles both ranked and leftover elements together.',
      },
    ],
    keyTakeaway: 'Mapping custom priorities to integers turns arbitrary ordering rules into clean two-key sorts.',
    timeComplexity: 'O(n log n + m)',
    spaceComplexity: 'O(m)',
    codeCpp: `vector<int> relativeSort(vector<int>& a1, const vector<int>& a2) {
    unordered_map<int, int> rank;
    for (int i = 0; i < (int)a2.size(); i++) {
        if (!rank.count(a2[i])) rank[a2[i]] = i;
    }
    sort(a1.begin(), a1.end(), [&](int x, int y) {
        auto ix = rank.find(x), iy = rank.find(y);
        bool hx = (ix != rank.end()), hy = (iy != rank.end());
        if (hx && hy) return ix->second < iy->second;
        if (hx != hy) return hx;
        return x < y;
    });
    return a1;
}`,
  },
  {
    id: 'min-swaps-to-sort',
    title: 'Minimum Swaps to Sort an Array',
    gfgUrl: 'https://www.geeksforgeeks.org/problems/minimum-swaps/1',
    difficulty: 'Medium',
    pattern: 'Sort + Cycle Decomposition',
    logicSlug: 'custom-comparators',
    summary: 'Sort (value, originalIndex) pairs; each permutation cycle of length c needs exactly c − 1 swaps.',
    problemStatement:
      'Given an array of distinct elements, return the minimum number of arbitrary element swaps required to sort it in ascending order.',
    exampleInput: 'arr = [10, 19, 6, 3, 5]',
    exampleOutput: '2',
    hints: [
      'After sorting (value, oldIdx) pairs, oldIdx tells you where each element came from.',
      'Walk unvisited cycles: swaps += (cycleSize − 1).',
    ],
    approaches: [
      {
        name: 'Cycle Decomposition',
        tag: 'Optimal',
        time: 'O(n log n)',
        space: 'O(n)',
        explanation: 'Mathematically provable minimum — no sequence of swaps can break a cycle faster than c − 1.',
      },
    ],
    keyTakeaway: 'Minimum arbitrary swaps always equals Σ(cycle_len − 1) = n − (number of cycles).',
    timeComplexity: 'O(n log n)',
    spaceComplexity: 'O(n)',
    codeCpp: `int minSwaps(vector<int>& arr) {
    int n = arr.size();
    vector<pair<int, int>> sorted(n);
    for (int i = 0; i < n; i++) sorted[i] = {arr[i], i};
    sort(sorted.begin(), sorted.end());

    vector<bool> vis(n, false);
    int swaps = 0;
    for (int i = 0; i < n; i++) {
        if (vis[i] || sorted[i].second == i) continue;
        int cycle = 0, cur = i;
        while (!vis[cur]) {
            vis[cur] = true;
            cur = sorted[cur].second;
            cycle++;
        }
        swaps += cycle - 1;
    }
    return swaps;
}`,
  },

  // ── 6. interval-sorting ───────────────────────────────────────
  {
    id: 'merge-overlapping-intervals',
    title: 'Merge Overlapping Intervals',
    lcNumber: 56,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/overlapping-intervals--170633/1',
    leetcodeUrl: 'https://leetcode.com/problems/merge-intervals/',
    difficulty: 'Medium',
    pattern: 'Sort by Start',
    logicSlug: 'interval-sorting',
    summary: 'Sort intervals by start time and merge whenever next.start <= last.end.',
    problemStatement:
      'Given an array of intervals [start, end], merge all overlapping intervals and return the disjoint result sorted by start time.',
    exampleInput: 'intervals = [[1,3],[2,6],[8,10],[15,18]]',
    exampleOutput: '[[1,6],[8,10],[15,18]]',
    hints: [
      'Always take max(last.end, next.end) in case next sits fully inside last.',
    ],
    approaches: [
      {
        name: 'Sort by Start + Linear Merge',
        tag: 'Optimal',
        time: 'O(n log n)',
        space: 'O(n)',
        explanation: 'Check overlap strictly against the last interval in the output list.',
      },
    ],
    keyTakeaway: 'Sorting by start ensures overlaps can only occur with the most recently pushed interval.',
    timeComplexity: 'O(n log n)',
    spaceComplexity: 'O(n)',
    codeCpp: `vector<vector<int>> merge(vector<vector<int>>& intervals) {
    sort(intervals.begin(), intervals.end());
    vector<vector<int>> res;
    for (const auto& iv : intervals) {
        if (res.empty() || res.back()[1] < iv[0]) {
            res.push_back(iv);
        } else {
            res.back()[1] = max(res.back()[1], iv[1]);
        }
    }
    return res;
}`,
  },
  {
    id: 'non-overlapping-intervals',
    title: 'Non-Overlapping Intervals (Min Removals)',
    lcNumber: 435,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/non-overlapping-intervals/1',
    leetcodeUrl: 'https://leetcode.com/problems/non-overlapping-intervals/',
    difficulty: 'Medium',
    pattern: 'Sort by End (Greedy)',
    logicSlug: 'interval-sorting',
    summary: 'Sort by end time ascending, greedily keep the earliest-finishing compatible intervals, and count skips.',
    problemStatement:
      'Return the minimum number of intervals you must remove so the remaining intervals do not overlap.',
    exampleInput: 'intervals = [[1,2],[2,3],[3,4],[1,3]]',
    exampleOutput: '1 (remove [1,3])',
    hints: [
      'Keeping the maximum non-overlapping set is identical to minimizing removals!',
      'Sorting by END time frees the timeline as early as possible.',
    ],
    approaches: [
      {
        name: 'Sort by End + Greedy Keep',
        tag: 'Optimal',
        time: 'O(n log n)',
        space: 'O(1) extra',
        explanation: 'Whenever iv.start < lastEnd, remove it (increment removed).',
      },
    ],
    keyTakeaway: 'Activity Selection ("keep max" / "remove min") always sorts by END time, never start time.',
    timeComplexity: 'O(n log n)',
    spaceComplexity: 'O(1)',
    codeCpp: `int eraseOverlapIntervals(vector<vector<int>>& intervals) {
    sort(intervals.begin(), intervals.end(), [](const auto& a, const auto& b) {
        return a[1] < b[1];
    });
    int removed = 0, lastEnd = INT_MIN;
    for (const auto& iv : intervals) {
        if (iv[0] < lastEnd) removed++;
        else lastEnd = iv[1];
    }
    return removed;
}`,
  },
  {
    id: 'meeting-rooms-check',
    title: 'Meeting Rooms (Can Attend All Meetings?)',
    lcNumber: 252,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/attend-all-meetings-the-meetings-in-one-room/1',
    difficulty: 'Easy',
    pattern: 'Sort by Start',
    logicSlug: 'interval-sorting',
    summary: 'Sort meetings by start time and verify every meeting starts at or after the previous one ends.',
    problemStatement:
      'Given meeting intervals [start, end], determine if a single person can attend every meeting without any overlap.',
    exampleInput: 'arr = [[1, 4], [10, 15], [7, 10]]',
    exampleOutput: 'true',
    hints: [
      'After sorting by start time, only adjacent pairs need to be checked!',
    ],
    approaches: [
      {
        name: 'Sort + Adjacent Overlap Check',
        tag: 'Optimal',
        time: 'O(n log n)',
        space: 'O(1) extra',
        explanation: 'Return false as soon as arr[i][0] < arr[i - 1][1].',
      },
    ],
    keyTakeaway: 'Once sorted, detecting ANY overlap takes just one neighbor comparison loop.',
    timeComplexity: 'O(n log n)',
    spaceComplexity: 'O(1)',
    codeCpp: `bool canAttend(vector<vector<int>>& arr) {
    sort(arr.begin(), arr.end());
    for (size_t i = 1; i < arr.size(); i++) {
        if (arr[i][0] < arr[i - 1][1]) return false;
    }
    return true;
}`,
  },
  {
    id: 'minimum-platforms-rooms',
    title: 'Meeting Rooms II / Minimum Train Platforms',
    lcNumber: 253,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/minimum-platforms-1587115620/1',
    difficulty: 'Medium',
    pattern: 'Two-Pointer Sweep',
    logicSlug: 'interval-sorting',
    summary: 'Sort arrivals and departures independently; walk two pointers to track peak simultaneous rooms.',
    problemStatement:
      'Given arrival and departure times of trains (or start/end times of meetings), find the minimum number of platforms/rooms required so none have to wait.',
    exampleInput: 'arr = [900, 940, 950, 1100, 1500, 1800], dep = [910, 1200, 1120, 1130, 1900, 2000]',
    exampleOutput: '3',
    hints: [
      'You do not care WHICH train left — only HOW MANY are currently inside.',
      'Use <= when an arrival and departure at the exact same minute cannot share a platform (strict < for reusable rooms).',
    ],
    approaches: [
      {
        name: 'Sort Both Arrays + Two-Pointer Sweep',
        tag: 'Optimal',
        time: 'O(n log n)',
        space: 'O(1) extra',
        explanation: 'Zero heap needed — just track live count and its peak.',
      },
    ],
    keyTakeaway: 'Decoupling start and end timestamps into two sorted arrays solves peak concurrency cleanly without a priority queue.',
    timeComplexity: 'O(n log n)',
    spaceComplexity: 'O(1)',
    codeCpp: `int findPlatform(vector<int>& arr, vector<int>& dep) {
    sort(arr.begin(), arr.end());
    sort(dep.begin(), dep.end());
    int n = arr.size(), i = 0, j = 0, active = 0, best = 0;
    while (i < n && j < n) {
        if (arr[i] <= dep[j]) { // train arrives before earliest departure clears
            active++;
            best = max(best, active);
            i++;
        } else {
            active--;
            j++;
        }
    }
    return best;
}`,
  },
];
