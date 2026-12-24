import type { CnTopic } from './types';

export const cnLayersAndIpTopics: CnTopic[] = [
  {
    slug: 'models-and-encapsulation',
    name: 'OSI & TCP/IP Models',
    shortName: 'OSI & TCP/IP',
    order: 1,
    phase: 1,
    phaseLabel: 'Phase 1 · Foundations & Layers',
    readTime: '9 min',
    summary:
      '7 OSI layers vs 4 TCP/IP layers, packet encapsulation/decapsulation, PDUs, and packet switching vs circuit switching.',
    heroTagline: 'Every layer solves one clean job and hands a wrapped packet to the layer below.',
    prerequisites: ['Basic web & client-server intuition'],
    coreIdeas: [
      'Layering lets Wi-Fi or fiber swap out without touching HTTP or your app code',
      'Encapsulation wraps headers going down: Data → Segment → Packet → Frame → Bits',
      'The internet uses packet switching for high sharing and resilience (unlike dedicated phone circuits)',
    ],
    overviewTable: {
      title: 'OSI (7 Layers) vs TCP/IP (4 Layers)',
      headers: ['OSI Layer', 'TCP/IP Layer', 'PDU Name', 'Examples'],
      rows: [
        ['7. Application / 6. Presentation / 5. Session', 'Application', 'Data / Message', 'HTTP, DNS, SMTP, TLS'],
        ['4. Transport', 'Transport', 'Segment / Datagram', 'TCP, UDP'],
        ['3. Network', 'Internet', 'Packet', 'IPv4, IPv6, ICMP, OSPF'],
        ['2. Data Link', 'Link / Network Access', 'Frame', 'Ethernet, Wi-Fi, ARP'],
        ['1. Physical', 'Link / Network Access', 'Bits', 'Fiber, copper, radio waves'],
      ],
    },
    subtopics: [
      {
        slug: 'encapsulation-flow',
        title: 'Encapsulation & Packet Switching',
        subtitle: 'How One Message Travels Layer by Layer',
        summary:
          'Each sender layer prepends its header; the receiver peels those headers off in reverse order to recover the original message.',
        keyPoints: [
          'Sender adds Transport ports (L4) → IP addresses (L3) → MAC addresses (L2) → electrical/light signals (L1).',
          'A switch inspects only L2 headers (MAC); a router inspects L3 headers (IP) and swaps L2 MAC headers hop-by-hop!',
          'Packet switching chops data into independent packets that share links dynamically and reroute around failed routers.',
        ],
        pitfalls: [
          'Confusing hop-by-hop MAC addresses (change at every router!) with end-to-end IP addresses (stay the same, except NAT).',
        ],
        flow: [
          { label: 'Application', actor: 'Data', detail: 'HTTP GET /index.html created by browser.' },
          { label: 'Transport (L4)', actor: 'Segment', detail: 'Adds source & destination port (e.g., 54321 → 443).' },
          { label: 'Network (L3)', actor: 'Packet', detail: 'Adds source & destination IP addresses.' },
          { label: 'Data Link (L2)', actor: 'Frame', detail: 'Adds next-hop MAC addresses + CRC trailer.' },
        ],
      },
    ],
    interviewQuestions: [
      {
        question: 'Why does the OSI model split layers instead of putting everything into one protocol?',
        shortAnswer: 'Modularity — you can upgrade Wi-Fi to fiber or HTTP/2 to HTTP/3 without rewriting unrelated layers.',
        deepNote: 'It also isolates troubleshooting cleanly ("link is up, IP reachable, port closed").',
      },
      {
        question: 'Do source/destination MAC addresses stay identical from laptop to remote web server?',
        shortAnswer: 'No — MAC addresses only cross the current local link and are rewritten by every router hop along the path.',
        deepNote: 'IP addresses remain end-to-end across hops (unless translated by NAT).',
      },
    ],
    quickRevision: {
      title: 'Layering Recap',
      scenario: 'Tracing a packet across your local router onto the internet.',
      steps: [
        'Encapsulation: Data → Segment (ports) → Packet (IPs) → Frame (MACs) → Bits.',
        'Switch reads L2 (MAC); Router reads L3 (IP).',
        'MACs change every hop; IPs stay end-to-end.',
      ],
      takeaway: 'Clean layers keep hardware, routing, reliability, and apps cleanly separated.',
    },
  },
  {
    slug: 'data-link-and-switching',
    name: 'Data Link, ARP & Switching',
    shortName: 'Data Link & ARP',
    order: 2,
    phase: 1,
    phaseLabel: 'Phase 1 · Foundations & Layers',
    readTime: '9 min',
    summary:
      'MAC addresses, Hubs vs Switches vs Routers, ARP request/reply caching, error detection (Parity, Checksum, CRC), and CSMA/CD vs CSMA/CA.',
    heroTagline: 'Move frames accurately across one local wire or Wi-Fi room without collisions.',
    prerequisites: ['OSI & TCP/IP Models'],
    coreIdeas: [
      'ARP translates a known local IP address into its 48-bit MAC address via broadcast',
      'Hubs broadcast blindly; switches learn MAC→port tables; routers connect separate networks',
      'Ethernet uses CSMA/CD (detect collision); Wi-Fi uses CSMA/CA (avoid collision)',
    ],
    overviewTable: {
      title: 'Network Devices Compared',
      headers: ['Device', 'Layer', 'Forwards Using', 'Key Behavior'],
      rows: [
        ['Hub', 'L1 (Physical)', 'Nothing (repeats bits)', 'Broadcasts everywhere; 1 collision domain'],
        ['Switch', 'L2 (Data Link)', 'MAC address table', 'Unicast to target port; isolates collisions'],
        ['Router', 'L3 (Network)', 'IP routing table', 'Connects different subnets; stops L2 broadcasts'],
      ],
    },
    subtopics: [
      {
        slug: 'arp-and-errors',
        title: 'ARP Resolution & Error Detection (CRC)',
        subtitle: 'Finding the Next-Hop MAC Address',
        summary:
          'Before sending an Ethernet frame to the default gateway, your OS broadcasts an ARP request asking "Who has IP 192.168.1.1?"',
        keyPoints: [
          'ARP Request is broadcast (FF:FF:FF:FF:FF:FF); ARP Reply is unicast straight back and cached temporarily in the ARP table.',
          'Checksum catches simple byte sums (IP/TCP/UDP); CRC (polynomial division) catches burst bit errors reliably in Ethernet frames.',
          'Parity bits detect only an odd number of flipped bits — CRC is far stronger for real noisy links.',
        ],
        pitfalls: [
          'Thinking ARP works across the internet — routers NEVER forward L2 broadcasts; for remote IPs, ARP finds only your default gateway router’s MAC!',
        ],
      },
      {
        slug: 'csma-cd-ca',
        title: 'CSMA/CD (Ethernet) vs CSMA/CA (Wi-Fi)',
        subtitle: 'Sharing One Medium Fairly',
        summary:
          'Wired links can listen while transmitting to detect collisions immediately; Wi-Fi radios cannot, so they reserve air time first.',
        keyPoints: [
          'CSMA/CD (legacy half-duplex Ethernet): sense channel → transmit → if collision detected, abort and wait random binary exponential backoff.',
          'CSMA/CA (Wi-Fi): wait random backoff + optional RTS/CTS reservation + require explicit ACK because a transmitter cannot hear collisions over its own radio.',
          'Modern full-duplex switched Ethernet has dedicated TX/RX lanes, so collisions do not occur at all.',
        ],
        pitfalls: [
          'Wi-Fi hidden-node problem: two laptops can both reach the router yet cannot hear each other — solved by RTS/CTS!',
        ],
      },
    ],
    interviewQuestions: [
      {
        question: 'When your laptop connects to a remote server IP, whose MAC address goes into the Ethernet frame?',
        shortAnswer: 'Your local default gateway (router) MAC address — never the remote server’s MAC.',
        deepNote: 'Your laptop checks the subnet mask, sees the destination is outside the LAN, and runs ARP for the gateway IP.',
      },
      {
        question: 'Why can Wi-Fi not use CSMA/CD like wired Ethernet?',
        shortAnswer: 'A wireless radio’s own strong outgoing signal drowns out incoming signals, so it cannot detect collisions while transmitting.',
        deepNote: 'So Wi-Fi uses collision avoidance (CSMA/CA) plus explicit link-layer ACKs.',
      },
    ],
    quickRevision: {
      title: 'Data Link Quick Check',
      scenario: 'Local LAN frame delivery & device roles.',
      steps: [
        'Hub = L1 repeater; Switch = L2 MAC table; Router = L3 subnet hop.',
        'ARP maps local IP → MAC (broadcast req, unicast reply, cached).',
        'CRC catches burst errors on Ethernet; Wi-Fi uses CSMA/CA + ACKs.',
      ],
      takeaway: 'Data Link handles one hop reliably; Network Layer connects hops globally.',
    },
  },
  {
    slug: 'ip-and-subnetting',
    name: 'IPv4, Subnetting & CIDR',
    shortName: 'IP & Subnetting',
    order: 3,
    phase: 2,
    phaseLabel: 'Phase 2 · Network Layer & IP',
    readTime: '11 min',
    summary:
      'IPv4 vs IPv6, CIDR notation (/24, /26), usable host math, private IP ranges, and NAT (Network Address Translation).',
    heroTagline: 'Split IP space cleanly using prefix bits so routers keep tiny forwarding tables.',
    prerequisites: ['Data Link, ARP & Switching'],
    coreIdeas: [
      'CIDR (/p) fixes p bits for the network and leaves (32 − p) bits for hosts',
      'Usable hosts in an IPv4 subnet = 2^(32 − p) − 2 (skip network & broadcast addresses)',
      'NAT lets thousands of private home/office devices share one public IPv4 address',
    ],
    overviewTable: {
      title: 'Common Private IPv4 Ranges (RFC 1918)',
      headers: ['CIDR Block', 'Address Range', 'Typical Use'],
      rows: [
        ['10.0.0.0/8', '10.0.0.0 – 10.255.255.255', 'Cloud VPCs & large companies'],
        ['172.16.0.0/12', '172.16.0.0 – 172.31.255.255', 'Docker networks & mid-size offices'],
        ['192.168.0.0/16', '192.168.0.0 – 192.168.255.255', 'Home Wi-Fi & small LANs'],
        ['127.0.0.0/8', '127.0.0.1 (localhost)', 'Loopback (stays inside your machine)'],
      ],
    },
    subtopics: [
      {
        slug: 'cidr-math',
        title: 'CIDR Prefix & Subnetting Math',
        subtitle: 'Instant Mental Calculation for Any /p Mask',
        summary:
          'Modern networks drop rigid Class A/B/C boundaries in favor of flexible CIDR prefixes (/p) that avoid wasting millions of IP addresses.',
        keyPoints: [
          'Host bits h = 32 − p. Block size = 2^h total addresses.',
          'First address = Network ID (all host bits 0); last address = Broadcast (all host bits 1).',
          'Usable host count = 2^h − 2.',
        ],
        pitfalls: [
          'Forgetting to subtract 2 for network + broadcast addresses (in cloud VPCs like AWS, 5 addresses are reserved per subnet!).',
        ],
        mathTitle: 'Quick Example: 192.168.1.0/26',
        mathSteps: [
          'Host bits h = 32 − 26 = 6 bits',
          'Total addresses = 2⁶ = 64  (block step = 64)',
          'Subnets: .0–.63, .64–.127, .128–.191, .192–.255',
          'First subnet: Network = .0, Usable = .1 .. .62 (62 hosts), Broadcast = .63',
        ],
        mathResult: 'Subnet mask = 255.255.255.192  |  62 usable hosts per /26!',
      },
      {
        slug: 'nat-and-ipv6',
        title: 'NAT & Why IPv6 Exists',
        subtitle: 'Extending 4.3 Billion IPv4 Addresses',
        summary:
          'IPv4 only holds ~4.3 billion addresses. NAT maps many internal IP:port pairs onto one public IP; IPv6 expands space to 128 bits.',
        keyPoints: [
          'Home router NAT rewrites private src (192.168.1.5:51234) → public src (203.0.113.9:40012) and tracks the mapping in a translation table.',
          'When reply packets return to port 40012, NAT maps them straight back to 192.168.1.5:51234.',
          'IPv6 uses 128-bit hexadecimal addresses (2¹²⁸ — virtually unlimited) with simpler headers and built-in neighbor discovery (replacing ARP).',
        ],
        pitfalls: [
          'Because NAT maps outbound ports dynamically, outsiders cannot initiate a connection inward unless you configure port forwarding or a relay.',
        ],
      },
    ],
    interviewQuestions: [
      {
        question: 'How many usable hosts fit inside a /28 IPv4 subnet?',
        shortAnswer: '2^(32 − 28) − 2 = 2⁴ − 2 = 14 usable hosts.',
        deepNote: 'Total block size is 16: 1 network address + 14 hosts + 1 broadcast address.',
      },
      {
        question: 'How does NAT distinguish two laptops inside the same Wi-Fi visiting the same website?',
        shortAnswer: 'PAT (Port Address Translation) assigns each outbound connection a unique temporary source port on the public IP.',
        deepNote: 'The router tracks (internal IP:port) ↔ (external port) in its state table.',
      },
    ],
    quickRevision: {
      title: 'Subnetting Shortcuts',
      scenario: 'Fast CIDR mental math.',
      steps: [
        '/24 → 254 hosts  |  /25 → 126  |  /26 → 62  |  /27 → 30  |  /28 → 14.',
        'Network ID = all host bits 0; Broadcast = all host bits 1.',
        'NAT shares 1 public IPv4 via unique ephemeral ports.',
      ],
      takeaway: 'Every +1 on the CIDR prefix cuts subnet size exactly in half.',
    },
  },
  {
    slug: 'routing-and-icmp',
    name: 'Routing Algorithms & ICMP',
    shortName: 'Routing & ICMP',
    order: 4,
    phase: 2,
    phaseLabel: 'Phase 2 · Network Layer & IP',
    readTime: '9 min',
    summary:
      'Distance Vector (Bellman-Ford / RIP) vs Link State (Dijkstra / OSPF), BGP between autonomous systems, longest-prefix match, and ICMP (ping/traceroute).',
    heroTagline: 'Find the best path across millions of routers using the exact graph algorithms from DSA.',
    prerequisites: ['IPv4, Subnetting & CIDR'],
    coreIdeas: [
      'Routers forward packets using Longest Prefix Match (most specific CIDR rule wins)',
      'RIP (Distance Vector) uses Bellman-Ford; OSPF (Link State) floods topology and runs Dijkstra',
      'BGP connects separate organizations (ISPs / Autonomous Systems) using policy-based paths',
      'TTL drops by 1 at every router hop — preventing infinite routing loops',
    ],
    overviewTable: {
      title: 'Routing Protocols Compared',
      headers: ['Protocol', 'Type', 'Algorithm', 'Scope'],
      rows: [
        ['RIP', 'Distance Vector', 'Bellman-Ford (hop count, max 15)', 'Small internal LANs'],
        ['OSPF', 'Link State', 'Dijkstra (bandwidth cost)', 'Large enterprise / intra-AS'],
        ['BGP', 'Path Vector', 'Policy / AS-path', 'Global internet between ISPs'],
      ],
    },
    subtopics: [
      {
        slug: 'dv-vs-ls',
        title: 'Distance Vector vs Link State & BGP',
        subtitle: 'Sharing Summaries With Neighbors vs Flooding the Full Map',
        summary:
          'Distance Vector routers only tell direct neighbors what they know; Link State routers share link costs with everyone so each computes shortest paths independently.',
        keyPoints: [
          'Distance Vector suffers slow convergence ("count to infinity") when links fail — mitigated by split horizon and poisoned reverse.',
          'Link State (OSPF) converges quickly and avoids loops because every router runs Dijkstra over the same complete map.',
          'BGP sits at the internet core choosing routes based on business agreements, peering, and AS-path length.',
        ],
        pitfalls: [
          'If a routing table has both 10.0.0.0/8 and 10.0.5.0/24, a packet to 10.0.5.9 ALWAYS takes /24 (Longest Prefix Match)!',
        ],
      },
      {
        slug: 'icmp-ping-traceroute',
        title: 'ICMP, TTL, Ping & Traceroute',
        subtitle: 'How Tools Discover Dead Hops',
        summary:
          'ICMP reports errors and diagnostic echo replies — powering both ping (reachability + RTT) and traceroute (every router hop).',
        keyPoints: [
          'ping sends ICMP Echo Request and times the Echo Reply (measuring round-trip time & packet loss).',
          'traceroute sends probes with TTL = 1, 2, 3, ... Each router decrements TTL to 0 and replies "Time Exceeded" — revealing its IP hop by hop!',
        ],
        pitfalls: [
          'A server blocking ICMP ping may still serve HTTPS normally — never assume ping failure alone means the web port is down!',
        ],
      },
    ],
    interviewQuestions: [
      {
        question: 'How does traceroute discover every router between you and a destination?',
        shortAnswer: 'It sends packets starting at TTL = 1, then 2, 3, ... Each router that drops a packet at TTL = 0 sends back an ICMP Time Exceeded message.',
        deepNote: 'Repeating probes stops once the final destination replies.',
      },
      {
        question: 'Which routing table rule wins when multiple CIDR entries match a packet’s destination IP?',
        shortAnswer: 'Longest Prefix Match — the entry with the largest /prefix mask (most specific match).',
        deepNote: 'Default route 0.0.0.0/0 is only picked when nothing more specific matches.',
      },
    ],
    quickRevision: {
      title: 'Routing Recap',
      scenario: 'Connecting DSA graph algorithms to the real internet.',
      steps: [
        'Longest Prefix Match picks the most specific subnet.',
        'RIP = Bellman-Ford (neighbors); OSPF = Dijkstra (full map); BGP = ISP policy.',
        'TTL prevents infinite loops and powers traceroute.',
      ],
      takeaway: 'Every packet jumps hop-by-hop toward the most specific matching route until TTL hits 0 or it arrives.',
    },
  },
];
