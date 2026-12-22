export type Difficulty = 'Easy' | 'Medium' | 'Hard' | 'Theory';

export type ConceptLayer = 'Foundation' | 'Pattern' | 'Technique' | 'Application';

export interface ConceptNode {
  id: string;
  step?: number;
  label: string;
  layer: ConceptLayer;
  role: string;
  tags: string[];
  logicSlug?: string;
  x: number;
  y: number;
}

export interface ConceptEdge {
  from: string;
  to: string;
  label: string;
}

export interface FlowStep {
  step: number;
  title: string;
  state: string;
  input: string;
  output: string;
  detail: string;
  complexity?: string;
  intensity: number;
}

export interface ArrayTraceFrame {
  label: string;
  values: (number | string)[];
  pointers?: Record<string, number>;
  window?: [number, number];
  highlight?: number[];
  swapped?: number[];
  note: string;
  stateChips?: string[];
}

export interface ArrayTrace {
  title: string;
  subtitle?: string;
  frames: ArrayTraceFrame[];
}

export interface WorkedExample {
  title: string;
  analogy: string;
  input: string;
  steps: string[];
  output: string;
  whyItClicks: string;
}

export interface LogicPage {
  slug: string;
  title: string;
  subtitle: string;
  summary: string;
  intuition: string;
  whenToUse: string[];
  keyInvariants: string[];
  pitfalls: string[];
  timeComplexity: string;
  spaceComplexity: string;
  templateTitle?: string;
  templateCpp: string;
  flowOverview: string;
  flowSteps: FlowStep[];
  arrayTrace?: ArrayTrace;
  relatedQuestionIds?: string[];
}

export interface Approach {
  name: string;
  tag: 'Brute' | 'Better' | 'Optimal' | 'Theory';
  time: string;
  space: string;
  explanation: string;
}

export interface DsaQuestion {
  id: string;
  title: string;
  lcNumber?: number;
  gfgUrl?: string;
  leetcodeUrl?: string;
  difficulty: Difficulty;
  pattern: string;
  logicSlug: string;
  defaultSolved?: boolean;
  summary: string;
  problemStatement: string;
  exampleInput?: string;
  exampleOutput?: string;
  constraints?: string[];
  hints: string[];
  approaches: Approach[];
  keyTakeaway: string;
  timeComplexity: string;
  spaceComplexity: string;
  codeCpp: string;
  dryRunOverview?: string;
  dryRunSteps?: FlowStep[];
  arrayTrace?: ArrayTrace;
}

export interface DsaTopic {
  slug: string;
  name: string;
  shortName: string;
  phase: number;
  phaseLabel: string;
  days: string;
  targetProblems: number;
  order: number;
  summary: string;
  heroTagline: string;
  workedExample: WorkedExample;
  prerequisites: string[];
  coreIdeas: string[];
  conceptMap: {
    overview: string;
    nodes: ConceptNode[];
    edges: ConceptEdge[];
  };
  logics: LogicPage[];
  questions: DsaQuestion[];
}

export interface DsaPhase {
  number: number;
  title: string;
  days: string;
  focus: string;
  targetProblems: number;
  topicSlugs: string[];
}
