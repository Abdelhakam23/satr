"use client";

import { useEffect, useRef, useState } from "react";
import { addPoints, readLessonState, readPoints, writeLessonState } from "@/lib/progress";

type Item = { id: string; title: string };

export function LessonPoints({ slug }: { slug: string }) {
  const [points, setPoints] = useState(0);

  useEffect(() => {
    setPoints(readPoints(slug));
    const onPoints = (event: Event) => {
      const detail = (event as CustomEvent<{ slug: string; total: number }>).detail;
      if (detail?.slug === slug) setPoints(detail.total);
    };
    window.addEventListener("satr:points", onPoints);
    return () => window.removeEventListener("satr:points", onPoints);
  }, [slug]);

  return (
    <span className="rounded-full border border-gold/40 bg-gold/[0.08] px-3.5 py-1.5 text-[13px] text-ink">
      نقطتك <span className="font-display text-[14px] text-gold">{points}</span>
    </span>
  );
}

export function LessonProgress({ slug, items }: { slug: string; items: Item[] }) {
  const [pct, setPct] = useState(0);
  const [celebrate, setCelebrate] = useState(false);
  const done = useRef(false);
  const maxPct = useRef(0);

  useEffect(() => {
    const saved = readLessonState(slug);
    if (saved) {
      maxPct.current = saved.pct;
      setPct(saved.pct);
    }
  }, [slug]);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.scrollY + window.innerHeight * 0.55;
      let reached = 0;
      let lastId = items[0]?.id ?? "";
      let lastTitle = items[0]?.title ?? "";
      items.forEach((item, index) => {
        const node = document.getElementById(item.id);
        if (!node) return;
        if (node.offsetTop <= line) {
          reached = index + 1;
          lastId = item.id;
          lastTitle = item.title;
        }
      });
      const next = Math.round((reached / Math.max(items.length, 1)) * 100);
      if (next > maxPct.current) {
        maxPct.current = next;
        setPct(next);
        if (lastId) writeLessonState(slug, { pct: next, lastId, lastTitle, at: Date.now() });
      }
      if (next >= 100 && !done.current) {
        done.current = true;
        setCelebrate(true);
        window.setTimeout(() => setCelebrate(false), 3200);
      }
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [items, slug]);

  return (
    <>
      <div className="fixed inset-x-0 top-[70px] z-30 h-[3px] bg-line/40">
        <div
          className="h-full bg-gold transition-[width] duration-500 ease-out"
          style={{ width: `${pct}%` }}
        />
      </div>

      {celebrate && (
        <div className="star-field pointer-events-none fixed inset-0 z-40 flex items-center justify-center">
          <div className="relative h-40 w-56">
            {[0, 1, 2, 3, 4].map((index) => (
              <span
                key={index}
                className="star absolute text-gold"
                style={{ left: `${12 + index * 18}%`, top: `${28 + (index % 3) * 16}%`, animationDelay: `${index * 0.12}s` }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2.6 14.6 9l6.8.5-5.2 4.4 1.6 6.6L12 16.9 6.2 20.5l1.6-6.6L2.6 9.5 9.4 9z" />
                </svg>
              </span>
            ))}
            <p className="star-note absolute inset-x-0 bottom-0 flex justify-center">
              <span className="rounded-full border border-line bg-card/95 px-3.5 py-1.5 text-[13px] text-ink">
                خلّصت الدرس
              </span>
            </p>
          </div>
        </div>
      )}
    </>
  );
}

export function LessonResume({ slug, items }: { slug: string; items: Item[] }) {
  const [state, setState] = useState<{ lastId: string; lastTitle: string; pct: number } | null>(null);
  const [closed, setClosed] = useState(false);

  useEffect(() => {
    const saved = readLessonState(slug);
    if (saved && saved.pct >= 8 && saved.pct < 100) setState(saved);
  }, [slug]);

  if (!state || closed) return null;

  const go = () => {
    const node = document.getElementById(state.lastId);
    if (node) window.scrollTo({ top: node.offsetTop - 96, behavior: "smooth" });
    setClosed(true);
  };

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-[20px] border border-gold/30 bg-gold/[0.06] px-4 py-3">
      <p className="text-[14px] leading-[1.8] text-ink">
        وقفت عند «{state.lastTitle}» — فاضل شوية وتخلص.
      </p>
      <div className="flex items-center gap-3">
        <button type="button" onClick={go} className="btn btn-primary px-4 py-2 text-[13px]">
          كمّل من هنا
        </button>
        <button type="button" onClick={() => setClosed(true)} className="text-[13px] text-ink-soft">
          مش دلوقتي
        </button>
      </div>
    </div>
  );
}
