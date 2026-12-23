import GreekFrame from "@/components/greek/GreekFrame";
import { greekMetadata, SECTION } from "@/components/greek/pieces";
import ContactButtons from "@/components/landing/ContactButtons";
import HeroGlow from "@/components/greek/HeroGlow";
import LeadForm from "@/components/landing/LeadForm";
import { ReviewsLine } from "@/components/landing/Testimonials";
import { siteConfig } from "@/lib/site.config";

export const metadata = greekMetadata({
  title: "Επικοινωνία | OpenSite, Θεσσαλονίκη",
  description: "Ζητήστε δωρεάν δείγμα για ιστοσελίδα, e-shop ή εφαρμογή. Απαντάμε μέσα σε 24 ώρες.",
  path: "/el/epikoinonia/",
  enPath: "/contact/",
});

export default function GreekContact() {
  return (
    <GreekFrame>
      {/* Three blocks, not two. On a phone the form used to sit behind the
          headline AND the call/Viber/WhatsApp buttons and the address, so its
          submit button landed at 847 with the cookie bar covering everything
          from 583 down. Now the headline keeps its place, the form follows it,
          and the contact details come after. On a wide screen the headline and
          the details stack in the left column exactly as before. */}
      <section className={`relative isolate ${SECTION} grid gap-6 pb-20 pt-6 lg:grid-cols-2 lg:items-start lg:gap-x-16 lg:gap-y-8 lg:pb-24 lg:pt-16`}>
        <HeroGlow />
        <div className="lg:col-start-1 lg:row-start-1">
          <h1 className="font-display-lg text-[30px] font-bold leading-[1.15] tracking-tight text-text-primary sm:text-4xl lg:text-5xl">
            Πείτε μας τι χρειάζεστε
          </h1>
          <p className="mt-2 font-body-lg text-base text-text-secondary lg:text-lg">
            Όνομα και τηλέφωνο, σας παίρνουμε εμείς.
          </p>
          <ReviewsLine />
        </div>

        <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <LeadForm pageKey="site" pageLabel="Επικοινωνία" title="Ζητήστε δωρεάν δείγμα" submitLabel="Θέλω το δωρεάν δείγμα" defaultNeed="Κάτι άλλο" />
        </div>

        <div className="space-y-4 font-body-md text-body-md text-text-secondary lg:col-start-1 lg:row-start-2">
          <ContactButtons phoneLabel={`Καλέστε ${siteConfig.phone.display}`} />
          <p>
            Email:{" "}
            <a href={`mailto:${siteConfig.email}`} className="text-text-primary underline underline-offset-4">
              {siteConfig.email}
            </a>
          </p>
          <p>Θεσσαλονίκη</p>
        </div>
      </section>
    </GreekFrame>
  );
}
