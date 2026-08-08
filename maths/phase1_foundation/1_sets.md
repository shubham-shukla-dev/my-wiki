## Sets and Their Representations

---

### 1. Introduction to Set Theory

#### Definition
**Well-defined** collection of **Distinct objects**.

#### Mathematical Representation & Symbols
Typically denoted by capital letters: $A, B, C, X, Y, Z$.
Elements inside are denoted by lowercase letters: $a, b, c, x, y, z$.

$$x \in A \quad \text{("x belongs to A")}$$
$$x \notin A \quad \text{("x does not belong to A")}$$

**Intuition**:  
Think of a set as a container with a strict security guard. If an object satisfies the exact qualification rule of the container, it is admitted ($x \in A$). Otherwise, it is kept out ($x \notin A$).

---

### 2. Representation of Sets
#### 2.1 Tabular or Roster Form
All elements are written, usually in $\{\}$.
**Example**: Set of vowels in the English alphabet:  
$$V = \{a, e, i, o, u\}$$

- $\{1, 2, 3\} = \{3, 1, 2\}$
- $\{1, 2, 2, 3\} \equiv \{1, 2, 3\}$


#### 2.2 Set-Builder or Property Form
A characterization rule or common property $P(x)$ that must be satisfied by every element of the set.

**General Structure**:  
$$A = \{x : P(x)\} \quad \text{or} \quad A = \{x \mid P(x)\}$$
**Example**:  
$$B = \{x \mid 2x + 3 = 0, \; x \in \mathbb{R}\} => \text{(in Roster form:)} \quad  B = \left\{-\frac{3}{2}\right\}$$

---

### 3. Standard Sets of Numbers
Standard numeric sets are represented by specific blackboard bold letters:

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

### 4. Types of Sets

#### 4.1 Empty Set / Null Set / Void Set
A set containing no elements at all.

**Notation**: $\emptyset$ or $\{\}$
**Exam Tip / Common Mistake**:  $\{\emptyset\}$ $\not=$ $\emptyset$.


#### 4.2 Singleton Set
A set containing exactly one element.

**Example**:  
$$S = \{x \in \mathbb{N} \mid x^2 = 9\} = \{3\}$$

#### 4.3 Finite Set
A set whose elements can be completely counted.

**Cardinality of a Finite Set**:  
Total number of distinct elements in a finite set $A$ $=$ **Cardinal Number** or **Cardinality**, denoted as $n(A)$ or $|A|$.

#### 4.4 Infinite Set
A set that is not finite; its total number of elements cannot be exhaustively counted.

**Examples**:
- $\mathbb{N} = \{1, 2, 3, \ldots\}$
- Set of points on a line segment

---

### 5. Relationships Between Sets

#### 5.1 Subsets
Set $A$ is said to be a subset of set $B$ if every element of $A$ is also an element of $B$.

**Notation**:  
$$A \subseteq B \iff (\forall \quad x \in A \implies x \in B)$$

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

#### 5.2 Superset
$$\text{Opposite of Subset:} \quad A \subseteq B => B \supseteq A$$

#### 5.3 Proper Subset
if $A \subseteq B$ and $A \neq B$.

**Notation**: $A \subset B$

**Formula**:  
Number of proper subsets of a set with $m$ elements:  
$$N_{\text{proper}} = 2^m - 1$$

#### 5.4 Universal Set
A set containing all possible objects under consideration for a particular context or discussion, denoted as $U$ or $\xi$.

---

### 6. Power Set

#### Definition
The **Power Set** of a set $A$, denoted as $\mathcal{P}(A)$, is the set of all subsets of $A$.

$$\mathcal{P}(A) = \{S \mid S \subseteq A\}$$

#### Cardinality of Power Set
If $n(A) = m$, then:  
$$n(\mathcal{P}(A)) = 2^m$$

#### Example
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

### 7. Basic Set Operations

#### 7.1 Union of Sets
**Definition**:  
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

#### 7.2 Intersection of Sets
**Definition**:  
$$A \cap B = \{x \mid x \in A \land x \in B\}$$

**Example**:  
Given $A = \{1, 3, 4, 9, 11\}$ and $B = \{2, 3, 7, 8, 11, 15\}$:  
Common elements in both sets are $3$ and $11$.  
$$A \cap B = \{3, 11\}$$

---