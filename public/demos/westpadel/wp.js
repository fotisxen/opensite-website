/* westpadel · OpenSite demo */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const PAGE = document.body.dataset.page || "home";
const H = document.documentElement;
/* ?clean ακολουθεί σε όλες τις σελίδες του demo */
try{ if(H.classList.contains("clean")) sessionStorage.setItem("wp-clean","1"); }catch(e){}
const CLEAN = (()=>{ try{ return sessionStorage.getItem("wp-clean")==="1"; }catch(e){ return false; } })();
if(CLEAN){ H.classList.add("clean"); H.classList.remove("notes"); }
function fixLinks(){ if(!CLEAN) return; $$("a[href$='.html'],a[href*='.html#'],a[href*='.html?']").forEach(a=>{ const h=a.getAttribute("href"); if(/^https?:/.test(h)||h.includes("clean")) return; const [p,hash]=h.split("#"); a.setAttribute("href", p+(p.includes("?")?"&":"?")+"clean"+(hash?"#"+hash:"")); }); }
const io = new IntersectionObserver(e => e.forEach(x => { if(x.isIntersecting){ x.target.classList.add("in"); io.unobserve(x.target);} }), {threshold:.08});
const reveal = () => $$(".rv:not(.in)").forEach(e => io.observe(e));
const toast = t => { const el = $("#toast"); el.textContent = t; el.classList.add("on"); clearTimeout(el._t); el._t = setTimeout(()=>el.classList.remove("on"), 2600); };
const eur = n => n.toLocaleString("el-GR",{minimumFractionDigits:n%1?2:0,maximumFractionDigits:2})+" €";
function chrome(){
  document.body.insertAdjacentHTML("beforeend", `<div class="scrim" id="scrim"></div><aside class="drawer" id="drawer"><div class="dr-head"><h3 id="drT"></h3><button id="drX" aria-label="Κλείσιμο">×</button></div><div class="dr-body" id="drBody"></div></aside><div class="lb" id="lb"><button class="x" id="lbX" aria-label="Κλείσιμο">×</button><img id="lbImg" alt=""></div><div class="toast" id="toast" role="status"></div><button class="notes-toggle" id="notesToggle" type="button">Σημειώσεις demo</button>`);
  const mm = $("#mmenu"); if(mm){ $("#burger").onclick = () => mm.classList.add("on"); $("#mx").onclick = () => mm.classList.remove("on"); $$("a", mm).forEach(a => a.addEventListener("click", () => mm.classList.remove("on"))); }
  $("#drX").onclick = closeDr; $("#scrim").onclick = closeDr;
  $("#lbX").onclick = () => $("#lb").classList.remove("on"); $("#lb").onclick = e => { if(e.target.id==="lb") $("#lb").classList.remove("on"); };
  document.addEventListener("click", e => { const z = e.target.closest(".zoom"); if(!z || e.target.closest("button")) return; const im = z.tagName==="IMG" ? z : z.querySelector("img"); if(!im) return; $("#lbImg").src = im.src; $("#lbImg").alt = im.alt; $("#lb").classList.add("on"); });
  addEventListener("keydown", e => { if(e.key==="Escape"){ closeDr(); $("#lb").classList.remove("on"); mm && mm.classList.remove("on"); } });
  $("#notesToggle").onclick = () => { const on = H.classList.toggle("notes"); try{ localStorage.setItem("wp-notes", on?"on":"off"); }catch(e){} };
  fixLinks(); reveal();
}
function openDr(title, html, bind){ $("#drT").textContent = title; $("#drBody").innerHTML = html; $("#drawer").classList.add("on"); $("#scrim").classList.add("on"); bind && bind($("#drBody")); }
function closeDr(){ $("#drawer").classList.remove("on"); $("#scrim").classList.remove("on"); }
const store = { get(k,d){ try{ return JSON.parse(localStorage.getItem("wp-"+k)) ?? d; }catch(e){ return d; } }, set(k,v){ try{ localStorage.setItem("wp-"+k, JSON.stringify(v)); }catch(e){} } };
const phoneOk = v => v.replace(/\D/g,"").length >= 10;
const IG = "https://www.instagram.com/westpadelclub.skg/", TEL = "2310 685 169", TELH = "tel:+302310685169";
const ADDR = "Προέκταση Στρατηγού Μακρυγιάννη, Εύοσμος";
const MARK = (c="#fff") => { let d = ""; for(let y=3;y<=31;y+=4.6) for(let x=3;x<=31;x+=4.6){ if(Math.hypot(x-17,y-17) < 14.2) d += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="1.75"/>`; } return `<svg viewBox="0 0 34 34" fill="${c}" aria-hidden="true">${d}</svg>`; };
const COURTS = [
  {id:"c1", n:"Court 1", t:"in", d:"Κλειστό · panoramic"},
  {id:"c2", n:"Court 2", t:"in", d:"Κλειστό · panoramic"},
  {id:"c3", n:"Court 3", t:"out", d:"Ανοιχτό · με φωτισμό"},
  {id:"c4", n:"Court 4", t:"out", d:"Ανοιχτό · με φωτισμό"}
];
const TIMES = ["08:00","09:30","11:00","12:30","14:00","15:30","17:00","18:30","20:00","21:30","23:00"];
const DN = ["Κυρ","Δευ","Τρί","Τετ","Πέμ","Παρ","Σάβ"], DNL = ["Κυριακή","Δευτέρα","Τρίτη","Τετάρτη","Πέμπτη","Παρασκευή","Σάββατο"], MN = ["Ιαν","Φεβ","Μαρ","Απρ","Μαΐ","Ιουν","Ιουλ","Αυγ","Σεπ","Οκτ","Νοε","Δεκ"];
const PRICE = {off:24, peak:32};
const ADD = {rk:[3,"Ενοικίαση ρακέτας","/ ρακέτα"], bl:[5,"Καινούργιες μπάλες","τρίο"]};
const day = i => { const d = new Date(); d.setHours(0,0,0,0); d.setDate(d.getDate()+i); return d; };
const iso = d => d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
const fmtD = d => `${DNL[d.getDay()]} ${d.getDate()} ${MN[d.getMonth()]}`;
const isPeak = (d,t) => d.getDay()===0 || d.getDay()===6 || t >= "17:00";
const price = (d,t) => isPeak(d,t) ? PRICE.peak : PRICE.off;
const hsh = s => { let h = 2166136261; for(const c of s){ h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return (h>>>0)/4294967295; };
const mine = () => store.get("bk", []);
const state = (d,c,t) => { const k = iso(d)+c+t; if(mine().some(b=>b.k===k)) return "me";
  const now = new Date(); if(iso(d)===iso(now) && t < String(now.getHours()).padStart(2,"0")+":"+String(now.getMinutes()).padStart(2,"0")) return "x";
  const r = hsh(k), busy = (isPeak(d,t) ? .62 : .3) - Math.min(.25, (d - day(0))/864e5*.03);
  if(r < busy) return "x"; if(r < busy + .07) return "op"; return "free"; };
const LV = n => n.toFixed(1).replace(".",",");
/* ---- header / footer ---- */
const NAV = [["book.html","Κράτηση γηπέδου","book"],["matches.html","Βρες παίκτες","matches"],["academy.html","Ακαδημία","academy"],["events.html","Τουρνουά & events","events"],["demo.html#prices","Τιμές","prices"]];
document.body.insertAdjacentHTML("afterbegin", `
<p class="top">Κλείσε γήπεδο online, όποια ώρα θες<span class="x2"> · Κλειστά γήπεδα για όλο τον χειμώνα</span> · <a href="${TELH}">${TEL}</a></p>
<header class="hdr"><div class="wrap">
  <a class="logo" href="demo.html">${MARK()}<b>West<br>Padel<br>Club</b></a>
  <nav>${NAV.map(([h,t,k])=>`<a href="${h}" class="${k===PAGE?"on":""}">${t}</a>`).join("")}</nav>
  <a class="tel" href="${TELH}">${TEL}</a>
  <a class="btn btn-s" href="book.html">Κλείσε γήπεδο</a>
  <button class="burger" id="burger" aria-label="Μενού"><span></span><span></span><span></span></button>
</div></header>
<div class="mmenu" id="mmenu"><button class="x" id="mx" aria-label="Κλείσιμο">×</button><div class="wrap">
  <a class="l" href="demo.html">Αρχική</a>${NAV.map(([h,t])=>`<a class="l" href="${h}">${t}</a>`).join("")}<a class="l" href="admin.html">Διαχείριση club</a>
  <p style="margin-top:24px;color:#9aa6c2">${ADDR}<br><a href="${TELH}" style="color:#d6f23c">${TEL}</a></p></div></div>`);
document.body.insertAdjacentHTML("beforeend", `
<footer class="foot"><div class="wrap"><div class="g">
  <div><a class="logo" href="demo.html">${MARK("#d6f23c")}<b>West<br>Padel<br>Club</b></a><p style="margin-top:18px;max-width:300px">Σύγχρονο padel club με indoor & outdoor courts, για παιχνίδι όλο τον χρόνο, στη δυτική Θεσσαλονίκη.</p>
   <p class="spn ph" data-note="Αν θέλετε, εδώ μπαίνουν οι χορηγοί σας">Με την υποστήριξη της <b>TARGET GROUP</b></p></div>
  <div><h4>Παίξε</h4><ul><li><a href="book.html">Κράτηση γηπέδου</a></li><li><a href="matches.html">Βρες παίκτες</a></li><li><a href="demo.html#prices">Τιμές & πακέτα</a></li><li><a href="demo.html#gift">Δωροκάρτες</a></li></ul></div>
  <div><h4>Club</h4><ul><li><a href="academy.html">Ακαδημία & μαθήματα</a></li><li><a href="events.html">Τουρνουά & events</a></li><li><a href="${IG}" target="_blank" rel="noopener">Instagram</a></li><li><a href="admin.html">Διαχείριση</a></li></ul></div>
  <div><h4>Επικοινωνία</h4><ul><li>${ADDR}</li><li><a href="${TELH}">${TEL}</a></li><li class="ph" data-note="Ωράριο: από εσάς">Καθημερινά 08:00 – 00:30</li></ul></div>
</div><div class="b"><span>© ${new Date().getFullYear()} West Padel Club SKG · <a href="demo.html#faq">Όροι κράτησης & ακύρωσης</a></span><span>Demo από <a href="https://opensite.gr" target="_blank" rel="noopener">OpenSite</a></span></div></div></footer>
<div class="mbar"><a class="btn btn-o" href="${TELH}">Κλήση</a><a class="btn" href="book.html">Κλείσε γήπεδο</a></div>`);
chrome();
/* ---- κοινά: εγγραφή σε κάτι (μάθημα, τουρνουά) ---- */
const signup = (title, what, extra="") => openDr(title, `<p class="small" style="margin-bottom:16px">${what}</p>${extra}
  <label class="field"><span>Ονοματεπώνυμο</span><input id="sn" autocomplete="name"></label><label class="field"><span>Κινητό</span><input id="sm" inputmode="tel" autocomplete="tel"></label>
  <p class="err" id="se"></p><button class="btn btn-d" style="width:100%" id="sgo">Δήλωση συμμετοχής</button>`, b => {
  $("#sgo").onclick = () => { const n = $("#sn").value.trim(); if(!n || !phoneOk($("#sm").value)){ $("#se").textContent = "Συμπλήρωσε όνομα και κινητό."; return; }
    const s = store.get("signups", []); s.unshift({t:title, w:what.slice(0,60), n, d:new Date().toISOString()}); store.set("signups", s);
    b.innerHTML = `<div class="conf"><p class="ey">Έγινε</p><h3 class="h2" style="font-size:44px">Τα λέμε<br><i>στο court!</i></h3><p class="small" style="margin-top:12px">Σου στείλαμε SMS με τις λεπτομέρειες, ${n.split(" ")[0]}. Θα σου θυμίσουμε και μια μέρα πριν.</p></div>`; }; });
/* ================= HOME ================= */
if(PAGE==="home"){
  const d0 = day(0), free = []; TIMES.forEach(t => COURTS.forEach(c => { if(state(d0,c.id,t)==="free" && !free.some(f=>f.t===t)) free.push({t,c}); }));
  $("#liveCh").innerHTML = free.length ? free.slice(0,9).map(f=>`<a href="book.html?d=0&t=${f.t}">${f.t} · ${f.c.t==="in"?"Indoor":"Outdoor"}</a>`).join("") : `<a href="book.html?d=1">Σήμερα γεμάτο · δες αύριο</a>`;
  $("#liveN").textContent = free.length;
  $("#qd").innerHTML = Array.from({length:7},(_,i)=>`<option value="${i}">${i===0?"Σήμερα":i===1?"Αύριο":fmtD(day(i))}</option>`).join("");
  $("#qgo").onclick = () => { location.href = `book.html?d=${$("#qd").value}&p=${$("#qp").value}&ct=${$("#qt").value}` + (CLEAN?"&clean":""); };
  /* δωροκάρτα */
  let g = {a:50, c:"", to:""};
  const drawG = () => { $("#gc").className = "gcard " + g.c; $("#gA").textContent = g.a + " €"; $("#gT").textContent = g.to ? "Για: " + g.to : "Για κάποιον που αγαπά το padel"; $("#gCta").textContent = "Αγορά δωροκάρτας · " + eur(g.a); };
  $("#gAm").onclick = e => { const b = e.target.closest("[data-a]"); if(!b) return; g.a = +b.dataset.a; $$("#gAm button").forEach(x=>x.classList.toggle("on", x===b)); drawG(); };
  $("#gCo").onclick = e => { const b = e.target.closest("[data-c]"); if(!b) return; g.c = b.dataset.c; $$("#gCo button").forEach(x=>x.classList.toggle("on", x===b)); drawG(); };
  $("#gTo").oninput = e => { g.to = e.target.value.trim(); drawG(); };
  $("#gCta").onclick = () => openDr("Δωροκάρτα " + eur(g.a), `<p class="small" style="margin-bottom:14px">Η δωροκάρτα στέλνεται αμέσως με email ή SMS, με κωδικό που εξαργυρώνεται σε κρατήσεις, μαθήματα και τουρνουά. Ισχύει 12 μήνες.</p>
    <label class="field"><span>Email ή κινητό παραλήπτη</span><input id="gr"></label><label class="field"><span>Μήνυμα (προαιρετικό)</span><textarea id="gm" placeholder="Καλά Χριστούγεννα! Πάμε για ένα match;"></textarea></label>
    <div class="pay"><label><input type="radio" name="gp" checked><span>Κάρτα / Apple Pay / Google Pay<small>Ασφαλής πληρωμή μέσω τράπεζας</small></span></label><label><input type="radio" name="gp"><span>IRIS<small>Από το e-banking σου</small></span></label></div>
    <p class="err" id="ge"></p><button class="btn btn-d" style="width:100%" id="gbuy">Πληρωμή ${eur(g.a)}</button>`, b => {
    $("#gbuy").onclick = () => { if($("#gr").value.trim().length < 5){ $("#ge").textContent = "Γράψε email ή κινητό."; return; }
      const code = "WPC-" + Math.random().toString(36).slice(2,6).toUpperCase() + "-" + Math.random().toString(36).slice(2,6).toUpperCase();
      const gs = store.get("gifts", []); gs.unshift({a:g.a, d:new Date().toISOString()}); store.set("gifts", gs);
      b.innerHTML = `<div class="conf"><p class="ey">Στάλθηκε</p><p class="code" style="font-size:34px">${code}</p><p class="small">Η δωροκάρτα των ${eur(g.a)} στάλθηκε στο ${$("#gr").value}. Λήγει σε 12 μήνες.</p></div>`; }; });
  drawG();
}
/* ================= BOOK ================= */
if(PAGE==="book"){
  const qs = new URLSearchParams(location.search);
  let f = {d:+(qs.get("d")||0), type:qs.get("ct")||"all", part:qs.get("p")||"all"}, sel = qs.get("t") ? null : null, opt = {rk:0, bl:false, pl:4, open:false};
  const preT = qs.get("t");
  const drawDays = () => { $("#days").innerHTML = Array.from({length:14},(_,i)=>{ const d = day(i); return `<button type="button" data-d="${i}" class="${i===f.d?"on":""}">${i===0?"Σήμερα":DN[d.getDay()]}<b>${d.getDate()}</b>${MN[d.getMonth()]}</button>`; }).join(""); };
  const inPart = t => f.part==="all" || (f.part==="am" && t<"14:00") || (f.part==="pm" && t>="14:00" && t<"18:30") || (f.part==="ev" && t>="18:30");
  const drawGrid = () => { const d = day(f.d), C = COURTS.filter(c=>f.type==="all"||c.t===f.type), T = TIMES.filter(inPart);
    $("#gridT").textContent = fmtD(d);
    $("#grid").innerHTML = `<thead><tr><th>Γήπεδο</th>${T.map(t=>`<th>${t}</th>`).join("")}</tr></thead><tbody>` + C.map(c=>`<tr><td><b>${c.n}</b><small>${c.d}</small></td>${T.map(t=>{ const s = state(d,c.id,t), on = sel && sel.c===c.id && sel.t===t && sel.d===f.d;
      if(s==="x") return `<td><span class="sl x" aria-label="Κλεισμένο"></span></td>`;
      if(s==="me") return `<td><span class="sl on" style="display:grid;place-items:center">Δικό σου</span></td>`;
      if(s==="op") return `<td><button type="button" class="sl op" data-op="${c.id}|${t}" title="Open match: λείπουν παίκτες">+1 παίκτης</button></td>`;
      return `<td><button type="button" class="sl ${isPeak(d,t)?"pk":""} ${on?"on":""}" data-c="${c.id}" data-t="${t}">${price(d,t)} €</button></td>`; }).join("")}</tr>`).join("") + `</tbody>`;
    const free = C.reduce((a,c)=>a+T.filter(t=>state(d,c.id,t)==="free").length,0); $("#freeN").textContent = free + " ελεύθερα slots"; };
  const total = () => { if(!sel) return 0; const d = day(sel.d); return price(d,sel.t) + opt.rk*ADD.rk[0] + (opt.bl?ADD.bl[0]:0); };
  const drawSum = () => { const s = $("#sum");
    if(!sel){ s.innerHTML = `<h3>Η κράτησή σου</h3><p class="emp">Διάλεξε μια ώρα από τον πίνακα. Κάθε κράτηση είναι για 90 λεπτά.</p><div class="ln"><span>Καθημερινές έως 17:00</span><span>${PRICE.off} € / γήπεδο</span></div><div class="ln"><span>Βράδια & Σαββατοκύριακα</span><span>${PRICE.peak} € / γήπεδο</span></div><p class="small ph" data-note="Τιμές: ενδεικτικές, τις ορίζετε εσείς" style="margin-top:14px;display:inline-block">Η τιμή είναι για όλο το γήπεδο, όχι ανά άτομο.</p>`; return; }
    const d = day(sel.d), c = COURTS.find(x=>x.id===sel.c), T = total();
    s.innerHTML = `<h3>Η κράτησή σου</h3>
      <div class="ln"><span>Ημέρα</span><span>${fmtD(d)}</span></div><div class="ln"><span>Ώρα</span><span>${sel.t} – ${end(sel.t)}</span></div><div class="ln"><span>Γήπεδο</span><span>${c.n} · ${c.t==="in"?"Indoor":"Outdoor"}</span></div><div class="ln"><span>Γήπεδο 90'</span><span>${eur(price(d,sel.t))}</span></div>
      <div class="opts"><label><input type="checkbox" id="oBl" ${opt.bl?"checked":""}>${ADD.bl[1]}<em>+${ADD.bl[0]} €</em></label>
        <label style="justify-content:space-between">Ρακέτες για ενοικίαση <span class="split" style="margin:0;width:150px">${[0,1,2,4].map(n=>`<button type="button" data-rk="${n}" class="${opt.rk===n?"on":""}">${n}</button>`).join("")}</span></label>
        <label><input type="checkbox" id="oOp" ${opt.open?"checked":""}>Ψάχνω παίκτες (open match)<em>δωρεάν</em></label></div>
      <p class="small">Μοιράζεται σε</p><div class="split">${[2,4].map(n=>`<button type="button" data-pl="${n}" class="${opt.pl===n?"on":""}">${n} παίκτες</button>`).join("")}</div>
      <p class="tot">${eur(T)}</p><p class="small">${eur(Math.round(T/opt.pl*100)/100)} ανά άτομο · ο καθένας πληρώνει το μερίδιό του</p>
      <button class="btn" style="width:100%;margin-top:16px" id="goBk">Συνέχεια</button><p class="small" style="margin-top:10px;text-align:center">Δωρεάν ακύρωση έως 24 ώρες πριν</p>`; };
  const end = t => { const [h,m] = t.split(":").map(Number), x = h*60+m+90; return String(Math.floor(x/60)%24).padStart(2,"0")+":"+String(x%60).padStart(2,"0"); };
  const ics = (d,t,c,code) => { const p = s => s.replace(/[-:]/g,""), st = iso(d)+"T"+t+":00", en = iso(d)+"T"+end(t)+":00";
    return "data:text/calendar;charset=utf-8," + encodeURIComponent(`BEGIN:VCALENDAR\nVERSION:2.0\nBEGIN:VEVENT\nUID:${code}@westpadel\nDTSTART:${p(st)}\nDTEND:${p(en)}\nSUMMARY:Padel · West Padel Club (${c.n})\nLOCATION:${ADDR}\nDESCRIPTION:Κωδικός κράτησης ${code}\nEND:VEVENT\nEND:VCALENDAR`); };
  const checkout = () => { const d = day(sel.d), c = COURTS.find(x=>x.id===sel.c), T = total();
    openDr("Ολοκλήρωση κράτησης", `<div class="ticket"><div><span>Πότε</span><b>${fmtD(d)} · ${sel.t}</b></div><div><span>Πού</span><b>${c.n} · ${c.t==="in"?"Indoor":"Outdoor"}</b></div><div><span>Σύνολο</span><b>${eur(T)}</b></div></div>
      <label class="field"><span>Ονοματεπώνυμο</span><input id="bn" autocomplete="name"></label><label class="field"><span>Κινητό</span><input id="bm" inputmode="tel" autocomplete="tel"></label>
      <p class="small" style="margin:6px 0 4px">Πληρωμή</p><div class="pay">
        <label><input type="radio" name="bp" value="card" checked><span>Κάρτα / Apple Pay / Google Pay<small>Πληρώνεις τώρα, κρατάς σίγουρα το γήπεδο</small></span></label>
        <label><input type="radio" name="bp" value="split"><span>Χωριστά ανά παίκτη<small>Στέλνουμε link πληρωμής σε κάθε παίκτη (${eur(Math.round(T/opt.pl*100)/100)} ο καθένας)</small></span></label>
        <label><input type="radio" name="bp" value="club"><span>Στο γήπεδο<small>Με κάρτα ή μετρητά στην άφιξη</small></span></label>
        <label class="ph" data-note="Ψηφιακό πορτοφόλι: προαιρετικό"><input type="radio" name="bp" value="pack"><span>Από το πακέτο μου<small>Χρησιμοποιεί 1 από τα παιχνίδια του πακέτου σου</small></span></label></div>
      <p class="err" id="be"></p><button class="btn btn-d" style="width:100%" id="bgo">Επιβεβαίωση κράτησης</button>`, b => {
      $("#bgo").onclick = () => { const n = $("#bn").value.trim(); if(!n || !phoneOk($("#bm").value)){ $("#be").textContent = "Συμπλήρωσε όνομα και κινητό."; return; }
        const code = "WP" + Math.floor(1000 + hsh(n+Date.now())*8999), pay = $("input[name=bp]:checked").value, k = iso(d)+c.id+sel.t;
        const L = mine(); L.unshift({k, code, n, d:iso(d), t:sel.t, c:c.n, sum:T, pay, open:opt.open, at:new Date().toISOString()}); store.set("bk", L);
        const msg = encodeURIComponent(`Έκλεισα padel! ${fmtD(d)} στις ${sel.t}, ${c.n} στο West Padel Club. Μπαίνεις; ${eur(Math.round(T/opt.pl*100)/100)} ο καθένας.`);
        b.innerHTML = `<div class="conf"><p class="ey">Η κράτηση έγινε</p><p class="code">${code}</p><p class="small">Σου στείλαμε SMS επιβεβαίωσης και θα σου θυμίσουμε 3 ώρες πριν.</p>
          <div class="ticket"><div><span>Πότε</span><b>${fmtD(d)} · ${sel.t} – ${end(sel.t)}</b></div><div><span>Γήπεδο</span><b>${c.n}</b></div><div><span>Πληρωμή</span><b>${{card:"Πληρώθηκε online",split:"Links στάλθηκαν στους παίκτες",club:"Στο γήπεδο",pack:"Από το πακέτο"}[pay]}</b></div>${opt.open?`<div><span>Open match</span><b>Ανέβηκε στο «Βρες παίκτες»</b></div>`:""}</div>
          <div class="row" style="justify-content:center"><a class="btn btn-s" href="https://wa.me/?text=${msg}" target="_blank" rel="noopener">Στείλε στην παρέα</a><a class="btn btn-s btn-o" href="${ics(d,sel.t,c,code)}" download="padel-${code}.ics">Στο ημερολόγιο</a></div></div>`;
        sel = null; drawGrid(); drawSum(); }; }); };
  document.addEventListener("click", e => { const t = e.target;
    const dd = t.closest("[data-d]"); if(dd && dd.closest("#days")){ f.d = +dd.dataset.d; sel = null; drawDays(); drawGrid(); drawSum(); }
    const s = t.closest("#grid [data-c]"); if(s){ sel = {d:f.d, c:s.dataset.c, t:s.dataset.t}; drawGrid(); drawSum(); if(innerWidth < 1100) $("#sum").scrollIntoView({behavior:"smooth", block:"start"}); }
    const op = t.closest("[data-op]"); if(op){ const [c,tt] = op.dataset.op.split("|"); joinMatch({when:`${fmtD(day(f.d))} · ${tt}`, court:COURTS.find(x=>x.id===c).n, lv:2.5+hsh(c+tt)*2, have:3}); }
    const ty = t.closest("[data-ty]"); if(ty){ f.type = ty.dataset.ty; $$("[data-ty]").forEach(x=>x.classList.toggle("on",x===ty)); drawGrid(); }
    const pt = t.closest("[data-pt]"); if(pt){ f.part = pt.dataset.pt; $$("[data-pt]").forEach(x=>x.classList.toggle("on",x===pt)); drawGrid(); }
    const rk = t.closest("[data-rk]"); if(rk){ opt.rk = +rk.dataset.rk; drawSum(); }
    const pl = t.closest("[data-pl]"); if(pl){ opt.pl = +pl.dataset.pl; drawSum(); }
    if(t.closest("#goBk")) checkout(); });
  document.addEventListener("change", e => { if(e.target.id==="oBl"){ opt.bl = e.target.checked; drawSum(); } if(e.target.id==="oOp"){ opt.open = e.target.checked; } });
  $$("[data-ty]").forEach(x=>x.classList.toggle("on", x.dataset.ty===f.type)); $$("[data-pt]").forEach(x=>x.classList.toggle("on", x.dataset.pt===f.part));
  drawDays(); drawGrid(); drawSum();
  if(preT){ const c = COURTS.find(c=>state(day(f.d),c.id,preT)==="free" && (f.type==="all"||c.t===f.type)); if(c){ sel = {d:f.d, c:c.id, t:preT}; drawGrid(); drawSum(); } }
}
/* ================= open matches ================= */
function joinMatch(m){ const lv = store.get("lvl", null);
  openDr("Μπες στο match", `<div class="ticket"><div><span>Πότε</span><b>${m.when}</b></div><div><span>Γήπεδο</span><b>${m.court}</b></div><div><span>Επίπεδο</span><b>${LV(m.lv)} – ${LV(m.lv+1)}</b></div><div><span>Θέσεις</span><b>${4-m.have} ελεύθερη</b></div></div>
    ${lv===null?`<p class="small" style="margin-bottom:12px">Δεν έχεις βάλει επίπεδο ακόμα. <a class="lnk" href="matches.html#quiz">Βρες το σε 1 λεπτό</a></p>`:Math.abs(lv-m.lv-.5)>1.2?`<p class="err">Το επίπεδό σου (${LV(lv)}) απέχει από του match. Μπορείς να μπεις, αλλά ίσως βρεις πιο ταιριαστό.</p>`:`<p class="small" style="margin-bottom:12px;color:#3c7a12;font-weight:600">Ταιριάζει με το επίπεδό σου (${LV(lv)}).</p>`}
    <label class="field"><span>Ονοματεπώνυμο</span><input id="jn"></label><label class="field"><span>Κινητό</span><input id="jm" inputmode="tel"></label>
    <p class="err" id="je"></p><button class="btn btn-d" style="width:100%" id="jgo">Κλείσε τη θέση · ${eur(PRICE.peak/4)}</button>`, b => { fixLinks();
    $("#jgo").onclick = () => { const n = $("#jn").value.trim(); if(!n || !phoneOk($("#jm").value)){ $("#je").textContent = "Συμπλήρωσε όνομα και κινητό."; return; }
      const J = store.get("joined", []); J.unshift({...m, n, at:new Date().toISOString()}); store.set("joined", J);
      b.innerHTML = `<div class="conf"><p class="ey">Είσαι μέσα</p><h3 class="h2" style="font-size:48px">4/4<br><i>Το match κλείδωσε</i></h3><p class="small" style="margin-top:12px">Ενημερώσαμε τους άλλους τρεις παίκτες. Θα δεις τα ονόματά τους στο SMS επιβεβαίωσης.</p></div>`; if(PAGE==="matches") drawM(); }; }); }
const PEOPLE = [["ΓΚ","Γιώργος"],["ΜΠ","Μαρία"],["ΝΤ","Νίκος"],["ΕΛ","Ελένη"],["ΚΣ","Κώστας"],["ΑΔ","Άννα"],["ΔΜ","Δημήτρης"],["ΣΒ","Σοφία"],["ΠΑ","Παύλος"],["ΧΡ","Χριστίνα"],["ΘΖ","Θανάσης"],["ΙΚ","Ιωάννα"]];
let drawM = () => {};
if(PAGE==="matches"){
  let fl = "all";
  const M = Array.from({length:12},(_,i)=>{ const di = 1 + Math.floor(i/3), d = day(di), t = TIMES[(i*4+3)%TIMES.length], lv = 1.5 + Math.round(hsh("m"+i)*8)/2, have = 1 + Math.floor(hsh("h"+i)*3), c = COURTS[i%4];
    return {i, when:`${di===0?"Σήμερα":di===1?"Αύριο":fmtD(d)} · ${t}`, wd:fmtD(d), t, court:c.n, ct:c.t, lv, have, ppl:Array.from({length:have},(_,k)=>PEOPLE[(i*3+k)%PEOPLE.length]), mixed:i%3===1}; });
  drawM = () => { const J = store.get("joined", []), lv = store.get("lvl", null);
    const L = M.filter(m => fl==="all" || (fl==="me" && lv!==null && Math.abs(lv-m.lv-.5)<=1) || (fl==="mix" && m.mixed) || (fl==="in" && m.ct==="in"));
    $("#mlist").innerHTML = L.length ? L.map(m=>{ const joined = J.some(j=>j.when===m.when && j.court===m.court), h = m.have + (joined?1:0), pl = [...m.ppl.map(p=>`<span class="av" title="${p[1]}">${p[0]}</span>`), ...(joined?[`<span class="av" style="background:#d6f23c;color:#0a1530">ΕΣ</span>`]:[]), ...Array.from({length:4-h},()=>`<span class="av free">+</span>`)];
      return `<article class="mc rv"><div class="hd"><p class="when">${m.when.split(" · ")[1]}<small>${m.when.split(" · ")[0]} · ${m.court} · ${m.ct==="in"?"Indoor":"Outdoor"}</small></p><span class="lvl">${LV(m.lv)}–${LV(m.lv+1)}</span></div>
        <div class="team"><div class="pl">${pl.slice(0,2).join("")}</div><span class="vs">VS</span><div class="pl" style="justify-content:flex-end">${pl.slice(2).join("")}</div></div>
        <div class="ft"><span>${m.mixed?'<span class="tag v">Μικτό</span> ':""}${4-h ? `Λείπ${4-h===1?"ει":"ουν"} ${4-h}` : "Πλήρες"}</span>${4-h && !joined ? `<button class="btn btn-s btn-d" data-j="${m.i}">Μπαίνω · ${eur(PRICE.peak/4)}</button>` : `<span class="tag">${joined?"Είσαι μέσα":"Πλήρες"}</span>`}</div></article>`; }).join("") : `<p class="small">Δεν υπάρχουν matches με αυτό το φίλτρο. <a class="lnk" href="book.html">Άνοιξε δικό σου</a></p>`;
    reveal(); fixLinks(); };
  $("#mf").onclick = e => { const b = e.target.closest("[data-f]"); if(!b) return; fl = b.dataset.f; $$("#mf button").forEach(x=>x.classList.toggle("on",x===b)); drawM(); };
  $("#mlist").onclick = e => { const b = e.target.closest("[data-j]"); if(b) joinMatch(M[+b.dataset.j]); };
  /* quiz επιπέδου */
  const Q = [["Πόσο καιρό παίζεις padel;",[["Πρώτη φορά ή λίγες φορές",0],["Λιγότερο από 6 μήνες",1],["6 μήνες έως 2 χρόνια",2],["Πάνω από 2 χρόνια",3]]],
    ["Έχεις παίξει τένις ή άλλο άθλημα με ρακέτα;",[["Όχι",0],["Λίγο, για χόμπι",1],["Ναι, αρκετά χρόνια",2]]],
    ["Πώς τα πας με τα τζάμια;",[["Ακόμα τα αποφεύγω",0],["Παίζω από το πίσω τζάμι στις εύκολες",1],["Τα χρησιμοποιώ άνετα, και τα δύο",2],["Κάνω και contrapared",3]]],
    ["Βόλεϊ και smash;",[["Βασικό βόλεϊ",0],["Σταθερό βόλεϊ, bandeja κάποιες φορές",1],["Bandeja και víbora με σιγουριά",2],["Smash por tres / por cuatro",3]]],
    ["Παίζεις σε τουρνουά;",[["Όχι",0],["Σε φιλικά ή americano",1],["Σε τοπικά τουρνουά",2],["Σε κατηγορίες ομοσπονδίας",3]]]];
  let qi = 0, sc = 0;
  const drawQ = () => { const saved = store.get("lvl", null);
    if(qi >= Q.length){ const lv = Math.min(7, Math.max(1, 1 + sc*0.43)); const r = Math.round(lv*2)/2; store.set("lvl", r);
      $("#qz").innerHTML = `<p class="small">Το επίπεδό σου</p><p class="res">${LV(r)}</p><p style="margin:10px 0 18px;color:#b5bfd6">${r<2.5?"Αρχάριος: ιδανικό για μαθήματα και χαλαρά matches.":r<4?"Μέσο επίπεδο: θα βρεις τα περισσότερα matches εδώ.":r<5.5?"Προχωρημένος: έλα στα τουρνουά μας.":"Πολύ δυνατός: σε περιμένουμε στο West Padel Tournament."}</p><div class="row"><button class="btn" id="qMe">Δείξε μου matches για μένα</button><button class="btn btn-o" id="qR">Ξανά</button></div>`;
      $("#qMe").onclick = () => { fl = "me"; $$("#mf button").forEach(x=>x.classList.toggle("on",x.dataset.f==="me")); drawM(); $("#mlist").scrollIntoView({behavior:"smooth"}); };
      $("#qR").onclick = () => { qi = 0; sc = 0; drawQ(); }; return; }
    const [q,a] = Q[qi]; $("#qz").innerHTML = `<p class="small">Ερώτηση ${qi+1} από ${Q.length}${saved!==null&&qi===0?` · τώρα είσαι ${LV(saved)}`:""}</p><div class="q"><p>${q}</p><div class="ans">${a.map(([t,v])=>`<button type="button" data-v="${v}">${t}</button>`).join("")}</div></div><div class="meter"><i style="width:${qi/Q.length*100}%"></i></div>`; };
  $("#qz").onclick = e => { const b = e.target.closest("[data-v]"); if(!b) return; sc += +b.dataset.v; qi++; drawQ(); };
  drawQ(); drawM();
}
/* ================= ACADEMY ================= */
if(PAGE==="academy"){
  document.addEventListener("click", e => { const b = e.target.closest("[data-su]"); if(!b) return; const [t,w] = b.dataset.su.split("|");
    signup(t, w, `<label class="field"><span>Επίπεδο</span><select><option>Πρώτη φορά</option><option>Αρχάριος</option><option>Μέσο</option><option>Προχωρημένος</option></select></label>`); });
}
/* ================= EVENTS ================= */
if(PAGE==="events"){
  document.addEventListener("click", e => { const b = e.target.closest("[data-ev]"); if(!b) return;
    signup(b.dataset.ev, "Δήλωση ομάδας δύο ατόμων. Το κόστος συμμετοχής πληρώνεται στο club την ημέρα του τουρνουά.", `<label class="field"><span>Όνομα συμπαίκτη/συμπαίκτριας</span><input></label><label class="field"><span>Κατηγορία</span><select><option>Αρχάριοι</option><option>Μεσαίοι</option><option>Προχωρημένοι</option><option>Μικτά</option></select></label>`); });
}
/* ================= ADMIN ================= */
if(PAGE==="admin"){
  const L = mine(), S = store.get("signups", []), J = store.get("joined", []), G = store.get("gifts", []);
  const d0 = day(0); let occ = 0, all = 0; COURTS.forEach(c=>TIMES.forEach(t=>{ all++; const s = state(d0,c.id,t); if(s!=="free") occ++; }));
  $("#k1").textContent = 126 + L.length; $("#k2").textContent = Math.round(occ/all*100) + "%"; $("#k3").textContent = eur(3410 + L.reduce((a,b)=>a+b.sum,0)); $("#k4").textContent = 3;
  const hrs = Array.from({length:16},(_,i)=>8+i);
  $("#heat").innerHTML = `<span></span>${hrs.map(h=>`<span style="justify-content:center">${h}</span>`).join("")}` + [1,2,3,4,5,6,0].map(w=>`<span>${DN[w]}</span>` + hrs.map(h=>{ const v = Math.min(1, (w===0||w===6 ? .5 : .15) + (h>=18&&h<=22 ? .55 : h>=17 ? .3 : h<10 ? .05 : .12) + hsh("h"+w+h)*.22); return `<i title="${DN[w]} ${h}:00 · ${Math.round(v*100)}%" style="background:rgba(31,94,224,${(.08+v*.92).toFixed(2)})"></i>`; }).join("")).join("");
  const today = [...L.filter(b=>b.d===iso(d0)).map(b=>[b.t,b.c,b.n,b.pay==="club"?"Στο γήπεδο":b.pay==="split"?"Χωριστά":"Online",eur(b.sum),true]),
    ["17:00","Court 1","Στέλιος Π.","Online","32 €"],["18:30","Court 1","Open match (4/4)","Χωριστά","32 €"],["18:30","Court 3","Βασίλης Κ.","Online","32 €"],["20:00","Court 2","Ακαδημία · ομαδικό","Πακέτο","—"],["20:00","Court 4","Μαρίνα Τ.","Στο γήπεδο","32 €"],["21:30","Court 1","Λευτέρης Α.","Online","32 €"]].sort((a,b)=>a[0]<b[0]?-1:1);
  $("#today").innerHTML = `<tr><th>Ώρα</th><th>Γήπεδο</th><th>Όνομα</th><th>Πληρωμή</th><th>Ποσό</th></tr>` + today.map(r=>`<tr${r[5]?' style="background:#f4fbe0"':""}><td><b>${r[0]}</b></td><td>${r[1]}</td><td>${r[2]}${r[5]?' <span class="tag">νέα</span>':""}</td><td>${r[3]}</td><td>${r[4]}</td></tr>`).join("");
  const W = [38,41,36,44,58,71,66]; $("#bars").innerHTML = [1,2,3,4,5,6,0].map((w,i)=>`<div class="${W[i]<45?"lo":""}" style="height:${W[i]/71*100}%"><span>${DN[w]}</span></div>`).join("");
  $("#src").innerHTML = [["Online κρατήσεις",68,"#1f5ee0"],["Τηλέφωνο",22,"#9a2fb0"],["Στο club",10,"#c8ced9"]].map(([n,v,c])=>`<div style="margin-bottom:14px"><div style="display:flex;justify-content:space-between;font-size:13.5px;margin-bottom:6px"><span>${n}</span><b>${v}%</b></div><div style="height:8px;background:#eef0f4;border-radius:9px"><i style="display:block;height:100%;width:${v}%;background:${c};border-radius:9px"></i></div></div>`).join("");
  $("#act").innerHTML = [...S.slice(0,4).map(s=>`<tr><td>${s.n}</td><td>${s.t}</td><td><span class="tag">νέο</span></td></tr>`), ...J.slice(0,3).map(j=>`<tr><td>${j.n}</td><td>Open match · ${j.when}</td><td><span class="tag b">μπήκε</span></td></tr>`), ...G.slice(0,2).map(g=>`<tr><td>Δωροκάρτα</td><td>${eur(g.a)}</td><td><span class="tag v">πληρώθηκε</span></td></tr>`),
    `<tr><td>Ελένη Μ.</td><td>Ομαδικό αρχαρίων · Τρίτη 19:00</td><td><span class="tag">νέο</span></td></tr><tr><td>Τάσος & Γιάννης</td><td>Christmas Americano</td><td><span class="tag b">ομάδα</span></td></tr><tr><td>Δωροκάρτα</td><td>50 €</td><td><span class="tag v">πληρώθηκε</span></td></tr>`].join("");
}
reveal(); fixLinks();
})();
