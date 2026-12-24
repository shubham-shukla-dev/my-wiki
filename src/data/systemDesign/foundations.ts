import type { SdTopic } from './types';

export const foundationTopics: SdTopic[] = [
  {
    slug: 'fundamentals',
    name: 'System Design Fundamentals',
    shortName: 'Fundamentals',
    order: 1,
    phase: 1,
    phaseLabel: 'Phase 1 · Foundations',
    readTime: '12 min',
    summary:
      'Vertical vs horizontal scaling, latency vs throughput, SLIs/SLOs/SLAs, reliability, and back-of-the-envelope capacity math.',
    heroTagline: 'Always measure load, find the single bottleneck, and scale the right layer.',
    prerequisites: ['Basic HTTP & web request flow', 'Big-O growth intuition'],
    coreIdeas: [
      'Vertical scaling hits a hardware ceiling; horizontal scaling adds machines behind a balancer',
      'Latency is time for one request; throughput is requests handled per second',
      'Eliminate single points of failure (SPOF) before optimizing microseconds',
      'Rough capacity math turns vague guesses into clear database & cache choices',
    ],
    overviewTable: {
      title: 'Core Quality Attributes',
      headers: ['Attribute', 'Simple Meaning', 'Main Fix When Weak'],
      rows: [
        ['Scalability', 'Handles growing users & data smoothly', 'Horizontal nodes, sharding, caching'],
        ['Availability', 'Stays up when machines fail (99.9%+)', 'Redundancy, replicas, health checks'],
        ['Latency', 'How fast one request returns (p50/p99)', 'Indexes, caches, CDN, fewer hops'],
        ['Throughput', 'Requests served per second (RPS)', 'Parallelism, queues, read replicas'],
        ['Durability', 'Saved data never disappears on crash', 'Replication, WAL logs, backups'],
      ],
    },
    subtopics: [
      {
        slug: 'scaling-basics',
        title: 'Vertical vs Horizontal Scaling',
        subtitle: 'Scale Up (Bigger Box) vs Scale Out (More Boxes)',
        summary:
          'Start simple on one strong machine, then add stateless worker machines behind a load balancer when CPU, RAM, or single-point risk grows.',
        keyPoints: [
          'Vertical scaling (scale up) upgrades CPU/RAM/SSD on one machine — zero distributed bugs, but hard physical limit and single point of failure.',
          'Horizontal scaling (scale out) adds commodity servers — nearly unlimited capacity and failover, but needs stateless services and load balancing.',
          'Keep app servers stateless by moving user sessions into Redis or JWT tokens instead of server RAM.',
        ],
        pitfalls: [
          'Storing login sessions in local server memory breaks horizontal scaling unless you add sticky sessions or Redis.',
          'Jumping to microservices on day one adds network overhead with no real traffic yet.',
        ],
        table: {
          title: 'Scale Up vs Scale Out',
          headers: ['Factor', 'Vertical (Scale Up)', 'Horizontal (Scale Out)'],
          rows: [
            ['Max limit', 'Limited by largest single server', 'Scales smoothly with more nodes'],
            ['Failover', 'One crash takes everything down', 'Healthy nodes absorb traffic'],
            ['Data sync', 'None needed (shared RAM)', 'Needs external state / replication'],
            ['Cost curve', 'Gets expensive quickly at top end', 'Linear with standard machines'],
          ],
        },
      },
      {
        slug: 'latency-throughput',
        title: 'Latency, Throughput & Tail Percentiles',
        subtitle: 'Why Averages Hide Slow Users (p50, p95, p99)',
        summary:
          'One slow database query or garbage-collection pause can ruin 1% of requests while keeping the average response time looking fine.',
        keyPoints: [
          'Latency measures duration (ms) of one request; throughput measures count per second (RPS / QPS).',
          'Track p50 (median user), p95, and p99 (slowest 1% tail). On a page calling 10 services in parallel, almost every user hits at least one slow call.',
          'Memory reads (~100 ns) are vastly faster than SSD reads (~100 µs) and cross-continent network calls (~150 ms).',
        ],
        pitfalls: [
          'Reporting only average latency masks severe timeouts affecting paying or heavy users.',
          'Increasing queue size boosts throughput on paper while pushing latency sky-high.',
        ],
        flow: [
          { label: 'L1 / RAM', actor: 'Nanoseconds', detail: 'Hot data in CPU cache or RAM (~100 ns).' },
          { label: 'SSD Disk', actor: 'Microseconds', detail: 'Local NVMe random read (~100 µs).' },
          { label: 'Same DC Net', actor: 'Sub-millisecond', detail: 'Redis or DB query inside one region (~0.5–2 ms).' },
          { label: 'Cross-Region', actor: 'Tens to 150 ms', detail: 'User round-trip over the internet.' },
        ],
      },
      {
        slug: 'estimation-math',
        title: 'Back-of-the-Envelope Estimation',
        subtitle: 'Convert Daily Users Into QPS, Storage & Bandwidth',
        summary:
          'Five-line arithmetic tells you immediately whether one PostgreSQL box is plenty or whether you need caching, CDNs, or sharding.',
        keyPoints: [
          '1 day = 86,400 seconds ≈ 10⁵ seconds (great mental shortcut!).',
          '1 million requests/day ≈ 12 QPS average; peak traffic is typically 2× to 5× average.',
          'Always separate read QPS from write QPS — most consumer apps are 10:1 to 100:1 read-heavy.',
        ],
        pitfalls: [
          'Forgetting replication factor (3× copies) or media attachments when estimating disk growth.',
          'Spending 15 minutes doing exact arithmetic instead of clean rounded numbers.',
        ],
        mathTitle: 'Sample Estimate: 10M Daily Active Users Posting 1 Short Note',
        mathSteps: [
          'Seconds per day ≈ 10⁵ (exact: 86,400)',
          'Write QPS = 10M writes / 10⁵ s = 100 writes/sec avg  (peak ≈ 300–500/sec)',
          'Read QPS (assume 20 reads/user/day) = 200M / 10⁵ s = 2,000 reads/sec avg (peak ≈ 6,000/sec)',
          'Storage per day (1 KB note incl. metadata) = 10M × 1 KB = 10 GB/day',
          '5-year storage = 10 GB × 365 × 5 ≈ 18 TB (fits easily on sharded or managed DB!)',
        ],
        mathResult: 'Read-heavy (~20:1) → add Redis cache + read replicas first; no heavy write sharding yet!',
      },
      {
        slug: 'availability-sla',
        title: 'Availability, SLIs, SLOs & Fault Tolerance',
        subtitle: 'What Three, Four & Five Nines Actually Mean',
        summary:
          'Design every critical component with redundancy, health checks, and graceful degradation so partial failure never becomes a total outage.',
        keyPoints: [
          'SLI = measured metric (e.g., % of requests < 200 ms). SLO = internal target (e.g., 99.9%). SLA = customer contract with penalties.',
          'Serial dependency multiplies availability: two 99.9% services in sequence yield 99.9% × 99.9% = 99.8%.',
          'Parallel redundancy improves availability: two independent 99% replicas give 1 − (0.01 × 0.01) = 99.99%.',
        ],
        pitfalls: [
          'Promising 99.99% uptime while relying on a single primary database or single DNS provider.',
        ],
        table: {
          title: 'Downtime Budget per Availability Target',
          headers: ['Availability', 'Downtime / Year', 'Downtime / Month'],
          rows: [
            ['99% ("two nines")', '3.65 days', '7.3 hours'],
            ['99.9% ("three nines")', '8.76 hours', '43.8 minutes'],
            ['99.99% ("four nines")', '52.6 minutes', '4.4 minutes'],
            ['99.999% ("five nines")', '5.26 minutes', '26 seconds'],
          ],
        },
      },
    ],
    interviewQuestions: [
      {
        question: 'When should you scale vertically before horizontally?',
        shortAnswer: 'When traffic fits comfortably on one modern server and uptime requirements allow a managed standby.',
        deepNote: 'Vertical scaling avoids network splits, clock skew, and distributed transactions while keeping iteration fast.',
      },
      {
        question: 'Why does p99 latency matter more than average latency?',
        shortAnswer: 'A single slow dependency stalls many parallel fan-out requests and hits your most active users.',
        deepNote: 'If each microservice call has a 1% chance of stalling, a request fanning out to 20 calls sees a 1 − 0.99²⁰ ≈ 18% chance of being slow!',
      },
    ],
    quickRevision: {
      title: 'Step-by-Step System Design Checklist',
      scenario: 'Every new backend design question you open in an interview or project.',
      steps: [
        'Clarify functional requirements (what users do) and non-functional targets (scale, latency, consistency).',
        'Run 60-second math: QPS (read vs write), peak multiplier (3×), and 5-year storage.',
        'Sketch core flow: Client → CDN/DNS → Load Balancer → Stateless API → Cache/DB/Queue.',
        'Spot single points of failure and add replicas, retries, monitoring, and trade-off notes.',
      ],
      takeaway: 'Good design is choosing the simplest architecture that safely clears the real bottleneck.',
    },
  },
  {
    slug: 'networking-and-apis',
    name: 'Networking, APIs & Communication',
    shortName: 'Networking & APIs',
    order: 2,
    phase: 1,
    phaseLabel: 'Phase 1 · Foundations',
    readTime: '11 min',
    summary:
      'DNS resolution, HTTP/1.1 vs HTTP/2 vs HTTP/3, REST vs GraphQL vs gRPC, and real-time patterns (Polling, SSE, WebSockets).',
    heroTagline: 'Every distributed bug starts at a network boundary — pick the right protocol.',
    prerequisites: ['System Design Fundamentals'],
    coreIdeas: [
      'REST is universal for public APIs; gRPC shines for fast internal service-to-service calls',
      'HTTP/2 multiplexes streams on one TCP connection; HTTP/3 moves to QUIC/UDP to drop head-of-line blocking',
      'Use SSE for one-way live updates (feeds, AI streaming) and WebSockets for two-way chat/games',
    ],
    overviewTable: {
      title: 'Client–Server Real-Time Picker',
      headers: ['Pattern', 'Direction', 'Best Fit'],
      rows: [
        ['Short Polling', 'Client asks every X sec', 'Simple low-scale dashboards'],
        ['Long Polling', 'Server holds until new data', 'Legacy fallback when WS blocked'],
        ['Server-Sent Events (SSE)', 'Server → Client push', 'Live scores, notifications, LLM token streams'],
        ['WebSockets', 'Full-duplex both ways', 'Chat apps, collaborative docs, multiplayer'],
      ],
    },
    subtopics: [
      {
        slug: 'dns-http-evolution',
        title: 'DNS & HTTP Evolution (1.1 → 2 → 3)',
        subtitle: 'From Domain Name Lookup to Multiplexed Streams',
        summary:
          'DNS maps domain names to IPs with multi-layer caching (browser → OS → ISP → authoritative), then HTTP carries API payloads over TCP or QUIC.',
        keyPoints: [
          'DNS caching uses TTL: short TTL gives fast failover; long TTL reduces lookup latency and DNS server load.',
          'HTTP/1.1 suffers head-of-line blocking at the application layer, opening ~6 parallel connections per domain.',
          'HTTP/2 multiplexes many requests over a single TCP connection with header compression (HPACK), while HTTP/3 uses QUIC over UDP so one lost packet no longer stalls unrelated streams.',
        ],
        pitfalls: [
          'Setting DNS TTL to 24 hours makes switching to a backup region painfully slow during outages.',
        ],
        flow: [
          { label: '1. DNS Lookup', actor: 'Resolver', detail: 'Returns nearest healthy edge or LB IP (cached by TTL).' },
          { label: '2. Handshake', actor: 'TCP / TLS', detail: 'Secure channel established (QUIC combines transport + TLS in HTTP/3).' },
          { label: '3. Request', actor: 'HTTP / gRPC', detail: 'Headers + payload routed to backend service.' },
          { label: '4. Response', actor: 'Keep-Alive', detail: 'Connection stays warm to avoid repeating handshakes.' },
        ],
      },
      {
        slug: 'rest-graphql-grpc',
        title: 'REST vs GraphQL vs gRPC',
        subtitle: 'Choosing the Right API Contract',
        summary:
          'Pick REST for simple cacheable public APIs, GraphQL when diverse clients ask for wildly different fields, and gRPC for low-latency typed microservice calls.',
        keyPoints: [
          'REST uses HTTP verbs (GET, POST, PUT, DELETE), clean URLs, and native browser/CDN caching.',
          'GraphQL lets clients request exact nested fields in one round-trip — avoiding over-fetching and under-fetching.',
          'gRPC uses compact binary Protocol Buffers over HTTP/2 with strict schemas and built-in streaming.',
        ],
        pitfalls: [
          'Exposing raw GraphQL without query depth limits lets a single nested query overload your database.',
          'Using REST with giant verbose JSON payloads inside tight internal fan-out loops wastes CPU & bandwidth.',
        ],
        table: {
          title: 'API Style Comparison',
          headers: ['Style', 'Payload', 'Caching', 'Common Use'],
          rows: [
            ['REST', 'JSON (text)', 'Easy (HTTP/CDN)', 'Public & partner web APIs'],
            ['GraphQL', 'JSON (client-shaped)', 'Harder (POST)', 'Mobile BFFs & complex UIs'],
            ['gRPC', 'Protobuf (binary)', 'Custom', 'Internal microservices & streaming'],
          ],
        },
      },
      {
        slug: 'api-pagination-idempotency',
        title: 'Pagination, Timeouts & Idempotency Keys',
        subtitle: 'Safe APIs Under Retries & Huge Lists',
        summary:
          'Network timeouts never tell you if the server already saved the write — idempotency keys let clients retry payments and orders safely.',
        keyPoints: [
          'Cursor pagination (WHERE id > last_seen LIMIT 20) stays fast at deep pages; OFFSET pagination slows down scanning skipped rows and drifts on inserts.',
          'An idempotency key (client-generated UUID stored with the result) ensures repeating POST /pay twice charges the user exactly once.',
          'Set explicit connect/read timeouts on every outbound call so hung upstreams cannot freeze worker pools.',
        ],
        pitfalls: [
          'Using OFFSET 100000 LIMIT 20 forces the database to read and discard 100,000 rows on every page.',
        ],
      },
    ],
    interviewQuestions: [
      {
        question: 'When would you pick SSE over WebSockets?',
        shortAnswer: 'When data only needs to stream from server to client (feeds, alerts, live progress).',
        deepNote: 'SSE works over plain HTTP, reconnects automatically, and passes easily through standard load balancers and CDNs.',
      },
      {
        question: 'Why does cursor pagination beat offset pagination on big feeds?',
        shortAnswer: 'It jumps straight to the next key via an index in O(log n) without scanning skipped rows or duplicating items when new posts arrive.',
        deepNote: 'Use offset pagination only for tiny admin tables where jumping to "page 4" matters.',
      },
    ],
    quickRevision: {
      title: 'Protocol Picker in 30 Seconds',
      scenario: 'Connecting browser clients and internal backend services.',
      steps: [
        'Public CRUD API → REST + JSON + Cursor Pagination + Idempotency Keys on writes.',
        'Mobile UI needing flexible fields → GraphQL with depth/cost limits.',
        'Internal high-QPS services → gRPC with Protobuf over HTTP/2.',
        'Server-only push → SSE; bidirectional live app → WebSockets.',
      ],
      takeaway: 'Match protocol overhead to direction, caching needs, and caller trust.',
    },
  },
  {
    slug: 'load-balancing-and-cdn',
    name: 'Load Balancing, Proxies & CDN',
    shortName: 'LB, Proxies & CDN',
    order: 3,
    phase: 2,
    phaseLabel: 'Phase 2 · Core Building Blocks',
    readTime: '11 min',
    summary:
      'Forward vs reverse proxies, L4 vs L7 load balancers, consistent hashing rings, health checks, and edge CDNs.',
    heroTagline: 'Spread load evenly across healthy nodes and serve static bytes close to the user.',
    prerequisites: ['Networking, APIs & Communication'],
    coreIdeas: [
      'A reverse proxy sits in front of servers for TLS, compression, routing, and protection',
      'L4 balances fast TCP/UDP packets; L7 inspects HTTP paths, headers, and cookies',
      'Consistent hashing minimizes cache/shard remapping when servers join or crash',
      'CDNs push static assets and video segments to edge POPs tens of milliseconds away',
    ],
    overviewTable: {
      title: 'Edge & Traffic Layer Components',
      headers: ['Component', 'Where It Sits', 'Primary Job'],
      rows: [
        ['CDN', 'Global edge POPs near users', 'Cache images, JS/CSS, video & public GETs'],
        ['L4 Load Balancer', 'Transport layer (TCP/UDP)', 'Ultra-fast packet forwarding at huge scale'],
        ['L7 Load Balancer', 'Application layer (HTTP/gRPC)', 'Path routing (/api, /auth), TLS, rate limits'],
        ['API Gateway', 'Entry to microservices', 'Auth, throttling, aggregation, versioning'],
      ],
    },
    subtopics: [
      {
        slug: 'proxies-and-lb',
        title: 'Forward Proxy vs Reverse Proxy & L4 vs L7',
        subtitle: 'Protecting Clients vs Protecting Backend Pools',
        summary:
          'A forward proxy acts on behalf of clients (outbound privacy/filtering); a reverse proxy stands in front of servers to terminate TLS and balance requests.',
        keyPoints: [
          'L4 load balancers forward raw TCP streams using IP + port without parsing HTTP — ultra-low latency and high throughput.',
          'L7 load balancers parse HTTP headers, cookies, and URL paths so /video goes to media servers and /search goes to search nodes.',
          'Active health checks automatically pull crashed or frozen instances out of rotation.',
        ],
        pitfalls: [
          'Running a single un-replicated load balancer just moves the single point of failure one hop forward — always deploy LB pairs with active/passive failover or anycast.',
        ],
        table: {
          title: 'Routing Algorithms Compared',
          headers: ['Algorithm', 'How It Picks', 'Best When'],
          rows: [
            ['Round Robin', 'Cycles 1, 2, 3, 1, 2, 3', 'Equal servers, similar request cost'],
            ['Weighted RR', 'More traffic to bigger boxes', 'Mixed hardware capacities'],
            ['Least Connections', 'Picks node with fewest live reqs', 'Slow / uneven request times'],
            ['Consistent Hashing', 'Hashes key onto ring', 'Stateful caches & shard routing'],
          ],
        },
      },
      {
        slug: 'consistent-hashing',
        title: 'Consistent Hashing & Virtual Nodes',
        subtitle: 'Why hash(key) % N Breaks When Nodes Change',
        summary:
          'Plain modulo hashing remaps nearly every key when a single cache node joins or crashes. A consistent hash ring remaps only ~K/N keys.',
        keyPoints: [
          'Place both servers and keys onto a circular ring (0 .. 2³² − 1). Each key goes to the first server clockwise.',
          'When server B crashes, only keys owned by B shift to C — A and D keep all their cached keys!',
          'Add virtual nodes (e.g., 100–200 ring points per physical server) so keys spread evenly and avoid hot spots.',
        ],
        pitfalls: [
          'Using zero virtual nodes leaves some servers handling 3× more traffic than others due to random clustering.',
        ],
        mathTitle: 'Impact of Adding 1 Node to a 10-Node Cache Cluster',
        mathSteps: [
          'Modulo hashing (key % 10 → key % 11):  ~91% of all keys miss and slam the database!',
          'Consistent hashing ring:  only 1 / (N + 1) = 1 / 11 ≈ 9% of keys move!',
        ],
        mathResult: 'Consistent hashing cuts cache-miss storms by ~10× during scaling or crashes.',
      },
      {
        slug: 'cdn-edge-caching',
        title: 'CDN: Pull vs Push & Cache Invalidation',
        subtitle: 'Cutting Round-Trip Time With Global Edge Servers',
        summary:
          'Serve immutable assets (hashed JS/CSS, images, video chunks) directly from the nearest edge server with long TTLs.',
        keyPoints: [
          'Pull CDN fetches from origin on the first miss and caches it automatically — effortless for dynamic or large catalogs.',
          'Push CDN uploads content proactively to edges — ideal for small, high-traffic releases where first-user latency cannot spike.',
          'Version filenames (app.a83f.js) instead of manually purging CDN edges on every deploy.',
        ],
        pitfalls: [
          'Caching personalized responses (e.g., containing Authorization cookies) at a shared CDN leaks private user data!',
        ],
      },
    ],
    interviewQuestions: [
      {
        question: 'Why do real consistent hashing implementations use virtual nodes?',
        shortAnswer: 'To balance load evenly across servers and spread a dead server’s load over many survivors instead of just one neighbor.',
        deepNote: 'With 150 virtual nodes per machine, standard deviation of assigned keys typically drops below 10%.',
      },
      {
        question: 'What happens if an origin cache header is missing for a CDN asset?',
        shortAnswer: 'The CDN either bypasses caching (hitting origin every time) or applies a default TTL that may serve stale files too long.',
        deepNote: 'Always send explicit Cache-Control headers (e.g., public, max-age=31536000, immutable for hashed bundles).',
      },
    ],
    quickRevision: {
      title: 'Traffic Entry Flow',
      scenario: 'A user in Mumbai loads a page hosted in Virginia.',
      steps: [
        'Static assets (images, JS, video) hit the nearest CDN edge POP in ~15 ms.',
        'Dynamic API call goes via DNS to an L4/L7 Load Balancer.',
        'LB verifies health checks, terminates TLS, and forwards to a healthy stateless server.',
        'Stateful cache routing uses Consistent Hashing with virtual nodes to prevent thundering misses.',
      ],
      takeaway: 'Never let static bytes hit your app servers or let one crashed node remap your whole cache.',
    },
  },
];
