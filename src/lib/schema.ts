// Site-wide structured data (schema.org, JSON-LD).
//
// This is how Google learns what the business IS, as opposed to what a single
// page says: the name, where it works, how to reach it, which profiles belong
// to it, and what it sells. Until 20/12/2026 only a handful of pages carried
// any JSON-LD at all and the English side carried none, so Google had to guess
// from the text. The root layout now emits this graph on every page.
//
// Two nodes, cross-referenced by @id so Google treats them as one entity:
//   #organization — the business (ProfessionalService, a kind of LocalBusiness)
//   #website      — the site itself, in both languages
//
// Page-level JSON-LD (Service, FAQPage, BreadcrumbList on the guides and the
// landing pages) stays where it is and simply adds detail on top of this.

import { BASE_URL } from "./landing";
import { siteConfig } from "./site.config";

export const ORG_ID = `${BASE_URL}/#organization`;
export const SITE_ID = `${BASE_URL}/#website`;

// Only real, confirmed profiles. A wrong sameAs is worse than none: it tells
// Google the business is something it is not. Each of these was opened and
// checked; a null in site.config.ts drops out of the list on its own.
const sameAs = [
  siteConfig.social.instagram,
  siteConfig.social.facebook,
  siteConfig.social.linkedin,
  siteConfig.social.googleBusiness,
].filter((x): x is string => Boolean(x));

// What we actually deliver. These map to the services on /el/ypiresies/ and
// /services/ — no invented offerings.
const SERVICES = [
  { el: "Κατασκευή ιστοσελίδων", en: "Website development" },
  { el: "Κατασκευή e-shop", en: "E-commerce development" },
  { el: "Ανακατασκευή ιστοσελίδας", en: "Website redesign" },
  { el: "CRM και διαχειριστικά συστήματα", en: "CRM and admin systems" },
  { el: "Intranet και SharePoint", en: "Intranet and SharePoint" },
  { el: "Εφαρμογές desktop και mobile", en: "Desktop and mobile applications" },
  { el: "SEO", en: "SEO" },
  { el: "Διαφημίσεις Google Ads και Meta", en: "Google Ads and Meta advertising" },
];

export function siteGraph() {
  const { company, phone } = siteConfig;

  const organization = {
    "@type": "ProfessionalService",
    "@id": ORG_ID,
    name: "OpenSite",
    legalName: company.legalName ?? undefined,
    vatID: company.vatId ? `EL${company.vatId}` : undefined,
    url: `${BASE_URL}/`,
    logo: { "@type": "ImageObject", url: `${BASE_URL}/logo.jpg`, width: 180, height: 180 },
    image: `${BASE_URL}/logo.jpg`,
    description:
      "Στούντιο ανάπτυξης ιστοσελίδων στη Θεσσαλονίκη. Ιστοσελίδες, e-shop, ανακατασκευές, CRM, intranet και εφαρμογές, SEO και διαφημίσεις σε Google Ads και Meta.",
    telephone: phone.e164,
    email: siteConfig.email,
    // Full street address, matching the Google Business Profile, vrisko.gr and
    // xo.gr exactly. Google cross-references these; any mismatch costs local
    // ranking, so change all four together or none.
    address: {
      "@type": "PostalAddress",
      streetAddress: "Υδραγωγείου 4",
      addressLocality: "Πανόραμα",
      addressRegion: "Θεσσαλονίκη",
      postalCode: "55236",
      addressCountry: "GR",
    },
    areaServed: [
      { "@type": "City", name: "Θεσσαλονίκη" },
      { "@type": "Country", name: "Ελλάδα" },
    ],
    knowsLanguage: ["el", "en"],
    // Ties this entity to the verified Google Business Profile, so the site
    // and the Maps listing are read as one business rather than two.
    hasMap: siteConfig.social.googleBusiness ?? undefined,
    sameAs: sameAs.length ? sameAs : undefined,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      telephone: phone.e164,
      email: siteConfig.email,
      areaServed: "GR",
      availableLanguage: ["el", "en"],
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Υπηρεσίες OpenSite",
      itemListElement: SERVICES.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.el, alternateName: s.en },
      })),
    },
  };

  const website = {
    "@type": "WebSite",
    "@id": SITE_ID,
    url: `${BASE_URL}/`,
    name: "OpenSite",
    inLanguage: ["el", "en"],
    publisher: { "@id": ORG_ID },
  };

  return { "@context": "https://schema.org", "@graph": [organization, website] };
}

// Strips the undefined values JSON.stringify would drop anyway, and escapes
// the one sequence that could break out of a <script> block.
export function jsonLdScript(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
