import type { Exercise } from "@/data/types";
import { AnswerBox } from "./blocks";

export function ExerciseCard({ exercise, index }: { exercise: Exercise; index: number }) {
  return (
    <article className="rounded-[26px] border border-line bg-card p-6 md:p-7">
      <div className="flex items-start justify-between gap-4">
        <p className="text-[16.5px] leading-[1.95] text-ink">
          <span className="me-2 font-display text-[15px] text-gold">{index + 1}.</span>
          {exercise.prompt}
        </p>
        <span className="mt-1 hidden shrink-0 rounded-full bg-paper-2 px-3 py-1 text-[11.5px] text-gold sm:block">
          من الكتاب
        </span>
      </div>

      {exercise.text && (
        <p className="mt-4 rounded-2xl bg-paper/70 px-4 py-3.5 text-[15.5px] leading-[2] text-ink">
          {exercise.text}
        </p>
      )}

      {exercise.items && (
        <ul className="mt-4 grid gap-2">
          {exercise.items.map((item, itemIndex) => (
            <li
              key={itemIndex}
              className="rounded-xl bg-paper/50 px-4 py-2.5 text-[15.5px] leading-[1.9] text-ink"
            >
              {item}
            </li>
          ))}
        </ul>
      )}

      <AnswerBox lines={[exercise.answer]} />
    </article>
  );
}
