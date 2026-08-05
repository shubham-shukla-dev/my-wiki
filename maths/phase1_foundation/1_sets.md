# Fundamentals of Mathematics: Sets and Their Representations

This lecture covers the foundational concepts of Set Theory, forms of set representation, types of sets, operations on sets, and basic set algebra, framed for entrance examinations such as JEE Main and Advanced.

---

## 1. Introduction to Set Theory

### Definition
A **Set** is defined as a well-defined collection of distinct objects.

- **Well-defined**: There must be a clear, unambiguous rule or criterion to determine whether any given object belongs to the set or not.
- **Distinct**: The objects (commonly referred to as elements or members) inside a set are not repeated.

```mermaid
graph TD
    A[Collection of Objects] --> B{Is it well-defined?}
    B -- No --> C[Not a Set]
    B -- Yes --> D{Are elements distinct?}
    D -- No --> E[Remove Duplicates]
    E --> F[Valid Set]
    D -- Yes --> F[Valid Set]
```

### Mathematical Representation & Symbols
Sets are typically denoted by capital letters: $A, B, C, X, Y, Z$.

Elements inside a set are denoted by lowercase letters: $a, b, c, x, y, z$.

If an element $x$ belongs to a set $A$, we write:

$$x \in A \quad \text{("x belongs to A")}$$

If an element $x$ does not belong to a set $A$, we write:

$$x \notin A \quad \text{("x does not belong to A")}$$

**Intuition**:  
Think of a set as a container with a strict security guard. If an object satisfies the exact qualification rule of the container, it is admitted ($x \in A$). Otherwise, it is kept out ($x \notin A$).

### Well-Defined vs. Ambiguous Collections

| Collection Description | Well-Defined? | Is it a Set? | Reason |
|------------------------|---------------|--------------|--------|
| First 10 Natural Numbers | Yes | Yes | Elements are uniquely identifiable: $\{1,2,3,4,5,6,7,8,9,10\}$ |
| Tall men in a city | No | No | "Tall" is subjective. There is no universal height threshold given |
| Solution set of $x^2 - 4 = 0$ | Yes | Yes | Strictly determined by algebraic solutions: $\{-2, 2\}$ |
| Difficult problems in a textbook | No | No | "Difficult" varies from person to person |

**Important**: Collections involving subjective qualifiers such as *good, tall, intelligent, difficult*, or *best* do not form sets because they lack objective, universal criteria.

---

## 2. Representation of Sets
Sets can be represented primarily in two mathematical forms:

### 2.1 Tabular or Roster Form
In Roster form, all elements of the set are explicitly listed inside curly braces $\{\}$ and separated by commas.

- Order of elements within the set is irrelevant:  
  $\{1, 2, 3\} = \{3, 1, 2\}$

- Elements are never repeated:  
  $\{1, 2, 2, 3\} \equiv \{1, 2, 3\}$

**Example**: Set of vowels in the English alphabet:  
$$V = \{a, e, i, o, u\}$$

### 2.2 Set-Builder or Property Form
In Set-Builder form, instead of listing all elements, we state a characterization rule or common property $P(x)$ that must be satisfied by every element of the set.

**General Structure**:  
$$A = \{x : P(x)\} \quad \text{or} \quad A = \{x \mid P(x)\}$$

Read as: "The set of all $x$ such that $x$ satisfies property $P(x)$."

**Conversion Example**:  
Let a set in Set-Builder form be:  
$$B = \{x \mid 2x + 3 = 0, \; x \in \mathbb{R}\}$$

To find its Roster form, solve the equation:  
$$2x + 3 = 0 \implies 2x = -3 \implies x = -\frac{3}{2}$$

Thus, in Roster form:  
$$B = \left\{-\frac{3}{2}\right\}$$

---

## 3. Standard Sets of Numbers
Throughout algebra and calculus, standard numeric sets are represented by specific blackboard bold letters:

- $\mathbb{N} = \{1, 2, 3, 4, 5, \ldots\}$ (Set of all Natural Numbers)
- $\mathbb{W} = \{0, 1, 2, 3, 4, \ldots\}$ (Set of Whole Numbers)
- $\mathbb{Z}$ or $\mathbb{I} = \{\ldots, -3, -2, -1, 0, 1, 2, 3, \ldots\}$ (Set of Integers)
- $\mathbb{Z}^+ = \{1, 2, 3, \ldots\}$ (Set of Positive Integers $= \mathbb{N}$)
- $\mathbb{Z}^- = \{-1, -2, -3, \ldots\}$ (Set of Negative Integers)
- $\mathbb{Q} = \left\{\frac{p}{q} \;\middle|\; p, q \in \mathbb{Z}, \; q \neq 0, \; \gcd(p,q) = 1\right\}$ (Set of Rational Numbers)
- $\mathbb{Q}^c$ or $\mathbb{T}$ = Set of Irrational Numbers (e.g., $\sqrt{2}, \pi, e$)
- $\mathbb{R} = \mathbb{Q} \cup \mathbb{Q}^c$ (Set of Real Numbers)
- $\mathbb{C} = \{a + ib \mid a, b \in \mathbb{R}, \; i = \sqrt{-1}\}$ (Set of Complex Numbers)

---

## 4. Types of Sets

### 4.1 Empty Set / Null Set / Void Set
A set containing no elements at all.

**Notation**: $\emptyset$ or $\{\}$

**Exam Tip / Common Mistake**:
- $\{\emptyset\}$ is **NOT** an empty set. It is a set containing one element (the empty set itself).
- $\{0\}$ is **NOT** an empty set. It contains the element zero.

**Example**:  
$$A = \{x \in \mathbb{R} \mid x^2 + 1 = 0\}$$  
Since $x^2 = -1$ has no real solutions, $A = \emptyset$.

### 4.2 Singleton Set
A set containing exactly one element.

**Example**:  
$$S = \{x \in \mathbb{N} \mid x^2 = 9\} = \{3\}$$

### 4.3 Finite Set
A set whose elements can be completely counted, meaning the process of counting its elements terminates at a non-negative integer $n$.

**Cardinality of a Finite Set**:  
The total number of distinct elements in a finite set $A$ is called its **Cardinal Number** or **Cardinality**, denoted as $n(A)$ or $|A|$.

### 4.4 Infinite Set
A set that is not finite; its total number of elements cannot be exhaustively counted.

**Examples**:
- $\mathbb{N} = \{1, 2, 3, \ldots\}$
- Set of points on a line segment

---

## 5. Relationships Between Sets

### 5.1 Subsets
Set $A$ is said to be a subset of set $B$ if every element of $A$ is also an element of $B$.

**Notation**:  
$$A \subseteq B \iff (\forall x \in A \implies x \in B)$$

```mermaid
graph LR
    subgraph B [Set B]
        subgraph A [Set A]
            x[Element x]
        end
    end
```

**Properties of Subsets**:
- Every set is a subset of itself: $A \subseteq A$
- The empty set is a subset of every set: $\emptyset \subseteq A$
- Total number of subsets of a finite set $A$ with $n(A) = m$ elements is:  
  $$N_{\text{subsets}} = 2^m$$

### 5.2 Proper Subset
Set $A$ is a proper subset of set $B$ if $A \subseteq B$ and $A \neq B$. This means $B$ contains at least one element that is not present in $A$.

**Notation**: $A \subset B$

**Formula**:  
Number of proper subsets of a set with $m$ elements:  
$$N_{\text{proper}} = 2^m - 1$$

### 5.3 Universal Set
A set containing all possible objects under consideration for a particular context or discussion, denoted as $U$ or $\xi$.

---

## 6. Power Set

### Definition
The **Power Set** of a set $A$, denoted as $\mathcal{P}(A)$, is the set of all subsets of $A$.

$$\mathcal{P}(A) = \{S \mid S \subseteq A\}$$

### Cardinality of Power Set
If $n(A) = m$, then:  
$$n(\mathcal{P}(A)) = 2^m$$

### Example
Let $A = \{1, 2\}$. Find $\mathcal{P}(A)$ and $n(\mathcal{P}(A))$.

**Subsets of $A$**:
- $\emptyset$ (subset of every set)
- $\{1\}$
- $\{2\}$
- $\{1, 2\}$

**Power Set**:  
$$\mathcal{P}(A) = \{\emptyset, \{1\}, \{2\}, \{1, 2\}\}$$

**Cardinality**:  
$$n(\mathcal{P}(A)) = 2^2 = 4$$

---

## 7. Basic Set Operations

### 7.1 Union of Sets
The **Union** of sets $A$ and $B$, denoted by $A \cup B$, is the set of all elements belonging to $A$, or $B$, or both.

**Mathematical Definition**:  
$$A \cup B = \{x \mid x \in A \lor x \in B\}$$

```mermaid
graph TD
    subgraph A Union B
        A_elem[Elements from A]
        AB_elem[Shared Elements]
        B_elem[Elements from B]
    end
```

**Example**:  
If $A = \{1, 3, 4, 9, 11\}$ and $B = \{2, 3, 7, 8, 11, 15\}$, then:  
$$A \cup B = \{1, 2, 3, 4, 7, 8, 9, 11, 15\}$$

### 7.2 Intersection of Sets
The **Intersection** of sets $A$ and $B$, denoted by $A \cap B$, is the set of all elements that belong to both $A$ and $B$.

**Mathematical Definition**:  
$$A \cap B = \{x \mid x \in A \land x \in B\}$$

**Example**:  
Given $A = \{1, 3, 4, 9, 11\}$ and $B = \{2, 3, 7, 8, 11, 15\}$:  
Common elements in both sets are $3$ and $11$.  
$$A \cap B = \{3, 11\}$$

---

## Key Takeaways

- A set must be well-defined (objective rule) and contain distinct elements.
- Roster Form lists elements explicitly; Set-Builder Form defines elements by a defining property $P(x)$.
- $\emptyset \subseteq A$ for any set $A$, and $A \subseteq A$.
- For any finite set with $m$ elements:
  - Total subsets $= 2^m$
  - Proper subsets $= 2^m - 1$
  - Number of elements in $\mathcal{P}(A)$ is $n(\mathcal{P}(A)) = 2^m$
- Union ($A \cup B$) uses the logical operator **OR ($\lor$)**.
- Intersection ($A \cap B$) uses the logical operator **AND ($\land$)**.

---

## Formula Sheet

| Formula | Description |
|---------|-------------|
| $2^m$ | Subsets of a set with $m$ elements |
| $2^m - 1$ | Proper Subsets of a set with $m$ elements |
| $n(\mathcal{P}(A)) = 2^{n(A)}$ | Cardinality of Power Set |
| $A \cup B = \{x \mid x \in A \lor x \in B\}$ | Union of sets |
| $A \cap B = \{x \mid x \in A \land x \in B\}$ | Intersection of sets |

---

## Glossary

| Term | Definition |
|------|------------|
| **Set** | A well-defined collection of distinct objects |
| **Element ($\in$)** | An object belonging to a set |
| **Roster Form** | Representation of a set by listing all its elements inside $\{\}$ |
| **Set-Builder Form** | Representation of a set using a logical condition or property describing its elements |
| **Cardinality ($n(A)$)** | The total number of distinct elements in a set $A$ |
| **Empty Set ($\emptyset$)** | A set containing zero elements |
| **Subset ($A \subseteq B$)** | A set whose elements all belong to another set $B$ |
| **Power Set ($\mathcal{P}(A)$)** | The collection of all possible subsets of a set $A$ |
| **Union ($A \cup B$)** | The set of elements present in $A$, $B$, or both |
| **Intersection ($A \cap B$)** | The set of elements present in both $A$ and $B$ simultaneously |