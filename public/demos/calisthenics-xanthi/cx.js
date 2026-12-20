/* Calisthenics Xanthi · OpenSite demo */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const PAGE = document.body.dataset.page || "home";

const IG = "https://www.instagram.com/calisthenics_xanthi/";
const TEL = "694 466 9333", TELH = "tel:+306944669333";
const TEL2 = "2541 404018", TEL2H = "tel:+302541404018";
const ADDR = "Κουγιουμτζόγλου 66, Ξάνθη";

const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem("cx-" + k)) ?? d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem("cx-" + k, JSON.stringify(v)); } catch (e) {} }
};
const eur = n => n.toLocaleString("el-GR", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 }) + " €";
const esc = s => String(s).replace(/[<>&"]/g, c => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;" }[c]));
const phoneOk = v => v.replace(/\D/g, "").length >= 10;

/* ---------- classes & schedule ---------- */
const CLASSES = {
  reformer: { n: "Pilates Reformer · mini group", d: "Έως 6 άτομα, 55 λεπτά", cap: 6, p: 12 },
  duet:     { n: "Reformer Duet", d: "2 άτομα με την εκπαιδεύτρια, 55 λεπτά", cap: 2, p: 20 },
  personal: { n: "Personal training 1-1", d: "Πρόγραμμα μόνο για σένα, 55 λεπτά", cap: 1, p: 25 },
  free:     { n: "Ελεύθερο γυμναστήριο", d: "Ανοιχτός χώρος με όργανα και ελεύθερα βάρη", cap: 10, p: 6 },
  body:     { n: "Μέτρηση σύστασης σώματος", d: "Λιπομέτρηση, μυϊκή μάζα, πλάνο, 30 λεπτά", cap: 1, p: 15 }
};
/* [ώρα, κλάση] ανά ημέρα 0=Κυρ */
const WEEK = {
  1: [["08:00","reformer"],["09:00","reformer"],["10:00","duet"],["11:00","free"],["17:00","reformer"],["18:00","reformer"],["19:00","reformer"],["20:00","personal"]],
  2: [["08:00","reformer"],["09:00","duet"],["10:00","reformer"],["11:00","body"],["17:00","reformer"],["18:00","reformer"],["19:00","free"],["20:00","reformer"]],
  3: [["08:00","reformer"],["09:00","reformer"],["10:00","duet"],["11:00","free"],["17:00","reformer"],["18:00","reformer"],["19:00","reformer"],["20:00","personal"]],
  4: [["08:00","reformer"],["09:00","duet"],["10:00","reformer"],["11:00","body"],["17:00","reformer"],["18:00","reformer"],["19:00","free"],["20:00","reformer"]],
  5: [["08:00","reformer"],["09:00","reformer"],["10:00","duet"],["11:00","free"],["17:00","reformer"],["18:00","reformer"],["19:00","personal"]],
  6: [["09:00","reformer"],["10:00","reformer"],["11:00","duet"]],
  0: []
};
const PACKS = [
  { id: "trial", n: "Δοκιμαστικό μάθημα", p: 0, sub: "Μία φορά, για να γνωρίσεις το reformer και τον χώρο", li: ["55 λεπτά σε mini group", "Σύντομη αξιολόγηση πριν ξεκινήσεις", "Χωρίς καμία δέσμευση"] },
  { id: "single", n: "Μεμονωμένο μάθημα", p: 12, sub: "Reformer mini group, έως 6 άτομα", li: ["Ιδανικό αν έρχεσαι περαστικά", "Κράτηση online ή τηλεφωνικά"] },
  { id: "p8", n: "Πακέτο 8 μαθημάτων", p: 70, sub: "2 φορές την εβδομάδα · 8,75 € το μάθημα", li: ["Ισχύει 1 μήνα", "Αλλαγή ώρας έως 4 ώρες πριν", "Δωρεάν μέτρηση σύστασης σώματος"], hi: 1 },
  { id: "p12", n: "Πακέτο 12 μαθημάτων", p: 90, sub: "3 φορές την εβδομάδα · 7,50 € το μάθημα", li: ["Ισχύει 1 μήνα", "Δωρεάν μέτρηση σύστασης σώματος", "Πρόσβαση στο ελεύθερο γυμναστήριο"] },
  { id: "unlim", n: "Απεριόριστο μήνα", p: 120, sub: "Όσα μαθήματα χωράει το πρόγραμμά σου", li: ["Reformer, duet και ελεύθερο γυμναστήριο", "Μέτρηση σύστασης σώματος κάθε μήνα", "Προτεραιότητα στις κρατήσεις"] },
  { id: "gym", n: "Ελεύθερο γυμναστήριο", p: 35, sub: "Συνδρομή μήνα", li: ["Όργανα και ελεύθερα βάρη", "Πρόγραμμα από τον γυμναστή", "Χωρίς δέσμευση"] }
];

const DN = ["Κυρ","Δευ","Τρί","Τετ","Πέμ","Παρ","Σάβ"], DNL = ["Κυριακή","Δευτέρα","Τρίτη","Τετάρτη","Πέμπτη","Παρασκευή","Σάββατο"];
const MN = ["Ιαν","Φεβ","Μαρ","Απρ","Μαΐ","Ιουν","Ιουλ","Αυγ","Σεπ","Οκτ","Νοε","Δεκ"];
const day = i => { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + i); return d; };
const iso = d => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
const fmtD = d => `${DNL[d.getDay()]} ${d.getDate()} ${MN[d.getMonth()]}`;
const hsh = s => { let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return (h >>> 0) / 4294967295; };
const mine = () => store.get("bk", []);
const slotsOf = d => (WEEK[d.getDay()] || []).map(([t, k]) => {
  const key = iso(d) + t + k, c = CLASSES[k];
  const taken = Math.min(c.cap, Math.round(hsh(key) * (c.cap + 0.9)));
  const booked = mine().some(b => b.key === key);
  return { key, t, k, c, left: Math.max(0, c.cap - taken), booked };
});

/* ---------- chrome ---------- */
const NAV = [["programma.html", "Πρόγραμμα & κρατήσεις", "programma"], ["times.html", "Πακέτα & τιμές", "times"], ["studio.html", "Το studio", "studio"]];
const LOGO = `<span class="m">CX</span><span><b>Calisthenics</b><small>Xanthi</small></span>`;
document.body.insertAdjacentHTML("afterbegin", `
<p class="top">Boutique Pilates &amp; Fitness gym στην Ξάνθη · Κλείσε μάθημα online, όποια ώρα θες · <a href="${TELH}">${TEL}</a></p>
<header class="hdr"><div class="wrap">
  <a class="logo" href="demo.html">${LOGO}</a>
  <nav>${NAV.map(([h, t, k]) => `<a href="${h}" class="${k === PAGE ? "on" : ""}">${t}</a>`).join("")}</nav>
  <span class="sp"></span>
  <a class="tel" href="${TELH}">${TEL}</a>
  <a class="btn btn-a btn-s" href="programma.html">Κλείσε μάθημα</a>
  <button class="burger" id="burger" aria-label="Μενού"><span></span><span></span><span></span></button>
</div></header>
<div class="mmenu" id="mmenu"><button class="x" id="mx" aria-label="Κλείσιμο">&times;</button>
  <a href="demo.html">Αρχική</a>${NAV.map(([h, t]) => `<a href="${h}">${t}</a>`).join("")}<a href="admin.html">Διαχείριση</a>
  <p style="margin-top:26px;color:#9aa0aa">${ADDR}<br><a href="${TELH}" style="color:#f0b429">${TEL}</a></p></div>`);

document.body.insertAdjacentHTML("beforeend", `
<footer class="foot"><div class="wrap"><div class="g">
  <div><a class="logo" href="demo.html">${LOGO}</a>
    <p style="margin-top:18px;max-width:320px">Boutique Pilates &amp; Fitness gym στην Ξάνθη. Pilates Reformer σε μικρά τμήματα, personal training, μέτρηση σύστασης σώματος και ελεύθερο γυμναστήριο.</p></div>
  <div><h4>Γυμνάσου</h4><ul><li><a href="programma.html">Πρόγραμμα &amp; κρατήσεις</a></li><li><a href="times.html">Πακέτα &amp; τιμές</a></li><li><a href="programma.html?c=body">Μέτρηση σύστασης σώματος</a></li><li><a href="times.html#gift">Δωροκάρτα</a></li></ul></div>
  <div><h4>Studio</h4><ul><li><a href="studio.html">Ο χώρος &amp; η ομάδα</a></li><li><a href="studio.html#faq">Συχνές ερωτήσεις</a></li><li><a href="${IG}" target="_blank" rel="noopener">Instagram</a></li><li><a href="admin.html">Διαχείριση</a></li></ul></div>
  <div><h4>Επικοινωνία</h4><ul><li>${ADDR}</li><li><a href="${TELH}">${TEL}</a></li><li><a href="${TEL2H}">${TEL2}</a></li><li>Δευ – Παρ 07:30 – 21:30 · Σάβ 09:00 – 13:00</li></ul></div>
</div><div class="b"><span>© ${new Date().getFullYear()} Calisthenics Xanthi · Ξάνθη</span><span>Demo από <a href="https://opensite.gr" target="_blank" rel="noopener">OpenSite</a></span></div></div></footer>
<div class="scrim" id="scrim"></div>
<aside class="drawer" id="drawer"><div class="dr-head"><h3 id="drT"></h3><button id="drX" aria-label="Κλείσιμο">&times;</button></div><div class="dr-body" id="drBody"></div></aside>
<div class="toast" id="toast"></div>`);

const mm = $("#mmenu");
$("#burger").onclick = () => mm.classList.add("on");
$("#mx").onclick = () => mm.classList.remove("on");
$$("a", mm).forEach(a => a.addEventListener("click", () => mm.classList.remove("on")));
const openDr = (title, html, bind) => { $("#drT").textContent = title; $("#drBody").innerHTML = html; $("#drawer").classList.add("on"); $("#scrim").classList.add("on"); bind && bind($("#drBody")); };
const closeDr = () => { $("#drawer").classList.remove("on"); $("#scrim").classList.remove("on"); };
$("#drX").onclick = closeDr; $("#scrim").onclick = closeDr;
addEventListener("keydown", e => { if (e.key === "Escape") { closeDr(); mm.classList.remove("on"); } });
const toast = t => { const el = $("#toast"); el.textContent = t; el.classList.add("on"); clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove("on"), 2600); };
const ob = new IntersectionObserver(e => e.forEach(x => { if (x.isIntersecting) { x.target.classList.add("in"); ob.unobserve(x.target); } }), { threshold: .08 });
const reveal = () => $$(".rv:not(.in)").forEach(e => ob.observe(e));
reveal();

/* ---------- booking drawer ---------- */
function bookSlot(d, s, after) {
  openDr(s.c.n, `
    <p class="small" style="margin-bottom:14px">${fmtD(d)} · ${s.t} · ${s.c.d}</p>
    <div class="pay" style="margin-top:0"><label><input type="radio" name="pk" value="pack" checked><span>Από το πακέτο μου<small>Αφαιρείται 1 μάθημα από το ενεργό πακέτο</small></span></label>
    <label><input type="radio" name="pk" value="single"><span>Μεμονωμένο · ${eur(s.c.p)}<small>Πληρωμή με κάρτα ή στο studio</small></span></label></div>
    <label class="field"><span>Ονοματεπώνυμο</span><input id="bn" autocomplete="name"></label>
    <label class="field"><span>Κινητό</span><input id="bm" inputmode="tel" autocomplete="tel"></label>
    <p class="small">Μπορείς να ακυρώσεις ή να αλλάξεις ώρα έως 4 ώρες πριν, μέσα από το μήνυμα επιβεβαίωσης.</p>
    <p class="err" id="be"></p>
    <button class="btn btn-a" style="width:100%" id="bgo">Κλείσε τη θέση μου</button>`, b => {
    $("#bgo").onclick = () => {
      const n = $("#bn").value.trim();
      if (n.length < 3 || !phoneOk($("#bm").value)) { $("#be").textContent = "Συμπλήρωσε ονοματεπώνυμο και κινητό."; return; }
      const how = (b.querySelector('input[name=pk]:checked') || {}).value || "pack";
      const all = mine(); all.unshift({ key: s.key, d: iso(d), t: s.t, k: s.k, n, how, when: new Date().toISOString() });
      store.set("bk", all);
      b.innerHTML = `<div class="conf"><p class="up">Η θέση σου κλείστηκε</p><p class="big">Τα λέμε<br>${s.t.replace(":", ".")}</p>
        <p class="small">${fmtD(d)} · ${s.c.n}. Σου στείλαμε SMS με τις λεπτομέρειες, ${esc(n.split(" ")[0])}. Θα σου θυμίσουμε δύο ώρες πριν.</p></div>`;
      after && after();
    };
  });
}

/* ================= HOME ================= */
if (PAGE === "home") {
  const d0 = day(0);
  let open = slotsOf(d0).filter(s => s.left > 0);
  let dd = d0, extra = 0;
  while (!open.length && extra < 7) { extra++; dd = day(extra); open = slotsOf(dd).filter(s => s.left > 0); }
  const lbl = extra === 0 ? "σήμερα" : extra === 1 ? "αύριο" : fmtD(dd);
  const lv = $("#live");
  if (lv) lv.innerHTML = `<p class="up" style="margin-bottom:12px">Ελεύθερες θέσεις ${lbl}</p>
    <div class="fl">${open.slice(0, 8).map(s => `<a href="programma.html?d=${extra}" style="text-decoration:none"><span>${s.t} · ${s.c.n.split(" · ")[0]} <b style="color:var(--acc)">${s.left}</b></span></a>`).join("") || "<span>Όλα κλεισμένα, δες την επόμενη μέρα</span>"}</div>`;

  const pk = $("#packs");
  if (pk) pk.innerHTML = PACKS.slice(0, 3).map(p => `<div class="card rv${p.hi ? " hi" : ""}">${p.hi ? '<span class="tag">Το πιο δημοφιλές</span>' : ""}
    <h3>${p.n}</h3><p class="small" style="margin-bottom:10px">${p.sub}</p>
    <p class="k">${p.p ? eur(p.p) : "Δωρεάν"}${p.id === "p8" || p.id === "p12" || p.id === "unlim" || p.id === "gym" ? " <small>/ μήνα</small>" : ""}</p>
    <ul>${p.li.map(x => `<li>${x}</li>`).join("")}</ul>
    <p style="margin:16px 0 0"><a class="btn ${p.hi ? "btn-w" : "btn-o"} btn-s" href="times.html">Δες τι περιλαμβάνει</a></p></div>`).join("");
  reveal();
}

/* ================= ΠΡΟΓΡΑΜΜΑ ================= */
if (PAGE === "programma") {
  const qs = new URLSearchParams(location.search);
  let d0 = +(qs.get("d") || 0);
  if (!qs.get("d")) { let k = 0; while (k < 7 && !(WEEK[day(k).getDay()] || []).length) k++; d0 = k; }
  let f = { d: d0, c: qs.get("c") || "all" };
  const drawDays = () => {
    $("#days").innerHTML = Array.from({ length: 14 }, (_, i) => {
      const d = day(i), none = !(WEEK[d.getDay()] || []).length;
      return `<button type="button" data-d="${i}" class="${i === f.d ? "on" : ""}"${none ? " disabled" : ""}>${i === 0 ? "Σήμερα" : DN[d.getDay()]}<b>${d.getDate()}</b>${MN[d.getMonth()]}</button>`;
    }).join("");
  };
  const drawSeg = () => {
    const ks = ["all", "reformer", "duet", "personal", "free", "body"];
    $("#seg").innerHTML = ks.map(k => `<button type="button" data-c="${k}" class="${k === f.c ? "on" : ""}">${k === "all" ? "Όλα" : CLASSES[k].n.split(" · ")[0]}</button>`).join("");
  };
  const draw = () => {
    const d = day(f.d);
    let S = slotsOf(d);
    if (f.c !== "all") S = S.filter(s => s.k === f.c);
    $("#dayT").textContent = fmtD(d);
    $("#freeN").textContent = S.reduce((a, s) => a + s.left, 0) + " ελεύθερες θέσεις";
    $("#slots").innerHTML = S.length ? S.map(s => {
      const full = s.left === 0;
      return `<div class="slot${full ? " full" : ""}${s.booked ? " mine" : ""}">
        <div class="h">${s.t}</div>
        <div class="n"><b>${s.c.n}</b><span>${s.c.d}</span></div>
        <div class="sp${s.left && s.left <= 2 ? " low" : ""}">${s.booked ? "Έκλεισες θέση" : full ? "Πλήρες" : s.left + (s.left === 1 ? " θέση" : " θέσεις")}</div>
        <button class="btn btn-a btn-s" data-b="${s.key}"${full || s.booked ? " disabled" : ""}>${s.booked ? "Κλεισμένο" : "Κράτηση"}</button></div>`;
    }).join("") : `<p class="small">Δεν υπάρχει πρόγραμμα αυτή την ημέρα. Διάλεξε άλλη μέρα από πάνω.</p>`;
    const bk = mine().filter(b => b.d >= iso(day(0)));
    $("#sum").innerHTML = `<h3>Οι κρατήσεις μου</h3>${bk.length
      ? bk.slice(0, 6).map(b => `<div class="row"><span>${DN[new Date(b.d).getDay()]} ${b.d.slice(8)}/${b.d.slice(5, 7)} · ${b.t}</span><span>${CLASSES[b.k].n.split(" · ")[0]}</span></div>`).join("")
      + `<p class="small" style="color:#9aa0aa;margin:14px 0 0">Ακύρωση ή αλλαγή ώρας έως 4 ώρες πριν.</p>`
      : `<p class="small" style="color:#9aa0aa">Δεν έχεις κρατήσεις ακόμα. Διάλεξε ώρα από το πρόγραμμα και κλείσε θέση σε 20 δευτερόλεπτα.</p>
         <p class="small" style="color:#9aa0aa;margin-top:10px">Πρώτη φορά; Το δοκιμαστικό μάθημα είναι δωρεάν.</p>`}
      <a class="btn btn-w" style="margin-top:16px" href="times.html">Πακέτα &amp; τιμές</a>`;
    reveal();
  };
  $("#days").onclick = e => { const b = e.target.closest("[data-d]"); if (!b || b.disabled) return; f.d = +b.dataset.d; drawDays(); draw(); };
  $("#seg").onclick = e => { const b = e.target.closest("[data-c]"); if (!b) return; f.c = b.dataset.c; drawSeg(); draw(); };
  $("#slots").onclick = e => {
    const b = e.target.closest("[data-b]"); if (!b || b.disabled) return;
    const d = day(f.d), s = slotsOf(d).find(x => x.key === b.dataset.b);
    bookSlot(d, s, draw);
  };
  drawDays(); drawSeg(); draw();
}

/* ================= ΠΑΚΕΤΑ ================= */
if (PAGE === "times") {
  $("#packs").innerHTML = PACKS.map(p => `<div class="card rv${p.hi ? " hi" : ""}">${p.hi ? '<span class="tag">Το πιο δημοφιλές</span>' : ""}
    <h3>${p.n}</h3><p class="small" style="margin-bottom:10px">${p.sub}</p>
    <p class="k">${p.p ? eur(p.p) : "Δωρεάν"}${["p8","p12","unlim","gym"].includes(p.id) ? " <small>/ μήνα</small>" : ""}</p>
    <ul>${p.li.map(x => `<li>${x}</li>`).join("")}</ul>
    <p style="margin:16px 0 0"><button class="btn ${p.hi ? "btn-w" : "btn-o"} btn-s" data-p="${p.id}">${p.p ? "Το θέλω" : "Κλείσε δοκιμαστικό"}</button></p></div>`).join("");
  $("#packs").onclick = e => {
    const b = e.target.closest("[data-p]"); if (!b) return;
    const p = PACKS.find(x => x.id === b.dataset.p);
    openDr(p.n, `<p class="small" style="margin-bottom:14px">${p.sub}${p.p ? " · " + eur(p.p) : ""}</p>
      <label class="field"><span>Ονοματεπώνυμο</span><input id="pn" autocomplete="name"></label>
      <label class="field"><span>Κινητό</span><input id="pm" inputmode="tel" autocomplete="tel"></label>
      <label class="field"><span>Πότε σε βολεύει;</span><select id="pw"><option>Πρωί 08:00 – 12:00</option><option>Απόγευμα 17:00 – 19:00</option><option>Βράδυ 19:00 – 21:00</option><option>Σάββατο πρωί</option></select></label>
      <p class="err" id="pe"></p><button class="btn btn-a" style="width:100%" id="pgo">${p.p ? "Στείλε την αίτηση" : "Κλείσε δοκιμαστικό"}</button>`, b2 => {
      $("#pgo").onclick = () => {
        const n = $("#pn").value.trim();
        if (n.length < 3 || !phoneOk($("#pm").value)) { $("#pe").textContent = "Συμπλήρωσε ονοματεπώνυμο και κινητό."; return; }
        const s = store.get("leads", []); s.unshift({ p: p.n, n, w: $("#pw").value, d: new Date().toISOString() }); store.set("leads", s);
        b2.innerHTML = `<div class="conf"><p class="up">Το λάβαμε</p><p class="big">Θα σε πάρουμε<br>σήμερα</p>
          <p class="small">Ευχαριστούμε, ${esc(n.split(" ")[0])}. Θα σε καλέσουμε στο ${esc($("#pm").value)} για να κλείσουμε ώρα.</p></div>`;
      };
    });
  };
  /* δωροκάρτα */
  let g = 60;
  const drawG = () => { $("#gA").textContent = eur(g); $("#gCta").textContent = "Αγορά δωροκάρτας · " + eur(g); };
  $("#gAm").onclick = e => { const b = e.target.closest("[data-a]"); if (!b) return; g = +b.dataset.a; $$("#gAm button").forEach(x => x.classList.toggle("on", x === b)); drawG(); };
  $("#gCta").onclick = () => openDr("Δωροκάρτα " + eur(g), `
    <p class="small" style="margin-bottom:14px">Στέλνεται αμέσως με email ή SMS, με κωδικό που εξαργυρώνεται σε μαθήματα και πακέτα. Ισχύει 12 μήνες.</p>
    <label class="field"><span>Email ή κινητό παραλήπτη</span><input id="gr"></label>
    <label class="field"><span>Μήνυμα (προαιρετικό)</span><textarea id="gm" placeholder="Χρόνια πολλά! Ώρα για reformer."></textarea></label>
    <div class="pay"><label><input type="radio" name="gp" checked><span>Κάρτα / Apple Pay / Google Pay<small>Ασφαλής πληρωμή μέσω τράπεζας</small></span></label><label><input type="radio" name="gp"><span>IRIS<small>Από το e-banking σου</small></span></label></div>
    <p class="err" id="ge"></p><button class="btn btn-a" style="width:100%" id="gbuy">Πληρωμή ${eur(g)}</button>`, b => {
    $("#gbuy").onclick = () => {
      if ($("#gr").value.trim().length < 5) { $("#ge").textContent = "Γράψε email ή κινητό."; return; }
      const code = "CX-" + Math.random().toString(36).slice(2, 6).toUpperCase() + "-" + Math.random().toString(36).slice(2, 6).toUpperCase();
      const gs = store.get("gifts", []); gs.unshift({ a: g, d: new Date().toISOString() }); store.set("gifts", gs);
      b.innerHTML = `<div class="conf"><p class="up">Στάλθηκε</p><p class="big">${code}</p><p class="small">Η δωροκάρτα των ${eur(g)} στάλθηκε στο ${esc($("#gr").value)}. Λήγει σε 12 μήνες.</p></div>`;
    };
  });
  drawG(); reveal();
}

/* ================= ADMIN ================= */
if (PAGE === "admin") {
  const bk = mine();
  const SAMPLE = [
    ["Δευ 08:00", "Pilates Reformer · mini group", "5/6", "Πακέτο 12"],
    ["Δευ 18:00", "Pilates Reformer · mini group", "6/6", "Πακέτο 8"],
    ["Δευ 19:00", "Pilates Reformer · mini group", "6/6", "Απεριόριστο"],
    ["Τρί 09:00", "Reformer Duet", "2/2", "Μεμονωμένο"],
    ["Τρί 11:00", "Μέτρηση σύστασης σώματος", "1/1", "Δωρεάν με πακέτο"],
    ["Τρί 17:00", "Pilates Reformer · mini group", "4/6", "Πακέτο 8"],
    ["Τετ 20:00", "Personal training 1-1", "1/1", "Μεμονωμένο"]
  ];
  $("#kpi").innerHTML = [
    ["Κρατήσεις αυτής της εβδομάδας", 128 + bk.length, "+14% από την προηγούμενη"],
    ["Πληρότητα reformer", "87%", "Μέσος όρος 5,2 από 6 θέσεις"],
    ["Ενεργές συνδρομές", 64, "9 λήγουν μέσα στις επόμενες 10 ημέρες"],
    ["Δοκιμαστικά που έγιναν μέλη", "41%", "17 από 41 τον τελευταίο μήνα"]
  ].map(([t, v, s]) => `<div class="card rv"><p class="up">${t}</p><p class="k">${v}</p><p class="small" style="margin:6px 0 0">${s}</p></div>`).join("");

  $("#today").innerHTML = `<table class="tbl"><thead><tr><th>Ώρα</th><th>Μάθημα</th><th class="r">Θέσεις</th><th>Πώς πληρώθηκε</th></tr></thead><tbody>${
    bk.slice(0, 4).map(b => `<tr><td><b>${DN[new Date(b.d).getDay()]} ${b.t}</b></td><td>${CLASSES[b.k].n}</td><td class="r">νέα κράτηση</td><td>${b.how === "pack" ? "Από πακέτο" : "Μεμονωμένο"}</td></tr>`).join("")
    + SAMPLE.map(r => `<tr><td><b>${r[0]}</b></td><td>${r[1]}</td><td class="r">${r[2]}</td><td>${r[3]}</td></tr>`).join("")}</tbody></table>`;

  const leads = store.get("leads", []);
  $("#leads").innerHTML = `<table class="tbl"><thead><tr><th>Ενδιαφέρον</th><th>Πακέτο</th><th>Προτίμηση ώρας</th></tr></thead><tbody>${
    (leads.length ? leads.slice(0, 6).map(l => [esc(l.n), esc(l.p), esc(l.w)]) : [])
      .concat([["Μαρία Κ.", "Πακέτο 12 μαθημάτων", "Απόγευμα 17:00 – 19:00"], ["Ελένη Ν.", "Δοκιμαστικό μάθημα", "Πρωί 08:00 – 12:00"],
               ["Δημήτρης Α.", "Ελεύθερο γυμναστήριο", "Βράδυ 19:00 – 21:00"], ["Σοφία Π.", "Απεριόριστο μήνα", "Σάββατο πρωί"]])
      .slice(0, 8).map(r => `<tr><td><b>${r[0]}</b></td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join("")}</tbody></table>`;

  $("#exp").innerHTML = `<table class="tbl"><thead><tr><th>Μέλος</th><th>Πακέτο</th><th>Μαθήματα που μένουν</th><th>Λήγει</th></tr></thead><tbody>${
    [["Κατερίνα Μ.", "Πακέτο 12", "2", "σε 3 ημέρες"], ["Γιώργος Τ.", "Απεριόριστο", "—", "σε 5 ημέρες"],
     ["Αναστασία Β.", "Πακέτο 8", "1", "σε 6 ημέρες"], ["Νίκη Φ.", "Ελεύθερο γυμναστήριο", "—", "σε 9 ημέρες"]]
      .map(r => `<tr><td><b>${r[0]}</b></td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td></tr>`).join("")}</tbody></table>`;
  reveal();
}

/* δοκιμαστικό από οπουδήποτε */
document.addEventListener("click", e => {
  const b = e.target.closest("[data-trial]"); if (!b) return;
  e.preventDefault();
  openDr("Δωρεάν δοκιμαστικό μάθημα", `
    <p class="small" style="margin-bottom:14px">Ένα μάθημα Pilates Reformer σε mini group, χωρίς καμία χρέωση και καμία δέσμευση. Έλα 10 λεπτά νωρίτερα για μια σύντομη κουβέντα.</p>
    <label class="field"><span>Ονοματεπώνυμο</span><input id="tn" autocomplete="name"></label>
    <label class="field"><span>Κινητό</span><input id="tm" inputmode="tel" autocomplete="tel"></label>
    <label class="field"><span>Πότε σε βολεύει;</span><select id="tw"><option>Πρωί 08:00 – 12:00</option><option>Απόγευμα 17:00 – 19:00</option><option>Βράδυ 19:00 – 21:00</option><option>Σάββατο πρωί</option></select></label>
    <p class="err" id="te"></p><button class="btn btn-a" style="width:100%" id="tgo">Κλείσε δοκιμαστικό</button>`, b2 => {
    $("#tgo").onclick = () => {
      const n = $("#tn").value.trim();
      if (n.length < 3 || !phoneOk($("#tm").value)) { $("#te").textContent = "Συμπλήρωσε ονοματεπώνυμο και κινητό."; return; }
      const s = store.get("leads", []); s.unshift({ p: "Δοκιμαστικό μάθημα", n, w: $("#tw").value, d: new Date().toISOString() }); store.set("leads", s);
      b2.innerHTML = `<div class="conf"><p class="up">Το λάβαμε</p><p class="big">Θα σε πάρουμε<br>σήμερα</p>
        <p class="small">Ευχαριστούμε, ${esc(n.split(" ")[0])}. Θα σε καλέσουμε για να κλείσουμε ώρα για το δοκιμαστικό σου.</p></div>`;
      toast("Η αίτηση στάλθηκε");
    };
  });
});
})();
