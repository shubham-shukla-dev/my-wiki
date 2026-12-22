import type { DsaTopic } from './types';

export const complexityTopic: DsaTopic = {
  slug: 'time-and-space-complexity',
  name: 'Time & Space Complexity',
  shortName: 'Complexity',
  phase: 1,
  phaseLabel: 'Phase 1 · Foundations',
  days: '2–3 Days',
  targetProblems: 12,
  order: 1,
  summary:
    'Time and space complexity measure how the number of operations and extra memory used by an algorithm grow as input size n increases.',
  heroTagline: 'Count the real work — never measure growth in seconds.',
  workedExample: {
    title: 'Finding a Name in a Phone Book (O(n) vs O(log n))',
    analogy:
      'Imagine looking up "Rahul" in a 1,000-page sorted phone book. Reading page 1, 2, 3… takes up to 1,000 flips (O(n)). Opening the middle page and throwing away the half that can’t contain "Rahul" finds him in at most 10 flips (O(log₂ 1000))!',
    input: 'n = 1,000 sorted entries (search for "Rahul")',
    steps: [
      'Linear scan checks 1 entry per flip → worst case 1,000 steps = O(n).',
      'Binary search cuts remaining pages in half: 1000 → 500 → 250 → 125 → 63 → 32 → 16 → 8 → 4 → 2 → 1.',
      'Even if the book grows 1,000× bigger (n = 1,000,000), binary search only needs ~20 flips instead of 1,000,000!',
    ],
    output: 'Linear: 1,000 ops  vs  Binary Search: ~10 ops',
    whyItClicks:
      'Big-O measures how fast steps grow when input doubles — halving beats scanning dramatically as n gets big.',
  },
  prerequisites: ['Basic C++ loops & functions', 'Logarithms & geometric series'],
  coreIdeas: [
    'Count steps on paper instead of timing seconds on one computer',
    '3 Rules: worst case, drop constants, keep only the biggest term (~10⁸ steps/sec)',
    'fib(n) uses O(2ⁿ) time (tighter Θ(1.618ⁿ)) yet only O(n) stack memory',
    'Solve recursive equations by expanding step by step or using the Master Theorem',
    'Doubling vector size gives O(1) average push_back cost across many inserts',
  ],
  conceptMap: {
    overview:
      'Follow the numbered order 1 → 6. Each subtopic builds directly on the previous one before you move to practice.',
    nodes: [
      {
        id: 'notations',
        step: 1,
        label: 'Big-O, Ω, Θ Bounds',
        layer: 'Foundation',
        role: 'Start here: count steps before running, then learn Big-O (at most), Big-Ω (at least), Big-Θ (exact match), and little o/ω.',
        tags: ['O(f(n))', 'Ω(f(n))', 'Θ(f(n))'],
        logicSlug: 'asymptotic-notations',
        x: 20,
        y: 25,
      },
      {
        id: 'loops',
        step: 2,
        label: 'Loop & Pattern Counting',
        layer: 'Foundation',
        role: 'Apply those bounds to real loops: doubling gives O(log n), harmonic loops give O(n log n), one-way inner pointers give O(n).',
        tags: ['O(log n)', 'Harmonic', 'Sliding'],
        logicSlug: 'complexity-patterns',
        x: 50,
        y: 25,
      },
      {
        id: 'recursion',
        step: 3,
        label: 'Recursion Time & Stack',
        layer: 'Pattern',
        role: 'Move from loops to recursive calls: contrast fact(n) (O(n) time, O(n) stack) against fib(n) (O(2ⁿ) time, ONLY O(n) stack).',
        tags: ['fact(n)', 'fib(n)', 'Call Stack'],
        logicSlug: 'recursion-complexity',
        x: 80,
        y: 25,
      },
      {
        id: 'master',
        step: 4,
        label: 'Recurrences & Master',
        layer: 'Pattern',
        role: 'Write equations for recursive code: unroll T(n)=T(n−1)+1 by substitution and solve T(n)=aT(n/b)+f(n) with Master Theorem.',
        tags: ['Substitution', 'Master Theorem'],
        logicSlug: 'master-theorem',
        x: 20,
        y: 75,
      },
      {
        id: 'amortized',
        step: 5,
        label: 'Amortized Analysis',
        layer: 'Technique',
        role: 'Average rare expensive spikes over a sequence: std::vector doubling O(1), 2-stack queue O(1), DSU O(α(n)).',
        tags: ['Vector', '2-Stack Queue', 'DSU'],
        logicSlug: 'amortized-analysis',
        x: 50,
        y: 75,
      },
      {
        id: 'bits',
        step: 6,
        label: 'Bit Manipulation',
        layer: 'Technique',
        role: 'O(1)-space integer tricks: n & (n-1) clears the lowest set bit, XOR cancels duplicates, shifts compute powers of 2.',
        tags: ['XOR', 'n & (n-1)', 'Masks'],
        logicSlug: 'bit-manipulation',
        x: 80,
        y: 75,
      },
    ],
    edges: [
      { from: 'notations', to: 'loops', label: 'apply to loops' },
      { from: 'loops', to: 'recursion', label: 'loops → calls' },
      { from: 'recursion', to: 'master', label: 'turn tree into T(n)' },
      { from: 'master', to: 'amortized', label: 'sequence cost' },
      { from: 'amortized', to: 'bits', label: 'binary counter' },
    ],
  },
  logics: [
    {
      slug: 'asymptotic-notations',
      title: 'Asymptotic Notations (O, Ω, Θ)',
      subtitle: 'Count Steps · At Most, At Least & Exact Growth',
      summary:
        'Big-O tells you the most work your code can take, Big-Ω gives the least work, and Big-Θ gives the exact growth when both match.',
      intuition:
        'When n hits 10⁶, small numbers and extra multipliers stop mattering. These symbols ignore computer speed and focus only on the growth shape as n gets bigger.',
      whenToUse: [
        'Use Big-O to guarantee a worst-case limit against constraints (n ≤ 10⁵ demands O(n log n) or better).',
        'Use Big-Ω for best-case or lower bounds (e.g., comparison sorting is Ω(n log n)).',
        'Use Big-Θ when an algorithm executes the exact same order on every input of size n.',
      ],
      keyInvariants: [
        'Drop constant factors: O(2n) → O(n), O(500) → O(1).',
        'Drop lower-order terms: O(n² + n log n + 100) → O(n²).',
        'Keep separate variables for distinct inputs: O(n + m), or O(V + E) for graphs.',
      ],
      pitfalls: [
        'Timing seconds on your laptop instead of counting how steps grow.',
        'Forgetting recursion stack memory (DFS on a skewed tree takes O(n) space!).',
        'Thinking Big-O only means "worst case" — it is just an upper limit for any case.',
      ],
      timeComplexity: 'Framework (O(1) → O(n!))',
      spaceComplexity: 'Auxiliary + Recursion Stack',
      templateTitle: 'Constraint-to-Complexity Rule (~10⁸ ops/sec)',
      templateCpp: `// Typical C++ interview / CP rule (~10^8 basic ops / second):
// n <= 12        -> O(n!)             (Permutations)
// n <= 20        -> O(2^n) / O(n*2^n) (Backtracking / Bitmask DP)
// n <= 500       -> O(n^3)            (Floyd-Warshall / Interval DP)
// n <= 5,000     -> O(n^2)            (Nested pairs / 2D DP)
// n <= 2*10^5    -> O(n log n)        (Sorting / Heap / SegTree / Dijkstra)
// n <= 10^6      -> O(n)              (Two Pointers / Sliding Window / Hash)
// n <= 10^18     -> O(log n) or O(1)  (Binary Search / Fast Pow / Math)`,
      flowOverview: 'Follow this 4-step pipeline whenever analyzing any C++ function.',
      flowSteps: [
        { step: 1, title: 'Find Input Sizes', state: 'n, m, V, E', input: 'Function signature', output: 'Separate input sizes', detail: 'Keep different sizes (like grid R × C or graph V + E) separate instead of mixing them into one n.', complexity: 'Scope', intensity: 30 },
        { step: 2, title: 'Count Loop & Call Work', state: 'Iterations × Body', input: 'Loops & recursive calls', output: 'Exact operation sum', detail: 'Express how many times the innermost statement executes as a sum or recurrence in terms of n.', complexity: 'Sum', intensity: 62 },
        { step: 3, title: 'Simplify Dominant Term', state: 'Drop constants', input: 'e.g. 3n² + 12n + 7', output: 'Θ(n²)', detail: 'Keep only the fastest-growing term as n → ∞.', complexity: 'Simplify', intensity: 80 },
        { step: 4, title: 'Check Memory & Stack', state: 'Aux + Call Stack', input: 'Allocations & recursion depth', output: 'Space complexity', detail: 'Include extra containers AND max recursion depth.', complexity: 'Space', intensity: 95 },
      ],
      relatedQuestionIds: ['big-o-basics', 'loop-complexity-analysis'],
    },
    {
      slug: 'complexity-patterns',
      title: 'Quick Complexity Patterns',
      subtitle: 'Counting Loops Without Blind Guessing',
      summary:
        'Recognize multiplicative loops (log n), harmonic loops (n log n), Sieve loops (n log log n), and shrinking windows (n).',
      intuition:
        'Two nested loops do NOT automatically equal O(n²). If an inner pointer never resets backward (two pointers / sliding window), total inner iterations across the whole loop are at most n — so the whole loop is O(n)!',
      whenToUse: [
        'Auditing a nested loop for hidden O(n) or O(n log n) behavior.',
        'Doubling/halving loop variable: 1, 2, 4, 8, …, n → k = log₂ n.',
        'Harmonic sieve loops: n/1 + n/2 + n/3 + … + n/n = O(n log n).',
      ],
      keyInvariants: [
        'Multiplicative step (i *= 2 or i /= 2) runs Θ(log n) times.',
        'Inner pointer that only moves forward (never goes back) adds O(n) TOTAL.',
        'Sieve of Eratosthenes runs in O(n log log n) because it crosses multiples only for primes.',
      ],
      pitfalls: [
        'Assuming any two nested while/for loops are O(n²).',
        'Forgetting that `j = i * i` in Sieve of Eratosthenes can overflow `int` if `n` is huge — cast to `long long`!',
      ],
      timeComplexity: 'O(log n) / O(n) / O(n log log n) / O(n log n)',
      spaceComplexity: 'Typically O(1) or O(n) sieve',
      templateTitle: 'Common C++ Loop Shapes',
      templateCpp: `// 1. O(log n) — doubling step
for (int i = 1; i <= n; i *= 2) { /* O(1) */ }

// 2. O(n log n) — harmonic series (n + n/2 + n/3 + ... + 1)
for (int i = 1; i <= n; i++)
    for (int j = i; j <= n; j += i) { /* O(1) */ }

// 3. O(n) — one-way inner pointer (each index visited <= 2 times)
int l = 0;
for (int r = 0; r < n; r++) {
    while (l <= r && windowInvalid()) l++;
}`,
      flowOverview: 'Compare how growth rates diverge sharply at n = 10⁴.',
      flowSteps: [
        { step: 1, title: 'O(1) Constant', state: '1 op', input: 'n = 10⁴', output: '1 step', detail: 'Array index access, bitwise mask, hash table lookup.', complexity: 'O(1)', intensity: 12 },
        { step: 2, title: 'O(log n) Halving', state: '14 ops', input: 'n = 10⁴', output: '≈14 steps', detail: 'Binary search or repeated i *= 2 loops.', complexity: 'O(log n)', intensity: 28 },
        { step: 3, title: 'O(n) Single Pass', state: '10⁴ ops', input: 'n = 10⁴', output: '10,000 steps', detail: 'Single loop, prefix sum, one-way two pointers.', complexity: 'O(n)', intensity: 52 },
        { step: 4, title: 'O(n log n) Divide', state: '1.4×10⁵ ops', input: 'n = 10⁴', output: '≈140,000 steps', detail: 'Merge sort, heap ops, harmonic nested loops.', complexity: 'O(n log n)', intensity: 76 },
        { step: 5, title: 'O(n²) Pairs', state: '10⁸ ops', input: 'n = 10⁴', output: '100M steps (borderline TLE)', detail: 'All-pairs nested loops without pruning.', complexity: 'O(n²)', intensity: 100 },
      ],
      relatedQuestionIds: ['loop-complexity-analysis', 'count-primes', 'pow-x-n'],
    },
    {
      slug: 'recursion-complexity',
      title: 'Recursion Time & Stack Space',
      subtitle: 'Factorial vs Fibonacci · Time vs Call Stack',
      summary:
        'Total time equals the total nodes in the recursion tree; space equals ONLY the maximum depth of the call stack!',
      intuition:
        'A computer executes one branch of a recursion tree at a time. When `fib(n-1)` finishes and returns its number, all its RAM stack frames are freed immediately before `fib(n-2)` even begins. That is why naive `fib(n)` takes O(2ⁿ) time yet only O(n) stack space!',
      whenToUse: [
        'Linear recursion (`fact(n)`): 1 call per frame → T(n) = T(n-1) + 1 → Time O(n), Stack O(n).',
        'Branching recursion (`fib(n)`): 2 calls per frame → Time O(2ⁿ) (tighter Θ(φⁿ)), Stack O(n).',
        'Balanced divide-and-conquer (`mergeSort`): Time O(n log n), Stack O(log n).',
      ],
      keyInvariants: [
        'Time complexity ≈ (Number of nodes in recursion tree) × (Work per node).',
        'Space complexity ≈ (Maximum height / depth of recursion tree) × (Local space per frame).',
        'Follow 5 simple steps: Base case → Small examples → Link big to small → Spot pattern → Write code.',
      ],
      pitfalls: [
        'Thinking 2ⁿ total calls means 2ⁿ memory — dead branches are freed!',
        'Forgetting to add the cost of local vector copies passed by value inside recursive calls (pass by reference `&`!).',
      ],
      timeComplexity: 'O(n) linear / O(2ⁿ) branching',
      spaceComplexity: 'O(max tree depth)',
      templateTitle: 'Factorial vs Fibonacci in C++',
      templateCpp: `// Linear recursion: T(n) = T(n-1) + O(1) -> Time O(n), Stack O(n)
long long fact(int n) {
    if (n <= 1) return 1;
    return n * fact(n - 1);
}

// Branching recursion: Time O(2^n) [tighter Theta(phi^n)], Stack O(n)!
int fibRec(int n) {
    if (n <= 1) return n;
    return fibRec(n - 1) + fibRec(n - 2);
}

// Iterative Fibonacci: Time O(n), Space O(1)
int fibIter(int n) {
    if (n <= 1) return n;
    int a = 0, b = 1;
    for (int i = 2; i <= n; i++) {
        int c = a + b;
        a = b;
        b = c;
    }
    return b;
}`,
      flowOverview: 'Analyze any recursive function in 3 calm checks.',
      flowSteps: [
        { step: 1, title: 'Draw the Call Tree', state: 'root → leaves', input: 'n = 4', output: 'nodes & height', detail: 'Spot whether branches overlap (amber repeated subproblems = DP opportunity!).', complexity: 'Visualize', intensity: 42 },
        { step: 2, title: 'Multiply Nodes × Work', state: 'Time Complexity', input: 'tree size', output: 'O(2ⁿ) / O(n log n)', detail: 'Total operations summed across every node created over time.', complexity: 'Time', intensity: 92 },
        { step: 3, title: 'Measure Max Depth', state: 'Space Complexity', input: 'longest path', output: 'O(n) / O(log n)', detail: 'Peak number of simultaneously active stack frames in RAM.', complexity: 'Space', intensity: 58 },
      ],
      relatedQuestionIds: ['fibonacci-number', 'pow-x-n'],
    },
    {
      slug: 'amortized-analysis',
      title: 'Amortized Analysis',
      subtitle: 'Rare Expensive Ops Spread Over a Sequence',
      summary:
        'Average cost per operation over a worst-case sequence — NO probability assumptions required. Classic proof: std::vector doubling.',
      intuition:
        'Amortized analysis does NOT make a resize cheap. A single push_back() resize still costs O(n). Instead, doubling makes resizes exponentially rare (only O(log n) of them across n inserts), and their total copy sum is 1 + 2 + 4 + … + n < 2n = O(n), so cost per insert is O(1).',
      whenToUse: [
        'Dynamic array (std::vector) push_back with geometric capacity doubling.',
        'Queue implemented with two stacks (each item transfers stack1 → stack2 at most once).',
        'Binary counter increments (bit k flips once every 2^k steps).',
        'Hash table resizing and DSU (Union-Find) with path compression + union by rank: O(α(n)).',
      ],
      keyInvariants: [
        'One resize costs O(n), number of resizes is O(log n), total copy work is O(n), amortized cost per push_back is O(1).',
        'Growing by a constant (+c) instead of multiplying (×2) turns total copying into O(n²) → O(n) amortized!',
        'Average-case depends on input probability; Amortized holds for ANY worst-case sequence.',
      ],
      pitfalls: [
        'Saying "O(n) turns into O(log n) turns into O(1)" — keep the 4 distinct quantities separate!',
        'Confusing hash table expected lookup O(1) with amortized resizing O(1) and worst-case O(n).',
      ],
      timeComplexity: 'O(1) amortized (DSU: O(α(n)))',
      spaceComplexity: 'O(n) worst-case backing buffer',
      templateTitle: 'Doubling Vector Cost Proof & 2-Stack Queue',
      templateCpp: `// Dynamic Array Doubling (Geometric Growth):
// Capacities: 1 -> 2 -> 4 -> 8 -> ... -> 2^k (<= n)
// Total copies: 1 + 2 + 4 + ... + 2^k = 2^(k+1) - 1 < 2n
// Normal inserts: n
// Total work: T(n) < n + 2n = 3n = O(n)
// Amortized cost per push_back: T(n) / n = O(1)

// Queue using Two Stacks (each element pushed/popped at most twice):
struct MyQueue {
    stack<int> in, out;
    void push(int x) { in.push(x); }
    int pop() {
        if (out.empty()) {
            while (!in.empty()) { out.push(in.top()); in.pop(); }
        }
        int val = out.top(); out.pop();
        return val;
    }
};`,
      flowOverview: 'Watch how geometric doubling accumulates cheap inserts and absorbs rare copy spikes.',
      flowSteps: [
        { step: 1, title: 'Normal Insert (free slot)', state: 'O(1)', input: 'push_back(x)', output: 'Cost = 1', detail: 'Most insertions write directly into the next open cell in O(1) time.', complexity: 'O(1)', intensity: 18 },
        { step: 2, title: 'Resize Spike (full cap)', state: 'Double cap', input: 'size == cap', output: 'Copy all elements', detail: 'Allocate 2× buffer and copy existing elements — ONE single insert costs O(n).', complexity: 'O(n) spike', intensity: 98 },
        { step: 3, title: 'Count Resize Events', state: '1,2,4,8…n', input: 'n insertions', output: 'O(log n) resizes', detail: 'Because capacity multiplies by 2, resize spikes become twice as rare each time.', complexity: 'O(log n) count', intensity: 40 },
        { step: 4, title: 'Geometric Series Sum', state: '1+2+4+…+2ᵏ', input: 'All copy spikes', output: '< 2n copies', detail: 'Total work across n inserts = n (writes) + <2n (copies) < 3n = O(n).', complexity: 'O(n) total', intensity: 65 },
        { step: 5, title: 'Divide by n Ops', state: 'T(n) / n', input: '3n / n', output: 'O(1) amortized', detail: 'Amortized cost per operation is strictly bounded by a constant for every sequence.', complexity: 'O(1) amortized', intensity: 22 },
      ],
      relatedQuestionIds: ['dynamic-array-amortized', 'find-median-data-stream'],
    },
    {
      slug: 'master-theorem',
      title: 'Master Theorem & Recurrences',
      subtitle: 'Substitution Unrolling · T(n) = aT(n/b) + f(n)',
      summary:
        'Unroll decreasing recurrences by substitution and solve divide-and-conquer recurrences cleanly with the Master Theorem.',
      intuition:
        'Every recursion tree balances two forces: branching at the leaves (n^(log_b a)) and combining work at the root (f(n)). Whichever side dominates wins; when they tie, multiply by tree height log n!',
      whenToUse: [
        'Merge Sort / Reverse Pairs: T(n) = 2T(n/2) + O(n) → tie (Case 2) → O(n log n).',
        'Binary Search: T(n) = T(n/2) + O(1) → tie (Case 2) → O(log n).',
        'Karatsuba: T(n) = 3T(n/2) + O(n) → leaves win (Case 1) → O(n^1.585).',
      ],
      keyInvariants: [
        'Compute c_crit = log_b(a) and compare f(n) against n^(c_crit).',
        'Case 1 (Leaves dominate): f(n) = O(n^(c_crit - ε)) ⇒ T(n) = Θ(n^(c_crit)).',
        'Case 2 (Balanced tie): f(n) = Θ(n^(c_crit)) ⇒ T(n) = Θ(n^(c_crit) log n).',
        'Case 3 (Root dominates): f(n) = Ω(n^(c_crit + ε)) + regularity ⇒ T(n) = Θ(f(n)).',
      ],
      pitfalls: [
        'Forgetting the ε gap required for Case 1 and Case 3 (e.g. f(n) = n log n vs n uses extended Case 2: n log² n!).',
        'Applying Master Theorem to subtractive recurrences like T(n) = T(n-1) + T(n-2) — use substitution or recursion tree!',
      ],
      timeComplexity: 'Θ(n^log_b a) / Θ(n^log_b a log n) / Θ(f(n))',
      spaceComplexity: 'Recursion depth O(log_b n)',
      templateTitle: 'Master Theorem Quick Examples',
      templateCpp: `// T(n) = a * T(n/b) + f(n),   compare f(n) with n^(log_b(a))

// Binary Search: T(n) = 1*T(n/2) + O(1)
//   log_2(1) = 0 -> n^0 = 1 == f(n)  [Case 2] -> O(log n)

// Merge Sort:    T(n) = 2*T(n/2) + O(n)
//   log_2(2) = 1 -> n^1 = n == f(n)  [Case 2] -> O(n log n)

// Tree DFS:      T(n) = 2*T(n/2) + O(1)
//   log_2(2) = 1 -> n^1 > 1          [Case 1] -> O(n)`,
      flowOverview: 'Resolve divide-and-conquer recurrences in three crisp checks.',
      flowSteps: [
        { step: 1, title: 'Extract a, b, f(n)', state: 'a≥1, b>1', input: 'T(n) = 2T(n/2) + n', output: 'a=2, b=2, f(n)=n', detail: 'a is subproblem count, b is shrink factor, f(n) is split/merge cost per call.', complexity: 'Setup', intensity: 25 },
        { step: 2, title: 'Compute Leaf Work', state: 'n^(log_b a)', input: 'log_2(2) = 1', output: 'n¹ = n', detail: 'Total leaf nodes across the recursion tree scale as n^(log_b a).', complexity: 'Leaves', intensity: 58 },
        { step: 3, title: 'Compare With Root', state: 'f(n) vs n^(c)', input: 'n vs n', output: 'Case 2 (Balanced)', detail: 'Every level does equal work, so multiply level work by tree height log n.', complexity: 'Compare', intensity: 88 },
        { step: 4, title: 'State Tight Bound', state: 'Θ(n log n)', input: 'Case 2 formula', output: 'T(n) = Θ(n log n)', detail: 'Confirm space separately using max recursion depth O(log n) + aux buffers.', complexity: 'Result', intensity: 72 },
      ],
      relatedQuestionIds: ['big-o-basics', 'reverse-pairs', 'median-two-sorted-arrays'],
    },
    {
      slug: 'bit-manipulation',
      title: 'Bit Manipulation Basics',
      subtitle: 'O(1) Space Tricks: XOR, Set Bits & Masks',
      summary:
        'Essential bitwise primitives for competitive programming and interviews: check/toggle bits, clear lowest set bit (Brian Kernighan), and XOR cancellation.',
      intuition:
        'Every integer is a compact boolean array of 32 or 64 bits. Operations run directly inside CPU registers in O(1), letting you cancel pairs with XOR (`a ^ a = 0`) and jump straight from one set bit to the next with `n & (n - 1)`.',
      whenToUse: [
        'Finding a single unique number when all others appear twice (XOR).',
        'Counting set bits in O(popcount) instead of O(32) via Brian Kernighan’s trick.',
        'Testing powers of two: n > 0 && (n & (n - 1)) == 0.',
        'Representing subsets of size ≤ 20 as bitmasks.',
      ],
      keyInvariants: [
        'a ^ a = 0 and a ^ 0 = a (order does not matter when XORing).',
        'n & (n - 1) strips the rightmost 1-bit.',
        'n & -n isolates the rightmost 1-bit (used inside Fenwick Trees!).',
      ],
      pitfalls: [
        'Operator precedence trap: == binds tighter than & in C++! Always wrap `(n & 1) == 0`.',
        'Signed overflow when shifting `1 << 31` on 32-bit int; use `1LL << k` for 64-bit masks.',
        'Forgetting `n > 0` check in Power of Two (0 and negatives fail!).',
      ],
      timeComplexity: 'O(1) per bitwise op',
      spaceComplexity: 'O(1)',
      templateTitle: 'Core Bitwise Cheat Sheet (C++)',
      templateCpp: `// Check k-th bit:          (n >> k) & 1
// Set k-th bit:            n | (1LL << k)
// Clear k-th bit:          n & ~(1LL << k)
// Toggle k-th bit:         n ^ (1LL << k)
// Clear lowest set bit:    n = n & (n - 1)
// Isolate lowest set bit:  n & (-n)
// Power of two check:      n > 0 && (n & (n - 1)) == 0`,
      flowOverview: 'Watch Brian Kernighan’s trick clear only the set bits of n = 13 (1101₂).',
      flowSteps: [
        { step: 1, title: 'Start n = 13 (1101₂)', state: 'count = 0', input: 'n = 1101₂', output: 'n-1 = 1100₂', detail: 'Subtracting 1 flips the rightmost 1-bit and all trailing 0s.', complexity: 'Iter 1', intensity: 90 },
        { step: 2, title: 'Apply n & (n-1)', state: 'count = 1', input: '1101 & 1100', output: 'n = 1100₂', detail: 'Rightmost set bit cleared in a single CPU instruction.', complexity: 'Iter 2', intensity: 64 },
        { step: 3, title: 'Apply n & (n-1)', state: 'count = 2', input: '1100 & 1011', output: 'n = 1000₂', detail: 'Zero-bit gap jumped cleanly — zero wasted checks!', complexity: 'Iter 3', intensity: 38 },
        { step: 4, title: 'Final n becomes 0', state: 'count = 3', input: '1000 & 0111', output: 'n = 0000₂', detail: 'Loop stops immediately. Total steps = number of 1-bits = 3.', complexity: 'Done', intensity: 14 },
      ],
      relatedQuestionIds: ['count-set-bits', 'power-of-two', 'single-number'],
    },
  ],
  questions: [
    // ---- THEORY (3) ----
    {
      id: 'big-o-basics',
      title: 'Big-O & Counting Steps vs Timing Seconds',
      difficulty: 'Theory',
      pattern: 'Big-O, Ω, Θ Bounds',
      logicSlug: 'asymptotic-notations',
      defaultSolved: true,
      summary: 'Learn the difference between O, Ω, Θ and why we count steps instead of seconds.',
      problemStatement:
        'Given T(n) = 4n² + 12n + 50, find its Big-O, Big-Ω, and Big-Θ bounds. Also explain why counting steps on paper beats timing seconds on a laptop.',
      hints: [
        'Drop constants (4, 12, 50) and smaller terms (12n, 50).',
        'When the ceiling and floor match the same term f(n), write Θ(f(n)).',
        'Seconds change across laptops and CPUs; step growth does not.',
      ],
      approaches: [
        { name: 'Simplify Growth Terms', tag: 'Theory', time: 'Θ(n²)', space: 'Depends on extra memory', explanation: '4n² grows fastest for large n, so T(n) = O(n²), Ω(n²), and Θ(n²).' },
        { name: 'Time-Space Tradeoff (Two Sum)', tag: 'Optimal', time: 'O(n)', space: 'O(n)', explanation: 'Brute force uses O(n²) time and O(1) space. unordered_map invests O(n) memory to cut runtime to O(n).' },
      ],
      keyTakeaway: 'Always state both time and auxiliary space complexity (including recursion stack).',
      timeComplexity: 'Θ(n²)',
      spaceComplexity: 'O(1) vs O(n)',
      codeCpp: `// Common Big-O growth ordering:
// O(1) < O(log n) < O(sqrt(n)) < O(n) < O(n log n) < O(n^2) < O(2^n) < O(n!)`,
    },
    {
      id: 'loop-complexity-analysis',
      title: 'Analyze Tricky Nested Loops',
      difficulty: 'Theory',
      pattern: 'Complexity Patterns',
      logicSlug: 'complexity-patterns',
      defaultSolved: true,
      summary: 'Find exact time when inner loops double, follow harmonic steps, or move a pointer one way only.',
      problemStatement:
        'Determine the time complexity of: (a) for (i=1; i<=n; i*=2), (b) for (i=1; i<=n; i++) for (j=i; j<=n; j+=i), and (c) a sliding window while-loop inside a for-loop.',
      hints: [
        'For (a), solve 2^k = n for k.',
        'For (b), sum n/1 + n/2 + n/3 + … + n/n = n · H_n.',
        'For (c), ask how many total times the left pointer can increment over the entire run.',
      ],
      approaches: [
        { name: 'Count Total Inner Operations', tag: 'Optimal', time: 'O(log n) / O(n log n) / O(n)', space: 'O(1)', explanation: '(a) 2^k=n → O(log n). (b) Harmonic series H_n ≈ ln n → O(n log n). (c) Left pointer moves ≤ n times total → O(n).' },
      ],
      keyTakeaway: 'Never blindly say "nested loop = O(n²)" — always count total iterations!',
      timeComplexity: 'O(log n), O(n log n), O(n)',
      spaceComplexity: 'O(1)',
      codeCpp: `// (a) O(log n)
for (int i = 1; i <= n; i *= 2) work();

// (b) O(n log n) — Harmonic sum
for (int i = 1; i <= n; i++)
    for (int j = i; j <= n; j += i) work();`,
    },
    {
      id: 'dynamic-array-amortized',
      title: 'Dynamic Array push_back() Proof',
      difficulty: 'Theory',
      pattern: 'Amortized Analysis',
      logicSlug: 'amortized-analysis',
      defaultSolved: true,
      summary: 'Prove mathematically why geometric doubling gives O(1) amortized append while +1 constant growth gives O(n).',
      problemStatement:
        'Start with an empty std::vector of capacity 1. When full, double its capacity and copy all elements. Prove the amortized cost of push_back() over n insertions, and contrast it with increasing capacity by +1 each time.',
      hints: [
        'Resizes happen at capacities 1, 2, 4, 8, …, 2^k where 2^k ≤ n.',
        'Sum the geometric series: 1 + 2 + 4 + … + 2^k = 2^(k+1) − 1 < 2n.',
        'Divide total work (n writes + <2n copies) by n operations.',
      ],
      approaches: [
        { name: 'Geometric Growth (×2)', tag: 'Optimal', time: 'O(1) amortized', space: 'O(n)', explanation: 'Total work < n + 2n = 3n over n ops → T(n)/n = O(1) amortized, despite O(n) single resize spikes.' },
        { name: 'Constant Growth (+1)', tag: 'Brute', time: 'O(n) amortized', space: 'O(n)', explanation: 'Copy sum = 1 + 2 + … + (n−1) = n(n−1)/2 = O(n²) → O(n) amortized per insert!' },
      ],
      keyTakeaway: 'Doubling ensures O(log n) resizes, <2n total copies, and O(1) amortized cost.',
      timeComplexity: 'O(1) amortized',
      spaceComplexity: 'O(n)',
      codeCpp: `// Doubling proof summary:
// One resize cost          -> O(n)
// Number of resizes        -> O(log n)
// Total resize copy work   -> O(n)
// Amortized cost / insert  -> O(1)`,
    },

    // ---- EASY (3) ----
    {
      id: 'count-set-bits',
      title: 'Number of 1 Bits',
      lcNumber: 191,
      gfgUrl: 'https://www.geeksforgeeks.org/problems/set-bits0143/1',
      leetcodeUrl: 'https://leetcode.com/problems/number-of-1-bits/',
      difficulty: 'Easy',
      pattern: 'Bit Manipulation',
      logicSlug: 'bit-manipulation',
      summary: 'Count the Hamming weight (number of 1-bits) of an unsigned integer using Brian Kernighan’s trick.',
      problemStatement: 'Write a function that takes a positive integer n and returns the number of set bits (1s) it has in its binary representation.',
      exampleInput: 'n = 11 (1011₂)',
      exampleOutput: '3',
      constraints: ['1 ≤ n ≤ 2³¹ − 1'],
      hints: [
        'Brute force shifts through all 32 bits checking (n & 1).',
        'Can you jump straight to the next set bit instead of scanning zeroes?',
        'Compute n = n & (n - 1) and increment count until n == 0.',
      ],
      approaches: [
        { name: 'Shift all 32 bits', tag: 'Brute', time: 'O(log n)', space: 'O(1)', explanation: 'Inspect the LSB with n & 1 and shift right until n is zero.' },
        { name: 'Brian Kernighan Trick', tag: 'Optimal', time: 'O(popcount)', space: 'O(1)', explanation: 'Each iteration clears the lowest set bit with n &= (n - 1), looping only as many times as there are 1s.' },
      ],
      keyTakeaway: '`n & (n - 1)` always clears the rightmost set bit.',
      timeComplexity: 'O(k) set bits',
      spaceComplexity: 'O(1)',
      codeCpp: `int hammingWeight(uint32_t n) {
    int count = 0;
    while (n != 0) {
        n &= (n - 1);
        count++;
    }
    return count;
}`,
    },
    {
      id: 'power-of-two',
      title: 'Power of Two',
      lcNumber: 231,
      gfgUrl: 'https://www.geeksforgeeks.org/problems/power-of-2-1587115620/1',
      leetcodeUrl: 'https://leetcode.com/problems/power-of-two/',
      difficulty: 'Easy',
      pattern: 'Bit Manipulation',
      logicSlug: 'bit-manipulation',
      summary: 'Determine in O(1) whether an integer n is a power of two.',
      problemStatement: 'Given an integer n, return true if it is a power of two (n == 2^x for some integer x ≥ 0), otherwise return false.',
      exampleInput: 'n = 16',
      exampleOutput: 'true',
      constraints: ['-2³¹ ≤ n ≤ 2³¹ − 1'],
      hints: [
        'How many 1-bits does any power of two have in binary?',
        'If n has exactly one 1-bit, what does n & (n - 1) equal?',
        'Don’t forget edge cases: n = 0 and negative numbers!',
      ],
      approaches: [
        { name: 'Repeated Division by 2', tag: 'Brute', time: 'O(log n)', space: 'O(1)', explanation: 'While n is even and > 1, divide by 2; check if n == 1.' },
        { name: 'Single Set-Bit Test', tag: 'Optimal', time: 'O(1)', space: 'O(1)', explanation: 'Powers of 2 have exactly one set bit, so n > 0 && (n & (n - 1)) == 0.' },
      ],
      keyTakeaway: 'Always guard bitwise checks against `n <= 0`.',
      timeComplexity: 'O(1)',
      spaceComplexity: 'O(1)',
      codeCpp: `bool isPowerOfTwo(int n) {
    return n > 0 && (n & (n - 1)) == 0;
}`,
    },
    {
      id: 'single-number',
      title: 'Single Number',
      lcNumber: 136,
      gfgUrl: 'https://www.geeksforgeeks.org/problems/unique-number-i1848/1',
      leetcodeUrl: 'https://leetcode.com/problems/single-number/',
      difficulty: 'Easy',
      pattern: 'Bit Manipulation',
      logicSlug: 'bit-manipulation',
      summary: 'Find the sole non-duplicated integer in linear time and constant space using XOR cancellation.',
      problemStatement: 'Given a non-empty array of integers where every element appears twice except for one, find that single element in O(n) time and O(1) extra space.',
      exampleInput: 'nums = [4, 1, 2, 1, 2]',
      exampleOutput: '4',
      constraints: ['1 ≤ nums.length ≤ 3 × 10⁴'],
      hints: [
        'HashMap works in O(n) time but fails the O(1) space requirement.',
        'Remember: x ^ x = 0 and x ^ 0 = x.',
        'XOR all elements together — every pair cancels out!',
      ],
      approaches: [
        { name: 'Frequency HashMap', tag: 'Brute', time: 'O(n)', space: 'O(n)', explanation: 'Count each element and return the one with count 1.' },
        { name: 'XOR Accumulator', tag: 'Optimal', time: 'O(n)', space: 'O(1)', explanation: 'Because XOR order does not matter, every matching pair cancels to 0 and leaves the single number.' },
      ],
      keyTakeaway: 'Pairs cancel each other to 0 with XOR — only the unique number stays.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      codeCpp: `int singleNumber(vector<int>& nums) {
    int ans = 0;
    for (int x : nums) ans ^= x;
    return ans;
}`,
    },

    // ---- MEDIUM (3) ----
    {
      id: 'fibonacci-number',
      title: 'Fibonacci Number (Recursion vs DP)',
      lcNumber: 509,
      gfgUrl: 'https://www.geeksforgeeks.org/problems/nth-fibonacci-number1334/1',
      leetcodeUrl: 'https://leetcode.com/problems/fibonacci-number/',
      difficulty: 'Medium',
      pattern: 'Recursion Time & Stack',
      logicSlug: 'recursion-complexity',
      summary: 'Contrast naive O(2ⁿ) recursion (O(n) stack!) against O(n) time / O(1) space iteration clearly.',
      problemStatement: 'Compute F(n) where F(0)=0, F(1)=1, and F(n)=F(n-1)+F(n-2). Analyze both recursive and iterative time and space complexities.',
      exampleInput: 'n = 6',
      exampleOutput: '8',
      constraints: ['0 ≤ n ≤ 30'],
      hints: [
        'Naive recursion recomputes F(2) and F(3) exponentially many times → O(2ⁿ) time (tighter Θ(φⁿ)).',
        'Even though naive recursion makes ~2ⁿ calls, max call-stack depth is ONLY n → O(n) space!',
        'Track just the last 2 variables (a, b) to compress time to O(n) and space to O(1).',
      ],
      approaches: [
        { name: 'Naive Recursion', tag: 'Brute', time: 'O(2ⁿ) / Θ(φⁿ)', space: 'O(n) stack', explanation: 'Massive repeated subproblems inflate runtime, while stack frames are freed after each branch.' },
        { name: 'Iterative Rolling Variables', tag: 'Optimal', time: 'O(n)', space: 'O(1)', explanation: 'Compute F(2)..F(n) forward storing only the previous two values.' },
      ],
      keyTakeaway: 'Memory of recursion depends on tree HEIGHT, not total number of calls!',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      codeCpp: `int fib(int n) {
    if (n <= 1) return n;
    int a = 0, b = 1;
    for (int i = 2; i <= n; i++) {
        int c = a + b;
        a = b;
        b = c;
    }
    return b;
}`,
    },
    {
      id: 'pow-x-n',
      title: 'Pow(x, n) — Binary Exponentiation',
      lcNumber: 50,
      gfgUrl: 'https://www.geeksforgeeks.org/problems/power-of-numbers-1587115620/1',
      leetcodeUrl: 'https://leetcode.com/problems/powx-n/',
      difficulty: 'Medium',
      pattern: 'Complexity Patterns',
      logicSlug: 'complexity-patterns',
      summary: 'Shrink an O(n) multiplication loop straight down to O(log n) by squaring the base and halving the exponent.',
      problemStatement: 'Implement myPow(x, n), which calculates x raised to the power n (xⁿ), where n can be negative including INT_MIN.',
      exampleInput: 'x = 2.0, n = 10',
      exampleOutput: '1024.0',
      constraints: ['-2³¹ ≤ n ≤ 2³¹ − 1'],
      hints: [
        'Cast n to `long long` BEFORE negating it — `-INT_MIN` overflows 32-bit int!',
        'x¹⁰ = (x²)⁵. Whenever exponent bit is odd, multiply ans by current base.',
        'Square x and halve exp each step: only log₂(n) steps even when n = 2³¹!',
      ],
      approaches: [
        { name: 'Multiply n times', tag: 'Brute', time: 'O(n)', space: 'O(1)', explanation: 'TLE instantly when n = 2×10⁹!' },
        { name: 'Binary Exponentiation', tag: 'Optimal', time: 'O(log n)', space: 'O(1)', explanation: 'Halve exponent every step via bit shift `exp >>= 1`.' },
      ],
      keyTakeaway: 'Halving the exponent turns 2 billion operations into just 31 iterations!',
      timeComplexity: 'O(log n)',
      spaceComplexity: 'O(1)',
      codeCpp: `double myPow(double x, int n) {
    long long exp = n;
    if (exp < 0) {
        x = 1.0 / x;
        exp = -exp; // safe because exp is long long
    }
    double ans = 1.0;
    while (exp > 0) {
        if (exp & 1) ans *= x;
        x *= x;
        exp >>= 1;
    }
    return ans;
}`,
    },
    {
      id: 'count-primes',
      title: 'Count Primes (Sieve of Eratosthenes)',
      lcNumber: 204,
      gfgUrl: 'https://www.geeksforgeeks.org/problems/sieve-of-eratosthenes0524/1',
      leetcodeUrl: 'https://leetcode.com/problems/count-primes/',
      difficulty: 'Medium',
      pattern: 'Complexity Patterns',
      logicSlug: 'complexity-patterns',
      summary: 'A classic proof that nested loops aren’t always O(n²) — Sieve runs in O(n log log n)!',
      problemStatement: 'Given an integer n, return the number of prime numbers strictly less than n.',
      exampleInput: 'n = 10',
      exampleOutput: '4 (primes: 2, 3, 5, 7)',
      constraints: ['0 ≤ n ≤ 5 × 10⁶'],
      hints: [
        'Start marking multiples of prime i from `i * i` (smaller multiples were already crossed out!).',
        'Outer loop only needs to run while `i * i < n`.',
        'Sum of 1/p over primes p ≤ n grows as log(log n) → total time O(n log log n)!',
      ],
      approaches: [
        { name: 'Trial Division per Number', tag: 'Brute', time: 'O(n√n)', space: 'O(1)', explanation: 'Too slow for n = 5×10⁶.' },
        { name: 'Sieve of Eratosthenes', tag: 'Optimal', time: 'O(n log log n)', space: 'O(n)', explanation: 'Cross out composite multiples of each discovered prime.' },
      ],
      keyTakeaway: 'Sieve proves nested loops can run near-linearly when the inner step grows with primes.',
      timeComplexity: 'O(n log log n)',
      spaceComplexity: 'O(n)',
      codeCpp: `int countPrimes(int n) {
    if (n <= 2) return 0;
    vector<bool> isPrime(n, true);
    isPrime[0] = isPrime[1] = false;
    for (int i = 2; (long long)i * i < n; i++) {
        if (isPrime[i]) {
            for (int j = i * i; j < n; j += i)
                isPrime[j] = false;
        }
    }
    int cnt = 0;
    for (bool p : isPrime) if (p) cnt++;
    return cnt;
}`,
    },

    // ---- HARD (3) ----
    {
      id: 'median-two-sorted-arrays',
      title: 'Median of Two Sorted Arrays',
      lcNumber: 4,
      gfgUrl: 'https://www.geeksforgeeks.org/problems/median-of-2-sorted-arrays-of-different-sizes/1',
      leetcodeUrl: 'https://leetcode.com/problems/median-of-two-sorted-arrays/',
      difficulty: 'Hard',
      pattern: 'Master Theorem',
      logicSlug: 'master-theorem',
      summary: 'Meet the strict O(log min(m, n)) bound by binary-searching the cut position on the shorter array.',
      problemStatement: 'Given two sorted arrays nums1 and nums2 of size m and n, return the median of the two sorted arrays. The overall runtime MUST be O(log(m + n)).',
      exampleInput: 'nums1 = [1, 3], nums2 = [2]',
      exampleOutput: '2.0',
      constraints: ['0 ≤ m, n ≤ 1000', 'm + n ≥ 1'],
      hints: [
        'Always binary search on the SMALLER array so complexity is O(log min(m, n)).',
        'Choose partition `i` in nums1; then `j = (m + n + 1) / 2 - i` is fixed automatically!',
        'Valid cut holds when `maxLeft1 <= minRight2 && maxLeft2 <= minRight1`.',
      ],
      approaches: [
        { name: 'Merge Both Arrays', tag: 'Brute', time: 'O(m + n)', space: 'O(m + n)', explanation: 'Simple two-pointer merge, but violates the logarithmic requirement.' },
        { name: 'Binary Search Partition', tag: 'Optimal', time: 'O(log min(m, n))', space: 'O(1)', explanation: 'Halve possible left-half sizes on the smaller array until both cross-boundaries hold.' },
      ],
      keyTakeaway: 'When a problem demands O(log(m+n)), binary search the answer/partition — never merge!',
      timeComplexity: 'O(log min(m, n))',
      spaceComplexity: 'O(1)',
      codeCpp: `double findMedianSortedArrays(vector<int>& a, vector<int>& b) {
    if (a.size() > b.size()) return findMedianSortedArrays(b, a);
    int m = a.size(), n = b.size();
    int lo = 0, hi = m, half = (m + n + 1) / 2;
    while (lo <= hi) {
        int i = lo + (hi - lo) / 2;
        int j = half - i;
        int aL = (i == 0) ? INT_MIN : a[i - 1];
        int aR = (i == m) ? INT_MAX : a[i];
        int bL = (j == 0) ? INT_MIN : b[j - 1];
        int bR = (j == n) ? INT_MAX : b[j];
        if (aL <= bR && bL <= aR) {
            if ((m + n) % 2 == 1) return max(aL, bL);
            return (max(aL, bL) + min(aR, bR)) / 2.0;
        } else if (aL > bR) {
            hi = i - 1;
        } else {
            lo = i + 1;
        }
    }
    return 0.0;
}`,
    },
    {
      id: 'find-median-data-stream',
      title: 'Find Median from Data Stream',
      lcNumber: 295,
      gfgUrl: 'https://www.geeksforgeeks.org/problems/find-median-in-a-stream-1587115620/1',
      leetcodeUrl: 'https://leetcode.com/problems/find-median-from-data-stream/',
      difficulty: 'Hard',
      pattern: 'Amortized Analysis',
      logicSlug: 'amortized-analysis',
      summary: 'Balance a max-heap (left half) and min-heap (right half) for O(log n) inserts and O(1) median queries.',
      problemStatement: 'Design MedianFinder supporting addNum(num) and findMedian() efficiently across up to 5×10⁴ streaming calls.',
      exampleInput: 'addNum(1), addNum(2), findMedian(), addNum(3), findMedian()',
      exampleOutput: '1.5, then 2.0',
      constraints: ['Up to 5 × 10⁴ calls'],
      hints: [
        'Re-sorting on every insert costs O(n² log n) total — way too slow!',
        'Keep smaller half in a MAX-heap `lo` and larger half in a MIN-heap `hi`.',
        'Maintain size invariant: `lo.size() == hi.size()` or `lo.size() == hi.size() + 1`.',
      ],
      approaches: [
        { name: 'Sort on Query', tag: 'Brute', time: 'O(n log n) query', space: 'O(n)', explanation: 'Sorting whole array every time times out on streaming workloads.' },
        { name: 'Two Balanced Heaps', tag: 'Optimal', time: 'O(log n) add, O(1) med', space: 'O(n)', explanation: 'Max-heap top & min-heap top expose the exact middle elements instantly.' },
      ],
      keyTakeaway: 'Two opposite heaps split a live stream at the median with O(log n) updates.',
      timeComplexity: 'O(log n) add / O(1) median',
      spaceComplexity: 'O(n)',
      codeCpp: `class MedianFinder {
    priority_queue<int> lo; // max-heap (smaller half)
    priority_queue<int, vector<int>, greater<int>> hi; // min-heap
public:
    void addNum(int num) {
        lo.push(num);
        hi.push(lo.top());
        lo.pop();
        if (hi.size() > lo.size()) {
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
      id: 'reverse-pairs',
      title: 'Reverse Pairs (Divide & Conquer Count)',
      lcNumber: 493,
      gfgUrl: 'https://www.geeksforgeeks.org/problems/reverse-pairs/1',
      leetcodeUrl: 'https://leetcode.com/problems/reverse-pairs/',
      difficulty: 'Hard',
      pattern: 'Master Theorem',
      logicSlug: 'master-theorem',
      summary: 'Count pairs (i < j, nums[i] > 2·nums[j]) using Merge Sort recurrence T(n) = 2T(n/2) + O(n) → Θ(n log n).',
      problemStatement: 'Given an integer array nums, return the number of reverse pairs where 0 ≤ i < j < n and nums[i] > 2 * nums[j].',
      exampleInput: 'nums = [1, 3, 2, 3, 1]',
      exampleOutput: '2',
      constraints: ['1 ≤ nums.length ≤ 5 × 10⁴'],
      hints: [
        'Nested pairs takes O(n²) → ~2.5×10⁹ ops for n = 5×10⁴ (TLE!).',
        'During Merge Sort, BOTH halves [l..m] and [m+1..r] are already sorted!',
        'Count valid pairs across halves using a one-way two-pointer loop (O(n)!) BEFORE merging. Cast `2LL * a[j]` to prevent overflow.',
      ],
      approaches: [
        { name: 'All Pairs Loop', tag: 'Brute', time: 'O(n²)', space: 'O(1)', explanation: 'Simple double loop — guaranteed TLE at n = 5×10⁴.' },
        { name: 'Merge Sort + Cross Count', tag: 'Optimal', time: 'O(n log n)', space: 'O(n)', explanation: 'T(n) = 2T(n/2) + O(n) count + O(n) merge → Θ(n log n) via Master Theorem Case 2.' },
      ],
      keyTakeaway: 'Adding an O(n) one-way counting loop inside Merge Sort keeps total runtime at Θ(n log n)!',
      timeComplexity: 'O(n log n)',
      spaceComplexity: 'O(n)',
      codeCpp: `int mergeCount(vector<int>& a, int l, int r) {
    if (l >= r) return 0;
    int m = l + (r - l) / 2;
    int cnt = mergeCount(a, l, m) + mergeCount(a, m + 1, r);

    // O(n) one-way two-pointer count before merging
    int j = m + 1;
    for (int i = l; i <= m; i++) {
        while (j <= r && (long long)a[i] > 2LL * a[j]) j++;
        cnt += (j - (m + 1));
    }

    // Standard sorted merge
    vector<int> tmp;
    int i = l; j = m + 1;
    while (i <= m && j <= r)
        tmp.push_back(a[i] <= a[j] ? a[i++] : a[j++]);
    while (i <= m) tmp.push_back(a[i++]);
    while (j <= r) tmp.push_back(a[j++]);
    for (int k = 0; k < (int)tmp.size(); k++) a[l + k] = tmp[k];
    return cnt;
}

int reversePairs(vector<int>& nums) {
    return mergeCount(nums, 0, (int)nums.size() - 1);
}`,
    },
  ],
};
