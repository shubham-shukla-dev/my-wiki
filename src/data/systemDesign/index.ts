import { foundationTopics } from './foundations';
import { storageAndDistTopics } from './storageAndDist';
import { scaleAndCaseTopics } from './scaleAndCases';
import type { SdPhase, SdTopic } from './types';

export * from './types';

export const SD_PHASES: SdPhase[] = [
  {
    number: 1,
    title: 'Foundations',
    focus: 'Scaling models, latency math, capacity estimates, DNS, HTTP, REST/gRPC & WebSockets.',
    topicSlugs: ['fundamentals', 'networking-and-apis'],
  },
  {
    number: 2,
    title: 'Core Building Blocks',
    focus: 'Load balancers, consistent hashing, CDNs, caching patterns, SQL/NoSQL & storage engines.',
    topicSlugs: ['load-balancing-and-cdn', 'caching', 'databases-and-storage'],
  },
  {
    number: 3,
    title: 'Distributed Systems',
    focus: 'Replication, sharding, CAP & quorums, Kafka queues, rate limiting & fault tolerance.',
    topicSlugs: ['replication-and-sharding', 'queues-and-streaming', 'reliability-and-security'],
  },
  {
    number: 4,
    title: 'Real-World Case Studies',
    focus: 'Complete designs: TinyURL, Pastebin, Crawler, KV Store, News Feed, Chat, Autocomplete & Video.',
    topicSlugs: ['case-studies-core', 'case-studies-scale'],
  },
];

const ALL_SD_TOPICS: SdTopic[] = [
  ...foundationTopics,
  ...storageAndDistTopics,
  ...scaleAndCaseTopics,
].sort((a, b) => a.order - b.order);

export function getAllSdTopics(): SdTopic[] {
  return ALL_SD_TOPICS;
}

export function getSdTopicBySlug(slug: string): SdTopic | undefined {
  return ALL_SD_TOPICS.find((t) => t.slug === slug);
}

export function getSdStats() {
  const topics = getAllSdTopics();
  return {
    topics: topics.length,
    phases: SD_PHASES.length,
    subtopics: topics.reduce((sum, t) => sum + t.subtopics.length, 0),
    interviewQs: topics.reduce((sum, t) => sum + t.interviewQuestions.length, 0),
  };
}
