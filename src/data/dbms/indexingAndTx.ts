import type { DbmsTopic } from './types';

export const dbmsIndexingAndTxTopics: DbmsTopic[] = [
  {
    slug: 'indexing-and-btrees',
    name: 'Indexing & B+ Trees',
    shortName: 'Indexing & B+ Trees',
    order: 5,
    phase: 3,
    phaseLabel: 'Phase 3 · Storage & Performance',
    readTime: '11 min',
    summary:
      'Clustered vs non-clustered indexes, dense vs sparse, B-Tree vs B+ Tree, composite leftmost-prefix rule, covering indexes, and Hash indexes.',
    heroTagline: 'Turn million-row full table scans into 3–4 disk page reads.',
    prerequisites: ['SQL Queries & Window Functions'],
    coreIdeas: [
      'Relational databases choose B+ Trees because leaves link together for ultra-fast range scans',
      'Clustered index dictates physical row order (one per table); secondary indexes point to the PK/row',
      'Covering indexes answer queries straight from the index without touching the main table',
      'Every extra index speeds up reads while slowing down INSERT/UPDATE/DELETE',
    ],
    overviewTable: {
      title: 'B-Tree vs B+ Tree vs Hash Index',
      headers: ['Index Type', 'Equality (=)', 'Range (BETWEEN, >)', 'Where Data Lives'],
      rows: [
        ['B-Tree', 'O(log n)', 'Moderate (tree jumps)', 'Internal + leaf nodes'],
        ['B+ Tree', 'O(log n)', 'Blazing fast (linked leaves)', 'All records/ptrs at leaves ONLY'],
        ['Hash Index', 'O(1) avg', 'Not supported!', 'Hash buckets'],
      ],
    },
    subtopics: [
      {
        slug: 'bplus-tree-why',
        title: 'Why Databases Pick B+ Trees Over B-Trees',
        subtitle: 'Higher Fan-Out & Linked Leaf Pages',
        summary:
          'Because B+ Tree internal nodes store ONLY keys (no row data!), each 16 KB page fits hundreds of keys — keeping billion-row tables just 3–4 levels tall.',
        keyPoints: [
          'Internal nodes hold only separator keys + child pointers → massive branching factor (fan-out 300–1000).',
          'All row pointers/data reside in leaf nodes linked horizontally like a doubly linked list — making ORDER BY and BETWEEN a fast sequential scan.',
          'Dense index has one entry per record; sparse index has one entry per disk block (needs physically sorted data).',
        ],
        pitfalls: [
          'Wrapping an indexed column in a function — WHERE LOWER(email) = ... or WHERE YEAR(created_at) = 2025 — disables the index unless you use a functional index or rewrite as a range!',
        ],
      },
      {
        slug: 'clustered-and-covering',
        title: 'Clustered, Composite & Covering Indexes',
        subtitle: 'Leftmost Prefix & Index-Only Scans',
        summary:
          'Smart index design eliminates extra table lookups completely and keeps write amplification low.',
        keyPoints: [
          'Clustered index (InnoDB PK): rows themselves live inside the B+ Tree leaves — super fast range reads by PK, only 1 clustered index allowed per table.',
          'Secondary (non-clustered) index stores (indexed_col, primary_key) — lookup finds the PK, then probes the clustered index (double lookup).',
          'Covering index includes all columns needed by SELECT + WHERE, allowing an Index-Only Scan without touching table heap pages.',
        ],
        pitfalls: [
          'Using random UUIDv4 as a clustered PK fragments InnoDB leaf pages on every insert — prefer auto-increment BIGINT or time-ordered UUIDv7!',
        ],
      },
    ],
    interviewQuestions: [
      {
        question: 'Why does WHERE YEAR(created_at) = 2026 skip an index on created_at?',
        shortAnswer: 'The B+ Tree sorts raw timestamps, not computed YEAR() outputs.',
        deepNote: 'Rewrite as created_at >= "2026-01-01" AND created_at < "2027-01-01" so the index performs a clean range scan.',
      },
      {
        question: 'Why is a composite index (a, b) useless for WHERE b = 5?',
        shortAnswer: 'Keys are ordered by a first, and b is only ordered within identical values of a (leftmost-prefix rule).',
        deepNote: 'Put equality filters first and range columns last inside composite indexes.',
      },
    ],
    quickRevision: {
      title: 'Indexing Quick Rules',
      scenario: 'Diagnosing a slow SQL query.',
      steps: [
        'Run EXPLAIN — look for Seq Scan / full table scan on big tables.',
        'Put equality columns before range columns in composite indexes.',
        'Never wrap indexed columns inside functions in WHERE.',
        'Prefer monotonic PKs (BIGINT / UUIDv7) for clustered B+ Trees.',
      ],
      takeaway: 'Indexes are sorted shortcuts — keep them lean, selective, and left-prefix aligned.',
    },
  },
  {
    slug: 'query-optimization',
    name: 'Query Execution & Join Algorithms',
    shortName: 'Query Optimization',
    order: 6,
    phase: 3,
    phaseLabel: 'Phase 3 · Storage & Performance',
    readTime: '9 min',
    summary:
      'Nested Loop, Sort-Merge, and Hash Joins; predicate pushdown, cardinality & selectivity, and fixing the N+1 query bug.',
    heroTagline: 'Shrink row counts early and let the optimizer pick the cheapest join plan.',
    prerequisites: ['Indexing & B+ Trees'],
    coreIdeas: [
      'Filter rows early (predicate pushdown) before joining giant tables',
      'Hash Join wins on big unsorted equality joins; Sort-Merge wins on pre-sorted inputs',
      'N+1 queries turn 1 clean JOIN/IN query into hundreds of network round-trips',
    ],
    overviewTable: {
      title: 'Physical Join Algorithms',
      headers: ['Join Type', 'Complexity', 'Best When'],
      rows: [
        ['Nested Loop (+ Index)', 'O(N · log M)', 'Tiny outer table + indexed inner key'],
        ['Hash Join', 'O(N + M)', 'Large unsorted tables on equality (=)'],
        ['Sort-Merge Join', 'O(N log N + M log M)', 'Inputs already sorted by join key (or range)'],
      ],
    },
    subtopics: [
      {
        slug: 'join-plans-and-stats',
        title: 'Optimizer Cost Model & Selectivity',
        subtitle: 'Why an Index Is Sometimes Ignored',
        summary:
          'If a query matches 40% of a table (low selectivity, e.g. is_active = true), a sequential scan beats jumping randomly through an index 400,000 times!',
        keyPoints: [
          'High selectivity (few matching rows, e.g. email = "x") favors index scan.',
          'Low selectivity (many matching rows, e.g. gender = "F") favors sequential scan.',
          'Outdated table statistics (ANALYZE) mislead the optimizer into picking slow Nested Loops on huge tables.',
        ],
        pitfalls: [
          'Adding an index on a boolean column (only 2 distinct values) almost never speeds up queries.',
        ],
      },
      {
        slug: 'n-plus-one',
        title: 'The N+1 Query Problem',
        subtitle: 'Silent ORM Performance Killer',
        summary:
          'Fetching 100 posts in 1 query and then looping to fetch each post’s author in 100 separate queries destroys latency.',
        keyPoints: [
          'Spot N+1 in logs when the exact same SELECT repeats back-to-back with different IDs.',
          'Fix with a single JOIN or batch WHERE id IN (...) query (eager loading / DataLoader).',
        ],
        pitfalls: [
          'Testing only with 5 seed rows locally hides N+1 completely until production loads 500 rows.',
        ],
      },
    ],
    interviewQuestions: [
      {
        question: 'Why might PostgreSQL ignore your index and do a sequential scan?',
        shortAnswer: 'When the query matches a large fraction of rows (or the table is tiny), sequential disk reads beat random index hops.',
        deepNote: 'Stale row-count statistics can also cause bad choices — run ANALYZE to refresh them.',
      },
      {
        question: 'How do you fix an N+1 query in an API endpoint?',
        shortAnswer: 'Replace the per-item query loop with one JOIN or one batched WHERE id IN (...) query.',
        deepNote: 'GraphQL resolvers commonly solve this with request-scoped DataLoaders.',
      },
    ],
    quickRevision: {
      title: 'Speeding Up Queries',
      scenario: 'Checklist for sluggish API endpoints.',
      steps: [
        'Eliminate N+1 loops with JOIN or WHERE id IN (...).',
        'Select only needed columns (avoid SELECT * on wide rows).',
        'Keep stats fresh (ANALYZE) so the planner picks Hash/Merge joins wisely.',
        'Use indexes for high-selectivity filters, not booleans.',
      ],
      takeaway: 'Fewer round-trips and smaller intermediate row sets beat micro-tweaking SQL syntax.',
    },
  },
  {
    slug: 'transactions-and-acid',
    name: 'ACID, Isolation Levels & MVCC',
    shortName: 'ACID & Isolation',
    order: 7,
    phase: 4,
    phaseLabel: 'Phase 4 · Transactions & Recovery',
    readTime: '11 min',
    summary:
      'ACID guarantees, transaction states, read anomalies (dirty, non-repeatable, phantom, lost update), SQL isolation levels, and MVCC.',
    heroTagline: 'Keep balances and inventory accurate even when thousands of users write at once.',
    prerequisites: ['Query Execution & Join Algorithms'],
    coreIdeas: [
      'Atomicity = all-or-nothing; Consistency = invariants hold; Isolation = concurrent safety; Durability = survives crash',
      'Higher isolation levels block more anomalies at the cost of extra locking or retries',
      'MVCC keeps multiple row versions so readers never block writers and writers never block readers',
    ],
    overviewTable: {
      title: 'SQL Isolation Levels vs Anomalies',
      headers: ['Isolation Level', 'Dirty Read', 'Non-Repeatable', 'Phantom Read'],
      rows: [
        ['Read Uncommitted', 'Possible', 'Possible', 'Possible'],
        ['Read Committed (PG default)', 'Prevented', 'Possible', 'Possible'],
        ['Repeatable Read (MySQL default)', 'Prevented', 'Prevented', 'Prevented in InnoDB (gap locks)'],
        ['Serializable', 'Prevented', 'Prevented', 'Prevented'],
      ],
    },
    subtopics: [
      {
        slug: 'read-anomalies',
        title: 'The Four Classic Concurrency Anomalies',
        subtitle: 'Dirty, Non-Repeatable, Phantom & Lost Update',
        summary:
          'Every isolation level exists solely to eliminate specific interleaving bugs between concurrent transactions.',
        keyPoints: [
          'Dirty Read: reading uncommitted data from another transaction that later rolls back.',
          'Non-Repeatable Read: reading the same row twice inside one transaction and seeing a different value (someone committed an UPDATE).',
          'Phantom Read: running the same range query twice and seeing newly inserted/deleted rows appear.',
          'Lost Update: two transactions read balance = 100, add +50 each, and both write 150 instead of 200 (fix: atomic UPDATE bal = bal + 50 or SELECT ... FOR UPDATE).',
        ],
        pitfalls: [
          'Assuming Read Committed prevents lost updates — it does NOT! Use atomic increments, row locks, or optimistic version checks.',
        ],
      },
      {
        slug: 'mvcc-snapshots',
        title: 'MVCC (Multi-Version Concurrency Control)',
        subtitle: 'Why Readers Never Block Writers',
        summary:
          'Instead of overwriting rows in place, MVCC appends a new version tagged with transaction IDs so readers see a consistent snapshot without holding read locks.',
        keyPoints: [
          'PostgreSQL marks row versions with xmin (created tx) and xmax (deleted/replaced tx); background VACUUM cleans dead old versions.',
          'MySQL InnoDB reconstructs older snapshots from the Undo Log chain.',
          'Optimistic locking checks WHERE version = old_ver on UPDATE — retrying cleanly if 0 rows matched.',
        ],
        pitfalls: [
          'Long-running forgotten transactions prevent VACUUM from reclaiming dead row versions, causing table bloat.',
        ],
      },
    ],
    interviewQuestions: [
      {
        question: 'Difference between Non-Repeatable Read and Phantom Read?',
        shortAnswer: 'Non-repeatable read affects the exact same row (UPDATE); Phantom read affects the row count of a range query (INSERT/DELETE).',
        deepNote: 'InnoDB prevents phantoms at Repeatable Read using gap/next-key locks.',
      },
      {
        question: 'How does MVCC allow high read/write concurrency?',
        shortAnswer: 'Readers read an immutable older snapshot while writers create a brand-new row version — so they never block each other.',
        deepNote: 'Only conflicting concurrent writers to the same row need to wait or abort.',
      },
    ],
    quickRevision: {
      title: 'ACID & Isolation Recap',
      scenario: 'Preventing race conditions on money, coupons, or seats.',
      steps: [
        'Use atomic UPDATE col = col - x WHERE col >= x or SELECT ... FOR UPDATE.',
        'Read Committed stops dirty reads; Repeatable Read freezes row snapshots.',
        'Serializable gives strict perfection — handle serialization retries in app code.',
        'MVCC keeps readers fast without blocking writers.',
      ],
      takeaway: 'Never read-modify-write critical counters outside a transaction or atomic update.',
    },
  },
  {
    slug: 'concurrency-and-recovery',
    name: 'Concurrency Control, 2PL & WAL Recovery',
    shortName: 'Locks & Recovery',
    order: 8,
    phase: 4,
    phaseLabel: 'Phase 4 · Transactions & Recovery',
    readTime: '11 min',
    summary:
      'Shared/Exclusive locks, Two-Phase Locking (2PL), Conflict Serializability & precedence graphs, and ARIES/WAL crash recovery.',
    heroTagline: 'Guarantee schedules act as if transactions ran one at a time — and survive sudden power loss.',
    prerequisites: ['ACID, Isolation Levels & MVCC'],
    coreIdeas: [
      'A schedule is conflict-serializable iff its precedence graph contains NO cycle',
      'Strict 2PL holds all exclusive locks until COMMIT/ABORT to prevent cascading rollbacks',
      'Write-Ahead Logging (WAL) writes log records to disk BEFORE modifying data pages',
      'Undo rolls back uncommitted work; Redo replays committed changes after a crash',
    ],
    overviewTable: {
      title: 'Lock Compatibility Matrix',
      headers: ['Held \\ Requested', 'Shared (S)', 'Exclusive (X)'],
      rows: [
        ['Shared (S) — read', 'Compatible ✓', 'Wait / Conflict ✕'],
        ['Exclusive (X) — write', 'Wait / Conflict ✕', 'Wait / Conflict ✕'],
      ],
    },
    subtopics: [
      {
        slug: 'serializability-and-2pl',
        title: 'Conflict Serializability & Strict 2PL',
        subtitle: 'Testing Schedules With Precedence Graphs',
        summary:
          'Two operations conflict if they belong to different transactions, touch the same item, and at least one is a WRITE. Draw T1 → T2 whenever T1 acts first.',
        keyPoints: [
          'If the precedence graph has NO cycle, the schedule is conflict-serializable (equivalent to a safe serial order).',
          'Basic 2PL has a Growing phase (acquire locks only) and a Shrinking phase (release locks only) — guarantees conflict serializability, though deadlocks can occur.',
          'Strict 2PL holds all Exclusive (X) locks until commit/abort, eliminating dirty reads and cascading rollbacks.',
        ],
        pitfalls: [
          'Mixing up "conflict serializable" with "deadlock-free" — 2PL guarantees serializability, NOT freedom from deadlocks!',
        ],
      },
      {
        slug: 'wal-and-checkpoints',
        title: 'WAL, Checkpoints & Crash Recovery',
        subtitle: 'Why Sudden Power Loss Never Loses Committed Data',
        summary:
          'Write-Ahead Logging lets engines confirm commits fast via sequential log flushes, then recover atomicity and durability in three quick passes.',
        keyPoints: [
          'Rule 1 (Durability): flush commit record to WAL on disk before replying OK to the client.',
          'Rule 2 (Atomicity): write the UNDO before-image to WAL before overwriting a dirty page in RAM/disk.',
          'Checkpoints flush dirty pages periodically so crash recovery only replays recent log records instead of the entire history.',
          'Recovery replays forward (REDO committed writes) and rolls back backward (UNDO unfinished transactions).',
        ],
        pitfalls: [
          'Disabling fsync / WAL durability gives scary benchmark speeds at the cost of corrupting data on the first power blip.',
        ],
        flow: [
          { label: '1. Log Intent', actor: 'WAL Buffer', detail: 'Records old (undo) and new (redo) values sequentially.' },
          { label: '2. Flush on Commit', actor: 'fsync Disk', detail: 'Commit durable once WAL record hits persistent storage.' },
          { label: '3. Checkpoint', actor: 'Background', detail: 'Flushes dirty data pages lazily in batches.' },
          { label: '4. Crash Recovery', actor: 'REDO + UNDO', detail: 'Replays committed work; rolls back active unfinished tx.' },
        ],
      },
    ],
    interviewQuestions: [
      {
        question: 'How do you check if a concurrent schedule is conflict-serializable?',
        shortAnswer: 'Build a directed graph with an edge Ti → Tj for every conflicting pair where Ti precedes Tj. No cycle = conflict-serializable!',
        deepNote: 'Remember R–R on the same item does NOT conflict — only R–W, W–R, and W–W.',
      },
      {
        question: 'Does Strict 2PL prevent deadlocks?',
        shortAnswer: 'No — it guarantees serializability and recoverability, while databases handle deadlocks separately via wait-for-graph detection or timeouts.',
        deepNote: 'When a cycle forms, the DB aborts one victim transaction so the other finishes cleanly.',
      },
    ],
    quickRevision: {
      title: 'Locks & Recovery Recap',
      scenario: 'Final DBMS exam or systems check.',
      steps: [
        'Conflicting pairs: R–W, W–R, W–W on same row by different transactions.',
        'Precedence graph acyclic ⇔ conflict serializable.',
        'Strict 2PL holds X-locks until commit (serializable + no cascading abort, may deadlock).',
        'WAL: log before data page → REDO committed, UNDO uncommitted.',
      ],
      takeaway: 'Strict locking keeps concurrent schedules honest; WAL keeps commits indestructible.',
    },
  },
];
