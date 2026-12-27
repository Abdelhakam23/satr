"use client";

import { useRef, useState } from "react";
import { addPoints, praiseFor } from "@/lib/progress";

type Props = {
  slug: string;
  prompt: string;
  options: string[];
  correct: number;
  reason: string;
};

export function InlineCheck({ slug, prompt, options, correct, reason }: Props) {
  const awarded = useRef(false);
  const [picked, setPicked] = useState<number | null>(null);
  const answered = picked !== null;
  const isRight = picked === correct;

  return (
    <section className="rounded-[24px] border border-line bg-card px-5 py-5 md:px-6 md:py-6">
      <p className="flex items-center gap-2 text-[12.5px] font-medium text-gold">
        <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-gold" />
        جرب بنفسك
      </p>

      <p className="mt-2.5 text-[16.5px] leading-[1.95]">{prompt}</p>

      <div className="mt-4 flex flex-wrap gap-2.5">
        {options.map((option, index) => {
          const chosen = picked === index;
          const showRight = answered && index === correct;
          const showWrong = answered && chosen && index !== correct;

          return (
            <button
              key={option}
              type="button"
              disabled={answered}
              onClick={() => {
                setPicked(index);
                if (index === correct && !awarded.current) {
                  awarded.current = true;
                  addPoints(slug, 10);
                }
              }}
              className={`rounded-full border px-5 py-2.5 text-[14.5px] transition-all duration-200 ${
                showRight
                  ? "border-green state-ok"
                  : showWrong
                    ? "border-terra state-bad"
                    : answered
                      ? "border-line text-ink-soft opacity-60"
                      : "border-line text-ink hover:-translate-y-0.5 hover:border-green/40 hover:text-green"
              }`}
            >
              {option}
            </button>
          );
        })}
      </div>

      {answered && (
        <div className="mt-4 rounded-2xl border border-line bg-paper-2/50 px-4 py-3.5">
          <p className={`text-[13.5px] font-medium ${isRight ? "text-ok" : "text-bad"}`}>
            {isRight ? praiseFor(prompt) : "لسه مش هي"}
          </p>
          <p className="mt-1.5 text-[15px] leading-[1.9] text-ink-soft">{reason}</p>
          <button
            type="button"
            onClick={() => setPicked(null)}
            className="mt-2.5 text-[13px] text-green transition hover:text-green-2"
          >
            جرّب تاني
          </button>
        </div>
      )}
    </section>
  );
}
