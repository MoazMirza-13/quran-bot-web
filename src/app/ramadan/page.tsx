import Link from "next/link";
import Shell, { Questions, Verse } from "@/components/Shell";
import { juz, quoted } from "@/data/guide";
import { surahName } from "@/lib/quran";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("/ramadan", "Ramadan 2027: dates and 30-day Quran plan", "Ramadan 2027 is expected to begin around Monday 8 February. See the expected Eid date, a juz-a-day Quran reading plan and the verses about fasting.");

const faq = [
  { q: "When is Ramadan 2027?", a: "Ramadan 1448 AH is expected to begin around Monday 8 February 2027, with the first taraweeh the night before. Some countries may start on Tuesday 9 February. The date is confirmed by moon sighting." },
  { q: "When is Eid al-Fitr 2027?", a: "Around Tuesday 9 March or Wednesday 10 March 2027, depending on whether the month has 29 or 30 days and on the moon where you live." },
  { q: "When does the fast start and end each day?", a: "It starts at dawn, when Fajr begins, and ends at sunset, when Maghrib begins. Verse 2:187 describes both." },
  { q: "How do I finish the Quran in Ramadan?", a: "Read one juz a day. It is about 20 pages in the common printed mushaf, or 4 pages after each of the five prayers." },
  { q: "What if I fall behind?", a: "Carry on from where you stopped. Reading a little with attention is better than giving up." },
];

export default function Page() {
  return (
    <Shell path="/ramadan" name="Ramadan 2027" credit title="Ramadan 2027"
      lead="Ramadan is expected to begin around Monday 8 February 2027, and Eid al-Fitr around Tuesday 9 March. Both depend on the moon, so follow the announcement where you live."
      cta={["Get ready before the first fast", "Quran Bot alerts you at Fajr and Maghrib, remembers where you stopped reading and keeps your Quran streak."]}>
      <section className="col block">
        <h2>Verses about fasting</h2>
        <Verse at={quoted.fastingReason} note="Why fasting was prescribed." />
        <Verse at={quoted.ramadan} note="The month the Quran was revealed." />
        <p style={{ marginTop: 22 }}><Link href="/quran/fasting">Read all the verses about fasting</Link></p>
      </section>
      <section className="col block">
        <h2>Read the whole Quran in 30 days</h2>
        <p>One juz a day. Each row shows where that day’s reading begins. Stop where the next day starts. If the month has 29 days, read the last two together.</p>
        <table className="grid">
          <thead><tr><th>Day</th><th>Begin at</th><th>Verse</th></tr></thead>
          <tbody>{juz.map(([s, a], i) => <tr key={i}><th>{i + 1}</th><td>{surahName(s)}</td><td>{s}:{a}</td></tr>)}</tbody>
        </table>
      </section>
      <section className="col block">
        <h2>The Night of Decree</h2>
        <p>Laylat al-Qadr is sought in the last ten nights of Ramadan, especially the odd ones.</p>
        <Verse at={quoted.nightOfDecree} />
      </section>
      <Questions items={faq} />
      <section className="col block"><h2>Useful in Ramadan</h2><ul className="links"><li><Link href="/prayer-times">Prayer times today</Link></li><li><Link href="/duas">Duas from the Quran</Link></li><li><Link href="/tasbih">Tasbih counter</Link></li><li><Link href="/quran/charity">Charity</Link></li></ul></section>
    </Shell>
  );
}
