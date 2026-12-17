/* Rigopoulos CRM · σύνδεση με Google Ads (demo: δείγμα δεδομένων, όπως θα έρχονται κάθε βράδυ από τον λογαριασμό) */
(() => {
const D = 864e5;
const CAMPS = [
  { id:"naos",  n:"Ναοί · επαργύρωση & ιερά σκεύη", b:3, cpc:.38, ctr:.071, spend:1.6, area:"Ελλάδα + Κύπρος" },
  { id:"spiti", n:"Σπίτι & μνήμα", b:6, cpc:.29, ctr:.052, spend:7.3, area:"Ελλάδα · +20% κοντά στο Αίγιο" }
];
/* σταθερό «τυχαίο» ανά μέρα, για να μη χορεύουν τα νούμερα σε κάθε άνοιγμα */
const rnd = n => { const x = Math.sin(n * 9301 + 49297) * 233280; return x - Math.floor(x); };
const dayKey = t => Math.floor((t + 2 * 36e5) / D);
function days(n = 30){
  const today = dayKey(Date.now()), out = [];
  for(let i = n; i >= 1; i--){
    const k = today - i, wd = new Date(k * D).getUTCDay();
    const row = { k, t:k * D, c:{} };
    CAMPS.forEach((c, j) => {
      let s = c.spend * (0.72 + rnd(k * 3 + j) * 0.56) * (wd === 0 ? 0.55 : 1);
      if(c.id === "naos") s = Math.min(s, c.b);
      const clicks = Math.max(1, Math.round(s / (c.cpc * (0.85 + rnd(k * 7 + j) * 0.3))));
      row.c[c.id] = { s:+s.toFixed(2), cl:clicks, im:Math.round(clicks / (c.ctr * (0.8 + rnd(k * 11 + j) * 0.4))) };
    });
    out.push(row);
  }
  return out;
}
const TERMS = [
  ["εικονοστάσι σπιτιού","spiti",118,31.4,3],["καντήλι για μνήμα","spiti",96,27.9,2],["ασημένια εικόνα","spiti",71,18.2,2],
  ["μοντέρνο εικονοστάσι","spiti",64,15.6,1],["θυμιατό οικίας","spiti",38,12.1,1],["κρεμαστό καντήλι","spiti",33,10.4,0],
  ["μανουάλι εκκλησίας","naos",29,11.5,1],["επαργύρωση","naos",14,5.8,2],["καντήλι εκκλησίας","naos",22,8.9,1],
  ["δισκοπότηρο","naos",18,6.7,0],["θυμιατό εκκλησίας τιμές","naos",11,4.6,1],["επιχρύσωση","naos",6,2.4,0]
];
const campOf = l => l.campaign || (/Ναός|μονή|Μονή/.test(l.who || "") ? "naos" : "spiti");
const syncKey = "rg-ads-sync";
const lastSync = () => { const v = +localStorage.getItem(syncKey); if(v) return v; const x = new Date(); x.setHours(6, 0, 0, 0); if(x > Date.now()) x.setDate(x.getDate() - 1); return x.getTime(); };

function totals(){
  const d = days(30), t = {}; CAMPS.forEach(c => t[c.id] = { s:0, cl:0, im:0 });
  d.forEach(r => CAMPS.forEach(c => { const x = r.c[c.id]; t[c.id].s += x.s; t[c.id].cl += x.cl; t[c.id].im += x.im; }));
  return { d, t, s:Object.values(t).reduce((a, x) => a + x.s, 0), cl:Object.values(t).reduce((a, x) => a + x.cl, 0), im:Object.values(t).reduce((a, x) => a + x.im, 0) };
}

function view(h){
  const { esc, eur, LS, now } = h, T = totals(), m30 = now - 30 * D;
  const A = LS.get("rg-leads", []).filter(l => l.site === "ekkl" && l.src === "Google Ads" && l.created > m30);
  const ev = LS.get("rg-events", []).filter(e => e.site === "ekkl" && e.src === "Google Ads" && e.t > m30);
  const won = A.filter(l => l.status === "won"), wonV = won.reduce((s, l) => s + (+l.value || 0), 0);
  const conv = A.length + ev.length;
  const e2 = n => n.toLocaleString("el-GR", { minimumFractionDigits:2, maximumFractionDigits:2 }) + " €";
  const pct = n => (n * 100).toLocaleString("el-GR", { maximumFractionDigits:1 }) + "%";
  const mx = Math.max(...T.d.map(r => CAMPS.reduce((s, c) => s + r.c[c.id].s, 0)));
  const ls = lastSync();
  const per = c => { const L = A.filter(l => campOf(l) === c.id), W = L.filter(l => l.status === "won"); const calls = ev.filter(e => (e.campaign || (e.page === "naos" || e.page === "epargyrosi" ? "naos" : "spiti")) === c.id).length; return { n:L.length + calls, w:W.length, v:W.reduce((s, l) => s + (+l.value || 0), 0) }; };
  const sent = LS.get("rg-leads", []).filter(l => l.site === "ekkl" && l.src === "Google Ads");
  return `<div class="top"><div><h1>Google Ads</h1><p>Εκκλησιαστικά · τελευταίες 30 ημέρες</p></div><div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center"><span class="conn"><i></i>Συνδεδεμένο με Google Ads · συγχρονισμός ${new Date(ls).toLocaleString("el-GR",{weekday:"short",hour:"2-digit",minute:"2-digit"})}</span><button class="btn" id="adsSync">Συγχρονισμός τώρα</button></div></div>
  <p class="note" style="background:#fbf6ea;border:1px solid #eadcb9;border-radius:8px;padding:10px 14px;font-size:13px;margin-bottom:16px">Δείγμα για το demo. Στην κανονική λειτουργία τα έξοδα, τα κλικ και οι αναζητήσεις έρχονται αυτόματα κάθε βράδυ από τον λογαριασμό Google Ads. Τα αιτήματα και οι κλήσεις είναι τα πραγματικά του CRM.</p>
  <div class="kpis"><div class="k"><span>Έξοδα</span><b>${eur(T.s)}</b><small>${e2(T.s / 30)} / ημέρα</small></div><div class="k"><span>Κλικ</span><b>${T.cl.toLocaleString("el-GR")}</b><small>μέσο κόστος ${e2(T.s / T.cl)}</small></div><div class="k"><span>Επαφές</span><b>${conv}</b><small>${A.length} αιτήματα + ${ev.length} κλήσεις / Viber · ${conv ? e2(T.s / conv) : "—"} η καθεμία</small></div><div class="k"><span>Τζίρος από τις διαφημίσεις</span><b>${eur(wonV)}</b><small>${won.length} δουλειές · ${T.s ? (wonV / T.s).toFixed(1) + "× τα έξοδα" : ""}</small></div></div>
  <div class="card"><h3>Έξοδα ανά ημέρα <small><span class="lg" style="--c:var(--por)"></span>Ναοί <span class="lg" style="--c:var(--gold)"></span>Σπίτι & μνήμα</small></h3>
    <div class="chart">${T.d.map(r => { const a = r.c.naos.s, b = r.c.spiti.s, d = new Date(r.t); return `<div title="${d.toLocaleDateString("el-GR",{weekday:"short",day:"numeric",month:"short"})}: ${e2(a + b)} · ${r.c.naos.cl + r.c.spiti.cl} κλικ"><i style="height:${b / mx * 100}%;background:var(--gold)"></i><i style="height:${a / mx * 100}%;background:var(--por)"></i></div>`; }).join("")}</div>
    <div class="cx"><span>${new Date(T.d[0].t).toLocaleDateString("el-GR",{day:"numeric",month:"short"})}</span><span>χθες</span></div></div>
  <div class="card" style="padding:6px 10px"><table class="rsp"><thead><tr><th>Καμπάνια</th><th>Budget</th><th>Έξοδα</th><th>Κλικ</th><th>CTR</th><th>Κόστος κλικ</th><th>Επαφές</th><th>Κερδισμένα</th></tr></thead><tbody>${CAMPS.map(c => { const x = T.t[c.id], p = per(c); return `<tr><td><b>${c.n}</b><br><span style="color:var(--mute);font-size:12.5px">${c.area}</span></td><td>${c.b} €/ημ.</td><td>${eur(x.s)}</td><td>${x.cl}</td><td>${pct(x.cl / x.im)}</td><td>${e2(x.s / x.cl)}</td><td>${p.n}${p.n ? ` <span style="color:var(--mute)">· ${e2(x.s / p.n)}</span>` : ""}</td><td>${p.w}${p.v ? ` <span style="color:var(--ok)">· ${eur(p.v)}</span>` : ""}</td></tr>`; }).join("")}</tbody></table>
  <p style="font-size:12.5px;color:var(--mute);padding:6px 10px 10px">Η καμπάνια των ναών σπάνια ξοδεύει όλο το budget: οι ναοί ψάχνουν λίγο στο Google, αλλά κάθε δουλειά τους αξίζει πολύ.</p></div>
  <div class="cols"><div>
    <div class="card"><h3>Τι έψαξαν όσοι πάτησαν τη διαφήμιση <small>30 ημ.</small></h3><table><tr><th>Αναζήτηση</th><th>Κλικ</th><th>Κόστος</th><th>Επαφές</th></tr>${TERMS.map(([q, c, k, s, n]) => `<tr><td>${esc(q)} <span class="tag ${c === "naos" ? "t-e" : ""}" style="${c === "naos" ? "" : "background:#f3ecdc;color:#7a5d22"}">${c === "naos" ? "Ναοί" : "Σπίτι"}</span></td><td>${k}</td><td>${e2(s)}</td><td>${n || "—"}</td></tr>`).join("")}</table></div>
  </div><div>
    <div class="card"><h3>Πωλήσεις που στέλνονται στη Google <small>αυτόματα</small></h3>
      <p style="font-size:13px;color:var(--mute);margin-bottom:10px">Όταν ένα αίτημα από διαφήμιση γίνεται «Κερδήθηκε», το CRM λέει στη Google ότι έγινε πώληση και την αξία της. Έτσι η Google μαθαίνει ποιες αναζητήσεις φέρνουν δουλειές και στέλνει περισσότερους τέτοιους πελάτες.</p>
      <ul class="todo">${sent.length ? sent.map(l => `<li data-open="${l.id}"><span class="dot" style="background:${l.status === "won" ? "var(--ok)" : l.status === "lost" ? "var(--line)" : "var(--gold)"}"></span><span><b>${esc(l.ref)}</b> · ${esc(l.naos || l.name)} ${l.status === "won" ? `<span style="color:var(--ok)">· στάλθηκε πώληση ${eur(l.value)} ✓</span>` : l.status === "lost" ? `<span style="color:var(--mute)">· χάθηκε, δεν στέλνεται</span>` : `<span style="color:var(--mute)">· στάλθηκε ως επαφή, περιμένει έκβαση</span>`}</span></li>`).join("") : `<li style="cursor:default;color:var(--mute)">Ακόμα κανένα αίτημα από διαφήμιση.</li>`}</ul></div>
  </div></div>`;
}
function bind(h){
  const b = document.getElementById("adsSync"); if(!b) return;
  b.onclick = () => { b.disabled = true; b.textContent = "Σύνδεση με Google Ads…"; setTimeout(() => { localStorage.setItem(syncKey, Date.now()); h.toast("Τα στοιχεία ενημερώθηκαν από το Google Ads"); h.render(); }, 1200); };
}
window.ADSV = { view, bind, spend30:() => totals().s, lastSync };
})();
