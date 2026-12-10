import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BENX AI — Creator Toolkit",
  description: "Independent MCP tools for short-form and long-form video planning, script timing, localization briefs, and publishing readiness.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://benx-ai-kabeesh395-7768.vercel.app"),
  openGraph: {
    title: "BENX AI — Creator Toolkit",
    description: "A creator workflow toolkit for AI assistants and agents.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
