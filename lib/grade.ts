import type { Answer, Question } from "@/data/types";

export function isCorrect(question: Question, answer: Answer): boolean {
  if (answer === null || answer === undefined) return false;

  if (question.kind === "mcq") return answer === question.correct;
  if (question.kind === "tf") return answer === question.correct;

  if (question.kind === "multi") {
    if (!Array.isArray(answer)) return false;
    const picked = [...answer].sort((a, b) => a - b);
    const correct = [...question.correct].sort((a, b) => a - b);
    return picked.length === correct.length && picked.every((value, index) => value === correct[index]);
  }

  return false;
}

export function isAnswered(question: Question, answer: Answer): boolean {
  if (question.kind === "multi") return Array.isArray(answer) && answer.length > 0;
  if (answer === null || answer === undefined) return false;
  return answer !== "";
}

export function scoreOf(questions: Question[], answers: Record<string, Answer>) {
  const graded = questions.filter((question) => question.kind !== "open");
  const correct = graded.filter((question) => isCorrect(question, answers[question.id] ?? null)).length;
  return { correct, total: graded.length };
}
