"use client";

import { useState } from "react";
import Link from "next/link";
import type { Answer, Question } from "@/data/types";
import { isCorrect } from "@/lib/grade";
import { Feedback, Options } from "./options";

type QuizRunnerProps = {
  questions: Question[];
  lessonHref: string;
};

export function QuizRunner({ questions, lessonHref }: QuizRunnerProps) {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, Answer>>({});
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [finished, setFinished] = useState(false);

  const question = questions[index];
  const answer = answers[question.id] ?? null;
  const revealed = Boolean(checked[question.id]);
  const correctCount = questions.filter((item) => isCorrect(item, answers[item.id] ?? null)).length;
  const progress = ((index + (revealed ? 1 : 0)) / questions.length) * 100;

  function select(value: Answer) {
    if (revealed) return;
    setAnswers((current) => ({ ...current, [question.id]: value }));
    if (question.kind !== "multi") {
      setChecked((current) => ({ ...current, [question.id]: true }));
    }
  }

  function next() {
    if (index === questions.length - 1) {
      setFinished(true);
      return;
    }
    setIndex(index + 1);
  }

  function restart() {
    setAnswers({});
    setChecked({});
    setIndex(0);
    setFinished(false);
  }

  if (finished) {
    return (
      <div className="grid gap-8">
        <div className="rounded-[26px] border border-line bg-card p-8 md:p-10">
          <p className="text-[13px] font-medium text-gold">نتيجة الاختبار</p>
          <p className="mt-3 font-display text-[52px] leading-none text-green">
            {correctCount} من {questions.length}
          </p>
          <p className="mt-4 max-w-[46ch] text-[16px] leading-[1.95] text-ink-soft">
            {correctCount === questions.length
              ? "كل الإجابات صح. الدرس ده محتاج مراجعة سريعة بس قبل الامتحان."
              : correctCount >= questions.length / 2
                ? "أساس كويس. راجع الأسئلة اللي غلطت فيها تحت، وارجع للجزء اللي بيشرحها."
                : "محتاج ترجع للدرس تاني. اقرأ الشرح، وبعدها عيد الاختبار."}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <button type="button" onClick={restart} className="btn btn-primary px-6 py-3 text-[15px]">
              أعد الاختبار
            </button>
            <Link href={lessonHref} className="btn btn-ghost px-6 py-3 text-[15px]">
              ارجع للدرس
            </Link>
          </div>
        </div>

        <div className="grid gap-3">
          {questions.map((item, itemIndex) => {
            const itemAnswer = answers[item.id] ?? null;
            const correct = isCorrect(item, itemAnswer);

            return (
              <div key={item.id} className="rounded-2xl border border-line bg-card px-5 py-4">
                <div className="flex items-start gap-3">
                  <span
                    className={`mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[13px] ${
                      correct ? "bg-[#e8f0e9] text-green" : "bg-[#f8e7e1] text-terra"
                    }`}
                  >
                    {correct ? "✓" : "×"}
                  </span>
                  <div>
                    <p className="text-[15.5px] leading-[1.9] text-ink">
                      <span className="me-2 text-gold">{itemIndex + 1}.</span>
                      {item.prompt}
                    </p>
                    {!correct && item.kind === "mcq" && (
                      <p className="mt-2 text-[14.5px] text-ink-soft">
                        الإجابة الصحيحة: {item.options[item.correct]}
                      </p>
                    )}
                    {!correct && item.kind === "multi" && (
                      <p className="mt-2 text-[14.5px] text-ink-soft">
                        الإجابة الصحيحة: {item.correct.map((value) => item.options[value]).join(" — ")}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-6">
      <div>
        <div className="flex items-center justify-between text-[13px] text-ink-soft">
          <span>
            سؤال {index + 1} من {questions.length}
          </span>
          <span>{question.kind === "multi" ? "أكتر من إجابة" : "إجابة واحدة"}</span>
        </div>
        <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-paper-2">
          <div
            className="h-full rounded-full bg-green transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="rounded-[26px] border border-line bg-card p-6 md:p-8">
        <p className="text-[18px] leading-[1.9] text-ink">{question.prompt}</p>

        <div className="mt-6">
          <Options
            question={question}
            answer={answer}
            revealed={revealed}
            disabled={revealed}
            onSelect={select}
          />
        </div>

        {revealed && <Feedback question={question} answer={answer} />}

        <div className="mt-6 flex items-center justify-between gap-3">
          <p className="text-[13.5px] text-ink-soft">
            {question.kind === "multi" && !revealed ? "اختار كل الإجابات الصح، وبعدين اضغط تحقق." : ""}
          </p>
          {question.kind === "multi" && !revealed ? (
            <button
              type="button"
              disabled={!Array.isArray(answer) || answer.length === 0}
              onClick={() => setChecked((current) => ({ ...current, [question.id]: true }))}
              className="btn btn-primary px-6 py-3 text-[15px] disabled:opacity-40"
            >
              تحقق
            </button>
          ) : revealed ? (
            <button type="button" onClick={next} className="btn btn-primary px-6 py-3 text-[15px]">
              {index === questions.length - 1 ? "شوف النتيجة" : "السؤال التالي"}
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}
