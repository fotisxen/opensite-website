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
// Επιβεβαιωμένα στο Swagger (opendata-api.businessportal.gr/api-docs) με πραγματικό κλειδί, 2026-12-16.
// Οι διαχειριστές/εταίροι έρχονται μέσα στο /companies/{arGemi} (πεδίο persons)· δεν υπάρχει /persons.
const ENDPOINTS = { company: `/companies/${gemiNo}`, history: `/companies/${gemiNo}/documents` };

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
  const persons = c.persons ?? [];
  const docs = await api(ENDPOINTS.history).catch(() => ({}));

  const addr = [pick(c, "street"), pick(c, "streetNumber")].filter(Boolean).join(" ");
  const city = [pick(c, "zipCode"), pick(c, "city", "municipality.descr")].filter(Boolean).join(" ");

  out = {
    syncedAt: new Date().toISOString(),
    gemiStatus: "ok",
    company: Object.fromEntries(Object.entries({
      name: G(pick(c, "coNameEl", "name")),
      title: G(pick(c, "coTitlesEl.0", "distinctiveTitle")) ?? M(manual.title),
      legalForm: G(pick(c, "legalType.descr", "legalForm")),
      gemi: G(pick(c, "arGemi", "gemiNumber") ?? gemiNo),
      afm: G(pick(c, "afm")),
      doy: G(pick(c, "doy.descr", "taxOffice")) ?? M(manual.doy),   // το API δεν δίνει ΔΟΥ
      status: G(pick(c, "status.descr", "status")),
      founded: G(pick(c, "incorporationDate", "registrationDate")),
      seat: G(pick(c, "municipality.descr", "seat")),
      address: G([addr, city].filter(Boolean).join(", ") || undefined),
      kad: G((c.activities ?? []).find(a => a.type === "Κύρια" && !a.dtTo)?.activity?.descr ?? pick(c, "activities.0.activity.descr")),
      capital: G(pick(c, "capital.0.capitalStock", "capital.0.amount")) ?? M(manual.capital),
      office: G(pick(c, "gemiOffice.descr", "chamber")),
      guarantee: M(manual.guarantee),
      phone: M(manual.phone), email: M(manual.email), website: M(manual.website),
    }).filter(([, v]) => v)),
    managers: persons.filter(p => !p.dtTo && /διαχειρ/i.test(p.role ?? ""))
      .map(p => ({ name: (p.personName ?? p.businessName ?? "").trim(), role: p.role, since: p.dtFrom, source: "gemi" })),
    // Εταίροι + ποσοστά από το ΓΕΜΗ· διεύθυνση/λοιπά (αν υπάρχουν) από το manual, με ταίριασμα ονόματος
    partners: (() => {
      const g = persons.filter(p => !p.dtTo && p.category === "Εταίροι");
      if (!g.length) return (manual.partners ?? []).map(p => ({ ...p, source: "manual" }));
      const norm = x => (x ?? "").replace(/\s+/g, " ").trim().toUpperCase();
      return g.map(p => {
        const name = (p.personName ?? p.businessName ?? "").trim();
        const m = (manual.partners ?? []).find(x => norm(x.name) === norm(name)) ?? {};
        return { contributions: [], capital: 0, ...m, name, shares: parseFloat(String(p.percentage ?? "").replace(",", ".")) || m.shares, source: "gemi" };
      });
    })(),
    history: [...(docs.decision ?? []), ...(docs.publication ?? [])]
      .map(d => ({ date: pick(d, "dateAnnounced", "dateRegistrated"), text: pick(d, "decisionSubject", "summary", "subject"), source: "gemi" }))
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
