import type { MetadataRoute } from "next";
import { topics } from "@/data/topics";
import { features, siteUrl } from "@/lib/site";

/** Change this when page content really changes. */
const updated = "2026-12-20";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", ...features.map(([href]) => href), ...topics.map((t) => `/quran/${t.slug}`), "/privacy"].map((path) => ({
    url: `${siteUrl}${path}`,
    lastModified: updated,
  }));
}
