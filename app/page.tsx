import Link from "next/link";
import { chapters } from "@/data/curriculum";
import { Reveal } from "@/components/reveal";

const steps = [
  {
    title: "شرح بالعامية",
    text: "بنمشي على نفس ترتيب الكتاب ونفس مصطلحاته، بس بكلام بسيط وأمثلة من حياتنا اليومية، خطوة خطوة من غير ما نفترض إنك فاهم حاجة من قبلها.",
  },
  {
    title: "أمثلة وأسئلة الكتاب",
    text: "كل مثال وكل نشاط وكل سؤال جاي زي ما هو في كتاب الوزارة، وبإجاباته اللي بيديها، عشان تتعوّد على صيغة الامتحان من أول يوم.",
  },
  {
    title: "اختبار بعد كل درس",
    text: "اختبار قصير في آخر الدرس بيتصحح في ثانيته، وامتحان في آخر الفصل على نمط أسئلة الكتاب، مع إجابة نموذجية لكل سؤال مقالي.",
  },
];

const arabicNumber = (value: number) =>
  String(value).replace(/\d/g, (digit) => "٠١٢٣٤٥٦٧٨٩"[Number(digit)]);

export default function HomePage() {
  const first = chapters[0];
  const readyInFirst = first.lessons.filter((lesson) => lesson.ready).length;

  return (
    <>
      <section className="relative overflow-hidden border-b border-line">
        <div className="paper-grid pointer-events-none absolute inset-0 opacity-60" />
        <div className="glow pointer-events-none absolute -top-40 left-[-12%] h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle_at_center,rgba(13,58,44,0.14),transparent_68%)]" />
        <div
          className="glow pointer-events-none absolute bottom-[-16rem] right-[-8%] h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle_at_center,rgba(166,124,61,0.18),transparent_68%)]"
          style={{ animationDelay: "-9s" }}
        />

        <div className="container-page relative grid items-center gap-14 py-16 md:py-24 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16">
          <div>
            <p className="eyebrow flex items-center gap-2.5">
              <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-gold" />
              الصف الثاني بكالوريا · الترم الأول
            </p>

            <h1 className="mt-6 max-w-[13ch] text-[40px] leading-[1.18] text-ink md:text-[62px]">
              البرمجة والذكاء الاصطناعي
            </h1>

            <p className="mt-6 max-w-[54ch] text-[17.5px] leading-[2] text-ink-soft">
              المنهج كله مشروح بالعامية المصرية، درس درس، بنفس ترتيب كتاب الوزارة ونفس مصطلحاته. الشرح
              من أول وجديد، والأمثلة والأسئلة زي ما هي في الكتاب.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link href="/chapter/1/lesson/1-1" className="btn btn-primary sheen px-7 py-3.5 text-[15px]">
                ابدأ الدرس ١‎-‎١
              </Link>
              <Link href="/chapter/1" className="btn btn-ghost px-7 py-3.5 text-[15px]">
                شوف الفصل الأول
              </Link>
            </div>

            <dl className="mt-12 grid max-w-[440px] grid-cols-3 gap-4 border-t border-line pt-6">
              <div>
                <dt className="font-display text-[26px] leading-none text-green">٤</dt>
                <dd className="mt-1.5 text-[13.5px] text-ink-soft">دروس في الفصل الأول</dd>
              </div>
              <div>
                <dt className="font-display text-[26px] leading-none text-green">١٢</dt>
                <dd className="mt-1.5 text-[13.5px] text-ink-soft">مصطلح بالشرح</dd>
              </div>
              <div>
                <dt className="font-display text-[26px] leading-none text-green">١</dt>
                <dd className="mt-1.5 text-[13.5px] text-ink-soft">امتحان في آخر الفصل</dd>
              </div>
            </dl>
          </div>

          <div className="float-slow relative">
            <div className="absolute -inset-4 rounded-[36px] border border-line/70" aria-hidden />
            <div className="relative overflow-hidden panel rounded-[30px] p-7 md:p-8">
              <span className="pointer-events-none absolute -left-4 -top-10 select-none font-display text-[190px] leading-none text-panel-ink/[0.06]">
                ١
              </span>
              <div className="relative flex items-center justify-between text-[12.5px] text-panel-ink/60">
                <span>الفصل الأول</span>
                <span>٤ دروس</span>
              </div>

              <p className="mt-3 font-display text-[27px] leading-snug">تكنولوجيا المعلومات والمجتمع</p>

              <ul className="mt-6 grid gap-1">
                {first.lessons.map((lesson) =>
                  lesson.ready ? (
                    <li key={lesson.slug}>
                      <Link
                        href={`/chapter/1/lesson/${lesson.slug}`}
                        className="group flex items-start gap-3 rounded-2xl px-3 py-3 transition-colors hover:bg-panel-ink/10"
                      >
                        <span className="mt-0.5 font-display text-[14px] text-gold">{lesson.number}</span>
                        <span className="flex-1 text-[14.5px] leading-[1.7] text-panel-ink/90">
                          {lesson.title}
                        </span>
                        <span className="mt-0.5 text-[15px] text-panel-ink/50 transition-transform group-hover:-translate-x-1">
                          ←
                        </span>
                      </Link>
                    </li>
                  ) : (
                    <li
                      key={lesson.slug}
                      className="flex items-start gap-3 rounded-2xl px-3 py-3 text-panel-ink/45"
                    >
                      <span className="mt-0.5 font-display text-[14px]">{lesson.number}</span>
                      <span className="flex-1 text-[14.5px] leading-[1.7]">{lesson.title}</span>
                      <span className="mt-0.5 shrink-0 rounded-full border border-panel-ink/15 px-2 py-0.5 text-[10.5px] text-panel-ink/40">
                        قريبًا
                      </span>
                    </li>
                  ),
                )}
              </ul>

              <div className="mt-6 flex items-center justify-between border-t border-panel-ink/15 pt-4 text-[12.5px] text-panel-ink/55">
                <span>الجزء الأول</span>
                <span>{arabicNumber(readyInFirst)} دروس جاهزة</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="chapters" className="container-page scroll-mt-24 py-20">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">المحتوى</p>
              <h2 className="mt-3 text-[32px] md:text-[38px]">الفصول</h2>
            </div>
            <p className="text-[14.5px] text-ink-soft">الترم الأول · الجزء الأول</p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {chapters.map((chapter, index) => {
            const open = chapter.lessons.some((lesson) => lesson.ready);

            return (
              <Reveal key={chapter.slug} delay={index * 70}>
                {open ? (
                  <Link
                    href={`/chapter/${chapter.slug}`}
                    className="group flex h-full flex-col rounded-[26px] border border-line bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-green/30 hover:shadow-[0_24px_50px_-40px_rgba(13,58,44,0.6)] md:p-7"
                  >
                    <div className="flex items-start justify-between">
                      <span className="font-display text-[40px] leading-none text-gold/80">
                        {chapter.number}
                      </span>
                      <span className="state-ok rounded-full px-3 py-1 text-[12px] font-medium">
                        متاح
                      </span>
                    </div>
                    <h3 className="mt-5 text-[23px] leading-snug">{chapter.title}</h3>
                    <p className="mt-2 flex-1 text-[15px] leading-[1.9] text-ink-soft">{chapter.intro}</p>
                    <div className="mt-5 flex items-center justify-between border-t border-line pt-4 text-[13.5px] text-ink-soft">
                      <span>{chapter.lessons.length} دروس</span>
                      <span className="text-green transition-transform group-hover:-translate-x-1">←</span>
                    </div>
                  </Link>
                ) : (
                  <div className="flex h-full flex-col rounded-[26px] border border-line/80 bg-paper-2/40 p-6 md:p-7">
                    <div className="flex items-start justify-between">
                      <span className="font-display text-[40px] leading-none text-ink/20">
                        {chapter.number}
                      </span>
                      <span className="rounded-full border border-line px-3 py-1 text-[12px] text-ink-soft">
                        قريبًا
                      </span>
                    </div>
                    <h3 className="mt-5 text-[23px] leading-snug text-ink/80">{chapter.title}</h3>
                    <p className="mt-2 flex-1 text-[15px] leading-[1.9] text-ink-soft">{chapter.intro}</p>
                    <div className="mt-5 border-t border-line/70 pt-4 text-[13.5px] text-ink-soft">
                      {chapter.lessons.length} دروس
                    </div>
                  </div>
                )}
              </Reveal>
            );
          })}
        </div>
      </section>

      <section id="how" className="scroll-mt-24 border-y border-line bg-paper-2/40 py-20">
        <div className="container-page">
          <Reveal>
            <p className="eyebrow">طريقة الشرح</p>
            <h2 className="mt-3 max-w-[26ch] text-[32px] leading-snug md:text-[38px]">
              إزاي بتذاكر من هنا
            </h2>
          </Reveal>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {steps.map((step, index) => (
              <Reveal key={step.title} delay={index * 80}>
                <div className="h-full rounded-[26px] border border-line bg-card p-6">
                  <span className="font-display text-[15px] text-gold">{"١٢٣"[index]}</span>
                  <h3 className="mt-4 text-[21px] leading-snug">{step.title}</h3>
                  <p className="mt-2.5 text-[15px] leading-[1.95] text-ink-soft">{step.text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={120}>
            <p className="mt-8 text-[13.5px] text-ink-soft">
              الشرح من إعداد الموقع. الأمثلة والأنشطة والأسئلة من كتاب وزارة التربية والتعليم، الصف
              الثاني بكالوريا.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
