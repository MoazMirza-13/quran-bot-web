/* Fetches the exact verses the site quotes and writes src/data/verses.json.
   Finds every "s:a" or "s:a-b" reference in src/data/*.ts. Run: node scripts/fetch-verses.mjs [extra refs]
   Arabic: Tanzil Uthmani. English: Talal Itani's Clear Quran (CC BY-ND 4.0: never change a word). */
import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const refs = new Set(process.argv.slice(2));
for (const f of readdirSync("src/data").filter((f) => f.endsWith(".ts") && f !== "content.ts" && f !== "names.ts"))
  for (const m of readFileSync(`src/data/${f}`, "utf8").matchAll(/"(\d{1,3}:\d{1,3}(?:-\d{1,3})?)"/g)) refs.add(m[1]);

const want = {};
for (const r of refs) {
  const [s, a] = r.split(":");
  const [from, to = from] = a.split("-").map(Number);
  for (let i = from; i <= to; i++) (want[s] ??= new Set()).add(i);
}
// The API copy differs from clearquran.com in these places. The translator's own site wins.
const fixes = {
  "2:144": ["is the Truth from", "is the truth from"], "2:148": ["God is capable", "God is Capable"], "2:186": ["I Am near", "I am near"],
  "3:159": ["It is by of grace", "It is by grace"], "5:8": ["God is informed", "God is Informed"], "6:164": ["seek a Lord", "seek a lord"],
  "20:14": ["no God but I", "no god but I"], "21:83": ["and you are", "and You are"], "21:87": ["But then He cried", "But then he cried"],
  "27:19": ["blessings you have", "blessings You have"], "28:24": ["good you might", "good You might"], "43:13": ["Him Who placed", "Him who placed"],
  "59:23": ["besides Whom", "besides whom"], "66:8": ["You are capable", "You are Capable"], "96:1": ["In the Name", "In the name"],
};
const strip = (t) => t.replace(/\s+/g, " ").trim();
const out = {};
for (const s of Object.keys(want).map(Number).sort((a, b) => a - b)) {
  const res = await fetch(`https://api.alquran.cloud/v1/surah/${s}/editions/quran-uthmani,en.itani`);
  if (!res.ok) throw new Error(`Surah ${s}: ${res.status}`);
  const [ar, en] = (await res.json()).data;
  for (const a of [...want[s]].sort((x, y) => x - y)) {
    let arabic = strip(ar.ayahs[a - 1].text);
    // The source puts the bismillah in front of ayah 1
    if (a === 1 && s !== 1 && s !== 9) arabic = arabic.split(" ").slice(4).join(" ");
    let english = strip(en.ayahs[a - 1].text);
    const fix = fixes[`${s}:${a}`];
    if (fix) english = english.replace(fix[0], fix[1]);
    out[`${s}:${a}`] = [arabic, english];
  }
}
writeFileSync("src/data/verses.json", JSON.stringify(out, null, 1) + "\n");
console.log(Object.keys(out).length, "verses");
