import type { DsaQuestion } from './types';

export const stackExtraQuestions: DsaQuestion[] = [
  // ── 4. monotonic-stack ────────────────────────────────────────
  {
    id: 'next-greater-element',
    title: 'Next Greater Element',
    gfgUrl: 'https://www.geeksforgeeks.org/problems/next-larger-element-1587115620/1',
    difficulty: 'Medium',
    pattern: 'Monotonic Stack',
    logicSlug: 'monotonic-stack',
    summary: 'Scan left to right with a decreasing stack of indices; pop and assign whenever a[i] > a[top].',
    problemStatement:
      'For each element in an array, find the first element strictly greater than it to its right, or −1 if none exists.',
    exampleInput: 'arr = [6, 8, 0, 1, 3]',
    exampleOutput: '[8, -1, 1, 3, -1]',
    hints: [
      'Store indices on a decreasing stack.',
      'Leftover indices on the stack never found a greater element → keep −1.',
    ],
    approaches: [
      {
        name: 'Check Right Subarray',
        tag: 'Brute',
        time: 'O(n²)',
        space: 'O(1)',
        explanation: 'For each i, scan j = i + 1..n − 1 until arr[j] > arr[i].',
      },
      {
        name: 'Monotonic Decreasing Stack',
        tag: 'Optimal',
        time: 'O(n)',
        space: 'O(n)',
        explanation: 'Each index enters and leaves the stack at most once.',
      },
    ],
    keyTakeaway: 'This single template powers Daily Temperatures, Circular NGE, and Stock Span.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    codeCpp: `vector<int> nextLargerElement(vector<int>& arr) {
    int n = arr.size();
    vector<int> ans(n, -1);
    stack<int> st;
    for (int i = 0; i < n; i++) {
        while (!st.empty() && arr[i] > arr[st.top()]) {
            ans[st.top()] = arr[i];
            st.pop();
        }
        st.push(i);
    }
    return ans;
}`,
  },
  {
    id: 'daily-temperatures',
    title: 'Daily Temperatures',
    lcNumber: 739,
    leetcodeUrl: 'https://leetcode.com/problems/daily-temperatures/',
    difficulty: 'Medium',
    pattern: 'Monotonic Stack',
    logicSlug: 'monotonic-stack',
    summary: 'Find how many days until a warmer temperature for every index using a decreasing monotonic stack.',
    problemStatement:
      'Given daily temperatures, return an array answer where answer[i] is the number of days you must wait after day i for a warmer temperature (0 if never).',
    exampleInput: 'temperatures = [73, 74, 75, 71, 69, 72, 76, 73]',
    exampleOutput: '[1, 1, 4, 2, 1, 1, 0, 0]',
    hints: [
      'Store indices of unresolved days on a decreasing stack.',
      'When temps[i] > temps[st.top()], pop and record i - prevIdx.',
    ],
    approaches: [
      {
        name: 'Monotonic Decreasing Stack',
        tag: 'Optimal',
        time: 'O(n)',
        space: 'O(n)',
        explanation: 'Each day enters and leaves the stack at most once.',
      },
    ],
    keyTakeaway: 'Distance to next greater element is simply i − poppedIndex.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    codeCpp: `vector<int> dailyTemperatures(vector<int>& temps) {
    int n = temps.size();
    vector<int> ans(n, 0);
    stack<int> st;
    for (int i = 0; i < n; i++) {
        while (!st.empty() && temps[i] > temps[st.top()]) {
            int prev = st.top();
            st.pop();
            ans[prev] = i - prev;
        }
        st.push(i);
    }
    return ans;
}`,
  },
  {
    id: 'next-greater-element-ii',
    title: 'Next Greater Element II (Circular Array)',
    lcNumber: 503,
    leetcodeUrl: 'https://leetcode.com/problems/next-greater-element-ii/',
    difficulty: 'Medium',
    pattern: 'Circular Monotonic Stack',
    logicSlug: 'monotonic-stack',
    summary: 'Simulate wrapping around by looping i from 0 to 2n − 1 using idx = i % n; push only during the first pass.',
    problemStatement:
      'Given a circular integer array nums, return the next greater number for every element (wrapping around past the end).',
    exampleInput: 'nums = [1, 2, 1]',
    exampleOutput: '[2, -1, 2]',
    hints: [
      'Never physically duplicate the array — use nums[i % n].',
      'Only push idx onto the stack when i < n.',
    ],
    approaches: [
      {
        name: 'Virtual 2n Monotonic Pass',
        tag: 'Optimal',
        time: 'O(n)',
        space: 'O(n)',
        explanation: 'The second pass strictly resolves leftover elements using wrap-around values.',
      },
    ],
    keyTakeaway: 'Looping 0..2n−1 with i % n solves almost every circular array stack problem in O(n).',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    codeCpp: `vector<int> nextGreaterElements(vector<int>& nums) {
    int n = nums.size();
    vector<int> ans(n, -1);
    stack<int> st;
    for (int i = 0; i < 2 * n; i++) {
        int idx = i % n;
        while (!st.empty() && nums[idx] > nums[st.top()]) {
            ans[st.top()] = nums[idx];
            st.pop();
        }
        if (i < n) st.push(idx);
    }
    return ans;
}`,
  },
  {
    id: 'previous-smaller-element',
    title: 'Previous Smaller Element (Nearest Smaller on Left)',
    gfgUrl: 'https://www.geeksforgeeks.org/problems/previous-smaller-element',
    difficulty: 'Medium',
    pattern: 'Monotonic Increasing Stack',
    logicSlug: 'monotonic-stack',
    summary: 'Scan left to right, pop everything >= a[i], read st.top() as the nearest smaller, then push a[i].',
    problemStatement:
      'For every element in an array, find the nearest element strictly smaller than it to its left, or −1 if none exists.',
    exampleInput: 'arr = [1, 6, 4, 10, 2, 5]',
    exampleOutput: '[-1, 1, 1, 4, 1, 2]',
    hints: [
      'Pop elements >= arr[i] because arr[i] is both smaller AND closer to all future elements.',
    ],
    approaches: [
      {
        name: 'Monotonic Increasing Stack',
        tag: 'Optimal',
        time: 'O(n)',
        space: 'O(n)',
        explanation: 'Maintain strictly increasing candidates left to right.',
      },
    ],
    keyTakeaway: 'This is the left-boundary half of Largest Rectangle in Histogram and Sum of Subarray Minimums.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    codeCpp: `vector<int> prevSmaller(const vector<int>& arr) {
    int n = arr.size();
    vector<int> ans(n, -1);
    stack<int> st;
    for (int i = 0; i < n; i++) {
        while (!st.empty() && st.top() >= arr[i]) st.pop();
        if (!st.empty()) ans[i] = st.top();
        st.push(arr[i]);
    }
    return ans;
}`,
  },
  {
    id: 'stock-span-problem',
    title: 'Stock Span Problem',
    lcNumber: 901,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/stock-span-problem-1587115621/1',
    leetcodeUrl: 'https://leetcode.com/problems/online-stock-span/',
    difficulty: 'Medium',
    pattern: 'Previous Greater Distance',
    logicSlug: 'monotonic-stack',
    summary: 'Count consecutive days <= today by finding the distance to the Previous Greater price.',
    problemStatement:
      'For each day i, return the maximum number of consecutive days (ending at i) where the price was <= price[i].',
    exampleInput: 'price = [100, 80, 60, 70, 60, 75, 85]',
    exampleOutput: '[1, 1, 1, 2, 1, 4, 6]',
    hints: [
      'Pop indices while price[st.top()] <= price[i].',
      'Span = st.empty() ? (i + 1) : (i - st.top()).',
    ],
    approaches: [
      {
        name: 'Monotonic Decreasing Stack',
        tag: 'Optimal',
        time: 'O(n)',
        space: 'O(n)',
        explanation: 'Also works online using pair<price, span>!',
      },
    ],
    keyTakeaway: 'Stock Span is simply distance to Previous Greater Element (strictly greater blocker).',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    codeCpp: `vector<int> calculateSpan(const vector<int>& arr) {
    int n = arr.size();
    vector<int> span(n);
    stack<int> st;
    for (int i = 0; i < n; i++) {
        while (!st.empty() && arr[st.top()] <= arr[i]) st.pop();
        span[i] = st.empty() ? (i + 1) : (i - st.top());
        st.push(i);
    }
    return span;
}`,
  },

  // ── 5. histograms-and-contributions ───────────────────────────
  {
    id: 'largest-rectangle-histogram',
    title: 'Largest Rectangle in Histogram',
    lcNumber: 84,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/histogram-max-rectangular-area/1',
    leetcodeUrl: 'https://leetcode.com/problems/largest-rectangle-in-histogram/',
    difficulty: 'Hard',
    pattern: 'Monotonic Increasing Stack',
    logicSlug: 'histograms-and-contributions',
    summary: 'For each popped bar, its exact left boundary is the new stack top and its right boundary is i.',
    problemStatement:
      'Given bar heights of width 1, return the area of the largest rectangle inside the histogram.',
    exampleInput: 'heights = [2, 1, 5, 6, 2, 3]',
    exampleOutput: '10 (bars 5 and 6, width 2)',
    hints: [
      'A bar can extend left until a strictly shorter bar and right until a shorter bar.',
      'Loop i from 0 to n using virtual height 0 at i == n to flush the stack cleanly.',
    ],
    approaches: [
      {
        name: 'Two-Pass Left/Right Smaller',
        tag: 'Better',
        time: 'O(n)',
        space: 'O(n)',
        explanation: 'Compute prevSmaller[] and nextSmaller[], then max(h[i] * (ns[i] - ps[i] - 1)).',
      },
      {
        name: 'Single-Pass Stack + Sentinel 0',
        tag: 'Optimal',
        time: 'O(n)',
        space: 'O(n)',
        explanation: 'Computes both boundaries on the fly when popping.',
      },
    ],
    keyTakeaway: 'When bar h[idx] pops at i, width is i if stack is empty else (i − st.top() − 1).',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    codeCpp: `int largestRectangleArea(vector<int>& h) {
    int n = h.size(), best = 0;
    stack<int> st;
    for (int i = 0; i <= n; i++) {
        int cur = (i == n) ? 0 : h[i];
        while (!st.empty() && h[st.top()] >= cur) {
            int height = h[st.top()];
            st.pop();
            int width = st.empty() ? i : (i - st.top() - 1);
            best = max(best, height * width);
        }
        st.push(i);
    }
    return best;
}`,
  },
  {
    id: 'maximal-rectangle-matrix',
    title: 'Max Rectangle in Binary Matrix',
    lcNumber: 85,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/max-rectangle/1',
    leetcodeUrl: 'https://leetcode.com/problems/maximal-rectangle/',
    difficulty: 'Hard',
    pattern: 'Histogram per Row',
    logicSlug: 'histograms-and-contributions',
    summary: 'Treat each row as the base of a histogram of consecutive 1s above it and run Largest Rectangle.',
    problemStatement:
      'Given a binary matrix of 0s and 1s, find the area of the largest rectangle containing only 1s.',
    exampleInput: '4×5 binary matrix',
    exampleOutput: '6',
    hints: [
      'heights[c] = (mat[r][c] == 1) ? heights[c] + 1 : 0.',
      'Update best = max(best, largestRectangleArea(heights)) after each row.',
    ],
    approaches: [
      {
        name: 'Row-by-Row Histogram Stack',
        tag: 'Optimal',
        time: 'O(R · C)',
        space: 'O(C)',
        explanation: 'Reduces a 2D problem directly into R calls of Largest Rectangle in Histogram.',
      },
    ],
    keyTakeaway: 'Compressing vertical streaks of 1s into heights[] solves 2D maximal rectangle in optimal O(R·C).',
    timeComplexity: 'O(R · C)',
    spaceComplexity: 'O(C)',
    codeCpp: `int maximalRectangle(vector<vector<int>>& mat) {
    int R = mat.size(), C = mat[0].size(), best = 0;
    vector<int> h(C, 0);
    auto maxHist = [&]() {
        stack<int> st;
        int area = 0;
        for (int i = 0; i <= C; i++) {
            int cur = (i == C) ? 0 : h[i];
            while (!st.empty() && h[st.top()] >= cur) {
                int ht = h[st.top()]; st.pop();
                int w = st.empty() ? i : (i - st.top() - 1);
                area = max(area, ht * w);
            }
            st.push(i);
        }
        return area;
    };
    for (int r = 0; r < R; r++) {
        for (int c = 0; c < C; c++) h[c] = mat[r][c] ? h[c] + 1 : 0;
        best = max(best, maxHist());
    }
    return best;
}`,
  },
  {
    id: 'sum-of-subarray-minimums',
    title: 'Sum of Subarray Minimums',
    lcNumber: 907,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/sum-of-subarray-minimums/1',
    leetcodeUrl: 'https://leetcode.com/problems/sum-of-subarray-minimums/',
    difficulty: 'Medium',
    pattern: 'Monotonic Contribution',
    logicSlug: 'histograms-and-contributions',
    summary: 'Add arr[i] × leftDist × rightDist using strict > on one side and >= on the other to avoid double-counting ties.',
    problemStatement:
      'Find the sum of min(subarray) across every contiguous subarray of arr, modulo 10⁹ + 7.',
    exampleInput: 'arr = [3, 1, 2, 4]',
    exampleOutput: '17',
    hints: [
      'left[i] = distance to previous strictly smaller element (>).',
      'right[i] = distance to next smaller-or-equal element (>=).',
      'Use long long before multiplying left * right * arr[i]!',
    ],
    approaches: [
      {
        name: 'Monotonic Contribution Sum',
        tag: 'Optimal',
        time: 'O(n)',
        space: 'O(n)',
        explanation: 'Every subarray assigns ownership to its leftmost minimum uniquely.',
      },
    ],
    keyTakeaway: 'Asymmetric comparison (> on left, >= on right) handles duplicate elements with zero double-counting.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    codeCpp: `int sumSubarrayMins(vector<int>& arr) {
    const long long MOD = 1e9 + 7;
    int n = arr.size();
    vector<int> left(n), right(n);
    stack<int> st;

    for (int i = 0; i < n; i++) {
        while (!st.empty() && arr[st.top()] > arr[i]) st.pop();
        left[i] = st.empty() ? (i + 1) : (i - st.top());
        st.push(i);
    }
    while (!st.empty()) st.pop();
    for (int i = n - 1; i >= 0; i--) {
        while (!st.empty() && arr[st.top()] >= arr[i]) st.pop();
        right[i] = st.empty() ? (n - i) : (st.top() - i);
        st.push(i);
    }

    long long ans = 0;
    for (int i = 0; i < n; i++) {
        long long ways = (1LL * left[i] * right[i]) % MOD;
        ans = (ans + ways * arr[i]) % MOD;
    }
    return (int)ans;
}`,
  },
  {
    id: 'sum-of-subarray-ranges',
    title: 'Sum of Subarray Ranges',
    lcNumber: 2104,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/sum-of-subarray-ranges/1',
    leetcodeUrl: 'https://leetcode.com/problems/sum-of-subarray-ranges/',
    difficulty: 'Medium',
    pattern: 'Max Contrib − Min Contrib',
    logicSlug: 'histograms-and-contributions',
    summary: 'Compute Σ(max − min) across all subarrays as (Sum of Subarray Maximums) − (Sum of Subarray Minimums) in O(n).',
    problemStatement:
      'The range of a subarray is max − min. Return the sum of ranges over all contiguous subarrays of nums.',
    exampleInput: 'nums = [1, 2, 3]',
    exampleOutput: '4',
    hints: [
      'Split linearity of sum: Σ(max − min) = Σmax − Σmin.',
      'Run the exact same Sum of Subarray Minimums helper twice (once with < / <= for max).',
    ],
    approaches: [
      {
        name: 'Monotonic Max − Min Contribution',
        tag: 'Optimal',
        time: 'O(n)',
        space: 'O(n)',
        explanation: 'Zero overflow issues if you accumulate in long long.',
      },
    ],
    keyTakeaway: 'Linearity lets you turn "sum of (max − min)" into two identical O(n) contribution passes.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    codeCpp: `long long subArrayRanges(vector<int>& a) {
    int n = a.size();
    auto contrib = [&](bool wantMax) {
        vector<long long> L(n), R(n);
        stack<int> st;
        for (int i = 0; i < n; i++) {
            while (!st.empty() && (wantMax ? a[st.top()] < a[i] : a[st.top()] > a[i])) st.pop();
            L[i] = st.empty() ? (i + 1) : (i - st.top());
            st.push(i);
        }
        while (!st.empty()) st.pop();
        for (int i = n - 1; i >= 0; i--) {
            while (!st.empty() && (wantMax ? a[st.top()] <= a[i] : a[st.top()] >= a[i])) st.pop();
            R[i] = st.empty() ? (n - i) : (st.top() - i);
            st.push(i);
        }
        long long total = 0;
        for (int i = 0; i < n; i++) total += L[i] * R[i] * a[i];
        return total;
    };
    return contrib(true) - contrib(false);
}`,
  },
  {
    id: 'remove-k-digits',
    title: 'Remove K Digits',
    lcNumber: 402,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/smallest-with-k-digits-removal/1',
    leetcodeUrl: 'https://leetcode.com/problems/remove-k-digits/',
    difficulty: 'Medium',
    pattern: 'Greedy Increasing Stack',
    logicSlug: 'histograms-and-contributions',
    summary: 'Pop larger earlier digits while k > 0 to push smaller digits as far left as possible.',
    problemStatement:
      'Given a non-negative integer string num and integer k, remove k digits to make the resulting number as small as possible (no leading zeros).',
    exampleInput: 'num = "1432219", k = 3',
    exampleOutput: '"1219"',
    hints: [
      'A bigger digit in a higher place value hurts more than any later digit.',
      'After the loop, if k > 0 (e.g. "12345"), pop k digits from the end.',
      'Strip leading zeros, returning "0" if empty.',
    ],
    approaches: [
      {
        name: 'Greedy Monotonic Increasing String',
        tag: 'Optimal',
        time: 'O(n)',
        space: 'O(n)',
        explanation: 'Use a std::string directly as the stack for clean output building.',
      },
    ],
    keyTakeaway: 'When minimizing lexicographical order with k deletions, greedily drop any peak larger than its right neighbor.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    codeCpp: `string removeKdigits(string num, int k) {
    string st;
    for (char c : num) {
        while (k > 0 && !st.empty() && st.back() > c) {
            st.pop_back();
            k--;
        }
        st.push_back(c);
    }
    while (k > 0 && !st.empty()) { st.pop_back(); k--; }
    size_t start = 0;
    while (start < st.size() && st[start] == '0') start++;
    string ans = st.substr(start);
    return ans.empty() ? "0" : ans;
}`,
  },

  // ── 6. elimination-and-rain ───────────────────────────────────
  {
    id: 'celebrity-problem',
    title: 'The Celebrity Problem',
    gfgUrl: 'https://www.geeksforgeeks.org/problems/the-celebrity-problem/1',
    difficulty: 'Medium',
    pattern: 'Pairwise Elimination',
    logicSlug: 'elimination-and-rain',
    summary: 'Eliminate one person per knows(a, b) check, leaving a single candidate to verify in O(n).',
    problemStatement:
      'In a party of n people represented by matrix mat (mat[i][j] == 1 means i knows j), find the celebrity: someone known by everyone else who knows nobody (or −1).',
    exampleInput: 'mat = [[0,1,0],[0,0,0],[0,1,0]]',
    exampleOutput: '1',
    hints: [
      'Stack (or two pointers) pops a & b, asks knows(a, b), and pushes back only the survivor.',
      'Always verify the final candidate against all other people!',
    ],
    approaches: [
      {
        name: 'Check Every Person',
        tag: 'Brute',
        time: 'O(n²)',
        space: 'O(1)',
        explanation: 'Verify row sum and column sum for each of the n people.',
      },
      {
        name: 'Stack / Pointer Elimination + Verify',
        tag: 'Optimal',
        time: 'O(n)',
        space: 'O(1)',
        explanation: 'Each query strictly eliminates 1 non-celebrity.',
      },
    ],
    keyTakeaway: 'Elimination finds the only POSSIBLE winner — verification proves whether they actually qualify.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    codeCpp: `int celebrity(vector<vector<int>>& mat) {
    int n = mat.size(), lo = 0, hi = n - 1;
    while (lo < hi) {
        if (mat[lo][hi] == 1) lo++; // lo knows hi -> lo out
        else hi--;                  // lo doesn't know hi -> hi out
    }
    int cand = lo;
    for (int i = 0; i < n; i++) {
        if (i == cand) continue;
        if (mat[cand][i] == 1 || mat[i][cand] == 0) return -1;
    }
    return cand;
}`,
  },
  {
    id: 'trapping-rain-water-stack',
    title: 'Trapping Rain Water (Monotonic Stack Layers)',
    lcNumber: 42,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/trapping-rain-water-1587115621/1',
    leetcodeUrl: 'https://leetcode.com/problems/trapping-rain-water/',
    difficulty: 'Hard',
    pattern: 'Horizontal Water Layers',
    logicSlug: 'elimination-and-rain',
    summary: 'Compute trapped water horizontally whenever a taller right wall pops a valley floor from the decreasing stack.',
    problemStatement:
      'Given n non-negative integers representing an elevation map where width of each bar is 1, compute how much water it can trap after raining.',
    exampleInput: 'height = [0,1,0,2,1,0,1,3,2,1,2,1]',
    exampleOutput: '6',
    hints: [
      'Stack version sums horizontal strips bounded by left wall (st.top()) and right wall (i).',
      'Compare with the O(1)-space Two Pointers vertical column approach in Arrays!',
    ],
    approaches: [
      {
        name: 'Monotonic Decreasing Stack',
        tag: 'Better',
        time: 'O(n)',
        space: 'O(n)',
        explanation: 'Adds water layer-by-layer whenever a higher right wall closes a basin.',
      },
      {
        name: 'Two Pointers (Max Left / Right)',
        tag: 'Optimal',
        time: 'O(n)',
        space: 'O(1)',
        explanation: 'Moves the shorter side inward to lock in column water with zero extra array.',
      },
    ],
    keyTakeaway: 'Knowing the horizontal stack method helps on streaming elevation problems and 2D basins.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    codeCpp: `int trap(vector<int>& height) {
    stack<int> st;
    int water = 0;
    for (int i = 0; i < (int)height.size(); i++) {
        while (!st.empty() && height[i] > height[st.top()]) {
            int floorH = height[st.top()];
            st.pop();
            if (st.empty()) break;
            int width = i - st.top() - 1;
            int depth = min(height[i], height[st.top()]) - floorH;
            water += width * depth;
        }
        st.push(i);
    }
    return water;
}`,
  },
];
