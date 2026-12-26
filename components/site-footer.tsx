import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="mt-24 bg-green text-paper">
      <div className="container-page grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-display text-[30px] leading-none">سطر</p>
          <p className="mt-4 max-w-[42ch] text-[15px] leading-[1.9] text-paper/75">
            شرح منهج البرمجة والذكاء الاصطناعي للصف الثاني بكالوريا، بالعامية المصرية، بترتيب كتاب
            الوزارة وبأسئلته.
          </p>
        </div>

        <div>
          <p className="text-[13px] text-paper/60">الفصل الأول</p>
          <ul className="mt-3 grid gap-2 text-[15px] text-paper/85">
            <li>
              <Link href="/chapter/1/lesson/1-1" className="transition hover:text-paper">
                الدرس ١-١: تطور تكنولوجيا المعلومات
              </Link>
            </li>
            <li>
              <Link href="/chapter/1/lesson/1-1/quiz" className="transition hover:text-paper">
                اختبار الدرس
              </Link>
            </li>
            <li>
              <Link href="/chapter/1/exam" className="transition hover:text-paper">
                امتحان الفصل
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-[13px] text-paper/60">المنهج</p>
          <ul className="mt-3 grid gap-2 text-[15px] text-paper/85">
            <li>٤ فصول في الترم الأول</li>
            <li>الشرح من إعداد الموقع</li>
            <li>الأمثلة والأسئلة من كتاب الوزارة</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-paper/15">
        <div className="container-page flex flex-wrap items-center justify-between gap-3 py-5 text-[13px] text-paper/60">
          <p>الصف الثاني بكالوريا · البرمجة والذكاء الاصطناعي · الجزء الأول</p>
          <p>الأسئلة والأمثلة من كتاب وزارة التربية والتعليم.</p>
        </div>
      </div>
    </footer>
  );
}
