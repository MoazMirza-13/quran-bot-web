# Quran Bot website

Landing page for the Quran Bot app. Next.js, GSAP ScrollTrigger and Lenis. Scrolling moves through one day, Fajr to Isha.

- `npm run dev` to work on it, `npm run build` to check it.
- Text, Quran verses and FAQs: `src/data/content.ts`
- Store links, page title and description: `src/lib/site.ts`
- Scroll effects: `src/components/Motion.tsx` (off when the visitor prefers reduced motion)

## Deploy

Import the folder's Git repo in Vercel. No settings are needed: the site uses its Vercel production address.
With a custom domain, set `NEXT_PUBLIC_SITE_URL` (for example `https://example.com`) and redeploy.

## SEO

- **Topic pages:** text in `src/data/topics.ts`, shown at `/quran/<slug>`. Duas are in `src/data/duas.ts`.
- **Verses:** never type them. Add the reference, then run `node scripts/fetch-verses.mjs`.
- **New page:** add it to `features` in `src/lib/site.ts` (feeds the footer and sitemap) and use `pageMeta()` for its title and description.
- **Vercel variables:** `NEXT_PUBLIC_SITE_URL` (your domain) and `GOOGLE_SITE_VERIFICATION` (the code from Search Console).
- **Every year:** update the dates in `src/app/ramadan/page.tsx` and the label in `src/lib/site.ts`.
