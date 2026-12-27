"use client";

import { useEffect, useRef, useState } from "react";

export function TableScroll({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: false, end: false });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const update = () => {
      const max = el.scrollWidth - el.clientWidth;
      const pos = Math.abs(el.scrollLeft);
      setEdges({ start: pos > 4, end: max - pos > 4 });

      const first = el.querySelector("th, td");
      if (first) {
        el.style.scrollPaddingInlineStart = `${Math.round(first.getBoundingClientRect().width)}px`;
      }

      const row = el.querySelector("tr");
      const cols = row ? row.children.length : 0;
      el.style.setProperty("--table-min", cols <= 2 ? "0px" : `${148 + 256 * (cols - 1)}px`);
    };

    update();
    el.addEventListener("scroll", update, { passive: true });
    const observer = new ResizeObserver(update);
    observer.observe(el);

    return () => {
      el.removeEventListener("scroll", update);
      observer.disconnect();
    };
  }, []);

  return (
    <div className="book-scroll" data-scrolled={edges.start}>
      <div ref={ref} className="book-scroll__inner">
        {children}
      </div>
      <span aria-hidden="true" className="book-scroll__fade book-scroll__fade--end" data-show={edges.end} />
    </div>
  );
}
