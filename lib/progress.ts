export type LessonState = {
  pct: number;
  lastId: string;
  lastTitle: string;
  at: number;
};

const prefix = "satr:lesson:";

export function readLessonState(slug: string): LessonState | null {
  try {
    const raw = window.localStorage.getItem(prefix + slug);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as LessonState;
    if (typeof parsed?.pct !== "number" || !parsed.lastId) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function writeLessonState(slug: string, state: LessonState) {
  try {
    window.localStorage.setItem(prefix + slug, JSON.stringify(state));
  } catch {
    return;
  }
}

export function readPoints(slug: string): number {
  try {
    return Number(window.localStorage.getItem(prefix + slug + ":points") ?? "0") || 0;
  } catch {
    return 0;
  }
}

export function addPoints(slug: string, value: number): number {
  const total = readPoints(slug) + value;
  try {
    window.localStorage.setItem(prefix + slug + ":points", String(total));
  } catch {
    return total;
  }
  window.dispatchEvent(new CustomEvent("satr:points", { detail: { slug, total } }));
  return total;
}

export const praise = ["صح عليك", "برافو", "كده تمام", "بالظبط كده", "إجابة مضبوطة", "شغلك مظبوط"];

export function praiseFor(key: string): string {
  let hash = 0;
  for (let i = 0; i < key.length; i += 1) hash = (hash * 31 + key.charCodeAt(i)) % 9973;
  return praise[hash % praise.length];
}
