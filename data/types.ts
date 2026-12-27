export type BookItem = {
  text: string;
  options?: string[];
};

export type Block =
  | { kind: "p"; text: string }
  | { kind: "list"; items: string[] }
  | { kind: "table"; head: string[]; rows: string[][] }
  | { kind: "callout"; title: string; text: string }
  | { kind: "concept"; title: string; en?: string; definition: string; body: string[] }
  | { kind: "book"; title: string; note?: string; text?: string; items?: BookItem[]; answer?: string[] }
  | { kind: "check"; prompt: string; options: string[]; correct: number; reason: string }
  | { kind: "caution"; title: string; text: string }
  | { kind: "steps"; title: string; intro?: string; steps: string[]; result: string }
  | { kind: "figure"; name: string }
  | { kind: "challenge"; title: string; prompt: string; mode: "order"; items: string[] }
  | { kind: "challenge"; title: string; prompt: string; mode: "pick"; options: string[]; correct: number }
  | {
      kind: "challenge";
      title: string;
      prompt: string;
      mode: "match";
      pairs: { left: string; right: string }[];
    };

export type Section = {
  id: string;
  title: string;
  blocks: Block[];
};

export type Term = {
  ar: string;
  en?: string;
  meaning: string;
};

export type Exercise = {
  prompt: string;
  items?: string[];
  text?: string;
  answer: string;
};

export type Question =
  | { id: string; kind: "mcq"; prompt: string; options: string[]; correct: number; note?: string }
  | { id: string; kind: "multi"; prompt: string; options: string[]; correct: number[]; note?: string }
  | { id: string; kind: "tf"; prompt: string; correct: boolean; note?: string }
  | { id: string; kind: "open"; prompt: string; answer: string };

export type Answer = number | number[] | boolean | string | null;

export type Lesson = {
  slug: string;
  number: string;
  title: string;
  summary: string;
  minutes: number;
  goals: string[];
  sections: Section[];
  terms: Term[];
  recap: string[];
  exercises: Exercise[];
  quiz: Question[];
};

export type ExamGroup = {
  title: string;
  note?: string;
  questions: Question[];
};

export type Exam = {
  title: string;
  intro: string;
  groups: ExamGroup[];
};
