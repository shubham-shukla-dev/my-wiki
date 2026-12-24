import type { DbmsTopic } from './types';

export const dbmsModelingAndSqlTopics: DbmsTopic[] = [
  {
    slug: 'fundamentals',
    name: 'DBMS Fundamentals & Architecture',
    shortName: 'DBMS Basics',
    order: 1,
    phase: 1,
    phaseLabel: 'Phase 1 · Data Modeling',
    readTime: '8 min',
    summary:
      'Why DBMS beats raw flat files, 3-schema architecture, logical vs physical data independence, and SQL vs NoSQL overview.',
    heroTagline: 'Store, query, protect, and share structured data reliably across concurrent users.',
    prerequisites: ['Basic programming & file I/O intuition'],
    coreIdeas: [
      'Raw CSV/file storage struggles with redundancy, concurrent edits, crashes, and ad-hoc queries',
      '3-schema separation lets storage change without rewriting app SQL (data independence)',
      'DBMS manages locking, recovery, indexing, and permissions in one central engine',
    ],
    overviewTable: {
      title: 'Flat File System vs DBMS',
      headers: ['Problem', 'Flat Files', 'DBMS'],
      rows: [
        ['Duplicate data', 'Common across scripts', 'Controlled via normalization & keys'],
        ['Concurrent writes', 'Overwrites & corruption', 'Safe locks, MVCC & transactions'],
        ['Crash safety', 'Half-written files', 'ACID + Write-Ahead Logging (WAL)'],
        ['Querying', 'Custom loops per question', 'Declarative SQL + query optimizer'],
      ],
    },
    subtopics: [
      {
        slug: 'three-schema-architecture',
        title: '3-Schema Architecture & Data Independence',
        subtitle: 'External View · Logical Schema · Physical Storage',
        summary:
          'Separating user views, table design, and on-disk storage lets DBAs tune indexes or move files without breaking application queries.',
        keyPoints: [
          'External (View) level: shows each user only the columns/rows they need (security & simplicity).',
          'Logical (Conceptual) level: defines tables, columns, data types, keys, and relationships.',
          'Physical (Internal) level: defines B+ Trees, compression, partitioning, and actual disk layout.',
          'Physical data independence: adding an index or changing SSD layout leaves SQL queries unchanged. Logical data independence: adding a column or splitting a table leaves views unchanged.',
        ],
        pitfalls: [
          'Applications running SELECT * couple themselves tightly to table layout — breaking when columns are added or reordered.',
        ],
        flow: [
          { label: 'External View', actor: 'Apps / Users', detail: 'Role-specific views & SQL queries.' },
          { label: 'Logical Schema', actor: 'Tables & Keys', detail: 'Entities, constraints, and normalized relations.' },
          { label: 'Physical Storage', actor: 'Engine / Disk', detail: 'Pages, B+ Trees, WAL, and buffer pool.' },
        ],
      },
    ],
    interviewQuestions: [
      {
        question: 'What is the difference between DBMS and RDBMS?',
        shortAnswer: 'RDBMS specifically stores data in related tables (rows & columns) enforcing keys, referential integrity, and relational rules.',
        deepNote: 'PostgreSQL, MySQL, Oracle, and SQL Server are RDBMSs; legacy hierarchical/file stores are generic DBMSs.',
      },
      {
        question: 'Why is physical data independence easier to achieve than logical data independence?',
        shortAnswer: 'Changing storage (indexes, file blocks) never changes table structure; changing table structure affects queries/views directly.',
        deepNote: 'Views help absorb minor logical changes such as renaming or hiding columns.',
      },
    ],
    quickRevision: {
      title: 'DBMS Layer Recap',
      scenario: 'Explaining why apps run a database engine instead of raw files.',
      steps: [
        'DBMS solves redundancy, concurrency, crashes, and query speed.',
        '3 layers: External (views) → Logical (tables) → Physical (disk/indexes).',
        'Avoid SELECT * so logical changes stay isolated.',
      ],
      takeaway: 'Clean separation lets storage evolve fast without breaking app logic.',
    },
  },
  {
    slug: 'er-and-keys',
    name: 'ER Modeling & Database Keys',
    shortName: 'ER & Keys',
    order: 2,
    phase: 1,
    phaseLabel: 'Phase 1 · Data Modeling',
    readTime: '10 min',
    summary:
      'Entities, cardinality ratios (1:1, 1:N, M:N), weak entities, Super/Candidate/Primary/Foreign keys, and mapping ER diagrams to SQL tables.',
    heroTagline: 'Model real-world nouns and links cleanly before creating a single table.',
    prerequisites: ['DBMS Fundamentals & Architecture'],
    coreIdeas: [
      'Super Key = any column set that uniquely identifies a row; Candidate Key = minimal Super Key',
      'Primary Key is the chosen Candidate Key (NOT NULL + UNIQUE)',
      '1:N adds a Foreign Key on the N side; M:N creates a junction (bridge) table',
      'Weak entities rely on an owner entity’s Primary Key + their own partial key',
    ],
    overviewTable: {
      title: 'Database Key Hierarchy',
      headers: ['Key Type', 'Definition', 'Can Be NULL?'],
      rows: [
        ['Super Key', 'Any attribute set identifying a row uniquely', 'Maybe (non-minimal)'],
        ['Candidate Key', 'Minimal Super Key (no redundant column)', 'No (uniqueness)'],
        ['Primary Key', 'Chosen Candidate Key for the table', 'Never (NOT NULL)'],
        ['Alternate Key', 'Remaining unchosen Candidate Keys', 'Usually UNIQUE'],
        ['Foreign Key', 'Points to Primary/Unique Key in another table', 'Yes (unless NOT NULL)'],
      ],
    },
    subtopics: [
      {
        slug: 'keys-and-integrity',
        title: 'Keys & Referential Integrity',
        subtitle: 'Preventing Orphan Rows & Duplicate Identities',
        summary:
          'Primary keys enforce entity integrity; Foreign keys enforce referential integrity so orders never point to deleted users.',
        keyPoints: [
          'Composite key: two or more columns combined (e.g., (student_id, course_id) in Enrollments).',
          'Surrogate key (auto-increment / UUID) stays stable forever, unlike natural keys (email/phone) that users change.',
          'ON DELETE actions: CASCADE (delete children too), SET NULL (keep child detached), RESTRICT (block parent delete if children exist).',
        ],
        pitfalls: [
          'Forgetting to add an index on Foreign Key columns causes slow JOINs and slow parent deletes (full child table scans)!',
        ],
      },
      {
        slug: 'er-to-tables',
        title: 'Mapping ER Cardinality to Tables',
        subtitle: '1:1, 1:N, M:N & Weak Entities',
        summary:
          'Every ER relationship translates into a deterministic, clean SQL table layout.',
        keyPoints: [
          '1:1 (User ↔ Profile): merge into one table OR place a UNIQUE Foreign Key on the optional side.',
          '1:N (Customer → Orders): put customer_id as a Foreign Key inside the Orders (N) table.',
          'M:N (Students ↔ Courses): create a bridge table Enrollments(student_id, course_id, enrolled_at) with composite PK (student_id, course_id).',
          'Weak entity (OrderItem depending on Order): PK is (order_id, item_seq) with CASCADE delete.',
        ],
        pitfalls: [
          'Stuffing comma-separated IDs ("1,4,7") into one column to fake M:N breaks joins, indexes, and foreign keys!',
        ],
      },
    ],
    interviewQuestions: [
      {
        question: 'Can a table have multiple Candidate Keys? How many Primary Keys?',
        shortAnswer: 'A table can have many Candidate Keys (e.g., user_id, email, username), but exactly ONE Primary Key.',
        deepNote: 'The remaining Candidate Keys become Alternate Keys enforced with UNIQUE constraints.',
      },
      {
        question: 'Why are surrogate IDs (BIGINT / UUID) often chosen over email as a Primary Key?',
        shortAnswer: 'Emails change over time and are longer strings, bloating every Foreign Key and secondary index pointing to them.',
        deepNote: 'Keep email as a UNIQUE NOT NULL Alternate Key instead.',
      },
    ],
    quickRevision: {
      title: 'ER & Keys Checklist',
      scenario: 'Turning product requirements into SQL tables.',
      steps: [
        '1:N → Foreign Key on the N side (always index it!).',
        'M:N → Junction table with composite PK (left_id, right_id).',
        'Pick a compact, unchanging Primary Key; keep natural keys UNIQUE.',
        'Set explicit ON DELETE behavior (RESTRICT / CASCADE / SET NULL).',
      ],
      takeaway: 'Clean keys stop bad data at the database door before bugs reach app code.',
    },
  },
  {
    slug: 'normalization',
    name: 'Normalization & Functional Dependencies',
    shortName: 'Normalization',
    order: 3,
    phase: 2,
    phaseLabel: 'Phase 2 · Normalization & SQL',
    readTime: '12 min',
    summary:
      'Insert/update/delete anomalies, functional dependencies (FDs), attribute closure, 1NF → 2NF → 3NF → BCNF, lossless joins, and when to denormalize.',
    heroTagline: 'Store every independent fact in exactly one place so updates never leave contradictions.',
    prerequisites: ['ER Modeling & Database Keys'],
    coreIdeas: [
      'Normalization removes duplicate facts that cause insert, update, and delete anomalies',
      '2NF removes partial dependencies; 3NF removes transitive dependencies; BCNF requires every determinant to be a Super Key',
      'Lossless join is mandatory — dependency preservation is nice-to-have (3NF always guarantees both!)',
    ],
    overviewTable: {
      title: 'Normal Forms Ladder',
      headers: ['Form', 'Rule to Satisfy', 'Eliminates'],
      rows: [
        ['1NF', 'Every cell holds ONE atomic value (no lists)', 'Repeating groups / arrays in cells'],
        ['2NF', '1NF + no partial dependency on part of a composite PK', 'Partial dependencies'],
        ['3NF', '2NF + no transitive dependency (non-key → non-key)', 'Transitive dependencies'],
        ['BCNF', 'Every non-trivial FD X → Y has X as a Super Key', 'All remaining FD redundancy'],
      ],
    },
    subtopics: [
      {
        slug: 'fds-and-closure',
        title: 'Functional Dependencies & Candidate Key Closure',
        subtitle: 'Finding All Candidate Keys Systematically',
        summary:
          'X → Y means knowing X uniquely determines Y. Compute attribute closure X⁺ to test whether X determines every column in the table.',
        keyPoints: [
          'If an attribute never appears on the right-hand side (RHS) of any FD, it MUST belong to every Candidate Key!',
          'Repeat adding RHS attributes whenever all LHS attributes are already inside your current set until nothing new enters (closure X⁺).',
          'A minimal set whose closure equals all columns is a Candidate Key.',
        ],
        pitfalls: [
          'Stopping after finding one Candidate Key — 2NF/3NF checks require knowing ALL prime attributes (columns belonging to ANY Candidate Key)!',
        ],
        mathTitle: 'Closure Example: R(A, B, C, D), FDs: A → B, B → C, C → D',
        mathSteps: [
          'A never appears on any RHS → A must be in every Candidate Key.',
          'Start with {A}⁺ = {A}',
          'Apply A → B ⇒ {A, B};  B → C ⇒ {A, B, C};  C → D ⇒ {A, B, C, D}',
        ],
        mathResult: '{A}⁺ = all attributes → A is the ONLY Candidate Key!',
      },
      {
        slug: 'nf-step-by-step',
        title: '1NF → 2NF → 3NF → BCNF & Trade-Offs',
        subtitle: 'Strictness vs Join Cost',
        summary:
          '3NF always achieves both lossless join and dependency preservation; BCNF removes even more redundancy but may split an FD across two tables.',
        keyPoints: [
          'Partial dependency (breaks 2NF): table PK is (Student, Course) and Student → StudentName depends on only HALF the PK.',
          'Transitive dependency (breaks 3NF): EmpID → DeptID and DeptID → DeptName (non-key determines non-key).',
          'BCNF catches rare cases where a non-key determines part of a composite key (always lossless, sometimes loses dependency preservation).',
          'Intentional denormalization (e.g., caching order_total on Orders or post counts) is valid for heavy read paths when kept updated transactionally.',
        ],
        pitfalls: [
          'Checking only the Primary Key instead of ALL Candidate Keys when testing 2NF/3NF.',
        ],
      },
    ],
    interviewQuestions: [
      {
        question: 'Can a table be in 3NF yet fail BCNF?',
        shortAnswer: 'Yes — when X → Y has Y as a prime attribute (part of a Candidate Key) while X itself is NOT a Super Key.',
        deepNote: 'Classic example: (Student, Subject) → Professor and Professor → Subject. It satisfies 3NF but fails BCNF.',
      },
      {
        question: 'When would you intentionally denormalize a table in production?',
        shortAnswer: 'When read-heavy dashboards or feeds repeat expensive multi-table joins and storing a redundant summary cuts latency dramatically.',
        deepNote: 'Always update the redundant column inside the same transaction or via reliable async events.',
      },
    ],
    quickRevision: {
      title: 'Normalization in 4 Lines',
      scenario: 'Exam or interview decomposition questions.',
      steps: [
        '1NF: Atomic values only — no comma lists.',
        '2NF: Every non-prime depends on the WHOLE candidate key.',
        '3NF: No non-prime depends on another non-prime (X is Super Key OR Y is prime).',
        'BCNF: For every non-trivial X → Y, X MUST be a Super Key.',
      ],
      takeaway: 'Normalize by default for clean writes; denormalize selectively for proven read bottlenecks.',
    },
  },
  {
    slug: 'sql-and-algebra',
    name: 'SQL Queries & Window Functions',
    shortName: 'SQL & Windows',
    order: 4,
    phase: 2,
    phaseLabel: 'Phase 2 · Normalization & SQL',
    readTime: '12 min',
    summary:
      'SQL logical execution order, all JOIN types, WHERE vs HAVING, CTEs, top-N per group window functions, and core relational algebra.',
    heroTagline: 'Know the exact order SQL runs clauses — and almost every tricky query becomes obvious.',
    prerequisites: ['Normalization & Functional Dependencies'],
    coreIdeas: [
      'SQL runs FROM/JOIN → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → LIMIT',
      'Use WHERE to filter rows BEFORE grouping; HAVING to filter groups AFTER aggregation',
      'Window functions (ROW_NUMBER, RANK, DENSE_RANK, LAG/LEAD) compute across rows WITHOUT collapsing them',
    ],
    overviewTable: {
      title: 'Ranking Window Functions on Ties [100, 100, 90]',
      headers: ['Function', 'Output Ranks', 'When to Pick'],
      rows: [
        ['ROW_NUMBER()', '1, 2, 3', 'Pick strictly 1 row per group (dedup / latest)'],
        ['RANK()', '1, 1, 3 (skips 2)', 'Sports standings with rank gaps'],
        ['DENSE_RANK()', '1, 1, 2 (no gap)', '2nd highest salary with duplicates!'],
      ],
    },
    subtopics: [
      {
        slug: 'joins-and-execution',
        title: 'Execution Order, JOINs & WHERE vs HAVING',
        subtitle: 'Why SELECT Aliases Cannot Be Used in WHERE',
        summary:
          'Writing SQL starts with SELECT, yet the database executes FROM and WHERE long before SELECT ever runs!',
        keyPoints: [
          'INNER JOIN keeps matching rows only; LEFT JOIN keeps all left rows (NULLs on right miss); FULL OUTER keeps both; SELF JOIN links rows in the same table (e.g., Employee → Manager).',
          'Anti-join pattern: LEFT JOIN ... WHERE right.id IS NULL (or NOT EXISTS) finds missing records cleanly — safer than NOT IN when NULLs exist!',
          'DELETE removes selected rows (logged, rollbackable, fires triggers); TRUNCATE empties fast (resets auto-increment); DROP removes the table definition itself.',
        ],
        pitfalls: [
          'NOT IN (subquery) returns ZERO rows if the subquery contains even a single NULL! Always prefer NOT EXISTS.',
          'Putting a filter on a LEFT JOIN’s right table inside WHERE accidentally turns it into an INNER JOIN — put it in the ON clause instead!',
        ],
        flow: [
          { label: '1. FROM / JOIN', actor: 'Row Source', detail: 'Combines tables according to ON conditions.' },
          { label: '2. WHERE', actor: 'Row Filter', detail: 'Drops individual rows before grouping.' },
          { label: '3. GROUP BY / HAVING', actor: 'Aggregation', detail: 'Groups rows and filters aggregated buckets.' },
          { label: '4. SELECT / ORDER / LIMIT', actor: 'Output', detail: 'Computes expressions, sorts, and slices top N.' },
        ],
      },
      {
        slug: 'window-and-ctes',
        title: 'CTEs, Window Functions & Top-K Per Group',
        subtitle: 'Second Highest Salary & Running Totals',
        summary:
          'Window functions replace slow correlated subqueries with one clean sorted pass — preserving every individual row.',
        keyPoints: [
          'Syntax: FUNC() OVER (PARTITION BY dept ORDER BY salary DESC).',
          'Top-1 per group (e.g., latest order per customer): ROW_NUMBER() = 1 inside a CTE.',
          'LAG(col, 1) and LEAD(col, 1) compare each row against the previous/next row (day-over-day growth, consecutive logins).',
        ],
        pitfalls: [
          'Using window functions directly inside WHERE fails because WHERE runs before SELECT — wrap in a CTE or subquery first.',
        ],
      },
    ],
    interviewQuestions: [
      {
        question: 'Why is NOT EXISTS safer than NOT IN in SQL?',
        shortAnswer: 'If the subquery returns even one NULL, SQL’s three-valued logic evaluates x != NULL as UNKNOWN — causing NOT IN to return zero rows.',
        deepNote: 'NOT EXISTS handles NULLs accurately and often optimizes into a fast hash/merge anti-join.',
      },
      {
        question: 'What is the difference between DELETE, TRUNCATE, and DROP?',
        shortAnswer: 'DELETE removes filtered rows (DML), TRUNCATE wipes all rows quickly (DDL), and DROP removes the entire table and schema (DDL).',
        deepNote: 'Always mention transaction/rollback behavior (PostgreSQL allows rolling back TRUNCATE; MySQL auto-commits DDL).',
      },
    ],
    quickRevision: {
      title: 'SQL Pitfall Guard',
      scenario: 'Right before writing complex interview SQL.',
      steps: [
        'Execution order: FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER → LIMIT.',
        'Use NOT EXISTS instead of NOT IN when NULLs are possible.',
        'Use DENSE_RANK() for "Nth highest distinct value"; ROW_NUMBER() for dedup.',
        'Put LEFT JOIN right-table filters in ON, not WHERE.',
      ],
      takeaway: 'Understanding logical execution order removes 90% of SQL surprises.',
    },
  },
];
