import type { DsaTopic } from './types';

export const roadmapTopics: DsaTopic[] = [
  {
    slug: 'strings',
    name: 'Strings',
    shortName: 'Strings',
    phase: 1,
    phaseLabel: 'Phase 1 · Foundations',
    days: '2 Days',
    targetProblems: 20,
    order: 3,
    summary: 'String hashing, Rabin-Karp, KMP prefix function, Z-algorithm, Manacher, and Trie basics for fast pattern matching.',
    heroTagline: 'Avoid re-matching characters you have already verified.',
    workedExample: {
      title: 'How KMP Skips Useless Re-Checking',
      analogy: 'Suppose you search for pattern "ABAB" inside "ABACABAB". After "ABA" matches and fails at "C", brute force goes all the way back to index 1. KMP remembers that the last "A" matches the first "A" (LPS), so it keeps moving forward without rewinding the text!',
      input: 'haystack = "sadbutsad", needle = "sad"',
      steps: [
        'Build LPS for "sad": [0, 0, 0] (no repeated prefix/suffix).',
        'Match s==s, a==a, d==d at indices 0, 1, 2 → full match of length 3!',
        'Return start index: 2 - 3 + 1 = 0 in O(n + m) time.',
      ],
      output: '0 (first occurrence starts at index 0)',
      whyItClicks: 'Text pointer `i` never moves backward — every mismatch reuses the matching prefix you already paid to check.',
    },
    prerequisites: ['Arrays', 'Sliding Window'],
    coreIdeas: ['Rolling Hash (Rabin-Karp)', 'KMP LPS / Prefix Function', 'Z-Array matching', 'Frequency array of 26 chars'],
    conceptMap: {
      overview: 'Progress from O(n) sliding-window character counts to linear-time exact pattern matching algorithms.',
      nodes: [
        { id: 'freq', label: 'Char Counting', layer: 'Foundation', role: 'Fixed 26-letter frequency arrays replace HashMaps for lowercase ASCII.', tags: ['Anagram', 'Window'], logicSlug: 'rolling-hash', x: 25, y: 20 },
        { id: 'hash', label: 'Rolling Hash', layer: 'Pattern', role: 'Convert substrings to modular integers for O(1) equality checks.', tags: ['Rabin-Karp', 'Mod'], logicSlug: 'rolling-hash', x: 70, y: 20 },
        { id: 'kmp', label: 'KMP Algorithm', layer: 'Technique', role: 'Use LPS array to skip re-comparing known prefix/suffix overlaps.', tags: ['LPS', 'O(n+m)'], logicSlug: 'kmp-algorithm', x: 50, y: 70 },
      ],
      edges: [
        { from: 'freq', to: 'hash', label: 'O(1) window shift' },
        { from: 'hash', to: 'kmp', label: 'exact no-collision' },
      ],
    },
    logics: [
      {
        slug: 'rolling-hash',
        title: 'String Hashing & Rabin-Karp',
        subtitle: 'Polynomial Rolling Hash',
        summary: 'Map substrings to integers mod M so equality checks run in O(1) after O(n) precomputation.',
        intuition: 'Treat a string like a base-P number (e.g. P=31, M=10⁹+9). Dropping the left char and appending the right char updates the hash in O(1).',
        whenToUse: ['Multiple substring equality checks', 'Finding duplicate substrings of length k', 'Pattern search with rolling hash'],
        keyInvariants: ['Use two independent hashes (double hashing) in CP to virtually eliminate collisions.'],
        pitfalls: ['Negative modulo results: always add + M before % M.'],
        timeComplexity: 'O(n + m) expected',
        spaceComplexity: 'O(n)',
        templateTitle: 'Prefix Hash Setup',
        templateCpp: `const long long P = 31, M = 1e9 + 9;
int n = s.size();
vector<long long> h(n + 1, 0), p(n + 1, 1);
for (int i = 0; i < n; i++) {
    h[i + 1] = (h[i] * P + (s[i] - 'a' + 1)) % M;
    p[i + 1] = (p[i] * P) % M;
}
// Hash of substring s[l..r) in O(1):
auto subHash = [&](int l, int r) {
    return (h[r] - h[l] * p[r - l] % M + M) % M;
};`,
        flowOverview: 'Precompute prefix hashes once, then query any substring slice in O(1).',
        flowSteps: [
          { step: 1, title: 'Choose Base P & Mod M', state: 'P=31, M=1e9+9', input: 'alphabet', output: 'power table p[]', detail: 'Pick prime base larger than alphabet size.', complexity: 'Setup', intensity: 30 },
          { step: 2, title: 'Build Prefix Hash h[]', state: 'O(n)', input: 's[0..n-1]', output: 'h[i+1]', detail: 'Shift previous hash left by P and add char value.', complexity: 'O(n)', intensity: 70 },
          { step: 3, title: 'Query Any Slice [l, r)', state: 'O(1)', input: 'l, r', output: 'normalized hash', detail: 'Subtract shifted prefix hash safely modulo M.', complexity: 'O(1)', intensity: 92 },
        ],
      },
      {
        slug: 'kmp-algorithm',
        title: 'KMP Prefix Function (LPS)',
        subtitle: 'Linear-Time Exact Pattern Matching',
        summary: 'Compute longest proper prefix that is also a suffix (`lps[i]`) to match patterns in guaranteed O(n + m).',
        intuition: 'When a mismatch occurs at pattern index `j`, you already know `pat[0..j-1]` matched. Jump `j` back to `lps[j-1]` instead of restarting from 0.',
        whenToUse: ['Exact substring search with worst-case O(n+m) guarantee', 'Finding smallest repeating period of a string'],
        keyInvariants: ['Text pointer `i` never moves backward.'],
        pitfalls: ['Confusing `j = lps[j-1]` vs `j = lps[j]`.'],
        timeComplexity: 'O(n + m)',
        spaceComplexity: 'O(m)',
        templateTitle: 'Build LPS Array',
        templateCpp: `vector<int> buildLPS(const string& p) {
    int m = p.size();
    vector<int> lps(m, 0);
    for (int i = 1, len = 0; i < m; ) {
        if (p[i] == p[len]) lps[i++] = ++len;
        else if (len) len = lps[len - 1];
        else lps[i++] = 0;
    }
    return lps;
}`,
        flowOverview: 'Compute fallback jumps so mismatches preserve verified prefix work.',
        flowSteps: [
          { step: 1, title: 'Match char p[i]==p[len]', state: 'len++', input: 'extend border', output: 'lps[i]=len', detail: 'Both prefix and suffix grow by 1.', complexity: 'O(1)', intensity: 60 },
          { step: 2, title: 'Mismatch with len>0', state: 'fallback', input: 'len = lps[len-1]', output: 'keep i fixed', detail: 'Shrink to next longest valid border.', complexity: 'Amortized O(1)', intensity: 86 },
        ],
      },
    ],
    questions: [
      {
        id: 'find-index-first-occurrence',
        title: 'Find the Index of the First Occurrence in a String',
        lcNumber: 28,
        gfgUrl: 'https://www.geeksforgeeks.org/problems/search-pattern-0205/1',
        leetcodeUrl: 'https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/',
        difficulty: 'Easy',
        pattern: 'KMP Algorithm',
        logicSlug: 'kmp-algorithm',
        summary: 'Match needle inside haystack in guaranteed O(n + m) time using KMP LPS fallback.',
        problemStatement: 'Return the index of the first occurrence of needle in haystack, or -1 if needle is not part of haystack.',
        exampleInput: 'haystack = "sadbutsad", needle = "sad"',
        exampleOutput: '0',
        hints: ['Precompute LPS array on needle.', 'Never move the haystack index i backward on mismatch.'],
        approaches: [
          { name: 'Sliding Comparison', tag: 'Brute', time: 'O(n·m)', space: 'O(1)', explanation: 'Compare needle at every starting offset.' },
          { name: 'KMP Prefix Function', tag: 'Optimal', time: 'O(n+m)', space: 'O(m)', explanation: 'Jump j = lps[j-1] on mismatch.' },
        ],
        keyTakeaway: 'KMP guarantees linear worst-case time even on repetitive strings like "aaaaab".',
        timeComplexity: 'O(n + m)',
        spaceComplexity: 'O(m)',
        codeCpp: `int strStr(string haystack, string needle) {
    int n = haystack.size(), m = needle.size();
    vector<int> lps(m, 0);
    for (int i = 1, len = 0; i < m; ) {
        if (needle[i] == needle[len]) lps[i++] = ++len;
        else if (len) len = lps[len - 1];
        else lps[i++] = 0;
    }
    for (int i = 0, j = 0; i < n; ) {
        if (haystack[i] == needle[j]) {
            i++; j++;
            if (j == m) return i - m;
        } else if (j) {
            j = lps[j - 1];
        } else {
            i++;
        }
    }
    return -1;
}`,
      },
    ],
  },
  {
    slug: 'sorting',
    name: 'Sorting Algorithms',
    shortName: 'Sorting',
    phase: 1,
    phaseLabel: 'Phase 1 · Foundations',
    days: '1 Day',
    targetProblems: 10,
    order: 4,
    summary: 'Comparison vs non-comparison sorts: Merge, Quick, Heap, Counting, Radix, stability, and in-place properties.',
    heroTagline: 'Know when stability, O(1) space, or linear bucket bounds matter.',
    workedExample: {
      title: 'Merge Sort — Divide Until Trivial, Then Zip Together',
      analogy: 'Sorting 8 messy exam papers is hard. Splitting them into pairs of 1 paper makes each pile already sorted! Then repeatedly zip two sorted piles together by always picking the smaller top paper.',
      input: 'nums = [5, 2, 3, 1]',
      steps: [
        'Split in half: [5, 2] and [3, 1]. Split again: [5], [2], [3], [1].',
        'Merge pairs: [5]+[2] → [2, 5] and [3]+[1] → [1, 3].',
        'Final merge: pick min(2,1)=1, min(2,3)=2, min(5,3)=3, then 5 → [1, 2, 3, 5].',
      ],
      output: '[1, 2, 3, 5]',
      whyItClicks: 'log₂(n) split levels × O(n) merge work per level guarantees O(n log n) even on worst-case reversed arrays.',
    },
    prerequisites: ['Time & Space Complexity'],
    coreIdeas: ['Stable vs Unstable', 'In-place vs Out-of-place', 'Ω(n log n) comparison lower bound', 'Counting/Radix beat n log n on bounded keys'],
    conceptMap: {
      overview: 'Choose sorting algorithms based on stability, memory budget, and key value range.',
      nodes: [
        { id: 'merge', label: 'Merge Sort', layer: 'Pattern', role: 'Stable O(n log n) divide-and-conquer; powers Inversion Count.', tags: ['Stable', 'O(n) aux'], logicSlug: 'merge-sort', x: 30, y: 30 },
        { id: 'quick', label: 'Quick Sort', layer: 'Pattern', role: 'Cache-friendly in-place partition; O(n log n) average, underpins Quickselect.', tags: ['In-place', 'Unstable'], logicSlug: 'merge-sort', x: 72, y: 30 },
      ],
      edges: [{ from: 'merge', to: 'quick', label: 'aux vs in-place' }],
    },
    logics: [
      {
        slug: 'merge-sort',
        title: 'Merge Sort & Divide-and-Conquer',
        subtitle: 'Guaranteed O(n log n) · Stable',
        summary: 'Split in half recursively, sort both halves, and merge stably in linear time.',
        intuition: 'Merging two sorted lists takes one pass. Using `<=` when picking from the left half keeps equal keys in their original order (stable!).',
        whenToUse: ['Guaranteed worst-case O(n log n)', 'Sorting linked lists (O(1) extra space)', 'Counting inversions / reverse pairs'],
        keyInvariants: ['T(n) = 2T(n/2) + O(n) → Θ(n log n) in ALL cases.'],
        pitfalls: ['Using `<` instead of `<=` breaks stability.'],
        timeComplexity: 'O(n log n) always',
        spaceComplexity: 'O(n)',
        templateTitle: 'Merge Step',
        templateCpp: `void merge(vector<int>& a, int l, int m, int r) {
    vector<int> tmp;
    int i = l, j = m + 1;
    while (i <= m && j <= r)
        tmp.push_back(a[i] <= a[j] ? a[i++] : a[j++]);
    while (i <= m) tmp.push_back(a[i++]);
    while (j <= r) tmp.push_back(a[j++]);
    for (int k = 0; k < (int)tmp.size(); k++) a[l + k] = tmp[k];
}`,
        flowOverview: 'Split down to singletons, then merge sorted pairs upward.',
        flowSteps: [
          { step: 1, title: 'Divide', state: 'mid = (l+r)/2', input: '[l..r]', output: '2 halves', detail: 'Recursion depth is log₂ n.', complexity: 'O(log n) depth', intensity: 45 },
          { step: 2, title: 'Stable Merge', state: 'a[i] <= a[j]', input: '2 sorted runs', output: '1 sorted run', detail: 'Each level copies n elements total.', complexity: 'O(n) / level', intensity: 90 },
        ],
      },
    ],
    questions: [
      {
        id: 'sort-an-array',
        title: 'Sort an Array',
        lcNumber: 912,
        gfgUrl: 'https://www.geeksforgeeks.org/problems/merge-sort/1',
        leetcodeUrl: 'https://leetcode.com/problems/sort-an-array/',
        difficulty: 'Medium',
        pattern: 'Merge Sort',
        logicSlug: 'merge-sort',
        summary: 'Sort without built-in sort functions in guaranteed O(n log n).',
        problemStatement: 'Given an array of integers nums, sort the array in ascending order with O(n log n) worst-case time complexity.',
        exampleInput: 'nums = [5, 2, 3, 1]',
        exampleOutput: '[1, 2, 3, 5]',
        hints: ['Use Merge Sort or Heap Sort (plain QuickSort can slow down to O(n²) on tricky inputs).'],
        approaches: [{ name: 'Merge Sort', tag: 'Optimal', time: 'O(n log n)', space: 'O(n)', explanation: 'Stable and immune to worst-case pivot splits.' }],
        keyTakeaway: 'When worst-case O(n log n) is required, pick Merge Sort or Heap Sort.',
        timeComplexity: 'O(n log n)',
        spaceComplexity: 'O(n)',
        codeCpp: `void mergeSort(vector<int>& a, int l, int r) {
    if (l >= r) return;
    int m = l + (r - l) / 2;
    mergeSort(a, l, m);
    mergeSort(a, m + 1, r);
    vector<int> tmp;
    int i = l, j = m + 1;
    while (i <= m && j <= r)
        tmp.push_back(a[i] <= a[j] ? a[i++] : a[j++]);
    while (i <= m) tmp.push_back(a[i++]);
    while (j <= r) tmp.push_back(a[j++]);
    for (int k = 0; k < (int)tmp.size(); k++) a[l + k] = tmp[k];
}

vector<int> sortArray(vector<int>& nums) {
    mergeSort(nums, 0, (int)nums.size() - 1);
    return nums;
}`,
      },
    ],
  },
  {
    slug: 'stack',
    name: 'Stack',
    shortName: 'Stack',
    phase: 2,
    phaseLabel: 'Phase 2 · Core Data Structures',
    days: '2 Days',
    targetProblems: 20,
    order: 5,
    summary: 'LIFO matching, Min Stack, expression evaluation, and the powerhouse Monotonic Stack pattern.',
    heroTagline: 'Whenever you wait for the "next greater/smaller" element, think Monotonic Stack.',
    workedExample: {
      title: 'Waiting for a Warmer Day (Daily Temperatures)',
      analogy: 'Think of colder days standing in a line (a stack) waiting for a warmer day. The moment a hot day arrives, every colder day at the top of the stack gets its answer immediately and sits down!',
      input: 'temperatures = [73, 74, 75, 71, 69, 72]',
      steps: [
        'Day 0 (73°): push index 0.',
        'Day 1 (74°): warmer than 73°! Pop 0 → wait = 1 - 0 = 1 day. Push 1.',
        'Day 2 (75°): warmer than 74°! Pop 1 → wait = 2 - 1 = 1 day. Push 2.',
        'Days 3 (71°) and 4 (69°): both cooler than top → push 3, then 4.',
        'Day 5 (72°): pops 4 (wait 1) and pops 3 (wait 2). Push 5.',
      ],
      output: '[1, 1, 0, 2, 1, 0]',
      whyItClicks: 'Every day is pushed ONCE and popped at most ONCE — total work across the whole loop is O(n), never O(n²).',
    },
    prerequisites: ['Arrays'],
    coreIdeas: ['Monotonic increasing/decreasing stack', 'Store indices, not just values', 'Each element pushed & popped at most once → O(n)'],
    conceptMap: {
      overview: 'A stack remembers unresolved elements in reverse order until a matching or dominating element resolves them.',
      nodes: [
        { id: 'mono', label: 'Monotonic Stack', layer: 'Pattern', role: 'Maintains sorted values/indices to find Next Greater/Smaller in O(n) amortized.', tags: ['NGE', 'Histogram'], logicSlug: 'monotonic-stack', x: 50, y: 45 },
      ],
      edges: [],
    },
    logics: [
      {
        slug: 'monotonic-stack',
        title: 'Monotonic Stack Pattern',
        subtitle: 'Next Greater / Smaller Element in O(n)',
        summary: 'Keep stack indices in strictly increasing or decreasing value order to answer nearest-boundary queries in linear time.',
        intuition: 'Once a taller element arrives on the right, any shorter waiting elements behind it can never be blocked by anything later — resolve and pop them immediately!',
        whenToUse: ['Next Greater Element / Daily Temperatures', 'Largest Rectangle in Histogram', 'Stock Span / Sum of Subarray Minimums'],
        keyInvariants: ['Push indices so both distance `i - st.top()` and value `nums[st.top()]` are available.'],
        pitfalls: ['Strictly `>` vs `>=` when handling duplicate values in subarray-min contribution problems.'],
        timeComplexity: 'O(n) amortized',
        spaceComplexity: 'O(n)',
        templateTitle: 'Next Greater Element Template',
        templateCpp: `vector<int> nextGreater(vector<int>& a) {
    int n = a.size();
    vector<int> ans(n, -1);
    stack<int> st; // indices with decreasing values
    for (int i = 0; i < n; i++) {
        while (!st.empty() && a[i] > a[st.top()]) {
            ans[st.top()] = i - st.top(); // or a[i]
            st.pop();
        }
        st.push(i);
    }
    return ans;
}`,
        flowOverview: 'Each element is pushed once and popped at most once — guaranteed O(n).',
        flowSteps: [
          { step: 1, title: 'Compare with stack top', state: 'a[i] > a[top]', input: 'new element', output: 'resolve top', detail: 'Pop every waiting element strictly beaten by a[i].', complexity: 'O(1) per pop', intensity: 85 },
          { step: 2, title: 'Push current index', state: 'monotonic restored', input: 'i', output: 'st.push(i)', detail: 'Wait for a future element to resolve index i.', complexity: 'O(1)', intensity: 50 },
        ],
      },
    ],
    questions: [
      {
        id: 'daily-temperatures',
        title: 'Daily Temperatures',
        lcNumber: 739,
        leetcodeUrl: 'https://leetcode.com/problems/daily-temperatures/',
        difficulty: 'Medium',
        pattern: 'Monotonic Stack',
        logicSlug: 'monotonic-stack',
        summary: 'Find how many days until a warmer temperature for every index using a decreasing monotonic stack.',
        problemStatement: 'Given daily temperatures, return an array answer where answer[i] is the number of days you must wait after day i for a warmer temperature.',
        exampleInput: 'temperatures = [73, 74, 75, 71, 69, 72, 76, 73]',
        exampleOutput: '[1, 1, 4, 2, 1, 1, 0, 0]',
        hints: ['Store indices of unresolved days on a decreasing stack.', 'When temps[i] > temps[st.top()], pop and record i - prevIdx.'],
        approaches: [{ name: 'Monotonic Decreasing Stack', tag: 'Optimal', time: 'O(n)', space: 'O(n)', explanation: 'Each day enters and leaves the stack at most once.' }],
        keyTakeaway: 'Distance to next greater element is just `i - popped_index`.',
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
    ],
  },
  {
    slug: 'queue-and-deque',
    name: 'Queue & Deque',
    shortName: 'Queue / Deque',
    phase: 2,
    phaseLabel: 'Phase 2 · Core Data Structures',
    days: '1 Day',
    targetProblems: 15,
    order: 6,
    summary: 'FIFO processing, circular queues, double-ended queues, and Monotonic Deque for O(n) sliding window max.',
    heroTagline: 'Pop dominated elements from the back, expired indices from the front.',
    workedExample: {
      title: 'Sliding Window Maximum With a VIP Deque',
      analogy: 'Imagine picking the tallest person visible through a 3-person moving window. If someone taller walks in on the right, any shorter person still inside the window can NEVER be the tallest again — ask them to leave from the back immediately!',
      input: 'nums = [1, 3, -1, -3, 5], k = 3',
      steps: [
        'Window [1, 3, -1]: 3 kicks out 1 → deque holds indices for [3, -1]. Max = 3.',
        'Window [3, -1, -3]: -3 enters behind -1 → deque [3, -1, -3]. Max = 3.',
        'Window [-1, -3, 5]: 3 expired off the front; 5 kicks out -3 & -1! Max = 5.',
      ],
      output: '[3, 3, 5]',
      whyItClicks: 'Front always holds the winner in O(1), and every index enters/exits the deque at most once → strict O(n).',
    },
    prerequisites: ['Stack', 'Sliding Window'],
    coreIdeas: ['Monotonic Deque maintains window max/min at front()', 'Circular buffer uses modulo arithmetic'],
    conceptMap: {
      overview: 'Deques extend fixed-size sliding windows with O(1) extremum queries.',
      nodes: [
        { id: 'mono-q', label: 'Monotonic Queue', layer: 'Pattern', role: 'Front holds window max; back drops smaller values that can never win.', tags: ['Deque', 'Window Max'], logicSlug: 'monotonic-queue', x: 50, y: 45 },
      ],
      edges: [],
    },
    logics: [
      {
        slug: 'monotonic-queue',
        title: 'Monotonic Deque',
        subtitle: 'Sliding Window Maximum in O(n)',
        summary: 'Store indices in decreasing value order so the front is always the current window’s maximum.',
        intuition: 'If a new larger value arrives inside the window, all older smaller values behind it are strictly worse forever — pop them from the back.',
        whenToUse: ['Sliding Window Maximum / Minimum', 'Shortest subarray with sum ≥ K (with negatives via prefix sums + deque)'],
        keyInvariants: ['Front index is strictly within `[i - k + 1, i]`.'],
        pitfalls: ['Storing values instead of indices breaks expiration check `dq.front() <= i - k`.'],
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(k)',
        templateTitle: 'Sliding Window Maximum',
        templateCpp: `deque<int> dq; // indices with decreasing values
vector<int> ans;
for (int i = 0; i < (int)nums.size(); i++) {
    if (!dq.empty() && dq.front() <= i - k) dq.pop_front();
    while (!dq.empty() && nums[dq.back()] <= nums[i]) dq.pop_back();
    dq.push_back(i);
    if (i >= k - 1) ans.push_back(nums[dq.front()]);
}`,
        flowOverview: 'Two tiny cleanup loops maintain O(1) amortized max per window.',
        flowSteps: [
          { step: 1, title: 'Expire front', state: 'front <= i - k', input: 'old index', output: 'pop_front()', detail: 'Remove element that slid out on the left.', complexity: 'O(1)', intensity: 40 },
          { step: 2, title: 'Dominate back', state: 'nums[back] <= nums[i]', input: 'new element', output: 'pop_back()', detail: 'Discard obsolete smaller candidates.', complexity: 'O(1) amort.', intensity: 88 },
        ],
      },
    ],
    questions: [
      {
        id: 'sliding-window-maximum',
        title: 'Sliding Window Maximum',
        lcNumber: 239,
        gfgUrl: 'https://www.geeksforgeeks.org/problems/maximum-of-all-subarrays-of-size-k3101/1',
        leetcodeUrl: 'https://leetcode.com/problems/sliding-window-maximum/',
        difficulty: 'Hard',
        pattern: 'Monotonic Queue',
        logicSlug: 'monotonic-queue',
        summary: 'Compute maximum of every window of size k in strict O(n) using a monotonic deque.',
        problemStatement: 'Return the max sliding window for each contiguous subarray of length k.',
        exampleInput: 'nums = [1, 3, -1, -3, 5, 3, 6, 7], k = 3',
        exampleOutput: '[3, 3, 5, 5, 6, 7]',
        hints: ['Keep indices in a deque sorted by descending value.', 'Expire front if <= i-k; pop back while value <= nums[i].'],
        approaches: [{ name: 'Monotonic Deque', tag: 'Optimal', time: 'O(n)', space: 'O(k)', explanation: 'Front always exposes the current window max.' }],
        keyTakeaway: 'Monotonic deque beats Heap (O(n log k)) by dropping the log factor.',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(k)',
        codeCpp: `vector<int> maxSlidingWindow(vector<int>& nums, int k) {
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
    ],
  },
  {
    slug: 'linked-list',
    name: 'Linked List',
    shortName: 'Linked List',
    phase: 2,
    phaseLabel: 'Phase 2 · Core Data Structures',
    days: '2 Days',
    targetProblems: 20,
    order: 7,
    summary: 'Dummy head nodes, in-place reversal, Floyd’s fast/slow pointers, merging k lists, and LRU Cache design.',
    heroTagline: 'A dummy head + clean pointer rewiring prevents 90% of null bugs.',
    workedExample: {
      title: 'Two Runners on a Circular Track (Floyd’s Cycle Check)',
      analogy: 'Put a slow jogger (+1 step) and a fast runner (+2 steps) on a path. If the path ends at a dead end, the fast runner hits null first. If the path loops back into a circle, the fast runner laps and catches the slow jogger inside the loop!',
      input: '3 → 2 → 0 → -4 → (loops back to 2)',
      steps: [
        'Start both at head (3): slow=3, fast=3.',
        'Step 1: slow moves to 2, fast moves to 0.',
        'Step 2: slow moves to 0, fast loops through -4 to 2.',
        'Step 3: slow moves to -4, fast moves to -4 → COLLISION! Cycle proven.',
      ],
      output: 'true (cycle detected in O(1) extra space)',
      whyItClicks: 'Because fast gains exactly +1 node per turn inside a loop, it can never skip past slow!',
    },
    prerequisites: ['Two Pointers'],
    coreIdeas: ['Helper start node avoids head edge cases', 'Fast (2×) & Slow (1×) detect cycles & midpoints', 'Save `next` before rewiring pointers'],
    conceptMap: {
      overview: 'Combine dummy nodes, pointer reversal, and Floyd’s tortoise-and-hare for O(1)-space list mastery.',
      nodes: [
        { id: 'floyd', label: 'Fast & Slow Pointers', layer: 'Pattern', role: 'Middle node, cycle detection, and cycle entry via Floyd’s algorithm.', tags: ['Cycle', 'Middle'], logicSlug: 'fast-slow-pointers', x: 50, y: 45 },
      ],
      edges: [],
    },
    logics: [
      {
        slug: 'fast-slow-pointers',
        title: 'Fast & Slow Pointers (Floyd’s)',
        subtitle: 'Cycle Detection · Midpoint · Nth From End',
        summary: 'Advance `fast` by 2 steps and `slow` by 1 step to find midpoints or prove/locate cycles in O(1) space.',
        intuition: 'If there is a cycle, the faster runner closes the gap by 1 node per step — so they are guaranteed to collide inside the loop.',
        whenToUse: ['Linked List Cycle I & II', 'Middle of Linked List / Palindrome List', 'Find Duplicate Number (array as implicit linked list)'],
        keyInvariants: ['Guard loop with `while (fast && fast->next)`.'],
        pitfalls: ['Forgetting to check `fast->next` before reading `fast->next->next`.'],
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        templateTitle: 'Floyd Cycle Detection',
        templateCpp: `bool hasCycle(ListNode* head) {
    ListNode *slow = head, *fast = head;
    while (fast && fast->next) {
        slow = slow->next;
        fast = fast->next->next;
        if (slow == fast) return true;
    }
    return false;
}`,
        flowOverview: 'Differential speed guarantees meeting inside any cycle without a visited set.',
        flowSteps: [
          { step: 1, title: 'Step 1× and 2×', state: 'gap shrinks by 1', input: 'slow, fast', output: 'advance', detail: 'Both walk forward until null or collision.', complexity: 'O(n)', intensity: 60 },
          { step: 2, title: 'Reset one to head', state: 'same speed 1×', input: 'slow==fast', output: 'meet at entry', detail: 'Distance from head to entry equals remaining loop distance.', complexity: 'O(n)', intensity: 92 },
        ],
      },
    ],
    questions: [
      {
        id: 'linked-list-cycle',
        title: 'Linked List Cycle',
        lcNumber: 141,
        gfgUrl: 'https://www.geeksforgeeks.org/problems/detect-loop-in-linked-list/1',
        leetcodeUrl: 'https://leetcode.com/problems/linked-list-cycle/',
        difficulty: 'Easy',
        pattern: 'Fast & Slow Pointer',
        logicSlug: 'fast-slow-pointers',
        summary: 'Detect whether a singly linked list contains a cycle in O(1) extra space.',
        problemStatement: 'Given head of a linked list, return true if there is a cycle in the linked list.',
        exampleInput: 'head = [3, 2, 0, -4], pos = 1',
        exampleOutput: 'true',
        hints: ['Use slow (+1) and fast (+2) pointers.', 'If fast reaches null, no cycle exists.'],
        approaches: [{ name: 'Floyd’s Tortoise & Hare', tag: 'Optimal', time: 'O(n)', space: 'O(1)', explanation: 'Fast catches slow iff a cycle exists.' }],
        keyTakeaway: 'Relative speed of +1 prevents fast from ever jumping over slow.',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        codeCpp: `bool hasCycle(ListNode* head) {
    ListNode *slow = head, *fast = head;
    while (fast && fast->next) {
        slow = slow->next;
        fast = fast->next->next;
        if (slow == fast) return true;
    }
    return false;
}`,
      },
    ],
  },
  {
    slug: 'hashmap-and-hashset',
    name: 'HashMap & HashSet',
    shortName: 'Hashing',
    phase: 2,
    phaseLabel: 'Phase 2 · Core Data Structures',
    days: '1–2 Days',
    targetProblems: 15,
    order: 8,
    summary: 'Frequency counting, grouping keys (anagrams), longest consecutive sequences, and prefix+hash combos.',
    heroTagline: 'Whenever lookup dominates your runtime, ask: what should I index by?',
    workedExample: {
      title: 'Longest Consecutive Sequence Without Sorting',
      analogy: 'Imagine shuffled numbered playing cards on a table. To count the longest straight without sorting, ONLY start counting from cards whose left neighbor (x − 1) is missing — so you never recount the middle of a run!',
      input: 'nums = [100, 4, 200, 1, 3, 2]',
      steps: [
        'Drop all values into an `unordered_set`: {1, 2, 3, 4, 100, 200}.',
        'Check 4: is 3 in the set? Yes → skip! Same for 3 and 2.',
        'Check 1: is 0 in the set? NO → start counting: 1 → 2 → 3 → 4 (length 4)!',
        'Check 100 & 200: both length 1.',
      ],
      output: '4 (sequence [1, 2, 3, 4])',
      whyItClicks: 'Skipping non-roots ensures every number is scanned at most twice → strict O(n) instead of O(n log n) sorting.',
    },
    prerequisites: ['Arrays'],
    coreIdeas: ['Same sorted key for grouping', 'O(1) set lookup for streak starts', 'Frequency maps for 1-to-1 matching'],
    conceptMap: {
      overview: 'Design smart keys to collapse O(n²) scanning into linear hash lookups.',
      nodes: [
        { id: 'seq', label: 'Start-of-Streak Set', layer: 'Pattern', role: 'Only count upward from x when (x−1) is NOT in the set → O(n) total.', tags: ['HashSet', 'Consecutive'], logicSlug: 'hash-streak-pattern', x: 50, y: 45 },
      ],
      edges: [],
    },
    logics: [
      {
        slug: 'hash-streak-pattern',
        title: 'HashSet Streak & Shared Keys',
        subtitle: 'Avoiding Redundant Work in O(n)',
        summary: 'Use a set to only start scanning at true sequence roots (`x - 1` absent), guaranteeing every item is visited once.',
        intuition: 'If `x - 1` exists in the set, `x` is in the middle of a sequence — skip it! Only expand from the true minimum of each streak.',
        whenToUse: ['Longest Consecutive Sequence', 'Group Anagrams', 'Subarray / Pair complement problems'],
        keyInvariants: ['Each element enters the inner while-loop at most once across the entire run.'],
        pitfalls: ['Iterating over the raw array with duplicates instead of the deduplicated set.'],
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
        templateTitle: 'Longest Consecutive Sequence',
        templateCpp: `unordered_set<int> s(nums.begin(), nums.end());
int best = 0;
for (int x : s) {
    if (!s.count(x - 1)) {
        int cur = x;
        while (s.count(cur + 1)) cur++;
        best = max(best, cur - x + 1);
    }
}`,
        flowOverview: 'Only start expanding streaks from values with no left neighbor.',
        flowSteps: [
          { step: 1, title: 'Deduplicate into Set', state: 'O(n)', input: 'nums', output: 'unique lookup set', detail: 'Duplicates would repeat inner work unnecessarily.', complexity: 'O(n)', intensity: 40 },
          { step: 2, title: 'Expand only roots', state: '!set.count(x-1)', input: 'x', output: 'streak length', detail: 'Every node belongs to exactly one root chain.', complexity: 'O(n) total', intensity: 92 },
        ],
      },
    ],
    questions: [
      {
        id: 'longest-consecutive-sequence',
        title: 'Longest Consecutive Sequence',
        lcNumber: 128,
        gfgUrl: 'https://www.geeksforgeeks.org/problems/longest-consecutive-subsequence2449/1',
        leetcodeUrl: 'https://leetcode.com/problems/longest-consecutive-sequence/',
        difficulty: 'Medium',
        pattern: 'HashSet',
        logicSlug: 'hash-streak-pattern',
        summary: 'Find the longest consecutive integer streak in O(n) without sorting.',
        problemStatement: 'Given an unsorted array of integers nums, return the length of the longest consecutive elements sequence in O(n) time.',
        exampleInput: 'nums = [100, 4, 200, 1, 3, 2]',
        exampleOutput: '4',
        hints: ['Put all numbers into a HashSet.', 'Only count upward from x when (x - 1) is NOT in the set.'],
        approaches: [{ name: 'HashSet Sequence Roots', tag: 'Optimal', time: 'O(n)', space: 'O(n)', explanation: 'Each integer visited at most twice.' }],
        keyTakeaway: 'Checking `!set.count(x - 1)` turns an apparent O(n²) loop into strict O(n).',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
        codeCpp: `int longestConsecutive(vector<int>& nums) {
    unordered_set<int> s(nums.begin(), nums.end());
    int best = 0;
    for (int x : s) {
        if (!s.count(x - 1)) {
            int cur = x;
            while (s.count(cur + 1)) cur++;
            best = max(best, cur - x + 1);
        }
    }
    return best;
}`,
      },
    ],
  },
  {
    slug: 'heap-and-priority-queue',
    name: 'Heap / Priority Queue',
    shortName: 'Heap / PQ',
    phase: 2,
    phaseLabel: 'Phase 2 · Core Data Structures',
    days: '2 Days',
    targetProblems: 20,
    order: 9,
    summary: 'Min/Max Heaps, Top-K streaming queries, Merge K Sorted Lists, Two-Heap Median, and greedy scheduling.',
    heroTagline: 'Maintain the running top-k or extremum in O(log k) per update.',
    workedExample: {
      title: 'Why Top-K Largest Uses a MIN-Heap',
      analogy: 'You run a VIP club that holds only k = 2 highest-scoring players. You don’t need to know the #1 player to kick someone out — you always need the LOWEST scorer currently inside so you know who loses their seat when a stronger player walks in!',
      input: 'nums = [1, 1, 1, 2, 2, 3], k = 2',
      steps: [
        'Count frequencies: {1: 3, 2: 2, 3: 1}.',
        'Push (3, 1) and (2, 2) into min-heap of size 2 → weakest on top is (2, 2).',
        'Push (1, 3): heap size hits 3 → pop weakest (1, 3)!',
      ],
      output: '[1, 2] (top 2 most frequent)',
      whyItClicks: 'Capping the min-heap at size k keeps every push/pop at O(log k) instead of sorting everything in O(n log n).',
    },
    prerequisites: ['Arrays'],
    coreIdeas: ['Min-heap of size k for K Largest (counter-intuitive!)', 'Two heaps (max-left, min-right) for running median'],
    conceptMap: {
      overview: 'Heaps excel when priorities change dynamically or you only care about the top K items.',
      nodes: [
        { id: 'topk', label: 'Top-K & Two Heaps', layer: 'Pattern', role: 'Keep heap capped at size k so eviction removes the weakest candidate in O(log k).', tags: ['Top-K', 'Median'], logicSlug: 'top-k-pattern', x: 50, y: 45 },
      ],
      edges: [],
    },
    logics: [
      {
        slug: 'top-k-pattern',
        title: 'Top-K & Two-Heaps Pattern',
        subtitle: 'Capped Min-Heap · Running Median',
        summary: 'Use a min-heap of size k to keep the k largest items; pair a max-heap + min-heap for O(log n) stream medians.',
        intuition: 'To guard the VIP room of top-k largest elements, you need instant access to the weakest member inside so you know who to kick out first — that is a MIN-heap!',
        whenToUse: ['Top K Frequent / K Closest / Kth Largest', 'Merge K Sorted Lists', 'Find Median from Data Stream'],
        keyInvariants: ['Keep heap size ≤ k for O(n log k) time instead of O(n log n).'],
        pitfalls: ['Default C++ `priority_queue<int>` is a MAX-heap — pass `greater<>` for a MIN-heap!'],
        timeComplexity: 'O(n log k)',
        spaceComplexity: 'O(k)',
        templateTitle: 'Min-Heap Top-K',
        templateCpp: `priority_queue<int, vector<int>, greater<int>> pq; // min-heap
for (int x : nums) {
    pq.push(x);
    if ((int)pq.size() > k) pq.pop(); // evict weakest
}`,
        flowOverview: 'Evict smallest element whenever heap exceeds k.',
        flowSteps: [
          { step: 1, title: 'Push candidate', state: 'O(log k)', input: 'x', output: 'heap size ≤ k+1', detail: 'Insert item into min-heap.', complexity: 'O(log k)', intensity: 50 },
          { step: 2, title: 'Evict min if > k', state: 'size == k', input: 'size > k', output: 'pq.pop()', detail: 'Weakest element discarded; top-k survivors remain.', complexity: 'O(log k)', intensity: 88 },
        ],
      },
    ],
    questions: [
      {
        id: 'top-k-frequent-elements',
        title: 'Top K Frequent Elements',
        lcNumber: 347,
        gfgUrl: 'https://www.geeksforgeeks.org/problems/top-k-frequent-elements-in-array/1',
        leetcodeUrl: 'https://leetcode.com/problems/top-k-frequent-elements/',
        difficulty: 'Medium',
        pattern: 'Heap / Top-K',
        logicSlug: 'top-k-pattern',
        summary: 'Return the k most frequent elements in O(n log k) using a C++ min-heap.',
        problemStatement: 'Given an integer array nums and integer k, return the k most frequent elements.',
        exampleInput: 'nums = [1, 1, 1, 2, 2, 3], k = 2',
        exampleOutput: '[1, 2]',
        hints: ['Count frequencies with an unordered_map first.', 'Maintain a min-heap of {freq, val} capped at size k.'],
        approaches: [{ name: 'Frequency Map + Min-Heap', tag: 'Optimal', time: 'O(n log k)', space: 'O(n)', explanation: 'Evict least frequent item whenever heap exceeds k.' }],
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
    while (!pq.empty()) {
        res.push_back(pq.top().second);
        pq.pop();
    }
    return res;
}`,
      },
    ],
  },
  {
    slug: 'binary-tree',
    name: 'Binary Tree',
    shortName: 'Binary Tree',
    phase: 3,
    phaseLabel: 'Phase 3 · Trees & Binary Search',
    days: '4 Days',
    targetProblems: 30,
    order: 10,
    summary: 'DFS traversals (pre/in/post), BFS level-order, diameter, LCA, tree views, boundary, and serialization.',
    heroTagline: 'Decide what each subtree returns up, and what state you pass down.',
    workedExample: {
      title: 'Finding the Meeting Point in a Family Tree (LCA)',
      analogy: 'Ask every person in a family tree: "Does p or q appear somewhere below you?" If your LEFT child says "yes, I found p" and your RIGHT child says "yes, I found q", then YOU are the exact split point where both branches meet — the Lowest Common Ancestor!',
      input: 'Root = 3, children 5 (left) and 1 (right), p = 5, q = 1',
      steps: [
        'Node 3 asks left child (5): returns node 5 immediately!',
        'Node 3 asks right child (1): returns node 1 immediately!',
        'Both left AND right returned non-null → node 3 returns itself!',
      ],
      output: 'Node 3 (LCA of 5 and 1)',
      whyItClicks: 'Post-order DFS solves bottom-up tree problems cleanly in one single pass.',
    },
    prerequisites: ['Recursion', 'Queue'],
    coreIdeas: ['Post-order computes bottom-up subtree answers (height, diameter, LCA)', 'BFS queue handles level-order & views'],
    conceptMap: {
      overview: 'Almost every tree question is either top-down DFS, bottom-up DFS, or BFS level-order.',
      nodes: [
        { id: 'lca', label: 'LCA & Post-Order', layer: 'Pattern', role: 'Return found node / height upward while tracking global best (e.g. diameter).', tags: ['LCA', 'Diameter', 'DFS'], logicSlug: 'lca-and-diameter', x: 50, y: 45 },
      ],
      edges: [],
    },
    logics: [
      {
        slug: 'lca-and-diameter',
        title: 'Bottom-Up DFS: LCA & Diameter',
        subtitle: 'Post-Order Subtree Aggregation',
        summary: 'Compute left & right subtree results first, then combine them at the current node to update answers or bubble up matches.',
        intuition: 'For Lowest Common Ancestor: if target p is in the left subtree and q is in the right subtree, the current node is where their paths split — return `root`!',
        whenToUse: ['Lowest Common Ancestor', 'Tree Diameter / Max Path Sum', 'Balanced Binary Tree check'],
        keyInvariants: ['Clearly separate what the function RETURNS to its parent from any global variable it UPDATES.'],
        pitfalls: ['Mixing edge-count diameter vs node-count diameter.'],
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(h) recursion stack',
        templateTitle: 'Lowest Common Ancestor',
        templateCpp: `TreeNode* lca(TreeNode* root, TreeNode* p, TreeNode* q) {
    if (!root || root == p || root == q) return root;
    auto* L = lca(root->left, p, q);
    auto* R = lca(root->right, p, q);
    if (L && R) return root;
    return L ? L : R;
}`,
        flowOverview: 'Post-order bubbles target hits upward until both branches meet.',
        flowSteps: [
          { step: 1, title: 'Base Case', state: '!root or match', input: 'node', output: 'return node', detail: 'Stop exploring once null, p, or q is hit.', complexity: 'O(1)', intensity: 35 },
          { step: 2, title: 'Combine L & R', state: 'L && R', input: 'subtree hits', output: 'split node = LCA', detail: 'If both sides non-null, current node is the LCA.', complexity: 'O(n)', intensity: 94 },
        ],
      },
    ],
    questions: [
      {
        id: 'lowest-common-ancestor-bt',
        title: 'Lowest Common Ancestor of a Binary Tree',
        lcNumber: 236,
        gfgUrl: 'https://www.geeksforgeeks.org/problems/lowest-common-ancestor-in-a-binary-tree/1',
        leetcodeUrl: 'https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/',
        difficulty: 'Medium',
        pattern: 'Tree Traversals & LCA',
        logicSlug: 'lca-and-diameter',
        summary: 'Find the lowest node having both p and q as descendants in a single post-order DFS.',
        problemStatement: 'Given a binary tree and two nodes p and q, find their lowest common ancestor (LCA).',
        exampleInput: 'root = [3,5,1,6,2,0,8], p = 5, q = 1',
        exampleOutput: '3',
        hints: ['Recurse left and right; return root if root is null, p, or q.', 'If both left and right return non-null, root is the LCA.'],
        approaches: [{ name: 'Post-Order DFS', tag: 'Optimal', time: 'O(n)', space: 'O(h)', explanation: 'Single clean traversal returning matched nodes upward.' }],
        keyTakeaway: 'When p is an ancestor of q, early returning `p` automatically handles it.',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(h)',
        codeCpp: `TreeNode* lowestCommonAncestor(TreeNode* root, TreeNode* p, TreeNode* q) {
    if (!root || root == p || root == q) return root;
    TreeNode* left = lowestCommonAncestor(root->left, p, q);
    TreeNode* right = lowestCommonAncestor(root->right, p, q);
    if (left && right) return root;
    return left ? left : right;
}`,
      },
    ],
  },
  {
    slug: 'binary-search-tree',
    name: 'Binary Search Tree',
    shortName: 'BST',
    phase: 3,
    phaseLabel: 'Phase 3 · Trees & Binary Search',
    days: '2 Days',
    targetProblems: 15,
    order: 11,
    summary: 'Search, insert, delete, validate BST with bounds, kth smallest via inorder, and successor/predecessor.',
    heroTagline: 'Inorder traversal of a valid BST is strictly sorted.',
    workedExample: {
      title: 'Why Checking Only Parent vs Child Fails BST Validation',
      analogy: 'Every node in a BST inherits a strict "allowed number range" `(lo, hi)` from ALL ancestors above it — like a hallway getting narrower at each turn.',
      input: 'Root=5, left=1, right=4 (with children 3 and 6)',
      steps: [
        'Start at 5 with range (-∞, +∞) → valid!',
        'Go left to 1 with range (-∞, 5) → valid.',
        'Go right to 4 with range (5, +∞) → FAIL! 4 is not strictly greater than 5.',
      ],
      output: 'false (not a valid BST)',
      whyItClicks: 'Passing `(lo, hi)` downward catches sneaky deep violations in one clean DFS.',
    },
    prerequisites: ['Binary Tree'],
    coreIdeas: ['Pass (minBound, maxBound) when validating BST', 'Inorder traversal yields sorted order'],
    conceptMap: {
      overview: 'Exploit the BST ordering property to prune half the tree at every node.',
      nodes: [
        { id: 'bst-inv', label: 'Bounds & Inorder', layer: 'Pattern', role: 'Every node must satisfy lo < val < hi globally — not just against its immediate parent!', tags: ['Validate', 'Kth Smallest'], logicSlug: 'bst-invariant', x: 50, y: 45 },
      ],
      edges: [],
    },
    logics: [
      {
        slug: 'bst-invariant',
        title: 'BST Range Bounds & Inorder',
        subtitle: 'Global Min/Max Constraints',
        summary: 'Validate BSTs by passing strict `(lo, hi)` bounds down every recursive call.',
        intuition: 'Checking only `left < root < right` fails when a deep node inside the left subtree exceeds the grandparent! Pass `(lo, hi)` bounds down instead.',
        whenToUse: ['Validate BST', 'Kth Smallest Element (inorder)', 'LCA in BST (O(h))'],
        keyInvariants: ['Use safe `long long` start values (`LLONG_MIN`, `LLONG_MAX`) to avoid INT_MIN/INT_MAX bugs.'],
        pitfalls: ['Checking only direct children misses deep ancestor violations.'],
        timeComplexity: 'O(n) validate / O(h) search',
        spaceComplexity: 'O(h)',
        templateTitle: 'Validate BST',
        templateCpp: `bool valid(TreeNode* node, long long lo, long long hi) {
    if (!node) return true;
    if (node->val <= lo || node->val >= hi) return false;
    return valid(node->left, lo, node->val) &&
           valid(node->right, node->val, hi);
}`,
        flowOverview: 'Tighten the allowed interval on every left/right step.',
        flowSteps: [
          { step: 1, title: 'Check bounds', state: 'lo < val < hi', input: 'node', output: 'pass/fail', detail: 'Verify node obeys all ancestor constraints.', complexity: 'O(1)', intensity: 70 },
          { step: 2, title: 'Narrow children', state: '(lo, val) & (val, hi)', input: 'recurse', output: 'strict BST', detail: 'Left subtree capped by val; right subtree floored by val.', complexity: 'O(n)', intensity: 92 },
        ],
      },
    ],
    questions: [
      {
        id: 'validate-bst',
        title: 'Validate Binary Search Tree',
        lcNumber: 98,
        gfgUrl: 'https://www.geeksforgeeks.org/problems/check-for-bst/1',
        leetcodeUrl: 'https://leetcode.com/problems/validate-binary-search-tree/',
        difficulty: 'Medium',
        pattern: 'BST Invariant',
        logicSlug: 'bst-invariant',
        summary: 'Ensure every node satisfies global ancestor min/max bounds.',
        problemStatement: 'Given the root of a binary tree, determine if it is a valid binary search tree (BST).',
        exampleInput: 'root = [5, 1, 4, null, null, 3, 6]',
        exampleOutput: 'false',
        hints: ['Pass (lo, hi) down from (LLONG_MIN, LLONG_MAX).', 'Going left updates hi = node->val; going right updates lo = node->val.'],
        approaches: [{ name: 'Bound Propagation DFS', tag: 'Optimal', time: 'O(n)', space: 'O(h)', explanation: 'Enforces strict global ordering at every node.' }],
        keyTakeaway: 'Local parent-child checks are NOT enough to validate a BST.',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(h)',
        codeCpp: `bool helper(TreeNode* root, long long lo, long long hi) {
    if (!root) return true;
    if (root->val <= lo || root->val >= hi) return false;
    return helper(root->left, lo, root->val) &&
           helper(root->right, root->val, hi);
}

bool isValidBST(TreeNode* root) {
    return helper(root, LLONG_MIN, LLONG_MAX);
}`,
      },
    ],
  },
  {
    slug: 'binary-search',
    name: 'Binary Search',
    shortName: 'Binary Search',
    phase: 3,
    phaseLabel: 'Phase 3 · Trees & Binary Search',
    days: '2 Days',
    targetProblems: 20,
    order: 12,
    summary: 'Lower/upper bound templates, rotated arrays, and Binary Search on Answer using a simple yes/no check.',
    heroTagline: 'Whenever the answer forms [F, F, F, T, T, T], binary search the boundary.',
    workedExample: {
      title: 'Binary Search on Answer — Guessing Koko’s Minimum Speed',
      analogy: 'Imagine testing shower temperatures from cold to hot until it feels warm enough. Instead of trying speed 1, 2, 3, 4… one by one, test the middle speed: if she finishes in time, try slower; if too slow, try faster!',
      input: 'piles = [3, 6, 7, 11], h = 8 hours',
      steps: [
        'Speed range is [1..11]. Try mid = 6: hours = 1+1+2+2 = 6 ≤ 8 → WORKS! Try slower (hi = 6).',
        'Try mid = 3: hours = 1+2+3+4 = 10 > 8 → TOO SLOW! Try faster (lo = 4).',
        'Try mid = 4: hours = 1+2+2+3 = 8 ≤ 8 → WORKS! Answer converges to lo = hi = 4.',
      ],
      output: '4 bananas / hour',
      whyItClicks: 'Even without a sorted input array, ANY yes/no check `canDo(mid)` unlocks O(log range) speed.',
    },
    prerequisites: ['Arrays'],
    coreIdeas: ['One-way yes/no check ok(mid)', 'Minimize maximum / maximize minimum', 'Overflow-safe mid = l + (r - l) / 2'],
    conceptMap: {
      overview: 'Go beyond searching arrays — binary search directly on the space of possible answers.',
      nodes: [
        { id: 'bs-ans', label: 'BS on Answer', layer: 'Pattern', role: 'Binary search the smallest feasible capacity/speed/distance using a greedy `ok(mid)` check.', tags: ['Monotonic', 'Min-Max'], logicSlug: 'binary-search-answer', x: 50, y: 45 },
      ],
      edges: [],
    },
    logics: [
      {
        slug: 'binary-search-answer',
        title: 'Binary Search on Answer',
        subtitle: 'Finding First True in [F, F, …, T, T]',
        summary: 'Search the answer range `[lo, hi]` directly whenever `canDo(mid)` switches once from false to true.',
        intuition: 'If speed `k` finishes all bananas in time, every speed `> k` also succeeds! That gives a sorted boolean array `[F, F, T, T, T]` — binary search for the first `T`.',
        whenToUse: ['Koko Eating Bananas / Ship Packages Within D Days', 'Aggressive Cows / Allocate Minimum Pages', 'Split Array Largest Sum'],
        keyInvariants: ['Invariant: answer always lives inside `[lo, hi]` with `while (lo < hi)`.'],
        pitfalls: ['Setting `hi` too small or forgetting `long long` for sum bounds.'],
        timeComplexity: 'O(n log(range))',
        spaceComplexity: 'O(1)',
        templateTitle: 'First-True Binary Search Template',
        templateCpp: `long long lo = minAns, hi = maxAns;
while (lo < hi) {
    long long mid = lo + (hi - lo) / 2;
    if (canDo(mid)) hi = mid;      // keep mid, try smaller
    else lo = mid + 1;             // mid impossible
}
return lo;`,
        flowOverview: 'Test feasibility at mid and pinch down onto the exact threshold.',
        flowSteps: [
          { step: 1, title: 'Define [lo, hi]', state: 'monotonic', input: 'constraints', output: 'search bounds', detail: 'Ensure ok(hi) is guaranteed true.', complexity: 'O(1)', intensity: 35 },
          { step: 2, title: 'Pinch to first True', state: 'ok(mid) ? hi=mid : lo=mid+1', input: 'mid', output: 'lo == hi', detail: 'Converges cleanly in ~log₂(hi - lo) checks.', complexity: 'O(n log R)', intensity: 94 },
        ],
      },
    ],
    questions: [
      {
        id: 'koko-eating-bananas',
        title: 'Koko Eating Bananas',
        lcNumber: 875,
        gfgUrl: 'https://www.geeksforgeeks.org/problems/koko-eating-bananas/1',
        leetcodeUrl: 'https://leetcode.com/problems/koko-eating-bananas/',
        difficulty: 'Medium',
        pattern: 'Binary Search on Answer',
        logicSlug: 'binary-search-answer',
        summary: 'Binary search minimum eating speed k where ceil(pile / k) hours ≤ h.',
        problemStatement: 'Return the minimum integer eating speed k such that Koko can eat all banana piles within h hours.',
        exampleInput: 'piles = [3, 6, 7, 11], h = 8',
        exampleOutput: '4',
        hints: ['Search range is [1, max(piles)].', 'Ceiling division in C++ is `(p + k - 1) / k`.'],
        approaches: [{ name: 'Binary Search on Speed', tag: 'Optimal', time: 'O(n log M)', space: 'O(1)', explanation: 'Feasibility is strictly monotonic in k.' }],
        keyTakeaway: 'Phrase the question as "can I do it with budget X?" to unlock BS on Answer.',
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
    ],
  },
  {
    slug: 'graphs',
    name: 'Graphs',
    shortName: 'Graphs',
    phase: 4,
    phaseLabel: 'Phase 4 · Graphs',
    days: '10–12 Days',
    targetProblems: 60,
    order: 13,
    summary: 'BFS/DFS components, Kahn’s Topological Sort, Dijkstra/Bellman-Ford/Floyd-Warshall, Prim/Kruskal MST, bridges & SCC.',
    heroTagline: 'Model relationships as vertices & edges — then pick the right traversal.',
    workedExample: {
      title: 'Unlocking Courses With Kahn’s Topological Sort',
      analogy: 'Think of prerequisites like locked quests in a video game. Count how many prerequisites each course needs (`indegree`). Start taking every course with 0 prerequisites — each finished course unlocks the next ones!',
      input: 'numCourses = 2, prerequisites = [[1, 0]]  (take 0 before 1)',
      steps: [
        'Build directed edge 0 → 1. Indegrees: course 0 has 0, course 1 has 1.',
        'Queue starts with [0]. Pop 0 (taken = 1) and decrement indegree[1] from 1 → 0!',
        'Now course 1 is unlocked! Push and pop 1 (taken = 2). All 2 courses completed!',
      ],
      output: 'true (no cycle; valid order: 0 → 1)',
      whyItClicks: 'If a cycle exists (0 needs 1 AND 1 needs 0), nobody hits indegree 0 so `taken < numCourses` catches it immediately!',
    },
    prerequisites: ['Queue & Deque', 'Heap / PQ', 'Recursion'],
    coreIdeas: ['BFS finds unweighted shortest path', 'Kahn’s indegree queue solves DAG order & cycle detection', 'Dijkstra needs non-negative weights'],
    conceptMap: {
      overview: 'From basic reachability to weighted shortest paths and dependency ordering.',
      nodes: [
        { id: 'trav', label: 'BFS / DFS', layer: 'Foundation', role: 'Connected components, flood fill, bipartite check, unweighted shortest path.', tags: ['Queue', 'Visited'], logicSlug: 'graph-traversal', x: 24, y: 25 },
        { id: 'topo', label: 'Topological Sort', layer: 'Pattern', role: 'Kahn’s algorithm orders prerequisites and detects directed cycles.', tags: ['DAG', 'Indegree'], logicSlug: 'topological-sort', x: 72, y: 25 },
        { id: 'sp', label: 'Shortest Path', layer: 'Technique', role: 'Dijkstra (PQ, w≥0), Bellman-Ford (neg edges), Floyd-Warshall (all pairs).', tags: ['Dijkstra', 'PQ'], logicSlug: 'shortest-path', x: 50, y: 72 },
      ],
      edges: [
        { from: 'trav', to: 'topo', label: 'indegree BFS' },
        { from: 'trav', to: 'sp', label: 'weighted PQ' },
      ],
    },
    logics: [
      {
        slug: 'graph-traversal',
        title: 'Graph Traversal (BFS & DFS)',
        subtitle: 'Connected Components · Unweighted Shortest Path',
        summary: 'Mark nodes visited ON ENQUEUE in BFS to prevent exponential duplicate queueing.',
        intuition: 'BFS explores in concentric distance rings, guaranteeing the very first time you reach a target node in an unweighted graph is its shortest path.',
        whenToUse: ['Number of Islands / Connected Components', 'Rotting Oranges (multi-source BFS)', 'Shortest path in unweighted grid/graph'],
        keyInvariants: ['Set `visited[nxt] = true` right before `q.push(nxt)`, NOT when popping!'],
        pitfalls: ['Marking visited on pop causes duplicate queue explosion and TLE/MLE.'],
        timeComplexity: 'O(V + E)',
        spaceComplexity: 'O(V)',
        templateTitle: 'BFS Shortest Layer Template',
        templateCpp: `queue<int> q;
q.push(src);
vis[src] = 1;
while (!q.empty()) {
    int u = q.front(); q.pop();
    for (int v : adj[u]) {
        if (!vis[v]) {
            vis[v] = 1;
            dist[v] = dist[u] + 1;
            q.push(v);
        }
    }
}`,
        flowOverview: 'Expand frontier layer-by-layer guaranteeing shortest unweighted distance.',
        flowSteps: [
          { step: 1, title: 'Seed queue & mark vis', state: 'dist[src]=0', input: 'src', output: 'layer 0', detail: 'Multi-source BFS seeds ALL sources before looping.', complexity: 'O(1)', intensity: 35 },
          { step: 2, title: 'Relax unvisited neighbors', state: 'O(V+E)', input: 'u → v', output: 'dist[v]=dist[u]+1', detail: 'Mark visited immediately upon pushing.', complexity: 'O(V+E)', intensity: 92 },
        ],
      },
      {
        slug: 'topological-sort',
        title: 'Topological Sort (Kahn’s)',
        subtitle: 'DAG Dependency Ordering & Cycle Detection',
        summary: 'Repeatedly pop nodes with indegree 0 and decrement their neighbors’ indegrees.',
        intuition: 'A task is ready to run only when all its prerequisites have finished (`indegree == 0`). If fewer than V nodes come out, a cycle blocked the rest!',
        whenToUse: ['Course Schedule I & II', 'Build order / task dependencies', 'Detecting cycles in directed graphs'],
        keyInvariants: ['Valid topological order exists iff `order.size() == V`.'],
        pitfalls: ['Using Kahn’s on undirected graphs — works only on directed graphs!'],
        timeComplexity: 'O(V + E)',
        spaceComplexity: 'O(V)',
        templateTitle: 'Kahn’s Algorithm',
        templateCpp: `queue<int> q;
for (int i = 0; i < V; i++) if (indeg[i] == 0) q.push(i);
vector<int> order;
while (!q.empty()) {
    int u = q.front(); q.pop();
    order.push_back(u);
    for (int v : adj[u])
        if (--indeg[v] == 0) q.push(v);
}
bool hasCycle = ((int)order.size() != V);`,
        flowOverview: 'Peel zero-indegree roots until DAG is empty or stuck in a cycle.',
        flowSteps: [
          { step: 1, title: 'Push indegree==0', state: 'ready tasks', input: 'indeg[]', output: 'initial queue', detail: 'Tasks with zero prerequisites start immediately.', complexity: 'O(V)', intensity: 45 },
          { step: 2, title: 'Decrement neighbors', state: '--indeg[v] == 0', input: 'edge u→v', output: 'push v', detail: 'Count popped nodes; < V proves a cycle.', complexity: 'O(V+E)', intensity: 92 },
        ],
      },
      {
        slug: 'shortest-path',
        title: 'Dijkstra’s Shortest Path',
        subtitle: 'Weighted Graphs With Non-Negative Edges',
        summary: 'Always pop the unsettled node with smallest tentative distance from a min-heap and relax outgoing edges.',
        intuition: 'Because all edge weights are ≥ 0, no future path through an unpopped farther node can ever loop back to beat the current minimum distance.',
        whenToUse: ['Network Delay Time', 'Cheapest path with non-negative weights', '0-1 BFS alternative (when weights ∈ {0,1})'],
        keyInvariants: ['Skip stale heap entries with `if (d > dist[u]) continue;`.'],
        pitfalls: ['Using Dijkstra when negative edge weights exist — switch to Bellman-Ford!'],
        timeComplexity: 'O((V + E) log V)',
        spaceComplexity: 'O(V + E)',
        templateTitle: 'Lazy Dijkstra (Min-Heap)',
        templateCpp: `priority_queue<pair<int,int>, vector<pair<int,int>>, greater<>> pq;
dist[src] = 0;
pq.push({0, src});
while (!pq.empty()) {
    auto [d, u] = pq.top(); pq.pop();
    if (d > dist[u]) continue; // stale entry
    for (auto [v, w] : adj[u]) {
        if (d + w < dist[v]) {
            dist[v] = d + w;
            pq.push({dist[v], v});
        }
    }
}`,
        flowOverview: 'Greedy priority relaxation ignoring stale outdated queue entries.',
        flowSteps: [
          { step: 1, title: 'Pop closest node', state: 'if (d > dist[u]) skip', input: 'min-heap top', output: 'settled u', detail: 'First valid pop locks shortest distance forever.', complexity: 'O(log V)', intensity: 65 },
          { step: 2, title: 'Relax edges u→v', state: 'd+w < dist[v]', input: 'neighbors', output: 'push improved dist', detail: 'Lazy deletion keeps code short and clean.', complexity: 'O(E log V)', intensity: 94 },
        ],
      },
    ],
    questions: [
      {
        id: 'course-schedule',
        title: 'Course Schedule',
        lcNumber: 207,
        gfgUrl: 'https://www.geeksforgeeks.org/problems/course-schedule/1',
        leetcodeUrl: 'https://leetcode.com/problems/course-schedule/',
        difficulty: 'Medium',
        pattern: 'Topological Sort',
        logicSlug: 'topological-sort',
        summary: 'Determine if all courses can be finished by checking whether the prerequisite graph is acyclic.',
        problemStatement: 'Given numCourses and prerequisite pairs [a, b] meaning b must be taken before a, return true if you can finish all courses.',
        exampleInput: 'numCourses = 2, prerequisites = [[1, 0]]',
        exampleOutput: 'true',
        hints: ['Build directed edge b → a and compute indegree[a].', 'Run Kahn’s BFS; return taken == numCourses.'],
        approaches: [{ name: 'Kahn’s Topological Sort', tag: 'Optimal', time: 'O(V+E)', space: 'O(V+E)', explanation: 'Cycle exists iff fewer than V nodes reach indegree 0.' }],
        keyTakeaway: 'Prerequisite ordering problems map straight to Kahn’s DAG cycle check.',
        timeComplexity: 'O(V + E)',
        spaceComplexity: 'O(V + E)',
        codeCpp: `bool canFinish(int numCourses, vector<vector<int>>& prerequisites) {
    vector<vector<int>> adj(numCourses);
    vector<int> indeg(numCourses, 0);
    for (auto& e : prerequisites) {
        adj[e[1]].push_back(e[0]);
        indeg[e[0]]++;
    }
    queue<int> q;
    for (int i = 0; i < numCourses; i++)
        if (indeg[i] == 0) q.push(i);

    int taken = 0;
    while (!q.empty()) {
        int u = q.front(); q.pop();
        taken++;
        for (int v : adj[u])
            if (--indeg[v] == 0) q.push(v);
    }
    return taken == numCourses;
}`,
      },
    ],
  },
  {
    slug: 'recursion-and-backtracking',
    name: 'Recursion & Backtracking',
    shortName: 'Backtracking',
    phase: 5,
    phaseLabel: 'Phase 5 · Recursion & Backtracking',
    days: '3–4 Days',
    targetProblems: 20,
    order: 14,
    summary: 'Decision trees, subsets, permutations, combination sum, N-Queens, and Sudoku Solver pruning.',
    heroTagline: 'Choose → Explore → Unchoose. Copy the snapshot at the base case.',
    workedExample: {
      title: 'Building Every Subset With Choose / Explore / Unchoose',
      analogy: 'Think of walking down a hallway of decisions for each item: "Put it in my backpack, see what combinations follow, then take it back out before trying the next door."',
      input: 'nums = [1, 2]',
      steps: [
        'Start empty: save [].',
        'Choose 1 → save [1]. Recurse → choose 2 → save [1, 2]. Unchoose 2.',
        'Unchoose 1. Move to start = 1 → choose 2 → save [2]. Unchoose 2.',
      ],
      output: '[[], [1], [1, 2], [2]] (all 2² = 4 subsets)',
      whyItClicks: 'Mutating ONE shared `path` vector avoids copying arrays on every branch — just remember `pop_back()`!',
    },
    prerequisites: ['Arrays', 'Time & Space Complexity'],
    coreIdeas: ['Explicit state restoration (pop_back)', 'Pruning invalid branches early', 'Pass `start` index for combinations to avoid duplicates'],
    conceptMap: {
      overview: 'Systematically walk a decision tree while pruning dead branches early.',
      nodes: [
        { id: 'bt', label: 'Choose / Explore / Unchoose', layer: 'Pattern', role: 'Push decision, recurse deeper, then pop decision to keep state shared across siblings.', tags: ['Subsets', 'N-Queens'], logicSlug: 'decision-tree-backtracking', x: 50, y: 45 },
      ],
      edges: [],
    },
    logics: [
      {
        slug: 'decision-tree-backtracking',
        title: 'Decision Tree Backtracking',
        subtitle: 'Choose → Explore → Unchoose',
        summary: 'Generate valid configurations by mutating one shared path and undoing each choice on return.',
        intuition: 'Instead of copying the array at every branch, mutate one `path` vector: push before recursing, pop immediately after.',
        whenToUse: ['Subsets, Permutations, Combination Sum', 'N-Queens, Word Search, Sudoku Solver'],
        keyInvariants: ['Undo EVERY mutation you made before the recursive call returns.'],
        pitfalls: ['Forgetting `path.pop_back()` leaks state into sibling branches.'],
        timeComplexity: 'O(2ⁿ) or O(n!) × work',
        spaceComplexity: 'O(n) recursion depth',
        templateTitle: 'Subsets Backtracking Template',
        templateCpp: `void dfs(int start, vector<int>& nums, vector<int>& path, vector<vector<int>>& res) {
    res.push_back(path); // snapshot copy
    for (int i = start; i < (int)nums.size(); i++) {
        path.push_back(nums[i]);      // choose
        dfs(i + 1, nums, path, res);  // explore
        path.pop_back();              // unchoose
    }
}`,
        flowOverview: 'Single shared path walks every subset leaf cleanly.',
        flowSteps: [
          { step: 1, title: 'Choose', state: 'path.push_back(x)', input: 'branch i', output: 'extended path', detail: 'Commit to candidate i.', complexity: 'O(1)', intensity: 60 },
          { step: 2, title: 'Explore & Unchoose', state: 'path.pop_back()', input: 'return', output: 'clean sibling state', detail: 'Restore state exactly as before entering branch i.', complexity: 'O(1)', intensity: 88 },
        ],
      },
    ],
    questions: [
      {
        id: 'subsets',
        title: 'Subsets',
        lcNumber: 78,
        gfgUrl: 'https://www.geeksforgeeks.org/problems/subsets-1613027340/1',
        leetcodeUrl: 'https://leetcode.com/problems/subsets/',
        difficulty: 'Medium',
        pattern: 'Backtracking',
        logicSlug: 'decision-tree-backtracking',
        summary: 'Return the power set (all 2ⁿ subsets) of unique integers using Choose/Explore/Unchoose.',
        problemStatement: 'Given an integer array nums of unique elements, return all possible subsets (the power set).',
        exampleInput: 'nums = [1, 2, 3]',
        exampleOutput: '[[], [1], [2], [1, 2], [3], [1, 3], [2, 3], [1, 2, 3]]',
        hints: ['Record a copy of path at every node of the recursion tree.', 'Pass `i + 1` as next start index so elements are never reused.'],
        approaches: [{ name: 'Backtracking DFS', tag: 'Optimal', time: 'O(n·2ⁿ)', space: 'O(n) aux', explanation: 'Every element is either included or skipped.' }],
        keyTakeaway: '`res.push_back(path)` in C++ copies the vector value safely before `pop_back()`.',
        timeComplexity: 'O(n · 2ⁿ)',
        spaceComplexity: 'O(n) aux',
        codeCpp: `void dfs(int start, vector<int>& nums, vector<int>& path, vector<vector<int>>& res) {
    res.push_back(path);
    for (int i = start; i < (int)nums.size(); i++) {
        path.push_back(nums[i]);
        dfs(i + 1, nums, path, res);
        path.pop_back();
    }
}

vector<vector<int>> subsets(vector<int>& nums) {
    vector<vector<int>> res;
    vector<int> path;
    dfs(0, nums, path, res);
    return res;
}`,
      },
    ],
  },
  {
    slug: 'dynamic-programming',
    name: 'Dynamic Programming',
    shortName: 'DP',
    phase: 6,
    phaseLabel: 'Phase 6 · Dynamic Programming',
    days: '15–18 Days',
    targetProblems: 100,
    order: 15,
    summary: 'Recursion → Memoization → Tabulation → Space Optimization across 1D, Knapsack, LCS, LIS, Grid, Interval, and Tree DP.',
    heroTagline: 'Define the state clearly, write the transition, then cache or compress.',
    workedExample: {
      title: 'House Robber — Remember Just the Last Two Decisions',
      analogy: 'Walking past houses in a row, at each house you have only 2 choices: SKIP it (keep your best loot from yesterday `prev1`) or ROB it (take today’s cash + best loot from two doors ago `prev2 + money`).',
      input: 'nums = [2, 7, 9, 3, 1]',
      steps: [
        'House 0 (2): best = 2.',
        'House 1 (7): max(skip=2, rob=7) = 7.',
        'House 2 (9): max(skip=7, rob=2+9=11) = 11.',
        'House 3 (3): max(skip=11, rob=7+3=10) = 11.',
        'House 4 (1): max(skip=11, rob=11+1=12) = 12!',
      ],
      output: '12 (rob houses 0, 2, 4 → 2 + 9 + 1)',
      whyItClicks: 'Every DP is just smart caching — once you see only the last 2 states matter, drop the whole array for O(1) space!',
    },
    prerequisites: ['Recursion & Backtracking'],
    coreIdeas: ['State definition = exact meaning of dp[i]', 'Transition connects smaller solved states', 'Space optimization drops one dimension when only prev row/2 vars needed'],
    conceptMap: {
      overview: 'Every DP problem follows the exact same 4-stage ladder: Recurrence → Memo → Table → Space-Optimized.',
      nodes: [
        { id: 'basics', label: 'Memo → Tab → Space', layer: 'Foundation', role: 'Eliminate overlapping recursion calls by caching states bottom-up or top-down.', tags: ['1D DP', 'Transition'], logicSlug: 'dp-basics', x: 50, y: 45 },
      ],
      edges: [],
    },
    logics: [
      {
        slug: 'dp-basics',
        title: 'DP Ladder: Recursion → Space Opt',
        subtitle: 'State · Transition · Base Case · Optimize',
        summary: 'Always nail the recursive meaning of `dp[i]` first; only then translate to tabulation and O(1)/O(n) rolling state.',
        intuition: 'House Robber: standing at house `i`, either skip it (keep `dp[i-1]`) or rob it (`nums[i] + dp[i-2]`). Only the last 2 states matter — drop the whole array!',
        whenToUse: ['1D DP (Climbing Stairs, House Robber)', 'Knapsack (0/1 & Unbounded)', 'LCS, Edit Distance, LIS, Grid/Interval/Tree DP'],
        keyInvariants: ['Identify state parameters BEFORE writing a single line of code.'],
        pitfalls: ['Guessing bottom-up loop order without first verifying dependencies in the recurrence.'],
        timeComplexity: 'O(states × transition)',
        spaceComplexity: 'Compressible by 1 dimension',
        templateTitle: 'House Robber (O(1) Space DP)',
        templateCpp: `int rob(vector<int>& nums) {
    int prev2 = 0, prev1 = 0;
    for (int money : nums) {
        int cur = max(prev1, prev2 + money);
        prev2 = prev1;
        prev1 = cur;
    }
    return prev1;
}`,
        flowOverview: 'Climb systematically from brute recursion to optimal O(1) space.',
        flowSteps: [
          { step: 1, title: 'Define State & Recurrence', state: 'dp[i]', input: 'choices at i', output: 'formula', detail: 'Write the exact meaning of f(i) before coding.', complexity: 'Exp.', intensity: 40 },
          { step: 2, title: 'Memoize / Tabulate', state: 'cache', input: 'base cases', output: 'O(n) table', detail: 'Ensure each state is computed strictly once.', complexity: 'O(n)', intensity: 76 },
          { step: 3, title: 'Compress Memory', state: 'rolling vars', input: 'dependency window', output: 'O(1) space', detail: 'Keep only previous row or last 2 scalars.', complexity: 'O(1) space', intensity: 95 },
        ],
      },
    ],
    questions: [
      {
        id: 'house-robber',
        title: 'House Robber',
        lcNumber: 198,
        gfgUrl: 'https://www.geeksforgeeks.org/problems/stickler-thief-1587115621/1',
        leetcodeUrl: 'https://leetcode.com/problems/house-robber/',
        difficulty: 'Medium',
        pattern: 'Dynamic Programming',
        logicSlug: 'dp-basics',
        summary: 'Choose skip (`prev1`) vs rob (`prev2 + x`) in O(n) time and O(1) space.',
        problemStatement: 'Given non-negative house values, find the maximum amount you can rob without robbing two adjacent houses.',
        exampleInput: 'nums = [2, 7, 9, 3, 1]',
        exampleOutput: '12',
        hints: ['At house i: max(rob i + best up to i-2, skip i + best up to i-1).'],
        approaches: [{ name: 'Rolling 2-Variable DP', tag: 'Optimal', time: 'O(n)', space: 'O(1)', explanation: 'Compresses dp[] table down to prev2 and prev1.' }],
        keyTakeaway: 'When `dp[i]` only reads `dp[i-1]` and `dp[i-2]`, never allocate an O(n) array.',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        codeCpp: `int rob(vector<int>& nums) {
    int prev2 = 0, prev1 = 0;
    for (int x : nums) {
        int cur = max(prev1, prev2 + x);
        prev2 = prev1;
        prev1 = cur;
    }
    return prev1;
}`,
      },
    ],
  },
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
