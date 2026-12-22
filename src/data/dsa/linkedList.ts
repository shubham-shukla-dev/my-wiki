import type { DsaTopic, DsaQuestion } from './types';
import { linkedListExtraQuestions } from './linkedListExtraQuestions';

const coreLinkedListQuestions: DsaQuestion[] = [
  // ── 1. ll-basics ──────────────────────────────────────────────
  {
    id: 'delete-node-without-head',
    title: 'Delete Node in a Linked List (Without Head)',
    lcNumber: 237,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/delete-node-without-linked-list-head/1',
    leetcodeUrl: 'https://leetcode.com/problems/delete-node-in-a-linked-list/',
    difficulty: 'Medium',
    pattern: 'Copy-Next Bypass',
    logicSlug: 'll-basics',
    summary: 'You cannot unlink node from behind without head — copy node->next into node and delete node->next instead.',
    problemStatement:
      'Given a pointer directly to a non-tail node inside a singly linked list (without access to head), remove that node\'s value from the list in O(1).',
    exampleInput: '4 → 5 → 1 → 9, node = 5',
    exampleOutput: '4 → 1 → 9',
    hints: [
      'Overwrite node->val with node->next->val, then skip node->next.',
    ],
    approaches: [
      {
        name: 'Copy Next & Unlink Next',
        tag: 'Optimal',
        time: 'O(1)',
        space: 'O(1)',
        explanation: 'Shifts the deletion forward by one node where we DO own the previous pointer.',
      },
    ],
    keyTakeaway: 'Copying the successor and deleting it bypasses any non-tail node without touching the predecessor.',
    timeComplexity: 'O(1)',
    spaceComplexity: 'O(1)',
    codeCpp: `void deleteNode(ListNode* node) {
    ListNode* nextNode = node->next;
    node->val = nextNode->val;
    node->next = nextNode->next;
    delete nextNode;
}`,
  },
  {
    id: 'remove-duplicates-sorted-ll',
    title: 'Remove Duplicates from Sorted Linked List',
    lcNumber: 83,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/remove-duplicate-element-from-sorted-linked-list/1',
    leetcodeUrl: 'https://leetcode.com/problems/remove-duplicates-from-sorted-list/',
    difficulty: 'Easy',
    pattern: 'Adjacent Skip',
    logicSlug: 'll-basics',
    summary: 'When cur->val == cur->next->val, bypass cur->next without advancing cur (handles 3+ copies in a row).',
    problemStatement:
      'Given the head of a sorted singly linked list, delete duplicate nodes so each value appears exactly once.',
    exampleInput: '1 → 1 → 2 → 3 → 3',
    exampleOutput: '1 → 2 → 3',
    hints: ['Only advance cur in the else branch!'],
    approaches: [
      {
        name: 'One-Pass Neighbor Skip',
        tag: 'Optimal',
        time: 'O(n)',
        space: 'O(1)',
        explanation: 'Sorted order guarantees duplicates are always adjacent.',
      },
    ],
    keyTakeaway: 'Stay on cur after unlinking a duplicate so runs like 1→1→1 shrink cleanly to 1.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    codeCpp: `ListNode* deleteDuplicates(ListNode* head) {
    ListNode* cur = head;
    while (cur && cur->next) {
        if (cur->val == cur->next->val) {
            ListNode* dup = cur->next;
            cur->next = dup->next;
            delete dup;
        } else {
            cur = cur->next;
        }
    }
    return head;
}`,
  },
  {
    id: 'remove-duplicates-unsorted-ll',
    title: 'Remove Duplicates from Unsorted Linked List',
    gfgUrl: 'https://www.geeksforgeeks.org/problems/remove-duplicates-from-an-unsorted-linked-list/1',
    difficulty: 'Easy',
    pattern: 'HashSet + Prev Pointer',
    logicSlug: 'll-basics',
    summary: 'Track seen values in an unordered_set; skip any node whose value is already in the set.',
    problemStatement:
      'Remove duplicate values from an unsorted singly linked list while keeping the first occurrence of each value.',
    exampleInput: '5 → 2 → 2 → 4 → 5',
    exampleOutput: '5 → 2 → 4',
    hints: ['Keep prev pointing at the last kept node so unlinking cur is O(1).'],
    approaches: [
      {
        name: 'HashSet Single Pass',
        tag: 'Optimal',
        time: 'O(n)',
        space: 'O(n)',
        explanation: 'Deletes duplicates on the fly while preserving first-seen order.',
      },
    ],
    keyTakeaway: 'Do not advance prev when unlinking cur — prev still points to the last valid node.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    codeCpp: `ListNode* removeDuplicates(ListNode* head) {
    unordered_set<int> seen;
    ListNode *cur = head, *prev = nullptr;
    while (cur) {
        if (seen.count(cur->val)) {
            prev->next = cur->next;
            delete cur;
            cur = prev->next;
        } else {
            seen.insert(cur->val);
            prev = cur;
            cur = cur->next;
        }
    }
    return head;
}`,
  },
  {
    id: 'segregate-even-odd-ll',
    title: 'Segregate Even and Odd Value Nodes',
    gfgUrl: 'https://www.geeksforgeeks.org/problems/segregate-even-and-odd-nodes-in-a-linked-list/1',
    difficulty: 'Medium',
    pattern: 'Dual Dummy Chains',
    logicSlug: 'll-basics',
    summary: 'Append even nodes to one dummy chain and odd nodes to another, then link evenTail->next = oddDummy.next.',
    problemStatement:
      'Rearrange a linked list so all even-valued nodes appear before odd-valued nodes while preserving relative order inside each group.',
    exampleInput: '17 → 15 → 8 → 9 → 2 → 4',
    exampleOutput: '8 → 2 → 4 → 17 → 15 → 9',
    hints: [
      'Always terminate oddTail->next = nullptr so you never create a hidden cycle!',
    ],
    approaches: [
      {
        name: 'Two Dummy Heads Partition',
        tag: 'Optimal',
        time: 'O(n)',
        space: 'O(1)',
        explanation: 'Zero new nodes allocated — just rewires existing links.',
      },
    ],
    keyTakeaway: 'Two dummy tails + terminating the final tail->next = nullptr solves every stable list partition cleanly.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    codeCpp: `ListNode* divideEvenOdd(ListNode* head) {
    ListNode evenD(0), oddD(0);
    ListNode *e = &evenD, *o = &oddD;
    for (ListNode* cur = head; cur; cur = cur->next) {
        if (cur->val % 2 == 0) { e->next = cur; e = e->next; }
        else { o->next = cur; o = o->next; }
    }
    o->next = nullptr; // critical: prevent cycles!
    e->next = oddD.next;
    return evenD.next;
}`,
  },

  // ── 2. reversal-patterns ──────────────────────────────────────
  {
    id: 'reverse-linked-list',
    title: 'Reverse a Linked List',
    lcNumber: 206,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/reverse-a-linked-list/1',
    leetcodeUrl: 'https://leetcode.com/problems/reverse-linked-list/',
    difficulty: 'Easy',
    pattern: '3-Pointer Reversal',
    logicSlug: 'reversal-patterns',
    summary: 'Save next, flip cur->next = prev, then shift prev and cur forward in one O(1)-space loop.',
    problemStatement: 'Reverse a singly linked list in-place and return the new head.',
    exampleInput: '1 → 2 → 3 → 4 → 5',
    exampleOutput: '5 → 4 → 3 → 2 → 1',
    hints: ['Always save nxt = cur->next BEFORE overwriting cur->next = prev!'],
    approaches: [
      {
        name: 'Iterative 3-Pointer Flip',
        tag: 'Optimal',
        time: 'O(n)',
        space: 'O(1)',
        explanation: 'Zero call-stack overhead even for 10⁶ nodes.',
      },
    ],
    keyTakeaway: 'Memorize the 4-line loop: nxt = cur->next; cur->next = prev; prev = cur; cur = nxt;',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    codeCpp: `ListNode* reverseList(ListNode* head) {
    ListNode *prev = nullptr, *cur = head;
    while (cur) {
        ListNode* nxt = cur->next;
        cur->next = prev;
        prev = cur;
        cur = nxt;
    }
    return prev;
}`,
  },
  {
    id: 'reverse-nodes-k-group',
    title: 'Reverse Nodes in k-Group',
    lcNumber: 25,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/reverse-a-sub-list-in-groups-of-given-size/1',
    leetcodeUrl: 'https://leetcode.com/problems/reverse-nodes-in-k-group/',
    difficulty: 'Hard',
    pattern: 'Chunk Reversal + Dummy',
    logicSlug: 'reversal-patterns',
    summary: 'Check if k nodes remain, reverse exactly k nodes, and stitch groupPrev to the new head and tail to the next group.',
    problemStatement:
      'Given a linked list, reverse nodes k at a time. (On LC #25, leave fewer than k trailing nodes unreversed; check GFG if it reverses the tail chunk.)',
    exampleInput: '1 → 2 → 3 → 4 → 5, k = 2',
    exampleOutput: '2 → 1 → 4 → 3 → 5',
    hints: [
      'Use a dummy node before head so group 1 stitches identically to every other group.',
      'Save groupTail = groupPrev->next before reversing — it becomes the connector for the next chunk!',
    ],
    approaches: [
      {
        name: 'Iterative k-Group Stitch',
        tag: 'Optimal',
        time: 'O(n)',
        space: 'O(1)',
        explanation: 'Touches every node at most twice with zero recursion stack.',
      },
    ],
    keyTakeaway: 'After reversing [groupStart..kth], groupPrev->next connects to kth, and groupStart becomes the new groupPrev.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    codeCpp: `ListNode* reverseKGroup(ListNode* head, int k) {
    ListNode dummy(0);
    dummy.next = head;
    ListNode* groupPrev = &dummy;

    while (true) {
        ListNode* kth = groupPrev;
        for (int i = 0; i < k && kth; i++) kth = kth->next;
        if (!kth) break; // fewer than k left

        ListNode* groupNext = kth->next;
        ListNode *prev = groupNext, *cur = groupPrev->next;
        while (cur != groupNext) {
            ListNode* nxt = cur->next;
            cur->next = prev;
            prev = cur;
            cur = nxt;
        }
        ListNode* newGroupPrev = groupPrev->next;
        groupPrev->next = kth;
        groupPrev = newGroupPrev;
    }
    return dummy.next;
}`,
  },
  {
    id: 'palindrome-linked-list',
    title: 'Palindrome Linked List',
    lcNumber: 234,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/palindrome-linked-list/1',
    leetcodeUrl: 'https://leetcode.com/problems/palindrome-linked-list/',
    difficulty: 'Easy',
    pattern: 'Middle + Reverse Half',
    logicSlug: 'reversal-patterns',
    summary: 'Find the middle with slow/fast pointers, reverse the second half in-place, compare both halves, and optionally restore.',
    problemStatement: 'Return true if a singly linked list reads the same forward and backward in O(n) time and O(1) extra space.',
    exampleInput: '1 → 2 → 2 → 1',
    exampleOutput: 'true',
    hints: ['Stop slow at the end of the first half (fast = head->next), then reverse slow->next.'],
    approaches: [
      {
        name: 'Copy to Vector',
        tag: 'Brute',
        time: 'O(n)',
        space: 'O(n)',
        explanation: 'Check palindrome with two array pointers.',
      },
      {
        name: 'Reverse Second Half + Compare',
        tag: 'Optimal',
        time: 'O(n)',
        space: 'O(1)',
        explanation: 'Reverses half the list in-place (restore afterward to leave caller data clean).',
      },
    ],
    keyTakeaway: 'Combining findMiddle + reverseList unlocks O(1)-space checks across linked lists.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    codeCpp: `ListNode* rev(ListNode* head) {
    ListNode *p = nullptr, *c = head;
    while (c) { ListNode* n = c->next; c->next = p; p = c; c = n; }
    return p;
}

bool isPalindrome(ListNode* head) {
    if (!head || !head->next) return true;
    ListNode *slow = head, *fast = head->next;
    while (fast && fast->next) { slow = slow->next; fast = fast->next->next; }
    ListNode* second = rev(slow->next);
    ListNode *a = head, *b = second;
    bool ok = true;
    while (b) {
        if (a->val != b->val) { ok = false; break; }
        a = a->next; b = b->next;
    }
    slow->next = rev(second); // restore original list
    return ok;
}`,
  },
  {
    id: 'rotate-linked-list',
    title: 'Rotate a Linked List',
    lcNumber: 61,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/rotate-a-linked-list/1',
    leetcodeUrl: 'https://leetcode.com/problems/rotate-list/',
    difficulty: 'Medium',
    pattern: 'Ring-and-Break',
    logicSlug: 'reversal-patterns',
    summary: 'Measure length, connect tail->next = head to form a ring, walk to the new tail, and cut the link.',
    problemStatement: 'Rotate a linked list to the right by k places (note: GFG rotates left by k; adjust cut offset accordingly).',
    exampleInput: '1 → 2 → 3 → 4 → 5, right k = 2',
    exampleOutput: '4 → 5 → 1 → 2 → 3',
    hints: [
      'Reduce k = k % len first!',
      'Right rotation by k breaks after (len − k) nodes; left rotation breaks after k nodes.',
    ],
    approaches: [
      {
        name: 'Make Circular & Break Once',
        tag: 'Optimal',
        time: 'O(n)',
        space: 'O(1)',
        explanation: 'Never rotates one step at a time.',
      },
    ],
    keyTakeaway: 'Temporarily tying tail to head turns any list rotation into one modulo cut.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    codeCpp: `ListNode* rotateRight(ListNode* head, int k) {
    if (!head || !head->next || k == 0) return head;
    int len = 1;
    ListNode* tail = head;
    while (tail->next) { tail = tail->next; len++; }
    k %= len;
    if (k == 0) return head;

    tail->next = head; // make ring
    int steps = len - k;
    ListNode* newTail = tail;
    while (steps--) newTail = newTail->next;
    ListNode* newHead = newTail->next;
    newTail->next = nullptr;
    return newHead;
}`,
  },
];

export const linkedListTopic: DsaTopic = {
  slug: 'linked-list',
  name: 'Linked List',
  shortName: 'Linked List',
  phase: 2,
  phaseLabel: 'Phase 2 · Core Data Structures',
  days: '3 Days',
  targetProblems: 21,
  order: 7,
  summary:
    'Dummy head nodes, safe pointer rewiring, iterative & k-group reversal, Floyd\'s fast/slow cycle detection/entry/removal, merging k sorted lists, Y-intersection, flattening, O(1)-space random-pointer cloning, and LRU/LFU Cache design.',
  heroTagline: 'A dummy head + clean pointer rewiring prevents 90% of null bugs.',
  workedExample: {
    title: 'Two Runners on a Circular Track (Floyd\'s Cycle Check)',
    analogy:
      'Put a slow jogger (+1 step) and a fast runner (+2 steps) on a path. If the path ends at a dead end, the fast runner hits null first. If the path loops back into a circle, the fast runner laps and catches the slow jogger inside the loop!',
    input: '3 → 2 → 0 → −4 → (loops back to 2)',
    steps: [
      'Start both at head (3): slow=3, fast=3.',
      'Step 1: slow moves to 2, fast moves to 0.',
      'Step 2: slow moves to 0, fast loops through −4 to 2.',
      'Step 3: slow moves to −4, fast moves to −4 → COLLISION! Cycle proven.',
    ],
    output: 'true (cycle detected in O(1) extra space)',
    whyItClicks:
      'Because fast gains exactly +1 node per turn inside a loop, it can never skip past slow!',
  },
  prerequisites: ['Two Pointers', 'Basic Pointers / Heap / HashMap familiarity'],
  coreIdeas: [
    'Stack-allocated dummy head removes special cases for head edits',
    'Iterative 3-pointer reversal & k-group stitching',
    'Floyd fast (+2) / slow (+1) for midpoint, cycle entry & removal',
    'Merging sorted lists, Y-intersection & multi-level flattening',
    '3-pass interleaved cloning for arbitrary random pointers',
    'HashMap + Doubly Linked List for O(1) LRU & LFU Caches',
  ],
  conceptMap: {
    overview:
      'Build rock-solid pointer safety with dummy nodes and reversal, unlock O(1) cycle math with Floyd\'s algorithm, merge/clone complex node graphs, and combine HashMaps with Doubly Linked Lists for caches.',
    nodes: [
      {
        id: 'll-basics',
        step: 1,
        label: 'Dummy & Edits',
        layer: 'Foundation',
        role: 'Delete without head, dedup sorted/unsorted, even/odd dummy chains.',
        tags: ['Dummy', 'No null'],
        logicSlug: 'll-basics',
        x: 16,
        y: 22,
      },
      {
        id: 'rev',
        step: 2,
        label: 'Reversal Patterns',
        layer: 'Pattern',
        role: '3-pointer flip, k-group stitch, palindrome half-flip, ring rotate.',
        tags: ['In-place', 'k-Group'],
        logicSlug: 'reversal-patterns',
        x: 50,
        y: 18,
      },
      {
        id: 'floyd',
        step: 3,
        label: 'Fast & Slow (Floyd)',
        layer: 'Pattern',
        role: 'Midpoint, cycle detect, entry node, remove loop, nth from end.',
        tags: ['2× / 1×', 'O(1)'],
        logicSlug: 'fast-slow-pointers',
        x: 84,
        y: 22,
      },
      {
        id: 'merge',
        step: 4,
        label: 'Merge & Math',
        layer: 'Technique',
        role: 'Merge 2 & k lists, Y-intersection, Add Numbers, Flatten list.',
        tags: ['Heap', 'Carry'],
        logicSlug: 'merging-and-math',
        x: 24,
        y: 74,
      },
      {
        id: 'clone',
        step: 5,
        label: 'Random Clone',
        layer: 'Technique',
        role: 'Interleave clones in O(1) extra space, wire random, split cleanly.',
        tags: ['3-Pass', 'Deep Copy'],
        logicSlug: 'random-and-cloning',
        x: 56,
        y: 76,
      },
      {
        id: 'cache',
        step: 6,
        label: 'DLL & Caches',
        layer: 'Application',
        role: 'HashMap + Doubly Linked List powers strict O(1) LRU & LFU Caches.',
        tags: ['LRU', 'LFU'],
        logicSlug: 'doubly-ll-and-caches',
        x: 86,
        y: 72,
      },
    ],
    edges: [
      { from: 'll-basics', to: 'rev', label: 'rewire next' },
      { from: 'rev', to: 'floyd', label: 'half check' },
      { from: 'll-basics', to: 'merge', label: 'dummy tail' },
      { from: 'merge', to: 'clone', label: 'multi-link' },
      { from: 'll-basics', to: 'cache', label: 'sentinel DLL' },
    ],
  },
  logics: [
    {
      slug: 'll-basics',
      title: 'Dummy Head, Deletion & Safe Edits',
      subtitle: 'Eliminate 90% of Head-Edge Null Bugs',
      summary:
        'A stack-allocated dummy node (ListNode dummy(0);) makes inserting or deleting at position 0 identical to any middle node.',
      intuition:
        'Without a dummy node, every list edit needs an awkward "if (head changes)" branch. A dummy node gives the real head a permanent predecessor!',
      whenToUse: [
        'Deleting/inserting nodes that might touch head',
        'Partitioning a list into two chains (even/odd, < x / >= x)',
        'Removing duplicates from sorted or unsorted lists',
      ],
      keyInvariants: [
        'Always terminate tail->next = nullptr when building partitioned lists.',
        'Save cur->next before unlinking or overwriting pointers.',
      ],
      pitfalls: [
        'Forgetting oddTail->next = nullptr creates a silent cycle!',
        'Advancing prev when deleting cur skips checking the next node.',
      ],
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      templateTitle: 'Dummy Head & Tail Pattern',
      templateCpp: `ListNode dummy(0);
ListNode* tail = &dummy;
for (ListNode* cur = head; cur; cur = cur->next) {
    if (/* keep cur */) {
        tail->next = cur;
        tail = tail->next;
    }
}
tail->next = nullptr; // always close the chain!
return dummy.next;`,
      flowOverview: 'Watch a dummy node unify head and middle removals cleanly.',
      flowSteps: [
        { step: 1, title: 'Attach Dummy', state: 'dummy.next = head', input: 'head', output: 'uniform prev', detail: 'Every real node now has a non-null predecessor.', complexity: 'O(1)', intensity: 35 },
        { step: 2, title: 'Filter & Terminate', state: 'tail->next = nullptr', input: 'chain', output: 'dummy.next', detail: 'Closes the new list cleanly so no stale links remain.', complexity: 'O(n)', intensity: 86 },
      ],
    },
    {
      slug: 'reversal-patterns',
      title: 'Iterative, k-Group & Half Reversal',
      subtitle: 'Master the 4-Line In-Place Pointer Flip',
      summary:
        'Reversing links in-place unlocks Palindrome List, Add Two Numbers (forward digits), and Reverse Nodes in k-Group — all in O(1) extra space.',
      intuition:
        'Imagine flipping one domino at a time while holding the next domino in your free hand so you never drop the rest of the chain!',
      whenToUse: [
        'Reversing full list, sublist [L..R], or chunks of size k',
        'Checking palindrome in O(1) space',
        'Rotating a list by tying tail to head and breaking once',
      ],
      keyInvariants: [
        'Before cur->next = prev, ALWAYS store ListNode* nxt = cur->next.',
        'When the loop ends (cur == nullptr), prev points to the new head.',
      ],
      pitfalls: [
        'Writing cur->next = prev first permanently loses the rest of the list!',
        'Forgetting to update groupPrev in k-Group causes an infinite loop or broken chain.',
      ],
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      templateTitle: 'Safe 3-Pointer Reversal Loop',
      templateCpp: `ListNode* reverseList(ListNode* head) {
    ListNode *prev = nullptr, *cur = head;
    while (cur) {
        ListNode* nxt = cur->next; // 1. save future
        cur->next = prev;          // 2. flip arrow
        prev = cur;                // 3. shift prev
        cur = nxt;                 // 4. shift cur
    }
    return prev;
}`,
      flowOverview: 'Watch arrows flip one by one on 1 → 2 → 3.',
      arrayTrace: {
        title: 'Reversing 1 → 2 → 3 In-Place',
        subtitle: 'prev builds the reversed prefix while cur holds the remaining suffix',
        frames: [
          { label: 'Start', values: ['null', 1, 2, 3], pointers: { prev: 0, cur: 1 }, note: 'prev = null, cur = 1.', stateChips: ['rev = ∅'] },
          { label: 'Flip 1', values: ['null', 1, 2, 3], pointers: { prev: 1, cur: 2 }, highlight: [1], note: 'Save 2; point 1→null; shift prev=1, cur=2.', stateChips: ['rev = 1→null'] },
          { label: 'Flip 2', values: ['null', 1, 2, 3], pointers: { prev: 2, cur: 3 }, highlight: [1, 2], note: 'Save 3; point 2→1; shift prev=2, cur=3.', stateChips: ['rev = 2→1→null'] },
          { label: 'Done', values: ['null', 1, 2, 3], pointers: { prev: 3 }, highlight: [1, 2, 3], note: 'cur == null → return prev (3→2→1→null)!', stateChips: ['return 3'] },
        ],
      },
      flowSteps: [
        { step: 1, title: 'Save nxt', state: 'nxt = cur->next', input: 'cur', output: 'safe handle', detail: 'Keeps the remaining list reachable.', complexity: 'O(1)', intensity: 35 },
        { step: 2, title: 'Flip & Advance', state: 'cur->next = prev', input: 'prev, cur', output: 'shifted window', detail: 'Every node is visited and flipped strictly once.', complexity: 'O(n) total', intensity: 90 },
      ],
    },
    {
      slug: 'fast-slow-pointers',
      title: 'Fast & Slow Pointers (Floyd\'s)',
      subtitle: 'Cycle Detection · Entry · Loop Removal · Midpoint',
      summary:
        'Advance fast by 2 steps and slow by 1 step to find midpoints, detect/locate/remove cycles, or find the nth node from the end in one pass.',
      intuition:
        'Inside a cycle, fast gains exactly +1 node per step over slow — so it can never jump past slow without landing on it!',
      whenToUse: [
        'Linked List Cycle I, Cycle II (entry node), and Remove Loop',
        'Middle of Linked List / splitting for Merge Sort',
        'Remove Nth Node From End (lead fast by n steps first)',
      ],
      keyInvariants: [
        'Always guard while (fast && fast->next) before reading fast->next->next.',
        'For Remove Loop, handle the edge case where slow == fast == head (cycle starts right at head!).',
      ],
      pitfalls: [
        'Crash from reading fast->next->next when fast->next is nullptr.',
        'Forgetting the k == n case in Remove Nth From End (solved automatically by a dummy head!).',
      ],
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      templateTitle: 'Floyd Cycle Entry Template',
      templateCpp: `ListNode* detectCycle(ListNode* head) {
    ListNode *slow = head, *fast = head;
    while (fast && fast->next) {
        slow = slow->next;
        fast = fast->next->next;
        if (slow == fast) {
            slow = head; // reset one to head, step both by 1!
            while (slow != fast) { slow = slow->next; fast = fast->next; }
            return slow;
        }
    }
    return nullptr;
}`,
      flowOverview: 'Two runners at 1× and 2× speed meet inside any cycle in O(n) time.',
      flowSteps: [
        { step: 1, title: 'Step 1× and 2×', state: 'gap shrinks by 1', input: 'slow, fast', output: 'meet or null', detail: 'If fast hits null, no cycle exists.', complexity: 'O(n)', intensity: 58 },
        { step: 2, title: 'Reset One to Head', state: 'both move 1×', input: 'collision node', output: 'loop entry', detail: 'L = k·C − d guarantees simultaneous arrival at the entry node.', complexity: 'O(n)', intensity: 92 },
      ],
    },
    {
      slug: 'merging-and-math',
      title: 'Merging Lists, Intersection & Math',
      subtitle: 'Sorted Merges · Min-Heap k-Way · Y-Switch Trick',
      summary:
        'Zip 2 sorted lists in O(1) space, scale to k lists with a min-heap (O(N log k)), detect Y-intersection by swapping heads, and sum digit lists cleanly.',
      intuition:
        'In Y-Intersection, pointer A walks A then B, pointer B walks B then A — both walk the EXACT same total distance (lenA + lenB), so they meet right at the junction!',
      whenToUse: [
        'Merge Two or K Sorted Linked Lists',
        'Flattening a 2D bottom-sorted linked list',
        'Intersection Point in Y-Shaped lists without measuring lengths',
        'Adding numbers represented as linked lists with carry',
      ],
      keyInvariants: [
        'In Y-Intersection, return a == b when both finish at nullptr (no intersection!).',
        'Loop while (l1 || l2 || carry) in Add Two Numbers so a final carry node is never dropped.',
      ],
      pitfalls: [
        'Merging k lists sequentially one-by-one costs O(N·k); use a min-heap or divide-and-conquer for O(N log k)!',
        'Testing a->val == b->val instead of pointer equality (a == b) on Y-Intersection.',
      ],
      timeComplexity: 'O(N log k) / O(n + m)',
      spaceComplexity: 'O(k) heap / O(1)',
      templateTitle: 'Y-Intersection Pointer-Swap Trick',
      templateCpp: `ListNode* getIntersection(ListNode* headA, ListNode* headB) {
    ListNode *a = headA, *b = headB;
    while (a != b) {
        a = a ? a->next : headB;
        b = b ? b->next : headA;
    }
    return a; // intersection node or nullptr
}`,
      flowOverview: 'Watch two equalized paths meet at the exact shared node.',
      flowSteps: [
        { step: 1, title: 'Walk Own List', state: 'a++, b++', input: 'headA, headB', output: 'advance', detail: 'Shorter list hits nullptr first.', complexity: 'O(n+m)', intensity: 45 },
        { step: 2, title: 'Swap Heads Once', state: 'a→headB, b→headA', input: 'len difference cancelled', output: 'meet at Y', detail: 'Both pointers cover identical total steps: lenA + lenB.', complexity: 'O(n+m)', intensity: 90 },
      ],
    },
    {
      slug: 'random-and-cloning',
      title: 'Cloning With Random Pointers',
      subtitle: '3-Pass Interleave for O(1) Extra Space',
      summary:
        'Avoid hash maps completely by interleaving each clone right after its original (A → A\' → B → B\'), wiring random links in O(1), then unzipping.',
      intuition:
        'Why did we need a HashMap? Only to find "where is the clone of X?" Putting X\' right at X->next makes X->next a built-in O(1) lookup table!',
      whenToUse: [
        'Deep copying a linked list with arbitrary next + random pointers',
      ],
      keyInvariants: [
        'Pass 2: clone->random = cur->random ? cur->random->next : nullptr.',
        'Pass 3: always restore original next pointers cleanly alongside extracting clones.',
      ],
      pitfalls: [
        'Reading cur->random->next without checking cur->random != nullptr crashes on null random links.',
        'Leaving the original list corrupted after Pass 3.',
      ],
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1) extra',
      templateTitle: '3-Pass Interleave Clone Skeleton',
      templateCpp: `// Pass 1: A -> A' -> B -> B'
for (Node* cur = head; cur; ) {
    Node* copy = new Node(cur->val);
    copy->next = cur->next;
    cur->next = copy;
    cur = copy->next;
}
// Pass 2: wire random links
for (Node* cur = head; cur; cur = cur->next->next) {
    if (cur->random) cur->next->random = cur->random->next;
}
// Pass 3: unzip original and clone lists`,
      flowOverview: 'Three linear passes replace an entire O(n) HashMap with O(1) pointer interleaving.',
      flowSteps: [
        { step: 1, title: 'Interleave Clones', state: 'A → A\' → B → B\'', input: 'original', output: 'doubled list', detail: 'Each clone sits directly behind its original.', complexity: 'O(n)', intensity: 40 },
        { step: 2, title: 'Wire Randoms', state: 'cur->random->next', input: 'original random', output: 'clone random', detail: 'O(1) clone lookup without hashing.', complexity: 'O(n)', intensity: 88 },
        { step: 3, title: 'Unzip Both', state: 'restore next', input: 'doubled list', output: 'clean copy', detail: 'Restore original list and return clone head.', complexity: 'O(n)', intensity: 65 },
      ],
    },
    {
      slug: 'doubly-ll-and-caches',
      title: 'Doubly Linked Lists, LRU & LFU Caches',
      subtitle: 'Strict O(1) Eviction With Sentinel Head & Tail',
      summary:
        'Combine an unordered_map<key, Node*> with a Doubly Linked List flanked by dummy head and tail sentinels to hit strict O(1) get and put in LRU and LFU Caches.',
      intuition:
        'A HashMap finds any key in O(1), while a Doubly Linked List moves any known node to the front or evicts the back in O(1) without scanning!',
      whenToUse: [
        'LRU Cache (Least Recently Used eviction in O(1))',
        'LFU Cache (freqMap of Doubly Linked Lists + minFreq pointer in O(1))',
        'Browser history / text editor cursor navigation',
      ],
      keyInvariants: [
        'Keep dummy head (MRU side) and dummy tail (LRU side) permanently linked.',
        'Insert right after head; evict tail->prev.',
      ],
      pitfalls: [
        'Forgetting to update head/tail order on get() — reading a key makes it Most Recently Used!',
        'Forgetting to erase the evicted key from the HashMap (or leaking node memory).',
      ],
      timeComplexity: 'O(1) get / put',
      spaceComplexity: 'O(capacity)',
      templateTitle: 'O(1) Sentinel DLL Node Helpers',
      templateCpp: `void unlink(Node* node) {
    node->prev->next = node->next;
    node->next->prev = node->prev;
}
void insertAfterHead(Node* node) {
    node->next = head->next;
    node->prev = head;
    head->next->prev = node;
    head->next = node;
}`,
      flowOverview: 'Two 4-line pointer helpers power every LRU promotion and eviction in O(1).',
      flowSteps: [
        { step: 1, title: 'Lookup in Map', state: 'mp[key] → Node*', input: 'key', output: 'O(1) pointer', detail: 'Zero searching through the list.', complexity: 'O(1)', intensity: 40 },
        { step: 2, title: 'Promote to MRU', state: 'unlink + insertHead', input: 'hit node', output: 'front of DLL', detail: 'Sentinel head/tail mean zero null checks!', complexity: 'O(1)', intensity: 86 },
        { step: 3, title: 'Evict LRU', state: 'tail->prev', input: 'at capacity', output: 'freed slot', detail: 'Drop oldest node from both DLL and HashMap.', complexity: 'O(1)', intensity: 92 },
      ],
    },
  ],
  questions: [...coreLinkedListQuestions, ...linkedListExtraQuestions],
};
