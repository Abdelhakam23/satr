"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { LessonMeta } from "@/data/curriculum";
import { readLessonState } from "@/lib/progress";

function toAr(n: number) {
  return String(n).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[Number(d)]);
}

type ChapterLessonsProps = {
  chapter: string;
  lessons: LessonMeta[];
  current?: string;
};

export function ChapterLessons({ chapter, lessons, current }: ChapterLessonsProps) {
  const [progress, setProgress] = useState<Record<string, number>>({});

  useEffect(() => {
    const map: Record<string, number> = {};
    lessons.forEach((item) => {
      const saved = readLessonState(item.slug);
      if (saved) map[item.slug] = saved.pct;
    });
    setProgress(map);
  }, [lessons]);

  return (
    <nav aria-label="دروس الفصل" className="grid gap-1">
      {lessons.map((item) => {
        const pct = progress[item.slug] ?? 0;
        const finished = pct >= 100;
        const isCurrent = item.slug === current;

        return (
          <Link
            key={item.slug}
            href={`/chapter/${chapter}/lesson/${item.slug}/`}
            aria-current={isCurrent ? "page" : undefined}
            className={`flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-[13.5px] transition ${
              isCurrent
                ? "bg-paper-2/70 text-ink"
                : "text-ink-soft hover:bg-paper-2/50 hover:text-green"
            }`}
          >
            <span
              className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10.5px] ${
                finished
                  ? "bg-green text-paper"
                  : isCurrent
                    ? "border border-green/50 text-green"
                    : "bg-paper-2 text-ink-soft"
              }`}
            >
              {finished ? "✓" : item.number}
            </span>
            <span className="min-w-0 flex-1 leading-[1.6]">{item.title}</span>
            {finished ? (
              <span className="shrink-0 text-[11px] text-green">خلصت</span>
            ) : pct > 0 ? (
              <span className="shrink-0 text-[11px] text-gold">{toAr(pct)}٪</span>
            ) : null}
          </Link>
        );
      })}
    </nav>
  );
}
