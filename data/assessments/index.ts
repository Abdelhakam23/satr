import type { LessonAssessments } from "./types";
import { assessments11 } from "./lesson-1-1";
import { assessments12 } from "./lesson-1-2";
import { assessments13 } from "./lesson-1-3";
import { assessments14 } from "./lesson-1-4";

export const assessments: Record<string, LessonAssessments> = {
  "1-1": assessments11,
  "1-2": assessments12,
  "1-3": assessments13,
  "1-4": assessments14,
};

export type { LessonAssessments } from "./types";
