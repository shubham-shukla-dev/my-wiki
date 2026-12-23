import type { DsaTopic } from './types';

export const bstTopic: DsaTopic = {
  slug: 'binary-search-tree',
  name: 'Binary Search Tree',
  shortName: 'BST',
  phase: 3,
  phaseLabel: 'Phase 3 · Trees & Binary Search',
  days: '2 Days',
  targetProblems: 15,
  order: 11,
  summary:
    'Search, insert, 3-case delete, ceil/floor, global (lo, hi) validation, LCA in O(h), constructing balanced/preorder BSTs, kth smallest via inorder, predecessor/successor, fixing two swapped nodes, O(h) BST Iterator, Two Sum IV, and Largest BST subtree.',
  heroTagline: 'Inorder traversal of a valid BST is strictly sorted.',
  workedExample: {
    title: 'Why Checking Only Parent vs Child Fails BST Validation',
    analogy:
      'Every node in a BST inherits a strict "allowed number range" (lo, hi) from ALL ancestors above it — like a hallway getting narrower at each left or right turn.',
    input: 'Root = 5, left = 1, right = 4 (with children 3 and 6)',
    steps: [
      'Start at 5 with range (−∞, +∞) → valid!',
      'Go left to 1 with range (−∞, 5) → valid.',
      'Go right to 4 with range (5, +∞) → FAIL! 4 is not strictly greater than 5.',
    ],
    output: 'false (not a valid BST)',
    whyItClicks:
      'Passing (lo, hi) downward catches sneaky deep violations in one clean DFS.',
  },
  prerequisites: ['Binary Tree (DFS, inorder, recursion)'],
  coreIdeas: [
    'Every left subtree holds values < node; every right subtree holds values > node',
    'Operations run in O(h): O(log n) when balanced, O(n) when skewed',
    'Global (lo, hi) bounds validate BSTs and build from Preorder in O(n)',
    'Inorder traversal yields sorted order (Kth smallest, Recover BST)',
    'Controlled stack BST iterators run in O(h) space (Two Sum IV)',
    'Bottom-up (isBST, min, max, size) finds Largest BST in O(n)',
  ],
  conceptMap: {
    overview:
      'Exploit the left < root < right invariant to prune half the tree at every step, then turn sorted inorder into O(n) recovery, iterators, and bottom-up subtree checks.',
    nodes: [
      {
        id: 'bst-ops',
        step: 1,
        label: 'Search, Insert & Delete',
        layer: 'Foundation',
        role: 'Prune left/right in O(h), 3-case delete, ceil & floor queries.',
        tags: ['O(h)', '3 Cases'],
        logicSlug: 'bst-basics',
        x: 18,
        y: 22,
      },
      {
        id: 'bst-inv',
        step: 2,
        label: 'Bounds & Build',
        layer: 'Pattern',
        role: 'Validate BST with (lo, hi), LCA in O(h), Sorted Array / Preorder build.',
        tags: ['(lo, hi)', 'LCA'],
        logicSlug: 'bst-invariant',
        x: 52,
        y: 18,
      },
      {
        id: 'bst-in',
        step: 3,
        label: 'Inorder & Recovery',
        layer: 'Pattern',
        role: 'Kth smallest, predecessor/successor, and fixing two swapped nodes.',
        tags: ['Sorted', 'Swapped'],
        logicSlug: 'bst-inorder',
        x: 84,
        y: 22,
      },
      {
        id: 'bst-it',
        step: 4,
        label: 'BST Iterators',
        layer: 'Technique',
        role: 'Lazy forward & backward inorder stacks in O(h) space for Two Sum IV.',
        tags: ['Amort. O(1)', 'O(h)'],
        logicSlug: 'bst-iterators',
        x: 34,
        y: 74,
      },
      {
        id: 'bst-bu',
        step: 5,
        label: 'Largest BST Subtree',
        layer: 'Application',
        role: 'Return (min, max, size) post-order to find the biggest valid BST in O(n).',
        tags: ['Post-Order', 'Tuple'],
        logicSlug: 'bst-bottom-up',
        x: 72,
        y: 74,
      },
    ],
    edges: [
      { from: 'bst-ops', to: 'bst-inv', label: 'strict bounds' },
      { from: 'bst-inv', to: 'bst-in', label: 'sorted order' },
      { from: 'bst-in', to: 'bst-it', label: 'lazy stack' },
      { from: 'bst-inv', to: 'bst-bu', label: 'bottom-up check' },
    ],
  },
  logics: [
    {
      slug: 'bst-basics',
      title: 'Search, Insert, Delete & Ceil/Floor',
      subtitle: 'Follow One Root-to-Leaf Path in O(h)',
      summary:
        'Every lookup, insert, ceil, floor, and delete walks strictly DOWN one branch — deciding left or right in O(1) at each node.',
      intuition:
        'Think of a BST like binary search stored inside a tree! Each node immediately cuts away either everything smaller or everything larger.',
      whenToUse: [
        'Searching, inserting, or deleting a key in a BST',
        'Finding Ceil (smallest >= x) or Floor (largest <= x)',
      ],
      keyInvariants: [
        'Delete 2-child node: replace val with inorder successor (smallest in right subtree), then delete that duplicate from the right subtree!',
        'When tracking Ceil/Floor, save the candidate BEFORE stepping into the tighter side.',
      ],
      pitfalls: [
        'Forgetting to free deleted nodes or forgetting to return the updated child pointer in recursive delete.',
        'Assuming BST height is always log n (sorted inserts create a skewed O(n) chain!).',
      ],
      timeComplexity: 'O(h) (O(log n) avg / O(n) skewed)',
      spaceComplexity: 'O(1) iterative / O(h) recursive',
      templateTitle: 'Iterative Ceil & Floor in One Loop',
      templateCpp: `int findCeil(TreeNode* root, int x) {
    int ans = -1;
    while (root) {
        if (root->val == x) return x;
        if (root->val > x) { ans = root->val; root = root->left; } // candidate, try smaller
        else root = root->right;
    }
    return ans;
}`,
      flowOverview: 'Save candidate when moving toward a tighter bound.',
      flowSteps: [
        { step: 1, title: 'Compare With Key', state: 'val vs x', input: 'current node', output: 'go L or R', detail: 'Exact match finishes immediately.', complexity: 'O(1)', intensity: 40 },
        { step: 2, title: 'Record Valid Candidate', state: 'ans = val', input: 'val > x (ceil)', output: 'try closer', detail: 'Step left to see if an even smaller valid value exists.', complexity: 'O(h) total', intensity: 88 },
      ],
    },
    {
      slug: 'bst-invariant',
      title: 'Range Bounds (lo, hi), LCA & Building',
      subtitle: 'Enforce Global Ancestor Limits',
      summary:
        'Pass strict (lo, hi) bounds downward to validate BSTs AND build a BST straight from its Preorder array in O(n).',
      intuition:
        'In a BST, LCA is even simpler than in a Binary Tree: walk down until p and q split on opposite sides of root (or hit root itself)!',
      whenToUse: [
        'Validating a BST globally',
        'Lowest Common Ancestor in O(h) time and O(1) space',
        'Building a height-balanced BST from a sorted array or from Preorder',
      ],
      keyInvariants: [
        'Use LLONG_MIN and LLONG_MAX as initial bounds so INT_MIN / INT_MAX nodes pass safely!',
        'Building from Preorder passes upper bound `bound` downward: stop when i == n || pre[i] > bound.',
      ],
      pitfalls: [
        'Checking only direct children (left->val < root->val < right->val) misses deep violations!',
        'Using INT_MIN / INT_MAX instead of long long rejects valid trees containing extreme int values.',
      ],
      timeComplexity: 'O(n) validate & build / O(h) LCA',
      spaceComplexity: 'O(h) / O(1) iterative LCA',
      templateTitle: 'Build BST From Preorder in O(n)',
      templateCpp: `int idx = 0;
TreeNode* buildPre(const vector<int>& pre, long long bound) {
    if (idx == (int)pre.size() || pre[idx] > bound) return nullptr;
    TreeNode* node = new TreeNode(pre[idx++]);
    node->left = buildPre(pre, node->val);
    node->right = buildPre(pre, bound);
    return node;
}`,
      flowOverview: 'Propagate ancestor limits downward to validate or reconstruct in one pass.',
      flowSteps: [
        { step: 1, title: 'Check Bounds', state: 'lo < val < hi', input: 'node', output: 'valid/invalid', detail: 'Every node obeys ALL ancestors above it.', complexity: 'O(1)', intensity: 55 },
        { step: 2, title: 'Tighten Interval', state: '(lo, val) & (val, hi)', input: 'recurse', output: 'O(n) pass', detail: 'Left gets tighter ceiling; right gets tighter floor.', complexity: 'O(n)', intensity: 92 },
      ],
    },
    {
      slug: 'bst-inorder',
      title: 'Sorted Inorder, Kth Smallest & Recovery',
      subtitle: 'Turn BST Structure Into a Sorted Array Without Extra Memory',
      summary:
        'Walking Left → Root → Right visits every BST node in sorted order — unlocking Kth Smallest, Predecessor/Successor, and fixing two swapped nodes.',
      intuition:
        'If someone swaps exactly two values in a sorted array, how many drops (prev > cur) appear? One drop if the swapped pair is adjacent; two drops if they sit apart!',
      whenToUse: [
        'Kth Smallest / Largest element (reverse inorder for Kth Largest)',
        'Inorder Predecessor & Successor in O(h)',
        'Recover BST when exactly two nodes were swapped by mistake',
      ],
      keyInvariants: [
        'Track prev during inorder in Recover BST: first dip sets (first = prev, mid = cur); second dip sets (last = cur).',
        'Swap (first, last) if two dips occurred; else swap (first, mid)!',
      ],
      pitfalls: [
        'Assuming Recover BST always has two inversions (adjacent swapped nodes produce only ONE inversion!).',
        'Using O(n) vector when a single counter k-- or prev pointer handles it in O(h) space.',
      ],
      timeComplexity: 'O(n) / O(h + k)',
      spaceComplexity: 'O(h) (or O(1) Morris)',
      templateTitle: 'Recover Swapped BST (Inorder Tracking)',
      templateCpp: `TreeNode *first = nullptr, *mid = nullptr, *last = nullptr, *prevNode = nullptr;
void inorder(TreeNode* root) {
    if (!root) return;
    inorder(root->left);
    if (prevNode && prevNode->val > root->val) {
        if (!first) { first = prevNode; mid = root; }
        else last = root;
    }
    prevNode = root;
    inorder(root->right);
}
// After DFS: swap(first->val, (last ? last : mid)->val);`,
      flowOverview: 'Watch sorted inorder expose the exact swapped pair immediately.',
      flowSteps: [
        { step: 1, title: 'Track Previous', state: 'prev > cur', input: 'inorder step', output: 'violation', detail: 'Sorted order should strictly increase at every step.', complexity: 'O(1)', intensity: 50 },
        { step: 2, title: 'Handle 1 or 2 Dips', state: 'swap(first, last?last:mid)', input: 'after DFS', output: 'valid BST', detail: 'Works identically for adjacent and non-adjacent swaps.', complexity: 'O(n)', intensity: 92 },
      ],
    },
    {
      slug: 'bst-iterators',
      title: 'Lazy BST Iterators (O(h) Space)',
      subtitle: 'Pause & Resume Inorder On Demand',
      summary:
        'Push only the left spine onto a stack to yield the next smallest value in amortized O(1) time and O(h) space — pair a forward + reverse iterator to solve Two Sum IV cleanly!',
      intuition:
        'Instead of flattening the entire BST into an O(n) array, pause the inorder traversal inside a stack of height h so you can step forward or backward one element at a time.',
      whenToUse: [
        'Implementing BSTIterator (next() / hasNext())',
        'Two Sum IV in O(h) space instead of O(n) HashSet/array',
      ],
      keyInvariants: [
        'Every node is pushed onto the stack once and popped once → amortized O(1) per next().',
        'Stack never holds more than h nodes at any moment.',
      ],
      pitfalls: [
        'Forgetting to push the left spine of popped->right inside next().',
        'Not checking left < right in Two Sum IV allows pairing a node with itself!',
      ],
      timeComplexity: 'O(1) amortized next()',
      spaceComplexity: 'O(h)',
      templateTitle: 'Bi-Directional BST Iterator',
      templateCpp: `class BSTIter {
    stack<TreeNode*> st;
    bool reverse;
    void pushAll(TreeNode* node) {
        while (node) {
            st.push(node);
            node = reverse ? node->right : node->left;
        }
    }
public:
    BSTIter(TreeNode* root, bool rev = false) : reverse(rev) { pushAll(root); }
    int next() {
        TreeNode* n = st.top(); st.pop();
        pushAll(reverse ? n->left : n->right);
        return n->val;
    }
};`,
      flowOverview: 'Two paused stacks mimic sorted array two pointers using only O(h) memory.',
      flowSteps: [
        { step: 1, title: 'Seed Spines', state: 'O(h)', input: 'root', output: 'min & max ready', detail: 'Forward pushes left spine; reverse pushes right spine.', complexity: 'O(h)', intensity: 40 },
        { step: 2, title: 'Advance Inward', state: 'l + r vs k', input: 'next()', output: 'pair found', detail: 'Same exact logic as sorted array Two Sum!', complexity: 'O(n) total', intensity: 90 },
      ],
    },
    {
      slug: 'bst-bottom-up',
      title: 'Bottom-Up Subtree Summary (Largest BST)',
      subtitle: 'Return {minVal, maxVal, size} Post-Order',
      summary:
        'Check whether a node forms a valid BST from bottom up by verifying left.max < node->val < right.min in O(1) per node.',
      intuition:
        'A null child gets neutral bounds {INT_MAX, INT_MIN, 0} so any leaf always passes! A broken subtree returns poison bounds {INT_MIN, INT_MAX, max(L.size, R.size)} so no ancestor above it can falsely qualify as a BST.',
      whenToUse: [
        'Finding the Largest BST Subtree inside any arbitrary Binary Tree',
        'Maximum Sum BST in Binary Tree (LC #1373)',
      ],
      keyInvariants: [
        'Valid BST merge condition: node->val > left.max && node->val < right.min.',
        'Poison tuple {INT_MIN, INT_MAX, bestChildSize} automatically fails every ancestor test.',
      ],
      pitfalls: [
        'Swapping INT_MAX and INT_MIN on empty vs poison returns breaks the comparison!',
        'Calling isValidBST() top-down at every node wastes O(n²) time.',
      ],
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(h)',
      templateTitle: 'Post-Order Info Struct (Largest BST)',
      templateCpp: `struct Info { int mn, mx, sz; };

Info solve(TreeNode* node) {
    if (!node) return {INT_MAX, INT_MIN, 0}; // neutral (always valid)
    Info L = solve(node->left);
    Info R = solve(node->right);
    if (L.mx < node->val && node->val < R.mn) {
        return {min(node->val, L.mn), max(node->val, R.mx), 1 + L.sz + R.sz};
    }
    return {INT_MIN, INT_MAX, max(L.sz, R.sz)}; // poison (fails ancestors)
}`,
      flowOverview: 'Neutral base tuples pass leaves automatically; poison tuples block broken ancestors cleanly.',
      flowSteps: [
        { step: 1, title: 'Neutral Base', state: '{+∞, −∞, 0}', input: 'nullptr', output: 'always passes', detail: 'Every single leaf forms a valid BST of size 1.', complexity: 'O(1)', intensity: 40 },
        { step: 2, title: 'Check & Bubble', state: 'L.mx < val < R.mn', input: 'L, R info', output: 'size or poison', detail: 'Single O(n) pass finds the largest BST anywhere in the tree.', complexity: 'O(n)', intensity: 92 },
      ],
    },
  ],
  questions: [
    // ── 1. bst-basics ───────────────────────────────────────────
    {
      id: 'search-in-bst',
      title: 'Search a Node in BST',
      lcNumber: 700,
      gfgUrl: 'https://www.geeksforgeeks.org/problems/search-a-node-in-bst/1',
      leetcodeUrl: 'https://leetcode.com/problems/search-into-a-binary-search-tree/',
      difficulty: 'Easy',
      pattern: 'BST Path Walk',
      logicSlug: 'bst-basics',
      summary: 'Walk left if x < val, right if x > val, until found or nullptr in O(h) time and O(1) space.',
      problemStatement: 'Given the root of a BST and target value x, return whether x exists in the BST.',
      exampleInput: 'root = [4, 2, 7, 1, 3], x = 2',
      exampleOutput: 'true (node 2)',
      hints: ['Use an iterative while loop for O(1) extra space.'],
      approaches: [
        { name: 'Iterative BST Search', tag: 'Optimal', time: 'O(h)', space: 'O(1)', explanation: 'Prunes one entire subtree at every step.' },
      ],
      keyTakeaway: 'BST search takes zero extra stack space when written as a simple while loop.',
      timeComplexity: 'O(h)',
      spaceComplexity: 'O(1)',
      codeCpp: `TreeNode* searchBST(TreeNode* root, int val) {
    while (root && root->val != val) {
        root = (val < root->val) ? root->left : root->right;
    }
    return root;
}`,
    },
    {
      id: 'insert-in-bst',
      title: 'Insert a Node in a BST',
      lcNumber: 701,
      gfgUrl: 'https://www.geeksforgeeks.org/problems/insert-a-node-in-a-bst/1',
      leetcodeUrl: 'https://leetcode.com/problems/insert-into-a-binary-search-tree/',
      difficulty: 'Easy',
      pattern: 'Leaf Placement',
      logicSlug: 'bst-basics',
      summary: 'Every new key always attaches at the first empty left/right leaf slot matching BST ordering.',
      problemStatement: 'Insert key val into a BST (ignoring if duplicate) and return the root.',
      exampleInput: 'root = [4, 2, 7, 1, 3], val = 5',
      exampleOutput: '[4, 2, 7, 1, 3, 5]',
      hints: ['Recurse down until nullptr and return new TreeNode(val).'],
      approaches: [
        { name: 'Recursive Leaf Insert', tag: 'Optimal', time: 'O(h)', space: 'O(h)', explanation: 'Cleanly reconnects root on return.' },
      ],
      keyTakeaway: 'Standard BST insertion never reshuffles existing nodes — it always lands at a leaf.',
      timeComplexity: 'O(h)',
      spaceComplexity: 'O(h)',
      codeCpp: `TreeNode* insertIntoBST(TreeNode* root, int val) {
    if (!root) return new TreeNode(val);
    if (val < root->val) root->left = insertIntoBST(root->left, val);
    else if (val > root->val) root->right = insertIntoBST(root->right, val);
    return root;
}`,
    },
    {
      id: 'delete-in-bst',
      title: 'Delete a Node from BST (3 Cases)',
      lcNumber: 450,
      gfgUrl: 'https://www.geeksforgeeks.org/problems/delete-a-node-from-bst/1',
      leetcodeUrl: 'https://leetcode.com/problems/delete-node-in-a-bst/',
      difficulty: 'Medium',
      pattern: '3-Case Delete + Successor',
      logicSlug: 'bst-basics',
      summary: 'Leaf → return null; 1 child → return child; 2 children → copy inorder successor value and delete successor.',
      problemStatement: 'Delete the node with value key from a BST and return the updated root.',
      exampleInput: 'root = [5, 3, 6, 2, 4, null, 7], key = 3',
      exampleOutput: '[5, 4, 6, 2, null, null, 7]',
      hints: ['Inorder successor is the leftmost node of root->right.'],
      approaches: [
        { name: 'Recursive 3-Case Deletion', tag: 'Optimal', time: 'O(h)', space: 'O(h)', explanation: 'Preserves strict BST ordering across all 3 structural cases.' },
      ],
      keyTakeaway: 'Replacing a 2-child node with its inorder successor reduces Case 3 directly to Case 1 or 2.',
      timeComplexity: 'O(h)',
      spaceComplexity: 'O(h)',
      codeCpp: `TreeNode* deleteNode(TreeNode* root, int key) {
    if (!root) return nullptr;
    if (key < root->val) root->left = deleteNode(root->left, key);
    else if (key > root->val) root->right = deleteNode(root->right, key);
    else {
        if (!root->left) { TreeNode* r = root->right; delete root; return r; }
        if (!root->right) { TreeNode* l = root->left; delete root; return l; }
        TreeNode* succ = root->right;
        while (succ->left) succ = succ->left;
        root->val = succ->val;
        root->right = deleteNode(root->right, succ->val);
    }
    return root;
}`,
    },
    {
      id: 'ceil-in-bst',
      title: 'Ceil in BST',
      gfgUrl: 'https://www.geeksforgeeks.org/problems/implement-ceil-in-bst/1',
      difficulty: 'Medium',
      pattern: 'Candidate Tracking Walk',
      logicSlug: 'bst-basics',
      summary: 'Find the smallest value >= x by saving root->val whenever root->val > x and stepping left.',
      problemStatement: 'Given a BST and integer x, return the smallest node value >= x, or −1 if none exists.',
      exampleInput: 'root = [5, 1, 7, null, 2], x = 3',
      exampleOutput: '5',
      hints: ['Exact match returns x immediately; otherwise save candidate before moving left.'],
      approaches: [
        { name: 'Iterative Ceil Walk', tag: 'Optimal', time: 'O(h)', space: 'O(1)', explanation: 'Single path down the tree.' },
      ],
      keyTakeaway: 'Same exact logic as lower_bound in sorted arrays.',
      timeComplexity: 'O(h)',
      spaceComplexity: 'O(1)',
      codeCpp: `int findCeil(TreeNode* root, int x) {
    int ans = -1;
    while (root) {
        if (root->val == x) return x;
        if (root->val > x) { ans = root->val; root = root->left; }
        else root = root->right;
    }
    return ans;
}`,
    },
    {
      id: 'floor-in-bst',
      title: 'Floor in BST',
      gfgUrl: 'https://www.geeksforgeeks.org/problems/floor-in-bst/1',
      difficulty: 'Medium',
      pattern: 'Candidate Tracking Walk',
      logicSlug: 'bst-basics',
      summary: 'Find the greatest value <= x by saving root->val whenever root->val < x and stepping right.',
      problemStatement: 'Given a BST and integer x, return the greatest node value <= x, or −1 if none exists.',
      exampleInput: 'root = [2, null, 81, 42, 87], x = 85',
      exampleOutput: '81',
      hints: ['Mirror of Ceil: save candidate when val < x and move right to look for a larger valid value.'],
      approaches: [
        { name: 'Iterative Floor Walk', tag: 'Optimal', time: 'O(h)', space: 'O(1)', explanation: 'O(1) space single path.' },
      ],
      keyTakeaway: 'Save candidate only when moving toward a tighter valid bound.',
      timeComplexity: 'O(h)',
      spaceComplexity: 'O(1)',
      codeCpp: `int findFloor(TreeNode* root, int x) {
    int ans = -1;
    while (root) {
        if (root->val == x) return x;
        if (root->val < x) { ans = root->val; root = root->right; }
        else root = root->left;
    }
    return ans;
}`,
    },

    // ── 2. bst-invariant ────────────────────────────────────────
    {
      id: 'validate-bst',
      title: 'Validate Binary Search Tree',
      lcNumber: 98,
      gfgUrl: 'https://www.geeksforgeeks.org/problems/check-for-bst/1',
      leetcodeUrl: 'https://leetcode.com/problems/validate-binary-search-tree/',
      difficulty: 'Medium',
      pattern: 'BST Range Bounds',
      logicSlug: 'bst-invariant',
      summary: 'Ensure every node satisfies global ancestor min/max bounds (LLONG_MIN, LLONG_MAX).',
      problemStatement: 'Given the root of a binary tree, determine if it is a valid binary search tree (BST).',
      exampleInput: 'root = [5, 1, 4, null, null, 3, 6]',
      exampleOutput: 'false',
      hints: ['Going left updates hi = node->val; going right updates lo = node->val.'],
      approaches: [
        { name: 'Bound Propagation DFS', tag: 'Optimal', time: 'O(n)', space: 'O(h)', explanation: 'Enforces strict global ordering at every node.' },
      ],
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
    {
      id: 'lca-in-bst',
      title: 'Lowest Common Ancestor in a BST',
      lcNumber: 235,
      gfgUrl: 'https://www.geeksforgeeks.org/problems/lowest-common-ancestor-in-a-bst/1',
      leetcodeUrl: 'https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/',
      difficulty: 'Medium',
      pattern: 'Split-Point Walk',
      logicSlug: 'bst-invariant',
      summary: 'Walk left if both p, q < root; walk right if both > root; the first split point is the LCA.',
      problemStatement: 'Given a BST and two nodes p and q, return their lowest common ancestor in O(h) time.',
      exampleInput: 'root = [6,2,8,0,4,7,9], p = 2, q = 8',
      exampleOutput: '6',
      hints: ['Use an iterative while loop for strict O(1) space!'],
      approaches: [
        { name: 'Iterative BST Split', tag: 'Optimal', time: 'O(h)', space: 'O(1)', explanation: 'Faster than generic Binary Tree LCA (O(n)).' },
      ],
      keyTakeaway: 'The first node whose value lies between p and q (inclusive) is the unique LCA.',
      timeComplexity: 'O(h)',
      spaceComplexity: 'O(1)',
      codeCpp: `TreeNode* lowestCommonAncestor(TreeNode* root, TreeNode* p, TreeNode* q) {
    while (root) {
        if (p->val < root->val && q->val < root->val) root = root->left;
        else if (p->val > root->val && q->val > root->val) root = root->right;
        else return root;
    }
    return nullptr;
}`,
    },
    {
      id: 'sorted-array-to-bst',
      title: 'Convert Sorted Array to Height-Balanced BST',
      lcNumber: 108,
      gfgUrl: 'https://www.geeksforgeeks.org/problems/array-to-bst4431/1',
      leetcodeUrl: 'https://leetcode.com/problems/convert-sorted-array-to-binary-search-tree/',
      difficulty: 'Easy',
      pattern: 'Midpoint Divide & Conquer',
      logicSlug: 'bst-invariant',
      summary: 'Pick the middle index as root and recurse on the left and right halves to guarantee O(log n) height.',
      problemStatement: 'Given a strictly sorted integer array, build a height-balanced BST.',
      exampleInput: 'nums = [-10, -3, 0, 5, 9]',
      exampleOutput: '[0, -3, 9, -10, null, 5]',
      hints: ['Always pick mid = l + (r - l) / 2 so left and right subtree sizes differ by at most 1.'],
      approaches: [
        { name: 'Midpoint Recursion', tag: 'Optimal', time: 'O(n)', space: 'O(log n)', explanation: 'Produces minimum possible height automatically.' },
      ],
      keyTakeaway: 'Picking the median keeps BST height tightly bounded at ⌊log₂ n⌋.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(log n)',
      codeCpp: `TreeNode* build(const vector<int>& a, int l, int r) {
    if (l > r) return nullptr;
    int m = l + (r - l) / 2;
    TreeNode* node = new TreeNode(a[m]);
    node->left = build(a, l, m - 1);
    node->right = build(a, m + 1, r);
    return node;
}

TreeNode* sortedArrayToBST(vector<int>& nums) {
    return build(nums, 0, (int)nums.size() - 1);
}`,
    },
    {
      id: 'bst-from-preorder',
      title: 'Construct BST from Preorder Traversal',
      lcNumber: 1008,
      leetcodeUrl: 'https://leetcode.com/problems/construct-binary-search-tree-from-preorder-traversal/',
      difficulty: 'Medium',
      pattern: 'Upper-Bound Cursor',
      logicSlug: 'bst-invariant',
      summary: 'Advance one global preorder index while enforcing an upper bound passed downward for O(n) construction.',
      problemStatement: 'Given the preorder traversal of a BST with distinct values, reconstruct the BST in O(n) time.',
      exampleInput: 'preorder = [8, 5, 1, 7, 10, 12]',
      exampleOutput: '[8, 5, 10, 1, 7, null, 12]',
      hints: ['Left child gets upper bound node->val; right child inherits parent\'s bound.'],
      approaches: [
        { name: 'Upper-Bound Single Pass', tag: 'Optimal', time: 'O(n)', space: 'O(h)', explanation: 'Every preorder element is checked and placed once.' },
      ],
      keyTakeaway: 'Preorder alone uniquely builds a BST (unlike a general Binary Tree) thanks to ordering!',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(h)',
      codeCpp: `TreeNode* bstFromPreorder(vector<int>& preorder) {
    int i = 0;
    auto build = [&](auto&& self, long long bound) -> TreeNode* {
        if (i == (int)preorder.size() || preorder[i] > bound) return nullptr;
        TreeNode* root = new TreeNode(preorder[i++]);
        root->left = self(self, root->val);
        root->right = self(self, bound);
        return root;
    };
    return build(build, LLONG_MAX);
}`,
    },

    // ── 3. bst-inorder ──────────────────────────────────────────
    {
      id: 'kth-smallest-bst',
      title: 'Kth Smallest Element in a BST',
      lcNumber: 230,
      gfgUrl: 'https://www.geeksforgeeks.org/problems/find-k-th-smallest-element-in-bst/1',
      leetcodeUrl: 'https://leetcode.com/problems/kth-smallest-element-in-a-bst/',
      difficulty: 'Medium',
      pattern: 'Inorder Early Stop',
      logicSlug: 'bst-inorder',
      summary: 'Run iterative inorder traversal and stop the moment the k-th node is popped.',
      problemStatement: 'Given the root of a BST and integer k (1-indexed), return the k-th smallest value.',
      exampleInput: 'root = [3, 1, 4, null, 2], k = 1',
      exampleOutput: '1',
      hints: ['Stop early as soon as --k == 0 — takes O(h + k) time!'],
      approaches: [
        { name: 'Iterative Inorder Stop', tag: 'Optimal', time: 'O(h + k)', space: 'O(h)', explanation: 'Visits only the nodes needed up to rank k.' },
      ],
      keyTakeaway: 'Flip left/right to get Kth Largest in BST without changing anything else.',
      timeComplexity: 'O(h + k)',
      spaceComplexity: 'O(h)',
      codeCpp: `int kthSmallest(TreeNode* root, int k) {
    stack<TreeNode*> st;
    TreeNode* cur = root;
    while (cur || !st.empty()) {
        while (cur) { st.push(cur); cur = cur->left; }
        cur = st.top(); st.pop();
        if (--k == 0) return cur->val;
        cur = cur->right;
    }
    return -1;
}`,
    },
    {
      id: 'bst-pred-succ',
      title: 'Inorder Predecessor and Successor in BST',
      gfgUrl: 'https://www.geeksforgeeks.org/problems/predecessor-and-successor/1',
      difficulty: 'Medium',
      pattern: 'Dual Path Walk',
      logicSlug: 'bst-inorder',
      summary: 'Find predecessor (largest < key) and successor (smallest > key) in O(h) time and O(1) space.',
      problemStatement: 'Given a BST and key, find both its inorder predecessor and inorder successor (even if key is not in the tree).',
      exampleInput: 'root = [8, 1, 9, null, 4, null, 10], key = 8',
      exampleOutput: 'pred = 4, succ = 9',
      hints: ['Run two clean iterative walks: strict < key for pred, strict > key for succ.'],
      approaches: [
        { name: 'Two O(h) Iterative Walks', tag: 'Optimal', time: 'O(h)', space: 'O(1)', explanation: 'Handles missing keys effortlessly.' },
      ],
      keyTakeaway: 'Unlike Floor/Ceil (<= / >=), Predecessor/Successor use strict < and >.',
      timeComplexity: 'O(h)',
      spaceComplexity: 'O(1)',
      codeCpp: `pair<TreeNode*, TreeNode*> findPreSuc(TreeNode* root, int key) {
    TreeNode *pre = nullptr, *suc = nullptr;
    for (TreeNode* c = root; c; ) {
        if (c->val < key) { pre = c; c = c->right; }
        else c = c->left;
    }
    for (TreeNode* c = root; c; ) {
        if (c->val > key) { suc = c; c = c->left; }
        else c = c->right;
    }
    return {pre, suc};
}`,
    },
    {
      id: 'recover-swapped-bst',
      title: 'Recover BST (Fix Two Swapped Nodes)',
      lcNumber: 99,
      gfgUrl: 'https://www.geeksforgeeks.org/problems/fixed-two-nodes-of-a-bst/1',
      leetcodeUrl: 'https://leetcode.com/problems/recover-binary-search-tree/',
      difficulty: 'Medium',
      pattern: 'Inorder Violation Tracking',
      logicSlug: 'bst-inorder',
      summary: 'Scan inorder to catch 1 inversion (adjacent swap) or 2 inversions (distant swap), then swap node values back.',
      problemStatement: 'Two nodes of a BST were swapped by mistake. Restore the BST without changing its tree structure.',
      exampleInput: 'root = [1, 3, null, null, 2]',
      exampleOutput: '[3, 1, null, null, 2]',
      hints: ['First dip: first = prev, mid = cur. Second dip: last = cur. Swap first with (last ? last : mid).'],
      approaches: [
        { name: 'Inorder Pointer Fix', tag: 'Optimal', time: 'O(n)', space: 'O(h)', explanation: 'Pair with Morris Traversal for strict O(1) space.' },
      ],
      keyTakeaway: 'Swapping just the two values restores the entire BST without touching a single link.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(h)',
      codeCpp: `void recoverTree(TreeNode* root) {
    TreeNode *first = nullptr, *mid = nullptr, *last = nullptr, *prev = nullptr;
    auto dfs = [&](auto&& self, TreeNode* n) -> void {
        if (!n) return;
        self(self, n->left);
        if (prev && prev->val > n->val) {
            if (!first) { first = prev; mid = n; }
            else last = n;
        }
        prev = n;
        self(self, n->right);
    };
    dfs(dfs, root);
    if (first) swap(first->val, (last ? last : mid)->val);
}`,
    },

    // ── 4. bst-iterators ────────────────────────────────────────
    {
      id: 'bst-iterator-design',
      title: 'Binary Search Tree Iterator',
      lcNumber: 173,
      leetcodeUrl: 'https://leetcode.com/problems/binary-search-tree-iterator/',
      difficulty: 'Medium',
      pattern: 'Controlled Inorder Stack',
      logicSlug: 'bst-iterators',
      summary: 'Push only the left spine onto a stack so next() runs in amortized O(1) with O(h) memory.',
      problemStatement: 'Implement BSTIterator with next() and hasNext() returning BST values in ascending order in O(h) memory.',
      exampleInput: 'root = [7, 3, 15, null, null, 9, 20]',
      exampleOutput: 'next() → 3, 7, 9, 15, 20',
      hints: ['When popping node n, push the left spine of n->right.'],
      approaches: [
        { name: 'Controlled Stack Iterator', tag: 'Optimal', time: 'O(1) amortized next()', space: 'O(h)', explanation: 'Never stores all n values upfront.' },
      ],
      keyTakeaway: 'Controlled recursion lets you pause ANY tree traversal mid-flight.',
      timeComplexity: 'O(1) amortized',
      spaceComplexity: 'O(h)',
      codeCpp: `class BSTIterator {
    stack<TreeNode*> st;
    void pushLeft(TreeNode* n) {
        while (n) { st.push(n); n = n->left; }
    }
public:
    BSTIterator(TreeNode* root) { pushLeft(root); }
    int next() {
        TreeNode* n = st.top(); st.pop();
        pushLeft(n->right);
        return n->val;
    }
    bool hasNext() { return !st.empty(); }
};`,
    },
    {
      id: 'two-sum-iv-bst',
      title: 'Two Sum IV — Input Is a BST',
      lcNumber: 653,
      leetcodeUrl: 'https://leetcode.com/problems/two-sum-iv-input-is-a-bst/',
      difficulty: 'Easy',
      pattern: 'Dual BST Iterators',
      logicSlug: 'bst-iterators',
      summary: 'Walk a forward inorder iterator and a reverse inorder iterator inward using O(h) space!',
      problemStatement: 'Return true if there exist two distinct nodes in the BST whose values sum to k.',
      exampleInput: 'root = [5, 3, 6, 2, 4, null, 7], k = 9',
      exampleOutput: 'true (2 + 7 or 3 + 6)',
      hints: ['Stop while (lo < hi) so the same node is never added to itself.'],
      approaches: [
        { name: 'HashSet DFS', tag: 'Better', time: 'O(n)', space: 'O(n)', explanation: 'Works on any binary tree.' },
        { name: 'Two BST Iterators', tag: 'Optimal', time: 'O(n)', space: 'O(h)', explanation: 'Exploits BST ordering for O(h) memory.' },
      ],
      keyTakeaway: 'Combining a forward and backward iterator brings Two Pointers straight onto a BST.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(h)',
      codeCpp: `bool findTarget(TreeNode* root, int k) {
    auto makeIter = [](TreeNode* r, bool rev) {
        stack<TreeNode*> st;
        auto push = [rev](stack<TreeNode*>& s, TreeNode* n) {
            while (n) { s.push(n); n = rev ? n->right : n->left; }
        };
        push(st, r);
        return [st, rev, push]() mutable {
            TreeNode* n = st.top(); st.pop();
            push(st, rev ? n->left : n->right);
            return n->val;
        };
    };
    if (!root) return false;
    auto nextL = makeIter(root, false);
    auto nextR = makeIter(root, true);
    int l = nextL(), r = nextR();
    while (l < r) {
        int s = l + r;
        if (s == k) return true;
        if (s < k) l = nextL();
        else r = nextR();
    }
    return false;
}`,
    },

    // ── 5. bst-bottom-up ────────────────────────────────────────
    {
      id: 'largest-bst-subtree',
      title: 'Largest BST Subtree in a Binary Tree',
      gfgUrl: 'https://www.geeksforgeeks.org/problems/largest-bst/1',
      difficulty: 'Hard',
      pattern: 'Bottom-Up Tuple Summary',
      logicSlug: 'bst-bottom-up',
      summary: 'Return {minVal, maxVal, bestSize} post-order; merge iff L.max < val < R.min, else return poison bounds.',
      problemStatement: 'Given any binary tree, return the node count of the largest subtree that is a valid BST.',
      exampleInput: 'root = [5, 2, 4, 1, 3]',
      exampleOutput: '3 (subtree rooted at 2: [1, 2, 3])',
      hints: ['Neutral nullptr returns {INT_MAX, INT_MIN, 0}; invalid subtree returns {INT_MIN, INT_MAX, max(L.sz, R.sz)}.'],
      approaches: [
        { name: 'Check BST at Every Node', tag: 'Brute', time: 'O(n²)', space: 'O(h)', explanation: 'Redundantly re-checks subtrees.' },
        { name: 'Single-Pass Bottom-Up Info', tag: 'Optimal', time: 'O(n)', space: 'O(h)', explanation: 'Validates and counts size in one traversal.' },
      ],
      keyTakeaway: 'Poison bounds cleanly prevent any ancestor of a broken subtree from passing as a BST.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(h)',
      codeCpp: `int largestBst(TreeNode* root) {
    struct Info { int mn, mx, sz; };
    auto dfs = [&](auto&& self, TreeNode* n) -> Info {
        if (!n) return {INT_MAX, INT_MIN, 0};
        Info L = self(self, n->left);
        Info R = self(self, n->right);
        if (L.mx < n->val && n->val < R.mn) {
            return {min(n->val, L.mn), max(n->val, R.mx), 1 + L.sz + R.sz};
        }
        return {INT_MIN, INT_MAX, max(L.sz, R.sz)};
    };
    return dfs(dfs, root).sz;
}`,
    },
  ],
};
