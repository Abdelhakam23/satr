import type { Metadata } from "next";
import Link from "next/link";
import { lessons } from "@/data/lessons";
import { getChapter } from "@/data/curriculum";
import { QuizRunner } from "@/components/quiz-runner";

export function generateStaticParams() {
  return Object.keys(lessons).map((lesson) => ({ chapter: "1", lesson }));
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

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-[24px] border border-line bg-card px-6 py-5 text-[14px] text-ink-soft">
          <p>الأسئلة من تمارين كتاب الوزارة على الدرس {lesson.number}.</p>
          <Link
            href={`/chapter/${chapterSlug}/exam`}
            className="text-[14px] font-medium text-green transition hover:text-green-2"
          >
            امتحان الفصل ←
          </Link>
        </div>
      </div>
    </>
  );
}
