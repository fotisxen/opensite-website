import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";
import SiteChrome from "@/components/SiteChrome";
import TrackingProvider from "@/components/TrackingProvider";
import { GREEK_PATH_RE_SRC } from "@/lib/routes";
import { jsonLdScript, siteGraph } from "@/lib/schema";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin", "greek"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "OpenSite | Digital Agency for Business Growth",
    template: "%s | OpenSite",
  },
  description:
    "Modern digital solutions designed for real business growth. Websites, e-shops, desktop and mobile apps, intranets and SPFx, CRM systems, and SEO strategy.",
  other: {
    // Ownership check for the Google Business Profile listing. Google reads it
    // from the <head> of the home page; removing it can undo the verification.
    "business-profile-verification": "X4CeBY-EtNr2Y8sua_hCdO25u75a1EihajQVpXjbXlk",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        {/* One root layout serves both languages, so Next writes lang="en"
            into every file. scripts/fix-lang.mjs rewrites the exported Greek
            pages to lang="el" after the build, which is what crawlers read.
            This script is the fallback for client-side navigation between the
            two languages; SiteChrome keeps it right from then on. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `if(/${GREEK_PATH_RE_SRC}/.test(location.pathname))document.documentElement.lang="el"`,
          }}
        />
        {/* Who the business is and what it sells, on every page. See lib/schema.ts. */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdScript(siteGraph()) }}
        />
      </head>
      <body className={`${sora.variable} ${inter.variable} overflow-x-hidden`}>
        <SiteChrome>{children}</SiteChrome>
        <TrackingProvider />
      </body>
    </html>
  );
}
