// SHUBHAM SHUKLA

#include<bits/stdc++.h>
#include<ext/pb_ds/assoc_container.hpp>
#include<ext/pb_ds/tree_policy.hpp>

using namespace std;
using namespace __gnu_pbds;

#define int long long
#define ll long long
#define f(i,l,r) for(int i = l; i<r; i++)
#define f_(i,l,r) for (int i = l; i>r; i--)
#define pi pair<int, int>
#define vi vector<int>
#define vb vector<bool>
#define vvi vector<vi>
#define vvb vector<vb>
#define pr_q priority_queue
#define endl "\n"

#ifndef ONLINE_JUDGE
    #define debug(x) cerr << #x <<" "; _print(x); cerr << endl;
#else
    #define debug(x)
#endif

template <class T> void _print(T x){cerr << x ;}
template <class T, class V> void _print(pair <T, V> p) {cerr << "{"; _print(p.first); cerr << ","; _print(p.second); cerr << "}";}
template <class T> void _print(vector <T> v) {cerr << "[ "; for (T i : v) {_print(i); cerr << " ";} cerr << "]";}
template <class T> void _print(set <T> v) {cerr << "[ "; for (T i : v) {_print(i); cerr << " ";} cerr << "]";}
template <class T> void _print(unordered_set <T> v) {cerr << "[ "; for (T i : v) {_print(i); cerr << " ";} cerr << "]";}
template <class T> void _print(multiset <T> v) {cerr << "[ "; for (T i : v) {_print(i); cerr << " ";} cerr << "]";}
template <class T, class V> void _print(map <T, V> v) {cerr << "[ "; for (auto i : v) {_print(i); cerr << " ";} cerr << "]";}
template <class T, class V> void _print(unordered_map <T, V> v) {cerr << "[ "; for (auto i : v) {_print(i); cerr << " ";} cerr << "]";}
template <class T> void _print(stack <T> st) {cerr << "[ "; while(!st.empty()) {_print(st.top()); cerr << " "; st.pop();} cerr << "]";}
template <class T> void _print(queue <T> st) {cerr << "[ "; while(!st.empty()) {_print(st.front()); cerr << " "; st.pop();} cerr << "]";}
template <class T> void _print(pr_q <T> st) {cerr << "[ "; while(!st.empty()) {_print(st.top()); cerr << " "; st.pop();} cerr << "]";}

void start_code()
{
    ios::ios_base::sync_with_stdio(0);
    cin.tie(0); cout.tie(0);

    #ifndef ONLINE_JUDGE
        freopen("input.txt", "r", stdin);
        freopen("output.txt", "w", stdout);
        freopen("debug.txt", "w", stderr);
    #endif
}

const int mod = 1000000007;

typedef tree<int, null_type, less<int>, rb_tree_tag, tree_order_statistics_node_update> pbds;
#define fbo(x) find_by_order(x)
#define ofk(x) order_of_key(x)

class main2
{
    public :
    void solve();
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

bool comp(const pair<int, int>& lhs, const pair<int, int>& rhs) {
    return lhs.first < rhs.first;
}

int searchInRage(int &low, int &high, vector<int> &arr, int &key) {
        while(low <= high) {
            int mid = (low + high) / 2;
            
            if(arr[mid] == key) return mid;
            else if(arr[mid] < key) low = mid + 1;
            else high = mid - 1;
        }
        
        return -1;
    }
    
    int search(vector<int>& arr, int key) {
        // Code Here
        int pivot = -1;
        int start = 0;
        int n = arr.size() - 1;
        int low = 0, high = arr.size() - 1;
        
        int first = arr[0], last = arr[n];
        
        while(low <= high) {
            int mid = (low + high) >> 1;
            
            if(arr[mid] >= first) {
                low = mid + 1;
            } else if(arr[mid] <= last) {
                high = mid - 1;
            }
        }
        
        int idx = searchInRage(start, high, arr, key);
        int idx2 = searchInRage(low, n, arr, key);
        
        if(idx != -1) return idx;
        if(idx2 != -1) return idx2;
        return -1;
    }

void main2 :: solve()
{
    int n, k; cin >> n >> k;
    vi arr(n); f(i, 0, n) cin >> arr[i];
    cout << "answer is : " << search(arr, k) << endl;
}