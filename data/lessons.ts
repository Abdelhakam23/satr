import type { Lesson } from "./types";
import { lesson11 } from "./lesson-1-1";
import { lesson12 } from "./lesson-1-2";

export const lessons: Record<string, Lesson> = {
  "1-1": lesson11,
  "1-2": lesson12,
};
