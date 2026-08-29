#include<bits/stdc++.h>
using namespace std;

#define f(i,l,r) for(int i = l; i<r; i++)

void inputOutputTemplate()
{
    ios::ios_base::sync_with_stdio(0);
    cin.tie(0); cout.tie(0);

    #ifndef ONLINE_JUDGE
    freopen("input.txt", "r", stdin);
    freopen("output.txt", "w", stdout);
    #endif
}

void startCode(){
    for(int i = 0; i < 26; i ++) {

        cout << "<!-- Page break before the image -->" << endl << "<div style=\"page-break-after: always;\"></div>" << endl;

        cout << "<div style=\"display: flex; justify-content: center; align-items: center; min-height: 80%;\">" << endl;
        cout << " " << "<img src=\"source/" << (char) ('A' + i) << ".jpeg\" alt=\"Centered Image\" style=\"max-width: 80%; height: auto;\">" << endl;

        cout << "</div>" << endl;

        cout << "<!-- Page break after the image -->" << endl << "<div style=\"page-break-after: always;\"></div>" << endl;
    }
}

int main()
{
    inputOutputTemplate();
    startCode();
    return 0;
}