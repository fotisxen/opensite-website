import type { Metadata } from "next";
import GreekFrame from "@/components/greek/GreekFrame";
import { CtaBand, PageHero, SECTION } from "@/components/greek/pieces";
import Reveal from "@/components/landing/Reveal";
import WorkShot from "@/components/landing/WorkShot";
import { demoPath, SHOWCASE } from "@/lib/demos";
import { BASE_URL } from "@/lib/landing";

const title = "Λειτουργικά demos | OpenSite";
const description =
  "Demos που ανοίγουν και δουλεύουν στον browser σας: πατάτε, αλλάζετε στοιχεία και βλέπετε το αποτέλεσμα.";
const images = SHOWCASE.slice(0, 1).map((d) => ({
  url: BASE_URL + d.image,
  width: 1200,
  height: 630,
  alt: d.title,
}));

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: `${BASE_URL}/demos/` },
  openGraph: {
    type: "website",
    locale: "el_GR",
    url: `${BASE_URL}/demos/`,
    siteName: "OpenSite",
    title,
    description,
    images,
  },
  twitter: { card: "summary_large_image", title, description, images },
};

export default function DemosPage() {
  return (
    <GreekFrame>
      <PageHero
        title="Demos που δουλεύουν, όχι μακέτες"
        text="Ανοίξτε τα, πατήστε κουμπιά και αλλάξτε στοιχεία: λειτουργούν κανονικά στον browser σας. Μόνο τα δεδομένα είναι εικονικά."
      />
      <section className="pb-14">
        <Reveal className={SECTION}>
          <div data-stagger className="grid gap-5 md:grid-cols-2">
            {SHOWCASE.map((d) => (
              <article
                key={d.slug}
                className="lift flex flex-col overflow-hidden rounded-2xl border border-surface-border bg-surface-card"
              >
                <WorkShot src={d.image} alt={`Οθόνη από το demo ${d.title}`} width={1200} height={630} />
                <div className="flex flex-1 flex-col p-5">
                  <h2 className="font-headline-sm text-headline-sm font-semibold text-text-primary">{d.title}</h2>
                  <p className="mt-2 font-body-md text-body-md text-text-secondary">{d.description}</p>
                  <ul aria-label="Τεχνολογίες" className="mb-5 mt-4 flex flex-wrap gap-2">
                    {d.stack.map((t) => (
                      <li
                        key={t}
                        className="rounded-full border border-surface-border px-3 py-1 font-label-sm text-label-sm text-text-secondary"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={demoPath(d.slug)}
                    target="_blank"
                    rel="noopener"
                    aria-label={`Άνοιξε το demo: ${d.title} (νέα καρτέλα)`}
                    className="mt-auto inline-flex min-h-[48px] items-center justify-center self-start rounded-xl bg-primary-container px-6 font-label-md text-label-md text-white transition-all hover:shadow-[0_0_20px_rgba(37,99,235,0.4)]"
                  >
                    Άνοιξε το demo
                  </a>
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </section>
      <CtaBand title="Θέλετε κάτι αντίστοιχο;" text="Πείτε μας τι χρειάζεστε και σας στέλνουμε δωρεάν δείγμα." />
    </GreekFrame>
  );
}
