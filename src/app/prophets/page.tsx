import Link from "next/link";
import Shell, { Questions } from "@/components/Shell";
import prophets from "@/data/prophets.json";
import { surahName } from "@/lib/quran";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("/prophets", "The 25 prophets named in the Quran", "All 25 prophets named in the Quran, from Adam to Muhammad, with a short summary of each and where to read their story.");

const faq = [
  { q: "How many prophets are there in Islam?", a: "Twenty-five are commonly counted as named in the Quran. It also says there were messengers whose stories were not told (40:78), so the full number is not given there." },
  { q: "Which prophet is mentioned most in the Quran?", a: "Musa (Moses). His story comes back in many surahs, including Al-Baqarah, Al-A’raf, Ta-Ha and Al-Qasas." },
  { q: "Is Jesus a prophet in Islam?", a: "Yes. Isa, the son of Maryam, is honoured as a prophet and messenger of Allah. Surah Maryam tells of his birth." },
];

export default function Page() {
  return (
    <Shell path="/prophets" name="Prophets in the Quran" title="The 25 prophets named in the Quran"
      lead="A short summary of each prophet, peace be upon them, and the passages where the Quran tells their story. Their English Bible names are included where there is one."
      cta={["Read their stories in the Quran", "In Quran Bot every passage opens in the reader, in Arabic and English, with recitation."]}>
      <section className="col block">
        {prophets.map((p) => (
          <article className="passage" id={p.id} key={p.id}>
            <h2>{p.name}{p.alsoKnownAs && ` (${p.alsoKnownAs})`} <span className="ar" style={{ fontSize: "0.9em" }} lang="ar">{p.arabic}</span></h2>
            <p style={{ marginTop: 10 }}>{p.summary}</p>
            <ul style={{ marginTop: 12, paddingLeft: "1.2em" }}>
              {p.passages.map((x) => <li key={x.label}>{x.label}: <b>{surahName(x.surah)} {x.surah}{"ayah" in x && x.ayah ? `:${x.ayah}` : ""}</b></li>)}
            </ul>
          </article>
        ))}
      </section>
      <Questions items={faq} />
      <section className="col block"><h2>Read next</h2><ul className="links"><li><Link href="/duas">Duas the prophets made</Link></li><li><Link href="/quran/patience">Patience</Link></li><li><Link href="/quran">All Quran topics</Link></li></ul></section>
    </Shell>
  );
}
