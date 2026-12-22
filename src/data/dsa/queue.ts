import type { DsaTopic } from './types';

export const queueTopic: DsaTopic = {
  slug: 'queue-and-deque',
  name: 'Queue & Deque',
  shortName: 'Queue / Deque',
  phase: 2,
  phaseLabel: 'Phase 2 · Core Data Structures',
  days: '2 Days',
  targetProblems: 19,
  order: 6,
  summary:
    'FIFO queues (array, circular buffer, linked list, two-stack amortized O(1)), circular deque, stream/window queues, Monotonic Deque (Sliding Window Max, negative-sum subarrays, DP speedup), and Multi-Source BFS.',
  heroTagline: 'Pop dominated elements from the back, expired indices from the front.',
  workedExample: {
    title: 'Sliding Window Maximum With a VIP Deque',
    analogy:
      'Imagine picking the tallest person visible through a 3-person moving window. If someone taller walks in on the right, any shorter person still inside the window can NEVER be the tallest again — ask them to leave from the back immediately!',
    input: 'nums = [1, 3, -1, -3, 5], k = 3',
    steps: [
      'Window [1, 3, -1]: 3 kicks out 1 → deque holds indices for [3, -1]. Max = 3.',
      'Window [3, -1, -3]: −3 enters behind −1 → deque [3, −1, −3]. Max = 3.',
      'Window [−1, −3, 5]: 3 expired off the front; 5 kicks out −3 & −1! Max = 5.',
    ],
    output: '[3, 3, 5]',
    whyItClicks:
      'Front always holds the winner in O(1), and every index enters and exits the deque at most once → strict O(n).',
  },
  prerequisites: ['Stack (amortized thinking)', 'Arrays & Sliding Window'],
  coreIdeas: [
    'Circular buffer modulo math avoids O(n) array shifts',
    'Two-stack lazy transfer gives amortized O(1) FIFO queue',
    'Queue + freq[26] tracks first unique character in a stream',
    'Monotonic Deque answers window max/min and DP transitions in O(n)',
    'Multi-source BFS guarantees shortest unweighted distance layer by layer',
  ],
  conceptMap: {
    overview:
      'Start with FIFO internals and circular indexing, solve stream and window tracking problems, then master Monotonic Deques and multi-source BFS.',
    nodes: [
      {
        id: 'q-basics',
        step: 1,
        label: 'FIFO & Circular',
        layer: 'Foundation',
        role: 'Array/LL queues, two-stack amortized O(1), circular queue & deque.',
        tags: ['% cap', 'O(1)'],
        logicSlug: 'queue-basics',
        x: 18,
        y: 22,
      },
      {
        id: 'q-trans',
        step: 2,
        label: 'Streams & Tour',
        layer: 'Pattern',
        role: 'Reversal, interleaving, first unique in stream, and circular gas tour.',
        tags: ['Stream', 'Greedy'],
        logicSlug: 'queue-transforms',
        x: 52,
        y: 18,
      },
      {
        id: 'q-win',
        step: 3,
        label: 'Window Queue',
        layer: 'Pattern',
        role: 'Expire old indices from front for first negative / recent calls.',
        tags: ['Expire', 'Fixed k'],
        logicSlug: 'sliding-window-queue',
        x: 84,
        y: 22,
      },
      {
        id: 'mono-q',
        step: 4,
        label: 'Monotonic Deque',
        layer: 'Technique',
        role: 'Sliding Window Max, negative Shortest Subarray ≥ K, and Jump Game VI.',
        tags: ['Deque', 'DP'],
        logicSlug: 'monotonic-queue',
        x: 34,
        y: 74,
      },
      {
        id: 'bfs-q',
        step: 5,
        label: 'Multi-Source BFS',
        layer: 'Application',
        role: 'Binary generation, Rotting Oranges, 01 Matrix, and Dota2 Senate.',
        tags: ['Layers', 'Shortest'],
        logicSlug: 'bfs-and-simulation',
        x: 72,
        y: 74,
      },
    ],
    edges: [
      { from: 'q-basics', to: 'q-trans', label: 'FIFO order' },
      { from: 'q-trans', to: 'q-win', label: 'track time/index' },
      { from: 'q-win', to: 'mono-q', label: 'drop dominated' },
      { from: 'q-basics', to: 'bfs-q', label: 'level order' },
    ],
  },
  logics: [
    {
      slug: 'queue-basics',
      title: 'FIFO Internals, Circular Buffer & Two Stacks',
      subtitle: 'O(1) Enqueue / Dequeue Without Shifting',
      summary:
        'Implement queues cleanly with head/tail linked lists, circular array wrap-around (% cap), and two stacks achieving amortized O(1) per operation.',
      intuition:
        'A plain array queue runs out of space at the right even when the front is empty! Modulo arithmetic ((rear + 1) % cap) bends the array into a ring so empty slots at the front get reused forever.',
      whenToUse: [
        'Fixed-memory ring buffers (Circular Queue / Circular Deque)',
        'Simulating FIFO behavior strictly using two LIFO stacks',
        'Unbounded dynamic queues using head + tail linked list pointers',
      ],
      keyInvariants: [
        'Track explicit count (sz) in circular buffers so full (sz == cap) and empty (sz == 0) never collide.',
        'In Two-Stack Queue, transfer inStack → outStack ONLY when outStack is empty!',
      ],
      pitfalls: [
        'Negative modulo wrap in Circular Deque: use (front - 1 + cap) % cap, never (front - 1) % cap.',
        'Forgetting to reset tail = nullptr when deleting the last node in a linked-list queue.',
      ],
      timeComplexity: 'O(1) amortized / strict',
      spaceComplexity: 'O(n) or O(cap)',
      templateTitle: 'Clean Circular Queue Skeleton (Size-Tracked)',
      templateCpp: `class RingQueue {
    vector<int> buf;
    int head = 0, sz = 0, cap;
public:
    RingQueue(int k) : buf(k), cap(k) {}
    bool push(int x) {
        if (sz == cap) return false;
        buf[(head + sz) % cap] = x;
        sz++;
        return true;
    }
    bool pop() {
        if (sz == 0) return false;
        head = (head + 1) % cap;
        sz--;
        return true;
    }
    int front() const { return sz == 0 ? -1 : buf[head]; }
    int back() const { return sz == 0 ? -1 : buf[(head + sz - 1) % cap]; }
};`,
      flowOverview: 'Watch head wrap smoothly back to index 0 using % cap.',
      arrayTrace: {
        title: 'Circular Buffer (cap = 4) Wrapping Around',
        subtitle: 'slot = (head + sz) % cap reuses freed front slots',
        frames: [
          { label: 'push 10,20,30', values: [10, 20, 30, '_'], pointers: { head: 0 }, highlight: [0, 1, 2], note: 'sz = 3, next write at (0 + 3) % 4 = 3.', stateChips: ['head=0, sz=3'] },
          { label: 'pop() → 10', values: ['_', 20, 30, '_'], pointers: { head: 1 }, note: 'head advances to 1; slot 0 is now free!', stateChips: ['head=1, sz=2'] },
          { label: 'push 40', values: ['_', 20, 30, 40], pointers: { head: 1 }, highlight: [3], note: 'Writes at (1 + 2) % 4 = 3.', stateChips: ['head=1, sz=3'] },
          { label: 'push 50 (wrap!)', values: [50, 20, 30, 40], pointers: { head: 1 }, highlight: [0], note: 'Writes at (1 + 3) % 4 = 0 — zero shifting!', stateChips: ['head=1, sz=4 (full)'] },
        ],
      },
      flowSteps: [
        { step: 1, title: 'Track head & sz', state: 'no wasted slot', input: 'cap k', output: 'head=0, sz=0', detail: 'Computing tail as (head + sz) % cap avoids off-by-one confusion.', complexity: 'O(1)', intensity: 40 },
        { step: 2, title: 'Wrap Index Safely', state: '(idx + k) % k', input: 'push/pop', output: 'valid slot', detail: 'Adding cap before % prevents negative indices on move-left.', complexity: 'O(1)', intensity: 85 },
      ],
    },
    {
      slug: 'queue-transforms',
      title: 'Queue Reversal, Streams & Circular Tour',
      subtitle: 'Reordering, Unique Streams & Greedy Deficit Reset',
      summary:
        'Flip FIFO into LIFO with a stack for reversals and interleaving, pair a queue with freq[26] for streaming unique characters, and solve the circular gas tour in one pass.',
      intuition:
        'A queue remembers arrival order! For First Non-Repeating Character in a Stream, old repeated letters stay in the queue only until they reach the front — where one while-loop pops them permanently.',
      whenToUse: [
        'Reversing all or the first k elements of a queue',
        'Interleaving two halves of a queue',
        'First unique element arriving online in a character stream',
        'Finding a valid starting index on a circular route (Gas Station)',
      ],
      keyInvariants: [
        'After reversing the first k elements into the back, rotate the remaining (n − k) elements behind them.',
        'In Circular Tour, if total gas >= total cost, a valid start ALWAYS exists — resetting after any negative tank finds it!',
      ],
      pitfalls: [
        'Forgetting to rotate the remaining (n − k) items after reversing the first k elements.',
        'Checking only the current tank in Circular Tour without checking total balance >= 0.',
      ],
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n) or O(1)',
      templateTitle: 'Stream First Non-Repeating Character',
      templateCpp: `string firstNonRepeating(const string& stream) {
    int freq[26] = {0};
    queue<char> q;
    string out;
    for (char c : stream) {
        freq[c - 'a']++;
        if (freq[c - 'a'] == 1) q.push(c);
        while (!q.empty() && freq[q.front() - 'a'] > 1) q.pop();
        out.push_back(q.empty() ? '#' : q.front());
    }
    return out;
}`,
      flowOverview: 'Watch repeated letters leave the front once a newer unique letter waits behind them.',
      flowSteps: [
        { step: 1, title: 'Count & Enqueue Once', state: 'freq[c] == 1', input: 'next char', output: 'push candidate', detail: 'Only push a char the first time it appears.', complexity: 'O(1)', intensity: 40 },
        { step: 2, title: 'Evict Repeats at Front', state: 'freq[front] > 1', input: 'stale head', output: 'pop()', detail: 'Each letter leaves the queue at most once → O(n) total.', complexity: 'Amortized O(1)', intensity: 86 },
      ],
    },
    {
      slug: 'sliding-window-queue',
      title: 'Fixed-Window Queues & Time Expiry',
      subtitle: 'Store Indices, Expire Old Items from the Front',
      summary:
        'Whenever you only care about the earliest qualifying item inside the last k elements (or last 3000 ms), push matching indices into a queue and drop expired ones off the front.',
      intuition:
        'Because items arrive in strictly increasing index (or timestamp) order, expired items are ALWAYS sitting at q.front() — never buried in the middle!',
      whenToUse: [
        'First negative integer in every window of size k',
        'Counting recent events in a rolling time window [t − 3000, t]',
      ],
      keyInvariants: [
        'Indices in the queue stay strictly increasing from front to back.',
        'Expire front while q.front() <= i - k (or < t - 3000).',
      ],
      pitfalls: [
        'Storing values instead of indices breaks the left-edge expiration check.',
      ],
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(k)',
      templateTitle: 'Index-Expiry Window Queue',
      templateCpp: `queue<int> q; // indices of matching elements
for (int i = 0; i < n; i++) {
    if (!q.empty() && q.front() <= i - k) q.pop();
    if (/* matches rule */) q.push(i);
    if (i >= k - 1) {
        int ans = q.empty() ? 0 : a[q.front()];
    }
}`,
      flowOverview: 'Only matching indices enter the queue; expired ones drop off the front in O(1).',
      flowSteps: [
        { step: 1, title: 'Expire Left Edge', state: 'front <= i - k', input: 'old idx', output: 'q.pop()', detail: 'Drops any item outside the current k-window.', complexity: 'O(1)', intensity: 45 },
        { step: 2, title: 'Read Earliest Match', state: 'q.front()', input: 'window ready', output: 'O(1) answer', detail: 'If empty, no matching element exists in this window.', complexity: 'O(1)', intensity: 82 },
      ],
    },
    {
      slug: 'monotonic-queue',
      title: 'Monotonic Deque (Max, Min & DP)',
      subtitle: 'Sliding Window Extremum & Negative Subarray Sums',
      summary:
        'Maintain a double-ended queue sorted by value (or prefix sum). It solves Sliding Window Maximum, Shortest Subarray with Sum ≥ K (with negatives!), and Jump Game VI in strict O(n).',
      intuition:
        'If a brand-new element at the right is BOTH newer AND stronger than an element at the back, that older weaker element can NEVER win again. Kick it off the back immediately!',
      whenToUse: [
        'Sliding Window Maximum / Minimum (or Sum of Min + Max of k-windows)',
        'Shortest Subarray with Sum ≥ K when negative numbers exist',
        'Sliding-window DP optimization (dp[i] = a[i] + max dp[i-k..i-1])',
      ],
      keyInvariants: [
        'Deque indices stay strictly increasing front → back.',
        'For window MAX: values strictly decrease front → back so dq.front() is the max.',
        'For Shortest Subarray ≥ K: prefix sums strictly increase front → back; pop valid starts from the front immediately!',
      ],
      pitfalls: [
        'Storing values instead of indices breaks expiration dq.front() <= i - k.',
        'Using int instead of long long for prefix sums in Shortest Subarray ≥ K.',
      ],
      timeComplexity: 'O(n) amortized',
      spaceComplexity: 'O(k) or O(n)',
      templateTitle: 'Sliding Window Maximum Deque',
      templateCpp: `vector<int> maxSlidingWindow(const vector<int>& nums, int k) {
    deque<int> dq; // indices with decreasing values
    vector<int> ans;
    for (int i = 0; i < (int)nums.size(); i++) {
        if (!dq.empty() && dq.front() <= i - k) dq.pop_front();
        while (!dq.empty() && nums[dq.back()] <= nums[i]) dq.pop_back();
        dq.push_back(i);
        if (i >= k - 1) ans.push_back(nums[dq.front()]);
    }
    return ans;
}`,
      flowOverview: 'Watch the decreasing deque track window max on [1, 3, -1, -3, 5] with k = 3.',
      arrayTrace: {
        title: 'Monotonic Deque on [1, 3, -1, -3, 5], k = 3',
        subtitle: 'Back drops weaker values; front drops expired indices',
        frames: [
          { label: 'i=0..1 (3)', values: [1, 3, -1, -3, 5], window: [0, 1], highlight: [1], note: '3 kicks out 1 from back → dq holds [1 (val 3)].', stateChips: ['dq=[1]'] },
          { label: 'i=2 (-1)', values: [1, 3, -1, -3, 5], window: [0, 2], highlight: [1], note: '−1 < 3 → push 2. Window full! Max = nums[1] = 3.', stateChips: ['dq=[1,2]', 'ans=[3]'] },
          { label: 'i=3 (-3)', values: [1, 3, -1, -3, 5], window: [1, 3], highlight: [1], note: 'idx 1 still in [1,3]. Push 3. Max = 3.', stateChips: ['dq=[1,2,3]', 'ans=[3,3]'] },
          { label: 'i=4 (5)', values: [1, 3, -1, -3, 5], window: [2, 4], highlight: [4], note: 'idx 1 expires off front! 5 kicks out 3 & 2 from back! Max = 5.', stateChips: ['dq=[4]', 'ans=[3,3,5]'] },
        ],
      },
      flowSteps: [
        { step: 1, title: 'Expire Front', state: 'front <= i - k', input: 'left border', output: 'pop_front()', detail: 'Removes index that fell out of the window.', complexity: 'O(1)', intensity: 38 },
        { step: 2, title: 'Dominate Back', state: 'a[back] <= a[i]', input: 'new candidate', output: 'pop_back()', detail: 'Discards elements beaten on BOTH age and value.', complexity: 'Amortized O(1)', intensity: 88 },
        { step: 3, title: 'Read Winner', state: 'a[dq.front()]', input: 'i >= k - 1', output: 'O(1) extremum', detail: 'Every index enters and exits at most once → O(n) total.', complexity: 'O(1)', intensity: 94 },
      ],
    },
    {
      slug: 'bfs-and-simulation',
      title: 'Multi-Source BFS & Round Simulation',
      subtitle: 'Shortest Unweighted Layers With a Queue',
      summary:
        'Start BFS from ALL sources simultaneously (push every rotten orange or 0-cell at minute 0) to spread waves in exact shortest-time order, or re-enqueue survivors for circular round games.',
      intuition:
        'A FIFO queue visits distance-0 cells first, then distance-1, then distance-2 — so the very first time any cell is reached is guaranteed to be its shortest unweighted distance!',
      whenToUse: [
        'Minimum minutes for rot/fire/signal to spread across a grid (Rotting Oranges)',
        'Distance from every cell to its nearest 0/1 (01 Matrix)',
        'Generating strings/numbers level-by-level (binary numbers 1..N)',
        'Turn-based circular simulations (Dota2 Senate)',
      ],
      keyInvariants: [
        'Mark cells visited WHEN PUSHING into the queue (never when popping!) so duplicates never flood the queue.',
        'Save int sz = q.size() before processing one level/minute.',
      ],
      pitfalls: [
        'Marking visited after popping pushes the same cell up to 4 times (causes TLE/MLE on grids!).',
        'Forgetting to check if freshCount > 0 at the end of Rotting Oranges (unreachable fresh orange → return -1).',
      ],
      timeComplexity: 'O(R · C) / O(n)',
      spaceComplexity: 'O(R · C) / O(n)',
      templateTitle: 'Level-by-Level Multi-Source BFS Grid',
      templateCpp: `int dirs[4][2] = {{1,0}, {-1,0}, {0,1}, {0,-1}};
queue<pair<int,int>> q;
// Push ALL starting sources at distance 0 first!
int steps = 0;
while (!q.empty()) {
    int sz = q.size();
    while (sz--) {
        auto [r, c] = q.front(); q.pop();
        for (auto& d : dirs) {
            int nr = r + d[0], nc = c + d[1];
            if (nr >= 0 && nr < R && nc >= 0 && nc < C && !vis[nr][nc]) {
                vis[nr][nc] = true; // mark on PUSH!
                q.push({nr, nc});
            }
        }
    }
    steps++;
}`,
      flowOverview: 'Process one full wave size at a time so step count matches exact distance.',
      flowSteps: [
        { step: 1, title: 'Seed All Sources', state: 'dist = 0', input: 'every source', output: 'initial wave', detail: 'Starting together beats running separate BFS from every target.', complexity: 'O(R·C)', intensity: 40 },
        { step: 2, title: 'Expand One Layer', state: 'sz = q.size()', input: 'current frontier', output: 'next minute', detail: 'Mark visited immediately when pushing to avoid duplicates.', complexity: 'O(R·C) total', intensity: 90 },
      ],
    },
  ],
  questions: [
    // ── 1. queue-basics ─────────────────────────────────────────
    {
      id: 'queue-using-array',
      title: 'Implement Queue Using Array',
      gfgUrl: 'https://www.geeksforgeeks.org/problems/queue-using-array/1',
      difficulty: 'Easy',
      pattern: 'Circular Array Queue',
      logicSlug: 'queue-basics',
      summary: 'Implement push and pop in O(1) using front index, size count, and modulo wrap-around.',
      problemStatement:
        'Implement a fixed-capacity FIFO queue supporting push(x) and pop() (return −1 if empty) in O(1) time.',
      exampleInput: 'push(2), push(3), pop(), push(4), pop()',
      exampleOutput: '2, 3',
      hints: [
        'Use tail = (head + sz) % cap instead of resetting when empty.',
      ],
      approaches: [
        {
          name: 'Modulo Ring Buffer',
          tag: 'Optimal',
          time: 'O(1) per op',
          space: 'O(cap)',
          explanation: 'Reuses slots freed by pop() with zero array shifts.',
        },
      ],
      keyTakeaway: 'Never shift elements left on pop() — wrap head forward with modulo.',
      timeComplexity: 'O(1) per op',
      spaceComplexity: 'O(cap)',
      codeCpp: `class MyQueue {
    int arr[100005];
    int head = 0, sz = 0, cap = 100005;
public:
    void push(int x) {
        if (sz == cap) return;
        arr[(head + sz) % cap] = x;
        sz++;
    }
    int pop() {
        if (sz == 0) return -1;
        int val = arr[head];
        head = (head + 1) % cap;
        sz--;
        return val;
    }
};`,
    },
    {
      id: 'queue-using-linked-list',
      title: 'Implement Queue Using Linked List',
      gfgUrl: 'https://www.geeksforgeeks.org/problems/implement-queue-using-linked-list/1',
      difficulty: 'Easy',
      pattern: 'Head + Tail Pointers',
      logicSlug: 'queue-basics',
      summary: 'Append new nodes at tail and remove nodes from head for strict O(1) dynamic FIFO operations.',
      problemStatement:
        'Design an unbounded FIFO queue backed by a singly linked list with O(1) push and pop.',
      exampleInput: 'push(10), push(20), pop()',
      exampleOutput: '10',
      hints: [
        'When popping the final node (head becomes nullptr), also reset tail = nullptr!',
      ],
      approaches: [
        {
          name: 'Singly Linked List (Head + Tail)',
          tag: 'Optimal',
          time: 'O(1) per op',
          space: 'O(n)',
          explanation: 'Zero fixed capacity limit and zero resizing stalls.',
        },
      ],
      keyTakeaway: 'Keeping both head and tail pointers turns FIFO append/remove into constant time.',
      timeComplexity: 'O(1) per op',
      spaceComplexity: 'O(n)',
      codeCpp: `struct QNode {
    int data;
    QNode* next = nullptr;
    QNode(int x) : data(x) {}
};

class MyLinkedQueue {
    QNode *head = nullptr, *tail = nullptr;
public:
    void push(int x) {
        QNode* node = new QNode(x);
        if (!tail) { head = tail = node; return; }
        tail->next = node;
        tail = node;
    }
    int pop() {
        if (!head) return -1;
        int val = head->data;
        QNode* tmp = head;
        head = head->next;
        if (!head) tail = nullptr;
        delete tmp;
        return val;
    }
};`,
    },
    {
      id: 'queue-using-two-stacks',
      title: 'Implement Queue Using Two Stacks',
      lcNumber: 232,
      gfgUrl: 'https://www.geeksforgeeks.org/problems/queue-using-two-stacks/1',
      leetcodeUrl: 'https://leetcode.com/problems/implement-queue-using-stacks/',
      difficulty: 'Easy',
      pattern: 'Lazy Transfer',
      logicSlug: 'queue-basics',
      summary: 'Push onto inStack; move items to outStack ONLY when outStack is empty for amortized O(1) pop/peek.',
      problemStatement:
        'Implement a FIFO queue using only two LIFO stacks supporting push, pop, peek, and empty.',
      exampleInput: 'push(1), push(2), peek(), pop()',
      exampleOutput: '1, 1',
      hints: [
        'Two reversals restore original FIFO order.',
        'Every element is moved from inStack to outStack at most ONCE in its lifetime.',
      ],
      approaches: [
        {
          name: 'Two Stacks (Lazy Pour)',
          tag: 'Optimal',
          time: 'O(1) amortized',
          space: 'O(n)',
          explanation: 'Never pour while outStack still has items.',
        },
      ],
      keyTakeaway: 'Lazy transfer converts two O(n) operations into amortized O(1) per element.',
      timeComplexity: 'O(1) amortized',
      spaceComplexity: 'O(n)',
      codeCpp: `class MyQueue {
    stack<int> inSt, outSt;
    void shift() {
        if (outSt.empty()) {
            while (!inSt.empty()) {
                outSt.push(inSt.top());
                inSt.pop();
            }
        }
    }
public:
    void push(int x) { inSt.push(x); }
    int pop() {
        shift();
        if (outSt.empty()) return -1;
        int val = outSt.top();
        outSt.pop();
        return val;
    }
    int peek() {
        shift();
        return outSt.empty() ? -1 : outSt.top();
    }
    bool empty() { return inSt.empty() && outSt.empty(); }
};`,
    },
    {
      id: 'design-circular-queue',
      title: 'Design Circular Queue',
      lcNumber: 622,
      leetcodeUrl: 'https://leetcode.com/problems/design-circular-queue/',
      difficulty: 'Medium',
      pattern: 'Ring Buffer',
      logicSlug: 'queue-basics',
      summary: 'Fixed-size array with head, size, and modulo wrap-around supporting Front, Rear, enQueue, and deQueue.',
      problemStatement:
        'Design a circular queue of capacity k with enQueue, deQueue, Front, Rear, isEmpty, and isFull all in O(1).',
      exampleInput: 'k = 3: enQueue(1), enQueue(2), enQueue(3), deQueue(), enQueue(4), Rear()',
      exampleOutput: '4',
      hints: [
        'Write index is (head + sz) % cap; rear index is (head + sz - 1) % cap.',
      ],
      approaches: [
        {
          name: 'Head + Size Ring Buffer',
          tag: 'Optimal',
          time: 'O(1) all ops',
          space: 'O(k)',
          explanation: 'Zero ambiguity between empty and full states.',
        },
      ],
      keyTakeaway: 'Tracking sz explicitly eliminates the classic off-by-one empty/full bug.',
      timeComplexity: 'O(1) all ops',
      spaceComplexity: 'O(k)',
      codeCpp: `class MyCircularQueue {
    vector<int> q;
    int head = 0, sz = 0, cap;
public:
    MyCircularQueue(int k) : q(k), cap(k) {}
    bool enQueue(int value) {
        if (isFull()) return false;
        q[(head + sz) % cap] = value;
        sz++;
        return true;
    }
    bool deQueue() {
        if (isEmpty()) return false;
        head = (head + 1) % cap;
        sz--;
        return true;
    }
    int Front() { return isEmpty() ? -1 : q[head]; }
    int Rear() { return isEmpty() ? -1 : q[(head + sz - 1) % cap]; }
    bool isEmpty() { return sz == 0; }
    bool isFull() { return sz == cap; }
};`,
    },
    {
      id: 'design-circular-deque',
      title: 'Design Circular Deque',
      lcNumber: 641,
      leetcodeUrl: 'https://leetcode.com/problems/design-circular-deque/',
      difficulty: 'Medium',
      pattern: 'Double-Ended Ring Buffer',
      logicSlug: 'queue-basics',
      summary: 'Support insert/delete at BOTH front and rear in O(1) using safe positive modulo wrap-around.',
      problemStatement:
        'Implement a circular double-ended queue of capacity k with insertFront, insertLast, deleteFront, deleteLast, getFront, and getRear.',
      exampleInput: 'k = 3: insertLast(1), insertLast(2), insertFront(3), getRear()',
      exampleOutput: '2',
      hints: [
        'Moving front backward safely: head = (head - 1 + cap) % cap.',
      ],
      approaches: [
        {
          name: 'Head + Size Circular Deque',
          tag: 'Optimal',
          time: 'O(1) all ops',
          space: 'O(k)',
          explanation: 'Adding cap before % keeps C++ remainders strictly non-negative.',
        },
      ],
      keyTakeaway: 'Whenever subtracting 1 in a ring buffer, always write (idx - 1 + cap) % cap.',
      timeComplexity: 'O(1) all ops',
      spaceComplexity: 'O(k)',
      codeCpp: `class MyCircularDeque {
    vector<int> q;
    int head = 0, sz = 0, cap;
public:
    MyCircularDeque(int k) : q(k), cap(k) {}
    bool insertFront(int val) {
        if (isFull()) return false;
        head = (head - 1 + cap) % cap;
        q[head] = val;
        sz++;
        return true;
    }
    bool insertLast(int val) {
        if (isFull()) return false;
        q[(head + sz) % cap] = val;
        sz++;
        return true;
    }
    bool deleteFront() {
        if (isEmpty()) return false;
        head = (head + 1) % cap;
        sz--;
        return true;
    }
    bool deleteLast() {
        if (isEmpty()) return false;
        sz--;
        return true;
    }
    int getFront() { return isEmpty() ? -1 : q[head]; }
    int getRear() { return isEmpty() ? -1 : q[(head + sz - 1) % cap]; }
    bool isEmpty() { return sz == 0; }
    bool isFull() { return sz == cap; }
};`,
    },

    // ── 2. queue-transforms ─────────────────────────────────────
    {
      id: 'queue-reversal',
      title: 'Queue Reversal',
      gfgUrl: 'https://www.geeksforgeeks.org/problems/queue-reversal/1',
      difficulty: 'Easy',
      pattern: 'Stack Transfer',
      logicSlug: 'queue-transforms',
      summary: 'Drain the queue into a stack, then push back into the queue to reverse all elements in O(n).',
      problemStatement: 'Reverse the order of elements inside a given queue.',
      exampleInput: 'q = [4, 3, 1, 10, 2, 6]',
      exampleOutput: '[6, 2, 10, 1, 3, 4]',
      hints: ['Pushing FIFO into LIFO and draining back flips the entire sequence.'],
      approaches: [
        {
          name: 'Auxiliary Stack',
          tag: 'Optimal',
          time: 'O(n)',
          space: 'O(n)',
          explanation: 'Avoids deep call-stack recursion overflow on large queues.',
        },
      ],
      keyTakeaway: 'Iterative stack reversal beats recursive queue reversal on memory safety for large n.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      codeCpp: `queue<int> reverseQueue(queue<int> q) {
    stack<int> st;
    while (!q.empty()) { st.push(q.front()); q.pop(); }
    while (!st.empty()) { q.push(st.top()); st.pop(); }
    return q;
}`,
    },
    {
      id: 'reverse-first-k-queue',
      title: 'Reverse First K Elements of a Queue',
      gfgUrl: 'https://www.geeksforgeeks.org/problems/reverse-first-k-elements-of-queue/1',
      difficulty: 'Easy',
      pattern: 'Stack + Rotate Remainder',
      logicSlug: 'queue-transforms',
      summary: 'Reverse the first k items through a stack, enqueue them, then cycle the remaining (n − k) items to the back.',
      problemStatement:
        'Given a queue and integer k, reverse the order of the first k elements while keeping the rest in their original order.',
      exampleInput: 'q = [1, 2, 3, 4, 5], k = 3',
      exampleOutput: '[3, 2, 1, 4, 5]',
      hints: ['Guard edge case: if k <= 0 || k > q.size(), return q unchanged.'],
      approaches: [
        {
          name: 'Reverse k + Rotate (n − k)',
          tag: 'Optimal',
          time: 'O(n)',
          space: 'O(k)',
          explanation: 'Every element is moved a constant number of times.',
        },
      ],
      keyTakeaway: 'Cycling (n − k) elements from front to back puts the reversed prefix right at the front.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(k)',
      codeCpp: `queue<int> reverseFirstK(queue<int> q, int k) {
    int n = q.size();
    if (k <= 0 || k > n) return q;
    stack<int> st;
    for (int i = 0; i < k; i++) { st.push(q.front()); q.pop(); }
    while (!st.empty()) { q.push(st.top()); st.pop(); }
    for (int i = 0; i < n - k; i++) { q.push(q.front()); q.pop(); }
    return q;
}`,
    },
    {
      id: 'interleave-queue-halves',
      title: 'Interleave the First Half of the Queue with Second Half',
      gfgUrl: 'https://www.geeksforgeeks.org/problems/interleave-the-first-half-of-the-queue-with-second-half/1',
      difficulty: 'Medium',
      pattern: 'Split & Zip Queue',
      logicSlug: 'queue-transforms',
      summary: 'Split the first half into a helper queue, then alternate pushing one from firstHalf and one from the remaining queue.',
      problemStatement:
        'Rearrange an even-length queue [a1, a2, ..., b1, b2, ...] into [a1, b1, a2, b2, ...].',
      exampleInput: 'q = [2, 4, 3, 1]',
      exampleOutput: '[2, 3, 4, 1]',
      hints: ['Move exactly n / 2 items into firstHalf, then interleave while !firstHalf.empty().'],
      approaches: [
        {
          name: 'First-Half Queue Zip',
          tag: 'Optimal',
          time: 'O(n)',
          space: 'O(n)',
          explanation: 'Cleanest and easiest to prove correct in an interview.',
        },
      ],
      keyTakeaway: 'Splitting half into a queue preserves both halves in exact FIFO order for effortless zipping.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      codeCpp: `void rearrangeQueue(queue<int>& q) {
    int half = q.size() / 2;
    queue<int> first;
    for (int i = 0; i < half; i++) { first.push(q.front()); q.pop(); }
    while (!first.empty()) {
        q.push(first.front()); first.pop();
        q.push(q.front()); q.pop();
    }
}`,
    },
    {
      id: 'first-non-repeating-stream',
      title: 'First Non-Repeating Character in a Stream',
      gfgUrl: 'https://www.geeksforgeeks.org/problems/first-non-repeating-character-in-a-stream1216/1',
      difficulty: 'Medium',
      pattern: 'Queue + Frequency',
      logicSlug: 'queue-transforms',
      summary: 'Keep unique-candidate characters in arrival order inside a queue; pop front whenever freq[front] > 1.',
      problemStatement:
        'Given a lowercase character stream s, build a string where index i is the first character seen only once so far (or "#" if none).',
      exampleInput: 's = "aabc"',
      exampleOutput: '"a#bb"',
      hints: ['Only push c when freq[c] == 1 so the queue size stays at most 26!'],
      approaches: [
        {
          name: 'Queue + freq[26]',
          tag: 'Optimal',
          time: 'O(n)',
          space: 'O(1)',
          explanation: 'Each distinct letter enters and leaves the queue at most once.',
        },
      ],
      keyTakeaway: 'Enqueue only on first appearance (count == 1) and lazily discard duplicates at the front.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      codeCpp: `string firstNonRepeating(string s) {
    int freq[26] = {0};
    queue<char> q;
    string ans;
    ans.reserve(s.size());
    for (char c : s) {
        if (++freq[c - 'a'] == 1) q.push(c);
        while (!q.empty() && freq[q.front() - 'a'] > 1) q.pop();
        ans.push_back(q.empty() ? '#' : q.front());
    }
    return ans;
}`,
    },
    {
      id: 'circular-tour-gas-station',
      title: 'Circular Tour (Gas Station)',
      lcNumber: 134,
      gfgUrl: 'https://www.geeksforgeeks.org/problems/circular-tour-1587115620/1',
      leetcodeUrl: 'https://leetcode.com/problems/gas-station/',
      difficulty: 'Medium',
      pattern: 'Greedy Deficit Reset',
      logicSlug: 'queue-transforms',
      summary: 'If fuel tank drops below 0 between start and i, no station in [start..i] can succeed — jump start to i + 1.',
      problemStatement:
        'Given gas[i] and cost[i] around a circular track, return the starting station index to complete one full loop, or −1 if impossible.',
      exampleInput: 'gas = [1,2,3,4,5], cost = [3,4,5,1,2]',
      exampleOutput: '3',
      hints: [
        'Track both totalSurplus and currentTank.',
        'Return start if totalSurplus >= 0, else −1.',
      ],
      approaches: [
        {
          name: 'One-Pass Greedy Reset',
          tag: 'Optimal',
          time: 'O(n)',
          space: 'O(1)',
          explanation: 'Replaces O(n) circular queue simulation with two integer sums.',
        },
      ],
      keyTakeaway: 'When total >= 0, the unique index right after the final negative deficit completes the full circle.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      codeCpp: `int canCompleteCircuit(vector<int>& gas, vector<int>& cost) {
    int total = 0, tank = 0, start = 0;
    for (int i = 0; i < (int)gas.size(); i++) {
        int diff = gas[i] - cost[i];
        total += diff;
        tank += diff;
        if (tank < 0) { start = i + 1; tank = 0; }
    }
    return total >= 0 ? start : -1;
}`,
    },

    // ── 3. sliding-window-queue ─────────────────────────────────
    {
      id: 'first-negative-window-k',
      title: 'First Negative Integer in Every Window of Size K',
      gfgUrl: 'https://www.geeksforgeeks.org/problems/first-negative-integer-in-every-window-of-size-k3345/1',
      difficulty: 'Medium',
      pattern: 'Window Index Queue',
      logicSlug: 'sliding-window-queue',
      summary: 'Store only indices of negative numbers in a queue; expire front if <= i − k.',
      problemStatement:
        'For every contiguous subarray of size k, output its first negative integer (or 0 if the window has none).',
      exampleInput: 'arr = [-8, 2, 3, -6, 10], k = 2',
      exampleOutput: '[-8, 0, -6, -6]',
      hints: ['Store indices, not values, so you know when a negative number leaves the window.'],
      approaches: [
        {
          name: 'Queue of Negative Indices',
          tag: 'Optimal',
          time: 'O(n)',
          space: 'O(k)',
          explanation: 'Every negative element enters and exits the queue once.',
        },
      ],
      keyTakeaway: 'Queue only the elements that satisfy your filter condition, ordered by arrival index.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(k)',
      codeCpp: `vector<int> firstNegInt(vector<int>& arr, int k) {
    queue<int> q;
    vector<int> ans;
    for (int i = 0; i < (int)arr.size(); i++) {
        if (!q.empty() && q.front() <= i - k) q.pop();
        if (arr[i] < 0) q.push(i);
        if (i >= k - 1) ans.push_back(q.empty() ? 0 : arr[q.front()]);
    }
    return ans;
}`,
    },
    {
      id: 'number-of-recent-calls',
      title: 'Number of Recent Calls',
      lcNumber: 933,
      leetcodeUrl: 'https://leetcode.com/problems/number-of-recent-calls/',
      difficulty: 'Easy',
      pattern: 'Time-Expiry Queue',
      logicSlug: 'sliding-window-queue',
      summary: 'Push each timestamp t, pop all front timestamps < t − 3000, and return q.size().',
      problemStatement:
        'Design RecentCounter with ping(t) (strictly increasing t in ms) returning the count of requests in [t − 3000, t].',
      exampleInput: 'ping(1), ping(100), ping(3001), ping(3002)',
      exampleOutput: '1, 2, 3, 3',
      hints: ['Timestamps are strictly increasing, so expired ones are always at q.front().'],
      approaches: [
        {
          name: 'FIFO Expiry Queue',
          tag: 'Optimal',
          time: 'O(1) amortized',
          space: 'O(W)',
          explanation: 'Queue holds at most the requests inside the latest 3000 ms.',
        },
      ],
      keyTakeaway: 'Rate-limiting sliding windows are literally one push + one expiry while-loop.',
      timeComplexity: 'O(1) amortized',
      spaceComplexity: 'O(W)',
      codeCpp: `class RecentCounter {
    queue<int> q;
public:
    int ping(int t) {
        q.push(t);
        while (q.front() < t - 3000) q.pop();
        return (int)q.size();
    }
};`,
    },

    // ── 4. monotonic-queue ──────────────────────────────────────
    {
      id: 'sliding-window-maximum',
      title: 'Sliding Window Maximum',
      lcNumber: 239,
      gfgUrl: 'https://www.geeksforgeeks.org/problems/maximum-of-all-subarrays-of-size-k3101/1',
      leetcodeUrl: 'https://leetcode.com/problems/sliding-window-maximum/',
      difficulty: 'Hard',
      pattern: 'Monotonic Deque',
      logicSlug: 'monotonic-queue',
      summary: 'Compute the maximum of every window of size k in strict O(n) using a decreasing monotonic deque.',
      problemStatement: 'Return the max sliding window for each contiguous subarray of length k.',
      exampleInput: 'nums = [1, 3, -1, -3, 5, 3, 6, 7], k = 3',
      exampleOutput: '[3, 3, 5, 5, 6, 7]',
      hints: [
        'Keep indices in a deque sorted by descending value.',
        'Expire front if <= i - k; pop back while value <= nums[i].',
      ],
      approaches: [
        {
          name: 'Max-Heap (Lazy Delete)',
          tag: 'Better',
          time: 'O(n log n)',
          space: 'O(n)',
          explanation: 'Simple, but slower than O(n) deque.',
        },
        {
          name: 'Monotonic Decreasing Deque',
          tag: 'Optimal',
          time: 'O(n)',
          space: 'O(k)',
          explanation: 'Front always exposes the current window maximum in O(1).',
        },
      ],
      keyTakeaway: 'Monotonic deque beats Heap by removing the log factor completely.',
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
    {
      id: 'shortest-subarray-sum-k',
      title: 'Shortest Subarray with Sum at Least K (With Negatives)',
      lcNumber: 862,
      leetcodeUrl: 'https://leetcode.com/problems/shortest-subarray-with-sum-at-least-k/',
      difficulty: 'Hard',
      pattern: 'Prefix Sum + Increasing Deque',
      logicSlug: 'monotonic-queue',
      summary: 'Normal sliding window fails with negative numbers! Keep strictly increasing prefix sums in a deque.',
      problemStatement:
        'Given an integer array nums (can contain negatives) and integer k, return the shortest non-empty subarray with sum >= k, or −1.',
      exampleInput: 'nums = [2, -1, 2], k = 3',
      exampleOutput: '3',
      hints: [
        'Use long long prefix sums pref[0..n].',
        'Pop front while pref[i] - pref[dq.front()] >= k (no later i can give a shorter length from that start!).',
        'Pop back while pref[dq.back()] >= pref[i] (a later, smaller prefix strictly beats it!).',
      ],
      approaches: [
        {
          name: 'Prefix Sums + Monotonic Deque',
          tag: 'Optimal',
          time: 'O(n)',
          space: 'O(n)',
          explanation: 'Turns negative-value subarray search back into linear time.',
        },
      ],
      keyTakeaway: 'When negative numbers break two-pointer sliding window, switch to prefix sums + monotonic deque.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      codeCpp: `int shortestSubarray(vector<int>& nums, int k) {
    int n = nums.size(), best = n + 1;
    vector<long long> pref(n + 1, 0);
    for (int i = 0; i < n; i++) pref[i + 1] = pref[i] + nums[i];

    deque<int> dq;
    for (int i = 0; i <= n; i++) {
        while (!dq.empty() && pref[i] - pref[dq.front()] >= k) {
            best = min(best, i - dq.front());
            dq.pop_front();
        }
        while (!dq.empty() && pref[dq.back()] >= pref[i]) {
            dq.pop_back();
        }
        dq.push_back(i);
    }
    return best <= n ? best : -1;
}`,
    },
    {
      id: 'jump-game-vi',
      title: 'Jump Game VI (DP + Monotonic Deque)',
      lcNumber: 1696,
      leetcodeUrl: 'https://leetcode.com/problems/jump-game-vi/',
      difficulty: 'Medium',
      pattern: 'Deque-Optimized DP',
      logicSlug: 'monotonic-queue',
      summary: 'Speed up dp[i] = nums[i] + max(dp[i − k .. i − 1]) from O(n·k) to O(n) using a sliding-window max deque.',
      problemStatement:
        'Start at index 0 and jump at most k steps forward each move to reach index n − 1 with the maximum possible sum of visited values.',
      exampleInput: 'nums = [1, -1, -2, 4, -7, 3], k = 2',
      exampleOutput: '7',
      hints: [
        'Each transition literally asks for the maximum over the previous k DP values!',
      ],
      approaches: [
        {
          name: 'DP + Decreasing Deque',
          tag: 'Optimal',
          time: 'O(n)',
          space: 'O(n)',
          explanation: 'Replaces the O(k) inner max loop with O(1) dq.front().',
        },
      ],
      keyTakeaway: 'Any DP of the form dp[i] = cost[i] + max/min(dp[i-k..i-1]) drops a factor of k with a monotonic deque.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      codeCpp: `int maxResult(vector<int>& nums, int k) {
    int n = nums.size();
    vector<int> dp(n);
    dp[0] = nums[0];
    deque<int> dq;
    dq.push_back(0);

    for (int i = 1; i < n; i++) {
        while (!dq.empty() && dq.front() < i - k) dq.pop_front();
        dp[i] = nums[i] + dp[dq.front()];
        while (!dq.empty() && dp[dq.back()] <= dp[i]) dq.pop_back();
        dq.push_back(i);
    }
    return dp[n - 1];
}`,
    },

    // ── 5. bfs-and-simulation ───────────────────────────────────
    {
      id: 'generate-binary-numbers',
      title: 'Generate Binary Numbers from 1 to N',
      gfgUrl: 'https://www.geeksforgeeks.org/problems/generate-binary-numbers-1587115620/1',
      difficulty: 'Easy',
      pattern: 'BFS Generation',
      logicSlug: 'bfs-and-simulation',
      summary: 'Seed queue with "1"; each pop emits s and enqueues s + "0" and s + "1" in exact numeric order.',
      problemStatement: 'Generate binary string representations of every integer from 1 to n using a queue.',
      exampleInput: 'n = 5',
      exampleOutput: '["1", "10", "11", "100", "101"]',
      hints: ['Appending "0" then "1" visits binary numbers in exact breadth-first order!'],
      approaches: [
        {
          name: 'Queue Level Generation',
          tag: 'Optimal',
          time: 'O(n log n)',
          space: 'O(n log n)',
          explanation: 'Zero division or bit-reversal needed.',
        },
      ],
      keyTakeaway: 'A queue turns branching prefix trees into exact shortest-first order.',
      timeComplexity: 'O(n log n)',
      spaceComplexity: 'O(n log n)',
      codeCpp: `vector<string> generate(int n) {
    vector<string> res;
    queue<string> q;
    q.push("1");
    while (n--) {
        string s = q.front(); q.pop();
        res.push_back(s);
        q.push(s + '0');
        q.push(s + '1');
    }
    return res;
}`,
    },
    {
      id: 'rotting-oranges-bfs',
      title: 'Rotting Oranges (Multi-Source BFS)',
      lcNumber: 994,
      gfgUrl: 'https://www.geeksforgeeks.org/problems/rotten-oranges2536/1',
      leetcodeUrl: 'https://leetcode.com/problems/rotting-oranges/',
      difficulty: 'Medium',
      pattern: 'Multi-Source BFS',
      logicSlug: 'bfs-and-simulation',
      summary: 'Seed all initially rotten oranges at minute 0 and rot adjacent fresh cells wave by wave.',
      problemStatement:
        'In a grid of 0 (empty), 1 (fresh), and 2 (rotten), rotten oranges rot 4-neighbors every minute. Return minimum minutes until none remain fresh, or −1.',
      exampleInput: 'grid = [[2,1,1],[1,1,0],[0,1,1]]',
      exampleOutput: '4',
      hints: [
        'Count fresh oranges upfront; return 0 immediately if fresh == 0.',
        'Mark grid[nr][nc] = 2 immediately when pushing into the queue.',
      ],
      approaches: [
        {
          name: 'Multi-Source Level BFS',
          tag: 'Optimal',
          time: 'O(R · C)',
          space: 'O(R · C)',
          explanation: 'Every cell enters the queue at most once.',
        },
      ],
      keyTakeaway: 'Stop BFS as soon as fresh == 0 so you never count an extra trailing empty minute.',
      timeComplexity: 'O(R · C)',
      spaceComplexity: 'O(R · C)',
      codeCpp: `int orangesRotting(vector<vector<int>>& grid) {
    int R = grid.size(), C = grid[0].size(), fresh = 0;
    queue<pair<int,int>> q;
    for (int r = 0; r < R; r++) {
        for (int c = 0; c < C; c++) {
            if (grid[r][c] == 2) q.push({r, c});
            else if (grid[r][c] == 1) fresh++;
        }
    }
    int mins = 0, dirs[4][2] = {{1,0},{-1,0},{0,1},{0,-1}};
    while (!q.empty() && fresh > 0) {
        int sz = q.size();
        while (sz--) {
            auto [r, c] = q.front(); q.pop();
            for (auto& d : dirs) {
                int nr = r + d[0], nc = c + d[1];
                if (nr >= 0 && nr < R && nc >= 0 && nc < C && grid[nr][nc] == 1) {
                    grid[nr][nc] = 2;
                    fresh--;
                    q.push({nr, nc});
                }
            }
        }
        mins++;
    }
    return fresh == 0 ? mins : -1;
}`,
    },
    {
      id: 'nearest-cell-distance-bfs',
      title: 'Distance of Nearest Cell Having 1 (01 Matrix)',
      lcNumber: 542,
      gfgUrl: 'https://www.geeksforgeeks.org/problems/distance-of-nearest-cell-having-1-1587115620/1',
      leetcodeUrl: 'https://leetcode.com/problems/01-matrix/',
      difficulty: 'Medium',
      pattern: 'Multi-Source BFS',
      logicSlug: 'bfs-and-simulation',
      summary: 'Push ALL target source cells at distance 0 first so BFS fills exact Manhattan distances in one sweep.',
      problemStatement:
        'For every cell in a binary grid, find the Manhattan distance to the nearest cell containing 1 (or 0 in the inverted variant).',
      exampleInput: 'grid = [[0,1,1,0],[1,1,0,0],[0,0,1,1]]',
      exampleOutput: '[[1,0,0,1],[0,0,1,1],[1,1,0,0]]',
      hints: ['Starting from every 1 at once beats running a separate BFS from every 0!'],
      approaches: [
        {
          name: 'Multi-Source BFS',
          tag: 'Optimal',
          time: 'O(R · C)',
          space: 'O(R · C)',
          explanation: 'The first wave to hit any unvisited cell guarantees its shortest distance.',
        },
      ],
      keyTakeaway: 'Flip "distance from every cell to nearest target" into "BFS outward from all targets at once."',
      timeComplexity: 'O(R · C)',
      spaceComplexity: 'O(R · C)',
      codeCpp: `vector<vector<int>> nearestOne(vector<vector<int>>& grid) {
    int R = grid.size(), C = grid[0].size();
    vector<vector<int>> dist(R, vector<int>(C, -1));
    queue<pair<int,int>> q;
    for (int r = 0; r < R; r++) {
        for (int c = 0; c < C; c++) {
            if (grid[r][c] == 1) { dist[r][c] = 0; q.push({r, c}); }
        }
    }
    int dirs[4][2] = {{1,0},{-1,0},{0,1},{0,-1}};
    while (!q.empty()) {
        auto [r, c] = q.front(); q.pop();
        for (auto& d : dirs) {
            int nr = r + d[0], nc = c + d[1];
            if (nr >= 0 && nr < R && nc >= 0 && nc < C && dist[nr][nc] == -1) {
                dist[nr][nc] = dist[r][c] + 1;
                q.push({nr, nc});
            }
        }
    }
    return dist;
}`,
    },
    {
      id: 'dota2-senate',
      title: 'Dota2 Senate (Circular Queue Simulation)',
      lcNumber: 649,
      leetcodeUrl: 'https://leetcode.com/problems/dota2-senate/',
      difficulty: 'Medium',
      pattern: 'Dual-Queue Round Game',
      logicSlug: 'bfs-and-simulation',
      summary: 'Put Radiant and Dire indices in two queues; the smaller index bans the larger and re-joins at (idx + n).',
      problemStatement:
        'Senators from Radiant (R) and Dire (D) take turns in circular order banning one opponent forever. Predict which party wins.',
      exampleInput: 'senate = "RDD"',
      exampleOutput: '"Dire"',
      hints: ['Re-pushing the winner with index (r + n) guarantees exact round-by-round circular turn order!'],
      approaches: [
        {
          name: 'Two Index Queues',
          tag: 'Optimal',
          time: 'O(n)',
          space: 'O(n)',
          explanation: 'Each round permanently eliminates one senator, so the loop finishes in at most n iterations.',
        },
      ],
      keyTakeaway: 'Adding + n when re-enqueueing a survivor cleanly models infinite circular rounds.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      codeCpp: `string predictPartyVictory(string senate) {
    int n = senate.size();
    queue<int> rQ, dQ;
    for (int i = 0; i < n; i++) {
        if (senate[i] == 'R') rQ.push(i);
        else dQ.push(i);
    }
    while (!rQ.empty() && !dQ.empty()) {
        int r = rQ.front(); rQ.pop();
        int d = dQ.front(); dQ.pop();
        if (r < d) rQ.push(r + n);
        else dQ.push(d + n);
    }
    return rQ.empty() ? "Dire" : "Radiant";
}`,
    },
  ],
};
