import type { DsaTopic } from './types';

export const complexityTopic: DsaTopic = {
  slug: 'time-and-space-complexity',
  name: 'Time & Space Complexity',
  shortName: 'Complexity',
  phase: 1,
  phaseLabel: 'Phase 1 · Foundations',
  days: '1–2 Days',
  targetProblems: 6,
  order: 1,
  summary:
    'Big-O, Ω, Θ notations, loop-counting instincts, mathematical amortized analysis proofs, Master Theorem recurrences, and bit manipulation fundamentals.',
  heroTagline: 'Count the real work — never guess growth rates blindly.',
  prerequisites: ['Basic loops & recursion', 'Logarithms & geometric series'],
  coreIdeas: [
    'Big-O (upper), Big-Ω (lower), Big-Θ (tight)',
    'Amortized vs Average-case distinction',
    'Dynamic array doubling proof: O(1) amortized',
    'Recurrence trees & Master Theorem',
    'Bitwise parity, set-bit clearing & XOR cancellation',
  ],
  conceptMap: {
    overview:
      'Start with asymptotic bounds to measure algorithm growth, move into real loop/recurrence counting, and master amortized proofs for data structures like vectors, queues, and DSU.',
    nodes: [
      {
        id: 'notations',
        label: 'Asymptotic Bounds',
        layer: 'Foundation',
        role: 'Big-O (upper bound), Big-Ω (lower bound), and Big-Θ (tight bound) formalize how runtime and memory scale as input n grows.',
        tags: ['O(f(n))', 'Ω(f(n))', 'Θ(f(n))'],
        logicSlug: 'asymptotic-notations',
        x: 20,
        y: 16,
      },
      {
        id: 'loops',
        label: 'Loop & Pattern Counting',
        layer: 'Foundation',
        role: 'Don’t guess "nested loop = O(n²)". Multiply/divide loops give O(log n), triangular sums give O(n²), and harmonic loops give O(n log n).',
        tags: ['O(log n)', 'O(n log n)', 'Harmonic'],
        logicSlug: 'complexity-patterns',
        x: 68,
        y: 16,
      },
      {
        id: 'amortized',
        label: 'Amortized Analysis',
        layer: 'Pattern',
        role: 'No probability required: average the total cost across a worst-case sequence of n operations so rare O(n) resizes amortize to O(1).',
        tags: ['Vector', '2-Stack Queue', 'DSU'],
        logicSlug: 'amortized-analysis',
        x: 26,
        y: 45,
      },
      {
        id: 'master',
        label: 'Master Theorem',
        layer: 'Pattern',
        role: 'Solve divide-and-conquer recurrences T(n) = aT(n/b) + f(n) by comparing recursive branching work against combine work f(n).',
        tags: ['T(n)=aT(n/b)+f(n)', 'Merge Sort'],
        logicSlug: 'master-theorem',
        x: 72,
        y: 45,
      },
      {
        id: 'bits',
        label: 'Bit Manipulation',
        layer: 'Technique',
        role: 'O(1)-space integer tricks: x & (x-1) clears the lowest set bit, XOR cancels duplicates, and shifts replace powers of 2.',
        tags: ['XOR', 'n & (n-1)', 'Masks'],
        logicSlug: 'bit-manipulation',
        x: 50,
        y: 78,
      },
    ],
    edges: [
      { from: 'notations', to: 'loops', label: 'measure code' },
      { from: 'notations', to: 'amortized', label: 'sequence bound' },
      { from: 'loops', to: 'master', label: 'recursive cost' },
      { from: 'amortized', to: 'bits', label: 'binary counter' },
    ],
  },
  logics: [
    {
      slug: 'asymptotic-notations',
      title: 'Asymptotic Notations (O, Ω, Θ)',
      subtitle: 'Upper, Lower & Tight Growth Bounds',
      summary:
        'Big-O tells you how bad growth can get, Big-Ω gives the minimum work required, and Big-Θ pins the exact order when both match.',
      intuition:
        'When n hits 10⁶, constants and lower-order terms become noise. Asymptotic notation ignores machine speed and isolates the dominant shape of the growth curve: constant, logarithmic, linear, linearithmic, quadratic, or exponential.',
      whenToUse: [
        'Use Big-O when guaranteeing a worst-case SLA against constraints (e.g. n ≤ 10⁵ demands O(n log n) or better).',
        'Use Big-Ω for best-case bounds or information-theoretic lower bounds (e.g. comparison sorting is Ω(n log n)).',
        'Use Big-Θ when an algorithm executes the exact same order on every input of size n.',
      ],
      keyInvariants: [
        'Drop constant factors: O(2n) → O(n), O(500) → O(1).',
        'Drop lower-order terms: O(n² + n log n + 100) → O(n²).',
        'Keep separate variables for separate inputs: O(n + m), not O(n), when iterating two distinct arrays or graph V + E.',
      ],
      pitfalls: [
        'Confusing "worst case" with Big-O: Big-O is a bound concept, not a synonym for worst-case.',
        'Forgetting auxiliary recursion stack space (DFS on a skewed tree takes O(n) space!).',
        'Ignoring string/array slicing costs inside loops.',
      ],
      timeComplexity: 'Framework (O(1) → O(2ⁿ))',
      spaceComplexity: 'Auxiliary + Recursion Stack',
      templateTitle: 'Constraint-to-Complexity Cheat Table',
      templateCpp: `// Typical CP / Interview rule of thumb (~10^8 ops / sec):
// n <= 20       -> O(2^n) or O(n!)    (Backtracking / Bitmask DP)
// n <= 500      -> O(n^3)             (Floyd-Warshall / Interval DP)
// n <= 5,000    -> O(n^2)             (Nested DP / Pair checks)
// n <= 2*10^5   -> O(n log n)         (Sorting / Heap / SegTree / BS)
// n <= 10^6     -> O(n)               (Two Pointers / HashMap / Kadane)
// n <= 10^18    -> O(log n) or O(1)   (Binary Search / Math / Bitwise)`,
      templatePython: `# Rule of thumb for interview constraints:
# n <= 20       -> O(2^n) / O(n!)      Backtracking, bitmask DP
# n <= 500      -> O(n^3)              Floyd-Warshall, 3-loop DP
# n <= 5,000    -> O(n^2)              Pair comparisons, 2D DP
# n <= 2e5      -> O(n log n)          Sort, heap, divide & conquer
# n <= 1e6      -> O(n)                Two pointers, sliding window, hash
# n <= 1e18     -> O(log n) / O(1)     Binary search, math formulas`,
      flowOverview: 'Follow this 4-step pipeline whenever evaluating any function in an interview.',
      flowSteps: [
        {
          step: 1,
          title: 'Identify Input Variables',
          state: 'n, m, V, E',
          input: 'Function signature',
          output: 'Distinct scaling parameters',
          detail: 'Never collapse independent sizes (like matrix R × C or graph V + E) into a single n prematurely.',
          complexity: 'Scope',
          intensity: 30,
        },
        {
          step: 2,
          title: 'Count Loop & Call Work',
          state: 'Iterations × Body',
          input: 'Loops & recursive calls',
          output: 'Exact operation sum',
          detail: 'Express how many times the innermost statement executes as a sum or recurrence in terms of n.',
          complexity: 'Sum',
          intensity: 62,
        },
        {
          step: 3,
          title: 'Simplify Dominant Term',
          state: 'Drop constants',
          input: 'e.g. 3n² + 12n + 7',
          output: 'Θ(n²)',
          detail: 'Keep only the fastest-growing term as n → ∞. Check base of logs cancels to a constant factor.',
          complexity: 'Simplify',
          intensity: 80,
        },
        {
          step: 4,
          title: 'Check Memory & Stack',
          state: 'Aux + Call Stack',
          input: 'Allocations & recursion depth',
          output: 'Space complexity',
          detail: 'Measure extra space beyond input (unless output counts). Include recursion depth for DFS/divide-and-conquer.',
          complexity: 'Space',
          intensity: 95,
        },
      ],
      relatedQuestionIds: ['big-o-basics', 'loop-complexity-analysis'],
    },
    {
      slug: 'complexity-patterns',
      title: 'Quick Complexity Patterns',
      subtitle: 'Counting Loops Without Blind Guessing',
      summary:
        'Recognize multiplicative loops (log n), harmonic loops (n log n), shrinking windows (n), and multi-branch recursion instantly.',
      intuition:
        'Two nested loops do not automatically equal O(n²). If an inner pointer never resets backward (two pointers / sliding window), total inner iterations across the whole outer loop are at most n — so the whole loop is O(n)!',
      whenToUse: [
        'When auditing a nested loop for hidden O(n) or O(n log n) behavior.',
        'When a loop variable doubles/halves each step: 1, 2, 4, 8, …, n → k = log₂ n.',
        'When checking total work of harmonic sieve loops: n/1 + n/2 + n/3 + … + n/n = O(n log n).',
      ],
      keyInvariants: [
        'Multiplicative step (i *= 2 or i /= 2) runs Θ(log n) times.',
        'Monotonic inner pointer (j only increments) contributes O(n) TOTAL, not O(n) per outer step.',
        'Sieve of Eratosthenes runs in O(n log log n) because it only iterates primes.',
      ],
      pitfalls: [
        'Assuming any two while-loops inside each other are O(n²) (Sliding Window is O(n)!).',
        'Assuming O(n log n) means "must be sorting" — inner harmonic loops also yield n log n.',
      ],
      timeComplexity: 'O(log n) / O(n) / O(n log n) / O(n²)',
      spaceComplexity: 'Typically O(1)',
      templateTitle: 'Common Loop Shapes',
      templateCpp: `// 1. O(log n) — doubling step
for (int i = 1; i <= n; i *= 2) { /* O(1) */ }

// 2. O(n log n) — harmonic series (n + n/2 + n/3 + ... + 1)
for (int i = 1; i <= n; i++)
    for (int j = i; j <= n; j += i) { /* O(1) */ }

// 3. O(n) — monotonic inner pointer (each index visited <= 2 times)
int l = 0;
for (int r = 0; r < n; r++) {
    while (l <= r && windowInvalid()) l++;
}`,
      templatePython: `# 1. O(log n) — halving / doubling
i = 1
while i <= n:
    i *= 2

# 2. O(n log n) — harmonic series
for i in range(1, n + 1):
    for j in range(i, n + 1, i):
        pass

# 3. O(n) — monotonic sliding window
l = 0
for r in range(n):
    while l <= r and window_invalid():
        l += 1`,
      flowOverview: 'Compare how growth rates diverge as input jumps from 10 to 10,000.',
      flowSteps: [
        { step: 1, title: 'O(1) Constant', state: '1 op', input: 'n = 10⁴', output: '1 step', detail: 'Array index access, bitwise mask, hash table lookup.', complexity: 'O(1)', intensity: 12 },
        { step: 2, title: 'O(log n) Halving', state: '14 ops', input: 'n = 10⁴', output: '≈14 steps', detail: 'Binary search or repeated i *= 2 loops.', complexity: 'O(log n)', intensity: 28 },
        { step: 3, title: 'O(n) Single Pass', state: '10⁴ ops', input: 'n = 10⁴', output: '10,000 steps', detail: 'Linear scan, prefix sum, monotonic two pointers.', complexity: 'O(n)', intensity: 52 },
        { step: 4, title: 'O(n log n) Divide', state: '1.4×10⁵ ops', input: 'n = 10⁴', output: '≈140,000 steps', detail: 'Merge sort, heap building + pops, harmonic nested loops.', complexity: 'O(n log n)', intensity: 76 },
        { step: 5, title: 'O(n²) Pairs', state: '10⁸ ops', input: 'n = 10⁴', output: '100M steps (borderline TLE)', detail: 'All-pairs nested loops without pruning or hashing.', complexity: 'O(n²)', intensity: 100 },
      ],
      relatedQuestionIds: ['loop-complexity-analysis'],
    },
    {
      slug: 'amortized-analysis',
      title: 'Amortized Analysis',
      subtitle: 'Rare Expensive Ops Spread Over a Sequence',
      summary:
        'Average cost per operation over a worst-case sequence — NO probability assumptions required. Classic proof: dynamic array doubling.',
      intuition:
        'Amortized analysis does NOT make a resize cheap. A single push_back() resize still costs O(n). Instead, it proves that doubling makes resizes exponentially rare (only O(log n) of them across n inserts), and their total copy sum is 1 + 2 + 4 + … + n < 2n = O(n), so cost per insert is O(1).',
      whenToUse: [
        'Dynamic array (std::vector / Python list) push_back / append with geometric growth.',
        'Queue implemented with two stacks (each item transfers stack1 → stack2 at most once).',
        'Binary counter increments (bit k flips once every 2^k steps).',
        'Hash table resizing and DSU (Union-Find) with path compression + union by rank: O(α(n)).',
      ],
      keyInvariants: [
        'One resize costs O(n), number of resizes is O(log n), total copy work is O(n), amortized cost per push_back is O(1).',
        'Growing by a constant (+c) instead of multiplying (×2) turns total copying into 1+2+…+(n−1) = O(n²) → O(n) amortized!',
        'Average-case depends on input probability distribution; Amortized holds for ANY worst-case sequence.',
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
      templatePython: `# Queue using two stacks — O(1) amortized per operation
class MyQueue:
    def __init__(self):
        self.inp = []
        self.out = []

    def push(self, x: int) -> None:
        self.inp.append(x)

    def pop(self) -> int:
        if not self.out:
            while self.inp:
                self.out.append(self.inp.pop())
        return self.out.pop()`,
      flowOverview: 'Watch how geometric doubling accumulates cheap inserts and absorbs rare copy spikes.',
      flowSteps: [
        { step: 1, title: 'Normal Insert (cap=1..8)', state: 'Free slot', input: 'push_back(x)', output: 'Cost = 1', detail: 'Most insertions write directly into the next open cell in O(1) time.', complexity: 'O(1)', intensity: 18 },
        { step: 2, title: 'Resize Spike (full cap)', state: 'Double cap', input: 'size == cap', output: 'Copy all elements', detail: 'Allocate 2× buffer and copy existing elements — ONE single insert costs O(n).', complexity: 'O(n) spike', intensity: 98 },
        { step: 3, title: 'Count Resize Events', state: '1,2,4,8…n', input: 'n insertions', output: 'O(log n) resizes', detail: 'Because capacity multiplies by 2, resize spikes become twice as rare each time.', complexity: 'O(log n) count', intensity: 40 },
        { step: 4, title: 'Geometric Series Sum', state: '1+2+4+…+2ᵏ', input: 'All copy spikes', output: '< 2n copies', detail: 'Total work across n inserts = n (writes) + <2n (copies) < 3n = O(n).', complexity: 'O(n) total', intensity: 65 },
        { step: 5, title: 'Divide by n Ops', state: 'T(n) / n', input: '3n / n', output: 'O(1) amortized', detail: 'Amortized cost per operation is strictly bounded by a constant for every sequence.', complexity: 'O(1) amortized', intensity: 22 },
      ],
      relatedQuestionIds: ['dynamic-array-amortized'],
    },
    {
      slug: 'master-theorem',
      title: 'Master Theorem & Recurrences',
      subtitle: 'T(n) = aT(n/b) + f(n)',
      summary:
        'A fast cookbook to solve divide-and-conquer recurrences by comparing recursive subproblem leaves against the non-recursive combine work f(n).',
      intuition:
        'Every recursion tree balances two forces: branching at the leaves (n^(log_b a)) and combining work at the root (f(n)). Whichever side dominates wins; when they tie, multiply by the tree height log n!',
      whenToUse: [
        'Merge Sort: T(n) = 2T(n/2) + O(n) → tie (Case 2) → O(n log n).',
        'Binary Search: T(n) = T(n/2) + O(1) → tie (Case 2) → O(log n).',
        'Karatsuba multiplication: T(n) = 3T(n/2) + O(n) → leaves win (Case 1) → O(n^1.585).',
      ],
      keyInvariants: [
        'Compute c_crit = log_b(a) and compare f(n) against n^(c_crit).',
        'Case 1 (Leaves dominate): f(n) = O(n^(c_crit - ε)) ⇒ T(n) = Θ(n^(c_crit)).',
        'Case 2 (Balanced tie): f(n) = Θ(n^(c_crit)) ⇒ T(n) = Θ(n^(c_crit) log n).',
        'Case 3 (Root dominates): f(n) = Ω(n^(c_crit + ε)) + regularity ⇒ T(n) = Θ(f(n)).',
      ],
      pitfalls: [
        'Forgetting the ε gap required for Case 1 and Case 3 (e.g. f(n) = n log n vs n is NOT Case 3 — it uses extended Case 2: n log² n!).',
        'Applying Master Theorem to subtractive recurrences like T(n) = T(n-1) + T(n-2) (Fibonacci is O(2ⁿ), use recursion tree!).',
      ],
      timeComplexity: 'Θ(n^log_b a) / Θ(n^log_b a log n) / Θ(f(n))',
      spaceComplexity: 'Recursion depth O(log_b n)',
      templateTitle: 'Master Theorem Quick Examples',
      templateCpp: `// T(n) = a * T(n/b) + f(n),   compare f(n) with n^(log_b(a))

// Binary Search: T(n) = 1*T(n/2) + O(1)
//   log_2(1) = 0 -> n^0 = 1 == f(n)  [Case 2] -> O(log n)

// Merge Sort:    T(n) = 2*T(n/2) + O(n)
//   log_2(2) = 1 -> n^1 = n == f(n)  [Case 2] -> O(n log n)

// Build Heap? No, tree traversal: T(n) = 2*T(n/2) + O(1)
//   log_2(2) = 1 -> n^1 > 1          [Case 1] -> O(n)`,
      templatePython: `# T(n) = a * T(n/b) + f(n)
# Compare f(n) with n ** log_b(a):
#   Binary Search: T(n) = 1*T(n/2) + O(1)  -> Case 2 -> O(log n)
#   Merge Sort:    T(n) = 2*T(n/2) + O(n)  -> Case 2 -> O(n log n)
#   DFS on tree:   T(n) = 2*T(n/2) + O(1)  -> Case 1 -> O(n)`,
      flowOverview: 'Resolve divide-and-conquer recurrences in three crisp checks.',
      flowSteps: [
        { step: 1, title: 'Extract a, b, f(n)', state: 'a≥1, b>1', input: 'T(n) = 2T(n/2) + n', output: 'a=2, b=2, f(n)=n', detail: 'a is subproblem count, b is shrink factor, f(n) is split/merge cost per call.', complexity: 'Setup', intensity: 25 },
        { step: 2, title: 'Compute Leaf Work', state: 'n^(log_b a)', input: 'log_2(2) = 1', output: 'n¹ = n', detail: 'Total leaf nodes across the recursion tree scale as n^(log_b a).', complexity: 'Leaves', intensity: 58 },
        { step: 3, title: 'Compare With Root', state: 'f(n) vs n^(c)', input: 'n vs n', output: 'Case 2 (Balanced)', detail: 'Every level does equal work, so multiply level work by tree height log n.', complexity: 'Compare', intensity: 88 },
        { step: 4, title: 'State Tight Bound', state: 'Θ(n log n)', input: 'Case 2 formula', output: 'T(n) = Θ(n log n)', detail: 'Confirm space separately using max recursion depth O(log n) + aux buffers.', complexity: 'Result', intensity: 72 },
      ],
      relatedQuestionIds: ['big-o-basics'],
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
        'a ^ a = 0 and a ^ 0 = a (XOR is commutative & associative).',
        'n & (n - 1) strips the rightmost 1-bit.',
        'n & -n isolates the rightmost 1-bit (used inside Fenwick Trees!).',
      ],
      pitfalls: [
        'Operator precedence trap: == binds tighter than & in C++/Python! Always wrap `(n & 1) == 0`.',
        'Signed overflow when shifting `1 << 31` on 32-bit int; use `1LL << k` for 64-bit masks.',
        'Forgetting `n > 0` check in Power of Two (0 and negatives fail!).',
      ],
      timeComplexity: 'O(1) per bitwise op',
      spaceComplexity: 'O(1)',
      templateTitle: 'Core Bitwise Cheat Sheet',
      templateCpp: `// Check k-th bit:          (n >> k) & 1
// Set k-th bit:            n | (1LL << k)
// Clear k-th bit:          n & ~(1LL << k)
// Toggle k-th bit:         n ^ (1LL << k)
// Clear lowest set bit:    n = n & (n - 1)
// Isolate lowest set bit:  n & (-n)
// Power of two check:      n > 0 && (n & (n - 1)) == 0`,
      templatePython: `# Check k-th bit:         (n >> k) & 1
# Set k-th bit:           n | (1 << k)
# Clear k-th bit:         n & ~(1 << k)
# Toggle k-th bit:        n ^ (1 << k)
# Clear lowest set bit:   n &= n - 1
# Isolate lowest set bit: n & -n
# Power of two check:     n > 0 and (n & (n - 1)) == 0`,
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
    {
      id: 'big-o-basics',
      title: 'Big-O & Time-Space Tradeoff',
      difficulty: 'Theory',
      pattern: 'Asymptotic Notations',
      logicSlug: 'asymptotic-notations',
      defaultSolved: true,
      summary: 'Distinguish O, Ω, Θ and reason about trading extra hash memory for faster lookup speed.',
      problemStatement:
        'Given an algorithm running in T(n) = 4n² + 12n + 50, derive its Big-O, Big-Ω, and Big-Θ bounds. Then compare brute-force vs hashmap solutions for Two Sum in terms of time-space tradeoff.',
      hints: [
        'Drop constants (4, 12, 50) and lower-order terms (12n, 50).',
        'When upper and lower bounds match the same function f(n), the tight bound is Θ(f(n)).',
        'A hashmap trades O(n) extra space to drop lookup time from O(n) to O(1) expected.',
      ],
      approaches: [
        { name: 'Asymptotic Simplification', tag: 'Theory', time: 'Θ(n²)', space: 'Depends on aux', explanation: '4n² dominates for all large n, so T(n) = O(n²), Ω(n²), and Θ(n²).' },
        { name: 'Time-Space Tradeoff (Two Sum)', tag: 'Optimal', time: 'O(n)', space: 'O(n)', explanation: 'Brute force uses O(n²) time and O(1) space. HashMap invests O(n) memory to cut runtime to O(n).' },
      ],
      keyTakeaway: 'Always state both time and auxiliary space complexity (including recursion stack).',
      timeComplexity: 'Θ(n²)',
      spaceComplexity: 'O(1) vs O(n)',
      codeCpp: `// Common Big-O growth ordering:
// O(1) < O(log n) < O(sqrt(n)) < O(n) < O(n log n) < O(n^2) < O(2^n) < O(n!)`,
      codePython: `# Growth ordering from fastest to slowest:
# O(1) < O(log n) < O(sqrt(n)) < O(n) < O(n log n) < O(n^2) < O(2^n) < O(n!)`,
    },
    {
      id: 'loop-complexity-analysis',
      title: 'Analyze Tricky Nested Loops',
      difficulty: 'Theory',
      pattern: 'Complexity Patterns',
      logicSlug: 'complexity-patterns',
      defaultSolved: true,
      summary: 'Determine exact complexity when inner loops double, follow harmonic steps, or share a monotonic pointer.',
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
      codePython: `# (a) O(log n)
i = 1
while i <= n:
    work()
    i *= 2

# (b) O(n log n) — Harmonic sum
for i in range(1, n + 1):
    for j in range(i, n + 1, i):
        work()`,
    },
    {
      id: 'dynamic-array-amortized',
      title: 'Dynamic Array push_back() Proof',
      difficulty: 'Theory',
      pattern: 'Amortized Analysis',
      logicSlug: 'amortized-analysis',
      defaultSolved: true,
      summary: 'Prove mathematically why geometric doubling gives O(1) amortized append while +k constant growth gives O(n).',
      problemStatement:
        'Start with an empty vector of capacity 1. When full, double its capacity and copy all elements. Prove the amortized cost of push_back() over n insertions, and contrast it with increasing capacity by +1 each time.',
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
      codePython: `# Doubling proof summary:
# One resize cost          -> O(n)
# Number of resizes        -> O(log n)
# Total resize copy work   -> O(n)
# Amortized cost / insert  -> O(1)`,
    },
    {
      id: 'count-set-bits',
      title: 'Number of 1 Bits',
      lcNumber: 191,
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
      timeComplexity: 'O(k) where k = set bits',
      spaceComplexity: 'O(1)',
      codeCpp: `class Solution {
public:
    int hammingWeight(uint32_t n) {
        int count = 0;
        while (n != 0) {
            n &= (n - 1);
            count++;
        }
        return count;
    }
};`,
      codePython: `def hammingWeight(n: int) -> int:
    count = 0
    while n:
        n &= n - 1
        count += 1
    return count`,
    },
    {
      id: 'power-of-two',
      title: 'Power of Two',
      lcNumber: 231,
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
      codePython: `def isPowerOfTwo(n: int) -> bool:
    return n > 0 and (n & (n - 1)) == 0`,
    },
    {
      id: 'single-number',
      title: 'Single Number',
      lcNumber: 136,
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
        { name: 'XOR Accumulator', tag: 'Optimal', time: 'O(n)', space: 'O(1)', explanation: 'Because XOR is commutative and associative, all paired values cancel to 0 leaving the unique number.' },
      ],
      keyTakeaway: 'XOR acts like modular addition mod 2 — duplicates annihilate each other.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      codeCpp: `int singleNumber(vector<int>& nums) {
    int ans = 0;
    for (int x : nums) ans ^= x;
    return ans;
}`,
      codePython: `def singleNumber(nums: list[int]) -> int:
    ans = 0
    for x in nums:
        ans ^= x
    return ans`,
    },
  ],
};
