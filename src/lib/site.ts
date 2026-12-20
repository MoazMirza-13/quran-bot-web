const host = process.env.NEXT_PUBLIC_SITE_URL ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`);

/** Public address. Set NEXT_PUBLIC_SITE_URL once you have a custom domain. */
export const siteUrl = (host || "http://localhost:3000").replace(/\/$/, "");

export const appStoreId = "6820219255";
export const appStoreUrl = `https://apps.apple.com/app/id${appStoreId}`;
export const playUrl = "https://play.google.com/store/apps/details?id=com.moazmirza.quranbot";
export const privacyUrl = "https://www.termsfeed.com/live/41bdebdc-2ab1-4bf6-bfe8-a1a895b7e8c5";

export const title = "Quran Bot: Muslim AI, Prayer Times & Quran App";
export const description =
  "Read and listen to the Quran, ask questions answered with cited verses, get prayer times and adhan, find the Qibla and keep your streak. Free on iPhone and Android.";
