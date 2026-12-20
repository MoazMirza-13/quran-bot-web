import Image from "next/image";
import Link from "next/link";
import { Footer, JsonLd } from "@/components/Shell";
import { Compass, Moon, Phone, Skyline, Stars, StoreButtons, Wall } from "@/components/Art";
import Motion from "@/components/Motion";
import { chats, dhikr, duha, faqs, library } from "@/data/content";
import { groups, topic } from "@/data/topics";
import { names } from "@/data/names";
import { appStoreUrl, contactEmail, description, pageMeta, playUrl, siteUrl, title } from "@/lib/site";
import home from "@/images/home-dark.webp";
import reader from "@/images/reader-light.webp";
import explore from "@/images/explore-dark.webp";
import hero from "@/images/onboarding-hero.webp";
import logo from "@/images/logo.webp";

const jsonLd = [
  { "@context": "https://schema.org", "@type": "WebSite", name: "Quran Bot", alternateName: ["QuranBot", "Quran Bot app"], url: siteUrl, inLanguage: "en" },
  { "@context": "https://schema.org", "@type": "Organization", name: "Quran Bot", url: siteUrl, logo: `${siteUrl}/icon.png`, email: contactEmail, sameAs: [appStoreUrl, playUrl] },
  {
    "@context": "https://schema.org",
    "@type": "MobileApplication",
    name: "Quran Bot",
    description,
    url: siteUrl,
    image: `${siteUrl}/opengraph-image.jpg`,
    operatingSystem: "iOS, Android",
    applicationCategory: "ReferenceApplication",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    sameAs: [appStoreUrl, playUrl],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  },
];

export const metadata = { ...pageMeta("/", title, description), title: { absolute: title } };

const stores = { appStoreUrl, playUrl };
const nameRows = [names.slice(0, 20), names.slice(20, 40), names.slice(40, 60)];

export default function Page() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <Motion />

      <header className="nav">
        <a href="#top" className="brand"><Image src={logo} alt="" width={34} height={34} />Quran Bot</a>
        <div className="daydial" aria-hidden="true">
          <svg viewBox="0 0 120 34">
            <path id="arc" d="M6 30C34-2 86-2 114 30" fill="none" stroke="#fff" strokeOpacity=".3" strokeWidth="2" strokeDasharray="2 5" strokeLinecap="round" />
            <circle id="sun" cx="6" cy="30" r="5" fill="#F3CD85" />
          </svg>
          <span id="now">Fajr</span>
        </div>
        <a href="#download" className="get">Get the app</a>
      </header>

      <main id="top">
        {/* Fajr: walk through the arch */}
        <section className="hero" data-prayer="Fajr">
          <div className="stage">
            <div className="sky">
              <Stars />
              <div className="dawn" />
              <Skyline far />
              <Skyline />
            </div>
            <div className="archbox">
              <Phone src={home} alt="Quran Bot home screen with the next prayer, streaks and today’s tasks" preload />
              <Wall />
            </div>
            <div className="copy">
              <h1>Your whole deen, from Fajr to Isha</h1>
              <p>The free Islamic app to read the Quran, ask Muslim AI, pray on time and keep your streak.</p>
              <StoreButtons {...stores} />
            </div>
            <p className="after">A new day begins at Fajr. Quran Bot is there for all of it.</p>
          </div>
        </section>

        {/* Duha: Surah Ad-Duha lights up word by word */}
        <section className="read" data-prayer="Sunrise">
          <div className="stage">
            <div className="wrap split">
              <div>
                <h2>Read and listen to the Quran, verse by verse</h2>
                <div className="ayahs">
                  {duha.map((v) => (
                    <div className="ayah" key={v.n}>
                      <p className="ar" lang="ar" dir="rtl">{v.ar.split(" ").map((w, i) => <span className="w" key={i}>{w} </span>)}</p>
                      <p className="w">{v.en}</p>
                    </div>
                  ))}
                </div>
                <p className="note">Surah Ad-Duha 93:1–3, Sahih International</p>
                <ul className="facts">
                  <li>All 114 surahs</li><li>8 reciters</li><li>Reads offline</li><li>Remembers your place</li>
                </ul>
              </div>
              <Phone src={reader} alt="Surah Ad-Duha open in the Quran Bot reader with recitation playing" className="tilt" />
            </div>
          </div>
        </section>

        {/* Dhuhr: ask */}
        <section className="ask" data-prayer="Dhuhr">
          <div className="stage">
            <div className="wrap split">
              <div>
                <h2>Ask anything. Get the exact ayah.</h2>
                <p className="lead">Every answer comes with the verses behind it, so you can read and hear them for yourself.</p>
                <div className="qs">
                  {chats.map((c, i) => <button key={i} type="button" data-q={i} className={i ? "" : "on"}>{c.q}</button>)}
                </div>
              </div>
              <div className="chats">
                {chats.map((c, i) => (
                  <article className="chat" key={i}>
                    <p className="bubble">{c.q}</p>
                    <div className="answer">
                      <p>{c.a}</p>
                      <blockquote className="verse">
                        <cite>{c.ref}</cite>
                        <p className="ar" lang="ar" dir="rtl">{c.ar}</p>
                        <p>{c.en}</p>
                      </blockquote>
                    </div>
                  </article>
                ))}
                <p className="note">Example answers. AI can make mistakes, so check the verses, and ask a scholar for rulings.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Asr: compass */}
        <section className="pray" data-prayer="Asr">
          <div className="stage">
            <div className="wrap split">
              <div>
                <h2>Prayer times, adhan and Qibla, wherever you are</h2>
                <p className="lead">Times are worked out on your phone from your location, so they’re there even without a signal.</p>
                <dl className="alerts">
                  <div><dt>Adhan</dt><dd>The call to prayer, when it’s time</dd></div>
                  <div><dt>Takbir</dt><dd>A short Allahu Akbar</dd></div>
                  <div><dt>Silent</dt><dd>Just a banner, for work or class</dd></div>
                </dl>
                <p className="lead">Choose a different one for each prayer, with a reminder 15 minutes before if you want it.</p>
              </div>
              <div className="finder">
                <Compass />
                <p id="turn"><b>You’re facing the Kaaba</b></p>
                <p className="note">Example from London, 119° from true north</p>
              </div>
            </div>
          </div>
        </section>

        {/* Sunset */}
        <section className="sunset" data-prayer="Maghrib" aria-label="Sunset">
          <div className="disc" />
          <p className="big" aria-hidden="true">Maghrib</p>
          <Skyline far />
          <Skyline />
        </section>

        {/* Maghrib: tasbih */}
        <section className="tasbih" data-prayer="Maghrib">
          <div className="stage">
            <div className="wrap">
              <h2>After the prayer, count every bead</h2>
              <div className="ring">
                {Array.from({ length: 33 }, (_, i) => <i className="bead" key={i} style={{ "--a": `${(i * 360) / 33}deg` } as React.CSSProperties} />)}
                <div className="count">
                  <b id="count">33</b><span id="of">of 33</span>
                </div>
              </div>
              <div className="dhikrs">
                {dhikr.map((d) => (
                  <div className="dhikr" key={d.label}>
                    <p className="ar" lang="ar" dir="rtl">{d.ar}</p>
                    <p><b>{d.label}</b> {d.en}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Explore */}
        <section className="explore" data-prayer="Maghrib">
          <div className="wrap"><h2>Something to learn every day</h2></div>
          <div className="names">
            {nameRows.map((row, i) => (
              <ul className="drift" key={i} lang="ar" dir="rtl">
                {row.map(([ar, tr, en]) => <li key={tr} title={`${tr}: ${en}`}>{ar}</li>)}
              </ul>
            ))}
            <Phone src={explore} alt="Explore screen with the name of the day, duas, tasbih, Hijri calendar, topics and prophets" />
          </div>
          <div className="wrap library">
            {library.map((l) => <div key={l.t}><b data-n={l.n}>{l.n}</b><h3>{l.t}</h3><p>{l.d}</p></div>)}
          </div>
        </section>

        {/* Isha: thirty nights */}
        <section className="streak" data-prayer="Isha">
          <div className="stage">
            <Stars n={90} seed={31} />
            <div className="wrap">
              <h2><span id="nights">30</span> nights in a row</h2>
              <div className="moons">
                {Array.from({ length: 30 }, (_, i) => {
                  const p = i < 15 ? (i + 1) / 15 : (30 - i) / 16;
                  return <Moon key={i} p={p} waning={i > 14} />;
                })}
              </div>
              <div className="three">
                <p><b>Quran</b>Open a surah and the day counts.</p>
                <p><b>Prayer</b>Mark all five, from Fajr to Isha.</p>
                <p><b>Tasbih</b>Finish one full round.</p>
              </div>
              <p className="lead">Days run from Fajr to Fajr, so Isha after midnight still counts.</p>
            </div>
          </div>
        </section>

        <section className="index" data-prayer="Isha">
          <div className="wrap">
            <h2>What does the Quran say about…</h2>
            {groups.map(([name, slugs]) => (
              <div className="group" key={name}>
                <h3>{name}</h3>
                <ul>{slugs.map((s) => <li key={s}><Link href={`/quran/${s}`}>{topic(s)!.label}</Link></li>)}</ul>
              </div>
            ))}
          </div>
        </section>

        <section className="faq" data-prayer="Isha">
          <div className="wrap split">
            <h2>Good to know</h2>
            <div>
              {faqs.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}
            </div>
          </div>
        </section>

        <section className="end" id="download" data-prayer="Isha">
          <div className="wrap split">
            <div>
              <h2>Be ready for the next Fajr</h2>
              <p className="lead">Download Quran Bot free. You don’t need an account to start.</p>
              <StoreButtons {...stores} />
            </div>
            <Image className="art" src={hero} alt="An open Quran on a wooden stand under a crescent moon" sizes="(max-width: 800px) 92vw, 560px" />
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
