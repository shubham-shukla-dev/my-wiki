import { complexityTopic } from './complexity';
import { arraysTopic } from './arrays';
import { stringsTopic } from './strings';
import { sortingTopic } from './sorting';
import { stackTopic } from './stack';
import { queueTopic } from './queue';
import { linkedListTopic } from './linkedList';
import { hashingTopic } from './hashing';
import { heapTopic } from './heap';
import { binaryTreeTopic } from './binaryTree';
import { bstTopic } from './bst';
import { binarySearchTopic } from './binarySearch';
import { graphsTopic } from './graphs';
import { backtrackingTopic } from './backtracking';
import { dpTopic } from './dp';
import { greedyTopic } from './greedy';
import { roadmapTopics } from './roadmapTopics';
import type { DsaTopic, DsaQuestion, LogicPage } from './types';

export * from './types';
export { DSA_PHASES, WEEKLY_ROUTINE, INTERVIEW_PATTERNS } from './phases';

const ALL_TOPICS: DsaTopic[] = [complexityTopic, arraysTopic, stringsTopic, sortingTopic, stackTopic, queueTopic, linkedListTopic, hashingTopic, heapTopic, binaryTreeTopic, bstTopic, binarySearchTopic, graphsTopic, backtrackingTopic, dpTopic, greedyTopic, ...roadmapTopics].sort(
  (a, b) => a.order - b.order
);

export function getAllTopics(): DsaTopic[] {
  return ALL_TOPICS;
}

export function getTopicBySlug(slug: string): DsaTopic | undefined {
  return ALL_TOPICS.find((t) => t.slug === slug);
}

export function getLogicBySlug(
  topicSlug: string,
  logicSlug: string
): { topic: DsaTopic; logic: LogicPage } | undefined {
  const topic = getTopicBySlug(topicSlug);
  const logic = topic?.logics.find((l) => l.slug === logicSlug);
  if (!topic || !logic) return undefined;
  return { topic, logic };
}

export function getQuestionBySlug(
  topicSlug: string,
  questionId: string
): { topic: DsaTopic; question: DsaQuestion; index: number } | undefined {
  const topic = getTopicBySlug(topicSlug);
  if (!topic) return undefined;
  const index = topic.questions.findIndex((q) => q.id === questionId);
  if (index === -1) return undefined;
  return { topic, question: topic.questions[index], index };
}

export function getAllQuestions(): Array<DsaQuestion & { topicSlug: string; topicName: string }> {
  return ALL_TOPICS.flatMap((topic) =>
    topic.questions.map((q) => ({
      ...q,
      topicSlug: topic.slug,
      topicName: topic.name,
    }))
  );
}

export function getDefaultSolvedIds(): string[] {
  return getAllQuestions()
    .filter((q) => q.defaultSolved)
    .map((q) => `${q.topicSlug}:${q.id}`);
}

export function getTotalStats() {
  const topics = getAllTopics();
  const totalLogics = topics.reduce((sum, t) => sum + t.logics.length, 0);
  const totalQuestions = topics.reduce((sum, t) => sum + t.questions.length, 0);
  const totalTargets = topics.reduce((sum, t) => sum + t.targetProblems, 0);
  return {
    topics: topics.length,
    logics: totalLogics,
    questions: totalQuestions,
    targets: totalTargets,
  };
}
