import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { siteConfig } from "@/lib/site-config";
import "./globals.css";

/**
 * Self-hosted by next/font at build time — no render-blocking request to
 * Google, no layout shift, and the same typeface on every OS. The previous
 * system-font stack meant the site rendered in Segoe UI on Windows.
 */
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

/**
 * Carries every technical signal: stack names, section labels, dates and
 * figures. Separating them from prose is what stops a list of technologies
 * from reading like more sentence, and it is the site's main typographic
 * device — appropriate for someone whose work is pipelines and infrastructure.
 */
const mono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-mono",
});

const title = `${siteConfig.name} — ${siteConfig.role}`;
const description =
  "Full-Stack Engineer building data infrastructure. Django, Python and AWS in production; Airflow, dbt and BigQuery in practice. Open to data engineering roles and internships.";

export const metadata: Metadata = {
  // Without this, every relative OG/Twitter URL below resolves incorrectly.
  metadataBase: new URL(siteConfig.url),
  title: {
    default: title,
    template: `%s — ${siteConfig.name}`,
  },
  description,
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  keywords: [
    "Data Engineer",
    "Full-Stack Engineer",
    "Airflow",
    "dbt",
    "BigQuery",
    "Django",
    "AWS",
    "Python",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: siteConfig.url,
    siteName: siteConfig.name,
    title,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

/**
 * The site is deliberately dark-only, so it declares that rather than leaving
 * the browser to guess: `colorScheme` makes native scrollbars, form controls
 * and the pull-to-refresh surface match instead of flashing white, and
 * `themeColor` tints mobile browser chrome to the page background.
 */
export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#050510",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  // suppressHydrationWarning is scoped to this element's own attributes: the
  // inline script below adds `js` to the class list before React hydrates, so
  // server and client markup differ here by design.
  return (
    <html
      lang="en"
      className={`${inter.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/*
          Marks that scripting is available before first paint, which is what
          gates the scroll-reveal styles. Without it, a visitor with JavaScript
          disabled would see a page stuck at opacity 0.
        */}
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.classList.add('js')`,
          }}
        />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
