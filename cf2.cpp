// SHUBHAM SHUKLA

#include<bits/stdc++.h>

using namespace std;

#define f(i,l,r) for(int i = l; i<r; i++)
#define f_(i,l,r) for (int i = l; i>r; i--)
#define pi pair<int, int>
#define vi vector<int>
#define vb vector<bool>
#define vvi vector<vi>
#define vvb vector<vb>
#define pr_q priority_queue
#define endl "\n"

void start_code()
{
    ios::ios_base::sync_with_stdio(0); 
    cin.tie(0); cout.tie(0);
}

class main2
{
    public : 
    void solve();
    // need not to destruct the shared_ptr
    ~main2(){};
};

int32_t main()
{
    start_code();
    int t = 1; cin >> t;
    while(t--)
    {
        main2 solution;
        solution.solve();
    }
    return 0;
}

void createTopo(vi &t, vvi &g)
{
    int v = t.size();

    queue<int> q;
    
    for(int i = 0; i < v; i ++)
    {
        if(t[i] == 0) q.push(i);
    }

    while(!q.empty())
    {
        auto curr = q.front(); q.pop();

        for(auto nodes : g[curr])
        {
            t[nodes] --;
            if(t[nodes] == 0) q.push(nodes);
        }
    }
}

vi ans;
int sum;
int par;
bool to_break = false;

void dfs(int node, vb &vis, vvi &g, vi &arr)
{
    for(auto it : g[node])
    {
        if(!vis[it])
        {
            vis[it] = true;
            arr.push_back(it);

            dfs(it, vis, g, arr);
            arr.pop_back();
        }
        else if(it == par)
        {
            int currSum = 0;
            for(auto it : arr) currSum += it;

            if(currSum < sum) sum = currSum, ans = arr;

        }
    }
}

void main2 :: solve()
{
    int v, e; cin >> v >> e;

    vi t1(v), t2(v);

    vvi g1(v), g2(v);

    for(int i = 0; i < e; i ++)
    {
        int a, b; cin >> a >> b;
        a --, b --;

        t1[b] ++, t2[a] ++;

        g1[a].push_back(b); g2[b].push_back(a);
    }   

    createTopo(t1, g1); createTopo(t2, g2);

    vi t(v);

    for(int i = 0; i < v; i ++) if(t1[i] != 0 && t2[i] != 0) t[i] = min(t1[i], t2[i]);

    sum = INT_MAX;

    for(int i = 0; i < v; i ++)
    {
        if(t[i] != 0)
        {
            par = i;
            vector<bool> vis(v, false);
            vi curr; curr.push_back(i);
            vis[i] = true;
            dfs(i, vis, g1, curr);
        }
    }

    sort(ans.begin(), ans.end());

    for(auto it : ans) cout << it + 1 << " "; 
    cout << endl;
}