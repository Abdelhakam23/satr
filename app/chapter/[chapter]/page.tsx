import type { Metadata } from "next";
import Link from "next/link";
import { chapters, getChapter } from "@/data/curriculum";

export function generateStaticParams() {
  return chapters.map((chapter) => ({ chapter: chapter.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ chapter: string }>;
}): Promise<Metadata> {
  const { chapter } = await params;
  const data = getChapter(chapter);
  return { title: data ? `${data.title} — سطر` : "سطر" };
}

export default async function ChapterPage({ params }: { params: Promise<{ chapter: string }> }) {
  const { chapter: slug } = await params;
  const chapter = getChapter(slug) ?? chapters[0];
  const readyLessons = chapter.lessons.filter((lesson) => lesson.ready);

  return (
    <>
      <section className="relative overflow-hidden border-b border-line">
        <div className="paper-grid pointer-events-none absolute inset-0 opacity-50" />
        <div className="glow pointer-events-none absolute -top-48 right-[-6%] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle_at_center,rgba(166,124,61,0.16),transparent_68%)]" />

        <div className="container-page relative grid gap-10 py-12 md:py-16 lg:grid-cols-[1fr_310px] lg:items-center">
          <div>
          <nav className="flex items-center gap-2 text-[13px] text-ink-soft">
            <Link href="/" className="transition hover:text-green">
              الرئيسية
            </Link>
            <span className="text-line">/</span>
            <span>الفصل {chapter.number}</span>
          </nav>

          <p className="mt-8 eyebrow">الفصل {chapter.number}</p>
          <h1 className="mt-3 max-w-[24ch] text-[34px] leading-[1.2] md:text-[46px]">{chapter.title}</h1>
          <p className="mt-4 max-w-[62ch] text-[17px] leading-[1.95] text-ink-soft">{chapter.intro}</p>

          <div className="mt-7 flex flex-wrap items-center gap-2.5 text-[13px]">
            <span className="rounded-full border border-line bg-card px-3.5 py-1.5 text-ink-soft">
              {chapter.lessons.length} دروس
            </span>
            <span className="rounded-full border border-line bg-card px-3.5 py-1.5 text-ink-soft">
              {readyLessons.length} متاح
            </span>
            <span className="rounded-full border border-line bg-card px-3.5 py-1.5 text-ink-soft">
              امتحان في آخر الفصل
            </span>
          </div>
          </div>

          <dl className="grid rounded-[26px] border border-line bg-card px-6 py-5">
            <div className="flex items-baseline justify-between gap-4 border-b border-line/70 py-3">
              <dt className="text-[13px] text-ink-soft">الدروس</dt>
              <dd className="font-display text-[20px] text-green">{chapter.lessons.length}</dd>
            </div>
            <div className="flex items-baseline justify-between gap-4 border-b border-line/70 py-3">
              <dt className="text-[13px] text-ink-soft">متاح الآن</dt>
              <dd className="font-display text-[20px] text-green">{readyLessons.length}</dd>
            </div>
            <div className="flex items-baseline justify-between gap-4 border-b border-line/70 py-3">
              <dt className="text-[13px] text-ink-soft">مصطلحات</dt>
              <dd className="font-display text-[20px] text-green">١٢</dd>
            </div>
            <div className="flex items-baseline justify-between gap-4 pt-3">
              <dt className="text-[13px] text-ink-soft">الترم</dt>
              <dd className="text-[14px] text-green">الأول · الجزء الأول</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="container-page py-14">
        <h2 className="text-[24px]">الدروس</h2>

        <div className="mt-6 grid gap-3">
          {chapter.lessons.map((lesson) =>
            lesson.ready ? (
              <Link
                key={lesson.slug}
                href={`/chapter/${chapter.slug}/lesson/${lesson.slug}`}
                className="group flex items-start gap-5 rounded-[26px] border border-line bg-card px-6 py-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-green/30 hover:shadow-[0_24px_50px_-42px_rgba(13,58,44,0.6)]"
              >
                <span className="font-display text-[28px] leading-none text-gold">{lesson.number}</span>
                <div className="flex-1">
                  <h3 className="text-[21px] leading-snug">{lesson.title}</h3>
                  <p className="mt-2 text-[15px] leading-[1.9] text-ink-soft">{lesson.summary}</p>
                  <p className="mt-3 text-[13px] text-ink-soft">{lesson.minutes} دقيقة قراية</p>
                </div>
                <span className="mt-1 hidden shrink-0 rounded-full bg-[#e8f0e9] px-3.5 py-1.5 text-[12.5px] font-medium text-green sm:block">
                  ابدأ الدرس
                </span>
              </Link>
            ) : (
              <div
                key={lesson.slug}
                className="flex items-start gap-5 rounded-[26px] border border-line/80 bg-paper-2/40 px-6 py-6"
              >
                <span className="font-display text-[28px] leading-none text-ink/25">{lesson.number}</span>
                <div className="flex-1">
                  <h3 className="text-[21px] leading-snug text-ink/80">{lesson.title}</h3>
                  <p className="mt-2 text-[15px] leading-[1.9] text-ink-soft">{lesson.summary}</p>
                </div>
                <span className="mt-1 shrink-0 rounded-full border border-line px-3.5 py-1.5 text-[12.5px] text-ink-soft">
                  قريبًا
                </span>
              </div>
            ),
          )}
        </div>

        <div className="mt-12 overflow-hidden rounded-[30px] bg-green px-7 py-8 text-paper md:px-10 md:py-10">
          <div className="flex flex-wrap items-center justify-between gap-8">
            <div className="max-w-[56ch]">
              <p className="text-[13px] text-paper/60">امتحان</p>
              <h3 className="mt-2 font-display text-[27px]">امتحان الفصل الأول</h3>
              <p className="mt-2.5 text-[15px] leading-[1.95] text-paper/75">
                أسئلة الكتاب مجمعة على شكل امتحان: اختيار من متعدد، وصح أو خطأ، وأكمل، وسؤال تحليلي،
                وحالة. الأسئلة الموضوعية بتتصحح فورًا.
              </p>
              <p className="mt-2 text-[13px] text-paper/50">
                الأسئلة الحالية على الدرس ١-١، وهتتوسّع مع باقي دروس الفصل.
              </p>
            </div>
            <Link
              href={`/chapter/${chapter.slug}/exam`}
              className="btn bg-paper px-7 py-3.5 text-[15px] text-green hover:bg-white"
            >
              ابدأ الامتحان
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
