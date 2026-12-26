"use client";

import { useState } from "react";
import Link from "next/link";
import type { Answer, Exam } from "@/data/types";
import { isCorrect, scoreOf } from "@/lib/grade";
import { Options } from "./options";

type ExamRunnerProps = {
  exam: Exam;
  lessonHref: string;
};

export function ExamRunner({ exam, lessonHref }: ExamRunnerProps) {
  const questions = exam.groups.flatMap((group) => group.questions);
  const [answers, setAnswers] = useState<Record<string, Answer>>({});
  const [submitted, setSubmitted] = useState(false);
  const score = scoreOf(questions, answers);
  const answeredCount = questions.filter((question) => {
    const value = answers[question.id];
    if (Array.isArray(value)) return value.length > 0;
    return value !== undefined && value !== null && value !== "";
  }).length;

  function setAnswer(id: string, value: Answer) {
    setAnswers((current) => ({ ...current, [id]: value }));
  }

  function restart() {
    setAnswers({});
    setSubmitted(false);
  }

  let counter = 0;

  return (
    <div className="grid gap-8">
      {submitted && (
        <div className="rounded-[26px] border border-line bg-green p-7 text-paper md:p-8">
          <p className="text-[13px] text-paper/70">الدرجة الموضوعية</p>
          <p className="mt-2 font-display text-[46px] leading-none">
            {score.correct} من {score.total}
          </p>
          <p className="mt-3 max-w-[52ch] text-[15px] leading-[1.9] text-paper/80">
            الأسئلة المقالية بتظهرلك تحت بإجابتها النموذجية عشان تقارنها بإجابتك. قارن النقط اللي
            كتبتها مع النقط اللي في الإجابة، وشوف اللي ناقص.
          </p>
        </div>
      )}

      {exam.groups.map((group) => (
        <section key={group.title} className="grid gap-4">
          <div>
            <h2 className="font-display text-[24px] text-ink">{group.title}</h2>
            {group.note && <p className="mt-1 text-[14px] text-ink-soft">{group.note}</p>}
          </div>

          {group.questions.map((question) => {
            counter += 1;
            const number = counter;
            const value = answers[question.id] ?? null;
            const graded = submitted && question.kind !== "open";
            const correct = graded && isCorrect(question, value);

            return (
              <div key={question.id} className="rounded-[24px] border border-line bg-card p-6">
                <div className="flex items-start justify-between gap-4">
                  <p className="text-[17px] leading-[1.95] text-ink">
                    <span className="me-2 font-display text-[15px] text-gold">{number}.</span>
                    {question.prompt}
                  </p>
                  {graded && (
                    <span
                      className={`mt-1 shrink-0 rounded-full px-3 py-1 text-[12.5px] ${
                        correct ? "bg-[#e8f0e9] text-green" : "bg-[#f8e7e1] text-terra"
                      }`}
                    >
                      {correct ? "صح" : "خطأ"}
                    </span>
                  )}
                </div>

                <div className="mt-5">
                  {question.kind === "open" ? (
                    <textarea
                      value={typeof value === "string" ? value : ""}
                      onChange={(event) => setAnswer(question.id, event.target.value)}
                      disabled={submitted}
                      rows={4}
                      placeholder="اكتب إجابتك هنا"
                      className="w-full rounded-2xl border border-line bg-paper/60 px-4 py-3 text-[16px] leading-[1.9] text-ink placeholder:text-ink-soft/60 disabled:opacity-70"
                    />
                  ) : (
                    <Options
                      question={question}
                      answer={value}
                      revealed={submitted}
                      disabled={submitted}
                      onSelect={(next) => setAnswer(question.id, next)}
                    />
                  )}
                </div>

                {submitted && question.kind === "open" && (
                  <div className="mt-4 rounded-2xl border border-green/30 bg-[#e8f0e9] px-4 py-4">
                    <p className="text-[13px] font-medium text-green">الإجابة النموذجية</p>
                    <div className="mt-2 space-y-2">
                      {question.answer.split("\n").map((line, index) => (
                        <p key={index} className="text-[15.5px] leading-[1.95] text-ink">
                          {line}
                        </p>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </section>
      ))}

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-[24px] border border-line bg-card px-6 py-5">
        <p className="text-[14.5px] text-ink-soft">
          {`جاوبت على ${answeredCount} من ${questions.length} سؤال.`}
        </p>
        <div className="flex flex-wrap gap-3">
          {submitted ? (
            <>
              <button type="button" onClick={restart} className="btn btn-primary px-6 py-3 text-[15px]">
                أعد المحاولة
              </button>
              <Link href={lessonHref} className="btn btn-ghost px-6 py-3 text-[15px]">
                ارجع للفصل
              </Link>
            </>
          ) : (
            <button
              type="button"
              onClick={() => {
                setSubmitted(true);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="btn btn-primary px-7 py-3 text-[15px]"
            >
              سلّم الامتحان
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
