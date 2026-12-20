import type { Metadata, Viewport } from "next";
import { Manrope, Noto_Naskh_Arabic } from "next/font/google";
import { appStoreId, description, siteUrl, title } from "@/lib/site";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";

const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"] });
const naskh = Noto_Naskh_Arabic({
  variable: "--font-naskh",
  subsets: ["arabic"],
  weight: ["500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: "%s | Quran Bot" },
  description,
  applicationName: "Quran Bot",
  itunes: { appId: appStoreId },
  twitter: { card: "summary_large_image" },
  // Paste the code from Google Search Console into this variable on Vercel
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
};

export const viewport: Viewport = { themeColor: "#0D0F2B" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${manrope.variable} ${naskh.variable}`}>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
