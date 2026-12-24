import type { OsTopic } from './types';

export const osDeadlocksMemoryDiskTopics: OsTopic[] = [
  {
    slug: 'deadlocks',
    name: 'Deadlocks & Banker’s Algorithm',
    shortName: 'Deadlocks',
    order: 5,
    phase: 2,
    phaseLabel: 'Phase 2 · CPU & Concurrency',
    readTime: '9 min',
    summary:
      'The 4 Coffman conditions, Resource Allocation Graphs (RAG), prevention, Banker’s avoidance check, detection, and recovery.',
    heroTagline: 'Break just ONE of the four Coffman conditions and deadlock becomes impossible.',
    prerequisites: ['Process Synchronization'],
    coreIdeas: [
      'Deadlock needs all 4: Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait',
      'Most practical fix: break Circular Wait via strict global lock ordering',
      'Banker’s Algorithm refuses allocations that could lead to an unsafe state',
      'A cycle in a single-instance RAG guarantees deadlock; multi-instance needs matrix check',
    ],
    overviewTable: {
      title: 'Four Ways to Handle Deadlocks',
      headers: ['Strategy', 'Idea', 'Real-World Use'],
      rows: [
        ['Prevention', 'Break 1 of 4 Coffman rules', 'Global lock ordering (most common!)'],
        ['Avoidance', 'Check safe state before granting', 'Banker’s Algorithm (theoretical / rare)'],
        ['Detection & Recovery', 'Find cycles, abort/rollback victim', 'Databases (deadlock detector)'],
        ['Ostrich Algorithm', 'Ignore rare deadlocks; reboot', 'General desktop OSes (Linux/Windows)'],
      ],
    },
    subtopics: [
      {
        slug: 'coffman-conditions',
        title: 'The 4 Necessary Coffman Conditions',
        subtitle: 'All Four Must Hold Simultaneously',
        summary:
          'Deadlock happens when Thread A holds Lock 1 waiting for Lock 2 while Thread B holds Lock 2 waiting for Lock 1.',
        keyPoints: [
          '1. Mutual Exclusion: at least one resource is non-shareable.',
          '2. Hold and Wait: a process holds one resource while waiting for another.',
          '3. No Preemption: resources cannot be forcibly taken away mid-use.',
          '4. Circular Wait: closed chain P0 → P1 → ... → P0 each waiting on the next.',
        ],
        pitfalls: [
          'Thinking a cycle in a multi-instance Resource Allocation Graph always proves deadlock — if another copy of a resource can finish and release, the system is safe!',
        ],
      },
      {
        slug: 'bankers-algorithm',
        title: 'Banker’s Safety Algorithm',
        subtitle: 'Need = Max − Allocation',
        summary:
          'Before handing out resources, simulate whether some finish order still allows every process to complete using Available + released resources.',
        keyPoints: [
          'Calculate Need[i] = Max[i] − Allocation[i] for every process.',
          'Repeatedly find an unfinished process where Need[i] <= Available; pretend it finishes and add Allocation[i] back into Available.',
          'If ALL processes can finish, the state is SAFE (no deadlock possible along that sequence).',
        ],
        pitfalls: [
          'Confusing unsafe with deadlocked: unsafe only means deadlock MIGHT happen if processes claim their full max later.',
        ],
        mathTitle: 'Quick Safe-Sequence Check (1 Resource Type, Available = 3)',
        mathSteps: [
          'P0: Alloc = 1, Max = 4 → Need = 3  |  P1: Alloc = 2, Max = 6 → Need = 4',
          'Step 1: P0 Need (3) <= Available (3) → run P0! New Available = 3 + 1 = 4',
          'Step 2: P1 Need (4) <= Available (4) → run P1! New Available = 4 + 2 = 6',
        ],
        mathResult: 'Safe sequence <P0, P1> exists → request is SAFE to grant!',
      },
    ],
    interviewQuestions: [
      {
        question: 'Which Coffman condition is easiest and cleanest to break in production code?',
        shortAnswer: 'Circular Wait — assign every lock a fixed ID and always acquire locks in ascending order.',
        deepNote: 'Two threads needing locks A and B both lock min(A, B) first, making cycles mathematically impossible.',
      },
      {
        question: 'Does a cycle in a Resource Allocation Graph always mean deadlock?',
        shortAnswer: 'Only when every resource type has a single instance. With multiple instances, a cycle is necessary but not sufficient.',
        deepNote: 'Run the full safety/detection matrix when resource counts exceed 1.',
      },
    ],
    quickRevision: {
      title: 'Deadlock Cheat Sheet',
      scenario: 'Preventing or diagnosing frozen multi-threaded code.',
      steps: [
        'Check 4 rules: Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait.',
        'Fix in code with global lock ordering or try_lock() with backoff.',
        'Banker’s rule: Need = Max − Alloc; find a full finish sequence.',
        'Single-instance RAG cycle = deadlock; multi-instance = check matrix.',
      ],
      takeaway: 'Consistent lock ordering stops 99% of real-world deadlocks before they happen.',
    },
  },
  {
    slug: 'memory-and-paging',
    name: 'Memory Management, Paging & TLB',
    shortName: 'Memory & Paging',
    order: 6,
    phase: 3,
    phaseLabel: 'Phase 3 · Memory Management',
    readTime: '12 min',
    summary:
      'Logical vs physical addresses, fragmentation, First/Best/Worst fit, paging, page tables, TLB Effective Access Time (EAT), and segmentation.',
    heroTagline: 'Split memory into fixed pages so processes never need one giant contiguous block.',
    prerequisites: ['Processes, Threads & IPC'],
    coreIdeas: [
      'MMU translates virtual addresses to physical frames transparently for every process',
      'Paging eliminates external fragmentation (only tiny internal waste on the last page)',
      'TLB caches recent page translations in hardware so memory stays fast',
      'Multi-level page tables avoid allocating huge empty tables for sparse address spaces',
    ],
    overviewTable: {
      title: 'Paging vs Segmentation',
      headers: ['Aspect', 'Paging', 'Segmentation'],
      rows: [
        ['Block size', 'Fixed-size pages (e.g., 4 KB)', 'Variable-size logical segments'],
        ['Fragmentation', 'Small internal (avg ½ page)', 'External fragmentation'],
        ['Programmer view', 'Invisible / automatic', 'Matches code, stack, heap'],
        ['Address split', '[Page # | Offset]', '[Segment # | Offset]'],
      ],
    },
    subtopics: [
      {
        slug: 'fragmentation-and-fit',
        title: 'Contiguous Allocation & Fragmentation',
        subtitle: 'Internal vs External Waste',
        summary:
          'Variable-sized blocks scatter unusable holes across RAM (external fragmentation); fixed-size blocks waste only the leftover tail of the final block (internal fragmentation).',
        keyPoints: [
          'First Fit grabs the first hole big enough (fast). Best Fit picks the tightest hole (leaves tiny slivers). Worst Fit picks the largest hole.',
          'External fragmentation: total free RAM is enough, yet no single contiguous gap fits the request.',
          'Internal fragmentation: allocated a 4 KB page for a 100-byte need — 3,996 bytes sit unused inside.',
        ],
        pitfalls: [
          'Mixing up compaction (expensive copying to eliminate external holes) with paging (no copying needed!).',
        ],
      },
      {
        slug: 'paging-and-tlb',
        title: 'Paging, Multi-Level Tables & TLB Math',
        subtitle: 'Making Address Translation Sub-Nanosecond',
        summary:
          'Without a TLB, every memory read takes 2 RAM accesses (page table + actual data). A 99% TLB hit rate drops overhead nearly to 1 access!',
        keyPoints: [
          'Page table maps Virtual Page Number (VPN) → Physical Frame Number (PFN). Offset stays identical.',
          'On a TLB hit, translation happens inside CPU hardware immediately; on a TLB miss, the OS/hardware walks the page table and fills the TLB.',
          'Multi-level paging (e.g., 4-level on x86-64) allocates inner page-table pages ONLY for memory regions the process actually uses.',
        ],
        pitfalls: [
          'Forgetting the extra RAM access for the page table on a TLB miss when computing Effective Access Time!',
        ],
        mathTitle: 'TLB Effective Access Time (EAT) Formula',
        mathSteps: [
          'Given: TLB lookup t = 10 ns, RAM access m = 100 ns, hit ratio h = 0.90',
          'Hit cost  = t + m         = 10 + 100 = 110 ns',
          'Miss cost = t + 2·m       = 10 + 200 = 210 ns  (page table + data)',
          'EAT = h(t + m) + (1 − h)(t + 2m) = 0.9(110) + 0.1(210) = 99 + 21',
        ],
        mathResult: 'EAT = 120 ns  (vs 200 ns with no TLB!)',
      },
    ],
    interviewQuestions: [
      {
        question: 'Why does paging eliminate external fragmentation?',
        shortAnswer: 'Because any free physical frame can back any virtual page — memory no longer needs to be contiguous.',
        deepNote: 'It trades external holes for at most one half-empty last page per region (internal fragmentation).',
      },
      {
        question: 'What problem do multi-level page tables solve?',
        shortAnswer: 'A flat page table for a 64-bit address space would be terabytes per process; multi-level tables skip unmapped gaps.',
        deepNote: 'Trade-off: a TLB miss must walk multiple levels (mitigated by high TLB hit rates).',
      },
    ],
    quickRevision: {
      title: 'Paging & TLB Numbers',
      scenario: 'Fast recall for address-translation math.',
      steps: [
        'Offset bits = log₂(page size). Remaining upper bits = page number.',
        'Paging has small internal fragmentation; segmentation has external fragmentation.',
        'EAT = h(t + m) + (1 − h)(t + (L + 1)m) for L-level page table.',
        'Context switches between processes flush/tag TLB entries (ASID avoids full flush).',
      ],
      takeaway: 'Fixed pages + hardware TLB make virtual memory both isolated and fast.',
    },
  },
  {
    slug: 'virtual-memory',
    name: 'Virtual Memory & Page Replacement',
    shortName: 'Virtual Memory',
    order: 7,
    phase: 3,
    phaseLabel: 'Phase 3 · Memory Management',
    readTime: '11 min',
    summary:
      'Demand paging, page fault handling, FIFO (Belady’s Anomaly), LRU, Optimal, Clock (Second Chance), thrashing & working set.',
    heroTagline: 'Run programs bigger than physical RAM by loading only the pages actively touched right now.',
    prerequisites: ['Memory Management, Paging & TLB'],
    coreIdeas: [
      'Demand paging loads a page from disk only when an instruction actually accesses it',
      'FIFO can suffer Belady’s Anomaly — more RAM frames producing MORE page faults!',
      'LRU / Clock approximate Optimal replacement using recent access history',
      'Thrashing happens when processes spend more time swapping pages than running CPU code',
    ],
    overviewTable: {
      title: 'Page Replacement Policies',
      headers: ['Policy', 'Evicts', 'Belady Anomaly?'],
      rows: [
        ['Optimal (OPT)', 'Page unused longest in the future', 'No (theoretical benchmark)'],
        ['LRU', 'Page unused longest in the past', 'No (stack algorithm)'],
        ['FIFO', 'Oldest loaded page', 'Yes!'],
        ['Clock (2nd Chance)', 'First page with ref bit = 0', 'No in practice; cheap OS default'],
      ],
    },
    subtopics: [
      {
        slug: 'page-fault-flow',
        title: 'Demand Paging & Page Fault Handling',
        subtitle: 'What Happens When valid bit == 0',
        summary:
          'When a program touches a page not yet in RAM, the CPU traps into the OS, loads it from disk, updates the page table, and restarts the exact instruction.',
        keyPoints: [
          'If address is invalid (outside process space) → Segmentation Fault (SIGSEGV).',
          'If valid but on disk → Page Fault: pick a free frame (or evict a victim; write back if dirty bit = 1), read page from disk, mark valid = 1, retry instruction.',
          'Because disk access takes milliseconds, keeping page fault rate tiny (< 0.001%) is critical for smooth speed.',
        ],
        pitfalls: [
          'Writing clean unmodified victim pages back to disk wastes I/O — only flush pages whose dirty bit == 1!',
        ],
        flow: [
          { label: '1. CPU Lookup', actor: 'MMU', detail: 'Sees valid bit = 0 → triggers Page Fault trap.' },
          { label: '2. Victim Pick', actor: 'OS Kernel', detail: 'Finds free frame or evicts victim (flushes if dirty = 1).' },
          { label: '3. Disk Read', actor: 'Storage', detail: 'Loads missing 4 KB page into the frame (process blocks).' },
          { label: '4. Retry', actor: 'CPU', detail: 'Marks valid = 1 in page table and restarts the instruction.' },
        ],
      },
      {
        slug: 'belady-and-thrashing',
        title: 'Belady’s Anomaly, Clock & Thrashing',
        subtitle: 'When Adding More RAM or Processes Backfires',
        summary:
          'FIFO breaks monotonicity on certain access strings; over-committing RAM triggers thrashing where CPU utilization collapses.',
        keyPoints: [
          'Belady’s Anomaly: under FIFO, reference string 1,2,3,4,1,2,5,1,2,3,4,5 gives 9 faults with 3 frames — and 10 faults with 4 frames!',
          'Clock (Second Chance) arranges frames in a circle with 1 reference bit: if bit = 1, clear to 0 and skip; if bit = 0, evict!',
          'Thrashing: too many active processes fight over too few frames. Fix by suspending some processes (reducing degree of multiprogramming) so each active process keeps its Working Set in RAM.',
        ],
        pitfalls: [
          'Misreading low CPU utilization during thrashing and launching MORE work — making the swap storm even worse!',
        ],
      },
    ],
    interviewQuestions: [
      {
        question: 'Why do real OSes use Clock (Second Chance) instead of exact LRU?',
        shortAnswer: 'Updating a linked list or timestamp on every single memory access is too expensive in hardware; Clock needs just 1 ref bit.',
        deepNote: 'It captures almost all of LRU’s locality benefit at near-zero overhead.',
      },
      {
        question: 'What is thrashing and how do you stop it?',
        shortAnswer: 'Continuous page swapping when active working sets exceed physical RAM — fix by pausing/killing excess processes or adding RAM.',
        deepNote: 'Also track Working Set size per process before admitting new runnable jobs.',
      },
    ],
    quickRevision: {
      title: 'Virtual Memory Takeaways',
      scenario: 'Explaining page faults and eviction choices.',
      steps: [
        'Valid = 0 triggers Page Fault → load from disk (flush victim first only if dirty = 1).',
        'OPT is impossible (needs future); LRU is great; Clock is cheap real-world LRU.',
        'FIFO suffers Belady’s Anomaly; LRU & OPT never do.',
        'Thrashing = working set > RAM → lower active process count.',
      ],
      takeaway: 'Virtual memory succeeds because of locality of reference: programs reuse a small hot set.',
    },
  },
  {
    slug: 'file-systems-and-disk',
    name: 'File Systems, RAID & Disk Scheduling',
    shortName: 'File Systems & Disk',
    order: 8,
    phase: 4,
    phaseLabel: 'Phase 4 · Storage & I/O',
    readTime: '10 min',
    summary:
      'Inodes & allocation methods, journaling, hard vs soft links, RAID 0/1/5/10, and disk arm scheduling (FCFS, SSTF, SCAN, C-SCAN).',
    heroTagline: 'Organize persistent bytes safely across crashes, failures, and slow seek times.',
    prerequisites: ['OS Fundamentals & Architecture'],
    coreIdeas: [
      'Unix inodes store metadata + block pointers (direct, indirect) separate from filenames',
      'Hard links share the same inode; symbolic links store a path string (can break!)',
      'Journaling logs metadata changes before applying so crashes replay cleanly in seconds',
      'RAID trades extra disks for speed (0), mirroring (1/10), or single-parity fault tolerance (5)',
    ],
    overviewTable: {
      title: 'RAID Levels at a Glance',
      headers: ['Level', 'How It Works', 'Min Disks', 'Fault Tolerance'],
      rows: [
        ['RAID 0', 'Striping (speed only)', '2', '0 disks (one failure loses all!)'],
        ['RAID 1', 'Mirroring (exact copy)', '2', '1 disk (50% usable space)'],
        ['RAID 5', 'Striping + distributed parity', '3', '1 disk (n−1 usable space)'],
        ['RAID 10', 'Mirrored pairs, striped', '4', '1 per mirror pair (fast + safe)'],
      ],
    },
    subtopics: [
      {
        slug: 'inodes-and-links',
        title: 'File Allocation, Inodes & Links',
        subtitle: 'Contiguous vs Linked vs Indexed',
        summary:
          'Unix-like file systems map filename → inode number inside directory entries, letting files grow flexibly without external fragmentation.',
        keyPoints: [
          'Contiguous allocation gives fast sequential reads but fragments badly when files grow.',
          'Linked allocation avoids external holes but makes random seek O(n).',
          'Indexed (Inode): direct pointers handle tiny files in 1 hop; single/double/triple indirect pointers scale to massive multi-GB files.',
          'Deleting a filename drops the link count; data blocks are freed only when link count AND open file handles hit 0.',
        ],
        pitfalls: [
          'Hard links cannot cross different file systems (partitions) and normally cannot link directories — use soft/symbolic links instead.',
        ],
      },
      {
        slug: 'disk-scheduling',
        title: 'HDD Disk Scheduling & Journaling',
        subtitle: 'Cutting Seek Movement & Surviving Power Loss',
        summary:
          'On spinning HDDs, mechanical seek time dominates I/O cost — elevator sweeps (SCAN/LOOK) serve nearby tracks together.',
        keyPoints: [
          'SSTF (Shortest Seek Time First) cuts head travel but can starve far-edge tracks.',
          'SCAN (Elevator) sweeps one end to the other serving requests in order; C-SCAN jumps back to start for more uniform wait times.',
          'LOOK / C-LOOK stop at the last actual request instead of wasting travel to the physical edge of the platter.',
          'Journaling (ext4, NTFS): write intent to a journal first so fsck recovery after power loss takes seconds instead of scanning the entire disk.',
        ],
        pitfalls: [
          'Applying HDD seek algorithms blindly to SSDs — NVMe SSDs have no moving arm, so random reads are fast and parallelism wins!',
        ],
      },
    ],
    interviewQuestions: [
      {
        question: 'If you delete a file with rm while a process still holds it open, when is disk space freed?',
        shortAnswer: 'Only after the process closes its file descriptor AND the inode’s hard-link count reaches zero.',
        deepNote: 'This classic Linux gotcha explains why df shows 100% full even after deleting a huge running log file!',
      },
      {
        question: 'Why is RAID 10 often preferred over RAID 5 for write-heavy databases?',
        shortAnswer: 'RAID 5 must read-modify-write parity blocks on small random writes; RAID 10 just writes straight to striped mirrors.',
        deepNote: 'RAID 10 also rebuilds dramatically faster after a disk dies.',
      },
    ],
    quickRevision: {
      title: 'Storage & I/O Quick Recap',
      scenario: 'Fast review of file systems, RAID, and disk arms.',
      steps: [
        'Directory maps filename → inode; inode holds metadata + block pointers.',
        'Hard link shares inode; soft link stores target path (breaks if target moves).',
        'Journaling prevents silent corruption and slow full-disk checks after crashes.',
        'SCAN/C-SCAN/LOOK beat FCFS on spinning HDDs; RAID 10 beats RAID 5 for heavy writes.',
      ],
      takeaway: 'Good file systems balance fast random access, clean growth, and crash-safe recovery.',
    },
  },
];
