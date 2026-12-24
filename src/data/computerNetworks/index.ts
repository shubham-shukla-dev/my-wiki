import { cnLayersAndIpTopics } from './layersAndIp';
import { cnTransportAndAppTopics } from './transportAndApp';
import type { CnPhase, CnTopic } from './types';

export * from './types';

export const CN_PHASES: CnPhase[] = [
  {
    number: 1,
    title: 'Foundations & Layers',
    focus: 'OSI vs TCP/IP models, encapsulation, switches, ARP, CRC & CSMA.',
    topicSlugs: ['models-and-encapsulation', 'data-link-and-switching'],
  },
  {
    number: 2,
    title: 'Network Layer & IP',
    focus: 'IPv4/IPv6, CIDR subnetting math, NAT, RIP/OSPF/BGP routing & ICMP.',
    topicSlugs: ['ip-and-subnetting', 'routing-and-icmp'],
  },
  {
    number: 3,
    title: 'Transport Layer',
    focus: 'TCP vs UDP, 3-way handshake, teardown, flow & congestion control (AIMD).',
    topicSlugs: ['tcp-internals', 'flow-and-congestion'],
  },
  {
    number: 4,
    title: 'Application Layer & Security',
    focus: 'DNS, DHCP, HTTP status codes, TLS 1.3 handshake & full URL journey.',
    topicSlugs: ['dns-and-http', 'tls-and-url-journey'],
  },
];

const ALL_CN_TOPICS: CnTopic[] = [
  ...cnLayersAndIpTopics,
  ...cnTransportAndAppTopics,
].sort((a, b) => a.order - b.order);

export function getAllCnTopics(): CnTopic[] {
  return ALL_CN_TOPICS;
}

export function getCnTopicBySlug(slug: string): CnTopic | undefined {
  return ALL_CN_TOPICS.find((t) => t.slug === slug);
}

export function getCnStats() {
  const topics = getAllCnTopics();
  return {
    topics: topics.length,
    phases: CN_PHASES.length,
    subtopics: topics.reduce((sum, t) => sum + t.subtopics.length, 0),
    interviewQs: topics.reduce((sum, t) => sum + t.interviewQuestions.length, 0),
  };
}
