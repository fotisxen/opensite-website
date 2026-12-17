/* Rigopoulos CRM · διαχείριση των 2 sites: σελίδες & κείμενα, φωτογραφίες, προϊόντα, προσφορές */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const C = new Proxy({}, { get:(_, k) => window.__crm[k] }), R = window.RGCMS, esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const SITES = {
  ekkl: { name:"Εκκλησιαστικά", base:"../rigopoulos-ekklisiastika/", ext:"jpg", pages:[["demo","Αρχική"],["naos","Για τον ναό"],["spiti","Για το σπίτι"],["epargyrosi","Επαργύρωση"],["prosfora","Αίτημα προσφοράς"]] },
  jewel:{ name:"Κοσμήματα", base:"./", ext:"webp", pages:[["demo","Αρχική"],["monopetra","Μονόπετρα"]] }
};
let site = "ekkl", page = "demo", draft = null, dirty = false;
const clone = o => JSON.parse(JSON.stringify(o));
const load = () => { draft = clone(R.get(site)); dirty = false; };
const abs = src => !src ? "" : /^(data:|https?:)/.test(src) ? src : new URL(src, new URL(SITES[site].base, location.href)).href;
const defaultsP = () => site === "ekkl" ? window.EK_DATA.P : window.RG_DATA.PCS;
const prods = () => draft.products || clone(defaultsP());
const pim = im => abs(R.imgSrc(im, SITES[site].ext));
const save = (msg) => { try{ R.set(site, draft); dirty = false; C.toast(msg || "Αποθηκεύτηκε · φαίνεται ήδη στο site"); return true; }catch(e){ C.toast("Δεν χωράει άλλη φωτογραφία στο demo (όριο browser). Σβήστε μια ανεβασμένη."); return false; } };
const siteSw = () => `<div class="sw">${Object.entries(SITES).map(([k,v])=>`<button class="${k===site?"on":""}" data-cs="${k}">${v.name}</button>`).join("")}</div>`;
const bindSw = () => $$("[data-cs]").forEach(b => b.onclick = () => { if(dirty && !confirm("Έχετε αλλαγές που δεν αποθηκεύτηκαν. Να χαθούν;")) return; site = b.dataset.cs; page = "demo"; load(); C.render(); });

/* φόρτωση σελίδων για να βρούμε τα αρχικά κείμενα */
const cache = {};
async function scanPage(s, p){
  const k = s + "/" + p; if(cache[k]) return cache[k];
  const html = await (await fetch(SITES[s].base + p + ".html", { cache:"no-store" })).text();
  const doc = new DOMParser().parseFromString(html, "text/html");
  return cache[k] = R.scan(doc, p);
}
async function library(){
  const set = new Set();
  for(const [p] of SITES[site].pages){ (await scanPage(site, p)).fields.filter(f=>f.type==="img").forEach(f => set.add(f.val)); }
  defaultsP().forEach(x => set.add(R.imgSrc(x.im, SITES[site].ext)));
  return [...set];
}
const resize = file => new Promise((ok, no) => { const fr = new FileReader(); fr.onload = () => { const im = new Image(); im.onload = () => { const m = 1500, k = Math.min(1, m / Math.max(im.width, im.height)); const c = document.createElement("canvas"); c.width = Math.round(im.width*k); c.height = Math.round(im.height*k); c.getContext("2d").drawImage(im, 0, 0, c.width, c.height); ok(c.toDataURL("image/jpeg", .8)); }; im.onerror = no; im.src = fr.result; }; fr.readAsDataURL(file); });
/* επιλογή φωτογραφίας: ανέβασμα ή βιβλιοθήκη */
async function pickImage(cb){
  const lib = await library();
  C.openDr(`<h2>Επιλογή φωτογραφίας</h2><p style="font-size:13px;color:var(--mute)">${SITES[site].name}</p>`,
    `<label class="btn p" style="cursor:pointer;margin-bottom:16px">Ανέβασμα από τον υπολογιστή / κινητό<input type="file" accept="image/*" id="upF" hidden></label>
     <p style="font-size:12.5px;color:var(--mute);margin-bottom:14px">Ή διαλέξτε από τις φωτογραφίες του site:</p>
     <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px">${lib.map(s=>`<button data-lib="${esc(s)}" style="aspect-ratio:1;overflow:hidden;border-radius:6px;border:1px solid var(--line)"><img src="${esc(abs(s))}" alt="" style="width:100%;height:100%;object-fit:cover" loading="lazy"></button>`).join("")}</div>`);
  $("#upF").onchange = async e => { const f = e.target.files[0]; if(!f) return; const d = await resize(f); C.closeDr(); cb(d); };
  $$("[data-lib]").forEach(b => b.onclick = () => { C.closeDr(); cb(b.dataset.lib); });
}

/* ---------- Σελίδες & κείμενα ---------- */
function pagesView(){
  return `<div class="top"><div><h1>Σελίδες & κείμενα</h1><p>Αλλάξτε οποιοδήποτε κείμενο ή φωτογραφία. Βλέπετε την αλλαγή δεξιά καθώς γράφετε.</p></div><div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center">${siteSw()}</div></div>
  <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:14px">${SITES[site].pages.map(([k,t])=>`<button class="btn ${k===page?"p":""}" data-pg="${k}">${t}</button>`).join("")}</div>
  <div class="cmsg"><div id="cmsF"><p class="empty">Φόρτωση…</p></div>
  <div class="cmsP"><div class="cmsBar"><span>Προεπισκόπηση · ${SITES[site].pages.find(p=>p[0]===page)[1]}</span><a href="${SITES[site].base}${page}.html" target="_blank">Άνοιγμα ↗</a></div><iframe id="pv" src="${SITES[site].base}${page}.html?cms=1" title="Προεπισκόπηση"></iframe></div></div>
  <div class="cmsSave" id="cmsSave"><span id="cmsDirty">Καμία αλλαγή</span><div style="display:flex;gap:8px"><button class="btn" id="cmsUndo">Ακύρωση</button><button class="btn g" id="cmsGo">Αποθήκευση & δημοσίευση</button></div></div>`;
}
const pvDoc = () => { try{ return $("#pv").contentDocument; }catch(e){ return null; } };
const mark = () => { dirty = true; const d = $("#cmsDirty"); if(d){ d.textContent = "Υπάρχουν αλλαγές που δεν αποθηκεύτηκαν"; d.style.color = "var(--warn)"; } };
async function pagesBind(){
  $$("[data-pg]").forEach(b => b.onclick = () => { if(dirty && !confirm("Έχετε αλλαγές που δεν αποθηκεύτηκαν. Να χαθούν;")) return; page = b.dataset.pg; load(); C.render(); });
  $("#cmsGo").onclick = () => { const w = $("#pv").contentWindow; if(w) w.__cmsLive = true; if(save()){ $("#cmsDirty").textContent = "Όλα αποθηκευμένα"; $("#cmsDirty").style.color = "var(--ok)"; } };
  $("#cmsUndo").onclick = () => { load(); C.render(); };
  const r = await scanPage(site, page), box = $("#cmsF"); if(!box) return;
  const fx = key => { const d = pvDoc(); return d && d.querySelector(`[data-cms-key="${key}"]`); };
  /* η προεπισκόπηση δείχνει και τις αλλαγές που δεν αποθηκεύτηκαν ακόμα */
  const syncPv = () => { const d = pvDoc(); if(!d) return; d.defaultView.__cmsLive = true;
    r.fields.forEach(f => { const e = fx(f.key); if(!e) return; const v = draft.t[f.key] ?? f.val; if(f.type === "img") e.src = abs(v); else e.innerHTML = R.md(v); });
    r.sections.forEach(s => { const e = d.querySelector(`[data-cms-sec="${s.key}"]`); if(e) e.style.display = draft.hide.includes(s.key) ? "none" : ""; }); };
  $("#pv").addEventListener("load", syncPv); syncPv();
  box.innerHTML = r.sections.filter(s => s.n || true).map(s => {
    const fs = r.fields.filter(f => f.sec === s.key), hid = draft.hide.includes(s.key);
    return `<div class="card cmsS${hid?" off":""}" data-sk="${s.key}"><h3><span>${esc(s.title)}</span><label class="tg"><input type="checkbox" data-hide="${s.key}" ${hid?"":"checked"}> Εμφανίζεται</label></h3>
    ${fs.length ? fs.map(f => { const v = draft.t[f.key] ?? f.val, ch = draft.t[f.key] != null;
      return f.type === "img"
        ? `<div class="fld" data-k="${f.key}"><span class="fl">${f.kind}${ch?' <i class="chg">αλλαγμένο</i>':""}</span><div class="imgf"><img src="${esc(abs(v))}" alt=""><div><button class="btn" data-img="${f.key}">Αλλαγή φωτογραφίας</button>${ch?`<button class="btn" data-rst="${f.key}">Επαναφορά</button>`:""}</div></div></div>`
        : `<div class="fld" data-k="${f.key}"><span class="fl">${f.kind}${ch?' <i class="chg">αλλαγμένο</i>':""}${ch?` <button class="rs" data-rst="${f.key}">επαναφορά</button>`:""}</span><textarea data-t="${f.key}" rows="${Math.min(6, Math.max(1, Math.ceil(v.length/62) + (v.match(/\n/g)||[]).length))}">${esc(v)}</textarea></div>`; }).join("")
      : `<p style="font-size:13px;color:var(--mute)">Η ενότητα συμπληρώνεται αυτόματα (κατάλογος, φόρμα ή αντίστροφη μέτρηση).</p>`}</div>`; }).join("")
    + `<p style="font-size:12.5px;color:var(--mute);margin:6px 2px 80px">Συμβουλή: <b>**έντονα**</b> και <i>*πλάγια*</i>. Νέα γραμμή με Enter.</p>`;
  const def = Object.fromEntries(r.fields.map(f => [f.key, f.val]));
  $$("[data-t]", box).forEach(t => {
    t.oninput = () => { const k = t.dataset.t; if(t.value === def[k]) delete draft.t[k]; else draft.t[k] = t.value; const e = fx(k); if(e) e.innerHTML = R.md(t.value); mark(); };
    t.onfocus = () => { const e = fx(t.dataset.t); if(!e) return; e.scrollIntoView({ block:"center", behavior:"smooth" }); e.style.outline = "2px solid #b08d4a"; e.style.outlineOffset = "4px"; setTimeout(() => e.style.outline = "", 1600); };
  });
  $$("[data-img]", box).forEach(b => b.onclick = () => pickImage(src => { draft.t[b.dataset.img] = src; const e = fx(b.dataset.img); if(e) e.src = abs(src); mark(); C.render(); }));
  $$("[data-rst]", box).forEach(b => b.onclick = () => { const k = b.dataset.rst; delete draft.t[k]; const e = fx(k); if(e){ if(e.tagName==="IMG") e.src = abs(def[k]); else e.innerHTML = R.md(def[k]); } mark(); C.render(); });
  $$("[data-hide]", box).forEach(c => c.onchange = () => { const k = c.dataset.hide; draft.hide = draft.hide.filter(x => x !== k); if(!c.checked) draft.hide.push(k); const d = pvDoc(), e = d && d.querySelector(`[data-cms-sec="${k}"]`); if(e){ e.style.display = c.checked ? "" : "none"; if(c.checked) e.scrollIntoView({block:"start"}); } c.closest(".cmsS").classList.toggle("off", !c.checked); mark(); });
  if(dirty){ mark(); }
}

/* ---------- Προϊόντα ---------- */
const catsOf = g => site === "ekkl" ? window.EK_DATA.CATS[g] : [["mono","Μονόπετρα"],["ring","Δαχτυλίδια"],["brace","Βραχιόλια"]];
const catName = p => { const all = site === "ekkl" ? [...window.EK_DATA.CATS.naos, ...window.EK_DATA.CATS.spiti] : catsOf(); return (all.find(c => c[0] === p.c) || ["", p.c])[1]; };
const eur = n => (+n||0).toLocaleString("el-GR") + " €";
function prodView(){
  const L = prods();
  return `<div class="top"><div><h1>Προϊόντα βιτρίνας</h1><p>${L.length} κομμάτια · ${L.filter(p=>p.hide).length} κρυφά. Ό,τι αλλάζετε εμφανίζεται αμέσως στο site.</p></div><div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center"><button class="btn g" id="pNew">+ Νέο προϊόν</button>${siteSw()}</div></div>
  <div class="card" style="padding:6px 10px"><table class="rsp"><thead><tr><th></th><th>Όνομα</th><th>Κατηγορία</th><th>${site==="ekkl"?"Τιμή":"Στοιχεία"}</th><th>Στο site</th><th></th></tr></thead><tbody>${L.map((p,i)=>`<tr${p.hide?' style="opacity:.5"':""}><td style="width:64px"><img src="${esc(pim(p.im))}" alt="" style="width:52px;height:52px;object-fit:cover;border-radius:6px"></td><td><b>${esc(p.n)}</b>${p.sale?' <span class="tag" style="background:#f6e3e5;color:var(--por)">Προσφορά</span>':""}</td><td>${esc(catName(p))}</td><td>${site==="ekkl" ? (p.p ? (p.sale?`<s style="color:var(--mute)">${eur(p.p)}</s> <b>${eur(p.sale)}</b>`:"από "+eur(p.p)) : "μετά από μελέτη") : esc((p.sp||[]).map(x=>x[1]).slice(0,2).join(" · "))}</td><td><label class="tg"><input type="checkbox" data-vis="${i}" ${p.hide?"":"checked"}> ${p.hide?"Κρυφό":"Εμφανίζεται"}</label></td><td style="text-align:right"><button class="btn" data-ed="${i}">Επεξεργασία</button></td></tr>`).join("")}</tbody></table></div>
  ${draft.products?`<p style="margin-top:6px"><button class="btn" id="pReset">Επαναφορά αρχικού καταλόγου</button></p>`:""}`;
}
function prodBind(){
  $("#pNew").onclick = () => editProd(-1);
  $$("[data-ed]").forEach(b => b.onclick = () => editProd(+b.dataset.ed));
  $$("[data-vis]").forEach(c => c.onchange = () => { const L = prods(); L[+c.dataset.vis].hide = !c.checked; draft.products = L; save(c.checked ? "Εμφανίζεται στο site" : "Κρύφτηκε από το site"); C.render(); });
  const r = $("#pReset"); if(r) r.onclick = () => { if(!confirm("Να επανέλθει ο αρχικός κατάλογος;")) return; draft.products = null; save("Ο κατάλογος επανήλθε"); C.render(); };
}
function editProd(i){
  const L = prods(), isNew = i < 0;
  const p = isNew ? (site === "ekkl" ? { id:"c"+Date.now(), g:"naos", c:"skevi", im:"e10", n:"", p:0, m:"se", d:"", sp:[] } : { im:"solitaire", n:"", c:"mono", sp:[] }) : clone(L[i]);
  if(!p.id) p.id = "j" + Date.now();
  const draw = () => {
    const E = site === "ekkl";
    C.openDr(`<p style="font-size:12px;color:var(--mute)">${SITES[site].name}</p><h2>${isNew ? "Νέο προϊόν" : esc(p.n)}</h2>`,
    `<div class="imgf" style="margin-bottom:16px"><img id="peIm" src="${esc(pim(p.im))}" alt="" style="width:120px;height:140px"><div><button class="btn" id="peImB">Αλλαγή φωτογραφίας</button></div></div>
    <div class="f"><label>Όνομα<input id="peN" value="${esc(p.n)}" placeholder="π.χ. Κανδήλι ναού ασημένιο"></label></div>
    <div class="f">${E?`<label>Για<select id="peG"><option value="naos" ${p.g==="naos"?"selected":""}>Τον ναό</option><option value="spiti" ${p.g==="spiti"?"selected":""}>Το σπίτι & δώρα</option></select></label>`:""}<label>Κατηγορία<select id="peC">${catsOf(p.g).map(([k,t])=>`<option value="${k}" ${k===p.c?"selected":""}>${t}</option>`).join("")}</select></label></div>
    ${E?`<div class="f"><label>Τιμή «από» (€) · 0 = μετά από μελέτη<input id="peP" type="number" min="0" value="${p.p||0}"></label><label>Τιμή προσφοράς (€) · κενό = χωρίς<input id="peS" type="number" min="0" value="${p.sale||""}"></label></div>
    <div class="f"><label style="flex:1 1 100%">Περιγραφή<textarea id="peD" rows="3">${esc(p.d)}</textarea></label></div>
    <p style="font-size:12px;color:var(--mute);margin-bottom:6px">Υλικά</p><div style="display:flex;gap:12px;flex-wrap:wrap;margin-bottom:14px">${Object.entries(window.EK_DATA.MAT).map(([k,t])=>`<label class="tg"><input type="checkbox" data-mt="${k}" ${p.m.includes(k)?"checked":""}> ${t}</label>`).join("")}</div>`
    :`<div class="f"><label>Πιστοποιητικό<select id="peCe">${[["","Κανένα"],["IGI","IGI"],["GIA","GIA"],["CERT","Πιστοποιημένο"]].map(([k,t])=>`<option value="${k}" ${(p.cert||"")===k?"selected":""}>${t}</option>`).join("")}</select></label></div>`}
    <div class="f"><label style="flex:1 1 100%">Χαρακτηριστικά (ένα ανά γραμμή, «Ετικέτα: τιμή»)<textarea id="peSp" rows="4" placeholder="Χρυσός: 18 καράτια">${esc((p.sp||[]).map(x=>x[0]+": "+x[1]).join("\n"))}</textarea></label></div>
    <label class="tg" style="margin-bottom:18px"><input type="checkbox" id="peH" ${p.hide?"":"checked"}> Εμφανίζεται στο site</label>
    <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn g" id="peGo">Αποθήκευση</button>${isNew?"":`<button class="btn" id="peDel" style="color:var(--bad)">Διαγραφή</button>`}</div>`);
    const G = $("#peG"); if(G) G.onchange = () => { p.g = G.value; p.c = catsOf(p.g)[0][0]; keep(); draw(); };
    $("#peImB").onclick = () => { keep(); pickImage(src => { p.im = src; draw(); }); };
    $("#peGo").onclick = () => { keep(); if(!p.n.trim()){ C.toast("Γράψτε όνομα"); return; } if(E && !p.m) p.m = "e"; const L2 = prods(); if(isNew) L2.unshift(p); else L2[i] = p; draft.products = L2; if(save(isNew ? "Το προϊόν προστέθηκε στο site" : "Αποθηκεύτηκε")){ C.closeDr(); C.render(); } };
    const D = $("#peDel"); if(D) D.onclick = () => { if(!confirm("Διαγραφή του προϊόντος;")) return; const L2 = prods(); L2.splice(i,1); draft.products = L2; save("Διαγράφηκε"); C.closeDr(); C.render(); };
  };
  const keep = () => {
    const v = id => { const e = $("#"+id); return e ? e.value : undefined; };
    p.n = v("peN") ?? p.n; p.c = v("peC") ?? p.c; p.hide = !$("#peH").checked;
    p.sp = (v("peSp")||"").split("\n").map(l => l.split(":")).filter(a => a[0].trim() && a.length > 1).map(a => [a[0].trim(), a.slice(1).join(":").trim()]);
    if(site === "ekkl"){ p.p = +v("peP") || 0; const s = +v("peS"); if(s) p.sale = s; else delete p.sale; p.d = v("peD"); p.m = $$("[data-mt]").filter(c=>c.checked).map(c=>c.dataset.mt).join("") || p.m; }
    else { const ce = v("peCe"); if(ce) p.cert = ce; else delete p.cert; }
  };
  draw();
}

/* ---------- Προσφορές ---------- */
const tg = (id, on, t) => `<label class="tg"><input type="checkbox" id="${id}" ${on?"checked":""}> ${t}</label>`;
const inp = (id, label, v, ph = "", type = "text") => `<label>${label}<input id="${id}" type="${type}" value="${esc(v||"")}" placeholder="${esc(ph)}"></label>`;
function promoBlock(pr){
  return `<div class="card"><h3>Προσφορά στην αρχική σελίδα ${tg("prOn", pr.on, "Ενεργή")}</h3>
    <p style="font-size:13px;color:var(--mute);margin-bottom:12px">Μια λωρίδα στην κορυφή της αρχικής, π.χ. «−15% στην επαργύρωση τον Ιανουάριο».</p>
    <div class="f">${inp("prK","Μικρός τίτλος",pr.kick,"Προσφορά Ιανουαρίου")}${inp("prT","Τίτλος",pr.title,"−15% στην επαργύρωση")}</div>
    <div class="f"><label style="flex:1 1 100%">Κείμενο<input id="prX" value="${esc(pr.text||"")}" placeholder="Για ναούς που θα στείλουν τα σκεύη τους έως 31/1."></label></div>
    <div class="f">${inp("prC","Κουμπί",pr.cta,"Κλείστε θέση")}${inp("prL","Σύνδεσμος κουμπιού",pr.link, site==="ekkl"?"prosfora.html?t=epa":"demo.html#visit")}</div>
    <div class="imgf" style="margin:4px 0 10px">${pr.img?`<img src="${esc(abs(pr.img))}" alt="">`:""}<div><button class="btn" id="prImB">${pr.img?"Αλλαγή":"Προσθήκη"} φωτογραφίας</button>${pr.img?`<button class="btn" id="prImX">Χωρίς φωτογραφία</button>`:""}</div></div>
    ${tg("prAll", pr.all, "Να φαίνεται σε όλες τις σελίδες")}</div>`;
}
function offersView(){
  const o = draft.o || {}, pr = o.promo || {};
  if(site === "ekkl"){
    const bar = o.bar || {}, L = prods();
    return `<div class="top"><div><h1>Προσφορές & ανακοινώσεις</h1><p>Εκκλησιαστικά · ό,τι ενεργοποιείτε εμφανίζεται αμέσως στο site</p></div>${siteSw()}</div>
    <div class="cols"><div>
      <div class="card"><h3>Μπάρα ανακοίνωσης (πάνω από το μενού) ${tg("brOn", bar.on!==false, "Ενεργή")}</h3><div class="f"><label style="flex:1 1 100%">Κείμενο<input id="brT" value="${esc(bar.text||"")}" placeholder="Αποστολή σε όλη την Ελλάδα και την Κύπρο · Επαργύρωση πριν το Πάσχα: κλείστε έγκαιρα"></label></div><div class="f">${inp("brL","Σύνδεσμος (προαιρετικά)",bar.link,"epargyrosi.html#pascha")}</div></div>
      ${promoBlock(pr)}
      <div class="card"><h3>Πάσχα · αντίστροφη μέτρηση ${tg("psOn", o.pascha!==false, "Εμφανίζεται")}</h3><div class="f">${inp("psD","Μετράει μέχρι",o.countdown||"2027-05-02","","date")}</div><p style="font-size:12.5px;color:var(--mute)">Τα κείμενα της ενότητας αλλάζουν από «Σελίδες & κείμενα».</p></div>
    </div><div>
      <div class="card"><h3>Προϊόντα σε προσφορά <small>γράψτε τιμή προσφοράς</small></h3><table><tr><th>Προϊόν</th><th>Από</th><th>Προσφορά</th></tr>${L.filter(p=>p.p).map(p=>`<tr><td>${esc(p.n)}</td><td>${eur(p.p)}</td><td><input data-sale="${p.id}" type="number" min="0" value="${p.sale||""}" placeholder="—" style="width:90px;border:1px solid var(--line);border-radius:6px;padding:5px 7px"></td></tr>`).join("")}</table></div>
    </div></div>
    <div class="cmsSave"><span>Πατήστε αποθήκευση για να εμφανιστούν στο site</span><button class="btn g" id="ofGo">Αποθήκευση & δημοσίευση</button></div>`;
  }
  const gd = o.gd || {};
  return `<div class="top"><div><h1>Προσφορές & ανακοινώσεις</h1><p>Κοσμήματα · ό,τι ενεργοποιείτε εμφανίζεται αμέσως στο site</p></div>${siteSw()}</div>
  <div class="cols"><div>
    <div class="card"><h3>The Golden Day ${tg("gdOn", gd.on!==false, "Ενεργή")}</h3><p style="font-size:13px;color:var(--mute);margin-bottom:12px">Μπάρα στην κορυφή, ενότητα στην αρχική και αντίστροφη μέτρηση.</p>
      <div class="f"><label style="flex:1 1 100%">Κείμενο μπάρας<input id="gdB" value="${esc(gd.bar||"")}" placeholder="**The Golden Day** · 24 Δεκεμβρίου · −30% σε όλα τα κοσμήματα του καταστήματος"></label></div>
      <div class="f">${inp("gdD","Ημερομηνία",gd.date||"2026-12-24","","date")}</div><p style="font-size:12.5px;color:var(--mute)">Τίτλος, ποσοστό και κείμενο της ενότητας αλλάζουν από «Σελίδες & κείμενα».</p></div>
  </div><div>${promoBlock(pr)}</div></div>
  <div class="cmsSave"><span>Πατήστε αποθήκευση για να εμφανιστούν στο site</span><button class="btn g" id="ofGo">Αποθήκευση & δημοσίευση</button></div>`;
}
function offersBind(){
  const v = id => ($("#"+id)||{}).value || "", c = id => !!($("#"+id)||{}).checked;
  const keepPromo = () => { const o = draft.o = draft.o || {}; o.promo = { ...(o.promo||{}), on:c("prOn"), kick:v("prK"), title:v("prT"), text:v("prX"), cta:v("prC"), link:v("prL"), all:c("prAll") }; };
  $("#prImB").onclick = () => { keepPromo(); pickImage(src => { draft.o.promo.img = src; C.render(); }); };
  const x = $("#prImX"); if(x) x.onclick = () => { keepPromo(); delete draft.o.promo.img; C.render(); };
  $("#ofGo").onclick = () => {
    keepPromo(); const o = draft.o;
    if(site === "ekkl"){
      o.bar = { on:c("brOn"), text:v("brT"), link:v("brL") }; o.pascha = c("psOn"); o.countdown = v("psD");
      const L = prods(); $$("[data-sale]").forEach(i => { const p = L.find(x => x.id === i.dataset.sale); if(!p) return; const s = +i.value; if(s) p.sale = s; else delete p.sale; });
      if(JSON.stringify(L) !== JSON.stringify(defaultsP()) || draft.products) draft.products = L;
    } else o.gd = { on:c("gdOn"), bar:v("gdB"), date:v("gdD") };
    save("Οι προσφορές δημοσιεύτηκαν"); C.render();
  };
}

window.CMSV = {
  nav: [["cms-pages","Σελίδες & κείμενα"],["cms-prod","Προϊόντα"],["cms-offers","Προσφορές"]],
  views: { "cms-pages":pagesView, "cms-prod":prodView, "cms-offers":offersView },
  bind: { "cms-pages":pagesBind, "cms-prod":prodBind, "cms-offers":offersBind },
  show(v, fresh){ if(fresh) load(); $("#main").innerHTML = this.views[v](); bindSw(); this.bind[v](); }
};
load();
})();
