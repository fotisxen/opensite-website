/* Αποθήκη · Κρεπερί-Καφέ-Κλαμπ Κιλκίς — demo CRM αποθήκης (localStorage) */
(() => {
const KEY = "ka-v1", $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const E = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));
const clone = o => JSON.parse(JSON.stringify(o));
let S = load();
function load(){ try { const s = JSON.parse(localStorage.getItem(KEY)); if(s && s.v === 1) return s; } catch(e){} return fresh(); }
function fresh(){ const d = clone(SEED); return { v:1, wh:d.WH, users:d.USERS, products:d.PRODUCTS, moves:d.MOVES, cats:d.CATS, me:"u1", view:"all", page:"dash", seq:1000 }; }
const save = () => localStorage.setItem(KEY, JSON.stringify(S));
const me = () => S.users.find(u => u.id === S.me) || S.users[0];
const can = k => !!me().p[k];
const myWh = () => S.wh.filter(w => me().wh.includes(w.id));
const visWh = () => S.view === "all" ? myWh() : myWh().filter(w => w.id === S.view);
const W = id => S.wh.find(w => w.id === id);
const P = id => S.products.find(p => p.id === id);
const U = id => S.users.find(u => u.id === id);
const nid = p => p + (++S.seq);
const eur = n => (can("viewCost") ? (Math.round(n*100)/100).toLocaleString("el-GR",{minimumFractionDigits:2,maximumFractionDigits:2}) + " €" : "•••");
const num = n => (Math.round(n*1000)/1000).toLocaleString("el-GR",{maximumFractionDigits:3});
const qty = (n,u) => `${num(n)} <span class="muted small">${E(u)}</span>`;
const dt = t => new Date(t).toLocaleString("el-GR",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"});
const isLow = (p,w) => p.min[w] > 0 && p.stock[w] <= p.min[w];
const lows = () => { const out = []; S.products.forEach(p => myWh().forEach(w => { if(isLow(p,w.id)) out.push({ p, w:w.id }); })); return out; };
const TYPES = { in:["Παραλαβή","ok"], out:["Εξαγωγή / κατανάλωση","g"], tr:["Μεταφορά","mid"], waste:["Φθορά","bad"], adj:["Απογραφή","mid"] };
const tagW = w => `<span class="tag ${w}">${w==="w1"?"🥞":"🍸"} ${E(W(w).short)}</span>`;

/* ---------- toasts ---------- */
function toast(msg, bad){ const t = document.createElement("div"); t.className = "toast" + (bad ? " bad" : ""); t.innerHTML = msg; $("#toasts").appendChild(t); setTimeout(() => t.remove(), 5200); }

/* ---------- movements (ο πυρήνας) ---------- */
function move(m){
  const p = P(m.pid), before = { ...p.stock };
  if(m.type === "in") p.stock[m.w] = r3(p.stock[m.w] + m.qty);
  if(m.type === "out" || m.type === "waste") p.stock[m.w] = r3(p.stock[m.w] - m.qty);
  if(m.type === "tr"){ p.stock[m.w] = r3(p.stock[m.w] - m.qty); p.stock[m.w2] = r3(p.stock[m.w2] + m.qty); }
  if(m.type === "adj"){ m.diff = r3(m.qty - p.stock[m.w]); p.stock[m.w] = m.qty; }
  S.moves.push({ id:nid("m"), t:new Date().toISOString(), user:S.me, cost:p.cost, ...m });
  // ειδοποίηση όταν το απόθεμα πέσει κάτω από το όριο
  ["w1","w2"].forEach(w => { if(p.min[w] > 0 && before[w] > p.min[w] && p.stock[w] <= p.min[w]){
    const resp = S.users.filter(u => u.p.receive && u.wh.includes(w)).map(u => u.name).join(", ");
    toast(`🔔 <div><b>Χαμηλό απόθεμα: ${E(p.name)}</b><br>${E(W(w).short)}: ${num(p.stock[w])} ${E(p.unit)} (όριο ${num(p.min[w])}). Ειδοποιήθηκαν: ${E(resp)}.</div>`, true); } });
}
const r3 = n => Math.round(n*1000)/1000;

/* ---------- layout ---------- */
const NAV = [
  ["dash","📊","Πίνακας"],["products","📦","Προϊόντα"],["scan","🧾","Σάρωση τιμολογίου","receive"],["moves","🔁","Κινήσεις"],
  ["reports","📈","Αναφορές","reports"],["alerts","🔔","Ειδοποιήσεις"],["users","👥","Χρήστες & δικαιώματα"]
];
function frame(){
  const u = me(), n = lows().length;
  $("#side").innerHTML = `<div class="logo"><i>🥞</i><div><b>Αποθήκη</b><small>Κρεπερί · Καφέ · Κλαμπ · Κιλκίς</small></div></div>` +
    NAV.map(([id,ic,t,perm]) => `<button class="nav ${S.page===id?"on":""}" data-p="${id}" ${perm && !can(perm) ? "disabled title='Δεν έχετε δικαίωμα'" : ""}><span class="ic">${ic}</span>${t}${id==="alerts"&&n?`<span class="cnt">${n}</span>`:""}</button>`).join("") +
    `<div class="foot">Demo από την OpenSite<br><button class="btn s" id="reset" style="margin-top:8px;background:#2c2925;border-color:#3a362f;color:#d8d2c8">↺ Επαναφορά demo</button></div>`;
  const opts = myWh().length > 1 ? [["all","Όλες οι αποθήκες"], ...myWh().map(w => [w.id, (w.id==="w1"?"🥞 ":"🍸 ") + w.short])] : myWh().map(w => [w.id, (w.id==="w1"?"🥞 ":"🍸 ") + w.name]);
  if(!opts.some(o => o[0] === S.view)) S.view = opts[0][0];
  $("#top").innerHTML = `<h1>${NAV.find(x => x[0]===S.page)[2]}</h1>
    <div class="wsw">${opts.map(([id,t]) => `<button data-w="${id}" class="${S.view===id?"on":""}">${t}</button>`).join("")}</div>
    <button class="bell" id="bell" title="Ειδοποιήσεις">🔔${n?`<b>${n}</b>`:""}</button>
    <label class="usr" title="Στο demo αλλάζετε χρήστη για να δείτε τα δικαιώματα"><span class="av" style="background:${u.color}">${E(u.name[0])}</span>
      <select id="who">${S.users.map(x => `<option value="${x.id}" ${x.id===S.me?"selected":""}>${E(x.name)} · ${E(x.role)}</option>`).join("")}</select></label>`;
  $$("#side .nav").forEach(b => b.onclick = () => go(b.dataset.p));
  $$("#top .wsw button").forEach(b => b.onclick = () => { S.view = b.dataset.w; save(); render(); });
  $("#who").onchange = e => { S.me = e.target.value; const nu = me(); save(); toast(`👤 <div>Συνδεθήκατε ως <b>${E(nu.name)}</b> (${E(nu.role)}). Δείτε τι αλλάζει στο μενού και στις τιμές.</div>`); if(NAV.find(x => x[0]===S.page)[3] && !can(NAV.find(x => x[0]===S.page)[3])) S.page = "dash"; render(); };
  $("#bell").onclick = () => go("alerts");
  $("#reset").onclick = () => { if(confirm("Επαναφορά όλων των δεδομένων του demo;")){ localStorage.removeItem(KEY); S = fresh(); render(); toast("↺ Τα δεδομένα επανήλθαν."); } };
}
function go(p){ S.page = p; save(); render(); scrollTo(0,0); }
function render(){ frame(); const v = VIEWS[S.page] || VIEWS.dash; $("#page").innerHTML = ""; v($("#page")); }

/* ---------- helpers για περιόδους ---------- */
function range(per){ const e = new Date(), s = new Date(); s.setHours(0,0,0,0);
  if(per === "day") {} else if(per === "yday"){ s.setDate(s.getDate()-1); e.setTime(s.getTime() + 864e5 - 1); }
  else if(per === "week"){ s.setDate(s.getDate() - ((s.getDay()+6)%7)); } else if(per === "7"){ s.setDate(s.getDate()-6); }
  else if(per === "month"){ s.setDate(1); } else if(per === "30"){ s.setDate(s.getDate()-29); } else if(per === "lmonth"){ s.setDate(1); s.setMonth(s.getMonth()-1); e.setTime(new Date(s.getFullYear(), s.getMonth()+1, 1).getTime() - 1); }
  return [s, e]; }
const PER = [["day","Σήμερα"],["yday","Χθες"],["week","Αυτή την εβδομάδα"],["7","Τελευταίες 7 ημέρες"],["month","Αυτόν τον μήνα"],["lmonth","Προηγούμενο μήνα"],["30","Τελευταίες 30 ημέρες"]];
function sumMoves(per, types, whs){ const [s,e] = range(per), ids = whs.map(w => w.id);
  return S.moves.filter(m => types.includes(m.type) && ids.includes(m.w) && new Date(m.t) >= s && new Date(m.t) <= e); }
const stockVal = whs => S.products.reduce((a,p) => a + whs.reduce((b,w) => b + Math.max(0,p.stock[w.id])*p.cost, 0), 0);

/* ---------- ΠΙΝΑΚΑΣ ---------- */
const VIEWS = {};
VIEWS.dash = el => {
  const whs = visWh(), today = sumMoves("day",["out","waste"],whs), week = sumMoves("week",["out","waste"],whs), month = sumMoves("month",["out","waste"],whs);
  const val = a => a.reduce((x,m) => x + m.qty*m.cost, 0), L = lows().filter(x => whs.some(w => w.id === x.w));
  el.innerHTML = `
  <div class="guide"><h2>👋 Καλώς ήρθατε στο demo της αποθήκης</h2><p>Όλα δουλεύουν πραγματικά και αποθηκεύονται στον browser σας. Δοκιμάστε με τη σειρά:</p>
   <div class="steps">
    <button data-g="scan"><span class="n">1</span><div><b>Σκανάρετε ένα τιμολόγιο</b><span>Βάλτε το link ή το QR του τιμολογίου και δείτε τα προϊόντα να μπαίνουν στην αποθήκη.</span></div></button>
    <button data-g="out"><span class="n">2</span><div><b>Καταγράψτε κατανάλωση</b><span>Βγάλτε φιάλες από το κλαμπ και δείτε την ειδοποίηση χαμηλού αποθέματος.</span></div></button>
    <button data-g="products"><span class="n">3</span><div><b>Προσθέστε / αλλάξτε προϊόν</b><span>Κωδικός, barcode, τιμή αγοράς και κάτω όριο για κάθε αποθήκη.</span></div></button>
    <button data-g="reports"><span class="n">4</span><div><b>Δείτε τι φεύγει</b><span>Ανά ημέρα, εβδομάδα ή μήνα, σε ποσότητα και σε ευρώ, ανά αποθήκη.</span></div></button>
    <button data-g="user"><span class="n">5</span><div><b>Αλλάξτε χρήστη</b><span>Πάνω δεξιά γίνετε «Άλεξ · Barman»: βλέπει μόνο το κλαμπ και καθόλου τιμές.</span></div></button>
    <button data-g="tr"><span class="n">6</span><div><b>Μεταφορά μεταξύ αποθηκών</b><span>Π.χ. νερά από την κρεπερί στο κλαμπ για το Σάββατο.</span></div></button>
   </div></div>
  <div class="kpis">
    <div class="kpi"><small>Αξία αποθήκης τώρα</small><b>${eur(stockVal(whs))}</b><span>${whs.map(w => E(w.short)).join(" + ")}</span></div>
    <div class="kpi"><small>Έφυγαν σήμερα</small><b>${eur(val(today))}</b><span>${today.length} κινήσεις</span></div>
    <div class="kpi"><small>Αυτή την εβδομάδα</small><b>${eur(val(week))}</b><span>από Δευτέρα</span></div>
    <div class="kpi"><small>Αυτόν τον μήνα</small><b>${eur(val(month))}</b><span>${L.length ? `<span style="color:var(--bad);font-weight:700">${L.length} προϊόντα κάτω από το όριο</span>` : "όλα πάνω από το όριο"}</span></div>
  </div>
  ${!can("viewCost") ? `<div class="alert lock">🔒 Ο χρήστης ${E(me().name)} δεν βλέπει τιμές και αξίες. Βλέπει μόνο ποσότητες.</div>` : ""}
  <div class="g2">
    <div class="card"><h2>🔔 Χρειάζεται παραγγελία <button class="btn s sp" data-g="alerts">Όλες</button></h2>${lowTable(L.slice(0,7))}</div>
    <div class="card"><h2>📈 Τι φεύγει: τελευταίες 30 ημέρες</h2>${chart(30, whs)}</div>
  </div>
  <div class="g2">
    <div class="card"><h2>🏆 Top 8 εβδομάδας</h2>${topTable(week, 8)}</div>
    <div class="card"><h2>🔁 Τελευταίες κινήσεις <button class="btn s sp" data-g="moves">Όλες</button></h2>${movesTable(S.moves.filter(m => whs.some(w => w.id===m.w || w.id===m.w2)).slice(-8).reverse(), true)}</div>
  </div>`;
  el.querySelectorAll("[data-g]").forEach(b => b.onclick = () => { const g = b.dataset.g;
    if(g === "out"){ if(!can("consume")) return toast("🔒 Ο χρήστης σας δεν καταγράφει κινήσεις.", 1); const p = S.products.find(x => x.code==="ΠΤ-003"); moveModal("out", p, me().wh.includes("w2") ? "w2" : "w1"); }
    else if(g === "tr"){ if(!can("transfer")) return toast("🔒 Ο χρήστης σας δεν κάνει μεταφορές.", 1); moveModal("tr", S.products.find(x => x.code==="ΜΠ-008"), "w1"); }
    else if(g === "user"){ $("#who").focus(); $("#who").showPicker?.(); toast("👆 Επιλέξτε «Άλεξ · Barman · Κλαμπ» από τη λίστα πάνω δεξιά."); }
    else if(g === "scan" && !can("receive")) toast("🔒 Ο χρήστης σας δεν κάνει παραλαβές.", 1);
    else if(g === "reports" && !can("reports")) toast("🔒 Ο χρήστης σας δεν βλέπει αναφορές.", 1);
    else go(g); });
  bindRows(el);
};
function lowTable(L){ if(!L.length) return `<div class="empty">✅ Όλα τα προϊόντα είναι πάνω από το κάτω όριο.</div>`;
  return `<div class="tw"><table><thead><tr><th>Προϊόν</th><th>Αποθήκη</th><th class="n">Απόθεμα / όριο</th><th class="n">Πρόταση</th></tr></thead><tbody>${L.map(({p,w}) => `<tr class="low" data-pid="${p.id}"><td><b>${E(p.name)}</b><br><span class="code">${E(p.code)}</span></td><td>${tagW(w)}</td><td class="n"><b style="color:var(--bad)">${num(p.stock[w])}</b> / ${num(p.min[w])} ${E(p.unit)}</td><td class="n">+${num(suggest(p,w))} ${E(p.unit)}</td></tr>`).join("")}</tbody></table></div>`; }
const suggest = (p,w) => { const d = p.daily[w] || p.min[w]/5; const q = Math.max(p.min[w]*2 - p.stock[w], d*7); return p.unit==="kg" ? Math.ceil(q*2)/2 : Math.ceil(q); };
function topTable(ms, n){ const g = {}; ms.forEach(m => { g[m.pid] = g[m.pid] || { q:0, v:0 }; g[m.pid].q += m.qty; g[m.pid].v += m.qty*m.cost; });
  const rows = Object.entries(g).sort((a,b) => can("viewCost") ? b[1].v - a[1].v : b[1].q - a[1].q).slice(0,n);
  if(!rows.length) return `<div class="empty">Καμία κίνηση στην περίοδο.</div>`;
  return `<div class="tw"><table><thead><tr><th>Προϊόν</th><th class="n">Ποσότητα</th><th class="n">Αξία</th></tr></thead><tbody>${rows.map(([id,x]) => { const p = P(id); return `<tr data-pid="${id}"><td>${E(p.name)}</td><td class="n">${qty(x.q,p.unit)}</td><td class="n">${eur(x.v)}</td></tr>`; }).join("")}</tbody></table></div>`; }
function chart(days, whs){ const ids = whs.map(w => w.id), out = [];
  for(let i = days-1; i >= 0; i--){ const s = new Date(); s.setHours(0,0,0,0); s.setDate(s.getDate()-i); const e = new Date(s.getTime()+864e5);
    const ms = S.moves.filter(m => (m.type==="out"||m.type==="waste") && ids.includes(m.w) && new Date(m.t) >= s && new Date(m.t) < e);
    const f = w => ms.filter(m => m.w===w).reduce((a,m) => a + (can("viewCost") ? m.qty*m.cost : m.qty), 0);
    out.push({ d:s, a:ids.includes("w1") ? f("w1") : 0, b:ids.includes("w2") ? f("w2") : 0 }); }
  const mx = Math.max(1, ...out.map(o => o.a + o.b)), lab = v => can("viewCost") ? eur(v) : num(Math.round(v)) + " τεμ";
  return `<div class="legend">${ids.includes("w1")?`<span><i style="background:var(--w1)"></i>Κρεπερί-Καφέ</span>`:""}${ids.includes("w2")?`<span><i style="background:var(--w2)"></i>Κλαμπ</span>`:""}<span style="margin-left:auto">${can("viewCost")?"σε €":"σε ποσότητα"}</span></div>
   <div class="bars">${out.map(o => `<div data-t="${o.d.toLocaleDateString("el-GR",{weekday:"short",day:"numeric",month:"numeric"})}: ${lab(o.a+o.b)}"><i class="b" style="height:${o.b/mx*100}%"></i><i class="a" style="height:${o.a/mx*100}%"></i></div>`).join("")}</div>
   <div class="axis"><span>${out[0].d.toLocaleDateString("el-GR",{day:"numeric",month:"short"})}</span><span>Τα ψηλά = Παρασκευή & Σάββατο στο κλαμπ</span><span>σήμερα</span></div>`; }
function movesTable(ms, compact){ if(!ms.length) return `<div class="empty">Δεν υπάρχουν κινήσεις.</div>`;
  return `<div class="tw"><table class="resp"><thead><tr><th>Πότε</th><th>Κίνηση</th><th>Προϊόν</th><th class="n">Ποσότητα</th>${compact?"":`<th class="n">Αξία</th><th>Χρήστης</th><th>Σημείωση</th>`}</tr></thead><tbody>${ms.map(m => { const p = P(m.pid) || { name:"(διαγραμμένο)", unit:"" }, T = TYPES[m.type];
    const where = m.type==="tr" ? `${tagW(m.w)} → ${tagW(m.w2)}` : tagW(m.w), sign = m.type==="in" ? "+" : m.type==="adj" ? (m.diff>=0?"=":"=") : m.type==="tr" ? "⇄" : "−";
    return `<tr><td class="small muted">${dt(m.t)}</td><td><span class="tag ${T[1]}">${T[0]}</span> ${where}</td><td class="full"><b>${E(p.name)}</b>${m.doc?`<br><span class="small muted">🧾 ${E(m.doc)}</span>`:""}</td><td class="n"><b>${sign}${num(m.qty)}</b> <span class="muted small">${E(p.unit)}</span></td>${compact?"":`<td class="n" data-h="Αξία">${eur(m.qty*m.cost)}</td><td data-h="Χρήστης">${E(U(m.user)?.name||"")}</td><td class="small muted">${E(m.note||"")}</td>`}</tr>`; }).join("")}</tbody></table></div>`; }
function bindRows(el){ el.querySelectorAll("tr[data-pid]").forEach(r => { r.style.cursor = "pointer"; r.onclick = () => productCard(P(r.dataset.pid)); }); }

/* ---------- ΠΡΟΪΟΝΤΑ ---------- */
let pf = { q:"", cat:"", low:false };
VIEWS.products = el => {
  const whs = visWh();
  el.innerHTML = `<div class="card">
    <div class="row" style="margin-bottom:14px">
      <input class="inp" id="pq" placeholder="🔍 Αναζήτηση: όνομα, κωδικός ή barcode" value="${E(pf.q)}" style="flex:1;min-width:200px">
      <select class="inp" id="pc" style="width:auto"><option value="">Όλες οι κατηγορίες</option>${S.cats.map(c => `<option ${pf.cat===c?"selected":""}>${E(c)}</option>`).join("")}</select>
      <label class="row small" style="font-weight:700"><input type="checkbox" id="pl" ${pf.low?"checked":""}> Μόνο χαμηλά</label>
      <button class="btn" id="pscan">📷 Barcode</button>
      ${can("editProducts") ? `<button class="btn p" id="padd">＋ Νέο προϊόν</button>` : ""}
      ${can("receive") || can("consume") ? `<button class="btn d" id="pmove">⇅ Νέα κίνηση</button>` : ""}
    </div>
    <div id="plist"></div></div>`;
  const draw = () => { const q = pf.q.toLowerCase();
    const list = S.products.filter(p => (!q || (p.name+p.code+p.ean+p.sup.join(" ")).toLowerCase().includes(q)) && (!pf.cat || p.cat===pf.cat) && (!pf.low || whs.some(w => isLow(p,w.id))) && whs.some(w => p.stock[w.id] > 0 || p.min[w.id] > 0 || p.daily[w.id] > 0));
    $("#plist").innerHTML = list.length ? `<div class="tw"><table class="resp"><thead><tr><th>Κωδικός</th><th>Προϊόν</th>${whs.map(w => `<th class="n">${E(w.short)}</th>`).join("")}<th class="n">Τιμή αγοράς</th><th class="n">Αξία</th></tr></thead><tbody>${list.map(p => {
      const low = whs.some(w => isLow(p,w.id)), v = whs.reduce((a,w) => a + Math.max(0,p.stock[w.id])*p.cost, 0);
      return `<tr data-pid="${p.id}" class="${low?"low":""}"><td><span class="code">${E(p.code)}</span></td><td class="full"><b>${E(p.name)}</b><br><span class="small muted">${E(p.cat)}${p.ean?` · ${E(p.ean)}`:""}</span></td>${whs.map(w => { const r = p.min[w.id] ? p.stock[w.id]/(p.min[w.id]*3) : 1; return `<td class="n" data-h="${E(w.short)}"><div class="stk">${p.min[w.id]||p.stock[w.id] ? `<span class="meter"><i class="${isLow(p,w.id)?"bad":r<.6?"mid":""}" style="width:${Math.min(100,r*100)}%"></i></span><b style="${isLow(p,w.id)?"color:var(--bad)":""}">${num(p.stock[w.id])}</b> <span class="muted small">${E(p.unit)}</span>` : `<span class="muted">—</span>`}</div></td>`; }).join("")}<td class="n" data-h="Τιμή">${eur(p.cost)}</td><td class="n" data-h="Αξία">${eur(v)}</td></tr>`; }).join("")}</tbody></table></div><p class="small muted" style="margin-top:10px">${list.length} προϊόντα · πατήστε ένα προϊόν για καρτέλα, κινήσεις και επεξεργασία.</p>` : `<div class="empty">Δεν βρέθηκαν προϊόντα.</div>`;
    bindRows($("#plist")); };
  draw();
  $("#pq").oninput = e => { pf.q = e.target.value; draw(); };
  $("#pc").onchange = e => { pf.cat = e.target.value; draw(); };
  $("#pl").onchange = e => { pf.low = e.target.checked; draw(); };
  $("#padd") && ($("#padd").onclick = () => productEdit());
  $("#pmove") && ($("#pmove").onclick = () => moveModal(can("receive") ? "in" : "out"));
  $("#pscan").onclick = () => scanModal("Σάρωση barcode προϊόντος", code => { const p = S.products.find(x => x.ean === code || x.code === code || x.sup.includes(code));
    if(p) productCard(p); else if(can("editProducts")){ toast(`Δεν βρέθηκε προϊόν με barcode ${E(code)}. Δημιουργήστε το.`); productEdit(null, { ean:code }); } else toast("Δεν βρέθηκε προϊόν.", 1); }, ["5449000000996","7312040017034","5201054023109"]);
};

/* ---------- καρτέλα προϊόντος ---------- */
function productCard(p){
  const ms = S.moves.filter(m => m.pid === p.id).slice(-12).reverse(), whs = myWh();
  const last30 = w => S.moves.filter(m => m.pid===p.id && m.w===w && (m.type==="out"||m.type==="waste") && Date.now() - new Date(m.t) < 30*864e5).reduce((a,m) => a+m.qty, 0);
  modal(`<h3>📦 ${E(p.name)}<button class="x" data-x>×</button></h3>
   <div class="row" style="margin-bottom:14px"><span class="code">${E(p.code)}</span>${p.ean?`<span class="tag g">EAN ${E(p.ean)}</span>`:""}<span class="tag g">${E(p.cat)}</span>${p.sup.length?`<span class="tag g">Κωδ. προμηθευτή: ${p.sup.map(E).join(", ")}</span>`:""}</div>
   <div class="g3" style="grid-template-columns:repeat(${whs.length+1},minmax(0,1fr))">${whs.map(w => `<div class="kpi"><small>${tagW(w.id)}</small><b style="${isLow(p,w.id)?"color:var(--bad)":""}">${num(p.stock[w.id])} ${E(p.unit)}</b><span>όριο ${num(p.min[w.id])} · 30ημ: −${num(last30(w.id))}</span></div>`).join("")}<div class="kpi"><small>Τιμή αγοράς</small><b>${eur(p.cost)}</b><span>ανά ${E(p.unit)}</span></div></div>
   <div class="row" style="margin:16px 0">
     ${can("receive")?`<button class="btn" data-m="in">＋ Παραλαβή</button>`:""}${can("consume")?`<button class="btn" data-m="out">− Εξαγωγή</button>`:""}${can("transfer")&&whs.length>1?`<button class="btn" data-m="tr">⇄ Μεταφορά</button>`:""}${can("adjust")?`<button class="btn" data-m="adj">✎ Απογραφή</button><button class="btn" data-m="waste">🗑 Φθορά</button>`:""}
     ${can("editProducts")?`<button class="btn p" data-e>Επεξεργασία</button>`:""}${can("deleteProducts")?`<button class="btn red" data-d>Διαγραφή</button>`:""}
   </div>
   <h3 style="font-size:15px">Τελευταίες κινήσεις</h3>${movesTable(ms, true)}`, m => {
    m.querySelectorAll("[data-m]").forEach(b => b.onclick = () => { close(); moveModal(b.dataset.m, p); });
    m.querySelector("[data-e]") && (m.querySelector("[data-e]").onclick = () => { close(); productEdit(p); });
    m.querySelector("[data-d]") && (m.querySelector("[data-d]").onclick = () => { if(confirm(`Διαγραφή του «${p.name}»; Οι παλιές κινήσεις μένουν στο ιστορικό.`)){ S.products = S.products.filter(x => x !== p); save(); close(); render(); toast(`🗑 Διαγράφηκε: ${E(p.name)}`); } });
  });
}
function productEdit(p, pre){
  const n = !p; const { onDone, ...pv } = pre || {}; p = p || { id:nid("p"), code:nextCode(), name:"", cat:S.cats[0], unit:"τεμ", cost:0, min:{w1:0,w2:0}, stock:{w1:0,w2:0}, daily:{w1:0,w2:0}, ean:"", sup:[], ...pv };
  modal(`<h3>${n?"＋ Νέο προϊόν":"✎ Επεξεργασία προϊόντος"}<button class="x" data-x>×</button></h3>
  <form class="f" id="pe">
    <div class="two"><label>Κωδικός<input name="code" value="${E(p.code)}" required></label><label>Barcode (EAN)<div class="row" style="flex-wrap:nowrap"><input name="ean" value="${E(p.ean)}" inputmode="numeric"><button type="button" class="btn" id="eanscan">📷</button></div></label></div>
    <label>Όνομα προϊόντος<input name="name" value="${E(p.name)}" required placeholder="π.χ. Βότκα Absolut 0.7L"></label>
    <div class="three"><label>Κατηγορία<select name="cat">${S.cats.map(c => `<option ${c===p.cat?"selected":""}>${E(c)}</option>`).join("")}</select></label><label>Μονάδα<select name="unit">${["τεμ","kg","lt","φιάλη","κιβ","πακ","θήκη","κουτί"].map(u => `<option ${u===p.unit?"selected":""}>${u}</option>`).join("")}</select></label><label>Τιμή αγοράς (€, χωρίς ΦΠΑ)<input name="cost" type="number" step="0.01" min="0" value="${p.cost}" ${can("viewCost")?"":"disabled"}></label></div>
    <label>Κωδικοί προμηθευτή (για αυτόματη αναγνώριση από τιμολόγιο, χωρισμένοι με κόμμα)<input name="sup" value="${E(p.sup.join(", "))}"></label>
    <div class="card" style="padding:14px;background:#faf8f4"><b class="small">Κάτω όριο ανά αποθήκη: κάτω από αυτό βγαίνει ειδοποίηση για αγορά</b>
      <div class="two" style="margin-top:10px">${S.wh.map(w => `<label>${tagW(w.id)} κάτω όριο<input name="min_${w.id}" type="number" step="0.5" min="0" value="${p.min[w.id]}"></label>`).join("")}</div>
      ${n ? `<div class="two" style="margin-top:10px">${S.wh.map(w => `<label>Αρχικό απόθεμα ${E(w.short)}<input name="st_${w.id}" type="number" step="0.5" min="0" value="0"></label>`).join("")}</div>` : ""}</div>
    <p class="small" style="color:var(--bad);font-weight:700" id="pem"></p>
    <div class="row"><button class="btn p" type="submit">${n?"Δημιουργία":"Αποθήκευση"}</button><button class="btn" type="button" data-x>Άκυρο</button></div>
  </form>`, m => {
    m.querySelector("#eanscan").onclick = () => scanModal("Σάρωση barcode", c => { m.querySelector("[name=ean]").value = c; }, ["5201234567890"], true);
    m.querySelector("#pe").onsubmit = e => { e.preventDefault(); const f = new FormData(e.target), g = k => String(f.get(k) ?? "").trim();
      if(!g("name")) return m.querySelector("#pem").textContent = "Γράψτε όνομα προϊόντος.";
      if(S.products.some(x => x !== p && x.code.toLowerCase() === g("code").toLowerCase())) return m.querySelector("#pem").textContent = "Ο κωδικός υπάρχει ήδη σε άλλο προϊόν.";
      if(g("ean") && S.products.some(x => x !== p && x.ean === g("ean"))) return m.querySelector("#pem").textContent = "Το barcode υπάρχει ήδη σε άλλο προϊόν.";
      Object.assign(p, { code:g("code"), ean:g("ean"), name:g("name"), cat:g("cat"), unit:g("unit"), sup:g("sup").split(",").map(s => s.trim()).filter(Boolean) });
      if(can("viewCost")) p.cost = +g("cost") || 0;
      S.wh.forEach(w => { p.min[w.id] = +g("min_"+w.id) || 0; });
      if(n){ S.products.push(p); S.wh.forEach(w => { const st = +g("st_"+w.id) || 0; if(st) move({ type:"adj", w:w.id, pid:p.id, qty:st, note:"Αρχικό απόθεμα" }); }); }
      save(); close(); render(); toast(`✅ ${n?"Δημιουργήθηκε":"Αποθηκεύτηκε"}: <b>${E(p.name)}</b>`); if(pre && pre.onDone) pre.onDone(p); };
  }, false, !!(pre && pre.onDone));
}
const nextCode = () => "ΝΕ-" + String(S.products.length + 1).padStart(3,"0");

/* ---------- κίνηση (χειροκίνητα) ---------- */
function moveModal(type, p, w){
  const whs = myWh(); w = w || (S.view !== "all" ? S.view : whs[0].id);
  const allowed = [["in","＋ Παραλαβή","receive"],["out","− Εξαγωγή","consume"],["tr","⇄ Μεταφορά","transfer"],["waste","🗑 Φθορά","adjust"],["adj","✎ Απογραφή","adjust"]].filter(x => can(x[2]) && (x[0]!=="tr" || whs.length>1 || can("transfer")));
  if(!allowed.length) return toast("🔒 Ο χρήστης σας δεν καταγράφει κινήσεις.", 1);
  if(!allowed.some(x => x[0]===type)) type = allowed[0][0];
  modal(`<h3>Νέα κίνηση αποθήκης<button class="x" data-x>×</button></h3>
  <form class="f" id="mv">
    <div class="seg" id="mt">${allowed.map(([k,t]) => `<button type="button" data-k="${k}" class="${k===type?"on":""}">${t}</button>`).join("")}</div>
    <label>Προϊόν (αναζήτηση ή σάρωση barcode)<div class="row" style="flex-wrap:nowrap"><input id="mq" list="pl" placeholder="Γράψτε όνομα ή κωδικό" value="${p?E(p.code+" · "+p.name):""}" autocomplete="off"><button type="button" class="btn" id="mscan">📷</button></div>
      <datalist id="pl">${S.products.map(x => `<option value="${E(x.code+" · "+x.name)}">`).join("")}</datalist></label>
    <div class="two"><label id="lw">Αποθήκη<select id="mw">${(type==="tr"?S.wh:whs).map(x => `<option value="${x.id}" ${x.id===w?"selected":""}>${E(x.name)}</option>`).join("")}</select></label><label id="lw2">Προς αποθήκη<select id="mw2">${S.wh.map(x => `<option value="${x.id}" ${x.id!==w?"selected":""}>${E(x.name)}</option>`).join("")}</select></label></div>
    <div class="two"><label id="lq">Ποσότητα<input id="mn" type="number" step="0.001" min="0" inputmode="decimal" value="1"></label><label id="lc">Τιμή αγοράς ανά μονάδα (€)<input id="mc" type="number" step="0.01" min="0"></label></div>
    <div class="alert info" id="minfo" style="display:none"></div>
    <label>Σημείωση<input id="mnote" placeholder="π.χ. Για το πάρτι του Σαββάτου"></label>
    <p class="small" style="color:var(--bad);font-weight:700" id="mm"></p>
    <div class="row"><button class="btn p" type="submit">Καταχώριση</button><button class="btn" type="button" data-x>Άκυρο</button></div>
  </form>`, m => {
    const cur = () => { const v = m.querySelector("#mq").value.split(" · ")[0].trim(); return S.products.find(x => x.code === v || x.ean === v); };
    const upd = () => { const t = type, pp = cur(), wv = m.querySelector("#mw").value;
      m.querySelector("#lw2").style.display = t==="tr" ? "" : "none";
      m.querySelector("#lc").style.display = t==="in" && can("viewCost") ? "" : "none";
      m.querySelector("#lq").firstChild.textContent = t==="adj" ? "Μετρημένη ποσότητα (πραγματική)" : "Ποσότητα";
      if(pp && t==="in" && !m.querySelector("#mc").value) m.querySelector("#mc").value = pp.cost;
      const i = m.querySelector("#minfo");
      if(pp){ i.style.display = ""; i.innerHTML = `Απόθεμα τώρα: ${S.wh.map(x => `${tagW(x.id)} <b>${num(pp.stock[x.id])} ${E(pp.unit)}</b>`).join(" &nbsp; ")}${isLow(pp,wv)?` · <b style="color:var(--bad)">κάτω από το όριο</b>`:""}`; } else i.style.display = "none"; };
    m.querySelectorAll("#mt button").forEach(b => b.onclick = () => { type = b.dataset.k; m.querySelectorAll("#mt button").forEach(x => x.classList.toggle("on", x===b));
      m.querySelector("#mw").innerHTML = (type==="tr"?S.wh.filter(x => whs.some(y => y.id===x.id) || can("transfer")):whs).map(x => `<option value="${x.id}">${E(x.name)}</option>`).join(""); upd(); });
    m.querySelector("#mq").oninput = upd; m.querySelector("#mw").onchange = upd;
    m.querySelector("#mscan").onclick = () => scanModal("Σάρωση barcode προϊόντος", c => { const pp = S.products.find(x => x.ean===c || x.code===c); if(pp){ m.querySelector("#mq").value = pp.code+" · "+pp.name; upd(); } else toast("Δεν βρέθηκε προϊόν με αυτό το barcode.", 1); }, ["7312040017034","5449000000996","5201054023109"], true);
    upd();
    m.querySelector("#mv").onsubmit = e => { e.preventDefault(); const pp = cur(), q = +m.querySelector("#mn").value, wv = m.querySelector("#mw").value, w2 = m.querySelector("#mw2").value, err = m.querySelector("#mm");
      if(!pp) return err.textContent = "Επιλέξτε προϊόν από τη λίστα.";
      if(!(q > 0) && !(type==="adj" && q === 0)) return err.textContent = "Γράψτε ποσότητα.";
      if(type==="tr" && wv===w2) return err.textContent = "Διαλέξτε διαφορετική αποθήκη προορισμού.";
      if((type==="out"||type==="waste"||type==="tr") && q > pp.stock[wv]) return err.textContent = `Υπάρχουν μόνο ${num(pp.stock[wv])} ${pp.unit} στην ${W(wv).short}.`;
      if(type==="in" && can("viewCost")){ const c = +m.querySelector("#mc").value; if(c > 0 && Math.abs(c - pp.cost) > .001){ toast(`💶 Νέα τιμή αγοράς για ${E(pp.name)}: ${eur(pp.cost)} → ${eur(c)}`); pp.cost = c; } }
      move({ type, w:wv, w2: type==="tr" ? w2 : undefined, pid:pp.id, qty:q, note:m.querySelector("#mnote").value.trim() });
      save(); close(); render(); toast(`✅ ${TYPES[type][0]}: <b>${num(q)} ${E(pp.unit)}</b> ${E(pp.name)}`); };
  });
}

/* ---------- ΣΑΡΩΣΗ ΤΙΜΟΛΟΓΙΟΥ ---------- */
VIEWS.scan = el => {
  if(!can("receive")) return el.innerHTML = `<div class="alert lock">🔒 Ο χρήστης ${E(me().name)} δεν έχει δικαίωμα παραλαβής.</div>`;
  el.innerHTML = `<div class="g2">
   <div class="card"><h2>🧾 Παραλαβή με σκανάρισμα τιμολογίου</h2>
    <div class="drop"><div class="big">📷</div><b>Σκανάρετε το QR του τιμολογίου</b><span class="small muted">Κάθε ηλεκτρονικό τιμολόγιο έχει QR με τον ΜΑΡΚ της ΑΑΔΕ. Το πρόγραμμα διαβάζει προμηθευτή, κωδικούς, ποσότητες και τιμές.</span>
      <button class="btn p" id="cam">📷 Άνοιγμα κάμερας</button></div>
    <p class="small muted" style="margin:14px 0 6px;font-weight:700">ή επικολλήστε το link του τιμολογίου</p>
    <div class="row" style="flex-wrap:nowrap"><input class="inp" id="url" placeholder="https://e-invoicing.gr/edocuments/ViewInvoice/..."><button class="btn d" id="read">Ανάγνωση</button></div>
    <p class="small muted" style="margin:14px 0 6px;font-weight:700">ή δοκιμάστε με δείγμα</p>
    <div class="row"><button class="btn" data-s="themart">🛒 The Mart · Cash & Carry (κρεπερί)</button><button class="btn" data-s="drinks">🥤 Τσακίρης Ποτά (κλαμπ)</button></div>
   </div>
   <div class="card"><h2>Πώς δουλεύει</h2>
    <div style="display:grid;gap:10px">
     <div class="alert info">1️⃣ <div>Σκανάρετε το QR (ή βάζετε το link). Το πρόγραμμα βρίσκει τον <b>ΜΑΡΚ</b> και τραβάει τις γραμμές του τιμολογίου από το myDATA / τον πάροχο.</div></div>
     <div class="alert info">2️⃣ <div>Κάθε γραμμή αντιστοιχίζεται αυτόματα με προϊόν της αποθήκης μέσω του <b>κωδικού προμηθευτή</b>. Ό,τι είναι καινούργιο το δημιουργείτε με ένα κλικ.</div></div>
     <div class="alert info">3️⃣ <div>Διαλέγετε σε ποια αποθήκη μπαίνει και πατάτε <b>Παραλαβή</b>: ανεβαίνει το απόθεμα και ενημερώνονται οι τιμές αγοράς.</div></div>
     <div class="alert warn">💶 <div>Αν ο προμηθευτής ανέβασε τιμή, το βλέπετε αμέσως με κόκκινο.</div></div>
    </div>
    <h2 style="margin-top:18px">Τελευταίες παραλαβές</h2>${movesTable(S.moves.filter(m => m.type==="in" && m.doc).slice(-5).reverse(), true)}
   </div></div>`;
  $("#cam").onclick = () => scanModal("Σάρωση QR τιμολογίου", c => readInvoice(c), ["https://e-invoicing.gr/edocuments/ViewInvoice/-1/1807c56e-9935-4b96-8877-e8b3823da7e1_07efk88"], false, true);
  $("#read").onclick = () => readInvoice($("#url").value.trim());
  $("#url").onkeydown = e => { if(e.key === "Enter") readInvoice($("#url").value.trim()); };
  el.querySelectorAll("[data-s]").forEach(b => b.onclick = () => showInvoice(b.dataset.s));
};
function readInvoice(u){
  if(!u) return toast("Επικολλήστε το link ή σκανάρετε το QR του τιμολογίου.", 1);
  if(/e-invoicing\.gr|entersoft|mydatapi\.aade\.gr|ViewInvoice|TimologioQR|\b4000\d{11}\b/i.test(u)) return showInvoice("themart", u);
  if(/softone|epsilon|impact|prosvasis|pylon|tsakiris/i.test(u)) return showInvoice("drinks", u);
  toast("Στο demo αναγνωρίζονται link από e-invoicing.gr / myDATA. Δοκιμάστε ένα από τα δείγματα.", 1);
}
function showInvoice(key, src){
  const inv = clone(SEED.INVOICES[key]), whs = myWh(); let w = whs.some(x => x.id === inv.w) ? inv.w : whs[0].id;
  const lines = inv.lines.map(([sup,desc,q,unit,price,vat]) => ({ sup, desc, q, unit, price, vat, p:S.products.find(p => p.sup.includes(sup)) || null, on:true }));
  const tot = lines.reduce((a,l) => a + l.q*l.price, 0), vatT = lines.reduce((a,l) => a + l.q*l.price*l.vat/100, 0);
  const draw = m => {
    m.querySelector("#lines").innerHTML = `<div class="tw"><table class="resp"><thead><tr><th></th><th>Γραμμή τιμολογίου</th><th>Προϊόν αποθήκης</th><th class="n">Ποσότητα</th><th class="n">Τιμή</th><th class="n">Σύνολο</th></tr></thead><tbody>${lines.map((l,i) => {
      const ch = l.p && Math.abs(l.p.cost - l.price) > .005;
      return `<tr><td><input type="checkbox" data-on="${i}" ${l.on?"checked":""} ${l.p?"":"disabled"} style="width:18px;height:18px;accent-color:var(--brand)"></td>
      <td class="full"><span class="code">${E(l.sup)}</span> ${E(l.desc)}</td>
      <td class="full">${l.p ? `<span class="tag ok">✓ Αναγνωρίστηκε</span> <b>${E(l.p.name)}</b> <span class="code">${E(l.p.code)}</span>` : `<span class="tag mid">Νέο προϊόν</span> ${can("editProducts") ? `<button class="btn s p" data-new="${i}">＋ Δημιουργία</button>` : `<span class="small muted">χρειάζεται δικαίωμα δημιουργίας</span>`}`}</td>
      <td class="n" data-h="Ποσότητα"><b>${num(l.q)}</b> ${E(l.unit)}</td>
      <td class="n" data-h="Τιμή">${eur(l.price)}${ch && can("viewCost") ? `<br><span class="small" style="color:${l.price>l.p.cost?"var(--bad)":"var(--ok)"};font-weight:700">${l.price>l.p.cost?"▲":"▼"} από ${eur(l.p.cost)}</span>` : ""}</td>
      <td class="n" data-h="Σύνολο">${eur(l.q*l.price)}</td></tr>`; }).join("")}</tbody></table></div>`;
    m.querySelectorAll("[data-on]").forEach(c => c.onchange = () => { lines[+c.dataset.on].on = c.checked; summary(m); });
    m.querySelectorAll("[data-new]").forEach(b => b.onclick = () => { const l = lines[+b.dataset.new];
      const host = m.closest(".ov"); host.style.display = "none";
      productEdit(null, { name:l.desc.replace(/\s+/g," ").replace(/(^|\s)\S/g, s => s.toUpperCase()), unit:l.unit, cost:l.price, sup:[l.sup], cat: l.unit==="φιάλη" ? "Ποτά" : S.cats[0], min:{ w1: w==="w1"?2:0, w2: w==="w2"?2:0 }, onDone: p => { l.p = p; l.on = true; } });
      const iv = setInterval(() => { if(!document.querySelector(".ov:not([style*='none'])")){ clearInterval(iv); host.style.display = ""; draw(m); summary(m); } }, 200); });
    summary(m); };
  const summary = m => { const ok = lines.filter(l => l.on && l.p), miss = lines.filter(l => !l.p).length;
    m.querySelector("#sum").innerHTML = `<b>${ok.length}</b> από ${lines.length} γραμμές θα μπουν στην <b>${E(W(w).name)}</b>${miss?` · <span style="color:#9a3412">${miss} νέα προϊόντα δεν έχουν δημιουργηθεί ακόμα</span>`:""}`; };
  modal(`<h3>🧾 Τιμολόγιο ${E(inv.supplier)}<button class="x" data-x>×</button></h3>
   <div class="alert info" style="margin-bottom:12px">✅ <div>Το τιμολόγιο διαβάστηκε${src ? " από το link σας" : ""}. Πηγή: <b>${E(inv.provider)}</b>. Τα στοιχεία προέρχονται από τον ΜΑΡΚ, οπότε είναι ίδια με όσα βλέπει η ΑΑΔΕ.</div></div>
   <div class="invh"><div><small>Προμηθευτής</small><b>${E(inv.supplier)}</b></div><div><small>ΑΦΜ</small><b>${E(inv.afm)}</b></div><div><small>ΜΑΡΚ</small><b>${E(inv.mark)}</b></div><div><small>Αρ. · Ημερομηνία</small><b>${E(inv.no)} · ${new Date(inv.date).toLocaleDateString("el-GR")}</b></div>
     <div><small>Καθαρή αξία</small><b>${eur(tot)}</b></div><div><small>ΦΠΑ</small><b>${eur(vatT)}</b></div><div><small>Σύνολο</small><b>${eur(tot+vatT)}</b></div><div><small>Γραμμές</small><b>${lines.length}</b></div></div>
   <div class="row" style="margin:16px 0 8px"><b>Παραλαβή στην:</b><div class="seg" id="iw">${whs.map(x => `<button type="button" data-w="${x.id}" class="${x.id===w?"on":""}">${x.id==="w1"?"🥞":"🍸"} ${E(x.name)}</button>`).join("")}</div></div>
   <div id="lines"></div>
   <div class="alert warn" style="margin-top:12px" id="sum"></div>
   ${src && SEED.INVOICES[key].mark==="400016278701168" ? `<p class="small muted" style="margin-top:8px">Στο demo εμφανίζονται μόνο οι γραμμές του τιμολογίου που αφορούν την αποθήκη. Στην πραγματική εφαρμογή διαβάζονται όλες και όσες δεν σας ενδιαφέρουν τις ξετσεκάρετε.</p>` : ""}
   <div class="row" style="margin-top:14px"><button class="btn p" id="go">✓ Παραλαβή στην αποθήκη</button><button class="btn" data-x>Άκυρο</button></div>`, m => {
    m.querySelectorAll("#iw button").forEach(b => b.onclick = () => { w = b.dataset.w; m.querySelectorAll("#iw button").forEach(x => x.classList.toggle("on", x===b)); summary(m); });
    draw(m);
    m.querySelector("#go").onclick = () => { const ok = lines.filter(l => l.on && l.p); if(!ok.length) return toast("Δεν επιλέχθηκε καμία γραμμή.", 1);
      if(S.moves.some(x => x.mark === inv.mark) && !confirm("Αυτό το τιμολόγιο (ίδιος ΜΑΡΚ) έχει ήδη περαστεί. Να περαστεί ξανά;")) return;
      let changed = 0; ok.forEach(l => { if(Math.abs(l.p.cost - l.price) > .005){ l.p.cost = l.price; changed++; } move({ type:"in", w, pid:l.p.id, qty:l.q, doc:`${inv.supplier} · ${inv.no}`, mark:inv.mark }); });
      save(); close(); S.page = "moves"; render(); toast(`✅ <div>Παραλήφθηκαν <b>${ok.length}</b> προϊόντα στην ${E(W(w).short)}.${changed?` Ενημερώθηκαν ${changed} τιμές αγοράς.`:""}</div>`); };
  }, true);
}

/* ---------- κάμερα / barcode ---------- */
function scanModal(title, done, samples, keep, qr){
  let stream = null, timer = null;
  const stop = () => { clearInterval(timer); stream && stream.getTracks().forEach(t => t.stop()); };
  modal(`<h3>📷 ${E(title)}<button class="x" data-x>×</button></h3>
    <div class="drop"><video class="cam" id="vid" playsinline muted style="display:none"></video><p class="small muted" id="cst">Ενεργοποίηση κάμερας…</p></div>
    <p class="small muted" style="margin:12px 0 6px;font-weight:700">Χωρίς κάμερα; Γράψτε τον κωδικό ή διαλέξτε ένα δείγμα:</p>
    <div class="row" style="flex-wrap:nowrap"><input class="inp" id="man" placeholder="${qr?"Link τιμολογίου":"Barcode"}"><button class="btn d" id="mok">OK</button></div>
    <div class="row" style="margin-top:10px">${samples.map(s => `<button class="btn s" data-sm="${E(s)}">${E(s.length>34?s.slice(0,34)+"…":s)}</button>`).join("")}</div>`, m => {
    const fin = c => { stop(); if(keep){ m.closest(".ov").remove(); } else close(); done(c); };
    m.querySelector("#mok").onclick = () => { const v = m.querySelector("#man").value.trim(); if(v) fin(v); };
    m.querySelectorAll("[data-sm]").forEach(b => b.onclick = () => fin(b.dataset.sm));
    m.closest(".ov").addEventListener("remove-ov", stop);
    const st = m.querySelector("#cst"), v = m.querySelector("#vid");
    if(!navigator.mediaDevices?.getUserMedia) return st.textContent = "Η κάμερα δεν είναι διαθέσιμη σε αυτή τη συσκευή.";
    navigator.mediaDevices.getUserMedia({ video:{ facingMode:"environment" } }).then(s => { stream = s; v.srcObject = s; v.style.display = ""; v.play();
      if(!("BarcodeDetector" in window)){ st.textContent = "Η κάμερα άνοιξε. Η αυτόματη ανάγνωση υποστηρίζεται σε Chrome (Android). Στην τελική εφαρμογή δουλεύει παντού."; return; }
      const bd = new BarcodeDetector({ formats: qr ? ["qr_code"] : ["ean_13","ean_8","code_128","qr_code","upc_a"] }); st.textContent = qr ? "Στρέψτε την κάμερα στο QR του τιμολογίου" : "Στρέψτε την κάμερα στο barcode";
      timer = setInterval(async () => { try { const r = await bd.detect(v); if(r[0]) fin(r[0].rawValue); } catch(e){} }, 350);
    }).catch(() => st.textContent = "Δεν δόθηκε άδεια για την κάμερα. Χρησιμοποιήστε το πεδίο από κάτω.");
  }, false, true);
}

/* ---------- ΚΙΝΗΣΕΙΣ ---------- */
let mf = { type:"", per:"30", q:"" };
VIEWS.moves = el => {
  el.innerHTML = `<div class="card"><div class="row" style="margin-bottom:12px">
     <select class="inp" id="mfT" style="width:auto"><option value="">Όλες οι κινήσεις</option>${Object.entries(TYPES).map(([k,v]) => `<option value="${k}" ${mf.type===k?"selected":""}>${v[0]}</option>`).join("")}</select>
     <select class="inp" id="mfP" style="width:auto">${PER.map(([k,t]) => `<option value="${k}" ${mf.per===k?"selected":""}>${t}</option>`).join("")}</select>
     <input class="inp" id="mfQ" placeholder="🔍 Προϊόν" value="${E(mf.q)}" style="flex:1;min-width:160px">
     ${can("receive")||can("consume") ? `<button class="btn p" id="mnew">⇅ Νέα κίνηση</button>` : ""}</div><div id="ml"></div></div>`;
  const draw = () => { const [s,e] = range(mf.per), ids = visWh().map(w => w.id), q = mf.q.toLowerCase();
    const ms = S.moves.filter(m => (!mf.type || m.type===mf.type) && (ids.includes(m.w) || ids.includes(m.w2)) && new Date(m.t) >= s && new Date(m.t) <= e && (!q || (P(m.pid)?.name+P(m.pid)?.code).toLowerCase().includes(q))).reverse();
    $("#ml").innerHTML = movesTable(ms.slice(0,150)) + `<p class="small muted" style="margin-top:10px">${ms.length} κινήσεις${ms.length>150?" (εμφανίζονται οι 150 πιο πρόσφατες)":""}</p>`; };
  draw();
  $("#mfT").onchange = e => { mf.type = e.target.value; draw(); }; $("#mfP").onchange = e => { mf.per = e.target.value; draw(); }; $("#mfQ").oninput = e => { mf.q = e.target.value; draw(); };
  $("#mnew") && ($("#mnew").onclick = () => moveModal(can("receive") ? "in" : "out"));
};

/* ---------- ΑΝΑΦΟΡΕΣ ---------- */
let rp = "week";
VIEWS.reports = el => {
  if(!can("reports")) return el.innerHTML = `<div class="alert lock">🔒 Ο χρήστης ${E(me().name)} δεν βλέπει αναφορές.</div>`;
  const whs = visWh(), outs = sumMoves(rp,["out","waste"],whs), ins = sumMoves(rp,["in"],whs), waste = outs.filter(m => m.type==="waste");
  const v = a => a.reduce((x,m) => x + m.qty*m.cost, 0);
  const g = {}; outs.forEach(m => { const k = m.pid; g[k] = g[k] || { q:0, v:0, w1:0, w2:0 }; g[k].q += m.qty; g[k].v += m.qty*m.cost; g[k][m.w] += m.qty; });
  const rows = Object.entries(g).sort((a,b) => b[1].v - a[1].v);
  const byCat = {}; rows.forEach(([id,x]) => { const c = P(id)?.cat || "—"; byCat[c] = (byCat[c]||0) + x.v; });
  const [s,e] = range(rp), days = Math.max(1, Math.round((Math.min(e, new Date()) - s)/864e5) + 1);
  el.innerHTML = `<div class="card"><div class="row"><div class="seg" id="rper">${PER.map(([k,t]) => `<button class="${k===rp?"on":""}" data-k="${k}">${t}</button>`).join("")}</div><button class="btn sp" id="csv" style="margin-left:auto">⬇ Excel (CSV)</button><button class="btn" onclick="print()">🖨 Εκτύπωση</button></div>
    <p class="small muted" style="margin-top:8px">${s.toLocaleDateString("el-GR")} – ${new Date(Math.min(e,new Date())).toLocaleDateString("el-GR")} · ${whs.map(w => E(w.name)).join(" + ")}</p></div>
   <div class="kpis">
    <div class="kpi"><small>Έφυγαν (κατανάλωση + φθορές)</small><b>${eur(v(outs))}</b><span>${eur(v(outs)/days)} / ημέρα κατά μέσο όρο</span></div>
    <div class="kpi"><small>Παραλαβές</small><b>${eur(v(ins))}</b><span>${new Set(ins.map(m => m.doc)).size} παραστατικά</span></div>
    <div class="kpi"><small>Φθορές</small><b style="color:var(--bad)">${eur(v(waste))}</b><span>${waste.length} καταγραφές</span></div>
    <div class="kpi"><small>Αξία αποθήκης τώρα</small><b>${eur(stockVal(whs))}</b><span>${S.products.length} προϊόντα</span></div></div>
   <div class="g2"><div class="card"><h2>Ανά κατηγορία</h2>${Object.entries(byCat).sort((a,b) => b[1]-a[1]).map(([c,x]) => { const mx = Math.max(...Object.values(byCat)); return `<div style="margin:9px 0"><div class="row small"><b>${E(c)}</b><span style="margin-left:auto">${eur(x)}</span></div><div class="meter" style="width:100%;height:9px;margin-top:4px"><i style="width:${x/mx*100}%;background:var(--brand)"></i></div></div>`; }).join("") || `<div class="empty">Καμία κίνηση.</div>`}</div>
   <div class="card"><h2>Ημερήσια εικόνα (30 ημέρες)</h2>${chart(30, whs)}</div></div>
   <div class="card"><h2>Τι έφυγε, ανά προϊόν</h2><div class="tw"><table class="resp"><thead><tr><th>Κωδικός</th><th>Προϊόν</th>${whs.length>1?`<th class="n">Κρεπερί-Καφέ</th><th class="n">Κλαμπ</th>`:""}<th class="n">Σύνολο</th><th class="n">Αξία</th><th class="n">Μ.Ο./ημέρα</th></tr></thead><tbody>${rows.map(([id,x]) => { const p = P(id) || { code:"", name:"(διαγραμμένο)", unit:"" };
      return `<tr data-pid="${id}"><td><span class="code">${E(p.code)}</span></td><td class="full"><b>${E(p.name)}</b></td>${whs.length>1?`<td class="n" data-h="Κρεπερί">${num(x.w1)}</td><td class="n" data-h="Κλαμπ">${num(x.w2)}</td>`:""}<td class="n" data-h="Σύνολο">${qty(x.q,p.unit)}</td><td class="n" data-h="Αξία"><b>${eur(x.v)}</b></td><td class="n" data-h="Μ.Ο.">${num(Math.round(x.q/days*100)/100)}</td></tr>`; }).join("")}</tbody></table></div></div>`;
  el.querySelectorAll("#rper button").forEach(b => b.onclick = () => { rp = b.dataset.k; render(); });
  $("#csv").onclick = () => { const L = [["Κωδικός","Προϊόν","Μονάδα","Κρεπερί-Καφέ","Κλαμπ","Σύνολο","Αξία €"]]; rows.forEach(([id,x]) => { const p = P(id) || {}; L.push([p.code,p.name,p.unit,x.w1,x.w2,x.q,(Math.round(x.v*100)/100)]); });
    const csv = "﻿" + L.map(r => r.map(c => `"${String(c ?? "").replace(/"/g,'""')}"`).join(";")).join("\n"); const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([csv],{type:"text/csv"})); a.download = `apothiki-${rp}.csv`; a.click(); };
  bindRows(el);
};

/* ---------- ΕΙΔΟΠΟΙΗΣΕΙΣ ---------- */
VIEWS.alerts = el => {
  const L = lows(), list = L.map(x => ({ ...x, s:suggest(x.p,x.w) }));
  el.innerHTML = `<div class="alert warn">🔔 <div>Όταν ένα προϊόν πέσει κάτω από το <b>κάτω όριο</b> της αποθήκης του, βγαίνει ειδοποίηση εδώ, στο καμπανάκι και (στην τελική εφαρμογή) με email ή Viber στους υπεύθυνους παραλαβών.</div></div>
   <div class="card"><h2>Χρειάζεται παραγγελία (${L.length})${L.length?`<button class="btn s p sp" id="shop">🛒 Λίστα αγορών</button>`:""}</h2>${lowTable(L)}</div>
   <div class="card"><h2>⚙️ Ρύθμιση ορίων</h2><p class="small muted">Το κάτω όριο μπαίνει ξεχωριστά για κάθε αποθήκη από την καρτέλα του προϊόντος (Επεξεργασία). Π.χ. τα νερά: 48 στην κρεπερί, 96 στο κλαμπ.</p></div>`;
  bindRows(el);
  $("#shop") && ($("#shop").onclick = () => { const by = {}; list.forEach(x => (by[x.w] = by[x.w] || []).push(x));
    const txt = Object.entries(by).map(([w,a]) => `${W(w).name}:\n` + a.map(x => `• ${x.p.name}: ${num(x.s)} ${x.p.unit}`).join("\n")).join("\n\n");
    modal(`<h3>🛒 Λίστα αγορών<button class="x" data-x>×</button></h3><textarea class="inp" rows="14" id="sl" style="font-family:inherit">${E(txt)}</textarea>
      <div class="row" style="margin-top:12px"><button class="btn p" id="cp">Αντιγραφή</button><a class="btn" target="_blank" rel="noopener" href="viber://forward?text=${encodeURIComponent(txt)}">Viber</a><a class="btn" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(txt)}">WhatsApp</a><button class="btn" onclick="print()">🖨</button></div>`, m => {
      m.querySelector("#cp").onclick = () => { navigator.clipboard?.writeText(m.querySelector("#sl").value); toast("📋 Αντιγράφηκε."); }; }); });
};

/* ---------- ΧΡΗΣΤΕΣ ---------- */
VIEWS.users = el => {
  const adm = can("users");
  el.innerHTML = `${adm ? "" : `<div class="alert lock">🔒 Βλέπετε τα δικαιώματα, αλλά μόνο ο ιδιοκτήτης τα αλλάζει.</div>`}
  <div class="card"><h2>👥 Χρήστες${adm?`<button class="btn s p sp" id="uadd">＋ Νέος χρήστης</button>`:""}</h2>
  <div class="tw"><table class="perm"><thead><tr><th>Δικαίωμα</th>${S.users.map(u => `<th style="text-align:center"><span class="usr" style="display:inline-flex;border:0;padding:0;background:none"><span class="av" style="background:${u.color}">${E(u.name[0])}</span></span><br>${E(u.name)}<br><span style="font-weight:500;text-transform:none;letter-spacing:0">${E(u.role)}</span></th>`).join("")}</tr></thead><tbody>
    <tr><td><b>Αποθήκες που βλέπει</b></td>${S.users.map(u => `<td>${S.wh.map(w => `<label style="display:flex;gap:4px;justify-content:center;font-size:12px"><input type="checkbox" data-u="${u.id}" data-wh="${w.id}" ${u.wh.includes(w.id)?"checked":""} ${adm&&u.id!=="u1"?"":"disabled"}>${w.id==="w1"?"🥞":"🍸"}</label>`).join("")}</td>`).join("")}</tr>
    ${SEED.PERMS.map(([k,t]) => `<tr><td>${E(t)}</td>${S.users.map(u => `<td><input type="checkbox" data-u="${u.id}" data-k="${k}" ${u.p[k]?"checked":""} ${adm&&u.id!=="u1"?"":"disabled"}></td>`).join("")}</tr>`).join("")}
  </tbody></table></div><p class="small muted" style="margin-top:10px">Κάθε κίνηση γράφεται με το όνομα του χρήστη και την ώρα, ώστε να ξέρετε ποιος έβγαλε τι. Τα δικαιώματα του ιδιοκτήτη δεν αλλάζουν.</p></div>`;
  el.querySelectorAll("input[data-k]").forEach(c => c.onchange = () => { const u = U(c.dataset.u); u.p[c.dataset.k] = c.checked; save(); toast(`🔐 ${E(u.name)}: «${E(SEED.PERMS.find(x => x[0]===c.dataset.k)[1])}» ${c.checked?"ενεργό":"ανενεργό"}`); });
  el.querySelectorAll("input[data-wh]").forEach(c => c.onchange = () => { const u = U(c.dataset.u); if(!c.checked && u.wh.length===1){ c.checked = true; return toast("Κάθε χρήστης χρειάζεται τουλάχιστον μία αποθήκη.", 1); }
    u.wh = c.checked ? [...new Set([...u.wh, c.dataset.wh])] : u.wh.filter(x => x !== c.dataset.wh); save(); toast(`🔐 ${E(u.name)}: ${c.checked?"βλέπει":"δεν βλέπει"} την ${E(W(c.dataset.wh).short)}`); });
  $("#uadd") && ($("#uadd").onclick = () => modal(`<h3>＋ Νέος χρήστης<button class="x" data-x>×</button></h3><form class="f" id="uf"><div class="two"><label>Όνομα<input name="n" required></label><label>Ρόλος<input name="r" placeholder="π.χ. Σερβιτόρος" required></label></div>
     <label>Ξεκινά με τα δικαιώματα του<select name="t">${S.users.map(u => `<option value="${u.id}">${E(u.name)} · ${E(u.role)}</option>`).join("")}</select></label><div class="row"><button class="btn p">Δημιουργία</button></div></form>`, m => {
     m.querySelector("#uf").onsubmit = e => { e.preventDefault(); const f = new FormData(e.target), t = U(f.get("t")); if(!String(f.get("n")).trim()) return;
       S.users.push({ id:nid("u"), name:String(f.get("n")).trim(), role:String(f.get("r")).trim(), color:["#0e7490","#be185d","#4d7c0f","#7c2d12"][S.users.length%4], wh:[...t.wh], p:{ ...t.p, users:false } }); save(); close(); render(); toast("✅ Ο χρήστης δημιουργήθηκε."); }; }));
};

/* ---------- modal ---------- */
function modal(html, bind, wide, stack){
  if(!stack) $$(".ov").forEach(o => { o.dispatchEvent(new Event("remove-ov")); o.remove(); });
  const ov = document.createElement("div"); ov.className = "ov"; ov.innerHTML = `<div class="mod ${wide?"wide":""}">${html}</div>`;
  document.body.appendChild(ov); const m = ov.firstChild;
  const cl = () => { ov.dispatchEvent(new Event("remove-ov")); ov.remove(); };
  ov.addEventListener("click", e => { if(e.target === ov || e.target.closest("[data-x]")) cl(); });
  bind && bind(m);
  const f = m.querySelector("input:not([type=checkbox]):not([disabled])"); f && innerWidth > 700 && f.focus();
}
function close(){ const o = $$(".ov").pop(); if(o){ o.dispatchEvent(new Event("remove-ov")); o.remove(); } }
document.addEventListener("keydown", e => { if(e.key === "Escape") close(); });

render();
setTimeout(() => { const n = lows().length; if(n) toast(`🔔 <div><b>${n} προϊόντα</b> είναι κάτω από το κάτω όριο. Δείτε τα στις Ειδοποιήσεις.</div>`, true); }, 900);
})();
