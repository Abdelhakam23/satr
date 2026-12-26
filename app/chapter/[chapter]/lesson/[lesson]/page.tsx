import type { Metadata } from "next";
import Link from "next/link";
import { lessons } from "@/data/lessons";
import { getChapter } from "@/data/curriculum";
import { Blocks } from "@/components/blocks";
import { ExerciseCard } from "@/components/exercise-card";
import { Reveal } from "@/components/reveal";
import { LessonIndex } from "@/components/lesson-index";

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
  return { title: data ? `${data.title} — سطر` : "سطر" };
}

export default async function LessonPage({
  params,
}: {
  params: Promise<{ chapter: string; lesson: string }>;
}) {
  const { chapter: chapterSlug, lesson: lessonSlug } = await params;
  const chapter = getChapter(chapterSlug);
  const lesson = lessons[lessonSlug];
  const index = [
    ...lesson.sections.map((section) => ({ id: section.id, title: section.title })),
    { id: "terms", title: "مصطلحات الدرس" },
    { id: "exercises", title: "تمارين الدرس" },
  ];

  return (
    <>
      <section className="relative overflow-hidden border-b border-line">
        <div className="paper-grid pointer-events-none absolute inset-0 opacity-50" />
        <div className="glow pointer-events-none absolute -top-52 left-[-6%] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle_at_center,rgba(13,58,44,0.12),transparent_68%)]" />

        <div className="container-page relative py-12 md:py-14">
          <nav className="flex flex-wrap items-center gap-2 text-[13px] text-ink-soft">
            <Link href="/" className="transition hover:text-green">
              الرئيسية
            </Link>
            <span className="text-line">/</span>
            <Link href={`/chapter/${chapterSlug}`} className="transition hover:text-green">
              الفصل {chapter?.number}
            </Link>
            <span className="text-line">/</span>
            <span>الدرس {lesson.number}</span>
          </nav>

          <p className="mt-8 eyebrow">
            الدرس {lesson.number} · {chapter?.title}
          </p>
          <h1 className="mt-3 max-w-[26ch] text-[33px] leading-[1.22] md:text-[44px]">{lesson.title}</h1>
          <p className="mt-4 max-w-[64ch] text-[17px] leading-[1.95] text-ink-soft">{lesson.summary}</p>

          <div className="mt-7 flex flex-wrap items-center gap-2.5 text-[13px]">
            <span className="rounded-full border border-line bg-card px-3.5 py-1.5 text-ink-soft">
              {lesson.minutes} دقيقة قراية
            </span>
            <span className="rounded-full border border-line bg-card px-3.5 py-1.5 text-ink-soft">
              {lesson.terms.length} مصطلح
            </span>
            <span className="rounded-full border border-line bg-card px-3.5 py-1.5 text-ink-soft">
              {lesson.quiz.length} أسئلة في الاختبار
            </span>
          </div>

          <p className="mt-9 text-[12px] text-gold">أهداف الدرس</p>
          <div className="mt-3 grid gap-3 md:grid-cols-3">
            {lesson.goals.map((goal, index) => (
              <div key={goal} className="rounded-[20px] border border-line bg-card px-5 py-4">
                <span className="font-display text-[13px] text-gold/80">{index + 1}</span>
                <p className="mt-1.5 text-[14.5px] leading-[1.85] text-ink">{goal}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="container-page grid items-start gap-12 py-14 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-12">
        <article className="lesson-body grid gap-14 lg:max-w-[720px]">
          <details className="rounded-[22px] border border-line bg-card px-5 py-4 lg:hidden">
            <summary className="flex cursor-pointer list-none items-center justify-between text-[14.5px] font-medium text-green">
              محتويات الدرس
              <span className="text-[18px] leading-none text-gold">+</span>
            </summary>
            <div className="mt-3 border-t border-line/70 pt-3">
              <LessonIndex items={index} />
            </div>
          </details>

          {lesson.sections.map((section, index) => (
            <section key={section.id} id={section.id} className="scroll-mt-28">
              <div className="flex items-center gap-3.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line bg-card font-display text-[13px] text-gold">
                  {index + 1}
                </span>
                <h2 className="text-[26px] leading-snug md:text-[30px]">{section.title}</h2>
              </div>
              <div className="mt-6">
                <Blocks blocks={section.blocks} />
              </div>
            </section>
          ))}

          <section id="terms" className="scroll-mt-28">
            <div className="flex items-center gap-3.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line bg-card font-display text-[13px] text-gold">
                {lesson.sections.length + 1}
              </span>
              <h2 className="text-[26px] leading-snug md:text-[30px]">مصطلحات الدرس</h2>
            </div>
            <p className="mt-3 text-[15.5px] leading-[1.9] text-ink-soft">
              نفس المصطلحات اللي بيستخدمها الكتاب، وبمعنى بسيط لكل واحد.
            </p>

            <div className="mt-6 grid gap-3 md:grid-cols-2">
              {lesson.terms.map((term) => (
                <div key={term.ar} className="rounded-[22px] border border-line bg-card p-5">
                  <p className="font-display text-[19px] leading-snug text-ink">{term.ar}</p>
                  {term.en && (
                    <p dir="ltr" className="mt-1 text-right text-[12px] text-gold">
                      {term.en}
                    </p>
                  )}
                  <p className="mt-2.5 text-[14.5px] leading-[1.9] text-ink-soft">{term.meaning}</p>
                </div>
              ))}
            </div>
          </section>

          <section id="exercises" className="scroll-mt-28">
            <div className="flex items-center gap-3.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line bg-card font-display text-[13px] text-gold">
                {lesson.sections.length + 2}
              </span>
              <h2 className="text-[26px] leading-snug md:text-[30px]">تمارين الدرس</h2>
            </div>
            <p className="mt-3 text-[15.5px] leading-[1.9] text-ink-soft">
              أسئلة الكتاب زي ما هي. جرّب تحلّها الأول، وبعدين افتح الإجابة.
            </p>

            <div className="mt-6 grid gap-4">
              {lesson.exercises.map((exercise, index) => (
                <ExerciseCard key={exercise.prompt} exercise={exercise} index={index} />
              ))}
            </div>
          </section>

          <section className="overflow-hidden rounded-[30px] bg-green px-7 py-8 text-paper md:px-9 md:py-9">
            <p className="text-[13px] text-paper/60">اختبار الدرس</p>
            <h2 className="mt-2 font-display text-[26px] text-paper">
              {lesson.quiz.length} أسئلة، وتصحيح في ثانية
            </h2>
            <p className="mt-2.5 max-w-[52ch] text-[15px] leading-[1.95] text-paper/75">
              أسئلة اختيار من متعدد وصح أو خطأ من أسئلة الكتاب. في آخر الاختبار بتشوف نتيجتك وكل سؤال
              غلطت فيه وإجابته الصح.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href={`/chapter/${chapterSlug}/lesson/${lesson.slug}/quiz`}
                className="btn bg-paper px-7 py-3.5 text-[15px] text-green hover:bg-white"
              >
                ابدأ الاختبار
              </Link>
              <Link
                href={`/chapter/${chapterSlug}/exam`}
                className="btn border border-paper/30 px-7 py-3.5 text-[15px] text-paper hover:bg-paper/10"
              >
                امتحان الفصل
              </Link>
            </div>
          </section>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6 text-[14.5px] text-ink-soft">
            <span>الدرس اللي بعده: كيف يعمل الذكاء الاصطناعي</span>
            <span className="rounded-full border border-line px-3.5 py-1.5 text-[12.5px]">قريبًا</span>
          </div>
        </article>

        <aside className="sticky top-24 hidden lg:block">
          <nav className="rounded-[24px] border border-line bg-card p-5">
            <p className="text-[12px] text-gold">في الدرس</p>
            <div className="mt-3">
              <LessonIndex items={index} />
            </div>
          </nav>

          <div className="mt-4 rounded-[24px] border border-line bg-green p-5 text-paper">
            <p className="text-[12px] text-paper/60">اختبر نفسك</p>
            <p className="mt-2 font-display text-[19px] leading-snug">{lesson.quiz.length} أسئلة</p>
            <p className="mt-1.5 text-[13px] leading-[1.8] text-paper/70">
              نتيجة فورية، وإجابة كل سؤال غلطت فيه.
            </p>
            <Link
              href={`/chapter/${chapterSlug}/lesson/${lesson.slug}/quiz`}
              className="btn mt-4 w-full bg-paper px-4 py-2.5 text-[14px] text-green hover:bg-white"
            >
              ابدأ
            </Link>
          </div>

          <Reveal>
            <p className="mt-4 px-2 text-[12px] leading-[1.8] text-ink-soft">
              الأمثلة والأنشطة والأسئلة في الدرس من كتاب وزارة التربية والتعليم.
            </p>
          </Reveal>
        </aside>
      </div>
    </>
  );
}
