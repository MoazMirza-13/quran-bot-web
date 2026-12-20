import { Coordinates, Qibla } from "adhan";
import Shell, { Questions, Verse } from "@/components/Shell";
import { QiblaTool } from "@/components/Tools";
import { quoted } from "@/data/guide";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("/qibla", "Qibla finder: direction from where you are", "Find the Qibla direction from your location in one tap, or look it up for major cities. Free, works in your browser, and your location stays private.");

const cities: [string, number, number][] = [
  ["Berlin", 52.52, 13.405], ["Birmingham", 52.4862, -1.8904], ["Cairo", 30.0444, 31.2357], ["Chicago", 41.8781, -87.6298],
  ["Delhi", 28.6139, 77.209], ["Dhaka", 23.8103, 90.4125], ["Dubai", 25.2048, 55.2708], ["Houston", 29.7604, -95.3698],
  ["Istanbul", 41.0082, 28.9784], ["Jakarta", -6.2088, 106.8456], ["Karachi", 24.8607, 67.0011], ["Kuala Lumpur", 3.139, 101.6869],
  ["Lagos", 6.5244, 3.3792], ["Lahore", 31.5204, 74.3587], ["London", 51.5074, -0.1278], ["Los Angeles", 34.0522, -118.2437],
  ["New York", 40.7128, -74.006], ["Paris", 48.8566, 2.3522], ["Sydney", -33.8688, 151.2093], ["Toronto", 43.6532, -79.3832],
];
const points = ["north", "north-east", "east", "south-east", "south", "south-west", "west", "north-west"];

const faq = [
  { q: "Why does the Qibla point north-east from North America?", a: "The shortest path to Makkah curves over the globe. On a flat map it looks strange, but on a globe the line from New York sets off towards the north-east." },
  { q: "Why is my compass a few degrees off?", a: "A compass points to magnetic north, which differs from true north depending on where you are. Metal, magnets and phone cases also pull it. Move away from metal and turn your phone in a figure of eight to recalibrate." },
  { q: "What if I can’t find the exact direction?", a: "Do your best to work it out, then pray. If you are in a mosque, follow its direction." },
];

export default function Page() {
  return (
    <Shell path="/qibla" name="Qibla finder" credit title="Find your Qibla direction"
      lead="The Qibla is the direction of the Kaaba in Makkah, which Muslims face in prayer. Tap the button to get the angle from where you are."
      cta={["Let your phone point the way", "The Quran Bot app has a live compass that turns with you and tells you when you are facing the Kaaba."]}>
      <div className="col"><QiblaTool /></div>
      <section className="col block">
        <h2>Qibla direction by city</h2>
        <p>Degrees are measured clockwise from true north.</p>
        <table className="grid">
          <thead><tr><th>City</th><th>Angle</th><th>Roughly</th></tr></thead>
          <tbody>
            {cities.map(([city, lat, lon]) => {
              const deg = Math.round(Qibla(new Coordinates(lat, lon)));
              return <tr key={city}><th>{city}</th><td>{deg}°</td><td>{points[Math.round(deg / 45) % 8]}</td></tr>;
            })}
          </tbody>
        </table>
      </section>
      <section className="col block"><h2>The verse about the Qibla</h2><Verse at={quoted.qibla} note="The Sacred Mosque in Makkah surrounds the Kaaba." /></section>
      <Questions items={faq} />
    </Shell>
  );
}
