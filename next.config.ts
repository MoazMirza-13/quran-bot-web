import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Cache Components is off on purpose: every page is static, and only without it can
  // dynamicParams = false give unknown /quran/… addresses a real 404.
};

export default nextConfig;
