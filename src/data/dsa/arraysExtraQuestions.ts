import type { DsaQuestion } from './types';

export const arraysExtraQuestions: DsaQuestion[] = [
  // --- Beginner: Array Fundamentals ---
  {
    id: 'second-largest',
    title: 'Second Largest Element in Array',
    gfgUrl: 'https://www.geeksforgeeks.org/problems/second-largest3735/1',
    difficulty: 'Easy',
    pattern: 'Single Pass',
    logicSlug: 'array-basics',
    summary: 'Find the second largest distinct element in ONE O(n) scan without sorting.',
    problemStatement: 'Given an array of positive integers, return the second largest distinct element (or -1 if it does not exist).',
    exampleInput: 'arr = [12, 35, 1, 10, 34, 1]',
    exampleOutput: '34',
    hints: ['Track two variables: `largest` and `second`.', 'When `x > largest`, push old `largest` down into `second` before updating `largest`!'],
    approaches: [
      { name: 'Sort Array', tag: 'Brute', time: 'O(n log n)', space: 'O(1)', explanation: 'Sort descending and find the first element smaller than arr[0].' },
      { name: 'Two Variables Pass', tag: 'Optimal', time: 'O(n)', space: 'O(1)', explanation: 'Tracks largest and second largest in a single pass.' },
    ],
    keyTakeaway: 'Never sort just to get the top 2 values — track two variables in O(n) time and O(1) space.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    codeCpp: `int getSecondLargest(const vector<int>& arr) {
    int largest = -1, second = -1;
    for (int x : arr) {
        if (x > largest) {
            second = largest;
            largest = x;
        } else if (x < largest && x > second) {
            second = x;
        }
    }
    return second;
}`,
  },
  {
    id: 'check-sorted-array',
    title: 'Check if Array Is Sorted',
    lcNumber: 1752,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/check-if-an-array-is-sorted0701/1',
    leetcodeUrl: 'https://leetcode.com/problems/check-if-array-is-sorted-and-rotated/',
    difficulty: 'Easy',
    pattern: 'Single Pass',
    logicSlug: 'array-basics',
    summary: 'Verify non-decreasing order by comparing every neighbor pair in one O(n) loop.',
    problemStatement: 'Given an array arr[], check whether it is sorted in non-decreasing order.',
    exampleInput: 'arr = [10, 20, 30, 40, 50]',
    exampleOutput: 'true',
    hints: ['If any neighbor violates `arr[i] < arr[i - 1]`, stop immediately and return false.', 'For the rotated variant, allow at most ONE wrap-around drop `arr[i] > arr[(i + 1) % n]`.'],
    approaches: [
      { name: 'Neighbor Scan', tag: 'Optimal', time: 'O(n)', space: 'O(1)', explanation: 'One pass checking every adjacent pair.' },
    ],
    keyTakeaway: 'Order checks only need adjacent comparisons: if every neighbor is valid, the whole array is sorted.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    codeCpp: `bool isSorted(const vector<int>& arr) {
    for (int i = 1; i < (int)arr.size(); i++) {
        if (arr[i] < arr[i - 1]) return false;
    }
    return true;
}`,
  },
  {
    id: 'union-sorted-arrays',
    title: 'Union of Two Sorted Arrays',
    gfgUrl: 'https://www.geeksforgeeks.org/problems/union-of-two-sorted-arrays-1587115621/1',
    difficulty: 'Easy',
    pattern: 'Two Pointers',
    logicSlug: 'array-basics',
    summary: 'Merge two sorted arrays while skipping duplicates in O(n + m) time using two pointers.',
    problemStatement: 'Given two sorted arrays a[] and b[], return their sorted union containing only distinct elements.',
    exampleInput: 'a = [1, 2, 3, 4], b = [2, 3, 5]',
    exampleOutput: '[1, 2, 3, 4, 5]',
    hints: ['Always pick the smaller head element `a[i]` or `b[j]`.', 'Before pushing, check `res.empty() || res.back() != val` to skip duplicates!'],
    approaches: [
      { name: 'Insert into Set', tag: 'Brute', time: 'O((n+m) log(n+m))', space: 'O(n+m)', explanation: 'Ignores the fact that both arrays are already sorted.' },
      { name: 'Merge Two Pointers', tag: 'Optimal', time: 'O(n + m)', space: 'O(n + m) output', explanation: 'Scans each array once in sorted order.' },
    ],
    keyTakeaway: 'When two arrays are already sorted, merge them with two pointers instead of putting everything into a set.',
    timeComplexity: 'O(n + m)',
    spaceComplexity: 'O(n + m) output',
    codeCpp: `vector<int> findUnion(const vector<int>& a, const vector<int>& b) {
    vector<int> res;
    int i = 0, j = 0, n = a.size(), m = b.size();
    auto push = [&](int x) { if (res.empty() || res.back() != x) res.push_back(x); };
    while (i < n && j < m) {
        if (a[i] <= b[j]) push(a[i++]);
        else push(b[j++]);
    }
    while (i < n) push(a[i++]);
    while (j < m) push(b[j++]);
    return res;
}`,
  },
  {
    id: 'missing-number',
    title: 'Missing Number (Sum / XOR)',
    lcNumber: 268,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/missing-number-in-array1416/1',
    leetcodeUrl: 'https://leetcode.com/problems/missing-number/',
    difficulty: 'Easy',
    pattern: 'Math / XOR',
    logicSlug: 'array-basics',
    summary: 'Find the single missing number in 0..n (or 1..n) in O(n) time and O(1) space using XOR or Gauss sum.',
    problemStatement: 'Given an array containing n distinct numbers from [0, n], find the one missing number.',
    exampleInput: 'nums = [3, 0, 1]',
    exampleOutput: '2',
    hints: ['Formula `n*(n+1)/2 - sum` works with `long long`.', 'XOR cancels every matching pair (`x ^ x == 0`) with zero overflow risk!'],
    approaches: [
      { name: 'Boolean Visited Array', tag: 'Brute', time: 'O(n)', space: 'O(n)', explanation: 'Marks seen values in a helper array.' },
      { name: 'XOR Cancellation', tag: 'Optimal', time: 'O(n)', space: 'O(1)', explanation: 'XOR all indices 0..n and all array values — only the missing number remains.' },
    ],
    keyTakeaway: 'XOR finds a missing/unique item without any extra memory or integer overflow.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    codeCpp: `int missingNumber(const vector<int>& nums) {
    int xr = nums.size();
    for (int i = 0; i < (int)nums.size(); i++) {
        xr ^= i ^ nums[i  {
    id: 'intersection-sorted-arrays',
    title: 'Intersection of Two Sorted Arrays',
    lcNumber: 349,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/intersection-of-two-sorted-arrays/',
    leetcodeUrl: 'https://leetcode.com/problems/intersection-of-two-arrays/',
    difficulty: 'Easy',
    pattern: 'Two Pointers',
    logicSlug: 'array-basics',
    summary: 'Walk both sorted arrays together, advancing the smaller pointer and recording matches without duplicates.',
    problemStatement: 'Given two sorted arrays a[] and b[], return the distinct elements present in both arrays in sorted order.',
    exampleInput: 'a = [1, 2, 2, 3, 4], b = [2, 2, 4, 6]',
    exampleOutput: '[2, 4]',
    hints: ['Skip consecutive duplicates in a[] and b[] using `i > 0 && a[i] == a[i - 1]`.', 'When `a[i] == b[j]`, push once and advance BOTH pointers!'],
    approaches: [
      { name: 'Two-Pointer Walk', tag: 'Optimal', time: 'O(n + m)', space: 'O(1) extra', explanation: 'Scans each sorted array once with zero extra hash maps.' },
    ],
    keyTakeaway: 'Pairs seamlessly with Union of Two Sorted Arrays — same two-pointer pattern, different push rule.',
    timeComplexity: 'O(n + m)',
    spaceComplexity: 'O(1) extra',
    codeCpp: `vector<int> intersectionSorted(const vector<int>& a, const vector<int>& b) {
    vector<int> res;
    int i = 0, j = 0, n = a.size(), m = b.size();
    while (i < n && j < m) {
        if (i > 0 && a[i] == a[i - 1]) { i++; continue; }
        if (j > 0 && b[j] == b[j - 1]) { j++; continue; }
        if (a[i] < b[j]) i++;
        else if (a[i] > b[j]) j++;
        else { res.push_back(a[i]); i++; j++; }
    }
    return res;
}`,
  },
  {
    id: 'first-missing-positive',
    title: 'First Missing Positive (Cyclic Sort)',
    lcNumber: 41,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/smallest-positive-missing-number-1587115621/1',
    leetcodeUrl: 'https://leetcode.com/problems/first-missing-positive/',
    difficulty: 'Hard',
    pattern: 'Cyclic Sort',
    logicSlug: 'special-techniques',
    summary: 'Place every number `x` in `[1..n]` straight into its home index `x − 1` in O(n) time and O(1) space!',
    problemStatement: 'Given an unsorted integer array (may include negatives, zeros, and duplicates), find the smallest missing positive integer.',
    exampleInput: 'nums = [3, 4, -1, 1]',
    exampleOutput: '2',
    hints: ['While `nums[i]` is in `[1..n]` and `nums[nums[i] - 1] != nums[i]`, swap it to its home slot `nums[i] - 1`!', 'Then scan once: the first index `i` where `nums[i] != i + 1` gives the answer `i + 1`.'],
    approaches: [
      { name: 'Hash Set', tag: 'Better', time: 'O(n)', space: 'O(n)', explanation: 'Stores all values and checks 1, 2, 3…' },
      { name: 'Cyclic Sort (In-Place)', tag: 'Optimal', time: 'O(n)', space: 'O(1)', explanation: 'Each swap puts at least ONE item into its permanent home slot → ≤ n swaps total!' },
    ],
    keyTakeaway: 'Whenever values belong to [1..n], Cyclic Sort unlocks O(n) time and O(1) space cleanly.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    codeCpp: `int firstMissingPositive(vector<int>& nums) {
    int n = nums.size();
    for (int i = 0; i < n; i++) {
        while (nums[i] >= 1 && nums[i] <= n && nums[nums[i] - 1] != nums[i]) {
            swap(nums[i], nums[nums[i] - 1]);
        }
    }
    for (int i = 0; i < n; i++) {
        if (nums[i] != i + 1) return i + 1;
    }
    return n + 1;
}`,
  },
];
    }
    return xr;
}`,
  },
  {
    id: 'max-consecutive-ones',
    title: 'Max Consecutive Ones',
    lcNumber: 485,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/maximum-consecutive-1s-or-0s-in-a-binary-array/1',
    leetcodeUrl: 'https://leetcode.com/problems/max-consecutive-ones/',
    difficulty: 'Easy',
    pattern: 'Single Pass',
    logicSlug: 'array-basics',
    summary: 'Track a running streak of 1s and reset to 0 whenever a 0 appears.',
    problemStatement: 'Given a binary array, return the maximum number of consecutive 1s.',
    exampleInput: 'nums = [1, 1, 0, 1, 1, 1]',
    exampleOutput: '3',
    hints: ['Increment `streak` on 1, reset `streak = 0` on 0, update `best = max(best, streak)` each step.'],
    approaches: [
      { name: 'Running Streak', tag: 'Optimal', time: 'O(n)', space: 'O(1)', explanation: 'One clean scan.' },
    ],
    keyTakeaway: 'Simple streak counters beat nested loops for any contiguous run check.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    codeCpp: `int findMaxConsecutiveOnes(const vector<int>& nums) {
    int cur = 0, best = 0;
    for (int x : nums) {
        if (x == 1) best = max(best, ++cur);
        else cur = 0;
    }
    return best;
}`,
  },
  {
    id: 'single-number-array',
    title: 'Find Element Appearing Once',
    lcNumber: 136,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/unique-number-i1848/1',
    leetcodeUrl: 'https://leetcode.com/problems/single-number/',
    difficulty: 'Easy',
    pattern: 'XOR Cancellation',
    logicSlug: 'array-basics',
    summary: 'XOR every element in O(n) time and O(1) space — duplicates cancel out to 0.',
    problemStatement: 'Every element in a non-empty array appears twice except one. Find that single element.',
    exampleInput: 'nums = [4, 1, 2, 1, 2]',
    exampleOutput: '4',
    hints: ['Remember: `a ^ a = 0` and `a ^ 0 = a`. Order does not matter!'],
    approaches: [
      { name: 'Frequency Map', tag: 'Better', time: 'O(n)', space: 'O(n)', explanation: 'Counts frequencies in a hash map.' },
      { name: 'XOR Fold', tag: 'Optimal', time: 'O(n)', space: 'O(1)', explanation: 'All pairs cancel out, leaving only the unique number.' },
    ],
    keyTakeaway: 'Whenever every number appears twice except one, XOR solves it in O(n) / O(1).',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    codeCpp: `int singleNumber(const vector<int>& nums) {
    int ans = 0;
    for (int x : nums) ans ^= x;
    return ans;
}`,
  },
  {
    id: 'leaders-in-array',
    title: 'Leaders in an Array',
    gfgUrl: 'https://www.geeksforgeeks.org/problems/leaders-in-an-array-1587115620/1',
    difficulty: 'Easy',
    pattern: 'Right-to-Left Scan',
    logicSlug: 'array-basics',
    summary: 'Walk from right to left keeping `maxRight` — every element ≥ `maxRight` is a leader!',
    problemStatement: 'Return all elements greater than or equal to every element to their right (preserve original order).',
    exampleInput: 'arr = [16, 17, 4, 3, 5, 2]',
    exampleOutput: '[17, 5, 2]',
    hints: ['Looking right from left takes O(n²). Instead, flip direction and walk from right to left!'],
    approaches: [
      { name: 'Check Right Side', tag: 'Brute', time: 'O(n²)', space: 'O(1)', explanation: 'Inner loop checks every element to the right.' },
      { name: 'Suffix Max Scan', tag: 'Optimal', time: 'O(n)', space: 'O(1) extra', explanation: 'Tracks max seen from the right, then reverses the output.' },
    ],
    keyTakeaway: 'Whenever a question asks about "elements to the right", try scanning from right to left.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1) extra',
    codeCpp: `vector<int> leaders(const vector<int>& arr) {
    vector<int> res;
    int maxRight = INT_MIN;
    for (int i = (int)arr.size() - 1; i >= 0; i--) {
        if (arr[i] >= maxRight) {
            res.push_back(arr[i]);
            maxRight = arr[i  {
    id: 'intersection-sorted-arrays',
    title: 'Intersection of Two Sorted Arrays',
    lcNumber: 349,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/intersection-of-two-sorted-arrays/',
    leetcodeUrl: 'https://leetcode.com/problems/intersection-of-two-arrays/',
    difficulty: 'Easy',
    pattern: 'Two Pointers',
    logicSlug: 'array-basics',
    summary: 'Walk both sorted arrays together, advancing the smaller pointer and recording matches without duplicates.',
    problemStatement: 'Given two sorted arrays a[] and b[], return the distinct elements present in both arrays in sorted order.',
    exampleInput: 'a = [1, 2, 2, 3, 4], b = [2, 2, 4, 6]',
    exampleOutput: '[2, 4]',
    hints: ['Skip consecutive duplicates in a[] and b[] using `i > 0 && a[i] == a[i - 1]`.', 'When `a[i] == b[j]`, push once and advance BOTH pointers!'],
    approaches: [
      { name: 'Two-Pointer Walk', tag: 'Optimal', time: 'O(n + m)', space: 'O(1) extra', explanation: 'Scans each sorted array once with zero extra hash maps.' },
    ],
    keyTakeaway: 'Pairs seamlessly with Union of Two Sorted Arrays — same two-pointer pattern, different push rule.',
    timeComplexity: 'O(n + m)',
    spaceComplexity: 'O(1) extra',
    codeCpp: `vector<int> intersectionSorted(const vector<int>& a, const vector<int>& b) {
    vector<int> res;
    int i = 0, j = 0, n = a.size(), m = b.size();
    while (i < n && j < m) {
        if (i > 0 && a[i] == a[i - 1]) { i++; continue; }
        if (j > 0 && b[j] == b[j - 1]) { j++; continue; }
        if (a[i] < b[j]) i++;
        else if (a[i] > b[j]) j++;
        else { res.push_back(a[i]); i++; j++; }
    }
    return res;
}`,
  },
  {
    id: 'first-missing-positive',
    title: 'First Missing Positive (Cyclic Sort)',
    lcNumber: 41,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/smallest-positive-missing-number-1587115621/1',
    leetcodeUrl: 'https://leetcode.com/problems/first-missing-positive/',
    difficulty: 'Hard',
    pattern: 'Cyclic Sort',
    logicSlug: 'special-techniques',
    summary: 'Place every number `x` in `[1..n]` straight into its home index `x − 1` in O(n) time and O(1) space!',
    problemStatement: 'Given an unsorted integer array (may include negatives, zeros, and duplicates), find the smallest missing positive integer.',
    exampleInput: 'nums = [3, 4, -1, 1]',
    exampleOutput: '2',
    hints: ['While `nums[i]` is in `[1..n]` and `nums[nums[i] - 1] != nums[i]`, swap it to its home slot `nums[i] - 1`!', 'Then scan once: the first index `i` where `nums[i] != i + 1` gives the answer `i + 1`.'],
    approaches: [
      { name: 'Hash Set', tag: 'Better', time: 'O(n)', space: 'O(n)', explanation: 'Stores all values and checks 1, 2, 3…' },
      { name: 'Cyclic Sort (In-Place)', tag: 'Optimal', time: 'O(n)', space: 'O(1)', explanation: 'Each swap puts at least ONE item into its permanent home slot → ≤ n swaps total!' },
    ],
    keyTakeaway: 'Whenever values belong to [1..n], Cyclic Sort unlocks O(n) time and O(1) space cleanly.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    codeCpp: `int firstMissingPositive(vector<int>& nums) {
    int n = nums.size();
    for (int i = 0; i < n; i++) {
        while (nums[i] >= 1 && nums[i] <= n && nums[nums[i] - 1] != nums[i]) {
            swap(nums[i], nums[nums[i] - 1]);
        }
    }
    for (int i = 0; i < n; i++) {
        if (nums[i] != i + 1) return i + 1;
    }
    return n + 1;
}`,
  },
];
        }
    }
    reverse(res.begin(), res.end());
    return res;
}`,
  },

  // --- Prefix Sum & Hashing ---
  {
    id: 'longest-subarray-sum-k',
    title: 'Longest Subarray with Sum K',
    gfgUrl: 'https://www.geeksforgeeks.org/problems/longest-sub-array-with-sum-k0809/1',
    difficulty: 'Medium',
    pattern: 'Prefix Sum + HashMap',
    logicSlug: 'prefix-suffix',
    summary: 'Store the FIRST index of every prefix sum so `prefix − k` gives the longest subarray (even with negative numbers!).',
    problemStatement: 'Given an integer array (may contain negatives and zeros) and target k, find the length of the longest subarray summing to k.',
    exampleInput: 'arr = [10, 5, 2, 7, 1, -10], k = 15',
    exampleOutput: '6',
    hints: ['Only save `firstIdx[prefix] = i` if `prefix` is NOT already in the map (earlier start = longer subarray!).', 'Remember to handle `prefix == k` (`len = i + 1`).'],
    approaches: [
      { name: 'Sliding Window (Positives Only)', tag: 'Better', time: 'O(n)', space: 'O(1)', explanation: 'Works only if all numbers are non-negative.' },
      { name: 'Prefix Sum + First-Index Map', tag: 'Optimal', time: 'O(n)', space: 'O(n)', explanation: 'Handles positive, zero, AND negative elements cleanly!' },
    ],
    keyTakeaway: 'For longest subarray with sum K and negatives, store only the earliest occurrence of each prefix sum.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    codeCpp: `int longestSubarraySumK(const vector<int>& arr, int k) {
    unordered_map<long long, int> firstIdx;
    long long sum = 0;
    int best = 0;
    for (int i = 0; i < (int)arr.size(); i++) {
        sum += arr[i  {
    id: 'intersection-sorted-arrays',
    title: 'Intersection of Two Sorted Arrays',
    lcNumber: 349,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/intersection-of-two-sorted-arrays/',
    leetcodeUrl: 'https://leetcode.com/problems/intersection-of-two-arrays/',
    difficulty: 'Easy',
    pattern: 'Two Pointers',
    logicSlug: 'array-basics',
    summary: 'Walk both sorted arrays together, advancing the smaller pointer and recording matches without duplicates.',
    problemStatement: 'Given two sorted arrays a[] and b[], return the distinct elements present in both arrays in sorted order.',
    exampleInput: 'a = [1, 2, 2, 3, 4], b = [2, 2, 4, 6]',
    exampleOutput: '[2, 4]',
    hints: ['Skip consecutive duplicates in a[] and b[] using `i > 0 && a[i] == a[i - 1]`.', 'When `a[i] == b[j]`, push once and advance BOTH pointers!'],
    approaches: [
      { name: 'Two-Pointer Walk', tag: 'Optimal', time: 'O(n + m)', space: 'O(1) extra', explanation: 'Scans each sorted array once with zero extra hash maps.' },
    ],
    keyTakeaway: 'Pairs seamlessly with Union of Two Sorted Arrays — same two-pointer pattern, different push rule.',
    timeComplexity: 'O(n + m)',
    spaceComplexity: 'O(1) extra',
    codeCpp: `vector<int> intersectionSorted(const vector<int>& a, const vector<int>& b) {
    vector<int> res;
    int i = 0, j = 0, n = a.size(), m = b.size();
    while (i < n && j < m) {
        if (i > 0 && a[i] == a[i - 1]) { i++; continue; }
        if (j > 0 && b[j] == b[j - 1]) { j++; continue; }
        if (a[i] < b[j]) i++;
        else if (a[i] > b[j]) j++;
        else { res.push_back(a[i]); i++; j++; }
    }
    return res;
}`,
  },
  {
    id: 'first-missing-positive',
    title: 'First Missing Positive (Cyclic Sort)',
    lcNumber: 41,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/smallest-positive-missing-number-1587115621/1',
    leetcodeUrl: 'https://leetcode.com/problems/first-missing-positive/',
    difficulty: 'Hard',
    pattern: 'Cyclic Sort',
    logicSlug: 'special-techniques',
    summary: 'Place every number `x` in `[1..n]` straight into its home index `x − 1` in O(n) time and O(1) space!',
    problemStatement: 'Given an unsorted integer array (may include negatives, zeros, and duplicates), find the smallest missing positive integer.',
    exampleInput: 'nums = [3, 4, -1, 1]',
    exampleOutput: '2',
    hints: ['While `nums[i]` is in `[1..n]` and `nums[nums[i] - 1] != nums[i]`, swap it to its home slot `nums[i] - 1`!', 'Then scan once: the first index `i` where `nums[i] != i + 1` gives the answer `i + 1`.'],
    approaches: [
      { name: 'Hash Set', tag: 'Better', time: 'O(n)', space: 'O(n)', explanation: 'Stores all values and checks 1, 2, 3…' },
      { name: 'Cyclic Sort (In-Place)', tag: 'Optimal', time: 'O(n)', space: 'O(1)', explanation: 'Each swap puts at least ONE item into its permanent home slot → ≤ n swaps total!' },
    ],
    keyTakeaway: 'Whenever values belong to [1..n], Cyclic Sort unlocks O(n) time and O(1) space cleanly.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    codeCpp: `int firstMissingPositive(vector<int>& nums) {
    int n = nums.size();
    for (int i = 0; i < n; i++) {
        while (nums[i] >= 1 && nums[i] <= n && nums[nums[i] - 1] != nums[i]) {
            swap(nums[i], nums[nums[i] - 1]);
        }
    }
    for (int i = 0; i < n; i++) {
        if (nums[i] != i + 1) return i + 1;
    }
    return n + 1;
}`,
  },
];
        if (sum == k) best = i + 1;
        if (firstIdx.count(sum - k)) best = max(best, i - firstIdx[sum - k]);
        if (!firstIdx.count(sum)) firstIdx[sum] = i;
    }
    return best;
}`,
  },
  {
    id: 'subarrays-xor-k',
    title: 'Count Subarrays with Given XOR K',
    gfgUrl: 'https://www.geeksforgeeks.org/problems/count-subarray-with-given-xor/1',
    difficulty: 'Medium',
    pattern: 'Prefix XOR + HashMap',
    logicSlug: 'hashing',
    summary: 'Exact mirror of Subarray Sum = K: `prefixXor ^ k` tells you how many earlier starts give subarray XOR equal to k.',
    problemStatement: 'Given an array arr[] and integer k, count subarrays whose bitwise XOR equals k.',
    exampleInput: 'arr = [4, 2, 2, 6, 4], k = 6',
    exampleOutput: '4',
    hints: ['Seed `freq[0] = 1` before starting.', 'If `xr ^ prev == k`, then `prev = xr ^ k`!'],
    approaches: [
      { name: 'All Subarrays', tag: 'Brute', time: 'O(n²)', space: 'O(1)', explanation: 'Checks XOR of every subarray (i, j).' },
      { name: 'Prefix XOR + Frequency Map', tag: 'Optimal', time: 'O(n)', space: 'O(n)', explanation: 'Adds freq[xr ^ k] on every index.' },
    ],
    keyTakeaway: 'XOR works just like addition for prefix queries — just replace minus with `^`.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    codeCpp: `long long subarrayXor(const vector<int>& arr, int k) {
    unordered_map<int, int> freq;
    freq[0] = 1;
    int xr = 0;
    long long count = 0;
    for (int x : arr) {
        xr ^= x;
        if (freq.count(xr ^ k)) count += freq[xr ^ k  {
    id: 'intersection-sorted-arrays',
    title: 'Intersection of Two Sorted Arrays',
    lcNumber: 349,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/intersection-of-two-sorted-arrays/',
    leetcodeUrl: 'https://leetcode.com/problems/intersection-of-two-arrays/',
    difficulty: 'Easy',
    pattern: 'Two Pointers',
    logicSlug: 'array-basics',
    summary: 'Walk both sorted arrays together, advancing the smaller pointer and recording matches without duplicates.',
    problemStatement: 'Given two sorted arrays a[] and b[], return the distinct elements present in both arrays in sorted order.',
    exampleInput: 'a = [1, 2, 2, 3, 4], b = [2, 2, 4, 6]',
    exampleOutput: '[2, 4]',
    hints: ['Skip consecutive duplicates in a[] and b[] using `i > 0 && a[i] == a[i - 1]`.', 'When `a[i] == b[j]`, push once and advance BOTH pointers!'],
    approaches: [
      { name: 'Two-Pointer Walk', tag: 'Optimal', time: 'O(n + m)', space: 'O(1) extra', explanation: 'Scans each sorted array once with zero extra hash maps.' },
    ],
    keyTakeaway: 'Pairs seamlessly with Union of Two Sorted Arrays — same two-pointer pattern, different push rule.',
    timeComplexity: 'O(n + m)',
    spaceComplexity: 'O(1) extra',
    codeCpp: `vector<int> intersectionSorted(const vector<int>& a, const vector<int>& b) {
    vector<int> res;
    int i = 0, j = 0, n = a.size(), m = b.size();
    while (i < n && j < m) {
        if (i > 0 && a[i] == a[i - 1]) { i++; continue; }
        if (j > 0 && b[j] == b[j - 1]) { j++; continue; }
        if (a[i] < b[j]) i++;
        else if (a[i] > b[j]) j++;
        else { res.push_back(a[i]); i++; j++; }
    }
    return res;
}`,
  },
  {
    id: 'first-missing-positive',
    title: 'First Missing Positive (Cyclic Sort)',
    lcNumber: 41,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/smallest-positive-missing-number-1587115621/1',
    leetcodeUrl: 'https://leetcode.com/problems/first-missing-positive/',
    difficulty: 'Hard',
    pattern: 'Cyclic Sort',
    logicSlug: 'special-techniques',
    summary: 'Place every number `x` in `[1..n]` straight into its home index `x − 1` in O(n) time and O(1) space!',
    problemStatement: 'Given an unsorted integer array (may include negatives, zeros, and duplicates), find the smallest missing positive integer.',
    exampleInput: 'nums = [3, 4, -1, 1]',
    exampleOutput: '2',
    hints: ['While `nums[i]` is in `[1..n]` and `nums[nums[i] - 1] != nums[i]`, swap it to its home slot `nums[i] - 1`!', 'Then scan once: the first index `i` where `nums[i] != i + 1` gives the answer `i + 1`.'],
    approaches: [
      { name: 'Hash Set', tag: 'Better', time: 'O(n)', space: 'O(n)', explanation: 'Stores all values and checks 1, 2, 3…' },
      { name: 'Cyclic Sort (In-Place)', tag: 'Optimal', time: 'O(n)', space: 'O(1)', explanation: 'Each swap puts at least ONE item into its permanent home slot → ≤ n swaps total!' },
    ],
    keyTakeaway: 'Whenever values belong to [1..n], Cyclic Sort unlocks O(n) time and O(1) space cleanly.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    codeCpp: `int firstMissingPositive(vector<int>& nums) {
    int n = nums.size();
    for (int i = 0; i < n; i++) {
        while (nums[i] >= 1 && nums[i] <= n && nums[nums[i] - 1] != nums[i]) {
            swap(nums[i], nums[nums[i] - 1]);
        }
    }
    for (int i = 0; i < n; i++) {
        if (nums[i] != i + 1) return i + 1;
    }
    return n + 1;
}`,
  },
];
        freq[xr]++;
    }
    return count;
}`,
  },
  {
    id: 'continuous-subarray-sum',
    title: 'Continuous Subarray Sum (Multiple of K)',
    lcNumber: 523,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/continuous-subarray-sum/1',
    leetcodeUrl: 'https://leetcode.com/problems/continuous-subarray-sum/',
    difficulty: 'Medium',
    pattern: 'Prefix Mod + HashMap',
    logicSlug: 'prefix-suffix',
    summary: 'If two prefix sums share the same remainder modulo k at indices distance ≥ 2, the subarray between them is a multiple of k.',
    problemStatement: 'Return true if nums has a subarray of length ≥ 2 whose sum is a multiple of k.',
    exampleInput: 'nums = [23, 2, 4, 6, 7], k = 6',
    exampleOutput: 'true',
    hints: ['Seed `firstMod[0] = -1` so a prefix ending at index ≥ 1 has length ≥ 2.', 'Only store the FIRST index for each remainder!'],
    approaches: [
      { name: 'All Subarrays', tag: 'Brute', time: 'O(n²)', space: 'O(1)', explanation: 'Checks every subarray sum % k == 0.' },
      { name: 'Prefix Remainder Map', tag: 'Optimal', time: 'O(n)', space: 'O(min(n, k))', explanation: 'Matches identical remainders at distance ≥ 2.' },
    ],
    keyTakeaway: 'Same remainder mod k at two positions means the slice between them is divisible by k.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(min(n, k))',
    codeCpp: `bool checkSubarraySum(const vector<int>& nums, int k) {
    unordered_map<int, int> firstMod;
    firstMod[0] = -1;
    long long sum = 0;
    for (int i = 0; i < (int)nums.size(); i++) {
        sum += nums[i  {
    id: 'intersection-sorted-arrays',
    title: 'Intersection of Two Sorted Arrays',
    lcNumber: 349,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/intersection-of-two-sorted-arrays/',
    leetcodeUrl: 'https://leetcode.com/problems/intersection-of-two-arrays/',
    difficulty: 'Easy',
    pattern: 'Two Pointers',
    logicSlug: 'array-basics',
    summary: 'Walk both sorted arrays together, advancing the smaller pointer and recording matches without duplicates.',
    problemStatement: 'Given two sorted arrays a[] and b[], return the distinct elements present in both arrays in sorted order.',
    exampleInput: 'a = [1, 2, 2, 3, 4], b = [2, 2, 4, 6]',
    exampleOutput: '[2, 4]',
    hints: ['Skip consecutive duplicates in a[] and b[] using `i > 0 && a[i] == a[i - 1]`.', 'When `a[i] == b[j]`, push once and advance BOTH pointers!'],
    approaches: [
      { name: 'Two-Pointer Walk', tag: 'Optimal', time: 'O(n + m)', space: 'O(1) extra', explanation: 'Scans each sorted array once with zero extra hash maps.' },
    ],
    keyTakeaway: 'Pairs seamlessly with Union of Two Sorted Arrays — same two-pointer pattern, different push rule.',
    timeComplexity: 'O(n + m)',
    spaceComplexity: 'O(1) extra',
    codeCpp: `vector<int> intersectionSorted(const vector<int>& a, const vector<int>& b) {
    vector<int> res;
    int i = 0, j = 0, n = a.size(), m = b.size();
    while (i < n && j < m) {
        if (i > 0 && a[i] == a[i - 1]) { i++; continue; }
        if (j > 0 && b[j] == b[j - 1]) { j++; continue; }
        if (a[i] < b[j]) i++;
        else if (a[i] > b[j]) j++;
        else { res.push_back(a[i]); i++; j++; }
    }
    return res;
}`,
  },
  {
    id: 'first-missing-positive',
    title: 'First Missing Positive (Cyclic Sort)',
    lcNumber: 41,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/smallest-positive-missing-number-1587115621/1',
    leetcodeUrl: 'https://leetcode.com/problems/first-missing-positive/',
    difficulty: 'Hard',
    pattern: 'Cyclic Sort',
    logicSlug: 'special-techniques',
    summary: 'Place every number `x` in `[1..n]` straight into its home index `x − 1` in O(n) time and O(1) space!',
    problemStatement: 'Given an unsorted integer array (may include negatives, zeros, and duplicates), find the smallest missing positive integer.',
    exampleInput: 'nums = [3, 4, -1, 1]',
    exampleOutput: '2',
    hints: ['While `nums[i]` is in `[1..n]` and `nums[nums[i] - 1] != nums[i]`, swap it to its home slot `nums[i] - 1`!', 'Then scan once: the first index `i` where `nums[i] != i + 1` gives the answer `i + 1`.'],
    approaches: [
      { name: 'Hash Set', tag: 'Better', time: 'O(n)', space: 'O(n)', explanation: 'Stores all values and checks 1, 2, 3…' },
      { name: 'Cyclic Sort (In-Place)', tag: 'Optimal', time: 'O(n)', space: 'O(1)', explanation: 'Each swap puts at least ONE item into its permanent home slot → ≤ n swaps total!' },
    ],
    keyTakeaway: 'Whenever values belong to [1..n], Cyclic Sort unlocks O(n) time and O(1) space cleanly.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    codeCpp: `int firstMissingPositive(vector<int>& nums) {
    int n = nums.size();
    for (int i = 0; i < n; i++) {
        while (nums[i] >= 1 && nums[i] <= n && nums[nums[i] - 1] != nums[i]) {
            swap(nums[i], nums[nums[i] - 1]);
        }
    }
    for (int i = 0; i < n; i++) {
        if (nums[i] != i + 1) return i + 1;
    }
    return n + 1;
}`,
  },
];
        int rem = ((sum % k) + k) % k;
        if (firstMod.count(rem)) {
            if (i - firstMod[rem] >= 2) return true;
        } else {
            firstMod[rem] = i;
        }
    }
    return false;
}`,
  },
  {
    id: 'pivot-index',
    title: 'Pivot Index / Equilibrium Point',
    lcNumber: 724,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/equilibrium-point-1587115620/1',
    leetcodeUrl: 'https://leetcode.com/problems/find-pivot-index/',
    difficulty: 'Easy',
    pattern: 'Prefix Sum',
    logicSlug: 'prefix-suffix',
    summary: 'Compute `totalSum` once; at each index `i`, right sum is simply `totalSum - leftSum - nums[i]`!',
    problemStatement: 'Find the leftmost index where the sum of elements strictly to its left equals the sum strictly to its right.',
    exampleInput: 'nums = [1, 7, 3, 6, 5, 6]',
    exampleOutput: '3',
    hints: ['No extra prefix array needed — track `leftSum` and compare to `total - leftSum - nums[i]`.'],
    approaches: [
      { name: 'Running Prefix Sum', tag: 'Optimal', time: 'O(n)', space: 'O(1)', explanation: 'Two O(n) scans (total sum, then balance check).' },
    ],
    keyTakeaway: 'Knowing the total sum turns any left-vs-right balance check into O(1) space.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    codeCpp: `int pivotIndex(const vector<int>& nums) {
    long long total = accumulate(nums.begin(), nums.end(), 0LL);
    long long left = 0;
    for (int i = 0; i < (int)nums.size(); i++) {
        if (left == total - left - nums[i]) return i;
        left += nums[i  {
    id: 'intersection-sorted-arrays',
    title: 'Intersection of Two Sorted Arrays',
    lcNumber: 349,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/intersection-of-two-sorted-arrays/',
    leetcodeUrl: 'https://leetcode.com/problems/intersection-of-two-arrays/',
    difficulty: 'Easy',
    pattern: 'Two Pointers',
    logicSlug: 'array-basics',
    summary: 'Walk both sorted arrays together, advancing the smaller pointer and recording matches without duplicates.',
    problemStatement: 'Given two sorted arrays a[] and b[], return the distinct elements present in both arrays in sorted order.',
    exampleInput: 'a = [1, 2, 2, 3, 4], b = [2, 2, 4, 6]',
    exampleOutput: '[2, 4]',
    hints: ['Skip consecutive duplicates in a[] and b[] using `i > 0 && a[i] == a[i - 1]`.', 'When `a[i] == b[j]`, push once and advance BOTH pointers!'],
    approaches: [
      { name: 'Two-Pointer Walk', tag: 'Optimal', time: 'O(n + m)', space: 'O(1) extra', explanation: 'Scans each sorted array once with zero extra hash maps.' },
    ],
    keyTakeaway: 'Pairs seamlessly with Union of Two Sorted Arrays — same two-pointer pattern, different push rule.',
    timeComplexity: 'O(n + m)',
    spaceComplexity: 'O(1) extra',
    codeCpp: `vector<int> intersectionSorted(const vector<int>& a, const vector<int>& b) {
    vector<int> res;
    int i = 0, j = 0, n = a.size(), m = b.size();
    while (i < n && j < m) {
        if (i > 0 && a[i] == a[i - 1]) { i++; continue; }
        if (j > 0 && b[j] == b[j - 1]) { j++; continue; }
        if (a[i] < b[j]) i++;
        else if (a[i] > b[j]) j++;
        else { res.push_back(a[i]); i++; j++; }
    }
    return res;
}`,
  },
  {
    id: 'first-missing-positive',
    title: 'First Missing Positive (Cyclic Sort)',
    lcNumber: 41,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/smallest-positive-missing-number-1587115621/1',
    leetcodeUrl: 'https://leetcode.com/problems/first-missing-positive/',
    difficulty: 'Hard',
    pattern: 'Cyclic Sort',
    logicSlug: 'special-techniques',
    summary: 'Place every number `x` in `[1..n]` straight into its home index `x − 1` in O(n) time and O(1) space!',
    problemStatement: 'Given an unsorted integer array (may include negatives, zeros, and duplicates), find the smallest missing positive integer.',
    exampleInput: 'nums = [3, 4, -1, 1]',
    exampleOutput: '2',
    hints: ['While `nums[i]` is in `[1..n]` and `nums[nums[i] - 1] != nums[i]`, swap it to its home slot `nums[i] - 1`!', 'Then scan once: the first index `i` where `nums[i] != i + 1` gives the answer `i + 1`.'],
    approaches: [
      { name: 'Hash Set', tag: 'Better', time: 'O(n)', space: 'O(n)', explanation: 'Stores all values and checks 1, 2, 3…' },
      { name: 'Cyclic Sort (In-Place)', tag: 'Optimal', time: 'O(n)', space: 'O(1)', explanation: 'Each swap puts at least ONE item into its permanent home slot → ≤ n swaps total!' },
    ],
    keyTakeaway: 'Whenever values belong to [1..n], Cyclic Sort unlocks O(n) time and O(1) space cleanly.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    codeCpp: `int firstMissingPositive(vector<int>& nums) {
    int n = nums.size();
    for (int i = 0; i < n; i++) {
        while (nums[i] >= 1 && nums[i] <= n && nums[nums[i] - 1] != nums[i]) {
            swap(nums[i], nums[nums[i] - 1]);
        }
    }
    for (int i = 0; i < n; i++) {
        if (nums[i] != i + 1) return i + 1;
    }
    return n + 1;
}`,
  },
];
    }
    return -1;
}`,
  },
  {
    id: 'longest-consecutive-seq',
    title: 'Longest Consecutive Sequence',
    lcNumber: 128,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/longest-consecutive-subsequence0711/1',
    leetcodeUrl: 'https://leetcode.com/problems/longest-consecutive-sequence/',
    difficulty: 'Medium',
    pattern: 'HashSet Start Check',
    logicSlug: 'hashing',
    summary: 'Put all numbers in a HashSet and only count upward from sequence starts (`x - 1` not in set) → O(n) total!',
    problemStatement: 'Given an unsorted integer array, return the length of the longest sequence of consecutive integers.',
    exampleInput: 'nums = [100, 4, 200, 1, 3, 2]',
    exampleOutput: '4 ([1, 2, 3, 4])',
    hints: ['Only start a `while (s.count(x + len))` streak when `!s.count(x - 1)`.', 'Every number is visited at most twice overall!'],
    approaches: [
      { name: 'Sort & Scan', tag: 'Better', time: 'O(n log n)', space: 'O(1)', explanation: 'Sorts then skips duplicates.' },
      { name: 'HashSet Starts Only', tag: 'Optimal', time: 'O(n) avg', space: 'O(n)', explanation: 'Each element belongs to exactly one forward streak.' },
    ],
    keyTakeaway: 'Skipping non-start elements prevents repeating work inside the inner while loop.',
    timeComplexity: 'O(n) avg',
    spaceComplexity: 'O(n)',
    codeCpp: `int longestConsecutive(const vector<int>& nums) {
    unordered_set<int> s(nums.begin(), nums.end());
    int best = 0;
    for (int x : s) {
        if (!s.count(x - 1)) {
            int len = 1;
            while (s.count(x + len)) len++;
            best = max(best, len);
        }
    }
    return best;
}`,
  },

  // --- Two Pointers ---
  {
    id: 'four-sum',
    title: '4Sum (Unique Quadruplets)',
    lcNumber: 18,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/find-all-four-sum-numbers1752/1',
    leetcodeUrl: 'https://leetcode.com/problems/4sum/',
    difficulty: 'Medium',
    pattern: 'Two Pointers',
    logicSlug: 'two-pointers',
    summary: 'Sort first, fix two indices `(i, j)` skipping duplicates, then sweep two pointers `(l, r)` → O(n³) / O(1) extra.',
    problemStatement: 'Return all unique quadruplets `[a, b, c, d]` in nums whose sum equals target.',
    exampleInput: 'nums = [1, 0, -1, 0, -2, 2], target = 0',
    exampleOutput: '[[-2,-1,1,2],[-2,0,0,2],[-1,0,0,1]]',
    hints: ['Cast the 4-element sum to `long long` to prevent 32-bit overflow!', 'Skip duplicate values on `i`, `j`, `l`, and `r`.'],
    approaches: [
      { name: '4 Nested Loops', tag: 'Brute', time: 'O(n⁴)', space: 'O(1)', explanation: 'Checks every quadruplet.' },
      { name: 'Sort + 2 Fixed + 2 Pointers', tag: 'Optimal', time: 'O(n³)', space: 'O(1) extra', explanation: 'Drops one full power of n using sorted two pointers.' },
    ],
    keyTakeaway: 'k-Sum reduces to (k−2) fixed loops plus a sorted two-pointer inner sweep.',
    timeComplexity: 'O(n³)',
    spaceComplexity: 'O(1) extra',
    codeCpp: `vector<vector<int>> fourSum(vector<int>& nums, int target) {
    sort(nums.begin(), nums.end());
    vector<vector<int>> res;
    int n = nums.size();
    for (int i = 0; i < n - 3; i++) {
        if (i > 0 && nums[i] == nums[i - 1]) continue;
        for (int j = i + 1; j < n - 2; j++) {
            if (j > i + 1 && nums[j] == nums[j - 1]) continue;
            int l = j + 1, r = n - 1;
            while (l < r) {
                long long sum = 1LL * nums[i] + nums[j] + nums[l] + nums[r  {
    id: 'intersection-sorted-arrays',
    title: 'Intersection of Two Sorted Arrays',
    lcNumber: 349,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/intersection-of-two-sorted-arrays/',
    leetcodeUrl: 'https://leetcode.com/problems/intersection-of-two-arrays/',
    difficulty: 'Easy',
    pattern: 'Two Pointers',
    logicSlug: 'array-basics',
    summary: 'Walk both sorted arrays together, advancing the smaller pointer and recording matches without duplicates.',
    problemStatement: 'Given two sorted arrays a[] and b[], return the distinct elements present in both arrays in sorted order.',
    exampleInput: 'a = [1, 2, 2, 3, 4], b = [2, 2, 4, 6]',
    exampleOutput: '[2, 4]',
    hints: ['Skip consecutive duplicates in a[] and b[] using `i > 0 && a[i] == a[i - 1]`.', 'When `a[i] == b[j]`, push once and advance BOTH pointers!'],
    approaches: [
      { name: 'Two-Pointer Walk', tag: 'Optimal', time: 'O(n + m)', space: 'O(1) extra', explanation: 'Scans each sorted array once with zero extra hash maps.' },
    ],
    keyTakeaway: 'Pairs seamlessly with Union of Two Sorted Arrays — same two-pointer pattern, different push rule.',
    timeComplexity: 'O(n + m)',
    spaceComplexity: 'O(1) extra',
    codeCpp: `vector<int> intersectionSorted(const vector<int>& a, const vector<int>& b) {
    vector<int> res;
    int i = 0, j = 0, n = a.size(), m = b.size();
    while (i < n && j < m) {
        if (i > 0 && a[i] == a[i - 1]) { i++; continue; }
        if (j > 0 && b[j] == b[j - 1]) { j++; continue; }
        if (a[i] < b[j]) i++;
        else if (a[i] > b[j]) j++;
        else { res.push_back(a[i]); i++; j++; }
    }
    return res;
}`,
  },
  {
    id: 'first-missing-positive',
    title: 'First Missing Positive (Cyclic Sort)',
    lcNumber: 41,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/smallest-positive-missing-number-1587115621/1',
    leetcodeUrl: 'https://leetcode.com/problems/first-missing-positive/',
    difficulty: 'Hard',
    pattern: 'Cyclic Sort',
    logicSlug: 'special-techniques',
    summary: 'Place every number `x` in `[1..n]` straight into its home index `x − 1` in O(n) time and O(1) space!',
    problemStatement: 'Given an unsorted integer array (may include negatives, zeros, and duplicates), find the smallest missing positive integer.',
    exampleInput: 'nums = [3, 4, -1, 1]',
    exampleOutput: '2',
    hints: ['While `nums[i]` is in `[1..n]` and `nums[nums[i] - 1] != nums[i]`, swap it to its home slot `nums[i] - 1`!', 'Then scan once: the first index `i` where `nums[i] != i + 1` gives the answer `i + 1`.'],
    approaches: [
      { name: 'Hash Set', tag: 'Better', time: 'O(n)', space: 'O(n)', explanation: 'Stores all values and checks 1, 2, 3…' },
      { name: 'Cyclic Sort (In-Place)', tag: 'Optimal', time: 'O(n)', space: 'O(1)', explanation: 'Each swap puts at least ONE item into its permanent home slot → ≤ n swaps total!' },
    ],
    keyTakeaway: 'Whenever values belong to [1..n], Cyclic Sort unlocks O(n) time and O(1) space cleanly.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    codeCpp: `int firstMissingPositive(vector<int>& nums) {
    int n = nums.size();
    for (int i = 0; i < n; i++) {
        while (nums[i] >= 1 && nums[i] <= n && nums[nums[i] - 1] != nums[i]) {
            swap(nums[i], nums[nums[i] - 1]);
        }
    }
    for (int i = 0; i < n; i++) {
        if (nums[i] != i + 1) return i + 1;
    }
    return n + 1;
}`,
  },
];
                if (sum == target) {
                    res.push_back({nums[i], nums[j], nums[l], nums[r]});
                    while (l < r && nums[l] == nums[l + 1]) l++;
                    while (l < r && nums[r] == nums[r - 1]) r--;
                    l++; r--;
                } else if (sum < target) l++;
                else r--;
            }
        }
    }
    return res;
}`,
  },

  // --- Sliding Window ---
  {
    id: 'max-consecutive-ones-iii',
    title: 'Max Consecutive Ones III (Flip K Zeros)',
    lcNumber: 1004,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/maximize-number-of-1s0905/1',
    leetcodeUrl: 'https://leetcode.com/problems/max-consecutive-ones-iii/',
    difficulty: 'Medium',
    pattern: 'Sliding Window',
    logicSlug: 'sliding-window',
    summary: 'Reframe as: longest subarray containing AT MOST `k` zeros — expand `r`, shrink `l` whenever `zeros > k`.',
    problemStatement: 'Given a binary array and integer k, return the maximum consecutive 1s if you can flip at most k zeros.',
    exampleInput: 'nums = [1,1,1,0,0,0,1,1,1,1,0], k = 2',
    exampleOutput: '6',
    hints: ['Keep counting zeros in `[l..r]`.', 'Using `if (zeros > k)` (non-shrinking window) keeps max length in one pass without even looping!'],
    approaches: [
      { name: 'Sliding Window', tag: 'Optimal', time: 'O(n)', space: 'O(1)', explanation: 'Both l and r move only forward across the array.' },
    ],
    keyTakeaway: 'Rephrase "flip at most k" as "window with at most k bad items".',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    codeCpp: `int longestOnes(const vector<int>& nums, int k) {
    int l = 0, zeros = 0, best = 0;
    for (int r = 0; r < (int)nums.size(); r++) {
        if (nums[r] == 0) zeros++;
        while (zeros > k) {
            if (nums[l++] == 0) zeros--;
        }
        best = max(best, r - l + 1);
    }
    return best;
}`,
  },
  {
    id: 'fruit-into-baskets',
    title: 'Fruit Into Baskets (At Most 2 Types)',
    lcNumber: 904,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/fruit-into-baskets/1',
    leetcodeUrl: 'https://leetcode.com/problems/fruit-into-baskets/',
    difficulty: 'Medium',
    pattern: 'Sliding Window',
    logicSlug: 'sliding-window',
    summary: 'Longest subarray containing at most 2 distinct values — classic variable sliding window with a frequency map.',
    problemStatement: 'Find the length of the longest contiguous subarray with at most 2 distinct integers.',
    exampleInput: 'fruits = [1, 2, 1, 2, 3]',
    exampleOutput: '4 ([1, 2, 1, 2])',
    hints: ['Erase a fruit from the map once its count drops to 0 so `freq.size()` stays exact.'],
    approaches: [
      { name: 'Window + Freq Map', tag: 'Optimal', time: 'O(n)', space: 'O(1) (≤ 3 keys)', explanation: 'Map holds at most 3 keys at any moment.' },
    ],
    keyTakeaway: 'A variable window + frequency map solves every "longest subarray with ≤ K distinct" problem.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    codeCpp: `int totalFruit(const vector<int>& fruits) {
    unordered_map<int, int> cnt;
    int l = 0, best = 0;
    for (int r = 0; r < (int)fruits.size(); r++) {
        cnt[fruits[r]]++;
        while (cnt.size() > 2) {
            if (--cnt[fruits[l]] == 0) cnt.erase(fruits[l]);
            l++;
        }
        best = max(best, r - l + 1);
    }
    return best;
}`,
  },
  {
    id: 'subarray-product-less-k',
    title: 'Subarray Product Less Than K',
    lcNumber: 713,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/subarray-product-less-than-k2931/1',
    leetcodeUrl: 'https://leetcode.com/problems/subarray-product-less-than-k/',
    difficulty: 'Medium',
    pattern: 'Sliding Window',
    logicSlug: 'sliding-window',
    summary: 'Every valid window `[l..r]` ending at `r` contributes exactly `(r - l + 1)` new valid subarrays!',
    problemStatement: 'Given positive integers nums[] and integer k, count contiguous subarrays whose product is strictly less than k.',
    exampleInput: 'nums = [10, 5, 2, 6], k = 100',
    exampleOutput: '8',
    hints: ['Edge case: if `k <= 1`, return 0 immediately (since all nums are ≥ 1).', 'Once `prod < k`, every suffix starting in `[l..r]` also has product `< k` → add `r - l + 1`!'],
    approaches: [
      { name: 'Shrinkable Product Window', tag: 'Optimal', time: 'O(n)', space: 'O(1)', explanation: 'Positive integers guarantee shrinking always reduces the product.' },
    ],
    keyTakeaway: 'Whenever a valid window ending at `r` stays valid when shortened from the left, add `(r - l + 1)`.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    codeCpp: `int numSubarrayProductLessThanK(const vector<int>& nums, int k) {
    if (k <= 1) return 0;
    long long prod = 1;
    int l = 0, ans = 0;
    for (int r = 0; r < (int)nums.size(); r++) {
        prod *= nums[r  {
    id: 'intersection-sorted-arrays',
    title: 'Intersection of Two Sorted Arrays',
    lcNumber: 349,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/intersection-of-two-sorted-arrays/',
    leetcodeUrl: 'https://leetcode.com/problems/intersection-of-two-arrays/',
    difficulty: 'Easy',
    pattern: 'Two Pointers',
    logicSlug: 'array-basics',
    summary: 'Walk both sorted arrays together, advancing the smaller pointer and recording matches without duplicates.',
    problemStatement: 'Given two sorted arrays a[] and b[], return the distinct elements present in both arrays in sorted order.',
    exampleInput: 'a = [1, 2, 2, 3, 4], b = [2, 2, 4, 6]',
    exampleOutput: '[2, 4]',
    hints: ['Skip consecutive duplicates in a[] and b[] using `i > 0 && a[i] == a[i - 1]`.', 'When `a[i] == b[j]`, push once and advance BOTH pointers!'],
    approaches: [
      { name: 'Two-Pointer Walk', tag: 'Optimal', time: 'O(n + m)', space: 'O(1) extra', explanation: 'Scans each sorted array once with zero extra hash maps.' },
    ],
    keyTakeaway: 'Pairs seamlessly with Union of Two Sorted Arrays — same two-pointer pattern, different push rule.',
    timeComplexity: 'O(n + m)',
    spaceComplexity: 'O(1) extra',
    codeCpp: `vector<int> intersectionSorted(const vector<int>& a, const vector<int>& b) {
    vector<int> res;
    int i = 0, j = 0, n = a.size(), m = b.size();
    while (i < n && j < m) {
        if (i > 0 && a[i] == a[i - 1]) { i++; continue; }
        if (j > 0 && b[j] == b[j - 1]) { j++; continue; }
        if (a[i] < b[j]) i++;
        else if (a[i] > b[j]) j++;
        else { res.push_back(a[i]); i++; j++; }
    }
    return res;
}`,
  },
  {
    id: 'first-missing-positive',
    title: 'First Missing Positive (Cyclic Sort)',
    lcNumber: 41,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/smallest-positive-missing-number-1587115621/1',
    leetcodeUrl: 'https://leetcode.com/problems/first-missing-positive/',
    difficulty: 'Hard',
    pattern: 'Cyclic Sort',
    logicSlug: 'special-techniques',
    summary: 'Place every number `x` in `[1..n]` straight into its home index `x − 1` in O(n) time and O(1) space!',
    problemStatement: 'Given an unsorted integer array (may include negatives, zeros, and duplicates), find the smallest missing positive integer.',
    exampleInput: 'nums = [3, 4, -1, 1]',
    exampleOutput: '2',
    hints: ['While `nums[i]` is in `[1..n]` and `nums[nums[i] - 1] != nums[i]`, swap it to its home slot `nums[i] - 1`!', 'Then scan once: the first index `i` where `nums[i] != i + 1` gives the answer `i + 1`.'],
    approaches: [
      { name: 'Hash Set', tag: 'Better', time: 'O(n)', space: 'O(n)', explanation: 'Stores all values and checks 1, 2, 3…' },
      { name: 'Cyclic Sort (In-Place)', tag: 'Optimal', time: 'O(n)', space: 'O(1)', explanation: 'Each swap puts at least ONE item into its permanent home slot → ≤ n swaps total!' },
    ],
    keyTakeaway: 'Whenever values belong to [1..n], Cyclic Sort unlocks O(n) time and O(1) space cleanly.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    codeCpp: `int firstMissingPositive(vector<int>& nums) {
    int n = nums.size();
    for (int i = 0; i < n; i++) {
        while (nums[i] >= 1 && nums[i] <= n && nums[nums[i] - 1] != nums[i]) {
            swap(nums[i], nums[nums[i] - 1]);
        }
    }
    for (int i = 0; i < n; i++) {
        if (nums[i] != i + 1) return i + 1;
    }
    return n + 1;
}`,
  },
];
        while (prod >= k) prod /= nums[l++  {
    id: 'intersection-sorted-arrays',
    title: 'Intersection of Two Sorted Arrays',
    lcNumber: 349,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/intersection-of-two-sorted-arrays/',
    leetcodeUrl: 'https://leetcode.com/problems/intersection-of-two-arrays/',
    difficulty: 'Easy',
    pattern: 'Two Pointers',
    logicSlug: 'array-basics',
    summary: 'Walk both sorted arrays together, advancing the smaller pointer and recording matches without duplicates.',
    problemStatement: 'Given two sorted arrays a[] and b[], return the distinct elements present in both arrays in sorted order.',
    exampleInput: 'a = [1, 2, 2, 3, 4], b = [2, 2, 4, 6]',
    exampleOutput: '[2, 4]',
    hints: ['Skip consecutive duplicates in a[] and b[] using `i > 0 && a[i] == a[i - 1]`.', 'When `a[i] == b[j]`, push once and advance BOTH pointers!'],
    approaches: [
      { name: 'Two-Pointer Walk', tag: 'Optimal', time: 'O(n + m)', space: 'O(1) extra', explanation: 'Scans each sorted array once with zero extra hash maps.' },
    ],
    keyTakeaway: 'Pairs seamlessly with Union of Two Sorted Arrays — same two-pointer pattern, different push rule.',
    timeComplexity: 'O(n + m)',
    spaceComplexity: 'O(1) extra',
    codeCpp: `vector<int> intersectionSorted(const vector<int>& a, const vector<int>& b) {
    vector<int> res;
    int i = 0, j = 0, n = a.size(), m = b.size();
    while (i < n && j < m) {
        if (i > 0 && a[i] == a[i - 1]) { i++; continue; }
        if (j > 0 && b[j] == b[j - 1]) { j++; continue; }
        if (a[i] < b[j]) i++;
        else if (a[i] > b[j]) j++;
        else { res.push_back(a[i]); i++; j++; }
    }
    return res;
}`,
  },
  {
    id: 'first-missing-positive',
    title: 'First Missing Positive (Cyclic Sort)',
    lcNumber: 41,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/smallest-positive-missing-number-1587115621/1',
    leetcodeUrl: 'https://leetcode.com/problems/first-missing-positive/',
    difficulty: 'Hard',
    pattern: 'Cyclic Sort',
    logicSlug: 'special-techniques',
    summary: 'Place every number `x` in `[1..n]` straight into its home index `x − 1` in O(n) time and O(1) space!',
    problemStatement: 'Given an unsorted integer array (may include negatives, zeros, and duplicates), find the smallest missing positive integer.',
    exampleInput: 'nums = [3, 4, -1, 1]',
    exampleOutput: '2',
    hints: ['While `nums[i]` is in `[1..n]` and `nums[nums[i] - 1] != nums[i]`, swap it to its home slot `nums[i] - 1`!', 'Then scan once: the first index `i` where `nums[i] != i + 1` gives the answer `i + 1`.'],
    approaches: [
      { name: 'Hash Set', tag: 'Better', time: 'O(n)', space: 'O(n)', explanation: 'Stores all values and checks 1, 2, 3…' },
      { name: 'Cyclic Sort (In-Place)', tag: 'Optimal', time: 'O(n)', space: 'O(1)', explanation: 'Each swap puts at least ONE item into its permanent home slot → ≤ n swaps total!' },
    ],
    keyTakeaway: 'Whenever values belong to [1..n], Cyclic Sort unlocks O(n) time and O(1) space cleanly.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    codeCpp: `int firstMissingPositive(vector<int>& nums) {
    int n = nums.size();
    for (int i = 0; i < n; i++) {
        while (nums[i] >= 1 && nums[i] <= n && nums[nums[i] - 1] != nums[i]) {
            swap(nums[i], nums[nums[i] - 1]);
        }
    }
    for (int i = 0; i < n; i++) {
        if (nums[i] != i + 1) return i + 1;
    }
    return n + 1;
}`,
  },
];
        ans += (r - l + 1);
    }
    return ans;
}`,
  },
  {
    id: 'subarrays-k-distinct',
    title: 'Subarrays with Exactly K Different Integers',
    lcNumber: 992,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/subarrays-with-k-different-integers/1',
    leetcodeUrl: 'https://leetcode.com/problems/subarrays-with-k-different-integers/',
    difficulty: 'Hard',
    pattern: 'atMost(K) - atMost(K-1)',
    logicSlug: 'sliding-window',
    summary: 'Turn a hard "exact K" window into two easy ones: `exact(K) = atMost(K) − atMost(K − 1)`.',
    problemStatement: 'Count contiguous subarrays containing exactly k distinct integers.',
    exampleInput: 'nums = [1, 2, 1, 2, 3], k = 2',
    exampleOutput: '7',
    hints: ['Standard sliding window struggles with "exactly k", but "at most k" is effortless!', 'Return `countAtMost(k) - countAtMost(k - 1)`.'],
    approaches: [
      { name: 'Double Sliding Window', tag: 'Optimal', time: 'O(n)', space: 'O(n)', explanation: 'Two linear passes give the exact count.' },
    ],
    keyTakeaway: '`exact(K) = atMost(K) − atMost(K − 1)` unlocks dozens of hard sliding-window problems.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    codeCpp: `int atMostK(const vector<int>& nums, int k) {
    unordered_map<int, int> cnt;
    int l = 0, total = 0;
    for (int r = 0; r < (int)nums.size(); r++) {
        cnt[nums[r]]++;
        while ((int)cnt.size() > k) {
            if (--cnt[nums[l]] == 0) cnt.erase(nums[l]);
            l++;
        }
        total += (r - l + 1);
    }
    return total;
}
int subarraysWithKDistinct(const vector<int>& nums, int k) {
    return atMostK(nums, k) - atMostK(nums, k - 1);
}`,
  },
  {
    id: 'sliding-window-max',
    title: 'Sliding Window Maximum (Deque)',
    lcNumber: 239,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/maximum-of-all-subarrays-of-size-k3101/1',
    leetcodeUrl: 'https://leetcode.com/problems/sliding-window-maximum/',
    difficulty: 'Hard',
    pattern: 'Decreasing Deque',
    logicSlug: 'sliding-window',
    summary: 'Keep candidate indices in a decreasing deque so the max of every k-sized window sits at `dq.front()` in O(1)!',
    problemStatement: 'Return the maximum value inside every contiguous subarray of size k.',
    exampleInput: 'nums = [1, 3, -1, -3, 5, 3, 6, 7], k = 3',
    exampleOutput: '[3, 3, 5, 5, 6, 7]',
    hints: ['Pop outdated indices from the front (`dq.front() <= i - k`).', 'Pop smaller values from the back (`nums[dq.back()] <= nums[i]`) — they can never beat `nums[i]`!'],
    approaches: [
      { name: 'Max-Heap / Multiset', tag: 'Better', time: 'O(n log k)', space: 'O(k)', explanation: 'Removes old items lazily or via multiset.' },
      { name: 'Decreasing Deque', tag: 'Optimal', time: 'O(n) amortized', space: 'O(k)', explanation: 'Each index enters and leaves the deque at most once!' },
    ],
    keyTakeaway: 'A decreasing deque maintains window maxima in O(1) amortized time per step.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(k)',
    codeCpp: `vector<int> maxSlidingWindow(const vector<int>& nums, int k) {
    deque<int> dq;
    vector<int> ans;
    for (int i = 0; i < (int)nums.size(); i++) {
        if (!dq.empty() && dq.front() <= i - k) dq.pop_front();
        while (!dq.empty() && nums[dq.back()] <= nums[i]) dq.pop_back();
        dq.push_back(i);
        if (i >= k - 1) ans.push_back(nums[dq.front()]);
    }
    return ans;
}`,
  },

  // --- Voting, Greedy & Intervals ---
  {
    id: 'rearrange-by-sign',
    title: 'Rearrange Array Elements by Sign',
    lcNumber: 2149,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/array-of-alternate-positive-and-negative-numbers1401/1',
    leetcodeUrl: 'https://leetcode.com/problems/rearrange-array-elements-by-sign/',
    difficulty: 'Medium',
    pattern: 'Parity Placement',
    logicSlug: 'greedy-arrays',
    summary: 'Place positives at even indices `0, 2, 4…` and negatives at odd indices `1, 3, 5…` while keeping relative order.',
    problemStatement: 'Rearrange an array with equal numbers of positive and negative integers so they alternate starting with a positive number.',
    exampleInput: 'nums = [3, 1, -2, -5, 2, -4]',
    exampleOutput: '[3, -2, 1, -5, 2, -4]',
    hints: ['Keep `pos = 0` and `neg = 1`, advancing each by `+2` on placement.'],
    approaches: [
      { name: 'Even/Odd Index Pointers', tag: 'Optimal', time: 'O(n)', space: 'O(n) output', explanation: 'One single pass preserves relative order.' },
    ],
    keyTakeaway: 'When counts match and order matters, jump two write cursors by `+2`.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n) output',
    codeCpp: `vector<int> rearrangeArray(const vector<int>& nums) {
    vector<int> ans(nums.size());
    int pos = 0, neg = 1;
    for (int x : nums) {
        if (x >= 0) { ans[pos] = x; pos += 2; }
        else { ans[neg] = x; neg += 2; }
    }
    return ans;
}`,
  },
  {
    id: 'majority-element-ii',
    title: 'Majority Element II (> n/3)',
    lcNumber: 229,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/majority-vote/1',
    leetcodeUrl: 'https://leetcode.com/problems/majority-element-ii/',
    difficulty: 'Medium',
    pattern: 'Boyer-Moore Voting',
    logicSlug: 'special-techniques',
    summary: 'At most TWO values can appear > n/3 times — extend Boyer–Moore voting to 2 candidates + 1 verify pass!',
    problemStatement: 'Find all elements that appear more than ⌊n / 3⌋ times in O(n) time and O(1) space.',
    exampleInput: 'nums = [3, 2, 3]',
    exampleOutput: '[3]',
    hints: ['Always guard candidate assignment with `x != c2` and `x != c1` so both slots never hold the same value!', 'Run a second pass to verify actual counts > n/3.'],
    approaches: [
      { name: 'Frequency Map', tag: 'Better', time: 'O(n)', space: 'O(n)', explanation: 'Simple map counter.' },
      { name: 'Extended Boyer–Moore', tag: 'Optimal', time: 'O(n)', space: 'O(1)', explanation: 'Cancels triples of distinct values.' },
    ],
    keyTakeaway: 'At most (k−1) items can appear strictly more than n/k times.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    codeCpp: `vector<int> majorityElementII(const vector<int>& nums) {
    int c1 = 0, c2 = 1, cnt1 = 0, cnt2 = 0;
    for (int x : nums) {
        if (x == c1) cnt1++;
        else if (x == c2) cnt2++;
        else if (cnt1 == 0) { c1 = x; cnt1 = 1; }
        else if (cnt2 == 0) { c2 = x; cnt2 = 1; }
        else { cnt1--; cnt2--; }
    }
    cnt1 = cnt2 = 0;
    for (int x : nums) { if (x == c1) cnt1++; else if (x == c2) cnt2++; }
    vector<int> res;
    if (cnt1 > (int)nums.size() / 3) res.push_back(c1);
    if (cnt2 > (int)nums.size() / 3) res.push_back(c2);
    return res;
}`,
  },
  {
    id: 'merge-intervals',
    title: 'Merge Overlapping Intervals',
    lcNumber: 56,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/overlapping-intervals--170633/1',
    leetcodeUrl: 'https://leetcode.com/problems/merge-intervals/',
    difficulty: 'Medium',
    pattern: 'Sort + Merge',
    logicSlug: 'sorting-and-scan',
    summary: 'Sort intervals by start time, then merge whenever `cur.start <= last.end`.',
    problemStatement: 'Given an array of intervals `[start, end]`, merge all overlapping intervals and return the result.',
    exampleInput: 'intervals = [[1,3],[2,6],[8,10],[15,18]]',
    exampleOutput: '[[1,6],[8,10],[15,18]]',
    hints: ['Sorting by start guarantees overlapping intervals sit right next to each other.'],
    approaches: [
      { name: 'Sort + Linear Merge', tag: 'Optimal', time: 'O(n log n)', space: 'O(n) output', explanation: 'One scan after sorting.' },
    ],
    keyTakeaway: 'Sorting by start turns messy interval overlaps into simple neighbor comparisons.',
    timeComplexity: 'O(n log n)',
    spaceComplexity: 'O(n) output',
    codeCpp: `vector<vector<int>> merge(vector<vector<int>>& intervals) {
    sort(intervals.begin(), intervals.end());
    vector<vector<int>> res;
    for (const auto& it : intervals) {
        if (res.empty() || res.back()[1] < it[0]) res.push_back(it);
        else res.back()[1] = max(res.back()[1], it[1]);
    }
    return res;
}`,
  },

  // --- 2D Arrays / Matrix Mastery ---
  {
    id: 'set-matrix-zeroes',
    title: 'Set Matrix Zeroes (O(1) Space)',
    lcNumber: 73,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/set-matrix-zeroes/1',
    leetcodeUrl: 'https://leetcode.com/problems/set-matrix-zeroes/',
    difficulty: 'Medium',
    pattern: 'In-Place Row/Col Markers',
    logicSlug: 'matrix-2d',
    summary: 'Reuse the FIRST row and FIRST column as marker arrays so zeroing takes O(1) extra space!',
    problemStatement: 'If any cell in an m×n matrix is 0, set its entire row and column to 0 in place.',
    exampleInput: '[[1,1,1],[1,0,1],[1,1,1]]',
    exampleOutput: '[[1,0,1],[0,0,0],[1,0,1]]',
    hints: ['Track `firstColZero` separately so cell `(0, 0)` does not collide between row 0 and col 0.'],
    approaches: [
      { name: 'Separate Row & Col Arrays', tag: 'Better', time: 'O(m · n)', space: 'O(m + n)', explanation: 'Stores marker flags externally.' },
      { name: 'Reuse Row 0 & Col 0', tag: 'Optimal', time: 'O(m · n)', space: 'O(1)', explanation: 'Zero extra arrays needed!' },
    ],
    keyTakeaway: 'When told to work in place on a grid, reuse border row/col as your scratchpad.',
    timeComplexity: 'O(m · n)',
    spaceComplexity: 'O(1)',
    codeCpp: `void setZeroes(vector<vector<int>>& mat) {
    int m = mat.size(), n = mat[0].size(), col0 = 1;
    for (int i = 0; i < m; i++) {
        if (mat[i][0] == 0) col0 = 0;
        for (int j = 1; j < n; j++)
            if (mat[i][j] == 0) mat[i][0] = mat[0][j] = 0;
    }
    for (int i = m - 1; i >= 0; i--) {
        for (int j = n - 1; j >= 1; j--)
            if (mat[i][0] == 0 || mat[0][j] == 0) mat[i][j] = 0;
        if (col0 == 0) mat[i][0] = 0;
    }
}`,
  },
  {
    id: 'rotate-image-90',
    title: 'Rotate Matrix / Image by 90°',
    lcNumber: 48,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/rotate-by-90-degree-1587115621/1',
    leetcodeUrl: 'https://leetcode.com/problems/rotate-image/',
    difficulty: 'Medium',
    pattern: 'Transpose + Reverse',
    logicSlug: 'matrix-2d',
    summary: '90° clockwise = Transpose (`swap(a[i][j], a[j][i])`) + Reverse every row. Zero extra matrix!',
    problemStatement: 'Rotate an n×n matrix 90 degrees clockwise in place.',
    exampleInput: '[[1,2,3],[4,5,6],[7,8,9]]',
    exampleOutput: '[[7,4,1],[8,5,2],[9,6,3]]',
    hints: ['Only iterate `j = i + 1 .. n - 1` when transposing so you do not swap twice!', 'For 90° counter-clockwise, transpose + reverse each column (or reverse rows first, then transpose).'],
    approaches: [
      { name: 'Transpose + Reverse Rows', tag: 'Optimal', time: 'O(n²)', space: 'O(1)', explanation: 'Two super clean in-place loops.' },
    ],
    keyTakeaway: 'Transpose + Reverse replaces fragile 4-way index math every time.',
    timeComplexity: 'O(n²)',
    spaceComplexity: 'O(1)',
    codeCpp: `void rotate(vector<vector<int>>& mat) {
    int n = mat.size();
    for (int i = 0; i < n; i++)
        for (int j = i + 1; j < n; j++)
            swap(mat[i][j], mat[j][i]);
    for (auto& row : mat)
        reverse(row.begin(), row.end());
}`,
  },
  {
    id: 'spiral-matrix',
    title: 'Spiral Matrix Traversal',
    lcNumber: 54,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/spirally-traversing-a-matrix-1587115621/1',
    leetcodeUrl: 'https://leetcode.com/problems/spiral-matrix/',
    difficulty: 'Medium',
    pattern: '4-Boundary Shrink',
    logicSlug: 'matrix-2d',
    summary: 'Walk Top → Right → Bottom → Left while shrinking 4 boundaries (`top, bottom, left, right`).',
    problemStatement: 'Return all elements of an m×n matrix in spiral order.',
    exampleInput: '[[1,2,3],[4,5,6],[7,8,9]]',
    exampleOutput: '[1,2,3,6,9,8,7,4,5]',
    hints: ['Always guard the Bottom sweep with `if (top <= bottom)` and Left sweep with `if (left <= right)` for single-row / single-column matrices!'],
    approaches: [
      { name: 'Shrinking 4 Boundaries', tag: 'Optimal', time: 'O(m · n)', space: 'O(1) extra', explanation: 'Visits every cell exactly once.' },
    ],
    keyTakeaway: 'Checking `top <= bottom` and `left <= right` before the return sweeps eliminates duplicate prints.',
    timeComplexity: 'O(m · n)',
    spaceComplexity: 'O(1) extra',
    codeCpp: `vector<int> spiralOrder(const vector<vector<int>>& mat) {
    int top = 0, bottom = mat.size() - 1, left = 0, right = mat[0].size() - 1;
    vector<int> res;
    while (top <= bottom && left <= right) {
        for (int j = left; j <= right; j++) res.push_back(mat[top][j]);
        top++;
        for (int i = top; i <= bottom; i++) res.push_back(mat[i][right]);
        right--;
        if (top <= bottom) {
            for (int j = right; j >= left; j--) res.push_back(mat[bottom][j]);
            bottom--;
        }
        if (left <= right) {
            for (int i = bottom; i >= top; i--) res.push_back(mat[i][left]);
            left++;
        }
    }
    return res;
}`,
  },
  {
    id: 'pascal-triangle',
    title: "Pascal's Triangle (Fast nCr)",
    lcNumber: 118,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/pascal-triangle0652/1',
    leetcodeUrl: 'https://leetcode.com/problems/pascals-triangle/',
    difficulty: 'Easy',
    pattern: 'Combinatorics / Row Formula',
    logicSlug: 'matrix-2d',
    summary: 'Generate any row directly in O(r) without factorials using `val = val * (row - col) / col`!',
    problemStatement: "Generate the first numRows rows of Pascal's Triangle.",
    exampleInput: 'numRows = 5',
    exampleOutput: '[[1],[1,1],[1,2,1],[1,3,3,1],[1,4,6,4,1]]',
    hints: ['Using `long long` inside `val = val * (row - col) / col` avoids factorial overflow completely!'],
    approaches: [
      { name: 'Iterative Row Formula', tag: 'Optimal', time: 'O(n²)', space: 'O(n²) output', explanation: 'Computes each entry in O(1) from its left neighbor.' },
    ],
    keyTakeaway: 'Compute `nCr` multiplicatively term-by-term instead of computing giant factorials.',
    timeComplexity: 'O(n²)',
    spaceComplexity: 'O(n²) output',
    codeCpp: `vector<vector<int>> generate(int numRows) {
    vector<vector<int>> tri;
    for (int r = 1; r <= numRows; r++) {
        vector<int> row(r, 1);
        long long val = 1;
        for (int c = 1; c < r; c++) {
            val = val * (r - c) / c;
            row[c] = (int)val;
        }
        tri.push_back(move(row));
    }
    return tri;
}`,
  },
  {
    id: 'matrix-block-sum',
    title: 'Matrix Block Sum (2D Prefix Sum)',
    lcNumber: 1314,
    leetcodeUrl: 'https://leetcode.com/problems/matrix-block-sum/',
    difficulty: 'Medium',
    pattern: '2D Prefix Sum',
    logicSlug: 'matrix-2d',
    summary: 'Precompute a padded `(m+1)×(n+1)` prefix grid so ANY rectangle sum answers in O(1)!',
    problemStatement: 'For every cell (i, j), return the sum of all cells within distance k of (i, j) in both row and column.',
    exampleInput: 'mat = [[1,2,3],[4,5,6],[7,8,9]], k = 1',
    exampleOutput: '[[12,21,16],[27,45,33],[24,39,28]]',
    hints: ['Rectangle sum `(r1..r2, c1..c2)` = `p[r2+1][c2+1] - p[r1][c2+1] - p[r2+1][c1] + p[r1][c1]`.'],
    approaches: [
      { name: '2D Prefix Inclusion-Exclusion', tag: 'Optimal', time: 'O(m · n)', space: 'O(m · n)', explanation: 'Instant O(1) query per cell regardless of k!' },
    ],
    keyTakeaway: 'Subtract top + left, then add back the doubly subtracted top-left corner.',
    timeComplexity: 'O(m · n)',
    spaceComplexity: 'O(m · n)',
    codeCpp: `vector<vector<int>> matrixBlockSum(const vector<vector<int>>& mat, int k) {
    int m = mat.size(), n = mat[0].size();
    vector<vector<int>> p(m + 1, vector<int>(n + 1, 0));
    for (int i = 0; i < m; i++)
        for (int j = 0; j < n; j++)
            p[i + 1][j + 1] = mat[i][j] + p[i][j + 1] + p[i + 1][j] - p[i][j  {
    id: 'intersection-sorted-arrays',
    title: 'Intersection of Two Sorted Arrays',
    lcNumber: 349,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/intersection-of-two-sorted-arrays/',
    leetcodeUrl: 'https://leetcode.com/problems/intersection-of-two-arrays/',
    difficulty: 'Easy',
    pattern: 'Two Pointers',
    logicSlug: 'array-basics',
    summary: 'Walk both sorted arrays together, advancing the smaller pointer and recording matches without duplicates.',
    problemStatement: 'Given two sorted arrays a[] and b[], return the distinct elements present in both arrays in sorted order.',
    exampleInput: 'a = [1, 2, 2, 3, 4], b = [2, 2, 4, 6]',
    exampleOutput: '[2, 4]',
    hints: ['Skip consecutive duplicates in a[] and b[] using `i > 0 && a[i] == a[i - 1]`.', 'When `a[i] == b[j]`, push once and advance BOTH pointers!'],
    approaches: [
      { name: 'Two-Pointer Walk', tag: 'Optimal', time: 'O(n + m)', space: 'O(1) extra', explanation: 'Scans each sorted array once with zero extra hash maps.' },
    ],
    keyTakeaway: 'Pairs seamlessly with Union of Two Sorted Arrays — same two-pointer pattern, different push rule.',
    timeComplexity: 'O(n + m)',
    spaceComplexity: 'O(1) extra',
    codeCpp: `vector<int> intersectionSorted(const vector<int>& a, const vector<int>& b) {
    vector<int> res;
    int i = 0, j = 0, n = a.size(), m = b.size();
    while (i < n && j < m) {
        if (i > 0 && a[i] == a[i - 1]) { i++; continue; }
        if (j > 0 && b[j] == b[j - 1]) { j++; continue; }
        if (a[i] < b[j]) i++;
        else if (a[i] > b[j]) j++;
        else { res.push_back(a[i]); i++; j++; }
    }
    return res;
}`,
  },
  {
    id: 'first-missing-positive',
    title: 'First Missing Positive (Cyclic Sort)',
    lcNumber: 41,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/smallest-positive-missing-number-1587115621/1',
    leetcodeUrl: 'https://leetcode.com/problems/first-missing-positive/',
    difficulty: 'Hard',
    pattern: 'Cyclic Sort',
    logicSlug: 'special-techniques',
    summary: 'Place every number `x` in `[1..n]` straight into its home index `x − 1` in O(n) time and O(1) space!',
    problemStatement: 'Given an unsorted integer array (may include negatives, zeros, and duplicates), find the smallest missing positive integer.',
    exampleInput: 'nums = [3, 4, -1, 1]',
    exampleOutput: '2',
    hints: ['While `nums[i]` is in `[1..n]` and `nums[nums[i] - 1] != nums[i]`, swap it to its home slot `nums[i] - 1`!', 'Then scan once: the first index `i` where `nums[i] != i + 1` gives the answer `i + 1`.'],
    approaches: [
      { name: 'Hash Set', tag: 'Better', time: 'O(n)', space: 'O(n)', explanation: 'Stores all values and checks 1, 2, 3…' },
      { name: 'Cyclic Sort (In-Place)', tag: 'Optimal', time: 'O(n)', space: 'O(1)', explanation: 'Each swap puts at least ONE item into its permanent home slot → ≤ n swaps total!' },
    ],
    keyTakeaway: 'Whenever values belong to [1..n], Cyclic Sort unlocks O(n) time and O(1) space cleanly.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    codeCpp: `int firstMissingPositive(vector<int>& nums) {
    int n = nums.size();
    for (int i = 0; i < n; i++) {
        while (nums[i] >= 1 && nums[i] <= n && nums[nums[i] - 1] != nums[i]) {
            swap(nums[i], nums[nums[i] - 1]);
        }
    }
    for (int i = 0; i < n; i++) {
        if (nums[i] != i + 1) return i + 1;
    }
    return n + 1;
}`,
  },
];
    vector<vector<int>> ans(m, vector<int>(n, 0));
    for (int i = 0; i < m; i++) {
        for (int j = 0; j < n; j++) {
            int r1 = max(0, i - k), c1 = max(0, j - k);
            int r2 = min(m - 1, i + k), c2 = min(n - 1, j + k);
            ans[i][j] = p[r2 + 1][c2 + 1] - p[r1][c2 + 1] - p[r2 + 1][c1] + p[r1][c1  {
    id: 'intersection-sorted-arrays',
    title: 'Intersection of Two Sorted Arrays',
    lcNumber: 349,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/intersection-of-two-sorted-arrays/',
    leetcodeUrl: 'https://leetcode.com/problems/intersection-of-two-arrays/',
    difficulty: 'Easy',
    pattern: 'Two Pointers',
    logicSlug: 'array-basics',
    summary: 'Walk both sorted arrays together, advancing the smaller pointer and recording matches without duplicates.',
    problemStatement: 'Given two sorted arrays a[] and b[], return the distinct elements present in both arrays in sorted order.',
    exampleInput: 'a = [1, 2, 2, 3, 4], b = [2, 2, 4, 6]',
    exampleOutput: '[2, 4]',
    hints: ['Skip consecutive duplicates in a[] and b[] using `i > 0 && a[i] == a[i - 1]`.', 'When `a[i] == b[j]`, push once and advance BOTH pointers!'],
    approaches: [
      { name: 'Two-Pointer Walk', tag: 'Optimal', time: 'O(n + m)', space: 'O(1) extra', explanation: 'Scans each sorted array once with zero extra hash maps.' },
    ],
    keyTakeaway: 'Pairs seamlessly with Union of Two Sorted Arrays — same two-pointer pattern, different push rule.',
    timeComplexity: 'O(n + m)',
    spaceComplexity: 'O(1) extra',
    codeCpp: `vector<int> intersectionSorted(const vector<int>& a, const vector<int>& b) {
    vector<int> res;
    int i = 0, j = 0, n = a.size(), m = b.size();
    while (i < n && j < m) {
        if (i > 0 && a[i] == a[i - 1]) { i++; continue; }
        if (j > 0 && b[j] == b[j - 1]) { j++; continue; }
        if (a[i] < b[j]) i++;
        else if (a[i] > b[j]) j++;
        else { res.push_back(a[i]); i++; j++; }
    }
    return res;
}`,
  },
  {
    id: 'first-missing-positive',
    title: 'First Missing Positive (Cyclic Sort)',
    lcNumber: 41,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/smallest-positive-missing-number-1587115621/1',
    leetcodeUrl: 'https://leetcode.com/problems/first-missing-positive/',
    difficulty: 'Hard',
    pattern: 'Cyclic Sort',
    logicSlug: 'special-techniques',
    summary: 'Place every number `x` in `[1..n]` straight into its home index `x − 1` in O(n) time and O(1) space!',
    problemStatement: 'Given an unsorted integer array (may include negatives, zeros, and duplicates), find the smallest missing positive integer.',
    exampleInput: 'nums = [3, 4, -1, 1]',
    exampleOutput: '2',
    hints: ['While `nums[i]` is in `[1..n]` and `nums[nums[i] - 1] != nums[i]`, swap it to its home slot `nums[i] - 1`!', 'Then scan once: the first index `i` where `nums[i] != i + 1` gives the answer `i + 1`.'],
    approaches: [
      { name: 'Hash Set', tag: 'Better', time: 'O(n)', space: 'O(n)', explanation: 'Stores all values and checks 1, 2, 3…' },
      { name: 'Cyclic Sort (In-Place)', tag: 'Optimal', time: 'O(n)', space: 'O(1)', explanation: 'Each swap puts at least ONE item into its permanent home slot → ≤ n swaps total!' },
    ],
    keyTakeaway: 'Whenever values belong to [1..n], Cyclic Sort unlocks O(n) time and O(1) space cleanly.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    codeCpp: `int firstMissingPositive(vector<int>& nums) {
    int n = nums.size();
    for (int i = 0; i < n; i++) {
        while (nums[i] >= 1 && nums[i] <= n && nums[nums[i] - 1] != nums[i]) {
            swap(nums[i], nums[nums[i] - 1]);
        }
    }
    for (int i = 0; i < n; i++) {
        if (nums[i] != i + 1) return i + 1;
    }
    return n + 1;
}`,
  },
];
        }
    }
    return ans;
}`,
  },

  // --- Hard Divide & Conquer ---
  {
    id: 'count-inversions',
    title: 'Count Inversions in an Array',
    gfgUrl: 'https://www.geeksforgeeks.org/problems/inversion-of-array-1587115620/1',
    difficulty: 'Hard',
    pattern: 'Merge Sort Count',
    logicSlug: 'special-techniques',
    summary: 'Whenever `a[j] < a[i]` during Merge Sort, ALL remaining items `a[i..mid]` form inversions → add `(mid - i + 1)`!',
    problemStatement: 'Count pairs `(i, j)` such that `i < j` and `arr[i] > arr[j]`.',
    exampleInput: 'arr = [2, 4, 1, 3, 5]',
    exampleOutput: '3',
    hints: ['Use `long long` for the count — worst case is `n*(n-1)/2`!'],
    approaches: [
      { name: 'Check All Pairs', tag: 'Brute', time: 'O(n²)', space: 'O(1)', explanation: 'Times out at n = 10⁵.' },
      { name: 'Merge Sort Cross-Count', tag: 'Optimal', time: 'O(n log n)', space: 'O(n)', explanation: 'Counts an entire sorted block in O(1) each time.' },
    ],
    keyTakeaway: 'When merging two sorted halves, one element from the right beats every remaining element on the left.',
    timeComplexity: 'O(n log n)',
    spaceComplexity: 'O(n)',
    codeCpp: `long long mergeCount(vector<int>& a, int l, int r, vector<int>& tmp) {
    if (l >= r) return 0;
    int m = l + (r - l) / 2;
    long long inv = mergeCount(a, l, m, tmp) + mergeCount(a, m + 1, r, tmp);
    int i = l, j = m + 1, k = l;
    while (i <= m && j <= r) {
        if (a[i] <= a[j]) tmp[k++] = a[i++  {
    id: 'intersection-sorted-arrays',
    title: 'Intersection of Two Sorted Arrays',
    lcNumber: 349,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/intersection-of-two-sorted-arrays/',
    leetcodeUrl: 'https://leetcode.com/problems/intersection-of-two-arrays/',
    difficulty: 'Easy',
    pattern: 'Two Pointers',
    logicSlug: 'array-basics',
    summary: 'Walk both sorted arrays together, advancing the smaller pointer and recording matches without duplicates.',
    problemStatement: 'Given two sorted arrays a[] and b[], return the distinct elements present in both arrays in sorted order.',
    exampleInput: 'a = [1, 2, 2, 3, 4], b = [2, 2, 4, 6]',
    exampleOutput: '[2, 4]',
    hints: ['Skip consecutive duplicates in a[] and b[] using `i > 0 && a[i] == a[i - 1]`.', 'When `a[i] == b[j]`, push once and advance BOTH pointers!'],
    approaches: [
      { name: 'Two-Pointer Walk', tag: 'Optimal', time: 'O(n + m)', space: 'O(1) extra', explanation: 'Scans each sorted array once with zero extra hash maps.' },
    ],
    keyTakeaway: 'Pairs seamlessly with Union of Two Sorted Arrays — same two-pointer pattern, different push rule.',
    timeComplexity: 'O(n + m)',
    spaceComplexity: 'O(1) extra',
    codeCpp: `vector<int> intersectionSorted(const vector<int>& a, const vector<int>& b) {
    vector<int> res;
    int i = 0, j = 0, n = a.size(), m = b.size();
    while (i < n && j < m) {
        if (i > 0 && a[i] == a[i - 1]) { i++; continue; }
        if (j > 0 && b[j] == b[j - 1]) { j++; continue; }
        if (a[i] < b[j]) i++;
        else if (a[i] > b[j]) j++;
        else { res.push_back(a[i]); i++; j++; }
    }
    return res;
}`,
  },
  {
    id: 'first-missing-positive',
    title: 'First Missing Positive (Cyclic Sort)',
    lcNumber: 41,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/smallest-positive-missing-number-1587115621/1',
    leetcodeUrl: 'https://leetcode.com/problems/first-missing-positive/',
    difficulty: 'Hard',
    pattern: 'Cyclic Sort',
    logicSlug: 'special-techniques',
    summary: 'Place every number `x` in `[1..n]` straight into its home index `x − 1` in O(n) time and O(1) space!',
    problemStatement: 'Given an unsorted integer array (may include negatives, zeros, and duplicates), find the smallest missing positive integer.',
    exampleInput: 'nums = [3, 4, -1, 1]',
    exampleOutput: '2',
    hints: ['While `nums[i]` is in `[1..n]` and `nums[nums[i] - 1] != nums[i]`, swap it to its home slot `nums[i] - 1`!', 'Then scan once: the first index `i` where `nums[i] != i + 1` gives the answer `i + 1`.'],
    approaches: [
      { name: 'Hash Set', tag: 'Better', time: 'O(n)', space: 'O(n)', explanation: 'Stores all values and checks 1, 2, 3…' },
      { name: 'Cyclic Sort (In-Place)', tag: 'Optimal', time: 'O(n)', space: 'O(1)', explanation: 'Each swap puts at least ONE item into its permanent home slot → ≤ n swaps total!' },
    ],
    keyTakeaway: 'Whenever values belong to [1..n], Cyclic Sort unlocks O(n) time and O(1) space cleanly.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    codeCpp: `int firstMissingPositive(vector<int>& nums) {
    int n = nums.size();
    for (int i = 0; i < n; i++) {
        while (nums[i] >= 1 && nums[i] <= n && nums[nums[i] - 1] != nums[i]) {
            swap(nums[i], nums[nums[i] - 1]);
        }
    }
    for (int i = 0; i < n; i++) {
        if (nums[i] != i + 1) return i + 1;
    }
    return n + 1;
}`,
  },
];
        else { inv += (m - i + 1); tmp[k++] = a[j++  {
    id: 'intersection-sorted-arrays',
    title: 'Intersection of Two Sorted Arrays',
    lcNumber: 349,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/intersection-of-two-sorted-arrays/',
    leetcodeUrl: 'https://leetcode.com/problems/intersection-of-two-arrays/',
    difficulty: 'Easy',
    pattern: 'Two Pointers',
    logicSlug: 'array-basics',
    summary: 'Walk both sorted arrays together, advancing the smaller pointer and recording matches without duplicates.',
    problemStatement: 'Given two sorted arrays a[] and b[], return the distinct elements present in both arrays in sorted order.',
    exampleInput: 'a = [1, 2, 2, 3, 4], b = [2, 2, 4, 6]',
    exampleOutput: '[2, 4]',
    hints: ['Skip consecutive duplicates in a[] and b[] using `i > 0 && a[i] == a[i - 1]`.', 'When `a[i] == b[j]`, push once and advance BOTH pointers!'],
    approaches: [
      { name: 'Two-Pointer Walk', tag: 'Optimal', time: 'O(n + m)', space: 'O(1) extra', explanation: 'Scans each sorted array once with zero extra hash maps.' },
    ],
    keyTakeaway: 'Pairs seamlessly with Union of Two Sorted Arrays — same two-pointer pattern, different push rule.',
    timeComplexity: 'O(n + m)',
    spaceComplexity: 'O(1) extra',
    codeCpp: `vector<int> intersectionSorted(const vector<int>& a, const vector<int>& b) {
    vector<int> res;
    int i = 0, j = 0, n = a.size(), m = b.size();
    while (i < n && j < m) {
        if (i > 0 && a[i] == a[i - 1]) { i++; continue; }
        if (j > 0 && b[j] == b[j - 1]) { j++; continue; }
        if (a[i] < b[j]) i++;
        else if (a[i] > b[j]) j++;
        else { res.push_back(a[i]); i++; j++; }
    }
    return res;
}`,
  },
  {
    id: 'first-missing-positive',
    title: 'First Missing Positive (Cyclic Sort)',
    lcNumber: 41,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/smallest-positive-missing-number-1587115621/1',
    leetcodeUrl: 'https://leetcode.com/problems/first-missing-positive/',
    difficulty: 'Hard',
    pattern: 'Cyclic Sort',
    logicSlug: 'special-techniques',
    summary: 'Place every number `x` in `[1..n]` straight into its home index `x − 1` in O(n) time and O(1) space!',
    problemStatement: 'Given an unsorted integer array (may include negatives, zeros, and duplicates), find the smallest missing positive integer.',
    exampleInput: 'nums = [3, 4, -1, 1]',
    exampleOutput: '2',
    hints: ['While `nums[i]` is in `[1..n]` and `nums[nums[i] - 1] != nums[i]`, swap it to its home slot `nums[i] - 1`!', 'Then scan once: the first index `i` where `nums[i] != i + 1` gives the answer `i + 1`.'],
    approaches: [
      { name: 'Hash Set', tag: 'Better', time: 'O(n)', space: 'O(n)', explanation: 'Stores all values and checks 1, 2, 3…' },
      { name: 'Cyclic Sort (In-Place)', tag: 'Optimal', time: 'O(n)', space: 'O(1)', explanation: 'Each swap puts at least ONE item into its permanent home slot → ≤ n swaps total!' },
    ],
    keyTakeaway: 'Whenever values belong to [1..n], Cyclic Sort unlocks O(n) time and O(1) space cleanly.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    codeCpp: `int firstMissingPositive(vector<int>& nums) {
    int n = nums.size();
    for (int i = 0; i < n; i++) {
        while (nums[i] >= 1 && nums[i] <= n && nums[nums[i] - 1] != nums[i]) {
            swap(nums[i], nums[nums[i] - 1]);
        }
    }
    for (int i = 0; i < n; i++) {
        if (nums[i] != i + 1) return i + 1;
    }
    return n + 1;
}`,
  },
]; }
    }
    while (i <= m) tmp[k++] = a[i++  {
    id: 'intersection-sorted-arrays',
    title: 'Intersection of Two Sorted Arrays',
    lcNumber: 349,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/intersection-of-two-sorted-arrays/',
    leetcodeUrl: 'https://leetcode.com/problems/intersection-of-two-arrays/',
    difficulty: 'Easy',
    pattern: 'Two Pointers',
    logicSlug: 'array-basics',
    summary: 'Walk both sorted arrays together, advancing the smaller pointer and recording matches without duplicates.',
    problemStatement: 'Given two sorted arrays a[] and b[], return the distinct elements present in both arrays in sorted order.',
    exampleInput: 'a = [1, 2, 2, 3, 4], b = [2, 2, 4, 6]',
    exampleOutput: '[2, 4]',
    hints: ['Skip consecutive duplicates in a[] and b[] using `i > 0 && a[i] == a[i - 1]`.', 'When `a[i] == b[j]`, push once and advance BOTH pointers!'],
    approaches: [
      { name: 'Two-Pointer Walk', tag: 'Optimal', time: 'O(n + m)', space: 'O(1) extra', explanation: 'Scans each sorted array once with zero extra hash maps.' },
    ],
    keyTakeaway: 'Pairs seamlessly with Union of Two Sorted Arrays — same two-pointer pattern, different push rule.',
    timeComplexity: 'O(n + m)',
    spaceComplexity: 'O(1) extra',
    codeCpp: `vector<int> intersectionSorted(const vector<int>& a, const vector<int>& b) {
    vector<int> res;
    int i = 0, j = 0, n = a.size(), m = b.size();
    while (i < n && j < m) {
        if (i > 0 && a[i] == a[i - 1]) { i++; continue; }
        if (j > 0 && b[j] == b[j - 1]) { j++; continue; }
        if (a[i] < b[j]) i++;
        else if (a[i] > b[j]) j++;
        else { res.push_back(a[i]); i++; j++; }
    }
    return res;
}`,
  },
  {
    id: 'first-missing-positive',
    title: 'First Missing Positive (Cyclic Sort)',
    lcNumber: 41,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/smallest-positive-missing-number-1587115621/1',
    leetcodeUrl: 'https://leetcode.com/problems/first-missing-positive/',
    difficulty: 'Hard',
    pattern: 'Cyclic Sort',
    logicSlug: 'special-techniques',
    summary: 'Place every number `x` in `[1..n]` straight into its home index `x − 1` in O(n) time and O(1) space!',
    problemStatement: 'Given an unsorted integer array (may include negatives, zeros, and duplicates), find the smallest missing positive integer.',
    exampleInput: 'nums = [3, 4, -1, 1]',
    exampleOutput: '2',
    hints: ['While `nums[i]` is in `[1..n]` and `nums[nums[i] - 1] != nums[i]`, swap it to its home slot `nums[i] - 1`!', 'Then scan once: the first index `i` where `nums[i] != i + 1` gives the answer `i + 1`.'],
    approaches: [
      { name: 'Hash Set', tag: 'Better', time: 'O(n)', space: 'O(n)', explanation: 'Stores all values and checks 1, 2, 3…' },
      { name: 'Cyclic Sort (In-Place)', tag: 'Optimal', time: 'O(n)', space: 'O(1)', explanation: 'Each swap puts at least ONE item into its permanent home slot → ≤ n swaps total!' },
    ],
    keyTakeaway: 'Whenever values belong to [1..n], Cyclic Sort unlocks O(n) time and O(1) space cleanly.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    codeCpp: `int firstMissingPositive(vector<int>& nums) {
    int n = nums.size();
    for (int i = 0; i < n; i++) {
        while (nums[i] >= 1 && nums[i] <= n && nums[nums[i] - 1] != nums[i]) {
            swap(nums[i], nums[nums[i] - 1]);
        }
    }
    for (int i = 0; i < n; i++) {
        if (nums[i] != i + 1) return i + 1;
    }
    return n + 1;
}`,
  },
];
    while (j <= r) tmp[k++] = a[j++  {
    id: 'intersection-sorted-arrays',
    title: 'Intersection of Two Sorted Arrays',
    lcNumber: 349,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/intersection-of-two-sorted-arrays/',
    leetcodeUrl: 'https://leetcode.com/problems/intersection-of-two-arrays/',
    difficulty: 'Easy',
    pattern: 'Two Pointers',
    logicSlug: 'array-basics',
    summary: 'Walk both sorted arrays together, advancing the smaller pointer and recording matches without duplicates.',
    problemStatement: 'Given two sorted arrays a[] and b[], return the distinct elements present in both arrays in sorted order.',
    exampleInput: 'a = [1, 2, 2, 3, 4], b = [2, 2, 4, 6]',
    exampleOutput: '[2, 4]',
    hints: ['Skip consecutive duplicates in a[] and b[] using `i > 0 && a[i] == a[i - 1]`.', 'When `a[i] == b[j]`, push once and advance BOTH pointers!'],
    approaches: [
      { name: 'Two-Pointer Walk', tag: 'Optimal', time: 'O(n + m)', space: 'O(1) extra', explanation: 'Scans each sorted array once with zero extra hash maps.' },
    ],
    keyTakeaway: 'Pairs seamlessly with Union of Two Sorted Arrays — same two-pointer pattern, different push rule.',
    timeComplexity: 'O(n + m)',
    spaceComplexity: 'O(1) extra',
    codeCpp: `vector<int> intersectionSorted(const vector<int>& a, const vector<int>& b) {
    vector<int> res;
    int i = 0, j = 0, n = a.size(), m = b.size();
    while (i < n && j < m) {
        if (i > 0 && a[i] == a[i - 1]) { i++; continue; }
        if (j > 0 && b[j] == b[j - 1]) { j++; continue; }
        if (a[i] < b[j]) i++;
        else if (a[i] > b[j]) j++;
        else { res.push_back(a[i]); i++; j++; }
    }
    return res;
}`,
  },
  {
    id: 'first-missing-positive',
    title: 'First Missing Positive (Cyclic Sort)',
    lcNumber: 41,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/smallest-positive-missing-number-1587115621/1',
    leetcodeUrl: 'https://leetcode.com/problems/first-missing-positive/',
    difficulty: 'Hard',
    pattern: 'Cyclic Sort',
    logicSlug: 'special-techniques',
    summary: 'Place every number `x` in `[1..n]` straight into its home index `x − 1` in O(n) time and O(1) space!',
    problemStatement: 'Given an unsorted integer array (may include negatives, zeros, and duplicates), find the smallest missing positive integer.',
    exampleInput: 'nums = [3, 4, -1, 1]',
    exampleOutput: '2',
    hints: ['While `nums[i]` is in `[1..n]` and `nums[nums[i] - 1] != nums[i]`, swap it to its home slot `nums[i] - 1`!', 'Then scan once: the first index `i` where `nums[i] != i + 1` gives the answer `i + 1`.'],
    approaches: [
      { name: 'Hash Set', tag: 'Better', time: 'O(n)', space: 'O(n)', explanation: 'Stores all values and checks 1, 2, 3…' },
      { name: 'Cyclic Sort (In-Place)', tag: 'Optimal', time: 'O(n)', space: 'O(1)', explanation: 'Each swap puts at least ONE item into its permanent home slot → ≤ n swaps total!' },
    ],
    keyTakeaway: 'Whenever values belong to [1..n], Cyclic Sort unlocks O(n) time and O(1) space cleanly.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    codeCpp: `int firstMissingPositive(vector<int>& nums) {
    int n = nums.size();
    for (int i = 0; i < n; i++) {
        while (nums[i] >= 1 && nums[i] <= n && nums[nums[i] - 1] != nums[i]) {
            swap(nums[i], nums[nums[i] - 1]);
        }
    }
    for (int i = 0; i < n; i++) {
        if (nums[i] != i + 1) return i + 1;
    }
    return n + 1;
}`,
  },
];
    for (int x = l; x <= r; x++) a[x] = tmp[x  {
    id: 'intersection-sorted-arrays',
    title: 'Intersection of Two Sorted Arrays',
    lcNumber: 349,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/intersection-of-two-sorted-arrays/',
    leetcodeUrl: 'https://leetcode.com/problems/intersection-of-two-arrays/',
    difficulty: 'Easy',
    pattern: 'Two Pointers',
    logicSlug: 'array-basics',
    summary: 'Walk both sorted arrays together, advancing the smaller pointer and recording matches without duplicates.',
    problemStatement: 'Given two sorted arrays a[] and b[], return the distinct elements present in both arrays in sorted order.',
    exampleInput: 'a = [1, 2, 2, 3, 4], b = [2, 2, 4, 6]',
    exampleOutput: '[2, 4]',
    hints: ['Skip consecutive duplicates in a[] and b[] using `i > 0 && a[i] == a[i - 1]`.', 'When `a[i] == b[j]`, push once and advance BOTH pointers!'],
    approaches: [
      { name: 'Two-Pointer Walk', tag: 'Optimal', time: 'O(n + m)', space: 'O(1) extra', explanation: 'Scans each sorted array once with zero extra hash maps.' },
    ],
    keyTakeaway: 'Pairs seamlessly with Union of Two Sorted Arrays — same two-pointer pattern, different push rule.',
    timeComplexity: 'O(n + m)',
    spaceComplexity: 'O(1) extra',
    codeCpp: `vector<int> intersectionSorted(const vector<int>& a, const vector<int>& b) {
    vector<int> res;
    int i = 0, j = 0, n = a.size(), m = b.size();
    while (i < n && j < m) {
        if (i > 0 && a[i] == a[i - 1]) { i++; continue; }
        if (j > 0 && b[j] == b[j - 1]) { j++; continue; }
        if (a[i] < b[j]) i++;
        else if (a[i] > b[j]) j++;
        else { res.push_back(a[i]); i++; j++; }
    }
    return res;
}`,
  },
  {
    id: 'first-missing-positive',
    title: 'First Missing Positive (Cyclic Sort)',
    lcNumber: 41,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/smallest-positive-missing-number-1587115621/1',
    leetcodeUrl: 'https://leetcode.com/problems/first-missing-positive/',
    difficulty: 'Hard',
    pattern: 'Cyclic Sort',
    logicSlug: 'special-techniques',
    summary: 'Place every number `x` in `[1..n]` straight into its home index `x − 1` in O(n) time and O(1) space!',
    problemStatement: 'Given an unsorted integer array (may include negatives, zeros, and duplicates), find the smallest missing positive integer.',
    exampleInput: 'nums = [3, 4, -1, 1]',
    exampleOutput: '2',
    hints: ['While `nums[i]` is in `[1..n]` and `nums[nums[i] - 1] != nums[i]`, swap it to its home slot `nums[i] - 1`!', 'Then scan once: the first index `i` where `nums[i] != i + 1` gives the answer `i + 1`.'],
    approaches: [
      { name: 'Hash Set', tag: 'Better', time: 'O(n)', space: 'O(n)', explanation: 'Stores all values and checks 1, 2, 3…' },
      { name: 'Cyclic Sort (In-Place)', tag: 'Optimal', time: 'O(n)', space: 'O(1)', explanation: 'Each swap puts at least ONE item into its permanent home slot → ≤ n swaps total!' },
    ],
    keyTakeaway: 'Whenever values belong to [1..n], Cyclic Sort unlocks O(n) time and O(1) space cleanly.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    codeCpp: `int firstMissingPositive(vector<int>& nums) {
    int n = nums.size();
    for (int i = 0; i < n; i++) {
        while (nums[i] >= 1 && nums[i] <= n && nums[nums[i] - 1] != nums[i]) {
            swap(nums[i], nums[nums[i] - 1]);
        }
    }
    for (int i = 0; i < n; i++) {
        if (nums[i] != i + 1) return i + 1;
    }
    return n + 1;
}`,
  },
];
    return inv;
}`,
  },
  {
    id: 'reverse-pairs-array',
    title: 'Reverse Pairs (nums[i] > 2 × nums[j])',
    lcNumber: 493,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/reverse-pairs/1',
    leetcodeUrl: 'https://leetcode.com/problems/reverse-pairs/',
    difficulty: 'Hard',
    pattern: 'Merge Sort + Two Pointers',
    logicSlug: 'special-techniques',
    summary: 'Count valid cross pairs with a separate one-way pointer pass right before merging two sorted halves.',
    problemStatement: 'Given an integer array nums, return the number of pairs `(i, j)` where `i < j` and `nums[i] > 2 * nums[j]`.',
    exampleInput: 'nums = [2, 4, 3, 5, 1]',
    exampleOutput: '3',
    hints: ['Cast `2LL * a[j]` to avoid 32-bit overflow!', 'Pointer `j` never resets backward across the left half.'],
    approaches: [
      { name: 'Merge Sort + Separate Count', tag: 'Optimal', time: 'O(n log n)', space: 'O(n)', explanation: 'Counting adds only O(n) per level.' },
    ],
    keyTakeaway: 'When the condition (`a[i] > 2*a[j]`) differs from sorting (`a[i] > a[j]`), count in a separate O(n) pass before merging.',
    timeComplexity: 'O(n log n)',
    spaceComplexity: 'O(n)',
    codeCpp: `long long reversePairsSort(vector<int>& a, int l, int r, vector<int>& tmp) {
    if (l >= r) return 0;
    int m = l + (r - l) / 2;
    long long cnt = reversePairsSort(a, l, m, tmp) + reversePairsSort(a, m + 1, r, tmp);
    int j = m + 1;
    for (int i = l; i <= m; i++) {
        while (j <= r && a[i] > 2LL * a[j]) j++;
        cnt += (j - (m + 1));
    }
    int i = l, k = l; j = m + 1;
    while (i <= m && j <= r) tmp[k++] = (a[i] <= a[j]) ? a[i++] : a[j++  {
    id: 'intersection-sorted-arrays',
    title: 'Intersection of Two Sorted Arrays',
    lcNumber: 349,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/intersection-of-two-sorted-arrays/',
    leetcodeUrl: 'https://leetcode.com/problems/intersection-of-two-arrays/',
    difficulty: 'Easy',
    pattern: 'Two Pointers',
    logicSlug: 'array-basics',
    summary: 'Walk both sorted arrays together, advancing the smaller pointer and recording matches without duplicates.',
    problemStatement: 'Given two sorted arrays a[] and b[], return the distinct elements present in both arrays in sorted order.',
    exampleInput: 'a = [1, 2, 2, 3, 4], b = [2, 2, 4, 6]',
    exampleOutput: '[2, 4]',
    hints: ['Skip consecutive duplicates in a[] and b[] using `i > 0 && a[i] == a[i - 1]`.', 'When `a[i] == b[j]`, push once and advance BOTH pointers!'],
    approaches: [
      { name: 'Two-Pointer Walk', tag: 'Optimal', time: 'O(n + m)', space: 'O(1) extra', explanation: 'Scans each sorted array once with zero extra hash maps.' },
    ],
    keyTakeaway: 'Pairs seamlessly with Union of Two Sorted Arrays — same two-pointer pattern, different push rule.',
    timeComplexity: 'O(n + m)',
    spaceComplexity: 'O(1) extra',
    codeCpp: `vector<int> intersectionSorted(const vector<int>& a, const vector<int>& b) {
    vector<int> res;
    int i = 0, j = 0, n = a.size(), m = b.size();
    while (i < n && j < m) {
        if (i > 0 && a[i] == a[i - 1]) { i++; continue; }
        if (j > 0 && b[j] == b[j - 1]) { j++; continue; }
        if (a[i] < b[j]) i++;
        else if (a[i] > b[j]) j++;
        else { res.push_back(a[i]); i++; j++; }
    }
    return res;
}`,
  },
  {
    id: 'first-missing-positive',
    title: 'First Missing Positive (Cyclic Sort)',
    lcNumber: 41,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/smallest-positive-missing-number-1587115621/1',
    leetcodeUrl: 'https://leetcode.com/problems/first-missing-positive/',
    difficulty: 'Hard',
    pattern: 'Cyclic Sort',
    logicSlug: 'special-techniques',
    summary: 'Place every number `x` in `[1..n]` straight into its home index `x − 1` in O(n) time and O(1) space!',
    problemStatement: 'Given an unsorted integer array (may include negatives, zeros, and duplicates), find the smallest missing positive integer.',
    exampleInput: 'nums = [3, 4, -1, 1]',
    exampleOutput: '2',
    hints: ['While `nums[i]` is in `[1..n]` and `nums[nums[i] - 1] != nums[i]`, swap it to its home slot `nums[i] - 1`!', 'Then scan once: the first index `i` where `nums[i] != i + 1` gives the answer `i + 1`.'],
    approaches: [
      { name: 'Hash Set', tag: 'Better', time: 'O(n)', space: 'O(n)', explanation: 'Stores all values and checks 1, 2, 3…' },
      { name: 'Cyclic Sort (In-Place)', tag: 'Optimal', time: 'O(n)', space: 'O(1)', explanation: 'Each swap puts at least ONE item into its permanent home slot → ≤ n swaps total!' },
    ],
    keyTakeaway: 'Whenever values belong to [1..n], Cyclic Sort unlocks O(n) time and O(1) space cleanly.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    codeCpp: `int firstMissingPositive(vector<int>& nums) {
    int n = nums.size();
    for (int i = 0; i < n; i++) {
        while (nums[i] >= 1 && nums[i] <= n && nums[nums[i] - 1] != nums[i]) {
            swap(nums[i], nums[nums[i] - 1]);
        }
    }
    for (int i = 0; i < n; i++) {
        if (nums[i] != i + 1) return i + 1;
    }
    return n + 1;
}`,
  },
];
    while (i <= m) tmp[k++] = a[i++  {
    id: 'intersection-sorted-arrays',
    title: 'Intersection of Two Sorted Arrays',
    lcNumber: 349,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/intersection-of-two-sorted-arrays/',
    leetcodeUrl: 'https://leetcode.com/problems/intersection-of-two-arrays/',
    difficulty: 'Easy',
    pattern: 'Two Pointers',
    logicSlug: 'array-basics',
    summary: 'Walk both sorted arrays together, advancing the smaller pointer and recording matches without duplicates.',
    problemStatement: 'Given two sorted arrays a[] and b[], return the distinct elements present in both arrays in sorted order.',
    exampleInput: 'a = [1, 2, 2, 3, 4], b = [2, 2, 4, 6]',
    exampleOutput: '[2, 4]',
    hints: ['Skip consecutive duplicates in a[] and b[] using `i > 0 && a[i] == a[i - 1]`.', 'When `a[i] == b[j]`, push once and advance BOTH pointers!'],
    approaches: [
      { name: 'Two-Pointer Walk', tag: 'Optimal', time: 'O(n + m)', space: 'O(1) extra', explanation: 'Scans each sorted array once with zero extra hash maps.' },
    ],
    keyTakeaway: 'Pairs seamlessly with Union of Two Sorted Arrays — same two-pointer pattern, different push rule.',
    timeComplexity: 'O(n + m)',
    spaceComplexity: 'O(1) extra',
    codeCpp: `vector<int> intersectionSorted(const vector<int>& a, const vector<int>& b) {
    vector<int> res;
    int i = 0, j = 0, n = a.size(), m = b.size();
    while (i < n && j < m) {
        if (i > 0 && a[i] == a[i - 1]) { i++; continue; }
        if (j > 0 && b[j] == b[j - 1]) { j++; continue; }
        if (a[i] < b[j]) i++;
        else if (a[i] > b[j]) j++;
        else { res.push_back(a[i]); i++; j++; }
    }
    return res;
}`,
  },
  {
    id: 'first-missing-positive',
    title: 'First Missing Positive (Cyclic Sort)',
    lcNumber: 41,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/smallest-positive-missing-number-1587115621/1',
    leetcodeUrl: 'https://leetcode.com/problems/first-missing-positive/',
    difficulty: 'Hard',
    pattern: 'Cyclic Sort',
    logicSlug: 'special-techniques',
    summary: 'Place every number `x` in `[1..n]` straight into its home index `x − 1` in O(n) time and O(1) space!',
    problemStatement: 'Given an unsorted integer array (may include negatives, zeros, and duplicates), find the smallest missing positive integer.',
    exampleInput: 'nums = [3, 4, -1, 1]',
    exampleOutput: '2',
    hints: ['While `nums[i]` is in `[1..n]` and `nums[nums[i] - 1] != nums[i]`, swap it to its home slot `nums[i] - 1`!', 'Then scan once: the first index `i` where `nums[i] != i + 1` gives the answer `i + 1`.'],
    approaches: [
      { name: 'Hash Set', tag: 'Better', time: 'O(n)', space: 'O(n)', explanation: 'Stores all values and checks 1, 2, 3…' },
      { name: 'Cyclic Sort (In-Place)', tag: 'Optimal', time: 'O(n)', space: 'O(1)', explanation: 'Each swap puts at least ONE item into its permanent home slot → ≤ n swaps total!' },
    ],
    keyTakeaway: 'Whenever values belong to [1..n], Cyclic Sort unlocks O(n) time and O(1) space cleanly.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    codeCpp: `int firstMissingPositive(vector<int>& nums) {
    int n = nums.size();
    for (int i = 0; i < n; i++) {
        while (nums[i] >= 1 && nums[i] <= n && nums[nums[i] - 1] != nums[i]) {
            swap(nums[i], nums[nums[i] - 1]);
        }
    }
    for (int i = 0; i < n; i++) {
        if (nums[i] != i + 1) return i + 1;
    }
    return n + 1;
}`,
  },
];
    while (j <= r) tmp[k++] = a[j++  {
    id: 'intersection-sorted-arrays',
    title: 'Intersection of Two Sorted Arrays',
    lcNumber: 349,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/intersection-of-two-sorted-arrays/',
    leetcodeUrl: 'https://leetcode.com/problems/intersection-of-two-arrays/',
    difficulty: 'Easy',
    pattern: 'Two Pointers',
    logicSlug: 'array-basics',
    summary: 'Walk both sorted arrays together, advancing the smaller pointer and recording matches without duplicates.',
    problemStatement: 'Given two sorted arrays a[] and b[], return the distinct elements present in both arrays in sorted order.',
    exampleInput: 'a = [1, 2, 2, 3, 4], b = [2, 2, 4, 6]',
    exampleOutput: '[2, 4]',
    hints: ['Skip consecutive duplicates in a[] and b[] using `i > 0 && a[i] == a[i - 1]`.', 'When `a[i] == b[j]`, push once and advance BOTH pointers!'],
    approaches: [
      { name: 'Two-Pointer Walk', tag: 'Optimal', time: 'O(n + m)', space: 'O(1) extra', explanation: 'Scans each sorted array once with zero extra hash maps.' },
    ],
    keyTakeaway: 'Pairs seamlessly with Union of Two Sorted Arrays — same two-pointer pattern, different push rule.',
    timeComplexity: 'O(n + m)',
    spaceComplexity: 'O(1) extra',
    codeCpp: `vector<int> intersectionSorted(const vector<int>& a, const vector<int>& b) {
    vector<int> res;
    int i = 0, j = 0, n = a.size(), m = b.size();
    while (i < n && j < m) {
        if (i > 0 && a[i] == a[i - 1]) { i++; continue; }
        if (j > 0 && b[j] == b[j - 1]) { j++; continue; }
        if (a[i] < b[j]) i++;
        else if (a[i] > b[j]) j++;
        else { res.push_back(a[i]); i++; j++; }
    }
    return res;
}`,
  },
  {
    id: 'first-missing-positive',
    title: 'First Missing Positive (Cyclic Sort)',
    lcNumber: 41,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/smallest-positive-missing-number-1587115621/1',
    leetcodeUrl: 'https://leetcode.com/problems/first-missing-positive/',
    difficulty: 'Hard',
    pattern: 'Cyclic Sort',
    logicSlug: 'special-techniques',
    summary: 'Place every number `x` in `[1..n]` straight into its home index `x − 1` in O(n) time and O(1) space!',
    problemStatement: 'Given an unsorted integer array (may include negatives, zeros, and duplicates), find the smallest missing positive integer.',
    exampleInput: 'nums = [3, 4, -1, 1]',
    exampleOutput: '2',
    hints: ['While `nums[i]` is in `[1..n]` and `nums[nums[i] - 1] != nums[i]`, swap it to its home slot `nums[i] - 1`!', 'Then scan once: the first index `i` where `nums[i] != i + 1` gives the answer `i + 1`.'],
    approaches: [
      { name: 'Hash Set', tag: 'Better', time: 'O(n)', space: 'O(n)', explanation: 'Stores all values and checks 1, 2, 3…' },
      { name: 'Cyclic Sort (In-Place)', tag: 'Optimal', time: 'O(n)', space: 'O(1)', explanation: 'Each swap puts at least ONE item into its permanent home slot → ≤ n swaps total!' },
    ],
    keyTakeaway: 'Whenever values belong to [1..n], Cyclic Sort unlocks O(n) time and O(1) space cleanly.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    codeCpp: `int firstMissingPositive(vector<int>& nums) {
    int n = nums.size();
    for (int i = 0; i < n; i++) {
        while (nums[i] >= 1 && nums[i] <= n && nums[nums[i] - 1] != nums[i]) {
            swap(nums[i], nums[nums[i] - 1]);
        }
    }
    for (int i = 0; i < n; i++) {
        if (nums[i] != i + 1) return i + 1;
    }
    return n + 1;
}`,
  },
];
    for (int x = l; x <= r; x++) a[x] = tmp[x  {
    id: 'intersection-sorted-arrays',
    title: 'Intersection of Two Sorted Arrays',
    lcNumber: 349,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/intersection-of-two-sorted-arrays/',
    leetcodeUrl: 'https://leetcode.com/problems/intersection-of-two-arrays/',
    difficulty: 'Easy',
    pattern: 'Two Pointers',
    logicSlug: 'array-basics',
    summary: 'Walk both sorted arrays together, advancing the smaller pointer and recording matches without duplicates.',
    problemStatement: 'Given two sorted arrays a[] and b[], return the distinct elements present in both arrays in sorted order.',
    exampleInput: 'a = [1, 2, 2, 3, 4], b = [2, 2, 4, 6]',
    exampleOutput: '[2, 4]',
    hints: ['Skip consecutive duplicates in a[] and b[] using `i > 0 && a[i] == a[i - 1]`.', 'When `a[i] == b[j]`, push once and advance BOTH pointers!'],
    approaches: [
      { name: 'Two-Pointer Walk', tag: 'Optimal', time: 'O(n + m)', space: 'O(1) extra', explanation: 'Scans each sorted array once with zero extra hash maps.' },
    ],
    keyTakeaway: 'Pairs seamlessly with Union of Two Sorted Arrays — same two-pointer pattern, different push rule.',
    timeComplexity: 'O(n + m)',
    spaceComplexity: 'O(1) extra',
    codeCpp: `vector<int> intersectionSorted(const vector<int>& a, const vector<int>& b) {
    vector<int> res;
    int i = 0, j = 0, n = a.size(), m = b.size();
    while (i < n && j < m) {
        if (i > 0 && a[i] == a[i - 1]) { i++; continue; }
        if (j > 0 && b[j] == b[j - 1]) { j++; continue; }
        if (a[i] < b[j]) i++;
        else if (a[i] > b[j]) j++;
        else { res.push_back(a[i]); i++; j++; }
    }
    return res;
}`,
  },
  {
    id: 'first-missing-positive',
    title: 'First Missing Positive (Cyclic Sort)',
    lcNumber: 41,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/smallest-positive-missing-number-1587115621/1',
    leetcodeUrl: 'https://leetcode.com/problems/first-missing-positive/',
    difficulty: 'Hard',
    pattern: 'Cyclic Sort',
    logicSlug: 'special-techniques',
    summary: 'Place every number `x` in `[1..n]` straight into its home index `x − 1` in O(n) time and O(1) space!',
    problemStatement: 'Given an unsorted integer array (may include negatives, zeros, and duplicates), find the smallest missing positive integer.',
    exampleInput: 'nums = [3, 4, -1, 1]',
    exampleOutput: '2',
    hints: ['While `nums[i]` is in `[1..n]` and `nums[nums[i] - 1] != nums[i]`, swap it to its home slot `nums[i] - 1`!', 'Then scan once: the first index `i` where `nums[i] != i + 1` gives the answer `i + 1`.'],
    approaches: [
      { name: 'Hash Set', tag: 'Better', time: 'O(n)', space: 'O(n)', explanation: 'Stores all values and checks 1, 2, 3…' },
      { name: 'Cyclic Sort (In-Place)', tag: 'Optimal', time: 'O(n)', space: 'O(1)', explanation: 'Each swap puts at least ONE item into its permanent home slot → ≤ n swaps total!' },
    ],
    keyTakeaway: 'Whenever values belong to [1..n], Cyclic Sort unlocks O(n) time and O(1) space cleanly.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    codeCpp: `int firstMissingPositive(vector<int>& nums) {
    int n = nums.size();
    for (int i = 0; i < n; i++) {
        while (nums[i] >= 1 && nums[i] <= n && nums[nums[i] - 1] != nums[i]) {
            swap(nums[i], nums[nums[i] - 1]);
        }
    }
    for (int i = 0; i < n; i++) {
        if (nums[i] != i + 1) return i + 1;
    }
    return n + 1;
}`,
  },
];
    return cnt;
}`,
  },
  {
    id: 'intersection-sorted-arrays',
    title: 'Intersection of Two Sorted Arrays',
    lcNumber: 349,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/intersection-of-two-sorted-arrays/',
    leetcodeUrl: 'https://leetcode.com/problems/intersection-of-two-arrays/',
    difficulty: 'Easy',
    pattern: 'Two Pointers',
    logicSlug: 'array-basics',
    summary: 'Walk both sorted arrays together, advancing the smaller pointer and recording matches without duplicates.',
    problemStatement: 'Given two sorted arrays a[] and b[], return the distinct elements present in both arrays in sorted order.',
    exampleInput: 'a = [1, 2, 2, 3, 4], b = [2, 2, 4, 6]',
    exampleOutput: '[2, 4]',
    hints: ['Skip consecutive duplicates in a[] and b[] using `i > 0 && a[i] == a[i - 1]`.', 'When `a[i] == b[j]`, push once and advance BOTH pointers!'],
    approaches: [
      { name: 'Two-Pointer Walk', tag: 'Optimal', time: 'O(n + m)', space: 'O(1) extra', explanation: 'Scans each sorted array once with zero extra hash maps.' },
    ],
    keyTakeaway: 'Pairs seamlessly with Union of Two Sorted Arrays — same two-pointer pattern, different push rule.',
    timeComplexity: 'O(n + m)',
    spaceComplexity: 'O(1) extra',
    codeCpp: `vector<int> intersectionSorted(const vector<int>& a, const vector<int>& b) {
    vector<int> res;
    int i = 0, j = 0, n = a.size(), m = b.size();
    while (i < n && j < m) {
        if (i > 0 && a[i] == a[i - 1]) { i++; continue; }
        if (j > 0 && b[j] == b[j - 1]) { j++; continue; }
        if (a[i] < b[j]) i++;
        else if (a[i] > b[j]) j++;
        else { res.push_back(a[i]); i++; j++; }
    }
    return res;
}`,
  },
  {
    id: 'first-missing-positive',
    title: 'First Missing Positive (Cyclic Sort)',
    lcNumber: 41,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/smallest-positive-missing-number-1587115621/1',
    leetcodeUrl: 'https://leetcode.com/problems/first-missing-positive/',
    difficulty: 'Hard',
    pattern: 'Cyclic Sort',
    logicSlug: 'special-techniques',
    summary: 'Place every number `x` in `[1..n]` straight into its home index `x − 1` in O(n) time and O(1) space!',
    problemStatement: 'Given an unsorted integer array (may include negatives, zeros, and duplicates), find the smallest missing positive integer.',
    exampleInput: 'nums = [3, 4, -1, 1]',
    exampleOutput: '2',
    hints: ['While `nums[i]` is in `[1..n]` and `nums[nums[i] - 1] != nums[i]`, swap it to its home slot `nums[i] - 1`!', 'Then scan once: the first index `i` where `nums[i] != i + 1` gives the answer `i + 1`.'],
    approaches: [
      { name: 'Hash Set', tag: 'Better', time: 'O(n)', space: 'O(n)', explanation: 'Stores all values and checks 1, 2, 3…' },
      { name: 'Cyclic Sort (In-Place)', tag: 'Optimal', time: 'O(n)', space: 'O(1)', explanation: 'Each swap puts at least ONE item into its permanent home slot → ≤ n swaps total!' },
    ],
    keyTakeaway: 'Whenever values belong to [1..n], Cyclic Sort unlocks O(n) time and O(1) space cleanly.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    codeCpp: `int firstMissingPositive(vector<int>& nums) {
    int n = nums.size();
    for (int i = 0; i < n; i++) {
        while (nums[i] >= 1 && nums[i] <= n && nums[nums[i] - 1] != nums[i]) {
            swap(nums[i], nums[nums[i] - 1]);
        }
    }
    for (int i = 0; i < n; i++) {
        if (nums[i] != i + 1) return i + 1;
    }
    return n + 1;
}`,
  },
];