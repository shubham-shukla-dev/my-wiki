import type { DsaTopic } from './types';

export const arraysTopic: DsaTopic = {
  slug: 'arrays',
  name: 'Arrays',
  shortName: 'Arrays',
  phase: 1,
  phaseLabel: 'Phase 1 · Foundations',
  days: '3–4 Days',
  targetProblems: 31,
  order: 2,
  summary:
    'Master every core array pattern from your wiki roadmap: Hashing, Prefix/Suffix, Two Pointers, Sliding Window, Kadane, Binary Search, Greedy, Sorting+Scan, and Special In-Place Tricks.',
  heroTagline: 'Turn O(n²) brute-force scans into sharp O(n) or O(log n) invariants.',
  prerequisites: ['Time & Space Complexity', 'Hash maps & sorting basics'],
  coreIdeas: [
    'Trade O(n) HashMap space for O(1) complement/prefix lookups',
    'Maintain sliding/two-pointer invariants so each element moves ≤ 2 times',
    'Decouple left/right products or sums via prefix & suffix passes',
    'Kadane’s DP-on-the-fly decision: extend current subarray or restart fresh',
    'In-place O(1) space via reversal, Boyer-Moore, Dutch Flag, or index marking',
  ],
  conceptMap: {
    overview:
      'Arrays are the backbone of interview problem-solving. Click any concept node below to inspect how the 9 branches of your Array mindmap connect, then jump directly into its Logic Hero page.',
    nodes: [
      {
        id: 'hashing',
        label: 'Hashing',
        layer: 'Foundation',
        role: 'O(1) average lookup for complements (Two Sum), frequencies, and duplicate detection.',
        tags: ['Two Sum', 'Frequency', 'Set'],
        logicSlug: 'hashing',
        x: 16,
        y: 16,
      },
      {
        id: 'prefix-suffix',
        label: 'Prefix / Suffix',
        layer: 'Foundation',
        role: 'Precompute cumulative sums or products so any range [l, r] or "except self" query runs in O(1).',
        tags: ['Range Sum', 'Prefix+Hash', 'Product'],
        logicSlug: 'prefix-suffix',
        x: 50,
        y: 16,
      },
      {
        id: 'sorting-scan',
        label: 'Sorting + Scan',
        layer: 'Foundation',
        role: 'Sort first to expose order, deduplicate cleanly (3Sum), or merge/prune intervals.',
        tags: ['3Sum', 'Intervals'],
        logicSlug: 'sorting-and-scan',
        x: 84,
        y: 16,
      },
      {
        id: 'two-pointers',
        label: 'Two Pointers',
        layer: 'Pattern',
        role: 'Opposite-direction, same-direction slow/fast, or 3-pointer partition scans in O(n) / O(1) space.',
        tags: ['Opposite', 'Slow/Fast', '3-Ptr'],
        logicSlug: 'two-pointers',
        x: 20,
        y: 44,
      },
      {
        id: 'sliding-window',
        label: 'Sliding Window',
        layer: 'Pattern',
        role: 'Maintain a dynamic contiguous subarray [l, r] in O(n) — fixed size k or variable constraint.',
        tags: ['Fixed k', 'Variable'],
        logicSlug: 'sliding-window',
        x: 50,
        y: 44,
      },
      {
        id: 'binary-search',
        label: 'Binary Search',
        layer: 'Pattern',
        role: 'Halve sorted or rotated monotonic arrays to hit O(log n) lookup.',
        tags: ['Sorted', 'Rotated'],
        logicSlug: 'binary-search-arrays',
        x: 80,
        y: 44,
      },
      {
        id: 'kadane',
        label: 'Kadane',
        layer: 'Technique',
        role: 'Carry the best ending-here subarray state across max sum, max product, and circular arrays.',
        tags: ['Max Sum', 'Max Prod', 'Circular'],
        logicSlug: 'kadane-algorithm',
        x: 20,
        y: 72,
      },
      {
        id: 'greedy',
        label: 'Greedy',
        layer: 'Technique',
        role: 'Track running min/max reach (Stock, Jump Game) for single-pass optimal choices.',
        tags: ['Stock', 'Jump Game'],
        logicSlug: 'greedy-arrays',
        x: 52,
        y: 72,
      },
      {
        id: 'special',
        label: 'Special Tricks',
        layer: 'Application',
        role: 'Boyer-Moore voting, Dutch National Flag, Next Permutation, Reversal rotation, and Index Marking.',
        tags: ['Boyer-Moore', 'DNF', 'Marking'],
        logicSlug: 'special-techniques',
        x: 82,
        y: 72,
      },
    ],
    edges: [
      { from: 'hashing', to: 'prefix-suffix', label: 'sum − k lookup' },
      { from: 'prefix-suffix', to: 'sliding-window', label: 'positive window' },
      { from: 'two-pointers', to: 'sliding-window', label: 'expand / shrink' },
      { from: 'sorting-scan', to: 'two-pointers', label: 'sorted pairs' },
      { from: 'sorting-scan', to: 'binary-search', label: 'monotonic order' },
      { from: 'sliding-window', to: 'kadane', label: 'drop negatives' },
      { from: 'sorting-scan', to: 'greedy', label: 'interval end' },
      { from: 'two-pointers', to: 'special', label: '3-way partition' },
    ],
  },
  logics: [
    {
      slug: 'hashing',
      title: 'Hashing & Complement Lookup',
      subtitle: 'Two Sum · Frequency · Duplicate Detection',
      summary: 'Replace an O(n) inner search loop with an O(1) average hash map or hash set lookup.',
      intuition:
        'Whenever you stand at index i and ask "have I already seen something matching x?", storing past elements in a hash table turns a full scan into a single lookup.',
      whenToUse: [
        'Unsorted array asking for pair indices summing to target (Two Sum).',
        'Detecting duplicates or counting element frequencies.',
        'Checking membership of complements or consecutive values in O(1).',
      ],
      keyInvariants: [
        'Check for the complement BEFORE inserting the current element so an element never pairs with itself.',
        'Store the index as value when indices are needed; use a Set when only existence matters.',
      ],
      pitfalls: [
        'Inserting before checking breaks Two Sum when target == 2 * nums[i].',
        'Worst-case hash collisions in C++ unordered_map (reserve or custom hash on adversarial CP inputs).',
      ],
      timeComplexity: 'O(n) expected',
      spaceComplexity: 'O(n)',
      templateTitle: 'Single-Pass Complement HashMap',
      templateCpp: `unordered_map<int, int> seen;
for (int i = 0; i < (int)nums.size(); i++) {
    int need = target - nums[i];
    if (seen.count(need)) return {seen[need], i};
    seen[nums[i]] = i;
}`,
      templatePython: `seen = {}
for i, x in enumerate(nums):
    need = target - x
    if need in seen:
        return [seen[need], i]
    seen[x] = i`,
      flowOverview: 'Single-pass lookup flow for nums = [2, 7, 11, 15], target = 9.',
      flowSteps: [
        { step: 1, title: 'Visit i=0 (val=2)', state: 'seen={}', input: 'need = 7', output: 'Miss → insert {2:0}', detail: 'Check before inserting so we never reuse index 0.', complexity: 'O(1)', intensity: 35 },
        { step: 2, title: 'Visit i=1 (val=7)', state: 'seen={2:0}', input: 'need = 2', output: 'Hit! Return [0, 1]', detail: 'Complement 2 is already stored at index 0.', complexity: 'O(1)', intensity: 92 },
      ],
      relatedQuestionIds: ['two-sum', 'contains-duplicate'],
    },
    {
      slug: 'prefix-suffix',
      title: 'Prefix & Suffix Precomputation',
      subtitle: 'Range Sums · Prefix+HashMap · Product Except Self',
      summary: 'Precompute running left/right aggregates to answer subarray sums and self-excluded products in linear time.',
      intuition:
        'A contiguous subarray sum from l to r is simply `prefix[r+1] - prefix[l]`. Combine that identity with a frequency map of past prefix sums, and you solve Subarray Sum Equals K even with negative numbers (where Sliding Window fails!).',
      whenToUse: [
        'Multiple static range sum queries on an immutable array.',
        'Count/find subarrays summing to k when negatives or zeros are present.',
        'Need aggregate of "everything except index i" without division.',
      ],
      keyInvariants: [
        'Always initialize `prefix[0] = 0` (length n + 1) to eliminate left == 0 boundary branches.',
        'For Prefix Sum + HashMap, seed `freq[0] = 1` so subarrays starting at index 0 are counted!',
      ],
      pitfalls: [
        'Forgetting `freq[0] = 1` misses every valid prefix subarray [0..i].',
        'Trying to use Sliding Window when negative numbers exist (shrinking might increase the sum!).',
      ],
      timeComplexity: 'O(n) build, O(1) query',
      spaceComplexity: 'O(n) (O(1) extra for Product Except Self)',
      templateTitle: 'Prefix Sum + HashMap Frequency Template',
      templateCpp: `unordered_map<long long, int> freq;
freq[0] = 1;
long long sum = 0;
int count = 0;
for (int x : nums) {
    sum += x;
    if (freq.count(sum - k)) count += freq[sum - k];
    freq[sum]++;
}`,
      templatePython: `freq = {0: 1}
prefix = count = 0
for x in nums:
    prefix += x
    count += freq.get(prefix - k, 0)
    freq[prefix] = freq.get(prefix, 0) + 1`,
      flowOverview: 'Watch how prefix sums accumulate and match `sum - k` for nums = [1, 1, 1], k = 2.',
      flowSteps: [
        { step: 1, title: 'Seed freq = {0: 1}', state: 'sum=0, ans=0', input: 'Empty prefix', output: 'freq[0]=1', detail: 'Represents the empty prefix before index 0.', complexity: 'Init', intensity: 20 },
        { step: 2, title: 'i=0, x=1 → sum=1', state: 'need -1', input: '1 - 2 = -1', output: 'ans=0, freq={0:1,1:1}', detail: 'No earlier prefix equals -1.', complexity: 'O(1)', intensity: 40 },
        { step: 3, title: 'i=1, x=1 → sum=2', state: 'need 0', input: '2 - 2 = 0', output: 'ans=1, freq[2]=1', detail: 'Match! Subarray [0..1] sums to 2.', complexity: 'O(1)', intensity: 78 },
        { step: 4, title: 'i=2, x=1 → sum=3', state: 'need 1', input: '3 - 2 = 1', output: 'ans=2, freq[3]=1', detail: 'Match! Subarray [1..2] sums to 2.', complexity: 'O(1)', intensity: 95 },
      ],
      relatedQuestionIds: ['subarray-sum-equals-k', 'range-sum-query', 'product-except-self'],
    },
    {
      slug: 'two-pointers',
      title: 'Two Pointers',
      subtitle: 'Opposite Direction · Slow/Fast · Three-Way Merge',
      summary: 'Walk two indices monotonically across an array to solve in-place compaction, sorted pairs, and bounded-water problems in O(1) space.',
      intuition:
        'Each pointer movement provably eliminates an entire row/column of impossible pairs. Opposite pointers close in from both ends on sorted or symmetric arrays; slow/fast pointers partition or compact elements in-place preserving order.',
      whenToUse: [
        'In-place array compaction: Move Zeroes, Remove Duplicates.',
        'Sorted pair sum or converging bounds: Two Sum II, Container With Most Water, Trapping Rain Water.',
        'Merging sorted arrays from the back to avoid overwriting unread values.',
      ],
      keyInvariants: [
        'Slow pointer always marks the boundary of the clean/processed prefix.',
        'Opposite pointers discard the weaker boundary (shorter wall in Container With Most Water).',
        'Merge Sorted Array from right-to-left (index m+n−1 down to 0) so nums1 values are never clobbered.',
      ],
      pitfalls: [
        'Off-by-one while loops (`l < r` vs `l <= r`): use `l < r` when you need TWO distinct indices.',
        'Forgetting to skip duplicate values when finding unique tuples (3Sum).',
      ],
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      templateTitle: 'Opposite & Slow/Fast Pointer Templates',
      templateCpp: `// Same-direction (Slow/Fast compaction)
int slow = 0;
for (int fast = 0; fast < (int)nums.size(); fast++) {
    if (keep(nums[fast])) swap(nums[slow++], nums[fast]);
}

// Opposite-direction (Sorted pair search)
int l = 0, r = (int)nums.size() - 1;
while (l < r) {
    int sum = nums[l] + nums[r];
    if (sum == target) return {l + 1, r + 1};
    else if (sum < target) l++;
    else r--;
}`,
      templatePython: `# Same-direction (Slow/Fast)
slow = 0
for fast in range(len(nums)):
    if keep(nums[fast]):
        nums[slow], nums[fast] = nums[fast], nums[slow]
        slow += 1

# Opposite-direction (Sorted pair)
l, r = 0, len(nums) - 1
while l < r:
    s = nums[l] + nums[r]
    if s == target:
        return [l + 1, r + 1]
    elif s < target:
        l += 1
    else:
        r -= 1`,
      flowOverview: 'Watch opposite pointers converge on nums = [2, 7, 11, 15], target = 9.',
      flowSteps: [
        { step: 1, title: 'Initialize l=0, r=3', state: '2 + 15 = 17', input: '17 > 9', output: 'Move r ← 2', detail: 'Because the array is sorted, any pair with 15 is too big — discard r.', complexity: 'O(1)', intensity: 82 },
        { step: 2, title: 'Check l=0, r=2', state: '2 + 11 = 13', input: '13 > 9', output: 'Move r ← 1', detail: 'Still too large; decrement r.', complexity: 'O(1)', intensity: 58 },
        { step: 3, title: 'Check l=0, r=1', state: '2 + 7 = 9', input: '9 == 9', output: 'Found [1, 2]!', detail: 'Exact match reached in 3 steps instead of n² comparisons.', complexity: 'O(1)', intensity: 95 },
      ],
      arrayTrace: {
        title: 'Opposite Two Pointers — Target = 9',
        subtitle: 'Each comparison eliminates an entire row/column of impossible pairs.',
        frames: [
          { label: 'Start', values: [2, 7, 11, 15], pointers: { l: 0, r: 3 }, highlight: [0, 3], stateChips: ['sum = 17', 'target = 9'], note: '17 > 9, so moving l right would only make the sum larger. Move r left!' },
          { label: 'r → 2', values: [2, 7, 11, 15], pointers: { l: 0, r: 2 }, highlight: [0, 2], stateChips: ['sum = 13', 'target = 9'], note: '13 is still greater than 9. Decrement r once more.' },
          { label: 'Match!', values: [2, 7, 11, 15], pointers: { l: 0, r: 1 }, swapped: [0, 1], stateChips: ['sum = 9', 'Found [1, 2]'], note: 'Exact match! Return 1-indexed [1, 2] in O(n) time and O(1) space.' },
        ],
      },
      relatedQuestionIds: ['move-zeroes', 'remove-duplicates', 'two-sum-ii', 'container-with-most-water', 'merge-sorted-array', 'trapping-rain-water'],
    },
    {
      slug: 'sliding-window',
      title: 'Sliding Window',
      subtitle: 'Fixed Size k · Variable Expand / Shrink',
      summary: 'Re-use work between overlapping contiguous subarrays by adding the right element and dropping the left.',
      intuition:
        'A contiguous subarray `[l, r]` only changes by 1 item entering on the right and 0+ items exiting on the left. Never recompute the whole window sum or count from scratch!',
      whenToUse: [
        'Fixed window of length k (Maximum Average Subarray I).',
        'Variable shortest/longest valid subarray with non-negative elements (Minimum Size Subarray Sum, Longest Subarray of 1s After Deleting One).',
      ],
      keyInvariants: [
        'Fixed window: add `nums[r]`, and once `r >= k`, subtract `nums[r - k]`.',
        'Variable window: expand `r` every step; shrink `l` while invalid (for longest) or while valid (for shortest).',
      ],
      pitfalls: [
        'Never use variable Sliding Window on sum constraints if negative numbers exist — use Prefix Sum + HashMap instead!',
        'Mixing up when to record the answer: record INSIDE the while-loop for minimum-length, and OUTSIDE (after restoring validity) for maximum-length.',
      ],
      timeComplexity: 'O(n) (each index enters and exits ≤ once)',
      spaceComplexity: 'O(1)',
      templateTitle: 'Fixed & Variable Sliding Window Templates',
      templateCpp: `// Variable shortest window with sum >= target (positive nums)
int l = 0, sum = 0, ans = INT_MAX;
for (int r = 0; r < (int)nums.size(); r++) {
    sum += nums[r];
    while (sum >= target) {
        ans = min(ans, r - l + 1);
        sum -= nums[l++];
    }
}`,
      templatePython: `# Variable shortest window with sum >= target (positive nums)
l = s = 0
ans = float('inf')
for r, x in enumerate(nums):
    s += x
    while s >= target:
        ans = min(ans, r - l + 1)
        s -= nums[l]
        l += 1`,
      flowOverview: 'Expand right to satisfy sum ≥ 7, shrink left to minimize length on [2, 3, 1, 2, 4, 3].',
      flowSteps: [
        { step: 1, title: 'Expand r=0..3', state: '[2,3,1,2]', input: 'sum = 8 ≥ 7', output: 'ans = 4', detail: 'Valid window reached with length 4.', complexity: 'Expand', intensity: 68 },
        { step: 2, title: 'Shrink l=0→1', state: '[3,1,2]', input: 'sum = 6 < 7', output: 'Stop shrink', detail: 'Dropping 2 breaks validity; resume expanding.', complexity: 'Shrink', intensity: 40 },
        { step: 3, title: 'Expand r=4 (4)', state: '[3,1,2,4]', input: 'sum = 10 ≥ 7', output: 'Shrink → [2,4]', detail: 'Shrinking removes 3 then 1, leaving [4, 3] next with length 2!', complexity: 'Optimal', intensity: 95 },
      ],
      arrayTrace: {
        title: 'Variable Sliding Window — Shortest Sum ≥ 7',
        subtitle: 'Watch the shaded window expand right to qualify, then shrink left to optimize.',
        frames: [
          { label: 'Expand', values: [2, 3, 1, 2, 4, 3], pointers: { l: 0, r: 3 }, window: [0, 3], highlight: [3], stateChips: ['sum = 8', 'len = 4', 'best = 4'], note: 'Window [0..3] hits sum = 8 ≥ 7! Record best = 4 and start shrinking l.' },
          { label: 'Shrink l', values: [2, 3, 1, 2, 4, 3], pointers: { l: 1, r: 3 }, window: [1, 3], stateChips: ['sum = 6', 'len = 3', 'best = 4'], note: 'Dropping 2 drops sum to 6 < 7. Stop shrinking and resume expanding r.' },
          { label: 'Expand r', values: [2, 3, 1, 2, 4, 3], pointers: { l: 1, r: 4 }, window: [1, 4], highlight: [4], stateChips: ['sum = 10', 'len = 4', 'best = 4'], note: 'Adding 4 brings sum to 10 ≥ 7. Now shrink left repeatedly!' },
          { label: 'Tighten', values: [2, 3, 1, 2, 4, 3], pointers: { l: 3, r: 4 }, window: [3, 4], stateChips: ['sum = 6', 'best = 3'], note: 'After removing 3 (len=3 recorded) and 1, sum falls to 6.' },
          { label: 'Optimal!', values: [2, 3, 1, 2, 4, 3], pointers: { l: 4, r: 5 }, window: [4, 5], swapped: [4, 5], stateChips: ['sum = 7', 'len = 2', 'best = 2'], note: 'Window [4, 3] hits sum = 7 with minimal length 2!' },
        ],
      },
      relatedQuestionIds: ['max-average-subarray', 'longest-subarray-ones', 'min-size-subarray-sum'],
    },
    {
      slug: 'kadane-algorithm',
      title: "Kadane's Algorithm",
      subtitle: 'Max Sum · Max Product · Circular Subarray',
      summary: 'A 1D DP compressed to two scalars: at each index decide whether extending the previous subarray beats starting fresh.',
      intuition:
        'If the running sum ending at `i - 1` is negative, carrying it forward strictly hurts `nums[i]`. So `curr = max(nums[i], curr + nums[i])`. For products, track BOTH `curMax` and `curMin` because a negative flips min into max! For circular arrays, take `max(normalMax, total - normalMin)`.',
      whenToUse: [
        'Maximum contiguous subarray sum with negative numbers allowed.',
        'Maximum product subarray (track max & min simultaneously).',
        'Circular maximum subarray (non-wrapping max vs total minus min subarray).',
      ],
      keyInvariants: [
        'Handle all-negative arrays cleanly: initialize `best = nums[0]` (NOT 0!).',
        'In circular Kadane, if `total == minSum` (all negatives), return `maxSum` instead of 0.',
      ],
      pitfalls: [
        'Initializing `best = 0` fails when every element is negative.',
        'Forgetting to snapshot `prevMax` before overwriting `curMax` in Max Product Subarray.',
      ],
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      templateTitle: 'Kadane Max Sum Template',
      templateCpp: `int curr = nums[0], best = nums[0];
for (int i = 1; i < (int)nums.size(); i++) {
    curr = max(nums[i], curr + nums[i]);
    best = max(best, curr);
}
return best;`,
      templatePython: `curr = best = nums[0]
for x in nums[1:]:
    curr = max(x, curr + x)
    best = max(best, curr)
return best`,
      flowOverview: 'Track local-best (`curr`) vs global-best (`best`) on [-2, 1, -3, 4, -1, 2, 1, -5, 4].',
      flowSteps: [
        { step: 1, title: 'x = -2', state: 'curr=-2', input: 'init', output: 'best=-2', detail: 'Seed with first element to handle all-negative inputs.', complexity: 'i=0', intensity: 22 },
        { step: 2, title: 'x = 1', state: 'max(1, -1)=1', input: 'restart', output: 'best=1', detail: 'Negative prefix -2 dropped immediately.', complexity: 'i=1', intensity: 44 },
        { step: 3, title: 'x = 4, -1, 2, 1', state: 'curr=6', input: 'extend', output: 'best=6', detail: 'Subarray [4, -1, 2, 1] climbs steadily to peak sum 6.', complexity: 'i=3..6', intensity: 98 },
        { step: 4, title: 'x = -5, 4', state: 'curr=5', input: 'extend', output: 'best stays 6', detail: 'Global best remembers peak 6 safely.', complexity: 'i=7..8', intensity: 70 },
      ],
      arrayTrace: {
        title: "Kadane's Decision — Extend or Restart?",
        subtitle: 'Negative running sums are dropped instantly instead of dragging future values down.',
        frames: [
          { label: 'Init', values: [-2, 1, -3, 4, -1, 2, 1], pointers: { i: 0 }, highlight: [0], stateChips: ['curr = -2', 'best = -2'], note: 'Seed both curr and best with nums[0] so all-negative arrays still work.' },
          { label: 'Restart', values: [-2, 1, -3, 4, -1, 2, 1], pointers: { i: 1 }, swapped: [1], stateChips: ['curr = 1', 'best = 1'], note: 'max(1, -2 + 1) = 1 → discard negative prefix and start fresh at 1!' },
          { label: 'Dip', values: [-2, 1, -3, 4, -1, 2, 1], pointers: { i: 2 }, window: [1, 2], stateChips: ['curr = -2', 'best = 1'], note: 'Running sum turns negative (-2). best safely remembers 1.' },
          { label: 'Restart @4', values: [-2, 1, -3, 4, -1, 2, 1], pointers: { i: 3 }, highlight: [3], stateChips: ['curr = 4', 'best = 4'], note: 'Drop -2, restart at 4! New best = 4.' },
          { label: 'Keep -1', values: [-2, 1, -3, 4, -1, 2, 1], pointers: { i: 4 }, window: [3, 4], stateChips: ['curr = 3', 'best = 4'], note: '4 + (-1) = 3 is STILL positive — keep carrying it!' },
          { label: 'Peak 6!', values: [-2, 1, -3, 4, -1, 2, 1], pointers: { i: 6 }, window: [3, 6], swapped: [3, 4, 5, 6], stateChips: ['curr = 6', 'best = 6'], note: 'Adding 2 then 1 lifts the subarray [4, -1, 2, 1] to peak sum 6!' },
        ],
      },
      relatedQuestionIds: ['maximum-subarray', 'maximum-product-subarray', 'max-sum-circular-subarray'],
    },
    {
      slug: 'binary-search-arrays',
      title: 'Binary Search on Arrays',
      subtitle: 'Sorted Lookup · Rotated Array Half-Elimination',
      summary: 'Even in a rotated sorted array, at least ONE of the two halves `[l..mid]` or `[mid..r]` is strictly sorted.',
      intuition:
        'Check which half is sorted (`nums[l] <= nums[mid]`). Then test whether `target` lies inside that sorted range — if yes, keep that half; otherwise, jump to the other half. Still strictly O(log n)!',
      whenToUse: [
        'Classic sorted array search or insertion bound.',
        'Search target or find minimum in a rotated sorted array.',
      ],
      keyInvariants: [
        'Always compute `mid = l + (r - l) / 2` to prevent integer overflow.',
        'In Find Minimum, compare `nums[mid]` with `nums[r]` (NOT `nums[l]`!) to preserve monotonicity cleanly.',
      ],
      pitfalls: [
        'Using `<` instead of `<=` in `nums[l] <= nums[mid]` breaks when `l == mid` (2-element window).',
        'Infinite loop when setting `r = mid` vs `r = mid - 1` without matching loop condition `l < r`.',
      ],
      timeComplexity: 'O(log n)',
      spaceComplexity: 'O(1)',
      templateTitle: 'Rotated Sorted Array Search',
      templateCpp: `int l = 0, r = (int)nums.size() - 1;
while (l <= r) {
    int mid = l + (r - l) / 2;
    if (nums[mid] == target) return mid;
    if (nums[l] <= nums[mid]) { // left half sorted
        if (nums[l] <= target && target < nums[mid]) r = mid - 1;
        else l = mid + 1;
    } else { // right half sorted
        if (nums[mid] < target && target <= nums[r]) l = mid + 1;
        else r = mid - 1;
    }
}
return -1;`,
      templatePython: `l, r = 0, len(nums) - 1
while l <= r:
    mid = l + (r - l) // 2
    if nums[mid] == target:
        return mid
    if nums[l] <= nums[mid]:
        if nums[l] <= target < nums[mid]:
            r = mid - 1
        else:
            l = mid + 1
    else:
        if nums[mid] < target <= nums[r]:
            l = mid + 1
        else:
            r = mid - 1
return -1`,
      flowOverview: 'Identify the sorted half and discard half the search space each iteration.',
      flowSteps: [
        { step: 1, title: 'Probe midpoint', state: 'mid = l+(r-l)/2', input: '[4,5,6,7,0,1,2]', output: 'nums[mid]=7', detail: 'Check if midpoint equals target.', complexity: 'O(1)', intensity: 55 },
        { step: 2, title: 'Check sorted half', state: 'nums[l]<=nums[mid]', input: '4 <= 7 (true)', output: 'Left [4..7] sorted', detail: 'Exactly one half around the pivot is guaranteed ordered.', complexity: 'Test', intensity: 82 },
        { step: 3, title: 'Discard dead half', state: 'target=0', input: '0 not in [4..7)', output: 'l = mid + 1', detail: 'Move directly into [0,1,2] and halve remaining space.', complexity: 'O(log n)', intensity: 94 },
      ],
      arrayTrace: {
        title: 'Rotated Binary Search — Target = 0',
        subtitle: 'Spot which half is sorted, then discard the impossible half in O(log n).',
        frames: [
          { label: 'Probe mid=3', values: [4, 5, 6, 7, 0, 1, 2], pointers: { l: 0, mid: 3, r: 6 }, window: [0, 3], highlight: [3], stateChips: ['nums[mid] = 7', 'Left sorted'], note: '4 ≤ 7 proves left half [4..7] is sorted. Target 0 is NOT in [4, 7) → jump right!' },
          { label: 'Probe mid=5', values: [4, 5, 6, 7, 0, 1, 2], pointers: { l: 4, mid: 5, r: 6 }, window: [4, 6], highlight: [5], stateChips: ['nums[mid] = 1', 'Target < 1'], note: 'Left half [0..1] is sorted and contains 0 → shrink r = mid - 1.' },
          { label: 'Found @4!', values: [4, 5, 6, 7, 0, 1, 2], pointers: { l: 4, mid: 4, r: 4 }, swapped: [4], stateChips: ['index = 4', '3 probes total'], note: 'Found target 0 at index 4 in just 3 comparisons!' },
        ],
      },
      relatedQuestionIds: ['binary-search-classic', 'search-rotated-sorted', 'find-min-rotated'],
    },
    {
      slug: 'greedy-arrays',
      title: 'Greedy on Arrays',
      subtitle: 'Running Extremum · Farthest Reachable Index',
      summary: 'Make one locally optimal decision per step — track cheapest buy price or farthest reachable jump — without full DP arrays.',
      intuition:
        'When the best choice up to index `i` only depends on a single summary statistic of `[0..i-1]` (like `minPrice` or `maxReach`), you don’t need a DP table at all.',
      whenToUse: [
        'Best Time to Buy and Sell Stock (single transaction: track min price seen so far).',
        'Jump Game reachability (track farthest index reachable so far).',
      ],
      keyInvariants: [
        'In Jump Game, if current index `i > maxReach`, you are stranded and must return `false`.',
        'In Stock I, update `minPrice` and `maxProfit = max(maxProfit, price - minPrice)` in one pass.',
      ],
      pitfalls: [
        'Overcomplicating single-transaction Stock with 2D DP when a 2-variable greedy scan is optimal.',
      ],
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      templateTitle: 'Running Min / Max Reach',
      templateCpp: `int maxReach = 0;
for (int i = 0; i < (int)nums.size(); i++) {
    if (i > maxReach) return false;
    maxReach = max(maxReach, i + nums[i]);
}
return true;`,
      templatePython: `max_reach = 0
for i, jump in enumerate(nums):
    if i > max_reach:
        return False
    max_reach = max(max_reach, i + jump)
return True`,
      flowOverview: 'Expand farthest reach greedily on [2, 3, 1, 1, 4].',
      flowSteps: [
        { step: 1, title: 'i=0, jump=2', state: 'reach=2', input: '0 ≤ 0', output: 'maxReach=2', detail: 'Can jump to index 1 or 2.', complexity: 'i=0', intensity: 40 },
        { step: 2, title: 'i=1, jump=3', state: '1+3=4', input: '1 ≤ 2', output: 'maxReach=4', detail: 'Last index (4) is already reachable!', complexity: 'i=1', intensity: 95 },
      ],
      relatedQuestionIds: ['best-time-stock', 'jump-game'],
    },
    {
      slug: 'sorting-and-scan',
      title: 'Sorting + Scan',
      subtitle: '3Sum Deduplication · Interval Scheduling',
      summary: 'Paying O(n log n) upfront unlocks clean two-pointer scans, duplicate skipping, and earliest-end-time greedy selection.',
      intuition:
        'Unordered tuples or overlapping intervals hide structure. Sort by value (for 3Sum) or by END time (for Non-overlapping Intervals), and the optimal linear pass falls right out.',
      whenToUse: [
        'Unique triplets/quadruplets summing to a target (3Sum).',
        'Maximizing non-overlapping intervals / minimizing removals (sort by end time).',
      ],
      keyInvariants: [
        'For Non-overlapping Intervals, sorting by END time leaves the most room for future intervals.',
        'In 3Sum, skip duplicate anchors (`nums[i] == nums[i-1]`) AND skip duplicate `l`/`r` values after hitting 0.',
      ],
      pitfalls: [
        'Sorting intervals by start time instead of end time for maximum non-overlapping count (fails on one giant interval starting at 0!).',
      ],
      timeComplexity: 'O(n log n) or O(n²) for 3Sum',
      spaceComplexity: 'O(1) extra (excluding sort stack)',
      templateTitle: 'Earliest-End Interval Greedy',
      templateCpp: `sort(intervals.begin(), intervals.end(),
     [](auto& a, auto& b) { return a[1] < b[1]; });
int removals = 0, prevEnd = intervals[0][1];
for (int i = 1; i < (int)intervals.size(); i++) {
    if (intervals[i][0] < prevEnd) removals++;
    else prevEnd = intervals[i][1];
}
return removals;`,
      templatePython: `intervals.sort(key=lambda x: x[1])
removals = 0
prev_end = intervals[0][1]
for start, end in intervals[1:]:
    if start < prev_end:
        removals += 1
    else:
        prev_end = end
return removals`,
      flowOverview: 'Sort by finish time, greedily keep earliest-finishing compatible intervals.',
      flowSteps: [
        { step: 1, title: 'Sort by end time', state: 'O(n log n)', input: 'Raw intervals', output: '[1,2],[2,3],[1,3],[3,4]', detail: 'Always finish as early as possible to maximize remaining timeline.', complexity: 'Sort', intensity: 60 },
        { step: 2, title: 'Keep [1,2] & [2,3]', state: 'prevEnd=3', input: 'start 2 ≥ 2', output: 'removals=0', detail: 'Touching endpoints do not overlap.', complexity: 'Keep', intensity: 40 },
        { step: 3, title: 'Drop [1,3]', state: '1 < 3', input: 'overlap!', output: 'removals=1', detail: 'Dropping the later-ending interval keeps optimal room for [3,4].', complexity: 'Prune', intensity: 88 },
      ],
      relatedQuestionIds: ['three-sum', 'non-overlapping-intervals'],
    },
    {
      slug: 'special-techniques',
      title: 'Special Array Techniques',
      subtitle: 'Reversal · Boyer-Moore · Dutch Flag · Index Marking · Next Perm',
      summary: 'Classic interview algorithms that achieve O(n) time and O(1) extra space through clever structural invariants.',
      intuition:
        'Each trick exploits a specific constraint: values in `1..n` let the array double as its own hash map (negate `nums[val-1]`); 3 distinct values `{0,1,2}` partition in one pass via low/mid/high; a strict majority survives pairwise cancellation.',
      whenToUse: [
        'Rotate Array in O(1) space → 3 reversals.',
        'Sort 0s, 1s, 2s in one pass → Dutch National Flag.',
        'Majority element > n/2 → Boyer-Moore voting.',
        'Find duplicates / mismatch with values in 1..n → Sign / Index marking.',
        'Lexicographical next ordering → Find rightmost pivot, swap next-greater, reverse suffix.',
      ],
      keyInvariants: [
        'Dutch National Flag: `[0..low-1]=0`, `[low..mid-1]=1`, `[mid..high]=unknown`, `[high+1..n-1]=2`. Only do NOT advance `mid` after swapping with `high`!',
        'Boyer-Moore: every non-majority pair cancels out; the majority (>n/2) always remains standing.',
      ],
      pitfalls: [
        'Advancing `mid++` when swapping `nums[mid]` with `nums[high]` in Dutch National Flag skips checking the swapped-in element!',
        'Forgetting `k %= n` in Rotate Array when `k >= n`.',
      ],
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      templateTitle: 'Dutch National Flag + Boyer-Moore',
      templateCpp: `// Dutch National Flag (3-way partition)
int low = 0, mid = 0, high = (int)nums.size() - 1;
while (mid <= high) {
    if (nums[mid] == 0) swap(nums[low++], nums[mid++]);
    else if (nums[mid] == 1) mid++;
    else swap(nums[mid], nums[high--]); // don't mid++!
}

// Boyer-Moore Voting
int cand = 0, cnt = 0;
for (int x : nums) {
    if (cnt == 0) cand = x;
    cnt += (x == cand) ? 1 : -1;
}`,
      templatePython: `# Dutch National Flag
low = mid = 0
high = len(nums) - 1
while mid <= high:
    if nums[mid] == 0:
        nums[low], nums[mid] = nums[mid], nums[low]
        low += 1; mid += 1
    elif nums[mid] == 1:
        mid += 1
    else:
        nums[mid], nums[high] = nums[high], nums[mid]
        high -= 1`,
      flowOverview: '3-way invariant maintenance on [2, 0, 2, 1, 1, 0].',
      flowSteps: [
        { step: 1, title: 'mid=0 sees 2', state: 'low=0, mid=0, high=5', input: 'swap(0, 5)', output: '[0,0,2,1,1,2], high=4', detail: 'Do NOT advance mid because the swapped element (0) is unchecked.', complexity: 'Case 2', intensity: 72 },
        { step: 2, title: 'mid=0 sees 0', state: 'low=0, mid=0, high=4', input: 'swap(0, 0)', output: 'low=1, mid=1', detail: '0 locked safely in left zone.', complexity: 'Case 0', intensity: 45 },
        { step: 3, title: 'Finish when mid > high', state: '[0,0,1,1,2,2]', input: 'unknown empty', output: 'Sorted in 1 pass!', detail: 'Every element categorized in O(n) time and O(1) space.', complexity: 'Done', intensity: 96 },
      ],
      arrayTrace: {
        title: 'Dutch National Flag — 3-Way Partition',
        subtitle: '[0..low-1] = 0s, [low..mid-1] = 1s, [mid..high] = unknown, [high+1..n-1] = 2s.',
        frames: [
          { label: 'See 2', values: [2, 0, 2, 1, 1, 0], pointers: { low: 0, mid: 0, high: 5 }, highlight: [0, 5], stateChips: ['mid=2 → swap w/ high'], note: 'nums[mid] == 2: swap index 0 and 5, decrement high ONLY (keep mid at 0!).' },
          { label: 'Check 0', values: [0, 0, 2, 1, 1, 2], pointers: { low: 0, mid: 0, high: 4 }, swapped: [0], stateChips: ['mid=0 → swap w/ low'], note: 'The swapped-in value is 0! Swap with low and advance both low and mid.' },
          { label: 'Skip 0', values: [0, 0, 2, 1, 1, 2], pointers: { low: 1, mid: 1, high: 4 }, highlight: [1], stateChips: ['mid=0 → low++, mid++'], note: 'Another 0 locked cleanly into the front 0s zone.' },
          { label: 'Swap 2', values: [0, 0, 2, 1, 1, 2], pointers: { low: 2, mid: 2, high: 4 }, swapped: [2, 4], stateChips: ['swap(2, 4), high--'], note: 'nums[2] == 2: swap with high (4) and decrement high.' },
          { label: 'Scan 1s', values: [0, 0, 1, 1, 2, 2], pointers: { low: 2, mid: 3, high: 3 }, window: [2, 3], stateChips: ['mid=1 → mid++'], note: '1s naturally stay in the middle band!' },
          { label: 'Sorted!', values: [0, 0, 1, 1, 2, 2], pointers: { low: 2, high: 3 }, swapped: [0, 1, 2, 3, 4, 5], stateChips: ['1 pass', 'O(1) space'], note: 'mid > high — entire array partitioned in one linear pass.' },
        ],
      },
      relatedQuestionIds: ['rotate-array', 'sort-colors', 'majority-element', 'next-permutation', 'find-all-duplicates', 'set-mismatch', 'kth-largest'],
    },
  ],
  questions: [
    {
      id: 'move-zeroes',
      title: 'Move Zeroes',
      lcNumber: 283,
      leetcodeUrl: 'https://leetcode.com/problems/move-zeroes/',
      difficulty: 'Easy',
      pattern: 'Two Pointers',
      logicSlug: 'two-pointers',
      defaultSolved: true,
      summary: 'Shift all 0s to the end in-place while preserving relative order of non-zero elements.',
      problemStatement: 'Given an integer array nums, move all 0s to the end of it while maintaining the relative order of the non-zero elements. You must do this in-place without making a copy of the array.',
      exampleInput: 'nums = [0, 1, 0, 3, 12]',
      exampleOutput: '[1, 3, 12, 0, 0]',
      constraints: ['1 ≤ nums.length ≤ 10⁴'],
      hints: [
        'Use two pointers: one tracks where the next non-zero element belongs.',
        'Scan with fast pointer; whenever nums[fast] != 0, swap with nums[slow] and advance slow.',
        'After the loop, every element before slow is non-zero in original order and the tail is all zeroes.',
      ],
      approaches: [
        { name: 'Extra Array Copy', tag: 'Brute', time: 'O(n)', space: 'O(n)', explanation: 'Copy non-zeroes into a new list, pad trailing zeroes, write back.' },
        { name: 'Slow/Fast Swap', tag: 'Optimal', time: 'O(n)', space: 'O(1)', explanation: 'Maintain slow write index; swap non-zeroes forward in a single pass.' },
      ],
      keyTakeaway: 'Slow/fast swapping preserves relative order without overwriting unread data.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      codeCpp: `void moveZeroes(vector<int>& nums) {
    int slow = 0;
    for (int i = 0; i < (int)nums.size(); i++) {
        if (nums[i] != 0) {
            swap(nums[slow++], nums[i]);
        }
    }
}`,
      codePython: `def moveZeroes(nums: list[int]) -> None:
    slow = 0
    for i in range(len(nums)):
        if nums[i] != 0:
            nums[slow], nums[i] = nums[i], nums[slow]
            slow += 1`,
      dryRunOverview: 'Trace slow/fast swap on [0, 1, 0, 3, 12].',
      dryRunSteps: [
        { step: 1, title: 'i=0 (0)', state: 'slow=0', input: '0 == 0', output: '[0,1,0,3,12]', detail: 'Skip zero; slow stays at 0.', complexity: 'skip', intensity: 25 },
        { step: 2, title: 'i=1 (1)', state: 'slow=0→1', input: 'swap(0,1)', output: '[1,0,0,3,12]', detail: 'Non-zero moved to front.', complexity: 'swap', intensity: 72 },
        { step: 3, title: 'i=3 (3)', state: 'slow=1→2', input: 'swap(1,3)', output: '[1,3,0,0,12]', detail: 'Non-zero swapped past leading zeroes.', complexity: 'swap', intensity: 82 },
        { step: 4, title: 'i=4 (12)', state: 'slow=2→3', input: 'swap(2,4)', output: '[1,3,12,0,0]', detail: 'Done in one linear pass!', complexity: 'done', intensity: 96 },
      ],
      arrayTrace: {
        title: 'Move Zeroes — Slow/Fast In-Place Compaction',
        subtitle: 'Non-zero elements glide forward while preserving their original order.',
        frames: [
          { label: 'Skip 0', values: [0, 1, 0, 3, 12], pointers: { slow: 0, i: 0 }, highlight: [0], stateChips: ['nums[i] == 0'], note: '0 stays in place; only i advances while slow waits at index 0.' },
          { label: 'Swap (0,1)', values: [1, 0, 0, 3, 12], pointers: { slow: 1, i: 1 }, swapped: [0, 1], stateChips: ['swapped 0 ↔ 1'], note: 'Found 1! Swap with slow (0), then advance both slow and i.' },
          { label: 'Skip 0', values: [1, 0, 0, 3, 12], pointers: { slow: 1, i: 2 }, highlight: [2], stateChips: ['nums[i] == 0'], note: 'Another 0 — slow stays guarding index 1.' },
          { label: 'Swap (1,3)', values: [1, 3, 0, 0, 12], pointers: { slow: 2, i: 3 }, swapped: [1, 3], stateChips: ['swapped 1 ↔ 3'], note: 'Found 3! Swap into slow position 1; relative order [1, 3] preserved.' },
          { label: 'Done!', values: [1, 3, 12, 0, 0], pointers: { slow: 3, i: 4 }, swapped: [2, 4], stateChips: ['O(n) time', 'O(1) space'], note: 'Final swap pulls 12 to index 2. All zeroes sit cleanly at the tail!' },
        ],
      },
    },
    {
      id: 'rotate-array',
      title: 'Rotate Array',
      lcNumber: 189,
      leetcodeUrl: 'https://leetcode.com/problems/rotate-array/',
      difficulty: 'Medium',
      pattern: 'Special Techniques',
      logicSlug: 'special-techniques',
      defaultSolved: true,
      summary: 'Rotate an array right by k steps in O(n) time and O(1) space using three reversals.',
      problemStatement: 'Given an integer array nums, rotate the array to the right by k steps, where k is non-negative.',
      exampleInput: 'nums = [1, 2, 3, 4, 5, 6, 7], k = 3',
      exampleOutput: '[5, 6, 7, 1, 2, 3, 4]',
      constraints: ['1 ≤ nums.length ≤ 10⁵', '0 ≤ k ≤ 10⁵'],
      hints: [
        'Handle k larger than array length using k %= n.',
        'Reverse the whole array first — notice where the last k elements land!',
        'Now reverse [0..k-1] and [k..n-1] independently to restore internal order.',
      ],
      approaches: [
        { name: 'Modulo Copy Array', tag: 'Brute', time: 'O(n)', space: 'O(n)', explanation: 'Place each nums[i] at index (i + k) % n in a temporary array.' },
        { name: 'Three Reversals', tag: 'Optimal', time: 'O(n)', space: 'O(1)', explanation: 'Reverse [0..n-1], then [0..k-1], then [k..n-1].' },
      ],
      keyTakeaway: 'Reversing twice cancels reversal while moving segments across the array in O(1) space.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      codeCpp: `void rotate(vector<int>& nums, int k) {
    int n = nums.size();
    k %= n;
    reverse(nums.begin(), nums.end());
    reverse(nums.begin(), nums.begin() + k);
    reverse(nums.begin() + k, nums.end());
}`,
      codePython: `def rotate(nums: list[int], k: int) -> None:
    n = len(nums)
    k %= n
    def rev(l, r):
        while l < r:
            nums[l], nums[r] = nums[r], nums[l]
            l += 1; r -= 1
    rev(0, n - 1)
    rev(0, k - 1)
    rev(k, n - 1)`,
    },
    {
      id: 'remove-duplicates',
      title: 'Remove Duplicates from Sorted Array',
      lcNumber: 26,
      leetcodeUrl: 'https://leetcode.com/problems/remove-duplicates-from-sorted-array/',
      difficulty: 'Easy',
      pattern: 'Two Pointers',
      logicSlug: 'two-pointers',
      defaultSolved: true,
      summary: 'Compact unique elements to the front of a sorted array in-place and return the unique count.',
      problemStatement: 'Given an integer array nums sorted in non-decreasing order, remove duplicates in-place such that each unique element appears only once and return k, the number of unique elements.',
      exampleInput: 'nums = [1, 1, 2]',
      exampleOutput: '2, nums = [1, 2, _]',
      hints: [
        'Because nums is sorted, duplicates are always adjacent.',
        'Slow pointer tracks the last written unique element; fast scans ahead.',
        'When nums[fast] != nums[slow], increment slow and copy nums[fast].',
      ],
      approaches: [
        { name: 'Ordered Set', tag: 'Brute', time: 'O(n log n)', space: 'O(n)', explanation: 'Insert into a set and overwrite nums.' },
        { name: 'Slow/Fast Pointers', tag: 'Optimal', time: 'O(n)', space: 'O(1)', explanation: 'Overwrite only when a new distinct value appears.' },
      ],
      keyTakeaway: 'Sorted input groups duplicates together — slow/fast gives O(1) space.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      codeCpp: `int removeDuplicates(vector<int>& nums) {
    int slow = 0;
    for (int fast = 1; fast < (int)nums.size(); fast++) {
        if (nums[fast] != nums[slow]) {
            nums[++slow] = nums[fast];
        }
    }
    return slow + 1;
}`,
      codePython: `def removeDuplicates(nums: list[int]) -> int:
    if not nums:
        return 0
    slow = 0
    for fast in range(1, len(nums)):
        if nums[fast] != nums[slow]:
            slow += 1
            nums[slow] = nums[fast]
    return slow + 1`,
    },
    {
      id: 'sort-colors',
      title: 'Sort Colors',
      lcNumber: 75,
      leetcodeUrl: 'https://leetcode.com/problems/sort-colors/',
      difficulty: 'Medium',
      pattern: 'Special Techniques',
      logicSlug: 'special-techniques',
      defaultSolved: true,
      summary: 'Sort an array of 0s, 1s, and 2s in one single pass using Dutch National Flag 3-pointer partitioning.',
      problemStatement: 'Given an array nums with n objects colored red (0), white (1), or blue (2), sort them in-place so that objects of the same color are adjacent, in one pass and O(1) space.',
      exampleInput: 'nums = [2, 0, 2, 1, 1, 0]',
      exampleOutput: '[0, 0, 1, 1, 2, 2]',
      hints: [
        'Use three pointers: low (0 boundary), mid (scanner), high (2 boundary).',
        'If nums[mid] == 0: swap with low, increment both low and mid.',
        'If nums[mid] == 2: swap with high, decrement high ONLY (do not advance mid!).',
      ],
      approaches: [
        { name: 'Two-Pass Counting', tag: 'Better', time: 'O(n)', space: 'O(1)', explanation: 'Count 0s, 1s, 2s then overwrite in a second pass.' },
        { name: 'Dutch National Flag', tag: 'Optimal', time: 'O(n)', space: 'O(1)', explanation: 'Single-pass 3-way partition preserving [0..low-1]=0, [low..mid-1]=1, [high+1..n-1]=2.' },
      ],
      keyTakeaway: 'Never advance `mid` after swapping with `high` — the new value hasn’t been inspected.',
      timeComplexity: 'O(n) single pass',
      spaceComplexity: 'O(1)',
      codeCpp: `void sortColors(vector<int>& nums) {
    int low = 0, mid = 0, high = (int)nums.size() - 1;
    while (mid <= high) {
        if (nums[mid] == 0) swap(nums[low++], nums[mid++]);
        else if (nums[mid] == 1) mid++;
        else swap(nums[mid], nums[high--]);
    }
}`,
      codePython: `def sortColors(nums: list[int]) -> None:
    low = mid = 0
    high = len(nums) - 1
    while mid <= high:
        if nums[mid] == 0:
            nums[low], nums[mid] = nums[mid], nums[low]
            low += 1; mid += 1
        elif nums[mid] == 1:
            mid += 1
        else:
            nums[mid], nums[high] = nums[high], nums[mid]
            high -= 1`,
    },
    {
      id: 'two-sum',
      title: 'Two Sum',
      lcNumber: 1,
      leetcodeUrl: 'https://leetcode.com/problems/two-sum/',
      difficulty: 'Easy',
      pattern: 'Hashing',
      logicSlug: 'hashing',
      defaultSolved: true,
      summary: 'Return indices of the two numbers summing to target using a single-pass HashMap.',
      problemStatement: 'Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.',
      exampleInput: 'nums = [2, 7, 11, 15], target = 9',
      exampleOutput: '[0, 1]',
      hints: [
        'Use a hashmap storing value → index for elements already visited.',
        'At each element, look up target − nums[i].',
        'Insert nums[i] into the map AFTER checking.',
      ],
      approaches: [
        { name: 'Nested Loops', tag: 'Brute', time: 'O(n²)', space: 'O(1)', explanation: 'Try every pair (i, j).' },
        { name: 'Single-Pass HashMap', tag: 'Optimal', time: 'O(n)', space: 'O(n)', explanation: 'Check complement in O(1) expected time before inserting current item.' },
      ],
      keyTakeaway: 'When unsorted and you need indices, HashMap beats sorting.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      codeCpp: `vector<int> twoSum(vector<int>& nums, int target) {
    unordered_map<int, int> seen;
    for (int i = 0; i < (int)nums.size(); i++) {
        int need = target - nums[i];
        if (seen.count(need)) return {seen[need], i};
        seen[nums[i]] = i;
    }
    return {};
}`,
      codePython: `def twoSum(nums: list[int], target: int) -> list[int]:
    seen = {}
    for i, num in enumerate(nums):
        comp = target - num
        if comp in seen:
            return [seen[comp], i]
        seen[num] = i
    return []`,
    },
    {
      id: 'contains-duplicate',
      title: 'Contains Duplicate',
      lcNumber: 217,
      leetcodeUrl: 'https://leetcode.com/problems/contains-duplicate/',
      difficulty: 'Easy',
      pattern: 'Hashing',
      logicSlug: 'hashing',
      defaultSolved: true,
      summary: 'Return true if any integer appears at least twice using a HashSet.',
      problemStatement: 'Given an integer array nums, return true if any value appears at least twice in the array, and false if every element is distinct.',
      exampleInput: 'nums = [1, 2, 3, 1]',
      exampleOutput: 'true',
      hints: ['Track seen numbers in a hash set.', 'Return true immediately on collision.'],
      approaches: [
        { name: 'Sort & Compare Adjacent', tag: 'Better', time: 'O(n log n)', space: 'O(1)', explanation: 'Sort and check nums[i] == nums[i-1].' },
        { name: 'HashSet', tag: 'Optimal', time: 'O(n)', space: 'O(n)', explanation: 'Early exit the moment a duplicate is found.' },
      ],
      keyTakeaway: 'Set lookup trades memory for linear early-exit duplicate checks.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      codeCpp: `bool containsDuplicate(vector<int>& nums) {
    unordered_set<int> seen;
    for (int x : nums) {
        if (!seen.insert(x).second) return true;
    }
    return false;
}`,
      codePython: `def containsDuplicate(nums: list[int]) -> bool:
    seen = set()
    for x in nums:
        if x in seen:
            return True
        seen.add(x)
    return False`,
    },
    {
      id: 'majority-element',
      title: 'Majority Element',
      lcNumber: 169,
      leetcodeUrl: 'https://leetcode.com/problems/majority-element/',
      difficulty: 'Easy',
      pattern: 'Special Techniques',
      logicSlug: 'special-techniques',
      defaultSolved: true,
      summary: 'Find the element appearing > n/2 times in O(n) time and O(1) space via Boyer-Moore Voting.',
      problemStatement: 'Given an array nums of size n, return the majority element that appears more than ⌊n / 2⌋ times.',
      exampleInput: 'nums = [2, 2, 1, 1, 1, 2, 2]',
      exampleOutput: '2',
      hints: ['Think of pairing different elements to cancel each other out.', 'Keep candidate and count; reset candidate when count == 0.'],
      approaches: [
        { name: 'Frequency Map', tag: 'Better', time: 'O(n)', space: 'O(n)', explanation: 'Count frequencies and return key with count > n/2.' },
        { name: 'Boyer-Moore Voting', tag: 'Optimal', time: 'O(n)', space: 'O(1)', explanation: 'Non-majority items cancel out 1-for-1; true majority survives.' },
      ],
      keyTakeaway: 'Boyer-Moore only guarantees correctness when a strict >n/2 majority exists (otherwise verify in a 2nd pass).',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      codeCpp: `int majorityElement(vector<int>& nums) {
    int cand = 0, count = 0;
    for (int x : nums) {
        if (count == 0) cand = x;
        count += (x == cand) ? 1 : -1;
    }
    return cand;
}`,
      codePython: `def majorityElement(nums: list[int]) -> int:
    cand = None
    count = 0
    for x in nums:
        if count == 0:
            cand = x
        count += 1 if x == cand else -1
    return cand`,
    },
    {
      id: 'subarray-sum-equals-k',
      title: 'Subarray Sum Equals K',
      lcNumber: 560,
      leetcodeUrl: 'https://leetcode.com/problems/subarray-sum-equals-k/',
      difficulty: 'Medium',
      pattern: 'Prefix / Suffix',
      logicSlug: 'prefix-suffix',
      defaultSolved: true,
      summary: 'Count all contiguous subarrays summing to k (including negatives) via Prefix Sum + HashMap.',
      problemStatement: 'Given an array of integers nums and an integer k, return the total number of subarrays whose sum equals k.',
      exampleInput: 'nums = [1, 2, 3], k = 3',
      exampleOutput: '2',
      hints: [
        'Sliding window fails because nums can contain negative numbers!',
        'Track running prefix_sum and a hashmap of prefix sum frequencies.',
        'At each step, add freq[prefix_sum - k] to your answer. Seed freq = {0: 1}.',
      ],
      approaches: [
        { name: 'Enumerate Subarrays', tag: 'Brute', time: 'O(n²)', space: 'O(1)', explanation: 'Fix start i and accumulate sum through end j.' },
        { name: 'Prefix Sum + HashMap', tag: 'Optimal', time: 'O(n)', space: 'O(n)', explanation: 'Count earlier prefixes equal to current_sum − k.' },
      ],
      keyTakeaway: 'Negative values kill sliding window — reach straight for Prefix Sum + HashMap.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      codeCpp: `int subarraySum(vector<int>& nums, int k) {
    unordered_map<int, int> freq;
    freq[0] = 1;
    int sum = 0, count = 0;
    for (int x : nums) {
        sum += x;
        if (freq.count(sum - k)) count += freq[sum - k];
        freq[sum]++;
    }
    return count;
}`,
      codePython: `def subarraySum(nums: list[int], k: int) -> int:
    freq = {0: 1}
    prefix = count = 0
    for x in nums:
        prefix += x
        count += freq.get(prefix - k, 0)
        freq[prefix] = freq.get(prefix, 0) + 1
    return count`,
    },
    {
      id: 'range-sum-query',
      title: 'Range Sum Query - Immutable',
      lcNumber: 303,
      leetcodeUrl: 'https://leetcode.com/problems/range-sum-query-immutable/',
      difficulty: 'Easy',
      pattern: 'Prefix / Suffix',
      logicSlug: 'prefix-suffix',
      defaultSolved: true,
      summary: 'Answer arbitrary subarray sum queries in O(1) using an offset prefix array.',
      problemStatement: 'Design NumArray supporting sumRange(left, right) returning the sum of nums[left..right] inclusive.',
      exampleInput: 'nums = [-2, 0, 3, -5, 2, -1], sumRange(2, 5)',
      exampleOutput: '-1',
      hints: ['Build prefix of length n+1 with prefix[0] = 0.', 'sumRange(l, r) = prefix[r+1] - prefix[l].'],
      approaches: [
        { name: 'Loop per query', tag: 'Brute', time: 'O(n) / query', space: 'O(1)', explanation: 'Sum elements directly on every call.' },
        { name: 'Prefix Sum Array', tag: 'Optimal', time: 'O(n) build, O(1) query', space: 'O(n)', explanation: 'Subtract two precomputed cumulative sums.' },
      ],
      keyTakeaway: '1-indexed prefix arrays remove the `left == 0` special case forever.',
      timeComplexity: 'O(1) query',
      spaceComplexity: 'O(n)',
      codeCpp: `class NumArray {
    vector<int> prefix;
public:
    NumArray(vector<int>& nums) : prefix(nums.size() + 1, 0) {
        for (int i = 0; i < (int)nums.size(); i++)
            prefix[i + 1] = prefix[i] + nums[i];
    }
    int sumRange(int left, int right) {
        return prefix[right + 1] - prefix[left];
    }
};`,
      codePython: `class NumArray:
    def __init__(self, nums: list[int]):
        self.prefix = [0] * (len(nums) + 1)
        for i, x in enumerate(nums):
            self.prefix[i + 1] = self.prefix[i] + x

    def sumRange(self, left: int, right: int) -> int:
        return self.prefix[right + 1] - self.prefix[left]`,
    },
    {
      id: 'product-except-self',
      title: 'Product of Array Except Self',
      lcNumber: 238,
      leetcodeUrl: 'https://leetcode.com/problems/product-of-array-except-self/',
      difficulty: 'Medium',
      pattern: 'Prefix / Suffix',
      logicSlug: 'prefix-suffix',
      defaultSolved: true,
      summary: 'Compute product of all elements except nums[i] without division in O(1) extra space.',
      problemStatement: 'Given an integer array nums, return an array answer such that answer[i] equals the product of all elements of nums except nums[i], without using division.',
      exampleInput: 'nums = [1, 2, 3, 4]',
      exampleOutput: '[24, 12, 8, 6]',
      hints: ['Split the product into left_product × right_product.', 'Pass 1 stores prefix products in output[]; pass 2 multiplies suffix products backward.'],
      approaches: [
        { name: 'Prefix + Suffix Arrays', tag: 'Better', time: 'O(n)', space: 'O(n)', explanation: 'Maintain two arrays left[] and right[] and multiply them.' },
        { name: 'Output Reuse (2 passes)', tag: 'Optimal', time: 'O(n)', space: 'O(1) extra', explanation: 'Accumulate left product forward into output, then scalar right product backward.' },
      ],
      keyTakeaway: 'Combining left & right sweeps handles zeroes gracefully without division.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1) extra',
      codeCpp: `vector<int> productExceptSelf(vector<int>& nums) {
    int n = nums.size();
    vector<int> out(n, 1);
    int left = 1;
    for (int i = 0; i < n; i++) { out[i] = left; left *= nums[i]; }
    int right = 1;
    for (int i = n - 1; i >= 0; i--) { out[i] *= right; right *= nums[i]; }
    return out;
}`,
      codePython: `def productExceptSelf(nums: list[int]) -> list[int]:
    n = len(nums)
    out = [1] * n
    left = 1
    for i in range(n):
        out[i] = left
        left *= nums[i]
    right = 1
    for i in range(n - 1, -1, -1):
        out[i] *= right
        right *= nums[i]
    return out`,
    },
    {
      id: 'two-sum-ii',
      title: 'Two Sum II - Input Array Is Sorted',
      lcNumber: 167,
      leetcodeUrl: 'https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/',
      difficulty: 'Medium',
      pattern: 'Two Pointers',
      logicSlug: 'two-pointers',
      defaultSolved: true,
      summary: 'Use opposite pointers on a sorted array to find the 1-indexed pair in O(1) space.',
      problemStatement: 'Given a 1-indexed sorted array numbers, find two numbers that add up to target using constant extra space.',
      exampleInput: 'numbers = [2, 7, 11, 15], target = 9',
      exampleOutput: '[1, 2]',
      hints: ['Start l at 0 and r at n-1.', 'If sum < target move l++; if sum > target move r--.'],
      approaches: [
        { name: 'HashMap', tag: 'Better', time: 'O(n)', space: 'O(n)', explanation: 'Works but ignores sorted property and breaks O(1) space.' },
        { name: 'Opposite Two Pointers', tag: 'Optimal', time: 'O(n)', space: 'O(1)', explanation: 'Monotonicity discards a full row/column each comparison.' },
      ],
      keyTakeaway: 'Sorted + pair target = opposite two pointers.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      codeCpp: `vector<int> twoSum(vector<int>& nums, int target) {
    int l = 0, r = (int)nums.size() - 1;
    while (l < r) {
        int s = nums[l] + nums[r];
        if (s == target) return {l + 1, r + 1};
        if (s < target) l++; else r--;
    }
    return {};
}`,
      codePython: `def twoSum(numbers: list[int], target: int) -> list[int]:
    l, r = 0, len(numbers) - 1
    while l < r:
        s = numbers[l] + numbers[r]
        if s == target:
            return [l + 1, r + 1]
        elif s < target:
            l += 1
        else:
            r -= 1
    return []`,
    },
    {
      id: 'container-with-most-water',
      title: 'Container With Most Water',
      lcNumber: 11,
      leetcodeUrl: 'https://leetcode.com/problems/container-with-most-water/',
      difficulty: 'Medium',
      pattern: 'Two Pointers',
      logicSlug: 'two-pointers',
      summary: 'Shrink from the shorter wall inward to maximize area = min(h[l], h[r]) × (r − l).',
      problemStatement: 'Given n vertical lines height[i], find two lines that together with the x-axis form a container holding the most water.',
      exampleInput: 'height = [1, 8, 6, 2, 5, 4, 8, 3, 7]',
      exampleOutput: '49',
      hints: ['Width shrinks by 1 no matter which pointer moves.', 'Moving the taller line can NEVER beat the current min height — so always move the shorter line!'],
      approaches: [
        { name: 'All Pairs', tag: 'Brute', time: 'O(n²)', space: 'O(1)', explanation: 'Check every pair (l, r).' },
        { name: 'Greedy Two Pointers', tag: 'Optimal', time: 'O(n)', space: 'O(1)', explanation: 'Move the shorter wall inward hoping for a taller boundary.' },
      ],
      keyTakeaway: 'When constrained by `min(a, b)`, advance the bottleneck side.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      codeCpp: `int maxArea(vector<int>& h) {
    int l = 0, r = (int)h.size() - 1, ans = 0;
    while (l < r) {
        ans = max(ans, min(h[l], h[r]) * (r - l));
        if (h[l] < h[r]) l++; else r--;
    }
    return ans;
}`,
      codePython: `def maxArea(height: list[int]) -> int:
    l, r = 0, len(height) - 1
    ans = 0
    while l < r:
        ans = max(ans, min(height[l], height[r]) * (r - l))
        if height[l] < height[r]:
            l += 1
        else:
            r -= 1
    return ans`,
    },
    {
      id: 'three-sum',
      title: '3Sum',
      lcNumber: 15,
      leetcodeUrl: 'https://leetcode.com/problems/3sum/',
      difficulty: 'Medium',
      pattern: 'Sorting + Scan',
      logicSlug: 'sorting-and-scan',
      summary: 'Sort the array, fix each distinct anchor i, and run opposite Two Pointers for −nums[i].',
      problemStatement: 'Given an integer array nums, return all unique triplets [nums[i], nums[j], nums[k]] such that i ≠ j ≠ k and their sum equals 0.',
      exampleInput: 'nums = [-1, 0, 1, 2, -1, -4]',
      exampleOutput: '[[-1, -1, 2], [-1, 0, 1]]',
      hints: ['Sort first to handle duplicates effortlessly.', 'Skip repeated anchors nums[i] == nums[i-1], and skip duplicate l/r values after recording a match.'],
      approaches: [
        { name: 'Sort + Two Pointers', tag: 'Optimal', time: 'O(n²)', space: 'O(1) extra', explanation: 'Reduce 3Sum to n sorted Two-Sum subproblems with duplicate skipping.' },
      ],
      keyTakeaway: 'Deduplicating inside the pointer loop avoids slow set-of-tuples hashing.',
      timeComplexity: 'O(n²)',
      spaceComplexity: 'O(1) extra',
      codeCpp: `vector<vector<int>> threeSum(vector<int>& nums) {
    sort(nums.begin(), nums.end());
    vector<vector<int>> res;
    int n = nums.size();
    for (int i = 0; i < n - 2; i++) {
        if (i > 0 && nums[i] == nums[i - 1]) continue;
        int l = i + 1, r = n - 1;
        while (l < r) {
            int s = nums[i] + nums[l] + nums[r];
            if (s < 0) l++;
            else if (s > 0) r--;
            else {
                res.push_back({nums[i], nums[l++], nums[r--]});
                while (l < r && nums[l] == nums[l - 1]) l++;
                while (l < r && nums[r] == nums[r + 1]) r--;
            }
        }
    }
    return res;
}`,
      codePython: `def threeSum(nums: list[int]) -> list[list[int]]:
    nums.sort()
    res, n = [], len(nums)
    for i in range(n - 2):
        if i > 0 and nums[i] == nums[i - 1]:
            continue
        l, r = i + 1, n - 1
        while l < r:
            s = nums[i] + nums[l] + nums[r]
            if s < 0:
                l += 1
            elif s > 0:
                r -= 1
            else:
                res.append([nums[i], nums[l], nums[r]])
                l += 1; r -= 1
                while l < r and nums[l] == nums[l - 1]: l += 1
                while l < r and nums[r] == nums[r + 1]: r -= 1
    return res`,
    },
    {
      id: 'max-average-subarray',
      title: 'Maximum Average Subarray I',
      lcNumber: 643,
      leetcodeUrl: 'https://leetcode.com/problems/maximum-average-subarray-i/',
      difficulty: 'Easy',
      pattern: 'Sliding Window',
      logicSlug: 'sliding-window',
      summary: 'Slide a fixed-size window of length k across nums maintaining the running sum.',
      problemStatement: 'Find a contiguous subarray of length k that has the maximum average value and return it.',
      exampleInput: 'nums = [1, 12, -5, -6, 50, 3], k = 4',
      exampleOutput: '12.75',
      hints: ['Sum the first k elements.', 'For each i >= k, add nums[i] and subtract nums[i-k].'],
      approaches: [
        { name: 'Fixed Sliding Window', tag: 'Optimal', time: 'O(n)', space: 'O(1)', explanation: 'Update rolling sum in O(1) per shift.' },
      ],
      keyTakeaway: 'Divide by k only once at the end to avoid floating-point rounding drift.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      codeCpp: `double findMaxAverage(vector<int>& nums, int k) {
    long long win = 0;
    for (int i = 0; i < k; i++) win += nums[i];
    long long best = win;
    for (int i = k; i < (int)nums.size(); i++) {
        win += nums[i] - nums[i - k];
        best = max(best, win);
    }
    return (double)best / k;
}`,
      codePython: `def findMaxAverage(nums: list[int], k: int) -> float:
    win = sum(nums[:k])
    best = win
    for i in range(k, len(nums)):
        win += nums[i] - nums[i - k]
        best = max(best, win)
    return best / k`,
    },
    {
      id: 'longest-subarray-ones',
      title: "Longest Subarray of 1's After Deleting One Element",
      lcNumber: 1493,
      leetcodeUrl: 'https://leetcode.com/problems/longest-subarray-of-1s-after-deleting-one-element/',
      difficulty: 'Medium',
      pattern: 'Sliding Window',
      logicSlug: 'sliding-window',
      summary: 'Find the longest variable window containing at most one 0; answer is r − l (mandatory deletion).',
      problemStatement: 'Given a binary array nums, delete exactly one element and return the length of the longest non-empty subarray containing only 1s.',
      exampleInput: 'nums = [0, 1, 1, 1, 0, 1, 1, 0, 1]',
      exampleOutput: '5',
      hints: ['Reframe as: longest window with zeroes <= 1.', 'Because you MUST delete one element, length is `r - l`, not `r - l + 1`.'],
      approaches: [
        { name: 'Variable Window (≤1 zero)', tag: 'Optimal', time: 'O(n)', space: 'O(1)', explanation: 'Shrink left pointer whenever zero count exceeds 1.' },
      ],
      keyTakeaway: 'Subtract 1 from the window width (`r - l`) automatically handles both zero-present and all-ones inputs.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      codeCpp: `int longestSubarray(vector<int>& nums) {
    int l = 0, zeros = 0, ans = 0;
    for (int r = 0; r < (int)nums.size(); r++) {
        if (nums[r] == 0) zeros++;
        while (zeros > 1) {
            if (nums[l++] == 0) zeros--;
        }
        ans = max(ans, r - l);
    }
    return ans;
}`,
      codePython: `def longestSubarray(nums: list[int]) -> int:
    l = zeros = ans = 0
    for r, x in enumerate(nums):
        if x == 0:
            zeros += 1
        while zeros > 1:
            if nums[l] == 0:
                zeros -= 1
            l += 1
        ans = max(ans, r - l)
    return ans`,
    },
    {
      id: 'min-size-subarray-sum',
      title: 'Minimum Size Subarray Sum',
      lcNumber: 209,
      leetcodeUrl: 'https://leetcode.com/problems/minimum-size-subarray-sum/',
      difficulty: 'Medium',
      pattern: 'Sliding Window',
      logicSlug: 'sliding-window',
      summary: 'Shrink a variable window while sum ≥ target to record the shortest valid length.',
      problemStatement: 'Given an array of positive integers nums and a positive integer target, return the minimal length of a subarray whose sum is ≥ target (or 0 if none).',
      exampleInput: 'target = 7, nums = [2, 3, 1, 2, 4, 3]',
      exampleOutput: '2',
      hints: ['Because all numbers are strictly positive, expanding always increases sum and shrinking always decreases it.', 'Update ans inside the `while (sum >= target)` loop.'],
      approaches: [
        { name: 'Prefix Sum + Binary Search', tag: 'Better', time: 'O(n log n)', space: 'O(n)', explanation: 'Binary search first prefix >= prefix[i] + target.' },
        { name: 'Variable Sliding Window', tag: 'Optimal', time: 'O(n)', space: 'O(1)', explanation: 'Each index enters once and leaves at most once.' },
      ],
      keyTakeaway: 'Positivity unlocks monotonic variable sliding window.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      codeCpp: `int minSubArrayLen(int target, vector<int>& nums) {
    int l = 0, sum = 0, ans = INT_MAX;
    for (int r = 0; r < (int)nums.size(); r++) {
        sum += nums[r];
        while (sum >= target) {
            ans = min(ans, r - l + 1);
            sum -= nums[l++];
        }
    }
    return ans == INT_MAX ? 0 : ans;
}`,
      codePython: `def minSubArrayLen(target: int, nums: list[int]) -> int:
    l = s = 0
    ans = float('inf')
    for r, x in enumerate(nums):
        s += x
        while s >= target:
            ans = min(ans, r - l + 1)
            s -= nums[l]
            l += 1
    return 0 if ans == float('inf') else ans`,
    },
    {
      id: 'maximum-subarray',
      title: 'Maximum Subarray',
      lcNumber: 53,
      leetcodeUrl: 'https://leetcode.com/problems/maximum-subarray/',
      difficulty: 'Medium',
      pattern: 'Kadane',
      logicSlug: 'kadane-algorithm',
      summary: 'Classic Kadane’s algorithm finding the largest contiguous subarray sum in O(n).',
      problemStatement: 'Given an integer array nums, find the contiguous subarray with the largest sum and return its sum.',
      exampleInput: 'nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]',
      exampleOutput: '6',
      hints: ['At index i, ask: extend previous best subarray or start fresh at nums[i]?', 'Seed both curr and best with nums[0].'],
      approaches: [
        { name: 'Kadane’s Algorithm', tag: 'Optimal', time: 'O(n)', space: 'O(1)', explanation: 'curr = max(x, curr + x); best = max(best, curr).' },
      ],
      keyTakeaway: 'Never carry forward a negative running sum.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      codeCpp: `int maxSubArray(vector<int>& nums) {
    int curr = nums[0], best = nums[0];
    for (int i = 1; i < (int)nums.size(); i++) {
        curr = max(nums[i], curr + nums[i]);
        best = max(best, curr);
    }
    return best;
}`,
      codePython: `def maxSubArray(nums: list[int]) -> int:
    curr = best = nums[0]
    for x in nums[1:]:
        curr = max(x, curr + x)
        best = max(best, curr)
    return best`,
    },
    {
      id: 'maximum-product-subarray',
      title: 'Maximum Product Subarray',
      lcNumber: 152,
      leetcodeUrl: 'https://leetcode.com/problems/maximum-product-subarray/',
      difficulty: 'Medium',
      pattern: 'Kadane',
      logicSlug: 'kadane-algorithm',
      summary: 'Track BOTH curMax and curMin because multiplying by a negative flips the worst into the best.',
      problemStatement: 'Given an integer array nums, find a contiguous subarray that has the largest product and return that product.',
      exampleInput: 'nums = [2, 3, -2, 4]',
      exampleOutput: '6',
      hints: ['A negative number turns the smallest negative product into the largest positive one.', 'Swap curMax and curMin when x < 0!'],
      approaches: [
        { name: 'Dual-State Kadane', tag: 'Optimal', time: 'O(n)', space: 'O(1)', explanation: 'Maintain running max and min ending here; swap them upon seeing a negative.' },
      ],
      keyTakeaway: 'Multiplication isn’t monotonic across negatives — always keep the min state too.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      codeCpp: `int maxProduct(vector<int>& nums) {
    int curMax = nums[0], curMin = nums[0], ans = nums[0];
    for (int i = 1; i < (int)nums.size(); i++) {
        int x = nums[i];
        if (x < 0) swap(curMax, curMin);
        curMax = max(x, curMax * x);
        curMin = min(x, curMin * x);
        ans = max(ans, curMax);
    }
    return ans;
}`,
      codePython: `def maxProduct(nums: list[int]) -> int:
    cur_max = cur_min = ans = nums[0]
    for x in nums[1:]:
        if x < 0:
            cur_max, cur_min = cur_min, cur_max
        cur_max = max(x, cur_max * x)
        cur_min = min(x, cur_min * x)
        ans = max(ans, cur_max)
    return ans`,
    },
    {
      id: 'merge-sorted-array',
      title: 'Merge Sorted Array',
      lcNumber: 88,
      leetcodeUrl: 'https://leetcode.com/problems/merge-sorted-array/',
      difficulty: 'Easy',
      pattern: 'Two Pointers',
      logicSlug: 'two-pointers',
      summary: 'Fill nums1 from back to front so unread elements are never overwritten.',
      problemStatement: 'Merge sorted nums2 (length n) into sorted nums1 (length m+n, trailing n slots zeroed) in-place.',
      exampleInput: 'nums1 = [1,2,3,0,0,0], m = 3, nums2 = [2,5,6], n = 3',
      exampleOutput: '[1,2,2,3,5,6]',
      hints: ['Merging left-to-right overwrites nums1.', 'Start pointers at m-1, n-1, and write at m+n-1 going backwards.'],
      approaches: [
        { name: 'Backward Two Pointers', tag: 'Optimal', time: 'O(m+n)', space: 'O(1)', explanation: 'Place largest remaining value at tail write index.' },
      ],
      keyTakeaway: 'When free buffer space sits at the tail, fill from right to left.',
      timeComplexity: 'O(m + n)',
      spaceComplexity: 'O(1)',
      codeCpp: `void merge(vector<int>& a, int m, vector<int>& b, int n) {
    int i = m - 1, j = n - 1, k = m + n - 1;
    while (j >= 0) {
        if (i >= 0 && a[i] > b[j]) a[k--] = a[i--];
        else a[k--] = b[j--];
    }
}`,
      codePython: `def merge(nums1: list[int], m: int, nums2: list[int], n: int) -> None:
    i, j, k = m - 1, n - 1, m + n - 1
    while j >= 0:
        if i >= 0 and nums1[i] > nums2[j]:
            nums1[k] = nums1[i]; i -= 1
        else:
            nums1[k] = nums2[j]; j -= 1
        k -= 1`,
    },
    {
      id: 'non-overlapping-intervals',
      title: 'Non-overlapping Intervals',
      lcNumber: 435,
      leetcodeUrl: 'https://leetcode.com/problems/non-overlapping-intervals/',
      difficulty: 'Medium',
      pattern: 'Sorting + Scan',
      logicSlug: 'sorting-and-scan',
      summary: 'Sort by end time and count overlaps to get the minimum removals needed.',
      problemStatement: 'Given intervals, return the minimum number of intervals you need to remove to make the rest non-overlapping.',
      exampleInput: 'intervals = [[1,2],[2,3],[3,4],[1,3]]',
      exampleOutput: '1',
      hints: ['Minimizing removals == maximizing non-overlapping kept intervals.', 'Sort by finish time interval[1] ascending.'],
      approaches: [
        { name: 'Sort by End + Greedy', tag: 'Optimal', time: 'O(n log n)', space: 'O(1) extra', explanation: 'Whenever start < prevEnd, drop the overlapping interval.' },
      ],
      keyTakeaway: 'For interval packing, always finish as early as possible.',
      timeComplexity: 'O(n log n)',
      spaceComplexity: 'O(1) extra',
      codeCpp: `int eraseOverlapIntervals(vector<vector<int>>& intervals) {
    sort(intervals.begin(), intervals.end(),
         [](auto& a, auto& b) { return a[1] < b[1]; });
    int drop = 0, prevEnd = intervals[0][1];
    for (int i = 1; i < (int)intervals.size(); i++) {
        if (intervals[i][0] < prevEnd) drop++;
        else prevEnd = intervals[i][1];
    }
    return drop;
}`,
      codePython: `def eraseOverlapIntervals(intervals: list[list[int]]) -> int:
    intervals.sort(key=lambda x: x[1])
    drop = 0
    prev_end = intervals[0][1]
    for s, e in intervals[1:]:
        if s < prev_end:
            drop += 1
        else:
            prev_end = e
    return drop`,
    },
    {
      id: 'binary-search-classic',
      title: 'Binary Search',
      lcNumber: 704,
      leetcodeUrl: 'https://leetcode.com/problems/binary-search/',
      difficulty: 'Easy',
      pattern: 'Binary Search',
      logicSlug: 'binary-search-arrays',
      summary: 'Classic O(log n) search in a strictly sorted array.',
      problemStatement: 'Given a sorted array nums and target, return target’s index if found, otherwise −1.',
      exampleInput: 'nums = [-1, 0, 3, 5, 9, 12], target = 9',
      exampleOutput: '4',
      hints: ['Use l = 0, r = n - 1, while l <= r.', 'Overflow-safe mid = l + (r - l) / 2.'],
      approaches: [
        { name: 'Closed-Interval Binary Search', tag: 'Optimal', time: 'O(log n)', space: 'O(1)', explanation: 'Halve [l, r] each step until hit or l > r.' },
      ],
      keyTakeaway: 'Pick one boundary convention (`[l, r]` inclusive) and stick to it consistently.',
      timeComplexity: 'O(log n)',
      spaceComplexity: 'O(1)',
      codeCpp: `int search(vector<int>& nums, int target) {
    int l = 0, r = (int)nums.size() - 1;
    while (l <= r) {
        int m = l + (r - l) / 2;
        if (nums[m] == target) return m;
        if (nums[m] < target) l = m + 1;
        else r = m - 1;
    }
    return -1;
}`,
      codePython: `def search(nums: list[int], target: int) -> int:
    l, r = 0, len(nums) - 1
    while l <= r:
        m = l + (r - l) // 2
        if nums[m] == target:
            return m
        if nums[m] < target:
            l = m + 1
        else:
            r = m - 1
    return -1`,
    },
    {
      id: 'search-rotated-sorted',
      title: 'Search in Rotated Sorted Array',
      lcNumber: 33,
      leetcodeUrl: 'https://leetcode.com/problems/search-in-rotated-sorted-array/',
      difficulty: 'Medium',
      pattern: 'Binary Search',
      logicSlug: 'binary-search-arrays',
      summary: 'Locate target in O(log n) by detecting which half around mid is sorted.',
      problemStatement: 'Given a rotated sorted array with distinct integers and target, return target’s index in O(log n) or −1.',
      exampleInput: 'nums = [4, 5, 6, 7, 0, 1, 2], target = 0',
      exampleOutput: '4',
      hints: ['At least one half around mid is guaranteed sorted.', 'Check if target falls inside the sorted half; otherwise switch halves.'],
      approaches: [
        { name: 'Modified Binary Search', tag: 'Optimal', time: 'O(log n)', space: 'O(1)', explanation: 'Branch on whether nums[l] <= nums[mid] identifies the clean sorted side.' },
      ],
      keyTakeaway: 'Use `<=` in `nums[l] <= nums[mid]` for 2-element slices.',
      timeComplexity: 'O(log n)',
      spaceComplexity: 'O(1)',
      codeCpp: `int search(vector<int>& nums, int target) {
    int l = 0, r = (int)nums.size() - 1;
    while (l <= r) {
        int m = l + (r - l) / 2;
        if (nums[m] == target) return m;
        if (nums[l] <= nums[m]) {
            if (nums[l] <= target && target < nums[m]) r = m - 1;
            else l = m + 1;
        } else {
            if (nums[m] < target && target <= nums[r]) l = m + 1;
            else r = m - 1;
        }
    }
    return -1;
}`,
      codePython: `def search(nums: list[int], target: int) -> int:
    l, r = 0, len(nums) - 1
    while l <= r:
        m = l + (r - l) // 2
        if nums[m] == target:
            return m
        if nums[l] <= nums[m]:
            if nums[l] <= target < nums[m]: r = m - 1
            else: l = m + 1
        else:
            if nums[m] < target <= nums[r]: l = m + 1
            else: r = m - 1
    return -1`,
    },
    {
      id: 'find-min-rotated',
      title: 'Find Minimum in Rotated Sorted Array',
      lcNumber: 153,
      leetcodeUrl: 'https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/',
      difficulty: 'Medium',
      pattern: 'Binary Search',
      logicSlug: 'binary-search-arrays',
      summary: 'Compare nums[mid] with nums[r] to narrow straight onto the rotation pivot.',
      problemStatement: 'Given a rotated sorted array of unique elements, find the minimum element in O(log n).',
      exampleInput: 'nums = [3, 4, 5, 1, 2]',
      exampleOutput: '1',
      hints: ['If nums[mid] > nums[r], the pivot lies strictly to the right (l = mid + 1).', 'Else the minimum is at mid or to its left (r = mid).'],
      approaches: [
        { name: 'Pivot Binary Search', tag: 'Optimal', time: 'O(log n)', space: 'O(1)', explanation: 'Stop when l == r.' },
      ],
      keyTakeaway: 'Comparing against `nums[r]` works cleanly for both rotated and already-sorted inputs.',
      timeComplexity: 'O(log n)',
      spaceComplexity: 'O(1)',
      codeCpp: `int findMin(vector<int>& nums) {
    int l = 0, r = (int)nums.size() - 1;
    while (l < r) {
        int m = l + (r - l) / 2;
        if (nums[m] > nums[r]) l = m + 1;
        else r = m;
    }
    return nums[l];
}`,
      codePython: `def findMin(nums: list[int]) -> int:
    l, r = 0, len(nums) - 1
    while l < r:
        m = l + (r - l) // 2
        if nums[m] > nums[r]:
            l = m + 1
        else:
            r = m
    return nums[l]`,
    },
    {
      id: 'best-time-stock',
      title: 'Best Time to Buy and Sell Stock',
      lcNumber: 121,
      leetcodeUrl: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock/',
      difficulty: 'Easy',
      pattern: 'Greedy',
      logicSlug: 'greedy-arrays',
      summary: 'Track the lowest price seen so far and maximize today’s sell profit in one pass.',
      problemStatement: 'Given daily stock prices, pick one day to buy and a future day to sell to maximize profit (0 if no profit).',
      exampleInput: 'prices = [7, 1, 5, 3, 6, 4]',
      exampleOutput: '5',
      hints: ['To sell best on day i, you should have bought at the min price in [0..i-1].'],
      approaches: [
        { name: 'Running Min Price', tag: 'Optimal', time: 'O(n)', space: 'O(1)', explanation: 'Update minPrice and maxProfit on each day.' },
      ],
      keyTakeaway: 'Selling today only cares about the cheapest past day.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      codeCpp: `int maxProfit(vector<int>& prices) {
    int minPrice = INT_MAX, best = 0;
    for (int p : prices) {
        minPrice = min(minPrice, p);
        best = max(best, p - minPrice);
    }
    return best;
}`,
      codePython: `def maxProfit(prices: list[int]) -> int:
    min_p = float('inf')
    best = 0
    for p in prices:
        min_p = min(min_p, p)
        best = max(best, p - min_p)
    return best`,
    },
    {
      id: 'jump-game',
      title: 'Jump Game',
      lcNumber: 55,
      leetcodeUrl: 'https://leetcode.com/problems/jump-game/',
      difficulty: 'Medium',
      pattern: 'Greedy',
      logicSlug: 'greedy-arrays',
      summary: 'Track farthest reachable index; return false the moment i passes maxReach.',
      problemStatement: 'Each element nums[i] represents your maximum jump length from index i. Return true if you can reach the last index.',
      exampleInput: 'nums = [2, 3, 1, 1, 4]',
      exampleOutput: 'true',
      hints: ['Maintain maxReach across indices 0..i.', 'If i > maxReach, index i is unreachable.'],
      approaches: [
        { name: 'Greedy Horizon', tag: 'Optimal', time: 'O(n)', space: 'O(1)', explanation: 'Continuously expand maxReach = max(maxReach, i + nums[i]).' },
      ],
      keyTakeaway: 'Reachability reduces to one invariant scalar.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      codeCpp: `bool canJump(vector<int>& nums) {
    int reach = 0;
    for (int i = 0; i < (int)nums.size(); i++) {
        if (i > reach) return false;
        reach = max(reach, i + nums[i]);
    }
    return true;
}`,
      codePython: `def canJump(nums: list[int]) -> bool:
    reach = 0
    for i, jump in enumerate(nums):
        if i > reach:
            return False
        reach = max(reach, i + jump)
    return True`,
    },
    {
      id: 'next-permutation',
      title: 'Next Permutation',
      lcNumber: 31,
      leetcodeUrl: 'https://leetcode.com/problems/next-permutation/',
      difficulty: 'Medium',
      pattern: 'Special Techniques',
      logicSlug: 'special-techniques',
      summary: 'Find rightmost dip i, swap with smallest larger suffix value, and reverse [i+1..n-1].',
      problemStatement: 'Rearrange nums into the lexicographically next greater permutation in-place (or lowest sorted order if already maximal).',
      exampleInput: 'nums = [1, 2, 3]',
      exampleOutput: '[1, 3, 2]',
      hints: ['Scan from right to find first index i where nums[i] < nums[i+1].', 'Swap nums[i] with rightmost j where nums[j] > nums[i].', 'Reverse suffix [i+1..n-1] (which is descending → becomes ascending!).'],
      approaches: [
        { name: 'Pivot + Swap + Reverse', tag: 'Optimal', time: 'O(n)', space: 'O(1)', explanation: 'Minimally increase the rightmost possible position, then minimize the suffix.' },
      ],
      keyTakeaway: 'The suffix after the pivot is already descending, so reversing sorts it in O(n).',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      codeCpp: `void nextPermutation(vector<int>& nums) {
    int n = nums.size(), i = n - 2;
    while (i >= 0 && nums[i] >= nums[i + 1]) i--;
    if (i >= 0) {
        int j = n - 1;
        while (nums[j] <= nums[i]) j--;
        swap(nums[i], nums[j]);
    }
    reverse(nums.begin() + i + 1, nums.end());
}`,
      codePython: `def nextPermutation(nums: list[int]) -> None:
    n = len(nums)
    i = n - 2
    while i >= 0 and nums[i] >= nums[i + 1]:
        i -= 1
    if i >= 0:
        j = n - 1
        while nums[j] <= nums[i]:
            j -= 1
        nums[i], nums[j] = nums[j], nums[i]
    nums[i + 1:] = reversed(nums[i + 1:])`,
    },
    {
      id: 'trapping-rain-water',
      title: 'Trapping Rain Water',
      lcNumber: 42,
      leetcodeUrl: 'https://leetcode.com/problems/trapping-rain-water/',
      difficulty: 'Hard',
      pattern: 'Two Pointers',
      logicSlug: 'two-pointers',
      summary: 'Compute trapped rainwater in O(n) time and O(1) space by advancing the shorter boundary.',
      problemStatement: 'Given n non-negative integers representing an elevation map where each bar has width 1, compute how much water it can trap after raining.',
      exampleInput: 'height = [0,1,0,2,1,0,1,3,2,1,2,1]',
      exampleOutput: '6',
      hints: ['Water at i = min(leftMax[i], rightMax[i]) − h[i].', 'In two pointers, if leftMax <= rightMax, the water at l is guaranteed bounded by leftMax regardless of unseen middle walls!'],
      approaches: [
        { name: 'Prefix/Suffix Max Arrays', tag: 'Better', time: 'O(n)', space: 'O(n)', explanation: 'Precompute leftMax[] and rightMax[].' },
        { name: 'Opposite Two Pointers', tag: 'Optimal', time: 'O(n)', space: 'O(1)', explanation: 'Process whichever side currently has the smaller wall max.' },
      ],
      keyTakeaway: 'When `h[l] <= h[r]`, `leftMax` is already the tight water cap for index `l`.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      codeCpp: `int trap(vector<int>& h) {
    int l = 0, r = (int)h.size() - 1;
    int leftMax = 0, rightMax = 0, water = 0;
    while (l < r) {
        if (h[l] <= h[r]) {
            leftMax = max(leftMax, h[l]);
            water += leftMax - h[l++];
        } else {
            rightMax = max(rightMax, h[r]);
            water += rightMax - h[r--];
        }
    }
    return water;
}`,
      codePython: `def trap(height: list[int]) -> int:
    l, r = 0, len(height) - 1
    left_max = right_max = water = 0
    while l < r:
        if height[l] <= height[r]:
            left_max = max(left_max, height[l])
            water += left_max - height[l]
            l += 1
        else:
            right_max = max(right_max, height[r])
            water += right_max - height[r]
            r -= 1
    return water`,
    },
    {
      id: 'kth-largest',
      title: 'Kth Largest Element in an Array',
      lcNumber: 215,
      leetcodeUrl: 'https://leetcode.com/problems/kth-largest-element-in-an-array/',
      difficulty: 'Medium',
      pattern: 'Special Techniques',
      logicSlug: 'special-techniques',
      summary: 'Use a size-k Min-Heap (O(n log k)) or randomized Quickselect (O(n) average).',
      problemStatement: 'Given an integer array nums and an integer k, return the kth largest element in the array (in sorted order, not distinct).',
      exampleInput: 'nums = [3, 2, 1, 5, 6, 4], k = 2',
      exampleOutput: '5',
      hints: ['A min-heap of size k keeps the top k largest items with the kth largest sitting at top().', 'Quickselect partitions like QuickSort but only recurses into the side holding index n − k.'],
      approaches: [
        { name: 'Full Sort', tag: 'Brute', time: 'O(n log n)', space: 'O(1)', explanation: 'Sort descending and return nums[k-1].' },
        { name: 'Min-Heap of size k', tag: 'Better', time: 'O(n log k)', space: 'O(k)', explanation: 'Push each item; pop whenever heap size > k.' },
        { name: 'Quickselect', tag: 'Optimal', time: 'O(n) avg', space: 'O(1)', explanation: 'Randomized Lomuto partition narrows onto target rank.' },
      ],
      keyTakeaway: 'Min-heap of size k beats Quickselect on streaming data or adversarial duplicates.',
      timeComplexity: 'O(n log k) / O(n) avg',
      spaceComplexity: 'O(k) / O(1)',
      codeCpp: `int findKthLargest(vector<int>& nums, int k) {
    priority_queue<int, vector<int>, greater<int>> pq;
    for (int x : nums) {
        pq.push(x);
        if ((int)pq.size() > k) pq.pop();
    }
    return pq.top();
}`,
      codePython: `import heapq
def findKthLargest(nums: list[int], k: int) -> int:
    heap = []
    for x in nums:
        heapq.heappush(heap, x)
        if len(heap) > k:
            heapq.heappop(heap)
    return heap[0]`,
    },
    {
      id: 'find-all-duplicates',
      title: 'Find All Duplicates in an Array',
      lcNumber: 442,
      leetcodeUrl: 'https://leetcode.com/problems/find-all-duplicates-in-an-array/',
      difficulty: 'Medium',
      pattern: 'Special Techniques',
      logicSlug: 'special-techniques',
      summary: 'Exploit values in [1..n] to mark visited indices by flipping signs in-place.',
      problemStatement: 'Given nums of length n with elements in [1, n] where each appears once or twice, return all integers that appear twice in O(n) time and O(1) extra space.',
      exampleInput: 'nums = [4, 3, 2, 7, 8, 2, 3, 1]',
      exampleOutput: '[2, 3]',
      hints: ['Each value v maps directly to index abs(v) - 1.', 'Negate nums[idx] on first visit; if it is already negative, v is a duplicate!'],
      approaches: [
        { name: 'Index Sign Marking', tag: 'Optimal', time: 'O(n)', space: 'O(1) extra', explanation: 'Use the sign bit of nums[abs(x)-1] as an in-place visited boolean.' },
      ],
      keyTakeaway: 'Constraint `1 <= nums[i] <= n` screams "use the array itself as a hash map".',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1) extra',
      codeCpp: `vector<int> findDuplicates(vector<int>& nums) {
    vector<int> res;
    for (int x : nums) {
        int idx = abs(x) - 1;
        if (nums[idx] < 0) res.push_back(abs(x));
        else nums[idx] = -nums[idx];
    }
    return res;
}`,
      codePython: `def findDuplicates(nums: list[int]) -> list[int]:
    res = []
    for x in nums:
        idx = abs(x) - 1
        if nums[idx] < 0:
            res.append(abs(x))
        else:
            nums[idx] = -nums[idx]
    return res`,
    },
    {
      id: 'set-mismatch',
      title: 'Set Mismatch',
      lcNumber: 645,
      leetcodeUrl: 'https://leetcode.com/problems/set-mismatch/',
      difficulty: 'Easy',
      pattern: 'Special Techniques',
      logicSlug: 'special-techniques',
      summary: 'Locate both the duplicated and missing number in [1..n] using index sign marking.',
      problemStatement: 'An array originally contained 1..n, but one number got duplicated and another went missing. Return [duplicate, missing].',
      exampleInput: 'nums = [1, 2, 2, 4]',
      exampleOutput: '[2, 3]',
      hints: ['Pass 1: mark nums[abs(x)-1] negative; already-negative reveals duplicate.', 'Pass 2: the index i whose value is still positive means i+1 is missing!'],
      approaches: [
        { name: 'Index Sign Marking', tag: 'Optimal', time: 'O(n)', space: 'O(1)', explanation: 'Two O(n) passes find duplicate and missing without extra memory.' },
      ],
      keyTakeaway: 'Negating visited slots leaves the unvisited index cleanly positive.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      codeCpp: `vector<int> findErrorNums(vector<int>& nums) {
    int dup = -1, missing = -1;
    for (int x : nums) {
        int idx = abs(x) - 1;
        if (nums[idx] < 0) dup = abs(x);
        else nums[idx] = -nums[idx];
    }
    for (int i = 0; i < (int)nums.size(); i++) {
        if (nums[i] > 0) missing = i + 1;
    }
    return {dup, missing};
}`,
      codePython: `def findErrorNums(nums: list[int]) -> list[int]:
    dup = missing = -1
    for x in nums:
        idx = abs(x) - 1
        if nums[idx] < 0:
            dup = abs(x)
        else:
            nums[idx] = -nums[idx]
    for i, v in enumerate(nums):
        if v > 0:
            missing = i + 1
    return [dup, missing]`,
    },
    {
      id: 'max-sum-circular-subarray',
      title: 'Maximum Sum Circular Subarray',
      lcNumber: 918,
      leetcodeUrl: 'https://leetcode.com/problems/maximum-sum-circular-subarray/',
      difficulty: 'Medium',
      pattern: 'Kadane',
      logicSlug: 'kadane-algorithm',
      summary: 'A wrapping max subarray equals `totalSum − minSubarraySum` (unless all numbers are negative).',
      problemStatement: 'Given a circular integer array nums, return the maximum possible sum of a non-empty subarray.',
      exampleInput: 'nums = [5, -3, 5]',
      exampleOutput: '10',
      hints: ['Either the best subarray does NOT wrap (normal Kadane max), or it DOES wrap (total − Kadane min).', 'Edge case: if maxSum < 0 (all negatives), return maxSum directly!'],
      approaches: [
        { name: 'Dual Kadane (Max & Min)', tag: 'Optimal', time: 'O(n)', space: 'O(1)', explanation: 'Track total, maxSum, and minSum simultaneously in one scan.' },
      ],
      keyTakeaway: 'When maxSum < 0, `total - minSum` would falsely select the empty subarray.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      codeCpp: `int maxSubarraySumCircular(vector<int>& nums) {
    int total = 0, curMax = 0, maxSum = nums[0];
    int curMin = 0, minSum = nums[0];
    for (int x : nums) {
        total += x;
        curMax = max(x, curMax + x);
        maxSum = max(maxSum, curMax);
        curMin = min(x, curMin + x);
        minSum = min(minSum, curMin);
    }
    return maxSum < 0 ? maxSum : max(maxSum, total - minSum);
}`,
      codePython: `def maxSubarraySumCircular(nums: list[int]) -> int:
    total = cur_max = cur_min = 0
    max_sum = min_sum = nums[0]
    for x in nums:
        total += x
        cur_max = max(x, cur_max + x)
        max_sum = max(max_sum, cur_max)
        cur_min = min(x, cur_min + x)
        min_sum = min(min_sum, cur_min)
    return max_sum if max_sum < 0 else max(max_sum, total - min_sum)`,
    },
  ],
};
