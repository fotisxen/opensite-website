// Single source of truth for contact details, prices, and tracking IDs.
// A value of `null` means "we don't know yet": the matching element is
// simply not rendered. Never put placeholders such as "€X" or "TBD" in
// pages. Fill a value in here and it appears everywhere it is used.

export interface SiteConfig {
  phone: {
    display: string;
    e164: string;
    viber: boolean | null; // true if the number has Viber
    whatsapp: boolean | null; // true if the number has WhatsApp
  };
  email: string;
  social: {
    instagram: string | null;
    facebook: string | null;
    linkedin: string | null;
    googleBusiness: string | null;
  };
  pricing: {
    websiteFrom: number | null; // euros, e.g. 900
    websiteWeeks: number | null; // weeks, e.g. 3
    eshopFrom: number | null;
    eshopWeeks: number | null;
    redesignFrom: number | null;
    redesignWeeks: number | null;
    // How the "from" prices relate to VAT. While null, no price is shown at all.
    vatMode: "plus" | "included" | "none" | null;
  };
  tracking: {
    googleAdsId: string | null; // "AW-XXXXXXXXXX"
    // Google Analytics 4 measurement id ("G-XXXXXXXXXX"). null keeps GA4 off.
    // Setting it means analytics_storage is granted after "Accept", so GA4
    // sets its _ga cookies; the banner and the privacy policy say so.
    ga4Id: string | null;
    leadLabel: string | null; // the part after "/" in send_to
    callLabel: string | null;
    chatLabel: string | null;
    // A click on the mailto: address. Measured since 30 December 2026: until
    // then an email click was the one way to reach us that Google never saw.
    emailLabel: string | null;
    metaPixelId: string | null;
    // Microsoft Clarity project id (heatmaps and anonymous session replay).
    // null keeps Clarity off entirely. Setting it changes what the cookie
    // banner and the privacy policy say, and re-asks every visitor.
    clarityId: string | null;
    // Google Consent Mode v2. "basic": the Google tag loads only after
    // "Accept". "advanced": it loads on every visit with all consent denied,
    // so declined visits still send cookieless pings that Google Ads uses to
    // model conversions. Switching to "advanced" changes what the cookie
    // banner and privacy policy promise, so update those texts with it.
    consentMode: "basic" | "advanced";
  };
  testimonial: {
    el: string | null; // Greek rendering, approved by Fotis
  };
  // How many projects the three Greek landing pages show: 4 (websites only),
  // or null for all of them.
  landingProjects: 4 | null;
  // Legal identity of the business. Shown in the Terms of Use and the Privacy
  // Policy. A null line is simply left out of the page.
  company: {
    legalName: string | null; // trade name registered at the tax office
    legalForm: { el: string; en: string } | null; // e.g. sole trader, IKE
    address: string | null; // street, number, postcode, city
    vatId: string | null; // AFM, digits only
    taxOffice: string | null; // DOY
    gemi: string | null; // GEMI number, if registered
  };
  // Facts the legal texts need. Same rule: null means the line is left out.
  legal: {
    updatedEl: string; // date the texts went up, Greek
    updatedEn: string;
    serverCountry: string | null; // where Hostinger hosts the site
    emailProvider: string | null; // who hosts info@opensite.gr
    supabaseRegion: string | null; // region of the project holding `leads`
    retentionMonths: number | null; // how long an enquiry with no project is kept
  };
}

export const siteConfig: SiteConfig = {
  phone: {
    display: "698 449 6660",
    e164: "+306984496660",
    viber: true,
    whatsapp: true,
  },
  email: "info@opensite.gr",
  social: {
    instagram: "https://www.instagram.com/open_site_/",
    facebook: "https://www.facebook.com/opensite.gr",
    linkedin: "https://www.linkedin.com/company/opensite-web-development/",
    // Google Business Profile, verified 21/12/2026. The cid is the listing's
    // own id, so this link survives a name or address change.
    googleBusiness: "https://maps.google.com/?cid=5676282590435144747",
  },
  pricing: {
    websiteFrom: 1000,
    websiteWeeks: null,
    eshopFrom: 1200,
    eshopWeeks: null,
    redesignFrom: null,
    redesignWeeks: null,
    vatMode: null, // no price on the site, by the owner's choice (2026-11-03)
  },
  tracking: {
    googleAdsId: "AW-18442051743",
    ga4Id: "G-D74XNLJ07Y",
    leadLabel: "X5lVCPqph5odEJ_B7dlE",
    callLabel: "TZsuCNnjgJodEJ_B7dlE",
    chatLabel: "0-lrCNzjgJodEJ_B7dlE",
    emailLabel: "EqKOCOzAstgdEJ_B7dlE",
    metaPixelId: "2111724882722505",
    clarityId: "zeztobbie1",
    consentMode: "advanced",
  },
  testimonial: {
    el: "Από τον σχεδιασμό μέχρι την παράδοση, το OpenSite δημιούργησε μια ιστοσελίδα που αποτυπώνει την κομψότητα των ιστιοπλοϊκών μας εμπειριών και δίνει στους πελάτες μας μια διαδικασία κράτησης χωρίς εμπόδια.",
  },
  landingProjects: 4,
  company: {
    legalName: "ΞΕΝΙΤΙΔΗΣ ΦΩΤΗΣ",
    legalForm: { el: "Ατομική επιχείρηση", en: "Sole proprietorship" },
    address: "Υδραγωγείου 4, Πανόραμα 55236",
    vatId: "167669461",
    taxOffice: "Ζ΄ Θεσσαλονίκης",
    gemi: null,
  },
  legal: {
    updatedEl: "21 Δεκεμβρίου 2026",
    updatedEn: "21 December 2026",
    serverCountry: null,
    emailProvider: "Zoho Mail (Zoho Corporation)",
    supabaseRegion: null,
    retentionMonths: 24,
  },
};

export const phoneHref = `tel:${siteConfig.phone.e164}`;
export const viberHref = `viber://chat?number=${encodeURIComponent(siteConfig.phone.e164)}`;
export const whatsappHref = `https://wa.me/${siteConfig.phone.e164.replace("+", "")}`;

// WhatsApp with the first line already written, so the visitor only has to
// press send. Used by the ad landing pages, where every extra step costs.
const WHATSAPP_ENQUIRY = {
  el: "Γεια σας, ενδιαφέρομαι για ιστοσελίδα.",
  en: "Hello, I am interested in a website for my business.",
} as const;

export function whatsappEnquiryHref(lang: "el" | "en" = "el") {
  return `${whatsappHref}?text=${encodeURIComponent(WHATSAPP_ENQUIRY[lang])}`;
}
