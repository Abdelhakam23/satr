"use client";

import type { Answer, Question } from "@/data/types";
import { isCorrect } from "@/lib/grade";

const letters = ["أ", "ب", "جـ", "د", "هـ", "و"];

type OptionsProps = {
  question: Question;
  answer: Answer;
  revealed: boolean;
  disabled?: boolean;
  onSelect: (answer: Answer) => void;
};

function optionState(index: number, question: Question, answer: Answer, revealed: boolean) {
  const selected = Array.isArray(answer) ? answer.includes(index) : answer === index;
  if (!revealed) return selected ? "selected" : "idle";
  if (question.kind === "multi") {
    if (question.correct.includes(index)) return "correct";
    return selected ? "wrong" : "idle";
  }
  if (question.kind === "mcq") {
    if (question.correct === index) return "correct";
    return selected ? "wrong" : "idle";
  }
  return "idle";
}

const styles: Record<string, string> = {
  idle: "border-line bg-card hover:border-green/40 hover:bg-paper-2/40",
  selected: "border-green bg-paper-2/60",
  correct: "border-green bg-[#e8f0e9] text-green",
  wrong: "border-terra bg-[#f8e7e1] text-terra",
};

export function Options({ question, answer, revealed, disabled, onSelect }: OptionsProps) {
  if (question.kind === "open") return null;

  if (question.kind === "tf") {
    const values = [true, false];
    const labels = ["صح", "خطأ"];

    return (
      <div className="grid grid-cols-2 gap-3">
        {values.map((value, index) => {
          const selected = answer === value;
          const correct = question.correct === value;
          let state = selected ? "selected" : "idle";
          if (revealed && correct) state = "correct";
          else if (revealed && selected && !correct) state = "wrong";

          return (
            <button
              key={labels[index]}
              type="button"
              disabled={disabled}
              onClick={() => onSelect(value)}
              className={`rounded-2xl border px-4 py-3.5 text-[16px] font-medium transition ${styles[state]} ${
                disabled ? "cursor-default" : ""
              }`}
            >
              {labels[index]}
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div className="grid gap-2.5">
      {question.options.map((option, index) => {
        const state = optionState(index, question, answer, revealed);
        const selected = Array.isArray(answer) ? answer.includes(index) : answer === index;

        return (
          <button
            key={index}
            type="button"
            disabled={disabled}
            onClick={() => {
              if (question.kind === "multi") {
                const current = Array.isArray(answer) ? answer : [];
                onSelect(
                  current.includes(index)
                    ? current.filter((value) => value !== index)
                    : [...current, index],
                );
                return;
              }
              onSelect(index);
            }}
            className={`flex w-full items-start gap-3 rounded-2xl border px-4 py-3.5 text-right text-[16px] leading-[1.85] transition ${styles[state]} ${
              disabled ? "cursor-default" : ""
            }`}
          >
            <span
              className={`mt-[3px] flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-[12px] ${
                selected ? "border-current" : "border-line text-ink-soft"
              }`}
            >
              {letters[index]}
            </span>
            <span>{option}</span>
          </button>
        );
      })}
    </div>
  );
}

export function Feedback({ question, answer }: { question: Question; answer: Answer }) {
  if (question.kind === "open") return null;
  const correct = isCorrect(question, answer);

  return (
    <div
      className={`mt-4 rounded-2xl border px-4 py-3 text-[15px] leading-[1.9] ${
        correct ? "border-green/40 bg-[#e8f0e9] text-green" : "border-terra/40 bg-[#f8e7e1] text-terra"
      }`}
    >
      <p className="font-medium">{correct ? "إجابة صحيحة" : "إجابة غير صحيحة"}</p>
      {question.note && <p className="mt-1 text-ink-soft">{question.note}</p>}
      {!correct && question.kind === "mcq" && (
        <p className="mt-1 text-ink-soft">الإجابة الصحيحة: {question.options[question.correct]}</p>
      )}
    </div>
  );
}
