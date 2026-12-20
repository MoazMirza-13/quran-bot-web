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
