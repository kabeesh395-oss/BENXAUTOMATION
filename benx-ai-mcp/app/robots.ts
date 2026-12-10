import type { MetadataRoute } from "next";
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: "https://benx-ai-kabeesh395-7768.vercel.app/sitemap.xml" };
}
