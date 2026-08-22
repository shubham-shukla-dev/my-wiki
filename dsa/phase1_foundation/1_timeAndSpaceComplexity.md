# Notations

---

## 1. Asymptotic Notations

### Big-O — `O(f(n))`

**Upper bound** on growth.

> "The algorithm will not grow faster than this order, asymptotically."

Examples:

```text
Single loop                  → O(n)
Nested loops                 → O(n²)
Binary search                → O(log n)
Merge sort                   → O(n log n)
```

### Big-Omega — `Ω(f(n))`

**Lower bound** on growth.

Examples:

```text
Linear search, best case     → Ω(1)
Binary search, best case     → Ω(1)
```

If the desired element is the first element, we stop immediately.

### Big-Theta — `Θ(f(n))`

**Tight bound** — both upper and lower bounds match.

[
T(n)=\Theta(f(n))
]

when

[
T(n)=O(f(n)) \quad\text{and}\quad T(n)=\Omega(f(n))
]

Example:

```text
for (i = 0; i < n; i++)
    constant work
```

gives

[
T(n)=\Theta(n)
]

---

# 2. Quick Complexity Patterns

| Pattern                      |   Complexity |
| ---------------------------- | -----------: |
| Constant work                |       (O(1)) |
| One loop to (n)              |       (O(n)) |
| Two independent nested loops |     (O(n^2)) |
| Three nested loops           |     (O(n^3)) |
| Divide by 2 repeatedly       |  (O(\log n)) |
| Loop + divide-by-2 loop      | (O(n\log n)) |
| Merge sort                   | (O(n\log n)) |

### Important

Don't blindly say:

> "Nested loop = (O(n^2))."

Actually **count the iterations**.

For example:

```cpp
for (int i = 1; i <= n; i *= 2)
    ...
```

has

[
1,2,4,8,\ldots,n
]

so

[
2^k=n
]

[
k=\log_2 n
]

Therefore:

[
\boxed{O(\log n)}
]

---

# 3. Amortized Analysis ⭐

### Core idea

Amortized analysis asks:

> **"Over a sequence of operations, what is the average cost per operation?"**

It is **NOT the same as average-case analysis**.

### Average case vs Amortized

**Average-case analysis:**

Depends on a probability/distribution of inputs.

**Amortized analysis:**

No probability assumption is required. We analyze the **total cost of a sequence of operations** and distribute expensive operations across the cheap ones.

---

# 4. Dynamic Array / Vector — The Classic Example ⭐⭐⭐

Consider:

```cpp
vector<int> v;

v.push_back(x);
```

Suppose the vector has:

```text
capacity = 1
```

When it becomes full, we allocate a larger array and copy the existing elements.

Assume capacity **doubles** each time:

```text
1 → 2 → 4 → 8 → 16 → 32 → ...
```

---

## 5. Cost of Individual `push_back`

Most insertions:

[
O(1)
]

because we simply put the element into the next free position.

But when capacity is full:

```text
Allocate bigger array
↓
Copy all old elements
↓
Insert new element
```

That operation can cost:

[
O(n)
]

So:

[
\boxed{\text{Worst-case cost of one push_back}=O(n)}
]

But this does **NOT** mean every insertion costs (O(n)).

---

# 6. Mathematical Amortized Proof ⭐⭐⭐

Suppose we perform (n) insertions.

With doubling:

```text
Resize at:
1
2
4
8
16
...
```

The total number of elements copied during all resizes is approximately:

[
1+2+4+8+\cdots+2^k
]

Using the geometric-series formula:

[
1+2+4+\cdots+2^k=2^{k+1}-1
]

Since the final capacity is approximately (n):

[
2^k\leq n
]

Therefore:

[
2^{k+1}<2n
]

So the **total copying cost** is:

[
<2n
]

We also perform (n) normal insertions:

[
n
]

Therefore total work is bounded by:

[
T(n)<n+2n
]

[
T(n)<3n
]

Hence:

[
\boxed{T(n)=O(n)}
]

But we performed **(n) operations**, so the amortized cost per operation is:

[
\frac{T(n)}{n}
]

[
\frac{O(n)}{n}=O(1)
]

Therefore:

[
\boxed{\text{Amortized cost of push_back}=O(1)}
]

---

# 7. The Important Distinction

Don't say:

> (O(n)) somehow "changes" into (O(\log n)) and then (O(1)).

That's not what's happening.

For dynamic array insertion:

### One particular operation

A resize may require:

[
O(n)
]

### Number of resizes

Because capacity doubles:

[
1,2,4,8,\ldots,n
]

there are:

[
O(\log n)
]

**resize events**.

### Total copying across all resizes

[
1+2+4+\cdots+n=O(n)
]

### Total cost of (n) insertions

[
O(n)
]

### Cost per insertion amortized

[
\frac{O(n)}{n}=O(1)
]

So the complete picture is:

[
\boxed{
\begin{array}{c}
\text{One resize} &\rightarrow O(n)\
\text{Number of resizes} &\rightarrow O(\log n)\
\text{Total resize/copy work} &\rightarrow O(n)\
\text{Amortized cost per insertion} &\rightarrow O(1)
\end{array}}
]

**This is the key thing to remember.**

---

# 8. Why Doubling Matters

Suppose instead we increase capacity by only a small constant each time:

```text
1 → 2 → 3 → 4 → 5 → ...
```

Then we'd repeatedly copy almost all existing elements.

Total copying becomes roughly:

[
1+2+3+\cdots+(n-1)
]

Using:

[
\sum_{i=1}^{n-1}i=\frac{n(n-1)}{2}
]

Therefore:

[
T(n)=O(n^2)
]

and amortized insertion becomes:

[
\frac{O(n^2)}{n}=O(n)
]

So:

[
\boxed{\text{Increase by constant amount}\Rightarrow O(n)\text{ amortized}}
]

whereas:

[
\boxed{\text{Geometrically increase capacity}\Rightarrow O(1)\text{ amortized}}
]

This is **why dynamic arrays grow geometrically**.

---

# 9. Other Amortized-Analysis Examples

## Example 1 — Dynamic Array / Vector

```cpp
v.push_back(x);
```

* Normal insertion: (O(1))
* Resize insertion: (O(n))
* Total over (n) insertions: (O(n))
* **Amortized:** (\boxed{O(1)})

---

## Example 2 — Queue Using Two Stacks

Operations:

```text
enqueue → stack1
dequeue → stack2
```

When stack2 is empty, transfer elements:

[
stack1 \rightarrow stack2
]

A transfer may cost:

[
O(n)
]

But each element can be transferred only once from stack1 to stack2 before being removed.

For (n) operations:

[
\text{Total work}=O(n)
]

Therefore:

[
\boxed{\text{Amortized cost per operation}=O(1)}
]

---

## Example 3 — Binary Counter

Consider:

```text
0000
0001
0010
0011
0100
0101
...
```

An increment sometimes flips many bits:

```text
0111 → 1000
```

Cost:

[
O(\text{number of flipped bits})
]

A single increment can therefore be:

[
O(\log n)
]

But across many increments, each bit flips at predictable frequencies.

Total work over (n) increments is:

[
O(n)
]

Hence:

[
\boxed{\text{Amortized increment}=O(1)}
]

---

## Example 4 — Hash Table

For a hash table with resizing:

```text
insert
↓
occasionally resize
↓
rehash all elements
```

Normal insertion:

[
O(1)\quad\text{(expected)}
]

Resize/rehash:

[
O(n)
]

But resizing happens only occasionally, so with a suitable load-factor policy:

[
\boxed{\text{Amortized insertion}=O(1)}
]

### Important distinction

For hash tables, don't confuse:

* **Expected/average lookup:** typically (O(1))
* **Amortized insertion with resizing:** (O(1))
* **Worst-case operation:** can be (O(n))

---

## Example 5 — Union-Find / DSU

With:

* Path compression
* Union by rank/size

A sequence of operations has amortized complexity:

[
\boxed{O(\alpha(n))}
]

where (\alpha(n)) is the inverse Ackermann function.

For all practical input sizes:

[
\alpha(n)\approx \text{a tiny constant}
]

So interview-wise, remember:

> **DSU with path compression + union by rank = almost (O(1)) amortized.**

But technically:

[
\boxed{O(\alpha(n))}
]

---

# 10. Interview Mental Model 🧠

When you see an operation, ask these three questions:

### ① What does ONE operation cost?

Example:

[
push_back = O(n)\quad\text{during resize}
]

### ② How often does the expensive operation happen?

With doubling:

[
O(\log n)\text{ resizes}
]

### ③ What is the TOTAL cost over (n) operations?

[
O(n)
]

Then divide by the number of operations:

[
\frac{O(n)}{n}=O(1)
]

Therefore:

[
\boxed{\text{Amortized}=O(1)}
]

---

# 11. Final Cheat Sheet

```text
BIG-O
→ Upper bound
→ "How bad can growth get?"

BIG-Ω
→ Lower bound
→ "At least this much growth"

BIG-Θ
→ Tight bound
→ "Exact asymptotic growth order"

AVERAGE CASE
→ Depends on probability/input distribution

AMORTIZED
→ Average cost over a sequence of operations
→ No probability assumption required
```

### Dynamic Array

[
\boxed{\text{Normal insertion}=O(1)}
]

[
\boxed{\text{Resize insertion}=O(n)}
]

[
\boxed{\text{Number of resizes}=O(\log n)}
]

[
\boxed{\text{Total copying}=O(n)}
]

[
\boxed{\text{Total cost of }n\text{ insertions}=O(n)}
]

[
\boxed{\text{Amortized cost per insertion}=O(1)}
]

### Other classic amortized examples

| Data structure / technique             | Amortized complexity |
| -------------------------------------- | -------------------: |
| Dynamic array `push_back`              |               (O(1)) |
| Queue using two stacks                 |               (O(1)) |
| Binary counter increment               |               (O(1)) |
| Hash-table insertion with resizing     |               (O(1)) |
| DSU + path compression + union by rank |       (O(\alpha(n))) |

---

## Memory Trick

> **"Amortized analysis doesn't make an expensive operation cheap; it proves that the expensive operations are rare enough that their cost, spread across the whole sequence, is small."**

For the vector:

[
\boxed{
O(n)\text{ expensive resize}
;\xrightarrow{\text{spread over many insertions}};
O(1)\text{ amortized per insertion}
}
]
