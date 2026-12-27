"use client";

import { useState } from "react";
import type { AssessmentPeriod, AssessmentQuestion, LessonAssessments } from "@/data/assessments/types";

const letters = ["أ", "ب", "جـ", "د", "هـ"];

function toAr(n: number) {
  return String(n).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[Number(d)]);
}

function QuestionCard({ question, index }: { question: AssessmentQuestion; index: number }) {
  const [open, setOpen] = useState(false);
  const isMcq = question.kind === "mcq";

  return (
    <article className="rounded-[24px] border border-line bg-card p-5 md:p-6">
      <div className="flex items-start gap-3">
        <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-line bg-paper-2 font-display text-[12px] text-gold">
          {toAr(index + 1)}
        </span>

        <div className="min-w-0 flex-1">
          <p className="text-[15.5px] leading-[1.95] text-ink">{question.prompt}</p>

          {isMcq && question.options && (
            <ul className="mt-3.5 grid gap-2">
              {question.options.map((option, optionIndex) => {
                const isCorrect = open && optionIndex === question.correct;
                return (
                  <li
                    key={optionIndex}
                    className={`flex items-start gap-2.5 rounded-2xl border px-3.5 py-2.5 text-[14.5px] leading-[1.85] transition ${
                      isCorrect
                        ? "border-green/60 bg-paper-2/70 text-ink"
                        : "border-line/80 bg-paper/40 text-ink-soft"
                    }`}
                  >
                    <span
                      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] ${
                        isCorrect ? "bg-green text-paper" : "bg-paper-2 text-ink-soft"
                      }`}
                    >
                      {letters[optionIndex]}
                    </span>
                    <span className={isCorrect ? "font-medium text-ink" : ""}>{option}</span>
                    {isCorrect && <span className="ms-auto shrink-0 text-[11.5px] text-green">صح</span>}
                  </li>
                );
              })}
            </ul>
          )}

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            className={`mt-3.5 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[13px] transition ${
              open
                ? "border-line bg-paper-2/60 text-ink-soft hover:border-ink-soft"
                : "border-green/40 bg-green text-paper hover:bg-green-2"
            }`}
          >
            {open ? "اخفي الإجابة" : "شوف الإجابة"}
          </button>

          {open && (
            <div className="mt-3 rounded-2xl border border-green/25 bg-paper-2/45 p-4">
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-[11.5px] text-green">
                  {isMcq ? "الإجابة الصح" : "الإجابة النموذجية"}
                </p>
                {question.suggested && (
                  <span className="rounded-full bg-gold/15 px-2.5 py-0.5 text-[11px] text-gold">
                    إجابة مقترحة
                  </span>
                )}
              </div>
              <p className="mt-2 text-[14.5px] leading-[1.95] text-ink">{question.answer}</p>
              {question.note && (
                <p className="mt-2 text-[12px] leading-[1.8] text-ink-soft">{question.note}</p>
              )}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

function PeriodBlock({ period }: { period: AssessmentPeriod }) {
  return (
    <section id={period.id} className="scroll-mt-28">
      <div className="flex flex-wrap items-center gap-3">
        <h2 className="text-[24px] leading-snug md:text-[28px]">{period.label}</h2>
        {period.subtitle && (
          <span className="rounded-full border border-line bg-card px-3 py-1 text-[12px] text-gold">
            {period.subtitle}
          </span>
        )}
      </div>

      <div className="mt-5 grid gap-4">
        {period.groups.map((group, groupIndex) => (
          <div key={`${group.title}-${groupIndex}`}>
            <div className="flex flex-wrap items-baseline gap-2 px-1">
              <p className="font-display text-[16px] text-ink">{group.title}</p>
              {group.note && <p className="text-[12.5px] text-ink-soft">{group.note}</p>}
            </div>
            <div className="mt-2.5 grid gap-3">
              {group.questions.map((question, index) => (
                <QuestionCard key={index} question={question} index={index} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function AssessmentList({ data }: { data: LessonAssessments }) {
  return (
    <div className="grid gap-12">
      {data.periods.map((period) => (
        <PeriodBlock key={period.id} period={period} />
      ))}
    </div>
  );
}
