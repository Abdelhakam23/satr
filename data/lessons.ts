import type { Lesson } from "./types";
import { num } from "@/lib/arabic";
import { lesson11 } from "./lesson-1-1";
import { lesson12 } from "./lesson-1-2";
import { lesson13 } from "./lesson-1-3";
import { lesson14 } from "./lesson-1-4";
import { lesson21 } from "./lesson-2-1";
import { lesson22 } from "./lesson-2-2";
import { lesson23 } from "./lesson-2-3";
import { lesson31 } from "./lesson-3-1";
import { lesson32 } from "./lesson-3-2";
import { lesson33 } from "./lesson-3-3";
import { lesson41 } from "./lesson-4-1";
import { lesson42 } from "./lesson-4-2";
import { lesson43 } from "./lesson-4-3";
import { lesson44 } from "./lesson-4-4";

const raw: Record<string, Lesson> = {
  "1-1": lesson11,
  "1-2": lesson12,
  "1-3": lesson13,
  "1-4": lesson14,
  "2-1": lesson21,
  "2-2": lesson22,
  "2-3": lesson23,
  "3-1": lesson31,
  "3-2": lesson32,
  "3-3": lesson33,
  "4-1": lesson41,
  "4-2": lesson42,
  "4-3": lesson43,
  "4-4": lesson44,
};

export const lessons: Record<string, Lesson> = Object.fromEntries(
  Object.entries(raw).map(([slug, lesson]) => [slug, { ...lesson, number: num(lesson.number) }]),
);
