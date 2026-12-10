import type { Metadata } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://benx-ai-kabeesh395-7768.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "BENX AI — Creator Toolkit",
    template: "%s | BENX AI",
  },
  description: "Independent MCP tools for short-form and long-form video planning, script timing, localization briefs, and publishing readiness.",
  applicationName: "BENX AI",
  keywords: [
    "BENX AI",
    "MCP server",
    "creator toolkit",
    "video planning",
    "YouTube Shorts planning",
    "script runtime estimator",
    "multilingual localization brief",
    "publishing checklist",
  ],
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "BENX AI — Creator Toolkit",
    description: "A creator workflow toolkit for AI assistants and agents.",
    type: "website",
    siteName: "BENX AI",
    url: "/",
  },
  twitter: {
    card: "summary",
    title: "BENX AI — Creator Toolkit",
    description: "Creator workflow tools exposed through a public MCP server.",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
