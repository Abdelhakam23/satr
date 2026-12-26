type LessonIndexProps = {
  items: { id: string; title: string }[];
};

export function LessonIndex({ items }: LessonIndexProps) {
  return (
    <ol className="lesson-index grid gap-0.5">
      {items.map((item, index) => (
        <li key={item.id}>
          <a
            href={`#${item.id}`}
            className="flex gap-2.5 rounded-xl px-2 py-1.5 text-[13.5px] text-ink-soft transition-colors hover:bg-paper-2/60 hover:text-green"
          >
            <span className="w-4 shrink-0 font-display text-[12px] leading-[1.9] text-gold/80">{index + 1}</span>
            <span className="leading-[1.7]">{item.title}</span>
          </a>
        </li>
      ))}
    </ol>
  );
}
