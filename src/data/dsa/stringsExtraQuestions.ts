import type { DsaQuestion } from './types';

export const stringsExtraQuestions: DsaQuestion[] = [
  // ── 3. palindromes ────────────────────────────────────────────
  {
    id: 'longest-palindromic-substring',
    title: 'Longest Palindromic Substring',
    lcNumber: 5,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/longest-palindrome-in-a-string0411/1',
    leetcodeUrl: 'https://leetcode.com/problems/longest-palindromic-substring/',
    difficulty: 'Medium',
    pattern: 'Expand / Manacher',
    logicSlug: 'palindromes',
    summary: 'Expand outward from every odd and even center in O(n²)/O(1), or use Manacher for strict O(n).',
    problemStatement:
      'Given a string s, return the longest contiguous substring that is a palindrome.',
    exampleInput: 's = "babad"',
    exampleOutput: '"bab" (or "aba")',
    hints: [
      'Test both center (i, i) for odd length and (i, i + 1) for even length.',
      'For constraints up to 10⁶, switch to Manacher\'s Algorithm.',
    ],
    approaches: [
      {
        name: 'Check All Substrings',
        tag: 'Brute',
        time: 'O(n³)',
        space: 'O(1)',
        explanation: 'Pick every (i, j) pair and scan to verify palindrome.',
      },
      {
        name: 'Expand Around Center',
        tag: 'Better',
        time: 'O(n²)',
        space: 'O(1)',
        explanation: 'Grow outward from all 2n − 1 centers with zero extra memory.',
      },
      {
        name: 'Manacher\'s Algorithm',
        tag: 'Optimal',
        time: 'O(n)',
        space: 'O(n)',
        explanation: 'Pad with "#" and copy already-computed mirror radii inside [c-p[c], r].',
      },
    ],
    keyTakeaway: 'Expand Around Center is the cleanest interview pick; Manacher wins when n is huge.',
    timeComplexity: 'O(n²) / O(n)',
    spaceComplexity: 'O(1) / O(n)',
    codeCpp: `string longestPalindrome(string s) {
    int n = s.size(), bestStart = 0, bestLen = 1;
    auto expand = [&](int l, int r) {
        while (l >= 0 && r < n && s[l] == s[r]) { l--; r++; }
        int len = r - l - 1;
        if (len > bestLen) { bestLen = len; bestStart = l + 1; }
    };
    for (int i = 0; i < n; i++) {
        expand(i, i);     // odd length
        expand(i, i + 1); // even length
    }
    return s.substr(bestStart, bestLen);
}`,
  },
  {
    id: 'palindromic-substrings-count',
    title: 'Count All Palindromic Substrings',
    lcNumber: 647,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/count-all-palindromic-sub-string-in-a-given-string0652/1',
    leetcodeUrl: 'https://leetcode.com/problems/palindromic-substrings/',
    difficulty: 'Medium',
    pattern: 'Expand Around Center',
    logicSlug: 'palindromes',
    summary: 'Every successful outward expansion from a center adds 1 palindromic substring.',
    problemStatement:
      'Given a string s, count how many substrings inside it are palindromes (different start/end indices count separately).',
    exampleInput: 's = "aaa"',
    exampleOutput: '6 ("a","a","a","aa","aa","aaa")',
    hints: [
      'A single expand helper returns the count of palindromes around (l, r).',
      'Sum expand(i, i) + expand(i, i + 1) across every index i.',
    ],
    approaches: [
      {
        name: 'Expand From Every Center',
        tag: 'Optimal',
        time: 'O(n²)',
        space: 'O(1)',
        explanation: 'Increment count every time s[l] == s[r] while expanding.',
      },
    ],
    keyTakeaway: 'Manacher can even count all palindromes in O(n) by summing ceil(p[i] / 2) over every center.',
    timeComplexity: 'O(n²)',
    spaceComplexity: 'O(1)',
    codeCpp: `int countSubstrings(string s) {
    int n = s.size(), total = 0;
    auto expand = [&](int l, int r) {
        while (l >= 0 && r < n && s[l] == s[r]) {
            total++;
            l--;
            r++;
        }
    };
    for (int i = 0; i < n; i++) {
        expand(i, i);
        expand(i, i + 1);
    }
    return total;
}`,
  },
  {
    id: 'min-chars-front-palindrome',
    title: 'Minimum Characters Added at Front for Palindrome',
    gfgUrl: 'https://www.geeksforgeeks.org/problems/minimum-characters-to-be-added-at-front-to-make-string-palindrome--170647/1',
    difficulty: 'Hard',
    pattern: 'KMP LPS Trick',
    logicSlug: 'palindromes',
    summary: 'Find the longest palindromic prefix using LPS on s + "#" + reverse(s).',
    problemStatement:
      'Given a string s, find the minimum number of characters you must add to the front of s to turn the entire string into a palindrome.',
    exampleInput: 's = "abc"',
    exampleOutput: '2 (prepend "cb" → "cbabc")',
    hints: [
      'Keeping the longest palindromic prefix saves the most characters.',
      'Build combined = s + "#" + reverse(s); its last LPS value equals that exact prefix length!',
    ],
    approaches: [
      {
        name: 'Shrink Right End & Check',
        tag: 'Brute',
        time: 'O(n²)',
        space: 'O(1)',
        explanation: 'Repeatedly test whether prefix s[0..r] is a palindrome.',
      },
      {
        name: 'LPS on s + "#" + reverse(s)',
        tag: 'Optimal',
        time: 'O(n)',
        space: 'O(n)',
        explanation: 'A prefix matching a suffix of reverse(s) is literally a palindromic prefix of s.',
      },
    ],
    keyTakeaway: 'Combining s + "#" + rev(s) turns prefix-palindrome detection into a 10-line LPS call.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    codeCpp: `int minChar(string& s) {
    string rev = s;
    reverse(rev.begin(), rev.end());
    string comb = s + '#' + rev;
    int m = comb.size();
    vector<int> lps(m, 0);
    for (int i = 1, len = 0; i < m; ) {
        if (comb[i] == comb[len]) lps[i++] = ++len;
        else if (len) len = lps[len - 1];
        else lps[i++] = 0;
    }
    return (int)s.size() - lps[m - 1];
}`,
  },
  {
    id: 'shortest-palindrome',
    title: 'Shortest Palindrome by Prepending Characters',
    lcNumber: 214,
    leetcodeUrl: 'https://leetcode.com/problems/shortest-palindrome/',
    difficulty: 'Hard',
    pattern: 'KMP LPS Trick',
    logicSlug: 'palindromes',
    summary: 'Compute longest palindromic prefix with LPS, then prepend the reversed remaining suffix.',
    problemStatement:
      'Given a string s, convert it to a palindrome by adding characters in front of it. Return the shortest palindrome possible.',
    exampleInput: 's = "aacecaaa"',
    exampleOutput: '"aaacecaaa"',
    hints: [
      'Same core idea as Min Characters at Front: find palLen = lps.back() of s + "#" + rev(s).',
      'The missing front piece is rev.substr(0, s.size() - palLen).',
    ],
    approaches: [
      {
        name: 'KMP on s + "#" + reverse(s)',
        tag: 'Optimal',
        time: 'O(n)',
        space: 'O(n)',
        explanation: 'Prepend the reversed leftover suffix directly before s.',
      },
    ],
    keyTakeaway: 'The "#" separator stops LPS from crossing the middle and producing a prefix longer than |s|.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    codeCpp: `string shortestPalindrome(string s) {
    if (s.empty()) return "";
    string rev = s;
    reverse(rev.begin(), rev.end());
    string comb = s + '#' + rev;
    int m = comb.size();
    vector<int> lps(m, 0);
    for (int i = 1, len = 0; i < m; ) {
        if (comb[i] == comb[len]) lps[i++] = ++len;
        else if (len) len = lps[len - 1];
        else lps[i++] = 0;
    }
    int palLen = lps[m - 1];
    return rev.substr(0, s.size() - palLen) + s;
}`,
  },

  // ── 4. pattern-matching ───────────────────────────────────────
  {
    id: 'find-index-first-occurrence',
    title: 'Find the Index of the First Occurrence in a String',
    lcNumber: 28,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/search-pattern-0205/1',
    leetcodeUrl: 'https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/',
    difficulty: 'Easy',
    pattern: 'KMP Algorithm',
    logicSlug: 'pattern-matching',
    summary: 'Match needle inside haystack in guaranteed O(n + m) time using KMP LPS fallback.',
    problemStatement:
      'Return the index of the first occurrence of needle in haystack, or -1 if needle is not part of haystack.',
    exampleInput: 'haystack = "sadbutsad", needle = "sad"',
    exampleOutput: '0',
    hints: [
      'Precompute LPS array on needle.',
      'Never move the haystack index i backward on mismatch.',
    ],
    approaches: [
      {
        name: 'Sliding Comparison',
        tag: 'Brute',
        time: 'O(n·m)',
        space: 'O(1)',
        explanation: 'Compare needle at every starting offset.',
      },
      {
        name: 'KMP Prefix Function',
        tag: 'Optimal',
        time: 'O(n + m)',
        space: 'O(m)',
        explanation: 'Jump j = lps[j - 1] on mismatch.',
      },
    ],
    keyTakeaway: 'KMP guarantees linear worst-case time even on adversarial strings like "aaaaab".',
    timeComplexity: 'O(n + m)',
    spaceComplexity: 'O(m)',
    codeCpp: `int strStr(string haystack, string needle) {
    int n = haystack.size(), m = needle.size();
    if (m == 0) return 0;
    vector<int> lps(m, 0);
    for (int i = 1, len = 0; i < m; ) {
        if (needle[i] == needle[len]) lps[i++] = ++len;
        else if (len) len = lps[len - 1];
        else lps[i++] = 0;
    }
    for (int i = 0, j = 0; i < n; ) {
        if (haystack[i] == needle[j]) {
            i++; j++;
            if (j == m) return i - m;
        } else if (j) {
            j = lps[j - 1];
        } else {
            i++;
        }
    }
    return -1;
}`,
  },
  {
    id: 'longest-prefix-suffix',
    title: 'Longest Prefix Suffix (LPS Length)',
    gfgUrl: 'https://www.geeksforgeeks.org/problems/longest-prefix-suffix2527/1',
    difficulty: 'Hard',
    pattern: 'KMP LPS',
    logicSlug: 'pattern-matching',
    summary: 'Return lps[n - 1]: the longest proper prefix of s that also appears as a suffix of s.',
    problemStatement:
      'Given a string s, find the length of the longest proper prefix (not equal to the whole string) which is also a suffix.',
    exampleInput: 's = "abab"',
    exampleOutput: '2 ("ab")',
    hints: [
      'A proper prefix cannot have length n.',
      'This is literally the buildLPS step of KMP; overlapping prefix/suffix is allowed.',
    ],
    approaches: [
      {
        name: 'Compare All Prefix Lengths',
        tag: 'Brute',
        time: 'O(n²)',
        space: 'O(1)',
        explanation: 'Check length n−1 down to 1 until prefix equals suffix.',
      },
      {
        name: 'KMP LPS Table',
        tag: 'Optimal',
        time: 'O(n)',
        space: 'O(n)',
        explanation: 'Reuse smaller borders on mismatch via len = lps[len - 1].',
      },
    ],
    keyTakeaway: 'Knowing n − lps[n−1] immediately reveals if s is made by repeating a smaller block.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    codeCpp: `int longestPrefixSuffix(string& s) {
    int n = s.size();
    vector<int> lps(n, 0);
    for (int i = 1, len = 0; i < n; ) {
        if (s[i] == s[len]) lps[i++] = ++len;
        else if (len) len = lps[len - 1];
        else lps[i++] = 0;
    }
    return lps[n - 1];
}`,
  },
  {
    id: 'longest-happy-prefix',
    title: 'Longest Happy Prefix',
    lcNumber: 1392,
    leetcodeUrl: 'https://leetcode.com/problems/longest-happy-prefix/',
    difficulty: 'Hard',
    pattern: 'KMP LPS / Hash',
    logicSlug: 'pattern-matching',
    summary: 'Return the actual substring s.substr(0, lps[n - 1]) using KMP prefix borders.',
    problemStatement:
      'A string is called a happy prefix if it is a non-empty prefix that is also a suffix (excluding the entire string). Return the longest happy prefix of s.',
    exampleInput: 's = "ababab"',
    exampleOutput: '"abab"',
    hints: [
      'Build the exact LPS array for s.',
      'Return s.substr(0, lps.back()).',
    ],
    approaches: [
      {
        name: 'Rolling Hash Compare',
        tag: 'Better',
        time: 'O(n)',
        space: 'O(1)',
        explanation: 'Grow prefix hash from left and suffix hash from right; double hash avoids collisions.',
      },
      {
        name: 'KMP LPS Array',
        tag: 'Optimal',
        time: 'O(n)',
        space: 'O(n)',
        explanation: 'Deterministic linear time with zero collision risk.',
      },
    ],
    keyTakeaway: 'Prefix/suffix border problems always point straight to KMP LPS.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    codeCpp: `string longestPrefix(string s) {
    int n = s.size();
    vector<int> lps(n, 0);
    for (int i = 1, len = 0; i < n; ) {
        if (s[i] == s[len]) lps[i++] = ++len;
        else if (len) len = lps[len - 1];
        else lps[i++] = 0;
    }
    return s.substr(0, lps[n - 1]);
}`,
  },
  {
    id: 'repeated-string-match',
    title: 'Repeated String Match',
    lcNumber: 686,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/repeated-string-match-1587115621/1',
    leetcodeUrl: 'https://leetcode.com/problems/repeated-string-match/',
    difficulty: 'Medium',
    pattern: 'KMP Pattern Match',
    logicSlug: 'pattern-matching',
    summary: 'Repeat a until its length >= |b|; if b exists at all, it must fit inside that repeat or one more copy.',
    problemStatement:
      'Return the minimum number of times string a must be repeated so that string b becomes a substring of it, or -1 if impossible.',
    exampleInput: 'a = "abcd", b = "cdabcdab"',
    exampleOutput: '3 ("abcdabcdabcd")',
    hints: [
      'Repeat a until rep.size() >= b.size() (count k).',
      'Check if b matches inside rep (return k), else inside rep + a (return k + 1), else -1.',
    ],
    approaches: [
      {
        name: 'Minimum Repeats + KMP',
        tag: 'Optimal',
        time: 'O(n + m)',
        space: 'O(n + m)',
        explanation: 'At most one extra copy past |b| can cover any starting offset inside the first copy of a.',
      },
    ],
    keyTakeaway: 'Bounding the maximum repeats to ceil(|b|/|a|) + 1 guarantees we never loop forever.',
    timeComplexity: 'O(n + m)',
    spaceComplexity: 'O(n + m)',
    codeCpp: `bool kmpContains(const string& text, const string& pat) {
    int n = text.size(), m = pat.size();
    vector<int> lps(m, 0);
    for (int i = 1, len = 0; i < m; ) {
        if (pat[i] == pat[len]) lps[i++] = ++len;
        else if (len) len = lps[len - 1];
        else lps[i++] = 0;
    }
    for (int i = 0, j = 0; i < n; ) {
        if (text[i] == pat[j]) {
            i++; j++;
            if (j == m) return true;
        } else if (j) j = lps[j - 1];
        else i++;
    }
    return false;
}

int repeatedStringMatch(string a, string b) {
    string rep = a;
    int count = 1;
    while (rep.size() < b.size()) {
        rep += a;
        count++;
    }
    if (kmpContains(rep, b)) return count;
    if (kmpContains(rep + a, b)) return count + 1;
    return -1;
}`,
  },

  // ── 5. rolling-hash ───────────────────────────────────────────
  {
    id: 'rabin-karp-search',
    title: 'Search Pattern (Rabin–Karp Rolling Hash)',
    gfgUrl: 'https://www.geeksforgeeks.org/problems/search-pattern-rabin-karp-algorithm4118/1',
    difficulty: 'Medium',
    pattern: 'Rabin–Karp Hash',
    logicSlug: 'rolling-hash',
    summary: 'Slide a rolling hash window of length |pat| across text and verify exact characters only on hash hits.',
    problemStatement:
      'Given a text and a pattern, return all starting indices where the pattern appears inside the text using rolling hash.',
    exampleInput: 'text = "birthdayboy", pat = "birth"',
    exampleOutput: '[0]',
    hints: [
      'Compute patHash and prefix hashes of text once.',
      'Whenever subHash(i, i + m) matches patHash, verify characters (or use double hashing).',
    ],
    approaches: [
      {
        name: 'Double-Checked Rolling Hash',
        tag: 'Optimal',
        time: 'O(n + m) expected',
        space: 'O(n)',
        explanation: 'Compare O(1) modular fingerprints first; exact match runs only on real hits.',
      },
    ],
    keyTakeaway: 'Always verify on single-hash hits, or use double hashing to drop collision risk near zero.',
    timeComplexity: 'O(n + m) expected',
    spaceComplexity: 'O(n)',
    codeCpp: `vector<int> rabinKarp(const string& text, const string& pat) {
    const long long P = 31, M = 1e9 + 9;
    int n = text.size(), m = pat.size();
    vector<int> hits;
    if (m > n) return hits;

    vector<long long> h(n + 1, 0), p(n + 1, 1);
    for (int i = 0; i < n; i++) {
        h[i + 1] = (h[i] * P + (text[i] - 'a' + 1)) % M;
        p[i + 1] = (p[i] * P) % M;
    }
    long long patHash = 0;
    for (char c : pat) patHash = (patHash * P + (c - 'a' + 1)) % M;

    for (int i = 0; i + m <= n; i++) {
        long long sub = (h[i + m] - h[i] * p[m] % M + M) % M;
        if (sub == patHash && text.compare(i, m, pat) == 0) {
            hits.push_back(i);
        }
    }
    return hits;
}`,
  },
  {
    id: 'longest-duplicate-substring',
    title: 'Longest Duplicate Substring',
    lcNumber: 1044,
    leetcodeUrl: 'https://leetcode.com/problems/longest-duplicate-substring/',
    difficulty: 'Hard',
    pattern: 'Binary Search + Double Hash',
    logicSlug: 'rolling-hash',
    summary: 'Binary search the length L and check for any repeated length-L substring using a double rolling hash.',
    problemStatement:
      'Given a lowercase string s, return any longest substring that occurs at least twice (occurrences may overlap). Return "" if all characters are distinct.',
    exampleInput: 's = "banana"',
    exampleOutput: '"ana"',
    hints: [
      'If a duplicate of length L exists, a duplicate of length L − 1 also exists → monotonic for Binary Search!',
      'Pack two 30-bit hashes into one 64-bit unsigned key for fast unordered_set lookup.',
    ],
    approaches: [
      {
        name: 'Binary Search + Double Rolling Hash',
        tag: 'Optimal',
        time: 'O(n log n) expected',
        space: 'O(n)',
        explanation: 'Each binary search check scans all windows of length L in O(n) using packed double hashes.',
      },
    ],
    keyTakeaway: 'Monotonic length + O(1) substring hashing is the classic competitive-programming combo.',
    timeComplexity: 'O(n log n)',
    spaceComplexity: 'O(n)',
    codeCpp: `string longestDupSubstring(string s) {
    const long long P1 = 31, M1 = 1e9 + 7;
    const long long P2 = 37, M2 = 1e9 + 9;
    int n = s.size();
    vector<long long> h1(n + 1, 0), h2(n + 1, 0), p1(n + 1, 1), p2(n + 1, 1);
    for (int i = 0; i < n; i++) {
        int v = s[i] - 'a' + 1;
        h1[i + 1] = (h1[i] * P1 + v) % M1;
        h2[i + 1] = (h2[i] * P2 + v) % M2;
        p1[i + 1] = (p1[i] * P1) % M1;
        p2[i + 1] = (p2[i] * P2) % M2;
    }

    auto findDup = [&](int len) -> int {
        unordered_set<long long> seen;
        seen.reserve(n);
        for (int i = 0; i + len <= n; i++) {
            long long x1 = (h1[i + len] - h1[i] * p1[len] % M1 + M1) % M1;
            long long x2 = (h2[i + len] - h2[i] * p2[len] % M2 + M2) % M2;
            long long key = (x1 << 32) ^ x2;
            if (!seen.insert(key).second) return i;
        }
        return -1;
    };

    int lo = 1, hi = n - 1, bestStart = -1, bestLen = 0;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        int pos = findDup(mid);
        if (pos != -1) { bestStart = pos; bestLen = mid; lo = mid + 1; }
        else hi = mid - 1;
    }
    return bestStart == -1 ? "" : s.substr(bestStart, bestLen);
}`,
  },

  // ── 6. parentheses-and-greedy ─────────────────────────────────
  {
    id: 'valid-parentheses-string',
    title: 'Valid Parentheses (Multi-Bracket Checker)',
    lcNumber: 20,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/parenthesis-checker2744/1',
    leetcodeUrl: 'https://leetcode.com/problems/valid-parentheses/',
    difficulty: 'Easy',
    pattern: 'Stack Matching',
    logicSlug: 'parentheses-and-greedy',
    summary: 'Push opening brackets onto a stack; each closing bracket must match the stack top.',
    problemStatement:
      'Given a string containing only (), {}, and [], determine whether every bracket opens and closes in proper nested order.',
    exampleInput: 's = "({[]})"',
    exampleOutput: 'true',
    hints: [
      'A single counter fails on "([)]".',
      'Always verify !st.empty() before reading st.top(), and return st.empty() at the end.',
    ],
    approaches: [
      {
        name: 'LIFO Stack',
        tag: 'Optimal',
        time: 'O(n)',
        space: 'O(n)',
        explanation: 'The most recently opened bracket must be closed first.',
      },
    ],
    keyTakeaway: 'Use a counter for one bracket type and a stack when multiple bracket types mix.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    codeCpp: `bool isValid(string s) {
    string st;
    for (char c : s) {
        if (c == '(' || c == '{' || c == '[') {
            st.push_back(c);
        } else {
            if (st.empty()) return false;
            char top = st.back();
            st.pop_back();
            if ((c == ')' && top != '(') ||
                (c == '}' && top != '{') ||
                (c == ']' && top != '[')) return false;
        }
    }
    return st.empty();
}`,
  },
  {
    id: 'remove-outermost-parentheses',
    title: 'Remove Outermost Parentheses',
    lcNumber: 1021,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/outermost-parentheses-in-a-string/1',
    leetcodeUrl: 'https://leetcode.com/problems/remove-outermost-parentheses/',
    difficulty: 'Easy',
    pattern: 'Depth Counter',
    logicSlug: 'parentheses-and-greedy',
    summary: 'Track depth; skip "(" when depth was 0, and skip ")" when depth drops back to 0.',
    problemStatement:
      'Split a valid parentheses string into primitive blocks and remove the outer pair "(" and ")" from each block.',
    exampleInput: 's = "(()())(())"',
    exampleOutput: '"()()()"',
    hints: [
      'Keep "(" if depth > 0 before incrementing.',
      'Decrement first for ")", then keep ")" if depth > 0.',
    ],
    approaches: [
      {
        name: 'One-Pass Depth Filter',
        tag: 'Optimal',
        time: 'O(n)',
        space: 'O(1) extra',
        explanation: 'An integer depth counter detects every outer boundary in O(1) space.',
      },
    ],
    keyTakeaway: 'Checking depth before updating on "(" and after updating on ")" filters outer pairs cleanly.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1) extra',
    codeCpp: `string removeOuterParentheses(string s) {
    string res;
    int depth = 0;
    for (char c : s) {
        if (c == '(') {
            if (depth > 0) res.push_back(c);
            depth++;
        } else {
            depth--;
            if (depth > 0) res.push_back(c);
        }
    }
    return res;
}`,
  },
  {
    id: 'max-nesting-depth',
    title: 'Maximum Nesting Depth of the Parentheses',
    lcNumber: 1614,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/maximum-nesting-depth-of-the-parentheses/1',
    leetcodeUrl: 'https://leetcode.com/problems/maximum-nesting-depth-of-the-parentheses/',
    difficulty: 'Easy',
    pattern: 'Depth Counter',
    logicSlug: 'parentheses-and-greedy',
    summary: 'Increment depth on "(", decrement on ")", and track the peak value seen.',
    problemStatement:
      'Given a valid parentheses string s (possibly with digits and operators), return the maximum nesting depth of parentheses.',
    exampleInput: 's = "(1+(2*3)+((8)/4))+1"',
    exampleOutput: '3',
    hints: [
      'Non-bracket characters do not change depth.',
      'Peak open count equals maximum nesting depth.',
    ],
    approaches: [
      {
        name: 'Running Balance Peak',
        tag: 'Optimal',
        time: 'O(n)',
        space: 'O(1)',
        explanation: 'Keep depth and update best = max(best, depth) on every "(".',
      },
    ],
    keyTakeaway: 'The tallest stack height for single-type brackets is just the maximum balance integer.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    codeCpp: `int maxDepth(string s) {
    int depth = 0, best = 0;
    for (char c : s) {
        if (c == '(') best = max(best, ++depth);
        else if (c == ')') depth--;
    }
    return best;
}`,
  },
  {
    id: 'min-add-to-make-valid',
    title: 'Minimum Add to Make Parentheses Valid',
    lcNumber: 921,
    leetcodeUrl: 'https://leetcode.com/problems/minimum-add-to-make-parentheses-valid/',
    difficulty: 'Medium',
    pattern: 'Greedy Balance',
    logicSlug: 'parentheses-and-greedy',
    summary: 'Count unmatched ")" on the fly plus any unclosed "(" remaining at the end.',
    problemStatement:
      'Given a string s of "(" and ")", return the minimum number of parentheses you must insert anywhere to make s valid.',
    exampleInput: 's = "()))(("',
    exampleOutput: '4',
    hints: [
      'Whenever ")" arrives with open == 0, you must insert a "(" before it.',
      'After the scan, every leftover open "(" needs one ")" appended.',
    ],
    approaches: [
      {
        name: 'Greedy Counter',
        tag: 'Optimal',
        time: 'O(n)',
        space: 'O(1)',
        explanation: 'Return missingOpen + leftoverOpen in one pass.',
      },
    ],
    keyTakeaway: 'Greedy matching never wastes an insertion because early unmatched ")" can only be fixed by adding "(".',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    codeCpp: `int minAddToMakeValid(string s) {
    int open = 0, needOpen = 0;
    for (char c : s) {
        if (c == '(') open++;
        else if (open > 0) open--;
        else needOpen++;
    }
    return needOpen + open;
}`,
  },
  {
    id: 'count-and-say',
    title: 'Count and Say (Look-and-Say Pattern)',
    lcNumber: 38,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/look-and-say-pattern0670/1',
    leetcodeUrl: 'https://leetcode.com/problems/count-and-say/',
    difficulty: 'Medium',
    pattern: 'Run-Length Encoding',
    logicSlug: 'parentheses-and-greedy',
    summary: 'Repeatedly group consecutive identical digits into count + digit strings.',
    problemStatement:
      'Starting from "1", generate the n-th term by run-length encoding the previous term ("1" → "11" → "21" → "1211" → ...).',
    exampleInput: 'n = 4',
    exampleOutput: '"1211"',
    hints: [
      'For each step, scan runs of equal adjacent characters with an inner index.',
      'Append to_string(count) + char into the next string.',
    ],
    approaches: [
      {
        name: 'Iterative Run-Length Encode',
        tag: 'Optimal',
        time: 'O(sum of lengths)',
        space: 'O(len(term_n))',
        explanation: 'Build term i + 1 directly from term i without recursion overhead.',
      },
    ],
    keyTakeaway: 'Run-length scanning (outer i, inner j while equal) handles every consecutive-group problem cleanly.',
    timeComplexity: 'O(sum of lengths)',
    spaceComplexity: 'O(len(term_n))',
    codeCpp: `string countAndSay(int n) {
    string cur = "1";
    for (int step = 2; step <= n; step++) {
        string next;
        for (size_t i = 0; i < cur.size(); ) {
            size_t j = i;
            while (j < cur.size() && cur[j] == cur[i]) j++;
            next += to_string(j - i);
            next.push_back(cur[i]);
            i = j;
        }
        cur = move(next);
    }
    return cur;
}`,
  },
  {
    id: 'sum-of-beauty-all-substrings',
    title: 'Sum of Beauty of All Substrings',
    lcNumber: 1781,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/sum-of-beauty-of-all-substrings-1663172461/1',
    leetcodeUrl: 'https://leetcode.com/problems/sum-of-beauty-of-all-substrings/',
    difficulty: 'Medium',
    pattern: 'Incremental Frequency',
    logicSlug: 'parentheses-and-greedy',
    summary: 'Extend substrings from each start i, updating freq[26] incrementally and computing max − min nonzero.',
    problemStatement:
      'The beauty of a string is (highest character frequency − lowest nonzero character frequency). Return the sum of beauty across all substrings of lowercase string s.',
    exampleInput: 's = "aabcb"',
    exampleOutput: '5',
    hints: [
      'Reset freq[26] only once per starting index i.',
      'Skipping zero entries when finding minFreq is essential.',
    ],
    approaches: [
      {
        name: 'Start-Fixed Incremental Freq',
        tag: 'Optimal',
        time: 'O(n² · 26)',
        space: 'O(1)',
        explanation: 'Reuse freq[26] as j moves right from i to n − 1.',
      },
    ],
    keyTakeaway: 'When alphabet size is 26, scanning freq[26] inside an O(n²) loop stays fast and simple.',
    timeComplexity: 'O(n² · 26)',
    spaceComplexity: 'O(1)',
    codeCpp: `int beautySum(string s) {
    int n = s.size(), total = 0;
    for (int i = 0; i < n; i++) {
        int freq[26] = {0};
        int maxF = 0;
        for (int j = i; j < n; j++) {
            maxF = max(maxF, ++freq[s[j] - 'a']);
            int minF = INT_MAX;
            for (int c = 0; c < 26; c++) {
                if (freq[c] > 0) minF = min(minF, freq[c]);
            }
            total += maxF - minF;
        }
    }
    return total;
}`,
  },
];
