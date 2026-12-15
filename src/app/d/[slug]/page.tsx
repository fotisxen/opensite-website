import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";

// Demo-first outreach pages live in public/d/<slug>/demo.html (written by leads/pipeline/demo-build.js).
// The emails link to /d/<slug>/, and the Hostinger Next server does not serve a folder's index.html,
// so this route gives that URL a page that forwards to the file, like /demos/<slug>/ does.

export const dynamicParams = false;

export async function generateStaticParams() {
  const dir = path.join(process.cwd(), "public", "d");
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((e) => e.isDirectory() && fs.existsSync(path.join(dir, e.name, "demo.html")))
    .map((e) => ({ slug: e.name }));
}

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default async function OutreachDemoPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const href = `/d/${slug}/demo.html`;
  return (
    <>
      <meta httpEquiv="refresh" content={`0;url=${href}`} />
      <script
        dangerouslySetInnerHTML={{ __html: `location.replace(${JSON.stringify(href)}+location.search+location.hash)` }}
      />
      <p style={{ padding: "120px 16px", textAlign: "center" }}>
        <a href={href}>Άνοιγμα δείγματος →</a>
      </p>
    </>
  );
}
