import Link from "next/link";

function toAr(n: number) {
  return String(n).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[Number(d)]);
}

type LessonTabsProps = {
  chapter: string;
  lesson: string;
  active: "lesson" | "assessments";
  hasAssessments?: boolean;
  assessmentsCount?: number;
};

export function LessonTabs({
  chapter,
  lesson,
  active,
  hasAssessments = true,
  assessmentsCount,
}: LessonTabsProps) {
  const tabs = [
    { key: "lesson" as const, label: "الدرس", href: `/chapter/${chapter}/lesson/${lesson}/`, count: undefined },
    {
      key: "assessments" as const,
      label: "التقييمات",
      href: `/chapter/${chapter}/lesson/${lesson}/assessments/`,
      count: assessmentsCount,
    },
  ];

  return (
    <div
      role="tablist"
      aria-label="أقسام الدرس"
      className="flex w-full items-center gap-1 rounded-full border border-line bg-card p-1 sm:w-auto"
    >
      {tabs.map((tab) => {
        const isActive = tab.key === active;

        if (tab.key === "assessments" && !hasAssessments) {
          return (
            <span
              key={tab.key}
              className="flex flex-1 cursor-default items-center justify-center gap-1.5 rounded-full px-4 py-2 text-[13.5px] text-ink-soft/55 sm:flex-none"
            >
              {tab.label}
              <span className="text-[11px]">قريبًا</span>
            </span>
          );
        }

        return (
          <Link
            key={tab.key}
            href={tab.href}
            role="tab"
            aria-selected={isActive}
            className={`flex flex-1 items-center justify-center gap-1.5 rounded-full px-4 py-2 text-[13.5px] transition sm:flex-none ${
              isActive
                ? "bg-green font-medium text-paper"
                : "text-ink-soft hover:bg-paper-2/70 hover:text-green"
            }`}
          >
            {tab.label}
            {typeof tab.count === "number" && (
              <span
                className={`rounded-full px-1.5 py-0.5 text-[11px] leading-none ${
                  isActive ? "bg-paper/25 text-paper" : "bg-paper-2 text-ink-soft"
                }`}
              >
                {toAr(tab.count)}
              </span>
            )}
          </Link>
        );
      })}
    </div>
  );
}

export function LessonTabBar(props: LessonTabsProps) {
  return (
    <div className="sticky top-[70px] z-20 border-b border-line bg-paper/92 backdrop-blur-md">
      <div className="container-page flex items-center gap-3 py-2.5">
        <LessonTabs {...props} />
        <Link
          href={`/chapter/${props.chapter}`}
          className="ms-auto hidden shrink-0 text-[12.5px] text-ink-soft transition hover:text-green sm:block"
        >
          كل دروس الفصل ←
        </Link>
      </div>
    </div>
  );
}
