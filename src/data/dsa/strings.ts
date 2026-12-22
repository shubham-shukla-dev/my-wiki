import type { DsaTopic, DsaQuestion } from './types';
import { stringsExtraQuestions } from './stringsExtraQuestions';

const coreStringsQuestions: DsaQuestion[] = [
  // ── 1. string-basics ──────────────────────────────────────────
  {
    id: 'palindrome-string',
    title: 'Palindrome String Check',
    lcNumber: 125,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/palindrome-string0804/1',
    leetcodeUrl: 'https://leetcode.com/problems/valid-palindrome/',
    difficulty: 'Easy',
    pattern: 'Two Pointers',
    logicSlug: 'string-basics',
    summary: 'Compare characters from both ends moving inward until the pointers cross.',
    problemStatement:
      'Given a string s, check whether it reads the same forward and backward. On the alphanumeric variant, skip spaces/punctuation and ignore letter case.',
    exampleInput: 's = "abba"',
    exampleOutput: 'true',
    hints: [
      'Place l at index 0 and r at n - 1.',
      'Reversing into a copy costs O(n) extra memory; two pointers uses O(1).',
    ],
    approaches: [
      {
        name: 'Reverse & Compare',
        tag: 'Brute',
        time: 'O(n)',
        space: 'O(n)',
        explanation: 'Build a reversed copy of s and check if rev == s.',
      },
      {
        name: 'In-Place Two Pointers',
        tag: 'Optimal',
        time: 'O(n)',
        space: 'O(1)',
        explanation: 'Walk l forward and r backward; return false on the first mismatch.',
      },
    ],
    keyTakeaway: 'Two opposite-end pointers verify symmetry with zero extra string copies.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    codeCpp: `bool isPalindrome(const string& s) {
    int l = 0, r = (int)s.size() - 1;
    while (l < r) {
        if (s[l] != s[r]) return false;
        l++;
        r--;
    }
    return true;
}`,
  },
  {
    id: 'valid-palindrome-ii',
    title: 'Valid Palindrome II (Delete at Most One)',
    lcNumber: 680,
    leetcodeUrl: 'https://leetcode.com/problems/valid-palindrome-ii/',
    difficulty: 'Easy',
    pattern: 'Two Pointers',
    logicSlug: 'string-basics',
    summary: 'On the first mismatch, branch once: skip the left char or skip the right char.',
    problemStatement:
      'Given a string s, return true if s can become a palindrome after deleting at most one character.',
    exampleInput: 's = "abca"',
    exampleOutput: 'true (delete "b" or "c")',
    hints: [
      'Match normally while s[l] == s[r].',
      'At the very first mismatch, you only have two legal choices: check (l+1, r) or (l, r-1).',
    ],
    approaches: [
      {
        name: 'Try Deleting Every Index',
        tag: 'Brute',
        time: 'O(n²)',
        space: 'O(1)',
        explanation: 'Skip each index one by one and test if the remaining string is a palindrome.',
      },
      {
        name: 'First-Mismatch Branch',
        tag: 'Optimal',
        time: 'O(n)',
        space: 'O(1)',
        explanation: 'Keep matching inward; on the single mismatch allowed, test skipping l or skipping r.',
      },
    ],
    keyTakeaway: 'Never guess earlier — only branch where the mismatch actually forces a deletion.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    codeCpp: `bool checkRange(const string& s, int l, int r) {
    while (l < r) {
        if (s[l++] != s[r--]) return false;
    }
    return true;
}

bool validPalindrome(string s) {
    int l = 0, r = (int)s.size() - 1;
    while (l < r) {
        if (s[l] != s[r]) {
            return checkRange(s, l + 1, r) || checkRange(s, l, r - 1);
        }
        l++;
        r--;
    }
    return true;
}`,
  },
  {
    id: 'reverse-words-in-string',
    title: 'Reverse Words in a String',
    lcNumber: 151,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/reverse-words5431/1',
    leetcodeUrl: 'https://leetcode.com/problems/reverse-words-in-a-string/',
    difficulty: 'Medium',
    pattern: 'Two-Step Reversal',
    logicSlug: 'string-basics',
    summary: 'Reverse the whole string, then reverse each word back into reading order.',
    problemStatement:
      'Given a string s containing words separated by spaces, return the words in reverse order with single spaces separating them and no leading or trailing spaces.',
    exampleInput: 's = "  the sky   is blue  "',
    exampleOutput: '"blue is sky the"',
    hints: [
      'Two reversals restore letter order inside each word while flipping word positions.',
      'Use a read index and a write index to strip extra spaces cleanly.',
    ],
    approaches: [
      {
        name: 'Split into Vector & Reverse',
        tag: 'Better',
        time: 'O(n)',
        space: 'O(n)',
        explanation: 'Extract non-empty words into a vector and join them backward.',
      },
      {
        name: 'In-Place Reverse + Compact',
        tag: 'Optimal',
        time: 'O(n)',
        space: 'O(1)',
        explanation: 'Reverse entire string, copy words forward with single spaces, then reverse each word.',
      },
    ],
    keyTakeaway: 'Reverse-all then reverse-each is a universal in-place reorder trick for both arrays and strings.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    codeCpp: `string reverseWords(string s) {
    reverse(s.begin(), s.end());
    int n = s.size(), write = 0, i = 0;
    while (i < n) {
        while (i < n && s[i] == ' ') i++;
        if (i == n) break;
        if (write > 0) s[write++] = ' ';
        int start = write;
        while (i < n && s[i] != ' ') s[write++] = s[i++];
        reverse(s.begin() + start, s.begin() + write);
    }
    s.resize(write);
    return s;
}`,
  },
  {
    id: 'longest-common-prefix',
    title: 'Longest Common Prefix',
    lcNumber: 14,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/longest-common-prefix-in-an-array5129/1',
    leetcodeUrl: 'https://leetcode.com/problems/longest-common-prefix/',
    difficulty: 'Easy',
    pattern: 'Vertical Scan',
    logicSlug: 'string-basics',
    summary: 'Scan column by column across all strings until any string ends or differs.',
    problemStatement:
      'Find the longest prefix shared by every string in an array of strings. Return "" if there is no common prefix.',
    exampleInput: 'strs = ["flower", "flow", "flight"]',
    exampleOutput: '"fl"',
    hints: [
      'Compare index col of strs[0] against index col of every other string.',
      'Alternatively, sort the array and compare only the first and last strings.',
    ],
    approaches: [
      {
        name: 'Sort & Compare Ends',
        tag: 'Better',
        time: 'O(N log N · L)',
        space: 'O(1)',
        explanation: 'After lexicographical sorting, the first and last strings differ the most.',
      },
      {
        name: 'Vertical Column Scan',
        tag: 'Optimal',
        time: 'O(total chars)',
        space: 'O(1)',
        explanation: 'Stop at the first column where any string ends or mismatches strs[0][col].',
      },
    ],
    keyTakeaway: 'Vertical scanning stops as early as the shortest mismatching prefix without sorting.',
    timeComplexity: 'O(total chars)',
    spaceComplexity: 'O(1)',
    codeCpp: `string longestCommonPrefix(vector<string>& strs) {
    if (strs.empty()) return "";
    for (size_t col = 0; col < strs[0].size(); col++) {
        char ch = strs[0][col];
        for (size_t i = 1; i < strs.size(); i++) {
            if (col == strs[i].size() || strs[i][col] != ch) {
                return strs[0].substr(0, col);
            }
        }
    }
    return strs[0];
}`,
  },
  {
    id: 'largest-odd-number-string',
    title: 'Largest Odd Number in String',
    lcNumber: 1903,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/largest-odd-number-in-string/1',
    leetcodeUrl: 'https://leetcode.com/problems/largest-odd-number-in-string/',
    difficulty: 'Easy',
    pattern: 'Right-to-Left Scan',
    logicSlug: 'string-basics',
    summary: 'An integer is odd strictly because of its last digit — scan from the right.',
    problemStatement:
      'Given a numeric string num, return the largest-valued odd integer (as a string) that is a non-empty substring of num, or "" if none exists.',
    exampleInput: 'num = "354270"',
    exampleOutput: '"35427"',
    hints: [
      'A longer prefix always produces a larger number (when there are no leading zeros).',
      'Find the rightmost odd digit and keep everything from index 0 up to it.',
    ],
    approaches: [
      {
        name: 'Rightmost Odd Digit',
        tag: 'Optimal',
        time: 'O(n)',
        space: 'O(1)',
        explanation: 'Check (num[i] - \'0\') % 2 == 1 walking backward from n - 1.',
      },
    ],
    keyTakeaway: 'Parity depends only on the last digit, so maximizing length from index 0 gives the largest odd value.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    codeCpp: `string largestOddNumber(string num) {
    for (int i = (int)num.size() - 1; i >= 0; i--) {
        if ((num[i] - '0') % 2 == 1) {
            return num.substr(0, i + 1);
        }
    }
    return "";
}`,
  },
  {
    id: 'rotate-string',
    title: 'Check If One String Is a Rotation of Another',
    lcNumber: 796,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/check-if-strings-are-rotations-of-each-other-or-not-1587115620/1',
    leetcodeUrl: 'https://leetcode.com/problems/rotate-string/',
    difficulty: 'Easy',
    pattern: 'Doubled String Trick',
    logicSlug: 'string-basics',
    summary: 'Every rotation of s appears as a contiguous substring inside s + s.',
    problemStatement:
      'Given two strings s and goal, return true if s can become goal after some number of left shifts.',
    exampleInput: 's = "abcde", goal = "cdeab"',
    exampleOutput: 'true',
    hints: [
      'First verify s.size() == goal.size() — different lengths can never be rotations.',
      'Check if goal exists inside s + s using KMP or string::find.',
    ],
    approaches: [
      {
        name: 'Try All n Shifts',
        tag: 'Brute',
        time: 'O(n²)',
        space: 'O(n)',
        explanation: 'Rotate s one step at a time and compare with goal.',
      },
      {
        name: 'Search goal inside s + s',
        tag: 'Optimal',
        time: 'O(n) with KMP',
        space: 'O(n)',
        explanation: 'Concatenating s with itself contains every possible cyclic shift consecutively.',
      },
    ],
    keyTakeaway: 'Doubling a string turns cyclic wrap-around problems into plain substring searches.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    codeCpp: `bool rotateString(string s, string goal) {
    if (s.size() != goal.size()) return false;
    string doubled = s + s;
    // Use KMP for strict worst-case O(n)
    int m = goal.size();
    vector<int> lps(m, 0);
    for (int i = 1, len = 0; i < m; ) {
        if (goal[i] == goal[len]) lps[i++] = ++len;
        else if (len) len = lps[len - 1];
        else lps[i++] = 0;
    }
    for (int i = 0, j = 0; i < (int)doubled.size(); ) {
        if (doubled[i] == goal[j]) {
            i++; j++;
            if (j == m) return true;
        } else if (j) j = lps[j - 1];
        else i++;
    }
    return false;
}`,
  },
  {
    id: 'isomorphic-strings',
    title: 'Isomorphic Strings',
    lcNumber: 205,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/isomorphic-strings-1587115620/1',
    leetcodeUrl: 'https://leetcode.com/problems/isomorphic-strings/',
    difficulty: 'Easy',
    pattern: 'Bijection Mapping',
    logicSlug: 'string-basics',
    summary: 'Verify a strict one-to-one mapping in both directions using two 256-slot arrays.',
    problemStatement:
      'Two strings s and t are isomorphic if characters in s can be replaced to get t, with no two distinct characters mapping to the same target character.',
    exampleInput: 's = "paper", t = "title"',
    exampleOutput: 'true',
    hints: [
      'Checking only s -> t fails on "ab" and "aa".',
      'Track both sToT[c1] and tToS[c2] in fixed arrays of size 256.',
    ],
    approaches: [
      {
        name: 'Dual Last-Seen / Dual Map',
        tag: 'Optimal',
        time: 'O(n)',
        space: 'O(1)',
        explanation: 'Store last seen position (i + 1) of both characters; mismatch breaks bijection.',
      },
    ],
    keyTakeaway: 'Whenever a problem asks for one-to-one character mapping, check both directions.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    codeCpp: `bool isIsomorphic(string s, string t) {
    if (s.size() != t.size()) return false;
    int lastS[256] = {0}, lastT[256] = {0};
    for (int i = 0; i < (int)s.size(); i++) {
        unsigned char a = s[i], b = t[i];
        if (lastS[a] != lastT[b]) return false;
        lastS[a] = i + 1;
        lastT[b] = i + 1;
    }
    return true;
}`,
  },
  {
    id: 'add-binary-strings',
    title: 'Add Binary Strings',
    lcNumber: 67,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/add-binary-strings3805/1',
    leetcodeUrl: 'https://leetcode.com/problems/add-binary/',
    difficulty: 'Easy',
    pattern: 'Right-to-Left Carry',
    logicSlug: 'string-basics',
    summary: 'Add bit by bit from the end, append with push_back, then reverse once.',
    problemStatement:
      'Given two binary strings a and b, return their sum as a binary string without converting them to fixed-width integers (which overflow for large strings).',
    exampleInput: 'a = "1010", b = "1011"',
    exampleOutput: '"10101"',
    hints: [
      'Loop while i >= 0 || j >= 0 || carry > 0.',
      'Append digits using push_back (amortized O(1)), never res = digit + res (which is O(n²)).',
    ],
    approaches: [
      {
        name: 'Prepend in Loop',
        tag: 'Brute',
        time: 'O(n²)',
        space: 'O(n)',
        explanation: 'Using res = ch + res copies the entire string every iteration.',
      },
      {
        name: 'push_back + Single Reverse',
        tag: 'Optimal',
        time: 'O(max(n, m))',
        space: 'O(max(n, m))',
        explanation: 'Build digits backward with push_back and reverse once at the end.',
      },
    ],
    keyTakeaway: 'Never prepend to a std::string inside a loop; push_back and reverse once.',
    timeComplexity: 'O(max(n, m))',
    spaceComplexity: 'O(max(n, m))',
    codeCpp: `string addBinary(string a, string b) {
    string res;
    int i = (int)a.size() - 1, j = (int)b.size() - 1, carry = 0;
    while (i >= 0 || j >= 0 || carry) {
        int sum = carry;
        if (i >= 0) sum += a[i--] - '0';
        if (j >= 0) sum += b[j--] - '0';
        res.push_back(char('0' + (sum % 2)));
        carry = sum / 2;
    }
    reverse(res.begin(), res.end());
    return res;
}`,
  },

  // ── 2. frequency-and-window ───────────────────────────────────
  {
    id: 'valid-anagram',
    title: 'Valid Anagram',
    lcNumber: 242,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/anagram-1587115620/1',
    leetcodeUrl: 'https://leetcode.com/problems/valid-anagram/',
    difficulty: 'Easy',
    pattern: 'Frequency Array',
    logicSlug: 'frequency-and-window',
    summary: 'Add counts for s, subtract counts for t, and verify all 26 buckets equal 0.',
    problemStatement:
      'Given two lowercase strings s and t, return true if t is a rearrangement (anagram) of s.',
    exampleInput: 's = "anagram", t = "nagaram"',
    exampleOutput: 'true',
    hints: [
      'Early exit when s.size() != t.size().',
      'One array int freq[26] = {0} beats sorting and unordered_map.',
    ],
    approaches: [
      {
        name: 'Sort Both Strings',
        tag: 'Better',
        time: 'O(n log n)',
        space: 'O(1)',
        explanation: 'Sort s and t and check equality.',
      },
      {
        name: 'Single 26-Slot Frequency Array',
        tag: 'Optimal',
        time: 'O(n)',
        space: 'O(1)',
        explanation: 'Increment for s[i] and decrement for t[i]; all entries must end at zero.',
      },
    ],
    keyTakeaway: 'Fixed int freq[26] gives strict O(1) space and zero hashing overhead for lowercase letters.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    codeCpp: `bool isAnagram(string s, string t) {
    if (s.size() != t.size()) return false;
    int freq[26] = {0};
    for (size_t i = 0; i < s.size(); i++) {
        freq[s[i] - 'a']++;
        freq[t[i] - 'a']--;
    }
    for (int count : freq) {
        if (count != 0) return false;
    }
    return true;
}`,
  },
  {
    id: 'sort-characters-by-frequency',
    title: 'Sort Characters by Frequency',
    lcNumber: 451,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/sort-by-frequency-1587115621/1',
    leetcodeUrl: 'https://leetcode.com/problems/sort-characters-by-frequency/',
    difficulty: 'Medium',
    pattern: 'Bucket Sort',
    logicSlug: 'frequency-and-window',
    summary: 'Count characters, place each into bucket[freq], and read buckets from high to low.',
    problemStatement:
      'Given a string s, sort it in decreasing order based on how often each character appears.',
    exampleInput: 's = "tree"',
    exampleOutput: '"eert" (or "eetr")',
    hints: [
      'A character frequency is at most n.',
      'Buckets indexed by frequency avoid O(n log n) sorting.',
    ],
    approaches: [
      {
        name: 'Count + Sort Unique Chars',
        tag: 'Better',
        time: 'O(n + k log k)',
        space: 'O(k)',
        explanation: 'Sort the distinct characters (k <= 256) by their frequency descending.',
      },
      {
        name: 'Frequency Buckets',
        tag: 'Optimal',
        time: 'O(n)',
        space: 'O(n)',
        explanation: 'Group characters by count into buckets[1..n] and append backward.',
      },
    ],
    keyTakeaway: 'When values are bounded by string length n, bucket sort eliminates the log factor.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    codeCpp: `string frequencySort(string s) {
    int freq[256] = {0};
    for (unsigned char c : s) freq[c]++;
    int n = s.size();
    vector<string> buckets(n + 1);
    for (int c = 0; c < 256; c++) {
        if (freq[c] > 0) buckets[freq[c]].push_back(char(c));
    }
    string res;
    res.reserve(n);
    for (int f = n; f >= 1; f--) {
        for (char c : buckets[f]) res.append(f, c);
    }
    return res;
}`,
  },
  {
    id: 'roman-to-integer',
    title: 'Roman Numeral to Integer',
    lcNumber: 13,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/roman-number-to-integer3201/1',
    leetcodeUrl: 'https://leetcode.com/problems/roman-to-integer/',
    difficulty: 'Easy',
    pattern: 'Lookahead Rule',
    logicSlug: 'frequency-and-window',
    summary: 'Subtract a symbol when the next symbol has a larger value; otherwise add it.',
    problemStatement:
      'Convert a valid Roman numeral string (I, V, X, L, C, D, M) into its integer value.',
    exampleInput: 's = "MCMXCIV"',
    exampleOutput: '1994',
    hints: [
      'Normally symbols descend left to right (VI = 5 + 1).',
      'Whenever val(s[i]) < val(s[i+1]), subtract val(s[i]) (IV = -1 + 5).',
    ],
    approaches: [
      {
        name: 'Single Left-to-Right Pass',
        tag: 'Optimal',
        time: 'O(n)',
        space: 'O(1)',
        explanation: 'Compare current numeral value against the next one to decide + or −.',
      },
    ],
    keyTakeaway: 'A single comparison rule (cur < next) replaces all 6 special subtraction cases.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    codeCpp: `int romanVal(char c) {
    switch (c) {
        case 'I': return 1;
        case 'V': return 5;
        case 'X': return 10;
        case 'L': return 50;
        case 'C': return 100;
        case 'D': return 500;
        case 'M': return 1000;
        default: return 0;
    }
}

int romanToInt(string s) {
    int total = 0, n = s.size();
    for (int i = 0; i < n; i++) {
        int cur = romanVal(s[i]);
        if (i + 1 < n && cur < romanVal(s[i + 1])) total -= cur;
        else total += cur;
    }
    return total;
}`,
  },
  {
    id: 'implement-atoi',
    title: 'String to Integer (atoi)',
    lcNumber: 8,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/implement-atoi/1',
    leetcodeUrl: 'https://leetcode.com/problems/string-to-integer-atoi/',
    difficulty: 'Medium',
    pattern: 'Edge-Case Parsing',
    logicSlug: 'frequency-and-window',
    summary: 'Skip leading spaces, read one optional sign, parse digits, and clamp 32-bit overflow before multiplying.',
    problemStatement:
      'Implement atoi to convert a string to a 32-bit signed integer. Ignore leading spaces, read optional +/−, read consecutive digits, stop at any non-digit, and clamp to [INT_MIN, INT_MAX].',
    exampleInput: 's = "   -042abc"',
    exampleOutput: '-42',
    hints: [
      'Check overflow BEFORE computing res = res * 10 + digit.',
      'INT_MAX = 2147483647, so if res > INT_MAX / 10 or (res == INT_MAX / 10 && digit > 7), clamp immediately.',
    ],
    approaches: [
      {
        name: 'Linear State Parser',
        tag: 'Optimal',
        time: 'O(n)',
        space: 'O(1)',
        explanation: 'Three clean phases: whitespace → optional sign → digit accumulation with safe pre-check.',
      },
    ],
    keyTakeaway: 'Guard overflow strictly before multiplying by 10 so signed integer UB never triggers.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    codeCpp: `int myAtoi(string s) {
    int i = 0, n = s.size();
    while (i < n && s[i] == ' ') i++;

    int sign = 1;
    if (i < n && (s[i] == '+' || s[i] == '-')) {
        if (s[i] == '-') sign = -1;
        i++;
    }

    int res = 0;
    while (i < n && isdigit(static_cast<unsigned char>(s[i]))) {
        int d = s[i] - '0';
        if (res > INT_MAX / 10 || (res == INT_MAX / 10 && d > 7)) {
            return sign == 1 ? INT_MAX : INT_MIN;
        }
        res = res * 10 + d;
        i++;
    }
    return res * sign;
}`,
  },
  {
    id: 'longest-substring-distinct',
    title: 'Longest Substring Without Repeating Characters',
    lcNumber: 3,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/longest-substring-with-distinct-characters',
    leetcodeUrl: 'https://leetcode.com/problems/longest-substring-without-repeating-characters/',
    difficulty: 'Medium',
    pattern: 'Sliding Window',
    logicSlug: 'frequency-and-window',
    summary: 'Jump left straight past the previous occurrence of s[r] using a last-seen array.',
    problemStatement:
      'Given a string s, find the length of the longest contiguous substring that contains no repeated characters.',
    exampleInput: 's = "abcabcbb"',
    exampleOutput: '3 ("abc")',
    hints: [
      'Store last[c] = index where char c appeared last.',
      'Only move l forward: l = max(l, last[c] + 1).',
    ],
    approaches: [
      {
        name: 'Check Every Substring',
        tag: 'Brute',
        time: 'O(n²)',
        space: 'O(1)',
        explanation: 'Start at every i and extend while no duplicate appears.',
      },
      {
        name: 'Sliding Window + Last Seen',
        tag: 'Optimal',
        time: 'O(n)',
        space: 'O(1)',
        explanation: 'Jump l directly to last[s[r]] + 1 whenever a repeat falls inside [l, r].',
      },
    ],
    keyTakeaway: 'Never move l backward — taking max(l, last[c] + 1) guarantees one clean pass.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    codeCpp: `int lengthOfLongestSubstring(string s) {
    vector<int> last(256, -1);
    int l = 0, best = 0;
    for (int r = 0; r < (int)s.size(); r++) {
        unsigned char c = s[r];
        if (last[c] >= l) l = last[c] + 1;
        last[c] = r;
        best = max(best, r - l + 1);
    }
    return best;
}`,
  },
  {
    id: 'longest-repeating-char-replacement',
    title: 'Longest Repeating Character Replacement',
    lcNumber: 424,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/longest-repeating-character-replacement/1',
    leetcodeUrl: 'https://leetcode.com/problems/longest-repeating-character-replacement/',
    difficulty: 'Medium',
    pattern: 'Sliding Window',
    logicSlug: 'frequency-and-window',
    summary: 'A window is valid when (windowLen − maxFreq) <= k; keep maxFreq monotonic to avoid rescanning.',
    problemStatement:
      'Given an uppercase string s and integer k, you may replace at most k characters with any letter. Find the longest substring where all characters match.',
    exampleInput: 's = "AABABBA", k = 1',
    exampleOutput: '4 ("AABA" or "ABBA")',
    hints: [
      'To turn the whole window into one letter, keep its most frequent char and replace the rest.',
      'Cost = (r - l + 1) - maxFreq. Shrink by 1 if cost > k.',
    ],
    approaches: [
      {
        name: 'Window with Monotonic maxFreq',
        tag: 'Optimal',
        time: 'O(n)',
        space: 'O(1)',
        explanation: 'Never shrink maxFreq down; only a strictly larger maxFreq can ever beat the best window.',
      },
    ],
    keyTakeaway: 'Keeping window size non-decreasing gives exact O(n) without recomputing max over 26 letters.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    codeCpp: `int characterReplacement(string s, int k) {
    int freq[26] = {0};
    int l = 0, maxFreq = 0, best = 0;
    for (int r = 0; r < (int)s.size(); r++) {
        maxFreq = max(maxFreq, ++freq[s[r] - 'A']);
        while ((r - l + 1) - maxFreq > k) {
            freq[s[l++] - 'A']--;
        }
        best = max(best, r - l + 1);
    }
    return best;
}`,
  },
  {
    id: 'find-all-anagrams',
    title: 'Count / Find All Anagrams in a String',
    lcNumber: 438,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/count-occurences-of-anagrams5839',
    leetcodeUrl: 'https://leetcode.com/problems/find-all-anagrams-in-a-string/',
    difficulty: 'Medium',
    pattern: 'Fixed Sliding Window',
    logicSlug: 'frequency-and-window',
    summary: 'Slide a fixed window of size |p| and compare two 26-letter frequency arrays.',
    problemStatement:
      'Given strings s and p, find all starting indices (or total count) of substrings of s that are anagrams of p.',
    exampleInput: 's = "cbaebabacd", p = "abc"',
    exampleOutput: '[0, 6] (count = 2)',
    hints: [
      'Every anagram of p has length |p| and identical freq[26].',
      'As r advances, add s[r] and remove s[r - m] when r >= m.',
    ],
    approaches: [
      {
        name: 'Fixed Window + 26-Letter Compare',
        tag: 'Optimal',
        time: 'O(n · 26) = O(n)',
        space: 'O(1)',
        explanation: 'Maintain window frequency alongside pattern frequency and compare in 26 steps.',
      },
    ],
    keyTakeaway: 'Fixed-length anagram matching uses a constant-size array, avoiding sorting every slice.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    codeCpp: `vector<int> findAnagrams(string s, string p) {
    int n = s.size(), m = p.size();
    if (m > n) return {};
    array<int, 26> need{}, have{};
    for (char c : p) need[c - 'a']++;
    vector<int> ans;
    for (int r = 0; r < n; r++) {
        have[s[r] - 'a']++;
        if (r >= m) have[s[r - m] - 'a']--;
        if (have == need) ans.push_back(r - m + 1);
    }
    return ans;
}`,
  },
  {
    id: 'group-anagrams',
    title: 'Group Anagrams Together',
    lcNumber: 49,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/print-anagrams-together/1',
    leetcodeUrl: 'https://leetcode.com/problems/group-anagrams/',
    difficulty: 'Medium',
    pattern: 'Canonical Signature',
    logicSlug: 'frequency-and-window',
    summary: 'Map each word to a shared key (sorted letters or 26-count signature) and collect buckets.',
    problemStatement:
      'Given an array of strings, group all strings that are anagrams of each other together.',
    exampleInput: 'strs = ["eat", "tea", "tan", "ate", "nat", "bat"]',
    exampleOutput: '[["eat","tea","ate"], ["tan","nat"], ["bat"]]',
    hints: [
      'Two words are anagrams iff their sorted string is identical.',
      'For very long strings, a "#"-separated 26-count key drops sorting cost from L log L to L.',
    ],
    approaches: [
      {
        name: 'Sorted-Word Hash Key',
        tag: 'Better',
        time: 'O(N · L log L)',
        space: 'O(N · L)',
        explanation: 'Sort a copy of each word to use as its map key.',
      },
      {
        name: '26-Count Signature Key',
        tag: 'Optimal',
        time: 'O(N · L)',
        space: 'O(N · L)',
        explanation: 'Serialize the 26 character counts separated by "#" as the group key.',
      },
    ],
    keyTakeaway: 'Always separate values inside a count signature ("1#11" vs "11#1") so keys never collide.',
    timeComplexity: 'O(N · L)',
    spaceComplexity: 'O(N · L)',
    codeCpp: `vector<vector<string>> groupAnagrams(vector<string>& strs) {
    unordered_map<string, vector<string>> groups;
    for (const string& w : strs) {
        int freq[26] = {0};
        for (char c : w) freq[c - 'a']++;
        string key;
        for (int i = 0; i < 26; i++) {
            key += to_string(freq[i]);
            key.push_back('#');
        }
        groups[key].push_back(w);
    }
    vector<vector<string>> res;
    for (auto& [k, bucket] : groups) res.push_back(move(bucket));
    return res;
}`,
  },
  {
    id: 'minimum-window-substring',
    title: 'Minimum Window Substring',
    lcNumber: 76,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/smallest-window-in-the-string--containing-all-the-characters-of-another-string-1587115621',
    leetcodeUrl: 'https://leetcode.com/problems/minimum-window-substring/',
    difficulty: 'Hard',
    pattern: 'Variable Sliding Window',
    logicSlug: 'frequency-and-window',
    summary: 'Expand right until all required characters are covered, then shrink left as tightly as possible.',
    problemStatement:
      'Given strings s and t, return the shortest contiguous substring of s that contains every character in t (including duplicates). Return "" if none exists.',
    exampleInput: 's = "ADOBECODEBANC", t = "ABC"',
    exampleOutput: '"BANC"',
    hints: [
      'Track need[256] and a counter missing = t.size().',
      'Decrement missing only when need[s[r]] > 0 BEFORE decrementing need[s[r]].',
      'Once missing == 0, shrink l and update best length until a needed char leaves.',
    ],
    approaches: [
      {
        name: 'Expand & Shrink Window',
        tag: 'Optimal',
        time: 'O(n + m)',
        space: 'O(1)',
        explanation: 'Both l and r traverse s at most once; need[] tracks surplus as negative counts.',
      },
    ],
    keyTakeaway: 'Storing surplus counts as negative numbers lets one array handle both expanding and shrinking cleanly.',
    timeComplexity: 'O(n + m)',
    spaceComplexity: 'O(1)',
    codeCpp: `string minWindow(string s, string t) {
    if (s.size() < t.size()) return "";
    int need[256] = {0};
    for (unsigned char c : t) need[c]++;
    int missing = t.size(), l = 0, bestLen = INT_MAX, bestStart = 0;

    for (int r = 0; r < (int)s.size(); r++) {
        unsigned char c = s[r];
        if (need[c] > 0) missing--;
        need[c]--;

        while (missing == 0) {
            if (r - l + 1 < bestLen) {
                bestLen = r - l + 1;
                bestStart = l;
            }
            unsigned char lc = s[l++];
            need[lc]++;
            if (need[lc] > 0) missing++;
        }
    }
    return bestLen == INT_MAX ? "" : s.substr(bestStart, bestLen);
}`,
  },
];

export const stringsTopic: DsaTopic = {
  slug: 'strings',
  name: 'Strings',
  shortName: 'Strings',
  phase: 1,
  phaseLabel: 'Phase 1 · Foundations',
  days: '3 Days',
  targetProblems: 33,
  order: 3,
  summary:
    'C++ std::string internals, two pointers, frequency arrays, sliding window substrings, Expand Around Center, Manacher, KMP, Z-Algorithm, Rabin–Karp hashing, and parentheses rules.',
  heroTagline: 'Stop re-reading characters you have already checked.',
  workedExample: {
    title: 'How KMP Skips Useless Re-Checking',
    analogy:
      'Imagine searching for "ABAB" inside "ABACABAB". After "ABA" matches and fails at "C", brute force walks back to index 1. KMP already noticed that the last "A" matches the first "A" (stored in LPS), so it keeps the text pointer moving forward without ever rewinding!',
    input: 'text = "ABACABAB", pattern = "ABAB"',
    steps: [
      'Build LPS for "ABAB": [0, 0, 1, 2] (for "ABA", prefix "A" == suffix "A" → length 1).',
      'Compare indices 0..2: "ABA" matches, then "C" != "B" at text[3].',
      'Jump pattern index j from 3 to lps[2] = 1 (text index stays at 3!).',
      'Compare text[3] ("C") with pattern[1] ("B"): mismatch, jump j to lps[0] = 0, then advance i to 4.',
      'From index 4 onward, "ABAB" matches completely → return start index 4!',
    ],
    output: '4 (found in one forward scan of the text)',
    whyItClicks:
      'Text index i never moves backward — every mismatch reuses the matching prefix you already paid to verify.',
  },
  prerequisites: ['Arrays (indexing, two pointers)', 'Sliding Window basics', 'Modular arithmetic basics (for hashing)'],
  coreIdeas: [
    'C++ std::string mutability & amortized push_back',
    'Fixed 26 / 256 frequency arrays & sliding windows',
    'Expand Around Center & Manacher O(n) palindromes',
    'KMP (LPS) & Z-Algorithm linear pattern matching',
    'Polynomial rolling hash & double hashing',
    'Parentheses depth & greedy balancing',
  ],
  conceptMap: {
    overview:
      'Start with how strings live in memory and fast single-pass scans, move through frequency arrays and windows, then unlock linear-time palindromes and pattern matching.',
    nodes: [
      {
        id: 'basics',
        step: 1,
        label: 'String Basics',
        layer: 'Foundation',
        role: 'std::string, ASCII codes, push_back vs s + ch, reversal, and two-pointer checks.',
        tags: ['ASCII', 'O(1) space'],
        logicSlug: 'string-basics',
        x: 16,
        y: 22,
      },
      {
        id: 'freq',
        step: 2,
        label: 'Freq & Window',
        layer: 'Pattern',
        role: 'Fixed freq[26] arrays, anagrams, conversions, and variable sliding windows.',
        tags: ['Anagrams', 'Window'],
        logicSlug: 'frequency-and-window',
        x: 50,
        y: 18,
      },
      {
        id: 'parens',
        step: 3,
        label: 'Parentheses & Greedy',
        layer: 'Application',
        role: 'Track open balance, nesting depth, and minimal edits in one pass.',
        tags: ['Depth', 'Balance'],
        logicSlug: 'parentheses-and-greedy',
        x: 84,
        y: 22,
      },
      {
        id: 'pal',
        step: 4,
        label: 'Palindromes',
        layer: 'Technique',
        role: 'Expand Around Center (O(n²)) and Manacher mirror trick (O(n)).',
        tags: ['Center', 'Manacher'],
        logicSlug: 'palindromes',
        x: 24,
        y: 72,
      },
      {
        id: 'kmp',
        step: 5,
        label: 'KMP & Z-Algo',
        layer: 'Technique',
        role: 'Use LPS borders or Z-boxes to match patterns in guaranteed O(n + m).',
        tags: ['LPS', 'Z-Box'],
        logicSlug: 'pattern-matching',
        x: 56,
        y: 76,
      },
      {
        id: 'hash',
        step: 6,
        label: 'Rolling Hash',
        layer: 'Application',
        role: 'Map substrings to integers mod M for O(1) equality checks and Rabin–Karp.',
        tags: ['Double Hash', 'BS'],
        logicSlug: 'rolling-hash',
        x: 86,
        y: 72,
      },
    ],
    edges: [
      { from: 'basics', to: 'freq', label: 'count chars' },
      { from: 'freq', to: 'parens', label: 'single-pass state' },
      { from: 'basics', to: 'pal', label: 'two-end symmetry' },
      { from: 'pal', to: 'kmp', label: 'border trick' },
      { from: 'kmp', to: 'hash', label: 'fast substring eq' },
    ],
  },
  logics: [
    {
      slug: 'string-basics',
      title: 'Fundamentals, ASCII & Two Pointers',
      subtitle: 'How C++ std::string Works Under the Hood',
      summary:
        'Master mutable C++ strings, ASCII digit/letter math, why s += ch stays fast while s = s + ch silently becomes O(n²), and clean two-pointer scans.',
      intuition:
        'A std::string is a dynamic char array with a hidden length counter and trailing null byte (\'\\0\'). Treat lowercase letters as numbers 0..25 with c - \'a\' and digits as 0..9 with c - \'0\'.',
      whenToUse: [
        'Palindrome checks, reversing words, or checking rotations',
        'Building a result string character by character inside a loop',
        'Comparing prefixes or mapping characters 1-to-1',
      ],
      keyInvariants: [
        'Use s.push_back(ch) or s += ch (amortized O(1)); reserve(n) when final size is known.',
        'Always cast char to unsigned char before indexing a 256-slot array or calling isdigit/isalnum.',
        'For rotation checks, verify equal length first, then search inside s + s.',
      ],
      pitfalls: [
        'Writing res = res + ch inside a loop copies the entire string each time (O(n²)).',
        'Using cin >> s stops at the first space; use getline(cin, s) for whole lines.',
        'Checking only s -> t for isomorphic strings misses two letters mapping to the same target.',
      ],
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1) extra',
      templateTitle: 'Safe String Building & Two-Pointer Skeleton',
      templateCpp: `// 1. Read a full line (including spaces):
string line;
getline(cin, line);

// 2. Fast O(n) building (never use s = s + ch!):
string out;
out.reserve(line.size());
for (char c : line) {
    if (isalnum(static_cast<unsigned char>(c))) {
        out.push_back(char(tolower(static_cast<unsigned char>(c))));
    }
}

// 3. Opposite-end two-pointer check:
int l = 0, r = (int)out.size() - 1;
bool ok = true;
while (l < r) {
    if (out[l++] != out[r--]) { ok = false; break; }
}`,
      flowOverview: 'Watch two opposite-end pointers verify "racecar" in O(1) extra space.',
      arrayTrace: {
        title: 'Two-Pointer Palindrome Check on "racecar"',
        subtitle: 'Compare outer pairs and walk inward until l >= r',
        frames: [
          { label: 'Start', values: ['r', 'a', 'c', 'e', 'c', 'a', 'r'], pointers: { l: 0, r: 6 }, highlight: [0, 6], note: 's[0] == s[6] ("r" == "r") → match!', stateChips: ['ok = true'] },
          { label: 'Step 2', values: ['r', 'a', 'c', 'e', 'c', 'a', 'r'], pointers: { l: 1, r: 5 }, highlight: [1, 5], note: 's[1] == s[5] ("a" == "a") → match!', stateChips: ['ok = true'] },
          { label: 'Step 3', values: ['r', 'a', 'c', 'e', 'c', 'a', 'r'], pointers: { l: 2, r: 4 }, highlight: [2, 4], note: 's[2] == s[4] ("c" == "c") → match!', stateChips: ['ok = true'] },
          { label: 'Done', values: ['r', 'a', 'c', 'e', 'c', 'a', 'r'], pointers: { l: 3, r: 3 }, highlight: [3], note: 'l == r at middle "e" — loop stops, return true!', stateChips: ['return true'] },
        ],
      },
      flowSteps: [
        { step: 1, title: 'Store & Index', state: '0..n-1', input: 'std::string', output: 'O(1) access', detail: 'Access s[i] directly like an array; lowercase letters map via s[i] - \'a\'.', complexity: 'O(1)', intensity: 30 },
        { step: 2, title: 'Build Safely', state: 'push_back', input: 'char ch', output: 'amortized O(1)', detail: 'Capacity doubles when full, keeping total append cost O(n).', complexity: 'O(n) total', intensity: 60 },
        { step: 3, title: 'Scan Inward', state: 'l++, r--', input: 's[l] vs s[r]', output: 'true/false', detail: 'Stop on first mismatch without creating a reversed copy.', complexity: 'O(n)', intensity: 88 },
      ],
    },
    {
      slug: 'frequency-and-window',
      title: 'Frequency Arrays, Conversions & Sliding Window',
      subtitle: 'Turn Substring Searches from O(n²) into O(n)',
      summary:
        'Replace slow hash maps with fixed int freq[26] or freq[256] arrays, handle clean conversions (Roman, atoi), and slide windows across substrings in a single pass.',
      intuition:
        'Alphabets are tiny (26 lowercase or 256 ASCII). A tiny stack array tracks every count in nanoseconds. Combine it with two forward-moving pointers (l, r) and every substring check runs in linear time.',
      whenToUse: [
        'Checking anagrams, grouping anagrams, or sorting characters by frequency',
        'Longest/shortest substring with distinct chars or covering a target string t',
        'Parsing numeric strings (Roman numerals, atoi) with overflow safety',
      ],
      keyInvariants: [
        'For "longest valid window", shrink only while the window breaks the rule.',
        'For "shortest valid window", shrink as long as the window stays valid.',
        'Track last-seen positions initialized to -1 so l = max(l, last[c] + 1) never moves backward.',
      ],
      pitfalls: [
        'Forgetting negative surplus counts when tracking minimum window substrings.',
        'Checking res > INT_MAX after multiplying by 10 (causes overflow UB).',
        'Building an anagram key like "111" without separators ("1#11" != "11#1").',
      ],
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1) for fixed alphabet',
      templateTitle: 'Variable Sliding Window Template (Strings)',
      templateCpp: `int freq[256] = {0};
int l = 0, best = 0;
for (int r = 0; r < (int)s.size(); r++) {
    unsigned char rc = s[r];
    freq[rc]++; // expand right

    while (/* window violates rule */) {
        unsigned char lc = s[l++];
        freq[lc]--; // shrink left
    }
    best = max(best, r - l + 1);
}`,
      flowOverview: 'Watch the window slide across "abca" while keeping all characters distinct.',
      arrayTrace: {
        title: 'Longest Distinct Window on "abca"',
        subtitle: 'Jump l straight to last[c] + 1 when a duplicate enters',
        frames: [
          { label: 'r = 0', values: ['a', 'b', 'c', 'a'], window: [0, 0], pointers: { l: 0, r: 0 }, note: 'Add "a". No repeat. best = 1.', stateChips: ['best = 1', 'len = 1'] },
          { label: 'r = 1', values: ['a', 'b', 'c', 'a'], window: [0, 1], pointers: { l: 0, r: 1 }, note: 'Add "b". All distinct. best = 2.', stateChips: ['best = 2', 'len = 2'] },
          { label: 'r = 2', values: ['a', 'b', 'c', 'a'], window: [0, 2], pointers: { l: 0, r: 2 }, note: 'Add "c". All distinct. best = 3.', stateChips: ['best = 3', 'len = 3'] },
          { label: 'r = 3', values: ['a', 'b', 'c', 'a'], window: [1, 3], pointers: { l: 1, r: 3 }, highlight: [3], note: '"a" last seen at 0 >= l(0) → jump l to 1! len = 3.', stateChips: ['best = 3', 'l → 1'] },
        ],
      },
      flowSteps: [
        { step: 1, title: 'Count in Array', state: 'freq[26]', input: 'c - \'a\'', output: 'O(1) lookup', detail: 'Zero collisions and cache-friendly stack storage.', complexity: 'O(1)', intensity: 35 },
        { step: 2, title: 'Expand Right', state: 'r++', input: 's[r]', output: 'update window', detail: 'Include the next character and update missing/maxFreq counters.', complexity: 'O(n) total', intensity: 68 },
        { step: 3, title: 'Shrink Left', state: 'l++', input: 'valid / invalid', output: 'update best', detail: 'Each index leaves the window at most once → guaranteed linear time.', complexity: 'Amortized O(1)', intensity: 92 },
      ],
    },
    {
      slug: 'palindromes',
      title: 'Expand Around Center & Manacher\'s Algorithm',
      subtitle: 'From Simple O(n²) to Linear O(n) Palindromes',
      summary:
        'Find every palindromic substring cleanly by expanding outward from odd and even centers, then level up to Manacher\'s mirror trick for strict O(n) worst-case time.',
      intuition:
        'Every palindrome mirrors around its center — either one letter (odd: "aba") or a gap between two letters (even: "abba"). Manacher inserts "#" between letters so every palindrome becomes odd, then reuses already-measured mirrors inside the rightmost palindrome [l, r].',
      whenToUse: [
        'Longest palindromic substring (Expand for n <= 2000; Manacher for n up to 10⁶)',
        'Counting all palindromic substrings in O(n²) time and O(1) space',
        'Minimum characters to prepend for a palindrome (KMP on s + "#" + rev(s))',
      ],
      keyInvariants: [
        'There are exactly 2n − 1 centers: n single characters + (n − 1) adjacent gaps.',
        'In Manacher, p[i] stores the radius (not full length) around center i in the "#" string.',
        'Right boundary r in Manacher only increases, so total extra comparisons stay O(n).',
      ],
      pitfalls: [
        'Forgetting even-length centers ("abba" has center between indices 1 and 2).',
        'Forgetting sentinel guards ("^" and "$") or explicit bounds checks in Manacher.',
        'In KMP palindrome tricks, forgetting the separator "#" in s + "#" + reverse(s) causes false overlap past n.',
      ],
      timeComplexity: 'O(n²) center / O(n) Manacher',
      spaceComplexity: 'O(1) center / O(n) Manacher',
      templateTitle: 'Manacher\'s Algorithm (O(n) Longest Palindrome)',
      templateCpp: `string manacher(const string& s) {
    string t = "^";
    for (char c : s) { t += '#'; t += c; }
    t += "#$";
    int m = t.size(), c = 0, r = 0, bestLen = 0, bestCenter = 0;
    vector<int> p(m, 0);

    for (int i = 1; i < m - 1; i++) {
        int mirror = 2 * c - i;
        if (i < r) p[i] = min(r - i, p[mirror]);
        while (t[i + 1 + p[i]] == t[i - 1 - p[i]]) p[i]++;
        if (i + p[i] > r) { c = i; r = i + p[i]; }
        if (p[i] > bestLen) { bestLen = p[i]; bestCenter = i; }
    }
    return s.substr((bestCenter - bestLen) / 2, bestLen);
}`,
      flowOverview: 'Expand outward from center "b" inside "cbbd" and "babad" to find symmetry.',
      arrayTrace: {
        title: 'Expand Around Center on "babad"',
        subtitle: 'Center at index 2 ("b") grows outward while left == right',
        frames: [
          { label: 'Center i=2', values: ['b', 'a', 'b', 'a', 'd'], pointers: { l: 2, r: 2 }, highlight: [2], note: 'Odd center "b" → palindrome len 1.', stateChips: ['len = 1'] },
          { label: 'Expand 1', values: ['b', 'a', 'b', 'a', 'd'], pointers: { l: 1, r: 3 }, highlight: [1, 3], note: 's[1] == s[3] ("a" == "a") → palindrome "aba", len 3!', stateChips: ['len = 3', 'best = "aba"'] },
          { label: 'Expand 2', values: ['b', 'a', 'b', 'a', 'd'], pointers: { l: 0, r: 4 }, swapped: [0, 4], note: 's[0] ("b") != s[4] ("d") → stop expanding.', stateChips: ['stop', 'best = "aba"'] },
        ],
      },
      flowSteps: [
        { step: 1, title: 'Pad With #', state: '^#a#b#a#$', input: 'string s', output: 'uniform odd len', detail: 'Even palindromes now center cleanly on a "#" symbol.', complexity: 'O(n)', intensity: 35 },
        { step: 2, title: 'Copy Mirror Radius', state: '2·c − i', input: 'i < r', output: 'min(r-i, p[mir])', detail: 'Reuse symmetry already proved inside [c-p[c], r].', complexity: 'O(1)', intensity: 76 },
        { step: 3, title: 'Extend Past r', state: 'r grows', input: 'boundary chars', output: 'new (c, r)', detail: 'Every matching extension strictly pushes r to the right → O(n) total.', complexity: 'Amortized O(1)', intensity: 95 },
      ],
    },
    {
      slug: 'pattern-matching',
      title: 'KMP Prefix Function (LPS) & Z-Algorithm',
      subtitle: 'Guaranteed O(n + m) Exact Pattern Matching',
      summary:
        'Eliminate worst-case O(n·m) backtracking on repetitive text using either the KMP LPS fallback table or the Z-Algorithm prefix-match array.',
      intuition:
        'When a pattern mismatch happens after j matching letters, you already know what those last j letters of the text are! Both KMP and Z-Algorithm reuse that exact overlap so your text scan moves only forward.',
      whenToUse: [
        'Exact substring search with guaranteed O(n + m) worst-case (beats naive/single hash)',
        'Finding the shortest repeating period of a string (n % (n - lps[n-1]) == 0)',
        'Longest prefix that is also a suffix (Happy Prefix, palindrome front insertion)',
      ],
      keyInvariants: [
        'lps[i] = length of longest PROPER prefix of p[0..i] equal to a suffix of p[0..i].',
        'On mismatch with j > 0, jump j = lps[j - 1] (do NOT advance text index i).',
        'Z[i] = longest substring starting at i matching the prefix starting at 0.',
      ],
      pitfalls: [
        'Writing j = lps[j] instead of j = lps[j - 1] causes infinite loops.',
        'Forgetting to reset j = lps[j - 1] after recording a match when finding ALL occurrences.',
        'Forgetting a unique separator ("#") in pattern + "#" + text for the Z-Algorithm.',
      ],
      timeComplexity: 'O(n + m)',
      spaceComplexity: 'O(m) or O(n + m)',
      templateTitle: 'KMP LPS Build + Z-Array Build',
      templateCpp: `vector<int> buildLPS(const string& p) {
    int m = p.size();
    vector<int> lps(m, 0);
    for (int i = 1, len = 0; i < m; ) {
        if (p[i] == p[len]) lps[i++] = ++len;
        else if (len) len = lps[len - 1];
        else lps[i++] = 0;
    }
    return lps;
}

vector<int> buildZ(const string& s) {
    int n = s.size(), l = 0, r = 0;
    vector<int> z(n, 0);
    for (int i = 1; i < n; i++) {
        if (i <= r) z[i] = min(r - i + 1, z[i - l]);
        while (i + z[i] < n && s[z[i]] == s[i + z[i]]) z[i]++;
        if (i + z[i] - 1 > r) { l = i; r = i + z[i] - 1; }
    }
    return z;
}`,
      flowOverview: 'Build the LPS fallback table on "ABABC" step by step.',
      arrayTrace: {
        title: 'Building LPS for "ABABC"',
        subtitle: 'len tracks the active matching prefix length',
        frames: [
          { label: 'i = 1', values: ['A', 'B', 'A', 'B', 'C'], pointers: { len: 0, i: 1 }, note: 'B != A, len=0 → lps[1]=0, move i.', stateChips: ['lps = [0,0,-,-,-]'] },
          { label: 'i = 2', values: ['A', 'B', 'A', 'B', 'C'], pointers: { len: 0, i: 2 }, highlight: [0, 2], note: 'A == A → len=1, lps[2]=1!', stateChips: ['lps = [0,0,1,-,-]'] },
          { label: 'i = 3', values: ['A', 'B', 'A', 'B', 'C'], pointers: { len: 1, i: 3 }, highlight: [1, 3], note: 'B == B → len=2, lps[3]=2 ("AB")!', stateChips: ['lps = [0,0,1,2,-]'] },
          { label: 'i = 4', values: ['A', 'B', 'A', 'B', 'C'], pointers: { len: 2, i: 4 }, swapped: [2, 4], note: 'C != A → fallback len = lps[1] = 0; still C != A → lps[4]=0.', stateChips: ['lps = [0,0,1,2,0]'] },
        ],
      },
      flowSteps: [
        { step: 1, title: 'Match p[i] == p[len]', state: '++len', input: 'extend border', output: 'lps[i] = len', detail: 'Both prefix and suffix grow by 1 character together.', complexity: 'O(1)', intensity: 58 },
        { step: 2, title: 'Fallback len > 0', state: 'len = lps[len-1]', input: 'keep i fixed', output: 'shorter border', detail: 'Try the next longest prefix that matches the suffix ending at len-1.', complexity: 'Amortized O(1)', intensity: 88 },
        { step: 3, title: 'No Match & len == 0', state: 'lps[i] = 0', input: 'advance i', output: 'border = 0', detail: 'No proper prefix matches here, so move to the next index.', complexity: 'O(1)', intensity: 40 },
      ],
    },
    {
      slug: 'rolling-hash',
      title: 'Polynomial Rolling Hash & Rabin–Karp',
      subtitle: 'O(1) Substring Equality Checks',
      summary:
        'Convert every prefix of a string into a base-P integer modulo M so you can compare any two substrings in O(1) — and use double hashing to crush collision risk.',
      intuition:
        'Think of "abc" like the base-10 number 123. To pull out any slice [l, r), just subtract the shifted left prefix — the exact same way 12345 − 12×1000 gives 345 in O(1)!',
      whenToUse: [
        'Multiple substring equality or palindrome queries in O(1) each',
        'Searching for multiple patterns of the same length (Rabin–Karp)',
        'Binary search on answer length + duplicate substring check (Longest Duplicate Substring)',
      ],
      keyInvariants: [
        'Always map \'a\' to 1 (never 0), otherwise "a" and "aa" both hash to 0!',
        'Always add + M before % M after subtraction so the hash stays non-negative.',
        'Use two independent (P, M) pairs (double hash) to avoid birthday-paradox collisions.',
      ],
      pitfalls: [
        'Using single 32-bit mod in contests: with ~45,000 substrings, collision probability crosses 50%!',
        'Multiplying two 64-bit hashes without __int128 or picking primes < 2×10⁹ overflows long long.',
      ],
      timeComplexity: 'O(n) build, O(1) query',
      spaceComplexity: 'O(n)',
      templateTitle: 'Safe Double Polynomial Hash Struct (C++)',
      templateCpp: `struct StringHash {
    static constexpr long long P1 = 31, M1 = 1e9 + 7;
    static constexpr long long P2 = 37, M2 = 1e9 + 9;
    vector<long long> h1, h2, p1, p2;

    StringHash(const string& s) {
        int n = s.size();
        h1.assign(n + 1, 0); h2.assign(n + 1, 0);
        p1.assign(n + 1, 1); p2.assign(n + 1, 1);
        for (int i = 0; i < n; i++) {
            int val = s[i] - 'a' + 1; // map 'a' -> 1, never 0!
            h1[i + 1] = (h1[i] * P1 + val) % M1;
            h2[i + 1] = (h2[i] * P2 + val) % M2;
            p1[i + 1] = (p1[i] * P1) % M1;
            p2[i + 1] = (p2[i] * P2) % M2;
        }
    }

    // Half-open slice s[l..r) in O(1):
    pair<long long, long long> get(int l, int r) const {
        long long x1 = (h1[r] - h1[l] * p1[r - l] % M1 + M1) % M1;
        long long x2 = (h2[r] - h2[l] * p2[r - l] % M2 + M2) % M2;
        return {x1, x2};
    }
};`,
      flowOverview: 'Precompute prefix hashes once, then extract any substring fingerprint in O(1).',
      flowSteps: [
        { step: 1, title: 'Pick Prime Base & Mod', state: 'P=31, M=1e9+7', input: 'alphabet 26', output: 'power table p[]', detail: 'Choose P larger than alphabet size; pair with a second (P2, M2) for safety.', complexity: 'O(n)', intensity: 35 },
        { step: 2, title: 'Build Prefix Hash', state: 'h[i+1] = h[i]·P + val', input: 's[i] - \'a\' + 1', output: 'h[1..n]', detail: 'Adding 1 ensures "a", "aa", and "aaa" have distinct values.', complexity: 'O(n)', intensity: 68 },
        { step: 3, title: 'Extract Slice [l, r)', state: '(h[r]-h[l]·p[len]+M)%M', input: 'l, r', output: 'pair<ll,ll>', detail: 'Match both hashes to rule out accidental collisions.', complexity: 'O(1)', intensity: 94 },
      ],
    },
    {
      slug: 'parentheses-and-greedy',
      title: 'Parentheses Balancing & Greedy Strings',
      subtitle: 'Single-Pass Counters, Depth & Construction',
      summary:
        'Use a simple open-bracket counter instead of a stack whenever there is only one bracket type, track nesting depth cleanly, and apply simple greedy rules for construction problems.',
      intuition:
        'For single-type brackets "(" and ")", a stack only stores its own size! A single integer balance tracks how many "(" are currently unclosed. Use an actual stack only when multiple types ("()", "[]", "{}") must match in LIFO order.',
      whenToUse: [
        'Removing outermost parentheses, max nesting depth, minimum adds to balance',
        'Multi-type bracket validation ("{[()]}") using a stack',
        'Run-length generation (Count and Say) and small-alphabet substring metrics (Beauty Sum)',
      ],
      keyInvariants: [
        'A single-type parenthesis string is valid iff balance never drops below 0 and ends at 0.',
        'When balance hits 0 during a scan, you have just closed one complete primitive block.',
        'For "min add to make valid", count unmatched ")" (when balance would go negative) + leftover "(".',
      ],
      pitfalls: [
        'Forgetting to check stack.empty() at the end leaves unclosed "(" accepted.',
        'Incrementing depth BEFORE checking "balance > 0" breaks Remove Outermost Parentheses.',
        'In Beauty Sum, counting min frequency must skip letters with count == 0!',
      ],
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1) single type / O(n) multi-type',
      templateTitle: 'Primitive Parenthesis Counter (O(1) Space)',
      templateCpp: `int balance = 0, unmatchedClose = 0;
for (char c : s) {
    if (c == '(') {
        balance++;
    } else {
        if (balance > 0) balance--;
        else unmatchedClose++;
    }
}
int minAdd = unmatchedClose + balance;`,
      flowOverview: 'Track balance step by step on "(()())(())" to spot primitive groups.',
      arrayTrace: {
        title: 'Tracking Depth on "(()())"',
        subtitle: 'Keep "(" only when balance > 0 before incrementing',
        frames: [
          { label: 'idx 0: (', values: ['(', '(', ')', '(', ')', ')'], pointers: { i: 0 }, highlight: [0], note: 'balance was 0 → outer "(", skip. balance → 1.', stateChips: ['bal = 1', 'out = ""'] },
          { label: 'idx 1: (', values: ['(', '(', ')', '(', ')', ')'], pointers: { i: 1 }, highlight: [1], note: 'balance was 1 > 0 → keep "(". balance → 2.', stateChips: ['bal = 2', 'out = "("'] },
          { label: 'idx 2: )', values: ['(', '(', ')', '(', ')', ')'], pointers: { i: 2 }, highlight: [2], note: 'balance → 1 > 0 → keep ")".', stateChips: ['bal = 1', 'out = "()"'] },
          { label: 'idx 5: )', values: ['(', '(', ')', '(', ')', ')'], pointers: { i: 5 }, highlight: [5], note: 'After keeping "()" at 3,4: balance → 0 → outer ")", skip!', stateChips: ['bal = 0', 'out = "()()"'] },
        ],
      },
      flowSteps: [
        { step: 1, title: 'See Opening (', state: 'balance++', input: '"("', output: 'depth rises', detail: 'Track max(maxDepth, balance) for nesting depth.', complexity: 'O(1)', intensity: 50 },
        { step: 2, title: 'See Closing )', state: 'balance--', input: '")"', output: 'match or fix', detail: 'If balance is already 0, this ")" has no partner and needs an inserted "(".', complexity: 'O(1)', intensity: 75 },
        { step: 3, title: 'End Check', state: 'leftover = balance', input: 'end of s', output: 'total fixes', detail: 'Any remaining balance equals unclosed "(" that need ")" at the end.', complexity: 'O(1)', intensity: 90 },
      ],
    },
  ],
  questions: [...coreStringsQuestions, ...stringsExtraQuestions],
};
