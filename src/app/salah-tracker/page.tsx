import Link from "next/link";
import { Phone } from "@/components/Art";
import Shell, { Questions, Verse } from "@/components/Shell";
import { quoted } from "@/data/guide";
import { pageMeta } from "@/lib/site";
import home from "@/images/home-light.webp";

export const metadata = pageMeta("/salah-tracker", "Free salah tracker with streaks", "Mark Fajr, Dhuhr, Asr, Maghrib and Isha as you pray, and watch your streak grow. Free salah tracker app for iPhone and Android, no account needed.");

const faq = [
  { q: "What counts towards my prayer streak?", a: "A day counts when all five prayers are marked. Today never breaks your streak while it is still unfinished." },
  { q: "I prayed Isha after midnight. Does it still count?", a: "Yes. A day in Quran Bot runs from Fajr to Fajr, not midnight to midnight, so Isha belongs to the day before." },
  { q: "Can I mark a prayer later?", a: "You can mark a prayer while its time is open, or from its notification. After that it shows as missed, so the streak stays honest. Please still make up missed prayers; a scholar can guide you on how." },
  { q: "Do I need an account?", a: "No. Guests can track too, and it stays on the phone. Sign in if you want your streak saved to your account. What you tracked as a guest comes with you." },
  { q: "Is tracking prayer showing off?", a: "Your record is private. There are no leaderboards and nothing is posted. It is a reminder for you alone." },
];

export default function Page() {
  return (
    <Shell path="/salah-tracker" name="Salah tracker" credit title="A salah tracker that follows the Islamic day"
      lead="Mark each of the five prayers as you pray it. Complete all five and your streak grows by a day."
      cta={["Start with the next prayer", "Download Quran Bot free. You can begin tracking without an account."]}>
      <section className="col block shot">
        <div>
          <h2>Three habits, three streaks</h2>
          <ul>
            <li><b>Prayer:</b> mark all five, from Fajr to Isha.</li>
            <li><b>Quran:</b> open a surah and the day counts.</li>
            <li><b>Tasbih:</b> finish one full round.</li>
          </ul>
          <p>Everything sits on one home screen, next to the time left until the next prayer.</p>
        </div>
        <Phone src={home} alt="Quran Bot home screen with Quran and prayer streaks" />
      </section>
      <section className="col block">
        <h2>Five ways to pray more consistently</h2>
        <ol>
          <li><b>Begin with one prayer.</b> Choose the one you miss most and protect it for two weeks.</li>
          <li><b>Let the adhan decide.</b> Stand up when it plays, before you finish “one more thing”.</li>
          <li><b>Set the early reminder.</b> Fifteen minutes is enough time for wudu.</li>
          <li><b>Plan around prayer.</b> “After Dhuhr” is easier to keep than “at 1:40”.</li>
          <li><b>Return quickly.</b> If you miss one, pray the next. One gap should not become a week.</li>
        </ol>
      </section>
      <section className="col block"><h2>Guard your prayers</h2><Verse at={quoted.tracker} /><p><Link href="/quran/prayer">Read more verses about prayer</Link></p></section>
      <Questions items={faq} />
    </Shell>
  );
}
