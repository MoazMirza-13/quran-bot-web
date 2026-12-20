import surahs from "@/data/surahs.json";
import verses from "@/data/verses.json";

const text = verses as unknown as Record<string, [string, string]>;

export const surahName = (n: number) => surahs[n - 1][0] as string;

/** "2:155-157" → name, Arabic and English of every ayah in the range. */
export function passage(ref: string) {
  const [s, a] = ref.split(":");
  const [from, to = from] = a.split("-").map(Number);
  const ayahs = Array.from({ length: to - from + 1 }, (_, i) => {
    const v = text[`${s}:${from + i}`];
    if (!v) throw new Error(`Missing verse ${s}:${from + i}. Run: node scripts/fetch-verses.mjs`);
    return { n: from + i, ar: v[0], en: v[1] };
  });
  return { name: `${surahName(Number(s))} ${ref.replace("-", "–")}`, ayahs };
}
