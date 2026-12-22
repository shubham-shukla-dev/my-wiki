import type { DsaQuestion } from './types';

export const linkedListExtraQuestions: DsaQuestion[] = [
  // ── 3. fast-slow-pointers ─────────────────────────────────────
  {
    id: 'middle-of-linked-list',
    title: 'Middle of the Linked List',
    lcNumber: 876,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/finding-middle-element-in-a-linked-list/1',
    leetcodeUrl: 'https://leetcode.com/problems/middle-of-the-linked-list/',
    difficulty: 'Easy',
    pattern: 'Fast & Slow Pointers',
    logicSlug: 'fast-slow-pointers',
    summary: 'Move slow by 1 and fast by 2; when fast reaches the end, slow sits right on the middle node.',
    problemStatement: 'Return the middle node of a singly linked list (if even length, return the second middle node).',
    exampleInput: '1 → 2 → 3 → 4 → 5 → 6',
    exampleOutput: '4',
    hints: ['Start both at head and loop while (fast && fast->next).'],
    approaches: [
      {
        name: 'Single-Pass Tortoise & Hare',
        tag: 'Optimal',
        time: 'O(n)',
        space: 'O(1)',
        explanation: 'Half the passes of counting length first.',
      },
    ],
    keyTakeaway: 'For the FIRST middle node on even length (used in Merge Sort), simply initialize fast = head->next.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    codeCpp: `ListNode* middleNode(ListNode* head) {
    ListNode *slow = head, *fast = head;
    while (fast && fast->next) {
        slow = slow->next;
        fast = fast->next->next;
    }
    return slow;
}`,
  },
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
    approaches: [
      {
        name: 'Floyd\'s Tortoise & Hare',
        tag: 'Optimal',
        time: 'O(n)',
        space: 'O(1)',
        explanation: 'Fast closes the gap by 1 node per step and catches slow iff a cycle exists.',
      },
    ],
    keyTakeaway: 'Relative speed of +1 prevents fast from ever skipping over slow.',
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
  {
    id: 'linked-list-cycle-ii',
    title: 'First Node of Loop (Linked List Cycle II)',
    lcNumber: 142,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/find-the-first-node-of-loop-in-linked-list--170645/1',
    leetcodeUrl: 'https://leetcode.com/problems/linked-list-cycle-ii/',
    difficulty: 'Medium',
    pattern: 'Floyd Cycle Entry',
    logicSlug: 'fast-slow-pointers',
    summary: 'Once slow and fast collide inside the loop, reset slow to head and step both by 1 — they meet at the loop start.',
    problemStatement: 'Return the node where the cycle begins, or nullptr if there is no cycle.',
    exampleInput: '3 → 2 → 0 → −4 → (back to 2)',
    exampleOutput: 'Node 2',
    hints: ['Distance(head → entry) == k·C − d (distance left around loop from meeting point).'],
    approaches: [
      {
        name: 'Floyd Reset-to-Head',
        tag: 'Optimal',
        time: 'O(n)',
        space: 'O(1)',
        explanation: 'Zero visited HashSet required.',
      },
    ],
    keyTakeaway: 'Always verify the meeting using node pointers (slow == fast), never node values.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    codeCpp: `ListNode* detectCycle(ListNode* head) {
    ListNode *slow = head, *fast = head;
    while (fast && fast->next) {
        slow = slow->next;
        fast = fast->next->next;
        if (slow == fast) {
            slow = head;
            while (slow != fast) {
                slow = slow->next;
                fast = fast->next;
            }
            return slow;
        }
    }
    return nullptr;
}`,
  },
  {
    id: 'remove-loop-linked-list',
    title: 'Remove Loop in Linked List',
    gfgUrl: 'https://www.geeksforgeeks.org/problems/remove-loop-in-linked-list/1',
    difficulty: 'Medium',
    pattern: 'Floyd + Break Tail',
    logicSlug: 'fast-slow-pointers',
    summary: 'Locate the node right BEFORE the loop entry and set its next pointer to nullptr.',
    problemStatement: 'Detect and break any cycle inside a singly linked list without losing any nodes.',
    exampleInput: '1 → 3 → 4 → (back to 3)',
    exampleOutput: '1 → 3 → 4 → null',
    hints: [
      'Special case: if collision happens right at head, walk fast around until fast->next == slow!',
    ],
    approaches: [
      {
        name: 'Floyd Detect + Unlink Predecessor',
        tag: 'Optimal',
        time: 'O(n)',
        space: 'O(1)',
        explanation: 'Handles both normal loops and full-list loops starting at head.',
      },
    ],
    keyTakeaway: 'Always guard the slow == fast == head edge case when removing a cycle.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    codeCpp: `void removeLoop(ListNode* head) {
    ListNode *slow = head, *fast = head;
    while (fast && fast->next) {
        slow = slow->next;
        fast = fast->next->next;
        if (slow == fast) break;
    }
    if (slow != fast || !head || !head->next) return;

    slow = head;
    if (slow == fast) {
        while (fast->next != slow) fast = fast->next;
    } else {
        while (slow->next != fast->next) {
            slow = slow->next;
            fast = fast->next;
        }
    }
    fast->next = nullptr;
}`,
  },
  {
    id: 'remove-nth-node-from-end',
    title: 'Remove Nth Node From End of List',
    lcNumber: 19,
    leetcodeUrl: 'https://leetcode.com/problems/remove-nth-node-from-end-of-list/',
    difficulty: 'Medium',
    pattern: 'Fixed-Gap Pointers',
    logicSlug: 'fast-slow-pointers',
    summary: 'Advance fast n steps ahead of slow; when fast reaches the tail, slow sits directly before the target node.',
    problemStatement: 'Remove the n-th node from the end of a singly linked list in one pass and return its head.',
    exampleInput: '1 → 2 → 3 → 4 → 5, n = 2',
    exampleOutput: '1 → 2 → 3 → 5',
    hints: ['Start both slow and fast at a dummy node before head so removing the real head works cleanly!'],
    approaches: [
      {
        name: 'One-Pass Fixed-Gap Pointers',
        tag: 'Optimal',
        time: 'O(n)',
        space: 'O(1)',
        explanation: 'Gap of n steps ensures slow stops right at the predecessor.',
      },
    ],
    keyTakeaway: 'Starting at dummy eliminates the separate if (n == length) branch.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    codeCpp: `ListNode* removeNthFromEnd(ListNode* head, int n) {
    ListNode dummy(0);
    dummy.next = head;
    ListNode *slow = &dummy, *fast = &dummy;
    for (int i = 0; i < n; i++) fast = fast->next;
    while (fast->next) {
        slow = slow->next;
        fast = fast->next;
    }
    ListNode* del = slow->next;
    slow->next = del->next;
    delete del;
    return dummy.next;
}`,
  },

  // ── 4. merging-and-math ───────────────────────────────────────
  {
    id: 'merge-two-sorted-lists',
    title: 'Merge Two Sorted Linked Lists',
    lcNumber: 21,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/merge-two-sorted-linked-lists/1',
    leetcodeUrl: 'https://leetcode.com/problems/merge-two-sorted-lists/',
    difficulty: 'Easy',
    pattern: 'Dummy Tail Zip',
    logicSlug: 'merging-and-math',
    summary: 'Compare heads of both sorted lists, splice the smaller node onto tail, and attach whichever list remains.',
    problemStatement: 'Merge two sorted linked lists into a single sorted linked list without allocating new value nodes.',
    exampleInput: 'l1 = 1→2→4, l2 = 1→3→4',
    exampleOutput: '1 → 1 → 2 → 3 → 4 → 4',
    hints: ['Use stack-allocated ListNode dummy(0) and attach the non-null leftover tail in O(1).'],
    approaches: [
      {
        name: 'Iterative Dummy Tail Merge',
        tag: 'Optimal',
        time: 'O(n + m)',
        space: 'O(1)',
        explanation: 'Strictly iterative — zero recursion stack risk.',
      },
    ],
    keyTakeaway: 'Tail-attaching the remainder in one line avoids two extra while loops.',
    timeComplexity: 'O(n + m)',
    spaceComplexity: 'O(1)',
    codeCpp: `ListNode* mergeTwoLists(ListNode* a, ListNode* b) {
    ListNode dummy(0), *tail = &dummy;
    while (a && b) {
        if (a->val <= b->val) { tail->next = a; a = a->next; }
        else { tail->next = b; b = b->next; }
        tail = tail->next;
    }
    tail->next = a ? a : b;
    return dummy.next;
}`,
  },
  {
    id: 'merge-k-sorted-lists',
    title: 'Merge k Sorted Linked Lists',
    lcNumber: 23,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/merge-k-sorted-linked-lists/1',
    leetcodeUrl: 'https://leetcode.com/problems/merge-k-sorted-lists/',
    difficulty: 'Hard',
    pattern: 'Min-Heap k-Way Merge',
    logicSlug: 'merging-and-math',
    summary: 'Keep the front node of each list inside a min-heap; pop the smallest, append it, and push its next.',
    problemStatement: 'Merge k sorted linked lists (total N nodes) into one sorted list in O(N log k) time.',
    exampleInput: 'lists = [1→4→5, 1→3→4, 2→6]',
    exampleOutput: '1 → 1 → 2 → 3 → 4 → 4 → 5 → 6',
    hints: ['Skip nullptr heads before pushing into the priority_queue!'],
    approaches: [
      {
        name: 'Min-Heap of Size k',
        tag: 'Optimal',
        time: 'O(N log k)',
        space: 'O(k)',
        explanation: 'Heap holds at most one active node per list.',
      },
    ],
    keyTakeaway: 'Min-heap scales smoothly to arbitrary k sorted streams with O(k) memory.',
    timeComplexity: 'O(N log k)',
    spaceComplexity: 'O(k)',
    codeCpp: `ListNode* mergeKLists(vector<ListNode*>& lists) {
    auto cmp = [](ListNode* a, ListNode* b) { return a->val > b->val; };
    priority_queue<ListNode*, vector<ListNode*>, decltype(cmp)> pq(cmp);
    for (ListNode* h : lists) if (h) pq.push(h);

    ListNode dummy(0), *tail = &dummy;
    while (!pq.empty()) {
        ListNode* node = pq.top(); pq.pop();
        tail->next = node;
        tail = tail->next;
        if (node->next) pq.push(node->next);
    }
    return dummy.next;
}`,
  },
  {
    id: 'intersection-y-linked-lists',
    title: 'Intersection of Two Y-Shaped Linked Lists',
    lcNumber: 160,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/intersection-point-in-y-shapped-linked-lists/1',
    leetcodeUrl: 'https://leetcode.com/problems/intersection-of-two-linked-lists/',
    difficulty: 'Easy',
    pattern: 'Equalized Dual-Path',
    logicSlug: 'merging-and-math',
    summary: 'Switch each pointer to the other head upon hitting nullptr so both travel exactly lenA + lenB.',
    problemStatement: 'Return the first shared node where two singly linked lists intersect (by node address), or nullptr if disjoint.',
    exampleInput: 'A: 4→1→[8→4→5], B: 5→6→1→[8→4→5]',
    exampleOutput: 'Node 8',
    hints: ['Compare node addresses (a != b), NOT node values!'],
    approaches: [
      {
        name: 'Head-Swap Two Pointers',
        tag: 'Optimal',
        time: 'O(n + m)',
        space: 'O(1)',
        explanation: 'Automatically exits with nullptr if no shared tail exists.',
      },
    ],
    keyTakeaway: 'Swapping heads cancels any length difference cleanly without counting lengths first.',
    timeComplexity: 'O(n + m)',
    spaceComplexity: 'O(1)',
    codeCpp: `ListNode* getIntersectionNode(ListNode* headA, ListNode* headB) {
    ListNode *a = headA, *b = headB;
    while (a != b) {
        a = a ? a->next : headB;
        b = b ? b->next : headA;
    }
    return a;
}`,
  },
  {
    id: 'add-two-numbers-ll',
    title: 'Add Two Numbers Represented by Linked Lists',
    lcNumber: 2,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/add-two-numbers-represented-by-linked-lists/1',
    leetcodeUrl: 'https://leetcode.com/problems/add-two-numbers/',
    difficulty: 'Medium',
    pattern: 'Carry Digit Walk',
    logicSlug: 'merging-and-math',
    summary: 'Sum corresponding digits plus carry inside while (l1 || l2 || carry) (reverse inputs first if stored MSB-first).',
    problemStatement: 'Add two non-negative numbers stored as linked lists of digits (LC #2 stores least-significant digit first).',
    exampleInput: 'l1 = 2→4→3 (342), l2 = 5→6→4 (465)',
    exampleOutput: '7 → 0 → 8 (807)',
    hints: ['Keeping || carry in the loop condition handles 99 + 1 = 100 automatically!'],
    approaches: [
      {
        name: 'Single-Pass Dummy Addition',
        tag: 'Optimal',
        time: 'O(max(n, m))',
        space: 'O(max(n, m))',
        explanation: 'Zero integer overflow even for 10,000-digit numbers.',
      },
    ],
    keyTakeaway: 'One while (a || b || carry) loop replaces three separate cleanup loops.',
    timeComplexity: 'O(max(n, m))',
    spaceComplexity: 'O(max(n, m))',
    codeCpp: `ListNode* addTwoNumbers(ListNode* a, ListNode* b) {
    ListNode dummy(0), *tail = &dummy;
    int carry = 0;
    while (a || b || carry) {
        int sum = carry;
        if (a) { sum += a->val; a = a->next; }
        if (b) { sum += b->val; b = b->next; }
        carry = sum / 10;
        tail->next = new ListNode(sum % 10);
        tail = tail->next;
    }
    return dummy.next;
}`,
  },
  {
    id: 'flatten-linked-list',
    title: 'Flattening a Sorted 2D Linked List',
    gfgUrl: 'https://www.geeksforgeeks.org/problems/flattening-a-linked-list/1',
    difficulty: 'Medium',
    pattern: 'Recursive Merge Bottoms',
    logicSlug: 'merging-and-math',
    summary: 'Flatten root->next recursively, then merge root with that flattened list along bottom pointers.',
    problemStatement:
      'Each node has a next pointer to another sorted vertical column connected by bottom pointers. Flatten all nodes into one sorted bottom chain.',
    exampleInput: '5→10→19→28 (each sorted downward)',
    exampleOutput: 'Single sorted chain along bottom pointers',
    hints: ['Clear res->next = nullptr while merging so no dangling horizontal links remain.'],
    approaches: [
      {
        name: 'Merge From Right to Left',
        tag: 'Optimal',
        time: 'O(N · K) / O(N log K) heap',
        space: 'O(K) stack',
        explanation: 'Reuses the exact mergeTwoSortedLists pattern on bottom pointers.',
      },
    ],
    keyTakeaway: 'Treat vertical chains as k sorted lists — identical core logic to Merge Two / K Sorted Lists.',
    timeComplexity: 'O(N · K)',
    spaceComplexity: 'O(K)',
    codeCpp: `struct FNode { int data; FNode *next, *bottom; };

FNode* mergeBottom(FNode* a, FNode* b) {
    FNode dummy{0, nullptr, nullptr}, *tail = &dummy;
    while (a && b) {
        if (a->data <= b->data) { tail->bottom = a; a = a->bottom; }
        else { tail->bottom = b; b = b->bottom; }
        tail = tail->bottom;
        tail->next = nullptr;
    }
    tail->bottom = a ? a : b;
    return dummy.bottom;
}

FNode* flatten(FNode* root) {
    if (!root || !root->next) return root;
    return mergeBottom(root, flatten(root->next));
}`,
  },

  // ── 5. random-and-cloning ─────────────────────────────────────
  {
    id: 'clone-random-pointer-ll',
    title: 'Clone List with Next and Random Pointer',
    lcNumber: 138,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/clone-a-linked-list-with-next-and-random-pointer/1',
    leetcodeUrl: 'https://leetcode.com/problems/copy-list-with-random-pointer/',
    difficulty: 'Medium',
    pattern: '3-Pass Interleave',
    logicSlug: 'random-and-cloning',
    summary: 'Weave clones directly after originals (A→A\'→B→B\'), wire clone->random = cur->random->next, then unzip cleanly.',
    problemStatement: 'Deep copy a linked list where each node carries both next and arbitrary random pointers (O(1) extra space).',
    exampleInput: '[[7,null],[13,0],[11,4],[10,2],[1,0]]',
    exampleOutput: 'Deep copy with identical structure and values',
    hints: [
      'Pass 1: weave clones. Pass 2: assign random. Pass 3: restore original next pointers.',
    ],
    approaches: [
      {
        name: 'HashMap Old → New',
        tag: 'Better',
        time: 'O(n)',
        space: 'O(n)',
        explanation: 'Easy 2-pass copy using unordered_map<Node*, Node*>.',
      },
      {
        name: '3-Pass Interleaved Clones',
        tag: 'Optimal',
        time: 'O(n)',
        space: 'O(1) extra',
        explanation: 'Uses cur->next as the O(1) old→new mapping.',
      },
    ],
    keyTakeaway: 'Interleaving drops extra memory from O(n) to O(1) while leaving the input list intact.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1) extra',
    codeCpp: `struct RNode {
    int val;
    RNode *next, *random;
    RNode(int x) : val(x), next(nullptr), random(nullptr) {}
};

RNode* copyRandomList(RNode* head) {
    if (!head) return nullptr;
    for (RNode* cur = head; cur; ) {
        RNode* copy = new RNode(cur->val);
        copy->next = cur->next;
        cur->next = copy;
        cur = copy->next;
    }
    for (RNode* cur = head; cur; cur = cur->next->next) {
        if (cur->random) cur->next->random = cur->random->next;
    }
    RNode dummy(0), *tail = &dummy;
    for (RNode* cur = head; cur; ) {
        RNode* copy = cur->next;
        cur->next = copy->next;
        tail->next = copy;
        tail = copy;
        cur = cur->next;
    }
    return dummy.next;
}`,
  },

  // ── 6. doubly-ll-and-caches ───────────────────────────────────
  {
    id: 'lru-cache-design',
    title: 'LRU Cache (O(1) Get & Put)',
    lcNumber: 146,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/lru-cache/1',
    leetcodeUrl: 'https://leetcode.com/problems/lru-cache/',
    difficulty: 'Medium',
    pattern: 'HashMap + Sentinel DLL',
    logicSlug: 'doubly-ll-and-caches',
    summary: 'Pair unordered_map<key, Node*> with a sentinel Doubly Linked List to promote hits and evict LRU in strict O(1).',
    problemStatement:
      'Design a cache with fixed capacity supporting get(key) and put(key, value) in O(1), evicting the Least Recently Used key when full.',
    exampleInput: 'cap=2: put(1,1), put(2,2), get(1), put(3,3) [evicts 2], get(2)',
    exampleOutput: '1, -1',
    hints: [
      'Permanent dummy head (MRU side) and dummy tail (LRU side) eliminate every null check.',
      'Updating an existing key ALSO promotes it to the MRU front!',
    ],
    approaches: [
      {
        name: 'HashMap + Doubly Linked List',
        tag: 'Optimal',
        time: 'O(1) get / put',
        space: 'O(capacity)',
        explanation: 'Every lookup, promotion, insertion, and eviction is constant time.',
      },
    ],
    keyTakeaway: 'Whenever a problem needs O(1) lookup + O(1) recency reordering, pair HashMap + Doubly Linked List.',
    timeComplexity: 'O(1)',
    spaceComplexity: 'O(capacity)',
    codeCpp: `class LRUCache {
    struct Node {
        int key, val;
        Node *prev = nullptr, *next = nullptr;
        Node(int k, int v) : key(k), val(v) {}
    };
    int cap;
    unordered_map<int, Node*> mp;
    Node *head, *tail;

    void unlink(Node* n) { n->prev->next = n->next; n->next->prev = n->prev; }
    void pushFront(Node* n) {
        n->next = head->next; n->prev = head;
        head->next->prev = n; head->next = n;
    }
public:
    LRUCache(int capacity) : cap(capacity) {
        head = new Node(-1, -1);
        tail = new Node(-1, -1);
        head->next = tail;
        tail->prev = head;
    }
    int get(int key) {
        auto it = mp.find(key);
        if (it == mp.end()) return -1;
        Node* n = it->second;
        unlink(n); pushFront(n);
        return n->val;
    }
    void put(int key, int val) {
        if (auto it = mp.find(key); it != mp.end()) {
            Node* n = it->second;
            n->val = val;
            unlink(n); pushFront(n);
            return;
        }
        if ((int)mp.size() == cap) {
            Node* lru = tail->prev;
            unlink(lru);
            mp.erase(lru->key);
            delete lru;
        }
        Node* n = new Node(key, val);
        pushFront(n);
        mp[key] = n;
    }
};`,
  },
  {
    id: 'lfu-cache-design',
    title: 'LFU Cache (O(1) Least Frequently Used)',
    lcNumber: 460,
    leetcodeUrl: 'https://leetcode.com/problems/lfu-cache/',
    difficulty: 'Hard',
    pattern: 'Freq Buckets of std::list',
    logicSlug: 'doubly-ll-and-caches',
    summary: 'Bucket nodes by access frequency (each bucket is an O(1) Doubly Linked List) and track minFreq for O(1) eviction.',
    problemStatement:
      'Design a cache evicting the Least Frequently Used key (breaking frequency ties by Least Recently Used) in O(1) time.',
    exampleInput: 'cap=2: put(1,1), put(2,2), get(1), put(3,3) [evicts 2], get(2)',
    exampleOutput: '1, -1',
    hints: [
      'Use C++ std::list<int> per frequency bucket + unordered_map storing {val, freq, iterator}.',
      'On insert of a brand-new key, minFreq resets to 1; on promoting the last key in minFreq, minFreq++.',
    ],
    approaches: [
      {
        name: 'keyMap + freqListMap + minFreq',
        tag: 'Optimal',
        time: 'O(1) get / put',
        space: 'O(capacity)',
        explanation: 'std::list iterators stay valid during other insertions/erasures.',
      },
    ],
    keyTakeaway: 'Combining std::list with saved iterators gives clean, leak-free O(1) LRU and LFU caches in C++.',
    timeComplexity: 'O(1)',
    spaceComplexity: 'O(capacity)',
    codeCpp: `class LFUCache {
    struct Entry { int val, freq; list<int>::iterator it; };
    int cap, minFreq = 0;
    unordered_map<int, Entry> keys;
    unordered_map<int, list<int>> buckets;

    void touch(int key) {
        auto& e = keys[key];
        int f = e.freq;
        buckets[f].erase(e.it);
        if (buckets[f].empty()) {
            buckets.erase(f);
            if (minFreq == f) minFreq++;
        }
        e.freq = f + 1;
        buckets[f + 1].push_front(key);
        e.it = buckets[f + 1].begin();
    }
public:
    LFUCache(int capacity) : cap(capacity) {}
    int get(int key) {
        if (!keys.count(key)) return -1;
        touch(key);
        return keys[key].val;
    }
    void put(int key, int value) {
        if (cap == 0) return;
        if (keys.count(key)) { keys[key].val = value; touch(key); return; }
        if ((int)keys.size() == cap) {
            int evict = buckets[minFreq].back();
            buckets[minFreq].pop_back();
            if (buckets[minFreq].empty()) buckets.erase(minFreq);
            keys.erase(evict);
        }
        minFreq = 1;
        buckets[1].push_front(key);
        keys[key] = {value, 1, buckets[1].begin()};
    }
};`,
  },
];
