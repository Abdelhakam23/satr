import type { LessonAssessments } from "./types";
import { assessments11 } from "./lesson-1-1";

export const assessments: Record<string, LessonAssessments> = {
  "1-1": assessments11,
};

export type { LessonAssessments } from "./types";
