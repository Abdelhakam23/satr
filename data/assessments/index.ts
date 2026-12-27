import type { LessonAssessments } from "./types";
import { assessments11 } from "./lesson-1-1";
import { assessments12 } from "./lesson-1-2";

export const assessments: Record<string, LessonAssessments> = {
  "1-1": assessments11,
  "1-2": assessments12,
};

export type { LessonAssessments } from "./types";
