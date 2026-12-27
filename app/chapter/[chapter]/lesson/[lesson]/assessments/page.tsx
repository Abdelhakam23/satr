import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { assessments } from "@/data/assessments";
import { lessons } from "@/data/lessons";
import { getChapter } from "@/data/curriculum";
import { AssessmentList } from "@/components/assessment-list";
import { LessonTabBar } from "@/components/lesson-tabs";
import { ChapterLessons } from "@/components/chapter-lessons";
import { questionsLabel } from "@/lib/arabic";

export function generateStaticParams() {
  return Object.keys(assessments).map((lesson) => ({ chapter: lesson.split("-")[0], lesson }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ chapter: string; lesson: string }>;
}): Promise<Metadata> {
  const { lesson } = await params;
  const data = assessments[lesson];
  const lessonData = lessons[lesson];
  return {
    title: data && lessonData ? `تقييمات ${lessonData.title} — سطر` : "سطر",
  };
}

export default async function AssessmentsPage({
  params,
}: {
  params: Promise<{ chapter: string; lesson: string }>;
}) {
  const { chapter: chapterSlug, lesson: lessonSlug } = await params;
  const data = assessments[lessonSlug];
  const lesson = lessons[lessonSlug];
  if (!data || !lesson) notFound();

  const chapter = getChapter(chapterSlug);
  const siblings = chapter?.lessons ?? [];
  const position = siblings.findIndex((item) => item.slug === lessonSlug);
  const next = position >= 0 && position < siblings.length - 1 ? siblings[position + 1] : null;
  const allQuestions = data.periods.flatMap((period) => period.groups.flatMap((group) => group.questions));
  const essayCount = allQuestions.filter((question) => question.kind === "essay").length;
  const mcqCount = allQuestions.filter((question) => question.kind === "mcq").length;

  return (
    <>
      <div className="container-page pt-6">
        <nav className="flex flex-wrap items-center gap-2 text-[13px] text-ink-soft">
          <Link href="/" className="transition hover:text-green">
            الرئيسية
          </Link>
          <span className="text-line">/</span>
          <Link href={`/chapter/${chapterSlug}`} className="transition hover:text-green">
            الفصل {chapter?.number}
          </Link>
          <span className="text-line">/</span>
          <span>التقييمات · الدرس {lesson.number}</span>
        </nav>
      </div>

      <LessonTabBar
        chapter={chapterSlug}
        lesson={lessonSlug}
        active="assessments"
        assessmentsCount={allQuestions.length}
      />

      <section className="relative overflow-hidden border-b border-line">
        <div className="paper-grid pointer-events-none absolute inset-0 opacity-50" />
        <div className="glow pointer-events-none absolute -top-52 left-[-6%] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle_at_center,rgba(13,58,44,0.12),transparent_68%)]" />

        <div className="container-page relative py-12 md:py-14">
          <p className="eyebrow">التقييمات الرسمية · الدرس {lesson.number}</p>
          <h1 className="mt-3 max-w-[26ch] text-[31px] leading-[1.25] md:text-[42px]">{lesson.title}</h1>
          <p className="mt-4 max-w-[66ch] text-[17px] leading-[1.95] text-ink-soft">
            أسئلة كتاب «الأداءات والتقييمات» زي ما هي: نفس الترتيب، ونفس الصياغة، ونفس التقسيم — الفترة
            الأولى والفترة الثانية والتقييمات الأسبوعية. كل سؤال وإجابته مخفية لحد ما تدوس «شوف الإجابة».
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-2.5 text-[13px]">
            <span className="rounded-full border border-line bg-card px-3.5 py-1.5 text-ink-soft">
              {questionsLabel(allQuestions.length)}
            </span>
            <span className="rounded-full border border-line bg-card px-3.5 py-1.5 text-ink-soft">
              {essayCount} مقالي · {mcqCount} اختيار من متعدد
            </span>
            <span className="rounded-full border border-line bg-card px-3.5 py-1.5 text-ink-soft">
              من كتاب الوزارة
            </span>
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            {data.periods.map((period) => (
              <a
                key={period.id}
                href={`#${period.id}`}
                className="rounded-full border border-line bg-card px-4 py-2 text-[13px] text-ink-soft transition hover:border-green/40 hover:text-green"
              >
                {period.label}
                {period.subtitle ? ` · ${period.subtitle}` : ""}
              </a>
            ))}
          </div>
        </div>
      </section>

      <div className="container-page py-12 md:py-14">
        <div className="rounded-[24px] border border-line bg-card/70 px-5 py-4 md:px-6">
          <p className="text-[13.5px] leading-[1.9] text-ink-soft">
            الكتاب مش فيه إجابات. الإجابات اللي هنا متكتبة من شرح الكتاب نفسه، وكل إجابة معاها سطر بيقول
            مصدرها. وأي حاجة الكتاب ما بيحسمهاش، هتلاقي عليها شارة «إجابة مقترحة».
          </p>
        </div>

        <div className="mt-10">
          <AssessmentList data={data} />
        </div>

        <div className="mt-12 grid gap-4 border-t border-line pt-8 md:grid-cols-2">
          {next && lessons[next.slug] ? (
            <Link
              href={`/chapter/${chapterSlug}/lesson/${next.slug}/`}
              className="group flex flex-col rounded-[24px] panel px-6 py-5 transition-all duration-300 hover:-translate-y-0.5"
            >
              <span className="flex items-center justify-between text-[12.5px] text-panel-ink/60">
                الدرس اللي بعده
                <span className="transition-transform group-hover:-translate-x-1">←</span>
              </span>
              <span className="mt-2 text-[16.5px] leading-snug">
                {next.number} · {next.title}
              </span>
            </Link>
          ) : (
            <Link
              href={`/chapter/${chapterSlug}/exam`}
              className="group flex flex-col rounded-[24px] panel px-6 py-5 transition-all duration-300 hover:-translate-y-0.5"
            >
              <span className="flex items-center justify-between text-[12.5px] text-panel-ink/60">
                آخر درس في الفصل
                <span className="transition-transform group-hover:-translate-x-1">←</span>
              </span>
              <span className="mt-2 text-[16.5px] leading-snug">امتحان الفصل {chapter?.number}</span>
            </Link>
          )}

          <div className="rounded-[24px] border border-line bg-card px-6 py-5">
            <div className="flex items-center justify-between gap-2">
              <p className="text-[12px] text-gold">كل دروس الفصل {chapter?.number}</p>
              <Link href={`/chapter/${chapterSlug}`} className="text-[11.5px] text-ink-soft transition hover:text-green">
                صفحة الفصل
              </Link>
            </div>
            <div className="mt-3">
              <ChapterLessons chapter={chapterSlug} lessons={siblings} current={lessonSlug} />
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3 text-[13.5px] text-ink-soft">
          <Link href={`/chapter/${chapterSlug}/lesson/${lessonSlug}/`} className="transition hover:text-green">
            رجوع للدرس
          </Link>
          <span className="text-line">/</span>
          <Link href={`/chapter/${chapterSlug}/lesson/${lessonSlug}/quiz`} className="transition hover:text-green">
            اختبار الدرس
          </Link>
          <span className="text-line">/</span>
          <Link href={`/chapter/${chapterSlug}/exam`} className="transition hover:text-green">
            امتحان الفصل {chapter?.number}
          </Link>
        </div>
      </div>
    </>
  );
}
