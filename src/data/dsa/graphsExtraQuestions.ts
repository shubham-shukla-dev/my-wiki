import type { DsaQuestion } from './types';

export const graphsExtraQuestions: DsaQuestion[] = [
  // ── 4. shortest-path ──────────────────────────────────────────
  {
    id: 'shortest-path-unweighted',
    title: 'Shortest Path in Undirected Unweighted Graph',
    gfgUrl: 'https://www.geeksforgeeks.org/problems/shortest-path-in-undirected-graph-having-unit-distance/1',
    difficulty: 'Medium',
    pattern: 'BFS Shortest Distance',
    logicSlug: 'shortest-path',
    summary: 'Seed dist[src] = 0 in a queue and relax dist[v] = dist[u] + 1 for every unvisited neighbor.',
    problemStatement: 'Given an unweighted undirected graph and source src, return shortest distance to every vertex (−1 if unreachable).',
    exampleInput: 'V = 4, edges = [[0,1],[1,2],[0,3]], src = 0',
    exampleOutput: '[0, 1, 2, 1]',
    hints: ['Unweighted edges never need a priority_queue — plain BFS runs in O(V + E)!'],
    approaches: [
      { name: 'Queue BFS', tag: 'Optimal', time: 'O(V + E)', space: 'O(V)', explanation: 'First time visiting v is strictly shortest.' },
    ],
    keyTakeaway: 'When all edge weights equal 1, BFS beats Dijkstra by dropping the log V factor.',
    timeComplexity: 'O(V + E)',
    spaceComplexity: 'O(V)',
    codeCpp: `vector<int> shortestPath(vector<vector<int>>& adj, int src) {
    int V = adj.size();
    vector<int> dist(V, -1);
    queue<int> q;
    dist[src] = 0;
    q.push(src);
    while (!q.empty()) {
        int u = q.front(); q.pop();
        for (int v : adj[u]) {
            if (dist[v] == -1) {
                dist[v] = dist[u] + 1;
                q.push(v);
            }
        }
    }
    return dist;
}`,
  },
  {
    id: 'word-ladder-bfs',
    title: 'Word Ladder (Shortest Transformation)',
    lcNumber: 127,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/word-ladder/1',
    leetcodeUrl: 'https://leetcode.com/problems/word-ladder/',
    difficulty: 'Hard',
    pattern: 'Implicit Graph BFS',
    logicSlug: 'shortest-path',
    summary: 'Try mutating each letter to \'a\'..\'z\', check membership in a HashSet, and erase visited words immediately.',
    problemStatement: 'Return the shortest sequence length from beginWord to endWord changing 1 letter at a time using dictionary words (or 0).',
    exampleInput: 'begin = "hit", end = "cog", list = ["hot","dot","dog","lot","log","cog"]',
    exampleOutput: '5',
    hints: ['Erasing a matched word from unordered_set acts directly as visited[]!'],
    approaches: [
      { name: 'BFS + 26-Letter Mutate', tag: 'Optimal', time: 'O(N · L · 26)', space: 'O(N · L)', explanation: 'Much faster than building O(N²·L) pairwise edges.' },
    ],
    keyTakeaway: 'Generating 26·L candidate neighbors beats checking all N words when N is large.',
    timeComplexity: 'O(N · L · 26)',
    spaceComplexity: 'O(N · L)',
    codeCpp: `int ladderLength(string beginWord, string endWord, vector<string>& wordList) {
    unordered_set<string> dict(wordList.begin(), wordList.end());
    if (!dict.count(endWord)) return 0;
    queue<pair<string, int>> q;
    q.push({beginWord, 1});
    dict.erase(beginWord);
    while (!q.empty()) {
        auto [w, steps] = q.front(); q.pop();
        if (w == endWord) return steps;
        for (size_t i = 0; i < w.size(); i++) {
            char orig = w[i];
            for (char c = 'a'; c <= 'z'; c++) {
                w[i] = c;
                if (dict.count(w)) {
                    dict.erase(w);
                    q.push({w, steps + 1});
                }
            }
            w[i] = orig;
        }
    }
    return 0;
}`,
  },
  {
    id: 'dijkstra-algorithm',
    title: 'Dijkstra\'s Shortest Path Algorithm',
    lcNumber: 743,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/implementing-dijkstra-set-1-adjacency-matrix/1',
    leetcodeUrl: 'https://leetcode.com/problems/network-delay-time/',
    difficulty: 'Medium',
    pattern: 'Min-Heap Relaxation',
    logicSlug: 'shortest-path',
    summary: 'Pop the smallest tentative distance from a min-heap, skip stale pops, and relax outgoing non-negative edges.',
    problemStatement: 'Given a weighted graph with non-negative edge weights and source src, compute the shortest distance from src to every vertex.',
    exampleInput: 'V = 3, edges = [(0,1,4),(0,2,1),(2,1,2)], src = 0',
    exampleOutput: '[0, 3, 1]',
    hints: ['Skip stale entries via if (d > dist[u]) continue;'],
    approaches: [
      { name: 'Lazy Min-Heap Dijkstra', tag: 'Optimal', time: 'O((V + E) log V)', space: 'O(V + E)', explanation: 'Handles sparse graphs fast without decrease-key.' },
    ],
    keyTakeaway: 'Dijkstra is strictly for non-negative edge weights (w >= 0).',
    timeComplexity: 'O((V + E) log V)',
    spaceComplexity: 'O(V + E)',
    codeCpp: `vector<long long> dijkstra(int V, vector<vector<pair<int,int>>>& adj, int src) {
    vector<long long> dist(V, LLONG_MAX);
    priority_queue<pair<long long,int>, vector<pair<long long,int>>, greater<>> pq;
    dist[src] = 0;
    pq.push({0, src});
    while (!pq.empty()) {
        auto [d, u] = pq.top(); pq.pop();
        if (d > dist[u]) continue;
        for (auto [v, w] : adj[u]) {
            if (d + w < dist[v]) {
                dist[v] = d + w;
                pq.push({dist[v], v});
            }
        }
    }
    return dist;
}`,
  },
  {
    id: 'cheapest-flights-k-stops',
    title: 'Cheapest Flights Within K Stops',
    lcNumber: 787,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/cheapest-flights-within-k-stops/1',
    leetcodeUrl: 'https://leetcode.com/problems/cheapest-flights-within-k-stops/',
    difficulty: 'Medium',
    pattern: 'Layered Bellman / Queue',
    logicSlug: 'shortest-path',
    summary: 'Relax edges layer-by-layer for exactly (k + 1) rounds using a snapshot copy so no path uses extra stops!',
    problemStatement: 'Find the cheapest price from src to dst using at most k intermediate stops, or −1 if unreachable.',
    exampleInput: 'n=4, flights=[[0,1,100],[1,2,100],[2,0,100],[1,3,600],[2,3,200]], src=0, dst=3, k=1',
    exampleOutput: '700',
    hints: ['Plain Dijkstra greedily drops a slightly pricier path that uses fewer stops!'],
    approaches: [
      { name: '(k + 1)-Round Bellman Relaxation', tag: 'Optimal', time: 'O(k · E)', space: 'O(V)', explanation: 'Copying dist into next guarantees strictly <= k stops.' },
    ],
    keyTakeaway: 'When edges have a stop limit k, run (k + 1) snapshot relaxations (Bellman-Ford style).',
    timeComplexity: 'O(k · E)',
    spaceComplexity: 'O(V)',
    codeCpp: `int findCheapestPrice(int n, vector<vector<int>>& flights, int src, int dst, int k) {
    const int INF = 1e9;
    vector<int> dist(n, INF);
    dist[src] = 0;
    for (int step = 0; step <= k; step++) {
        vector<int> next = dist;
        for (const auto& f : flights) {
            if (dist[f[0]] < INF && dist[f[0]] + f[2] < next[f[1]]) {
                next[f[1]] = dist[f[0]] + f[2];
            }
        }
        dist = move(next);
    }
    return dist[dst] == INF ? -1 : dist[dst];
}`,
  },
  {
    id: 'bellman-ford-algo',
    title: 'Bellman-Ford (Negative Weights & Cycle Check)',
    gfgUrl: 'https://www.geeksforgeeks.org/problems/distance-from-the-source-bellman-ford-algorithm/1',
    difficulty: 'Medium',
    pattern: 'V−1 Edge Relaxations',
    logicSlug: 'shortest-path',
    summary: 'Relax every edge V − 1 times; if an edge relaxes on pass V, a negative cycle is reachable from src.',
    problemStatement: 'Compute shortest paths from src allowing negative edge weights, returning {-1} if a reachable negative cycle exists.',
    exampleInput: 'V = 3, edges = [[0,1,5],[1,2,-2],[2,0,-4]], src = 0',
    exampleOutput: '[-1] (negative cycle)',
    hints: ['Guard dist[u] != INF before adding w so unreachable nodes never corrupt neighbors!'],
    approaches: [
      { name: 'Bellman-Ford', tag: 'Optimal', time: 'O(V · E)', space: 'O(V)', explanation: 'Safely handles negative weights and catches negative cycles.' },
    ],
    keyTakeaway: 'The longest simple path has at most V − 1 edges — any improvement on pass V proves a negative cycle.',
    timeComplexity: 'O(V · E)',
    spaceComplexity: 'O(V)',
    codeCpp: `vector<int> bellmanFord(int V, vector<vector<int>>& edges, int src) {
    const int INF = 1e8;
    vector<int> dist(V, INF);
    dist[src] = 0;
    for (int i = 0; i < V - 1; i++) {
        for (const auto& e : edges) {
            int u = e[0], v = e[1], w = e[2];
            if (dist[u] != INF && dist[u] + w < dist[v]) dist[v] = dist[u] + w;
        }
    }
    for (const auto& e : edges) {
        int u = e[0], v = e[1], w = e[2];
        if (dist[u] != INF && dist[u] + w < dist[v]) return {-1};
    }
    return dist;
}`,
  },
  {
    id: 'floyd-warshall-algo',
    title: 'Floyd-Warshall (All-Pairs Shortest Path)',
    gfgUrl: 'https://www.geeksforgeeks.org/problems/implementing-floyd-warshall2042/1',
    difficulty: 'Medium',
    pattern: 'DP Over Intermediate k',
    logicSlug: 'shortest-path',
    summary: 'Relax dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j]) with intermediate vertex k in the OUTER loop.',
    problemStatement: 'Compute shortest distances between every pair of vertices (i, j) in-place (V typically <= 400).',
    exampleInput: '3×3 adjacency matrix with -1 meaning unreachable',
    exampleOutput: 'All-pairs shortest distance matrix',
    hints: ['Check diagonal dist[i][i] < 0 after finishing to detect negative cycles!'],
    approaches: [
      { name: '3-Loop All-Pairs DP', tag: 'Optimal', time: 'O(V³)', space: 'O(1) extra', explanation: 'Simplest algorithm for dense graphs when V <= 400.' },
    ],
    keyTakeaway: 'Never put k inside i and j — k MUST be the outermost loop.',
    timeComplexity: 'O(V³)',
    spaceComplexity: 'O(1) extra',
    codeCpp: `void floydWarshall(vector<vector<int>>& dist) {
    int V = dist.size();
    const int INF = 1e8;
    for (int k = 0; k < V; k++) {
        for (int i = 0; i < V; i++) {
            for (int j = 0; j < V; j++) {
                if (dist[i][k] < INF && dist[k][j] < INF) {
                    dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j]);
                }
            }
        }
    }
}`,
  },

  // ── 5. mst-and-dsu ────────────────────────────────────────────
  {
    id: 'minimum-spanning-tree',
    title: 'Minimum Spanning Tree (Kruskal & Prim)',
    lcNumber: 1584,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/minimum-spanning-tree/1',
    leetcodeUrl: 'https://leetcode.com/problems/min-cost-to-connect-all-points/',
    difficulty: 'Medium',
    pattern: 'Kruskal + DSU / Prim',
    logicSlug: 'mst-and-dsu',
    summary: 'Sort edges by weight ascending and merge distinct components via DSU until V − 1 edges connect the graph.',
    problemStatement: 'Find the minimum total edge weight needed to connect all vertices of a weighted undirected graph.',
    exampleInput: 'V = 3, edges = [(0,1,5),(1,2,3),(0,2,1)]',
    exampleOutput: '4 (edges 0–2 and 1–2)',
    hints: ['Skip edges whose endpoints share the same DSU root (they form a cycle!).'],
    approaches: [
      { name: 'Kruskal + DSU (sparse)', tag: 'Optimal', time: 'O(E log E)', space: 'O(V + E)', explanation: 'Cleanest MST when you already have an edge list.' },
      { name: 'Prim Min-Heap (dense)', tag: 'Optimal', time: 'O(E log V)', space: 'O(V + E)', explanation: 'Grows one connected tree outward from vertex 0.' },
    ],
    keyTakeaway: 'Kruskal + DSU reuses the exact same 12-line DSU struct across dozens of graph problems.',
    timeComplexity: 'O(E log E)',
    spaceComplexity: 'O(V + E)',
    codeCpp: `int kruskalMST(int V, vector<array<int, 3>>& edges) { // {w, u, v}
    sort(edges.begin(), edges.end());
    vector<int> par(V), sz(V, 1);
    iota(par.begin(), par.end(), 0);
    auto find = [&](auto&& self, int x) -> int {
        return par[x] == x ? x : par[x] = self(self, par[x]);
    };
    int cost = 0, used = 0;
    for (auto [w, u, v] : edges) {
        u = find(find, u); v = find(find, v);
        if (u == v) continue;
        if (sz[u] < sz[v]) swap(u, v);
        par[v] = u; sz[u] += sz[v];
        cost += w;
        if (++used == V - 1) break;
    }
    return cost;
}`,
  },
  {
    id: 'accounts-merge-dsu',
    title: 'Accounts Merge (DSU Grouping)',
    lcNumber: 721,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/account-merge/1',
    leetcodeUrl: 'https://leetcode.com/problems/accounts-merge/',
    difficulty: 'Medium',
    pattern: 'DSU Equivalence Classes',
    logicSlug: 'mst-and-dsu',
    summary: 'Map each email to the first account index that owns it; union any account that shares an existing email.',
    problemStatement: 'Merge user accounts that share at least one common email and return each merged account with sorted unique emails.',
    exampleInput: '[["John","a@m","b@m"],["John","b@m","c@m"],["Mary","m@m"]]',
    exampleOutput: '[["John","a@m","b@m","c@m"],["Mary","m@m"]]',
    hints: ['Unite account IDs (0..n−1) rather than strings for super-fast integer DSU!'],
    approaches: [
      { name: 'Email → Owner Map + DSU', tag: 'Optimal', time: 'O(total · log)', space: 'O(total)', explanation: 'Groups emails by DSU root owner and sorts each bucket.' },
    ],
    keyTakeaway: 'Whenever items share a link and ask to "merge transitive groups", reach for DSU.',
    timeComplexity: 'O(E log E)',
    spaceComplexity: 'O(E)',
    codeCpp: `vector<vector<string>> accountsMerge(vector<vector<string>>& acc) {
    int n = acc.size();
    vector<int> par(n), sz(n, 1);
    iota(par.begin(), par.end(), 0);
    auto find = [&](auto&& self, int x) -> int { return par[x] == x ? x : par[x] = self(self, par[x]); };
    auto unite = [&](int a, int b) {
        a = find(find, a); b = find(find, b);
        if (a == b) return;
        if (sz[a] < sz[b]) swap(a, b);
        par[b] = a; sz[a] += sz[b];
    };
    unordered_map<string, int> owner;
    for (int i = 0; i < n; i++) {
        for (size_t j = 1; j < acc[i].size(); j++) {
            const string& mail = acc[i][j];
            if (auto it = owner.find(mail); it != owner.end()) unite(i, it->second);
            else owner[mail] = i;
        }
    }
    unordered_map<int, vector<string>> groups;
    for (auto& [mail, i] : owner) groups[find(find, i)].push_back(mail);
    vector<vector<string>> res;
    for (auto& [root, mails] : groups) {
        sort(mails.begin(), mails.end());
        mails.insert(mails.begin(), acc[root][0]);
        res.push_back(move(mails));
    }
    return res;
}`,
  },

  // ── 6. bridges-and-scc ────────────────────────────────────────
  {
    id: 'tarjan-bridges-critical',
    title: 'Bridges / Critical Connections in a Network',
    lcNumber: 1192,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/bridge-edge-in-graph/1',
    leetcodeUrl: 'https://leetcode.com/problems/critical-connections-in-a-network/',
    difficulty: 'Hard',
    pattern: 'Tarjan Low-Link',
    logicSlug: 'bridges-and-scc',
    summary: 'Track discovery time tin[] and earliest reachable time low[]; edge (u, v) is a bridge iff low[v] > tin[u].',
    problemStatement: 'Return all critical edges whose removal disconnects an undirected network.',
    exampleInput: 'n = 4, connections = [[0,1],[1,2],[2,0],[1,3]]',
    exampleOutput: '[[1, 3]]',
    hints: ['Skip the edge returning to your immediate parent!'],
    approaches: [
      { name: 'Tarjan One-Pass DFS', tag: 'Optimal', time: 'O(V + E)', space: 'O(V + E)', explanation: 'Spots every single bridge in one linear traversal.' },
    ],
    keyTakeaway: 'Bridge check uses strict > (low[v] > tin[u]).',
    timeComplexity: 'O(V + E)',
    spaceComplexity: 'O(V + E)',
    codeCpp: `vector<vector<int>> criticalConnections(int n, vector<vector<int>>& edges) {
    vector<vector<int>> adj(n), bridges;
    for (auto& e : edges) { adj[e[0]].push_back(e[1]); adj[e[1]].push_back(e[0]); }
    vector<int> tin(n, -1), low(n, 0);
    int timer = 0;
    auto dfs = [&](auto&& self, int u, int par) -> void {
        tin[u] = low[u] = timer++;
        for (int v : adj[u]) {
            if (v == par) continue;
            if (tin[v] != -1) low[u] = min(low[u], tin[v]);
            else {
                self(self, v, u);
                low[u] = min(low[u], low[v]);
                if (low[v] > tin[u]) bridges.push_back({u, v});
            }
        }
    };
    for (int i = 0; i < n; i++) if (tin[i] == -1) dfs(dfs, i, -1);
    return bridges;
}`,
  },
  {
    id: 'tarjan-articulation-point',
    title: 'Articulation Points (Cut Vertices)',
    gfgUrl: 'https://www.geeksforgeeks.org/problems/articulation-point-1/1',
    difficulty: 'Hard',
    pattern: 'Tarjan Low-Link AP',
    logicSlug: 'bridges-and-scc',
    summary: 'Non-root u is a cut vertex if any child v has low[v] >= tin[u]; root is a cut vertex iff it has >= 2 DFS children.',
    problemStatement: 'Find all vertices whose removal increases the number of connected components in an undirected graph.',
    exampleInput: 'V = 5, edges = [(0,1),(1,4),(2,3),(2,4),(3,4)]',
    exampleOutput: '[1, 4]',
    hints: ['Store answers in a boolean mark[u] array so a vertex with multiple cut children prints only ONCE!'],
    approaches: [
      { name: 'Tarjan AP DFS', tag: 'Optimal', time: 'O(V + E)', space: 'O(V + E)', explanation: 'One linear traversal identifies every cut vertex.' },
    ],
    keyTakeaway: 'AP uses >= (with separate root child count >= 2), while Bridge uses strict >.',
    timeComplexity: 'O(V + E)',
    spaceComplexity: 'O(V + E)',
    codeCpp: `vector<int> articulationPoints(int V, vector<vector<int>>& adj) {
    vector<int> tin(V, -1), low(V, 0), isAP(V, 0);
    int timer = 0;
    auto dfs = [&](auto&& self, int u, int par) -> void {
        tin[u] = low[u] = timer++;
        int children = 0;
        for (int v : adj[u]) {
            if (v == par) continue;
            if (tin[v] != -1) low[u] = min(low[u], tin[v]);
            else {
                children++;
                self(self, v, u);
                low[u] = min(low[u], low[v]);
                if (par != -1 && low[v] >= tin[u]) isAP[u] = 1;
            }
        }
        if (par == -1 && children > 1) isAP[u] = 1;
    };
    for (int i = 0; i < V; i++) if (tin[i] == -1) dfs(dfs, i, -1);
    vector<int> res;
    for (int i = 0; i < V; i++) if (isAP[i]) res.push_back(i);
    return res.empty() ? vector<int>{-1} : res;
}`,
  },
  {
    id: 'kosaraju-scc',
    title: 'Strongly Connected Components (Kosaraju)',
    gfgUrl: 'https://www.geeksforgeeks.org/problems/strongly-connected-components-kosarajus-algo/1',
    difficulty: 'Hard',
    pattern: '2-Pass Reverse DFS',
    logicSlug: 'bridges-and-scc',
    summary: 'Sort nodes by DFS finish time, reverse every edge, then run DFS in reverse finish order to count each SCC.',
    problemStatement: 'Count the number of Strongly Connected Components in a directed graph (every node reachable from every other node inside an SCC).',
    exampleInput: 'V = 5, edges = [(0,2),(2,1),(1,0),(0,3),(3,4)]',
    exampleOutput: '3 ([0,1,2], [3], [4])',
    hints: ['Reversing all edges traps DFS strictly inside one sink SCC at a time!'],
    approaches: [
      { name: 'Kosaraju 2-Pass DFS', tag: 'Optimal', time: 'O(V + E)', space: 'O(V + E)', explanation: 'Simple and easier to code under pressure than Tarjan SCC.' },
    ],
    keyTakeaway: 'Push vertices to order[] on DFS exit; pop from the back on the transposed graph.',
    timeComplexity: 'O(V + E)',
    spaceComplexity: 'O(V + E)',
    codeCpp: `int kosaraju(vector<vector<int>>& adj) {
    int V = adj.size();
    vector<int> vis(V, 0), order;
    auto dfs1 = [&](auto&& self, int u) -> void {
        vis[u] = 1;
        for (int v : adj[u]) if (!vis[v]) self(self, v);
        order.push_back(u);
    };
    for (int i = 0; i < V; i++) if (!vis[i]) dfs1(dfs1, i);

    vector<vector<int>> rev(V);
    for (int u = 0; u < V; u++)
        for (int v : adj[u]) rev[v].push_back(u);

    fill(vis.begin(), vis.end(), 0);
    auto dfs2 = [&](auto&& self, int u) -> void {
        vis[u] = 1;
        for (int v : rev[u]) if (!vis[v]) self(self, v);
    };
    int sccs = 0;
    for (int i = V - 1; i >= 0; i--) {
        if (!vis[order[i]]) { sccs++; dfs2(dfs2, order[i]); }
    }
    return sccs;
}`,
  },
];
