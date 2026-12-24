import type { SdTopic } from './types';

export const scaleAndCaseTopics: SdTopic[] = [
  {
    slug: 'queues-and-streaming',
    name: 'Message Queues & Event Streaming',
    shortName: 'Queues & Kafka',
    order: 7,
    phase: 3,
    phaseLabel: 'Phase 3 · Distributed Systems',
    readTime: '11 min',
    summary:
      'Async decoupling, work queues vs pub/sub, Kafka partitions & consumer groups, delivery semantics, idempotency, and dead-letter queues.',
    heroTagline: 'Buffer traffic spikes, decouple slow work, and let consumers catch up at their own pace.',
    prerequisites: ['Replication, Sharding & Consistency'],
    coreIdeas: [
      'Queues absorb burst traffic (spike smoothing) so slow workers do not crash APIs',
      'Use work queues when one worker processes each job; pub/sub when many services react to one event',
      'In Kafka, partition count caps max parallel consumers inside one consumer group',
      'Assume at-least-once delivery and make every consumer idempotent',
    ],
    overviewTable: {
      title: 'Sync HTTP vs Async Queue',
      headers: ['Aspect', 'Direct Sync Call', 'Async Queue / Stream'],
      rows: [
        ['User wait time', 'Waits for slowest downstream step', 'Returns 202 Accepted immediately'],
        ['Traffic spike', 'Cascading timeouts & 500s', 'Queue buffers spike smoothly'],
        ['Consumer outage', 'Requests fail immediately', 'Messages wait safely until recovery'],
        ['Best fit', 'Login, reading data, checkout check', 'Emails, video encoding, analytics, alerts'],
      ],
    },
    subtopics: [
      {
        slug: 'queue-vs-pubsub',
        title: 'Work Queues vs Pub/Sub & Kafka Partitions',
        subtitle: 'One Worker Per Job vs Replayable Event Log',
        summary:
          'Traditional queues (RabbitMQ/SQS) delete messages once acknowledged; distributed logs (Kafka) persist ordered partitions so multiple groups replay independently.',
        keyPoints: [
          'Work queue: send 100 email jobs → 5 workers grab 20 each. Each message processed once.',
          'Pub/Sub / Kafka: OrderPlaced event is read independently by Billing, Shipping, AND Analytics.',
          'Partitioning by key (e.g., user_id) keeps all events for one user strictly ordered inside the same partition.',
        ],
        pitfalls: [
          'Running 20 consumers on a topic with only 4 partitions leaves 16 consumers sitting completely idle!',
        ],
      },
      {
        slug: 'delivery-guarantees',
        title: 'Delivery Semantics, Idempotency & DLQ',
        subtitle: 'Why At-Least-Once + Idempotent Beats "Hope for Once"',
        summary:
          'If a worker crashes right after saving to DB but before ACKing the queue, the broker redelivers the same message — making idempotency mandatory.',
        keyPoints: [
          'At-most-once: ACK before work (fast, may lose messages on crash).',
          'At-least-once: ACK after work (safe, may duplicate on crash → make handlers idempotent!).',
          'Dead-Letter Queue (DLQ): move poison messages that fail after N retries aside so they never block the rest of the queue.',
        ],
        pitfalls: [
          'Retrying a buggy message infinitely blocks healthy messages behind it unless you route to a DLQ.',
        ],
      },
      {
        slug: 'outbox-and-backpressure',
        title: 'Transactional Outbox & Backpressure',
        subtitle: 'Preventing "DB Saved, Event Lost" Bugs',
        summary:
          'Never write to DB and publish to Kafka in two separate uncoordinated calls — use the outbox table inside the same DB transaction.',
        keyPoints: [
          'Dual-write bug: if DB commit succeeds and process crashes before Kafka publish, downstream services never learn about the order.',
          'Outbox pattern: insert both the order row AND an outbox event row in ONE atomic SQL transaction; a separate relay publishes and marks sent.',
          'Apply backpressure (pause fetching / bounded queues / return 429) when producers permanently outrun consumers.',
        ],
        pitfalls: [
          'Using unbounded in-memory queues turns slow downstreams into instant out-of-memory crashes.',
        ],
      },
    ],
    interviewQuestions: [
      {
        question: 'How do you preserve message ordering for each user while still scaling Kafka horizontally?',
        shortAnswer: 'Use user_id as the partition key — Kafka guarantees strict ordering within each individual partition.',
        deepNote: 'Watch out for hot users (celebrities or big B2B tenants) creating uneven partition lag.',
      },
      {
        question: 'How do you prevent double-charging if a payment consumer receives a duplicate message?',
        shortAnswer: 'Store the unique message/payment ID inside a UNIQUE DB constraint and skip processing if it already exists.',
        deepNote: 'At-least-once delivery + idempotent unique key gives effective exactly-once side effects.',
      },
    ],
    quickRevision: {
      title: 'Event-Driven Safety Checklist',
      scenario: 'Moving slow or fan-out work off the synchronous API path.',
      steps: [
        'Use Kafka/Log for replay & multi-consumer fan-out; SQS/RabbitMQ for simple job queues.',
        'Partition by entity ID for per-entity ordering.',
        'Design every consumer to be idempotent + add a Dead-Letter Queue.',
        'Use Transactional Outbox when DB state and events must stay in sync.',
      ],
      takeaway: 'Async queues trade instant completion for resilience, spike absorption, and clean decoupling.',
    },
  },
  {
    slug: 'reliability-and-security',
    name: 'Rate Limiting, Reliability & Security',
    shortName: 'Reliability & Security',
    order: 8,
    phase: 3,
    phaseLabel: 'Phase 3 · Distributed Systems',
    readTime: '11 min',
    summary:
      'Rate limiter algorithms, circuit breakers, exponential backoff with jitter, bulkheads, distributed locks, and auth basics (JWT vs Sessions).',
    heroTagline: 'Plan for slow networks, bad traffic, and partial failures before launch day.',
    prerequisites: ['Message Queues & Event Streaming'],
    coreIdeas: [
      'Token Bucket allows short bursts cleanly while capping sustained average rate',
      'Always add random jitter to exponential backoff so clients do not retry in lockstep',
      'Circuit breakers fail fast when a dependency is dead instead of piling up waiting threads',
      'Sessions revoke immediately via Redis; JWTs scale statelessly with short expiry + refresh tokens',
    ],
    overviewTable: {
      title: 'Rate Limiting Algorithms',
      headers: ['Algorithm', 'Memory', 'Handles Bursts?'],
      rows: [
        ['Token Bucket', 'O(1) / user', 'Yes (up to bucket capacity)'],
        ['Leaky Bucket', 'O(1) / user', 'Smooths output to constant rate'],
        ['Fixed Window', 'O(1) / user', 'Spike bug at window edges (2× limit!)'],
        ['Sliding Window Log', 'O(requests)', 'Exact, but heavy RAM'],
        ['Sliding Window Counter', 'O(1) / user', 'Near-exact approximation (great default)'],
      ],
    },
    subtopics: [
      {
        slug: 'rate-limiting',
        title: 'Distributed Rate Limiting',
        subtitle: 'Stopping Bots & Noisy Neighbors (HTTP 429)',
        summary:
          'Place rate limiters at the API Gateway backed by shared atomic counters (Redis Lua script) so limits hold across all app servers.',
        keyPoints: [
          'Token Bucket refills tokens at rate R up to capacity B; each request spends 1 token or gets HTTP 429 Too Many Requests.',
          'Sliding Window Counter blends current and previous window counts weighted by overlap — O(1) memory with minimal boundary error.',
          'Run read-check-decrement atomically (Redis Lua script) so concurrent requests cannot race past the cap.',
        ],
        pitfalls: [
          'Storing rate counters inside individual API server RAM lets attackers bypass limits simply by hitting different servers.',
        ],
      },
      {
        slug: 'resilience-patterns',
        title: 'Retries, Jitter, Circuit Breakers & Bulkheads',
        subtitle: 'Stopping Cascading Outages',
        summary:
          'Blind retries turn a minor hiccup into a self-inflicted DDoS. Combine capped retries, backoff + jitter, and circuit breakers.',
        keyPoints: [
          'Exponential Backoff + Jitter: wait random(0, min(cap, base × 2^attempt)) so recovering services are not slammed simultaneously.',
          'Circuit Breaker states: Closed (normal) → Open (failures crossed threshold, fail fast immediately) → Half-Open (test 1 probe request).',
          'Bulkhead isolation: give each downstream dependency its own thread/connection pool so one slow service cannot starve everything else.',
        ],
        pitfalls: [
          'Retrying non-idempotent POST requests without an idempotency key creates duplicate orders/payments.',
        ],
      },
      {
        slug: 'auth-and-locks',
        title: 'Sessions vs JWT & Distributed Locks',
        subtitle: 'Stateless Auth & Safe Leader Election',
        summary:
          'Verify identity quickly at the edge while keeping revocation practical; use leases/TTL on distributed locks so crashed workers never deadlock forever.',
        keyPoints: [
          'Session cookies store an opaque ID referencing Redis — instant logout/revocation, 1 fast lookup per request.',
          'JWTs are signed stateless tokens (no DB lookup to verify), but hard to revoke early — pair short-lived access tokens (15 min) with rotatable refresh tokens.',
          'Distributed locks need a unique owner token + TTL lease (and fencing tokens) so a paused node cannot overwrite a newer lock holder.',
        ],
        pitfalls: [
          'Storing passwords with plain hashes or reversible encryption — always use slow salted password hashes (Argon2id / bcrypt).',
        ],
      },
    ],
    interviewQuestions: [
      {
        question: 'Why does adding jitter to retries matter so much?',
        shortAnswer: 'Without jitter, thousands of clients retry at the exact same second (1s, 2s, 4s) and knock down the recovering server again.',
        deepNote: 'Jitter spreads retry load smoothly across time so the upstream finishes recovering.',
      },
      {
        question: 'How do you handle a Redis outage inside a rate limiter?',
        shortAnswer: 'Choose deliberately: fail-open (allow traffic so legitimate users stay online) for low-risk reads, or fail-closed for critical billing/login paths.',
        deepNote: 'Document the fail-open vs fail-closed trade-off explicitly in interviews!',
      },
    ],
    quickRevision: {
      title: 'Resilience Quick Check',
      scenario: 'Hardening an API before major traffic spikes.',
      steps: [
        'Throttle abuse with Token Bucket or Sliding Window Counter + atomic Redis Lua script.',
        'Wrap external calls with timeouts, capped backoff + jitter retries, and circuit breakers.',
        'Isolate critical pools with bulkheads; return 429/503 gracefully instead of hanging.',
        'Use short-TTL JWTs + refresh tokens (or Redis sessions) over HTTPS only.',
      ],
      takeaway: 'Every service will fail briefly — design so small failures stay small.',
    },
  },
  {
    slug: 'case-studies-core',
    name: 'Classic Case Studies I (Core)',
    shortName: 'Case Studies I',
    order: 9,
    phase: 4,
    phaseLabel: 'Phase 4 · Real-World Designs',
    readTime: '14 min',
    summary:
      'End-to-end blueprints for URL Shortener (TinyURL), Pastebin / Object Store, Rate Limiter Service, Web Crawler, and Key-Value Store.',
    heroTagline: 'Combine building blocks into complete, defendable architectures.',
    prerequisites: ['Reliability & Security'],
    coreIdeas: [
      'TinyURL uses Base62 encoding + distributed ID range allocator + heavy Redis caching',
      'Pastebin separates small metadata (SQL) from big text payloads (S3 object storage)',
      'Web Crawlers use URL frontier politeness, Bloom filters for visited sets, and content hashing',
      'Distributed KV Stores combine consistent hashing, Dynamo quorums, WAL, and gossip protocol',
    ],
    overviewTable: {
      title: 'Core Case Study Blueprint Map',
      headers: ['System', 'Primary Bottleneck', 'Signature Building Blocks'],
      rows: [
        ['URL Shortener', 'Read-heavy (100:1) & unique IDs', 'Base62 ID generator, Redis cache, 301/302'],
        ['Pastebin', 'Large text blobs & expiry', 'SQL metadata + S3 blobs + TTL cleanup'],
        ['Web Crawler', 'Duplicates, politeness, cycles', 'BFS frontier, per-host queue, Bloom filter'],
        ['Distributed KV Store', 'Partitions & node crashes', 'Consistent hash ring, W+R>N, LSM + WAL'],
      ],
    },
    subtopics: [
      {
        slug: 'url-shortener',
        title: 'URL Shortener (TinyURL / bit.ly)',
        subtitle: 'Base62 Codes, 301 vs 302 & Hot-Link Caching',
        summary:
          'Generate globally unique 7-char Base62 short codes (62⁷ ≈ 3.5 trillion IDs!), serve redirects straight from Redis, and choose 301 vs 302 intentionally.',
        keyPoints: [
          'Characters [a-z, A-Z, 0-9] = 62 symbols. Length 7 gives 62⁷ ≈ 3.5 trillion unique links (~100+ years at 1,000 new URLs/sec!).',
          'ID generation: allocate non-overlapping numeric blocks from a coordinator (e.g., ZooKeeper/DB ranges) per app server so writes never collide or hit a single counter.',
          '301 (Permanent) lets browsers cache the redirect (less server load, weaker click analytics); 302 (Temporary) hits your server every click (accurate analytics).',
        ],
        pitfalls: [
          'Hashing long URLs blindly creates collisions requiring slow retry loops — range-allocated sequential IDs + Base62 are collision-free!',
        ],
      },
      {
        slug: 'pastebin-and-crawler',
        title: 'Pastebin & Distributed Web Crawler',
        subtitle: 'Metadata/Blob Split & Polite BFS Crawling',
        summary:
          'Pastebin reuses the exact TinyURL ID flow with S3 text blobs; Web Crawlers turn BFS into a polite, deduplicated distributed pipeline.',
        keyPoints: [
          'Pastebin: store paste_id, author, expire_at, and s3_key in SQL; upload/read raw text directly from S3/CDN.',
          'Web Crawler politeness: group URLs by domain inside separate frontier queues so one worker never hammers a single website.',
          'Deduplication: normalize URLs, check Bloom filter (URL seen?) and content hash (SimHash / SHA-256) to skip mirrors and infinite calendar traps.',
        ],
        pitfalls: [
          'Ignoring robots.txt or crawler traps (dynamically generated infinite query URLs) exhausts storage and gets IPs blocked.',
        ],
      },
      {
        slug: 'distributed-kv-store',
        title: 'Distributed Key-Value Store (Dynamo-Style)',
        subtitle: 'Consistent Hashing + Quorums + Hinted Handoff',
        summary:
          'Combine a virtual-node consistent hash ring, tunable quorums (W + R > N), version vectors for conflicts, and gossip failure detection.',
        keyPoints: [
          'Every coordinator routes key K to the next N distinct physical nodes clockwise on the ring.',
          'Hinted handoff accepts writes temporarily when a replica is briefly down and replays once it returns.',
          'Anti-entropy (Merkle trees) compares hash summaries in the background to repair silent replica drift cheaply.',
        ],
        pitfalls: [
          'Wall-clock timestamps ("last write wins") can silently drop valid updates when server clocks skew slightly.',
        ],
      },
    ],
    interviewQuestions: [
      {
        question: 'In TinyURL, why choose 302 over 301 if the product needs click counts?',
        shortAnswer: '301 is cached aggressively by browsers, so repeat clicks never reach your servers to increment analytics.',
        deepNote: 'With 302, requests hit your service (served fast from Redis), letting you push click events asynchronously to Kafka.',
      },
      {
        question: 'How does a Web Crawler avoid fetching the same page twice across 100 workers?',
        shortAnswer: 'Partition URLs by host hash onto consistent crawler workers + check a shared/local Bloom filter & content hash store.',
        deepNote: 'Restricting each host to one queue also enforces polite crawl delays automatically.',
      },
    ],
    quickRevision: {
      title: 'Reusable Core Patterns',
      scenario: 'Fast recall when an interview asks for TinyURL, Pastebin, Crawler, or KV Store.',
      steps: [
        'Short unique IDs → Range allocator + Base62 encoding (length 7 = 3.5T IDs).',
        'Big payloads → Metadata in SQL, content in S3/CDN.',
        'Large-scale crawl → Domain-politeness queues + Bloom filter + depth/trap limits.',
        'Partitioned KV → Consistent hash ring + quorum W+R>N + LSM/WAL + gossip.',
      ],
      takeaway: 'Most classic systems are just 3–4 core building blocks wired together cleanly.',
    },
  },
  {
    slug: 'case-studies-scale',
    name: 'Classic Case Studies II (Scale)',
    shortName: 'Case Studies II',
    order: 10,
    phase: 4,
    phaseLabel: 'Phase 4 · Real-World Designs',
    readTime: '15 min',
    summary:
      'News Feed (Hybrid Fan-out), Real-Time Chat (WhatsApp/Slack), Notification System, Search Autocomplete, and Video Streaming (ABR/CDN).',
    heroTagline: 'Solve celebrity skew, offline sync, multi-channel delivery, and global media scale.',
    prerequisites: ['Classic Case Studies I (Core)'],
    coreIdeas: [
      'News Feed uses hybrid fan-out: push to normal followers, pull dynamically for celebrities',
      'Chat keeps sticky WebSocket gateways + monotonic per-chat IDs + offline inbox sync',
      'Search Autocomplete caches top-K prefixes right inside each Trie node',
      'Video Streaming splits uploads into HLS/DASH chunks across bitrates served from CDN edges',
    ],
    overviewTable: {
      title: 'High-Scale Case Study Map',
      headers: ['System', 'Hardest Edge Case', 'Winning Trick'],
      rows: [
        ['News Feed', 'Celebrity with 50M followers', 'Hybrid Fan-out (Push normal + Pull VIP)'],
        ['Chat App', 'Ordering, presence & offline sync', 'WS Gateway + Snowflake IDs + Inbox table'],
        ['Notifications', 'Retries, spam & multi-channel', 'Priority queues + templates + opt-out check'],
        ['Autocomplete', 'Sub-50 ms typing latency', 'Precomputed Top-K Trie + debounced async build'],
        ['Video Streaming', 'Slow mobile Wi-Fi & huge files', 'Transcode DAG + HLS/DASH ABR chunks on CDN'],
      ],
    },
    subtopics: [
      {
        slug: 'news-feed',
        title: 'Social News Feed (Hybrid Fan-Out)',
        subtitle: 'Solving the Celebrity Problem',
        summary:
          'Precomputing feeds on write makes reads blazing fast — until a celebrity with 50M followers posts and triggers a 50M-write storm!',
        keyPoints: [
          'Fan-out on Write (Push): when a normal user posts, async workers push post_id into each follower’s Redis feed list → O(1) fast feed reads.',
          'Fan-out on Read (Pull): when reading a celebrity’s posts, merge their recent posts into the timeline live at read time.',
          'Hybrid model combines both: push for accounts under a follower threshold (e.g., 100K), pull for mega-accounts, and deduplicate on read.',
        ],
        pitfalls: [
          'Storing full post text + images inside every follower’s feed list blows up memory — push ONLY lightweight (post_id, timestamp) pointers!',
        ],
      },
      {
        slug: 'chat-and-notifications',
        title: 'Real-Time Chat & Notification System',
        subtitle: 'WebSocket Gateways, Ordering & Fan-Out Queues',
        summary:
          'Stateful WebSocket servers map online user_id → socket in Redis; offline messages persist in a wide-column store sorted by monotonic time ID.',
        keyPoints: [
          '1:1 chat: Sender → WS Gateway → Message Service saves to DB (Snowflake ID for ordering) → looks up recipient’s gateway in Redis → pushes live or queues push notification.',
          'Group chat: small groups (≤ 500) fan out to each member’s inbox; huge groups store one stream per group and clients pull from last_seen_id.',
          'Notifications: separate queues per channel (Push, SMS, Email) so a slow email provider never delays urgent OTP SMS messages; check user preferences & dedup IDs before sending.',
        ],
        pitfalls: [
          'Broadcasting "user is online" heartbeats on every keystroke overwhelms chat servers — throttle presence updates and lazy-fetch when opening a chat.',
        ],
      },
      {
        slug: 'autocomplete-and-video',
        title: 'Search Autocomplete & Video Streaming',
        subtitle: 'Top-K Prefix Trie & Adaptive Bitrate (ABR)',
        summary:
          'Keep live typing instant with precomputed top-K Trie caches; keep video smooth on any network by serving small multi-quality CDN chunks.',
        keyPoints: [
          'Autocomplete: debounce keystrokes (100–150 ms), cache top 5–10 queries inside each Trie node (updated periodically offline from analytics logs, not synchronously on every search).',
          'Video upload pipeline: upload directly to S3 → async workers transcode into 360p/720p/1080p/4K → chop into 2–6 sec HLS/DASH segments → distribute on CDN.',
          'Player continuously measures bandwidth and smoothly switches segment quality mid-video (Adaptive Bitrate) with zero re-buffering!',
        ],
        pitfalls: [
          'Updating Trie weights synchronously on every keystroke locks nodes and ruins p99 latency.',
        ],
      },
    ],
    interviewQuestions: [
      {
        question: 'In a chat app, how do you order messages when two users have skewed phone clocks?',
        shortAnswer: 'Never trust client timestamps for ordering — assign a server-side monotonic ID (like Snowflake or per-conversation sequence number).',
        deepNote: 'Sequence numbers also make gap detection during reconnect super simple.',
      },
      {
        question: 'Why does News Feed push only post IDs instead of full post JSON into follower timelines?',
        shortAnswer: 'It cuts memory dramatically and ensures edited/deleted posts reflect immediately when hydrated from the post cache.',
        deepNote: 'Read path fetches the top 20 IDs from Redis and batch-hydrates them in one MGET.',
      },
    ],
    quickRevision: {
      title: 'Scale-Up Finishing Touches',
      scenario: 'Final 2 minutes of any high-scale architecture design.',
      steps: [
        'Handle hot keys / celebrities explicitly (hybrid push/pull, cache sharding).',
        'Decouple slow work (transcoding, fan-out, emails) with separate priority queues.',
        'Serve large assets and video segments through CDN edges (HLS/DASH ABR).',
        'Call out monitoring (p99, error rate, queue lag), retries, and regional failover.',
      ],
      takeaway: 'Scale comes from pushing cheap work offline, caching hot reads, and isolating slow paths.',
    },
  },
];
