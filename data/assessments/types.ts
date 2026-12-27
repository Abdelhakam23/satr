export type AssessmentQuestion = {
  kind: "essay" | "mcq";
  prompt: string;
  options?: string[];
  correct?: number;
  answer: string;
  note?: string;
  suggested?: boolean;
};

export type AssessmentGroup = {
  title: string;
  note?: string;
  questions: AssessmentQuestion[];
};

export type AssessmentPeriod = {
  id: string;
  label: string;
  subtitle?: string;
  groups: AssessmentGroup[];
};

export type LessonAssessments = {
  lesson: string;
  source: string;
  periods: AssessmentPeriod[];
};
