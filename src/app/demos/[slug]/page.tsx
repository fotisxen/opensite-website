import type { Metadata } from "next";
import { DEMOS, demoPath } from "@/lib/demos";
import { BASE_URL } from "@/lib/landing";

// Client demos are standalone HTML files in public/demos/<slug>/demo.html (listed in lib/demos).
// This route gives them a clean URL (/demos/<slug>/) that forwards to the file.
// Plain HTML redirect (meta refresh + location.replace) because next/navigation's
// redirect() does not fire in the static export.

export const dynamicParams = false;

export async function generateStaticParams() {
  return DEMOS.map(({ slug }) => ({ slug }));
}

// Link previews (WhatsApp, email) read this page, not the demo file it forwards to.
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const robots = { index: false, follow: false };
  const s = DEMOS.find((d) => d.slug === slug)?.showcase;
  if (!s) return { robots };
  const images = [{ url: BASE_URL + s.image, width: 1200, height: 630, alt: s.title }];
  return {
    robots,
    title: { absolute: `${s.title} | OpenSite` },
    description: s.description,
    openGraph: {
      type: "website",
      locale: "el_GR",
      url: BASE_URL + demoPath(slug),
      siteName: "OpenSite",
      title: s.title,
      description: s.description,
      images,
    },
    twitter: { card: "summary_large_image", title: s.title, description: s.description, images },
  };
}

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
