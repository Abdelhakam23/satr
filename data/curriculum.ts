import { num } from "@/lib/arabic";

export type LessonMeta = {
  slug: string;
  number: string;
  title: string;
  summary: string;
  minutes: number;
  ready: boolean;
};

export type Chapter = {
  slug: string;
  number: string;
  title: string;
  intro: string;
  lessons: LessonMeta[];
};

export const chapters: Chapter[] = [
  {
    slug: "1",
    number: "١",
    title: "تكنولوجيا المعلومات والمجتمع",
    intro:
      "من أول حاسب كان بياخد أوضة كاملة، لحد الموبايل اللي في جيبك: إزاي تكنولوجيا المعلومات اتطورت، وإزاي كل مرحلة غيّرت شكل حياتنا وشغلنا وتعلمنا ودفعنا.",
    lessons: [
      {
        slug: "1-1",
        number: num("١-١"),
        title: "تطور تكنولوجيا المعلومات والتحول الاجتماعي",
        summary: "المراحل الخمس، وقانون مور، والتحولات الاجتماعية، والتقنيات الناشئة.",
        minutes: 18,
        ready: true,
      },
      {
        slug: "1-2",
        number: num("١-٢"),
        title: "كيف يعمل الذكاء الاصطناعي",
        summary: "الذكاء الاصطناعي والتعلم الآلي والتعلم العميق والذكاء التوليدي، وخطر الهلوسة.",
        minutes: 20,
        ready: true,
      },
      {
        slug: "1-3",
        number: num("١-٣"),
        title: "الذكاء الاصطناعي في الحياة اليومية والصناعة",
        summary: "أمثلة من الحياة والصناعة، وحدود الدقة، وشروط الاستخدام المناسب.",
        minutes: 20,
        ready: true,
      },
      {
        slug: "1-4",
        number: num("١-٤"),
        title: "القضايا الأخلاقية للذكاء الاصطناعي",
        summary: "التحيز، والشفافية، وحماية الخصوصية، والمساءلة.",
        minutes: 18,
        ready: true,
      },
    ],
  },
  {
    slug: "2",
    number: "٢",
    title: "الأمن السيبراني",
    intro: "كيف نحمي البيانات والاتصالات، من التشفير والمصادقة لحد تصميم أمان الشبكات والاستجابة للحوادث.",
    lessons: [
      {
        slug: "2-1",
        number: num("٢-١"),
        title: "تقنيات التشفير والمصادقة",
        summary: "التشفير، والتوقيع الرقمي، والشهادة الرقمية، وطرق المصادقة.",
        minutes: 20,
        ready: true,
      },
      {
        slug: "2-2",
        number: num("٢-٢"),
        title: "تصميم أمان الشبكات",
        summary: "جدار الحماية، والمنطقة المعزولة، والدفاع في العمق.",
        minutes: 20,
        ready: true,
      },
      {
        slug: "2-3",
        number: num("٢-٣"),
        title: "الاستجابة للحوادث وإدارة المخاطر",
        summary: "مراحل الاستجابة للحادث، ومصفوفة تقييم المخاطر.",
        minutes: 18,
        ready: true,
      },
    ],
  },
  {
    slug: "3",
    number: "٣",
    title: "تطبيقات الويب",
    intro: "تطبيق الويب بيتكون من إيه، وإزاي العميل والخادم بيتكلموا، وإيه اللي بتبنيه الواجهة الأمامية.",
    lessons: [
      {
        slug: "3-1",
        number: num("٣-١"),
        title: "البنية العامة لتطبيقات الويب",
        summary: "الواجهة الأمامية والخلفية، وطبقات التطبيق.",
        minutes: 18,
        ready: true,
      },
      {
        slug: "3-2",
        number: num("٣-٢"),
        title: "طرق الاتصال في تطبيقات الويب",
        summary: "بروتوكولات الاتصال، وواجهة برمجة التطبيقات.",
        minutes: 18,
        ready: true,
      },
      {
        slug: "3-3",
        number: num("٣-٣"),
        title: "أساسيات تكنولوجيا الواجهة الأمامية",
        summary: "أدوار التقنيات الثلاث في الصفحة، وأطر العمل، وإمكانية الوصول.",
        minutes: 20,
        ready: true,
      },
    ],
  },
  {
    slug: "4",
    number: "٤",
    title: "تصميم الويب والوسائط",
    intro: "اختيار الوسيط المناسب، وتصميم المعلومات وتجربة المستخدم، وتقييم الموقع، والتحسين التكراري.",
    lessons: [
      {
        slug: "4-1",
        number: num("٤-١"),
        title: "أنواع الوسائط وخصائصها",
        summary: "نقاط قوة كل وسيط، ومتى تختار كل واحد.",
        minutes: 16,
        ready: true,
      },
      {
        slug: "4-2",
        number: num("٤-٢"),
        title: "تصميم المعلومات وتجربة المستخدم للمواقع",
        summary: "الإطار الهيكلي، والتصميم المتمحور حول المستخدم.",
        minutes: 18,
        ready: true,
      },
      {
        slug: "4-3",
        number: num("٤-٣"),
        title: "أساليب تقييم المواقع الإلكترونية",
        summary: "المؤشرات الرئيسية، وأدلة الاستخدام.",
        minutes: 18,
        ready: true,
      },
      {
        slug: "4-4",
        number: num("٤-٤"),
        title: "عملية التحسين التكراري للمواقع",
        summary: "دورة التحسين المستمر، واختبار أ/ب.",
        minutes: 16,
        ready: true,
      },
    ],
  },
];

export function getChapter(slug: string) {
  return chapters.find((chapter) => chapter.slug === slug);
}

export function getLessonMeta(chapterSlug: string, lessonSlug: string) {
  return getChapter(chapterSlug)?.lessons.find((lesson) => lesson.slug === lessonSlug);
}
