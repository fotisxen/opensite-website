import type { Metadata } from "next";
import { DEMOS } from "@/lib/demos";

// Client demos are standalone HTML files in public/demos/<slug>/demo.html (listed in lib/demos).
// This route gives them a clean URL (/demos/<slug>/) that forwards to the file.
// Plain HTML redirect (meta refresh + location.replace) because next/navigation's
// redirect() does not fire in the static export.

export const dynamicParams = false;

export async function generateStaticParams() {
  return DEMOS.map(({ slug }) => ({ slug }));
}

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default async function DemoPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const href = `/demos/${slug}/demo.html`;
  return (
    <>
      <meta httpEquiv="refresh" content={`0;url=${href}`} />
      <script
        // keep ?clean (and any #hash) so pitch links open the demo without the notes
        dangerouslySetInnerHTML={{ __html: `location.replace(${JSON.stringify(href)}+location.search+location.hash)` }}
      />
      <p style={{ padding: "120px 16px", textAlign: "center" }}>
        <a href={href}>Άνοιγμα demo →</a>
      </p>
    </>
  );
}
