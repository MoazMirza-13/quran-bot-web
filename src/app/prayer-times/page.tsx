import Link from "next/link";
import { Phone } from "@/components/Art";
import Shell, { Questions, Verse } from "@/components/Shell";
import { TimesTool } from "@/components/Tools";
import { quoted } from "@/data/guide";
import { pageMeta } from "@/lib/site";
import prayer from "@/images/prayer-light.webp";

export const metadata = pageMeta("/prayer-times", "Prayer times today near you", "See today’s Fajr, Dhuhr, Asr, Maghrib and Isha times for where you are. Choose your calculation method and Asr time. Free, with no sign-up.");

const faq = [
  { q: "Why do prayer times differ between apps and mosques?", a: "Mostly because of Fajr and Isha. They depend on how far the sun is below the horizon, and authorities use different angles. The Muslim World League uses 18° for Fajr and 17° for Isha. ISNA uses 15° for both. Mosques may also add a few minutes or set their own jamaah time." },
  { q: "What is the difference between Shafi and Hanafi Asr?", a: "In the Shafi, Maliki and Hanbali schools, Asr begins when an object’s shadow equals its height, not counting its shadow at noon. In the Hanafi school it begins when the shadow is twice the height, so it is later. You can switch between them above." },
  { q: "Can I get adhan notifications?", a: "Yes, in the Quran Bot app. For each prayer choose a short adhan, a takbir, a silent banner or nothing, with an optional reminder 15 minutes before. The app currently uses the Muslim World League method with the standard Asr time." },
  { q: "Do prayer times work offline?", a: "In the app, yes. Times are worked out on your phone from your last known location." },
];

export default function Page() {
  return (
    <Shell path="/prayer-times" name="Prayer times" credit title="Prayer times today"
      lead="See when Fajr, Dhuhr, Asr, Maghrib and Isha begin where you are."
      cta={["Hear the adhan when it’s time", "Quran Bot works out your prayer times on your phone and alerts you for each one."]}>
      <div className="col"><TimesTool /></div>
      <section className="col block">
        <h2>When each prayer begins</h2>
        <table className="grid">
          <thead><tr><th>Prayer</th><th>Begins</th><th>Ends</th></tr></thead>
          <tbody>
            <tr><th>Fajr</th><td>At true dawn, before sunrise</td><td>Sunrise</td></tr>
            <tr><th>Dhuhr</th><td>Just after the sun passes its highest point</td><td>Asr</td></tr>
            <tr><th>Asr</th><td>When shadows reach a set length in the afternoon</td><td>Sunset</td></tr>
            <tr><th>Maghrib</th><td>Right after sunset</td><td>When twilight fades</td></tr>
            <tr><th>Isha</th><td>Once twilight has gone</td><td>Schools differ: the middle of the night, or Fajr</td></tr>
          </tbody>
        </table>
        <p>It is best to pray early in each window. The details vary a little between schools of law.</p>
      </section>
      <section className="col block"><h2>Why prayer has set times</h2><Verse at={quoted.prayerTimes} /></section>
      <section className="col block shot">
        <div>
          <h2>Never lose track of the next prayer</h2>
          <p>The app shows the time left, plays the adhan, and lets you mark each prayer as you go. See how the <Link href="/salah-tracker">salah tracker</Link> works, or <Link href="/qibla">find your Qibla</Link>.</p>
        </div>
        <Phone src={prayer} alt="Prayer times for the day in Quran Bot" />
      </section>
      <Questions items={faq} />
    </Shell>
  );
}
