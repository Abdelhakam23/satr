type Forms = { one: string; two: string; few: string; many: string };

export function arCount(n: number, forms: Forms) {
  if (n === 1) return forms.one;
  if (n === 2) return forms.two;
  if (n >= 3 && n <= 10) return `${n} ${forms.few}`;
  return `${n} ${forms.many}`;
}

export const minutesLabel = (n: number) =>
  arCount(n, { one: "دقيقة قراية", two: "دقيقتين قراية", few: "دقايق قراية", many: "دقيقة قراية" });

export const termsLabel = (n: number) =>
  arCount(n, { one: "مصطلح واحد", two: "مصطلحين", few: "مصطلحات", many: "مصطلحًا" });

export const quizLabel = (n: number) =>
  arCount(n, { one: "سؤال واحد في الاختبار", two: "سؤالين في الاختبار", few: "أسئلة في الاختبار", many: "سؤالًا في الاختبار" });

export const questionsLabel = (n: number) =>
  arCount(n, { one: "سؤال واحد", two: "سؤالين", few: "أسئلة", many: "سؤالًا" });
