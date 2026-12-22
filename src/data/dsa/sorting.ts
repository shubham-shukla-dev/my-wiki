import type { DsaTopic, DsaQuestion } from './types';
import { sortingExtraQuestions } from './sortingExtraQuestions';

const coreSortingQuestions: DsaQuestion[] = [
  // ── 1. elementary-sorts ───────────────────────────────────────
  {
    id: 'bubble-sort-impl',
    title: 'Bubble Sort (with Early-Exit Flag)',
    gfgUrl: 'https://www.geeksforgeeks.org/problems/bubble-sort/1',
    difficulty: 'Easy',
    pattern: 'Adjacent Swaps',
    logicSlug: 'elementary-sorts',
    summary: 'Repeatedly bubble the largest remaining value to the right; stop early if a full pass makes zero swaps.',
    problemStatement:
      'Sort an array in ascending order using Bubble Sort. Optimize the best case on an already-sorted array to O(n).',
    exampleInput: 'arr = [4, 1, 3, 9, 7]',
    exampleOutput: '[1, 3, 4, 7, 9]',
    hints: [
      'After pass i, the largest (i + 1) elements are locked at the end.',
      'Use a swapped boolean to exit in O(n) when the array is already sorted.',
    ],
    approaches: [
      {
        name: 'Early-Exit Bubble Sort',
        tag: 'Optimal',
        time: 'O(n²) worst / O(n) best',
        space: 'O(1)',
        explanation: 'Use strict > when comparing neighbors so equal elements never cross (stable!).',
      },
    ],
    keyTakeaway: 'Using > (not >=) keeps Bubble Sort stable, and the swapped flag gives an O(n) best case.',
    timeComplexity: 'O(n²) / O(n) best',
    spaceComplexity: 'O(1)',
    codeCpp: `void bubbleSort(vector<int>& arr) {
    int n = arr.size();
    for (int i = 0; i < n - 1; i++) {
        bool swapped = false;
        for (int j = 0; j < n - 1 - i; j++) {
            if (arr[j] > arr[j + 1]) {
                swap(arr[j], arr[j + 1]);
                swapped = true;
            }
        }
        if (!swapped) break;
    }
}`,
  },
  {
    id: 'selection-sort-impl',
    title: 'Selection Sort',
    gfgUrl: 'https://www.geeksforgeeks.org/problems/selection-sort/1',
    difficulty: 'Easy',
    pattern: 'Minimum Selection',
    logicSlug: 'elementary-sorts',
    summary: 'Find the minimum element in the unsorted suffix and swap it into index i (at most n − 1 writes total).',
    problemStatement:
      'Sort an array in ascending order by repeatedly placing the smallest remaining element at the front.',
    exampleInput: 'arr = [64, 25, 12, 22, 11]',
    exampleOutput: '[11, 12, 22, 25, 64]',
    hints: [
      'Only perform one swap per outer iteration after finding minIdx.',
      'Selection Sort performs O(n) writes total — fewer than Bubble or Insertion Sort.',
    ],
    approaches: [
      {
        name: 'In-Place Selection Sort',
        tag: 'Optimal',
        time: 'O(n²) always',
        space: 'O(1)',
        explanation: 'Long-distance swaps can jump equal elements past each other, making it unstable.',
      },
    ],
    keyTakeaway: 'Selection Sort always runs O(n²) comparisons, even on sorted input, and is unstable by default.',
    timeComplexity: 'O(n²) always',
    spaceComplexity: 'O(1)',
    codeCpp: `void selectionSort(vector<int>& arr) {
    int n = arr.size();
    for (int i = 0; i < n - 1; i++) {
        int minIdx = i;
        for (int j = i + 1; j < n; j++) {
            if (arr[j] < arr[minIdx]) minIdx = j;
        }
        if (minIdx != i) swap(arr[i], arr[minIdx]);
    }
}`,
  },
  {
    id: 'insertion-sort-impl',
    title: 'Insertion Sort',
    gfgUrl: 'https://www.geeksforgeeks.org/problems/insertion-sort/1',
    difficulty: 'Easy',
    pattern: 'Sorted Prefix Growth',
    logicSlug: 'elementary-sorts',
    summary: 'Insert each new element into its proper slot in the already-sorted left prefix by shifting larger values right.',
    problemStatement:
      'Sort an array using Insertion Sort. Notice why C++ std::sort finishes tiny subarrays (size <= 16) with Insertion Sort.',
    exampleInput: 'arr = [12, 11, 13, 5, 6]',
    exampleOutput: '[5, 6, 11, 12, 13]',
    hints: [
      'Save key = arr[i], then shift elements > key one slot right.',
      'Strict > preserves stability and makes nearly-sorted input almost O(n).',
    ],
    approaches: [
      {
        name: 'Shift-and-Insert',
        tag: 'Optimal',
        time: 'O(n²) worst / O(n) best',
        space: 'O(1)',
        explanation: 'Fastest practical sort for tiny arrays (n <= 16..32) and nearly sorted data.',
      },
    ],
    keyTakeaway: 'Insertion Sort is stable, in-place, adaptive, and beats O(n log n) sorts on small slices due to zero recursion overhead.',
    timeComplexity: 'O(n²) / O(n) best',
    spaceComplexity: 'O(1)',
    codeCpp: `void insertionSort(vector<int>& arr) {
    int n = arr.size();
    for (int i = 1; i < n; i++) {
        int key = arr[i];
        int j = i - 1;
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = key;
    }
}`,
  },
  {
    id: 'chocolate-distribution',
    title: 'Chocolate Distribution Problem',
    gfgUrl: 'https://www.geeksforgeeks.org/problems/chocolate-distribution-problem3825/1',
    difficulty: 'Easy',
    pattern: 'Sort + Fixed Window',
    logicSlug: 'elementary-sorts',
    summary: 'Sort packet sizes so the m closest values sit side by side, then slide a window of size m.',
    problemStatement:
      'Given n chocolate packets and m students, give exactly one packet per student so (max chocolates − min chocolates) among chosen packets is minimized.',
    exampleInput: 'arr = [3, 4, 1, 9, 56, 7, 9, 12], m = 5',
    exampleOutput: '6 (choose [3, 4, 7, 9, 9])',
    hints: [
      'After sorting, any optimal group of m packets can be replaced by a contiguous block of length m.',
      'Check min(arr[i + m - 1] - arr[i]) for every valid window.',
    ],
    approaches: [
      {
        name: 'Sort + Window of Size m',
        tag: 'Optimal',
        time: 'O(n log n)',
        space: 'O(1) extra',
        explanation: 'Minimize the spread between the first and last item of every length-m sorted slice.',
      },
    ],
    keyTakeaway: 'Sorting collapses subset "minimize max − min" problems into a simple sliding window.',
    timeComplexity: 'O(n log n)',
    spaceComplexity: 'O(1)',
    codeCpp: `int findMinDiff(vector<int>& arr, int m) {
    int n = arr.size();
    if (m == 0 || m > n) return 0;
    sort(arr.begin(), arr.end());
    int best = INT_MAX;
    for (int i = 0; i + m - 1 < n; i++) {
        best = min(best, arr[i + m - 1] - arr[i]);
    }
    return best;
}`,
  },
  {
    id: 'wave-array-sorting',
    title: 'Wave Array (Local Peak-Valley Order)',
    gfgUrl: 'https://www.geeksforgeeks.org/problems/wave-array-1587115621/1',
    difficulty: 'Easy',
    pattern: 'Sort or Adjacent Swap',
    logicSlug: 'elementary-sorts',
    summary: 'Make arr[0] >= arr[1] <= arr[2] >= arr[3] ... in O(n) by checking even indices against neighbors.',
    problemStatement:
      'Rearrange an array into wave form so every even index satisfies arr[0] >= arr[1] <= arr[2] >= arr[3] ....',
    exampleInput: 'arr = [1, 2, 3, 4, 5]',
    exampleOutput: '[2, 1, 4, 3, 5]',
    hints: [
      'If already sorted, simply swap adjacent pairs (0,1), (2,3), ....',
      'Even on unsorted input, comparing each even index against its neighbors works in O(n)!',
    ],
    approaches: [
      {
        name: 'Sort + Swap Pairs',
        tag: 'Better',
        time: 'O(n log n)',
        space: 'O(1)',
        explanation: 'Gives the lexicographically smallest wave arrangement.',
      },
      {
        name: 'One-Pass Even-Index Fixes',
        tag: 'Optimal',
        time: 'O(n)',
        space: 'O(1)',
        explanation: 'For i = 0, 2, 4..., ensure arr[i] >= arr[i-1] and arr[i] >= arr[i+1].',
      },
    ],
    keyTakeaway: 'When any valid wave order is accepted, local neighbor swaps skip sorting completely.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    codeCpp: `void convertToWave(vector<int>& arr) {
    int n = arr.size();
    for (int i = 0; i < n; i += 2) {
        if (i > 0 && arr[i] < arr[i - 1]) swap(arr[i], arr[i - 1]);
        if (i + 1 < n && arr[i] < arr[i + 1]) swap(arr[i], arr[i + 1]);
    }
}`,
  },

  // ── 2. merge-sort ─────────────────────────────────────────────
  {
    id: 'sort-an-array',
    title: 'Sort an Array (Merge Sort)',
    lcNumber: 912,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/merge-sort/1',
    leetcodeUrl: 'https://leetcode.com/problems/sort-an-array/',
    difficulty: 'Medium',
    pattern: 'Merge Sort',
    logicSlug: 'merge-sort',
    summary: 'Sort without built-in sort functions in guaranteed O(n log n) worst-case time.',
    problemStatement:
      'Given an array of integers nums, sort the array in ascending order with O(n log n) worst-case time complexity.',
    exampleInput: 'nums = [5, 2, 3, 1]',
    exampleOutput: '[1, 2, 3, 5]',
    hints: [
      'Use Merge Sort or Heap Sort (plain Quick Sort can hit O(n²) on tricky inputs).',
      'Allocate one reusable temp buffer of size n to avoid repeated heap allocations.',
    ],
    approaches: [
      {
        name: 'Merge Sort (Single Buffer)',
        tag: 'Optimal',
        time: 'O(n log n)',
        space: 'O(n)',
        explanation: 'Stable and immune to worst-case pivot splits.',
      },
    ],
    keyTakeaway: 'When worst-case O(n log n) and stability both matter, pick Merge Sort.',
    timeComplexity: 'O(n log n)',
    spaceComplexity: 'O(n)',
    codeCpp: `void mergeSort(vector<int>& a, vector<int>& tmp, int l, int r) {
    if (l >= r) return;
    int m = l + (r - l) / 2;
    mergeSort(a, tmp, l, m);
    mergeSort(a, tmp, m + 1, r);
    int i = l, j = m + 1, k = l;
    while (i <= m && j <= r) tmp[k++] = (a[i] <= a[j]) ? a[i++] : a[j++];
    while (i <= m) tmp[k++] = a[i++];
    while (j <= r) tmp[k++] = a[j++];
    for (int idx = l; idx <= r; idx++) a[idx] = tmp[idx];
}

vector<int> sortArray(vector<int>& nums) {
    vector<int> tmp(nums.size());
    if (!nums.empty()) mergeSort(nums, tmp, 0, (int)nums.size() - 1);
    return nums;
}`,
  },
  {
    id: 'count-inversions',
    title: 'Count Inversions in an Array',
    gfgUrl: 'https://www.geeksforgeeks.org/problems/inversion-of-array-1587115620/1',
    difficulty: 'Medium',
    pattern: 'Merge Sort Counting',
    logicSlug: 'merge-sort',
    summary: 'Whenever right element a[j] < a[i] during merge, ALL remaining left elements (m − i + 1) form inversions.',
    problemStatement:
      'Count all index pairs (i, j) such that i < j and arr[i] > arr[j].',
    exampleInput: 'arr = [2, 4, 1, 3, 5]',
    exampleOutput: '3 ((2,1), (4,1), (4,3))',
    hints: [
      'Both halves [l..m] and [m+1..r] are already sorted during merge.',
      'If a[i] > a[j], every element from i through m is also > a[j]. Add (m - i + 1)!',
      'Use long long for the inversion count — max inversions is n(n−1)/2.',
    ],
    approaches: [
      {
        name: 'Check All Pairs',
        tag: 'Brute',
        time: 'O(n²)',
        space: 'O(1)',
        explanation: 'Loop i < j and increment when arr[i] > arr[j].',
      },
      {
        name: 'Modified Merge Sort',
        tag: 'Optimal',
        time: 'O(n log n)',
        space: 'O(n)',
        explanation: 'Count cross-half inversions in O(n) during each merge step.',
      },
    ],
    keyTakeaway: 'Divide-and-conquer counting turns pairwise comparisons into batch additions.',
    timeComplexity: 'O(n log n)',
    spaceComplexity: 'O(n)',
    codeCpp: `long long mergeCount(vector<int>& a, vector<int>& tmp, int l, int r) {
    if (l >= r) return 0;
    int m = l + (r - l) / 2;
    long long inv = mergeCount(a, tmp, l, m) + mergeCount(a, tmp, m + 1, r);
    int i = l, j = m + 1, k = l;
    while (i <= m && j <= r) {
        if (a[i] <= a[j]) {
            tmp[k++] = a[i++];
        } else {
            inv += (m - i + 1);
            tmp[k++] = a[j++];
        }
    }
    while (i <= m) tmp[k++] = a[i++];
    while (j <= r) tmp[k++] = a[j++];
    for (int idx = l; idx <= r; idx++) a[idx] = tmp[idx];
    return inv;
}`,
  },
  {
    id: 'reverse-pairs',
    title: 'Reverse Pairs (arr[i] > 2 × arr[j])',
    lcNumber: 493,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/reverse-pairs/1',
    leetcodeUrl: 'https://leetcode.com/problems/reverse-pairs/',
    difficulty: 'Hard',
    pattern: 'Merge Sort + Two-Pointer Count',
    logicSlug: 'merge-sort',
    summary: 'Count cross-half reverse pairs in a separate linear pass BEFORE merging the two sorted halves.',
    problemStatement:
      'Count all pairs (i, j) such that i < j and nums[i] > 2LL * nums[j].',
    exampleInput: 'nums = [1, 3, 2, 3, 1]',
    exampleOutput: '2 ((3,1) and (3,1))',
    hints: [
      'Why separate counting from merging? Because a[i] > 2*a[j] differs from the merge condition a[i] <= a[j].',
      'Always cast to long long before multiplying by 2 to prevent 32-bit overflow!',
    ],
    approaches: [
      {
        name: 'Merge Sort + Separate Count Pass',
        tag: 'Optimal',
        time: 'O(n log n)',
        space: 'O(n)',
        explanation: 'Both left and right halves are sorted, so pointer j moves only right during counting.',
      },
    ],
    keyTakeaway: 'Whenever the pair condition differs from <=, add a separate two-pointer count pass right before merging.',
    timeComplexity: 'O(n log n)',
    spaceComplexity: 'O(n)',
    codeCpp: `int mergeReverse(vector<int>& a, vector<int>& tmp, int l, int r) {
    if (l >= r) return 0;
    int m = l + (r - l) / 2;
    int cnt = mergeReverse(a, tmp, l, m) + mergeReverse(a, tmp, m + 1, r);

    // Separate O(n) counting pass before merging
    int j = m + 1;
    for (int i = l; i <= m; i++) {
        while (j <= r && (long long)a[i] > 2LL * a[j]) j++;
        cnt += (j - (m + 1));
    }

    int i = l, k = l;
    j = m + 1;
    while (i <= m && j <= r) tmp[k++] = (a[i] <= a[j]) ? a[i++] : a[j++];
    while (i <= m) tmp[k++] = a[i++];
    while (j <= r) tmp[k++] = a[j++];
    for (int idx = l; idx <= r; idx++) a[idx] = tmp[idx];
    return cnt;
}`,
  },
  {
    id: 'count-smaller-after-self',
    title: 'Count of Smaller Numbers After Self',
    lcNumber: 315,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/count-smaller-on-right5903/1',
    leetcodeUrl: 'https://leetcode.com/problems/count-of-smaller-numbers-after-self/',
    difficulty: 'Hard',
    pattern: 'Merge Sort (Index Array)',
    logicSlug: 'merge-sort',
    summary: 'Sort an array of original indices; count how many right-half elements jumped ahead of each left-half element.',
    problemStatement:
      'For every index i, return how many elements strictly to its right (j > i) are smaller than nums[i].',
    exampleInput: 'nums = [5, 2, 6, 1]',
    exampleOutput: '[2, 1, 1, 0]',
    hints: [
      'Sort index array idx[0..n-1] instead of mutating nums so answers map back to original positions.',
      'Track rightCount = how many right-half elements have already been placed; whenever a left element is placed, add rightCount to ans[leftIdx]!',
    ],
    approaches: [
      {
        name: 'Merge Sort on Indices',
        tag: 'Optimal',
        time: 'O(n log n)',
        space: 'O(n)',
        explanation: 'Every time a left element is merged, rightCount equals the exact number of smaller right elements.',
      },
    ],
    keyTakeaway: 'Sorting indices lets you track original positions through any divide-and-conquer algorithm.',
    timeComplexity: 'O(n log n)',
    spaceComplexity: 'O(n)',
    codeCpp: `void mergeIdx(const vector<int>& nums, vector<int>& idx, vector<int>& tmp,
              vector<int>& ans, int l, int r) {
    if (l >= r) return;
    int m = l + (r - l) / 2;
    mergeIdx(nums, idx, tmp, ans, l, m);
    mergeIdx(nums, idx, tmp, ans, m + 1, r);

    int i = l, j = m + 1, k = l, rightMoved = 0;
    while (i <= m && j <= r) {
        if (nums[idx[j]] < nums[idx[i]]) {
            rightMoved++;
            tmp[k++] = idx[j++];
        } else {
            ans[idx[i]] += rightMoved;
            tmp[k++] = idx[i++];
        }
    }
    while (i <= m) { ans[idx[i]] += rightMoved; tmp[k++] = idx[i++]; }
    while (j <= r) tmp[k++] = idx[j++];
    for (int p = l; p <= r; p++) idx[p] = tmp[p];
}

vector<int> countSmaller(vector<int>& nums) {
    int n = nums.size();
    vector<int> idx(n), tmp(n), ans(n, 0);
    iota(idx.begin(), idx.end(), 0);
    if (n > 1) mergeIdx(nums, idx, tmp, ans, 0, n - 1);
    return ans;
}`,
  },
  {
    id: 'sort-linked-list',
    title: 'Sort a Linked List (Merge Sort)',
    lcNumber: 148,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/sort-a-linked-list/1',
    leetcodeUrl: 'https://leetcode.com/problems/sort-list/',
    difficulty: 'Medium',
    pattern: 'Merge Sort on List',
    logicSlug: 'merge-sort',
    summary: 'Split a linked list with slow/fast pointers and relink nodes in sorted order with zero array copies.',
    problemStatement:
      'Sort a singly linked list in ascending order in O(n log n) time.',
    exampleInput: 'head = 4 → 2 → 1 → 3',
    exampleOutput: '1 → 2 → 3 → 4',
    hints: [
      'Start fast = head->next so slow lands cleanly at the end of the left half (even for 2 nodes!).',
      'Cut the list with slow->next = nullptr before recursing.',
    ],
    approaches: [
      {
        name: 'Top-Down Merge Sort',
        tag: 'Optimal',
        time: 'O(n log n)',
        space: 'O(log n) call stack',
        explanation: 'Relinking pointers needs zero O(n) buffer array.',
      },
    ],
    keyTakeaway: 'Merge Sort is the king of linked-list sorting because splitting and merging never need random access.',
    timeComplexity: 'O(n log n)',
    spaceComplexity: 'O(log n)',
    codeCpp: `ListNode* mergeLists(ListNode* a, ListNode* b) {
    ListNode dummy(0), *tail = &dummy;
    while (a && b) {
        if (a->val <= b->val) { tail->next = a; a = a->next; }
        else { tail->next = b; b = b->next; }
        tail = tail->next;
    }
    tail->next = a ? a : b;
    return dummy.next;
}

ListNode* sortList(ListNode* head) {
    if (!head || !head->next) return head;
    ListNode *slow = head, *fast = head->next;
    while (fast && fast->next) {
        slow = slow->next;
        fast = fast->next->next;
    }
    ListNode* right = slow->next;
    slow->next = nullptr;
    return mergeLists(sortList(head), sortList(right));
}`,
  },
  {
    id: 'merge-two-sorted-arrays-gap',
    title: 'Merge Two Sorted Arrays Without Extra Space',
    gfgUrl: 'https://www.geeksforgeeks.org/problems/merge-two-sorted-arrays-1587115620/1',
    difficulty: 'Hard',
    pattern: 'Gap Method / Shell Pass',
    logicSlug: 'merge-sort',
    summary: 'Compare pairs at shrinking distance gap = ceil(gap / 2) across the combined virtual array in O(1) space.',
    problemStatement:
      'Given two sorted arrays a (size n) and b (size m), rearrange them in-place so a holds the smallest n sorted elements and b holds the largest m sorted elements.',
    exampleInput: 'a = [2, 4, 7, 10], b = [2, 3]',
    exampleOutput: 'a = [2, 2, 3, 4], b = [7, 10]',
    hints: [
      'Start with gap = (n + m + 1) / 2 and shrink via (gap + 1) / 2 after each pass.',
      'Always handle the final pass where gap == 1, then stop.',
    ],
    approaches: [
      {
        name: 'Swap Ends + Sort Both',
        tag: 'Better',
        time: 'O(min(n,m) + n log n + m log m)',
        space: 'O(1)',
        explanation: 'Swap largest elements of a with smallest of b until ordered, then sort both.',
      },
      {
        name: 'Gap Method',
        tag: 'Optimal',
        time: 'O((n + m) log(n + m))',
        space: 'O(1)',
        explanation: 'Shrink the comparison stride by half each pass like Shell Sort.',
      },
    ],
    keyTakeaway: 'Gap = ceil((n + m)/2) turns out-of-place merge into clean O(1) auxiliary space.',
    timeComplexity: 'O((n+m) log(n+m))',
    spaceComplexity: 'O(1)',
    codeCpp: `void mergeWithoutExtraSpace(vector<int>& a, vector<int>& b) {
    int n = a.size(), m = b.size(), total = n + m;
    int gap = (total + 1) / 2;
    auto get = [&](int idx) -> int& {
        return idx < n ? a[idx] : b[idx - n];
    };
    while (gap > 0) {
        for (int i = 0, j = gap; j < total; i++, j++) {
            if (get(i) > get(j)) swap(get(i), get(j));
        }
        if (gap == 1) break;
        gap = (gap + 1) / 2;
    }
}`,
  },

  // ── 3. quick-sort-and-select ──────────────────────────────────
  {
    id: 'quick-sort-impl',
    title: 'Quick Sort (Randomized Partition)',
    gfgUrl: 'https://www.geeksforgeeks.org/problems/quick-sort/1',
    difficulty: 'Medium',
    pattern: 'Quick Sort / Partition',
    logicSlug: 'quick-sort-and-select',
    summary: 'Pick a random pivot, partition smaller values left and larger right in-place, and recurse on both sides.',
    problemStatement:
      'Sort an array in-place using Quick Sort with randomized pivot selection to guard against sorted-input O(n²) degeneration.',
    exampleInput: 'arr = [4, 1, 3, 9, 7]',
    exampleOutput: '[1, 3, 4, 7, 9]',
    hints: [
      'Swapping a random index in [l, r] into r before Lomuto partition prevents worst-case sorted arrays.',
      'Hoare partition does ~3× fewer swaps than Lomuto.',
    ],
    approaches: [
      {
        name: 'Randomized Lomuto Quick Sort',
        tag: 'Optimal',
        time: 'O(n log n) expected',
        space: 'O(log n) stack',
        explanation: 'In-place and cache-friendly; unstable.',
      },
    ],
    keyTakeaway: 'Never pick a fixed first/last pivot on untrusted input — randomize (or use median-of-three).',
    timeComplexity: 'O(n log n) avg / O(n²) worst',
    spaceComplexity: 'O(log n)',
    codeCpp: `int partition(vector<int>& a, int l, int r) {
    int pivotIdx = l + rand() % (r - l + 1);
    swap(a[pivotIdx], a[r]);
    int pivot = a[r], write = l;
    for (int i = l; i < r; i++) {
        if (a[i] <= pivot) swap(a[write++], a[i]);
    }
    swap(a[write], a[r]);
    return write;
}

void quickSort(vector<int>& a, int l, int r) {
    if (l >= r) return;
    int p = partition(a, l, r);
    quickSort(a, l, p - 1);
    quickSort(a, p + 1, r);
}`,
  },
  {
    id: 'kth-smallest-quickselect',
    title: 'Kth Smallest Element (Quickselect)',
    gfgUrl: 'https://www.geeksforgeeks.org/problems/kth-smallest-element5635/1',
    difficulty: 'Medium',
    pattern: 'Quickselect',
    logicSlug: 'quick-sort-and-select',
    summary: 'Partition like Quick Sort, then recurse into ONLY the single half containing target index k − 1.',
    problemStatement:
      'Given an unsorted array and integer k (1-indexed), find the k-th smallest element without sorting the entire array.',
    exampleInput: 'arr = [7, 10, 4, 3, 20, 15], k = 3',
    exampleOutput: '7',
    hints: [
      'After partitioning, the pivot is already at its final sorted index p.',
      'Compare p with k − 1: discard the other half immediately!',
    ],
    approaches: [
      {
        name: 'Sort Entire Array',
        tag: 'Brute',
        time: 'O(n log n)',
        space: 'O(1)',
        explanation: 'Return arr[k - 1] after sorting.',
      },
      {
        name: 'Max-Heap of Size k',
        tag: 'Better',
        time: 'O(n log k)',
        space: 'O(k)',
        explanation: 'Safe worst-case guarantee without modifying the array.',
      },
      {
        name: 'Randomized Quickselect',
        tag: 'Optimal',
        time: 'O(n) expected',
        space: 'O(1)',
        explanation: 'Shrinking the search range geometrically sums to ~2n work.',
      },
    ],
    keyTakeaway: 'C++ ships Quickselect built-in as std::nth_element(a.begin(), a.begin() + k - 1, a.end()).',
    timeComplexity: 'O(n) expected',
    spaceComplexity: 'O(1)',
    codeCpp: `int kthSmallest(vector<int>& a, int k) {
    int l = 0, r = (int)a.size() - 1, target = k - 1;
    while (l <= r) {
        int pivotIdx = l + rand() % (r - l + 1);
        swap(a[pivotIdx], a[r]);
        int pivot = a[r], p = l;
        for (int i = l; i < r; i++) {
            if (a[i] <= pivot) swap(a[p++], a[i]);
        }
        swap(a[p], a[r]);
        if (p == target) return a[p];
        if (p < target) l = p + 1;
        else r = p - 1;
    }
    return -1;
}`,
  },
  {
    id: 'kth-largest-quickselect',
    title: 'Kth Largest Element in an Array',
    lcNumber: 215,
    leetcodeUrl: 'https://leetcode.com/problems/kth-largest-element-in-an-array/',
    difficulty: 'Medium',
    pattern: 'Quickselect / 3-Way',
    logicSlug: 'quick-sort-and-select',
    summary: 'Convert "kth largest" to index (n − k) and use 3-way partition so duplicate-heavy inputs stay fast.',
    problemStatement:
      'Given an integer array nums and integer k, return the k-th largest element in sorted order (not the k-th distinct element).',
    exampleInput: 'nums = [3, 2, 1, 5, 6, 4], k = 2',
    exampleOutput: '5',
    hints: [
      'kth largest equals index target = n - k in ascending order.',
      '3-way partition (< pivot, == pivot, > pivot) destroys the all-duplicates O(n²) trap!',
    ],
    approaches: [
      {
        name: 'Min-Heap of Size k',
        tag: 'Better',
        time: 'O(n log k)',
        space: 'O(k)',
        explanation: 'Push every element, pop when size > k, return top.',
      },
      {
        name: '3-Way Quickselect',
        tag: 'Optimal',
        time: 'O(n) expected',
        space: 'O(1)',
        explanation: 'Return immediately if target lands anywhere inside the equal band [lt, gt].',
      },
    ],
    keyTakeaway: '3-way partitioning turns duplicate-filled arrays from O(n²) into O(n)!',
    timeComplexity: 'O(n) expected',
    spaceComplexity: 'O(1)',
    codeCpp: `int findKthLargest(vector<int>& a, int k) {
    int l = 0, r = (int)a.size() - 1, target = (int)a.size() - k;
    while (l <= r) {
        int pivot = a[l + rand() % (r - l + 1)];
        int lt = l, i = l, gt = r;
        while (i <= gt) {
            if (a[i] < pivot) swap(a[lt++], a[i++]);
            else if (a[i] > pivot) swap(a[i], a[gt--]);
            else i++;
        }
        if (target >= lt && target <= gt) return pivot;
        if (target < lt) r = lt - 1;
        else l = gt + 1;
    }
    return -1;
}`,
  },
  {
    id: 'sort-colors-dnf',
    title: 'Sort 0s, 1s and 2s (Dutch National Flag)',
    lcNumber: 75,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/sort-an-array-of-0s-1s-and-2s4231/1',
    leetcodeUrl: 'https://leetcode.com/problems/sort-colors/',
    difficulty: 'Medium',
    pattern: '3-Way Partition',
    logicSlug: 'quick-sort-and-select',
    summary: 'Partition into three zones [0..lo-1]=0, [lo..mid-1]=1, [hi+1..n-1]=2 in one linear pass.',
    problemStatement:
      'Sort an array containing only 0, 1, and 2 in-place in a single pass with O(1) extra space.',
    exampleInput: 'nums = [2, 0, 2, 1, 1, 0]',
    exampleOutput: '[0, 0, 1, 1, 2, 2]',
    hints: [
      'When swapping with lo, advance both lo and mid (you know what came back is a 1).',
      'When swapping with hi, decrement ONLY hi — the swapped-in value is unexamined!',
    ],
    approaches: [
      {
        name: 'Counting 0s, 1s, 2s',
        tag: 'Better',
        time: 'O(n) two passes',
        space: 'O(1)',
        explanation: 'Count each value, then overwrite the array.',
      },
      {
        name: 'Dutch National Flag',
        tag: 'Optimal',
        time: 'O(n) one pass',
        space: 'O(1)',
        explanation: 'Exact same 3-way partition core used inside production Quick Sort.',
      },
    ],
    keyTakeaway: 'Never advance mid after swapping with hi — inspect the incoming element first.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    codeCpp: `void sortColors(vector<int>& a) {
    int lo = 0, mid = 0, hi = (int)a.size() - 1;
    while (mid <= hi) {
        if (a[mid] == 0) swap(a[lo++], a[mid++]);
        else if (a[mid] == 1) mid++;
        else swap(a[mid], a[hi--]);
    }
}`,
  },
];

export const sortingTopic: DsaTopic = {
  slug: 'sorting',
  name: 'Sorting Algorithms',
  shortName: 'Sorting',
  phase: 1,
  phaseLabel: 'Phase 1 · Foundations',
  days: '3 Days',
  targetProblems: 28,
  order: 4,
  summary:
    'Every sorting algorithm from Bubble, Selection, and Insertion Sort to Merge, Quick (Lomuto/Hoare/3-way), Heap, Counting, Radix, Bucket Sort, custom comparators, C++ std::sort internals (Introsort), and interval scheduling.',
  heroTagline: 'Choose the right sort by stability, memory budget, and key range.',
  workedExample: {
    title: 'Merge Sort — Divide Until Trivial, Then Zip Together',
    analogy:
      'Sorting 8 messy exam papers is hard. Splitting them down to piles of 1 paper makes each pile already sorted! Then repeatedly zip two sorted piles together by always picking the smaller top paper.',
    input: 'nums = [5, 2, 3, 1]',
    steps: [
      'Split in half: [5, 2] and [3, 1]. Split again: [5], [2], [3], [1].',
      'Merge pairs: [5]+[2] → [2, 5] and [3]+[1] → [1, 3].',
      'Final merge: pick min(2,1)=1, min(2,3)=2, min(5,3)=3, then 5 → [1, 2, 3, 5].',
    ],
    output: '[1, 2, 3, 5]',
    whyItClicks:
      'log₂(n) split levels × O(n) merge work per level guarantees O(n log n) even on worst-case reversed arrays.',
  },
  prerequisites: ['Time & Space Complexity', 'Arrays (swapping, partitioning)', 'Recursion basics'],
  coreIdeas: [
    'Stability (equal items keep original order) & in-place space',
    'Elementary O(n²) sorts & why Insertion Sort shines on tiny arrays',
    'Merge Sort divide-and-conquer counting (inversions, reverse pairs)',
    'Quick Sort 3-way partition & O(n) Quickselect',
    'Heap, Counting, Radix & Bucket Sort (beating Ω(n log n))',
    'Strict weak ordering comparators & interval scheduling',
  ],
  conceptMap: {
    overview:
      'Start with the three simple O(n²) sorts to grasp stability and swaps, master O(n log n) comparison sorts and Quickselect, break past the comparison bound with buckets/digits, then apply sorting to comparators and intervals.',
    nodes: [
      {
        id: 'elem',
        step: 1,
        label: 'Elementary Sorts',
        layer: 'Foundation',
        role: 'Bubble, Selection & Insertion Sort: swaps, adaptivity, and stability.',
        tags: ['O(n²)', 'Adaptive'],
        logicSlug: 'elementary-sorts',
        x: 16,
        y: 22,
      },
      {
        id: 'merge',
        step: 2,
        label: 'Merge Sort',
        layer: 'Pattern',
        role: 'Stable O(n log n) divide-and-conquer; powers Inversions & Linked Lists.',
        tags: ['Stable', 'O(n) aux'],
        logicSlug: 'merge-sort',
        x: 50,
        y: 18,
      },
      {
        id: 'quick',
        step: 3,
        label: 'Quick & Select',
        layer: 'Pattern',
        role: 'Cache-friendly in-place partitioning, 3-way DNF, and O(n) Quickselect.',
        tags: ['In-place', 'Pivot'],
        logicSlug: 'quick-sort-and-select',
        x: 84,
        y: 22,
      },
      {
        id: 'noncomp',
        step: 4,
        label: 'Heap / Count / Radix',
        layer: 'Technique',
        role: 'O(1)-space Heap Sort and linear Counting/Radix/Bucket sorts.',
        tags: ['O(n+k)', 'Buckets'],
        logicSlug: 'heap-and-non-comparison',
        x: 24,
        y: 74,
      },
      {
        id: 'comp',
        step: 5,
        label: 'Custom Comparators',
        layer: 'Application',
        role: 'Strict weak ordering, std::sort (Introsort), and cycle swaps.',
        tags: ['a+b > b+a', 'Cycles'],
        logicSlug: 'custom-comparators',
        x: 56,
        y: 76,
      },
      {
        id: 'intervals',
        step: 6,
        label: 'Interval Sorting',
        layer: 'Application',
        role: 'Sort by start or end time to merge overlaps and schedule rooms.',
        tags: ['Greedy', 'Sweep'],
        logicSlug: 'interval-sorting',
        x: 86,
        y: 72,
      },
    ],
    edges: [
      { from: 'elem', to: 'merge', label: 'beat O(n²)' },
      { from: 'merge', to: 'quick', label: 'in-place' },
      { from: 'elem', to: 'noncomp', label: 'no comparisons' },
      { from: 'quick', to: 'comp', label: 'std::sort' },
      { from: 'comp', to: 'intervals', label: 'sort events' },
    ],
  },
  logics: [
    {
      slug: 'elementary-sorts',
      title: 'Bubble, Selection & Insertion Sort',
      subtitle: 'Understanding Swaps, Stability & Adaptivity',
      summary:
        'Learn how the three classic O(n²) sorts work, when each finishes early in O(n), and why C++ std::sort still runs Insertion Sort on small subarrays.',
      intuition:
        'Bubble pushes the largest item right each pass. Selection finds the smallest item and writes it once. Insertion slides each new card into its sorted hand — blazing fast when data is nearly sorted!',
      whenToUse: [
        'Very small arrays (n <= 16..32): Insertion Sort wins on raw speed',
        'Nearly sorted input: Bubble (early-exit) and Insertion run near O(n)',
        'Costly writes (flash memory): Selection Sort does at most n − 1 swaps',
      ],
      keyInvariants: [
        'Bubble Sort: after pass i, the last i + 1 elements are in their final spots.',
        'Selection Sort: after pass i, the first i + 1 elements are finalized.',
        'Insertion Sort: prefix [0..i] is always sorted relative to itself.',
      ],
      pitfalls: [
        'Using >= instead of > in Bubble or Insertion Sort destroys stability.',
        'Forgetting the swapped flag makes Bubble Sort O(n²) even on sorted input.',
        'Thinking Selection Sort is stable (long swaps move equal keys past each other!).',
      ],
      timeComplexity: 'O(n²) worst / O(n) adaptive',
      spaceComplexity: 'O(1)',
      templateTitle: 'Insertion Sort (Used Inside Introsort)',
      templateCpp: `void insertionSort(vector<int>& a, int l, int r) {
    for (int i = l + 1; i <= r; i++) {
        int key = a[i], j = i - 1;
        while (j >= l && a[j] > key) {
            a[j + 1] = a[j];
            j--;
        }
        a[j + 1] = key;
    }
}`,
      flowOverview: 'Watch Insertion Sort insert 2 into the sorted prefix [3, 5, 8].',
      arrayTrace: {
        title: 'Insertion Sort Inserting 2 into [3, 5, 8, 2]',
        subtitle: 'Shift larger elements right until key = 2 finds index 0',
        frames: [
          { label: 'Pick key=2', values: [3, 5, 8, 2], pointers: { i: 3 }, highlight: [3], note: 'Sorted prefix is [3, 5, 8]. Save key = 2.', stateChips: ['key = 2'] },
          { label: 'Shift 8', values: [3, 5, 8, 8], pointers: { j: 2 }, swapped: [2, 3], note: '8 > 2 → shift 8 to index 3.', stateChips: ['key = 2', 'j = 1'] },
          { label: 'Shift 5, 3', values: [3, 3, 5, 8], pointers: { j: 0 }, swapped: [0, 1, 2], note: '5 > 2 and 3 > 2 → both shift right.', stateChips: ['key = 2', 'j = -1'] },
          { label: 'Place key', values: [2, 3, 5, 8], highlight: [0], note: 'Drop key = 2 at j + 1 = 0. Prefix [2, 3, 5, 8] is sorted!', stateChips: ['sorted!'] },
        ],
      },
      flowSteps: [
        { step: 1, title: 'Save Key', state: 'key = a[i]', input: 'next item', output: 'free slot at i', detail: 'Treat [0..i-1] as already sorted.', complexity: 'O(1)', intensity: 30 },
        { step: 2, title: 'Shift Larger Right', state: 'a[j] > key', input: 'walk left', output: 'open gap', detail: 'Strict > keeps equal elements in original order (stable).', complexity: 'O(i) worst', intensity: 72 },
        { step: 3, title: 'Drop Key', state: 'a[j+1] = key', input: 'gap found', output: 'sorted [0..i]', detail: 'Nearly sorted arrays stop the inner loop immediately → O(n).', complexity: 'O(1)', intensity: 90 },
      ],
    },
    {
      slug: 'merge-sort',
      title: 'Merge Sort & Divide-and-Conquer Counting',
      subtitle: 'Guaranteed O(n log n) · Stable',
      summary:
        'Split in half recursively, sort both halves, and merge stably in linear time. The same merge step solves Inversions, Reverse Pairs, Count Smaller After Self, and Linked List sorting.',
      intuition:
        'Merging two sorted lists takes one pass. Using <= when picking from the left half keeps equal keys in original order (stable!). Anytime you need cross-half pair counts, count them during that exact linear pass.',
      whenToUse: [
        'Guaranteed worst-case O(n log n) with stability',
        'Sorting linked lists without extra array copies',
        'Counting ordered pairs (i < j) with a comparison rule',
      ],
      keyInvariants: [
        'Recurrence T(n) = 2T(n/2) + O(n) → Θ(n log n) in best, average, and worst cases.',
        'At merge time, both [l..m] and [m+1..r] are already sorted.',
        'Always copy back using a[idx] = tmp[idx] only over [l..r].',
      ],
      pitfalls: [
        'Using < instead of <= breaks stability.',
        'Allocating a new vector<int> inside every recursive call wastes huge overhead (pass one shared tmp buffer).',
        'Trying to count Reverse Pairs inside the merge if-condition instead of a separate linear pass.',
      ],
      timeComplexity: 'O(n log n) always',
      spaceComplexity: 'O(n)',
      templateTitle: 'Merge Sort with Reusable Temp Buffer',
      templateCpp: `void mergeSort(vector<int>& a, vector<int>& tmp, int l, int r) {
    if (l >= r) return;
    int m = l + (r - l) / 2;
    mergeSort(a, tmp, l, m);
    mergeSort(a, tmp, m + 1, r);

    int i = l, j = m + 1, k = l;
    while (i <= m && j <= r) {
        tmp[k++] = (a[i] <= a[j]) ? a[i++] : a[j++];
    }
    while (i <= m) tmp[k++] = a[i++];
    while (j <= r) tmp[k++] = a[j++];
    for (int idx = l; idx <= r; idx++) a[idx] = tmp[idx];
}`,
      flowOverview: 'Watch two sorted halves [2, 5] and [1, 3] merge stably.',
      arrayTrace: {
        title: 'Merging [2, 5] and [1, 3]',
        subtitle: 'Always pick the smaller front element (left wins ties)',
        frames: [
          { label: 'Pick 1', values: [2, 5, 1, 3], pointers: { i: 0, j: 2 }, highlight: [2], note: '1 < 2 → write 1, advance j.', stateChips: ['tmp = [1]'] },
          { label: 'Pick 2', values: [2, 5, 1, 3], pointers: { i: 0, j: 3 }, highlight: [0], note: '2 <= 3 → write 2, advance i.', stateChips: ['tmp = [1, 2]'] },
          { label: 'Pick 3', values: [2, 5, 1, 3], pointers: { i: 1, j: 3 }, highlight: [3], note: '3 < 5 → write 3, advance j.', stateChips: ['tmp = [1, 2, 3]'] },
          { label: 'Copy Left', values: [1, 2, 3, 5], highlight: [0, 1, 2, 3], note: 'Right finished → append 5 and copy back.', stateChips: ['sorted = [1,2,3,5]'] },
        ],
      },
      flowSteps: [
        { step: 1, title: 'Divide', state: 'm = l + (r-l)/2', input: '[l..r]', output: '2 halves', detail: 'Recursion tree has exactly log₂ n levels.', complexity: 'O(log n) depth', intensity: 40 },
        { step: 2, title: 'Optional Count Pass', state: 'two pointers', input: 'sorted halves', output: 'pair count', detail: 'For rules like a[i] > 2*a[j], count before merging.', complexity: 'O(n) / level', intensity: 72 },
        { step: 3, title: 'Stable Merge', state: 'a[i] <= a[j]', input: '2 sorted runs', output: '1 sorted run', detail: 'Total work across every level sums to O(n).', complexity: 'O(n) / level', intensity: 92 },
      ],
    },
    {
      slug: 'quick-sort-and-select',
      title: 'Quick Sort, 3-Way Partition & Quickselect',
      subtitle: 'In-Place Speed & Linear Selection',
      summary:
        'Partition around a random pivot for fast cache-friendly sorting, upgrade to 3-way Dutch National Flag partition to handle duplicates, and discard one half for O(n) Quickselect.',
      intuition:
        'Once you place a pivot at its final home (all smaller left, all larger right), it never moves again! Quick Sort fixes both sides. Quickselect only walks into the side that contains index k.',
      whenToUse: [
        'Fastest general-purpose in-place array sorting (with randomized or median-of-3 pivot)',
        'Finding the k-th smallest/largest element in O(n) expected time',
        '3-way sorting of small categories (0s, 1s, 2s / duplicate-heavy arrays)',
      ],
      keyInvariants: [
        'Lomuto: [l..write-1] <= pivot, [write..i-1] > pivot.',
        'Hoare: fewer swaps (~3× faster in practice), returns split index where left <= pivot <= right.',
        '3-Way DNF: [l..lt-1] < pivot, [lt..i-1] == pivot, [gt+1..r] > pivot.',
      ],
      pitfalls: [
        'Fixed pivot (always last element) hits O(n²) on already-sorted input!',
        'Standard 2-way Lomuto hits O(n²) when all elements are equal (use 3-way or Hoare).',
        'In DNF, incrementing mid after swapping with hi skips checking the swapped-in value.',
      ],
      timeComplexity: 'O(n log n) avg / O(n) Select',
      spaceComplexity: 'O(log n) stack',
      templateTitle: 'Dutch National Flag / 3-Way Partition',
      templateCpp: `// Partition a[l..r] into (< pivot), (== pivot), (> pivot):
int lt = l, i = l, gt = r;
int pivot = a[l + rand() % (r - l + 1)];
while (i <= gt) {
    if (a[i] < pivot) swap(a[lt++], a[i++]);
    else if (a[i] > pivot) swap(a[i], a[gt--]);
    else i++;
}`,
      flowOverview: 'Watch Dutch National Flag sort [2, 0, 1, 2, 0] in one pass.',
      arrayTrace: {
        title: 'Dutch National Flag on [2, 0, 1, 2, 0]',
        subtitle: '0s go left of lo, 2s go right of hi, 1s stay in the middle',
        frames: [
          { label: 'Start', values: [2, 0, 1, 2, 0], pointers: { lo: 0, mid: 0, hi: 4 }, highlight: [0], note: 'a[0]==2 → swap with hi(4), shrink hi only!', stateChips: ['lo=0, mid=0, hi=4'] },
          { label: 'Check 0', values: [0, 0, 1, 2, 2], pointers: { lo: 0, mid: 0, hi: 3 }, swapped: [0, 4], note: 'Now a[0]==0 → swap with lo, advance both lo & mid.', stateChips: ['lo=1, mid=1, hi=3'] },
          { label: 'Check 0, 1', values: [0, 0, 1, 2, 2], pointers: { lo: 2, mid: 3, hi: 3 }, highlight: [1, 2], note: '0 advances lo+mid; 1 advances mid only.', stateChips: ['lo=2, mid=3, hi=3'] },
          { label: 'Done', values: [0, 0, 1, 2, 2], pointers: { lo: 2, mid: 3, hi: 2 }, highlight: [0, 1, 2, 3, 4], note: 'a[3]==2 swaps with itself, hi becomes 2 < mid → sorted!', stateChips: ['complete!'] },
        ],
      },
      flowSteps: [
        { step: 1, title: 'Randomize Pivot', state: 'rand() % len', input: '[l..r]', output: 'balanced split', detail: 'Prevents adversarial sorted/reversed inputs from hitting O(n²).', complexity: 'O(1)', intensity: 35 },
        { step: 2, title: '3-Way Partition', state: '<, ==, >', input: 'single pass', output: 'band [lt..gt]', detail: 'Duplicates stay grouped in the middle and are never recursed on.', complexity: 'O(n)', intensity: 82 },
        { step: 3, title: 'Recurse / Select', state: '1 or 2 sides', input: 'band bounds', output: 'sorted / kth', detail: 'Quick Sort recurses on both sides; Quickselect picks just one!', complexity: 'O(log n) avg', intensity: 92 },
      ],
    },
    {
      slug: 'heap-and-non-comparison',
      title: 'Heap, Counting, Radix & Bucket Sort',
      subtitle: 'O(1) Worst-Case Space & Breaking n log n',
      summary:
        'Use Heap Sort when you need strict O(n log n) time AND O(1) space. When keys are small integers, fixed-length digits, or evenly spread, Counting, Radix, and Bucket Sort drop all the way to linear time!',
      intuition:
        'Comparison sorts only ask "is a < b?" so they cannot beat Ω(n log n). Counting and Radix Sort peek directly at the key value or digits — placing items straight into numbered slots with zero comparisons!',
      whenToUse: [
        'Heap Sort: strict O(n log n) worst-case with O(1) extra memory (unstable)',
        'Counting Sort: integer keys in a small range [0..K] where K = O(n)',
        'Radix Sort: large non-negative integers sorted digit-by-digit using stable Counting Sort',
        'Bucket Sort: finding Maximum Gap or sorting uniform floats in [0, 1)',
      ],
      keyInvariants: [
        'Build max-heap bottom-up from i = n/2 - 1 down to 0 in O(n) total (not O(n log n)!).',
        'Counting Sort MUST iterate right-to-left when writing output to stay stable (required by Radix Sort!).',
        'Radix Sort runs in O(d · (n + base)) where d is the number of digits.',
      ],
      pitfalls: [
        'Using Counting Sort when max key is 10⁹ wastes gigabytes of RAM.',
        'Iterating left-to-right in Counting Sort breaks stability, which corrupts Radix Sort on higher digits!',
        'Forgetting negative offsets (minVal) in Counting Sort or Bucket Sort.',
      ],
      timeComplexity: 'O(n log n) Heap / O(n + k) Count',
      spaceComplexity: 'O(1) Heap / O(n + k) Count',
      templateTitle: 'Stable Counting Sort (Digit-Safe for Radix)',
      templateCpp: `void countingPass(vector<int>& a, int exp) {
    int n = a.size(), cnt[10] = {0};
    vector<int> out(n);
    for (int x : a) cnt[(x / exp) % 10]++;
    for (int d = 1; d < 10; d++) cnt[d] += cnt[d - 1];
    // Walk RIGHT TO LEFT to preserve stability!
    for (int i = n - 1; i >= 0; i--) {
        int d = (a[i] / exp) % 10;
        out[--cnt[d]] = a[i];
    }
    a = move(out);
}`,
      flowOverview: 'Radix Sort runs stable Counting Sort from the ones digit up to the highest digit.',
      flowSteps: [
        { step: 1, title: 'Count Frequencies', state: 'cnt[d]++', input: 'digit/key', output: 'bucket totals', detail: 'One linear scan counts how many items fall in each slot.', complexity: 'O(n)', intensity: 35 },
        { step: 2, title: 'Prefix Sums', state: 'cnt[d] += cnt[d-1]', input: 'totals', output: 'end positions', detail: 'Each bucket now knows the exact last index where it belongs.', complexity: 'O(k)', intensity: 60 },
        { step: 3, title: 'Place Backward', state: 'i = n-1 → 0', input: 'original order', output: 'stable sorted', detail: 'Right-to-left placement keeps ties in their prior digit order.', complexity: 'O(n)', intensity: 90 },
      ],
    },
    {
      slug: 'custom-comparators',
      title: 'Custom Comparators, std::sort & Cycle Swaps',
      subtitle: 'Strict Weak Ordering & C++ Introsort',
      summary:
        'Master C++ std::sort (Introsort: Quick + Heap + Insertion), std::stable_sort (Merge Sort), bug-free custom comparator lambdas, and permutation cycle counting for minimum swaps.',
      intuition:
        'A comparator answers strictly "must a come BEFORE b?" — returning false when a and b are equal. If you ever return true for equal items (using <=), std::sort can walk past array bounds and crash!',
      whenToUse: [
        'Multi-key sorting (e.g., frequency descending, then value ascending)',
        'Greedy ordering (e.g., Largest Number using a + b > b + a)',
        'Minimum swaps to transform an array into sorted order (permutation cycles)',
      ],
      keyInvariants: [
        'C++ std::sort uses Introsort: Quick Sort → switches to Heap Sort if depth > 2·log₂(n) → Insertion Sort for size <= 16.',
        'Always pass comparator arguments as const T& and return false when a equals b.',
        'A permutation cycle of length c needs exactly (c − 1) swaps to sort.',
      ],
      pitfalls: [
        'Writing <= or >= in a C++ comparator causes Undefined Behavior / segfaults!',
        'Returning true when a == b in Largest Number comparator (e.g., ["0","0"] or equal strings).',
        'Assuming std::sort is stable — use std::stable_sort when equal-key order matters.',
      ],
      timeComplexity: 'O(n log n)',
      spaceComplexity: 'O(log n) Introsort / O(n) stable_sort',
      templateTitle: 'Clean C++ Comparator Rules',
      templateCpp: `// 1. Multi-key sort: freq descending, then value ascending
sort(items.begin(), items.end(), [&](int a, int b) {
    if (freq[a] != freq[b]) return freq[a] > freq[b];
    return a < b; // strict '<', NEVER '<='!
});

// 2. Stable sort (keeps original order on ties):
stable_sort(words.begin(), words.end(), [](const string& a, const string& b) {
    return a.size() < b.size();
});`,
      flowOverview: 'Choose the right C++ STL sort function for your exact requirement.',
      flowSteps: [
        { step: 1, title: 'Need Stability?', state: 'stable_sort', input: 'tie order matters', output: 'O(n log n), O(n)', detail: 'Uses Merge Sort under the hood to preserve equal-key positions.', complexity: 'O(n log n)', intensity: 55 },
        { step: 2, title: 'Only Top-K / Median?', state: 'nth_element / partial_sort', input: 'partial order', output: 'O(n) / O(n log k)', detail: 'Never waste time sorting elements you will throw away.', complexity: 'O(n)', intensity: 78 },
        { step: 3, title: 'General Fastest Sort', state: 'std::sort', input: 'Introsort', output: 'O(n log n) worst', detail: 'Combines Quick Sort speed + Heap Sort worst-case safety + Insertion Sort finish.', complexity: 'O(n log n)', intensity: 92 },
      ],
    },
    {
      slug: 'interval-sorting',
      title: 'Interval Sorting & Sweep-Line Scheduling',
      subtitle: 'Turn Overlapping Time Ranges into Greedy Scans',
      summary:
        'Almost every interval problem collapses into one clean pass once sorted — sort by START time to merge overlaps, and sort by END time to pack maximum non-overlapping meetings.',
      intuition:
        'Sorting by start time guarantees that if interval i does not overlap the last merged block, NO later interval can overlap it either. Sorting by end time leaves the most remaining room for future meetings!',
      whenToUse: [
        'Merge Overlapping Intervals (sort by start time)',
        'Max Non-Overlapping Intervals / Min Removals (sort by end time)',
        'Minimum Meeting Rooms / Train Platforms (sort arrivals & departures separately)',
      ],
      keyInvariants: [
        'Merge rule: intervals overlap when next.start <= cur.end → cur.end = max(cur.end, next.end).',
        'Removal/Selection rule: sort by end ascending; keep next iff next.start >= lastEnd.',
        'Two-pointer sweep: arrival <= departure opens a room (+1); departure < arrival frees one (-1).',
      ],
      pitfalls: [
        'Sorting by start time when minimizing removals (fails on one huge interval [1, 100] covering many tiny ones!).',
        'Confusing strict < vs <= for touching endpoints (check problem statement carefully!).',
        'Overwriting cur.end = next.end instead of max(cur.end, next.end) when one interval sits inside another.',
      ],
      timeComplexity: 'O(n log n)',
      spaceComplexity: 'O(1) extra / O(n) output',
      templateTitle: 'Merge Intervals vs Activity Selection',
      templateCpp: `// A) Merge overlaps -> sort by START
sort(intervals.begin(), intervals.end());
vector<vector<int>> merged;
for (auto& iv : intervals) {
    if (merged.empty() || merged.back()[1] < iv[0]) merged.push_back(iv);
    else merged.back()[1] = max(merged.back()[1], iv[1]);
}

// B) Max non-overlapping -> sort by END
sort(intervals.begin(), intervals.end(), [](const auto& a, const auto& b) {
    return a[1] < b[1];
});`,
      flowOverview: 'Watch overlapping intervals [1,3], [2,6], [8,10] merge in one sorted pass.',
      arrayTrace: {
        title: 'Sorting by Start Time to Merge',
        subtitle: 'Compare next.start against merged.back().end',
        frames: [
          { label: 'Seed [1,3]', values: ['[1,3]', '[2,6]', '[8,10]'], highlight: [0], note: 'Output empty → push [1,3].', stateChips: ['out = [1,3]'] },
          { label: 'See [2,6]', values: ['[1,3]', '[2,6]', '[8,10]'], highlight: [1], swapped: [0, 1], note: '2 <= 3 (overlap!) → end = max(3, 6) = 6.', stateChips: ['out = [1,6]'] },
          { label: 'See [8,10]', values: ['[1,3]', '[2,6]', '[8,10]'], highlight: [2], note: '8 > 6 (gap!) → push new interval [8,10].', stateChips: ['out = [1,6], [8,10]'] },
        ],
      },
      flowSteps: [
        { step: 1, title: 'Sort Right Endpoint', state: 'start vs end', input: 'question goal', output: 'ordered ranges', detail: 'Merge → sort start. Maximize count → sort end. Peak concurrency → sweep line.', complexity: 'O(n log n)', intensity: 48 },
        { step: 2, title: 'One Linear Scan', state: 'compare ends', input: 'sorted events', output: 'final answer', detail: 'Never look back more than one active interval or pointer.', complexity: 'O(n)', intensity: 86 },
      ],
    },
  ],
  questions: [...coreSortingQuestions, ...sortingExtraQuestions],
};
