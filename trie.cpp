#include <bits/stdc++.h>
using namespace std;

#define f(i, l, r) for(int i = l; i < r; i ++)

const int ALPHABET_SIZE = 2;

// trie node
struct TrieNode
{
    struct TrieNode *children[ALPHABET_SIZE];
    bool isEndOfWord;
};

struct TrieNode *getNode(void)
{
    struct TrieNode *pNode =  new TrieNode;

    pNode->isEndOfWord = false;

    for (int i = 0; i < ALPHABET_SIZE; i++)
        pNode->children[i] = NULL;

    return pNode;
}

void insert(struct TrieNode *root, int num, int bit)
{
    struct TrieNode *pCrawl = root;

    for(int i = bit; i >= 0; i --)
    {
        if(num & (1 << i))
        {
            int index = 1;

            if (!pCrawl->children[index])
                pCrawl->children[index] = getNode();

            pCrawl = pCrawl->children[index];
        }
        else
        {
            int index = 0;

            if (!pCrawl->children[index])
                pCrawl->children[index] = getNode();

            pCrawl = pCrawl->children[index];
        }
    }

    pCrawl->isEndOfWord = true;
}

int search(struct TrieNode *root, int num, int bit)
{
    struct TrieNode *pCrawl = root;
    int ans = 0;
    for (int i = bit; i >= 0; i --)
    {
        if(num & (1 << i))
        {
            int index = 1;

            if (pCrawl->children[index] != NULL)
            {
                ans += pow(2, i);
                pCrawl = pCrawl->children[index];
            }
            else 
            {
                if(pCrawl->children[0] != NULL)pCrawl = pCrawl->children[0];
                else return ans;
            }
        }
        else
        {
            int index = 0;

            if (pCrawl->children[index] != NULL)
            {
                ans += pow(2, i);
                pCrawl = pCrawl->children[index];
            }
            else
            {
                if(pCrawl->children[1] != NULL)pCrawl = pCrawl->children[1];
                else return ans;
            }
        }
    }

    return ans;
}

struct me
{
    int data = 1;
};

// Driver Code
int main()
{
    int n; cin>>n;
    int arr[n];

    int maxi = INT_MIN;

    f(i, 0, n){cin>>arr[i]; maxi = max(maxi, arr[i]);}

    int m; cin>>m;
    int brr[m];
    f(i, 0, m){cin>>brr[i]; maxi = max(maxi, brr[i]);}

    int bit = 0;
    while((1 << bit) < maxi)bit ++;
    bit --;3

    TrieNode* root = getNode();
    f(i, 0, n)
    {
        insert(root, arr[i], bit);
    }
    
    int ans = INT_MIN;
    f(i, 0, m)
    {
        brr[i] = ~brr[i];
        ans = max(ans, search(root, brr[i], bit));
    }

    cout<<ans<<endl;

    return 0;
}