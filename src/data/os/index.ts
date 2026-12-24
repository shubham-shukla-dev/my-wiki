import { osCoreAndCpuTopics } from './coreAndCpu';
import { osDeadlocksMemoryDiskTopics } from './deadlocksMemoryDisk';
import type { OsPhase, OsTopic } from './types';

export * from './types';

export const OS_PHASES: OsPhase[] = [
  {
    number: 1,
    title: 'Core Concepts',
    focus: 'User vs kernel mode, system calls, interrupts, processes, threads & IPC.',
    topicSlugs: ['fundamentals', 'processes-and-threads'],
  },
  {
    number: 2,
    title: 'CPU & Concurrency',
    focus: 'CPU scheduling algorithms, mutexes, semaphores, classic sync problems & deadlocks.',
    topicSlugs: ['cpu-scheduling', 'synchronization', 'deadlocks'],
  },
  {
    number: 3,
    title: 'Memory Management',
    focus: 'Paging, TLB math, multi-level tables, virtual memory, page replacement & thrashing.',
    topicSlugs: ['memory-and-paging', 'virtual-memory'],
  },
  {
    number: 4,
    title: 'Storage & I/O',
    focus: 'Inodes, hard/soft links, journaling, RAID levels & disk scheduling.',
    topicSlugs: ['file-systems-and-disk'],
  },
];

const ALL_OS_TOPICS: OsTopic[] = [
  ...osCoreAndCpuTopics,
  ...osDeadlocksMemoryDiskTopics,
].sort((a, b) => a.order - b.order);

export function getAllOsTopics(): OsTopic[] {
  return ALL_OS_TOPICS;
}

export function getOsTopicBySlug(slug: string): OsTopic | undefined {
  return ALL_OS_TOPICS.find((t) => t.slug === slug);
}

export function getOsStats() {
  const topics = getAllOsTopics();
  return {
    topics: topics.length,
    phases: OS_PHASES.length,
    subtopics: topics.reduce((sum, t) => sum + t.subtopics.length, 0),
    interviewQs: topics.reduce((sum, t) => sum + t.interviewQuestions.length, 0),
  };
}
