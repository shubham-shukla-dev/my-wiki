import type { DsaTopic, DsaQuestion } from './types';
import { binaryTreeExtraQuestions } from './binaryTreeExtraQuestions';

const coreBinaryTreeQuestions: DsaQuestion[] = [
  // ── 1. bt-traversals ──────────────────────────────────────────
  {
    id: 'bt-inorder-traversal',
    title: 'Inorder Traversal (Left → Root → Right)',
    lcNumber: 94,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/inorder-traversal/1',
    leetcodeUrl: 'https://leetcode.com/problems/binary-tree-inorder-traversal/',
    difficulty: 'Easy',
    pattern: 'DFS / Morris Inorder',
    logicSlug: 'bt-traversals',
    summary: 'Visit left subtree, record node, then visit right subtree (iterative stack or O(1)-space Morris).',
    problemStatement: 'Return the inorder traversal of a binary tree\'s node values.',
    exampleInput: 'root = [1, null, 2, 3]',
    exampleOutput: '[1, 3, 2]',
    hints: ['Iterative: push left spine until nullptr, pop, emit, step right.'],
    approaches: [
      { name: 'Recursive / Iterative Stack', tag: 'Better', time: 'O(n)', space: 'O(h)', explanation: 'Simple and standard.' },
      { name: 'Morris Inorder', tag: 'Optimal', time: 'O(n)', space: 'O(1)', explanation: 'Threads rightmost node of left subtree back to cur temporarily.' },
    ],
    keyTakeaway: 'Inorder traversal yields sorted output on every Binary Search Tree.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1) Morris / O(h) stack',
    codeCpp: `vector<int> inorderTraversal(TreeNode* root) {
    vector<int> res;
    stack<TreeNode*> st;
    TreeNode* cur = root;
    while (cur || !st.empty()) {
        while (cur) { st.push(cur); cur = cur->left; }
        cur = st.top(); st.pop();
        res.push_back(cur->val);
        cur = cur->right;
    }
    return res;
}`,
  },
  {
    id: 'bt-preorder-traversal',
    title: 'Preorder Traversal (Root → Left → Right)',
    gfgUrl: 'https://www.geeksforgeeks.org/problems/preorder-traversal/1',
    difficulty: 'Easy',
    pattern: 'Iterative Stack DFS',
    logicSlug: 'bt-traversals',
    summary: 'Record node first, then push right child before left child so left is popped and visited first.',
    problemStatement: 'Return the preorder traversal of a binary tree.',
    exampleInput: 'root = [1, 2, 3]',
    exampleOutput: '[1, 2, 3]',
    hints: ['Stack is LIFO — push node->right FIRST so node->left sits on top!'],
    approaches: [
      { name: 'Iterative Stack', tag: 'Optimal', time: 'O(n)', space: 'O(h)', explanation: 'Avoids recursion overhead on skewed trees.' },
    ],
    keyTakeaway: 'Preorder starts with the root — ideal for serialization and copying trees.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(h)',
    codeCpp: `vector<int> preorderTraversal(TreeNode* root) {
    if (!root) return {};
    vector<int> res;
    stack<TreeNode*> st;
    st.push(root);
    while (!st.empty()) {
        TreeNode* cur = st.top(); st.pop();
        res.push_back(cur->val);
        if (cur->right) st.push(cur->right);
        if (cur->left) st.push(cur->left);
    }
    return res;
}`,
  },
  {
    id: 'bt-postorder-traversal',
    title: 'Postorder Traversal (Left → Right → Root)',
    gfgUrl: 'https://www.geeksforgeeks.org/problems/postorder-traversal/1',
    difficulty: 'Easy',
    pattern: 'Modified Preorder Reverse',
    logicSlug: 'bt-traversals',
    summary: 'Run Root → Right → Left with one stack and reverse the result (or recurse bottom-up).',
    problemStatement: 'Return the postorder traversal of a binary tree.',
    exampleInput: 'root = [1, 2, 3]',
    exampleOutput: '[2, 3, 1]',
    hints: ['Reversing (Root, Right, Left) produces (Left, Right, Root)!'],
    approaches: [
      { name: 'Recursive / Reverse Modified Preorder', tag: 'Optimal', time: 'O(n)', space: 'O(h)', explanation: 'Cleanest iterative postorder trick.' },
    ],
    keyTakeaway: 'Postorder visits children before their parent — powering height, diameter, delete, and LCA.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(h)',
    codeCpp: `vector<int> postorderTraversal(TreeNode* root) {
    if (!root) return {};
    vector<int> res;
    stack<TreeNode*> st;
    st.push(root);
    while (!st.empty()) {
        TreeNode* cur = st.top(); st.pop();
        res.push_back(cur->val);
        if (cur->left) st.push(cur->left);
        if (cur->right) st.push(cur->right);
    }
    reverse(res.begin(), res.end());
    return res;
}`,
  },
  {
    id: 'bt-level-order',
    title: 'Level Order Traversal (BFS)',
    lcNumber: 102,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/level-order-traversal/1',
    leetcodeUrl: 'https://leetcode.com/problems/binary-tree-level-order-traversal/',
    difficulty: 'Medium',
    pattern: 'Level-by-Level Queue BFS',
    logicSlug: 'bt-traversals',
    summary: 'Snapshot sz = q.size() before looping each level so nodes group cleanly row by row.',
    problemStatement: 'Return the level-by-level traversal of a binary tree from top to bottom, left to right.',
    exampleInput: 'root = [3, 9, 20, null, null, 15, 7]',
    exampleOutput: '[[3], [9, 20], [15, 7]]',
    hints: ['Never check q.size() directly in the inner loop condition — save it into sz first!'],
    approaches: [
      { name: 'Queue BFS', tag: 'Optimal', time: 'O(n)', space: 'O(w)', explanation: 'Visits every node exactly once grouped by depth.' },
    ],
    keyTakeaway: 'Saving int sz = q.size() per level separates every row cleanly.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(w)',
    codeCpp: `vector<vector<int>> levelOrder(TreeNode* root) {
    if (!root) return {};
    vector<vector<int>> res;
    queue<TreeNode*> q;
    q.push(root);
    while (!q.empty()) {
        int sz = q.size();
        vector<int> level;
        level.reserve(sz);
        while (sz--) {
            TreeNode* node = q.front(); q.pop();
            level.push_back(node->val);
            if (node->left) q.push(node->left);
            if (node->right) q.push(node->right);
        }
        res.push_back(move(level));
    }
    return res;
}`,
  },
  {
    id: 'bt-zigzag-traversal',
    title: 'Zigzag Level Order Traversal',
    lcNumber: 103,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/zigzag-tree-traversal/1',
    leetcodeUrl: 'https://leetcode.com/problems/binary-tree-zigzag-level-order-traversal/',
    difficulty: 'Medium',
    pattern: 'BFS + Alternating Write Index',
    logicSlug: 'bt-traversals',
    summary: 'Run standard level-order BFS and write directly to index i (L→R) or (sz − 1 − i) (R→L).',
    problemStatement: 'Traverse a binary tree level by level, alternating left-to-right and right-to-left.',
    exampleInput: 'root = [3, 9, 20, null, null, 15, 7]',
    exampleOutput: '[[3], [20, 9], [15, 7]]',
    hints: ['Writing directly into pre-sized level[idx] avoids reversing even rows.'],
    approaches: [
      { name: 'BFS + Flip Flag', tag: 'Optimal', time: 'O(n)', space: 'O(w)', explanation: 'Toggle leftToRight after each level.' },
    ],
    keyTakeaway: 'Never change child push order in BFS — just place values at index i or (sz - 1 - i)!',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(w)',
    codeCpp: `vector<vector<int>> zigzagLevelOrder(TreeNode* root) {
    if (!root) return {};
    vector<vector<int>> res;
    queue<TreeNode*> q;
    q.push(root);
    bool leftToRight = true;
    while (!q.empty()) {
        int sz = q.size();
        vector<int> row(sz);
        for (int i = 0; i < sz; i++) {
            TreeNode* node = q.front(); q.pop();
            int idx = leftToRight ? i : (sz - 1 - i);
            row[idx] = node->val;
            if (node->left) q.push(node->left);
            if (node->right) q.push(node->right);
        }
        leftToRight = !leftToRight;
        res.push_back(move(row));
    }
    return res;
}`,
  },

  // ── 2. lca-and-diameter ───────────────────────────────────────
  {
    id: 'bt-height',
    title: 'Height / Max Depth of Binary Tree',
    gfgUrl: 'https://www.geeksforgeeks.org/problems/height-of-binary-tree/1',
    difficulty: 'Easy',
    pattern: 'Bottom-Up DFS',
    logicSlug: 'lca-and-diameter',
    summary: 'Height of a node equals 1 + max(height(left), height(right)); base case nullptr returns 0.',
    problemStatement: 'Return the height (max nodes or edges depending on platform convention) of a binary tree.',
    exampleInput: 'root = [3, 9, 20, null, null, 15, 7]',
    exampleOutput: '3 nodes (2 edges)',
    hints: ['Check whether the problem defines empty tree as 0 (nodes) or −1 (edges).'],
    approaches: [
      { name: 'Post-Order Recursion', tag: 'Optimal', time: 'O(n)', space: 'O(h)', explanation: 'Visits each node once.' },
    ],
    keyTakeaway: 'This 3-line height helper powers Balanced Tree, Diameter, and AVL checks.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(h)',
    codeCpp: `int maxDepth(TreeNode* root) {
    if (!root) return 0;
    return 1 + max(maxDepth(root->left), maxDepth(root->right));
}`,
  },
  {
    id: 'bt-balanced-check',
    title: 'Check for Balanced Binary Tree',
    gfgUrl: 'https://www.geeksforgeeks.org/problems/check-for-balanced-tree/1',
    difficulty: 'Easy',
    pattern: 'Early-Exit Sentinel DFS',
    logicSlug: 'lca-and-diameter',
    summary: 'Return −1 immediately if any subtree violates |lh − rh| > 1 so checking balance takes O(n), never O(n²).',
    problemStatement: 'A binary tree is height-balanced if left and right subtree heights differ by at most 1 at EVERY node.',
    exampleInput: 'root = [3, 9, 20, null, null, 15, 7]',
    exampleOutput: 'true',
    hints: ['Recomputing height from scratch at each node costs O(n²); bubble up −1 instead!'],
    approaches: [
      { name: 'Sentinel -1 Post-Order', tag: 'Optimal', time: 'O(n)', space: 'O(h)', explanation: 'One single pass computes height and checks balance together.' },
    ],
    keyTakeaway: 'Returning −1 as a failure sentinel avoids wasting a second pass over subtrees.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(h)',
    codeCpp: `int checkHeight(TreeNode* root) {
    if (!root) return 0;
    int lh = checkHeight(root->left);
    if (lh == -1) return -1;
    int rh = checkHeight(root->right);
    if (rh == -1) return -1;
    if (abs(lh - rh) > 1) return -1;
    return 1 + max(lh, rh);
}

bool isBalanced(TreeNode* root) {
    return checkHeight(root) != -1;
}`,
  },
  {
    id: 'bt-diameter',
    title: 'Diameter of Binary Tree',
    lcNumber: 543,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/diameter-of-binary-tree/1',
    leetcodeUrl: 'https://leetcode.com/problems/diameter-of-binary-tree/',
    difficulty: 'Easy',
    pattern: 'Return Height + Update Best',
    logicSlug: 'lca-and-diameter',
    summary: 'At every node update best = max(best, lh + rh), while returning only 1 + max(lh, rh) to its parent.',
    problemStatement: 'Find the length of the longest path between any two nodes in a binary tree (measured in edges).',
    exampleInput: 'root = [1, 2, 3, 4, 5]',
    exampleOutput: '3 (path 4 → 2 → 1 → 3)',
    hints: ['The longest path might NOT pass through the root!'],
    approaches: [
      { name: 'Single-Pass Height + Global Max', tag: 'Optimal', time: 'O(n)', space: 'O(h)', explanation: 'Avoids calling height separately inside every node (O(n²)).' },
    ],
    keyTakeaway: 'Separate what goes UP to parent (single branch height) from the global answer (both branches lh + rh).',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(h)',
    codeCpp: `int diameterOfBinaryTree(TreeNode* root) {
    int best = 0;
    auto dfs = [&](auto&& self, TreeNode* node) -> int {
        if (!node) return 0;
        int lh = self(self, node->left);
        int rh = self(self, node->right);
        best = max(best, lh + rh);
        return 1 + max(lh, rh);
    };
    dfs(dfs, root);
    return best;
}`,
  },
  {
    id: 'bt-max-path-sum',
    title: 'Binary Tree Maximum Path Sum',
    lcNumber: 124,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/maximum-path-sum-from-any-node/1',
    leetcodeUrl: 'https://leetcode.com/problems/binary-tree-maximum-path-sum/',
    difficulty: 'Hard',
    pattern: 'Return Best Gain + Update Arch',
    logicSlug: 'lca-and-diameter',
    summary: 'Clamp negative child gains to 0, update best = max(best, val + L + R), and return val + max(L, R).',
    problemStatement: 'Return the maximum sum of any non-empty path between two nodes in a binary tree (values can be negative).',
    exampleInput: 'root = [-10, 9, 20, null, null, 15, 7]',
    exampleOutput: '42 (15 → 20 → 7)',
    hints: [
      'Initialize best = INT_MIN so an all-negative tree still returns its least negative node!',
      'Drop negative child contributions using max(0, dfs(child)).',
    ],
    approaches: [
      { name: 'Single-Pass Post-Order', tag: 'Optimal', time: 'O(n)', space: 'O(h)', explanation: 'Exact same return-vs-update template as Diameter!' },
    ],
    keyTakeaway: 'A path turning through root (L + val + R) can only update the global answer — never be extended by parent.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(h)',
    codeCpp: `int maxPathSum(TreeNode* root) {
    int best = INT_MIN;
    auto dfs = [&](auto&& self, TreeNode* node) -> int {
        if (!node) return 0;
        int L = max(0, self(self, node->left));
        int R = max(0, self(self, node->right));
        best = max(best, node->val + L + R);
        return node->val + max(L, R);
    };
    dfs(dfs, root);
    return best;
}`,
  },
  {
    id: 'lowest-common-ancestor-bt',
    title: 'Lowest Common Ancestor of a Binary Tree',
    lcNumber: 236,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/lowest-common-ancestor-in-a-binary-tree/1',
    leetcodeUrl: 'https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/',
    difficulty: 'Medium',
    pattern: 'Post-Order LCA',
    logicSlug: 'lca-and-diameter',
    summary: 'Return root if null, p, or q; if both left and right return non-null, root is the split point (LCA).',
    problemStatement: 'Given a binary tree and two nodes p and q, find their lowest common ancestor (LCA).',
    exampleInput: 'root = [3,5,1,6,2,0,8], p = 5, q = 1',
    exampleOutput: '3',
    hints: ['Early returning p automatically handles the case where p is an ancestor of q.'],
    approaches: [
      { name: 'Post-Order DFS', tag: 'Optimal', time: 'O(n)', space: 'O(h)', explanation: 'Single clean traversal returning matched nodes upward.' },
    ],
    keyTakeaway: 'If L && R are both non-null, current node is the unique LCA.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(h)',
    codeCpp: `TreeNode* lowestCommonAncestor(TreeNode* root, TreeNode* p, TreeNode* q) {
    if (!root || root == p || root == q) return root;
    TreeNode* L = lowestCommonAncestor(root->left, p, q);
    TreeNode* R = lowestCommonAncestor(root->right, p, q);
    if (L && R) return root;
    return L ? L : R;
}`,
  },
  {
    id: 'bt-symmetric-tree',
    title: 'Symmetric Tree (Mirror Check)',
    gfgUrl: 'https://www.geeksforgeeks.org/problems/symmetric-tree/1',
    difficulty: 'Easy',
    pattern: 'Paired Mirror DFS',
    logicSlug: 'lca-and-diameter',
    summary: 'Check mirror(a->left, b->right) && mirror(a->right, b->left) recursively.',
    problemStatement: 'Check whether a binary tree is a mirror image of itself around its root.',
    exampleInput: 'root = [1, 2, 2, 3, 4, 4, 3]',
    exampleOutput: 'true',
    hints: ['Compare outer pair (a->left, b->right) and inner pair (a->right, b->left).'],
    approaches: [
      { name: 'Dual-Pointer Mirror Recursion', tag: 'Optimal', time: 'O(n)', space: 'O(h)', explanation: 'Clean 5-line check.' },
    ],
    keyTakeaway: 'Mirror comparisons cross left with right instead of left with left.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(h)',
    codeCpp: `bool isMirror(TreeNode* a, TreeNode* b) {
    if (!a && !b) return true;
    if (!a || !b || a->val != b->val) return false;
    return isMirror(a->left, b->right) && isMirror(a->right, b->left);
}

bool isSymmetric(TreeNode* root) {
    return !root || isMirror(root->left, root->right);
}`,
  },
];

export const binaryTreeTopic: DsaTopic = {
  slug: 'binary-tree',
  name: 'Binary Tree',
  shortName: 'Binary Tree',
  phase: 3,
  phaseLabel: 'Phase 3 · Trees & Binary Search',
  days: '4 Days',
  targetProblems: 22,
  order: 10,
  summary:
    'Recursive & iterative DFS traversals (pre/in/post), O(1)-space Morris traversal, BFS level-order & zigzag, height/balanced/diameter/max-path-sum, LCA, horizontal views (top/bottom/left/right/vertical/boundary), tree construction, serialize/deserialize, max width, burning tree, and flattening.',
  heroTagline: 'Decide what each subtree returns up, and what state you pass down.',
  workedExample: {
    title: 'Finding the Meeting Point in a Family Tree (LCA)',
    analogy:
      'Ask every person in a family tree: "Does p or q appear somewhere below you?" If your LEFT child says "yes, I found p" and your RIGHT child says "yes, I found q", then YOU are the exact split point where both branches meet — the Lowest Common Ancestor!',
    input: 'Root = 3, children 5 (left) and 1 (right), p = 5, q = 1',
    steps: [
      'Node 3 asks left child (5): returns node 5 immediately!',
      'Node 3 asks right child (1): returns node 1 immediately!',
      'Both left AND right returned non-null → node 3 returns itself!',
    ],
    output: 'Node 3 (LCA of 5 and 1)',
    whyItClicks:
      'Post-order DFS solves bottom-up tree problems cleanly in one single pass.',
  },
  prerequisites: ['Recursion', 'Queue & Stack'],
  coreIdeas: [
    'DFS traversals (recursive, iterative, and O(1) Morris)',
    'Separate what DFS returns up from the global answer it updates',
    'BFS level-order + horizontal distance (hd) for tree views',
    'Reconstructing unique trees from Inorder + Preorder/Postorder',
    'Serialize/Deserialize with null markers & parent-map BFS (Burning Tree)',
    'Index normalization (idx − minIdx) prevents width overflow',
  ],
  conceptMap: {
    overview:
      'Master traversals first, then group almost every tree question into bottom-up DFS, BFS coordinate views, construction/serialization, or graph-style parent BFS.',
    nodes: [
      {
        id: 'bt-trav',
        step: 1,
        label: 'Traversals & Morris',
        layer: 'Foundation',
        role: 'Pre/In/Post DFS, iterative stacks, O(1) Morris, level-order & zigzag.',
        tags: ['DFS', 'BFS'],
        logicSlug: 'bt-traversals',
        x: 16,
        y: 22,
      },
      {
        id: 'lca',
        step: 2,
        label: 'Height, Dia & LCA',
        layer: 'Pattern',
        role: 'Bottom-up post-order: balanced, diameter, max path sum, LCA, symmetric.',
        tags: ['Return Up', 'LCA'],
        logicSlug: 'lca-and-diameter',
        x: 50,
        y: 18,
      },
      {
        id: 'views',
        step: 3,
        label: 'Views & Boundary',
        layer: 'Pattern',
        role: 'Left/Right, Top/Bottom, Vertical Order (hd, row), and Boundary walk.',
        tags: ['hd', 'BFS'],
        logicSlug: 'views-and-boundary',
        x: 84,
        y: 22,
      },
      {
        id: 'build',
        step: 4,
        label: 'Build & Serialize',
        layer: 'Technique',
        role: 'Reconstruct from Pre+In with hash map; serialize/deserialize with null markers.',
        tags: ['HashMap', 'Codec'],
        logicSlug: 'construction-and-codec',
        x: 24,
        y: 74,
      },
      {
        id: 'burn',
        step: 5,
        label: 'Width & Burning',
        layer: 'Application',
        role: 'Normalized heap indices for max width & parent map BFS for burning time.',
        tags: ['Parent Map', 'BFS'],
        logicSlug: 'width-and-burning',
        x: 56,
        y: 76,
      },
      {
        id: 'flat',
        step: 6,
        label: 'Flatten Tree',
        layer: 'Technique',
        role: 'In-place preorder linked list using reverse postorder or Morris rewiring.',
        tags: ['O(1)', 'Preorder'],
        logicSlug: 'flatten-and-morris',
        x: 86,
        y: 72,
      },
    ],
    edges: [
      { from: 'bt-trav', to: 'lca', label: 'post-order' },
      { from: 'bt-trav', to: 'views', label: 'BFS + hd' },
      { from: 'bt-trav', to: 'build', label: 'pre + in' },
      { from: 'views', to: 'burn', label: 'level wave' },
      { from: 'bt-trav', to: 'flat', label: 'Morris thread' },
    ],
  },
  logics: [
    {
      slug: 'bt-traversals',
      title: 'DFS, Iterative & BFS Traversals',
      subtitle: 'Pre / In / Post · Level Order · Zigzag · Morris',
      summary:
        'Master the four fundamental ways to visit every node in a binary tree, plus how Morris Traversal removes the recursion stack completely for O(1) space.',
      intuition:
        'DFS dives deep down one branch before backing up (uses a Stack / recursion). BFS explores one horizontal row at a time (uses a Queue).',
      whenToUse: [
        'Inorder → sorted order on BSTs',
        'Preorder → copying or serializing a tree',
        'Postorder → deleting nodes, heights, diameters, LCA',
        'Level-Order BFS → shortest depth, zigzag, right/left/top/bottom views',
      ],
      keyInvariants: [
        'Always snapshot int sz = q.size() before iterating one BFS level.',
        'In iterative Preorder, push RIGHT before LEFT so LEFT pops first.',
      ],
      pitfalls: [
        'Checking !q.empty() without saving sz mixes multiple levels together.',
        'Forgetting to restore the temporary right thread in Morris Traversal mutates the caller\'s tree!',
      ],
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(h) DFS / O(w) BFS / O(1) Morris',
      templateTitle: 'Morris Inorder Traversal (O(1) Extra Space)',
      templateCpp: `vector<int> morrisInorder(TreeNode* root) {
    vector<int> res;
    TreeNode* cur = root;
    while (cur) {
        if (!cur->left) {
            res.push_back(cur->val);
            cur = cur->right;
        } else {
            TreeNode* pred = cur->left;
            while (pred->right && pred->right != cur) pred = pred->right;
            if (!pred->right) {
                pred->right = cur; // create thread
                cur = cur->left;
            } else {
                pred->right = nullptr; // remove thread!
                res.push_back(cur->val);
                cur = cur->right;
            }
        }
    }
    return res;
}`,
      flowOverview: 'Compare how DFS dives straight down while BFS sweeps level by level.',
      flowSteps: [
        { step: 1, title: 'Visit Order', state: 'Pre / In / Post', input: 'node', output: 'emit timing', detail: 'Before children = Pre, between = In, after both = Post.', complexity: 'O(n)', intensity: 40 },
        { step: 2, title: 'BFS Wave', state: 'sz = q.size()', input: 'queue', output: 'row list', detail: 'Pop exactly one level per outer iteration.', complexity: 'O(n)', intensity: 86 },
      ],
    },
    {
      slug: 'lca-and-diameter',
      title: 'Bottom-Up DFS: Height, Diameter & LCA',
      subtitle: 'Separate Return Value From Global Update',
      summary:
        'Almost every hard recursive tree problem fits one single pattern: gather left & right answers, update a global best if needed, and return a single clean value upward to the parent.',
      intuition:
        'Think of yourself as a manager asking your left and right teams for one number each. You combine both to check a company record (Diameter / Max Path Sum), then report only your best single branch upward to your boss!',
      whenToUse: [
        'Height, Balanced Tree (−1 early exit sentinel), Diameter',
        'Binary Tree Maximum Path Sum (clamp negative branches to 0)',
        'Lowest Common Ancestor (return node when both sides find a target)',
      ],
      keyInvariants: [
        'Never call height() inside every node of a diameter/balance DFS (causes O(n²)).',
        'Initialize Max Path Sum best = INT_MIN for all-negative trees.',
      ],
      pitfalls: [
        'Returning L + R upward instead of max(L, R) creates an illegal forked path!',
        'Mixing edge-count vs node-count definitions for height/diameter.',
      ],
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(h)',
      templateTitle: 'Post-Order Aggregate Template',
      templateCpp: `int best = INT_MIN;
int dfs(TreeNode* node) {
    if (!node) return 0;
    int L = max(0, dfs(node->left));
    int R = max(0, dfs(node->right));
    best = max(best, node->val + L + R); // arch through node (global only!)
    return node->val + max(L, R);        // single branch going UP
}`,
      flowOverview: 'Post-order visits both subtrees first, then aggregates once per node.',
      flowSteps: [
        { step: 1, title: 'Recurse Left & Right', state: 'post-order', input: 'children', output: 'L, R values', detail: 'Gather completed answers from below.', complexity: 'O(n)', intensity: 50 },
        { step: 2, title: 'Update & Return Up', state: 'update(L+R)', input: 'node', output: 'return max(L,R)', detail: 'Keeps parent path strictly linear (never forks).', complexity: 'O(1)', intensity: 92 },
      ],
    },
    {
      slug: 'views-and-boundary',
      title: 'Tree Views, Vertical Order & Boundary',
      subtitle: 'Map Nodes to (Column hd, Row Depth)',
      summary:
        'Give the root horizontal distance hd = 0. Moving left does hd − 1; moving right does hd + 1. Combined with BFS, that one coordinate unlocks Top View, Bottom View, and Vertical Order.',
      intuition:
        'Imagine shining a flashlight straight down from above (Top View: keep FIRST node seen at each hd) or straight up from below (Bottom View: keep LAST node seen at each hd)!',
      whenToUse: [
        'Right/Left View → last/first node of each BFS level (or DFS depth == res.size())',
        'Top View → BFS + record hd only if NOT already in map',
        'Bottom View → BFS + overwrite map[hd] = node->val',
        'Vertical Order / Boundary Traversal',
      ],
      keyInvariants: [
        'Top & Bottom View MUST use BFS (level-order) so shallower nodes always visit before deeper ones!',
        'In Boundary Traversal, exclude leaf nodes from both left and right boundaries so corners never print twice.',
      ],
      pitfalls: [
        'Using DFS without tracking depth for Top/Bottom View lets a deep branch overwrite a higher node!',
        'Printing a single-node root twice in Boundary Traversal.',
      ],
      timeComplexity: 'O(n log n) with map / O(n) with offset',
      spaceComplexity: 'O(n)',
      templateTitle: 'Top View & Bottom View (BFS + hd)',
      templateCpp: `map<int, int> mp; // hd -> val
queue<pair<TreeNode*, int>> q;
q.push({root, 0});
while (!q.empty()) {
    auto [node, hd] = q.front(); q.pop();
    // Top View:    if (!mp.count(hd)) mp[hd] = node->val;
    // Bottom View: mp[hd] = node->val;
    if (node->left) q.push({node->left, hd - 1});
    if (node->right) q.push({node->right, hd + 1});
}`,
      flowOverview: 'BFS guarantees nodes enter each column strictly from top row down.',
      flowSteps: [
        { step: 1, title: 'Assign hd', state: 'L: hd−1, R: hd+1', input: 'root hd=0', output: 'column key', detail: 'Vertical lines align cleanly left to right in std::map.', complexity: 'O(log w)', intensity: 45 },
        { step: 2, title: 'First vs Overwrite', state: 'top vs bottom', input: 'BFS visit', output: 'visible view', detail: 'First hit wins Top View; last hit wins Bottom View.', complexity: 'O(1)', intensity: 88 },
      ],
    },
    {
      slug: 'construction-and-codec',
      title: 'Tree Construction & Serialization',
      subtitle: 'Preorder + Inorder · Null-Marker Codec',
      summary:
        'Preorder hands you the root; Inorder splits what belongs left vs right. Pre-hash Inorder indices in O(n) for fast O(n) reconstruction — or serialize with "#" null markers.',
      intuition:
        'A single traversal cannot uniquely identify a tree unless it includes explicit null markers ("#") for missing children!',
      whenToUse: [
        'Rebuilding a tree from Preorder + Inorder (or Postorder + Inorder)',
        'Saving / transmitting a tree as a string (Serialize & Deserialize)',
      ],
      keyInvariants: [
        'In Preorder + Inorder: always build LEFT subtree before RIGHT because preIdx increments left-to-right.',
        'In Postorder + Inorder: decrement postIdx from the end and build RIGHT subtree before LEFT!',
      ],
      pitfalls: [
        'Forgetting to hash Inorder indices makes finding root inside Inorder cost O(n²) on skewed trees.',
        'Building left before right in Postorder + Inorder swaps the entire tree!',
      ],
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      templateTitle: 'Build From Preorder & Inorder (O(n))',
      templateCpp: `unordered_map<int, int> inPos;
int preIdx = 0;
TreeNode* build(const vector<int>& pre, int l, int r) {
    if (l > r) return nullptr;
    int val = pre[preIdx++];
    TreeNode* node = new TreeNode(val);
    int mid = inPos[val];
    node->left = build(pre, l, mid - 1);
    node->right = build(pre, mid + 1, r);
    return node;
}`,
      flowOverview: 'Preorder picks the root while Inorder cleanly splits left and right subtrees.',
      flowSteps: [
        { step: 1, title: 'Hash Inorder', state: 'inPos[val] = i', input: 'inorder[]', output: 'O(1) split', detail: 'Avoids linear search per recursive call.', complexity: 'O(n)', intensity: 40 },
        { step: 2, title: 'Split & Recurse', state: '[l..mid-1], [mid+1..r]', input: 'pre[preIdx++]', output: 'linked subtree', detail: 'Always recurse left first for Preorder.', complexity: 'O(n)', intensity: 88 },
      ],
    },
    {
      slug: 'width-and-burning',
      title: 'Maximum Width & Burning Tree',
      subtitle: 'Normalized Heap Indices · Parent-Map BFS',
      summary:
        'Measure max width using heap-style indices normalized per level (idx − minIdx) so numbers never overflow. Turn a tree into an undirected graph with a parent map to burn outward from any node.',
      intuition:
        'A normal tree only lets you walk DOWN. Storing parent[child] = node unlocks walking UP too — letting standard BFS spread fire or find nodes at distance K in O(n)!',
      whenToUse: [
        'Maximum Width of Binary Tree (counting missing middle gaps)',
        'Burning Tree / All Nodes Distance K from Target',
      ],
      keyInvariants: [
        'Subtract the level\'s first index minIdx from every index before multiplying by 2 (prevents 64-bit overflow!).',
        'Increment burn timer ONLY when at least one unvisited neighbor actually catches fire in that round.',
      ],
      pitfalls: [
        'Multiplying raw depth indices by 2 overflows even unsigned long long past depth 64!',
        'Forgetting visited tracking in Burning Tree bounces fire endlessly between parent and child.',
      ],
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      templateTitle: 'Overflow-Safe Level Width',
      templateCpp: `unsigned long long first = q.front().second;
unsigned long long last = q.back().second;
bestWidth = max(bestWidth, (int)(last - first + 1));
// Inside loop:
unsigned long long norm = idx - first; // always starts at 0!
if (node->left) q.push({node->left, norm * 2});
if (node->right) q.push({node->right, norm * 2 + 1});`,
      flowOverview: 'Normalizing indices at the start of every row keeps child IDs tiny.',
      flowSteps: [
        { step: 1, title: 'Rebase Row to 0', state: 'norm = idx − first', input: 'row start', output: 'safe index', detail: 'Prevents exponential 2^depth overflow completely.', complexity: 'O(1)', intensity: 45 },
        { step: 2, title: 'Measure Span', state: 'last − first + 1', input: 'row ends', output: 'max width', detail: 'Counts every existing and missing slot between ends.', complexity: 'O(n)', intensity: 88 },
      ],
    },
    {
      slug: 'flatten-and-morris',
      title: 'Flatten Binary Tree In-Place',
      subtitle: 'Morris Preorder Rewiring in O(1) Space',
      summary:
        'Convert a binary tree into a right-skewed linked list following preorder order without allocating any vector or stack.',
      intuition:
        'Before moving cur->left to cur->right, attach cur\'s entire old right subtree to the rightmost tail of cur->left!',
      whenToUse: [
        'Flattening a binary tree into a preorder singly linked list in O(1) extra space',
      ],
      keyInvariants: [
        'Always set cur->left = nullptr after shifting the left subtree onto cur->right.',
      ],
      pitfalls: [
        'Losing cur->right before hooking it onto the predecessor tail of cur->left.',
      ],
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      templateTitle: 'O(1)-Space Iterative Flatten',
      templateCpp: `void flatten(TreeNode* root) {
    TreeNode* cur = root;
    while (cur) {
        if (cur->left) {
            TreeNode* pred = cur->left;
            while (pred->right) pred = pred->right;
            pred->right = cur->right;
            cur->right = cur->left;
            cur->left = nullptr;
        }
        cur = cur->right;
    }
}`,
      flowOverview: 'Splicing old right subtrees behind left tails flattens the entire tree in one forward walk.',
      flowSteps: [
        { step: 1, title: 'Find Left Tail', state: 'while (pred->right)', input: 'cur->left', output: 'rightmost node', detail: 'Last node visited in preorder inside left subtree.', complexity: 'O(n) total', intensity: 50 },
        { step: 2, title: 'Splice Right', state: 'pred->right = cur->right', input: 'old right', output: 'cur->left = null', detail: 'Advance cur = cur->right and repeat.', complexity: 'O(1)', intensity: 88 },
      ],
    },
  ],
  questions: [...coreBinaryTreeQuestions, ...binaryTreeExtraQuestions],
};
