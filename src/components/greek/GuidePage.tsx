import type { Metadata } from "next";
import Link from "next/link";
import CheckList from "@/components/greek/CheckList";
import GreekFrame from "@/components/greek/GreekFrame";
import HeroGlow from "@/components/greek/HeroGlow";
import { CtaBand, SECTION } from "@/components/greek/pieces";
import WorkShot from "@/components/landing/WorkShot";
import { getGreekCase } from "@/lib/greek";
import type { Guide } from "@/lib/guides";
import { BASE_URL } from "@/lib/landing";

// Greek-only page: no hreflang pair, since there is no English twin.
export function guideMetadata(g: Guide): Metadata {
  const url = `${BASE_URL}/el/${g.slug}/`;
  return {
    title: { absolute: g.title },
    description: g.description,
    alternates: { canonical: url },
    openGraph: { type: "website", locale: "el_GR", url, title: g.title, description: g.description, siteName: "OpenSite" },
  };
}

export default function GuidePage({ guide: g }: { guide: Guide }) {
  const c = g.caseSlug ? getGreekCase(g.caseSlug) : undefined;
  // A guide without a client case can still carry its own illustration.
  const shot = c?.image ?? g.image;
  const url = `${BASE_URL}/el/${g.slug}/`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: g.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: g.h1,
      description: g.description,
      url,
      areaServed: { "@type": "Country", name: "Ελλάδα" },
      provider: { "@type": "ProfessionalService", name: "OpenSite", url: BASE_URL },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "OpenSite", item: `${BASE_URL}/el/` },
        { "@type": "ListItem", position: 2, name: g.h1, item: url },
      ],
    },
  ];

  return (
    <GreekFrame>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className={`relative isolate ${SECTION} pb-12 pt-10 lg:pb-16 lg:pt-16`}>
        <HeroGlow />
        <p className="font-label-md text-label-md text-text-secondary">{g.eyebrow}</p>
        <h1 className="mt-1 max-w-3xl font-display-lg text-[30px] font-bold leading-[1.15] tracking-tight text-text-primary sm:text-4xl lg:text-5xl">
          {g.h1}
        </h1>
        <p className="mt-4 max-w-2xl font-body-lg text-base text-text-secondary lg:text-lg">{g.intro}</p>
        <Link
          href="/el/epikoinonia/"
          className="mt-6 inline-flex min-h-[48px] items-center justify-center rounded-xl bg-primary-container px-6 font-label-md text-label-md text-white transition-all hover:shadow-[0_0_20px_rgba(37,99,235,0.4)]"
        >
          Θέλω το δωρεάν δείγμα
        </Link>
      </section>

      <section className="border-y border-surface-border bg-surface-container-lowest py-12">
        <div className={`${SECTION} grid gap-10 lg:grid-cols-2 lg:gap-16`}>
          {g.sections.map((s) => (
            <div key={s.h2}>
              <h2 className="font-headline-md text-headline-md font-semibold text-text-primary">{s.h2}</h2>
              <div className="mt-4 space-y-3">
                {s.paragraphs?.map((p) => (
                  <p key={p} className="font-body-md text-body-md text-text-secondary">
                    {p}
                  </p>
                ))}
                {s.bullets && <CheckList items={s.bullets} />}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className={`${SECTION} py-12`}>
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div>
            <h2 className="font-headline-md text-headline-md font-semibold text-text-primary">{g.caseTitle}</h2>
            <p className="mt-3 font-body-md text-body-md text-text-secondary">{g.caseText}</p>
            <div className="mt-4">
              <CheckList items={g.caseFacts} />
            </div>
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
              {c && (
                <Link
                  href={`/el/ergasies/${c.slug}/`}
                  className="font-label-md text-label-md text-primary underline underline-offset-4"
                >
                  Όλο το έργο
                </Link>
              )}
              {g.demoHref && (
                <a
                  href={g.demoHref}
                  target="_blank"
                  rel="noopener"
                  className="font-label-md text-label-md text-primary underline underline-offset-4"
                >
                  Δείτε το δείγμα
                </a>
              )}
              {c?.link && (
                <a
                  href={c.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-label-md text-label-md text-primary underline underline-offset-4"
                >
                  Δείτε το live site
                </a>
              )}
            </div>
          </div>
          {shot && (
            <div className="overflow-hidden rounded-2xl border border-surface-border shadow-2xl shadow-primary-container/10">
              <WorkShot
                src={shot.src}
                alt={shot.alt ?? `Screenshot: ${c?.name}`}
                width={shot.width}
                height={shot.height}
              />
            </div>
          )}
        </div>
      </section>

      <section className="border-t border-surface-border py-12">
        <div className={`${SECTION} max-w-3xl`}>
          <h2 className="font-headline-md text-headline-md font-semibold text-text-primary">Συχνές ερωτήσεις</h2>
          <div className="mt-6 space-y-3">
            {g.faqs.map((f) => (
              <details key={f.q} className="rounded-xl border border-surface-border bg-surface-card p-4">
                <summary className="cursor-pointer font-label-md text-label-md font-semibold text-text-primary">
                  {f.q}
                </summary>
                <p className="mt-2 font-body-md text-body-md text-text-secondary">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title={g.ctaTitle} text={g.ctaText} />
    </GreekFrame>
  );
}
