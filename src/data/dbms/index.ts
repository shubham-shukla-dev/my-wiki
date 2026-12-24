import { dbmsModelingAndSqlTopics } from './modelingAndSql';
import { dbmsIndexingAndTxTopics } from './indexingAndTx';
import type { DbmsPhase, DbmsTopic } from './types';

export * from './types';

export const DBMS_PHASES: DbmsPhase[] = [
  {
    number: 1,
    title: 'Data Modeling',
    focus: 'DBMS 3-schema architecture, ER modeling, cardinality & relational keys.',
    topicSlugs: ['fundamentals', 'er-and-keys'],
  },
  {
    number: 2,
    title: 'Normalization & SQL',
    focus: 'Functional dependencies, 1NF–BCNF, SQL execution order, JOINs & window functions.',
    topicSlugs: ['normalization', 'sql-and-algebra'],
  },
  {
    number: 3,
    title: 'Storage & Performance',
    focus: 'B+ Trees, clustered & covering indexes, join algorithms & fixing N+1 queries.',
    topicSlugs: ['indexing-and-btrees', 'query-optimization'],
  },
  {
    number: 4,
    title: 'Transactions & Recovery',
    focus: 'ACID, isolation levels, MVCC, conflict serializability, 2PL & WAL crash recovery.',
    topicSlugs: ['transactions-and-acid', 'concurrency-and-recovery'],
  },
];

const ALL_DBMS_TOPICS: DbmsTopic[] = [
  ...dbmsModelingAndSqlTopics,
  ...dbmsIndexingAndTxTopics,
].sort((a, b) => a.order - b.order);

export function getAllDbmsTopics(): DbmsTopic[] {
  return ALL_DBMS_TOPICS;
}

export function getDbmsTopicBySlug(slug: string): DbmsTopic | undefined {
  return ALL_DBMS_TOPICS.find((t) => t.slug === slug);
}

export function getDbmsStats() {
  const topics = getAllDbmsTopics();
  return {
    topics: topics.length,
    phases: DBMS_PHASES.length,
    subtopics: topics.reduce((sum, t) => sum + t.subtopics.length, 0),
    interviewQs: topics.reduce((sum, t) => sum + t.interviewQuestions.length, 0),
  };
}
