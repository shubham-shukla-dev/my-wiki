import type { DsaTopic } from './types';

export const hashingTopic: DsaTopic = {
  slug: 'hashmap-and-hashset',
  name: 'HashMap & HashSet',
  shortName: 'Hashing',
  phase: 2,
  phaseLabel: 'Phase 2 · Core Data Structures',
  days: '2 Days',
  targetProblems: 16,
  order: 8,
  summary:
    'Hash table internals (chaining, open addressing, load factor, rehashing), C++ unordered_map vs map, anti-hash custom_hash (splitmix64), streak roots, prefix sum/XOR/mod + HashMap combos, custom grouping keys, and 4Sum II meet-in-the-middle.',
  heroTagline: 'Whenever lookup dominates your runtime, ask: what key unlocks O(1)?',
  workedExample: {
    title: 'Longest Consecutive Sequence Without Sorting',
    analogy:
      'Imagine shuffled numbered playing cards on a table. To count the longest straight without sorting, ONLY start counting from cards whose left neighbor (x − 1) is missing — so you never recount the middle of a run!',
    input: 'nums = [100, 4, 200, 1, 3, 2]',
    steps: [
      'Drop all values into an unordered_set: {1, 2, 3, 4, 100, 200}.',
      'Check 4: is 3 in the set? Yes → skip! Same for 3 and 2.',
      'Check 1: is 0 in the set? NO → count upward: 1 → 2 → 3 → 4 (length 4)!',
      'Check 100 & 200: both length 1.',
    ],
    output: '4 (sequence [1, 2, 3, 4])',
    whyItClicks:
      'Skipping non-roots ensures every number is scanned at most twice → strict O(n) average instead of O(n log n) sorting.',
  },
  prerequisites: ['Arrays & Prefix Sums', 'Basic Strings'],
  coreIdeas: [
    'Chaining, load factor, rehashing & C++ unordered_map vs map',
    'Anti-hash custom_hash (splitmix64) prevents worst-case O(n²)',
    'HashSet sequence roots (skip x if x − 1 exists)',
    'Prefix sum / XOR / mod + HashMap (frequency vs first-seen index)',
    'Canonical grouping keys & Meet-in-the-Middle pair hashing',
  ],
  conceptMap: {
    overview:
      'Start with how hash tables store keys and avoid collisions, then master the three high-yield interview patterns: streak roots, prefix + HashMap, and smart grouping keys.',
    nodes: [
      {
        id: 'h-int',
        step: 1,
        label: 'Hash Internals',
        layer: 'Foundation',
        role: 'Buckets, chaining, load factor, unordered_map vs map & splitmix64.',
        tags: ['O(1) avg', 'Safe Hash'],
        logicSlug: 'hash-internals',
        x: 18,
        y: 26,
      },
      {
        id: 'h-streak',
        step: 2,
        label: 'Complements & Streaks',
        layer: 'Pattern',
        role: 'Two Sum, window distinct count, duplicates, and sequence roots.',
        tags: ['HashSet', 'Window'],
        logicSlug: 'hash-streak-pattern',
        x: 52,
        y: 20,
      },
      {
        id: 'h-pref',
        step: 3,
        label: 'Prefix + HashMap',
        layer: 'Technique',
        role: 'Subarrays with sum K, 0-sum, div by K, and XOR K in O(n).',
        tags: ['mp[0]=1', 'Mod'],
        logicSlug: 'prefix-plus-hash',
        x: 34,
        y: 74,
      },
      {
        id: 'h-key',
        step: 4,
        label: 'Keys & Grouping',
        layer: 'Application',
        role: 'Anagram keys, Sudoku boxes, 4Sum II meet-in-the-middle, Top-K.',
        tags: ['Key Design', 'MITM'],
        logicSlug: 'grouping-and-keys',
        x: 74,
        y: 72,
      },
    ],
    edges: [
      { from: 'h-int', to: 'h-streak', label: 'O(1) lookup' },
      { from: 'h-streak', to: 'h-pref', label: 'store prefixes' },
      { from: 'h-streak', to: 'h-key', label: 'design keys' },
    ],
  },
  logics: [
    {
      slug: 'hash-internals',
      title: 'Hash Internals & Anti-Hash Safety',
      subtitle: 'Buckets · Chaining · Load Factor · splitmix64',
      summary:
        'Understand how hash(key) % bucketCount achieves average O(1) lookup, when C++ unordered_map degrades to O(n²), and how a 5-line custom_hash fixes it permanently.',
      intuition:
        'Think of a hash table as a shelf of numbered mailboxes. A good hash spreads keys evenly across mailboxes; a bad (or hacked) hash drops every key into mailbox #0, turning O(1) lookup into a slow linked-list scan!',
      whenToUse: [
        'Fast average O(1) membership checks or key-value counting',
        'Use std::map when you need sorted keys or guaranteed worst-case O(log n)',
        'Use custom splitmix64 hash in competitive programming to block collision hacks',
      ],
      keyInvariants: [
        'Load factor α = size / buckets; when α exceeds max_load_factor (~1.0), C++ doubles buckets and rehashes.',
        'Calling mp[missingKey] silently INSERTS a default 0! Use mp.find(k) != mp.end() when only checking existence.',
      ],
      pitfalls: [
        'Using mp[key] inside a read loop bloats memory and corrupts mp.size() / mp.count() checks.',
        'Default std::hash<int> on GCC is literally the identity function x → x (trivially hackable to O(n²)!).',
      ],
      timeComplexity: 'O(1) avg / O(n) worst',
      spaceComplexity: 'O(n)',
      templateTitle: 'Contest-Safe C++ custom_hash (splitmix64)',
      templateCpp: `struct CustomHash {
    static uint64_t splitmix64(uint64_t x) {
        x += 0x9e3779b97f4a7c15;
        x = (x ^ (x >> 30)) * 0xbf58476d1ce4e5b9;
        x = (x ^ (x >> 27)) * 0x94d049bb133111eb;
        return x ^ (x >> 31);
    }
    size_t operator()(uint64_t x) const {
        static const uint64_t FIXED_RANDOM =
            chrono::steady_clock::now().time_since_epoch().count();
        return splitmix64(x + FIXED_RANDOM);
    }
};

unordered_map<long long, int, CustomHash> safeMap;`,
      flowOverview: 'Map any key to a bucket index, resolve rare collisions via chaining, and rehash when load grows.',
      flowSteps: [
        { step: 1, title: 'Hash Key', state: 'h(k) % B', input: 'key', output: 'bucket index', detail: 'Spread keys uniformly across B buckets.', complexity: 'O(1)', intensity: 38 },
        { step: 2, title: 'Chain / Probe', state: 'compare exact key', input: 'bucket slot', output: 'value or insert', detail: 'Expected chain length stays O(1) while α <= 1.', complexity: 'O(1) avg', intensity: 68 },
        { step: 3, title: 'Rehash on Full', state: 'B → 2B', input: 'α > 1.0', output: 'fresh table', detail: 'Doubling keeps amortized insert time O(1).', complexity: 'Amortized O(1)', intensity: 90 },
      ],
    },
    {
      slug: 'hash-streak-pattern',
      title: 'Complements, Windows & Sequence Roots',
      subtitle: 'Turn Pair & Streak Scans from O(n²) into O(n)',
      summary:
        'Check complements (target − x) on the fly, track distinct window counts cleanly, and start consecutive streak expansion ONLY at roots where (x − 1) is absent.',
      intuition:
        'If (x − 1) already sits in the set, then x is in the middle of someone else\'s sequence — skip it! Every streak gets walked strictly once from its smallest number.',
      whenToUse: [
        'Two Sum / complement lookup in unsorted arrays',
        'Longest Consecutive Sequence in O(n)',
        'Distinct elements or duplicate check inside a sliding window of size k',
      ],
      keyInvariants: [
        'In Two Sum, check target − a[i] BEFORE inserting a[i] so an element never pairs with itself.',
        'In window distinct counts, erase a key from the map the moment its frequency hits 0!',
      ],
      pitfalls: [
        'Iterating over raw nums (with duplicates) instead of the deduplicated unordered_set in Longest Consecutive Sequence.',
        'Forgetting mp.erase(key) when freq drops to 0 makes mp.size() report wrong distinct counts!',
      ],
      timeComplexity: 'O(n) avg',
      spaceComplexity: 'O(n)',
      templateTitle: 'Longest Consecutive Sequence (Root-Only Scan)',
      templateCpp: `unordered_set<int> s(nums.begin(), nums.end());
int best = 0;
for (int x : s) {
    if (!s.count(x - 1)) { // only true start of a run!
        int cur = x;
        while (s.count(cur + 1)) cur++;
        best = max(best, cur - x + 1);
    }
}`,
      flowOverview: 'Only start expanding streaks from values with no left neighbor.',
      flowSteps: [
        { step: 1, title: 'Deduplicate Set', state: 'O(n)', input: 'nums', output: 'unique lookup', detail: 'Removes duplicate starting work automatically.', complexity: 'O(n)', intensity: 40 },
        { step: 2, title: 'Expand Roots Only', state: '!s.count(x - 1)', input: 'x', output: 'run length', detail: 'Every number enters the while loop at most once.', complexity: 'O(n) total', intensity: 92 },
      ],
    },
    {
      slug: 'prefix-plus-hash',
      title: 'Prefix Sum / XOR / Mod + HashMap',
      subtitle: 'Subarray Queries That Beat Negatives',
      summary:
        'Whenever negative numbers break sliding window, compute running prefix sums (or XORs) and look up earlier matching prefixes in a HashMap in O(1).',
      intuition:
        'Subarray (l..r] sums to K iff pref[r] − pref[l] == K, which rearranges directly into "have I already seen pref[r] − K earlier?"',
      whenToUse: [
        'COUNT subarrays with sum K / 0-sum / XOR K → store FREQUENCY mp[pref]++ with mp[0] = 1',
        'LONGEST subarray with sum K / 0-sum → store FIRST INDEX with firstIdx[0] = −1 (never overwrite!)',
        'Subarray sum divisible by K → hash normalized remainder ((sum % k) + k) % k',
      ],
      keyInvariants: [
        'Seed count map with mp[0] = 1 so subarrays starting at index 0 are counted.',
        'Seed longest-length map with firstIdx[0] = −1 and ONLY record pref if it is NOT already present!',
      ],
      pitfalls: [
        'C++ % keeps negative sign (-1 % 5 == -1)! Always normalize: ((pref % k) + k) % k.',
        'Using int instead of long long for running prefix sums causes overflow.',
      ],
      timeComplexity: 'O(n) avg',
      spaceComplexity: 'O(n)',
      templateTitle: 'Count vs Longest Subarray Sum K',
      templateCpp: `// A) COUNT subarrays with sum == k:
unordered_map<long long, long long> freq;
freq[0] = 1;
long long pref = 0, count = 0;
for (int x : nums) {
    pref += x;
    if (auto it = freq.find(pref - k); it != freq.end()) count += it->second;
    freq[pref]++;
}

// B) LONGEST subarray with sum == k:
unordered_map<long long, int> first;
first[0] = -1;
pref = 0;
int best = 0;
for (int i = 0; i < (int)nums.size(); i++) {
    pref += nums[i];
    if (auto it = first.find(pref - k); it != first.end()) best = max(best, i - it->second);
    if (!first.count(pref)) first[pref] = i; // keep earliest!
}`,
      flowOverview: 'Watch pref[i] − k instantly match earlier prefixes even with negative numbers.',
      arrayTrace: {
        title: 'Count Subarrays With Sum k = 2 on [1, 1, -1, 1]',
        subtitle: 'Seed freq[0] = 1; add freq[pref − 2] at each step',
        frames: [
          { label: 'i=0 (+1)', values: [1, 1, -1, 1], highlight: [0], note: 'pref=1, need −1 (0). freq={0:1, 1:1}.', stateChips: ['ans = 0'] },
          { label: 'i=1 (+1)', values: [1, 1, -1, 1], highlight: [0, 1], note: 'pref=2, need 0 (freq 1!) → [1,1]! freq[2]=1.', stateChips: ['ans = 1'] },
          { label: 'i=2 (−1)', values: [1, 1, -1, 1], highlight: [2], note: 'pref=1, need −1 (0). freq[1] becomes 2.', stateChips: ['ans = 1'] },
          { label: 'i=3 (+1)', values: [1, 1, -1, 1], highlight: [0, 1, 2, 3], note: 'pref=2, need 0 (1) → [1,1,-1,1]! (also note k=0 hits freq[1]=2).', stateChips: ['ans = 2'] },
        ],
      },
      flowSteps: [
        { step: 1, title: 'Seed Base Case', state: 'mp[0]=1 or first[0]=-1', input: 'empty prefix', output: 'handles start=0', detail: 'Never miss subarrays beginning at index 0.', complexity: 'O(1)', intensity: 35 },
        { step: 2, title: 'Query Complement', state: 'pref - k (or pref ^ k)', input: 'running prefix', output: 'O(1) match', detail: 'Count adds frequency; Longest checks earliest index.', complexity: 'O(1) avg', intensity: 88 },
      ],
    },
    {
      slug: 'grouping-and-keys',
      title: 'Canonical Keys & Meet-in-the-Middle',
      subtitle: 'Group Anything & Split 4-Sum From O(n⁴) to O(n²)',
      summary:
        'Design unambiguous string/integer keys to group anagrams, validate Sudoku boxes in one pass, and split 4-array tuple sums into two O(n²) halves.',
      intuition:
        'When searching across 4 arrays (A + B + C + D == 0), store all O(n²) sums of (A + B) in a HashMap, then probe −(C + D) in O(n²) — cutting n⁴ all the way down to n²!',
      whenToUse: [
        'Group Anagrams (sorted word or "#"-delimited 26-count key)',
        'Valid Sudoku (row/col/box bitmasks or hash sets)',
        '4Sum II across 4 separate arrays (meet-in-the-middle)',
        'Top K Frequent Elements (frequency map + bucket sort or min-heap)',
      ],
      keyInvariants: [
        'Always separate numeric counts with "#" in serialized keys ("1#11" vs "11#1").',
        'Sudoku 3×3 box index is (r / 3) * 3 + (c / 3).',
      ],
      pitfalls: [
        'C++ unordered_map cannot hash std::pair directly without a custom hash functor.',
        'Forgetting integer overflow on A[i] + B[j] (cast to long long when values can be large).',
      ],
      timeComplexity: 'O(n²) for 4Sum II / O(N·L)',
      spaceComplexity: 'O(n²) / O(N·L)',
      templateTitle: '4Sum II Meet-in-the-Middle Skeleton',
      templateCpp: `unordered_map<long long, int> ab;
for (int a : A)
    for (int b : B)
        ab[1LL * a + b]++;

int count = 0;
for (int c : C)
    for (int d : D)
        if (auto it = ab.find(-(1LL * c + d)); it != ab.end())
            count += it->second;`,
      flowOverview: 'Cut 4 nested loops into two separate 2-loop phases linked by a HashMap.',
      flowSteps: [
        { step: 1, title: 'Hash First Half', state: 'A + B', input: 'n² pairs', output: 'freq map', detail: 'Precompute all left-side sums once.', complexity: 'O(n²)', intensity: 55 },
        { step: 2, title: 'Query Negated Second', state: '−(C + D)', input: 'n² pairs', output: 'total tuples', detail: 'Add matching count in O(1) per pair.', complexity: 'O(n²)', intensity: 92 },
      ],
    },
  ],
  questions: [
    // ── 1. hash-internals ───────────────────────────────────────
    {
      id: 'design-hashset',
      title: 'Design HashSet (Separate Chaining)',
      lcNumber: 705,
      leetcodeUrl: 'https://leetcode.com/problems/design-hashset/',
      difficulty: 'Easy',
      pattern: 'Chained Buckets',
      logicSlug: 'hash-internals',
      summary: 'Implement add, remove, and contains from scratch using a prime bucket count and linked-list/vector chains.',
      problemStatement:
        'Design a HashSet without built-in hash table libraries supporting add(key), remove(key), and contains(key).',
      exampleInput: 'add(1), add(2), contains(1), contains(3), remove(2), contains(2)',
      exampleOutput: 'true, false, false',
      hints: ['Pick a prime bucket size like 1009 to reduce clustering.'],
      approaches: [
        {
          name: 'Prime Bucket Chaining',
          tag: 'Optimal',
          time: 'O(1) avg',
          space: 'O(B + n)',
          explanation: 'Each bucket stores colliding keys in a tiny std::list or std::vector.',
        },
      ],
      keyTakeaway: 'Swap-and-pop inside a bucket vector deletes in O(1) once located.',
      timeComplexity: 'O(1) avg',
      spaceComplexity: 'O(B + n)',
      codeCpp: `class MyHashSet {
    static constexpr int B = 1009;
    vector<list<int>> buckets;
    int idx(int key) const { return key % B; }
public:
    MyHashSet() : buckets(B) {}
    void add(int key) {
        auto& chain = buckets[idx(key)];
        if (find(chain.begin(), chain.end(), key) == chain.end()) chain.push_back(key);
    }
    void remove(int key) {
        buckets[idx(key)].remove(key);
    }
    bool contains(int key) {
        const auto& chain = buckets[idx(key)];
        return find(chain.begin(), chain.end(), key) != chain.end();
    }
};`,
    },
    {
      id: 'design-hashmap',
      title: 'Design HashMap (Separate Chaining)',
      lcNumber: 706,
      leetcodeUrl: 'https://leetcode.com/problems/design-hashmap/',
      difficulty: 'Easy',
      pattern: 'Chained Key-Value Pairs',
      logicSlug: 'hash-internals',
      summary: 'Store {key, value} pairs in prime-sized bucket chains for average O(1) put, get, and remove.',
      problemStatement:
        'Design a HashMap without built-in hash table libraries supporting put(key, val), get(key) (or −1), and remove(key).',
      exampleInput: 'put(1,1), put(2,2), get(1), get(3), put(2,1), get(2)',
      exampleOutput: '1, -1, 1',
      hints: ['On put(key, val), always check if key already exists to update in-place instead of duplicating!'],
      approaches: [
        {
          name: 'Prime Bucket Chaining',
          tag: 'Optimal',
          time: 'O(1) avg',
          space: 'O(B + n)',
          explanation: 'Update value if key is found, otherwise append a new pair.',
        },
      ],
      keyTakeaway: 'Never insert duplicate keys into a bucket chain — update existing entries in-place.',
      timeComplexity: 'O(1) avg',
      spaceComplexity: 'O(B + n)',
      codeCpp: `class MyHashMap {
    static constexpr int B = 1009;
    vector<list<pair<int,int>>> buckets;
    int idx(int key) const { return key % B; }
public:
    MyHashMap() : buckets(B) {}
    void put(int key, int val) {
        auto& ch = buckets[idx(key)];
        for (auto& [k, v] : ch) { if (k == key) { v = val; return; } }
        ch.push_back({key, val});
    }
    int get(int key) {
        for (const auto& [k, v] : buckets[idx(key)]) if (k == key) return v;
        return -1;
    }
    void remove(int key) {
        auto& ch = buckets[idx(key)];
        for (auto it = ch.begin(); it != ch.end(); ++it) {
            if (it->first == key) { ch.erase(it); return; }
        }
    }
};`,
    },

    // ── 2. hash-streak-pattern ──────────────────────────────────
    {
      id: 'longest-consecutive-sequence',
      title: 'Longest Consecutive Sequence',
      lcNumber: 128,
      gfgUrl: 'https://www.geeksforgeeks.org/problems/longest-consecutive-subsequence/1',
      leetcodeUrl: 'https://leetcode.com/problems/longest-consecutive-sequence/',
      difficulty: 'Medium',
      pattern: 'HashSet Streak Roots',
      logicSlug: 'hash-streak-pattern',
      summary: 'Find the longest consecutive integer streak in O(n) average time without sorting.',
      problemStatement:
        'Given an unsorted array of integers nums, return the length of the longest consecutive elements sequence in O(n) time.',
      exampleInput: 'nums = [100, 4, 200, 1, 3, 2]',
      exampleOutput: '4',
      hints: [
        'Put all numbers into an unordered_set.',
        'Only count upward from x when (x − 1) is NOT in the set.',
      ],
      approaches: [
        {
          name: 'HashSet Sequence Roots',
          tag: 'Optimal',
          time: 'O(n) avg',
          space: 'O(n)',
          explanation: 'Each distinct integer is visited at most twice.',
        },
      ],
      keyTakeaway: 'Checking !set.count(x - 1) turns an apparent O(n²) loop into linear time.',
      timeComplexity: 'O(n) avg',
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
    {
      id: 'two-sum-hashing',
      title: 'Two Sum (Pair With Given Sum)',
      lcNumber: 1,
      gfgUrl: 'https://www.geeksforgeeks.org/problems/key-pair5616/1',
      leetcodeUrl: 'https://leetcode.com/problems/two-sum/',
      difficulty: 'Easy',
      pattern: 'Complement Lookup',
      logicSlug: 'hash-streak-pattern',
      summary: 'Store seen values mapped to indices; look up (target − nums[i]) before inserting nums[i].',
      problemStatement: 'Return indices (or existence) of two distinct elements whose sum equals target.',
      exampleInput: 'nums = [2, 7, 11, 15], target = 9',
      exampleOutput: '[0, 1]',
      hints: ['Checking BEFORE inserting guarantees you never use the same index twice.'],
      approaches: [
        {
          name: 'One-Pass HashMap',
          tag: 'Optimal',
          time: 'O(n) avg',
          space: 'O(n)',
          explanation: 'Turns pairwise search into a single linear pass.',
        },
      ],
      keyTakeaway: 'Whenever a problem asks for x + y = target, search for target − x in a map.',
      timeComplexity: 'O(n) avg',
      spaceComplexity: 'O(n)',
      codeCpp: `vector<int> twoSum(vector<int>& nums, int target) {
    unordered_map<int, int> seen;
    for (int i = 0; i < (int)nums.size(); i++) {
        int need = target - nums[i];
        if (auto it = seen.find(need); it != seen.end()) {
            return {it->second, i};
        }
        seen[nums[i]] = i;
    }
    return {};
}`,
    },
    {
      id: 'contains-duplicate-ii',
      title: 'Contains Duplicate II (Within Distance k)',
      lcNumber: 219,
      leetcodeUrl: 'https://leetcode.com/problems/contains-duplicate-ii/',
      difficulty: 'Easy',
      pattern: 'Last-Seen Index Map',
      logicSlug: 'hash-streak-pattern',
      summary: 'Track each value\'s most recent index; return true if (i − last[nums[i]]) <= k.',
      problemStatement: 'Return true if there are two distinct indices i, j with nums[i] == nums[j] and |i − j| <= k.',
      exampleInput: 'nums = [1, 2, 3, 1], k = 3',
      exampleOutput: 'true',
      hints: ['Updating last[x] = i automatically drops older farther occurrences.'],
      approaches: [
        {
          name: 'HashMap Last-Seen Index',
          tag: 'Optimal',
          time: 'O(n) avg',
          space: 'O(n)',
          explanation: 'Or cap an unordered_set window at size k for O(k) space.',
        },
      ],
      keyTakeaway: 'Comparing against only the latest occurrence always gives the smallest index gap.',
      timeComplexity: 'O(n) avg',
      spaceComplexity: 'O(n)',
      codeCpp: `bool containsNearbyDuplicate(vector<int>& nums, int k) {
    unordered_map<int, int> last;
    for (int i = 0; i < (int)nums.size(); i++) {
        if (auto it = last.find(nums[i]); it != last.end() && i - it->second <= k) {
            return true;
        }
        last[nums[i]] = i;
    }
    return false;
}`,
    },
    {
      id: 'distinct-elements-every-window',
      title: 'Count Distinct Elements in Every Window of Size K',
      gfgUrl: 'https://www.geeksforgeeks.org/problems/count-distinct-elements-in-every-window/1',
      difficulty: 'Medium',
      pattern: 'Window Frequency Map',
      logicSlug: 'hash-streak-pattern',
      summary: 'Maintain freq map over the k-window and erase keys when their count hits 0 so mp.size() is exact.',
      problemStatement: 'Given an integer array and window size k, return the number of distinct elements in every contiguous subarray of size k.',
      exampleInput: 'arr = [1, 2, 1, 3, 4, 2, 3], k = 4',
      exampleOutput: '[3, 4, 4, 3]',
      hints: ['Erase outgoing key when --freq[out] == 0!'],
      approaches: [
        {
          name: 'Sliding Window + HashMap',
          tag: 'Optimal',
          time: 'O(n) avg',
          space: 'O(k)',
          explanation: 'Add incoming, remove outgoing, read freq.size() in O(1).',
        },
      ],
      keyTakeaway: 'Always erase zero-count keys if you rely on map.size() for distinct count.',
      timeComplexity: 'O(n) avg',
      spaceComplexity: 'O(k)',
      codeCpp: `vector<int> countDistinct(vector<int>& arr, int k) {
    unordered_map<int, int> freq;
    vector<int> ans;
    for (int i = 0; i < (int)arr.size(); i++) {
        freq[arr[i]]++;
        if (i >= k) {
            if (--freq[arr[i - k]] == 0) freq.erase(arr[i - k]);
        }
        if (i >= k - 1) ans.push_back((int)freq.size());
    }
    return ans;
}`,
    },

    // ── 3. prefix-plus-hash ─────────────────────────────────────
    {
      id: 'subarrays-with-sum-k-hash',
      title: 'Subarray Sum Equals K (Count)',
      lcNumber: 560,
      gfgUrl: 'https://www.geeksforgeeks.org/problems/subarrays-with-sum-k/1',
      leetcodeUrl: 'https://leetcode.com/problems/subarray-sum-equals-k/',
      difficulty: 'Medium',
      pattern: 'Prefix Sum + Freq Map',
      logicSlug: 'prefix-plus-hash',
      summary: 'Seed freq[0] = 1; at each element add freq[pref − k] to the answer, then increment freq[pref].',
      problemStatement: 'Count total contiguous subarrays whose sum equals k (negative numbers allowed).',
      exampleInput: 'nums = [1, 1, 1], k = 2',
      exampleOutput: '2',
      hints: ['Sliding window fails with negatives — prefix sum + HashMap works for all integers!'],
      approaches: [
        {
          name: 'Prefix Sum + Frequency Map',
          tag: 'Optimal',
          time: 'O(n) avg',
          space: 'O(n)',
          explanation: 'Matches every earlier prefix equal to pref − k in O(1).',
        },
      ],
      keyTakeaway: 'Always query (pref - k) before incrementing freq[pref] so k = 0 never counts empty subarrays.',
      timeComplexity: 'O(n) avg',
      spaceComplexity: 'O(n)',
      codeCpp: `int subarraySum(vector<int>& nums, int k) {
    unordered_map<long long, int> freq;
    freq[0] = 1;
    long long pref = 0;
    int count = 0;
    for (int x : nums) {
        pref += x;
        if (auto it = freq.find(pref - k); it != freq.end()) count += it->second;
        freq[pref]++;
    }
    return count;
}`,
    },
    {
      id: 'zero-sum-subarrays-count',
      title: 'Zero Sum Subarrays (Count)',
      gfgUrl: 'https://www.geeksforgeeks.org/problems/zero-sum-subarrays1825/1',
      difficulty: 'Medium',
      pattern: 'Prefix Sum + Freq Map',
      logicSlug: 'prefix-plus-hash',
      summary: 'Special case k = 0: whenever a prefix sum repeats, every prior occurrence closes a 0-sum subarray.',
      problemStatement: 'Count all contiguous subarrays whose elements sum to 0.',
      exampleInput: 'arr = [0, 0, 5, 5, 0, 0]',
      exampleOutput: '6',
      hints: ['Seed freq[0] = 1 and simply add freq[pref] before incrementing freq[pref]++.'],
      approaches: [
        {
          name: 'Prefix Frequency Counting',
          tag: 'Optimal',
          time: 'O(n) avg',
          space: 'O(n)',
          explanation: 'Counts all repeated prefix sums directly in one pass.',
        },
      ],
      keyTakeaway: 'Use long long for count — an array of n zeros has n(n+1)/2 zero-sum subarrays.',
      timeComplexity: 'O(n) avg',
      spaceComplexity: 'O(n)',
      codeCpp: `long long findSubarray(vector<int>& arr) {
    unordered_map<long long, long long> freq;
    freq[0] = 1;
    long long pref = 0, ans = 0;
    for (int x : arr) {
        pref += x;
        ans += freq[pref];
        freq[pref]++;
    }
    return ans;
}`,
    },
    {
      id: 'longest-subarray-sum-k-hash',
      title: 'Longest Subarray With Sum K (With Negatives)',
      gfgUrl: 'https://www.geeksforgeeks.org/problems/longest-sub-array-with-sum-k0809/1',
      difficulty: 'Medium',
      pattern: 'Prefix Sum + First Index',
      logicSlug: 'prefix-plus-hash',
      summary: 'Store the EARLIEST index where each prefix sum appeared to maximize subarray length (i − first[pref − k]).',
      problemStatement: 'Find the length of the longest contiguous subarray summing to k (array may contain zeros and negatives).',
      exampleInput: 'arr = [10, 5, 2, 7, 1, -10], k = 15',
      exampleOutput: '6',
      hints: ['Never overwrite first[pref] if pref is already stored (earlier index = longer subarray!).'],
      approaches: [
        {
          name: 'Prefix Sum + Earliest Index Map',
          tag: 'Optimal',
          time: 'O(n) avg',
          space: 'O(n)',
          explanation: 'Works for positive, zero, and negative values alike.',
        },
      ],
      keyTakeaway: 'Counting uses freq[pref]++; Longest length uses first-seen index (never overwrite!).',
      timeComplexity: 'O(n) avg',
      spaceComplexity: 'O(n)',
      codeCpp: `int longestSubarray(vector<int>& arr, int k) {
    unordered_map<long long, int> first;
    first[0] = -1;
    long long pref = 0;
    int best = 0;
    for (int i = 0; i < (int)arr.size(); i++) {
        pref += arr[i];
        if (auto it = first.find(pref - k); it != first.end()) {
            best = max(best, i - it->second);
        }
        if (!first.count(pref)) first[pref] = i;
    }
    return best;
}`,
    },
    {
      id: 'largest-subarray-zero-sum',
      title: 'Largest Subarray With 0 Sum',
      gfgUrl: 'https://www.geeksforgeeks.org/problems/largest-subarray-with-0-sum/1',
      difficulty: 'Medium',
      pattern: 'Prefix Sum + First Index',
      logicSlug: 'prefix-plus-hash',
      summary: 'Find the longest gap between two identical prefix sums (seeded with first[0] = −1).',
      problemStatement: 'Given an array containing positive and negative integers, find the length of the longest subarray with sum equal to 0.',
      exampleInput: 'arr = [15, -2, 2, -8, 1, 7, 10, 23]',
      exampleOutput: '5 ([-2, 2, -8, 1, 7])',
      hints: ['If pref repeats at i and first[pref] = j, subarray (j..i] sums to 0.'],
      approaches: [
        {
          name: 'First-Seen Prefix Map',
          tag: 'Optimal',
          time: 'O(n) avg',
          space: 'O(n)',
          explanation: 'Single linear pass.',
        },
      ],
      keyTakeaway: 'Identical prefix sum values always bracket a 0-sum subarray.',
      timeComplexity: 'O(n) avg',
      spaceComplexity: 'O(n)',
      codeCpp: `int maxLenZeroSum(vector<int>& arr) {
    unordered_map<long long, int> first;
    first[0] = -1;
    long long pref = 0;
    int best = 0;
    for (int i = 0; i < (int)arr.size(); i++) {
        pref += arr[i];
        if (auto it = first.find(pref); it != first.end()) {
            best = max(best, i - it->second);
        } else {
            first[pref] = i;
        }
    }
    return best;
}`,
    },
    {
      id: 'subarray-sums-divisible-k',
      title: 'Subarray Sums Divisible by K',
      lcNumber: 974,
      gfgUrl: 'https://www.geeksforgeeks.org/problems/sub-array-sum-divisible-by-k2617/1',
      leetcodeUrl: 'https://leetcode.com/problems/subarray-sums-divisible-by-k/',
      difficulty: 'Medium',
      pattern: 'Prefix Modulo + Freq Array',
      logicSlug: 'prefix-plus-hash',
      summary: 'Two prefix sums share the same normalized remainder mod k iff the subarray between them is divisible by k.',
      problemStatement: 'Count all non-empty subarrays whose sum is divisible by k (negatives allowed).',
      exampleInput: 'nums = [4, 5, 0, -2, -3, 1], k = 5',
      exampleOutput: '7',
      hints: ['Normalize C++ negative modulo: int rem = ((pref % k) + k) % k;'],
      approaches: [
        {
          name: 'Modulo Frequency Table',
          tag: 'Optimal',
          time: 'O(n)',
          space: 'O(k)',
          explanation: 'When k is moderate, a flat vector<int>(k) beats unordered_map!',
        },
      ],
      keyTakeaway: 'Never forget ((rem % k) + k) % k when negative numbers appear in modular hashing.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(k)',
      codeCpp: `int subarraysDivByK(vector<int>& nums, int k) {
    vector<int> freq(k, 0);
    freq[0] = 1;
    long long pref = 0;
    int ans = 0;
    for (int x : nums) {
        pref += x;
        int rem = (int)(((pref % k) + k) % k);
        ans += freq[rem];
        freq[rem]++;
    }
    return ans;
}`,
    },
    {
      id: 'count-subarrays-given-xor',
      title: 'Count Subarrays With Given XOR K',
      gfgUrl: 'https://www.geeksforgeeks.org/problems/count-subarray-with-given-xor/1',
      difficulty: 'Medium',
      pattern: 'Prefix XOR + Freq Map',
      logicSlug: 'prefix-plus-hash',
      summary: 'Because XOR is its own inverse, pref[r] ^ pref[l] == k rearranges directly to pref[l] == pref[r] ^ k.',
      problemStatement: 'Count the number of contiguous subarrays whose bitwise XOR equals k.',
      exampleInput: 'arr = [4, 2, 2, 6, 4], k = 6',
      exampleOutput: '4',
      hints: ['Seed freq[0] = 1; add freq[px ^ k] at each step before incrementing freq[px].'],
      approaches: [
        {
          name: 'Prefix XOR + Frequency Map',
          tag: 'Optimal',
          time: 'O(n) avg',
          space: 'O(n)',
          explanation: 'Exact mirror of Subarray Sum Equals K using ^ instead of −.',
        },
      ],
      keyTakeaway: 'Prefix XOR replaces subtraction with XOR itself: look up (prefXor ^ k).',
      timeComplexity: 'O(n) avg',
      spaceComplexity: 'O(n)',
      codeCpp: `long long subarrayXor(vector<int>& arr, int k) {
    unordered_map<int, long long> freq;
    freq[0] = 1;
    int px = 0;
    long long ans = 0;
    for (int x : arr) {
        px ^= x;
        if (auto it = freq.find(px ^ k); it != freq.end()) ans += it->second;
        freq[px]++;
    }
    return ans;
}`,
    },

    // ── 4. grouping-and-keys ────────────────────────────────────
    {
      id: 'group-anagrams-hashing',
      title: 'Group Anagrams (Arrange Anagrams Together)',
      lcNumber: 49,
      gfgUrl: 'https://www.geeksforgeeks.org/problems/print-anagrams-together/1',
      leetcodeUrl: 'https://leetcode.com/problems/group-anagrams/',
      difficulty: 'Medium',
      pattern: 'Canonical Hash Key',
      logicSlug: 'grouping-and-keys',
      summary: 'Map each word to its "#"-delimited 26-letter count signature so all anagrams land in the same bucket.',
      problemStatement: 'Given an array of strings, group all strings that are anagrams of each other together.',
      exampleInput: 'strs = ["eat", "tea", "tan", "ate", "nat", "bat"]',
      exampleOutput: '[["eat","tea","ate"], ["tan","nat"], ["bat"]]',
      hints: ['Use "#" separators between counts so "1#11" never collides with "11#1".'],
      approaches: [
        {
          name: '26-Count Signature Key',
          tag: 'Optimal',
          time: 'O(N · L)',
          space: 'O(N · L)',
          explanation: 'Avoids sorting every word (saves the log L factor).',
        },
      ],
      keyTakeaway: 'Any equivalence group becomes one map lookup once you invent a canonical key.',
      timeComplexity: 'O(N · L)',
      spaceComplexity: 'O(N · L)',
      codeCpp: `vector<vector<string>> groupAnagrams(vector<string>& strs) {
    unordered_map<string, vector<string>> groups;
    for (const string& w : strs) {
        int cnt[26] = {0};
        for (char c : w) cnt[c - 'a']++;
        string key;
        for (int i = 0; i < 26; i++) {
            key += to_string(cnt[i]);
            key.push_back('#');
        }
        groups[key].push_back(w);
    }
    vector<vector<string>> res;
    for (auto& [k, v] : groups) res.push_back(move(v));
    return res;
}`,
    },
    {
      id: 'valid-sudoku-hashing',
      title: 'Valid Sudoku (Row, Column & Box Masks)',
      lcNumber: 36,
      leetcodeUrl: 'https://leetcode.com/problems/valid-sudoku/',
      difficulty: 'Medium',
      pattern: 'Bitmask / HashSet Sets',
      logicSlug: 'grouping-and-keys',
      summary: 'Check rows, columns, and 3×3 boxes ((r / 3) * 3 + (c / 3)) in one pass using 9-bit masks.',
      problemStatement: 'Determine whether a partially filled 9×9 Sudoku board has any duplicate digits in a row, column, or 3×3 sub-box.',
      exampleInput: '9×9 board with "." for empty cells',
      exampleOutput: 'true / false',
      hints: ['Each digit 1..9 maps to a single bit (1 << (ch - \'1\')).'],
      approaches: [
        {
          name: 'Row/Col/Box Bitmasks',
          tag: 'Optimal',
          time: 'O(81) = O(1)',
          space: 'O(27) = O(1)',
          explanation: 'Zero heap allocations — faster than 27 HashSets.',
        },
      ],
      keyTakeaway: 'Whenever keys are small integers 0..30, replace a HashSet with a single integer bitmask!',
      timeComplexity: 'O(1)',
      spaceComplexity: 'O(1)',
      codeCpp: `bool isValidSudoku(vector<vector<char>>& board) {
    int rows[9] = {0}, cols[9] = {0}, boxes[9] = {0};
    for (int r = 0; r < 9; r++) {
        for (int c = 0; c < 9; c++) {
            if (board[r][c] == '.') continue;
            int bit = 1 << (board[r][c] - '1');
            int b = (r / 3) * 3 + (c / 3);
            if ((rows[r] | cols[c] | boxes[b]) & bit) return false;
            rows[r] |= bit;
            cols[c] |= bit;
            boxes[b] |= bit;
        }
    }
    return true;
}`,
    },
    {
      id: 'four-sum-ii',
      title: '4Sum II (Meet in the Middle)',
      lcNumber: 454,
      leetcodeUrl: 'https://leetcode.com/problems/4sum-ii/',
      difficulty: 'Medium',
      pattern: 'Meet in the Middle Hash',
      logicSlug: 'grouping-and-keys',
      summary: 'Store all (A[i] + B[j]) counts, then add frequency of −(C[k] + D[l]) to drop O(n⁴) down to O(n²).',
      problemStatement: 'Given four arrays of length n, count tuples (i, j, k, l) such that A[i] + B[j] + C[k] + D[l] == 0.',
      exampleInput: 'A=[1,2], B=[-2,-1], C=[-1,2], D=[0,2]',
      exampleOutput: '2',
      hints: ['Split 4 arrays into two pairs of 2: (A + B) == -(C + D).'],
      approaches: [
        {
          name: 'Pair Sum HashMap',
          tag: 'Optimal',
          time: 'O(n²) avg',
          space: 'O(n²)',
          explanation: 'Turns an impossible 4-nested loop into two fast O(n²) loops.',
        },
      ],
      keyTakeaway: 'Meet-in-the-middle cuts exponent k in half (n⁴ → n²) whenever a sum splits symmetrically.',
      timeComplexity: 'O(n²) avg',
      spaceComplexity: 'O(n²)',
      codeCpp: `int fourSumCount(vector<int>& A, vector<int>& B, vector<int>& C, vector<int>& D) {
    unordered_map<long long, int> ab;
    for (int a : A)
        for (int b : B)
            ab[1LL * a + b]++;
    int ans = 0;
    for (int c : C)
        for (int d : D)
            if (auto it = ab.find(-(1LL * c + d)); it != ab.end())
                ans += it->second;
    return ans;
}`,
    },
    {
      id: 'top-k-frequent-hashing',
      title: 'Top K Frequent Elements (Bucket Sort)',
      lcNumber: 347,
      gfgUrl: 'https://www.geeksforgeeks.org/problems/top-k-frequent-elements-in-array/1',
      leetcodeUrl: 'https://leetcode.com/problems/top-k-frequent-elements/',
      difficulty: 'Medium',
      pattern: 'Freq Map + Buckets',
      logicSlug: 'grouping-and-keys',
      summary: 'Count frequencies in a HashMap, then place numbers into bucket[freq] to read top k in strict O(n).',
      problemStatement: 'Given an integer array nums and integer k, return the k most frequent elements.',
      exampleInput: 'nums = [1, 1, 1, 2, 2, 3], k = 2',
      exampleOutput: '[1, 2]',
      hints: ['No frequency can exceed n, so buckets[1..n] avoids sorting completely!'],
      approaches: [
        {
          name: 'HashMap + Frequency Buckets',
          tag: 'Optimal',
          time: 'O(n)',
          space: 'O(n)',
          explanation: 'Beats O(n log k) heap by grouping directly on frequency.',
        },
      ],
      keyTakeaway: 'Bucket sort works whenever the key (here frequency) is bounded by n.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      codeCpp: `vector<int> topKFrequent(vector<int>& nums, int k) {
    unordered_map<int, int> freq;
    for (int x : nums) freq[x]++;
    vector<vector<int>> buckets(nums.size() + 1);
    for (auto& [val, f] : freq) buckets[f].push_back(val);

    vector<int> res;
    for (int f = (int)nums.size(); f >= 1 && (int)res.size() < k; f--) {
        for (int val : buckets[f]) {
            res.push_back(val);
            if ((int)res.size() == k) break;
        }
    }
    return res;
}`,
    },
  ],
};
