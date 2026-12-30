"use client";

import { useSyncExternalStore } from "react";
import { siteConfig } from "./site.config";

// Nothing from Meta loads before the visitor presses "Accept". The Google tag
// follows siteConfig.tracking.consentMode: "basic" loads it only after
// "Accept"; "advanced" loads it on every visit with all consent denied
// (Consent Mode v2, cookieless pings). Lead source (utm_*) reaches the lead
// email without any cookies; click ids (gclid, gbraid, wbraid) are only
// included after consent.

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag: (...args: unknown[]) => void;
    fbq: (...args: unknown[]) => void;
    clarity?: ((...args: unknown[]) => void) & { q?: unknown[] };
    _fbq?: unknown;
  }
}

/* ------------------------------ consent ------------------------------ */

const CONSENT_KEY = "os_consent";
const CONSENT_DATE_KEY = "os_consent_date";
const CONSENT_VERSION_KEY = "os_consent_v";
const CONSENT_MAX_AGE_DAYS = 180;
// Bump this when the banner text or what "Accept" covers changes, so a choice
// made under the old wording is asked again.
// Enabling Clarity changes what "Accept" covers, so every visitor is asked
// again under the new banner wording.
const CONSENT_VERSION = siteConfig.tracking.clarityId ? 3 : 2;

export type Consent = "granted" | "denied";

export function getConsent(): Consent | null {
  try {
    const raw = localStorage.getItem(CONSENT_KEY);
    if (raw !== "granted" && raw !== "denied") return null;
    if (Number(localStorage.getItem(CONSENT_VERSION_KEY)) !== CONSENT_VERSION) return null;
    const at = Date.parse(localStorage.getItem(CONSENT_DATE_KEY) ?? "");
    if (Number.isNaN(at)) return null;
    const ageDays = (Date.now() - at) / 86_400_000;
    return ageDays > CONSENT_MAX_AGE_DAYS ? null : raw;
  } catch {
    return null;
  }
}

export function setConsent(value: Consent) {
  try {
    localStorage.setItem(CONSENT_KEY, value);
    localStorage.setItem(CONSENT_DATE_KEY, new Date().toISOString());
    localStorage.setItem(CONSENT_VERSION_KEY, String(CONSENT_VERSION));
  } catch {
    // storage unavailable: the choice just won't persist
  }
  if (value === "granted") {
    loadTags();
    setBannerOpen(false);
    return;
  }
  setBannerOpen(false);
  revokeTags();
}

// Cookies the two tools set: _fbp, _fbc and everything starting with _gcl.
function isTrackingCookie(name: string) {
  return (
    name === "_fbp" ||
    name === "_fbc" ||
    name === "_clck" ||
    name === "_clsk" ||
    name.startsWith("_gcl")
  );
}

/** Σβήνει όσα αφήνουν η Google και η Meta στο localStorage. */
function clearTrackerStorage(): void {
  try {
    for (const key of Object.keys(localStorage)) {
      if (key.startsWith("_gcl") || key === "lastExternalReferrer" || key === "lastExternalReferrerTime") {
        localStorage.removeItem(key);
      }
    }
  } catch {
    // ο browser δεν επιτρέπει πρόσβαση στο localStorage
  }
}

function clearTrackingCookies() {
  const host = window.location.hostname;
  const parts = host.split(".");
  // host itself plus every parent domain, e.g. www.opensite.gr, opensite.gr
  const domains = [host];
  for (let i = 1; i < parts.length - 1; i++) domains.push(parts.slice(i).join("."));
  for (const pair of document.cookie.split(";")) {
    const name = pair.split("=")[0]?.trim();
    if (!name || !isTrackingCookie(name)) continue;
    const expire = "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/";
    document.cookie = name + expire;
    for (const d of domains) {
      document.cookie = `${name}${expire}; domain=${d}`;
      document.cookie = `${name}${expire}; domain=.${d}`;
    }
  }
}

// "Decline" after "Accept": switch the tools off, remove their cookies, and
// reload so nothing that was already loaded keeps running.
function revokeTags() {
  if (typeof window === "undefined") return;
  const wasLoaded = loaded;
  if (wasLoaded) {
    if (typeof window.gtag === "function") {
      window.gtag("consent", "update", {
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied",
        analytics_storage: "denied",
      });
    }
    if (typeof window.fbq === "function") window.fbq("consent", "revoke");
  }
  clearTrackingCookies();
  clearTrackerStorage();
  if (wasLoaded) window.location.reload();
}

/* ------------------------- banner visibility ------------------------- */

// The banner and the sticky bar both need to know whether the banner is open.
let bannerOpen = false;
const listeners = new Set<() => void>();

export function setBannerOpen(open: boolean) {
  if (bannerOpen === open) return;
  bannerOpen = open;
  listeners.forEach((l) => l());
}

export function openConsentBanner() {
  setBannerOpen(true);
}

export function useBannerOpen() {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => bannerOpen,
    () => false,
  );
}

/* ------------------------------- tags -------------------------------- */

let loaded = false; // visitor accepted: Google (with cookies) and Meta are on
let googleReady = false; // the Google tag is on the page, with or without consent

// Loads the Google tag with every consent signal denied. With nothing granted
// it sets no cookies and sends only cookieless pings.
function initGoogle() {
  const { googleAdsId, consentMode } = siteConfig.tracking;
  if (googleReady || !googleAdsId || typeof window === "undefined") return;
  googleReady = true;
  window.dataLayer = window.dataLayer || [];
  // gtag.js expects the `arguments` object, not an array.
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer.push(arguments);
  };
  window.gtag("consent", "default", {
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    analytics_storage: "denied",
  });
  if (consentMode === "advanced") {
    // Without consent: strip ad identifiers and carry the click id in the URL
    // instead of a cookie.
    window.gtag("set", "ads_data_redaction", true);
    window.gtag("set", "url_passthrough", true);
  }
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${googleAdsId}`;
  document.head.appendChild(script);
  window.gtag("js", new Date());
  // Enhanced conversions: the lead's phone goes with the lead conversion,
  // hashed by the tag, and only after consent (see trackLead).
  window.gtag("config", googleAdsId, { allow_enhanced_conversions: true });
  // GA4 rides on the same gtag.js. Under Consent Mode it sends cookieless
  // pings until analytics_storage is granted in loadTags().
  const { ga4Id } = siteConfig.tracking;
  if (ga4Id) window.gtag("config", ga4Id);
}

/** Consent Mode "advanced": the Google tag runs, cookieless, before any choice. */
export function initCookieless() {
  if (siteConfig.tracking.consentMode === "advanced") initGoogle();
  // Clarity always starts, cookieless, whatever the visitor chooses later.
  initClarity(getConsent() === "granted");
}

// Microsoft Clarity: heatmaps and anonymous session replay, used to see where
// visitors give up on a page. It runs from the first visit in cookieless mode
// — clarity("consent", false) means no _clck/_clsk and no cross-visit id — and
// only switches cookies on if the visitor presses "Accept". Form fields are
// masked by Clarity itself and by data-clarity-mask in the markup, so nothing
// anyone types is recorded.
// Dev sessions are not visitors. Until 23 November 2026 the local dev server
// was recorded too, so localhost pages showed up among the top pages and
// skewed the session count and the browser/device split.
function isLocalHost() {
  const h = typeof window === "undefined" ? "" : window.location.hostname;
  return h === "localhost" || h === "127.0.0.1" || h === "[::1]" || h.endsWith(".localhost");
}

function initClarity(consent: boolean) {
  const { clarityId } = siteConfig.tracking;
  if (!clarityId || typeof window === "undefined" || isLocalHost()) return;
  if (!window.clarity) {
    const c = function (...args: unknown[]) {
      (c.q = c.q || []).push(args);
    } as ((...args: unknown[]) => void) & { q?: unknown[] };
    window.clarity = c;
    // Queued before the script arrives, so no hit is ever sent with cookies
    // the visitor has not agreed to.
    c("consent", consent);
    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.clarity.ms/tag/${clarityId}`;
    document.head.appendChild(script);
    return;
  }
  window.clarity("consent", consent);
}

export function loadTags() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  const { googleAdsId, metaPixelId } = siteConfig.tracking;

  initClarity(true);

  if (googleAdsId) {
    initGoogle();
    // Conversions and, when GA4 is configured, audience measurement. We never
    // ask for personalised ads, so ad_personalization stays denied either way.
    window.gtag("consent", "update", {
      ad_storage: "granted",
      ad_user_data: "granted",
      ad_personalization: "denied",
      analytics_storage: siteConfig.tracking.ga4Id ? "granted" : "denied",
    });
  }

  if (metaPixelId) {
    if (!window.fbq) {
      const fbq = function (...args: unknown[]) {
        const n = fbq as unknown as {
          callMethod?: (...a: unknown[]) => void;
          queue: unknown[];
        };
        if (n.callMethod) n.callMethod(...args);
        else n.queue.push(args);
      } as unknown as Window["fbq"] & {
        push: unknown;
        loaded: boolean;
        version: string;
        queue: unknown[];
      };
      window.fbq = fbq;
      if (!window._fbq) window._fbq = fbq;
      fbq.push = fbq;
      fbq.loaded = true;
      fbq.version = "2.0";
      fbq.queue = [];
      const t = document.createElement("script");
      t.async = true;
      t.src = "https://connect.facebook.net/en_US/fbevents.js";
      const first = document.getElementsByTagName("script")[0];
      first?.parentNode?.insertBefore(t, first) ?? document.head.appendChild(t);
    }
    window.fbq("set", "autoConfig", false, metaPixelId);
    window.fbq("init", metaPixelId);
    window.fbq("track", "PageView");
  }
}

/* ------------------------------ events ------------------------------- */

// Sent whenever the Google tag is on the page: with consent as a normal hit,
// without it (advanced mode only) as a cookieless ping.
function sendConversion(label: string | null) {
  const { googleAdsId } = siteConfig.tracking;
  if (!googleReady || !googleAdsId || !label) return;
  window.gtag("event", "conversion", { send_to: `${googleAdsId}/${label}` });
}

function sendMeta(event: "Lead" | "Contact") {
  if (loaded && typeof window.fbq === "function") window.fbq("track", event);
}

/**
 * Counts one form lead in Google Ads and Meta.
 *
 * The ad landing pages send the visitor to the thank-you page, which calls
 * this with no argument and reads the phone kept by markLeadSubmitted. The
 * contact, home and book-a-call forms stay on the same page, so they pass
 * their own `user` here instead. Either way the pending flag is cleared, so
 * reaching the thank-you page afterwards cannot count the same lead twice.
 */
export function trackLead(user?: { phone?: string }) {
  // Enhanced conversions: only with consent, since ad_user_data is otherwise denied.
  const phone = toE164(user?.phone ?? leadUser?.phone);
  if (loaded && googleReady && phone) window.gtag("set", "user_data", { phone_number: phone });
  leadUser = null;
  leadJustSubmitted = false;
  sendConversion(siteConfig.tracking.leadLabel);
  sendMeta("Lead");
}

/**
 * Phone in E.164 for enhanced conversions, or null when unsure. Greek numbers
 * (10 digits, 2… or 6…) get +30, Cypriot ones (8 digits, 2… or 9…) get +357.
 */
export function toE164(raw: string | undefined | null): string | null {
  if (!raw) return null;
  const s = raw.replace(/[\s().-]/g, "");
  if (/^\+\d{8,15}$/.test(s)) return s;
  if (/^00\d{8,15}$/.test(s)) return `+${s.slice(2)}`;
  if (/^[26]\d{9}$/.test(s)) return `+30${s}`;
  if (/^[29]\d{7}$/.test(s)) return `+357${s}`;
  return null;
}

export function trackCall() {
  sendConversion(siteConfig.tracking.callLabel);
  sendMeta("Contact");
}

export function trackChat() {
  sendConversion(siteConfig.tracking.chatLabel);
  sendMeta("Contact");
}

export function trackEmail() {
  sendConversion(siteConfig.tracking.emailLabel);
  sendMeta("Contact");
}

/* -------------------- "lead just submitted" flag --------------------- */

// Lives in module memory, so it survives client-side navigation to the
// thank-you page but not a reload or a direct visit. That way a refresh
// never counts as a second lead.
let leadJustSubmitted = false;
// The submitted phone, kept in memory only, for enhanced conversions on the
// thank-you page.
let leadUser: { phone?: string } | null = null;

export function markLeadSubmitted(user?: { phone?: string }) {
  leadJustSubmitted = true;
  leadUser = user ?? null;
}

export function consumeLeadSubmitted() {
  const value = leadJustSubmitted;
  leadJustSubmitted = false;
  return value;
}

/* ---------------------------- attribution ---------------------------- */

type Attribution = Record<string, string>;

const ATTRIBUTION_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "gclid",
  "gbraid",
  "wbraid",
];
const CLICK_IDS = ["gclid", "gbraid", "wbraid"];

let attribution: Attribution | null = null;

export function captureAttribution() {
  if (attribution || typeof window === "undefined") return;
  const params = new URLSearchParams(window.location.search);
  const found: Attribution = { landing_page: window.location.pathname };
  for (const key of ATTRIBUTION_KEYS) {
    const value = params.get(key);
    if (value) found[key] = value;
  }
  attribution = found;
}

export function getAttribution(includeClickIds: boolean): Attribution {
  const result: Attribution = { ...(attribution ?? {}) };
  if (!includeClickIds) {
    for (const key of CLICK_IDS) delete result[key];
  }
  return result;
}

export function hasConsent() {
  return getConsent() === "granted";
}
