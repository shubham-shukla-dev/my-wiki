export interface SdFlowStep {
  label: string;
  actor: string;
  detail: string;
}

export interface SdComparisonTable {
  title: string;
  headers: string[];
  rows: string[][];
}

export interface SdSubtopic {
  slug: string;
  title: string;
  subtitle: string;
  summary: string;
  keyPoints: string[];
  pitfalls: string[];
  whenToUse?: string[];
  flow?: SdFlowStep[];
  table?: SdComparisonTable;
  mathTitle?: string;
  mathSteps?: string[];
  mathResult?: string;
}

export interface SdInterviewQ {
  question: string;
  shortAnswer: string;
  deepNote: string;
}

export interface SdTopic {
  slug: string;
  name: string;
  shortName: string;
  order: number;
  phase: number;
  phaseLabel: string;
  readTime: string;
  summary: string;
  heroTagline: string;
  prerequisites: string[];
  coreIdeas: string[];
  overviewTable: SdComparisonTable;
  subtopics: SdSubtopic[];
  interviewQuestions: SdInterviewQ[];
  quickRevision: {
    title: string;
    scenario: string;
    steps: string[];
    takeaway: string;
  };
}

export interface SdPhase {
  number: number;
  title: string;
  focus: string;
  topicSlugs: string[];
}
