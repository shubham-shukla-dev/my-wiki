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
#define MOD (int)1000000007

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


void solve()
{
    int k = 5;
    int n = 0;

    while(k>=n && n>=0)cout<<n++<<" ";
}


int32_t main()
{
    start_code();
    int t = 1; //cin>>t;
    while(t--)
    {
        solve();
    }
    return 0;
}