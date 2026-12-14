import type { Metadata } from "next";

// Demos that come with a demo admin panel (public/demos/<slug>/admin.html).
// Gives them a clean /demos/<slug>/admin/ URL that forwards to the file, like the parent route does for demo.html.
const WITH_ADMIN = ["psychologos-rethymno", "phenom"];

export const dynamicParams = false;

export async function generateStaticParams() {
  return WITH_ADMIN.map((slug) => ({ slug }));
}

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default async function DemoAdminPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const href = `/demos/${slug}/admin.html`;
  return (
    <>
      <meta httpEquiv="refresh" content={`0;url=${href}`} />
      <script
        dangerouslySetInnerHTML={{ __html: `location.replace(${JSON.stringify(href)}+location.search+location.hash)` }}
      />
      <p style={{ padding: "120px 16px", textAlign: "center" }}>
        <a href={href}>Άνοιγμα διαχείρισης →</a>
      </p>
    </>
  );
}
