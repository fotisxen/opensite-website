import Link from "next/link";
import { notFound } from "next/navigation";
import GreekFrame from "@/components/greek/GreekFrame";
import { CtaBand, SECTION } from "@/components/greek/pieces";
import { arthra } from "@/lib/arthra";
import { BASE_URL } from "@/lib/landing";

export function generateStaticParams() {
  return arthra.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = arthra.find((x) => x.slug === slug);
  if (!a) return {};
  const url = `${BASE_URL}/el/arthra/${a.slug}/`;
  return {
    title: { absolute: `${a.title} | OpenSite` },
    description: a.excerpt,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      locale: "el_GR",
      url,
      title: a.title,
      description: a.excerpt,
      siteName: "OpenSite",
    },
  };
}

export default async function ArthroPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = arthra.find((x) => x.slug === slug);
  if (!a) notFound();

  // Three more articles to read, so no article is a dead end for a reader
  // or for Google.
  const more = arthra.filter((x) => x.slug !== a.slug).slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.title,
    description: a.excerpt,
    datePublished: a.date,
    inLanguage: "el",
    mainEntityOfPage: `${BASE_URL}/el/arthra/${a.slug}/`,
    author: { "@type": "Organization", name: "OpenSite", url: BASE_URL },
    publisher: { "@type": "Organization", name: "OpenSite", url: BASE_URL },
  };

  return (
    <GreekFrame>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <article className={`${SECTION} pb-14 pt-10 lg:pt-16`}>
        <p className="font-label-md text-label-md text-primary">{a.category}</p>
        <h1 className="mt-2 max-w-3xl font-display-lg text-[30px] font-bold leading-[1.15] tracking-tight text-text-primary sm:text-4xl lg:text-5xl">
          {a.title}
        </h1>
        <p className="mt-3 font-body-sm text-body-sm text-text-secondary">
          {a.dateLabel} · {a.readTime} ανάγνωση
        </p>

        <div className="mt-8 max-w-3xl">
          {a.intro.map((p, i) => (
            <p key={i} className="mb-4 font-body-lg text-body-lg text-text-secondary">
              {p}
            </p>
          ))}

          {a.sections.map((s, i) => (
            <section key={i} className="mt-10">
              {s.h2 && (
                <h2 className="mb-3 font-headline-sm text-headline-sm font-bold text-text-primary">{s.h2}</h2>
              )}
              {s.paragraphs?.map((p, j) => (
                <p key={j} className="mb-4 font-body-md text-body-md text-text-secondary">
                  {p}
                </p>
              ))}
              {s.bullets && (
                <ul className="mb-4 space-y-2">
                  {s.bullets.map((b, j) => (
                    <li key={j} className="flex gap-3 font-body-md text-body-md text-text-secondary">
                      <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        <nav aria-label="Περισσότερα άρθρα" className="mt-14 border-t border-surface-border pt-8">
          <h2 className="font-headline-sm text-headline-sm font-bold text-text-primary">Διαβάστε επίσης</h2>
          <ul className="mt-4 grid gap-4 sm:grid-cols-3">
            {more.map((m) => (
              <li key={m.slug}>
                <Link
                  href={`/el/arthra/${m.slug}/`}
                  className="font-body-md text-body-md text-text-secondary hover:text-primary"
                >
                  {m.title}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-6">
            <Link href="/el/arthra/" className="font-label-md text-label-md text-primary hover:underline">
              Όλα τα άρθρα
            </Link>
          </p>
        </nav>
      </article>

      <CtaBand
        title="Θέλετε να δείτε πώς θα ήταν το δικό σας site;"
        text="Στέλνουμε δωρεάν δείγμα της αρχικής σας σελίδας μέσα σε 24 ώρες."
      />
    </GreekFrame>
  );
}
