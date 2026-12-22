import type { DsaTopic, DsaQuestion } from './types';
import { stackExtraQuestions } from './stackExtraQuestions';

const coreStackQuestions: DsaQuestion[] = [
  // ── 1. stack-basics ───────────────────────────────────────────
  {
    id: 'stack-using-array',
    title: 'Implement Stack Using Array',
    gfgUrl: 'https://www.geeksforgeeks.org/problems/implement-stack-using-array/1',
    difficulty: 'Easy',
    pattern: 'LIFO Design',
    logicSlug: 'stack-basics',
    summary: 'Track a single top index initialized to −1: push increments then writes, pop reads then decrements.',
    problemStatement:
      'Implement a fixed-capacity stack supporting push(x) and pop() (return -1 on underflow) in O(1) time.',
    exampleInput: 'push(2), push(3), pop(), push(4), pop()',
    exampleOutput: '3, 4',
    hints: [
      'Initialize top = -1 so empty check is simply (top == -1).',
      'Guard overflow when top + 1 == capacity.',
    ],
    approaches: [
      {
        name: 'Array + Top Index',
        tag: 'Optimal',
        time: 'O(1) per op',
        space: 'O(cap)',
        explanation: 'All stack operations touch only one end of the array.',
      },
    ],
    keyTakeaway: 'In C++ contests, std::vector with push_back/pop_back/back beats std::stack in speed and flexibility.',
    timeComplexity: 'O(1) per op',
    spaceComplexity: 'O(cap)',
    codeCpp: `class MyStack {
    int arr[1000];
    int topIdx = -1;
public:
    void push(int x) {
        if (topIdx + 1 < 1000) arr[++topIdx] = x;
    }
    int pop() {
        if (topIdx == -1) return -1;
        return arr[topIdx--];
    }
};`,
  },
  {
    id: 'stack-using-linked-list',
    title: 'Implement Stack Using Linked List',
    gfgUrl: 'https://www.geeksforgeeks.org/problems/implement-stack-using-linked-list/1',
    difficulty: 'Easy',
    pattern: 'Head Insertion LIFO',
    logicSlug: 'stack-basics',
    summary: 'Push and pop strictly at the linked-list head so every operation runs in O(1) with zero fixed size limit.',
    problemStatement:
      'Design a dynamic stack backed by a singly linked list supporting push(x) and pop() in O(1).',
    exampleInput: 'push(10), push(20), pop()',
    exampleOutput: '20',
    hints: [
      'Never push/pop at the tail — finding the previous node before tail costs O(n).',
      'Delete popped nodes cleanly to avoid memory leaks in C++.',
    ],
    approaches: [
      {
        name: 'Head-Only Linked List',
        tag: 'Optimal',
        time: 'O(1) per op',
        space: 'O(n)',
        explanation: 'Always allocate at head on push and unlink head on pop.',
      },
    ],
    keyTakeaway: 'Stack operations map naturally to linked-list head insert and delete.',
    timeComplexity: 'O(1) per op',
    spaceComplexity: 'O(n)',
    codeCpp: `struct StackNode {
    int data;
    StackNode* next;
    StackNode(int x, StackNode* n = nullptr) : data(x), next(n) {}
};

class MyLinkedStack {
    StackNode* topNode = nullptr;
public:
    void push(int x) { topNode = new StackNode(x, topNode); }
    int pop() {
        if (!topNode) return -1;
        int val = topNode->data;
        StackNode* tmp = topNode;
        topNode = topNode->next;
        delete tmp;
        return val;
    }
};`,
  },
  {
    id: 'stack-using-queue',
    title: 'Implement Stack Using a Single Queue',
    lcNumber: 225,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/stack-using-queue/1',
    leetcodeUrl: 'https://leetcode.com/problems/implement-stack-using-queues/',
    difficulty: 'Easy',
    pattern: 'Queue Rotation',
    logicSlug: 'stack-basics',
    summary: 'After pushing x into the queue, rotate the previous (size − 1) elements behind it so x sits at the front.',
    problemStatement:
      'Simulate a LIFO stack using only FIFO queue operations (push, pop, front, size, empty).',
    exampleInput: 'push(1), push(2), top(), pop()',
    exampleOutput: '2, 2',
    hints: [
      'Save sz = q.size() before pushing x.',
      'After q.push(x), pop from front and push to back exactly sz times.',
    ],
    approaches: [
      {
        name: 'Single-Queue Rotate on Push',
        tag: 'Optimal',
        time: 'O(n) push / O(1) pop',
        space: 'O(n)',
        explanation: 'Rotating keeps the newest pushed element permanently at q.front().',
      },
    ],
    keyTakeaway: 'A single FIFO queue can mimic LIFO by rotating older elements behind each newly pushed element.',
    timeComplexity: 'O(n) push / O(1) pop',
    spaceComplexity: 'O(n)',
    codeCpp: `class MyStack {
    queue<int> q;
public:
    void push(int x) {
        int sz = q.size();
        q.push(x);
        while (sz--) {
            q.push(q.front());
            q.pop();
        }
    }
    int pop() {
        if (q.empty()) return -1;
        int val = q.front();
        q.pop();
        return val;
    }
    int top() { return q.empty() ? -1 : q.front(); }
    bool empty() { return q.empty(); }
};`,
  },
  {
    id: 'min-stack-o1',
    title: 'Get Minimum Element from Stack (Min Stack)',
    lcNumber: 155,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/get-minimum-element-from-stack/1',
    leetcodeUrl: 'https://leetcode.com/problems/min-stack/',
    difficulty: 'Medium',
    pattern: 'Encoded Min State',
    logicSlug: 'stack-basics',
    summary: 'Support push, pop, top, and getMin all in O(1) — either with (val, curMin) pairs or O(1) extra space math.',
    problemStatement:
      'Design a stack supporting push(x), pop(), top(), and getMin() in strict O(1) time.',
    exampleInput: 'push(-2), push(0), push(-3), getMin(), pop(), top(), getMin()',
    exampleOutput: '-3, 0, -2',
    hints: [
      'Simple version: store pair<int, int> = {val, min(val, st.top().second)}.',
      'O(1) extra space version: when val < mn, push encoded = 2*val - mn (using long long!) and set mn = val.',
    ],
    approaches: [
      {
        name: 'Pair Stack {val, minSoFar}',
        tag: 'Better',
        time: 'O(1) all ops',
        space: 'O(n) extra',
        explanation: 'Simplest and zero overflow risk.',
      },
      {
        name: '2*val − min Encoding',
        tag: 'Optimal',
        time: 'O(1) all ops',
        space: 'O(1) extra',
        explanation: 'Encoded marker is strictly less than the new min, letting pop recover prevMin = 2*mn − encoded.',
      },
    ],
    keyTakeaway: 'Always use long long for 2*val - mn so signed 32-bit INT_MIN / INT_MAX values never overflow.',
    timeComplexity: 'O(1) all ops',
    spaceComplexity: 'O(1) extra',
    codeCpp: `class MinStack {
    stack<long long> st;
    long long mn = 0;
public:
    void push(int val) {
        long long x = val;
        if (st.empty()) {
            st.push(x);
            mn = x;
        } else if (x >= mn) {
            st.push(x);
        } else {
            st.push(2 * x - mn); // encoded < new mn
            mn = x;
        }
    }
    void pop() {
        if (st.empty()) return;
        if (st.top() < mn) mn = 2 * mn - st.top();
        st.pop();
    }
    int top() { return st.top() < mn ? (int)mn : (int)st.top(); }
    int getMin() { return (int)mn; }
};`,
  },
  {
    id: 'reverse-a-stack',
    title: 'Reverse a Stack Using Recursion',
    gfgUrl: 'https://www.geeksforgeeks.org/problems/reverse-a-stack/1',
    difficulty: 'Medium',
    pattern: 'Call-Stack Recursion',
    logicSlug: 'stack-basics',
    summary: 'Pop down to empty, then insert each popped item at the bottom on the way back up.',
    problemStatement:
      'Reverse the order of elements in a stack using only standard stack operations and recursion (no extra vector/queue).',
    exampleInput: 'top→ [1, 2, 3, 4]',
    exampleOutput: 'top→ [4, 3, 2, 1]',
    hints: [
      'Write helper insertAtBottom(st, x) that holds items on the call stack until st is empty.',
      'reverse(st) pops top, recursively reverses the rest, then calls insertAtBottom.',
    ],
    approaches: [
      {
        name: 'Double Recursion (Insert at Bottom)',
        tag: 'Optimal',
        time: 'O(n²)',
        space: 'O(n) call stack',
        explanation: 'Uses the program call stack as the only temporary storage.',
      },
    ],
    keyTakeaway: 'Thinking of the call stack as a second stack makes recursive stack problems effortless to trace.',
    timeComplexity: 'O(n²)',
    spaceComplexity: 'O(n)',
    codeCpp: `void insertAtBottom(stack<int>& st, int x) {
    if (st.empty()) { st.push(x); return; }
    int top = st.top();
    st.pop();
    insertAtBottom(st, x);
    st.push(top);
}

void reverseStack(stack<int>& st) {
    if (st.empty()) return;
    int top = st.top();
    st.pop();
    reverseStack(st);
    insertAtBottom(st, top);
}`,
  },
  {
    id: 'sort-a-stack',
    title: 'Sort a Stack (Recursion)',
    gfgUrl: 'https://www.geeksforgeeks.org/problems/sort-a-stack/1',
    difficulty: 'Medium',
    pattern: 'Call-Stack Insertion',
    logicSlug: 'stack-basics',
    summary: 'Same skeleton as Reverse Stack, except insertSorted stops once st.empty() || st.top() <= x.',
    problemStatement:
      'Sort a stack so the largest element ends up on top, using recursion and stack operations only.',
    exampleInput: 'top→ [3, 2, 1, 4]',
    exampleOutput: 'top→ [4, 3, 2, 1]',
    hints: [
      'Change one condition in insertAtBottom: stop as soon as st.top() <= x.',
    ],
    approaches: [
      {
        name: 'Recursive Insertion',
        tag: 'Optimal',
        time: 'O(n²)',
        space: 'O(n) call stack',
        explanation: 'Equivalent to Insertion Sort driven purely by LIFO pops and pushes.',
      },
    ],
    keyTakeaway: 'Reverse Stack and Sort Stack share the exact same two-function pattern.',
    timeComplexity: 'O(n²)',
    spaceComplexity: 'O(n)',
    codeCpp: `void insertSorted(stack<int>& st, int x) {
    if (st.empty() || st.top() <= x) { st.push(x); return; }
    int top = st.top();
    st.pop();
    insertSorted(st, x);
    st.push(top);
}

void sortStack(stack<int>& st) {
    if (st.empty()) return;
    int top = st.top();
    st.pop();
    sortStack(st);
    insertSorted(st, top);
}`,
  },

  // ── 2. matching-and-parsing ───────────────────────────────────
  {
    id: 'parenthesis-checker-stack',
    title: 'Parenthesis Checker (Valid Parentheses)',
    lcNumber: 20,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/parenthesis-checker2744/1',
    leetcodeUrl: 'https://leetcode.com/problems/valid-parentheses/',
    difficulty: 'Easy',
    pattern: 'LIFO Matching',
    logicSlug: 'matching-and-parsing',
    summary: 'Push openers onto the stack; each closer must match and pop the most recent opener.',
    problemStatement:
      'Given a string of (), {}, and [], verify whether every bracket closes in proper nested order.',
    exampleInput: 's = "{[()]}"',
    exampleOutput: 'true',
    hints: [
      'A closer arriving on an empty stack immediately fails.',
      'Return st.empty() after scanning the entire string.',
    ],
    approaches: [
      {
        name: 'LIFO Stack Match',
        tag: 'Optimal',
        time: 'O(n)',
        space: 'O(n)',
        explanation: 'Using a std::string as the stack avoids extra container overhead.',
      },
    ],
    keyTakeaway: 'Both ends of a valid pair always meet as adjacent stack top matches.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    codeCpp: `bool isBalanced(string s) {
    string st;
    for (char c : s) {
        if (c == '(' || c == '{' || c == '[') {
            st.push_back(c);
        } else {
            if (st.empty()) return false;
            char t = st.back();
            st.pop_back();
            if ((c == ')' && t != '(') ||
                (c == '}' && t != '{') ||
                (c == ']' && t != '[')) return false;
        }
    }
    return st.empty();
}`,
  },
  {
    id: 'longest-valid-parentheses',
    title: 'Longest Valid Parentheses Substring',
    lcNumber: 32,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/longest-valid-parentheses-substring0243/1',
    leetcodeUrl: 'https://leetcode.com/problems/longest-valid-parentheses/',
    difficulty: 'Hard',
    pattern: 'Index Sentinel Stack',
    logicSlug: 'matching-and-parsing',
    summary: 'Seed the stack with −1 as the last invalid boundary; each valid match spans (i − st.top()).',
    problemStatement:
      'Given a string containing only "(" and ")", return the length of the longest contiguous valid parentheses substring.',
    exampleInput: 's = ")()())"',
    exampleOutput: '4 ("()()")',
    hints: [
      'Push index -1 before starting so the first valid substring computes i - (-1).',
      'When ")" empties the stack, push i as the new unmatched wall!',
    ],
    approaches: [
      {
        name: 'Index Stack with -1 Sentinel',
        tag: 'Optimal',
        time: 'O(n)',
        space: 'O(n)',
        explanation: 'st.top() always holds the index just before the active valid block.',
      },
      {
        name: 'Two-Pass Left/Right Counter',
        tag: 'Optimal',
        time: 'O(n)',
        space: 'O(1)',
        explanation: 'Scan L→R and R→L resetting counts when unmatched exceeds open.',
      },
    ],
    keyTakeaway: 'Storing indices plus a −1 sentinel turns bracket length queries into a single subtraction.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    codeCpp: `int longestValidParentheses(string s) {
    stack<int> st;
    st.push(-1);
    int best = 0;
    for (int i = 0; i < (int)s.size(); i++) {
        if (s[i] == '(') {
            st.push(i);
        } else {
            st.pop();
            if (st.empty()) st.push(i);
            else best = max(best, i - st.top());
        }
    }
    return best;
}`,
  },
  {
    id: 'decode-string-stack',
    title: 'Decode the String (k[encoded])',
    lcNumber: 394,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/decode-the-string2444/1',
    leetcodeUrl: 'https://leetcode.com/problems/decode-string/',
    difficulty: 'Medium',
    pattern: 'Context Save Stack',
    logicSlug: 'matching-and-parsing',
    summary: 'On "[", push (prevString, repeatCount) and reset; on "]", repeat current string and append to saved prefix.',
    problemStatement:
      'Expand an encoded string where k[substr] means repeat substr k times (nesting allowed).',
    exampleInput: 's = "3[a2[c]]"',
    exampleOutput: '"accaccacc"',
    hints: [
      'Numbers can have multiple digits: num = num * 10 + (c - \'0\').',
      'Two small stacks (counts and strings) handle arbitrary nesting depth cleanly.',
    ],
    approaches: [
      {
        name: 'Dual Context Stacks',
        tag: 'Optimal',
        time: 'O(output length)',
        space: 'O(output length)',
        explanation: 'Save outer context on "[", pop and combine on "]".',
      },
    ],
    keyTakeaway: 'Whenever brackets nest arbitrary work, save your current variables onto a stack at "[" and restore at "]".',
    timeComplexity: 'O(output length)',
    spaceComplexity: 'O(output length)',
    codeCpp: `string decodeString(string s) {
    stack<int> counts;
    stack<string> strs;
    string cur;
    int num = 0;
    for (char c : s) {
        if (isdigit(static_cast<unsigned char>(c))) {
            num = num * 10 + (c - '0');
        } else if (c == '[') {
            counts.push(num);
            strs.push(move(cur));
            num = 0;
            cur.clear();
        } else if (c == ']') {
            int k = counts.top(); counts.pop();
            string prev = move(strs.top()); strs.pop();
            while (k--) prev += cur;
            cur = move(prev);
        } else {
            cur.push_back(c);
        }
    }
    return cur;
}`,
  },
  {
    id: 'asteroid-collision',
    title: 'Asteroid Collision',
    lcNumber: 735,
    leetcodeUrl: 'https://leetcode.com/problems/asteroid-collision/',
    difficulty: 'Medium',
    pattern: 'Collision Simulation',
    logicSlug: 'matching-and-parsing',
    summary: 'Collisions happen ONLY when the stack top moves right (> 0) and the incoming asteroid moves left (< 0).',
    problemStatement:
      'Given asteroids where sign is direction (+ right, − left) and magnitude is size, simulate all collisions. Smaller explodes; equal sizes both explode.',
    exampleInput: 'asteroids = [5, 10, -5]',
    exampleOutput: '[5, 10]',
    hints: [
      'A negative asteroid followed by a positive asteroid NEVER collide — they move apart!',
      'Loop while !st.empty() && st.back() > 0 && a < 0.',
    ],
    approaches: [
      {
        name: 'Vector Stack Simulation',
        tag: 'Optimal',
        time: 'O(n)',
        space: 'O(n)',
        explanation: 'Every asteroid is pushed once and destroyed at most once.',
      },
    ],
    keyTakeaway: 'Pinpoint the exact collision condition (top > 0 && cur < 0) — everything else simply pushes onto the stack.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    codeCpp: `vector<int> asteroidCollision(vector<int>& asteroids) {
    vector<int> st;
    for (int a : asteroids) {
        bool alive = true;
        while (alive && !st.empty() && st.back() > 0 && a < 0) {
            if (st.back() < -a) st.pop_back();
            else if (st.back() == -a) { st.pop_back(); alive = false; }
            else alive = false;
        }
        if (alive) st.push_back(a);
    }
    return st;
}`,
  },

  // ── 3. expressions ────────────────────────────────────────────
  {
    id: 'infix-to-postfix',
    title: 'Infix to Postfix Conversion',
    gfgUrl: 'https://www.geeksforgeeks.org/problems/infix-to-postfix-1587115620/1',
    difficulty: 'Medium',
    pattern: 'Shunting-Yard',
    logicSlug: 'expressions',
    summary: 'Emit operands immediately; pop operators of higher precedence (or equal if left-associative) before pushing the new operator.',
    problemStatement:
      'Convert an infix expression containing operands, (), +, -, *, /, and ^ into postfix (Reverse Polish) notation.',
    exampleInput: 's = "a+b*(c^d-e)"',
    exampleOutput: '"abcd^e-*+"',
    hints: [
      'Precedence: ^ (3) > * / (2) > + - (1).',
      '^ is RIGHT-associative, so do NOT pop another ^ on equal precedence!',
    ],
    approaches: [
      {
        name: 'Shunting-Yard Operator Stack',
        tag: 'Optimal',
        time: 'O(n)',
        space: 'O(n)',
        explanation: 'Each character enters and exits the operator stack at most once.',
      },
    ],
    keyTakeaway: 'Check right-associativity strictly for "^": pop while prec(top) > prec(c) OR (prec(top) == prec(c) && c != \'^\').',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    codeCpp: `int prec(char c) {
    if (c == '^') return 3;
    if (c == '*' || c == '/') return 2;
    if (c == '+' || c == '-') return 1;
    return 0;
}

string infixToPostfix(string s) {
    string out, st;
    for (char c : s) {
        if (isalnum(static_cast<unsigned char>(c))) {
            out.push_back(c);
        } else if (c == '(') {
            st.push_back(c);
        } else if (c == ')') {
            while (!st.empty() && st.back() != '(') { out.push_back(st.back()); st.pop_back(); }
            if (!st.empty()) st.pop_back();
        } else {
            while (!st.empty() && st.back() != '(' &&
                   (prec(st.back()) > prec(c) || (prec(st.back()) == prec(c) && c != '^'))) {
                out.push_back(st.back());
                st.pop_back();
            }
            st.push_back(c);
        }
    }
    while (!st.empty()) { out.push_back(st.back()); st.pop_back(); }
    return out;
}`,
  },
  {
    id: 'eval-postfix-expression',
    title: 'Evaluate Postfix Expression (RPN)',
    lcNumber: 150,
    gfgUrl: 'https://www.geeksforgeeks.org/problems/evaluation-of-postfix-expression1735/1',
    leetcodeUrl: 'https://leetcode.com/problems/evaluate-reverse-polish-notation/',
    difficulty: 'Medium',
    pattern: 'Operand Stack',
    logicSlug: 'expressions',
    summary: 'Push numbers; on each operator pop RIGHT operand first, LEFT operand second, compute, and push back.',
    problemStatement:
      'Evaluate an arithmetic expression given in postfix (Reverse Polish) notation.',
    exampleInput: 'tokens = ["2", "1", "+", "3", "*"]',
    exampleOutput: '9',
    hints: [
      'Order matters for subtraction and division: first pop is b, second pop is a → compute (a op b)!',
    ],
    approaches: [
      {
        name: 'Single Operand Stack',
        tag: 'Optimal',
        time: 'O(n)',
        space: 'O(n)',
        explanation: 'Postfix removes all parentheses and precedence rules completely.',
      },
    ],
    keyTakeaway: 'Pop order is always right-then-left (b first, a second).',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    codeCpp: `int evalRPN(vector<string>& tokens) {
    stack<long long> st;
    for (const string& t : tokens) {
        if (t == "+" || t == "-" || t == "*" || t == "/") {
            long long b = st.top(); st.pop();
            long long a = st.top(); st.pop();
            if (t == "+") st.push(a + b);
            else if (t == "-") st.push(a - b);
            else if (t == "*") st.push(a * b);
            else st.push(a / b);
        } else {
            st.push(stoll(t));
        }
    }
    return (int)st.top();
}`,
  },
  {
    id: 'basic-calculator-ii',
    title: 'Basic Calculator II (+, -, *, /)',
    lcNumber: 227,
    leetcodeUrl: 'https://leetcode.com/problems/basic-calculator-ii/',
    difficulty: 'Medium',
    pattern: 'Deferred Addition Stack',
    logicSlug: 'expressions',
    summary: 'Evaluate * and / immediately against the previous term, push signed terms for + and −, then sum everything.',
    problemStatement:
      'Evaluate an arithmetic string with non-negative integers, spaces, and operators +, −, *, / (integer division truncating toward zero).',
    exampleInput: 's = "3 + 2 * 2"',
    exampleOutput: '7',
    hints: [
      'Track the operator BEFORE the current number (initialized to \'+\').',
      'Whenever you hit a new operator or the end of the string, apply the pending operator.',
    ],
    approaches: [
      {
        name: 'Stack of Signed Terms',
        tag: 'Better',
        time: 'O(n)',
        space: 'O(n)',
        explanation: 'Multiply/divide directly on st.top(); push +num or -num for addition/subtraction.',
      },
      {
        name: 'O(1)-Space lastTerm Trick',
        tag: 'Optimal',
        time: 'O(n)',
        space: 'O(1)',
        explanation: 'Keep only total and lastTerm instead of the entire stack!',
      },
    ],
    keyTakeaway: 'Applying * and / eagerly turns the whole expression into a simple sum of signed terms.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    codeCpp: `int calculate(string s) {
    long long total = 0, last = 0, num = 0;
    char op = '+';
    int n = s.size();
    for (int i = 0; i < n; i++) {
        char c = s[i];
        if (isdigit(static_cast<unsigned char>(c))) {
            num = num * 10 + (c - '0');
        }
        if ((!isdigit(static_cast<unsigned char>(c)) && c != ' ') || i == n - 1) {
            if (op == '+') { total += last; last = num; }
            else if (op == '-') { total += last; last = -num; }
            else if (op == '*') last *= num;
            else if (op == '/') last /= num;
            op = c;
            num = 0;
        }
    }
    return (int)(total + last);
}`,
  },
];

export const stackTopic: DsaTopic = {
  slug: 'stack',
  name: 'Stack',
  shortName: 'Stack',
  phase: 2,
  phaseLabel: 'Phase 2 · Core Data Structures',
  days: '3 Days',
  targetProblems: 25,
  order: 5,
  summary:
    'LIFO design (array, linked list, queue, O(1) Min Stack), bracket matching, expression parsing (Infix/Postfix/Calculator), Monotonic Stack (NGE, NSE, Stock Span), Histogram & Subarray Contributions, Celebrity Problem, and Trapping Rain Water.',
  heroTagline: 'Whenever you wait for the "next greater/smaller" element, think Monotonic Stack.',
  workedExample: {
    title: 'Waiting for a Warmer Day (Daily Temperatures)',
    analogy:
      'Think of colder days standing in a line (a stack) waiting for a warmer day. The moment a hot day arrives, every colder day at the top of the stack gets its answer immediately and steps out!',
    input: 'temperatures = [73, 74, 75, 71, 69, 72]',
    steps: [
      'Day 0 (73°): push index 0.',
      'Day 1 (74°): warmer than 73°! Pop 0 → wait = 1 − 0 = 1 day. Push 1.',
      'Day 2 (75°): warmer than 74°! Pop 1 → wait = 2 − 1 = 1 day. Push 2.',
      'Days 3 (71°) and 4 (69°): both cooler than top → push 3, then 4.',
      'Day 5 (72°): pops 4 (wait 1) and pops 3 (wait 2). Push 5.',
    ],
    output: '[1, 1, 0, 2, 1, 0]',
    whyItClicks:
      'Every day is pushed ONCE and popped at most ONCE — total work across the entire loop is O(n), never O(n²).',
  },
  prerequisites: ['Arrays (indexing, two pointers)', 'Basic Recursion (for reverse/sort stack)'],
  coreIdeas: [
    'LIFO design + O(1) extra-space Min Stack encoding',
    'Index sentinels for bracket lengths & context-saving stacks',
    'Operator precedence & associativity (Shunting-Yard)',
    'Monotonic increasing/decreasing stack (store indices!)',
    'Histogram areas & duplicate-safe subarray contributions',
    'Celebrity elimination in O(n) & trapped rain water layers',
  ],
  conceptMap: {
    overview:
      'Start with LIFO internals and bracket/expression parsing, then master Monotonic Stacks — the core pattern behind NGE, histograms, and subarray contribution sums.',
    nodes: [
      {
        id: 'basics',
        step: 1,
        label: 'LIFO & Min Stack',
        layer: 'Foundation',
        role: 'Array/LL/Queue stack builds, O(1) Min Stack encoding, recursive reverse/sort.',
        tags: ['O(1) ops', 'Min'],
        logicSlug: 'stack-basics',
        x: 16,
        y: 22,
      },
      {
        id: 'match',
        step: 2,
        label: 'Matching & Parsing',
        layer: 'Pattern',
        role: 'Brackets, −1 length sentinels, decode strings, and collision rules.',
        tags: ['Sentinel', 'Nesting'],
        logicSlug: 'matching-and-parsing',
        x: 50,
        y: 18,
      },
      {
        id: 'expr',
        step: 3,
        label: 'Expressions',
        layer: 'Application',
        role: 'Infix → Postfix (Shunting-Yard), RPN evaluation, and calculators.',
        tags: ['Prec', 'Assoc'],
        logicSlug: 'expressions',
        x: 84,
        y: 22,
      },
      {
        id: 'mono',
        step: 4,
        label: 'Monotonic Stack',
        layer: 'Pattern',
        role: 'Find Next/Previous Greater or Smaller in guaranteed O(n) time.',
        tags: ['NGE', 'Span'],
        logicSlug: 'monotonic-stack',
        x: 24,
        y: 74,
      },
      {
        id: 'hist',
        step: 5,
        label: 'Histogram & Contrib',
        layer: 'Technique',
        role: 'Largest/Maximal Rectangle, Subarray Minimums/Ranges, Remove K Digits.',
        tags: ['Area', 'Dupes'],
        logicSlug: 'histograms-and-contributions',
        x: 56,
        y: 76,
      },
      {
        id: 'elim',
        step: 6,
        label: 'Elimination & Water',
        layer: 'Application',
        role: 'Celebrity pairwise elimination and horizontal rain-water layers.',
        tags: ['O(n)', 'Layers'],
        logicSlug: 'elimination-and-rain',
        x: 86,
        y: 72,
      },
    ],
    edges: [
      { from: 'basics', to: 'match', label: 'LIFO state' },
      { from: 'match', to: 'expr', label: 'precedence' },
      { from: 'basics', to: 'mono', label: 'store indices' },
      { from: 'mono', to: 'hist', label: 'left+right bounds' },
      { from: 'hist', to: 'elim', label: 'layer water' },
    ],
  },
  logics: [
    {
      slug: 'stack-basics',
      title: 'LIFO Internals & Min Stack',
      subtitle: 'Array, Linked List, Queue & O(1) Min Encoding',
      summary:
        'Build stacks from arrays, linked lists, and queues; track the running minimum in O(1) extra space; and use the call stack to reverse or sort a stack.',
      intuition:
        'A stack is just a box where you only touch the very top item (Last In, First Out). In C++, a plain std::vector gives you an instant cache-friendly stack.',
      whenToUse: [
        'Reversing order or tracking undo / call history',
        'O(1) minimum queries alongside push/pop/top',
        'Recursive stack manipulation when no extra container is allowed',
      ],
      keyInvariants: [
        'Always check !st.empty() before calling st.top() or st.pop().',
        'With Min Stack encoding (2·val − prevMin), encoded < newMin uniquely flags a minimum change.',
      ],
      pitfalls: [
        'Using 32-bit int for 2*val - mn overflows at INT_MIN/INT_MAX (always use long long!).',
        'Pushing/popping at linked-list tail costs O(n) instead of O(1) at head.',
      ],
      timeComplexity: 'O(1) per push/pop/top/min',
      spaceComplexity: 'O(n)',
      templateTitle: 'Fast std::vector Stack Operations',
      templateCpp: `vector<int> st;
st.push_back(10);      // push
if (!st.empty()) {
    int top = st.back(); // peek
    st.pop_back();       // pop
}`,
      flowOverview: 'Watch push(5), push(3), push(7), pop() update the stack top and minimum.',
      arrayTrace: {
        title: 'Min Stack State After Each Operation',
        subtitle: 'Track top value alongside current minimum',
        frames: [
          { label: 'push(5)', values: [5], highlight: [0], note: 'First element → mn = 5.', stateChips: ['top = 5', 'min = 5'] },
          { label: 'push(3)', values: [5, 3], highlight: [1], note: '3 < 5 → encode 2·3−5 = 1 on stack, mn → 3!', stateChips: ['stored = 1', 'min = 3'] },
          { label: 'push(7)', values: [5, 1, 7], highlight: [2], note: '7 >= 3 → store raw 7, mn stays 3.', stateChips: ['top = 7', 'min = 3'] },
          { label: 'pop() → 7, 3', values: [5], highlight: [0], note: 'Popping 1 (< mn 3) restores mn = 2·3 − 1 = 5!', stateChips: ['min → 5'] },
        ],
      },
      flowSteps: [
        { step: 1, title: 'Push at Top', state: 'O(1)', input: 'value x', output: 'new top', detail: 'Only update one end — zero shifting.', complexity: 'O(1)', intensity: 35 },
        { step: 2, title: 'Check Empty First', state: '!st.empty()', input: 'pop/top', output: 'safe read', detail: 'Calling top()/pop() on an empty std::stack is UB.', complexity: 'O(1)', intensity: 60 },
        { step: 3, title: 'Track Min State', state: 'pair or 2x−min', input: 'x < min', output: 'O(1) getMin', detail: 'Save history cleanly so pops always restore previous min.', complexity: 'O(1)', intensity: 88 },
      ],
    },
    {
      slug: 'matching-and-parsing',
      title: 'Matching, Sentinels & Simulation',
      subtitle: 'Nested Brackets, Decode Strings & Collisions',
      summary:
        'Match multi-type brackets, seed index −1 to measure longest valid runs, save outer context at "[", and simulate opposing collisions.',
      intuition:
        'Whenever something opens now and closes later in reverse order, the stack holds every currently open job waiting to finish.',
      whenToUse: [
        'Balanced brackets or longest valid parenthesis substring',
        'Nested string decoders like 3[a2[c]]',
        'Adjacent cancellation or opposite-direction collisions',
      ],
      keyInvariants: [
        'In Longest Valid Parentheses, st.top() is always the index just BEFORE the current valid block.',
        'In Asteroid Collision, collisions happen strictly when top > 0 and incoming < 0.',
      ],
      pitfalls: [
        'Forgetting to push −1 at the start of Longest Valid Parentheses.',
        'Forgetting multi-digit repeat counts (num = num * 10 + d) in Decode String.',
      ],
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      templateTitle: 'Index Sentinel Bracket Pattern',
      templateCpp: `stack<int> st;
st.push(-1); // last unmatched boundary
int best = 0;
for (int i = 0; i < (int)s.size(); i++) {
    if (s[i] == '(') st.push(i);
    else {
        st.pop();
        if (st.empty()) st.push(i); // new wall
        else best = max(best, i - st.top());
    }
}`,
      flowOverview: 'Watch the −1 sentinel measure ")()())" cleanly.',
      arrayTrace: {
        title: 'Longest Valid Parentheses on ")()())"',
        subtitle: 'Stack always keeps the index before the valid block',
        frames: [
          { label: 'i=0: ")"', values: [')', '(', ')', '(', ')', ')'], pointers: { i: 0 }, swapped: [0], note: 'Pop −1, empty → push 0 as new wall.', stateChips: ['st = [0]', 'best = 0'] },
          { label: 'i=1..2: "()"', values: [')', '(', ')', '(', ')', ')'], pointers: { i: 2 }, highlight: [1, 2], note: 'Pop 1 → len = 2 − 0 = 2!', stateChips: ['st = [0]', 'best = 2'] },
          { label: 'i=3..4: "()"', values: [')', '(', ')', '(', ')', ')'], pointers: { i: 4 }, highlight: [1, 2, 3, 4], note: 'Pop 3 → len = 4 − 0 = 4!', stateChips: ['st = [0]', 'best = 4'] },
          { label: 'i=5: ")"', values: [')', '(', ')', '(', ')', ')'], pointers: { i: 5 }, swapped: [5], note: 'Pop 0, empty → push 5 as new wall.', stateChips: ['st = [5]', 'best = 4'] },
        ],
      },
      flowSteps: [
        { step: 1, title: 'Push Open / Wall', state: 'st.push(i)', input: '"(" or unmatched ")"', output: 'boundary saved', detail: 'Mark where any valid match can safely start.', complexity: 'O(1)', intensity: 40 },
        { step: 2, title: 'Pop & Measure', state: 'i - st.top()', input: 'matching ")"', output: 'valid length', detail: 'Subtract the nearest unmatched index on the left.', complexity: 'O(1)', intensity: 88 },
      ],
    },
    {
      slug: 'expressions',
      title: 'Infix, Postfix & Calculators',
      subtitle: 'Shunting-Yard, RPN & Operator Precedence',
      summary:
        'Convert infix math into parenthesis-free postfix (RPN), evaluate postfix in one pass, and compute +, −, *, / expressions in O(1) space.',
      intuition:
        'Computers dislike ambiguity in "3 + 2 * 2". A stack simply holds weaker operators aside while stronger operators finish first!',
      whenToUse: [
        'Converting infix expressions to postfix or prefix',
        'Evaluating RPN (postfix) token lists',
        'Parsing arithmetic strings with mixed precedence (+ − vs * /)',
      ],
      keyInvariants: [
        'Pop order in RPN is ALWAYS right operand (b) first, left operand (a) second.',
        'Right-associative ^ never pops another ^ of equal precedence.',
      ],
      pitfalls: [
        'Reversing subtraction/division operands (b - a instead of a - b).',
        'Forgetting to flush remaining operators from the stack at end of input.',
      ],
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n) / O(1) calc',
      templateTitle: 'Safe Precedence & Associativity Helper',
      templateCpp: `int prec(char c) {
    if (c == '^') return 3;
    if (c == '*' || c == '/') return 2;
    if (c == '+' || c == '-') return 1;
    return 0;
}
// Pop when: prec(top) > prec(cur) || (prec(top) == prec(cur) && cur != '^')`,
      flowOverview: 'Watch "3 + 2 * 2" keep + waiting while * finishes first.',
      flowSteps: [
        { step: 1, title: 'Read Operand', state: 'output immediately', input: 'digit/letter', output: 'append', detail: 'Operands stay in the exact same left-to-right order.', complexity: 'O(1)', intensity: 35 },
        { step: 2, title: 'Handle Operator', state: 'pop >= prec', input: '+ - * / ^', output: 'maintain stack', detail: 'Exception: ^ is right-associative so equal ^ waits.', complexity: 'Amortized O(1)', intensity: 82 },
        { step: 3, title: 'Drain Stack', state: 'end of expr', input: 'leftover ops', output: 'postfix done', detail: 'Flush every remaining operator to output.', complexity: 'O(n)', intensity: 60 },
      ],
    },
    {
      slug: 'monotonic-stack',
      title: 'Monotonic Stack Pattern',
      subtitle: 'Next / Previous Greater & Smaller in O(n)',
      summary:
        'Keep stack indices sorted by value to answer every "next greater", "previous smaller", "daily temperatures", and "stock span" query in linear time.',
      intuition:
        'Once a taller element arrives on the right, any shorter waiting elements behind it can never beat it — resolve and pop them immediately!',
      whenToUse: [
        'Next Greater / Smaller Element (linear or circular via 2n % n)',
        'Daily Temperatures / Online Stock Span',
        'Finding left/right nearest blocking boundaries',
      ],
      keyInvariants: [
        'Store INDICES, never raw values — you can always read a[st.top()] AND distance i - st.top().',
        'Next Greater → strictly decreasing stack. Next Smaller → strictly increasing stack.',
      ],
      pitfalls: [
        'Forgetting circular wrap-around (loop i from 0 to 2n − 1 using idx = i % n, push only when i < n).',
        'Confusing pop direction when scanning left-to-right vs right-to-left.',
      ],
      timeComplexity: 'O(n) amortized',
      spaceComplexity: 'O(n)',
      templateTitle: '4-in-1 Monotonic Stack Cheat Sheet',
      templateCpp: `// Next Greater Index (scan left → right, pop while a[i] > a[top]):
vector<int> nextGreater(const vector<int>& a) {
    int n = a.size();
    vector<int> ans(n, -1);
    stack<int> st; // decreasing values
    for (int i = 0; i < n; i++) {
        while (!st.empty() && a[i] > a[st.top()]) {
            ans[st.top()] = a[i]; // or (i - st.top()) for distance
            st.pop();
        }
        st.push(i);
    }
    return ans;
}`,
      flowOverview: 'Watch a decreasing stack resolve Next Greater values on [2, 1, 2, 4].',
      arrayTrace: {
        title: 'Next Greater Element on [2, 1, 2, 4]',
        subtitle: 'Incoming larger values resolve smaller waiting indices',
        frames: [
          { label: 'i=0 (2)', values: [2, 1, 2, 4], pointers: { i: 0 }, highlight: [0], note: 'Stack empty → push 0 (val 2).', stateChips: ['st=[0]', 'ans=[-1,-1,-1,-1]'] },
          { label: 'i=1 (1)', values: [2, 1, 2, 4], pointers: { i: 1 }, highlight: [1], note: '1 <= 2 → push 1 (val 1).', stateChips: ['st=[0,1]'] },
          { label: 'i=2 (2)', values: [2, 1, 2, 4], pointers: { i: 2 }, swapped: [1, 2], note: '2 > 1 → pop 1, ans[1]=2! (2 not > 2, stop). Push 2.', stateChips: ['st=[0,2]', 'ans=[-1,2,-1,-1]'] },
          { label: 'i=3 (4)', values: [2, 1, 2, 4], pointers: { i: 3 }, highlight: [0, 2, 3], note: '4 pops 2 (ans[2]=4) and 0 (ans[0]=4). Push 3!', stateChips: ['st=[3]', 'ans=[4,2,4,-1]'] },
        ],
      },
      flowSteps: [
        { step: 1, title: 'Pop Dominated Tops', state: 'while condition', input: 'a[i] vs a[top]', output: 'resolve answer', detail: 'Every element popped here immediately gets its exact answer.', complexity: 'Amortized O(1)', intensity: 88 },
        { step: 2, title: 'Push Current Index', state: 'st.push(i)', input: 'index i', output: 'order restored', detail: 'Wait for a future element to resolve index i.', complexity: 'O(1)', intensity: 45 },
      ],
    },
    {
      slug: 'histograms-and-contributions',
      title: 'Histograms & Subarray Contributions',
      subtitle: 'Left/Right Smaller Boundaries in One Pass',
      summary:
        'Each bar i expands left to its Previous Smaller and right to its Next Smaller. That single idea solves Largest Rectangle, Maximal Rectangle, Sum of Subarray Minimums, and Sum of Subarray Ranges.',
      intuition:
        'Instead of inspecting all O(n²) subarrays, flip the question: "For element a[i], how many subarrays treat a[i] as their minimum (or maximum)?" Just multiply left distance × right distance!',
      whenToUse: [
        'Largest Rectangle in Histogram (width = rightSmaller − leftSmaller − 1)',
        'Maximal Rectangle in a 2D binary matrix (row-by-row histogram heights)',
        'Sum of Subarray Minimums / Ranges (leftCount × rightCount × a[i])',
        'Remove K Digits (greedy increasing stack)',
      ],
      keyInvariants: [
        'When popping index idx on a[i] <= a[idx], its right boundary is i and its left boundary is the new st.top()!',
        'Use strict > on one side and >= on the other when counting subarray contributions with duplicates.',
      ],
      pitfalls: [
        'Using <= on BOTH left and right double-counts subarrays with duplicate minimums!',
        'Forgetting sentinel height 0 at i == n to flush remaining bars in Histogram.',
        'Forgetting to trim leftover k digits from the end AND strip leading zeros in Remove K Digits.',
      ],
      timeComplexity: 'O(n) (O(R·C) for matrix)',
      spaceComplexity: 'O(n)',
      templateTitle: 'One-Pass Histogram Area Template',
      templateCpp: `int largestRectangle(const vector<int>& h) {
    int n = h.size(), best = 0;
    stack<int> st; // increasing bar indices
    for (int i = 0; i <= n; i++) {
        int cur = (i == n) ? 0 : h[i];
        while (!st.empty() && h[st.top()] >= cur) {
            int height = h[st.top()];
            st.pop();
            int width = st.empty() ? i : (i - st.top() - 1);
            best = max(best, height * width);
        }
        st.push(i);
    }
    return best;
}`,
      flowOverview: 'Flushing bar heights with a sentinel 0 at i == n finishes every open rectangle automatically.',
      flowSteps: [
        { step: 1, title: 'Append Virtual 0', state: 'i == n → cur = 0', input: 'height array', output: 'guaranteed flush', detail: 'Every surviving bar on the stack gets popped and measured.', complexity: 'O(1)', intensity: 35 },
        { step: 2, title: 'Compute Span', state: 'i - st.top() - 1', input: 'popped height', output: 'area candidate', detail: 'If stack is now empty, bar spans all the way from 0 to i − 1.', complexity: 'O(1)', intensity: 92 },
      ],
    },
    {
      slug: 'elimination-and-rain',
      title: 'Elimination & Trapping Rain Water',
      subtitle: 'Pairwise Elimination & Horizontal Water Layers',
      summary:
        'Eliminate non-celebrities in one linear pass (one query eliminates exactly one person), and trap rain water either layer-by-layer with a stack or in O(1) space with two pointers.',
      intuition:
        'Ask person A: "Do you know B?" If yes, A cannot be a celebrity! If no, B cannot be a celebrity! Every single question eliminates exactly one candidate — leaving just 1 survivor to verify.',
      whenToUse: [
        'The Celebrity Problem (N − 1 comparisons + 1 verification pass)',
        'Trapping Rain Water (stack computes water layer-by-layer; two pointers uses O(1) space)',
      ],
      keyInvariants: [
        'After elimination, NEVER return the survivor without checking its full row and column!',
        'In stack Trapping Rain Water, water trapped above popped floor = (min(left, right) − floor) × width.',
      ],
      pitfalls: [
        'Skipping the final verification pass on the Celebrity problem (no celebrity may exist!).',
        'Forgetting to check if the stack became empty (no left wall) before adding trapped water.',
      ],
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1) optimal / O(n) stack',
      templateTitle: 'Horizontal Layer Rain Water (Monotonic Stack)',
      templateCpp: `int trapStack(const vector<int>& h) {
    stack<int> st;
    int water = 0;
    for (int i = 0; i < (int)h.size(); i++) {
        while (!st.empty() && h[i] > h[st.top()]) {
            int floorH = h[st.top()]; st.pop();
            if (st.empty()) break; // no left wall
            int width = i - st.top() - 1;
            int boundedH = min(h[i], h[st.top()]) - floorH;
            water += width * boundedH;
        }
        st.push(i);
    }
    return water;
}`,
      flowOverview: 'Watch elimination cut n people down to 1 candidate in n − 1 steps.',
      flowSteps: [
        { step: 1, title: 'Compare Top Pair', state: 'knows(a, b)', input: '2 candidates', output: 'eliminate 1', detail: 'If a knows b, keep b; otherwise keep a.', complexity: 'O(n) total', intensity: 65 },
        { step: 2, title: 'Verify Survivor', state: 'row=0, col=1', input: '1 candidate', output: 'id or -1', detail: 'Confirm candidate knows nobody and everybody knows candidate.', complexity: 'O(n)', intensity: 88 },
      ],
    },
  ],
  questions: [...coreStackQuestions, ...stackExtraQuestions],
};
