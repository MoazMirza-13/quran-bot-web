# Website growth plan

Written 20 December 2026.

**Goal:** bring people from Google to the app without ads.
**How:** answer real questions on real pages, and make the app the natural next step.
**Deadline that matters:** Ramadan starts around 8 February 2027. Google can take weeks to rank new pages, so phases 0 to 2 should be live by mid-January.

## Order of work

| Phase | What | Pages | When |
|---|---|---|---|
| 0 | Deploy and measure | 1 | Now |
| 1 | Topic pages | 25 + index | Built 20 December |
| 2 | Ramadan page | 1 | Built 20 December |
| 3 | Dua pages | 27 + index | By 24 January |
| 4 | 99 Names and prophets | 2 indexes, then single pages | After Ramadan starts |
| 5 | Other languages | 10 per language | Only if the English pages bring visitors |

Phase 1 comes first because it matches what makes the app different: questions answered with verses.

**Built on 20 December:** all 25 topics, `/ramadan`, `/duas` (Quran duas only), `/names-of-allah`, `/prophets`, `/muslim-ai`, `/prayer-times`, `/salah-tracker`, `/qibla` and `/tasbih`. Still to do: someone knowledgeable should review the text, and phase 0 below.

## Phase 0: deploy and measure

- [ ] Deploy to Vercel
- [ ] Choose the domain **before** adding pages. Moving later loses time. Set `NEXT_PUBLIC_SITE_URL`
- [ ] Add the site to Google Search Console and submit `/sitemap.xml`
- [ ] Set up download tracking (next section)
- [ ] Replace the portfolio link in both store listings

## Download tracking

**Goal:** know which pages bring installs, so we improve the right ones. Do this before launch, because past visits can't be recovered.

| Question | Tool |
|---|---|
| Which searches show the site? | Google Search Console |
| Which pages do people visit? | Vercel Web Analytics |
| Which page made them tap a store button? | A click event with the page and the store |
| Did they install? | Tagged links, read in Play Console and App Store Connect |

- [ ] Turn on Vercel Web Analytics and add its script to `layout.tsx`
- [ ] Send a `store_click` event from `StoreButtons`, with `store` (apple or google) and `page`. Check first that our Vercel plan includes custom events
- [ ] **Google Play:** add a `referrer` to the link, with `utm_source=website` and `utm_campaign=<page>`
- [ ] **Apple:** create a campaign link in App Store Connect and use the page name as the campaign
- [ ] Update the privacy page **before** turning this on. It must say what is counted, and "use no tracking tools" must be reworded
- [ ] Test one tap per store on a real phone

Keep it private: count pages and taps only. Never record what people type, their location or who they are.

Small numbers may not show in the store reports, so trust the click counts first.

## Phase 1: topic pages

**Address:** `/quran/patience`, with an index at `/quran`
**Title:** "What does the Quran say about patience?"

### The 25 pages

| Group | Topics |
|---|---|
| **Build first** | Patience, Fear & anxiety, Sadness, Forgiveness, Parents, Hope, Gratitude, Trust in Allah |
| Feelings | Love, Anger, Peace, Guilt |
| Turning back | Mercy, Sin, Repentance, Guidance, Purpose |
| Practice | Prayer, Charity, Fasting, Knowledge, Good deeds, Justice |
| Next life | Death, Paradise |

This order is a judgment, not search data. Check it in Google Keyword Planner or Google's suggestions first, then let Search Console decide. Do Fasting early too, because of Ramadan.

### What each page has

1. The question as the heading
2. A 2 to 3 sentence answer that only says what the verses say
3. 6 to 10 verses: Arabic, English, reference, and one line on why it is here
4. Two or three related questions, such as "How do I stay patient in hardship?"
5. Links to 3 related topics and a matching dua page
6. "Ask your own question in Quran Bot", with store buttons

### Where the content comes from

- Topic names: `quran-bot/src/data/topics.ts`
- Verse references: 248 of them, in Supabase (`0004_topic_verses.sql`). Some were picked by hand, others by similarity
- Export them once to a file in this repo and build static pages. No database calls when someone visits

### Rules

- **Read every verse choice before publishing.** Similarity matches can be off topic or miss context
- Write each introduction properly. 25 near-identical pages can be ignored by Google as thin content
- Publish the first 8, check they look right, then add the rest
- Have someone knowledgeable review the introductions

## Phase 2: Ramadan page

**Address:** `/ramadan`. Keep the same address every year so it builds strength.

- When Ramadan 2027 is expected, with a note that it depends on moon sighting
- What the Quran says about fasting (2:183 to 2:187)
- A simple plan to read the whole Quran: one juz a day for 30 days
- Suhoor and iftar duas. **These are not in the app's data**, so they need a trusted source
- How the app helps: Fajr and Maghrib alerts, Quran streak, tasbih

Later idea: a free 30-day Quran reading tracker to print or share.

## Phase 3: dua pages

**Address:** `/duas/travel`, with an index at `/duas`

The app has 126 duas in 27 categories, so one page per category.

- **Build first:** morning, evening, sleep, distress, travel, illness, parents, forgiveness
- Each dua shows Arabic, transliteration, translation and source
- Categories with only 2 or 3 duas (home, weather, gratitude) can share a page

## Phase 4: 99 Names and prophets

- `/names-of-allah`: all 99 on one page first. Single pages only if it gets visitors
- `/prophets`: all 25 on one page, then single pages for Musa, Yusuf, Ibrahim, Isa and Nuh. Keep the app's rule of stating only what the cited passages say

These searches are popular and have strong competitors, so they come later.

## Phase 5: only if the first phases work

- **Other languages:** see the next section
- **Live compass on `/qibla`:** the page gives the angle now. A moving compass is possible, but phone support in browsers varies
- **Prayer times by city:** skip for now. Big sites own these searches. `/prayer-times` already works from the visitor's location

## Languages

**When:** after the English pages bring steady visitors, at the end-of-March check. Languages multiply the review work, so add one at a time.

**Suggested order:** this is a judgment, not search data. Let the countries in Search Console and the stores decide.

| Order | Language | Why | Watch out for |
|---|---|---|---|
| 1 | Urdu | Large audience, and reviewers should be easy to find from Pakistan | Right to left, and needs its own font |
| 2 | Indonesian | Very large Muslim audience, left to right | Needs a native reviewer |
| 3 | Turkish or French | Large audiences | Needs a native reviewer |
| Later | Arabic | Very large audience | Strongest competition, and readers expect tafsir |

**Start small:** the 8 best topic pages, `/duas` and `/ramadan` in one language. Add more only if those get visitors.

### How to build it

- [ ] Address: `/ur/quran/patience`. English stays where it is
- [ ] Link the versions to each other with `hreflang`, and list them in the sitemap
- [ ] Set `lang` and `dir` on each page. Test the layout right to left
- [ ] Translate titles and descriptions from what people really search, not word for word
- [ ] Add a visible language switcher. Never redirect people automatically

### Rules

- **Quran text:** use a published translation whose licence allows it, with credit. Never machine-translate verses
- **Our own text:** a fluent Muslim reader must review it before publishing
- Don't publish half-translated pages

### The app and stores

- **Store listings first:** translating the title, subtitle, keywords and description is quick and can help before any web page does
- The app's Quran text and buttons are in English. Say so in the translated listing, so people aren't disappointed
- Translate the app only if a language brings real installs

## Bringing people in without Google

- **Short videos:** one topic page gives one video, such as "I asked what the Quran says about anxiety". Post to TikTok, Reels and Shorts with the page link
- **Verse images:** a share button on each verse that makes a good-looking image with the site address
- **App links:** when someone shares an ayah from the app, link to its topic page
- **Communities:** answer questions where they are asked and link only when it helps. No spam

## Sort out before publishing Quran and dua content

From `quran-bot/assets/CREDITS.md`. These matter more on public pages:

- [x] **English translation on the new pages:** Talal Itani's Clear Quran, CC BY-ND 4.0. Free to use with credit, wording unchanged. Checked against clearquran.com
- [ ] The landing page still quotes six Sahih International verses. Check its terms or switch them
- [ ] The app uses the same translation, so it needs the same credit. Its copy may have the small errors listed in `scripts/fetch-verses.mjs`
- [ ] **Dua translations:** came from UmmahAPI, which gives no licence. Check, or use another source
- [ ] **99 Names audio:** reciter and licence unknown. Do not put it on the website
- [ ] Copy Arabic from a verified source. Never retype it

## App fixes that protect this traffic

- [ ] Surahs that can be saved cut short (`quran-bot/docs/bugs.md`, bug 1)
- [ ] No Hanafi Asr option. Update the website FAQ when this is added
- [ ] In-app review prompt, so new users turn into ratings

## Check once a month

| Look at | Where | What to do |
|---|---|---|
| Pages Google has indexed | Search Console | If a page is missing after 4 weeks, improve its text and link to it more |
| Searches showing the site | Search Console | Add those questions to the matching page |
| Pages with views but few clicks | Search Console | Rewrite the title and description |
| Store clicks per page | Vercel Analytics | Copy what the best page does |

**Decide at the end of March:** if topic pages bring steady visitors, do phases 4 and 5. If not, put the time into short videos and ratings.
