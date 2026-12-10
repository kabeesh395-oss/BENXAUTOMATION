import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "https://benx-ai.vercel.app";
  return ["", "/privacy", "/terms", "/support", "/llms.txt"].map((path) => ({ url: base + path }));
}
