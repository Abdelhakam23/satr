import type { Exam } from "./types";
import { exam1 } from "./exam-1";
import { exam2 } from "./exam-2";
import { exam3 } from "./exam-3";
import { exam4 } from "./exam-4";

export const exams: Record<string, Exam> = {
  "1": exam1,
  "2": exam2,
  "3": exam3,
  "4": exam4,
};
