import type { Metadata } from "next";
import Link from "next/link";
import { exams } from "@/data/exams";
import { getChapter } from "@/data/curriculum";
import { ExamRunner } from "@/components/exam-runner";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ chapter: string }>;
}): Promise<Metadata> {
  const { chapter } = await params;
  const exam = exams[chapter];
  return { title: exam ? `${exam.title} — سطر` : "سطر" };
}

export function generateStaticParams() {
  return Object.keys(exams).map((chapter) => ({ chapter }));
}

export default async function ExamPage({ params }: { params: Promise<{ chapter: string }> }) {
  const { chapter: chapterSlug } = await params;
  const chapter = getChapter(chapterSlug);
  const exam = exams[chapterSlug];
  const questions = exam.groups.flatMap((group) => group.questions);

  return (
    <>
      <section className="border-b border-line">
        <div className="container-page py-10 md:py-12">
          <nav className="flex flex-wrap items-center gap-2 text-[13px] text-ink-soft">
            <Link href={`/chapter/${chapterSlug}`} className="transition hover:text-green">
              الفصل {chapter?.number}
            </Link>
            <span className="text-line">/</span>
            <span>الامتحان</span>
          </nav>

          <h1 className="mt-6 text-[30px] leading-snug md:text-[38px]">{exam.title}</h1>
          <p className="mt-3 max-w-[66ch] text-[16px] leading-[1.95] text-ink-soft">{exam.intro}</p>

          <div className="mt-5 flex flex-wrap items-center gap-2.5 text-[13px]">
            <span className="rounded-full border border-line bg-card px-3.5 py-1.5 text-ink-soft">
              {questions.length} {questions.length >= 3 && questions.length <= 10 ? "أسئلة" : "سؤالًا"}
            </span>
            <span className="rounded-full border border-line bg-card px-3.5 py-1.5 text-ink-soft">
              الفصل {chapter?.number} كله
            </span>
          </div>
        </div>
      </section>

      <div className="container-page max-w-[820px] py-12">
        <ExamRunner exam={exam} lessonHref={`/chapter/${chapterSlug}`} />
      </div>
    </>
  );
}
