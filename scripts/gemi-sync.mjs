#!/usr/bin/env node
/**
 * Συγχρονισμός στοιχείων ΙΚΕ από το ΓΕΜΗ → company.json (site άρθρου 47 ν. 4072/2012)
 *
 *   GEMI_API_KEY=xxxx node scripts/gemi-sync.mjs <αρ.ΓΕΜΗ> <ike-manual.json> <έξοδος company.json>
 *
 * - Πηγή: ΓΕΜΗ Open Data API (opendata-api.businessportal.gr). Το κλειδί το βγάζεις δωρεάν στο
 *   https://opendata.businessportal.gr/register/ και ΔΕΝ μπαίνει ποτέ σε αρχείο του site.
 * - Το API δίνει επωνυμία, μορφή, ΑΦΜ, ΔΟΥ, διεύθυνση, κατάσταση, ΚΑΔ, κεφάλαιο, πρόσωπα και μεταβολές.
 *   Δεν δίνει διευθύνσεις εταίρων, κατηγορίες εισφορών και εγγυητικές. Αυτά έρχονται από το ike-manual.json.
 * - Αν το ΓΕΜΗ δεν απαντήσει, κρατάμε τα τελευταία στοιχεία και γράφουμε gemiStatus="stale" (το site δεν «σπάει»).
 *
 * ΠΡΟΣΟΧΗ: τα paths/πεδία (ENDPOINTS, pick) είναι από κοινόχρηστες υλοποιήσεις. Πριν το πρώτο live
 * επιβεβαίωσέ τα στο Swagger: https://opendata-api.businessportal.gr/opendata/docs/
 *
 * Τρέχει μία φορά τη μέρα (cron / GitHub Action). Αν αλλάξει κάτι, γίνεται commit και ο Hostinger κάνει auto-deploy.
 */
import { readFile, writeFile } from "node:fs/promises";

const [gemiNo, manualPath, outPath] = process.argv.slice(2);
const KEY = process.env.GEMI_API_KEY;
if (!gemiNo || !manualPath || !outPath) { console.error("Χρήση: node gemi-sync.mjs <ΓΕΜΗ> <manual.json> <out.json>"); process.exit(1); }

const BASE = "https://opendata-api.businessportal.gr/api/opendata/v1";
const ENDPOINTS = { company: `/companies/${gemiNo}`, persons: `/companies/${gemiNo}/persons`, history: `/companies/${gemiNo}/documents` };

async function api(path) {
  const r = await fetch(BASE + path, { headers: { api_key: KEY, accept: "application/json" } });
  if (!r.ok) throw new Error(`${path} → HTTP ${r.status}`);
  return r.json();
}
// Το API έχει όριο αιτημάτων ανά λεπτό: μικρή παύση ανάμεσα στις κλήσεις
const pause = ms => new Promise(r => setTimeout(r, ms));
// Διαβάζει το πρώτο πεδίο που υπάρχει (τα ονόματα αλλάζουν ανάμεσα σε εκδόσεις του API)
const pick = (o, ...keys) => { for (const k of keys) { const v = k.split(".").reduce((a, p) => a?.[p], o); if (v != null && v !== "") return v; } };
const G = value => (value == null ? undefined : { value, source: "gemi" });
const M = value => (value == null ? undefined : { value, source: "manual" });

const manual = JSON.parse(await readFile(manualPath, "utf8"));
let previous = null;
try { previous = JSON.parse(await readFile(outPath, "utf8")); } catch {}

let out;
try {
  if (!KEY) throw new Error("Λείπει το GEMI_API_KEY");
  const c = await api(ENDPOINTS.company); await pause(8000);
  const persons = await api(ENDPOINTS.persons).catch(() => []); await pause(8000);
  const docs = await api(ENDPOINTS.history).catch(() => []);

  const addr = [pick(c, "address.street", "street"), pick(c, "address.streetNumber", "streetNumber")].filter(Boolean).join(" ");
  const city = [pick(c, "address.zipCode", "zipCode"), pick(c, "address.city", "city", "municipality.descr")].filter(Boolean).join(" ");

  out = {
    syncedAt: new Date().toISOString(),
    gemiStatus: "ok",
    company: Object.fromEntries(Object.entries({
      name: G(pick(c, "coNameEl", "name")),
      title: G(pick(c, "coTitlesEl.0", "distinctiveTitle")) ?? M(manual.title),
      legalForm: G(pick(c, "legalType.descr", "legalForm")),
      gemi: G(pick(c, "arGemi", "gemiNumber") ?? gemiNo),
      afm: G(pick(c, "afm", "vatNumber")),
      doy: G(pick(c, "doy.descr", "taxOffice")),
      status: G(pick(c, "status.descr", "status")),
      founded: G(pick(c, "incorporationDate", "registrationDate")),
      seat: G(pick(c, "municipality.descr", "seat")),
      address: G([addr, city].filter(Boolean).join(", ") || undefined),
      kad: G(pick(c, "activities.0.activity.descr", "mainActivity")),
      capital: G(Number(pick(c, "capital.0.capitalStock", "capital"))) ?? M(manual.capital),
      office: G(pick(c, "gemiOffice.descr", "chamber")),
      guarantee: M(manual.guarantee),
      phone: M(manual.phone), email: M(manual.email), website: M(manual.website),
    }).filter(([, v]) => v)),
    managers: (Array.isArray(persons) ? persons : persons.persons ?? [])
      .filter(p => /διαχειρ/i.test(pick(p, "capacity.descr", "role") ?? ""))
      .map(p => ({ name: pick(p, "fullName", "name"), role: pick(p, "capacity.descr", "role"), since: pick(p, "dateFrom", "since"), source: "gemi" })),
    partners: manual.partners.map(p => ({ ...p, source: "manual" })),
    history: (Array.isArray(docs) ? docs : docs.documents ?? [])
      .map(d => ({ date: pick(d, "dateAnnounced", "date"), text: pick(d, "subject", "description"), source: "gemi" }))
      .filter(h => h.date && h.text).sort((a, b) => b.date.localeCompare(a.date)).slice(0, 15),
  };
  if (!out.managers.length && manual.managers) out.managers = manual.managers.map(m => ({ ...m, source: "manual" }));
} catch (e) {
  console.error("ΓΕΜΗ:", e.message);
  if (!previous) process.exit(2);
  out = { ...previous, gemiStatus: "stale" };   // κρατάμε τα τελευταία γνωστά στοιχεία
}

const strip = o => JSON.stringify({ ...o, syncedAt: 0 });
if (previous && strip(previous) === strip(out)) { console.log("Καμία αλλαγή στο ΓΕΜΗ."); process.exit(0); }
await writeFile(outPath, JSON.stringify(out, null, 2) + "\n");
console.log("Ενημερώθηκε:", outPath);
