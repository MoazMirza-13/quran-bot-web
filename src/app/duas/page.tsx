import Link from "next/link";
import Shell, { Questions, Verse } from "@/components/Shell";
import { duaGroups } from "@/data/duas";
import { pageMeta } from "@/lib/site";

const n = duaGroups.reduce((sum, g) => sum + g.duas.length, 0);
export const metadata = pageMeta("/duas", `${n} duas from the Quran in Arabic and English`, "Duas from the Quran for forgiveness, parents, anxiety, illness, exams, travel and more, in Arabic with English meaning and the exact verse.");

const faq = [
  { q: "Can I make dua in English?", a: "Yes, outside the formal prayer you can ask Allah in any language. Learning these in Arabic as well lets you use the Quran’s own words. Schools differ on other languages inside the prayer itself." },
  { q: "Are these all the duas in the Quran?", a: "No, this is a selection. The Quran has many more, and there are many others from the Prophet’s own practice." },
  { q: "When is a good time to make dua?", a: "Any time. In 2:186 Allah says He is near and answers the one who calls on Him." },
];

export default function Page() {
  return (
    <Shell path="/duas" name="Duas from the Quran" credit title="Duas from the Quran"
      lead="The prophets’ own words when they were sorry, afraid, grateful or in need. Each is shown in its full verse, so you can see where the dua comes from."
      cta={["126 duas in your pocket", "Quran Bot has duas and adhkar for morning, evening, sleep, travel and more, with transliteration and source."]}>
      <nav className="col" aria-label="Duas on this page"><ul className="links">{duaGroups.map((g) => <li key={g.id}><a href={`#${g.id}`}>{g.title}</a></li>)}</ul></nav>
      {duaGroups.map((g) => (
        <section className="col block" id={g.id} key={g.id}>
          <h2>{g.title}</h2>
          {g.duas.map(([at, note]) => <Verse key={at} at={at} note={note} />)}
        </section>
      ))}
      <Questions items={faq} />
      <section className="col block"><h2>Read next</h2><ul className="links">
        <li><Link href="/quran/anxiety">Fear and anxiety</Link></li><li><Link href="/quran/forgiveness">Forgiveness</Link></li><li><Link href="/quran/parents">Parents</Link></li><li><Link href="/tasbih">Tasbih counter</Link></li>
      </ul></section>
    </Shell>
  );
}
