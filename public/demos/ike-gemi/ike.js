/* Site ΙΚΕ: διαβάζει το company.json (που γράφει ο συγχρονισμός με το ΓΕΜΗ) και γεμίζει τη σελίδα */
(() => {
const $ = s => document.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const eur = n => Number(n).toLocaleString("el-GR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " €";
const date = d => new Date(d).toLocaleDateString("el-GR", { day: "2-digit", month: "2-digit", year: "numeric" });
const badge = s => s === "gemi"
  ? '<span class="src gemi" title="Αυτόματα από το ΓΕΜΗ">ΓΕΜΗ</span>'
  : '<span class="src manual" title="Από δήλωση της εταιρείας">Δήλωση</span>';

if (location.search.includes("clean")) $("#note").remove();
else $("#noteX").onclick = () => $("#note").remove();

const FACTS = [
  ["name", "Επωνυμία"], ["title", "Διακριτικός τίτλος"], ["legalForm", "Νομική μορφή"],
  ["gemi", "Αριθμός ΓΕΜΗ"], ["office", "Υπηρεσία ΓΕΜΗ"], ["afm", "ΑΦΜ"], ["doy", "ΔΟΥ"],
  ["seat", "Έδρα"], ["address", "Διεύθυνση"], ["capital", "Εταιρικό κεφάλαιο"],
  ["guarantee", "Σύνολο εγγυητικών εισφορών"], ["founded", "Σύσταση"], ["status", "Κατάσταση"],
  ["kad", "Κύρια δραστηριότητα (ΚΑΔ)"], ["phone", "Τηλέφωνο"], ["email", "Email"], ["website", "Ιστοσελίδα"],
];
const fmt = (k, v) => k === "capital" || k === "guarantee" ? eur(v) : k === "founded" ? date(v) : v;

fetch("company.json", { cache: "no-store" }).then(r => r.json()).then(d => {
  const c = d.company;
  document.querySelectorAll("[data-f]").forEach(el => {
    const f = c[el.dataset.f]; if (!f) return;
    el.textContent = fmt(el.dataset.f, f.value);
    if (el.dataset.href) el.href = el.dataset.href + ":" + String(f.value).replace(/\s/g, "");
  });

  $("#facts").innerHTML = FACTS.filter(([k]) => c[k]).map(([k, l]) =>
    `<div><dt>${l}</dt><dd>${esc(fmt(k, c[k].value))} ${badge(c[k].source)}</dd></div>`).join("");

  $("#managers tbody").innerHTML = d.managers.map(m =>
    `<tr><td data-l="Ονοματεπώνυμο">${esc(m.name)}</td><td data-l="Ιδιότητα">${esc(m.role)}</td><td data-l="Από">${date(m.since)}</td><td>${badge(m.source)}</td></tr>`).join("");

  $("#partners tbody").innerHTML = d.partners.map(p =>
    `<tr><td data-l="Ονοματεπώνυμο"><b>${esc(p.name)}</b></td><td data-l="Διεύθυνση">${esc(p.address)}</td>
     <td data-l="Κατηγορία εισφορών">${p.contributions.map(x => `<span class="chip">${esc(x)}</span>`).join(" ")}
       <small>Κεφαλαιακή ${eur(p.capital)}${p.guarantee ? ` · Εγγυητική ${eur(p.guarantee)}` : ""}${p.nonCapital ? ` · Εξωκεφαλαιακή: ${esc(p.nonCapital)}` : ""}</small></td>
     <td data-l="Μερίδια">${p.shares}%</td><td>${badge(p.source)}</td></tr>`).join("");

  const sumCap = d.partners.reduce((a, p) => a + p.capital, 0);
  $("#totals").textContent = sumCap === c.capital.value
    ? `Άθροισμα κεφαλαιακών εισφορών ${eur(sumCap)}: ταιριάζει με το κεφάλαιο του ΓΕΜΗ.`
    : `Προσοχή: οι κεφαλαιακές εισφορές (${eur(sumCap)}) δεν ταιριάζουν με το κεφάλαιο του ΓΕΜΗ (${eur(c.capital.value)}). Χρειάζεται ενημέρωση της δήλωσης.`;
  if (sumCap !== c.capital.value) $("#totals").classList.add("warn");

  $("#hist").innerHTML = d.history.map(h => `<li><time>${date(h.date)}</time><span>${esc(h.text)}</span></li>`).join("");

  const when = new Date(d.syncedAt).toLocaleString("el-GR", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" });
  $("#sync").innerHTML = d.gemiStatus === "ok"
    ? `<i class="dot"></i> Συγχρονίστηκε με το ΓΕΜΗ: ${when}`
    : `<i class="dot off"></i> Το ΓΕΜΗ δεν απάντησε. Εμφανίζονται τα στοιχεία της ${when}`;
  $("#updated").textContent = "Τελευταία ενημέρωση στοιχείων: " + when;
}).catch(() => { $("#sync").textContent = "Δεν φορτώθηκαν τα στοιχεία."; });
})();
