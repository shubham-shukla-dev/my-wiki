#include<bits/stdc++.h>
using namespace std;

using ll= long long int;

#define endl '\n' 

#define fr(a,b,c) for(int a=b;a<c;a++)
#define md 998244353

int solve(int in,string &s,char p,int st,int &minst)
{
    if(in>=s.length())
    {
        if(st==minst)
        return 1;
        else
        return 0;
    };
    int ans=0;
    if(s[in]==p)
    {
        int a1=solve(in+1,s,p,st+1,minst);
        ans+=a1;
    }
    else
    {
        int a1=solve(in+1,s,p,st+1,minst);
        int a2=solve(in+1,s,s[in],st,minst);
        ans+=a1+a2;
    };
    return ans;
}

void solve(){
    string s;cin>>s;
        int minstp=0;
        vector<int>pr;
        int c=1;
        fr(i,1,s.length())
        {
            if(s[i]==s[i-1])
            {minstp++;c++;}
            else
            {   
                if(c>=2)
                pr.push_back(c);
                // cout<<c<<endl;
                c=1;
            }
            if(i==s.length()-1)
            {
                if(c>=2)
                pr.push_back(c);
            }
        };
        int sm=0;
        fr(i,0,pr.size())
        {sm+=pr[i];}
        int ed=2*pr.size();
        int ans=1;
        for(int i=sm;i>ed;i--)
        {
            ans=(ans*i)%md;
        };
        for(int i=ed;i>=2;i=i-2)
        {
            ans=(ans*i)%md;
        };
        cout<<minstp<<" "<<ans<<endl;
}

int main()
{
    ios_base::sync_with_stdio(0);
    cin.tie(0);cout.tie(0);

    int t;cin>>t;while(t--)
    solve();
    return 0;
}