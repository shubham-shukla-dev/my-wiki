#include <bits/stdc++.h>
// #include "class1.cpp"

using namespace std;

#define int long long
#define f(i,l,r) for(int i = l; i<r; i++)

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
class Actor {
    public:
    void first()
    {
        cout << "I am actor first" << endl;
    }
    void acting()
    {
        cout << "I am actor" << endl;
    }
};

class Human {
    public:
    void first()
    {
        cout << "I am human first" << endl;
    }
    void humanity ()
    {
        cout << "I am human" << endl;
    }
};

class man: public Human, public Actor{
    public :
    void manity()
    {
        cout << "I am man" << endl;
    }
};

class boy: public man {
    public :
    void nature ()
    {
        cout << "I am boy child" << endl;
    }
};

class girl: public man {
    public:
    void nature()
    {
        cout << "I am girl child" << endl;
    }
};

signed main()
{
    try
    {
        start_code();

        man m;
        m.Human::first();

        boy b;
        b.acting();
        b.manity();
        b.nature();

        girl g;
        g.acting();
        g.manity();
        g.nature();

    }
    catch(exception e)
    {
        cout << "Error in main: " << e.what() << endl;
    }
    return 0;
}