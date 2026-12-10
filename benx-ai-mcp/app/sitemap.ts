import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "https://benx-ai-kabeesh395-7768.vercel.app";
  return ["", "/connect", "/privacy", "/terms", "/support", "/llms.txt"].map((path) => ({ url: base + path }));
}
