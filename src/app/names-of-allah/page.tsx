import Link from "next/link";
import Shell, { Questions, Verse } from "@/components/Shell";
import { quoted } from "@/data/guide";
import { names } from "@/data/names";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("/names-of-allah", "99 Names of Allah with meaning", "All 99 Names of Allah (Asma ul Husna) in one list, in Arabic with transliteration and English meaning, and the Quran verses that mention them.");

const faq = [
  { q: "What does Asma ul Husna mean?", a: "It means “the Most Beautiful Names”. The Quran uses this phrase for the names of Allah, for example in 7:180." },
  { q: "Where does the number ninety-nine come from?", a: "From a well-known hadith, which promises Paradise to the one who takes them to heart. The Quran itself gives no number. This is the list most people learn; scholars have compiled slightly different ones." },
  { q: "How do I learn them?", a: "Take one a day. Read it, learn its meaning, and use it in your own dua. For example, call on Ar-Razzaaq, the Provider, when you ask for help with work or money." },
];

export default function Page() {
  return (
    <Shell path="/names-of-allah" name="99 Names of Allah" credit title="The 99 Names of Allah"
      lead="Asma ul Husna, the Most Beautiful Names, in Arabic with transliteration and a short English meaning."
      cta={["Learn one name a day", "Quran Bot shows a new name each day, and lets you listen to all ninety-nine."]}>
      <section className="col block">
        <table className="grid">
          <thead><tr><th>No.</th><th>Arabic</th><th>Name</th><th>Meaning</th></tr></thead>
          <tbody>{names.map(([ar, tr, en], i) => <tr key={tr}><td>{i + 1}</td><td className="ar" lang="ar" dir="rtl">{ar}</td><th>{tr}</th><td>{en}</td></tr>)}</tbody>
        </table>
      </section>
      <section className="col block">
        <h2>The names in the Quran</h2>
        <Verse at={quoted.names} note="An invitation to call on Allah by His names." />
        <Verse at={quoted.namesList} note="The end of Surah Al-Hashr, where many of them come together." />
      </section>
      <Questions items={faq} />
      <section className="col block"><h2>Read next</h2><ul className="links"><li><Link href="/quran/mercy">The mercy of Allah</Link></li><li><Link href="/duas">Duas from the Quran</Link></li><li><Link href="/tasbih">Tasbih counter</Link></li></ul></section>
    </Shell>
  );
}
