import Shell, { Questions, Verse } from "@/components/Shell";
import { TasbihTool } from "@/components/Tools";
import { dhikr } from "@/data/content";
import { quoted } from "@/data/guide";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("/tasbih", "Online tasbih counter", "Free digital tasbih counter. Tap to count SubhanAllah 33, Alhamdulillah 33 and Allahu Akbar 34. Works on any phone, with nothing to install.");

const faq = [
  { q: "How many times do you say tasbih after prayer?", a: "A well-known practice is SubhanAllah 33 times, Alhamdulillah 33 times and Allahu Akbar 34 times, which makes 100. Another narration gives 33 of each, completed with a declaration of faith." },
  { q: "Can I use a digital counter for dhikr?", a: "Many people do, in the same way as beads. Counting on the fingers is also an established practice. What matters is being present with the words." },
  { q: "Does this page save my count?", a: "No. It starts again when you close it. In the Quran Bot app, finishing a round each day builds a tasbih streak." },
];

export default function Page() {
  return (
    <Shell path="/tasbih" name="Tasbih counter" credit title="Tasbih counter"
      lead="Tap the circle to count. After 33 it moves on to the next dhikr by itself."
      cta={["Keep your tasbih every day", "Quran Bot counts your rounds, remembers today’s total and keeps your streak."]}>
      <div className="col"><TasbihTool /></div>
      <section className="col block">
        <h2>What the words mean</h2>
        <table className="grid">
          <thead><tr><th>Arabic</th><th>Say</th><th>Meaning</th></tr></thead>
          <tbody>{dhikr.map((d) => <tr key={d.label}><td className="ar" lang="ar" dir="rtl">{d.ar}</td><th>{d.label}</th><td>{d.en}</td></tr>)}</tbody>
        </table>
      </section>
      <section className="col block"><h2>Remembering Allah often</h2><Verse at={quoted.dhikr} /></section>
      <Questions items={faq} />
    </Shell>
  );
}
