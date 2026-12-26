import type { Metadata } from "next";
import Link from "next/link";
import { lessons } from "@/data/lessons";
import { getChapter } from "@/data/curriculum";
import { QuizRunner } from "@/components/quiz-runner";

export function generateStaticParams() {
  return Object.keys(lessons).map((lesson) => ({ chapter: lesson.split("-")[0], lesson }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ chapter: string; lesson: string }>;
}): Promise<Metadata> {
  const { lesson } = await params;
  const data = lessons[lesson];
  return { title: data ? `اختبار ${data.title} — سطر` : "سطر" };
}

export default async function QuizPage({
  params,
}: {
  params: Promise<{ chapter: string; lesson: string }>;
}) {
  const { chapter: chapterSlug, lesson: lessonSlug } = await params;
  const chapter = getChapter(chapterSlug);
  const lesson = lessons[lessonSlug];
  const siblings = chapter?.lessons ?? [];
  const position = siblings.findIndex((item) => item.slug === lessonSlug);
  const next = position >= 0 && position < siblings.length - 1 ? siblings[position + 1] : null;
  const nextHref = next && lessons[next.slug]
    ? `/chapter/${chapterSlug}/lesson/${next.slug}`
    : `/chapter/${chapterSlug}/exam`;

  return (
    <>
      <section className="border-b border-line">
        <div className="container-page py-10 md:py-12">
          <nav className="flex flex-wrap items-center gap-2 text-[13px] text-ink-soft">
            <Link href={`/chapter/${chapterSlug}`} className="transition hover:text-green">
              الفصل {chapter?.number}
            </Link>
            <span className="text-line">/</span>
            <Link
              href={`/chapter/${chapterSlug}/lesson/${lessonSlug}`}
              className="transition hover:text-green"
            >
              الدرس {lesson.number}
            </Link>
            <span className="text-line">/</span>
            <span>الاختبار</span>
          </nav>

          <h1 className="mt-6 text-[30px] leading-snug md:text-[38px]">اختبار الدرس {lesson.number}</h1>
          <p className="mt-3 max-w-[62ch] text-[16px] leading-[1.95] text-ink-soft">
            {lesson.quiz.length} أسئلة من أسئلة كتاب الوزارة على الدرس. اختار الإجابة واعرف صحتها فورًا،
            وفي آخر الاختبار بتشوف نتيجتك.
          </p>
        </div>
      </section>

      <div className="container-page max-w-[760px] py-12">
        <QuizRunner questions={lesson.quiz} lessonHref={`/chapter/${chapterSlug}/lesson/${lessonSlug}`} />

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          <Link
            href={`/chapter/${chapterSlug}/lesson/${lessonSlug}`}
            className="group flex flex-col rounded-[24px] border border-line bg-card px-6 py-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-green/30"
          >
            <span className="flex items-center gap-2 text-[12.5px] text-gold">
              <span className="transition-transform group-hover:translate-x-1">→</span>
              رجوع للدرس
            </span>
            <span className="mt-2 text-[16px] leading-snug">{lesson.number} · {lesson.title}</span>
          </Link>

          <Link
            href={nextHref}
            className="group flex flex-col rounded-[24px] panel px-6 py-5 transition-all duration-300 hover:-translate-y-0.5"
          >
            <span className="flex items-center justify-between text-[12.5px] text-panel-ink/60">
              {next && lessons[next.slug] ? "الدرس اللي بعده" : "بعد الاختبار"}
              <span className="transition-transform group-hover:-translate-x-1">←</span>
            </span>
            <span className="mt-2 text-[16px] leading-snug">
              {next && lessons[next.slug] ? `${next.number} · ${next.title}` : `امتحان الفصل ${chapter?.number}`}
            </span>
          </Link>
        </div>
      </div>
    </>
  );
}
