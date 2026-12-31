<p align="center"><img src="src/app/icon.png" width="96" alt="Quran Bot icon"></p>

<h1 align="center">Quran Bot</h1>

<p align="center">
  A free Quran and prayer app for iPhone and Android.<br>
  Read, listen, ask questions, and keep up with your daily prayers.
</p>

<p align="center">
  <a href="https://apps.apple.com/app/id6820219255"><b>App Store</b></a> ·
  <a href="https://play.google.com/store/apps/details?id=com.moazmirza.quranbot"><b>Google Play</b></a> ·
  <a href="https://quran-bot-web.vercel.app"><b>Website</b></a>
</p>

<p align="center">
  <img src="src/images/home-dark.webp" width="22%" alt="Home screen">
  &nbsp;&nbsp;
  <img src="src/images/quran-dark.webp" width="22%" alt="Quran screen">
  &nbsp;&nbsp;
  <img src="src/images/explore-dark.webp" width="22%" alt="Explore screen">
  &nbsp;&nbsp;
  <img src="src/images/tasbih-dark.webp" width="22%" alt="Tasbih counter">
</p>

## Features

### Ask the Quran
- Ask a question in your own words and get an answer based on Quran verses.
- See the verses behind each answer, and listen to them.
- AI can make mistakes. For religious rulings, please ask a qualified scholar.

### Read and listen
- All 114 surahs in Arabic with English translation, by surah or juz.
- 8 reciters, with the current ayah highlighted as it plays.
- Read offline once the text has downloaded, and continue where you left off.
- Copy, share or favorite any ayah.

### Prayer
- Prayer times for your location, calculated on your phone.
- Adhan, takbir or silent alerts, set separately for each prayer.
- Mark your five daily prayers and see what is left today.
- Qibla compass with the distance to Makkah.

### Duas, dhikr and learning
- 126 duas and adhkar in 27 categories, with transliteration and source.
- Tasbih counter, and the 99 Names of Allah with meanings and audio.
- 25 Quran topics and the stories of 25 prophets.
- Hijri calendar with important Islamic dates.

### Every day
- Ayah, dua and Name of Allah of the day.
- Streaks for prayer, Quran and tasbih. The day starts at Fajr, not midnight.
- Optional reminders for reading and tasbih.

No account is needed. Signing in saves your chat history and favorites, and keeps your streaks in your account.

## Landing Page Screenshot
<img width="1800" height="1007" alt="Screenshot 2026-12-31 at 10 04 44 pm" src="https://github.com/user-attachments/assets/787c7e37-6629-4d81-a41f-f9deaa4a47aa" />


## About this repo

This is the app's landing page that scrolls through one day from Fajr to Isha, plus free pages for [Quran topics](https://quran-bot-web.vercel.app/quran), [prayer times](https://quran-bot-web.vercel.app/prayer-times), [Qibla](https://quran-bot-web.vercel.app/qibla), [tasbih](https://quran-bot-web.vercel.app/tasbih), [duas](https://quran-bot-web.vercel.app/duas) and more.

Built with Next.js, React, TypeScript, GSAP and Lenis.

### Run it

```bash
npm install
npm run dev
```

Then open http://localhost:3000. Use `npm run build` to check it before deploying.

### Where things are

- Text, Quran verses and FAQs: `src/data/content.ts`
- Store links, page title and description: `src/lib/site.ts`
- Scroll effects: `src/components/Motion.tsx` (off when the visitor prefers reduced motion)

### SEO

- **Topic pages:** text in `src/data/topics.ts`, shown at `/quran/<slug>`. Duas are in `src/data/duas.ts`.
- **Verses:** never type them. Add the reference, then run `node scripts/fetch-verses.mjs`.
- **New page:** add it to `features` in `src/lib/site.ts` (feeds the footer and sitemap) and use `pageMeta()` for its title and description.
- **Vercel variables:** `NEXT_PUBLIC_SITE_URL` (your domain) and `GOOGLE_SITE_VERIFICATION` (the code from Search Console).
- **Every year:** update the dates in `src/app/ramadan/page.tsx` and the label in `src/lib/site.ts`.
