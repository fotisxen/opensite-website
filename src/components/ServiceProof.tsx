import Link from "next/link";
import WorkShot from "@/components/landing/WorkShot";

// One real project per English service page.
//
// The four service pages argued for the work in prose and showed none of it,
// which also left them as the only pages on the site with no image at all.
// Each one now ends on a screenshot of a job we actually shipped, linked to
// its case study. No stock photography and no mockups: if there is no real
// project for a service, it gets no picture here.
export default function ServiceProof({
  eyebrow,
  title,
  text,
  src,
  alt,
  href,
  linkLabel,
}: {
  eyebrow: string;
  title: string;
  text: string;
  src: string;
  alt: string;
  href: string;
  linkLabel: string;
}) {
  return (
    <section className="border-t border-surface-border py-24">
      <div className="mx-auto max-w-container-max px-margin-mobile md:px-margin-desktop">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div>
            <span className="font-label-sm text-xs uppercase tracking-widest text-primary">
              {eyebrow}
            </span>
            <h2 className="mb-4 mt-4 font-headline-lg text-3xl font-bold text-text-primary md:text-4xl">
              {title}
            </h2>
            <p className="mb-6 font-body-lg text-text-secondary">{text}</p>
            <Link
              href={href}
              className="font-label-md text-primary underline underline-offset-4 hover:opacity-80"
            >
              {linkLabel}
            </Link>
          </div>
          <div className="overflow-hidden rounded-2xl border border-surface-border shadow-2xl shadow-primary-container/10">
            <WorkShot src={src} alt={alt} width={800} height={500} />
          </div>
        </div>
      </div>
    </section>
  );
}
