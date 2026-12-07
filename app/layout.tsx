import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { themeInitScript } from "@/lib/theme";
import { profile } from "@/data/site";
import "./globals.css";

/*
 * Fonts are self-hosted by next/font (no layout shift, no external request at runtime).
 * They are exposed as CSS variables and wired into Tailwind in tailwind.config.ts.
 */
const display = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

/** SEO + social sharing metadata. The share image comes from app/opengraph-image.tsx. */
const title = `${profile.name} — Full-Stack Developer`;
const description =
  "Full-stack MERN developer from Dhaka. MongoDB, Express, React, Next.js and Node.js. 500+ sites shipped.";

export const metadata: Metadata = {
  metadataBase: new URL("https://taslimul.com"),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description: "I engineer web apps that ship fast.",
    url: "/",
    siteName: "taslimul.com",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: "I engineer web apps that ship fast.",
  },
};

/** Browser UI colour (mobile address bar) for each theme. */
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F2F3EF" },
    { media: "(prefers-color-scheme: dark)", color: "#0E1012" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // suppressHydrationWarning: the theme script may add the "dark" class before React loads
    <html lang="en" className={`${display.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        {children}
        {/* Page-view analytics. Only records data once Analytics is enabled in the Vercel dashboard. */}
        <Analytics />
      </body>
    </html>
  );
}
