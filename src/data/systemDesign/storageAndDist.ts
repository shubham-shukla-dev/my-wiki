import type { SdTopic } from './types';

export const storageAndDistTopics: SdTopic[] = [
  {
    slug: 'caching',
    name: 'Caching & Performance',
    shortName: 'Caching',
    order: 4,
    phase: 2,
    phaseLabel: 'Phase 2 · Core Building Blocks',
    readTime: '11 min',
    summary:
      'Cache-aside, read/write-through, write-back, LRU/LFU eviction, TTL tuning, and stopping cache stampede, penetration, and avalanche.',
    heroTagline: 'Serve the hot 20% of data from RAM in sub-milliseconds so the database breathes.',
    prerequisites: ['Load Balancing, Proxies & CDN'],
    coreIdeas: [
      'Cache-aside is the default: read cache → miss → read DB → populate cache',
      'Always pair writes with invalidation (delete key) rather than blindly overwriting stale values',
      'Protect against hot-key stampedes with single-flight locking or soft TTL refresh',
      'Cache empty markers or use a Bloom filter to stop queries for non-existent IDs',
    ],
    overviewTable: {
      title: 'Caching Write & Read Strategies',
      headers: ['Pattern', 'Read / Write Flow', 'Main Trade-Off'],
      rows: [
        ['Cache-Aside', 'App reads cache; on miss fetches DB & sets cache', 'Simple & resilient; brief stale window'],
        ['Read-Through', 'Cache itself loads missing key from DB', 'Cleaner app code; tighter cache coupling'],
        ['Write-Through', 'App writes cache → cache writes DB synchronously', 'Strong consistency; higher write latency'],
        ['Write-Back (Behind)', 'Write cache immediately, flush DB async in batches', 'Fastest writes; risk of losing un-flushed data'],
      ],
    },
    subtopics: [
      {
        slug: 'cache-strategies',
        title: 'Cache-Aside, Read-Through & Write-Back',
        subtitle: 'Picking the Right Read/Write Path',
        summary:
          'Most backend systems use Redis/Memcached in Cache-Aside mode because a cache crash degrades speed instead of taking down the whole app.',
        keyPoints: [
          'On read: check cache first (hit = ~0.5 ms). On miss, query DB, store with TTL, and return.',
          'On write: update DB first, then DELETE the cache key (deleting avoids race conditions overwriting newer data with older data).',
          'Write-back shines for counters/likes/analytics where losing 1 second of unsynced writes is acceptable in exchange for massive batch throughput.',
        ],
        pitfalls: [
          'Updating cache BEFORE updating DB leaves permanent stale data if the DB write rolls back.',
          'Caching data without a TTL leaks RAM forever as old IDs go cold.',
        ],
        flow: [
          { label: '1. Lookup', actor: 'App → Redis', detail: 'Check key user:42. Hit returns immediately in <1 ms.' },
          { label: '2. Miss Fallback', actor: 'App → DB', detail: 'Fetch fresh row from PostgreSQL / MySQL.' },
          { label: '3. Populate', actor: 'App → Redis', detail: 'Write value with TTL (+ small random jitter).' },
          { label: '4. Invalidate', actor: 'On Update', detail: 'Update DB first, then DEL user:42 so next read refreshes.' },
        ],
      },
      {
        slug: 'eviction-policies',
        title: 'Eviction Policies: LRU, LFU & TTL',
        subtitle: 'Keeping Hot Keys Inside Fixed RAM',
        summary:
          'Because RAM is expensive, evict cold keys automatically using LRU (least recently used), LFU (least frequently used), and expiration TTLs.',
        keyPoints: [
          'LRU (HashMap + Doubly Linked List) evicts whichever key sat untouched longest — O(1) get & put.',
          'LFU evicts keys with the fewest total accesses — prevents one huge batch scan from wiping out genuinely popular items.',
          'Always attach a TTL to limit how long bugs or missed invalidations can stay stale.',
        ],
        pitfalls: [
          'Pure LRU gets wiped clean when an analytics job scans millions of one-time keys.',
        ],
      },
      {
        slug: 'cache-failures',
        title: 'Cache Stampede, Avalanche & Penetration',
        subtitle: 'The Three Classic Production Outages',
        summary:
          'When thousands of requests miss simultaneously, they crush the database unless you guard hot keys, randomize TTLs, and filter missing keys.',
        keyPoints: [
          'Stampede (Thundering Herd): one hot key expires and 10,000 requests hit DB at once → fix with request coalescing (mutex / single-flight) or background early refresh.',
          'Avalanche: half your cache expires at the exact same second (or Redis restarts) → fix with TTL jitter (e.g., 60m + rand(0..10m)) and replicas.',
          'Penetration: attackers query random IDs that do NOT exist (always bypassing cache!) → fix with negative caching (cache "NOT_FOUND" briefly) or a Bloom filter.',
        ],
        pitfalls: [
          'Setting identical fixed TTLs (e.g. 3600s) during a nightly bulk warm-up causes a synchronized DB spike 1 hour later.',
        ],
      },
    ],
    interviewQuestions: [
      {
        question: 'Why delete a cache key on update instead of overwriting it?',
        shortAnswer: 'Two concurrent writes can overwrite the cache in reverse order, leaving stale data until TTL expires.',
        deepNote: 'Updating DB then deleting the key guarantees the very next read loads the true committed state.',
      },
      {
        question: 'How do you stop a cache stampede on a viral celebrity profile?',
        shortAnswer: 'Use single-flight locking (only 1 worker queries DB while others wait briefly) plus background refresh before TTL hits zero.',
        deepNote: 'Also replicate hot read keys across multiple cache shards if one Redis node saturates network bandwidth.',
      },
    ],
    quickRevision: {
      title: 'Production-Safe Caching Checklist',
      scenario: 'Putting Redis in front of a read-heavy relational database.',
      steps: [
        'Use Cache-Aside: read cache → miss → read DB → SET with TTL + random jitter.',
        'On writes: commit DB first, then DEL the key.',
        'Guard hot keys with single-flight locking; guard missing IDs with Bloom filter / short null caching.',
        'Monitor hit rate (target 90%+) and memory eviction rate.',
      ],
      takeaway: 'Caches accelerate reads dramatically — only when TTLs, invalidation, and stampede guards are designed up front.',
    },
  },
  {
    slug: 'databases-and-storage',
    name: 'Databases, SQL vs NoSQL & Storage',
    shortName: 'Databases & Storage',
    order: 5,
    phase: 2,
    phaseLabel: 'Phase 2 · Core Building Blocks',
    readTime: '13 min',
    summary:
      'Relational SQL (ACID, B-Trees) vs NoSQL types (KV, Document, Wide-Column, Graph), LSM-Trees, indexing, and object/blob storage.',
    heroTagline: 'Choose your storage engine by access pattern, write rate, and consistency need.',
    prerequisites: ['Caching & Performance'],
    coreIdeas: [
      'Start with relational SQL (PostgreSQL) unless a clear access pattern demands NoSQL',
      'B-Trees excel at balanced reads & range scans; LSM-Trees excel at heavy sequential writes',
      'Indexes speed up reads by trading extra disk space and slightly slower writes',
      'Never store big videos, images, or PDFs inside database rows — store them in object storage (S3)',
    ],
    overviewTable: {
      title: 'Storage Type Picker',
      headers: ['Database Type', 'Strength', 'Classic Use Case'],
      rows: [
        ['Relational (PostgreSQL / MySQL)', 'Joins, ACID transactions, rich queries', 'Payments, users, orders, inventory'],
        ['Key-Value (Redis / DynamoDB)', 'Ultra-fast O(1) lookup by key', 'Sessions, carts, rate counters, caches'],
        ['Document (MongoDB)', 'Flexible nested JSON schemas', 'Product catalogs, CMS, profiles'],
        ['Wide-Column (Cassandra / HBase)', 'Huge write scale, time-series ranges', 'Chat history, logs, IoT metrics'],
        ['Graph (Neo4j)', 'Fast multi-hop traversals', 'Social friend graphs, fraud rings'],
        ['Object Storage (S3 / GCS)', 'Cheap, durable large blobs', 'Images, videos, backups, static files'],
      ],
    },
    subtopics: [
      {
        slug: 'btree-vs-lsm',
        title: 'Storage Engines: B-Tree vs LSM-Tree',
        subtitle: 'Read-Optimized In-Place Pages vs Write-Optimized Logs',
        summary:
          'SQL engines like InnoDB and PostgreSQL use B+ Trees for predictable reads; write-heavy stores like Cassandra and RocksDB use LSM-Trees for fast appends.',
        keyPoints: [
          'B+ Tree keeps keys sorted in fixed-size disk pages (4–16 KB) with linked leaf nodes — fast point & range reads, slightly heavier random writes.',
          'LSM-Tree writes sequentially into RAM (MemTable) + append-only WAL, flushes sorted SSTables to disk, and merges them later (compaction).',
          'Bloom filters inside LSM engines skip SSTables that definitely do not contain a queried key.',
        ],
        pitfalls: [
          'Heavy LSM compaction spikes can cause temporary tail-latency blips if disk I/O saturates.',
        ],
        table: {
          title: 'B+ Tree vs LSM-Tree',
          headers: ['Metric', 'B+ Tree (SQL)', 'LSM-Tree (NoSQL)'],
          rows: [
            ['Point / Range reads', 'Fast & predictable', 'Slower (may check multiple SSTables)'],
            ['Write speed', 'Moderate (random page updates)', 'Very fast (sequential append)'],
            ['Space usage', 'Higher (page fragmentation)', 'Better compression'],
          ],
        },
      },
      {
        slug: 'indexing-and-acid',
        title: 'Indexing, ACID & Isolation Levels',
        subtitle: 'Composite Index Order & Preventing Dirty/Lost Reads',
        summary:
          'A missing index turns a 2 ms query into a full table scan. A weak isolation level lets double-spends slip through under concurrent writes.',
        keyPoints: [
          'Leftmost Prefix Rule: an index on (user_id, created_at) speeds up queries filtering by user_id OR (user_id, created_at), NOT created_at alone!',
          'ACID: Atomicity (all-or-nothing), Consistency (rules hold), Isolation (concurrent safety), Durability (survives crash via WAL).',
          'Isolation levels tighten from Read Uncommitted → Read Committed → Repeatable Read → Serializable (more safety = more locking/overhead).',
        ],
        pitfalls: [
          'Adding an index to every column slows down INSERT/UPDATE massively and wastes RAM.',
          'Relying on "check balance then subtract" without a transaction or atomic update allows race-condition overdrafts!',
        ],
      },
      {
        slug: 'blob-and-search',
        title: 'Object Storage & Search Indexes',
        subtitle: 'Why SQL LIKE "%term%" Dies at Scale',
        summary:
          'Offload big binary files to object storage (storing only the URL in DB) and offload full-text search to inverted indexes.',
        keyPoints: [
          'Leading wildcard queries (LIKE "%shoes%") cannot use a B-Tree index and trigger full table scans.',
          'Inverted indexes (word → list of document IDs) power fast full-text search, typo tolerance, and relevance ranking.',
          'Use pre-signed URLs so clients upload photos/videos directly to S3 without tying up API server bandwidth.',
        ],
        pitfalls: [
          'Streaming 50 MB user video uploads through your Node/C++ API server exhausts memory and network threads.',
        ],
      },
    ],
    interviewQuestions: [
      {
        question: 'Why do composite indexes follow the leftmost prefix rule?',
        shortAnswer: 'Keys are sorted first by column 1, then column 2 inside ties — so searching column 2 alone has no sorted entry point.',
        deepNote: 'Put equality columns first and range columns (>, <, BETWEEN) last inside composite indexes.',
      },
      {
        question: 'Why do databases write to a WAL (Write-Ahead Log) before updating data pages?',
        shortAnswer: 'Sequential log appends are fast and guarantee crash recovery: uncommitted work is rolled back, committed work is replayed.',
        deepNote: 'WAL makes durability cheap without flushing scattered random B-Tree pages on every commit.',
      },
    ],
    quickRevision: {
      title: 'Choosing Storage Fast',
      scenario: 'Picking databases for a brand-new product.',
      steps: [
        'Need transactions & joins → PostgreSQL / MySQL (B+ Tree + ACID).',
        'Massive write/log stream → Cassandra / DynamoDB (LSM-Tree).',
        'Full-text search → Inverted index (OpenSearch / Elasticsearch).',
        'Media blobs (images/videos) → Object Storage (S3) + CDN + URL in DB.',
      ],
      takeaway: 'Most scalable apps are polyglot: SQL for truth, Redis for speed, S3 for blobs, Search for text.',
    },
  },
  {
    slug: 'replication-and-sharding',
    name: 'Replication, Sharding & Consistency',
    shortName: 'Sharding & CAP',
    order: 6,
    phase: 3,
    phaseLabel: 'Phase 3 · Distributed Systems',
    readTime: '13 min',
    summary:
      'Leader-follower & multi-leader replication, horizontal sharding, hot shards, CAP & PACELC theorems, and quorum reads/writes.',
    heroTagline: 'Replicate to survive failures and scale reads; shard when one machine cannot hold writes or disk.',
    prerequisites: ['Databases, SQL vs NoSQL & Storage'],
    coreIdeas: [
      'Replicate first (easy read scaling + failover) — shard only when write load or disk forces it',
      'Replication lag means users can read stale data right after writing unless routed to leader',
      'Pick a high-cardinality shard key so writes spread evenly and avoid celebrity hot shards',
      'Under a network partition (P), every distributed store must choose Consistency (CP) or Availability (AP)',
    ],
    overviewTable: {
      title: 'Scaling a Database Step by Step',
      headers: ['Stage', 'Technique', 'What It Solves'],
      rows: [
        ['1', 'Indexes + Query tuning', 'Fixes slow scans cheaply'],
        ['2', 'Redis Cache', 'Drops repeat read load 10×'],
        ['3', 'Read Replicas', 'Scales reads + provides standby failover'],
        ['4', 'Vertical Partitioning', 'Splits tables (users vs orders) onto separate DBs'],
        ['5', 'Horizontal Sharding', 'Splits rows across N DBs for huge writes/disk'],
      ],
    },
    subtopics: [
      {
        slug: 'replication-patterns',
        title: 'Leader-Follower, Sync vs Async & Lag',
        subtitle: 'High Availability & Read Scaling',
        summary:
          'All writes go to the leader, which streams changes to followers that serve reads. Sync replication guarantees zero loss; async stays fast.',
        keyPoints: [
          'Synchronous replication waits for followers to confirm before returning OK — zero data loss, higher write latency, stalls if follower drops.',
          'Asynchronous replication returns OK immediately — super fast, but a sudden leader crash may lose recent un-replicated writes.',
          'Fix "read-your-own-writes" annoyance by reading a user’s own profile/post from the leader for a few seconds after they edit it.',
        ],
        pitfalls: [
          'Split-brain: two leaders accepting writes after a network disconnect silently diverges data — prevent with quorum/fencing tokens.',
        ],
      },
      {
        slug: 'sharding-strategies',
        title: 'Horizontal Sharding & Hot Spots',
        subtitle: 'Range vs Hash vs Directory Partitioning',
        summary:
          'When one leader can no longer handle write throughput or disk size, split rows across multiple shards using a carefully chosen shard key.',
        keyPoints: [
          'Range sharding (A–M, N–Z or by date) makes range scans fast, but hot dates ("today") overload one shard!',
          'Hash sharding (hash(user_id) % N or consistent hash) spreads writes evenly, but scatters range queries across all shards.',
          'Sharding loses cheap cross-shard JOINs and cross-shard ACID transactions — keep related data co-located by the same shard key (e.g., tenant_id).',
        ],
        pitfalls: [
          'Sharding by boolean or country puts 80% of traffic on one shard (celebrity/hot-key skew).',
        ],
      },
      {
        slug: 'cap-and-quorums',
        title: 'CAP Theorem, PACELC & Quorums',
        subtitle: 'W + R > N Gives Strong Read-After-Write Overlap',
        summary:
          'Networks always drop packets eventually. CAP explains the trade-off during a partition; quorum math balances latency against freshness.',
        keyPoints: [
          'CAP: when a network Partition (P) happens, pick Consistency (reject/wait so nobody sees stale data — CP) or Availability (respond with possibly stale data — AP).',
          'PACELC adds the normal case: Else (no partition), trade Latency (L) vs Consistency (C).',
          'Quorum formula: with N replicas, write quorum W, and read quorum R — if W + R > N, every read overlaps at least one node holding the newest write!',
        ],
        pitfalls: [
          'Thinking you can pick all three (C + A + P) — during a split network, either side refuses writes (CP) or accepts conflicting writes (AP).',
        ],
        mathTitle: 'Classic Dynamo Quorum Example (N = 3)',
        mathSteps: [
          'Set N = 3 replicas, W = 2 (write acks), R = 2 (read acks)',
          'Check overlap: W + R = 2 + 2 = 4 > 3  ✓',
          'One node can crash completely and BOTH reads and writes still succeed!',
        ],
        mathResult: 'Strong overlap with 1-node fault tolerance — fast & resilient.',
      },
    ],
    interviewQuestions: [
      {
        question: 'A user updates their bio, refreshes, and still sees the old bio. Why and how do you fix it?',
        shortAnswer: 'Async replication lag sent their refresh read to a follower that had not received the write yet.',
        deepNote: 'Route reads for data the user recently modified to the leader (or pin by replication offset/timestamp).',
      },
      {
        question: 'Why does sharding by timestamp often fail at high write QPS?',
        shortAnswer: 'Every brand-new write lands on the newest shard while older shards sit idle — creating a massive hot spot.',
        deepNote: 'Salt the key or shard by hash(user_id) / UUID so concurrent writes spread evenly across every shard.',
      },
    ],
    quickRevision: {
      title: 'Distributed Data Rules',
      scenario: 'Scaling past a single primary database safely.',
      steps: [
        'Use indexes → cache → read replicas BEFORE sharding.',
        'Pick a high-cardinality shard key (user_id / tenant_id) to prevent hot shards.',
        'Choose CP for money/inventory; choose AP + eventual consistency for feeds/likes.',
        'Check quorum rule W + R > N when tuning multi-replica reads & writes.',
      ],
      takeaway: 'Every extra copy gives reliability and read speed at the cost of coordination and lag.',
    },
  },
];
