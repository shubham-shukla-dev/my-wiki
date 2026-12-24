import type { OsTopic } from './types';

export const osCoreAndCpuTopics: OsTopic[] = [
  {
    slug: 'fundamentals',
    name: 'OS Fundamentals & Architecture',
    shortName: 'OS Basics',
    order: 1,
    phase: 1,
    phaseLabel: 'Phase 1 · Core Concepts',
    readTime: '9 min',
    summary:
      'What an operating system manages, user mode vs kernel mode, system calls, hardware interrupts, and monolithic vs microkernel design.',
    heroTagline: 'The OS sits between your code and raw hardware — sharing CPU, RAM, and disk safely.',
    prerequisites: ['Basic programming & CPU/RAM intuition'],
    coreIdeas: [
      'Two main jobs: manage hardware fairly and isolate programs from crashing each other',
      'User mode restricts risky instructions; kernel mode has full hardware access',
      'Programs request OS services (files, sockets, memory) only through system calls',
      'Interrupts let hardware pause the CPU only when an event actually happens',
    ],
    overviewTable: {
      title: 'Kernel Architectures Compared',
      headers: ['Type', 'What Runs in Kernel', 'Main Trade-Off'],
      rows: [
        ['Monolithic (Linux)', 'Scheduler, memory, drivers, FS', 'Very fast; a buggy driver can crash the kernel'],
        ['Microkernel (QNX, Minix)', 'Minimal IPC, scheduling, basic memory', 'Safer isolation; slower IPC overhead'],
        ['Hybrid (Windows, macOS)', 'Core subsystems + modular services', 'Balances speed with modularity'],
      ],
    },
    subtopics: [
      {
        slug: 'user-vs-kernel',
        title: 'User Mode, Kernel Mode & System Calls',
        subtitle: 'Dual-Mode Protection Bit & Mode Switching',
        summary:
          'CPUs carry a privilege mode bit so ordinary apps cannot wipe disk sectors or overwrite another app’s memory directly.',
        keyPoints: [
          'In User Mode (bit = 1), apps cannot run privileged instructions like halting the CPU or modifying page tables.',
          'To read a file or open a socket, a library wrapper invokes a system call (software trap) that switches cleanly into Kernel Mode (bit = 0).',
          'After validating permissions and completing work, the kernel restores the user context and flips back to User Mode.',
        ],
        pitfalls: [
          'Calling write() 1 byte at a time triggers thousands of expensive mode switches — always buffer I/O!',
        ],
        flow: [
          { label: '1. App Call', actor: 'User Mode', detail: 'Code calls printf() or read() from standard library.' },
          { label: '2. Trap', actor: 'CPU Switch', detail: 'Syscall instruction saves registers and sets mode bit = 0.' },
          { label: '3. Kernel Work', actor: 'Kernel Mode', detail: 'OS checks permissions, talks to driver / page cache.' },
          { label: '4. Return', actor: 'User Mode', detail: 'Result copied back, registers restored, mode bit = 1.' },
        ],
      },
      {
        slug: 'interrupts-and-boot',
        title: 'Interrupts, Traps & Boot Sequence',
        subtitle: 'How Hardware Gets the CPU’s Attention',
        summary:
          'Interrupts replace wasteful busy-waiting with event-driven signals; boot loaders lift the kernel from firmware into RAM.',
        keyPoints: [
          'Hardware interrupts come asynchronously from devices (keyboard, disk finished, timer tick).',
          'Exceptions / traps come synchronously from instructions (divide by zero, page fault, syscall).',
          'Boot order: Power on → BIOS/UEFI firmware → Bootloader (GRUB) → Load OS kernel into RAM → Start init / systemd (PID 1).',
        ],
        pitfalls: [
          'Confusing polling (CPU spinning checking status) with interrupt-driven I/O (CPU does other work until signaled).',
        ],
      },
    ],
    interviewQuestions: [
      {
        question: 'Why are frequent system calls slower than normal function calls?',
        shortAnswer: 'A normal call stays in user space; a syscall switches privilege modes, saves/restores registers, and validates inputs.',
        deepNote: 'This is why buffered I/O (reading 4 KB–64 KB chunks) beats reading 1 byte per syscall.',
      },
      {
        question: 'What is the difference between a hardware interrupt and a trap?',
        shortAnswer: 'Interrupts are triggered externally by hardware (timer, I/O); traps are triggered by the running instruction (syscall, error).',
        deepNote: 'Both save current CPU state and jump to the OS Interrupt Vector Table handler.',
      },
    ],
    quickRevision: {
      title: 'OS Layer Recap',
      scenario: 'Explaining how a user program touches hardware.',
      steps: [
        'Apps run restricted in User Mode (mode bit = 1).',
        'System calls trap into Kernel Mode (mode bit = 0) with permission checks.',
        'Hardware signals completion via interrupts (timer, network, disk).',
        'Monolithic kernels are fast; microkernels trade speed for fault isolation.',
      ],
      takeaway: 'Dual-mode protection keeps one buggy app from taking down the entire machine.',
    },
  },
  {
    slug: 'processes-and-threads',
    name: 'Processes, Threads & IPC',
    shortName: 'Processes & Threads',
    order: 2,
    phase: 1,
    phaseLabel: 'Phase 1 · Core Concepts',
    readTime: '11 min',
    summary:
      'Process Control Block (PCB), lifecycle states, context switching, fork()/exec(), threads vs processes, and IPC mechanisms.',
    heroTagline: 'A process is a running program with isolated memory; threads share that memory to run in parallel.',
    prerequisites: ['OS Fundamentals & Architecture'],
    coreIdeas: [
      'Each process owns its own virtual address space; threads share code, heap, and open files',
      'Each thread still gets its own stack, registers, and program counter',
      'Switching processes is heavier than switching threads because page tables (TLB) must switch',
      'Use pipes, message queues, sockets, or shared memory to communicate across processes',
    ],
    overviewTable: {
      title: 'Process vs Thread',
      headers: ['Aspect', 'Process', 'Thread'],
      rows: [
        ['Memory space', 'Isolated per process', 'Shared heap, globals, files'],
        ['Private state', 'Full PCB + page table', 'Stack, registers, PC'],
        ['Creation & switch', 'Slower (heavy)', 'Much faster (light)'],
        ['Crash blast radius', 'Contained to one process', 'One bad pointer can crash the whole process'],
      ],
    },
    subtopics: [
      {
        slug: 'pcb-and-states',
        title: 'Process States, PCB & Context Switching',
        subtitle: 'From Disk Program to Scheduled Task',
        summary:
          'The OS tracks every process in a PCB (PID, state, registers, page table, open files) and swaps PCBs during every context switch.',
        keyPoints: [
          'Five core states: New → Ready (waiting for CPU) → Running → Waiting/Blocked (waiting for I/O) → Terminated.',
          'Context switch saves the outgoing process’s registers + PC into its PCB and loads the incoming process’s PCB.',
          'fork() clones a child process (using Copy-on-Write so RAM is only copied when written!); exec() replaces the memory image with a new program.',
        ],
        pitfalls: [
          'Zombie process: finished child waiting for parent to call wait() and read its exit code.',
          'Orphan process: parent died first; init/systemd adopts and cleans it up.',
        ],
        flow: [
          { label: 'New', actor: 'OS Loader', detail: 'Allocates PID, PCB, and address space.' },
          { label: 'Ready', actor: 'Ready Queue', detail: 'Loaded in RAM and waiting for CPU turn.' },
          { label: 'Running', actor: 'CPU Core', detail: 'Instructions actively executing.' },
          { label: 'Blocked', actor: 'I/O Wait', detail: 'Yields CPU while waiting for disk, net, or lock.' },
          { label: 'Terminated', actor: 'Exit', detail: 'Resources freed; exit code returned to parent.' },
        ],
      },
      {
        slug: 'threads-and-ipc',
        title: 'User vs Kernel Threads & IPC',
        subtitle: 'How Separate Processes Talk Safely',
        summary:
          'Kernel threads map to real CPU cores; IPC bridges isolated process address spaces via shared memory, pipes, or messages.',
        keyPoints: [
          'User-level threads switch super fast with no kernel trap, but one blocking syscall blocks the whole process unless mapped to kernel threads (1:1 model on Linux/Windows).',
          'Shared memory is the fastest IPC (zero copy after setup), but requires mutexes/semaphores to avoid races.',
          'Pipes, FIFOs, and Unix domain sockets are simpler and safer because the kernel synchronizes reads and writes.',
        ],
        pitfalls: [
          'Spawning 10,000 OS threads wastes gigabytes of stack space and causes thrashing context switches — use a thread pool!',
        ],
        table: {
          title: 'Common IPC Mechanisms',
          headers: ['IPC Method', 'Speed', 'Notes'],
          rows: [
            ['Shared Memory', 'Fastest', 'Direct RAM; needs explicit locks'],
            ['Pipes / FIFO', 'Fast', 'Byte stream; simple parent-child or local'],
            ['Message Queues', 'Moderate', 'Structured messages; built-in buffering'],
            ['Sockets', 'Moderate', 'Works locally AND across networks'],
          ],
        },
      },
    ],
    interviewQuestions: [
      {
        question: 'Why is a thread context switch faster than a process context switch?',
        shortAnswer: 'Threads share the same virtual address space, so the OS does not switch page tables or flush the TLB cache.',
        deepNote: 'Only CPU registers, program counter, and stack pointer need swapping.',
      },
      {
        question: 'What is a zombie process and how do you avoid it?',
        shortAnswer: 'A terminated child whose PCB stays around until its parent collects its exit status via wait() / waitpid().',
        deepNote: 'It uses almost zero RAM, but leaking thousands exhausts the PID table.',
      },
    ],
    quickRevision: {
      title: 'Processes & Threads Recap',
      scenario: 'Choosing concurrency model for a backend server.',
      steps: [
        'Use processes for strong fault isolation (browser tabs, worker sandboxes).',
        'Use threads (via a bounded pool) for shared-memory parallelism.',
        'Copy-on-Write makes fork() fast until either process modifies a page.',
        'Shared memory is fastest IPC; pipes/sockets trade a tiny copy for built-in safety.',
      ],
      takeaway: 'Isolate with processes, parallelize inside a process with threads.',
    },
  },
  {
    slug: 'cpu-scheduling',
    name: 'CPU Scheduling Algorithms',
    shortName: 'CPU Scheduling',
    order: 3,
    phase: 2,
    phaseLabel: 'Phase 2 · CPU & Concurrency',
    readTime: '11 min',
    summary:
      'FCFS, SJF, SRTF, Round Robin, Priority Scheduling, starvation & aging, MLFQ, and turnaround/waiting time formulas.',
    heroTagline: 'Decide which ready process runs next — balancing responsiveness, fairness, and throughput.',
    prerequisites: ['Processes, Threads & IPC'],
    coreIdeas: [
      'Non-preemptive keeps CPU until burst/I/O ends; preemptive can pause a task mid-run',
      'SJF / SRTF minimizes average waiting time, but can starve long jobs',
      'Round Robin gives fair response time — tune time quantum carefully',
      'Aging fixes starvation by slowly boosting priority of waiting tasks',
    ],
    overviewTable: {
      title: 'Scheduling Algorithms Summary',
      headers: ['Algorithm', 'Preemptive?', 'Strength', 'Main Risk'],
      rows: [
        ['FCFS', 'No', 'Simple, zero overhead', 'Convoy effect (short stuck behind long)'],
        ['SJF', 'No', 'Optimal avg waiting time', 'Needs burst guess; starves long jobs'],
        ['SRTF', 'Yes', 'Optimal preemptive avg wait', 'Frequent switches; starves long jobs'],
        ['Round Robin', 'Yes', 'Fair & responsive for UIs', 'Quantum too small → high switch cost'],
        ['Priority', 'Either', 'Runs urgent work first', 'Low priority starves (fix: aging)'],
        ['MLFQ', 'Yes', 'Favors interactive I/O tasks', 'Complex tuning across queues'],
      ],
    },
    subtopics: [
      {
        slug: 'scheduling-metrics',
        title: 'Turnaround, Waiting & Response Time',
        subtitle: 'Standard Formulas Used in Every Exam & Interview',
        summary:
          'Every scheduling chart measures how fast tasks finish (turnaround), how long they sit idle (waiting), and how fast they first start (response).',
        keyPoints: [
          'Completion Time (CT): clock time when process finishes.',
          'Turnaround Time (TAT) = CT − Arrival Time (AT).',
          'Waiting Time (WT) = TAT − Burst Time (BT). Response Time (RT) = First Run Time − AT.',
        ],
        pitfalls: [
          'Forgetting to subtract Arrival Time when processes do NOT all arrive at t = 0!',
        ],
        mathTitle: 'Quick FCFS vs SJF Example (All Arrive at t = 0)',
        mathSteps: [
          'Bursts: P1 = 8 ms, P2 = 2 ms, P3 = 2 ms',
          'FCFS order (P1, P2, P3): waits = 0, 8, 10  →  avg wait = 18 / 3 = 6.0 ms (Convoy effect!)',
          'SJF order (P2, P3, P1):  waits = 0, 2, 4   →  avg wait = 6 / 3 = 2.0 ms!',
        ],
        mathResult: 'Running short jobs first drops average waiting time by 3×!',
      },
      {
        slug: 'rr-and-mlfq',
        title: 'Round Robin Quantum & MLFQ',
        subtitle: 'Real-World Interactive OS Scheduling',
        summary:
          'Round Robin cycles ready tasks with a fixed time slice; MLFQ dynamically promotes interactive I/O tasks and demotes heavy CPU hogs.',
        keyPoints: [
          'In Round Robin, if time quantum q is huge it degenerates into FCFS; if q is tiny, context-switch overhead eats CPU time.',
          'Typical Linux/macOS time slices sit around a few milliseconds (e.g., 1–10 ms) so context switches stay under ~5% overhead.',
          'MLFQ uses multiple priority queues: new jobs start at high priority (short quantum). Using the full quantum moves a CPU-bound job down; yielding early for I/O keeps it responsive!',
        ],
        pitfalls: [
          'Priority inversion: a high-priority task waits for a lock held by a low-priority task while a medium-priority task preempts the low one! Fix with priority inheritance.',
        ],
      },
    ],
    interviewQuestions: [
      {
        question: 'What is the convoy effect in CPU scheduling?',
        shortAnswer: 'Short CPU jobs pile up waiting behind one long CPU-bound job in FCFS, spiking average waiting time.',
        deepNote: 'Preemptive scheduling like Round Robin or SRTF removes the convoy effect.',
      },
      {
        question: 'How does an OS prevent starvation under Priority Scheduling?',
        shortAnswer: 'Aging — gradually raising the priority of a process the longer it sits waiting in the ready queue.',
        deepNote: 'Eventually even the lowest-priority job rises to the top and runs.',
      },
    ],
    quickRevision: {
      title: 'Scheduling Formulas & Intuition',
      scenario: 'Fast review before exams or systems interviews.',
      steps: [
        'TAT = CT − AT;   WT = TAT − BT;   RT = FirstRun − AT.',
        'SJF/SRTF minimizes average waiting time but needs burst estimates.',
        'Round Robin balances fairness and response via time quantum q.',
        'Aging stops starvation; priority inheritance fixes priority inversion.',
      ],
      takeaway: 'Good schedulers keep short interactive tasks snappy without starving long batch work.',
    },
  },
  {
    slug: 'synchronization',
    name: 'Process Synchronization',
    shortName: 'Synchronization',
    order: 4,
    phase: 2,
    phaseLabel: 'Phase 2 · CPU & Concurrency',
    readTime: '11 min',
    summary:
      'Race conditions, critical section rules, mutexes vs semaphores, spinlocks, and classic problems (Producer–Consumer, Readers–Writers, Dining Philosophers).',
    heroTagline: 'Protect shared state with minimal locks so threads stay correct AND fast.',
    prerequisites: ['CPU Scheduling Algorithms'],
    coreIdeas: [
      'A race condition happens when output depends on lucky thread interleaving',
      'Every critical-section fix needs Mutual Exclusion, Progress, and Bounded Waiting',
      'Mutex has ownership (only locker unlocks); Semaphore is a counter for signaling/capacity',
      'Prefer atomics or short locks to avoid burning CPU or blocking other threads',
    ],
    overviewTable: {
      title: 'Synchronization Primitives',
      headers: ['Primitive', 'Who Unlocks?', 'Best Fit'],
      rows: [
        ['Mutex', 'Only the locking thread', 'Protecting a critical section (exclusive)'],
        ['Spinlock', 'Only the locking thread', 'Tiny nanosecond waits on multi-core CPUs'],
        ['Counting Semaphore', 'Any thread (signal/post)', 'Resource pool of K slots (e.g., DB conns)'],
        ['Condition Variable', 'Wait/notify paired w/ mutex', 'Sleeping until a condition turns true'],
        ['Atomic (CAS)', 'Lock-free hardware op', 'Counters, flags, lock-free queues'],
      ],
    },
    subtopics: [
      {
        slug: 'critical-section',
        title: 'Race Conditions & Critical Section Rules',
        subtitle: 'Why count++ Is NOT Atomic',
        summary:
          'Even a single line like count++ compiles to three steps (LOAD, ADD, STORE) — two threads interleaving them silently lose updates.',
        keyPoints: [
          'Mutual Exclusion: at most one thread inside the critical section at a time.',
          'Progress: if no thread is inside and some want in, pick one without indefinite delay.',
          'Bounded Waiting: every waiting thread gets a turn within a finite number of other entries (no starvation).',
        ],
        pitfalls: [
          'Using a spinlock on a single-core CPU wastes the whole time quantum spinning until the scheduler preempts it!',
        ],
      },
      {
        slug: 'classic-sync-problems',
        title: 'Classic Problems: Producer–Consumer & Philosophers',
        subtitle: 'Patterns Behind Real Queues & Locks',
        summary:
          'Every real thread pool, DB connection pool, and RW cache reuses the exact three textbook synchronization templates.',
        keyPoints: [
          'Producer–Consumer (Bounded Buffer): use mutex + emptySlots semaphore (init N) + fullSlots semaphore (init 0). Wait on slot semaphore BEFORE locking mutex to prevent deadlock!',
          'Readers–Writers: multiple readers may read simultaneously; writers require exclusive access (beware starving writers!).',
          'Dining Philosophers: 5 philosophers grabbing left fork then right fork deadlock — fix by global lock ordering (grab lower-ID fork first) or limiting seated diners to 4.',
        ],
        pitfalls: [
          'Locking mutex BEFORE wait(empty) inside Producer–Consumer causes classic deadlock when the buffer is full!',
        ],
      },
    ],
    interviewQuestions: [
      {
        question: 'What is the main difference between a Mutex and a Binary Semaphore?',
        shortAnswer: 'A Mutex has strict ownership (only the thread that locked it may unlock it); a Semaphore is a signaling counter any thread can signal.',
        deepNote: 'Ownership lets mutexes support priority inheritance to prevent priority inversion.',
      },
      {
        question: 'When is a Spinlock better than a sleeping Mutex?',
        shortAnswer: 'On multi-core machines when the expected hold time is shorter than the cost of sleeping and waking a thread (~microseconds).',
        deepNote: 'Never hold a spinlock while doing disk I/O or network calls.',
      },
    ],
    quickRevision: {
      title: 'Concurrency Safety Check',
      scenario: 'Two or more threads reading/writing shared memory.',
      steps: [
        'Use std::atomic for single counters/flags.',
        'Use Mutex (RAII lock_guard) for short critical sections.',
        'Use Counting Semaphore for bounded pools; Condition Variable for waiting on state.',
        'Always acquire multiple locks in ONE consistent global order.',
      ],
      takeaway: 'Correctness first: guard every shared mutation, then shrink lock scope for speed.',
    },
  },
];
