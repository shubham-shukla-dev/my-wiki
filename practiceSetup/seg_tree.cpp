#include<bits/stdc++.h>
#include<ext/pb_ds/assoc_container.hpp>
#include<ext/pb_ds/tree_policy.hpp>

using namespace std;
using namespace __gnu_pbds;

#define f(i,l,r) for(int i = l; i<r; i++)
#define f_(i,l,r) for (int i = l; i>r; i--)
#define int long long
#define ll long long
#define pi pair<int, int>
#define vi vector<int>
#define vb vector<bool>
#define vvi vector<vi>
#define vvb vector<vb>
const int mod = 1000000007;

typedef tree<int, null_type, less<int>, rb_tree_tag, tree_order_statistics_node_update> PBDS;
#define fbo(x) find_by_order(x)
#define ofk(x) order_of_key(x)

void start_code()
{
    ios::ios_base::sync_with_stdio(0); 
    cin.tie(0); cout.tie(0);

    #ifndef ONLINE_JUDGE
    freopen("input.txt", "r", stdin);
    freopen("output.txt", "w", stdout);
    #endif
}

struct segment_tree
{
    vi a; vector<pair<int, int>> tr;

    segment_tree(int n)
    {
        a.assign(n, 0);
        tr.assign(4*n, {INT_MIN, INT_MIN});
    }

    void build(int node, int st, int end)
    {
        if(st == end){tr[node] = {a[st], INT_MIN}; return;}
        int mid = st + ((end - st)>>1);
        build(2*node + 1, st, mid); build(2*node + 2, mid + 1, end);
        pi a1 = tr[2*node + 1], a2 = tr[2*node + 2];
        vector<int> arr({a1.first, a1.second, a2.first, a2.second});
        sort(arr.begin(), arr.end());

        tr[node] = {arr[3], arr[2]};
    }

    int query(int node, int st, int end, int l, int r)
    {
        if(st > r || end < l)return 0;
        if(st >= l && end <= r)return tr[node];

        int mid = st + ((end - st)>>1);

        pi a1 = query(2*node + 1, st, mid, l, r);
        pi a2 = query(2*node + 2, mid + 1, end, l, r);

        vector<int> arr({a1.first, a1.second, a2.first, a2.second});

        return {arr[3], arr[2]};
    }

    void update(int node, int st, int end, int l, int r, int val)
    {
        if(st == end)
        {
            a[st] += val, tr[node] = {tr[node].first + val, INT_MIN};
            return;
        }

        int mid = st + ((end - st)>>1);
        if(st > r || end < l)return;
        else if(r <= mid)update(2*node + 1, st, mid, l, r, val);
        else if(l > mid)update(2*node + 2, mid + 1, end, l, r, val);
        else
        {
            update(2*node + 1, st, mid, l, mid, val);
            update(2*node + 2, mid+1, end, mid+1, r, val);
        }

        vi arr = {tr[2*node+1].first, tr[2*node+1].second, tr[2*node + 2].first, tr[2*node + 2].second};
        sort(arr.begin(), arr.end());
        tr[node] = {arr[3], arr[2]};
    }
};

void solve()
{
    int n, m;cin>>n>>m;
    segment_tree seg(n);

    f(i, 0, n)cin>>seg.a[i];

    seg.build(0, 0, n-1);

    for(int i = 0; i < 9; i ++)cout<<seg.tr[i].first<<" "<<seg.tr[i].second<<endl;
    seg.update(0, 0, n-1, 2, 3, 2);
    cout<<endl;
    for(int i = 0; i < 9; i ++)cout<<seg.tr[i].first<<" "<<seg.tr[i].second<<endl;
}


int32_t main()
{
    start_code();
    // int t = 1; cin>>t;
    // while(t--)
    {
        solve();
    }
    return 0;
}