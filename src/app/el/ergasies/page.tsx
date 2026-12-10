import GreekFrame from "@/components/greek/GreekFrame";
import { CaseCard, CtaBand, greekMetadata, PageHero, SECTION } from "@/components/greek/pieces";
import Reveal from "@/components/landing/Reveal";
import { greekCases } from "@/lib/greek";

export const metadata = greekMetadata({
  title: "Δουλειές | OpenSite, Θεσσαλονίκη",
  description:
    "Ιστοσελίδες, e-shop, διαχειριστικά, intranet και εφαρμογές που έχουμε φτιάξει: Γκώνιας Τροφοδοσίες, Ακίνητα Φωτιάδης, DF Real Estate, Adonis Sail Yachts, OneMenoo, Star Bulk, HoopStruct.",
  path: "/el/ergasies/",
  enPath: "/case-studies/",
});

export default function GreekWork() {
  return (
    <GreekFrame>
      <PageHero
        title="Δουλειές που έχουμε παραδώσει"
        text="Επιλεγμένα έργα, με το τι χρειαζόταν και τι φτιάξαμε για το καθένα."
      />
      <section className="pb-14">
        <Reveal className={SECTION}>
          <div data-stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {greekCases.map((c) => (
              <CaseCard key={c.slug} c={c} />
            ))}
          </div>
        </Reveal>
      </section>
      <CtaBand title="Θέλετε κάτι αντίστοιχο;" text="Πείτε μας τι χρειάζεστε και σας στέλνουμε δωρεάν δείγμα." />
    </GreekFrame>
  );
}
