import Link from "next/link";
import GreekFrame from "@/components/greek/GreekFrame";
import { CtaBand, greekMetadata, PageHero, SECTION } from "@/components/greek/pieces";
import Reveal from "@/components/landing/Reveal";
import { arthra } from "@/lib/arthra";

export const metadata = greekMetadata({
  title: "Άρθρα | OpenSite, Θεσσαλονίκη",
  description:
    "Άρθρα για κατασκευή ιστοσελίδων, e-shop, SEO και μέτρηση αποτελεσμάτων. Γραμμένα στα ελληνικά, για ελληνικές επιχειρήσεις.",
  path: "/el/arthra/",
  enPath: "/insights/",
});

// Newest first. The dates are ISO strings, so a plain string sort is correct.
const sorted = [...arthra].sort((a, b) => b.date.localeCompare(a.date));

export default function GreekArticles() {
  return (
    <GreekFrame>
      <PageHero
        title="Άρθρα"
        text="Τι μάθαμε φτιάχνοντας ιστοσελίδες και e-shop για ελληνικές επιχειρήσεις. Χωρίς θεωρίες, με παραδείγματα."
      />
      <section className="pb-14">
        <Reveal className={SECTION}>
          <div data-stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {sorted.map((a) => (
              <Link
                key={a.slug}
                href={`/el/arthra/${a.slug}/`}
                className="group flex flex-col rounded-2xl border border-surface-border bg-surface-container-lowest p-6 transition-colors hover:border-primary"
              >
                <p className="font-label-md text-label-md text-primary">{a.category}</p>
                <h2 className="mt-2 font-headline-sm text-headline-sm font-bold text-text-primary group-hover:text-primary">
                  {a.title}
                </h2>
                <p className="mt-3 flex-1 font-body-md text-body-md text-text-secondary">{a.excerpt}</p>
                <p className="mt-4 font-body-sm text-body-sm text-text-secondary">
                  {a.dateLabel} · {a.readTime}
                </p>
              </Link>
            ))}
          </div>
        </Reveal>
      </section>
      <CtaBand
        title="Θέλετε να δείτε πώς θα ήταν το δικό σας site;"
        text="Στέλνουμε δωρεάν δείγμα της αρχικής σας σελίδας μέσα σε 24 ώρες."
      />
    </GreekFrame>
  );
}
