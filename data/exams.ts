import type { Exam } from "./types";
import { exam1 } from "./exam-1";
import { exam2 } from "./exam-2";

export const exams: Record<string, Exam> = {
  "1": exam1,
  "2": exam2,
};
