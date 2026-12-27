import type { Block } from "@/data/types";
import { InlineCheck } from "./inline-check";
import { Steps } from "./steps";
import { Diagram } from "./diagrams";
import { Challenge } from "./challenge";

const letters = ["أ", "ب", "جـ", "د", "هـ", "و"];

export function AnswerBox({ lines }: { lines: string[] }) {
  return (
    <details className="group mt-5 rounded-2xl border border-line bg-paper/70 px-4 py-3">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[14px] font-medium text-green">
        <span>اعرض الإجابة</span>
        <span className="text-[18px] leading-none text-gold transition group-open:rotate-45">+</span>
      </summary>
      <div className="mt-4 space-y-2.5 border-t border-line/70 pt-4">
        {lines.map((line, index) => (
          <p key={index} className="text-[15.5px] leading-[1.95] text-ink">
            {line}
          </p>
        ))}
      </div>
    </details>
  );
}

function BookBlock({ block }: { block: Extract<Block, { kind: "book" }> }) {
  return (
    <section className="rounded-[24px] border border-line bg-card p-6 md:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h4 className="font-display text-[21px] text-ink">{block.title}</h4>
        <span className="rounded-full bg-paper-2 px-3 py-1 text-[12px] font-medium text-gold">
          من كتاب الوزارة
        </span>
      </div>

      {block.text && (
        <p className="mt-4 text-[16.5px] leading-[2] text-ink">{block.text}</p>
      )}

      {block.items && (
        <ol className="mt-4 grid gap-4">
          {block.items.map((item, index) => (
            <li key={index} className="rounded-2xl bg-paper/60 p-4">
              <p className="text-[16px] leading-[1.95] text-ink">
                <span className="me-2 font-display text-[15px] text-gold">{index + 1}.</span>
                {item.text}
              </p>
              {item.options && (
                <ul className="mt-3 grid gap-2">
                  {item.options.map((option, optionIndex) => (
                    <li key={optionIndex} className="flex gap-2.5 text-[15px] leading-[1.85] text-ink-soft">
                      <span className="mt-[3px] flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-line text-[11px] text-green">
                        {letters[optionIndex]}
                      </span>
                      <span>{option}</span>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ol>
      )}

      {block.note && (
        <p className="mt-4 rounded-2xl bg-paper-2/70 px-4 py-3 text-[14.5px] leading-[1.85] text-ink-soft">
          {block.note}
        </p>
      )}

      {block.answer && <AnswerBox lines={block.answer} />}
    </section>
  );
}

function ConceptBlock({ block }: { block: Extract<Block, { kind: "concept" }> }) {
  return (
    <section className="rounded-[24px] border border-line bg-card p-6 md:p-7">
      <h4 className="font-display text-[24px] leading-snug text-ink">{block.title}</h4>
      {block.en && (
        <p dir="ltr" className="mt-1 text-right text-[12.5px] font-medium text-gold">
          {block.en}
        </p>
      )}
      <p className="mt-4 border-s-2 border-gold bg-paper/70 px-4 py-3 text-[16px] leading-[1.95] text-ink">
        {block.definition}
      </p>
      <div className="mt-4 space-y-3">
        {block.body.map((paragraph, index) => (
          <p key={index} className="text-[16.5px] leading-[1.95] text-ink">
            {paragraph}
          </p>
        ))}
      </div>
    </section>
  );
}

export function Blocks({ blocks, slug }: { blocks: Block[]; slug: string }) {
  return (
    <div className="grid gap-6">
      {blocks.map((block, index) => {
        if (block.kind === "p") {
          return <p key={index}>{block.text}</p>;
        }

        if (block.kind === "list") {
          return (
            <ul key={index}>
              {block.items.map((item, itemIndex) => (
                <li key={itemIndex}>{item}</li>
              ))}
            </ul>
          );
        }

        if (block.kind === "table") {
          return (
            <div key={index}>
              <div className="hidden md:block -mx-1 overflow-x-auto px-1 pb-1">
                <table className="book-table min-w-[640px]">
                  <thead>
                    <tr>
                      {block.head.map((cell) => (
                        <th key={cell}>{cell}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {block.rows.map((row, rowIndex) => (
                      <tr key={rowIndex}>
                        {row.map((cell, cellIndex) => (
                          <td key={cellIndex} className={cellIndex === 0 ? "font-medium text-green" : ""}>
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="grid gap-3 md:hidden">
                {block.rows.map((row, rowIndex) => (
                  <div key={rowIndex} className="rounded-[18px] border border-line bg-card px-4 py-3.5">
                    <p className="font-display text-[15.5px] leading-snug text-green">{row[0]}</p>
                    {block.head.slice(1).map((head, headIndex) => {
                      const cell = row[headIndex + 1];
                      if (!cell) return null;
                      return (
                        <div key={head} className="mt-2.5">
                          <p className="text-[11.5px] text-gold">{head}</p>
                          <p className="mt-1 text-[14px] leading-[1.85] text-ink-soft">{cell}</p>
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          );
        }

        if (block.kind === "callout") {
          return (
            <aside
              key={index}
              className="rounded-[22px] border border-line bg-paper-2/60 px-5 py-5 md:px-6"
            >
              <p className="flex items-center gap-2 text-[13px] font-medium text-gold">
                <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                {block.title}
              </p>
              <p className="mt-2 text-[17px] leading-[1.95] text-ink">{block.text}</p>
            </aside>
          );
        }

        if (block.kind === "concept") {
          return <ConceptBlock key={index} block={block} />;
        }

        if (block.kind === "check") {
          return (
            <InlineCheck
              key={index}
              slug={slug}
              prompt={block.prompt}
              options={block.options}
              correct={block.correct}
              reason={block.reason}
            />
          );
        }

        if (block.kind === "caution") {
          return (
            <aside
              key={index}
              className="rounded-[20px] border border-gold/30 bg-gold/[0.07] px-5 py-4"
            >
              <p className="flex items-center gap-2 text-[12.5px] font-medium text-gold">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round">
                  <path d="M12 8.4v5" />
                  <circle cx="12" cy="17" r="0.9" fill="currentColor" stroke="none" />
                  <path d="M12 3.6 21 20H3z" />
                </svg>
                {block.title}
              </p>
              <p className="mt-2 text-[15.5px] leading-[1.95] text-ink">{block.text}</p>
            </aside>
          );
        }

        if (block.kind === "figure") {
          return <Diagram key={index} name={block.name} />;
        }

        if (block.kind === "challenge") {
          return <Challenge key={index} block={block} slug={slug} />;
        }

        if (block.kind === "steps") {
          return <Steps key={index} title={block.title} intro={block.intro} steps={block.steps} result={block.result} />;
        }

        return <BookBlock key={index} block={block} />;
      })}
    </div>
  );
}
