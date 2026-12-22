import type { DsaTopic } from './types';

export const complexityTopic: DsaTopic = {
  slug: 'time-and-space-complexity',
  name: 'Time & Space Complexity',
  shortName: 'Complexity',
  phase: 1,
  phaseLabel: 'Phase 1 · Foundations',
  days: '3–4 Days',
  targetProblems: 16,
  order: 1,
  summary:
    'A complete beginner-to-advanced guide to measuring algorithm speed and memory: step counting, Big-O/Ω/Θ/o/ω, tricky loops, space & call stacks, recurrence solving, Master Theorem, amortized proofs, C++ STL traps, expected time, pseudo-polynomial cost, cache locality, and P vs NP.',
  heroTagline: 'Master how code scales — from counting simple loops to analyzing advanced algorithms.',
  workedExample: {
    title: 'Finding a Name in a Phone Book (O(n) vs O(log n))',
    analogy:
      'Imagine looking up "Rahul" in a 1,000-page sorted phone book. Reading page 1, 2, 3… takes up to 1,000 flips (O(n)). Opening the middle page and throwing away the half that cannot contain "Rahul" finds him in at most 10 flips (O(log₂ 1000))!',
    input: 'n = 1,000 sorted entries (search for "Rahul")',
    steps: [
      'Linear scan checks 1 entry per flip → worst case 1,000 steps = O(n).',
      'Binary search cuts remaining pages in half: 1000 → 500 → 250 → 125 → 63 → 32 → 16 → 8 → 4 → 2 → 1.',
      'Even if the book grows 1,000× bigger (n = 1,000,000), binary search needs only ~20 flips instead of 1,000,000!',
    ],
    output: 'Linear: 1,000 steps  vs  Binary Search: ~10 steps',
    whyItClicks:
      'Complexity measures how fast work grows as input gets huge — cutting the problem in half beats checking one by one by orders of magnitude.',
  },
  prerequisites: ['Basic C++ loops, functions & arrays', 'Basic logarithms (log₂ n) & powers'],
  coreIdeas: [
    'Count steps on paper instead of timing seconds on one computer',
    '3 Rules: worst case first, drop constants, keep only the biggest term (~10⁸ steps/sec)',
    'Know Big-O (≤), Big-Ω (≥), Big-Θ (=), plus strict little-o (<) and little-ω (>)',
    'Recognize log n, √n, harmonic n log n, prime sieve n log log n, and one-way O(n) loops',
    'Separate input space, extra memory, output space, and max recursion call-stack depth',
    'Solve recurrences via unrolling, recursion trees, Akra–Bazzi intuition, and Master Theorem',
    'Prove average sequence cost with aggregate, accounting (coins), and potential (Φ) methods',
    'Watch C++ STL costs, hash collisions, expected time, pseudo-polynomial DP, O(α(n)), and P vs NP',
  ],
  conceptMap: {
    overview:
      'Follow the numbered order 1 → 7. Start with simple step counting and finish with expert C++ STL and advanced complexity tools.',
    nodes: [
      {
        id: 'notations',
        step: 1,
        label: 'Bounds: O, Ω, Θ, o, ω',
        layer: 'Foundation',
        role: 'Start here: count steps before running, apply the 3 rules, and learn upper, lower, tight, and strict growth bounds.',
        tags: ['O / Ω / Θ', 'o / ω', '~10⁸/sec'],
        logicSlug: 'asymptotic-notations',
        x: 20,
        y: 25,
      },
      {
        id: 'loops',
        step: 2,
        label: 'Loop & Math Patterns',
        layer: 'Foundation',
        role: 'Analyze real C++ loops: two separate inputs (n×m), doubling (log n), √n divisors, harmonic sums, prime sieve, and one-way pointers.',
        tags: ['O(log n)', 'O(√n)', 'Sieve'],
        logicSlug: 'complexity-patterns',
        x: 50,
        y: 25,
      },
      {
        id: 'space',
        step: 3,
        label: 'Space Complexity',
        layer: 'Foundation',
        role: 'Separate input memory, extra containers, output size, and in-place rules — plus std::sort stack memory.',
        tags: ['Aux', 'In-Place', 'Output'],
        logicSlug: 'space-complexity',
        x: 80,
        y: 25,
      },
      {
        id: 'recursion',
        step: 4,
        label: 'Recursion Time & Stack',
        layer: 'Pattern',
        role: 'Contrast total call-tree nodes (time) against deepest active call chain (memory): fib(n) takes O(2ⁿ) time yet only O(n) stack.',
        tags: ['Tree', 'Call Stack', 'Θ(φⁿ)'],
        logicSlug: 'recursion-complexity',
        x: 20,
        y: 75,
      },
      {
        id: 'master',
        step: 5,
        label: 'Recurrences & Master',
        layer: 'Pattern',
        role: 'Solve T(n) using unrolling, recursion trees, Akra–Bazzi split intuition, and all 3 Master Theorem cases + gap case.',
        tags: ['Unroll', 'Master', 'Akra–Bazzi'],
        logicSlug: 'master-theorem',
        x: 50,
        y: 75,
      },
      {
        id: 'amortized',
        step: 6,
        label: 'Amortized Analysis',
        layer: 'Technique',
        role: 'Average rare expensive spikes over a sequence using Aggregate, Accounting (coin), and Potential (Φ) methods.',
        tags: ['Vector', '2-Stack Queue', 'Φ'],
        logicSlug: 'amortized-analysis',
        x: 80,
        y: 75,
      },
      {
        id: 'advanced',
        step: 7,
        label: 'STL & Advanced Topics',
        layer: 'Application',
        role: 'Master C++ container costs, silent traps, expected time, pseudo-polynomial O(n·W), O(α(n)), cache locality, and P vs NP.',
        tags: ['STL', 'Expected', 'P vs NP'],
        logicSlug: 'stl-and-advanced',
        x: 50,
        y: 90,
      },
    ],
    edges: [
      { from: 'notations', to: 'loops', label: 'apply to loops' },
      { from: 'loops', to: 'space', label: 'measure memory' },
      { from: 'space', to: 'recursion', label: 'stack memory' },
      { from: 'recursion', to: 'master', label: 'write T(n)' },
      { from: 'master', to: 'amortized', label: 'sequence avg' },
      { from: 'amortized', to: 'advanced', label: 'real-world C++' },
    ],
  },
  logics: [
    {
      slug: 'asymptotic-notations',
      title: 'Asymptotic Notations (O, Ω, Θ, o, ω)',
      subtitle: 'Count Steps · Upper, Lower, Exact & Strict Bounds',
      summary:
        'Big-O gives a ceiling (at most), Big-Ω gives a floor (at least), Big-Θ gives an exact match, and little-o / little-ω give strict bounds.',
      intuition:
        'When n becomes huge (like 10⁶), small constant multipliers vanish compared to the growth shape. Comparing growth shapes tells you which idea survives large inputs on every computer.',
      whenToUse: [
        'Use Big-O to check if your worst-case solution stays comfortably under ~10⁸ steps/sec.',
        'Use Big-Ω to describe a guaranteed minimum work (e.g., reading all n items is Ω(n)).',
        'Use Big-Θ when upper and lower limits match (e.g., Merge Sort is Θ(n log n) in every case).',
      ],
      keyInvariants: [
        'Drop constant multipliers: 3n + 100 → Θ(n), 500 → Θ(1).',
        'Keep only the fastest-growing term: n² + n log n + 50 → Θ(n²).',
        'Keep distinct variables separate: O(n + m) or O(V + E), never merge blindly into O(n).',
      ],
      pitfalls: [
        'Measuring stopwatch seconds instead of counting how steps grow with n.',
        'Confusing Big-O with "worst case" — Big-O is just an upper limit for whichever case you analyze.',
        'Writing O(n) for `s = s + ch` inside a loop (copying grows 1+2+…+n = O(n²); use `s += ch` instead!).',
      ],
      timeComplexity: 'O(1) → O(n!)',
      spaceComplexity: 'Framework',
      templateTitle: 'Input Size → Safe Time Limit (~10⁸ ops/sec in C++)',
      templateCpp: `// Typical C++ 1-second guide (~10^8 basic operations):
// n <= 12        -> O(n!)             (Permutations)
// n <= 20        -> O(2^n) / O(n*2^n) (Subsets / Bitmask DP)
// n <= 500       -> O(n^3)            (3 nested loops / Floyd-Warshall)
// n <= 5,000     -> O(n^2)            (All pairs / 2D DP)
// n <= 2*10^5    -> O(n log n)        (Sorting / Heap / Divide & Conquer)
// n <= 10^6      -> O(n)              (Two Pointers / Prefix / Hash)
// n <= 10^12     -> O(sqrt(n))        (Prime check / Divisors)
// n <= 10^18     -> O(log n) or O(1)  (Binary Search / Fast Pow / Formula)`,
      flowOverview: 'Follow this 4-step checklist to analyze any function accurately.',
      flowSteps: [
        { step: 1, title: 'Name All Inputs', state: 'n, m, V, E', input: 'Function parameters', output: 'Distinct size variables', detail: 'Keep different input sizes separate (like grid R×C or graph V+E).', complexity: 'Scope', intensity: 25 },
        { step: 2, title: 'Count Inner Work', state: 'Iterations × Body', input: 'Loops, STL calls, recursion', output: 'Raw operation count', detail: 'Never assume every line is O(1) — check hidden copies and container calls.', complexity: 'Sum', intensity: 58 },
        { step: 3, title: 'Keep Biggest Term', state: 'Drop constants', input: '4n² + 12n + 9', output: 'Θ(n²)', detail: 'Drop multipliers and smaller terms once n grows large.', complexity: 'Simplify', intensity: 82 },
        { step: 4, title: 'Check Memory & Stack', state: 'Aux + Call Stack', input: 'Containers & recursion depth', output: 'Space bound', detail: 'Include extra arrays, maps, and deepest active call chain.', complexity: 'Space', intensity: 96 },
      ],
      relatedQuestionIds: ['big-o-basics', 'sum-of-natural-numbers', 'two-sum-tradeoff'],
    },
    {
      slug: 'complexity-patterns',
      title: 'Loop & Code Pattern Analysis',
      subtitle: 'Log, √n, Harmonic, Sieve & One-Way Pointers',
      summary:
        'Read tricky loops accurately by checking how fast loop variables move and whether inner pointers reset backward.',
      intuition:
        'Do not multiply loop depth blindly! A nested loop where the inner pointer only walks forward is O(n) total. A loop that jumps by `+= i` adds up to the harmonic series O(n log n). A prime sieve crosses multiples only for primes → O(n log log n).',
      whenToUse: [
        'Doubling or halving (`i *= 2`, `i /= 2`) → O(log n).',
        'Square-root stopping condition (`i * i <= n`) → O(√n).',
        'Harmonic step (`for j = i; j <= n; j += i`) → O(n log n).',
      ],
      keyInvariants: [
        'Two sequential loops add: O(n) + O(m) = O(n + m).',
        'Two independent nested loops multiply: O(n) × O(m) = O(n × m).',
        'Sieve of Eratosthenes runs in O(n log log n) time and O(n) space.',
        'Repeated `sqrt` (`n = sqrt(n)`) runs in O(log log n) steps!',
      ],
      pitfalls: [
        'Assuming every pair of nested loops is O(n²).',
        'Using `i * i <= n` in 32-bit `int` when `n` is near 2×10⁹ — use `1LL * i * i <= n` to avoid overflow!',
        'Merging `O(n * m)` into `O(n²)` when `n` and `m` can be completely different sizes.',
      ],
      timeComplexity: 'O(log log n) → O(n²)',
      spaceComplexity: 'O(1) or O(n)',
      templateTitle: 'Every Classic Loop Shape in C++',
      templateCpp: `// 1. O(log log n) — repeated square root
for (long long x = n; x > 2; x = (long long)sqrt(x)) { /* O(1) */ }

// 2. O(log n) — doubling step
for (int i = 1; i <= n; i *= 2) { /* O(1) */ }

// 3. O(sqrt(n)) — divisor / prime check
for (long long i = 2; i * i <= n; i++) { /* check n % i */ }

// 4. O(n) — nested loop with ONE-WAY inner pointer
int l = 0;
for (int r = 0; r < n; r++) {
    while (l <= r && windowInvalid()) l++;
}

// 5. O(n log n) — harmonic series (n + n/2 + n/3 + ... + 1)
for (int i = 1; i <= n; i++)
    for (int j = i; j <= n; j += i) { /* O(1) */ }

// 6. O(n log log n) — Sieve of Eratosthenes
vector<bool> isPrime(n + 1, true);
for (long long i = 2; i * i <= n; i++)
    if (isPrime[i])
        for (long long j = i * i; j <= n; j += i)
            isPrime[j] = false;`,
      flowOverview: 'Compare exact step counts when n = 10⁶ (one million).',
      flowSteps: [
        { step: 1, title: 'O(1) & O(log log n)', state: '1 to 5 steps', input: 'n = 10⁶', output: 'Instant', detail: 'Formulas, index access, or repeated square roots.', complexity: 'O(log log n)', intensity: 10 },
        { step: 2, title: 'O(log n)', state: '≈ 20 steps', input: 'n = 10⁶', output: 'Instant', detail: 'Binary search or multiplying/dividing by 2.', complexity: 'O(log n)', intensity: 22 },
        { step: 3, title: 'O(√n)', state: '1,000 steps', input: 'n = 10⁶', output: 'Microseconds', detail: 'Prime checks and listing divisors of n.', complexity: 'O(√n)', intensity: 35 },
        { step: 4, title: 'O(n) & O(n log log n)', state: '1M – 3M steps', input: 'n = 10⁶', output: 'Fast (< 30 ms)', detail: 'One-way scans, sliding windows, and prime sieve.', complexity: 'O(n log log n)', intensity: 58 },
        { step: 5, title: 'O(n log n)', state: '≈ 2×10⁷ steps', input: 'n = 10⁶', output: 'Safe (~0.2 s)', detail: 'Sorting, heaps, and harmonic loops.', complexity: 'O(n log n)', intensity: 76 },
        { step: 6, title: 'O(n²)', state: '10¹² steps', input: 'n = 10⁶', output: 'Timeout (~3 hours!)', detail: 'Checking every pair fails completely at n = 10⁶.', complexity: 'O(n²)', intensity: 100 },
      ],
      relatedQuestionIds: ['loop-complexity-analysis', 'prime-check-sqrt-n', 'binary-search-log-n', 'pow-x-n', 'count-primes'],
    },
    {
      slug: 'space-complexity',
      title: 'Space Complexity',
      subtitle: 'Input · Extra (Auxiliary) · Output · Call Stack',
      summary:
        'Space complexity tracks total extra RAM allocated by your code — including containers and active recursion frames — as n grows.',
      intuition:
        'Think of your desk. The exam sheet handed to you is Input Space. Scratch paper you pull out is Extra (Auxiliary) Space. The final answer sheet you submit is Output Space. Unfinished phone calls waiting on hold are Call-Stack Space.',
      whenToUse: [
        'Use Extra Space when asked for "O(1) space" or "in-place" solutions.',
        'Include call-stack depth whenever you write recursion or DFS.',
        'Distinguish Output Space (required to return the answer) from Extra Space (your helpers).',
      ],
      keyInvariants: [
        'Total Space = Input + Extra (Auxiliary) + Call Stack.',
        'C++ `std::sort` uses O(log n) stack space (it is NOT strictly O(1) space).',
        'Overwriting an input vector keeps extra space O(1), but check if callers expect the input unchanged.',
      ],
      pitfalls: [
        'Passing `vector<int> a` by value inside recursion — copies the whole vector at every frame (turning O(n) space into O(n²)!). Always pass `const vector<int>& a`!',
        'Ignoring recursion stack height on unbalanced trees (skewed tree DFS takes O(n) stack, not O(log n)!).',
        'Forgetting that storing all subsets of size n takes O(n · 2ⁿ) output space.',
      ],
      timeComplexity: 'Memory Bound',
      spaceComplexity: 'O(1) → O(n · 2ⁿ)',
      templateTitle: 'Spot Hidden Memory Copies in C++',
      templateCpp: `// BAD: copies vector 'a' on EVERY recursive call -> O(n) extra per frame!
int badSum(vector<int> a, int i) {
    if (i == (int)a.size()) return 0;
    return a[i] + badSum(a, i + 1); // O(n^2) total time AND space!
}

// GOOD: passes by const reference -> O(1) per frame, O(n) stack total
int goodSum(const vector<int>& a, int i) {
    if (i == (int)a.size()) return 0;
    return a[i] + goodSum(a, i + 1); // O(n) time, O(n) stack space
}`,
      flowOverview: 'Check all 4 memory buckets before claiming O(1) space.',
      flowSteps: [
        { step: 1, title: 'Input Space', state: 'Given args', input: 'vector / graph / string', output: 'Usually excluded from "extra"', detail: 'Check whether modifying the input in place is allowed.', complexity: 'Input', intensity: 25 },
        { step: 2, title: 'Extra Containers', state: 'Heap / stack vars', input: 'map, set, DP table, queue', output: 'Auxiliary space', detail: 'Measure the peak size of every structure you allocate.', complexity: 'Aux', intensity: 58 },
        { step: 3, title: 'Call-Stack Frames', state: 'Deepest chain', input: 'Recursion depth × locals', output: 'Stack space', detail: 'Only ONE branch lives on the stack at any moment.', complexity: 'Stack', intensity: 82 },
        { step: 4, title: 'Output Space', state: 'Returned result', input: 'e.g. list of all pairs/subsets', output: 'Clarify if counted', detail: 'Returning all subsets of n elements requires O(n · 2ⁿ) output memory.', complexity: 'Output', intensity: 95 },
      ],
      relatedQuestionIds: ['fibonacci-number', 'two-sum-tradeoff'],
    },
    {
      slug: 'recursion-complexity',
      title: 'Recursion Time & Stack Space',
      subtitle: 'Call-Tree Nodes (Time) vs Max Active Depth (Space)',
      summary:
        'Recursive time equals the total number of calls made (tree nodes × work per node). Stack space equals ONLY the deepest path active at one instant.',
      intuition:
        'A CPU explores one branch of a recursion tree at a time. When the left branch finishes, all of its memory frames are immediately freed before the right branch starts. That is why naive fib(n) takes O(2ⁿ) time yet only O(n) stack memory!',
      whenToUse: [
        'Linear recursion (`fact(n)`): T(n) = T(n−1) + O(1) → Time O(n), Stack O(n).',
        'Branching recursion (`fib(n)`): T(n) = T(n−1) + T(n−2) + O(1) → Time O(2ⁿ) (tighter Θ(1.618ⁿ)), Stack O(n).',
        'Balanced divide-and-conquer (`mergeSort`): Time O(n log n), Stack O(log n) (+ O(n) merge buffer).',
      ],
      keyInvariants: [
        'Time ≈ (number of calls) × (non-recursive work inside one call).',
        'Space ≈ (max call depth) × (extra local memory kept per frame).',
        'Memoization turns fib(n) from O(2ⁿ) into O(n) time because each state 0..n runs ONCE.',
      ],
      pitfalls: [
        'Assuming O(2ⁿ) time means O(2ⁿ) stack space — almost always false!',
        'Ignoring O(n) work done inside each call (e.g., copying arrays or generating subsets adds an extra `n` factor: O(n · 2ⁿ) and O(n · n!)).',
      ],
      timeComplexity: 'O(log n) → O(n · n!)',
      spaceComplexity: 'O(max depth)',
      templateTitle: 'Fibonacci Complexity Ladder in C++',
      templateCpp: `// 1. Naive recursion: Time O(phi^n) ~ O(1.618^n) <= O(2^n), Stack O(n)
int fibRec(int n) {
    if (n <= 1) return n;
    return fibRec(n - 1) + fibRec(n - 2);
}

// 2. Memoized DP: Time O(n), Space O(n) table + O(n) stack
int fibMemo(int n, vector<int>& dp) {
    if (n <= 1) return n;
    if (dp[n] != -1) return dp[n];
    return dp[n] = fibMemo(n - 1, dp) + fibMemo(n - 2, dp);
}

// 3. Rolling variables: Time O(n), Space O(1)
int fibIter(int n) {
    if (n <= 1) return n;
    int prev2 = 0, prev1 = 1;
    for (int i = 2; i <= n; i++) {
        int cur = prev1 + prev2;
        prev2 = prev1;
        prev1 = cur;
    }
    return prev1;
}`,
      flowOverview: 'Follow these steps to find the cost of any recursive function.',
      flowSteps: [
        { step: 1, title: 'Draw Small Tree', state: 'n = 3 or 4', input: 'Recursive code', output: 'Branching shape', detail: 'See how many calls spawn from one node and how fast n shrinks.', complexity: 'Shape', intensity: 28 },
        { step: 2, title: 'Measure Work/Node', state: 'Non-recursive body', input: 'Loop / slice / copy', output: 'f(n) per node', detail: 'Remember: O(1) for fib, O(n) for Merge Sort and subset copying.', complexity: 'Work', intensity: 56 },
        { step: 3, title: 'Sum All Levels', state: 'Total nodes × work', input: 'Tree levels 0..h', output: 'Time complexity', detail: 'Geometric sums are dominated by either the root or the leaves.', complexity: 'Time', intensity: 80 },
        { step: 4, title: 'Find Max Depth', state: 'Longest root→leaf', input: 'Height h', output: 'Stack space', detail: 'Max active frames simultaneously = h (+ locals per frame).', complexity: 'Space', intensity: 96 },
      ],
      relatedQuestionIds: ['fibonacci-number'],
    },
    {
      slug: 'master-theorem',
      title: 'Recurrences, Trees & Master Theorem',
      subtitle: 'Unrolling · Akra–Bazzi · 3 Cases + Gap Case',
      summary:
        'Turn recursive functions into T(n) equations and solve them with unrolling, recursion-tree level sums, or the Master Theorem.',
      intuition:
        'For T(n) = a·T(n/b) + f(n), compare work done at the ROOT (f(n)) against work done at the LEAVES (n^(log_b a)). Whichever side wins dominates the total cost; if they tie, multiply by log n!',
      whenToUse: [
        'Use Substitution/Unrolling when the problem shrinks by subtracting (`T(n) = T(n−1) + f(n)`).',
        'Use Master Theorem when the problem divides into `a` equal subproblems of size `n/b`.',
        'Use Recursion Tree / Akra–Bazzi intuition for uneven splits like `T(n) = T(n/3) + T(2n/3) + n`.',
      ],
      keyInvariants: [
        'Case 1 (Leaves win): f(n) smaller than n^(log_b a) by a power → Θ(n^(log_b a)).',
        'Case 2 (Tie): f(n) = Θ(n^(log_b a) · log^k n) with k ≥ 0 → Θ(n^(log_b a) · log^(k+1) n).',
        'Case 3 (Root wins): f(n) larger than n^(log_b a) by a power (regularity holds) → Θ(f(n)).',
        'Uneven split `T(n) = T(n/3) + T(2n/3) + n`: every level sums to ≤ n, deepest path is log_{3/2} n → Θ(n log n)!',
      ],
      pitfalls: [
        'Forgetting Master Theorem fails when `a < 1`, `b ≤ 1`, `f(n)` is negative, or the gap is not a power of n (e.g. `2T(n/2) + n/log n` needs tree sum → `Θ(n log log n)`!).',
        'Using `log` base carelessly — base changes only multiply by a constant, EXCEPT inside exponents like `n^(log_b a)`!',
      ],
      timeComplexity: 'O(log n) → O(n^d)',
      spaceComplexity: 'O(tree height)',
      templateTitle: 'Master Theorem Cheat Sheet',
      templateCpp: `// T(n) = a * T(n / b) + f(n)    let c = log_b(a)
//
// Binary Search:   T(n) = 1*T(n/2) + O(1)   -> c = 0, tie (k=0) -> Theta(log n)
// Merge Sort:      T(n) = 2*T(n/2) + O(n)   -> c = 1, tie (k=0) -> Theta(n log n)
// Gap Case (k=1):  T(n) = 2*T(n/2) + n logn -> c = 1, tie (k=1) -> Theta(n log^2 n)
// Tree Traversal:  T(n) = 2*T(n/2) + O(1)   -> c = 1, leaves win-> Theta(n)
// Fast Scan Drop:  T(n) = 1*T(n/2) + O(n)   -> c = 0, root wins -> Theta(n)
// Karatsuba Mult:  T(n) = 3*T(n/2) + O(n)   -> c = log2(3)~1.58 -> Theta(n^1.58)
// Strassen Matrix: T(n) = 7*T(n/2) + O(n^2) -> c = log2(7)~2.81 -> Theta(n^2.81)
//
// Where Master Theorem does NOT directly apply:
// T(n) = 2*T(n/2) + n / log n -> tree sum = Theta(n log log n)
// T(n) = T(n/3) + T(2n/3) + n -> uneven split = Theta(n log n)`,
      flowOverview: 'Apply this 3-step comparison whenever you see T(n) = aT(n/b) + f(n).',
      flowSteps: [
        { step: 1, title: 'Read a, b, and f(n)', state: 'Divide & combine', input: 'Recurrence T(n)', output: 'c = log_b(a)', detail: 'Count branching calls `a`, split ratio `b`, and root work `f(n)`.', complexity: 'Setup', intensity: 28 },
        { step: 2, title: 'Compare f(n) vs nᶜ', state: 'Root vs Leaves', input: 'f(n) and n^(log_b a)', output: 'Case 1, 2, or 3', detail: 'Check whether root work is smaller, matching, or larger by a polynomial factor.', complexity: 'Compare', intensity: 66 },
        { step: 3, title: 'Read Final Bound', state: 'Θ(...) result', input: 'Winning case', output: 'Tight growth', detail: 'Leaves win → nᶜ; tie → nᶜ·log^(k+1) n; root wins → f(n).', complexity: 'Done', intensity: 94 },
      ],
      relatedQuestionIds: ['merge-sort-recurrence', 'median-two-sorted-arrays', 'reverse-pairs'],
    },
    {
      slug: 'amortized-analysis',
      title: 'Amortized Analysis (All 3 Methods)',
      subtitle: 'Aggregate · Accounting (Coins) · Potential (Φ)',
      summary:
        'Amortized analysis proves the guaranteed average cost per operation over ANY worst-case sequence — even when rare single calls cost O(n).',
      intuition:
        'If a rare bill of n coins hits only after n cheap 1-coin steps, saving 2 coins per step pays the big bill automatically. That is completely different from "average case": amortized cost is a guaranteed worst-case bound over the whole sequence!',
      whenToUse: [
        'Aggregate Method: sum total cost of n calls, then divide by n (easiest for `vector` & binary counter).',
        'Accounting Method: prepay extra "coins" on cheap steps to cover future expensive steps.',
        'Potential Method (`Φ`): store energy in a clean formula like `Φ = 2·size − capacity`.',
      ],
      keyInvariants: [
        'Doubling `vector` (cap 1→2→4→…→n): total copies = 1+2+4+…+n/2 < n → < 2n total work / n = O(1) amortized.',
        '2-Stack Queue: each element is pushed to `in`, moved ONCE to `out`, and popped ONCE → ≤ 4 stack ops per element = O(1) amortized.',
        'Shrinking a dynamic array at 50% capacity can thrash (O(n) every step!). Shrink at 25% capacity to keep O(1) amortized!',
      ],
      pitfalls: [
        'Growing a dynamic array by a fixed constant (+10 slots) instead of ×2 — makes push_back O(n) amortized!',
        'Shrinking capacity in half immediately when size == cap/2 — alternating push/pop at the boundary costs O(n) each time.',
        'Confusing Amortized (guaranteed sequence average) with Average-Case (depends on random input probability).',
      ],
      timeComplexity: 'O(1) amortized',
      spaceComplexity: 'O(n) container',
      templateTitle: 'All 3 Amortized Proofs for Dynamic Array (×2 Doubling)',
      templateCpp: `// 1. AGGREGATE METHOD (n pushes, doubling capacity 1 -> 2 -> 4 -> ... -> n):
//    Copy cost = 1 + 2 + 4 + ... + n/2 < n
//    Insert cost = n
//    Total <= 2n  ==>  2n / n = O(1) amortized per push_back!
//
// 2. ACCOUNTING (COIN) METHOD:
//    Charge 3 coins per push_back:
//      - 1 coin pays to insert the new item right now.
//      - 2 coins are saved on the new item (for copying itself + 1 older item).
//    When array doubles, all n/2 newer items have 2 coins each = n coins ready!
//
// 3. POTENTIAL METHOD (Phi = 2 * size - capacity, always >= 0 after resize):
//    - Normal push:   actual 1 + delta_Phi (+2) = 3  -> O(1)
//    - Doubling push: actual (n+1) + delta_Phi (2 - n) = 3 -> O(1)!`,
      flowOverview: 'Watch how a single O(n) resize gets completely absorbed across n inserts.',
      flowSteps: [
        { step: 1, title: 'Spot Rare Spike', state: 'Resize / Flush', input: 'n operations', output: 'One call costs O(n)', detail: 'Single worst-case call is slow, so naive worst-case × n gives O(n²).', complexity: 'Problem', intensity: 30 },
        { step: 2, title: 'Track Total Work', state: 'Never repeats per item', input: 'Doubling / 1-way move', output: 'Total ≤ c · n', detail: 'Each element can be copied or transferred only a bounded number of times.', complexity: 'Sum', intensity: 64 },
        { step: 3, title: 'Divide by n', state: '(c · n) / n', input: 'Full sequence', output: 'O(1) amortized', detail: 'Guaranteed average cost per call over any sequence of length n.', complexity: 'Proof', intensity: 94 },
      ],
      relatedQuestionIds: ['dynamic-array-amortized', 'queue-using-two-stacks'],
    },
    {
      slug: 'stl-and-advanced',
      title: 'C++ STL Costs & Advanced Complexity',
      subtitle: 'Container Traps · Expected Time · Pseudo-Polynomial · P vs NP',
      summary:
        'Know exact C++ STL complexities and the advanced ideas separating beginners from strong engineers: expected time, O(n·W), O(α(n)), cache speed, and P vs NP.',
      intuition:
        'Two O(n) solutions do not always run at the same speed. Contiguous `vector` memory uses CPU cache super efficiently, while `unordered_map` can suddenly hit O(n) per lookup under bad hash collisions. Real mastery means knowing both the math AND how real C++ runs!',
      whenToUse: [
        'Audit every STL method call inside loops (`erase` on vector is O(n), `std::lower_bound` on `set` is O(n)!).',
        'Use `expected O(n log n)` when randomization avoids worst-case inputs (QuickSort, QuickSelect).',
        'Recognize pseudo-polynomial DP like 0/1 Knapsack `O(n · W)` — fast when W is small, exponential in the bits of W!',
      ],
      keyInvariants: [
        '`s.lower_bound(x)` on `std::set` is O(log n); `std::lower_bound(s.begin(), s.end(), x)` is O(n)!',
        'DSU with path compression + union by rank runs in O(α(n)) amortized (α(n) ≤ 4 for every number smaller than atoms in the universe!).',
        'Output-sensitive algorithms scale with output size `k` (e.g., listing k matches takes O(n + k)).',
      ],
      pitfalls: [
        'Calling `vector.erase(it)` inside a loop → O(n²). Use erase–remove idiom (`erase(remove(...))`) for O(n)!',
        'Assuming `unordered_map` is always guaranteed O(1) — targeted inputs can cause O(n) per lookup without a custom hash!',
        'Assuming 0/1 Knapsack `O(n · W)` is polynomial in input size — `W` can be written in `log₂ W` bits, so `W = 2^(bits)` is exponential if `W` is huge (like 10⁹)!',
      ],
      timeComplexity: 'O(1) → O(α(n)) → NP',
      spaceComplexity: 'Cache & Tradeoffs',
      templateTitle: 'C++ STL Silent Complexity Traps (Fix Immediately)',
      templateCpp: `// TRAP 1: std::lower_bound on std::set/map is O(n)!
// Fix: use the member function s.lower_bound(x) -> O(log n)
set<int> s;
auto it = s.lower_bound(10); // O(log n) GOOD

// TRAP 2: string concatenation 'res = res + ch' is O(n^2)!
// Fix: res += ch or res.push_back(ch) -> O(1) amortized
string res;
res.push_back('a');          // O(1) amortized GOOD

// TRAP 3: vector::erase inside loop is O(n^2)!
// Fix: C++20 std::erase(v, val) -> single O(n) pass
vector<int> v = {1, 2, 1, 3};
v.erase(remove(v.begin(), v.end(), 1), v.end()); // O(n) GOOD

// TRAP 4: passing large containers by value -> O(n) copy per call!
// Fix: pass by const reference (const vector<int>& a) -> O(1) GOOD`,
      flowOverview: 'Check these 4 production-grade complexity lenses on tough problems.',
      flowSteps: [
        { step: 1, title: 'STL Method Audit', state: 'No hidden O(n)', input: 'Container calls in loops', output: 'Verified cost', detail: 'Check `substr`, `erase`, `lower_bound`, and pass-by-value copies.', complexity: 'STL', intensity: 28 },
        { step: 2, title: 'Expected vs Worst', state: 'Random pivots / hashing', input: 'QuickSort, hash maps', output: 'True worst-case safety', detail: 'Randomizing QuickSort pivot guarantees O(n log n) expected time.', complexity: 'Expected', intensity: 56 },
        { step: 3, title: 'Pseudo-Poly & α(n)', state: 'O(n·W), O(n+k), O(α(n))', input: 'Knapsack, DSU, search', output: 'Accurate parameter bound', detail: 'Name value/output sizes W and k explicitly instead of hiding them.', complexity: 'Bounds', intensity: 82 },
        { step: 4, title: 'P vs NP Sanity Check', state: 'Exact vs heuristic', input: 'Small n ≤ 20 clues', output: 'Backtracking / bitmask DP', detail: 'NP-Hard problems have no known fast exact formula — expect exponential limits.', complexity: 'NP', intensity: 96 },
      ],
      relatedQuestionIds: ['quick-sort-expected', 'check-cycle-dsu'],
    },
  ],
  questions: [
    // --- 2.3 Foundations ---
    {
      id: 'big-o-basics',
      title: 'Big-O, Ω, Θ, o, ω & Counting Steps',
      difficulty: 'Theory',
      pattern: 'Asymptotic Bounds',
      logicSlug: 'asymptotic-notations',
      summary: 'Master why step counting beats stopwatch timing, the 3 simplification rules, and upper/lower/exact/strict bounds.',
      problemStatement:
        'Why do programmers count steps with Big-O instead of timing seconds? Simplify T(n) = 7n² + 40n log n + 999, and explain the difference between O(n²), Ω(n²), Θ(n²), o(n²), and ω(n²).',
      hints: [
        'Two identical programs finish at different times on different laptops, so seconds depend on hardware.',
        'Drop constants (7, 40, 999) and compare growth: n² grows faster than n log n.',
        'Little-o (<) and little-ω (>) are strict bounds — f(n) cannot grow at the same rate as g(n).',
      ],
      approaches: [
        { name: 'Simplify Dominant Term', tag: 'Theory', time: 'Θ(n²)', space: 'O(1)', explanation: 'Once n gets large, 7n² dwarfs 40n log n and 999. Because upper and lower limits match, write Θ(n²).' },
        { name: 'Strict Bounds Check', tag: 'Theory', time: 'o(n³), ω(n)', space: 'O(1)', explanation: 'n² is strictly slower than n³ (so n² = o(n³)) and strictly faster than n (so n² = ω(n)), but n² is NOT o(n²).' },
      ],
      keyTakeaway: 'Big-O = ≤ (ceiling), Big-Ω = ≥ (floor), Big-Θ = = (exact match), little-o = < (strictly smaller), little-ω = > (strictly larger).',
      timeComplexity: 'Θ(n²)',
      spaceComplexity: 'O(1)',
      codeCpp: `// Quick mental comparison at n = 10,000:
// 7 * n^2       = 700,000,000  (dominant!)
// 40 * n log n  =   5,315,085  (< 1% of n^2)
// 999           =         999  (negligible)
// Result: Theta(n^2), also O(n^2), Omega(n^2), o(n^3), omega(n)`,
    },
    {
      id: 'sum-of-natural-numbers',
      title: 'Sum of Series (O(n) Loop vs O(1) Formula)',
      gfgUrl: 'https://www.geeksforgeeks.org/problems/sum-of-series2811/1',
      difficulty: 'Easy',
      pattern: 'O(1) Optimization',
      logicSlug: 'asymptotic-notations',
      summary: 'Replace a linear loop with a single closed-form formula to drop time from O(n) straight to O(1).',
      problemStatement: 'Given a positive integer n, compute the sum of the first n natural numbers: 1 + 2 + 3 + … + n.',
      exampleInput: 'n = 5',
      exampleOutput: '15',
      constraints: ['1 ≤ n ≤ 10⁹', 'Use long long to avoid overflow!'],
      hints: [
        'Looping from 1 to n takes O(n) steps — too slow if called 10⁵ times with huge n.',
        'Pair first + last: (1 + n) + (2 + n−1) + … = n × (n + 1) / 2.',
      ],
      approaches: [
        { name: 'For Loop', tag: 'Brute', time: 'O(n)', space: 'O(1)', explanation: 'Adds 1 through n one step at a time.' },
        { name: 'Gauss Formula', tag: 'Optimal', time: 'O(1)', space: 'O(1)', explanation: 'Single multiplication and division — instant even at n = 10⁹!' },
      ],
      keyTakeaway: 'When a loop repeats a predictable math sum, check if a direct formula turns O(n) into O(1).',
      timeComplexity: 'O(1)',
      spaceComplexity: 'O(1)',
      codeCpp: `long long seriesSum(int n) {
    // Divide even factor first or cast to long long to avoid overflow
    return 1LL * n * (n + 1) / 2;
}`,
    },
    {
      id: 'two-sum-tradeoff',
      title: 'Two Sum (Space–Time Tradeoff)',
      lcNumber: 1,
      gfgUrl: 'https://www.geeksforgeeks.org/problems/key-pair5616/1',
      leetcodeUrl: 'https://leetcode.com/problems/two-sum/',
      difficulty: 'Easy',
      pattern: 'Space–Time Tradeoff',
      logicSlug: 'asymptotic-notations',
      summary: 'The classic tradeoff: spend O(n) extra HashMap memory to drop checking pairs from O(n²) down to O(n).',
      problemStatement: 'Given an integer array nums and a target, determine whether (or return indices where) two distinct elements sum to target.',
      exampleInput: 'nums = [2, 7, 11, 15], target = 9',
      exampleOutput: '[0, 1]',
      constraints: ['2 ≤ nums.size() ≤ 10⁵'],
      hints: [
        'Brute force checks every pair (i, j) → O(n²) time, O(1) space.',
        'Sorting + two pointers gives O(n log n) time, O(1) extra space.',
        'Hash map remembers seen values for O(1) average lookup → O(n) time, O(n) space.',
      ],
      approaches: [
        { name: 'All Pairs', tag: 'Brute', time: 'O(n²)', space: 'O(1)', explanation: 'Two nested loops check every i < j.' },
        { name: 'Sort + Two Pointers', tag: 'Better', time: 'O(n log n)', space: 'O(1)', explanation: 'Trades sorting time to avoid a hash map.' },
        { name: 'Hash Map Lookup', tag: 'Optimal', time: 'O(n) avg', space: 'O(n)', explanation: 'Buys speed by spending O(n) extra RAM.' },
      ],
      keyTakeaway: 'When O(n²) is too slow, ask: "What extra memory can remember past answers so I never re-scan?"',
      timeComplexity: 'O(n) avg',
      spaceComplexity: 'O(n)',
      codeCpp: `vector<int> twoSum(const vector<int>& nums, int target) {
    unordered_map<int, int> seen;
    for (int i = 0; i < (int)nums.size(); i++) {
        int need = target - nums[i];
        if (seen.count(need)) return {seen[need], i};
        seen[nums[i]] = i;
    }
    return {};
}`,
    },

    // --- 3.3 Loops, Math & Sieve ---
    {
      id: 'loop-complexity-analysis',
      title: 'Analyze 5 Tricky Loop Shapes',
      difficulty: 'Theory',
      pattern: 'Loop Analysis',
      logicSlug: 'complexity-patterns',
      summary: 'Distinguish O(log log n), O(log n), O(√n), O(n) one-way pointers, and O(n log n) harmonic nested loops.',
      problemStatement:
        'Determine the tight time complexity of: (A) `for(i=1; i<=n; i*=2)`, (B) `for(i=2; i*i<=n; i++)`, (C) `for(i=1; i<=n; i++) for(j=i; j<=n; j+=i)`, (D) inner `while` moving `l++` only forward, and (E) `for(x=n; x>2; x=sqrt(x))`.',
      hints: [
        'For (C), sum the inner loop counts: n/1 + n/2 + n/3 + … + n/n = n × Hₙ.',
        'For (D), count how many times `l` can ever be incremented over the entire run.',
        'For (E), track exponents: n^(1/2), n^(1/4), n^(1/8)…',
      ],
      approaches: [
        { name: 'Total Step Counting', tag: 'Theory', time: 'Log / √n / n / n log n', space: 'O(1)', explanation: '(A) Θ(log n), (B) Θ(√n), (C) Θ(n log n), (D) Θ(n), (E) Θ(log log n).' },
      ],
      keyTakeaway: 'Never guess complexity from the count of `for` keywords — track how much each variable advances in total.',
      timeComplexity: 'Θ(log log n) – Θ(n log n)',
      spaceComplexity: 'O(1)',
      codeCpp: `// (A) O(log n)      : i = 1, 2, 4, 8, ..., n
// (B) O(sqrt(n))    : i = 2, 3, ..., sqrt(n)
// (C) O(n log n)    : n/1 + n/2 + n/3 + ... + 1 = n * ln(n)
// (D) O(n)          : l starts at 0, only does l++, at most n times total
// (E) O(log log n)  : x = n^(1/2^k) hits 2 when 2^k = log2(n) -> k = log2(log2(n))`,
    },
    {
      id: 'prime-check-sqrt-n',
      title: 'Prime Number Check (O(n) vs O(√n))',
      gfgUrl: 'https://www.geeksforgeeks.org/problems/prime-number2314/1',
      difficulty: 'Easy',
      pattern: '√n Bound',
      logicSlug: 'complexity-patterns',
      summary: 'Stop divisor checks at √n because factors always come in pairs (d, n/d) — drops 10¹² checks down to 10⁶!',
      problemStatement: 'Given a positive integer n, return true if n is prime and false otherwise.',
      exampleInput: 'n = 29',
      exampleOutput: 'true',
      constraints: ['1 ≤ n ≤ 10⁹'],
      hints: [
        'If n = a × b, both a and b cannot be greater than √n at the same time.',
        'Check `1LL * i * i <= n` so `i * i` never overflows 32-bit int!',
      ],
      approaches: [
        { name: 'Check 2..n−1', tag: 'Brute', time: 'O(n)', space: 'O(1)', explanation: 'Times out immediately when n = 10⁹.' },
        { name: 'Trial Division to √n', tag: 'Optimal', time: 'O(√n)', space: 'O(1)', explanation: 'Only ~31,622 steps even at n = 10⁹!' },
      ],
      keyTakeaway: 'Whenever numbers factor into pairs (a × b = n), one factor is always ≤ √n.',
      timeComplexity: 'O(√n)',
      spaceComplexity: 'O(1)',
      codeCpp: `bool isPrime(int n) {
    if (n <= 1) return false;
    for (long long i = 2; i * i <= n; i++) {
        if (n % i == 0) return false;
    }
    return true;
}`,
    },
    {
      id: 'binary-search-log-n',
      title: 'Binary Search (O(n) vs O(log n))',
      lcNumber: 704,
      gfgUrl: 'https://www.geeksforgeeks.org/problems/binary-search-1587115620/1',
      leetcodeUrl: 'https://leetcode.com/problems/binary-search/',
      difficulty: 'Easy',
      pattern: 'O(log n) Halving',
      logicSlug: 'complexity-patterns',
      summary: 'Discard half the remaining array on every step — T(n) = T(n/2) + O(1) solves to Θ(log n).',
      problemStatement: 'Given a sorted array of integers and a target k, return its index or -1 if missing.',
      exampleInput: 'arr = [1, 2, 3, 4, 6], k = 6',
      exampleOutput: '4',
      constraints: ['1 ≤ arr.size() ≤ 10⁶'],
      hints: [
        'Each comparison cuts the search range in half: n → n/2 → n/4 → … → 1.',
        'At n = 1,000,000, iterative Binary Search needs at most 20 steps and O(1) stack space.',
      ],
      approaches: [
        { name: 'Linear Scan', tag: 'Brute', time: 'O(n)', space: 'O(1)', explanation: 'Checks elements one by one.' },
        { name: 'Iterative Binary Search', tag: 'Optimal', time: 'O(log n)', space: 'O(1)', explanation: 'Zero recursion stack, guaranteed ~log₂ n comparisons.' },
      ],
      keyTakeaway: 'Cutting the search size in half every turn turns a million steps into ~20 steps.',
      timeComplexity: 'O(log n)',
      spaceComplexity: 'O(1)',
      codeCpp: `int binarySearch(const vector<int>& arr, int k) {
    int lo = 0, hi = (int)arr.size() - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (arr[mid] == k) return mid;
        else if (arr[mid] < k) lo = mid + 1;
        else hi = mid - 1;
    }
    return -1;
}`,
    },
    {
      id: 'pow-x-n',
      title: 'Binary Exponentiation (O(n) vs O(log n))',
      lcNumber: 50,
      gfgUrl: 'https://www.geeksforgeeks.org/problems/power-of-numbers-1587115620/1',
      leetcodeUrl: 'https://leetcode.com/problems/powx-n/',
      difficulty: 'Medium',
      pattern: 'Divide & Halve',
      logicSlug: 'complexity-patterns',
      summary: 'Compute xⁿ by squaring x and halving n every step — solves T(n) = T(n/2) + O(1) = O(log n).',
      problemStatement: 'Implement pow(x, n) to calculate x raised to the power n in O(log n) time and O(1) space.',
      exampleInput: 'x = 2.0, n = 10',
      exampleOutput: '1024.0',
      constraints: ['-2³¹ ≤ n ≤ 2³¹ − 1'],
      hints: [
        'Use `long long exp = n` so negating INT_MIN (-2³¹) never overflows.',
        'If `exp` is odd, multiply `ans *= base`. Always square `base *= base` and halve `exp >>= 1`.',
      ],
      approaches: [
        { name: 'Repeated Multiply', tag: 'Brute', time: 'O(n)', space: 'O(1)', explanation: 'Times out when n = 2×10⁹.' },
        { name: 'Iterative Fast Power', tag: 'Optimal', time: 'O(log n)', space: 'O(1)', explanation: 'Only 31 steps maximum for 32-bit exponents!' },
      ],
      keyTakeaway: 'Halving the exponent turns 2 billion multiplications into 31 multiplications.',
      timeComplexity: 'O(log n)',
      spaceComplexity: 'O(1)',
      codeCpp: `double myPow(double x, int n) {
    long long exp = n;
    if (exp < 0) { x = 1.0 / x; exp = -exp; }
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
      title: 'Sieve of Eratosthenes (O(n log log n))',
      lcNumber: 204,
      gfgUrl: 'https://www.geeksforgeeks.org/problems/sieve-of-eratosthenes0524/1',
      leetcodeUrl: 'https://leetcode.com/problems/count-primes/',
      difficulty: 'Medium',
      pattern: 'Sieve / Prime Sum',
      logicSlug: 'complexity-patterns',
      summary: 'See the famous O(n log log n) prime-harmonic loop in action by trading O(n) boolean space.',
      problemStatement: 'Given an integer n, find all prime numbers (or count strictly less than n) using the Sieve of Eratosthenes.',
      exampleInput: 'n = 10',
      exampleOutput: '2, 3, 5, 7 (4 primes)',
      constraints: ['0 ≤ n ≤ 5 × 10⁶'],
      hints: [
        'Testing every number with O(√n) takes O(n√n) — too slow at n = 5×10⁶.',
        'Start inner crossing loop at `j = i * i` because smaller multiples were already marked.',
      ],
      approaches: [
        { name: 'Trial Division Each', tag: 'Brute', time: 'O(n√n)', space: 'O(1)', explanation: 'Repeats divisor checks millions of times.' },
        { name: 'Sieve of Eratosthenes', tag: 'Optimal', time: 'O(n log log n)', space: 'O(n)', explanation: 'Work sum is n/2 + n/3 + n/5 + n/7 + … ≈ n log log n!' },
      ],
      keyTakeaway: 'Summing n/p over primes p ≤ n gives O(n log log n) — almost linear in practice!',
      timeComplexity: 'O(n log log n)',
      spaceComplexity: 'O(n)',
      codeCpp: `int countPrimes(int n) {
    if (n <= 2) return 0;
    vector<bool> prime(n, true);
    prime[0] = prime[1] = false;
    for (long long i = 2; i * i < n; i++) {
        if (prime[i]) {
            for (long long j = i * i; j < n; j += i)
                prime[j] = false;
        }
    }
    return count(prime.begin(), prime.end(), true);
}`,
    },

    // --- 5.3 Recursion & Space ---
    {
      id: 'fibonacci-number',
      title: 'Fibonacci: O(2ⁿ) → O(n) → O(1) Space',
      lcNumber: 509,
      gfgUrl: 'https://www.geeksforgeeks.org/problems/nth-fibonacci-number1334/1',
      leetcodeUrl: 'https://leetcode.com/problems/fibonacci-number/',
      difficulty: 'Easy',
      pattern: 'Time vs Stack Space',
      logicSlug: 'recursion-complexity',
      summary: 'Watch one problem drop from O(φⁿ) time & O(n) stack, to O(n) time & O(n) space, to O(n) time & O(1) space.',
      problemStatement: 'Given n, compute the n-th Fibonacci number where F(0)=0, F(1)=1, and F(n)=F(n−1)+F(n−2).',
      exampleInput: 'n = 6',
      exampleOutput: '8',
      constraints: ['0 ≤ n ≤ 45'],
      hints: [
        'Naive recursion uses O(n) stack memory — NOT O(2ⁿ) — because finished branches free their frames.',
        'You only ever need the last two numbers to compute the next one!',
      ],
      approaches: [
        { name: 'Naive Recursion', tag: 'Brute', time: 'Θ(1.618ⁿ) ≤ O(2ⁿ)', space: 'O(n) stack', explanation: 'Recomputes the same subproblems exponentially many times.' },
        { name: 'Memoization / DP Table', tag: 'Better', time: 'O(n)', space: 'O(n)', explanation: 'Stores each answer once so every state runs only once.' },
        { name: 'Two Rolling Vars', tag: 'Optimal', time: 'O(n)', space: 'O(1)', explanation: 'Keeps only prev1 and prev2 — zero recursion stack, O(1) RAM!' },
      ],
      keyTakeaway: 'Memoization trades space to kill repeated work; rolling variables drop that extra space back to O(1).',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      codeCpp: `int fib(int n) {
    if (n <= 1) return n;
    int prev2 = 0, prev1 = 1;
    for (int i = 2; i <= n; i++) {
        int cur = prev1 + prev2;
        prev2 = prev1;
        prev1 = cur;
    }
    return prev1;
}`,
    },

    // --- 6.4 Recurrences & Divide & Conquer ---
    {
      id: 'merge-sort-recurrence',
      title: 'Merge Sort: T(n) = 2T(n/2) + O(n)',
      lcNumber: 912,
      gfgUrl: 'https://www.geeksforgeeks.org/problems/merge-sort/1',
      leetcodeUrl: 'https://leetcode.com/problems/sort-an-array/',
      difficulty: 'Medium',
      pattern: 'Master Case 2',
      logicSlug: 'master-theorem',
      summary: 'See Master Theorem Case 2 in real code: guaranteed Θ(n log n) in every case, with O(n) temporary merge space.',
      problemStatement: 'Sort an array of integers using Merge Sort and prove its exact time and auxiliary space complexity.',
      exampleInput: 'nums = [5, 2, 3, 1]',
      exampleOutput: '[1, 2, 3, 5]',
      constraints: ['1 ≤ nums.size() ≤ 10⁵'],
      hints: [
        'Each call splits into 2 halves of size n/2 and merges linearly in Θ(n).',
        'Here c = log₂(2) = 1 matches f(n) = Θ(n) → Master Case 2 gives Θ(n log n).',
      ],
      approaches: [
        { name: 'Merge Sort', tag: 'Optimal', time: 'Θ(n log n) all cases', space: 'O(n) aux + O(log n) stack', explanation: 'Every tree level does n work; there are log₂ n levels.' },
      ],
      keyTakeaway: 'When split halves and combine work balance at every level, total time is Θ(n log n) guaranteed.',
      timeComplexity: 'Θ(n log n)',
      spaceComplexity: 'O(n)',
      codeCpp: `void mergeSort(vector<int>& a, int l, int r, vector<int>& tmp) {
    if (l >= r) return;
    int m = l + (r - l) / 2;
    mergeSort(a, l, m, tmp);       // T(n/2)
    mergeSort(a, m + 1, r, tmp);   // T(n/2)
    int i = l, j = m + 1, k = l;
    while (i <= m && j <= r) tmp[k++] = (a[i] <= a[j]) ? a[i++] : a[j++];
    while (i <= m) tmp[k++] = a[i++];
    while (j <= r) tmp[k++] = a[j++];
    for (int x = l; x <= r; x++) a[x] = tmp[x]; // O(n) combine
}`,
    },
    {
      id: 'median-two-sorted-arrays',
      title: 'Median of Two Sorted Arrays',
      lcNumber: 4,
      gfgUrl: 'https://www.geeksforgeeks.org/problems/median-of-2-sorted-arrays-of-different-sizes/1',
      leetcodeUrl: 'https://leetcode.com/problems/median-of-two-sorted-arrays/',
      difficulty: 'Hard',
      pattern: 'O(log min(n, m))',
      logicSlug: 'master-theorem',
      summary: 'Binary-search the cut position on the SMALLER array to achieve O(log min(n, m)) time and O(1) space.',
      problemStatement: 'Given two sorted arrays a and b of sizes n and m, return the median in O(log min(n, m)) time.',
      exampleInput: 'a = [1, 3], b = [2]',
      exampleOutput: '2.0',
      constraints: ['0 ≤ n, m ≤ 10⁵'],
      hints: [
        'Merging both arrays takes O(n + m) time and space — not logarithmic.',
        'Always binary-search on the shorter array so `lo = 0, hi = min(n, m)`.',
      ],
      approaches: [
        { name: 'Merge Both Arrays', tag: 'Brute', time: 'O(n + m)', space: 'O(n + m)', explanation: 'Simple merge pass.' },
        { name: 'Binary Search Cut', tag: 'Optimal', time: 'O(log min(n, m))', space: 'O(1)', explanation: 'Each cut check halves the smaller array.' },
      ],
      keyTakeaway: 'When two inputs have different sizes, always binary-search the smaller one for O(log min(n, m))!',
      timeComplexity: 'O(log min(n, m))',
      spaceComplexity: 'O(1)',
      codeCpp: `double findMedianSortedArrays(const vector<int>& a, const vector<int>& b) {
    if (a.size() > b.size()) return findMedianSortedArrays(b, a);
    int n = a.size(), m = b.size(), half = (n + m + 1) / 2;
    int lo = 0, hi = n;
    while (lo <= hi) {
        int i = lo + (hi - lo) / 2, j = half - i;
        int L1 = i ? a[i - 1] : INT_MIN, R1 = i < n ? a[i] : INT_MAX;
        int L2 = j ? b[j - 1] : INT_MIN, R2 = j < m ? b[j] : INT_MAX;
        if (L1 <= R2 && L2 <= R1)
            return ((n + m) % 2) ? max(L1, L2) : (max(L1, L2) + min(R1, R2)) / 2.0;
        if (L1 > R2) hi = i - 1;
        else lo = i + 1;
    }
    return 0.0;
}`,
    },
    {
      id: 'reverse-pairs',
      title: 'Reverse Pairs (O(n²) → O(n log n) D&C)',
      lcNumber: 493,
      gfgUrl: 'https://www.geeksforgeeks.org/problems/reverse-pairs/1',
      leetcodeUrl: 'https://leetcode.com/problems/reverse-pairs/',
      difficulty: 'Hard',
      pattern: 'Merge + Two-Pointer',
      logicSlug: 'master-theorem',
      summary: 'Combine Master Theorem Case 2 with a one-way inner pointer to count cross pairs in Θ(n log n) instead of O(n²).',
      problemStatement: 'Count pairs (i, j) with i < j and nums[i] > 2 × nums[j].',
      exampleInput: 'nums = [1, 3, 2, 3, 1]',
      exampleOutput: '2',
      constraints: ['1 ≤ nums.size() ≤ 5 × 10⁴'],
      hints: [
        'Use `2LL * a[j]` to prevent 32-bit overflow.',
        'Both halves are sorted — pointer `j` only moves forward, so counting takes O(n) total per merge!',
      ],
      approaches: [
        { name: 'Check All Pairs', tag: 'Brute', time: 'O(n²)', space: 'O(1)', explanation: 'Times out at n = 5×10⁴.' },
        { name: 'Merge Sort + 1-Way Count', tag: 'Optimal', time: 'Θ(n log n)', space: 'O(n)', explanation: 'T(n) = 2T(n/2) + O(n) count + O(n) merge = Θ(n log n).' },
      ],
      keyTakeaway: 'Adding an O(n) one-way pointer step inside Merge Sort keeps the recurrence at Θ(n log n)!',
      timeComplexity: 'Θ(n log n)',
      spaceComplexity: 'O(n)',
      codeCpp: `long long countAndSort(vector<int>& a, int l, int r, vector<int>& tmp) {
    if (l >= r) return 0;
    int m = l + (r - l) / 2;
    long long cnt = countAndSort(a, l, m, tmp) + countAndSort(a, m + 1, r, tmp);
    int j = m + 1;
    for (int i = l; i <= m; i++) {
        while (j <= r && a[i] > 2LL * a[j]) j++;
        cnt += (j - (m + 1));
    }
    int i = l, k = l; j = m + 1;
    while (i <= m && j <= r) tmp[k++] = (a[i] <= a[j]) ? a[i++] : a[j++];
    while (i <= m) tmp[k++] = a[i++];
    while (j <= r) tmp[k++] = a[j++];
    for (int x = l; x <= r; x++) a[x] = tmp[x];
    return cnt;
}`,
    },

    // --- 7.3 Amortized Analysis ---
    {
      id: 'dynamic-array-amortized',
      title: 'Dynamic Array Doubling Proof (std::vector)',
      difficulty: 'Theory',
      pattern: 'Amortized O(1)',
      logicSlug: 'amortized-analysis',
      summary: 'Prove why doubling capacity yields O(1) amortized push_back() while adding +1 slot yields O(n).',
      problemStatement:
        'A dynamic array starts at capacity 1 and doubles whenever full. Prove using Aggregate, Accounting, or Potential method that n pushes take O(n) total time. What changes if capacity grows by +1 instead?',
      hints: [
        'Resizes happen at capacities 1, 2, 4, 8, …, n/2. Sum that geometric series!',
        'With +1 growth, copies are 1 + 2 + … + (n−1) ≈ n²/2.',
      ],
      approaches: [
        { name: 'Doubling (×2)', tag: 'Optimal', time: 'O(1) amortized', space: 'O(n)', explanation: 'Total copies < n + n inserts < 2n → O(1) average per push.' },
        { name: 'Fixed Step (+1)', tag: 'Brute', time: 'O(n) amortized', space: 'O(n)', explanation: 'Total work = n²/2 → O(n) average per push.' },
      ],
      keyTakeaway: 'Multiply capacity by a constant (> 1) to stay O(1) amortized; adding a constant turns it into O(n)!',
      timeComplexity: 'O(1) amortized',
      spaceComplexity: 'O(n)',
      codeCpp: `// Doubling capacities for n = 16 inserts:
// Copies at sizes 1, 2, 4, 8 -> 1 + 2 + 4 + 8 = 15 copies (< n)
// Total work = 16 inserts + 15 copies = 31 (< 2n) -> O(1) amortized!`,
    },
    {
      id: 'queue-using-two-stacks',
      title: 'Queue using Two Stacks (O(1) Amortized)',
      lcNumber: 232,
      gfgUrl: 'https://www.geeksforgeeks.org/problems/queue-using-two-stacks/1',
      leetcodeUrl: 'https://leetcode.com/problems/implement-queue-using-stacks/',
      difficulty: 'Easy',
      pattern: 'Amortized O(1)',
      logicSlug: 'amortized-analysis',
      summary: 'A single pop() may cost O(n), yet every element moves from input stack to output stack at most once → O(1) amortized!',
      problemStatement: 'Implement a FIFO queue using only two LIFO stacks supporting push(x) and pop().',
      exampleInput: 'push(1), push(2), pop(), push(3), pop()',
      exampleOutput: '1, 2',
      constraints: ['1 ≤ operations ≤ 10⁵'],
      hints: [
        'If you transfer elements on every push(), push costs O(n).',
        'Instead, push only to `in`. Transfer `in → out` ONLY when `out` is empty!',
      ],
      approaches: [
        { name: 'Costly Push', tag: 'Brute', time: 'O(n) push', space: 'O(n)', explanation: 'Moves everything twice per insert.' },
        { name: 'Lazy Transfer (Optimal)', tag: 'Optimal', time: 'O(1) amortized', space: 'O(n)', explanation: 'Each item is pushed/popped at most twice across its entire lifetime.' },
      ],
      keyTakeaway: 'When you ask "how many times can ONE item ever be moved?", amortized proofs become crystal clear.',
      timeComplexity: 'O(1) amortized',
      spaceComplexity: 'O(n)',
      codeCpp: `class MyQueue {
    stack<int> in, out;
public:
    void push(int x) { in.push(x); }
    int pop() {
        if (in.empty() && out.empty()) return -1;
        if (out.empty()) {
            while (!in.empty()) {
                out.push(in.top());
                in.pop();
            }
        }
        int val = out.top();
        out.pop();
        return val;
    }
};`,
    },

    // --- 9.4 Advanced Complexity ---
    {
      id: 'quick-sort-expected',
      title: 'Quick Sort: Expected O(n log n) vs Worst O(n²)',
      gfgUrl: 'https://www.geeksforgeeks.org/problems/quick-sort/1',
      difficulty: 'Medium',
      pattern: 'Expected Time',
      logicSlug: 'stl-and-advanced',
      summary: 'See how a random pivot avoids O(n²) worst-case splits on sorted inputs, and why C++ std::sort guards with IntroSort.',
      problemStatement: 'Sort an array using Quick Sort. Explain why a fixed last-element pivot degrades to O(n²) on already-sorted arrays and how random pivots achieve expected O(n log n).',
      exampleInput: 'arr = [4, 1, 3, 9, 7]',
      exampleOutput: '[1, 3, 4, 7, 9]',
      constraints: ['1 ≤ arr.size() ≤ 10⁵'],
      hints: [
        'Sorted input + last pivot creates recurrence T(n) = T(n−1) + O(n) = O(n²)!',
        'A random pivot splits near the middle often enough that expected time is O(n log n).',
      ],
      approaches: [
        { name: 'Fixed Pivot', tag: 'Brute', time: 'O(n²) worst', space: 'O(n) worst stack', explanation: 'Hits skewed splits on sorted or all-equal arrays.' },
        { name: 'Randomized Quick Sort', tag: 'Optimal', time: 'O(n log n) expected', space: 'O(log n) expected stack', explanation: 'Defeats sorted worst-case inputs cleanly.' },
      ],
      keyTakeaway: 'C++ std::sort uses IntroSort (QuickSort + HeapSort fallback) to guarantee O(n log n) even in the worst case!',
      timeComplexity: 'O(n log n) avg / O(n²) worst',
      spaceComplexity: 'O(log n) stack',
      codeCpp: `int partition(vector<int>& a, int lo, int hi) {
    int pivotIdx = lo + rand() % (hi - lo + 1);
    swap(a[pivotIdx], a[hi]);
    int pivot = a[hi], i = lo;
    for (int j = lo; j < hi; j++) {
        if (a[j] < pivot) swap(a[i++], a[j]);
    }
    swap(a[i], a[hi]);
    return i;
}
void quickSort(vector<int>& a, int lo, int hi) {
    if (lo >= hi) return;
    int p = partition(a, lo, hi);
    quickSort(a, lo, p - 1);
    quickSort(a, p + 1, hi);
}`,
    },
    {
      id: 'check-cycle-dsu',
      title: 'Cycle Check via DSU (O(α(n)) Amortized)',
      lcNumber: 684,
      gfgUrl: 'https://www.geeksforgeeks.org/problems/detect-cycle-using-dsu/0',
      leetcodeUrl: 'https://leetcode.com/problems/redundant-connection/',
      difficulty: 'Hard',
      pattern: 'Inverse Ackermann O(α(n))',
      logicSlug: 'stl-and-advanced',
      summary: 'Experience the slowest-growing useful function in computer science: path compression + union by rank runs in near-constant O(α(n)).',
      problemStatement: 'Given an undirected graph, detect whether adding an edge creates a cycle (or return the redundant edge) using Disjoint Set Union (Union-Find).',
      exampleInput: 'edges = [[1,2],[1,3],[2,3]]',
      exampleOutput: 'Cycle detected at [2, 3]',
      constraints: ['1 ≤ n ≤ 10⁵'],
      hints: [
        'Without optimizations, `find()` can form a long chain and cost O(n).',
        'Combining Path Compression (`parent[x] = find(parent[x])`) + Union by Rank drops every call to O(α(n)) amortized (≤ 4!).',
      ],
      approaches: [
        { name: 'DFS per Edge', tag: 'Brute', time: 'O(V · E)', space: 'O(V)', explanation: 'Re-traverses the graph for each new edge.' },
        { name: 'DSU (Rank + Compression)', tag: 'Optimal', time: 'O(E · α(V))', space: 'O(V)', explanation: 'Effectively O(E) in real programs because α(V) ≤ 4.' },
      ],
      keyTakeaway: 'Path compression + union by rank flattens trees so deeply that every lookup takes ≤ 4 steps in practice!',
      timeComplexity: 'O(E · α(V))',
      spaceComplexity: 'O(V)',
      codeCpp: `struct DSU {
    vector<int> p, r;
    DSU(int n) : p(n + 1), r(n + 1, 0) { iota(p.begin(), p.end(), 0); }
    int find(int x) { return p[x] == x ? x : p[x] = find(p[x]); } // Path compression
    bool unite(int a, int b) {
        a = find(a); b = find(b);
        if (a == b) return false; // Cycle found!
        if (r[a] < r[b]) swap(a, b);
        p[b] = a;
        if (r[a] == r[b]) r[a]++; // Union by rank
        return true;
    }
};`,
    },
  ],
};
