/* ProjectYOU — demo data + behaviour. Everything stays in this browser (localStorage "py-db"). */
(() => {
"use strict";
const KEY = "py-db", V = 3;

/* The six "δυναμικές εξειδικεύσεις" are the ones ProjectYOU lists in their own post. */
const FIELDS = {
  tech: "Τεχνολογία & Δεδομένα", health: "Υγεία & Ζωή", biz: "Οικονομία & Διοίκηση",
  design: "Δημιουργικά & Σχεδιασμός", people: "Άνθρωποι & Εκπαίδευση", eng: "Μηχανική & Ενέργεια"
};

const PROS = [
  { id: "data", n: "Αναλυτής Δεδομένων", f: "tech", hot: 1, tag: "Δυναμική εξειδίκευση",
    x: "Μετατρέπει ακατέργαστα δεδομένα σε αποφάσεις. Κάθε εταιρεία που μαζεύει στοιχεία χρειάζεται κάποιον να τα διαβάσει.",
    dem: 92, pay: 78, study: "Πληροφορική, Στατιστική, Μαθηματικά, Οικονομικά", base: "Σχολές θετικής κατεύθυνσης",
    skills: ["Μαθηματικά", "Προγραμματισμός", "Κριτική σκέψη"] },
  { id: "fintech", n: "FinTech Expert", f: "biz", hot: 1, tag: "Δυναμική εξειδίκευση",
    x: "Στο σημείο που η τραπεζική συναντά τον κώδικα. Πληρωμές, ψηφιακό χρήμα, αυτοματοποιημένες επενδύσεις.",
    dem: 84, pay: 86, study: "Χρηματοοικονομικά, Πληροφορική, Λογιστική", base: "Οικονομικές ή θετικές σχολές",
    skills: ["Οικονομικά", "Τεχνολογία", "Ανάλυση ρίσκου"] },
  { id: "ai", n: "Ειδικός Τεχνητής Νοημοσύνης", f: "tech", hot: 1, tag: "Δυναμική εξειδίκευση",
    x: "Εκπαιδεύει και αξιοποιεί συστήματα που μαθαίνουν. Το επάγγελμα που άλλαξε τα περισσότερα τα τελευταία χρόνια.",
    dem: 96, pay: 90, study: "Πληροφορική, Ηλεκτρολόγων Μηχανικών, Μαθηματικά", base: "Θετικές σχολές",
    skills: ["Μαθηματικά", "Προγραμματισμός", "Έρευνα"] },
  { id: "ux", n: "Σχεδιαστής Εμπειρίας Χρήστη", f: "design", hot: 1, tag: "Δυναμική εξειδίκευση",
    x: "Κάνει τις εφαρμογές να βγάζουν νόημα. Μισό μέρος ψυχολογία, μισό σχέδιο.",
    dem: 79, pay: 70, study: "Γραφιστική, Ψηφιακά Μέσα, Ψυχολογία, Πληροφορική", base: "Θεωρητικές ή θετικές σχολές",
    skills: ["Σχέδιο", "Ενσυναίσθηση", "Επικοινωνία"] },
  { id: "cyber", n: "Ειδικός Κυβερνοασφάλειας", f: "tech", hot: 1, tag: "Δυναμική εξειδίκευση",
    x: "Προστατεύει συστήματα και δεδομένα. Όσο περισσότερα περνάνε online, τόσο πιο απαραίτητος γίνεται.",
    dem: 90, pay: 82, study: "Πληροφορική, Δίκτυα, Μηχανικών Η/Υ", base: "Θετικές σχολές",
    skills: ["Λογική", "Υπομονή", "Προσοχή στη λεπτομέρεια"] },
  { id: "digital", n: "Σύμβουλος Ψηφιακού Μετασχηματισμού", f: "biz", hot: 1, tag: "Δυναμική εξειδίκευση",
    x: "Βοηθά οργανισμούς να αλλάξουν τρόπο δουλειάς. Περισσότερο άνθρωποι και διαδικασίες, λιγότερο μηχανήματα.",
    dem: 81, pay: 80, study: "Διοίκηση Επιχειρήσεων, Πληροφορική, Οικονομικά", base: "Οικονομικές σχολές",
    skills: ["Επικοινωνία", "Οργάνωση", "Στρατηγική"] },
  { id: "nurse", n: "Νοσηλευτής / Νοσηλεύτρια", f: "health", hot: 0, tag: "Σταθερή ζήτηση",
    x: "Από τα λίγα επαγγέλματα με εγγυημένη ζήτηση σε όλη την Ευρώπη, και με άμεση επαγγελματική αποκατάσταση.",
    dem: 88, pay: 52, study: "Νοσηλευτική", base: "Σχολές υγείας",
    skills: ["Ψυχραιμία", "Ενσυναίσθηση", "Αντοχή"] },
  { id: "psy", n: "Ψυχολόγος", f: "people", hot: 0, tag: "",
    x: "Κλινικά, σχολικά, εργασιακά. Απαιτεί μεταπτυχιακό, αλλά οι διέξοδοι είναι περισσότερες από όσες φαίνονται.",
    dem: 70, pay: 55, study: "Ψυχολογία", base: "Θεωρητικές σχολές",
    skills: ["Ακρόαση", "Υπομονή", "Γραπτός λόγος"] },
  { id: "civil", n: "Πολιτικός Μηχανικός", f: "eng", hot: 0, tag: "",
    x: "Κτίρια, γέφυρες, έργα υποδομής. Η ενεργειακή αναβάθμιση έφερε καινούργια δουλειά στο επάγγελμα.",
    dem: 72, pay: 66, study: "Πολιτικών Μηχανικών", base: "Θετικές σχολές",
    skills: ["Μαθηματικά", "Φυσική", "Σχέδιο"] },
  { id: "energy", n: "Μηχανικός Ανανεώσιμων Πηγών", f: "eng", hot: 1, tag: "Δυναμική εξειδίκευση",
    x: "Αιολικά, φωτοβολταϊκά, αποθήκευση ενέργειας. Ένας κλάδος που μεγαλώνει με κρατική και ευρωπαϊκή στήριξη.",
    dem: 86, pay: 74, study: "Μηχανολόγων, Ηλεκτρολόγων, Περιβάλλοντος", base: "Θετικές σχολές",
    skills: ["Φυσική", "Μαθηματικά", "Σχεδιασμός"] },
  { id: "teacher", n: "Εκπαιδευτικός", f: "people", hot: 0, tag: "",
    x: "Το επάγγελμα που φτιάχνει όλα τα άλλα. Οι διορισμοί άνοιξαν ξανά τα τελευταία χρόνια.",
    dem: 64, pay: 48, study: "Παιδαγωγικά, Φιλολογία, Μαθηματικά, Φυσική", base: "Θεωρητικές ή θετικές σχολές",
    skills: ["Επικοινωνία", "Οργάνωση", "Υπομονή"] },
  { id: "pharma", n: "Φαρμακοποιός", f: "health", hot: 0, tag: "",
    x: "Φαρμακείο, βιομηχανία ή έρευνα. Τρεις πολύ διαφορετικές καριέρες από το ίδιο πτυχίο.",
    dem: 68, pay: 64, study: "Φαρμακευτική", base: "Σχολές υγείας",
    skills: ["Χημεία", "Βιολογία", "Επαφή με κόσμο"] }
];

/* Short orientation test. Each answer feeds one or two fields. */
const Q = [
  { q: "Σου δίνουν ένα πρόβλημα χωρίς οδηγίες. Τι κάνεις πρώτα;",
    a: [["Ψάχνω δεδομένα και ψάχνω μοτίβα", { tech: 2, biz: 1 }],
        ["Ρωτάω τους ανθρώπους που το ζουν", { people: 2, design: 1 }],
        ["Σχεδιάζω μια λύση και τη δοκιμάζω", { eng: 2, design: 1 }],
        ["Κοιτάω τι κοστίζει και τι αποδίδει", { biz: 2, tech: 1 }]] },
  { q: "Σε ποιο μάθημα περνάει η ώρα χωρίς να το καταλάβεις;",
    a: [["Μαθηματικά ή Πληροφορική", { tech: 2, eng: 1 }],
        ["Βιολογία ή Χημεία", { health: 2 }],
        ["Έκθεση, Ιστορία, Κοινωνιολογία", { people: 2, biz: 1 }],
        ["Τεχνολογία, Σχέδιο, Καλλιτεχνικά", { design: 2, eng: 1 }]] },
  { q: "Σε δέκα χρόνια, πού θα ήθελες να δουλεύεις;",
    a: [["Σε εταιρεία τεχνολογίας, ίσως από απόσταση", { tech: 2, design: 1 }],
        ["Σε νοσοκομείο, κλινική ή εργαστήριο", { health: 2 }],
        ["Σε δική μου επιχείρηση", { biz: 2, design: 1 }],
        ["Σε σχολείο, οργανισμό ή δημόσιο φορέα", { people: 2 }]] },
  { q: "Τι σε κουράζει περισσότερο;",
    a: [["Η επανάληψη χωρίς νόημα", { tech: 1, design: 2 }],
        ["Το να δουλεύω μόνος μου όλη μέρα", { people: 2, biz: 1 }],
        ["Το να μη βλέπω αποτέλεσμα", { eng: 2, biz: 1 }],
        ["Η πίεση χρόνου", { health: 1, people: 1 }]] },
  { q: "Ποιο από αυτά θα διάβαζες πρώτο;",
    a: [["Πώς λειτουργεί ένα μοντέλο τεχνητής νοημοσύνης", { tech: 2 }],
        ["Γιατί κάποια φάρμακα δουλεύουν σε άλλους και σε άλλους όχι", { health: 2 }],
        ["Πώς μια μικρή εταιρεία έγινε μεγάλη σε τρία χρόνια", { biz: 2 }],
        ["Γιατί κάποιες εφαρμογές τις χρησιμοποιούμε και άλλες όχι", { design: 2, people: 1 }]] },
  { q: "Τι μετράει πιο πολύ για εσένα σε μια δουλειά;",
    a: [["Ο μισθός και η εξέλιξη", { biz: 2, tech: 1 }],
        ["Το να βοηθάω κόσμο", { health: 2, people: 2 }],
        ["Η ελευθερία να φτιάχνω πράγματα", { design: 2, eng: 1 }],
        ["Η σταθερότητα", { people: 1, health: 1, eng: 1 }]] }
];

const ARTS = [
  { id: "a1", t: "Μηχανογραφικό 2027: πέντε λάθη που κοστίζουν σχολή", c: "Μηχανογραφικό", img: "i03",
    x: "Η σειρά των προτιμήσεων δεν είναι λίστα επιθυμιών. Τι δείχνουν τα δεδομένα των τελευταίων ετών." },
  { id: "a2", t: "Τα έξι επαγγέλματα που δεν υπήρχαν πριν δέκα χρόνια", c: "Καριέρα", img: "i06",
    x: "Αναλυτές δεδομένων, ειδικοί τεχνητής νοημοσύνης, σχεδιαστές εμπειρίας χρήστη και τι σπουδές οδηγούν εκεί." },
  { id: "a3", t: "Β' Λυκείου: γιατί η κατεύθυνση αποφασίζεται νωρίτερα απ' όσο νομίζεις", c: "Σπουδές", img: "i01",
    x: "Η επιλογή ομάδας προσανατολισμού κλειδώνει τις μισές σχολές. Πότε πρέπει να έχει γίνει η συζήτηση." },
  { id: "a4", t: "Τι ρωτάνε οι γονείς στην πρώτη συνάντηση", c: "Γονείς", img: "i05",
    x: "Οι πιο συχνές ερωτήσεις, και οι απαντήσεις που δίνουμε με βάση αυτά που βλέπουμε κάθε χρόνο." }
];

const BRANCH = ["Καλαμαριά", "Ωραιόκαστρο", "Online"];
const SLOTS = ["16:00", "17:00", "18:00", "19:00", "20:00"];

const seed = () => ({ v: V, bk: [
  { id: "b1", d: dayAhead(2), time: "17:00", br: "Καλαμαριά", name: "Μαρία Κ. (δείγμα)", cls: "Β' Λυκείου",
    tel: "—", note: "Διστάζει ανάμεσα σε θετική και οικονομία.", st: "new" },
  { id: "b2", d: dayAhead(3), time: "19:00", br: "Ωραιόκαστρο", name: "Οικ. Παπαδ. (δείγμα)", cls: "Γ' Λυκείου",
    tel: "—", note: "Θέλουν βοήθεια στο μηχανογραφικό.", st: "ok" },
  { id: "b3", d: dayAhead(6), time: "18:00", br: "Online", name: "Α. Σ. (δείγμα)", cls: "Φοιτητής",
    tel: "—", note: "Σκέφτεται μεταγραφή.", st: "new" }
], tests: [], arts: ARTS.map(a => ({ id: a.id, pub: 1 })) });

function dayAhead(n) { const d = new Date(); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); }
let mem = null;
const load = () => { try { const d = JSON.parse(localStorage.getItem(KEY)); if (d && d.v === V) return d; } catch (e) {} return mem || (mem = seed()); };
const save = db => { mem = db; try { localStorage.setItem(KEY, JSON.stringify(db)); return true; } catch (e) { return false; } };

const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const dt = s => s ? s.split("-").reverse().join("/") : "";
const qs = (s, r) => (r || document).querySelector(s);
const qsa = (s, r) => [...(r || document).querySelectorAll(s)];

function toast(t) {
  let e = qs(".toast");
  if (!e) { e = document.createElement("div"); e.className = "toast"; e.setAttribute("role", "status"); document.body.appendChild(e); }
  e.textContent = t; e.classList.add("on");
  clearTimeout(toast._t); toast._t = setTimeout(() => e.classList.remove("on"), 3400);
}
function dialog(html) {
  const s = document.createElement("div"); s.className = "scrim";
  s.innerHTML = `<div class="dlg" role="dialog" aria-modal="true">${html}</div>`;
  s.addEventListener("click", e => { if (e.target === s || e.target.dataset.close !== undefined) s.remove(); });
  document.addEventListener("keydown", function k(e) { if (e.key === "Escape") { s.remove(); document.removeEventListener("keydown", k); } });
  document.body.appendChild(s);
  const f = qs("button,a,input", s); if (f) f.focus();
  return s;
}

let _io = null;
function watch() {
  if (!_io) _io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); _io.unobserve(e.target); } }), { threshold: .1 });
  qsa(".rv:not(.in)").forEach(e => _io.observe(e));
}

/* ---------- chrome ---------- */
const MARK = '<span class="m"></span>';
function chrome(page) {
  const nav = [["demo.html", "Αρχική"], ["programma.html", "Το πρόγραμμα"], ["test.html", "Τεστ κλίσεων"],
    ["epaggelmata.html", "Επαγγέλματα"], ["mixanografiko.html", "Μηχανογραφικό"], ["arthra.html", "Άρθρα"]];
  const h = qs(".hdr");
  if (h) {
    h.innerHTML = `<div class="wrap"><a class="logo" href="demo.html">${MARK}Project<b>YOU</b></a>
      <button class="burg" type="button" aria-label="Μενού" aria-expanded="false"><i></i><i></i><i></i></button>
      <nav class="nav">${nav.map(([u, n]) => `<a href="${u}" ${u === page ? 'class="on" aria-current="page"' : ""}>${n}</a>`).join("")}
      <a class="btn sm" href="rantevou.html">Κλείσε ραντεβού</a></nav></div>`;
    const b = qs(".burg", h), n = qs(".nav", h);
    b.addEventListener("click", () => { const o = n.classList.toggle("open"); b.setAttribute("aria-expanded", o); });
  }
  const f = qs(".ft");
  if (f) f.innerHTML = `<div class="wrap"><div class="cols">
    <div><span class="logo">${MARK}Project<b style="color:#fff">YOU</b></span>
      <p>Σύμβουλοι Επαγγελματικού Προσανατολισμού. Career • Education • Future.<br>Μέλος του ομίλου Παλμός, Καλαμαριά &amp; Ωραιόκαστρο.</p></div>
    <div><h4>Υπηρεσίες</h4><ul><li><a href="programma.html">Ατομικό πρόγραμμα</a></li><li><a href="test.html">Τεστ κλίσεων</a></li>
      <li><a href="mixanografiko.html">Μηχανογραφικό</a></li><li><a href="rantevou.html">Ραντεβού</a></li></ul></div>
    <div><h4>Υλικό</h4><ul><li><a href="epaggelmata.html">Οδηγός επαγγελμάτων</a></li><li><a href="arthra.html">Άρθρα</a></li></ul></div>
    <div><h4>Βρείτε μας</h4><ul><li><a href="https://www.instagram.com/projectyou_bypalmos/" target="_blank" rel="noopener">Instagram</a></li>
      <li><a href="rantevou.html">Φόρμα επικοινωνίας</a></li></ul></div></div>
    <div class="bot"><span>Δείγμα ιστοσελίδας από την OpenSite · δεν είναι το επίσημο site</span>
      <span><a href="https://opensite.gr" target="_blank" rel="noopener">opensite.gr</a></span></div></div>`;
  watch();
}

/* ---------- profession cards ---------- */
const pcard = p => `<article class="pro rv">
  <div class="t">${p.tag ? `<small>${esc(p.tag)}</small>` : `<small>${esc(FIELDS[p.f])}</small>`}
    <h3>${esc(p.n)}</h3><p>${esc(p.x)}</p></div>
  <div class="bars">
    <div class="bar"><span>Ζήτηση στην αγορά<b>${p.dem}%</b></span><i><b style="width:${p.dem}%"></b></i></div>
    <div class="bar a"><span>Επίπεδο αμοιβών<b>${p.pay}%</b></span><i><b style="width:${p.pay}%"></b></i></div>
  </div>
</article>`;

/* ---------- pages ---------- */
function home() {
  qs("#hot").innerHTML = PROS.filter(p => p.hot).slice(0, 6).map(pcard).join("");
  qs("#arts").innerHTML = load().arts.filter(a => a.pub).slice(0, 3)
    .map(a => ARTS.find(x => x.id === a.id)).filter(Boolean).map(acard).join("");
  watch();
}

const acard = a => `<a class="art rv" href="arthra.html#${a.id}">
  <div class="ph"><img src="img/${a.img}.jpg" alt="" loading="lazy"></div>
  <div class="b"><small>${esc(a.c)}</small><h3>${esc(a.t)}</h3><p>${esc(a.x)}</p></div></a>`;

function professions() {
  const st = { f: "", hot: "", q: "" };
  const bar = qs("#filters");
  bar.innerHTML = `<div class="f"><label class="lb" for="f-q">Αναζήτηση</label><input id="f-q" type="search" placeholder="π.χ. δεδομένα, υγεία"></div>
    <div class="f"><label class="lb" for="f-f">Τομέας</label><select id="f-f"><option value="">Όλοι οι τομείς</option>${Object.entries(FIELDS).map(([k, n]) => `<option value="${k}">${n}</option>`).join("")}</select></div>
    <div class="f"><label class="lb" for="f-hot">Φίλτρο</label><select id="f-hot"><option value="">Όλα τα επαγγέλματα</option><option value="1">Μόνο δυναμικές εξειδικεύσεις</option></select></div>`;
  const fold = s => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const draw = () => {
    const l = PROS.filter(p => !st.f || p.f === st.f).filter(p => !st.hot || p.hot)
      .filter(p => !st.q || fold(p.n + " " + p.x + " " + p.study).includes(fold(st.q.trim())));
    qs("#cnt").textContent = l.length === 1 ? "1 επάγγελμα" : `${l.length} επαγγέλματα`;
    qs("#list").innerHTML = l.length ? l.map(full).join("")
      : '<p class="lead" style="grid-column:1/-1">Δεν βρέθηκε κάτι. Δοκιμάστε άλλη λέξη ή <a href="rantevou.html">ρωτήστε μας</a>.</p>';
    watch();
  };
  const full = p => `<article class="pro rv"><div class="t">
      <small>${esc(p.tag || FIELDS[p.f])}</small><h3>${esc(p.n)}</h3><p>${esc(p.x)}</p>
      <p style="font-size:14.5px"><b>Σπουδές:</b> ${esc(p.study)}<br><b>Από:</b> ${esc(p.base)}</p>
      <div class="chips" style="margin-bottom:16px">${p.skills.map(s => `<span class="pill">${esc(s)}</span>`).join("")}</div></div>
    <div class="bars">
      <div class="bar"><span>Ζήτηση στην αγορά<b>${p.dem}%</b></span><i><b style="width:${p.dem}%"></b></i></div>
      <div class="bar a"><span>Επίπεδο αμοιβών<b>${p.pay}%</b></span><i><b style="width:${p.pay}%"></b></i></div>
    </div></article>`;
  bar.addEventListener("input", e => { st[e.target.id.slice(2)] = e.target.value; draw(); });
  bar.addEventListener("change", e => { st[e.target.id.slice(2)] = e.target.value; draw(); });
  draw();
}

/* ---------- the test ---------- */
function test() {
  let i = 0; const score = {}; Object.keys(FIELDS).forEach(k => score[k] = 0);
  const root = qs("#quiz");
  const draw = () => {
    if (i < Q.length) {
      const q = Q[i];
      root.innerHTML = `<div class="quiz"><div class="qbar"><i style="width:${i / Q.length * 100}%"></i></div>
        <div class="qbody"><p class="num">Ερώτηση ${i + 1} από ${Q.length}</p><h3>${esc(q.q)}</h3>
        <div class="opts">${q.a.map((a, k) => `<button type="button" data-a="${k}"><b>${"ΑΒΓΔ"[k]}</b>${esc(a[0])}</button>`).join("")}</div></div>
        <div class="qfoot"><span>Δύο λεπτά, καμία εγγραφή.</span>${i ? '<button class="btn o sm" type="button" data-back>Πίσω</button>' : ""}</div></div>`;
    } else result();
  };
  const hist = [];
  root.addEventListener("click", e => {
    const b = e.target.closest("[data-a]");
    if (b) { const pick = Q[i].a[+b.dataset.a][1]; hist.push(pick);
      Object.entries(pick).forEach(([k, v]) => score[k] += v); i++; draw(); root.scrollIntoView({ block: "center" }); return; }
    if (e.target.closest("[data-back]")) { const last = hist.pop();
      if (last) Object.entries(last).forEach(([k, v]) => score[k] -= v); i--; draw(); return; }
    if (e.target.id === "tsend") {
      const nm = qs("#tn").value.trim(), em = qs("#te").value.trim();
      if (!nm || !em) { toast("Συμπληρώστε όνομα και email."); return; }
      const db = load(); const top = rank()[0];
      db.tests.unshift({ id: "t" + Date.now().toString(36), d: new Date().toISOString().slice(0, 10),
        name: nm, mail: em, top: FIELDS[top[0]], score: top[1] });
      save(db);
      dialog(`<h3>Στάλθηκε</h3><p class="lead">Ευχαριστούμε ${esc(nm)}. Η αναλυτική αναφορά θα ερχόταν στο email σας.</p>
        <p class="note">Σε δείγμα σαν αυτό δεν φεύγει email. Στο κανονικό site το αποτέλεσμα φτάνει στον μαθητή και το όνομά του μπαίνει στη <a href="admin.html">διαχείριση</a> σαν νέα επαφή.</p>
        <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:20px"><a class="btn" href="rantevou.html">Κλείσε ραντεβού</a>
        <button class="btn o" type="button" data-close>Κλείσιμο</button></div>`);
    }
  });
  const rank = () => Object.entries(score).sort((a, b) => b[1] - a[1]);
  function result() {
    const r = rank(), max = r[0][1] || 1;
    const top3 = r.slice(0, 3);
    const sug = PROS.filter(p => p.f === r[0][0] || p.f === r[1][0]).slice(0, 4);
    root.innerHTML = `<div class="quiz"><div class="qbar"><i style="width:100%"></i></div><div class="qbody">
      <p class="num">Το αποτέλεσμά σου</p><h3>Κλίνεις προς: ${esc(FIELDS[r[0][0]])}</h3>
      <p class="lead">Αυτή είναι μια πρώτη ένδειξη από έξι ερωτήσεις — όχι διάγνωση. Το ατομικό πρόγραμμα χρησιμοποιεί σταθμισμένα τεστ και δύο συναντήσεις.</p>
      <div style="margin:26px 0">${top3.map(([k, v]) => `<div class="bar" style="margin-bottom:13px">
        <span style="display:flex;justify-content:space-between;font-size:14.5px;color:#60758a;margin-bottom:5px">${esc(FIELDS[k])}<b>${Math.round(v / max * 100)}%</b></span>
        <i style="display:block;height:9px;background:#d2e4f8;border-radius:99px"><b style="display:block;height:100%;width:${Math.round(v / max * 100)}%;background:#1565c7;border-radius:99px"></b></i></div>`).join("")}</div>
      <h3 style="font-size:20px;margin-top:30px">Επαγγέλματα που ταιριάζουν σε αυτό το προφίλ</h3>
      <ul class="ticks" style="margin-bottom:26px">${sug.map(p => `<li><b>${esc(p.n)}</b> — ${esc(p.study)}</li>`).join("")}</ul>
      <div style="background:#f5f9fe;border:1px solid #dde7f1;border-radius:12px;padding:24px">
        <h3 style="font-size:19px">Στείλε μου την αναλυτική αναφορά</h3>
        <p class="mut" style="font-size:15px">Οκτώ σελίδες: τομείς, σχολές, βάσεις των τελευταίων ετών και τι κάνει κανείς μετά.</p>
        <div class="bk" style="margin-top:14px"><div><label class="lb" for="tn">Όνομα</label><input id="tn" placeholder="Το όνομά σου"></div>
        <div><label class="lb" for="te">Email</label><input id="te" type="email" placeholder="name@example.com"></div>
        <div class="w"><button class="btn" type="button" id="tsend" style="width:100%">Στείλε μου την αναφορά</button></div></div>
      </div></div>
      <div class="qfoot"><span>Το τεστ είναι δείγμα και τρέχει μόνο στον browser σου.</span>
        <a class="btn o sm" href="test.html">Ξανά από την αρχή</a></div></div>`;
  }
  draw();
}

/* ---------- booking ---------- */
function booking() {
  const root = qs("#bk");
  let br = "Καλαμαριά", day = "", time = "";
  const days = Array.from({ length: 10 }, (_, k) => { const d = new Date(); d.setDate(d.getDate() + k + 1); return d; })
    .filter(d => d.getDay() !== 0);
  day = days[0].toISOString().slice(0, 10);
  const taken = (d, t) => load().bk.some(b => b.d === d && b.time === t && b.br === br);
  const draw = () => {
    root.innerHTML = `<div class="box">
      <label class="lb">Πού</label><div class="chips" id="cbr" style="margin-bottom:22px">${BRANCH.map(b => `<button type="button" data-v="${b}" aria-pressed="${b === br}">${b}</button>`).join("")}</div>
      <label class="lb">Ημέρα</label><div class="chips" id="cday" style="margin-bottom:22px">${days.map(d => { const v = d.toISOString().slice(0, 10);
        return `<button type="button" data-v="${v}" aria-pressed="${v === day}">${d.toLocaleDateString("el-GR", { weekday: "short", day: "numeric", month: "short" })}</button>`; }).join("")}</div>
      <label class="lb">Ώρα</label><div class="slots" id="cslot" style="margin-bottom:22px">${SLOTS.map(t => `<button type="button" data-v="${t}" aria-pressed="${t === time}" ${taken(day, t) ? "disabled" : ""}>${t}</button>`).join("")}</div>
      <div class="bk">
        <div><label class="lb" for="n1">Όνομα</label><input id="n1" placeholder="Μαθητή ή γονέα"></div>
        <div><label class="lb" for="n2">Τηλέφωνο ή email</label><input id="n2" placeholder="Για να επιβεβαιώσουμε"></div>
        <div><label class="lb" for="n3">Τάξη</label><select id="n3"><option>Α' Λυκείου</option><option selected>Β' Λυκείου</option><option>Γ' Λυκείου</option><option>Απόφοιτος</option><option>Φοιτητής</option><option>Γονέας</option></select></div>
        <div><label class="lb" for="n4">Πώς μας βρήκατε</label><select id="n4"><option>Instagram</option><option>Σύσταση</option><option>Google</option><option>Φροντιστήριο Παλμός</option><option>Άλλο</option></select></div>
        <div class="w"><label class="lb" for="n5">Τι σας απασχολεί;</label><textarea id="n5" placeholder="Προαιρετικό. Λίγες λέξεις μάς βοηθούν να ετοιμαστούμε."></textarea></div>
        <div class="w"><button class="btn" id="bgo" style="width:100%" ${time ? "" : "disabled"}>Κλείσε το ραντεβού</button>
          <p class="note">Η πρώτη ενημερωτική συνάντηση γίνεται χωρίς χρέωση.</p></div>
      </div></div>`;
  };
  root.addEventListener("click", e => {
    const b = e.target.closest("[data-v]");
    if (b && !b.disabled) {
      const box = b.parentElement.id;
      if (box === "cbr") { br = b.dataset.v; time = ""; }
      if (box === "cday") { day = b.dataset.v; time = ""; }
      if (box === "cslot") time = b.dataset.v;
      draw(); return;
    }
    if (e.target.id === "bgo") {
      const nm = qs("#n1").value.trim(), tel = qs("#n2").value.trim();
      if (!nm || !tel) { toast("Συμπληρώστε όνομα και τρόπο επικοινωνίας."); return; }
      const db = load();
      db.bk.unshift({ id: "b" + Date.now().toString(36), d: day, time, br, name: nm, cls: qs("#n3").value,
        tel, note: qs("#n5").value.trim(), st: "new" });
      save(db);
      dialog(`<h3>Κλείστηκε</h3><p class="lead">${esc(nm)} — ${dt(day)}, ${time}, ${esc(br)}.</p>
        <p class="note">Σε δείγμα σαν αυτό δεν φεύγει μήνυμα. Στο κανονικό site θα είχε φύγει SMS και email επιβεβαίωσης, και η ώρα θα είχε κλείσει στο ημερολόγιό σας. Δες το στη <a href="admin.html">διαχείριση</a>.</p>
        <div style="margin-top:20px"><button class="btn" type="button" data-close>Εντάξει</button></div>`);
      time = ""; draw();
    }
  });
  draw();
}

/* ---------- articles ---------- */
function articles() {
  qs("#list").innerHTML = load().arts.filter(a => a.pub).map(a => ARTS.find(x => x.id === a.id)).filter(Boolean).map(acard).join("");
  watch();
}

/* ---------- admin ---------- */
function admin() {
  const ST = { new: ["Νέο", "a"], ok: ["Επιβεβαιωμένο", "g"], done: ["Έγινε", ""], no: ["Ακυρώθηκε", ""] };
  let view = location.hash.slice(1) || "bk";
  const main = qs("#amain");
  const draw = () => {
    const db = load();
    qsa("#aside a").forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + view));
    if (view === "bk") {
      main.innerHTML = `<h2>Ραντεβού</h2><p class="mut" style="margin-bottom:24px">Ό,τι κλείνεται από τη σελίδα, ανά παράρτημα και ώρα.</p>
        <div class="kpi"><div><b>${db.bk.length}</b><span>σύνολο</span></div>
          <div><b>${db.bk.filter(b => b.st === "new").length}</b><span>προς επιβεβαίωση</span></div>
          <div><b>${db.bk.filter(b => b.br === "Online").length}</b><span>online</span></div>
          <div><b>${db.tests.length}</b><span>τεστ με στοιχεία</span></div></div>
        <div class="box" style="padding:0;overflow:auto"><table><thead><tr><th>Ημέρα</th><th>Ώρα</th><th>Πού</th><th>Ποιος</th><th>Τάξη</th><th>Σημείωση</th><th>Κατάσταση</th></tr></thead><tbody>
        ${db.bk.map(b => `<tr><td>${dt(b.d)}</td><td><b>${b.time}</b></td><td>${esc(b.br)}</td>
          <td><b>${esc(b.name)}</b><br><small class="mut">${esc(b.tel)}</small></td><td>${esc(b.cls)}</td>
          <td><small class="mut">${esc(b.note)}</small></td>
          <td><select data-bk="${b.id}">${Object.entries(ST).map(([k, s]) => `<option value="${k}" ${b.st === k ? "selected" : ""}>${s[0]}</option>`).join("")}</select></td></tr>`).join("")}
        </tbody></table></div>`;
    } else if (view === "tests") {
      main.innerHTML = `<h2>Τεστ κλίσεων</h2><p class="mut" style="margin-bottom:24px">Κάθε μαθητής που τελείωσε το τεστ και άφησε email. Αυτές είναι επαφές που δεν υπήρχαν χθες.</p>
        ${db.tests.length ? `<div class="box" style="padding:0;overflow:auto"><table><thead><tr><th>Ημερομηνία</th><th>Όνομα</th><th>Email</th><th>Κυρίαρχος τομέας</th></tr></thead><tbody>
          ${db.tests.map(t => `<tr><td>${dt(t.d)}</td><td><b>${esc(t.name)}</b></td><td>${esc(t.mail)}</td><td><span class="pill">${esc(t.top)}</span></td></tr>`).join("")}</tbody></table></div>`
          : `<div class="box"><p class="mut" style="margin:0">Κανένα ακόμα. Κάντε το <a href="test.html">τεστ</a> και αφήστε στοιχεία για να δείτε πώς φτάνει εδώ.</p></div>`}`;
    } else if (view === "arts") {
      main.innerHTML = `<h2>Άρθρα</h2><p class="mut" style="margin-bottom:24px">Δημοσίευση και απόσυρση με έναν διακόπτη.</p>
        <div class="box" style="padding:0;overflow:auto"><table><thead><tr><th>Τίτλος</th><th>Κατηγορία</th><th>Στο site</th></tr></thead><tbody>
        ${ARTS.map(a => { const o = db.arts.find(x => x.id === a.id) || { pub: 1 };
          return `<tr><td><b>${esc(a.t)}</b></td><td><span class="pill">${esc(a.c)}</span></td>
            <td><input type="checkbox" data-art="${a.id}" ${o.pub ? "checked" : ""} aria-label="Στο site: ${esc(a.t)}"></td></tr>`; }).join("")}
        </tbody></table></div>`;
    } else {
      main.innerHTML = `<h2>Τι θα έχει το κανονικό</h2>
        <div class="box"><h3>Μέσα στην τιμή</h3><ul class="ticks">
          <li>Σταθμισμένο τεστ με πλήρη αναφορά σε PDF, αυτόματα στο email του μαθητή</li>
          <li>Ημερολόγιο που κλειδώνει την ώρα και στα δύο παραρτήματα</li>
          <li>SMS και email υπενθύμισης την προηγούμενη μέρα</li>
          <li>Βάση σχολών και βάσεων εισαγωγής, με ενημέρωση κάθε χρόνο</li>
          <li>Προσωπικός λογαριασμός για κάθε μαθητή, να βλέπει τα αποτελέσματά του</li>
          <li>Newsletter προς γονείς, με τα άρθρα και τις προθεσμίες</li>
          <li>Σελίδες βελτιστοποιημένες για Google: «επαγγελματικός προσανατολισμός Καλαμαριά» και κάθε επάγγελμα χωριστά</li></ul></div>
        <div class="box"><h3>Το δείγμα</h3><p class="mut">Όσα βλέπετε εδώ ζουν μόνο σε αυτόν τον browser.</p>
          <button class="btn o sm" type="button" id="areset">Επαναφορά δείγματος</button></div>`;
      qs("#areset").addEventListener("click", () => { localStorage.removeItem(KEY); mem = null; draw(); toast("Επανήλθε"); });
    }
  };
  main.addEventListener("change", e => {
    const db = load();
    if (e.target.dataset.bk) { const b = db.bk.find(x => x.id === e.target.dataset.bk); if (b) b.st = e.target.value; save(db); toast("Αποθηκεύτηκε"); }
    if (e.target.dataset.art) { const a = db.arts.find(x => x.id === e.target.dataset.art); if (a) a.pub = e.target.checked ? 1 : 0; save(db); toast(e.target.checked ? "Δημοσιεύτηκε" : "Αποσύρθηκε"); }
  });
  addEventListener("hashchange", () => { view = location.hash.slice(1) || "bk"; draw(); });
  draw();
}

window.PY = { watch, chrome, home, professions, test, booking, articles, admin, PROS, ARTS, FIELDS };
})();
