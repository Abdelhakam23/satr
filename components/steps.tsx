"use client";

import { useState } from "react";

type Props = {
  title: string;
  intro?: string;
  steps: string[];
  result: string;
};

export function Steps({ title, intro, steps, result }: Props) {
  const [shown, setShown] = useState(1);
  const finished = shown >= steps.length + 1;
  const revealed = shown > steps.length;

  return (
    <section className="rounded-[24px] border border-line bg-card px-5 py-5 md:px-7 md:py-7">
      <p className="flex items-center gap-2 text-[12.5px] font-medium text-gold">
        <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-gold" />
        خطوة خطوة
      </p>
      <h4 className="mt-2 font-display text-[21px] leading-snug">{title}</h4>
      {intro && <p className="mt-2 text-[15.5px] leading-[1.95] text-ink-soft">{intro}</p>}

      <ol className="mt-4 grid gap-2.5">
        {steps.slice(0, Math.min(shown, steps.length)).map((step, index) => (
          <li
            key={index}
            className={`flex gap-3 rounded-2xl border border-line/70 bg-paper-2/40 px-4 py-3 transition-opacity duration-300 ${
              index === Math.min(shown, steps.length) - 1 ? "step-new" : ""
            }`}
          >
            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-paper-2 font-display text-[13px] text-gold">
              {index + 1}
            </span>
            <span className="text-[15.5px] leading-[1.9] text-ink">{step}</span>
          </li>
        ))}
      </ol>

      {revealed && (
        <div className="mt-4 rounded-2xl border border-green/30 state-ok px-4 py-4">
          <p className="text-[12.5px] font-medium text-ok">الناتج</p>
          <p className="mt-1.5 text-[15.5px] leading-[1.9] text-ink">{result}</p>
        </div>
      )}

      <div className="mt-4 flex flex-wrap items-center gap-3">
        {!finished ? (
          <button
            type="button"
            onClick={() => setShown((current) => current + 1)}
            className="btn btn-primary px-5 py-2.5 text-[14px]"
          >
            {shown >= steps.length ? "وريني الناتج" : "الخطوة اللي بعدها"}
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setShown(1)}
            className="text-[13px] text-green transition hover:text-green-2"
          >
            من الأول تاني
          </button>
        )}
        <span className="text-[12.5px] text-ink-soft">
          {Math.min(shown, steps.length)} من {steps.length}
        </span>
      </div>
    </section>
  );
}
