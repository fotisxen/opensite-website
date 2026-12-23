/* Mr. Chalkidiki — demo data + behaviour. Everything lives in this browser (localStorage "mc-db"). */
(() => {
"use strict";
const KEY = "mc-db", V = 4;
const WA = "306978304657"; // their own public WhatsApp, from linktr.ee/Mrchalkidiki

const VILLAS = [
  { id: "helios", n: "Villa Helios", area: "Κασσάνδρα", sub: "Καλλιθέα", img: "i05", gal: ["i05","i03","i07","i11","i10"],
    g: 10, bd: 5, ba: 4, price: 680, direct: 10, feat: 1, tags: ["pool","sea","beach"],
    x: "Μοντέρνα βίλα σε πλαγιά πάνω από τον κόλπο, με αυλή που κατεβαίνει σε τρία επίπεδα ως την πισίνα. Το ηλιοβασίλεμα το βλέπεις από κάθε δωμάτιο.",
    has: ["Ιδιωτική πισίνα 12 μ.","Θέα θάλασσα από όλα τα υπνοδωμάτια","5' με τα πόδια στην παραλία","Εξωτερική κουζίνα και ψησταριά","Κλιματισμός σε όλους τους χώρους","Parking για 3 αυτοκίνητα","Wi-Fi 200 Mbps","Καθημερινή καθαριότητα"] },
  { id: "thalassa", n: "Villa Thalassa", area: "Σιθωνία", sub: "Βουρβουρού", img: "i03", gal: ["i03","i07","i11","i10","i04"],
    g: 13, bd: 6, ba: 5, price: 790, direct: 0, feat: 1, tags: ["pool","sea","beach"],
    x: "Η μεγάλη της παρέας. Έξι υπνοδωμάτια, τραπέζι για δεκατρείς κάτω από την πέργκολα και δικό της μονοπάτι για τη θάλασσα.",
    has: ["Πισίνα υπερχείλισης","Ιδιωτική πρόσβαση στην παραλία","Τραπεζαρία 13 ατόμων","Δεύτερο σαλόνι στον κάτω όροφο","Παιχνίδια και ξαπλώστρες","Parking για 4 αυτοκίνητα","Wi-Fi 200 Mbps","Δυνατότητα private chef"] },
  { id: "anemos", n: "Villa Anemos", area: "Κασσάνδρα", sub: "Σάνη", img: "i07", gal: ["i07","i05","i10","i11","i03"],
    g: 8, bd: 4, ba: 3, price: 540, direct: 0, feat: 0, tags: ["pool","sea"],
    x: "Ξύλο, γυαλί και πολύ φως. Μέσα στα πεύκα, δέκα λεπτά από τη μαρίνα.",
    has: ["Θερμαινόμενη πισίνα","Σκεπαστή βεράντα με θέα","Δύο master υπνοδωμάτια","Κήπος 600 τ.μ.","Κλιματισμός","Parking","Wi-Fi 200 Mbps"] },
  { id: "oliva", n: "Villa Oliva", area: "Σιθωνία", sub: "Νικήτη", img: "i10", gal: ["i10","i11","i07","i03"],
    g: 6, bd: 3, ba: 2, price: 380, direct: 0, feat: 0, tags: ["pool","sea"],
    x: "Πέτρα και ελιές, σε ήσυχο σημείο πάνω από το χωριό. Για όσους θέλουν τη θάλασσα χωρίς τη φασαρία.",
    has: ["Πισίνα","Θέα στον Τορωναίο","Παραδοσιακή αυλή με ελιές","10' με το αυτοκίνητο στη Νικήτη","Κλιματισμός","Wi-Fi"] },
  { id: "aurora", n: "Villa Aurora", area: "Σιθωνία", sub: "Βουρβουρού", img: "i11", gal: ["i11","i10","i05","i03"],
    g: 10, bd: 5, ba: 4, price: 720, direct: 0, feat: 0, tags: ["pool","sea","beach"],
    x: "Πρώτη σειρά στο νερό. Το σκάφος δένει μπροστά και η μέρα ξεκινάει χωρίς αυτοκίνητο.",
    has: ["Πισίνα δίπλα στο κύμα","Ιδιωτικός μόλος","Πέντε υπνοδωμάτια με μπάνιο","Εξωτερικό ντους","Καγιάκ και SUP","Parking","Wi-Fi 200 Mbps"] },
  { id: "petra", n: "Villa Petra", area: "Κασσάνδρα", sub: "Άφυτος", img: "i04", gal: ["i04","i05","i03","i11"],
    g: 8, bd: 4, ba: 3, price: 460, direct: 0, feat: 0, tags: ["pool"],
    x: "Στα σοκάκια της Αφύτου, πέτρινη και δροσερή, με αυλή που δεν ακούγεται τίποτα.",
    has: ["Πισίνα στην εσωτερική αυλή","Δύο λεπτά από την πλατεία","Πέτρινο κτίσμα","Σκιερή πέργκολα","Κλιματισμός","Wi-Fi"] }
];

const YACHTS = [
  { id: "azure", n: "Azure 62", type: "Motor yacht", img: "i02", gal: ["i02","i00","i11","i10"],
    g: 12, len: 19, cab: 3, half: 2400, full: 3600, feat: 1,
    x: "Το μεγάλο σκάφος της ημέρας. Πλήρωμα δύο ατόμων, σκιερό flybridge και πλατφόρμα κολύμβησης στην πρύμνη.",
    has: ["Καπετάνιος και ναύτης","3 καμπίνες, 2 μπάνια","Flybridge με σκιά","Πλατφόρμα κολύμβησης","Ηχητικό και ψυγείο","Πετσέτες και εξοπλισμός κολύμβησης","Καύσιμα κατόπιν κατανάλωσης"] },
  { id: "meltemi", n: "Meltemi 45", type: "Catamaran", img: "i00", gal: ["i00","i02","i10","i11"],
    g: 10, len: 14, cab: 4, half: 1300, full: 1900, feat: 1,
    x: "Σταθερό, φαρδύ και ήσυχο. Το αγαπημένο για οικογένειες και για όσους θέλουν να φάνε πάνω στο νερό.",
    has: ["Καπετάνιος","4 καμπίνες","Μεγάλο δίχτυ στην πλώρη","Σκιερό cockpit","Εξοπλισμός snorkeling","Ηχητικό"] },
  { id: "nisos", n: "Nisos 34", type: "Speedboat", img: "i10", gal: ["i10","i00","i02"],
    g: 8, len: 10, cab: 1, half: 700, full: 1100, feat: 0,
    x: "Γρήγορο και ευέλικτο, για τις σπηλιές και τα κρυφά ορμίσκια που δεν φτάνει το μεγάλο.",
    has: ["Καπετάνιος","Τέντα σκίασης","Ψυγείο","Σκάλα κολύμβησης","Ιδανικό για ημίωρες στάσεις"] },
  { id: "aegeo", n: "Aegeo 72", type: "Gulet", img: "i11", gal: ["i11","i02","i00","i10"],
    g: 20, len: 22, cab: 6, half: 2900, full: 4200, feat: 0,
    x: "Ξύλινο παραδοσιακό, για γάμους, γενέθλια και πολυήμερα. Μαγειρεύει το πλήρωμα.",
    has: ["Πλήρωμα 3 ατόμων","6 καμπίνες","Τραπέζι 20 ατόμων","Γεύματα από το πλήρωμα","Πολυήμερα δρομολόγια","Ηχητικό"] }
];

const XP = [
  { id: "tables", t: "Τραπέζι εκεί που δεν βρίσκεις", img: "i04", sub: "Beach clubs & εστιατόρια",
    x: "Αύγουστο, στις 9 το βράδυ, στο σωστό τραπέζι. Έχουμε τους ανθρώπους σε Κασσάνδρα και Σιθωνία και δεν μπαίνετε σε λίστα αναμονής.",
    li: ["Beach club με ξαπλώστρες πρώτη σειρά","Τραπέζι σε εστιατόριο με θέα","Κράτηση αυθημερόν όπου γίνεται","Ιδιωτικό δείπνο στη βίλα"] },
  { id: "transfers", t: "Μεταφορές", img: "i00", sub: "Αεροδρόμιο & εσωτερικά",
    x: "Σας περιμένουμε στην έξοδο με το όνομά σας. Μαύρα οχήματα, οδηγοί που ξέρουν τη Χαλκιδική, παιδικά καθίσματα αν χρειάζονται.",
    li: ["Αεροδρόμιο Θεσσαλονίκης προς κάθε χερσόνησο","Mercedes V-Class έως 7 άτομα","Μεταφορά στη μαρίνα και πίσω","Οδηγός στη διάθεσή σας με την ημέρα"] },
  { id: "chef", t: "Private chef & catering", img: "i07", sub: "Στη βίλα ή στο σκάφος",
    x: "Ο σεφ έρχεται, μαγειρεύει, σερβίρει και φεύγει αφήνοντας την κουζίνα καθαρή. Μενού που το συμφωνείτε από πριν.",
    li: ["Δείπνο στη βίλα","Πρωινό κάθε μέρα","Μενού για παιδιά και ειδικές διατροφές","Μπάρμαν για γιορτή"] },
  { id: "water", t: "Θαλάσσια σπορ & εκδρομές", img: "i02", sub: "Jet ski, καταδύσεις, Άθως",
    x: "Από jet ski μισής ώρας μέχρι ημερήσια κρουαζιέρα στα μοναστήρια του Αγίου Όρους, με όλα κλεισμένα από εμάς.",
    li: ["Jet ski και θαλάσσιο σκι","Καταδύσεις με εκπαιδευτή","Κρουαζιέρα στον Άθω","Φωτογράφος για τη μέρα σας"] }
];

const AREAS = ["Κασσάνδρα", "Σιθωνία"];
const TAGN = { pool: "Πισίνα", sea: "Θέα θάλασσα", beach: "Κοντά στην παραλία" };

/* ---------- storage ---------- */
const seed = () => ({ v: V, reqs: [
  { id: "r1", d: dayAgo(1), kind: "villa", name: "A. Weber (δείγμα)", from: "2027-07-11", to: "2027-07-18",
    g: 8, budget: "4.000 - 6.000 €", area: "Κασσάνδρα", msg: "Δύο οικογένειες με μικρά παιδιά. Θέλουμε πισίνα με ρηχό σημείο.", status: "new" },
  { id: "r2", d: dayAgo(2), kind: "yacht", name: "G. Mitsos (δείγμα)", from: "2027-08-02", to: "2027-08-02",
    g: 12, budget: "3.000 - 4.000 €", area: "Σιθωνία", msg: "Γενέθλια. Ολοήμερο, με στάση για φαγητό.", status: "sent" },
  { id: "r3", d: dayAgo(5), kind: "villa", name: "L. Rossi (δείγμα)", from: "2027-06-20", to: "2027-06-27",
    g: 13, budget: "5.000 - 8.000 €", area: "Σιθωνία", msg: "", status: "won" }
], villas: VILLAS.map(v => ({ id: v.id, price: v.price, live: 1 })), seen: {} });

function dayAgo(n) { const d = new Date(); d.setDate(d.getDate() - n); return d.toISOString().slice(0, 10); }
let mem = null;
function load() {
  try { const d = JSON.parse(localStorage.getItem(KEY)); if (d && d.v === V) return d; } catch (e) {}
  return mem || (mem = seed());
}
function save(db) { mem = db; try { localStorage.setItem(KEY, JSON.stringify(db)); return true; } catch (e) { return false; } }

/* ---------- helpers ---------- */
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const eur = n => Number(n).toLocaleString("el-GR") + " €";
const dt = s => s ? s.split("-").reverse().join("/") : "";
const qs = (s, r) => (r || document).querySelector(s);
const qsa = (s, r) => [...(r || document).querySelectorAll(s)];
const price = id => { const o = load().villas.find(x => x.id === id); return o ? o.price : (VILLAS.find(v => v.id === id) || {}).price; };
const livev = () => load().villas.filter(x => x.live).map(x => x.id);
const nights = (a, b) => a && b ? Math.max(0, Math.round((new Date(b) - new Date(a)) / 864e5)) : 0;
const wa = text => `https://wa.me/${WA}?text=${encodeURIComponent(text)}`;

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
  if (!_io) _io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); _io.unobserve(e.target); } }), { threshold: .12 });
  qsa(".rv:not(.in)").forEach(e => _io.observe(e));
}

/* ---------- chrome: header, nav, reveal ---------- */
function chrome(page) {
  const rb = qs(".ribbon");
  const setrb = () => document.documentElement.style.setProperty("--rb", (rb ? rb.offsetHeight : 0) + "px");
  if (rb) { setrb(); addEventListener("resize", setrb); }
  const nav = [["demo.html", "Αρχική"], ["villas.html", "Βίλες"], ["yachts.html", "Σκάφη"],
    ["experiences.html", "Εμπειρίες"], ["plan.html", "Σχεδίασε το ταξίδι"]];
  const h = qs(".hdr");
  if (h) {
    h.innerHTML = `<div class="wrap"><a class="logo" href="demo.html">Mr.<em>Chalkidiki</em></a>
      <button class="burg" type="button" aria-label="Μενού" aria-expanded="false"><i></i><i></i><i></i></button>
      <nav class="nav">${nav.map(([u, n]) => `<a href="${u}" ${u === page ? 'class="on" aria-current="page"' : ""}>${n}</a>`).join("")}
      <a class="btn sm" href="${wa("Hello Mr. Chalkidiki, I would like to plan a trip.")}" target="_blank" rel="noopener">WhatsApp</a></nav></div>`;
    const b = qs(".burg", h), n = qs(".nav", h);
    b.addEventListener("click", () => { const o = n.classList.toggle("open"); b.setAttribute("aria-expanded", o); });
    if (!document.body.classList.contains("dark")) {
      const sc = () => h.classList.toggle("on", scrollY > 60);
      addEventListener("scroll", sc, { passive: true }); sc();
    }
  }
  const f = qs(".ft");
  if (f) f.innerHTML = `<div class="wrap"><div class="cols">
    <div><span class="logo">Mr.<em>Chalkidiki</em></span>
      <p>Ο άνθρωπός σας στη Χαλκιδική. Βίλες, σκάφη, τραπέζια και μεταφορές, με μία επαφή.</p></div>
    <div><h4>Υπηρεσίες</h4><ul><li><a href="villas.html">Βίλες</a></li><li><a href="yachts.html">Σκάφη</a></li>
      <li><a href="experiences.html">Εμπειρίες</a></li><li><a href="plan.html">Σχεδίασε το ταξίδι</a></li></ul></div>
    <div><h4>Περιοχές</h4><ul><li><a href="villas.html?area=%CE%9A%CE%B1%CF%83%CF%83%CE%AC%CE%BD%CE%B4%CF%81%CE%B1">Κασσάνδρα</a></li>
      <li><a href="villas.html?area=%CE%A3%CE%B9%CE%B8%CF%89%CE%BD%CE%AF%CE%B1">Σιθωνία</a></li></ul></div>
    <div><h4>Επικοινωνία</h4><ul>
      <li><a href="${wa("Hello Mr. Chalkidiki,")}" target="_blank" rel="noopener">WhatsApp</a></li>
      <li><a href="https://www.instagram.com/mr.chalkidiki/" target="_blank" rel="noopener">Instagram</a></li>
      <li><a href="https://www.tiktok.com/@mr.chalkidiki" target="_blank" rel="noopener">TikTok</a></li>
      <li><a href="https://www.youtube.com/@MrChalkidiki" target="_blank" rel="noopener">YouTube</a></li></ul></div></div>
    <div class="bot"><span>Δείγμα ιστοσελίδας από την OpenSite · δεν είναι το επίσημο site</span>
      <span><a href="https://opensite.gr" target="_blank" rel="noopener">opensite.gr</a></span></div></div>`;

  watch();
}

/* ---------- cards ---------- */
const vcard = v => `<a class="card rv" href="villa.html?id=${v.id}">
  <div class="ph"><img src="img/${v.img}.jpg" alt="${esc(v.n)}" loading="lazy">
  ${v.direct ? `<span class="bdg gold">Κράτηση απευθείας −${v.direct}%</span>` : v.feat ? '<span class="bdg">Επιλογή μας</span>' : ""}</div>
  <div class="b"><small>${esc(v.area)} · ${esc(v.sub)}</small><h3>${esc(v.n)}</h3>
  <div class="meta"><span>${v.g} άτομα</span><span>${v.bd} υπνοδωμάτια</span><span>${v.ba} μπάνια</span></div>
  <div class="pr"><div><b>${eur(price(v.id))}</b> <i>/ βράδυ</i></div><em>Δες τη</em></div></div></a>`;

const ycard = y => `<a class="card rv" href="yacht.html?id=${y.id}">
  <div class="ph"><img src="img/${y.img}.jpg" alt="${esc(y.n)}" loading="lazy">
  ${y.feat ? '<span class="bdg">Επιλογή μας</span>' : ""}</div>
  <div class="b"><small>${esc(y.type)}</small><h3>${esc(y.n)}</h3>
  <div class="meta"><span>${y.g} άτομα</span><span>${y.len} μ.</span><span>${y.cab} καμπίνες</span></div>
  <div class="pr"><div><b>${eur(y.full)}</b> <i>/ ολοήμερο</i></div><em>Δες το</em></div></div></a>`;

/* ---------- pages ---------- */
function home() {
  const vs = VILLAS.filter(v => livev().includes(v.id)).slice(0, 3);
  qs("#fvillas").innerHTML = vs.map(vcard).join("");
  qs("#fyachts").innerHTML = YACHTS.filter(y => y.feat).map(ycard).join("");
  watch();
}

function villas() {
  const p = new URLSearchParams(location.search);
  const st = { area: p.get("area") || "", g: "", bd: "", max: "", tag: "", sort: "feat" };
  const bar = qs("#filters");
  bar.innerHTML = `
    <div class="f"><label for="f-area">Περιοχή</label><select id="f-area"><option value="">Όλη η Χαλκιδική</option>${AREAS.map(a => `<option ${a === st.area ? "selected" : ""}>${a}</option>`).join("")}</select></div>
    <div class="f"><label for="f-g">Άτομα</label><select id="f-g"><option value="">Οποιαδήποτε</option>${[4, 6, 8, 10, 13].map(n => `<option value="${n}">${n}+ άτομα</option>`).join("")}</select></div>
    <div class="f"><label for="f-bd">Υπνοδωμάτια</label><select id="f-bd"><option value="">Οποιαδήποτε</option>${[3, 4, 5, 6].map(n => `<option value="${n}">${n}+</option>`).join("")}</select></div>
    <div class="f"><label for="f-max">Μέγιστη τιμή</label><select id="f-max"><option value="">Χωρίς όριο</option>${[400, 500, 600, 800].map(n => `<option value="${n}">έως ${n} €</option>`).join("")}</select></div>
    <div class="f"><label for="f-tag">Παροχή</label><select id="f-tag"><option value="">Όλες</option>${Object.entries(TAGN).map(([k, n]) => `<option value="${k}">${n}</option>`).join("")}</select></div>
    <div class="f"><label for="f-sort">Σειρά</label><select id="f-sort"><option value="feat">Προτεινόμενες</option><option value="lo">Τιμή: χαμηλή πρώτα</option><option value="hi">Τιμή: υψηλή πρώτα</option><option value="g">Χωρητικότητα</option></select></div>`;
  const draw = () => {
    let l = VILLAS.filter(v => livev().includes(v.id))
      .filter(v => !st.area || v.area === st.area)
      .filter(v => !st.g || v.g >= +st.g)
      .filter(v => !st.bd || v.bd >= +st.bd)
      .filter(v => !st.max || price(v.id) <= +st.max)
      .filter(v => !st.tag || v.tags.includes(st.tag));
    if (st.sort === "lo") l.sort((a, b) => price(a.id) - price(b.id));
    else if (st.sort === "hi") l.sort((a, b) => price(b.id) - price(a.id));
    else if (st.sort === "g") l.sort((a, b) => b.g - a.g);
    else l.sort((a, b) => b.feat - a.feat || b.direct - a.direct);
    qs("#cnt").textContent = l.length === 1 ? "1 βίλα" : `${l.length} βίλες`;
    qs("#list").innerHTML = l.length ? l.map(vcard).join("")
      : `<p class="lead" style="grid-column:1/-1">Δεν υπάρχει βίλα με αυτά τα κριτήρια. <a href="plan.html">Πείτε μας τι ψάχνετε</a> και τη βρίσκουμε εμείς.</p>`;
    watch();
  };
  bar.addEventListener("change", e => { st[e.target.id.slice(2)] = e.target.value; draw(); });
  draw();
}

function villa() {
  const id = new URLSearchParams(location.search).get("id") || "helios";
  const v = VILLAS.find(x => x.id === id) || VILLAS[0];
  document.title = `${v.n} · Mr. Chalkidiki`;
  qs("#ph-img").src = `img/${v.img}.jpg`;
  qs("#ph-t").textContent = v.n;
  qs("#ph-s").textContent = `${v.area} · ${v.sub}`;
  qs("#about").innerHTML = `<p class="lead">${esc(v.x)}</p>
    <div class="facts"><div><b>${v.g}</b><span>άτομα</span></div><div><b>${v.bd}</b><span>υπνοδωμάτια</span></div>
    <div><b>${v.ba}</b><span>μπάνια</span></div><div><b>${v.tags.includes("beach") ? "5'" : "10'"}</b><span>ως την παραλία</span></div></div>
    <h3 style="margin-top:34px">Τι περιλαμβάνει</h3><ul class="ticks">${v.has.map(h => `<li>${esc(h)}</li>`).join("")}</ul>`;
  qs("#gal").innerHTML = v.gal.map((g, i) => `<figure class="${i === 0 ? "big" : ""}" style="margin:0"><img src="img/${g}.jpg" alt="${esc(v.n)}" loading="lazy"></figure>`).join("");

  const pr = price(v.id), box = qs("#book");
  const today = new Date(), p1 = new Date(today.getTime() + 864e5 * 160), p2 = new Date(p1.getTime() + 864e5 * 7);
  const iso = d => d.toISOString().slice(0, 10);
  box.innerHTML = `<div class="pr">${eur(pr)} <small>/ βράδυ</small></div>
    ${v.direct ? `<div class="save">Κράτηση απευθείας μαζί μας: <b>−${v.direct}%</b> σε σχέση με τις πλατφόρμες.</div>` : ""}
    <div class="fg" style="grid-template-columns:1fr 1fr;gap:12px;margin-top:16px">
      <div><label for="b1">Άφιξη</label><input id="b1" type="date" value="${iso(p1)}"></div>
      <div><label for="b2">Αναχώρηση</label><input id="b2" type="date" value="${iso(p2)}"></div>
      <div class="w"><label for="b3">Άτομα</label><select id="b3">${Array.from({ length: v.g }, (_, i) => i + 1).map(n => `<option ${n === Math.min(v.g, 6) ? "selected" : ""}>${n}</option>`).join("")}</select></div>
    </div>
    <div class="rows" id="rows"></div>
    <button class="btn" style="width:100%" id="bgo">Ζήτησε διαθεσιμότητα</button>
    <p class="note">Δεν χρεώνεστε τώρα. Απαντάμε συνήθως μέσα στην ημέρα.</p>`;
  const calc = () => {
    const n = nights(qs("#b1").value, qs("#b2").value), sub = n * pr, disc = Math.round(sub * v.direct / 100);
    qs("#rows").innerHTML = n ? `<div><span>${eur(pr)} × ${n} ${n === 1 ? "βράδυ" : "βράδια"}</span><b>${eur(sub)}</b></div>
      ${disc ? `<div><span>Έκπτωση απευθείας κράτησης</span><b style="color:#2c6b3f">−${eur(disc)}</b></div>` : ""}
      <div><span>Καθαρισμός και σεντόνια</span><b>Περιλαμβάνονται</b></div>
      <div style="font-size:17px"><span><b>Σύνολο</b></span><b>${eur(sub - disc)}</b></div>`
      : '<div><span>Διάλεξε ημερομηνίες</span><b></b></div>';
    qs("#bgo").disabled = !n;
  };
  ["b1", "b2", "b3"].forEach(i => qs("#" + i).addEventListener("change", calc));
  calc();
  qs("#bgo").addEventListener("click", () => {
    const a = qs("#b1").value, b = qs("#b2").value, g = qs("#b3").value, n = nights(a, b);
    const total = n * pr - Math.round(n * pr * v.direct / 100);
    const db = load();
    db.reqs.unshift({ id: "r" + Date.now().toString(36), d: new Date().toISOString().slice(0, 10), kind: "villa",
      name: v.n + " — από τη σελίδα", from: a, to: b, g: +g, budget: eur(total), area: v.area, msg: "", status: "new" });
    save(db);
    dialog(`<h3>Το αίτημα καταχωρήθηκε</h3>
      <p class="lead">${esc(v.n)}, ${dt(a)} – ${dt(b)}, ${g} άτομα. Εκτίμηση ${eur(total)} για ${n} ${n === 1 ? "βράδυ" : "βράδια"}.</p>
      <p class="note">Σε δείγμα σαν αυτό δεν φεύγει τίποτα. Στο κανονικό site το αίτημα φτάνει στο email σας και εμφανίζεται στη διαχείριση — δες το στο <a href="admin.html">admin</a>.</p>
      <div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:22px">
        <a class="btn" href="${wa(`Hello, I would like to book ${v.n} from ${dt(a)} to ${dt(b)} for ${g} guests.`)}" target="_blank" rel="noopener">Στείλε και στο WhatsApp</a>
        <button class="btn d" type="button" data-close>Κλείσιμο</button></div>`);
  });

  qs("#more").innerHTML = VILLAS.filter(x => x.id !== v.id && livev().includes(x.id)).slice(0, 3).map(vcard).join("");
  watch();
}

function yachts() {
  qs("#list").innerHTML = YACHTS.map(ycard).join("");
  watch();
}

function yacht() {
  const id = new URLSearchParams(location.search).get("id") || "azure";
  const y = YACHTS.find(x => x.id === id) || YACHTS[0];
  document.title = `${y.n} · Mr. Chalkidiki`;
  qs("#ph-img").src = `img/${y.img}.jpg`;
  qs("#ph-t").textContent = y.n;
  qs("#ph-s").textContent = `${y.type} · έως ${y.g} άτομα`;
  qs("#about").innerHTML = `<p class="lead">${esc(y.x)}</p>
    <div class="facts"><div><b>${y.g}</b><span>άτομα</span></div><div><b>${y.len}</b><span>μέτρα</span></div>
    <div><b>${y.cab}</b><span>καμπίνες</span></div><div><b>8ω</b><span>ολοήμερο</span></div></div>
    <h3 style="margin-top:34px">Τι περιλαμβάνει</h3><ul class="ticks">${y.has.map(h => `<li>${esc(h)}</li>`).join("")}</ul>`;
  qs("#gal").innerHTML = y.gal.map((g, i) => `<figure class="${i === 0 ? "big" : ""}" style="margin:0"><img src="img/${g}.jpg" alt="${esc(y.n)}" loading="lazy"></figure>`).join("");
  const box = qs("#book");
  box.innerHTML = `<div class="pr" id="ypr">${eur(y.full)} <small>/ ολοήμερο</small></div>
    <div style="margin-top:16px"><label style="font-size:11px;letter-spacing:.15em;text-transform:uppercase;color:#6d7c88;display:block;margin-bottom:6px">Διάρκεια</label>
    <div class="chips" id="ydur"><button type="button" data-v="half">Μισή μέρα, 4 ώρες</button><button type="button" data-v="full" aria-pressed="true">Ολοήμερο, 8 ώρες</button></div></div>
    <div class="fg" style="grid-template-columns:1fr 1fr;gap:12px;margin-top:18px">
      <div class="w"><label for="yd">Ημερομηνία</label><input id="yd" type="date"></div>
      <div class="w"><label for="yg">Άτομα</label><select id="yg">${Array.from({ length: y.g }, (_, i) => i + 1).map(n => `<option ${n === Math.min(y.g, 8) ? "selected" : ""}>${n}</option>`).join("")}</select></div>
    </div>
    <div class="rows" id="rows"></div>
    <button class="btn" style="width:100%" id="ygo">Ζήτησε διαθεσιμότητα</button>
    <p class="note">Τα καύσιμα υπολογίζονται στο τέλος, με βάση τη διαδρομή.</p>`;
  const d = new Date(Date.now() + 864e5 * 170); qs("#yd").value = d.toISOString().slice(0, 10);
  let dur = "full";
  const calc = () => {
    const p = dur === "full" ? y.full : y.half, g = +qs("#yg").value;
    qs("#ypr").innerHTML = `${eur(p)} <small>/ ${dur === "full" ? "ολοήμερο" : "μισή μέρα"}</small>`;
    qs("#rows").innerHTML = `<div><span>Ναύλωση</span><b>${eur(p)}</b></div>
      <div><span>Πλήρωμα και ασφάλεια</span><b>Περιλαμβάνονται</b></div>
      <div><span>Ανά άτομο, ${g} άτομα</span><b>${eur(Math.round(p / g))}</b></div>`;
  };
  qs("#ydur").addEventListener("click", e => { const b = e.target.closest("button[data-v]"); if (!b) return;
    dur = b.dataset.v; qsa("#ydur button").forEach(x => x.setAttribute("aria-pressed", x === b)); calc(); });
  qs("#yg").addEventListener("change", calc);
  calc();
  qs("#ygo").addEventListener("click", () => {
    const date = qs("#yd").value, g = qs("#yg").value, p = dur === "full" ? y.full : y.half;
    const db = load();
    db.reqs.unshift({ id: "r" + Date.now().toString(36), d: new Date().toISOString().slice(0, 10), kind: "yacht",
      name: y.n + " — από τη σελίδα", from: date, to: date, g: +g, budget: eur(p), area: "—", msg: dur === "full" ? "Ολοήμερο" : "Μισή μέρα", status: "new" });
    save(db);
    dialog(`<h3>Το αίτημα καταχωρήθηκε</h3>
      <p class="lead">${esc(y.n)}, ${dt(date)}, ${g} άτομα, ${dur === "full" ? "ολοήμερο" : "μισή μέρα"}. Εκτίμηση ${eur(p)}.</p>
      <p class="note">Σε δείγμα σαν αυτό δεν φεύγει τίποτα. Δες το αίτημα στη <a href="admin.html">διαχείριση</a>.</p>
      <div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:22px">
        <a class="btn" href="${wa(`Hello, I would like to book ${y.n} on ${dt(date)} for ${g} guests.`)}" target="_blank" rel="noopener">Στείλε και στο WhatsApp</a>
        <button class="btn d" type="button" data-close>Κλείσιμο</button></div>`);
  });
  qs("#more").innerHTML = YACHTS.filter(x => x.id !== y.id).slice(0, 3).map(ycard).join("");
  watch();
}

function experiences() {
  qs("#list").innerHTML = XP.map((x, i) => `<section class="sec tight rv"><div class="wrap"><div class="split ${i % 2 ? "rev" : ""}">
    <div><p class="eyebrow">${esc(x.sub)}</p><h2>${esc(x.t)}</h2><p class="lead">${esc(x.x)}</p>
      <ul class="ticks" style="columns:1;margin-top:18px">${x.li.map(l => `<li>${esc(l)}</li>`).join("")}</ul>
      <p style="margin-top:26px"><a class="btn d" href="plan.html">Ζήτησέ το</a></p></div>
    <div class="im"><img src="img/${x.img}.jpg" alt="${esc(x.t)}" loading="lazy"></div></div></div></section>`).join("");
  watch();
}

/* ---------- planner: the WhatsApp questionnaire, as a form ---------- */
function planner() {
  const S = { what: ["villa"], from: "", to: "", g: 6, area: "", bd: "", must: [], budget: "", name: "", email: "", msg: "" };
  const d1 = new Date(Date.now() + 864e5 * 160), d2 = new Date(d1.getTime() + 864e5 * 7);
  S.from = d1.toISOString().slice(0, 10); S.to = d2.toISOString().slice(0, 10);
  let step = 0;
  const STEPS = ["Τι θέλετε", "Πότε και πόσοι", "Τα στοιχεία σας"];
  const WHAT = [["villa", "Κατάλυμα"], ["yacht", "Σκάφος"], ["table", "Τραπέζια"], ["transfer", "Μεταφορές"], ["chef", "Private chef"], ["other", "Κάτι άλλο"]];
  const MUST = [["pool", "Πισίνα"], ["sea", "Θέα θάλασσα"], ["beach", "Δίπλα στην παραλία"], ["kids", "Κατάλληλο για παιδιά"], ["pets", "Δέχεται κατοικίδια"], ["quiet", "Ήσυχο σημείο"]];
  const BUD = ["έως 2.000 €", "2.000 – 4.000 €", "4.000 – 7.000 €", "7.000 – 12.000 €", "πάνω από 12.000 €"];
  const root = qs("#planner");

  const chips = (id, list, sel, multi) => `<div class="chips" data-chips="${id}" data-multi="${multi ? 1 : 0}">${list.map(([k, n]) => {
    const on = multi ? sel.includes(k) : sel === k;
    return `<button type="button" data-v="${k}" aria-pressed="${on}">${n}</button>`; }).join("")}</div>`;

  function body() {
    if (step === 0) return `<div class="fg">
      <div class="w"><label>Τι θα θέλατε να κανονίσουμε; <span class="mut">(όσα θέλετε)</span></label>${chips("what", WHAT, S.what, 1)}</div>
      <div class="w"><label>Σε ποια πλευρά;</label>${chips("area", [["", "Δεν έχει σημασία"], ...AREAS.map(a => [a, a])], S.area, 0)}</div>
      <div class="w"><label>Τι μετράει περισσότερο;</label>${chips("must", MUST, S.must, 1)}</div></div>`;
    if (step === 1) return `<div class="fg">
      <div><label for="p1">Άφιξη</label><input id="p1" type="date" value="${S.from}"></div>
      <div><label for="p2">Αναχώρηση</label><input id="p2" type="date" value="${S.to}"></div>
      <div><label for="p3">Άτομα</label><input id="p3" type="number" min="1" max="30" value="${S.g}"></div>
      <div><label for="p4">Υπνοδωμάτια τουλάχιστον</label><select id="p4"><option value="">Δεν ξέρω ακόμα</option>${[2, 3, 4, 5, 6].map(n => `<option ${String(n) === S.bd ? "selected" : ""}>${n}</option>`).join("")}</select></div>
      <div class="w"><label>Προϋπολογισμός συνολικά</label>${chips("budget", BUD.map(b => [b, b]), S.budget, 0)}</div></div>`;
    return `<div class="fg">
      <div><label for="p5">Όνομα</label><input id="p5" value="${esc(S.name)}" placeholder="Πώς σας λένε"></div>
      <div><label for="p6">Email ή τηλέφωνο</label><input id="p6" value="${esc(S.email)}" placeholder="Για να σας απαντήσουμε"></div>
      <div class="w"><label for="p7">Κάτι άλλο που πρέπει να ξέρουμε;</label><textarea id="p7" placeholder="Γενέθλια, αλλεργίες, ώρα πτήσης, ό,τι βοηθάει">${esc(S.msg)}</textarea></div></div>`;
  }

  function summary() {
    const n = nights(S.from, S.to);
    const w = S.what.map(k => (WHAT.find(x => x[0] === k) || [])[1]).filter(Boolean).join(", ");
    return [w, n ? `${n} ${n === 1 ? "βράδυ" : "βράδια"}` : "", `${S.g} άτομα`, S.area, S.budget].filter(Boolean).join(" · ");
  }

  function draw() {
    root.innerHTML = `<div class="plan">
      <div class="pbar" role="tablist">${STEPS.map((s, i) => `<button type="button" role="tab" aria-selected="${i === step}" data-step="${i}"><b>0${i + 1}</b>${s}</button>`).join("")}</div>
      <div class="pbody">${body()}</div>
      <div class="pfoot"><span class="sum">${esc(summary())}</span>
        <span style="display:flex;gap:10px">${step > 0 ? '<button class="btn d" type="button" data-go="-1">Πίσω</button>' : ""}
        ${step < 2 ? '<button class="btn" type="button" data-go="1">Συνέχεια</button>'
          : '<button class="btn" type="button" id="send">Στείλε το αίτημα</button>'}</span></div></div>
      <p class="note">Τα ίδια στοιχεία που ζητάτε σήμερα στο WhatsApp, σε τρία βήματα. Ο επισκέπτης δεν πληκτρολογεί τίποτα παραπάνω.</p>`;
  }

  root.addEventListener("click", e => {
    const c = e.target.closest("[data-chips] button");
    if (c) {
      const box = c.closest("[data-chips]"), id = box.dataset.chips, multi = box.dataset.multi === "1", v = c.dataset.v;
      if (multi) { const a = S[id]; const i = a.indexOf(v); i < 0 ? a.push(v) : a.splice(i, 1); }
      else S[id] = S[id] === v ? "" : v;
      qsa("button", box).forEach(b => b.setAttribute("aria-pressed", multi ? S[id].includes(b.dataset.v) : S[id] === b.dataset.v));
      qs(".sum", root).textContent = summary();
      return;
    }
    const g = e.target.closest("[data-go]");
    if (g) { grab(); step = Math.max(0, Math.min(2, step + +g.dataset.go)); draw(); root.scrollIntoView({ block: "start" }); return; }
    const t = e.target.closest("[data-step]");
    if (t) { grab(); step = +t.dataset.step; draw(); return; }
    if (e.target.id === "send") {
      grab();
      if (!S.name.trim() || !S.email.trim()) { toast("Συμπληρώστε όνομα και τρόπο επικοινωνίας."); return; }
      const db = load();
      db.reqs.unshift({ id: "r" + Date.now().toString(36), d: new Date().toISOString().slice(0, 10),
        kind: S.what[0] || "other", name: S.name, from: S.from, to: S.to, g: +S.g,
        budget: S.budget || "—", area: S.area || "—", msg: [S.msg, S.must.length ? "Θέλει: " + S.must.map(k => (MUST.find(x => x[0] === k) || [])[1]).join(", ") : ""].filter(Boolean).join(" · "), status: "new" });
      save(db);
      const txt = `Hello Mr. Chalkidiki,\n${summary()}\n${S.name} · ${S.email}\n${S.msg}`;
      dialog(`<h3>Το στείλαμε</h3><p class="lead">Ευχαριστούμε ${esc(S.name)}. Απαντάμε συνήθως μέσα στην ημέρα, με δύο ή τρεις συγκεκριμένες προτάσεις.</p>
        <p class="note">Σε δείγμα σαν αυτό δεν φεύγει τίποτα. Στο κανονικό site το αίτημα θα είχε φτάσει στο email σας και στη <a href="admin.html">διαχείριση</a>, με όλα τα πεδία συμπληρωμένα.</p>
        <div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:22px">
          <a class="btn" href="${wa(txt)}" target="_blank" rel="noopener">Στείλε το και στο WhatsApp</a>
          <button class="btn d" type="button" data-close>Κλείσιμο</button></div>`);
    }
  });
  function grab() {
    const v = i => { const e = qs("#" + i, root); return e ? e.value : null; };
    if (step === 1) { S.from = v("p1") ?? S.from; S.to = v("p2") ?? S.to; S.g = v("p3") ?? S.g; S.bd = v("p4") ?? S.bd; }
    if (step === 2) { S.name = v("p5") ?? S.name; S.email = v("p6") ?? S.email; S.msg = v("p7") ?? S.msg; }
  }
  draw();
}

/* ---------- admin ---------- */
function admin() {
  const KINDS = { villa: "Κατάλυμα", yacht: "Σκάφος", table: "Τραπέζι", transfer: "Μεταφορά", chef: "Private chef", other: "Άλλο" };
  const STS = { new: ["Νέο", "a"], sent: ["Στάλθηκε προσφορά", ""], won: ["Κλείστηκε", "g"], lost: ["Δεν προχώρησε", ""] };
  let view = location.hash.slice(1) || "reqs";
  const main = qs("#amain");
  const draw = () => {
    const db = load();
    qsa("#aside a").forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + view));
    if (view === "reqs") {
      const n = db.reqs.filter(r => r.status === "new").length, won = db.reqs.filter(r => r.status === "won").length;
      main.innerHTML = `<h2>Αιτήματα</h2><p class="mut" style="margin-bottom:26px">Ό,τι έρχεται από τη σελίδα, με όλα τα στοιχεία ήδη συμπληρωμένα.</p>
        <div class="kpi"><div><b>${db.reqs.length}</b><span>σύνολο</span></div><div><b>${n}</b><span>νέα</span></div>
        <div><b>${won}</b><span>κλείστηκαν</span></div><div><b>${db.reqs.length ? Math.round(won / db.reqs.length * 100) : 0}%</b><span>ποσοστό</span></div></div>
        <div class="box" style="padding:0;overflow:auto"><table><thead><tr><th>Ημ/νία</th><th>Πελάτης</th><th>Τι ζητάει</th><th>Πότε</th><th>Άτομα</th><th>Budget</th><th>Κατάσταση</th></tr></thead><tbody>
        ${db.reqs.map(r => `<tr><td>${dt(r.d)}</td><td><b>${esc(r.name)}</b>${r.msg ? `<br><small class="mut">${esc(r.msg)}</small>` : ""}</td>
          <td>${KINDS[r.kind] || r.kind}${r.area && r.area !== "—" ? `<br><small class="mut">${esc(r.area)}</small>` : ""}</td>
          <td>${dt(r.from)}${r.to && r.to !== r.from ? " – " + dt(r.to) : ""}</td><td>${r.g}</td><td>${esc(r.budget)}</td>
          <td><select data-req="${r.id}">${Object.entries(STS).map(([k, s]) => `<option value="${k}" ${r.status === k ? "selected" : ""}>${s[0]}</option>`).join("")}</select></td></tr>`).join("")}
        </tbody></table></div>`;
    } else if (view === "villas") {
      main.innerHTML = `<h2>Βίλες</h2><p class="mut" style="margin-bottom:26px">Αλλάζεις τιμή ή κρύβεις μια βίλα και το site ενημερώνεται αμέσως.</p>
        <div class="box" style="padding:0;overflow:auto"><table><thead><tr><th>Βίλα</th><th>Περιοχή</th><th>Άτομα</th><th>Τιμή / βράδυ</th><th>Στο site</th></tr></thead><tbody>
        ${VILLAS.map(v => { const o = db.villas.find(x => x.id === v.id) || { price: v.price, live: 1 };
          return `<tr><td><b>${esc(v.n)}</b></td><td>${esc(v.area)}</td><td>${v.g}</td>
            <td><input type="number" value="${o.price}" data-price="${v.id}" style="width:110px"> €</td>
            <td><input type="checkbox" data-live="${v.id}" ${o.live ? "checked" : ""} aria-label="Στο site: ${esc(v.n)}"></td></tr>`; }).join("")}
        </tbody></table></div>`;
    } else {
      main.innerHTML = `<h2>Τι θα έχει το κανονικό</h2>
        <div class="box"><h3>Μέσα στην τιμή</h3><ul class="ticks" style="columns:1">
          <li>Ημερολόγιο διαθεσιμότητας ανά βίλα και ανά σκάφος</li>
          <li>Σύνδεση με Booking.com και Airbnb, ώστε να μην διπλοκλείνει ημερομηνία</li>
          <li>Προκαταβολή με κάρτα ή IRIS</li>
          <li>Αυτόματο email επιβεβαίωσης στον πελάτη και σε εσάς</li>
          <li>Συμβόλαιο μίσθωσης με ηλεκτρονική υπογραφή</li>
          <li>Πίνακας για τους συνεργάτες ιδιοκτήτες, να βλέπουν τις κρατήσεις τους</li>
          <li>Δύο γλώσσες, ελληνικά και αγγλικά, με τρίτη όποτε τη χρειαστείτε</li></ul></div>
        <div class="box"><h3>Το δείγμα</h3><p>Όλα όσα βλέπετε εδώ ζουν μόνο σε αυτόν τον browser. Καθαρίζοντας το ιστορικό, επανέρχονται τα αρχικά.</p>
          <button class="btn d sm" type="button" id="areset">Επαναφορά δείγματος</button></div>`;
      qs("#areset").addEventListener("click", () => { localStorage.removeItem(KEY); mem = null; draw(); toast("Επανήλθε"); });
    }
  };
  main.addEventListener("change", e => {
    const db = load();
    if (e.target.dataset.req) { const r = db.reqs.find(x => x.id === e.target.dataset.req); if (r) r.status = e.target.value; save(db); toast("Αποθηκεύτηκε"); }
    if (e.target.dataset.price) { const o = db.villas.find(x => x.id === e.target.dataset.price); if (o) o.price = +e.target.value || o.price; save(db); toast("Η τιμή άλλαξε"); }
    if (e.target.dataset.live) { const o = db.villas.find(x => x.id === e.target.dataset.live); if (o) o.live = e.target.checked ? 1 : 0; save(db); toast(e.target.checked ? "Φαίνεται στο site" : "Κρύφτηκε από το site"); }
  });
  addEventListener("hashchange", () => { view = location.hash.slice(1) || "reqs"; draw(); });
  draw();
}

window.MC = { watch, chrome, home, villas, villa, yachts, yacht, experiences, planner, admin, wa, VILLAS, YACHTS, XP };
})();
