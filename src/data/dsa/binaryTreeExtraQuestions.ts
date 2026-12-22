import type { DsaQuestion } from './types';

export const binaryTreeExtraQuestions: DsaQuestion[] = [
  // ── 3. views-and-boundary ─────────────────────────────────────
  {
    id: 'bt-left-view',
    title: 'Left View of Binary Tree',
    gfgUrl: 'https://www.geeksforgeeks.org/problems/left-view-of-binary-tree/1',
    difficulty: 'Easy',
    pattern: 'BFS / Preorder First',
    logicSlug: 'views-and-boundary',
    summary: 'Record the FIRST node visited at each depth (i == 0 in BFS, or depth == res.size() in Root→Left→Right DFS).',
    problemStatement: 'Return the values visible when looking at a binary tree from the left side, top to bottom.',
    exampleInput: 'root = [1, 2, 3, 4, 5]',
    exampleOutput: '[1, 2, 4]',
    hints: ['In DFS (Root, Left, Right), push when depth == res.size().'],
    approaches: [
      { name: 'Preorder DFS (Left First)', tag: 'Optimal', time: 'O(n)', space: 'O(h)', explanation: 'First node reaching any depth is the leftmost one.' },
    ],
    keyTakeaway: 'depth == res.size() is the cleanest 4-line trick for Left/Right views.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(h)',
    codeCpp: `vector<int> leftView(TreeNode* root) {
    vector<int> res;
    auto dfs = [&](auto&& self, TreeNode* node, int depth) -> void {
        if (!node) return;
        if (depth == (int)res.size()) res.push_back(node->val);
        self(self, node->left, depth + 1);
        self(self, node->right, depth + 1);
    };
    dfs(dfs, root, 0);
    return res;
}`,
  },
  {
    id: 'bt-right-view',
    title: 'Right View of Binary Tree',
    lcNumber: 199,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/right-view-of-binary-tree/1',
    leetcodeUrl: 'https://leetcode.com/problems/binary-tree-right-side-view/',
    difficulty: 'Medium',
    pattern: 'BFS / Reverse Preorder',
    logicSlug: 'views-and-boundary',
    summary: 'Visit Root → Right → Left and record the FIRST node hitting each new depth.',
    problemStatement: 'Return the values visible from the right side of a binary tree ordered top to bottom.',
    exampleInput: 'root = [1, 2, 3, null, 5, null, 4]',
    exampleOutput: '[1, 3, 4]',
    hints: ['Simply flip left and right recursion order relative to Left View!'],
    approaches: [
      { name: 'DFS (Right First)', tag: 'Optimal', time: 'O(n)', space: 'O(h)', explanation: 'Zero queue needed — uses O(h) space.' },
    ],
    keyTakeaway: 'Reverse preorder visits the rightmost node of every level first.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(h)',
    codeCpp: `vector<int> rightSideView(TreeNode* root) {
    vector<int> res;
    auto dfs = [&](auto&& self, TreeNode* node, int depth) -> void {
        if (!node) return;
        if (depth == (int)res.size()) res.push_back(node->val);
        self(self, node->right, depth + 1);
        self(self, node->left, depth + 1);
    };
    dfs(dfs, root, 0);
    return res;
}`,
  },
  {
    id: 'bt-top-view',
    title: 'Top View of Binary Tree',
    gfgUrl: 'https://www.geeksforgeeks.org/problems/top-view-of-binary-tree/1',
    difficulty: 'Medium',
    pattern: 'BFS + Horizontal Dist',
    logicSlug: 'views-and-boundary',
    summary: 'Run BFS tracking horizontal distance hd; save ONLY the first node seen per column in a map.',
    problemStatement: 'Return nodes visible from directly above a binary tree, ordered leftmost column to rightmost.',
    exampleInput: 'root = [1, 2, 3, 4, 5, 6, 7]',
    exampleOutput: '[4, 2, 1, 3, 7]',
    hints: ['Always use BFS so shallower nodes beat deeper nodes sharing the same hd!'],
    approaches: [
      { name: 'BFS + std::map<hd, val>', tag: 'Optimal', time: 'O(n log w)', space: 'O(n)', explanation: 'std::map outputs columns automatically sorted left to right.' },
    ],
    keyTakeaway: 'Top View saves FIRST hit per hd; Bottom View overwrites with LAST hit per hd.',
    timeComplexity: 'O(n log w)',
    spaceComplexity: 'O(n)',
    codeCpp: `vector<int> topView(TreeNode* root) {
    if (!root) return {};
    map<int, int> mp;
    queue<pair<TreeNode*, int>> q;
    q.push({root, 0});
    while (!q.empty()) {
        auto [node, hd] = q.front(); q.pop();
        if (!mp.count(hd)) mp[hd] = node->val;
        if (node->left) q.push({node->left, hd - 1});
        if (node->right) q.push({node->right, hd + 1});
    }
    vector<int> res;
    for (auto& [hd, val] : mp) res.push_back(val);
    return res;
}`,
  },
  {
    id: 'bt-bottom-view',
    title: 'Bottom View of Binary Tree',
    gfgUrl: 'https://www.geeksforgeeks.org/problems/bottom-view-of-binary-tree/1',
    difficulty: 'Medium',
    pattern: 'BFS + Overwrite hd',
    logicSlug: 'views-and-boundary',
    summary: 'Same BFS as Top View, except overwrite mp[hd] = node->val every time so the deepest (rightmost on tie) node wins.',
    problemStatement: 'Return nodes visible from directly below a binary tree, ordered left to right.',
    exampleInput: 'root = [20, 8, 22, 5, 3, null, 25]',
    exampleOutput: '[5, 8, 3, 22, 25]',
    hints: ['Delete one `if (!mp.count(hd))` guard from Top View!'],
    approaches: [
      { name: 'BFS + Overwrite Map', tag: 'Optimal', time: 'O(n log w)', space: 'O(n)', explanation: 'Level-order ensures deeper rows replace higher rows.' },
    ],
    keyTakeaway: 'BFS visits left-to-right per row, automatically breaking equal-depth ties in favor of the rightmost node.',
    timeComplexity: 'O(n log w)',
    spaceComplexity: 'O(n)',
    codeCpp: `vector<int> bottomView(TreeNode* root) {
    if (!root) return {};
    map<int, int> mp;
    queue<pair<TreeNode*, int>> q;
    q.push({root, 0});
    while (!q.empty()) {
        auto [node, hd] = q.front(); q.pop();
        mp[hd] = node->val;
        if (node->left) q.push({node->left, hd - 1});
        if (node->right) q.push({node->right, hd + 1});
    }
    vector<int> res;
    for (auto& [hd, val] : mp) res.push_back(val);
    return res;
}`,
  },
  {
    id: 'bt-vertical-order',
    title: 'Vertical Order Traversal of Binary Tree',
    gfgUrl: 'https://www.geeksforgeeks.org/problems/print-a-binary-tree-in-vertical-order/1',
    difficulty: 'Hard',
    pattern: 'BFS + Column Buckets',
    logicSlug: 'views-and-boundary',
    summary: 'Group all nodes by horizontal column hd during BFS so every vertical line reads top to bottom.',
    problemStatement: 'Print nodes grouped by vertical column from leftmost to rightmost (top to bottom within each column).',
    exampleInput: 'root = [1, 2, 3, 4, 5, 6, 7]',
    exampleOutput: '[4], [2], [1, 5, 6], [3], [7]',
    hints: ['Track (node, hd) in BFS and push into cols[hd].'],
    approaches: [
      { name: 'BFS + map<hd, vector<int>>', tag: 'Optimal', time: 'O(n log w)', space: 'O(n)', explanation: 'Preserves exact top-down level order within every column.' },
    ],
    keyTakeaway: 'For LC #987 (tie-sort same row & col by value), group with multiset at (col, row).',
    timeComplexity: 'O(n log w)',
    spaceComplexity: 'O(n)',
    codeCpp: `vector<vector<int>> verticalOrder(TreeNode* root) {
    if (!root) return {};
    map<int, vector<int>> cols;
    queue<pair<TreeNode*, int>> q;
    q.push({root, 0});
    while (!q.empty()) {
        auto [node, hd] = q.front(); q.pop();
        cols[hd].push_back(node->val);
        if (node->left) q.push({node->left, hd - 1});
        if (node->right) q.push({node->right, hd + 1});
    }
    vector<vector<int>> res;
    for (auto& [hd, vec] : cols) res.push_back(move(vec));
    return res;
}`,
  },
  {
    id: 'bt-boundary-traversal',
    title: 'Boundary Traversal of Binary Tree',
    gfgUrl: 'https://www.geeksforgeeks.org/problems/boundary-traversal-of-binary-tree/1',
    difficulty: 'Medium',
    pattern: '3-Part Anti-Clockwise Walk',
    logicSlug: 'views-and-boundary',
    summary: 'Add root, left boundary (no leaves), all leaves (L→R), then right boundary (no leaves, reversed).',
    problemStatement: 'Return the anti-clockwise boundary traversal of a binary tree without repeating corner nodes.',
    exampleInput: 'root = [1, 2, 3, 4, 5, 6, 7]',
    exampleOutput: '[1, 2, 4, 5, 6, 7, 3]',
    hints: ['Check if !isLeaf(root) before adding root separately so a single-node tree prints once!'],
    approaches: [
      { name: 'Root + Left + Leaves + Rev Right', tag: 'Optimal', time: 'O(n)', space: 'O(h)', explanation: 'Clean separation stops double-counting corners.' },
    ],
    keyTakeaway: 'Let the leaf pass own ALL leaves exclusively — skip leaves in both left and right walks.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(h)',
    codeCpp: `bool isLeaf(TreeNode* n) { return n && !n->left && !n->right; }

void addLeaves(TreeNode* n, vector<int>& res) {
    if (!n) return;
    if (isLeaf(n)) { res.push_back(n->val); return; }
    addLeaves(n->left, res);
    addLeaves(n->right, res);
}

vector<int> boundaryTraversal(TreeNode* root) {
    if (!root) return {};
    vector<int> res;
    if (!isLeaf(root)) res.push_back(root->val);

    for (TreeNode* cur = root->left; cur && !isLeaf(cur); cur = cur->left ? cur->left : cur->right)
        res.push_back(cur->val);
    addLeaves(root, res);

    vector<int> rightSide;
    for (TreeNode* cur = root->right; cur && !isLeaf(cur); cur = cur->right ? cur->right : cur->left)
        rightSide.push_back(cur->val);
    res.insert(res.end(), rightSide.rbegin(), rightSide.rend());
    return res;
}`,
  },

  // ── 4. construction-and-codec ─────────────────────────────────
  {
    id: 'construct-bt-pre-in',
    title: 'Construct Binary Tree from Preorder & Inorder',
    lcNumber: 105,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/construct-tree-1/1',
    leetcodeUrl: 'https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/',
    difficulty: 'Medium',
    pattern: 'HashMap Inorder Split',
    logicSlug: 'construction-and-codec',
    summary: 'Advance preIdx to pick the root; split Inorder around its hashed index in O(1).',
    problemStatement: 'Rebuild a binary tree with unique node values given its preorder and inorder traversals.',
    exampleInput: 'preorder = [3,9,20,15,7], inorder = [9,3,15,20,7]',
    exampleOutput: '[3, 9, 20, null, null, 15, 7]',
    hints: ['Always build left subtree before right subtree because preIdx moves left→right.'],
    approaches: [
      { name: 'Preorder Cursor + Inorder Map', tag: 'Optimal', time: 'O(n)', space: 'O(n)', explanation: 'O(1) lookup for every root split.' },
    ],
    keyTakeaway: 'Caching inorder positions cuts reconstruction from O(n²) down to O(n).',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    codeCpp: `TreeNode* buildTree(vector<int>& preorder, vector<int>& inorder) {
    unordered_map<int, int> pos;
    for (int i = 0; i < (int)inorder.size(); i++) pos[inorder[i]] = i;
    int preIdx = 0;
    auto build = [&](auto&& self, int l, int r) -> TreeNode* {
        if (l > r) return nullptr;
        int val = preorder[preIdx++];
        TreeNode* root = new TreeNode(val);
        int mid = pos[val];
        root->left = self(self, l, mid - 1);
        root->right = self(self, mid + 1, r);
        return root;
    };
    return build(build, 0, (int)inorder.size() - 1);
}`,
  },
  {
    id: 'serialize-deserialize-bt',
    title: 'Serialize and Deserialize Binary Tree',
    lcNumber: 297,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/serialize-and-deserialize-a-binary-tree/1',
    leetcodeUrl: 'https://leetcode.com/problems/serialize-and-deserialize-binary-tree/',
    difficulty: 'Hard',
    pattern: 'Preorder + Null Markers',
    logicSlug: 'construction-and-codec',
    summary: 'Encode every null pointer as "#" in preorder (space/comma separated) so decoding reads linearly in O(n).',
    problemStatement: 'Design serialize(root) → string and deserialize(string) → TreeNode* for any binary tree.',
    exampleInput: 'root = [1, 2, 3, null, null, 4, 5]',
    exampleOutput: '"1 2 # # 3 4 # # 5 # #" → exact tree',
    hints: ['Explicit null tokens make preorder alone 100% unambiguous!'],
    approaches: [
      { name: 'Preorder DFS + stringstream', tag: 'Optimal', time: 'O(n)', space: 'O(n)', explanation: 'Cleanest interview codec — works for negatives and duplicates.' },
    ],
    keyTakeaway: 'Adding "#" for null children uniquely captures ANY binary tree structure in one traversal.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    codeCpp: `string serialize(TreeNode* root) {
    string out;
    auto dfs = [&](auto&& self, TreeNode* n) -> void {
        if (!n) { out += "# "; return; }
        out += to_string(n->val) + ' ';
        self(self, n->left);
        self(self, n->right);
    };
    dfs(dfs, root);
    return out;
}

TreeNode* deserialize(string data) {
    stringstream ss(data);
    auto dfs = [&](auto&& self) -> TreeNode* {
        string tok;
        if (!(ss >> tok) || tok == "#") return nullptr;
        TreeNode* node = new TreeNode(stoi(tok));
        node->left = self(self);
        node->right = self(self);
        return node;
    };
    return dfs(dfs);
}`,
  },

  // ── 5. width-and-burning ──────────────────────────────────────
  {
    id: 'bt-max-width',
    title: 'Maximum Width of Binary Tree',
    gfgUrl: 'https://www.geeksforgeeks.org/problems/maximum-width-of-tree/1',
    difficulty: 'Medium',
    pattern: 'BFS + Normalized Indices',
    logicSlug: 'width-and-burning',
    summary: 'Track heap-style node indices per BFS level, subtracting row start index first to prevent overflow.',
    problemStatement: 'Find the maximum width across all levels of a binary tree (GFG counts non-null nodes per level; LC #662 includes null gaps between ends).',
    exampleInput: 'root = [1, 3, 2, 5, 3, null, 9]',
    exampleOutput: '4 (LC span) / 3 (non-null nodes)',
    hints: ['Subtract firstIdx from every idx before computing 2*norm and 2*norm + 1!'],
    approaches: [
      { name: 'Level-Order BFS (Overflow-Safe)', tag: 'Optimal', time: 'O(n)', space: 'O(w)', explanation: 'Zero overflow even on deeply skewed trees.' },
    ],
    keyTakeaway: 'Rebasing indices per row keeps 2*i within safe integer bounds.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(w)',
    codeCpp: `int widthOfBinaryTree(TreeNode* root) {
    if (!root) return 0;
    queue<pair<TreeNode*, unsigned long long>> q;
    q.push({root, 0});
    int best = 0;
    while (!q.empty()) {
        int sz = q.size();
        unsigned long long first = q.front().second, last = q.back().second;
        best = max(best, (int)(last - first + 1));
        while (sz--) {
            auto [node, idx] = q.front(); q.pop();
            unsigned long long norm = idx - first;
            if (node->left) q.push({node->left, norm * 2});
            if (node->right) q.push({node->right, norm * 2 + 1});
        }
    }
    return best;
}`,
  },
  {
    id: 'bt-burning-tree',
    title: 'Burning Tree (Minimum Time to Burn)',
    gfgUrl: 'https://www.geeksforgeeks.org/problems/burning-tree/1',
    difficulty: 'Hard',
    pattern: 'Parent Map + Undirected BFS',
    logicSlug: 'width-and-burning',
    summary: 'Record parent pointers in one BFS, then spread fire simultaneously to left, right, and parent from target.',
    problemStatement: 'Fire starts at node target and spreads to left, right, and parent every second. Return minimum seconds to burn the entire tree.',
    exampleInput: 'root = [1,2,3,4,5,null,6], target = 2',
    exampleOutput: '3',
    hints: ['Increment time only when at least one unvisited neighbor ignites during the wave!'],
    approaches: [
      { name: 'Parent Map + Multi-Dir BFS', tag: 'Optimal', time: 'O(n)', space: 'O(n)', explanation: 'Turns a directed tree into an undirected graph cleanly.' },
    ],
    keyTakeaway: 'This exact parent-map pattern also solves All Nodes Distance K in Binary Tree (LC #863).',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    codeCpp: `int minTime(TreeNode* root, int target) {
    unordered_map<TreeNode*, TreeNode*> parent;
    TreeNode* start = nullptr;
    queue<TreeNode*> q;
    q.push(root);
    while (!q.empty()) {
        TreeNode* cur = q.front(); q.pop();
        if (cur->val == target) start = cur;
        if (cur->left) { parent[cur->left] = cur; q.push(cur->left); }
        if (cur->right) { parent[cur->right] = cur; q.push(cur->right); }
    }

    unordered_set<TreeNode*> vis{start};
    q.push(start);
    int secs = 0;
    while (!q.empty()) {
        int sz = q.size();
        bool burned = false;
        while (sz--) {
            TreeNode* cur = q.front(); q.pop();
            for (TreeNode* nxt : {cur->left, cur->right, parent.count(cur) ? parent[cur] : nullptr}) {
                if (nxt && !vis.count(nxt)) {
                    vis.insert(nxt);
                    q.push(nxt);
                    burned = true;
                }
            }
        }
        if (burned) secs++;
    }
    return secs;
}`,
  },

  // ── 6. flatten-and-morris ─────────────────────────────────────
  {
    id: 'bt-flatten-to-ll',
    title: 'Flatten Binary Tree to Linked List',
    lcNumber: 114,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/flatten-binary-tree-to-linked-list/1',
    leetcodeUrl: 'https://leetcode.com/problems/flatten-binary-tree-to-linked-list/',
    difficulty: 'Medium',
    pattern: 'Morris In-Place Rewire',
    logicSlug: 'flatten-and-morris',
    summary: 'Hook each node\'s right subtree onto the rightmost node of its left subtree, move left to right, and null left.',
    problemStatement: 'Flatten a binary tree in-place into a right-skewed linked list following preorder traversal order (O(1) extra space).',
    exampleInput: 'root = [1, 2, 5, 3, 4, null, 6]',
    exampleOutput: '1 → 2 → 3 → 4 → 5 → 6',
    hints: ['Find pred = rightmost node of cur->left; splice pred->right = cur->right.'],
    approaches: [
      { name: 'Morris Preorder Splice', tag: 'Optimal', time: 'O(n)', space: 'O(1)', explanation: 'Zero recursion stack or extra container.' },
    ],
    keyTakeaway: 'Every edge is traversed at most twice, keeping runtime strictly O(n).',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    codeCpp: `void flatten(TreeNode* root) {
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
  },
];
