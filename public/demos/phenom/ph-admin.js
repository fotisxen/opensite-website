(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const { esc, day, GROUPS } = PH;
const LOGO = "https://www.phenomsports.eu/uploads/9/4/2/2/9422596/phenom-logo-01_orig.png";
let db = PH.load(), tab = "info", flt = { g: "", s: "", q: "" };

const ST = { "": ["Χωρίς στοιχεία", ""], signed: ["Με συμβόλαιο", "grn"], free: ["Ελεύθερος", "teal"], talks: ["Σε διαπραγμάτευση", "amb"], injured: ["Τραυματίας", "red"] };
const GR = { guards: "Γκαρντ", wings: "Φόργουορντ", bigs: "Ψηλοί", coaches: "Προπονητές" };
const STAGE = ["Ενδιαφέρον", "Συζήτηση", "Προσφορά", "Υπογραφή", "Δεν προχώρησε"];
const POS = { PG: "Point guard", SG: "Shooting guard", SF: "Small forward", PF: "Power forward", C: "Center" };
const WHO = { Player: "Παίκτης", Coach: "Προπονητής", Club: "Ομάδα", Brand: "Εταιρεία", Parent: "Γονέας" };

/* ---------- helpers ---------- */
const uid = p => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
const P = id => db.players.find(p => p.id === id);
const by = (k, id) => db[k].find(x => x.id === id);
const drop = (k, id) => { db[k] = db[k].filter(x => x.id !== id); };
const dt = s => s ? s.split("-").reverse().join("/") : "";
const eur = n => n === "" || n == null ? "" : Number(n).toLocaleString("el-GR", { maximumFractionDigits: 2 }) + " €";
const left = s => Math.round((new Date(s) - new Date(day(0))) / 864e5);
const when = s => { const n = left(s); return n < -1 ? `πριν από ${-n} ημέρες` : n === -1 ? "χθες" : n === 0 ? "σήμερα" : n === 1 ? "αύριο" : `σε ${n} ημέρες`; };
const ends = s => left(s) < 0 ? `Έληξε ${when(s)}` : `Λήγει ${when(s)}`;
const age = b => { if (!b) return ""; const t = new Date(), d = new Date(b); return t.getFullYear() - d.getFullYear() - (t < new Date(t.getFullYear(), d.getMonth(), d.getDate()) ? 1 : 0); };
const tone = d => left(d) < 0 ? "red" : left(d) <= 30 ? "amb" : "";
const pill = (t, c = "") => `<span class="pill ${c}">${esc(t)}</span>`;
const st = p => pill(...(ST[p.status] || ST[""]));
const smp = p => p.sample ? '<span class="sample">Δείγμα</span>' : "";
const link = p => p ? `<a href="#player/${esc(p.id)}">${esc(p.n)}</a>` : "Διαγραμμένος παίκτης";
const fold = s => String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
const opts = (list, v) => list.map(([k, n]) => `<option value="${esc(k)}" ${String(k) === String(v ?? "") ? "selected" : ""}>${esc(n)}</option>`).join("");
const popts = v => '<option value="">Διάλεξε</option>' + opts(db.players.map(p => [p.id, p.n + (p.sample ? " (δείγμα)" : "")]), v);
const stopts = v => opts(Object.entries(ST).map(([k, x]) => [k, x[0]]), v);
const set = (o, k, v) => { const a = k.split("."), l = a.pop(); a.reduce((x, y) => x[y], o)[l] = v; };
const val = e => e.type === "checkbox" ? e.checked : e.type === "number" ? (e.value === "" ? "" : +e.value) : e.value.trim();

let tt;
const toast = t => { const e = $("#toast"); e.textContent = t; e.classList.add("on"); clearTimeout(tt); tt = setTimeout(() => e.classList.remove("on"), 2600); };
const save = t => { const ok = PH.save(db); toast(ok ? t || "Αποθηκεύτηκε" : "Δεν αποθηκεύτηκε: γέμισε ο χώρος του browser."); nav(); return ok; };

// Label + control. data-k is the path inside the record; inside [data-auto] it saves on change.
let fid = 0;
const F = (k, label, v, { type = "text", list, hint, wide, attr = "" } = {}) => {
  const id = "f" + ++fid, a = `id="${id}" data-k="${k}" ${attr}`;
  const c = list ? `<select ${a}>${list}</select>` : type === "area" ? `<textarea ${a}>${esc(v)}</textarea>` : `<input ${a} type="${type}" ${type === "number" ? 'step="any" min="0" inputmode="decimal"' : ""} value="${esc(v)}">`;
  return `<div class="fl ${wide ? "w" : ""}"><label for="${id}">${label}</label>${c}${hint ? `<small>${hint}</small>` : ""}</div>`;
};

/* ---------- what needs attention ---------- */
function alerts() {
  const a = [];
  db.players.forEach(p => {
    const add = (d, t, max) => { if (d && left(d) <= max) a.push({ d, p, t }); };
    if (p.status !== "free") add(p.contract.end, "Συμβόλαιο με την ομάδα", 90);
    add(p.agr, "Συμφωνία εκπροσώπησης", 90);
    p.docs.forEach(x => add(x.exp, x.t, 60));
  });
  db.pays.filter(x => !x.paid && left(x.due) < 0).forEach(x => a.push({ d: x.due, p: P(x.pid), t: `Απλήρωτη προμήθεια ${eur(x.amt)}` }));
  return a.sort((x, y) => x.d < y.d ? -1 : 1);
}

function nav() {
  let cur = (location.hash.slice(1) || "home").split("/")[0]; if (cur === "player") cur = "players";
  const unread = db.msgs.filter(x => !x.read).length, late = db.pays.filter(x => !x.paid && left(x.due) < 0).length;
  $("#nav").innerHTML = [["home", "Σήμερα"], ["players", "Παίκτες"], ["offers", "Προτάσεις ομάδων"], ["needs", "Τι ζητούν οι ομάδες"], ["pays", "Προμήθειες", late], ["games", "Briefs αγώνων", db.games.filter(g => g.done && !g.sent).length], ["mail", "Email με Brevo"], ["msgs", "Μηνύματα", unread], ["news", "Νέα"], ["site", "Κείμενα του site"]]
    .map(([k, n, c]) => `<a href="#${k}" class="${cur === k ? "on" : ""}" ${cur === k ? 'aria-current="page"' : ""}>${n}${c ? `<em>${c}</em>` : ""}</a>`).join("");
}
const head = (t, d, b = "") => `<div class="head"><div><h1>${t}</h1>${d ? `<p>${d}</p>` : ""}</div><div class="row">${b}</div></div>`;
const empty = t => `<div class="box"><p class="none">${t}</p></div>`;

/* ---------- pages ---------- */
const V = {
  home() {
    const al = alerts(), open = db.offers.filter(o => o.stage < 3).sort((a, b) => (a.next || "9") < (b.next || "9") ? -1 : 1);
    const owed = db.pays.filter(x => !x.paid).reduce((s, x) => s + +x.amt, 0);
    const tasks = db.tasks.slice().sort((a, b) => a.done - b.done || (a.due < b.due ? -1 : 1));
    return head("Σήμερα", new Date().toLocaleDateString("el-GR", { weekday: "long", day: "numeric", month: "long" })) +
      `<div class="facts"><a href="#players/all"><b>${db.players.filter(p => p.vis).length}</b><span>στο site τώρα</span></a><a href="#players/free"><b>${db.players.filter(p => p.status === "free").length}</b><span>χωρίς ομάδα</span></a><a href="#offers"><b>${open.length}</b><span>ανοιχτές προτάσεις</span></a><a href="#pays"><b>${eur(owed)}</b><span>προμήθειες που περιμένουμε</span></a></div>
      <div class="two"><section class="box"><h2>Λήξεις και καθυστερήσεις</h2>${al.length ? `<ul class="list">${al.map(x => `<li><div class="g">${link(x.p)}${x.p ? smp(x.p) : ""}<small>${esc(x.t)}</small></div>${pill(/^Απλ/.test(x.t) ? `Έπρεπε να πληρωθεί ${when(x.d)}` : ends(x.d), tone(x.d))}</li>`).join("")}</ul>` : '<p class="none">Τίποτα δεν λήγει σύντομα.</p>'}</section>
      <div><section class="box"><h2>Να γίνουν</h2>${tasks.length ? `<ul class="list">${tasks.map(t => `<li><input type="checkbox" data-act="task" data-id="${t.id}" ${t.done ? "checked" : ""} aria-label="Έγινε: ${esc(t.t)}"><div class="g ${t.done ? "done" : ""}">${esc(t.t)}${t.due ? `<small>${dt(t.due)}</small>` : ""}</div><button class="b sm del" type="button" data-act="delTask" data-id="${t.id}">Διαγραφή</button></li>`).join("")}</ul>` : '<p class="none">Δεν υπάρχουν εκκρεμότητες.</p>'}
      <form data-form="task" class="row end"><input name="t" required aria-label="Νέα εκκρεμότητα" placeholder="Γράψε τι πρέπει να γίνει" style="flex:1 1 180px;width:auto"><input name="due" type="date" aria-label="Ημερομηνία" value="${day(0)}" style="width:150px"><button class="b">Προσθήκη</button></form></section>
      <section class="box"><h2>Επόμενη επαφή με ομάδες</h2>${open.length ? `<ul class="list">${open.slice(0, 5).map(o => `<li><div class="g"><a href="#offers">${esc(o.club)}</a><small>${esc(P(o.pid)?.n || "")}, ${STAGE[o.stage].toLowerCase()}</small></div>${o.next ? pill(when(o.next), tone(o.next)) : ""}</li>`).join("")}</ul>` : '<p class="none">Δεν υπάρχουν ανοιχτές προτάσεις.</p>'}</section></div></div>`;
  },

  players(a) {
    if (a) { flt = { g: "", s: a === "all" ? "" : a, q: "" }; history.replaceState(0, "", "#players"); }
    return head("Παίκτες & προπονητές", "Ο διακόπτης δείχνει ή κρύβει την κάρτα στο site. Όσοι γράφουν «Δείγμα» είναι φανταστικοί.", '<button class="b" type="button" data-act="csv">Εξαγωγή σε Excel</button>') +
      `<div class="filters"><input type="search" data-flt="q" value="${esc(flt.q)}" placeholder="Όνομα ή ομάδα" aria-label="Όνομα ή ομάδα"><select data-flt="g" aria-label="Κατηγορία">${opts([["", "Όλες οι κατηγορίες"], ...Object.entries(GR), ["young", "Νέα ταλέντα"]], flt.g)}</select><select data-flt="s" aria-label="Κατάσταση">${opts([["", "Κάθε κατάσταση"], ...Object.entries(ST).slice(1).map(([k, v]) => [k, v[0]]), ["none", "Χωρίς στοιχεία"]], flt.s)}</select></div><div id="plist">${plist()}</div>`;
  },

  player(id) {
    const p = P(id);
    if (!p) return head("Δεν βρέθηκε", "Ο φάκελος έχει διαγραφεί.") + '<a class="b" href="#players">Όλοι οι παίκτες</a>';
    const tabs = [["info", "Στοιχεία & στατιστικά"], ["contract", "Συμβόλαιο"], ["docs", "Έγγραφα"], ["offers", "Προτάσεις"], ["games", "Αγώνες"], ["notes", "Σημειώσεις"]];
    const sws = [["vis", "Φαίνεται στο site"], ["feat", "Πρώτος στην κατηγορία του"], ["avail", "Ένδειξη «Available» στην κάρτα"], ["y", "Νέο ταλέντο"]];
    return `<a class="back" href="#players">← Όλοι οι παίκτες</a>
      <div class="pf"><img src="${PH.img(p)}" alt=""><div class="g"><h1>${esc(p.n)}${smp(p)}</h1><div class="row"><span id="stp">${st(p)}</span><span class="sub">${esc([GR[p.g], p.team].filter(Boolean).join(", "))}</span></div><div class="row"><label class="b sm up">Αλλαγή φωτογραφίας<input type="file" accept="image/*" data-photo class="vh"></label>${p.vis ? `<a class="b sm" href="player.html?id=${encodeURIComponent(p.id)}" target="_blank" rel="noopener">Σελίδα στο site</a>` : ""}<button class="b sm" type="button" data-act="sheet" data-id="${p.id}">Παρουσίαση για ομάδα</button><button class="b sm del" type="button" data-act="delPlayer" data-id="${p.id}">Διαγραφή</button></div></div>
      <div class="sws" data-auto="player" data-id="${p.id}">${sws.map(([k, n]) => `<label class="sw"><input type="checkbox" data-k="${k}" ${p[k] ? "checked" : ""}>${n}</label>`).join("")}</div></div>
      <div class="tabs" role="tablist">${tabs.map(([k, n]) => `<button type="button" role="tab" aria-selected="${k === tab}" data-act="tab" data-t="${k}">${n}</button>`).join("")}</div><div role="tabpanel">${PT[tab](p)}</div>`;
  },

  offers() {
    const card = (o, i) => { const p = P(o.pid);
      return `<article class="of" draggable="true" data-id="${o.id}"><b>${link(p)}</b><p>${esc(o.club)}${o.league ? `<br>${esc(o.league)}` : ""}</p>${o.amt ? `<strong class="num amt">${eur(o.amt)}</strong>` : ""}${o.next && i < 3 ? pill("Επαφή " + when(o.next), tone(o.next)) : ""}${o.note ? `<p style="margin-top:8px">${esc(o.note)}</p>` : ""}<div class="row"><select data-act="stage" data-id="${o.id}" aria-label="Στάδιο">${opts(STAGE.map((x, k) => [k, x]), i)}</select><button class="b sm" type="button" data-act="offer" data-id="${o.id}">Άνοιγμα</button></div></article>`; };
    return head("Προτάσεις ομάδων", "Κάθε κάρτα είναι μία ομάδα που συζητάει για έναν παίκτη. Στην «Υπογραφή» γράφεις τους όρους και ενημερώνεται ο φάκελός του.", '<button class="b pri" type="button" data-act="offer">Νέα πρόταση</button>') +
      `<div class="kan">${STAGE.map((s, i) => { const l = db.offers.filter(o => o.stage === i); return `<section class="col" data-stage="${i}"><h2>${s}<span>${l.length}</span></h2>${l.map(o => card(o, i)).join("")}</section>`; }).join("")}</div>`;
  },

  needs() {
    const card = n => { const { ok, blank } = match(n);
      return `<section class="box need" data-need="${n.id}"><div><h2>${esc(n.club)}</h2><p>${esc(n.league)}</p><p class="ask">${esc([GR[n.g], n.ht && `από ${n.ht} εκ.`, n.budget && `έως ${eur(n.budget)}`].filter(Boolean).join(", "))}</p>${n.note ? `<p class="msg" style="margin:0">${esc(n.note)}</p>` : ""}${n.by ? `<p style="margin-top:8px">${pill("Απάντηση έως " + dt(n.by), tone(n.by))}</p>` : ""}<div class="row end"><button class="b sm" type="button" data-act="need" data-id="${n.id}">Επεξεργασία</button><button class="b sm del" type="button" data-act="delNeed" data-id="${n.id}">Διαγραφή</button></div></div>
        <div><h3 style="margin-bottom:10px">${ok.length ? "Ταιριάζουν" : "Κανείς με συμπληρωμένα στοιχεία δεν ταιριάζει"}</h3><ul class="list">${ok.map(p => `<li><input type="checkbox" value="${p.id}" checked aria-label="${esc(p.n)}"><img class="ph" src="${PH.img(p)}" alt=""><div class="g">${link(p)}${smp(p)}<small>${esc([p.ht && p.ht + " εκ.", p.born && age(p.born) + " ετών", p.ask && "ζητάει " + eur(p.ask)].filter(Boolean).join(", "))}</small></div>${st(p)}</li>`).join("")}</ul>${ok.length ? `<div class="row end"><button class="b pri" type="button" data-act="needSheet" data-id="${n.id}">Παρουσίαση για την ομάδα</button><button class="b" type="button" data-act="needOffers" data-id="${n.id}">Άνοιγμα προτάσεων</button></div>` : ""}${blank ? `<p class="sub" style="margin-top:12px">Στην ίδια κατηγορία υπάρχουν ακόμα ${blank} χωρίς συμπληρωμένη κατάσταση. Δεν ελέγχονται.</p>` : ""}</div></section>`; };
    return head("Τι ζητούν οι ομάδες", "Γράφεις τι ψάχνει μια ομάδα και βλέπεις ποιοι δικοί σας ταιριάζουν. Διαλέγεις και βγαίνει έτοιμη παρουσίαση για να τη στείλεις.", '<button class="b pri" type="button" data-act="need">Νέο αίτημα</button>') +
      (db.needs.map(card).join("") || empty("Δεν υπάρχουν αιτήματα. Πάτησε «Νέο αίτημα» όταν σε πάρει μια ομάδα."));
  },

  pays() {
    const l = db.pays.slice().sort((a, b) => !!a.paid - !!b.paid || (a.due < b.due ? -1 : 1)), sum = f => db.pays.filter(f).reduce((s, x) => s + +x.amt, 0);
    const late = x => !x.paid && left(x.due) < 0, y = day(0).slice(0, 4);
    return head("Προμήθειες", `Εισπράχθηκαν ${eur(sum(x => x.paid && x.paid.startsWith(y)))} μέσα στο ${y}. Περιμένουμε ${eur(sum(x => !x.paid))}, από αυτά ${eur(sum(late))} καθυστερούν.`, '<button class="b pri" type="button" data-act="pay">Νέα προμήθεια</button>') +
      (l.length ? `<div class="tw cards"><table><thead><tr><th>Παίκτης</th><th>Δόση</th><th>Πληρωτέα</th><th class="r">Ποσό</th><th>Κατάσταση</th><th><span class="vh">Ενέργειες</span></th></tr></thead><tbody>${l.map(x => `<tr><td class="wc"><div class="who">${link(P(x.pid))}</div></td><td>${esc(x.label)}</td><td class="num">${dt(x.due)}</td><td class="r num"><strong>${eur(x.amt)}</strong></td><td>${x.paid ? pill("Πληρώθηκε " + dt(x.paid), "grn") : late(x) ? pill("Καθυστερεί", "red") : pill(when(x.due), tone(x.due))}</td><td class="acts"><div class="row" style="flex-wrap:nowrap"><button class="b sm" type="button" data-act="paid" data-id="${x.id}">${x.paid ? "Αναίρεση" : "Πληρώθηκε"}</button><button class="b sm" type="button" data-act="pay" data-id="${x.id}">Άνοιγμα</button></div></td></tr>`).join("")}</tbody></table></div>` : empty("Καμία προμήθεια ακόμα."));
  },

  msgs() {
    const card = m => `<section class="box ${m.read ? "" : "unread"}"><div class="hh" style="margin:0"><h2>${esc(m.name)} ${pill(WHO[m.who] || m.who, "teal")}</h2><span class="sub">${dt(m.d)}</span></div><p class="msg">${esc(m.text)}</p><div class="row"><a class="b pri" href="mailto:${esc(encodeURIComponent(m.email).replace("%40", "@"))}?subject=Phenom%20Sports%20Services" data-read="${m.id}">Απάντηση</a>${m.who === "Club" ? `<button class="b" type="button" data-act="need" data-msg="${m.id}">Νέο αίτημα ομάδας</button>` : ""}${/Player|Coach|Parent/.test(m.who) ? `<button class="b" type="button" data-act="newPlayer" data-msg="${m.id}">Νέος φάκελος παίκτη</button>` : ""}<button class="b" type="button" data-act="toggleRead" data-id="${m.id}">${m.read ? "Σήμανση ως αδιάβαστο" : "Διαβάστηκε"}</button><button class="b del" type="button" data-act="delMsg" data-id="${m.id}">Διαγραφή</button><span class="sub">${esc(m.email)}</span></div></section>`;
    return head("Μηνύματα", "Έρχονται από τη φόρμα επικοινωνίας του site.") + (db.msgs.map(card).join("") || empty("Δεν υπάρχουν μηνύματα."));
  },

  news() {
    const card = n => `<section class="box"><div class="hh" style="margin:0"><h2>${esc(n.t)}</h2>${n.pub ? pill("Στο site", "grn") : pill("Πρόχειρο")}</div><span class="sub">${dt(n.d)}</span><p class="msg">${esc(n.x)}</p><div class="row"><button class="b" type="button" data-act="pub" data-id="${n.id}">${n.pub ? "Απόσυρση" : "Δημοσίευση"}</button><button class="b" type="button" data-act="news" data-id="${n.id}">Επεξεργασία</button><button class="b del" type="button" data-act="delNews" data-id="${n.id}">Διαγραφή</button></div></section>`;
    return head("Νέα", "Στο site φαίνονται τα 3 πιο πρόσφατα δημοσιευμένα, στην ενότητα «Fresh ink». Αν δεν υπάρχει κανένα, η ενότητα κρύβεται.", '<button class="b pri" type="button" data-act="news">Νέα ανακοίνωση</button>') +
      (db.news.map(card).join("") || empty("Καμία ανακοίνωση ακόμα. Όταν υπογράφει ένας παίκτης, ετοιμάζεται πρόχειρο αυτόματα."));
  },

  site() {
    const s = db.site;
    return head("Κείμενα του site", "Κάθε αλλαγή αποθηκεύεται μόλις βγεις από το πεδίο. Το site είναι στα αγγλικά.", '<a class="b" href="demo.html?clean" target="_blank" rel="noopener">Άνοιγμα του site</a>') +
      `<div data-auto="site"><section class="box"><h2>Αρχική</h2><div class="grid">${F("kicker", "Γραμμή πάνω από τον τίτλο", s.kicker, { wide: 1 })}${F("h1", "Τίτλος, πρώτη γραμμή", s.h1)}${F("h2", "Τίτλος, δεύτερη γραμμή", s.h2)}${F("lead", "Κείμενο", s.lead, { type: "area", wide: 1 })}</div><label class="sw" style="margin-top:14px"><input type="checkbox" data-k="intro" ${s.intro ? "checked" : ""}>Εισαγωγή με το χρονόμετρο 24″</label></section>
      <section class="box"><h2>Επικοινωνία</h2><div class="grid">${F("office", "Διεύθυνση", s.office, { wide: 1 })}${F("phone", "Τηλέφωνο", s.phone, { type: "tel" })}${F("email", "Email", s.email, { type: "email" })}${F("ig", "Instagram", s.ig, { type: "url" })}${F("fb", "Facebook", s.fb, { type: "url" })}${F("tw", "X / Twitter", s.tw, { type: "url" })}${F("yt", "YouTube", s.yt, { type: "url" })}</div></section>
      <h2 class="sec">Η ομάδα σας</h2>${s.people.map((p, i) => `<details class="box"><summary>${esc(p.name)}, ${esc(p.role)}</summary><div class="grid">${F(`people.${i}.name`, "Όνομα", p.name)}${F(`people.${i}.role`, "Ρόλος", p.role)}${F(`people.${i}.ini`, "Αρχικά στη φανέλα", p.ini, { attr: 'maxlength="3"' })}${F(`people.${i}.lic`, "Άδεια", p.lic)}${F(`people.${i}.bio`, "Βιογραφικό", p.bio.join("\n\n"), { type: "area", wide: 1, hint: "Κενή γραμμή ανάμεσα στις παραγράφους", attr: 'data-split="p" class="tall"' })}${F(`people.${i}.facts`, "Σύντομα στοιχεία", p.facts.join("\n"), { type: "area", wide: 1, hint: "Ένα σε κάθε γραμμή", attr: 'data-split="l"' })}</div></details>`).join("")}
      <h2 class="sec">Υπηρεσίες</h2>${s.services.map((p, i) => `<details class="box"><summary>${esc(p.t)}</summary><div class="grid">${F(`services.${i}.t`, "Τίτλος", p.t, { wide: 1 })}${F(`services.${i}.d`, "Περιγραφή", p.d, { type: "area", wide: 1 })}</div></details>`).join("")}</div>`;
  }
};

/* ---------- game briefs and Brevo emails (demo: nothing is really sent) ---------- */
const SRC = { api: "Αυτόματα από πάροχο", sheet: "Από φύλλο αγώνα" };
const LISTS = { clubs: "Ομάδες", press: "Δημοσιογράφοι", fans: "Φίλοι και χορηγοί" };
const STAT = ["Λεπτά", "Δίποντα εύστοχα", "Δίποντα σύνολο", "Τρίποντα εύστοχα", "Τρίποντα σύνολο", "Βολές εύστοχες", "Βολές σύνολο", "Ριμπάουντ", "Ασίστ", "Κλεψίματα", "Κοψίματα", "Λάθη"];
const DEMO = '<p class="demo">Demo με φανταστικούς παίκτες και αγώνες. Κανένα email δεν φεύγει πραγματικά.</p>';
let mtab = "month", msel = "";
const now = () => day(0) + " " + new Date().toTimeString().slice(0, 5);
const stamp = s => s ? dt(s.slice(0, 10)) + " στις " + s.slice(11) : "";
const pts = g => g.s[1] * 2 + g.s[3] * 3 + g.s[5];
const n1 = n => (Math.round(n * 10) / 10).toLocaleString("el-GR");
const cnt = (n, one, many) => `${n} ${n === 1 ? one : many}`;
const win = g => g.us > g.them;
const teamOf = g => P(g.pid)?.team || "Ομάδα";
const score = g => g.home ? `${teamOf(g)} - ${g.opp} ${g.us}-${g.them}` : `${g.opp} - ${teamOf(g)} ${g.them}-${g.us}`;
const doneOf = pid => db.games.filter(g => g.done && g.pid === pid).sort((a, b) => a.d < b.d ? 1 : -1);
const line = g => `${cnt(pts(g), "πόντος", "πόντοι")}, ${g.s[7]} ριμπάουντ, ${g.s[8]} ασίστ`;
const lineEn = g => [cnt(pts(g), "point", "points"), cnt(g.s[7], "rebound", "rebounds"), cnt(g.s[8], "assist", "assists")].join(", ");
// Every number below is calculated from the box score. The AI only rewrites the wording in the real system.
function brief(g) {
  const p = P(g.pid), s = g.s, pt = pts(g), dd = [pt, s[7], s[8], s[9], s[10]].filter(x => x >= 10).length;
  const prev = doneOf(g.pid).filter(x => x.d < g.d), best = prev.length > 1 && prev.every(x => pts(x) < pt);
  const tag = dd > 2 ? "triple-double" : dd === 2 ? "double-double" : "";
  const extra = [s[9] && cnt(s[9], "κλέψιμο", "κλεψίματα"), s[10] && cnt(s[10], "κόψιμο", "κοψίματα")].filter(Boolean).join(" και ");
  return {
    title: g.title || `${p.n}: ${tag ? tag + ", " : ""}${line(g)}`,
    text: g.text || `${score(g)}, ${win(g) ? "νίκη" : "ήττα"}. ${cnt(pt, "πόντος", "πόντοι")} σε ${s[0]} λεπτά, με ${s[1]}/${s[2]} δίποντα${s[4] ? `, ${s[3]}/${s[4]} τρίποντα` : ""}${s[6] ? `, ${s[5]}/${s[6]} βολές` : ""}. Είχε ${s[7]} ριμπάουντ και ${s[8]} ασίστ${extra ? `, μαζί με ${extra}` : ""}.${best ? ` Είναι ο καλύτερος αγώνας του σε πόντους από τους ${prev.length + 1} που έχουμε καταγράψει.` : ""}`,
    cap: g.cap || `${pt} PTS | ${s[7]} REB | ${s[8]} AST\n${p.n} ${tag ? `with the ${tag}` : win(g) ? "helps his team get the win" : "keeps working"}. ${win(g) ? "W" : "L"} ${g.us}-${g.them}\n#bePHENOMenal #PhenomSports`
  };
}
const box = g => [["Πόντοι", pts(g)], ["Ριμπάουντ", g.s[7]], ["Ασίστ", g.s[8]], ["Δίποντα", `${g.s[1]}/${g.s[2]}`], ["Τρίποντα", `${g.s[3]}/${g.s[4]}`], ["Βολές", `${g.s[5]}/${g.s[6]}`], ["Λεπτά", g.s[0]]];
const tiles = l => `<div class="bx">${l.map(([k, v]) => `<div><b>${esc(v)}</b>${k}</div>`).join("")}</div>`;

const MON = m => new Date(m + "-15").toLocaleDateString("el-GR", { month: "long", year: "numeric" });
const MONEN = m => new Date(m + "-15").toLocaleDateString("en-GB", { month: "long", year: "numeric" });
const monthsOf = () => [...new Set(db.games.filter(g => g.done).map(g => g.d.slice(0, 7)))].sort().reverse();
const nextFirst = m => months(m + "-01", 1);
const isPast = m => m < day(0).slice(0, 7);
// Past months count as sent on the 1st; the current one waits for approval.
const mstate = (pid, m) => { const x = db.months[pid + "|" + m]; return x || (isPast(m) ? { sent: nextFirst(m) + " " + db.mailset.hour } : {}); };
function sum(pid, m) {
  const l = doneOf(pid).filter(g => g.d.startsWith(m)), avg = f => l.reduce((a, g) => a + f(g), 0) / l.length;
  return { l, w: l.filter(win).length, p: avg(pts), r: avg(g => g.s[7]), a: avg(g => g.s[8]), best: l.slice().sort((a, b) => pts(b) - pts(a))[0] };
}
const rc = s => String(s || "").split(/[,;\s]+/).filter(Boolean);
const okMail = s => rc(s).every(x => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(x));

// The email exactly as the recipient sees it, in the same full-screen layer as the club presentation.
function mailView(subj, to, body, btn = "", lang = "el") {
  $("#sheet").innerHTML = `<div class="sbar"><span>Προεπισκόπηση email. Στο demo δεν στέλνεται πραγματικά.</span><div class="row"><button class="b" type="button" data-act="closeSheet">Κλείσιμο</button>${btn}</div></div><article class="page em"><dl class="eh"><dt>Προς</dt><dd>${esc(to) || "Δεν έχει οριστεί"}</dd><dt>Θέμα</dt><dd>${esc(subj)}</dd></dl><div class="bar"><img src="${LOGO}" alt="Phenom Sports Services"></div><div class="eb" lang="${lang}">${body}</div></article>`;
  $("#sheet").hidden = false; $("#sheet").scrollTop = 0; $("#sheet button").focus();
}
function viewBrief(g) {
  const b = brief(g), t = db.track[g.pid] || {};
  mailView("Brief: " + b.title, t.to, `<h2>${esc(b.title)}</h2>${tiles(box(g))}<p>${esc(b.text)}</p><h3>Πρόταση για caption</h3><p class="cap" lang="en">${esc(b.cap)}</p><h3>Φωτογραφία παίκτη</h3><img class="eph" src="${PH.img(P(g.pid))}" alt="">`, g.sent ? "" : `<button class="b pri" type="button" data-act="briefSend" data-id="${g.id}">Αποστολή στον συνεργάτη</button>`);
}
function viewMonth(pid, m) {
  const p = P(pid), t = db.track[pid], x = sum(pid, m), en = t.lang === "en", b = x.best, L = en ? ["Points", "Rebounds", "Assists", "Games", "Wins"] : ["Πόντοι", "Ριμπάουντ", "Ασίστ", "Αγώνες", "Νίκες"], f = n => en ? String(Math.round(n * 10) / 10) : n1(n), s = mstate(pid, m);
  mailView(`${p.n}, ${en ? MONEN(m) : MON(m)}`, rc(t.rcpt).join(", "), `<h2>${esc(p.n)}</h2><p>${en ? "Monthly report, " + MONEN(m) : "Μηνιαία αναφορά, " + MON(m)}. ${en ? "Averages per game." : "Μέσοι όροι ανά αγώνα."}</p>${tiles([[L[0], f(x.p)], [L[1], f(x.r)], [L[2], f(x.a)], [L[3], x.l.length], [L[4], x.w]])}<h3>${en ? "Best game" : "Καλύτερος αγώνας"}</h3><p>${dt(b.d)}, ${esc(score(b))}. ${en ? lineEn(b) : line(b)}.</p><h3>${en ? "All games" : "Όλοι οι αγώνες"}</h3><table><thead><tr><th>${en ? "Date" : "Ημερομηνία"}</th><th>${en ? "Game" : "Αγώνας"}</th><th class="r">${L[0]}</th><th class="r">${L[1]}</th><th class="r">${L[2]}</th></tr></thead><tbody>${x.l.map(g => `<tr><td class="num">${dt(g.d)}</td><td>${esc(score(g))}</td><td class="r num">${pts(g)}</td><td class="r num">${g.s[7]}</td><td class="r num">${g.s[8]}</td></tr>`).join("")}</tbody></table>`,
    s.sent || s.ok ? "" : `<button class="b pri" type="button" data-act="mOk" data-id="${pid}" data-m="${m}">Έγκριση</button>`, t.lang);
}
function viewLetter(l) {
  const top = db.games.filter(g => g.done && left(g.d) >= -7 && P(g.pid)).sort((a, b) => pts(b) - pts(a)).slice(0, 3), news = db.news.filter(n => n.pub).slice(0, 3);
  mailView(l.subj, "Λίστα: " + LISTS[l.list], `<h2>${esc(l.subj)}</h2><p style="white-space:pre-line">${esc(l.text)}</p>${l.perf && top.length ? `<h3>Top performances</h3>${top.map(g => `<div class="perf"><img class="ph" src="${PH.img(P(g.pid))}" alt=""><div><b>${esc(P(g.pid).n)}</b><br>${lineEn(g)}</div></div>`).join("")}` : ""}${news.length ? `<h3>News</h3>${news.map(n => `<p><b>${esc(n.t)}</b><br>${esc(n.x)}</p>`).join("")}` : ""}<p class="sub uns">You receive this email because you signed up for news from Phenom Sports Services. Unsubscribe</p>`, l.sent ? "" : `<button class="b pri" type="button" data-act="letterSend" data-id="${l.id}">Αποστολή</button>`, "en");
}
function addSeason(g) {
  const st = P(g.pid)?.stats; if (!st) return; const n = +st.gp || 0, avg = (a, v) => Math.round(((+a || 0) * n + v) / (n + 1) * 10) / 10;
  Object.assign(st, { season: st.season || "2026-27", ppg: avg(st.ppg, pts(g)), rpg: avg(st.rpg, g.s[7]), apg: avg(st.apg, g.s[8]), gp: n + 1 });
}
const needTo = pid => { const t = db.track[pid]; if (t?.to) return true; toast("Όρισε πρώτα email συνεργάτη στις ρυθμίσεις του παίκτη."); return false; };

Object.assign(V, {
  games() {
    const ok = g => P(g.pid), next = db.games.filter(g => !g.done && ok(g) && db.track[g.pid]?.on).sort((a, b) => a.d + a.time < b.d + b.time ? -1 : 1), done = db.games.filter(g => g.done && ok(g)).sort((a, b) => !!a.sent - !!b.sent || (a.d + a.time < b.d + b.time ? 1 : -1));
    const card = g => { const b = brief(g), p = P(g.pid);
      return `<section class="box ${g.sent ? "" : "unread"}"><div class="bh"><img class="ph" src="${PH.img(p)}" alt=""><div class="g"><h3>${esc(b.title)}</h3><span class="sub">${dt(g.d)}, ${link(p)}${smp(p)}</span></div>${g.sent ? pill("Στάλθηκε " + stamp(g.sent), "grn") : pill("Περιμένει έλεγχο", "amb")}</div><p class="bt">${esc(b.text)}</p><div class="row"><button class="b sm" type="button" data-act="briefView" data-id="${g.id}">Προεπισκόπηση email</button><button class="b sm" type="button" data-act="briefCopy" data-id="${g.id}">Αντιγραφή caption</button><button class="b sm" type="button" data-act="briefEdit" data-id="${g.id}">Επεξεργασία</button>${g.sent ? "" : `<button class="b sm pri" type="button" data-act="briefSend" data-id="${g.id}">Αποστολή στον συνεργάτη</button>`}</div></section>`; };
    return head("Briefs αγώνων", "Μόλις τελειώσει ένας αγώνας, το σύστημα παίρνει τα στατιστικά, γράφει το brief και το στέλνει στον συνεργάτη που φτιάχνει τα post.") + DEMO +
      `<div class="two"><section class="box"><h2>Αγώνες που έρχονται</h2>${next.length ? `<ul class="list">${next.map(g => `<li><div class="g">${link(P(g.pid))}${smp(P(g.pid))}<small>${esc(g.home ? teamOf(g) + " - " + g.opp : g.opp + " - " + teamOf(g))}, ${when(g.d)} στις ${g.time}</small></div><button class="b sm" type="button" data-act="${db.track[g.pid].src === "sheet" ? "gameSheet" : "gameEnd"}" data-id="${g.id}">${db.track[g.pid].src === "sheet" ? "Δοκιμή με φύλλο αγώνα" : "Δοκιμή: τέλος αγώνα"}</button></li>`).join("")}</ul>` : '<p class="none">Δεν υπάρχουν άλλοι αγώνες στο demo. Η «Επαναφορά demo» στο μενού τους ξαναφέρνει.</p>'}</section>
      <section class="box"><div class="hh"><h2>Ποιους παρακολουθούμε</h2><button class="b sm" type="button" data-act="track">Προσθήκη παίκτη</button></div><ul class="list">${Object.entries(db.track).filter(([id]) => P(id)).map(([id, t]) => `<li><div class="g">${link(P(id))}<small>${t.on ? SRC[t.src] : "Σε παύση"}${P(id).league ? ", " + esc(P(id).league) : ""}</small></div><button class="b sm" type="button" data-act="track" data-id="${esc(id)}">Ρυθμίσεις</button></li>`).join("")}</ul></section></div>
      <h2 class="sec">Briefs</h2>${done.map(card).join("") || empty("Κανένα brief ακόμα.")}`;
  },
  mail() {
    const tabs = [["month", "Μηνιαία ανά παίκτη"], ["letter", "Newsletter"]];
    return head("Email με Brevo", "Τα briefs του μήνα γίνονται ένα email για κάθε παίκτη. Από εδώ φεύγει και το newsletter.") + DEMO +
      `<div class="tabs" role="tablist">${tabs.map(([k, n]) => `<button type="button" role="tab" aria-selected="${k === mtab}" data-act="mtab" data-t="${k}">${n}</button>`).join("")}</div><div role="tabpanel">${mtab === "month" ? monthly() : letters()}</div>`;
  }
});
function monthly() {
  const ms = monthsOf(); if (!ms.includes(msel)) msel = ms[0] || "";
  const ids = Object.keys(db.track).filter(id => P(id) && sum(id, msel).l.length), set = db.mailset;
  const state = (id, s) => s.sent ? pill("Στάλθηκε " + dt(s.sent.slice(0, 10)), "grn") : !rc(db.track[id].rcpt).length ? pill("Λείπουν παραλήπτες", "red") : s.ok || !set.check ? pill("Φεύγει " + dt(nextFirst(msel)), "teal") : pill("Περιμένει έγκριση", "amb");
  const wait = ids.filter(id => { const s = mstate(id, msel); return !s.sent && !s.ok && rc(db.track[id].rcpt).length; });
  return `<section class="box"><h2>Αυτόματη αποστολή</h2><div class="row" style="gap:20px"><label class="row">Την 1η κάθε μήνα στις <input type="time" data-act="mHour" value="${esc(set.hour)}" style="width:120px"></label><label class="sw"><input type="checkbox" data-act="mCheck" ${set.check ? "checked" : ""}>Να ζητάει έγκριση πριν φύγουν</label></div></section>
    <div class="filters" style="margin-top:18px"><select data-act="mSel" aria-label="Μήνας">${opts(ms.map(m => [m, MON(m)]), msel)}</select>${wait.length > 1 && set.check ? `<button class="b pri" type="button" data-act="mAll">Έγκριση όλων (${wait.length})</button>` : ""}</div>
    ${ids.length ? `<div class="tw cards"><table><thead><tr><th>Παίκτης</th><th class="r">Αγώνες</th><th class="r">Πόντοι</th><th class="r">Ριμπ.</th><th class="r">Ασίστ</th><th>Παραλήπτες</th><th>Κατάσταση</th><th><span class="vh">Ενέργειες</span></th></tr></thead><tbody>${ids.map(id => { const x = sum(id, msel), s = mstate(id, msel), t = db.track[id]; return `<tr><td class="wc"><div class="who">${link(P(id))}${smp(P(id))}</div></td><td class="r num hm">${x.l.length}</td><td class="r num hm">${n1(x.p)}</td><td class="r num hm">${n1(x.r)}</td><td class="r num hm">${n1(x.a)}</td><td class="hm">${rc(t.rcpt).map(esc).join("<br>")}</td><td>${state(id, s)}</td><td class="acts"><div class="row" style="flex-wrap:nowrap"><button class="b sm" type="button" data-act="mView" data-id="${esc(id)}" data-m="${msel}">Προεπισκόπηση</button><button class="b sm" type="button" data-act="track" data-id="${esc(id)}">Παραλήπτες</button></div></td></tr>`; }).join("")}</tbody></table></div><p class="sub" style="margin-top:10px">Μέσοι όροι ανά αγώνα. Όποιος δεν έπαιξε μέσα στον μήνα δεν παίρνει email.</p>` : empty("Δεν υπάρχουν αγώνες ακόμα.")}`;
}
function letters() {
  return `<div class="row" style="margin-bottom:14px"><button class="b pri" type="button" data-act="letter">Νέο newsletter</button></div>${db.letters.map(l => `<section class="box"><div class="hh" style="margin:0"><h2>${esc(l.subj)}</h2>${l.sent ? pill("Στάλθηκε " + stamp(l.sent), "grn") : pill("Πρόχειρο")}</div><span class="sub">Λίστα: ${LISTS[l.list]}</span><p class="msg">${esc(l.text)}</p><div class="row"><button class="b" type="button" data-act="letterView" data-id="${l.id}">Προεπισκόπηση</button>${l.sent ? "" : `<button class="b" type="button" data-act="letter" data-id="${l.id}">Επεξεργασία</button>`}<button class="b del" type="button" data-act="delLetter" data-id="${l.id}">Διαγραφή</button></div></section>`).join("") || empty("Κανένα newsletter ακόμα.")}<p class="sub" style="margin-top:14px">Οι λίστες και οι διαγραφές συνδρομητών κρατιούνται στο Brevo. Στο newsletter μπαίνουν μόνα τους οι καλύτερες εμφανίσεις της εβδομάδας και τα δημοσιευμένα νέα.</p>`;
}

/* ---------- tabs in a player's file ---------- */
const PT = {
  info: p => `<div data-auto="player" data-id="${p.id}"><section class="box"><h2>Στο site</h2><div class="grid">${F("n", "Όνομα", p.n)}${F("g", "Κατηγορία", p.g, { list: opts(Object.entries(GR), p.g) })}${F("pos", "Θέση", p.pos, { list: opts([["", "Δεν ορίστηκε"], ...["PG", "SG", "SF", "PF", "C", "Head coach", "Assistant coach"].map(x => [x, x])], p.pos) })}${F("ht", "Ύψος (εκ.)", p.ht, { type: "number" })}${F("born", "Γέννηση", p.born, { type: "date", hint: "Στο site φαίνεται μόνο το έτος" })}${F("nat", "Εθνικότητα στα αγγλικά", p.nat)}${F("team", "Ομάδα", p.team)}${F("video", "Βίντεο highlights (link)", p.video, { type: "url" })}${F("ig", "Instagram (link)", p.ig, { type: "url" })}${F("bio", "Περιγραφή στα αγγλικά", p.bio, { type: "area", wide: 1 })}</div></section>
    <section class="box"><h2>Στατιστικά σεζόν, στο site</h2><div class="grid">${F("stats.season", "Σεζόν", p.stats.season)}${F("stats.gp", "Αγώνες", p.stats.gp, { type: "number" })}${F("stats.ppg", "Πόντοι ανά αγώνα", p.stats.ppg, { type: "number" })}${F("stats.rpg", "Ριμπάουντ ανά αγώνα", p.stats.rpg, { type: "number" })}${F("stats.apg", "Ασίστ ανά αγώνα", p.stats.apg, { type: "number" })}</div></section>
    <section class="box"><h2>Μόνο για εσάς</h2><div class="grid">${F("status", "Κατάσταση", p.status, { list: stopts(p.status) })}${F("ask", "Ζητάει τη σεζόν (€)", p.ask, { type: "number" })}${F("phone", "Κινητό", p.phone, { type: "tel" })}${F("email", "Email", p.email, { type: "email" })}</div></section></div>`,

  contract: p => { const c = p.contract, pays = db.pays.filter(x => x.pid === p.id).sort((a, b) => a.due < b.due ? -1 : 1);
    return `<div data-auto="player" data-id="${p.id}"><section class="box"><div class="hh"><h2>Συμβόλαιο με ομάδα</h2>${c.end ? pill(ends(c.end), tone(c.end)) : ""}</div><div class="grid">${F("team", "Ομάδα", p.team)}${F("league", "Πρωτάθλημα", p.league)}${F("contract.start", "Έναρξη", c.start, { type: "date" })}${F("contract.end", "Λήξη", c.end, { type: "date" })}${F("contract.salary", "Αποδοχές σεζόν (€)", c.salary, { type: "number" })}${F("contract.fee", "Προμήθεια (%)", c.fee, { type: "number" })}${F("contract.option", "Option, buyout, μπόνους", c.option, { wide: 1 })}</div></section>
      <section class="box"><div class="hh"><h2>Συμφωνία εκπροσώπησης με την Phenom</h2>${p.agr ? pill(ends(p.agr), tone(p.agr)) : ""}</div><div class="grid">${F("agr", "Λήξη", p.agr, { type: "date" })}</div></section></div>
      <section class="box"><div class="hh"><h2>Προμήθειες</h2><div class="row"><button class="b sm" type="button" data-act="split" data-id="${p.id}">Δόσεις από το συμβόλαιο</button><button class="b sm" type="button" data-act="pay" data-pid="${p.id}">Νέα προμήθεια</button></div></div>${pays.length ? `<ul class="list">${pays.map(x => `<li><div class="g"><b>${esc(x.label)}</b><small>${dt(x.due)}</small></div><strong class="num">${eur(x.amt)}</strong>${x.paid ? pill("Πληρώθηκε", "grn") : pill(left(x.due) < 0 ? "Καθυστερεί" : when(x.due), tone(x.due))}<button class="b sm" type="button" data-act="paid" data-id="${x.id}">${x.paid ? "Αναίρεση" : "Πληρώθηκε"}</button></li>`).join("")}</ul>` : '<p class="none">Καμία προμήθεια ακόμα.</p>'}</section>`; },

  docs: p => `<section class="box"><h2>Έγγραφα και λήξεις</h2>${p.docs.length ? `<ul class="list">${p.docs.map((d, i) => `<li><div class="g"><b>${esc(d.t)}</b><small>${d.exp ? "Λήξη " + dt(d.exp) : "Χωρίς λήξη"}</small></div>${d.exp ? pill(ends(d.exp), left(d.exp) <= 60 ? tone(d.exp) || "amb" : "grn") : ""}<button class="b sm del" type="button" data-act="delDoc" data-id="${p.id}" data-i="${i}">Διαγραφή</button></li>`).join("")}</ul>` : '<p class="none">Δεν έχει καταχωριστεί έγγραφο.</p>'}<form data-form="doc" data-id="${p.id}" class="row end"><input name="t" list="dt" required placeholder="Τύπος εγγράφου" aria-label="Τύπος εγγράφου" style="flex:1 1 200px;width:auto"><datalist id="dt"><option>Διαβατήριο<option>Άδεια παραμονής / Visa<option>Ιατρικές εξετάσεις<option>FIBA Letter of Clearance<option>Δελτίο αθλητή</datalist><input name="exp" type="date" aria-label="Λήξη" style="width:160px"><button class="b">Προσθήκη</button></form><p class="sub" style="margin-top:12px">Στο demo κρατάμε μόνο τύπο και λήξη. Στο κανονικό σύστημα ανεβαίνει και το αρχείο, με πρόσβαση μόνο για εσάς.</p></section>`,

  offers: p => { const l = db.offers.filter(o => o.pid === p.id);
    return `<section class="box"><div class="hh"><h2>Προτάσεις ομάδων</h2><button class="b sm" type="button" data-act="offer" data-pid="${p.id}">Νέα πρόταση</button></div>${l.length ? `<ul class="list">${l.map(o => `<li><div class="g"><b>${esc(o.club)}</b><small>${esc([o.league, o.note].filter(Boolean).join(". "))}</small></div><strong class="num">${eur(o.amt)}</strong>${pill(STAGE[o.stage], o.stage === 3 ? "grn" : o.stage === 4 ? "" : "teal")}<button class="b sm" type="button" data-act="offer" data-id="${o.id}">Άνοιγμα</button></li>`).join("")}</ul>` : '<p class="none">Καμία πρόταση ακόμα.</p>'}</section>`; },

  games: p => { const l = doneOf(p.id);
    return `<section class="box"><div class="hh"><h2>Αγώνες</h2><button class="b sm" type="button" data-act="track" data-id="${p.id}">Ρυθμίσεις παρακολούθησης</button></div>${l.length ? `<ul class="list">${l.map(g => `<li><div class="g"><b>${line(g)}</b><small>${dt(g.d)}, ${esc(score(g))}</small></div><button class="b sm" type="button" data-act="briefView" data-id="${g.id}">Brief</button></li>`).join("")}</ul>` : '<p class="none">Δεν έχει καταγραφεί αγώνας.</p>'}</section>`; },

  notes: p => `<section class="box"><h2>Σημειώσεις</h2><form data-form="note" data-id="${p.id}" style="margin-bottom:18px"><textarea name="t" required aria-label="Νέα σημείωση" placeholder="Τι είπατε, τι θέλει, τι μένει να γίνει"></textarea><button class="b" style="margin-top:8px">Προσθήκη σημείωσης</button></form><ul class="list">${p.notes.map((n, i) => `<li><div class="g"><small>${dt(n.d)}</small><span style="white-space:pre-wrap;overflow-wrap:anywhere">${esc(n.t)}</span></div><button class="b sm del" type="button" data-act="delNote" data-id="${p.id}" data-i="${i}">Διαγραφή</button></li>`).join("")}</ul></section>`
};

const filtered = () => db.players.filter(p => (!flt.g || (flt.g === "young" ? p.y : p.g === flt.g)) && (!flt.s || (flt.s === "none" ? !p.status : p.status === flt.s)) && (!flt.q || fold(p.n + " " + p.team).includes(fold(flt.q.trim()))));
function plist() {
  const l = filtered();
  if (!l.length) return empty("Κανείς δεν ταιριάζει με τα φίλτρα.");
  return `<div class="tw cards"><table><thead><tr><th>Όνομα</th><th>Κατηγορία</th><th>Κατάσταση</th><th>Ομάδα</th><th>Λήξη συμβολαίου</th><th>Στο site</th></tr></thead><tbody>${l.map(p => `<tr><td class="wc"><div class="who"><img class="ph" src="${PH.img(p)}" alt="" loading="lazy"><span>${link(p)}${smp(p)}</span></div></td><td class="hm">${GR[p.g]}${p.y ? ", νέο ταλέντο" : ""}</td><td>${p.status ? st(p) : '<span class="sub">Χωρίς στοιχεία</span>'}</td><td class="hm">${esc(p.team)}</td><td class="num hm">${p.contract.end ? pill(dt(p.contract.end), tone(p.contract.end)) : ""}</td><td><label class="sw"><input type="checkbox" data-act="vis" data-id="${p.id}" ${p.vis ? "checked" : ""} aria-label="Στο site: ${esc(p.n)}"></label></td></tr>`).join("")}</tbody></table></div><p class="sub" style="margin-top:10px">${l.length} από ${db.players.length}</p>`;
}
function match(n) {
  const same = db.players.filter(p => p.g === n.g);
  return { blank: same.filter(p => !p.status).length, ok: same.filter(p => /free|talks/.test(p.status) && (!n.ht || (p.ht && p.ht >= n.ht)) && (!n.budget || !p.ask || p.ask <= n.budget)) };
}

/* ---------- dialogs ---------- */
let lastF;
function dlg(title, body, onok, { ok = "Αποθήκευση", text = "", del } = {}) {
  lastF = document.activeElement;
  $("#dlg").innerHTML = `<form novalidate><h2 id="dh">${title}</h2>${text ? `<p class="lead">${text}</p>` : ""}${body ? `<div class="grid">${body}</div>` : ""}<p class="err" role="alert"></p><div class="act">${del ? '<button class="b del first" type="button" data-d="del">Διαγραφή</button>' : ""}<button class="b" type="button" data-d="x">Άκυρο</button><button class="b ${ok === "Διαγραφή" ? "del" : "pri"}">${ok}</button></div></form>`;
  $("#dlg").setAttribute("aria-labelledby", "dh"); $("#scrim").hidden = false;
  const f = $("#dlg form"); ($("input,select,textarea", f) || $(".act button:last-child", f)).focus();
  f.onsubmit = e => {
    e.preventDefault();
    const v = {}; $$("[data-k]", f).forEach(i => v[i.dataset.k] = val(i));
    const err = onok(v); if (err) $(".err", f).textContent = err; else close();
  };
  f.onclick = e => { const b = e.target.closest("[data-d]"); if (!b) return; close(); if (b.dataset.d === "del") del(); };
}
const close = () => { $("#scrim").hidden = true; $("#dlg").innerHTML = ""; if (lastF?.isConnected) lastF.focus(); };
$("#scrim").addEventListener("pointerdown", e => { if (e.target === e.currentTarget) close(); });
const ask = (t, d, fn) => dlg(t, "", () => { fn(); }, { ok: "Διαγραφή", text: d });

/* ---------- signing: contract, commission, announcement ---------- */
const months = (s, n) => { const [y, m, d] = s.split("-").map(Number), last = new Date(Date.UTC(y, m + n, 0)).getUTCDate(); return new Date(Date.UTC(y, m - 1 + n, Math.min(d, last))).toISOString().slice(0, 10); };
function split(p, n, from) {
  const cents = Math.round(p.contract.salary * p.contract.fee), each = Math.floor(cents / n);
  for (let i = 0; i < n; i++) db.pays.push({ id: uid("p"), pid: p.id, label: n === 1 ? "Εφάπαξ" : `${i + 1}η δόση`, due: months(from, i), amt: (i === n - 1 ? cents - each * (n - 1) : each) / 100, paid: "" });
}
const PARTS = [[1, "Εφάπαξ"], [2, "2 μηνιαίες"], [3, "3 μηνιαίες"], [6, "6 μηνιαίες"], [10, "10 μηνιαίες"]];

function stage(o, s) {
  if (s === o.stage) return;
  if (s !== 3) { o.stage = s; save("Μετακινήθηκε: " + STAGE[s]); return render(1); }
  const p = P(o.pid); render(1);
  if (!p) return toast("Η πρόταση δεν έχει παίκτη.");
  dlg(`Υπογραφή: ${esc(p.n)}`, F("team", "Ομάδα", o.club) + F("league", "Πρωτάθλημα", o.league) + F("start", "Έναρξη", day(0), { type: "date" }) + F("end", "Λήξη", "", { type: "date" }) + F("salary", "Αποδοχές σεζόν (€)", o.amt, { type: "number" }) + F("fee", "Προμήθεια (%)", p.contract.fee, { type: "number" }) + F("parts", "Δόσεις προμήθειας", "", { list: opts([[0, "Χωρίς δόσεις"], ...PARTS], 2) }), v => {
    if (!v.team || !v.start || !v.end) return "Συμπλήρωσε ομάδα, έναρξη και λήξη.";
    if (v.end <= v.start) return "Η λήξη πρέπει να είναι μετά την έναρξη.";
    if (+v.parts && (!v.salary || !v.fee)) return "Για να βγουν δόσεις χρειάζονται αποδοχές και ποσοστό.";
    o.stage = 3;
    Object.assign(p, { team: v.team, league: v.league, status: "signed", avail: false, contract: { start: v.start, end: v.end, salary: v.salary, fee: v.fee, option: "" } });
    if (+v.parts) split(p, +v.parts, v.start);
    db.news.unshift({ id: uid("w"), d: day(0), t: `${p.n} signs with ${v.team}`, x: `${p.n} has signed with ${v.team}. Congratulations and good luck! #bePHENOMenal`, pub: false });
    save("Υπογράφηκε. Στα Νέα υπάρχει πρόχειρη ανακοίνωση."); render(1);
  }, { ok: "Καταχώριση", text: "Ενημερώνεται ο φάκελος, μπαίνουν οι προμήθειες και ετοιμάζεται πρόχειρη ανακοίνωση στα Νέα." });
}

/* ---------- presentation for a club (print / PDF) ---------- */
function sheet(ids) {
  const s = db.site, list = ids.map(P).filter(Boolean);
  if (!list.length) return toast("Διάλεξε τουλάχιστον έναν παίκτη.");
  const page = p => {
    const rows = [["Height", p.ht && p.ht + " cm"], ["Age", age(p.born)], ["Nationality", p.nat], ["Current team", p.status === "free" ? "" : p.team], ["Video", p.video]].filter(x => x[1]);
    const stats = p.stats.ppg !== "" ? `<div class="st">${[["ppg", "Points"], ["rpg", "Rebounds"], ["apg", "Assists"], ["gp", "Games"]].map(([k, l]) => `<div><b>${esc(p.stats[k] === "" ? "–" : p.stats[k])}</b>${l}</div>`).join("")}</div>${p.stats.season ? `<small>Season ${esc(p.stats.season)}</small>` : ""}` : "";
    return `<article class="page" lang="en"><div class="bar"><img src="${LOGO}" alt="Phenom Sports Services"><span>${[s.phone, s.email].filter(Boolean).map(esc).join("<br>") || "phenomsports.eu"}</span></div><div class="pb"><img src="${PH.img(p)}" alt=""><div><h2>${esc(p.n)}</h2><p class="k">${esc([POS[p.pos] || p.pos || GROUPS.find(g => g[0] === p.g)?.[1], p.status === "free" && "Available now"].filter(Boolean).join(", "))}</p><dl>${rows.map(([a, b]) => `<dt>${a}</dt><dd>${esc(b)}</dd>`).join("")}</dl>${stats}</div>${p.bio ? `<p class="bio">${esc(p.bio)}</p>` : ""}</div></article>`;
  };
  $("#sheet").innerHTML = `<div class="sbar"><span>Αυτό βλέπει η ομάδα. Δεν έχει συμβόλαια, ποσά ή σημειώσεις.</span><div class="row"><button class="b" type="button" data-act="closeSheet">Κλείσιμο</button><button class="b pri" type="button" data-act="print">Εκτύπωση ή PDF</button></div></div>` + list.map(page).join("");
  $("#sheet").hidden = false; $("#sheet").scrollTop = 0; $("#sheet .pri").focus();
}
const download = (name, text, type) => { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([text], { type })); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5e3); };
const ticked = b => $$("input:checked", b.closest("[data-need]")).map(i => i.value);
const gone = (k, id) => { drop(k, id); save("Διαγράφηκε"); render(1); };

/* ---------- actions ---------- */
const A = {
  menu() { const on = $("#side").classList.toggle("on"); $(".menu").setAttribute("aria-expanded", on); },
  tab(b) { tab = b.dataset.t; render(1); $(`[data-t="${tab}"]`).focus({ preventScroll: true }); },
  newPlayer(b) {
    const m = by("msgs", b.dataset.msg);
    dlg("Νέος παίκτης ή προπονητής", F("n", "Ονοματεπώνυμο", m?.name || "", { wide: 1 }) + F("g", "Κατηγορία", "", { list: opts(Object.entries(GR), m?.who === "Coach" ? "coaches" : "guards") }) + F("status", "Κατάσταση", "", { list: stopts("free") }), v => {
      if (!v.n) return "Γράψε το όνομα.";
      const p = PH.mk({ ...v, id: uid("x"), f: "", vis: false, email: m?.email || "", notes: m ? [{ d: day(0), t: "Από το site: " + m.text }] : [] });
      db.players.unshift(p); if (m) m.read = true;
      tab = "info"; location.hash = "player/" + p.id; save("Δημιουργήθηκε. Δεν φαίνεται ακόμα στο site.");
    }, { ok: "Δημιουργία" });
  },
  delPlayer(b) { const p = P(b.dataset.id); ask(`Διαγραφή: ${esc(p.n)}`, "Σβήνεται ο φάκελος μαζί με τις προτάσεις και τις προμήθειές του. Αν θέλεις μόνο να μη φαίνεται στο site, κλείσε τον διακόπτη «Φαίνεται στο site».", () => { drop("players", p.id); delete db.track[p.id]; ["offers", "pays", "games"].forEach(k => db[k] = db[k].filter(x => x.pid !== p.id)); save("Διαγράφηκε"); location.hash = "players"; }); },
  sheet(b) { sheet([b.dataset.id]); },
  closeSheet() { $("#sheet").hidden = true; },
  print() { window.print(); },
  needSheet(b) { sheet(ticked(b)); },
  needOffers(b) {
    const n = by("needs", b.dataset.id), all = ticked(b), ids = all.filter(id => !db.offers.some(o => o.pid === id && o.club === n.club && o.stage < 3));
    if (!all.length) return toast("Διάλεξε τουλάχιστον έναν παίκτη.");
    if (!ids.length) return toast("Υπάρχει ήδη ανοιχτή πρόταση με αυτή την ομάδα.");
    ids.forEach(pid => db.offers.push({ id: uid("o"), pid, club: n.club, league: n.league, amt: "", stage: 0, next: day(2), note: "" }));
    save(ids.length === 1 ? "Άνοιξε 1 πρόταση" : `Άνοιξαν ${ids.length} προτάσεις`); location.hash = "offers";
  },
  offer(b) {
    const o = by("offers", b.dataset.id) || { pid: b.dataset.pid || "", club: "", league: "", amt: "", next: day(2), note: "" }, isNew = !o.id;
    dlg(isNew ? "Νέα πρόταση" : "Πρόταση", F("pid", "Παίκτης", "", { list: popts(o.pid), wide: 1 }) + F("club", "Ομάδα", o.club) + F("league", "Πρωτάθλημα", o.league) + F("amt", "Ποσό σεζόν (€)", o.amt, { type: "number" }) + F("next", "Επόμενη επαφή", o.next, { type: "date" }) + F("note", "Σημείωση", o.note, { type: "area", wide: 1 }), v => {
      if (!v.pid || !v.club) return "Διάλεξε παίκτη και γράψε την ομάδα.";
      if (isNew) db.offers.push({ ...v, id: uid("o"), stage: 0 }); else Object.assign(o, v);
      save(); render(1);
    }, isNew ? {} : { del: () => gone("offers", o.id) });
  },
  need(b) {
    const m = by("msgs", b.dataset.msg), n = by("needs", b.dataset.id) || { club: m?.name || "", league: "", g: "guards", ht: "", budget: "", by: day(7), note: m?.text || "" }, isNew = !n.id;
    dlg(isNew ? "Νέο αίτημα ομάδας" : "Αίτημα ομάδας", F("club", "Ομάδα", n.club) + F("league", "Πρωτάθλημα", n.league) + F("g", "Τι ψάχνει", "", { list: opts(Object.entries(GR), n.g) }) + F("ht", "Ελάχιστο ύψος (εκ.)", n.ht, { type: "number" }) + F("budget", "Μέχρι ποσό (€)", n.budget, { type: "number" }) + F("by", "Θέλει απάντηση έως", n.by, { type: "date" }) + F("note", "Σημείωση", n.note, { type: "area", wide: 1 }), v => {
      if (!v.club) return "Γράψε την ομάδα.";
      if (isNew) db.needs.unshift({ ...v, id: uid("n") }); else Object.assign(n, v);
      if (m) m.read = true; save();
      if (location.hash === "#needs") render(1); else location.hash = "needs";
    });
  },
  delNeed(b) { ask("Διαγραφή αιτήματος", "Το αίτημα της ομάδας σβήνεται οριστικά.", () => gone("needs", b.dataset.id)); },
  pay(b) {
    const x = by("pays", b.dataset.id) || { pid: b.dataset.pid || "", label: "", due: day(0), amt: "" }, isNew = !x.id;
    dlg(isNew ? "Νέα προμήθεια" : "Προμήθεια", F("pid", "Παίκτης", "", { list: popts(x.pid), wide: 1 }) + F("label", "Περιγραφή", x.label) + F("amt", "Ποσό (€)", x.amt, { type: "number" }) + F("due", "Πληρωτέα", x.due, { type: "date" }), v => {
      if (!v.pid || !v.amt || !v.due) return "Συμπλήρωσε παίκτη, ποσό και ημερομηνία.";
      if (isNew) db.pays.push({ ...v, id: uid("p"), paid: "" }); else Object.assign(x, v);
      save(); render(1);
    }, isNew ? {} : { del: () => gone("pays", x.id) });
  },
  paid(b) { const x = by("pays", b.dataset.id); x.paid = x.paid ? "" : day(0); save(x.paid ? "Σημειώθηκε ως πληρωμένη" : "Έγινε αναίρεση"); render(1); },
  split(b) {
    const p = P(b.dataset.id), c = p.contract;
    if (!c.salary || !c.fee) return toast("Συμπλήρωσε πρώτα αποδοχές και ποσοστό προμήθειας.");
    dlg("Δόσεις προμήθειας", F("parts", "Πλήθος", "", { list: opts(PARTS, 2) }) + F("from", "Πρώτη δόση", day(0), { type: "date" }), v => { if (!v.from) return "Διάλεξε ημερομηνία."; split(p, +v.parts, v.from); save("Μπήκαν οι δόσεις"); render(1); }, { ok: "Δημιουργία", text: `Σύνολο ${eur(c.salary * c.fee / 100)}, δηλαδή ${c.fee}% στα ${eur(c.salary)}. Προστίθενται σε όσες υπάρχουν ήδη.` });
  },
  delDoc(b) { P(b.dataset.id).docs.splice(+b.dataset.i, 1); save("Διαγράφηκε"); render(1); },
  delNote(b) { P(b.dataset.id).notes.splice(+b.dataset.i, 1); save("Διαγράφηκε"); render(1); },
  delTask(b) { gone("tasks", b.dataset.id); },
  toggleRead(b) { const m = by("msgs", b.dataset.id); m.read = !m.read; save(); render(1); },
  delMsg(b) { ask("Διαγραφή μηνύματος", "Το μήνυμα σβήνεται οριστικά.", () => gone("msgs", b.dataset.id)); },
  news(b) {
    const n = by("news", b.dataset.id) || { t: "", x: "", d: day(0) }, isNew = !n.id;
    dlg(isNew ? "Νέα ανακοίνωση" : "Ανακοίνωση", F("t", "Τίτλος στα αγγλικά", n.t, { wide: 1 }) + F("d", "Ημερομηνία", n.d, { type: "date" }) + F("x", "Κείμενο στα αγγλικά", n.x, { type: "area", wide: 1 }), v => {
      if (!v.t || !v.d) return "Γράψε τίτλο και ημερομηνία.";
      if (isNew) db.news.unshift({ ...v, id: uid("w"), pub: false }); else Object.assign(n, v);
      db.news.sort((a, c) => a.d < c.d ? 1 : a.d > c.d ? -1 : 0);
      save(isNew ? "Αποθηκεύτηκε ως πρόχειρο" : ""); render(1);
    });
  },
  pub(b) { const n = by("news", b.dataset.id); n.pub = !n.pub; save(n.pub ? "Δημοσιεύτηκε στο site" : "Αποσύρθηκε από το site"); render(1); },
  delNews(b) { ask("Διαγραφή ανακοίνωσης", "Αν είναι δημοσιευμένη, σβήνεται και από το site.", () => gone("news", b.dataset.id)); },
  gameEnd(b) {
    const g = by("games", b.dataset.id); if (!needTo(g.pid)) return;
    Object.assign(g, { done: true, d: day(0), sent: now() }); addSeason(g); save("Το brief είναι έτοιμο"); render(1);
    const steps = [`Τελικό σκορ: ${score(g)}`, `Στατιστικά: ${line(g)}`, "Γράφτηκε το brief και η πρόταση για caption", "Ενημερώθηκαν τα στατιστικά στη σελίδα του στο site", `Email προς ${db.track[g.pid].to} (προσομοίωση)`];
    dlg("Τέλος αγώνα", `<ol class="steps w">${steps.map(x => `<li>${esc(x)}</li>`).join("")}</ol>`, () => { setTimeout(() => viewBrief(g)); }, { ok: "Δες το brief", text: "Έτσι θα τρέχει μόνο του, χωρίς να πατάει κανείς κάτι." });
    $$(".steps li").forEach((li, i) => setTimeout(() => li.classList.add("on"), 350 + i * 650));
  },
  gameSheet(b) {
    const g = by("games", b.dataset.id);
    dlg("Στατιστικά από φύλλο αγώνα", F("us", "Σκορ, " + esc(teamOf(g)), g.us, { type: "number" }) + F("them", "Σκορ, " + esc(g.opp), g.them, { type: "number" }) + STAT.map((n, i) => F("s" + i, n, g.s[i], { type: "number" })).join(""), v => {
      const s = STAT.map((_, i) => v["s" + i]), all = [...s, v.us, v.them];
      if (all.some(x => !Number.isInteger(x) || x < 0)) return "Συμπλήρωσε όλα τα πεδία με ακέραιους αριθμούς.";
      if ([1, 3, 5].some(i => s[i] > s[i + 1])) return "Τα εύστοχα δεν μπορεί να είναι περισσότερα από το σύνολο.";
      if (v.us === v.them) return "Ο αγώνας δεν μπορεί να λήξει ισόπαλος.";
      if (s[1] * 2 + s[3] * 3 + s[5] > v.us) return "Ο παίκτης έχει περισσότερους πόντους από την ομάδα του.";
      Object.assign(g, { s, us: v.us, them: v.them, done: true, d: day(0) }); addSeason(g); save("Το brief είναι έτοιμο για έλεγχο"); render(1);
    }, { ok: "Σωστά, φτιάξε brief", text: "Για λίγκες χωρίς αυτόματα στατιστικά: ανεβαίνει φωτογραφία ή PDF, το AI διαβάζει τους αριθμούς και εσύ τους ελέγχεις. Εδώ είναι συμπληρωμένοι από δείγμα." });
  },
  briefView(b) { viewBrief(by("games", b.dataset.id)); },
  briefSend(b) { const g = by("games", b.dataset.id); if (!needTo(g.pid)) return; g.sent = now(); $("#sheet").hidden = true; save("Σημειώθηκε ως σταλμένο (προσομοίωση)"); render(1); },
  briefCopy(b) { const c = brief(by("games", b.dataset.id)).cap; (navigator.clipboard ? navigator.clipboard.writeText(c) : Promise.reject()).then(() => toast("Αντιγράφηκε το caption"), () => toast("Δεν αντιγράφηκε. Πάρε το από την προεπισκόπηση.")); },
  briefEdit(b) { const g = by("games", b.dataset.id), x = brief(g); dlg("Επεξεργασία brief", F("title", "Τίτλος", x.title, { wide: 1 }) + F("text", "Κείμενο", x.text, { type: "area", wide: 1 }) + F("cap", "Caption για Instagram", x.cap, { type: "area", wide: 1 }), v => { ["title", "text", "cap"].forEach(k => { if (v[k] !== x[k]) g[k] = v[k]; }); save(); render(1); }, { text: "Αν αδειάσεις ένα πεδίο, ξαναγράφεται αυτόματα από τα στατιστικά." }); },
  track(b) {
    const id = b.dataset.id, t = db.track[id] || { on: true, src: "api", to: "designer@example.com", rcpt: "", lang: "el" };
    dlg(id ? `Παρακολούθηση: ${esc(P(id).n)}` : "Προσθήκη παίκτη", (id ? "" : F("pid", "Παίκτης", "", { list: '<option value="">Διάλεξε</option>' + opts(db.players.filter(p => p.g !== "coaches" && !db.track[p.id]).map(p => [p.id, p.n + (p.sample ? " (δείγμα)" : "")])), wide: 1 })) + F("on", "Κατάσταση", "", { list: opts([["1", "Ενεργή"], ["", "Σε παύση"]], t.on ? "1" : "") }) + F("src", "Στατιστικά", "", { list: opts(Object.entries(SRC), t.src) }) + F("to", "Email συνεργάτη για τα post", t.to, { wide: 1 }) + F("rcpt", "Παραλήπτες μηνιαίου email", t.rcpt, { type: "area", wide: 1, hint: "Χώρισέ τους με κόμμα" }) + F("lang", "Γλώσσα μηνιαίου email", "", { list: opts([["el", "Ελληνικά"], ["en", "Αγγλικά"]], t.lang) }), v => {
      const pid = id || v.pid; if (!pid) return "Διάλεξε παίκτη.";
      if (!okMail(v.to) || rc(v.to).length > 1) return "Το email του συνεργάτη δεν είναι σωστό.";
      if (!okMail(v.rcpt)) return "Κάποιο email παραλήπτη δεν είναι σωστό.";
      db.track[pid] = { on: !!v.on, src: v.src, to: v.to, rcpt: rc(v.rcpt).join(", "), lang: v.lang }; save(); render(1);
    }, db.track[id] ? { del: () => { delete db.track[id]; save("Σταμάτησε η παρακολούθηση"); render(1); } } : {});
  },
  mtab(b) { mtab = b.dataset.t; render(1); $(`[data-t="${mtab}"]`).focus({ preventScroll: true }); },
  mView(b) { viewMonth(b.dataset.id, b.dataset.m); },
  mOk(b) { const { id, m } = b.dataset; if (!rc(db.track[id].rcpt).length) return toast("Όρισε πρώτα παραλήπτες."); db.months[id + "|" + m] = { ok: true }; $("#sheet").hidden = true; save("Εγκρίθηκε. Φεύγει " + dt(nextFirst(m))); render(1); },
  mAll() { Object.keys(db.track).forEach(id => { const s = mstate(id, msel); if (P(id) && sum(id, msel).l.length && !s.sent && rc(db.track[id].rcpt).length) db.months[id + "|" + msel] = { ok: true }; }); save("Εγκρίθηκαν. Φεύγουν " + dt(nextFirst(msel))); render(1); },
  letter(b) {
    const l = by("letters", b.dataset.id) || { subj: "", list: "clubs", text: "", perf: true }, isNew = !l.id;
    dlg(isNew ? "Νέο newsletter" : "Newsletter", F("subj", "Θέμα στα αγγλικά", l.subj, { wide: 1 }) + F("list", "Λίστα", "", { list: opts(Object.entries(LISTS), l.list) }) + F("perf", "Καλύτερες εμφανίσεις εβδομάδας", "", { list: opts([["1", "Ναι"], ["", "Όχι"]], l.perf ? "1" : "") }) + F("text", "Εισαγωγή στα αγγλικά", l.text, { type: "area", wide: 1 }), v => {
      if (!v.subj) return "Γράψε θέμα."; v.perf = !!v.perf;
      if (isNew) db.letters.unshift({ ...v, id: uid("l"), sent: "" }); else Object.assign(l, v); save(isNew ? "Αποθηκεύτηκε ως πρόχειρο" : ""); render(1);
    });
  },
  letterView(b) { viewLetter(by("letters", b.dataset.id)); },
  letterSend(b) { by("letters", b.dataset.id).sent = now(); $("#sheet").hidden = true; save("Σημειώθηκε ως σταλμένο (προσομοίωση)"); render(1); },
  delLetter(b) { ask("Διαγραφή newsletter", "Σβήνεται από τη λίστα.", () => gone("letters", b.dataset.id)); },
  backup() { download(`phenom-${day(0)}.json`, JSON.stringify(db, null, 1), "application/json"); },
  csv() {
    const c = v => { v = String(v ?? ""); if (/^[=+\-@]/.test(v)) v = "'" + v; return `"${v.replace(/"/g, '""')}"`; };
    const rows = [["Όνομα", "Κατηγορία", "Θέση", "Ύψος", "Γέννηση", "Κατάσταση", "Ομάδα", "Πρωτάθλημα", "Λήξη συμβολαίου", "Στο site"], ...filtered().map(p => [p.n, GR[p.g], p.pos, p.ht, dt(p.born), (ST[p.status] || ST[""])[0], p.team, p.league, dt(p.contract.end), p.vis ? "Ναι" : "Όχι"])];
    download(`phenom-players-${day(0)}.csv`, "﻿" + rows.map(r => r.map(c).join(";")).join("\r\n"), "text/csv;charset=utf-8");
  },
  reset() { dlg("Επαναφορά demo", "", () => { PH.reset(); db = PH.load(); render(); toast("Το demo γύρισε στην αρχή"); }, { ok: "Επαναφορά", text: "Σβήνονται όσα άλλαξες σε αυτόν τον browser και επιστρέφουν τα αρχικά δεδομένα." }); }
};

/* ---------- events ---------- */
const closeSide = () => { $("#side").classList.remove("on"); $(".menu").setAttribute("aria-expanded", false); };
document.addEventListener("click", e => {
  const b = e.target.closest("button[data-act]");
  if (b) { if (b.dataset.act !== "menu") closeSide(); return A[b.dataset.act](b); }
  const r = e.target.closest("[data-read]"); if (r) { by("msgs", r.dataset.read).read = true; save("Σημειώθηκε ως διαβασμένο"); setTimeout(() => render(1), 100); }
  if (e.target.closest(".side a") || !e.target.closest(".side")) closeSide();
  if (!e.target.closest(".find") || e.target.closest("#hits a")) $("#hits").hidden = true;
});
document.addEventListener("change", e => {
  const t = e.target, act = t.dataset.act;
  if (act === "vis") { P(t.dataset.id).vis = t.checked; return save(t.checked ? "Φαίνεται στο site" : "Κρύφτηκε από το site"); }
  if (act === "task") { by("tasks", t.dataset.id).done = t.checked; save(); return render(1); }
  if (act === "mSel") { msel = t.value; return render(1); }
  if (act === "mCheck") { db.mailset.check = t.checked; save(); return render(1); }
  if (act === "mHour") { if (t.value) { db.mailset.hour = t.value; save(); } return; }
  if (act === "stage") return stage(by("offers", t.dataset.id), +t.value);
  if (t.dataset.flt) { flt[t.dataset.flt] = t.value; $("#plist").innerHTML = plist(); return; }
  if (t.matches("[data-photo]")) return photo(t);
  const auto = t.closest("[data-auto]"); if (!auto || !t.dataset.k) return;
  const isP = auto.dataset.auto === "player", o = isP ? P(auto.dataset.id) : db.site, k = t.dataset.k; let v = val(t);
  if (k === "n" && !v) { t.value = o.n; return toast("Το όνομα δεν μπορεί να μείνει κενό."); }
  if (t.type === "url" && v && !PH.url(v)) v = t.value = "https://" + v;
  if (t.type === "email" && v && !t.checkValidity()) return toast("Το email δεν είναι σωστό και δεν αποθηκεύτηκε.");
  if (t.dataset.split) v = v.split(t.dataset.split === "p" ? /\n\s*\n/ : /\n/).map(x => x.trim()).filter(Boolean);
  set(o, k, v); save();
  // refresh labels that depend on these fields, after focus has moved to the next field
  if (isP && /^(status|g|n|team|agr|contract\.end)$/.test(k)) setTimeout(() => { if (document.activeElement?.dataset?.photo != null) return; const a = document.activeElement?.dataset?.k; render(1); if (a) $(`#view [data-k="${a}"]`)?.focus({ preventScroll: true }); });
});
document.addEventListener("input", e => {
  if (e.target.dataset.flt === "q") { flt.q = e.target.value; $("#plist").innerHTML = plist(); }
  if (e.target.id === "find") {
    const q = fold(e.target.value.trim()), l = q ? db.players.filter(p => fold(p.n).includes(q)).slice(0, 7) : [];
    $("#hits").hidden = !q;
    $("#hits").innerHTML = l.map(p => `<a href="#player/${p.id}"><img class="ph" src="${PH.img(p)}" alt="">${esc(p.n)}${smp(p)}</a>`).join("") || "<p>Δεν βρέθηκε κανείς με αυτό το όνομα.</p>";
  }
});
document.addEventListener("submit", e => {
  const f = e.target, k = f.dataset.form; if (!k) return;
  e.preventDefault();
  const v = Object.fromEntries(new FormData(f)), p = P(f.dataset.id); v.t = v.t.trim(); if (!v.t) return;
  if (k === "task") db.tasks.push({ id: uid("t"), t: v.t, due: v.due, done: false });
  if (k === "doc") p.docs.push({ t: v.t, exp: v.exp });
  if (k === "note") p.notes.unshift({ d: day(0), t: v.t });
  save("Προστέθηκε"); render(1);
});
document.addEventListener("keydown", e => {
  const open = !$("#scrim").hidden;
  if (e.key === "Escape") { if (open) close(); else if (!$("#sheet").hidden) $("#sheet").hidden = true; else { closeSide(); $("#hits").hidden = true; } }
  if (e.key === "Enter" && e.target.id === "find") { const a = $("#hits a"); if (a) { a.click(); e.target.value = ""; } }
  if (e.key === "Tab" && open) {
    const l = $$("button,input,select,textarea", $("#dlg")), a = l[0], z = l[l.length - 1];
    if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
  }
});
let drag;
document.addEventListener("dragstart", e => { const c = e.target.closest?.(".of"); if (c) { drag = c.dataset.id; e.dataTransfer.setData("text/plain", drag); } });
document.addEventListener("dragover", e => { const c = e.target.closest?.(".col"); $$(".col.over").forEach(x => { if (x !== c) x.classList.remove("over"); }); if (c && drag) { e.preventDefault(); c.classList.add("over"); } });
document.addEventListener("drop", e => { const c = e.target.closest?.(".col"); if (c && drag) { e.preventDefault(); const o = by("offers", drag); drag = null; stage(o, +c.dataset.stage); } });
document.addEventListener("dragend", () => { drag = null; $$(".col.over").forEach(x => x.classList.remove("over")); });

// Crop to the card's ratio and shrink, so photos from a phone fit in the browser's storage.
async function photo(t) {
  const file = t.files[0], p = P(location.hash.split("/")[1]); if (!file || !p) return;
  try {
    const bm = await createImageBitmap(file), r = 500 / 540, w = Math.min(bm.width, bm.height * r), h = w / r, c = document.createElement("canvas");
    c.width = 500; c.height = 540; c.getContext("2d").drawImage(bm, (bm.width - w) / 2, (bm.height - h) / 4, w, h, 0, 0, 500, 540);
    const old = p.img; p.img = c.toDataURL("image/jpeg", .82); if (!save("Άλλαξε η φωτογραφία")) p.img = old; render(1);
  } catch (e) { toast("Δεν άνοιξε το αρχείο. Δοκίμασε JPG ή PNG."); }
}

function render(keep) {
  const [v, a] = (location.hash.slice(1) || "home").split("/"), y = scrollY, kx = $(".kan")?.scrollLeft;
  $("#view").innerHTML = (Object.hasOwn(V, v) ? V[v] : V.home)(a); nav();
  document.title = ($("#view h1").firstChild?.textContent || "Διαχείριση") + " · Phenom";
  if (keep) { scrollTo(0, y); if (kx && $(".kan")) $(".kan").scrollLeft = kx; }
}
addEventListener("hashchange", () => { $("#sheet").hidden = true; render(); scrollTo(0, 0); });
addEventListener("storage", e => { if (e.key !== PH.KEY) return; db = PH.load(); if ($("#scrim").hidden && !document.activeElement?.dataset?.k) render(1); else nav(); });
render();
})();
