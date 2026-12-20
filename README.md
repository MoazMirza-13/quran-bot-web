# Quran Bot website

Landing page for the Quran Bot app. Next.js, GSAP ScrollTrigger and Lenis. Scrolling moves through one day, Fajr to Isha.

- `npm run dev` to work on it, `npm run build` to check it.
- Text, Quran verses and FAQs: `src/data/content.ts`
- Store links, page title and description: `src/lib/site.ts`
- Scroll effects: `src/components/Motion.tsx` (off when the visitor prefers reduced motion)

## Deploy

Import the folder's Git repo in Vercel. No settings are needed: the site uses its Vercel production address.
With a custom domain, set `NEXT_PUBLIC_SITE_URL` (for example `https://example.com`) and redeploy.
