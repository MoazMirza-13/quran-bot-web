import type { Metadata } from "next";

const host = process.env.NEXT_PUBLIC_SITE_URL ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`);

/** Public address. Set NEXT_PUBLIC_SITE_URL once you have a custom domain. */
export const siteUrl = (host || "http://localhost:3000").replace(/\/$/, "");

export const appStoreId = "6820219255";
export const appStoreUrl = `https://apps.apple.com/app/id${appStoreId}`;
export const playUrl = "https://play.google.com/store/apps/details?id=com.moazmirza.quranbot";
export const contactEmail = "moazmirza13@gmail.com"; // the support address on Google Play

export const title = "Quran Bot: Muslim AI, Prayer Times & Quran App";
export const description =
  "Read and listen to the Quran, ask questions answered with cited verses, get prayer times and adhan, find the Qibla and keep your streak. Free on iPhone and Android.";

/** Title, description, canonical and share card for one page. The brand is dropped from long titles. */
export function pageMeta(path: string, pageTitle: string, pageDescription: string): Metadata {
  return {
    title: pageTitle.length > 48 ? { absolute: pageTitle } : pageTitle,
    description: pageDescription,
    alternates: { canonical: path },
    openGraph: {
      type: "website", url: path, siteName: "Quran Bot", title: pageTitle, description: pageDescription,
      images: [{ url: "/opengraph-image.jpg", width: 1200, height: 630, alt: "Quran Bot" }],
    },
  };
}

/** Every page except topics, home and privacy. Feeds the footer and the sitemap. */
export const features: [string, string][] = [
  ["/muslim-ai", "Muslim AI"],
  ["/quran", "Quran topics"],
  ["/prayer-times", "Prayer times"],
  ["/salah-tracker", "Salah tracker"],
  ["/qibla", "Qibla finder"],
  ["/tasbih", "Tasbih counter"],
  ["/duas", "Duas from the Quran"],
  ["/names-of-allah", "99 Names of Allah"],
  ["/prophets", "Prophets in the Quran"],
  ["/ramadan", "Ramadan 2027"],
];
