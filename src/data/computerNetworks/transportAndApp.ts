import type { CnTopic } from './types';

export const cnTransportAndAppTopics: CnTopic[] = [
  {
    slug: 'tcp-internals',
    name: 'TCP Handshake, Reliability & UDP',
    shortName: 'TCP vs UDP',
    order: 5,
    phase: 3,
    phaseLabel: 'Phase 3 · Transport Layer',
    readTime: '11 min',
    summary:
      'TCP vs UDP trade-offs, 3-way handshake (SYN, SYN-ACK, ACK), sequence/ACK numbers, 4-way teardown, and TIME_WAIT.',
    heroTagline: 'TCP turns lossy packets into an ordered byte stream; UDP sends raw speed with zero ceremony.',
    prerequisites: ['Routing Algorithms & ICMP'],
    coreIdeas: [
      'TCP guarantees reliable, in-order delivery using sequence numbers, ACKs, checksums, and retransmits',
      'UDP skips handshakes and retransmits — ideal for DNS, live video/voice, games, and QUIC',
      '3-way handshake syncs initial sequence numbers both ways before sending data',
      'TIME_WAIT (2 × MSL) lets lingering old packets expire so they never corrupt a reused port',
    ],
    overviewTable: {
      title: 'TCP vs UDP',
      headers: ['Feature', 'TCP', 'UDP'],
      rows: [
        ['Connection', 'Connection-oriented (3-way)', 'Connectionless'],
        ['Reliability & Order', 'Guaranteed (retransmit + seq #)', 'Best-effort (may drop/reorder)'],
        ['Header size', '20–60 bytes', '8 bytes'],
        ['Common uses', 'HTTP/1.1, HTTP/2, SSH, DBs, email', 'DNS, VoIP, gaming, streaming, HTTP/3'],
      ],
    },
    subtopics: [
      {
        slug: 'handshake-and-teardown',
        title: '3-Way Handshake & 4-Way Teardown',
        subtitle: 'Opening & Closing Both Directions Safely',
        summary:
          'TCP opens full-duplex communication in 3 packets (SYN, SYN-ACK, ACK) and closes each direction independently with FIN + ACK.',
        keyPoints: [
          'Handshake: Client sends SYN(seq=x) → Server replies SYN-ACK(seq=y, ack=x+1) → Client sends ACK(ack=y+1). Both now know the other can send AND receive!',
          'SYN flood attacks send thousands of SYNs without final ACKs to fill server backlog queues — defended with SYN cookies.',
          'Teardown takes 4 packets because TCP is half-closable: side A sends FIN → B ACKs → B finishes sending its data → B sends FIN → A ACKs and waits in TIME_WAIT (2 × MSL).',
        ],
        pitfalls: [
          'Why is a 2-way handshake unsafe? Old delayed duplicate SYNs from a dead connection would silently trick the server into opening a phantom session!',
        ],
        flow: [
          { label: '1. SYN', actor: 'Client → Server', detail: 'Proposes client initial sequence number x.' },
          { label: '2. SYN-ACK', actor: 'Server → Client', detail: 'Confirms x+1 and proposes server seq y.' },
          { label: '3. ACK', actor: 'Client → Server', detail: 'Confirms y+1 — both directions ESTABLISHED.' },
          { label: '4. Data / FIN', actor: 'Full-Duplex', detail: 'Ordered byte stream; each side sends FIN independently to close.' },
        ],
      },
    ],
    interviewQuestions: [
      {
        question: 'Why does TCP need a 3-way handshake instead of a 2-way handshake?',
        shortAnswer: 'Both sides must confirm the other received their initial sequence number — protecting against delayed duplicate SYNs.',
        deepNote: 'Without the 3rd ACK, the server never knows whether its SYN-ACK actually arrived.',
      },
      {
        question: 'What is the purpose of TCP TIME_WAIT after closing a connection?',
        shortAnswer: 'To ensure the final ACK can be retransmitted if lost AND to let delayed old packets expire before reusing the same IP:port tuple.',
        deepNote: 'Lasts 2 × MSL (Maximum Segment Lifetime).',
      },
    ],
    quickRevision: {
      title: 'TCP & UDP Recap',
      scenario: 'Picking a transport protocol for any feature.',
      steps: [
        'Need exact intact bytes (web, DB, file, payments) → TCP.',
        'Need lowest latency & tolerate tiny drops (voice, DNS, games) → UDP.',
        '3-way handshake: SYN → SYN-ACK → ACK.',
        '4-way teardown closes each direction independently + TIME_WAIT.',
      ],
      takeaway: 'Reliability costs handshakes and retransmits; UDP trades safety for raw immediacy.',
    },
  },
  {
    slug: 'flow-and-congestion',
    name: 'Flow Control & Congestion Control',
    shortName: 'TCP Control',
    order: 6,
    phase: 3,
    phaseLabel: 'Phase 3 · Transport Layer',
    readTime: '10 min',
    summary:
      'Sliding window (Go-Back-N vs Selective Repeat), receiver rwnd vs network cwnd, Slow Start, Congestion Avoidance, and Fast Recovery.',
    heroTagline: 'Send fast enough to fill the pipe — without drowning the receiver or intermediate routers.',
    prerequisites: ['TCP Handshake, Reliability & UDP'],
    coreIdeas: [
      'Flow control (rwnd) protects a slow receiver; congestion control (cwnd) protects the network',
      'Effective send window = min(rwnd, cwnd)',
      'Slow Start doubles cwnd every RTT until hitting ssthresh; then linear AIMD (+1 per RTT)',
      '3 duplicate ACKs signal mild loss (halve cwnd); timeout signals severe loss (reset cwnd = 1)',
    ],
    overviewTable: {
      title: 'Go-Back-N vs Selective Repeat',
      headers: ['Aspect', 'Go-Back-N', 'Selective Repeat'],
      rows: [
        ['On lost packet k', 'Resends k, k+1, k+2, ...', 'Resends ONLY packet k'],
        ['Receiver buffer', 'Simple (drops out-of-order)', 'Buffers out-of-order packets'],
        ['Bandwidth efficiency', 'Lower on lossy links', 'Higher (minimal retransmit)'],
      ],
    },
    subtopics: [
      {
        slug: 'aimd-and-phases',
        title: 'Slow Start, Congestion Avoidance & Fast Retransmit',
        subtitle: 'TCP’s Sawtooth Bandwidth Curve (AIMD)',
        summary:
          'Because routers do not broadcast exact free bandwidth, TCP probes upward until a packet drops, then backs off smoothly.',
        keyPoints: [
          'Slow Start: cwnd doubles every RTT (1 → 2 → 4 → 8 ...) — exponential despite its name! — until cwnd >= ssthresh.',
          'Congestion Avoidance: additive increase (+1 MSS per RTT) probing gently for extra capacity.',
          '3 Duplicate ACKs (Fast Retransmit): resend missing packet immediately without waiting for timeout, set ssthresh = cwnd/2, cwnd = ssthresh (Fast Recovery).',
          'Full Timeout: severe congestion — set ssthresh = cwnd/2 and drop cwnd all the way back to 1!',
        ],
        pitfalls: [
          'Confusing Flow Control (end-to-end receiver buffer advertised as rwnd) with Congestion Control (network-wide router queues estimated by cwnd).',
        ],
      },
    ],
    interviewQuestions: [
      {
        question: 'What is the difference between TCP Flow Control and Congestion Control?',
        shortAnswer: 'Flow Control stops a fast sender from overflowing the receiver’s RAM (rwnd); Congestion Control stops senders from collapsing intermediate routers (cwnd).',
        deepNote: 'TCP never keeps more than min(rwnd, cwnd) unacknowledged bytes in flight.',
      },
      {
        question: 'Why does TCP react less aggressively to 3 duplicate ACKs than to a timeout?',
        shortAnswer: 'Duplicate ACKs prove later packets are still arriving (mild loss), whereas a timeout suggests the whole link may be stalled.',
        deepNote: 'That is why duplicate ACKs halve cwnd instead of resetting to 1.',
      },
    ],
    quickRevision: {
      title: 'TCP Window Cheat Sheet',
      scenario: 'Explaining how TCP scales speed safely.',
      steps: [
        'In-flight limit = min(rwnd, cwnd).',
        'Slow Start: doubles cwnd each RTT up to ssthresh.',
        'Congestion Avoidance: +1 MSS per RTT (Additive Increase).',
        '3 dup ACKs → halve; Timeout → reset cwnd = 1 (Multiplicative Decrease).',
      ],
      takeaway: 'AIMD lets millions of independent TCP flows share the internet fairly without central coordination.',
    },
  },
  {
    slug: 'dns-and-http',
    name: 'DNS, DHCP & HTTP/HTTPS',
    shortName: 'DNS & HTTP',
    order: 7,
    phase: 4,
    phaseLabel: 'Phase 4 · Application Layer & Security',
    readTime: '11 min',
    summary:
      'Recursive DNS lookup chain, record types (A, AAAA, CNAME, MX, TXT), DHCP DORA flow, HTTP status codes, cookies, and HTTP/1.1 → 2 → 3.',
    heroTagline: 'Turn human-friendly names into routed web pages with clean status semantics.',
    prerequisites: ['Flow Control & Congestion Control'],
    coreIdeas: [
      'DNS resolves names hierarchically (Root → TLD → Authoritative) with aggressive TTL caching',
      'DHCP hands out IP, subnet mask, gateway & DNS automatically via 4 steps (DORA)',
      'HTTP methods carry clear meaning: GET (safe), PUT/DELETE (idempotent), POST (create)',
    ],
    overviewTable: {
      title: 'Core DNS Record Types',
      headers: ['Record', 'Maps To', 'Example'],
      rows: [
        ['A', 'IPv4 address', 'example.com → 93.184.216.34'],
        ['AAAA', 'IPv6 address', 'example.com → 2606:2800:...'],
        ['CNAME', 'Alias to another domain', 'www.app.com → app.com'],
        ['MX', 'Mail server host', 'app.com → mail.provider.com'],
        ['TXT', 'Verification & email SPF/DKIM', 'Domain ownership strings'],
      ],
    },
    subtopics: [
      {
        slug: 'dns-and-dhcp',
        title: 'DNS Recursive Lookup & DHCP DORA',
        subtitle: 'From Booting a Laptop to Finding an IP',
        summary:
          'First DHCP gives your machine an IP on the LAN; then DNS walks cached layers to turn example.com into a reachable server IP.',
        keyPoints: [
          'DHCP DORA: Discover (broadcast) → Offer → Request → Acknowledge (grants IP lease + subnet mask + gateway + DNS server).',
          'DNS check order: Browser cache → OS cache → ISP Recursive Resolver → Root (.) → TLD (.com) → Authoritative nameserver.',
          'DNS typically uses UDP port 53 (fast 1-packet query), switching to TCP 53 for large responses or zone transfers.',
        ],
        pitfalls: [
          'Putting a CNAME record at a root/apex domain (example.com) breaks MX/NS lookup rules in strict DNS setups — use A/ALIAS records at the apex!',
        ],
        flow: [
          { label: '1. Local Cache', actor: 'Browser / OS', detail: 'Instant hit if hostname was resolved within TTL.' },
          { label: '2. Resolver → Root', actor: 'UDP 53', detail: 'Root directs resolver to the .com TLD servers.' },
          { label: '3. TLD → Auth', actor: 'UDP 53', detail: 'TLD directs resolver to the domain’s authoritative server.' },
          { label: '4. IP Returned', actor: 'Cached by TTL', detail: 'Answer saved at resolver + OS for fast repeat visits.' },
        ],
      },
      {
        slug: 'http-codes-versions',
        title: 'HTTP Status Codes & Methods',
        subtitle: '2xx Success · 3xx Redirect · 4xx Client · 5xx Server',
        summary:
          'Clean status codes tell browsers, proxies, and CDNs exactly whether to cache, retry, redirect, or alert an engineer.',
        keyPoints: [
          '200 OK · 201 Created · 204 No Content · 301 Permanent Redirect · 302 Temporary · 304 Not Modified.',
          '400 Bad Request · 401 Unauthorized (not logged in) · 403 Forbidden (no permission) · 404 Not Found · 429 Too Many Requests.',
          '500 Internal Server Error · 502 Bad Gateway · 503 Service Unavailable · 504 Gateway Timeout.',
          'HTTP/3 runs over QUIC (UDP) — eliminating TCP head-of-line blocking and speeding up connection setup.',
        ],
        pitfalls: [
          'Confusing 401 (unauthenticated: "who are you?") with 403 (unauthorized: "I know who you are, no access!").',
        ],
      },
    ],
    interviewQuestions: [
      {
        question: 'Difference between HTTP 401 and HTTP 403?',
        shortAnswer: '401 means missing or invalid login credentials; 403 means authenticated user lacks permission for that resource.',
        deepNote: '401 prompts re-login/token refresh; 403 stops access outright.',
      },
      {
        question: 'Why does DNS mostly use UDP instead of TCP?',
        shortAnswer: 'Most DNS lookups fit in one tiny request/response — avoiding TCP’s 3-way handshake cuts latency by a full round-trip.',
        deepNote: 'DNS switches to TCP port 53 automatically for oversized responses (> 512 bytes / EDNS0) or zone transfers.',
      },
    ],
    quickRevision: {
      title: 'DNS, DHCP & HTTP Recap',
      scenario: 'Quick application-layer checklist.',
      steps: [
        'DHCP DORA: Discover → Offer → Request → Ack.',
        'DNS: Cache → Resolver → Root → TLD → Authoritative (UDP 53).',
        '401 = login needed; 403 = forbidden; 429 = rate limited; 504 = upstream timeout.',
        'HTTP/3 uses QUIC/UDP to drop TCP head-of-line blocking.',
      ],
      takeaway: 'Every URL lookup leans on hierarchical caching before sending one byte of HTTP.',
    },
  },
  {
    slug: 'tls-and-url-journey',
    name: 'TLS, Security & Full URL Journey',
    shortName: 'TLS & URL Flow',
    order: 8,
    phase: 4,
    phaseLabel: 'Phase 4 · Application Layer & Security',
    readTime: '11 min',
    summary:
      'Symmetric vs asymmetric encryption, TLS 1.3 handshake, CA certificate chains, firewalls & VPNs, and the complete "what happens when you type a URL?" walkthrough.',
    heroTagline: 'Tie every layer together from pressing Enter to pixels painting on screen.',
    prerequisites: ['DNS, DHCP & HTTP/HTTPS'],
    coreIdeas: [
      'TLS uses slow asymmetric crypto ONCE to safely exchange keys, then fast symmetric crypto for all traffic',
      'Certificate Authorities (CAs) prove a server genuinely owns its domain name (stopping MITM attacks)',
      'TLS 1.3 completes setup in just 1 round-trip (1-RTT) and enables forward secrecy by default',
    ],
    overviewTable: {
      title: 'Symmetric vs Asymmetric Encryption',
      headers: ['Aspect', 'Symmetric (AES-GCM)', 'Asymmetric (RSA / ECDHE)'],
      rows: [
        ['Keys used', '1 shared secret key', 'Public key + Private key pair'],
        ['Speed', 'Extremely fast (bulk data)', 'Slow (tiny handshake payloads)'],
        ['TLS role', 'Encrypts all HTTP traffic', 'Verifies identity & agrees session key'],
      ],
    },
    subtopics: [
      {
        slug: 'tls-handshake',
        title: 'TLS 1.3 Handshake & Certificate Chains',
        subtitle: 'Confidentiality, Integrity & Authenticity',
        summary:
          'HTTPS runs HTTP inside TLS so no Wi-Fi snooper or ISP router can read passwords, modify HTML, or impersonate your bank.',
        keyPoints: [
          'Client sends ClientHello (supported ciphers + key share).',
          'Server sends ServerHello + key share + signed Certificate chain (verified against your OS’s trusted Root CAs).',
          'Both derive the identical shared symmetric session key via Diffie-Hellman (ECDHE) — so even if a server private key leaks years later, old recordings stay unreadable (Perfect Forward Secrecy!).',
        ],
        pitfalls: [
          'Disabling certificate verification in production code leaves HTTPS completely vulnerable to Man-in-the-Middle attacks.',
        ],
      },
      {
        slug: 'url-enter-walkthrough',
        title: 'What Happens When You Type a URL & Press Enter?',
        subtitle: 'Classic End-to-End Interview Walkthrough',
        summary:
          'Every single layer of Computer Networks collaborates in milliseconds between pressing Enter and seeing the page.',
        keyPoints: [
          '1. Browser parses URL scheme, host, port, path & checks local HTTP cache / HSTS.',
          '2. DNS resolves hostname to IP (browser → OS → ISP resolver → Root → TLD → Auth).',
          '3. OS checks routing table; ARP resolves default gateway MAC for the first hop.',
          '4. TCP 3-way handshake + TLS 1.3 handshake establish a fast encrypted channel (or 1 QUIC handshake in HTTP/3).',
          '5. Browser sends HTTP GET over LB/CDN → server returns HTML → browser parses DOM/CSS/JS, opens parallel asset requests, and paints pixels!',
        ],
        pitfalls: [
          'Forgetting TLS or browser rendering steps when answering this classic interview question leaves out key halves of the journey.',
        ],
        flow: [
          { label: '1. URL + DNS', actor: 'App Layer', detail: 'Parse URL, check cache, resolve domain to IP.' },
          { label: '2. ARP + Route', actor: 'L2 / L3', detail: 'Locate gateway MAC and route packets across hops.' },
          { label: '3. TCP + TLS', actor: 'L4 + Security', detail: '3-way handshake + certificate check + session key.' },
          { label: '4. HTTP → Render', actor: 'Browser', detail: 'Receive HTML/CSS/JS and paint the page.' },
        ],
      },
    ],
    interviewQuestions: [
      {
        question: 'Why does HTTPS use BOTH asymmetric and symmetric encryption?',
        shortAnswer: 'Asymmetric crypto securely exchanges a shared key without meeting first; symmetric crypto then encrypts bulk data orders of magnitude faster.',
        deepNote: 'Combining both gives security AND full throughput.',
      },
      {
        question: 'What is Perfect Forward Secrecy (PFS) in TLS?',
        shortAnswer: 'Each session generates a fresh temporary key pair (ECDHE), so stealing the server’s long-term private key later cannot decrypt past traffic.',
        deepNote: 'TLS 1.3 mandates PFS by removing static RSA key exchange.',
      },
    ],
    quickRevision: {
      title: 'Full URL Journey in 5 Beats',
      scenario: 'The classic end-to-end Computer Networks answer.',
      steps: [
        'Parse URL & check browser cache.',
        'DNS lookup turns hostname into IP.',
        'ARP gets gateway MAC; packets hop via IP routing.',
        'TCP 3-way handshake + TLS 1.3 session key.',
        'HTTP request → LB/CDN/server → HTML/CSS/JS parsed & painted.',
      ],
      takeaway: 'Every concept in this track connects into one smooth millisecond-fast journey.',
    },
  },
];
