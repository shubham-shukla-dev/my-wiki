export interface WikiTrack {
  id: 'dsa' | 'system-design' | 'os' | 'dbms' | 'computer-networks';
  title: string;
  shortTitle: string;
  route: string;
  status: 'live' | 'upcoming';
  phaseCount: string;
  summary: string;
  highlights: string[];
  accentBadge: string;
}

export const WIKI_TRACKS: WikiTrack[] = [
  {
    id: 'dsa',
    title: 'DSA Atlas',
    shortTitle: 'DSA',
    route: 'dsa',
    status: 'live',
    phaseCount: '8 Phases · 17 Books',
    summary:
      'Complete beginner-to-advanced Data Structures & Algorithms in C++ with concept maps, step-by-step proofs, visual tracers, and GeeksforGeeks Practice links.',
    highlights: [
      'Complexity, Arrays, Strings, Sorting, Binary Search',
      'Hashing, Linked List, Stack, Queue, Recursion',
      'Trees, BST, Heap, Graphs, Greedy, DP, Trie/SegTree',
    ],
    accentBadge: 'Live · Complete',
  },
  {
    id: 'system-design',
    title: 'System Design',
    shortTitle: 'System Design',
    route: 'system-design',
    status: 'live',
    phaseCount: '4 Phases · 10 Books',
    summary:
      'Practical guide to designing scalable, reliable backend systems — estimation math, proxies, caching, sharding, queues, rate limiters, and 10 real-world architectures.',
    highlights: [
      'Scaling, latency math, DNS, HTTP/2/3, gRPC & WebSockets',
      'Load balancing, caching, SQL vs NoSQL, sharding & CAP',
      'Kafka, rate limiters, TinyURL, News Feed & Chat',
    ],
    accentBadge: 'Live · New',
  },
  {
    id: 'os',
    title: 'Operating Systems',
    shortTitle: 'OS',
    route: 'os',
    status: 'upcoming',
    phaseCount: 'Planned Track',
    summary:
      'Processes vs threads, CPU scheduling, deadlocks, mutexes & semaphores, virtual memory, paging, thrashing, and file systems.',
    highlights: [
      'Process states, context switching & scheduling',
      'Synchronization, locks, semaphores & deadlocks',
      'Paging, TLB, page replacement & disk I/O',
    ],
    accentBadge: 'Next Up',
  },
  {
    id: 'dbms',
    title: 'Database Management (DBMS)',
    shortTitle: 'DBMS',
    route: 'dbms',
    status: 'upcoming',
    phaseCount: 'Planned Track',
    summary:
      'ER modeling, normalization (1NF to BCNF), SQL queries, B+ tree indexing, ACID transactions, concurrency control, and recovery logs.',
    highlights: [
      'Keys, functional dependencies & normalization',
      'SQL joins, window functions & query execution',
      'Locks, MVCC, isolation levels & WAL recovery',
    ],
    accentBadge: 'Planned',
  },
  {
    id: 'computer-networks',
    title: 'Computer Networks',
    shortTitle: 'CN',
    route: 'computer-networks',
    status: 'upcoming',
    phaseCount: 'Planned Track',
    summary:
      'OSI & TCP/IP models, subnetting & CIDR, TCP handshake & congestion control, UDP, HTTP/HTTPS, TLS, DNS resolution, and routing.',
    highlights: [
      'Layered models, IP addressing & CIDR subnetting',
      'TCP reliability, flow & congestion control vs UDP',
      'DNS, HTTP, TLS handshake & reverse proxies',
    ],
    accentBadge: 'Planned',
  },
];
