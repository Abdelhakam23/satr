"use client";

import { useMemo, useState } from "react";
import type { Block } from "@/data/types";
import { addPoints, praiseFor } from "@/lib/progress";

type ChallengeBlock = Extract<Block, { kind: "challenge" }>;

export function Challenge({ block, slug }: { block: ChallengeBlock; slug: string }) {
  const [solved, setSolved] = useState(false);
  const [nudge, setNudge] = useState("");

  const win = () => {
    if (solved) return;
    setSolved(true);
    setNudge("");
    addPoints(slug, 15);
  };

  return (
    <section className="rounded-[24px] border border-gold/30 bg-gold/[0.05] px-5 py-5 md:px-6">
      <p className="flex items-center gap-2 text-[12.5px] font-medium text-gold">
        <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-gold" />
        تحدي صغير
      </p>
      <h4 className="mt-2 text-[17px] leading-[1.8] text-ink">{block.title}</h4>
      <p className="mt-1.5 text-[15px] leading-[1.9] text-ink-soft">{block.prompt}</p>

      <div className="mt-4">
        {block.mode === "pick" && (
          <Pick block={block} solved={solved} onSolve={win} setNudge={setNudge} />
        )}
        {block.mode === "order" && (
          <Order block={block} solved={solved} onSolve={win} setNudge={setNudge} />
        )}
        {block.mode === "match" && (
          <Match block={block} solved={solved} onSolve={win} setNudge={setNudge} />
        )}
      </div>

      {solved ? (
        <p className="mt-4 text-[13.5px] font-medium text-ok">
          {praiseFor(block.title)} — خلّصت التحدي.
        </p>
      ) : (
        nudge && <p className="mt-3 text-[13.5px] text-ink-soft">{nudge}</p>
      )}
    </section>
  );
}

function Pick({
  block,
  solved,
  onSolve,
  setNudge,
}: {
  block: Extract<ChallengeBlock, { mode: "pick" }>;
  solved: boolean;
  onSolve: () => void;
  setNudge: (value: string) => void;
}) {
  const [picked, setPicked] = useState<number | null>(null);

  const choose = (index: number) => {
    if (solved) return;
    setPicked(index);
    if (index === block.correct) onSolve();
    else setNudge("مش دي — بص في الخيارات تاني وجرّب.");
  };

  return (
    <div className="flex flex-wrap gap-2.5">
      {block.options.map((option, index) => {
        const right = solved && index === block.correct;
        const wrong = !solved && picked === index;
        return (
          <button
            key={option}
            type="button"
            onClick={() => choose(index)}
            className={`rounded-full border px-4 py-2.5 text-[14px] transition ${
              right
                ? "border-green state-ok"
                : wrong
                  ? "border-terra state-bad"
                  : "border-line text-ink hover:border-green/40 hover:text-green"
            }`}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
}

function Order({
  block,
  solved,
  onSolve,
  setNudge,
}: {
  block: Extract<ChallengeBlock, { mode: "order" }>;
  solved: boolean;
  onSolve: () => void;
  setNudge: (value: string) => void;
}) {
  const shown = useMemo(() => block.items.map((item, index) => ({ item, index })).reverse(), [block.items]);
  const [picked, setPicked] = useState<number[]>([]);

  const choose = (original: number) => {
    if (solved) return;
    if (original === picked.length) {
      const next = [...picked, original];
      setPicked(next);
      if (next.length === block.items.length) onSolve();
    } else {
      setNudge("الترتيب مش مظبوط لسه — فكر في أول خطوة وجرّب.");
    }
  };

  return (
    <div className="grid gap-2.5">
      {shown.map(({ item, index }) => {
        const position = picked.indexOf(index);
        const locked = position >= 0;
        return (
          <button
            key={item}
            type="button"
            onClick={() => choose(index)}
            className={`flex items-center justify-between gap-3 rounded-2xl border px-4 py-2.5 text-start text-[14px] transition ${
              locked
                ? "border-green state-ok"
                : "border-line text-ink hover:border-green/40 hover:text-green"
            }`}
          >
            <span>{item}</span>
            <span className="font-display text-[12px] text-gold">{locked ? position + 1 : ""}</span>
          </button>
        );
      })}
    </div>
  );
}

function Match({
  block,
  solved,
  onSolve,
  setNudge,
}: {
  block: Extract<ChallengeBlock, { mode: "match" }>;
  solved: boolean;
  onSolve: () => void;
  setNudge: (value: string) => void;
}) {
  const rights = useMemo(() => block.pairs.map((pair) => pair.right).reverse(), [block.pairs]);
  const [selected, setSelected] = useState<string | null>(null);
  const [matched, setMatched] = useState<string[]>([]);

  const pickRight = (right: string) => {
    if (solved || matched.includes(right)) return;
    if (!selected) {
      setNudge("اختار من العمود الأول الأول.");
      return;
    }
    const pair = block.pairs.find((item) => item.left === selected);
    if (pair && pair.right === right) {
      const next = [...matched, right];
      setMatched(next);
      setSelected(null);
      if (next.length === block.pairs.length) onSolve();
    } else {
      setNudge("مش متطابقين — جرّب تاني.");
    }
  };

  return (
    <div className="grid grid-cols-2 gap-2.5">
      <div className="grid gap-2.5">
        {block.pairs.map((pair) => (
          <button
            key={pair.left}
            type="button"
            onClick={() => {
              if (solved) return;
              setSelected(pair.left);
              setNudge("");
            }}
            className={`rounded-2xl border px-3 py-2.5 text-[13.5px] transition ${
              matched.includes(pair.right)
                ? "border-green state-ok"
                : selected === pair.left
                  ? "border-gold text-gold"
                  : "border-line text-ink"
            }`}
          >
            {pair.left}
          </button>
        ))}
      </div>
      <div className="grid gap-2.5">
        {rights.map((right) => (
          <button
            key={right}
            type="button"
            onClick={() => pickRight(right)}
            className={`rounded-2xl border px-3 py-2.5 text-[13.5px] transition ${
              matched.includes(right) ? "border-green state-ok" : "border-line text-ink"
            }`}
          >
            {right}
          </button>
        ))}
      </div>
    </div>
  );
}
