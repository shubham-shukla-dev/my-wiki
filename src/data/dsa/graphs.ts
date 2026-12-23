import type { DsaTopic, DsaQuestion } from './types';
import { graphsExtraQuestions } from './graphsExtraQuestions';

const coreGraphsQuestions: DsaQuestion[] = [
  // ── 1. graph-traversal ────────────────────────────────────────
  {
    id: 'graph-bfs-traversal',
    title: 'BFS Traversal of Graph',
    gfgUrl: 'https://www.geeksforgeeks.org/problems/bfs-traversal-of-graph/1',
    difficulty: 'Easy',
    pattern: 'Queue BFS',
    logicSlug: 'graph-traversal',
    summary: 'Mark each neighbor visited right before pushing into the queue so every vertex enters at most once.',
    problemStatement: 'Given an adjacency list of a connected graph, return its Breadth-First Search traversal starting from vertex 0.',
    exampleInput: 'adj = [[1,2,3],[],[4],[],[]]',
    exampleOutput: '[0, 1, 2, 3, 4]',
    hints: ['Set vis[v] = 1 immediately BEFORE q.push(v), never after popping!'],
    approaches: [
      { name: 'FIFO Queue BFS', tag: 'Optimal', time: 'O(V + E)', space: 'O(V)', explanation: 'Visits vertices in exact distance layers from source.' },
    ],
    keyTakeaway: 'Marking visited on enqueue prevents exponential duplicate pushes.',
    timeComplexity: 'O(V + E)',
    spaceComplexity: 'O(V)',
    codeCpp: `vector<int> bfs(vector<vector<int>>& adj) {
    int V = adj.size();
    vector<int> vis(V, 0), order;
    queue<int> q;
    vis[0] = 1;
    q.push(0);
    while (!q.empty()) {
        int u = q.front(); q.pop();
        order.push_back(u);
        for (int v : adj[u]) {
            if (!vis[v]) {
                vis[v] = 1;
                q.push(v);
            }
        }
    }
    return order;
}`,
  },
  {
    id: 'graph-dfs-traversal',
    title: 'DFS Traversal of Graph',
    gfgUrl: 'https://www.geeksforgeeks.org/problems/dfs-of-graph/1',
    difficulty: 'Easy',
    pattern: 'Recursive DFS',
    logicSlug: 'graph-traversal',
    summary: 'Mark vertex visited on entry, record it, and recurse down every unvisited neighbor.',
    problemStatement: 'Return the Depth-First Search traversal of a connected graph starting from vertex 0.',
    exampleInput: 'adj = [[2,3,1],[0],[0,4],[0],[2]]',
    exampleOutput: '[0, 2, 4, 3, 1]',
    hints: ['Always guard every neighbor check with if (!vis[v]).'],
    approaches: [
      { name: 'Recursive DFS', tag: 'Optimal', time: 'O(V + E)', space: 'O(V)', explanation: 'Explores one full path before backtracking.' },
    ],
    keyTakeaway: 'Every vertex and edge is examined a constant number of times.',
    timeComplexity: 'O(V + E)',
    spaceComplexity: 'O(V)',
    codeCpp: `vector<int> dfs(vector<vector<int>>& adj) {
    int V = adj.size();
    vector<int> vis(V, 0), order;
    auto go = [&](auto&& self, int u) -> void {
        vis[u] = 1;
        order.push_back(u);
        for (int v : adj[u]) {
            if (!vis[v]) self(self, v);
        }
    };
    go(go, 0);
    return order;
}`,
  },
  {
    id: 'number-of-provinces',
    title: 'Number of Provinces (Connected Components)',
    gfgUrl: 'https://www.geeksforgeeks.org/problems/number-of-provinces/1',
    difficulty: 'Medium',
    pattern: 'Component Count DFS',
    logicSlug: 'graph-traversal',
    summary: 'Loop over every vertex 0..V−1; each unvisited vertex starts a brand-new DFS and increments component count.',
    problemStatement: 'Given a V×V adjacency matrix of connected cities, count the total number of separate provinces (connected components).',
    exampleInput: 'isConnected = [[1,1,0],[1,1,0],[0,0,1]]',
    exampleOutput: '2',
    hints: ['Remember graphs can be disconnected — always wrap traversal in an outer loop over 0..V−1!'],
    approaches: [
      { name: 'Outer Loop + DFS', tag: 'Optimal', time: 'O(V²)', space: 'O(V)', explanation: 'Matrix input takes O(V²) to scan every possible edge.' },
    ],
    keyTakeaway: 'Outer loop over unvisited nodes counts connected components in any graph.',
    timeComplexity: 'O(V²)',
    spaceComplexity: 'O(V)',
    codeCpp: `int numProvinces(vector<vector<int>>& mat, int V) {
    vector<int> vis(V, 0);
    auto dfs = [&](auto&& self, int u) -> void {
        vis[u] = 1;
        for (int v = 0; v < V; v++) {
            if (mat[u][v] && !vis[v]) self(self, v);
        }
    };
    int count = 0;
    for (int i = 0; i < V; i++) {
        if (!vis[i]) { count++; dfs(dfs, i); }
    }
    return count;
}`,
  },
  {
    id: 'number-of-islands',
    title: 'Number of Islands (Grid Components)',
    lcNumber: 200,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/find-the-number-of-islands/1',
    leetcodeUrl: 'https://leetcode.com/problems/number-of-islands/',
    difficulty: 'Medium',
    pattern: 'Grid Flood Fill BFS/DFS',
    logicSlug: 'graph-traversal',
    summary: 'Scan every cell; each unvisited land cell starts a BFS/DFS that sinks the entire connected island.',
    problemStatement: 'Given a 2D grid of land ("1") and water ("0"), count the total number of islands (4-dir on LC #200, 8-dir on GFG).',
    exampleInput: 'grid = [["1","1","0"],["1","0","0"],["0","0","1"]]',
    exampleOutput: '2',
    hints: ['Use iterative BFS instead of deep recursion so huge 1000×1000 grids never stack overflow!'],
    approaches: [
      { name: 'Iterative Grid BFS', tag: 'Optimal', time: 'O(R · C)', space: 'O(R · C)', explanation: 'Marks land cells visited on push.' },
    ],
    keyTakeaway: 'Check whether the problem defines neighbors as 4-directional or 8-directional.',
    timeComplexity: 'O(R · C)',
    spaceComplexity: 'O(R · C)',
    codeCpp: `int numIslands(vector<vector<char>>& grid) {
    int R = grid.size(), C = grid[0].size(), islands = 0;
    int dirs[4][2] = {{1,0},{-1,0},{0,1},{0,-1}};
    for (int r = 0; r < R; r++) {
        for (int c = 0; c < C; c++) {
            if (grid[r][c] != '1') continue;
            islands++;
            queue<pair<int,int>> q;
            q.push({r, c});
            grid[r][c] = '0';
            while (!q.empty()) {
                auto [cr, cc] = q.front(); q.pop();
                for (auto& d : dirs) {
                    int nr = cr + d[0], nc = cc + d[1];
                    if (nr >= 0 && nr < R && nc >= 0 && nc < C && grid[nr][nc] == '1') {
                        grid[nr][nc] = '0';
                        q.push({nr, nc});
                    }
                }
            }
        }
    }
    return islands;
}`,
  },
  {
    id: 'flood-fill-graph',
    title: 'Flood Fill Algorithm',
    gfgUrl: 'https://www.geeksforgeeks.org/problems/flood-fill-algorithm1856/1',
    difficulty: 'Easy',
    pattern: 'Grid Flood Fill',
    logicSlug: 'graph-traversal',
    summary: 'Guard oldColor == newColor immediately (otherwise infinite loop!), then recolor all connected matches.',
    problemStatement: 'Starting at (sr, sc), recolor all 4-directionally connected pixels sharing the starting color with newColor.',
    exampleInput: 'image = [[1,1,1],[1,1,0],[1,0,1]], sr=1, sc=1, newColor=2',
    exampleOutput: '[[2,2,2],[2,2,0],[2,0,1]]',
    hints: ['ALWAYS check if (oldColor == newColor) return image; first!'],
    approaches: [
      { name: 'DFS / BFS Recolor', tag: 'Optimal', time: 'O(R · C)', space: 'O(R · C)', explanation: 'Recoloring acts as the visited array.' },
    ],
    keyTakeaway: 'When mutating color directly as visited, early-exit if newColor already equals oldColor.',
    timeComplexity: 'O(R · C)',
    spaceComplexity: 'O(R · C)',
    codeCpp: `vector<vector<int>> floodFill(vector<vector<int>>& img, int sr, int sc, int newColor) {
    int oldColor = img[sr][sc];
    if (oldColor == newColor) return img;
    int R = img.size(), C = img[0].size();
    auto dfs = [&](auto&& self, int r, int c) -> void {
        if (r < 0 || r >= R || c < 0 || c >= C || img[r][c] != oldColor) return;
        img[r][c] = newColor;
        self(self, r + 1, c); self(self, r - 1, c);
        self(self, r, c + 1); self(self, r, c - 1);
    };
    dfs(dfs, sr, sc);
    return img;
}`,
  },

  // ── 2. cycles-and-bipartite ───────────────────────────────────
  {
    id: 'undirected-graph-cycle',
    title: 'Detect Cycle in an Undirected Graph',
    gfgUrl: 'https://www.geeksforgeeks.org/problems/detect-cycle-in-an-undirected-graph/1',
    difficulty: 'Medium',
    pattern: 'DFS Parent Check',
    logicSlug: 'cycles-and-bipartite',
    summary: 'In an undirected graph, seeing ANY visited neighbor other than your immediate parent proves a cycle.',
    problemStatement: 'Given an undirected graph (possibly disconnected), return true if it contains at least one cycle.',
    exampleInput: 'V = 4, edges = [[0,1],[1,2],[2,0],[2,3]]',
    exampleOutput: 'true',
    hints: ['Check ALL components using an outer loop from 0..V−1!'],
    approaches: [
      { name: 'DFS With Parent Parameter', tag: 'Optimal', time: 'O(V + E)', space: 'O(V)', explanation: 'Ignore edge back to parent; any other visited hit is a cycle.' },
    ],
    keyTakeaway: 'Never reuse undirected parent-check on directed graphs (cross-edges aren\'t cycles!).',
    timeComplexity: 'O(V + E)',
    spaceComplexity: 'O(V)',
    codeCpp: `bool isCycleUndirected(int V, vector<vector<int>>& adj) {
    vector<int> vis(V, 0);
    auto dfs = [&](auto&& self, int u, int par) -> bool {
        vis[u] = 1;
        for (int v : adj[u]) {
            if (!vis[v]) {
                if (self(self, v, u)) return true;
            } else if (v != par) {
                return true;
            }
        }
        return false;
    };
    for (int i = 0; i < V; i++) {
        if (!vis[i] && dfs(dfs, i, -1)) return true;
    }
    return false;
}`,
  },
  {
    id: 'directed-graph-cycle',
    title: 'Detect Cycle in a Directed Graph (3-Color DFS)',
    gfgUrl: 'https://www.geeksforgeeks.org/problems/detect-cycle-in-a-directed-graph/1',
    difficulty: 'Medium',
    pattern: '3-State DFS / Kahn',
    logicSlug: 'cycles-and-bipartite',
    summary: 'Track 0 = unvisited, 1 = currently in recursion stack, 2 = finished. A cycle exists iff an edge hits state 1.',
    problemStatement: 'Determine whether a directed graph contains any directed cycle.',
    exampleInput: 'V = 4, edges = [[0,1],[1,2],[2,0],[2,3]]',
    exampleOutput: 'true',
    hints: ['Hitting a finished node (state 2) is safe — it is only a cross/forward edge, NOT a cycle!'],
    approaches: [
      { name: '3-Color DFS (or Kahn\'s BFS)', tag: 'Optimal', time: 'O(V + E)', space: 'O(V)', explanation: 'Single state array replaces separate vis[] and pathVis[].' },
    ],
    keyTakeaway: 'Directed cycles are strictly back-edges to an active ancestor (state == 1).',
    timeComplexity: 'O(V + E)',
    spaceComplexity: 'O(V)',
    codeCpp: `bool isCyclicDirected(int V, vector<vector<int>>& adj) {
    vector<int> state(V, 0); // 0=new, 1=active, 2=done
    auto dfs = [&](auto&& self, int u) -> bool {
        state[u] = 1;
        for (int v : adj[u]) {
            if (state[v] == 1) return true;
            if (state[v] == 0 && self(self, v)) return true;
        }
        state[u] = 2;
        return false;
    };
    for (int i = 0; i < V; i++) {
        if (state[i] == 0 && dfs(dfs, i)) return true;
    }
    return false;
}`,
  },
  {
    id: 'is-graph-bipartite',
    title: 'Is Graph Bipartite? (2-Coloring)',
    lcNumber: 785,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/bipartite-graph/1',
    leetcodeUrl: 'https://leetcode.com/problems/is-graph-bipartite/',
    difficulty: 'Medium',
    pattern: '2-Coloring BFS/DFS',
    logicSlug: 'cycles-and-bipartite',
    summary: 'A graph is bipartite iff it contains NO odd-length cycle — verify by alternating colors 0 and 1 across edges.',
    problemStatement: 'Return true if vertices can be split into two independent groups with every edge crossing between them.',
    exampleInput: 'graph = [[1,3],[0,2],[1,3],[0,2]]',
    exampleOutput: 'true',
    hints: ['Check every disconnected component starting with color[i] == -1!'],
    approaches: [
      { name: 'BFS 2-Coloring', tag: 'Optimal', time: 'O(V + E)', space: 'O(V)', explanation: 'Flip color via (color[u] ^ 1); same-color neighbor proves odd cycle.' },
    ],
    keyTakeaway: 'Every even-cycle graph is 2-colorable; any odd cycle forces a color clash.',
    timeComplexity: 'O(V + E)',
    spaceComplexity: 'O(V)',
    codeCpp: `bool isBipartite(vector<vector<int>>& adj) {
    int V = adj.size();
    vector<int> color(V, -1);
    for (int i = 0; i < V; i++) {
        if (color[i] != -1) continue;
        queue<int> q;
        color[i] = 0;
        q.push(i);
        while (!q.empty()) {
            int u = q.front(); q.pop();
            for (int v : adj[u]) {
                if (color[v] == -1) { color[v] = color[u] ^ 1; q.push(v); }
                else if (color[v] == color[u]) return false;
            }
        }
    }
    return true;
}`,
  },

  // ── 3. topological-sort ───────────────────────────────────────
  {
    id: 'topological-sort-kahn',
    title: 'Topological Sort (Kahn\'s Algorithm)',
    gfgUrl: 'https://www.geeksforgeeks.org/problems/topological-sort/1',
    difficulty: 'Medium',
    pattern: 'Kahn\'s Indegree BFS',
    logicSlug: 'topological-sort',
    summary: 'Enqueue all indegree-0 vertices, pop and reduce neighbor indegrees until every ready node is emitted.',
    problemStatement: 'Return any valid linear ordering of vertices in a Directed Acyclic Graph (DAG) so every edge u → v places u before v.',
    exampleInput: 'V = 4, edges = [[3,0],[1,0],[2,0]]',
    exampleOutput: '[1, 2, 3, 0]',
    hints: ['Order is valid iff order.size() == V; smaller size proves a directed cycle exists!'],
    approaches: [
      { name: 'Kahn\'s BFS Queue', tag: 'Optimal', time: 'O(V + E)', space: 'O(V)', explanation: 'Bonus: naturally detects directed cycles too!' },
    ],
    keyTakeaway: 'Swap queue<int> for a min-heap to get the lexicographically smallest topological order!',
    timeComplexity: 'O(V + E)',
    spaceComplexity: 'O(V)',
    codeCpp: `vector<int> topoSort(int V, vector<vector<int>>& adj) {
    vector<int> indeg(V, 0), order;
    for (int u = 0; u < V; u++)
        for (int v : adj[u]) indeg[v]++;

    queue<int> q;
    for (int i = 0; i < V; i++) if (indeg[i] == 0) q.push(i);

    while (!q.empty()) {
        int u = q.front(); q.pop();
        order.push_back(u);
        for (int v : adj[u]) {
            if (--indeg[v] == 0) q.push(v);
        }
    }
    return order;
}`,
  },
  {
    id: 'course-schedule',
    title: 'Course Schedule (Can Finish All?)',
    lcNumber: 207,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/course-schedule/1',
    leetcodeUrl: 'https://leetcode.com/problems/course-schedule/',
    difficulty: 'Medium',
    pattern: 'Kahn\'s Cycle Check',
    logicSlug: 'topological-sort',
    summary: 'Build directed prerequisite edges b → a and verify Kahn\'s algorithm visits all numCourses nodes.',
    problemStatement: 'Given numCourses and pairs [a, b] meaning take b before a, determine if all courses can be completed (and return the order on Course Schedule II).',
    exampleInput: 'numCourses = 2, prerequisites = [[1, 0]]',
    exampleOutput: 'true (order: [0, 1])',
    hints: ['Check edge direction carefully: [a, b] means b → a!'],
    approaches: [
      { name: 'Kahn\'s Indegree Queue', tag: 'Optimal', time: 'O(V + E)', space: 'O(V + E)', explanation: 'Returns taken == numCourses cleanly.' },
    ],
    keyTakeaway: 'When a cycle blocks prerequisites, nobody in the cycle ever drops to indegree 0.',
    timeComplexity: 'O(V + E)',
    spaceComplexity: 'O(V + E)',
    codeCpp: `bool canFinish(int numCourses, vector<vector<int>>& prereq) {
    vector<vector<int>> adj(numCourses);
    vector<int> indeg(numCourses, 0);
    for (auto& e : prereq) {
        adj[e[1]].push_back(e[0]);
        indeg[e[0]]++;
    }
    queue<int> q;
    for (int i = 0; i < numCourses; i++) if (indeg[i] == 0) q.push(i);
    int taken = 0;
    while (!q.empty()) {
        int u = q.front(); q.pop();
        taken++;
        for (int v : adj[u]) if (--indeg[v] == 0) q.push(v);
    }
    return taken == numCourses;
}`,
  },
  {
    id: 'alien-dictionary',
    title: 'Alien Dictionary (Character Order via Topo Sort)',
    gfgUrl: 'https://www.geeksforgeeks.org/problems/alien-dictionary/1',
    difficulty: 'Hard',
    pattern: 'First-Diff Edge + Topo',
    logicSlug: 'topological-sort',
    summary: 'Compare adjacent sorted words to extract the first differing char edge c1 → c2, then run Kahn\'s algorithm.',
    problemStatement: 'Given words sorted in an unknown alien alphabet, derive a valid character ordering (return "" if invalid/cyclic).',
    exampleInput: 'words = ["baa", "abcd", "abca", "cab", "cad"]',
    exampleOutput: '"bdac"',
    hints: [
      'Check the invalid prefix case: "abc" before "ab" is ALWAYS impossible → return ""!',
      'Stop comparing two words at their very first differing character.',
    ],
    approaches: [
      { name: 'Adjacent Diff DAG + Kahn', tag: 'Optimal', time: 'O(N · L + K)', space: 'O(K + E)', explanation: 'Extracts ordering constraints and detects contradictions automatically.' },
    ],
    keyTakeaway: 'Never forget the prefix edge case: longer word strictly before its own prefix makes any order invalid.',
    timeComplexity: 'O(N · L + K)',
    spaceComplexity: 'O(K + E)',
    codeCpp: `string findOrder(vector<string>& words) {
    int present[26] = {0}, indeg[26] = {0};
    vector<int> adj[26];
    for (auto& w : words) for (char c : w) present[c - 'a'] = 1;

    for (size_t i = 0; i + 1 < words.size(); i++) {
        const string &a = words[i], &b = words[i + 1];
        size_t len = min(a.size(), b.size()), j = 0;
        while (j < len && a[j] == b[j]) j++;
        if (j == len) {
            if (a.size() > b.size()) return ""; // invalid prefix!
        } else {
            adj[a[j] - 'a'].push_back(b[j] - 'a');
            indeg[b[j] - 'a']++;
        }
    }
    queue<int> q;
    int total = 0;
    for (int i = 0; i < 26; i++) {
        if (present[i]) { total++; if (indeg[i] == 0) q.push(i); }
    }
    string order;
    while (!q.empty()) {
        int u = q.front(); q.pop();
        order.push_back(char('a' + u));
        for (int v : adj[u]) if (--indeg[v] == 0) q.push(v);
    }
    return ((int)order.size() == total) ? order : "";
}`,
  },
];

export const graphsTopic: DsaTopic = {
  slug: 'graphs',
  name: 'Graphs',
  shortName: 'Graphs',
  phase: 4,
  phaseLabel: 'Phase 4 · Graphs',
  days: '10 Days',
  targetProblems: 22,
  order: 13,
  summary:
    'Graph representations (adj list vs matrix), BFS/DFS & grid flood fill, undirected & directed 3-color cycle detection, Bipartite 2-coloring, Kahn\'s Topological Sort & Alien Dictionary, Shortest Paths (BFS, Dijkstra, K-Stops, Bellman-Ford, Floyd-Warshall), MST & DSU (Prim, Kruskal, Accounts Merge), Tarjan Bridges & Articulation Points, and Kosaraju\'s SCC.',
  heroTagline: 'Model relationships as vertices & edges — then pick the right traversal.',
  workedExample: {
    title: 'Unlocking Courses With Kahn\'s Topological Sort',
    analogy:
      'Think of prerequisites like locked quests in a video game. Count how many prerequisites each course needs (indegree). Start taking every course with 0 prerequisites — each finished course unlocks the next ones!',
    input: 'numCourses = 2, prerequisites = [[1, 0]]  (take 0 before 1)',
    steps: [
      'Build directed edge 0 → 1. Indegrees: course 0 has 0, course 1 has 1.',
      'Queue starts with [0]. Pop 0 (taken = 1) and decrement indegree[1] from 1 → 0!',
      'Now course 1 is unlocked! Push and pop 1 (taken = 2). All 2 courses completed!',
    ],
    output: 'true (no cycle; valid order: 0 → 1)',
    whyItClicks:
      'If a cycle exists (0 needs 1 AND 1 needs 0), nobody hits indegree 0 so taken < numCourses catches it immediately!',
  },
  prerequisites: ['Queue & Deque', 'Heap / Priority Queue', 'Recursion'],
  coreIdeas: [
    'BFS/DFS components, Flood Fill & mark visited on push',
    'Undirected parent check vs Directed 3-color DFS & Bipartite',
    'Kahn\'s indegree queue for DAG order & cycle detection',
    'Dijkstra (w≥0), Bellman-Ford (neg edges), Floyd-Warshall (all pairs)',
    'Disjoint Set Union (path compression + size) for Kruskal MST',
    'Tarjan (tin / low) for bridges & APs, Kosaraju for SCCs',
  ],
  conceptMap: {
    overview:
      'Progress from BFS/DFS reachability and cycle/coloring rules to topological DAG order, weighted shortest paths, spanning trees with DSU, and Tarjan/Kosaraju connectivity.',
    nodes: [
      {
        id: 'trav',
        step: 1,
        label: 'BFS / DFS & Grids',
        layer: 'Foundation',
        role: 'Adjacency lists, components, Number of Islands, Flood Fill.',
        tags: ['O(V+E)', 'Visited'],
        logicSlug: 'graph-traversal',
        x: 16,
        y: 22,
      },
      {
        id: 'cyc',
        step: 2,
        label: 'Cycles & Bipartite',
        layer: 'Pattern',
        role: 'Undirected parent, directed 3-color DFS, 2-coloring odd cycles.',
        tags: ['3-Color', 'Odd Cycle'],
        logicSlug: 'cycles-and-bipartite',
        x: 50,
        y: 18,
      },
      {
        id: 'topo',
        step: 3,
        label: 'Topological Sort',
        layer: 'Pattern',
        role: 'Kahn\'s indegree BFS, Course Schedule, Alien Dictionary.',
        tags: ['DAG', 'Indegree'],
        logicSlug: 'topological-sort',
        x: 84,
        y: 22,
      },
      {
        id: 'sp',
        step: 4,
        label: 'Shortest Paths',
        layer: 'Technique',
        role: 'Unweighted BFS, Word Ladder, Dijkstra, K-Stops, Bellman-Ford, Floyd.',
        tags: ['Dijkstra', 'Neg Edges'],
        logicSlug: 'shortest-path',
        x: 24,
        y: 74,
      },
      {
        id: 'mst',
        step: 5,
        label: 'MST & DSU',
        layer: 'Technique',
        role: 'Union-Find (path comp + size), Prim, Kruskal, Accounts Merge.',
        tags: ['DSU', 'MST'],
        logicSlug: 'mst-and-dsu',
        x: 56,
        y: 76,
      },
      {
        id: 'tarjan',
        step: 6,
        label: 'Bridges & SCC',
        layer: 'Application',
        role: 'Tarjan tin/low (bridges & APs) and Kosaraju 2-pass SCC.',
        tags: ['Tarjan', 'Kosaraju'],
        logicSlug: 'bridges-and-scc',
        x: 86,
        y: 72,
      },
    ],
    edges: [
      { from: 'trav', to: 'cyc', label: 'DFS colors' },
      { from: 'cyc', to: 'topo', label: 'DAG check' },
      { from: 'trav', to: 'sp', label: 'relax weights' },
      { from: 'sp', to: 'mst', label: 'greedy min edge' },
      { from: 'cyc', to: 'tarjan', label: 'low-link' },
    ],
  },
  logics: [
    {
      slug: 'graph-traversal',
      title: 'BFS, DFS & Grid Flood Fill',
      subtitle: 'Connected Components · Mark Visited On Push',
      summary:
        'Use adjacency lists for sparse graphs (O(V + E)), wrap traversals in a 0..V−1 loop for disconnected graphs, and mark visited right before pushing in BFS.',
      intuition:
        'BFS explores outward in exact concentric distance rings; DFS dives deep down one corridor before backtracking.',
      whenToUse: [
        'Number of Islands, Flood Fill, Number of Provinces',
        'Checking reachability or shortest path in unweighted graphs',
      ],
      keyInvariants: [
        'Set vis[v] = 1 right before q.push(v) — never after popping!',
        'Loop over all vertices 0..V−1 so isolated components are never missed.',
      ],
      pitfalls: [
        'Forgetting if (oldColor == newColor) return; in Flood Fill loops forever.',
        'Deep recursive DFS on large grids can overflow the stack (prefer BFS).',
      ],
      timeComplexity: 'O(V + E)',
      spaceComplexity: 'O(V)',
      templateTitle: 'BFS Layer Template',
      templateCpp: `vector<int> vis(V, 0), dist(V, -1);
queue<int> q;
vis[src] = 1; dist[src] = 0;
q.push(src);
while (!q.empty()) {
    int u = q.front(); q.pop();
    for (int v : adj[u]) {
        if (!vis[v]) {
            vis[v] = 1;
            dist[v] = dist[u] + 1;
            q.push(v);
        }
    }
}`,
      flowOverview: 'Mark visited immediately upon pushing so every vertex enters the queue strictly once.',
      flowSteps: [
        { step: 1, title: 'Seed & Mark', state: 'vis[src]=1', input: 'src', output: 'layer 0', detail: 'Multi-source BFS pushes all starting sources together.', complexity: 'O(1)', intensity: 35 },
        { step: 2, title: 'Expand Neighbors', state: 'O(V+E)', input: 'u → v', output: 'dist+1', detail: 'Each edge relaxes at most once.', complexity: 'O(V+E)', intensity: 92 },
      ],
    },
    {
      slug: 'cycles-and-bipartite',
      title: 'Cycle Detection & Bipartite 2-Coloring',
      subtitle: 'Undirected Parent · Directed 3-Color · Odd Cycles',
      summary:
        'Separate undirected cycles (any visited non-parent neighbor) from directed cycles (edge to an active state-1 ancestor), and test Bipartite with alternating colors.',
      intuition:
        'In a directed graph, two paths meeting at a finished node (diamond shape A→B→D, A→C→D) is NOT a cycle! Only an edge looping back into the live call stack is.',
      whenToUse: [
        'Detecting cycles in undirected or directed graphs',
        'Checking 2-colorability / absence of odd-length cycles (Bipartite)',
      ],
      keyInvariants: [
        'Directed states: 0 = unvisited, 1 = active recursion stack, 2 = completely finished.',
        'Bipartite flip: color[v] = color[u] ^ 1.',
      ],
      pitfalls: [
        'Using undirected visited + parent logic on a directed graph produces false positives on diamonds!',
      ],
      timeComplexity: 'O(V + E)',
      spaceComplexity: 'O(V)',
      templateTitle: '3-Color Directed Cycle DFS',
      templateCpp: `// 0 = unvisited, 1 = on stack, 2 = finished
bool hasCycle(int u, const vector<vector<int>>& adj, vector<int>& state) {
    state[u] = 1;
    for (int v : adj[u]) {
        if (state[v] == 1) return true;
        if (state[v] == 0 && hasCycle(v, adj, state)) return true;
    }
    state[u] = 2;
    return false;
}`,
      flowOverview: 'Only edges hitting state 1 (active ancestor) prove a directed cycle.',
      flowSteps: [
        { step: 1, title: 'Mark Active (1)', state: 'in stack', input: 'enter u', output: 'ancestor live', detail: 'Remains 1 while exploring u\'s entire subtree.', complexity: 'O(1)', intensity: 50 },
        { step: 2, title: 'Check Edge / Close (2)', state: 'state[v] == 1', input: 'u → v', output: 'cycle / safe', detail: 'Mark 2 when exiting u so diamonds stay safe.', complexity: 'O(V+E)', intensity: 92 },
      ],
    },
    {
      slug: 'topological-sort',
      title: 'Topological Sort (Kahn\'s Algorithm)',
      subtitle: 'DAG Dependency Ordering & Cycle Check',
      summary:
        'Repeatedly peel vertices with indegree 0 into a queue and decrement their outgoing neighbors. Works iff the directed graph is acyclic.',
      intuition:
        'A task unlocks only when every prerequisite pointing into it is finished (indegree hits 0). If a cycle traps tasks waiting on each other, order.size() finishes strictly below V!',
      whenToUse: [
        'Course Schedule I & II, task build ordering',
        'Alien Dictionary character order',
        'DP on DAGs (process states in topological order)',
      ],
      keyInvariants: [
        'A valid topological order exists iff order.size() == V.',
      ],
      pitfalls: [
        'Reversing edge direction on prerequisites ([a, b] meaning b before a → edge b → a).',
        'Running Kahn\'s on undirected graphs (only valid for directed graphs!).',
      ],
      timeComplexity: 'O(V + E)',
      spaceComplexity: 'O(V)',
      templateTitle: 'Kahn\'s BFS Topological Sort',
      templateCpp: `queue<int> q;
for (int i = 0; i < V; i++) if (indeg[i] == 0) q.push(i);
vector<int> order;
while (!q.empty()) {
    int u = q.front(); q.pop();
    order.push_back(u);
    for (int v : adj[u]) if (--indeg[v] == 0) q.push(v);
}
bool hasCycle = ((int)order.size() != V);`,
      flowOverview: 'Peel zero-indegree roots layer by layer until DAG finishes or stalls.',
      flowSteps: [
        { step: 1, title: 'Seed Indegree 0', state: 'ready tasks', input: 'indeg[]', output: 'initial queue', detail: 'Tasks with zero prerequisites go first.', complexity: 'O(V)', intensity: 40 },
        { step: 2, title: 'Unlock Neighbors', state: '--indeg[v] == 0', input: 'u → v', output: 'push v', detail: 'Fewer than V emitted proves a cycle exists.', complexity: 'O(V+E)', intensity: 92 },
      ],
    },
    {
      slug: 'shortest-path',
      title: 'Shortest Path Algorithms',
      subtitle: 'BFS · 0-1 BFS · Dijkstra · Bellman-Ford · Floyd-Warshall',
      summary:
        'Pick the fastest shortest-path algorithm matching your graph: BFS for unit weights, Dijkstra for w ≥ 0, Bellman-Ford for negative edges, Floyd-Warshall for dense all-pairs.',
      intuition:
        'Dijkstra locks in the closest unsettled node safely ONLY because non-negative edges can never decrease distance later. Negative weights break that lock — requiring Bellman-Ford to relax V − 1 full passes!',
      whenToUse: [
        'Unit weights → BFS (O(V + E)) · {0, 1} weights → 0-1 Deque BFS (O(V + E))',
        'Non-negative weights → Lazy Min-Heap Dijkstra (O((V+E) log V))',
        'Negative weights / cycle check → Bellman-Ford (O(V · E))',
        'All-pairs shortest paths (V <= 400) → Floyd-Warshall (O(V³))',
      ],
      keyInvariants: [
        'Always skip stale Dijkstra heap pops with if (d > dist[u]) continue;.',
        'In Bellman-Ford, if ANY edge still relaxes on the V-th pass, a negative cycle exists!',
      ],
      pitfalls: [
        'Using Dijkstra on negative edges produces wrong answers or infinite loops!',
        'In Floyd-Warshall, k MUST be the outermost loop (intermediate vertex)!',
      ],
      timeComplexity: 'O(V+E) to O(V³)',
      spaceComplexity: 'O(V+E) / O(V²)',
      templateTitle: 'Lazy Min-Heap Dijkstra (Non-Negative)',
      templateCpp: `priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<>> pq;
vector<long long> dist(V, LLONG_MAX);
dist[src] = 0;
pq.push({0, src});
while (!pq.empty()) {
    auto [d, u] = pq.top(); pq.pop();
    if (d > dist[u]) continue; // stale entry!
    for (auto [v, w] : adj[u]) {
        if (d + w < dist[v]) {
            dist[v] = d + w;
            pq.push({dist[v], v});
        }
    }
}`,
      flowOverview: 'Always pop the closest unsettled vertex and ignore stale older distances.',
      flowSteps: [
        { step: 1, title: 'Skip Stale Entry', state: 'd > dist[u]', input: 'heap top', output: 'continue', detail: 'Avoids decrease-key complexity completely.', complexity: 'O(1)', intensity: 40 },
        { step: 2, title: 'Relax Edges', state: 'd + w < dist[v]', input: '(v, w)', output: 'push better', detail: 'Lock final distance once non-negative edge clears.', complexity: 'O((V+E) log V)', intensity: 94 },
      ],
    },
    {
      slug: 'mst-and-dsu',
      title: 'Minimum Spanning Tree & DSU (Union-Find)',
      subtitle: 'Path Compression · Union by Size · Prim & Kruskal',
      summary:
        'Connect all V vertices using V − 1 edges of minimum total weight via Kruskal (sort edges + DSU) or Prim (grow tree with min-heap).',
      intuition:
        'Disjoint Set Union tracks merged groups instantly: Path Compression flattens trees during find(), and Union by Size attaches the smaller tree under the larger — keeping height practically constant!',
      whenToUse: [
        'Dynamic connectivity / grouping components (Accounts Merge, Redundant Connection)',
        'Minimum Spanning Tree: Kruskal for sparse edges, Prim for dense graphs',
      ],
      keyInvariants: [
        'Kruskal stops as soon as (V − 1) edges are added.',
        'DSU merge returns false iff find(a) == find(b) (adding that edge creates a cycle!).',
      ],
      pitfalls: [
        'Forgetting to return par[x] = find(par[x]) loses path compression speedup.',
        'Running Kruskal without checking if graph is actually connected (check used == V − 1).',
      ],
      timeComplexity: 'O(E log E) Kruskal / O(α(V)) DSU',
      spaceComplexity: 'O(V + E)',
      templateTitle: 'Clean Reusable DSU Struct (C++)',
      templateCpp: `struct DSU {
    vector<int> par, sz;
    DSU(int n) : par(n), sz(n, 1) { iota(par.begin(), par.end(), 0); }
    int find(int x) { return par[x] == x ? x : par[x] = find(par[x]); }
    bool unite(int a, int b) {
        a = find(a); b = find(b);
        if (a == b) return false;
        if (sz[a] < sz[b]) swap(a, b);
        par[b] = a;
        sz[a] += sz[b];
        return true;
    }
};`,
      flowOverview: 'Sort edges lightest-first and accept any edge connecting two separate components.',
      flowSteps: [
        { step: 1, title: 'Sort Edges', state: 'ascending w', input: 'edge list', output: 'lightest first', detail: 'Greedy cut property guarantees safety.', complexity: 'O(E log E)', intensity: 50 },
        { step: 2, title: 'Unite Components', state: 'dsu.unite(u, v)', input: 'u, v', output: 'add w if merged', detail: 'Skips any edge that would form a cycle.', complexity: 'O(α(V))', intensity: 92 },
      ],
    },
    {
      slug: 'bridges-and-scc',
      title: 'Tarjan Bridges, APs & Kosaraju SCC',
      subtitle: 'Low-Link Values & Two-Pass Strongly Connected Components',
      summary:
        'Use discovery time tin[] and lowest reachable time low[] to spot single-point-of-failure edges (bridges) and nodes (articulation points) in one DFS — or run 2-pass Kosaraju for SCCs.',
      intuition:
        'An edge u → v is a bridge iff v\'s entire subtree has NO back-edge escaping above u (low[v] > tin[u]) — cutting u → v disconnects the graph!',
      whenToUse: [
        'Finding critical network links / single points of failure',
        'Condensing a directed graph into Strongly Connected Components (SCC DAG)',
      ],
      keyInvariants: [
        'Bridge condition: low[v] > tin[u] (strict >).',
        'Articulation point: low[v] >= tin[u] for non-root u; root needs >= 2 DFS children!',
      ],
      pitfalls: [
        'Using >= instead of > for bridges marks cycle edges touching u as bridges!',
        'Forgetting the separate root-children >= 2 rule for Articulation Points.',
      ],
      timeComplexity: 'O(V + E)',
      spaceComplexity: 'O(V + E)',
      templateTitle: 'Tarjan Bridge Check Core',
      templateCpp: `void dfs(int u, int par) {
    tin[u] = low[u] = timer++;
    for (int v : adj[u]) {
        if (v == par) continue;
        if (tin[v] != -1) {
            low[u] = min(low[u], tin[v]); // back-edge!
        } else {
            dfs(v, u);
            low[u] = min(low[u], low[v]);
            if (low[v] > tin[u]) bridges.push_back({u, v});
        }
    }
}`,
      flowOverview: 'Track earliest reachable ancestor time while backtracking DFS.',
      flowSteps: [
        { step: 1, title: 'Stamp Discovery', state: 'tin[u] = low[u] = t++', input: 'enter u', output: 'timestamps', detail: 'Every node records when DFS first arrived.', complexity: 'O(1)', intensity: 40 },
        { step: 2, title: 'Check Escape', state: 'low[v] > tin[u]', input: 'child v done', output: 'bridge found', detail: 'No back-edge bypassed edge u–v.', complexity: 'O(V+E)', intensity: 94 },
      ],
    },
  ],
  questions: [...coreGraphsQuestions, ...graphsExtraQuestions],
};
