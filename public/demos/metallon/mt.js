/* metallon · OpenSite demo */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const PAGE = document.body.dataset.page || "home";
const H = document.documentElement;
/* ?clean ακολουθεί σε όλες τις σελίδες του demo */
try{ if(H.classList.contains("clean")) sessionStorage.setItem("mt-clean","1"); }catch(e){}
const CLEAN = (()=>{ try{ return sessionStorage.getItem("mt-clean")==="1"; }catch(e){ return false; } })();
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
  $("#notesToggle").onclick = () => { const on = H.classList.toggle("notes"); try{ localStorage.setItem("mt-notes", on?"on":"off"); }catch(e){} };
  fixLinks(); reveal();
}
function openDr(title, html, bind){ $("#drT").textContent = title; $("#drBody").innerHTML = html; $("#drawer").classList.add("on"); $("#scrim").classList.add("on"); bind && bind($("#drBody")); }
function closeDr(){ $("#drawer").classList.remove("on"); $("#scrim").classList.remove("on"); }
const store = { get(k,d){ try{ return JSON.parse(localStorage.getItem("mt-"+k)) ?? d; }catch(e){ return d; } }, set(k,v){ try{ localStorage.setItem("mt-"+k, JSON.stringify(v)); }catch(e){} } };
const phoneOk = v => v.replace(/\D/g,"").length >= 10;
/* ΜΕΤΑΛΛΟΝ · data + pages */
const P = [
 {id:"led", n:"Λαμπάκια 240 LED · 19,2 μέτρα", ds:"Χριστούγεννα", p:9.5, c:"xmas", im:["07"], sz:"Ψυχρό Θερμό Μπλε Χρωματιστό", tg:"Μόνο 9,5 €", d:"240 led λαμπάκια σε 19,2 μέτρα καλώδιο. Ψυχρό ή θερμό φως, λευκά, μπλε και χρωματιστά λαμπάκια."},
 {id:"girlantes", n:"Γιρλάντες για το δέντρο", ds:"Χριστούγεννα", p:3, c:"xmas", im:["06"], sz:"One", tg:"από 3 €", d:"Γιρλάντες για εντυπωσιακό αποτέλεσμα στο χριστουγεννιάτικο δέντρο. Μπαίνουν πρώτες, πριν τα λαμπάκια και τα στολίδια."},
 {id:"fiogkos", n:"Βελούδινος φιόγκος 1,70 μ.", ds:"Χριστούγεννα", p:12, c:"xmas", im:["04"], sz:"One", d:"Βελούδινος χριστουγεννιάτικος φιόγκος 1,70 μ., για στολισμό πόρτας ή χριστουγεννιάτικου δέντρου."},
 {id:"fanari", n:"Φανάρι-χιονόμπαλα με φως", ds:"Χριστούγεννα", p:14, c:"xmas", im:["05"], sz:"One", tg:"Νέο"},
 {id:"koukounari", n:"Διακοσμητικό κουκουνάρι", ds:"Χριστούγεννα", p:8, c:"xmas", im:["02","01"], sz:"One"},
 {id:"mpales", n:"Μπάλα με γκλίτερ", ds:"Χριστούγεννα", p:6, c:"xmas", im:["03"], sz:"Χάλκινη Ασημί"},
 {id:"kordeles", n:"Κορδέλες για περιτύλιγμα", ds:"Χριστούγεννα", p:2.5, c:"xmas", im:["08","09"], sz:"One"},
 {id:"stolidia", n:"Στολίδια σε κουτάκι", ds:"Χριστούγεννα", p:4.5, c:"xmas", im:["32","33"], sz:"One"},
 {id:"vasi", n:"Σιδερένια βάση σημαίας εξωτερικού χώρου", ds:"Σημαίες", p:27, c:"simaies", im:["20"], sz:"Λευκό Μαύρο", tg:"Δική μας κατασκευή", d:"Βάση σημαίας σιδερένια, εξωτερικού χώρου, για χρήση σε κάγκελα οποιουδήποτε πάχους ή σε τοίχο. Από μασίφ σίδερο, με ηλεκτροστατική βαφή σε άσπρο ή μαύρο."},
 {id:"ellada", n:"Σημαία Ελλάδας με κρόσσι", ds:"Σημαίες", p:18, c:"simaies", im:["16"], sz:"70×105 90×135 120×180"},
 {id:"pontos", n:"Σημαία Πόντου", ds:"Σημαίες", p:16, c:"simaies", im:["14"], sz:"70×105 90×135"},
 {id:"georgios", n:"Σημαία με τον Άγιο Γεώργιο", ds:"Σημαίες", p:18, c:"simaies", im:["15"], sz:"70×105 90×135"},
 {id:"leon", n:"Λάβαρο με τον Λέοντα", ds:"Σημαίες", p:22, c:"simaies", im:["13"], sz:"One"},
 {id:"skampo", n:"Παραδοσιακό σκαμπό σαμαράκι", ds:"Δώρα", p:6, c:"dora", im:["10"], sz:"One", tg:"6 €", d:"Το παραδοσιακό ξύλινο σκαμπό σαμαράκι. Μικρό, ελαφρύ και πανέμορφο δίπλα στο τζάκι."},
 {id:"louketo", n:"Παλιό λουκέτο με κλειδιά", ds:"Δώρα", p:18, c:"dora", im:["11","12"], sz:"One"},
 {id:"gates", n:"Ξύλινες ζωγραφιστές γάτες", ds:"Δώρα", p:16, c:"dora", im:["19","17"], sz:"One"},
 {id:"roloi1", n:"Ρολόι τοίχου «Ψαράδικο»", ds:"Δώρα", p:29, c:"dora", im:["28"], sz:"One"},
 {id:"roloi2", n:"Ρολόι-σπιτάκι με καράβι", ds:"Δώρα", p:24, c:"dora", im:["29"], sz:"One"},
 {id:"ntoulapa", n:"Μεταλλική ντουλάπα μπαλκονιού", ds:"Μεταλλικές κατασκευές", p:189, c:"metal", im:["22","21"], sz:"One", tg:"Στα μέτρα σου", cfg:"ntoulapa"},
 {id:"kalymma", n:"Κάλυμμα λέβητα / θερμοσίφωνα", ds:"Μεταλλικές κατασκευές", p:159, c:"metal", im:["23"], sz:"One", cfg:"kalymma"},
 {id:"syrtariera", n:"Μεταλλική συρταριέρα", ds:"Μεταλλικές κατασκευές", p:149, c:"metal", im:["27","25"], sz:"One", cfg:"syrtariera"},
 {id:"rafia", n:"Ντουλάπα με ράφια", ds:"Μεταλλικές κατασκευές", p:169, c:"metal", im:["34","30"], sz:"One", cfg:"rafia"}
];
const CFG = {
 name:"ΜΕΤΑΛΛΟΝ · Καλαμαριά", code:"MT",
 logo:`<span class="w">ΜΕΤΑΛΛΟΝ</span><span class="s">Δώρα · διακόσμηση · Καλαμαριά</span>`,
 ann:"Με τις αγορές στα χριστουγεννιάτικα, <b>δώρο το βραχιολάκι «Χριστουγέννων»</b> · Αργυρουπόλεως 28, Καλαμαριά",
 nav:[["shop.html?c=xmas","Χριστούγεννα"],["shop.html?c=dora","Δώρα"],["shop.html?c=simaies","Σημαίες"],["ntoulapes.html","Ντουλάπες στα μέτρα σου"],["track.html","Παραγγελία"]],
 tag:"Δώρα, διακόσμηση και μεταλλικές κατασκευές στα μέτρα σου.", addr:"Αργυρουπόλεως 28, Καλαμαριά", phones:["2310 418174","6942 951510"],
 social:[["https://www.facebook.com/p/Metallon-Deco-100057509466600/","Facebook"]],
 free:39, shipCost:3.9, shipText:"1–2 εργάσιμες", pickup:"Αργυρουπόλεως 28", mbar:"Κατάστημα",
 cats:{all:"Όλα", xmas:"Χριστούγεννα", dora:"Δώρα", simaies:"Σημαίες", metal:"Μεταλλικά"},
 sizes:[], maxPrice:200, qaLabel:"Γρήγορη προσθήκη",
 defDesc:"Από το κατάστημά μας στην Καλαμαριά. Αν θέλεις να το δεις από κοντά, πέρασε από την Αργυρουπόλεως 28.",
 cartNote:T=>T.c.some(i=>byId(i.id).c==="xmas")?"🎁 Δώρο το βραχιολάκι «Χριστουγέννων» μπήκε στην παραγγελία σου.":"",
 sizeHelp:()=>{},
 onProduct(p){
   $("#szlbl").textContent=p.c==="simaies"&&p.sz!=="One"&&!p.sz.includes("Λευκό")?"Διάσταση (εκ.)":"Επιλογή"; $("#sizeHelp").hidden=true;
   if(p.cfg){ $("#add").outerHTML=`<a class="btn btn-c" href="ntoulapes.html?t=${p.cfg}">Φτιάξ' τη στα μέτρα σου</a>`; $("#pr").innerHTML="από "+eur(p.p)+` <small class="ph" data-note="Τιμολόγηση από εσάς">ενδεικτικά</small>`; $("#stock span").textContent="Κατασκευάζεται σε 7–10 εργάσιμες"; fixLinks(); }
 }
};
/* ---------- configurator ---------- */
const TYPES={
 ntoulapa:{n:"Ντουλάπα μπαλκονιού", w:[50,120,70], h:[100,220,180], d:[30,70,45], base:189, doors:true},
 kalymma:{n:"Κάλυμμα λέβητα", w:[50,100,65], h:[60,200,120], d:[30,60,40], base:159, doors:true},
 syrtariera:{n:"Συρταριέρα", w:[40,90,55], h:[60,130,100], d:[35,60,45], base:149, drawers:true},
 rafia:{n:"Ντουλάπα με ράφια", w:[40,100,60], h:[120,220,190], d:[25,50,35], base:169, doors:true, open:true}
};
const COLS={"Λευκό":"#f4f4f1","Γκρι":"#b9bcbc","Ανθρακί":"#3b3f40","Κόκκινο":"#c8282d","Πράσινο":"#3c8f88"};
const ticon=k=>{ const t=TYPES[k]; return `<svg viewBox="0 0 34 42"><rect x="3" y="2" width="28" height="38" fill="none" stroke="currentColor" stroke-width="2"/>${t.drawers?[1,2,3].map(i=>`<line x1="3" x2="31" y1="${2+i*9.5}" y2="${2+i*9.5}" stroke="currentColor" stroke-width="1.5"/>`).join(""):`<line x1="17" x2="17" y1="2" y2="40" stroke="currentColor" stroke-width="1.5"/>`}</svg>`; };
function ntoulapes(){
  const q=new URLSearchParams(location.search).get("t"); const S={t:TYPES[q]?q:"ntoulapa", col:"Λευκό", shelves:3, lock:true, vent:true, legs:false};
  const setT=k=>{ S.t=k; const t=TYPES[k]; S.w=t.w[2]; S.h=t.h[2]; S.d=t.d[2]; ["w","h","d"].forEach(x=>{ const r=$("#r"+x); r.min=t[x][0]; r.max=t[x][1]; r.value=S[x]; }); $("#shRow").hidden=!!t.drawers; $("#shLbl").textContent=t.drawers?"Συρτάρια":"Ράφια"; draw(); };
  $("#types").innerHTML=Object.entries(TYPES).map(([k,t])=>`<button data-t="${k}">${ticon(k)}${t.n}</button>`).join("");
  $("#cols").innerHTML=Object.entries(COLS).map(([k,v])=>`<button data-c="${k}" style="background:${v}" aria-label="${k}"></button>`).join("");
  $$("#types button").forEach(b=>b.onclick=()=>setT(b.dataset.t));
  $$("#cols button").forEach(b=>b.onclick=()=>{ S.col=b.dataset.c; draw(); });
  ["w","h","d"].forEach(x=>$("#r"+x).oninput=e=>{ S[x]=+e.target.value; draw(); });
  $("#rs").oninput=e=>{ S.shelves=+e.target.value; draw(); };
  ["lock","vent","legs"].forEach(x=>$("#o"+x).onchange=e=>{ S[x]=e.target.checked; draw(); });
  function price(){ const t=TYPES[S.t]; const area=(S.w*S.h)/(t.w[2]*t.h[2]); let p=t.base*(.55+.45*area)*(1+(S.d-t.d[2])/200); p+=S.shelves*(t.drawers?14:9)-(t.drawers?42:27); if(S.lock) p+=12; if(S.vent) p+=8; if(S.legs) p+=15; if(S.col==="Κόκκινο"||S.col==="Πράσινο") p+=15; return Math.round(p/5)*5; }
  function draw(){
    const t=TYPES[S.t]; $$("#types button").forEach(b=>b.classList.toggle("on",b.dataset.t===S.t)); $$("#cols button").forEach(b=>b.classList.toggle("on",b.dataset.c===S.col));
    $("#vw").textContent=S.w+" εκ."; $("#vh").textContent=S.h+" εκ."; $("#vd").textContent=S.d+" εκ."; $("#vs").textContent=S.shelves; $("#vc").textContent=S.col;
    const sc=380/Math.max(220,S.h*1.05), W=S.w*sc, H=S.h*sc, D=S.d*sc*.45, x=(420-W-D)/2+10, y=440-H-(S.legs?14:0), c=COLS[S.col], dk=S.col==="Ανθρακί"?"#25292a":"rgba(0,0,0,.18)";
    const inner=t.drawers? Array.from({length:S.shelves},(_,i)=>{ const hh=H/S.shelves; return `<rect x="${x+4}" y="${y+4+i*hh}" width="${W-8}" height="${hh-6}" fill="${c}" stroke="${dk}"/><rect x="${x+W/2-16}" y="${y+i*hh+hh/2-3}" width="32" height="6" rx="2" fill="#2a2e2f"/>`; }).join("")
      : `<line x1="${x+W/2}" x2="${x+W/2}" y1="${y+3}" y2="${y+H-3}" stroke="${dk}" stroke-width="1.5"/>${S.lock?`<rect x="${x+W/2+6}" y="${y+H*.48}" width="5" height="22" rx="2" fill="#2a2e2f"/><circle cx="${x+W/2+8.5}" cy="${y+H*.48-8}" r="3.5" fill="#888"/>`:`<rect x="${x+W/2+6}" y="${y+H*.48}" width="5" height="22" rx="2" fill="#2a2e2f"/>`}${S.vent?[0,1,2,3,4].map(i=>`<rect x="${x+W*.16}" y="${y+14+i*7}" width="${W*.22}" height="3" rx="1.5" fill="${dk}"/><rect x="${x+W*.62}" y="${y+14+i*7}" width="${W*.22}" height="3" rx="1.5" fill="${dk}"/>`).join(""):""}`;
    $("#svg").innerHTML=`<svg viewBox="0 0 440 500" role="img" aria-label="Προεπισκόπηση ${t.n}">
      <ellipse cx="${x+W/2+D/2}" cy="${446}" rx="${(W+D)/1.6}" ry="10" fill="rgba(0,0,0,.12)"/>
      <polygon points="${x+W},${y} ${x+W+D},${y-D*.6} ${x+W+D},${y+H-D*.6} ${x+W},${y+H}" fill="${c}" stroke="${dk}" style="filter:brightness(.82)"/>
      <polygon points="${x},${y} ${x+D},${y-D*.6} ${x+W+D},${y-D*.6} ${x+W},${y}" fill="${c}" stroke="${dk}" style="filter:brightness(1.05)"/>
      <rect x="${x}" y="${y}" width="${W}" height="${H}" fill="${c}" stroke="${dk}"/>${inner}
      ${S.legs?`<rect x="${x+6}" y="${y+H}" width="8" height="14" fill="#2a2e2f"/><rect x="${x+W-14}" y="${y+H}" width="8" height="14" fill="#2a2e2f"/>`:""}
      <g stroke="#1c2826" stroke-width="1" fill="#1c2826" font-family="Open Sans" font-size="12">
        <line x1="${x}" x2="${x+W}" y1="${470}" y2="${470}"/><line x1="${x}" x2="${x}" y1="464" y2="476"/><line x1="${x+W}" x2="${x+W}" y1="464" y2="476"/><text x="${x+W/2}" y="490" text-anchor="middle" stroke="none">${S.w} εκ.</text>
        <line x1="${x-16}" x2="${x-16}" y1="${y}" y2="${y+H}"/><line x1="${x-22}" x2="${x-10}" y1="${y}" y2="${y}"/><line x1="${x-22}" x2="${x-10}" y1="${y+H}" y2="${y+H}"/><text x="${x-22}" y="${y+H/2}" text-anchor="end" stroke="none">${S.h}</text>
        <text x="${x+W+D/2+6}" y="${y-D*.3-6}" stroke="none">βάθος ${S.d}</text></g></svg>`;
    $("#price").textContent=eur(price()); store.set("cfg",{...S,price:price(),n:t.n});
  }
  setT(S.t);
  $("#qgo").onclick=()=>{ const s=store.get("cfg"); openDr("Αίτημα προσφοράς",`<p style="color:var(--mute);font-size:14px"><b style="color:var(--ink)">${s.n}</b> · ${s.w}×${s.h}×${s.d} εκ. · ${s.col}${s.lock?" · κλειδαριά":""}${s.vent?" · αερισμός":""}${s.legs?" · ποδαράκια":""}</p>
    <label class="field" style="margin-top:14px"><span>Ονοματεπώνυμο</span><input id="qn" autocomplete="name"></label><label class="field"><span>Κινητό</span><input id="qp" inputmode="tel"></label><label class="field"><span>Περιοχή</span><input id="qa" placeholder="π.χ. Καλαμαριά"></label>
    <label class="field"><span>Φωτογραφία του χώρου (προαιρετικό)</span><input type="file" accept="image/*" id="qf"></label>
    <label class="ck"><input type="checkbox" id="qm"> <span>Θέλω να έρθετε να πάρετε μέτρα</span></label>
    <p class="err" id="qerr"></p><button class="btn btn-c" style="width:100%" id="qsend">Στείλε το αίτημα</button>`, b=>{
     $("#qsend",b).onclick=()=>{ if($("#qn",b).value.trim().length<3) return $("#qerr",b).textContent="Γράψε το όνομά σου."; if(!phoneOk($("#qp",b).value)) return $("#qerr",b).textContent="Γράψε ένα κινητό για να σε καλέσουμε."; const code="MT-Π"+Math.floor(1000+Math.random()*8999); $("#drBody").innerHTML=`<div style="text-align:center;padding:30px 0"><p class="ey">Αίτημα ${code}</p><p class="dh">Ευχαριστούμε!</p><p style="color:var(--mute)">${$("#qm",b).checked?"Θα σε καλέσουμε για να κανονίσουμε μέρα και ώρα για μέτρηση.":"Θα σου στείλουμε την τελική τιμή και τον χρόνο κατασκευής μέσα στη μέρα."}</p></div>`; };
   }); };
}
function home(){
  const x=P.filter(p=>p.c==="xmas").slice(0,6);
  $("#xgrid").innerHTML=x.map(p=>`<a class="xc" href="product.html?id=${p.id}"><img src="${img(p.im[0])}" alt="${p.n}" loading="lazy"><div><b>${p.n}</b><span>${eur(p.p)}</span></div></a>`).join("");
  $("#dora").innerHTML=P.filter(p=>p.c==="dora"||p.c==="simaies").slice(0,8).map(card).join(""); bindCards($("#dora"));
  /* next national day */
  const now=new Date(), Y=now.getFullYear(); const days=[[new Date(Y,2,25),"25η Μαρτίου"],[new Date(Y,9,28),"28η Οκτωβρίου"],[new Date(Y+1,2,25),"25η Μαρτίου"]].filter(d=>d[0]>now)[0];
  $("#nd").innerHTML=`<b>${Math.ceil((days[0]-now)/864e5)}</b><div><strong>μέρες μέχρι την ${days[1]}</strong><p style="color:var(--mute);font-size:13.5px">Παράγγειλε τη σημαία και τη βάση της από τώρα. Σου θυμίζουμε με SMS μια εβδομάδα πριν.</p></div>`;
}
const PAGES={home, ntoulapes};
/* ---- shop core (shared by eshop demos) ---- */
const img = n => `img/${n}.jpg`;
const byId = id => P.find(x=>x.id===id);
function hsh(s){ let h=2166136261; for(const c of s){ h^=c.charCodeAt(0); h=Math.imul(h,16777619); } return (h>>>0)/4294967295; }
const out = (p,s) => p.sz!=="One" && hsh(p.id+s)<.15;
const heart = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>`;
const priceOf = p => (CFG.priceFor ? CFG.priceFor(p) : p.p);
const pfmt = p => (CFG.pfmt ? CFG.pfmt(p) : eur(priceOf(p)));
function header(){
  const cur=(location.pathname.split("/").pop()||"demo.html")+location.search;
  document.body.insertAdjacentHTML("afterbegin",`<div class="ann">${CFG.ann}</div>
  <header class="hdr"><div class="wrap"><nav class="nav">${CFG.nav.map(([u,t])=>`<a href="${u}" class="${cur===u?"on":""}">${t}</a>`).join("")}</nav><button class="burger" id="burger" aria-label="Μενού">☰</button>
  <a class="logo" href="demo.html">${CFG.logo}</a>
  <div class="icons">${CFG.iconsPre||""}<a href="shop.html" aria-label="Αναζήτηση"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg></a><button id="wlBtn" aria-label="Αγαπημένα">${heart}</button><button id="cartBtn" aria-label="Καλάθι"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M5 8h14l-1 12H6z"/><path d="M9 8a3 3 0 0 1 6 0"/></svg></button></div></div></header>
  <div class="mmenu" id="mmenu"><button class="x" id="mx" aria-label="Κλείσιμο">×</button><div class="wrap">${CFG.nav.map(([u,t])=>`<a class="l" href="${u}">${t}</a>`).join("")}${CFG.admin?`<a class="l" href="admin.html">Διαχείριση (demo)</a>`:""}</div></div>`);
  badges();
}
function footer(){
  document.body.insertAdjacentHTML("beforeend",`<footer class="foot"><div class="wrap"><div class="g"><div><a class="logo" href="demo.html">${CFG.logo}</a><p class="q">${CFG.tag}</p></div>
  <div><h4>Κατάστημα</h4><p>${CFG.addr}</p>${CFG.phones.map(t=>`<a href="tel:${t.replace(/\s/g,"")}">${t}</a>`).join("")}</div>
  <div><h4>Αγορές</h4>${CFG.nav.map(([u,t])=>`<a href="${u}">${t}</a>`).join("")}${CFG.admin?`<a href="admin.html">Διαχείριση</a>`:""}</div>
  <div><h4>Βοήθεια</h4><a href="track.html">Πού είναι η παραγγελία μου;</a><a href="#">Αποστολές & επιστροφές</a>${CFG.social.map(([u,t])=>`<a href="${u}" target="_blank" rel="noopener">${t}</a>`).join("")}</div></div>
  <div class="bt"><span>© ${new Date().getFullYear()} ${CFG.name}</span><span>Demo από την OpenSite · opensite.gr</span></div></div></footer>
  <div class="mbar"><a href="tel:${CFG.phones[0].replace(/\s/g,"")}">Κλήση</a><a class="c" href="shop.html">${CFG.mbar||"Αγορές"}</a></div>`);
}
function badges(){ const c=store.get("cart",[]).reduce((s,i)=>s+i.q,0), w=store.get("wl",[]).length; [["#cartBtn",c],["#wlBtn",w]].forEach(([s,n])=>{ const b=$(s); if(!b) return; b.querySelector("b")?.remove(); if(n) b.insertAdjacentHTML("beforeend",`<b>${n}</b>`); }); }
function card(p){ const wl=store.get("wl",[]).includes(p.id); return `<article class="pc rv"><div class="imw"><a class="im" href="product.html?id=${p.id}"><img class="a" src="${img(p.im[0])}" alt="${p.n}" loading="lazy" style="object-position:${p.pos||"center"}">${p.im[1]?`<img class="b" src="${img(p.im[1])}" alt="" loading="lazy">`:""}</a>${p.tg?`<span class="tg ${p.old?"c":""}">${p.tg}</span>`:""}<button class="wl ${wl?"on":""}" data-wl="${p.id}" aria-label="Αγαπημένα">${heart}</button>${p.sz!=="One"?`<div class="qa"><span>${CFG.qaLabel||"Γρήγορη προσθήκη"}</span>${p.sz.split(" ").map(s=>`<button data-qa="${p.id}|${s}" ${out(p,s)?"disabled":""}>${s}</button>`).join("")}</div>`:""}</div><span class="ds">${p.ds}</span><h3><a href="product.html?id=${p.id}">${p.n}</a></h3><span class="pr">${pfmt(p)}${p.old?`<s>${eur(p.old)}</s>`:""}</span>${p.note?`<span class="pn">${p.note}</span>`:""}</article>`; }
function bindCards(root=document){
  $$("[data-wl]",root).forEach(b=>b.onclick=e=>{ e.preventDefault(); let w=store.get("wl",[]); const id=b.dataset.wl; w=w.includes(id)?w.filter(x=>x!==id):[...w,id]; store.set("wl",w); b.classList.toggle("on"); badges(); toast(w.includes(id)?"Στα αγαπημένα σου":"Αφαιρέθηκε"); });
  $$("[data-qa]",root).forEach(b=>b.onclick=()=>{ const [id,s]=b.dataset.qa.split("|"); add(id,s); });
}
function add(id,s,q=1){ const c=store.get("cart",[]); const it=c.find(i=>i.id===id&&i.s===s); if(it) it.q+=q; else c.push({id,s,q}); store.set("cart",c); badges(); cart(); }
let CK={ship:"courier", pay:"card", wrap:false};
function totals(){ const c=store.get("cart",[]); const sub=c.reduce((s,i)=>s+priceOf(byId(i.id))*i.q,0); const sh=CK.ship==="store"?0:sub>=CFG.free?0:CFG.shipCost; const cod=CK.pay==="cod"?2:0; const wr=CK.wrap?3:0; return {c,sub,sh,cod,wr,tot:sub+sh+cod+wr}; }
function cart(){
  const T=totals();
  if(!T.c.length) return openDr("Το καλάθι σου",`<p style="opacity:.7">Είναι άδειο ακόμα.</p><a class="btn" style="margin-top:20px" href="shop.html">Δες τα προϊόντα</a>`);
  const left=Math.max(0,CFG.free-T.sub);
  openDr("Το καλάθι σου",`<div class="steps"><span class="on">Καλάθι</span><span>Στοιχεία</span><span>Πληρωμή</span></div>
   ${CFG.cartNote?`<p class="cnote">${CFG.cartNote(T)}</p>`:""}
   <div class="free">${left?`Σου λείπουν <b>${eur(left)}</b> για δωρεάν αποστολή`:"✓ Έχεις δωρεάν αποστολή"}<div class="b"><i style="width:${Math.min(100,T.sub/CFG.free*100)}%"></i></div></div>
   ${T.c.map((i,ix)=>{ const p=byId(i.id); return `<div class="ci"><img src="${img(p.im[0])}" alt=""><div><h5>${p.n}</h5><small>${p.ds}${i.s!=="One"?" · "+i.s:""}</small><span class="qty"><button data-d="${ix}|-1" aria-label="Λιγότερα">−</button><span>${i.q}</span><button data-d="${ix}|1" aria-label="Περισσότερα">+</button></span><button class="rm" data-d="${ix}|x">Αφαίρεση</button></div><b>${eur(priceOf(p)*i.q)}</b></div>`; }).join("")}
   <label class="ck"><input type="checkbox" id="wrap" ${CK.wrap?"checked":""}> <span>Συσκευασία δώρου με κάρτα · 3 €</span></label>
   <div class="tots"><div class="r t"><span>Υποσύνολο</span><span>${eur(T.sub)}</span></div></div>
   <button class="btn btn-c" style="width:100%;margin-top:14px" id="next">Ολοκλήρωση παραγγελίας</button>`, b=>{
    $$("[data-d]",b).forEach(x=>x.onclick=()=>{ const [ix,v]=x.dataset.d.split("|"); const c=store.get("cart",[]); if(v==="x") c.splice(+ix,1); else c[+ix].q=Math.max(1,c[+ix].q+ +v); store.set("cart",c); badges(); cart(); });
    $("#wrap",b).onchange=e=>CK.wrap=e.target.checked;
    $("#next",b).onclick=details;
  });
}
function details(){
  $("#drT").textContent="Στοιχεία αποστολής";
  $("#drBody").innerHTML=`<div class="steps"><span>Καλάθι</span><span class="on">Στοιχεία</span><span>Πληρωμή</span></div>
   <label class="field"><span>Ονοματεπώνυμο</span><input id="fn" autocomplete="name"></label><label class="field"><span>Email</span><input id="fe" type="email" autocomplete="email"></label><label class="field"><span>Κινητό</span><input id="fp" inputmode="tel" autocomplete="tel"></label>
   <p class="lbl">Παράδοση</p>
   <div class="paym"><button data-sh="courier" class="${CK.ship==="courier"?"on":""}">Courier<small>${CFG.shipText}</small></button><button data-sh="store" class="${CK.ship==="store"?"on":""}">Από το κατάστημα<small>${CFG.pickup} · δωρεάν</small></button></div>
   <div id="addr" ${CK.ship==="store"?"hidden":""}><label class="field"><span>Διεύθυνση</span><input id="fa" autocomplete="street-address"></label><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px"><label class="field"><span>Πόλη</span><input id="fc"></label><label class="field"><span>Τ.Κ.</span><input id="fz" inputmode="numeric"></label></div></div>
   <p class="err" id="ferr"></p><button class="btn btn-c" style="width:100%" id="next">Συνέχεια στην πληρωμή</button><button class="ul" style="display:block;margin:14px auto 0;font-size:13px" id="back">Πίσω στο καλάθι</button>`;
  const b=$("#drBody");
  $$("[data-sh]",b).forEach(x=>x.onclick=()=>{ CK.ship=x.dataset.sh; $$("[data-sh]",b).forEach(y=>y.classList.toggle("on",y===x)); $("#addr").hidden=CK.ship==="store"; });
  $("#back").onclick=cart;
  $("#next").onclick=()=>{ const e=$("#ferr"); if($("#fn").value.trim().length<3) return e.textContent="Συμπλήρωσε το ονοματεπώνυμο."; if(!/^\S+@\S+\.\S+$/.test($("#fe").value)) return e.textContent="Το email δεν φαίνεται σωστό."; if(!phoneOk($("#fp").value)) return e.textContent="Γράψε ένα κινητό για τον courier."; if(CK.ship==="courier"&&$("#fa").value.trim().length<4) return e.textContent="Συμπλήρωσε τη διεύθυνση."; CK.name=$("#fn").value.trim(); pay(); };
}
function pay(){
  $("#drT").textContent="Πληρωμή";
  const r=()=>{ const T=totals(); $("#drBody").innerHTML=`<div class="steps"><span>Καλάθι</span><span>Στοιχεία</span><span class="on">Πληρωμή</span></div>
   <div class="paym">${[["card","Κάρτα","Visa · Mastercard"],["apple","Apple / Google Pay","με ένα άγγιγμα"],["iris","IRIS","από την τράπεζά σου"],["cod","Αντικαταβολή","+2 €"],["store","Στο κατάστημα","όταν το παραλάβεις"]].filter(x=>x[0]!=="store"||CK.ship==="store").map(([k,t,s])=>`<button data-pm="${k}" class="${CK.pay===k?"on":""}">${t}<small>${s}</small></button>`).join("")}</div>
   <div class="tots"><div class="r"><span>Προϊόντα</span><span>${eur(T.sub)}</span></div><div class="r"><span>Αποστολή</span><span>${T.sh?eur(T.sh):"Δωρεάν"}</span></div>${T.wr?`<div class="r"><span>Συσκευασία δώρου</span><span>${eur(3)}</span></div>`:""}${T.cod?`<div class="r"><span>Αντικαταβολή</span><span>${eur(2)}</span></div>`:""}<div class="r t"><span>Σύνολο</span><span>${eur(T.tot)}</span></div></div>
   <button class="btn btn-c" style="width:100%;margin-top:16px" id="paygo">Πληρωμή ${eur(T.tot)}</button><p class="fine">Demo: δεν γίνεται πραγματική χρέωση</p>`;
   $$("[data-pm]").forEach(x=>x.onclick=()=>{ CK.pay=x.dataset.pm; r(); });
   $("#paygo").onclick=()=>{ const code=CFG.code+"-"+Math.floor(10000+Math.random()*89999); const o=store.get("orders",[]); o.unshift({code,tot:T.tot,n:CK.name,items:T.c.reduce((s,i)=>s+i.q,0),ship:CK.ship,t:Date.now()}); store.set("orders",o); store.set("cart",[]); badges();
     $("#drBody").innerHTML=`<div style="text-align:center;padding:24px 0"><p class="ey">Ευχαριστούμε${CK.name?", "+CK.name.split(" ")[0]:""}</p><h3 class="dh">Η παραγγελία σου <em>πέρασε</em></h3><p style="opacity:.75">Κωδικός <b>${code}</b>. ${CK.ship==="store"?"Θα σου στείλουμε μήνυμα μόλις είναι έτοιμη.":"Θα λάβεις SMS με το tracking του courier."}</p><a class="btn" style="margin-top:22px" href="track.html?c=${code}">Παρακολούθηση παραγγελίας</a></div>`; };
  }; r();
}
function wishlist(){ const w=store.get("wl",[]).map(byId).filter(Boolean); openDr("Αγαπημένα",w.length?w.map(p=>`<div class="ci"><img src="${img(p.im[0])}" alt=""><div><h5>${p.n}</h5><small>${pfmt(p)}</small><a class="ul" style="font-size:13px" href="product.html?id=${p.id}">Δες το</a></div></div>`).join(""):`<p style="opacity:.7">Πάτα την καρδιά σε ό,τι σου αρέσει και θα το βρίσκεις εδώ.</p>`); }
function shop(){
  const q=new URLSearchParams(location.search); let F={c:q.get("c")||"all", ds:[], sz:null, max:CFG.maxPrice, sort:"new"};
  $("#cats").innerHTML=Object.entries(CFG.cats).map(([k,v])=>`<button data-c="${k}" class="${F.c===k?"on":""}">${v}</button>`).join("");
  $("#fsz") && ($("#fsz").innerHTML=CFG.sizes.map(s=>`<button>${s}</button>`).join(""));
  $("#fmax").max=CFG.maxPrice; $("#fmax").value=CFG.maxPrice; $("#fmaxv").textContent="έως "+eur(CFG.maxPrice);
  function r(){
    let L=P.filter(p=>(F.c==="all"||p.c===F.c||(p.tags||[]).includes(F.c))&&priceOf(p)<=F.max&&(!F.sz||p.sz.split(" ").includes(F.sz)&&!out(p,F.sz))&&(!CFG.shopFilter||CFG.shopFilter(p)));
    if(F.sort==="lo") L.sort((a,b)=>priceOf(a)-priceOf(b)); if(F.sort==="hi") L.sort((a,b)=>priceOf(b)-priceOf(a));
    $("#cnt").textContent=L.length+" προϊόντα"; $("#pgrid").innerHTML=L.map(card).join("")||`<p style="opacity:.7">Δεν βρέθηκε κάτι. Δοκίμασε λιγότερα φίλτρα.</p>`; bindCards(); reveal();
  }
  $$("#cats button").forEach(b=>b.onclick=()=>{ F.c=b.dataset.c; $$("#cats button").forEach(x=>x.classList.toggle("on",x===b)); r(); });
  $$("#fsz button").forEach(b=>b.onclick=()=>{ F.sz=F.sz===b.textContent?null:b.textContent; $$("#fsz button").forEach(x=>x.classList.toggle("on",x.textContent===F.sz)); r(); });
  $("#fmax").oninput=e=>{ F.max=+e.target.value; $("#fmaxv").textContent="έως "+eur(F.max); r(); };
  $("#sort").onchange=e=>{ F.sort=e.target.value; r(); };
  $("#fopen").onclick=()=>$("#filt").classList.add("on"); $("#fclose").onclick=()=>$("#filt").classList.remove("on");
  CFG.rerender=r; r(); CFG.onShop && CFG.onShop();
}
function product(){
  const p=byId(new URLSearchParams(location.search).get("id"))||P[0]; document.title=p.n+" · "+CFG.name;
  let s=null;
  const ims=[...p.im, ...(CFG.extraImgs?CFG.extraImgs(p):[])].filter((v,i,a)=>a.indexOf(v)===i).slice(0,3);
  $("#gal").innerHTML=ims.map(n=>`<img class="zoom" src="${img(n)}" alt="${p.n}">`).join("");
  $("#crumb").innerHTML=`<a href="demo.html">Αρχική</a> / <a href="shop.html?c=${p.c}">${CFG.cats[p.c]||"Προϊόντα"}</a> / ${p.n}`;
  $("#ds").textContent=p.ds; $("#nm").textContent=p.n; $("#pr").innerHTML=pfmt(p)+(p.old?` <s>${eur(p.old)}</s>`:"");
  $("#desc").innerHTML=p.d||CFG.defDesc;
  const one=p.sz==="One";
  $("#szbox").hidden=one;
  $("#szs").innerHTML=p.sz.split(" ").map(x=>`<button data-s="${x}" class="${out(p,x)?"out":""}">${x}</button>`).join("");
  $("#fitnote").innerHTML=p.fit||"";
  const upd=()=>{ const o=s&&out(p,s); $("#add").textContent= one?"Στο καλάθι · "+eur(priceOf(p)):!s?"Διάλεξε μέγεθος":o?"Ειδοποίησέ με όταν έρθει":"Στο καλάθι · "+eur(priceOf(p)); $("#add").disabled=!one&&!s; $("#stock").className="stock"+(s&&hsh(p.id+s)<.4?" low":""); $("#stock span").textContent= !s&&!one?"Διαθέσιμο":o?"Εξαντλήθηκε σε αυτό το μέγεθος":(one||hsh(p.id+s)>=.4)?"Άμεσα διαθέσιμο · αποστολή αύριο":"Τελευταία κομμάτια σε "+s; };
  $$("#szs button").forEach(b=>b.onclick=()=>{ s=b.dataset.s; $$("#szs button").forEach(x=>x.classList.toggle("on",x===b)); upd(); });
  upd();
  $("#add").onclick=()=>{ if(s&&out(p,s)){ toast("Θα σου στείλουμε μήνυμα μόλις έρθει το "+s); return; } add(p.id, one?"One":s); };
  const wl=$("#wlb"); wl.dataset.wl=p.id; wl.classList.toggle("on",store.get("wl",[]).includes(p.id)); bindCards($(".info"));
  $("#sizeHelp").onclick=()=>CFG.sizeHelp(p, v=>{ const b=$(`#szs [data-s="${v}"]`); if(b){ b.click(); closeDr(); toast("Επιλέχθηκε "+v); } });
  const ph=CFG.phones[CFG.phones.length-1].replace(/\D/g,"");
  $("#viber").href="viber://chat?number=%2B30"+ph.slice(-10); $("#wa").href="https://wa.me/30"+ph.slice(-10)+"?text="+encodeURIComponent("Γεια σας! Ενδιαφέρομαι για: "+p.n);
  $("#also").innerHTML=P.filter(x=>x.id!==p.id&&(x.c===p.c)).concat(P.filter(x=>x.c!==p.c)).slice(0,4).map(card).join(""); bindCards($("#also"));
  CFG.onProduct && CFG.onProduct(p, ()=>s);
}
function track(){
  const q=new URLSearchParams(location.search).get("c"); if(q) $("#tc").value=q;
  const go=()=>{ const c=$("#tc").value.trim().toUpperCase(); if(c.length<5) return $("#terr").textContent="Γράψε τον κωδικό παραγγελίας από το email ή το SMS σου."; $("#terr").textContent="";
    const mine=store.get("orders",[]).find(o=>o.code===c); const st = mine ? 1 : 1+Math.floor(hsh(c)*3); const t=mine?new Date(mine.t):new Date(Date.now()-864e5*(st));
    const S=[["Η παραγγελία καταχωρήθηκε","Λάβαμε την πληρωμή σου"],["Συσκευάστηκε","Ετοιμάστηκε με προσοχή στο κατάστημα"],["Παραδόθηκε στον courier","Αριθμός αποστολής "+(7000000000+Math.floor(hsh(c+"v")*9e8))],["Παραδόθηκε","Καλή χρήση!"]];
    $("#tres").innerHTML=`<div class="tl">${S.map((x,i)=>`<div class="ts ${i<=st?"on":""} ${i===st?"now":""}"><i></i><div><b>${x[0]}</b><small>${i<=st?new Date(t.getTime()+i*7e6).toLocaleString("el-GR",{weekday:"short",day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})+" · "+x[1]:"εκκρεμεί"}</small></div></div>`).join("")}</div><p class="tnote">${st<3?`Εκτιμώμενη παράδοση: <b>${new Date(Date.now()+864e5*(3-st)).toLocaleDateString("el-GR",{weekday:"long",day:"numeric",month:"long"})}</b>. Θα λάβεις SMS σε κάθε αλλαγή.`:"Η παραγγελία σου παραδόθηκε."}</p>`; };
  $("#tgo").onclick=go; $("#tc").addEventListener("keydown",e=>{ if(e.key==="Enter") go(); }); if(q) go();
}
function boot(pages){ header(); footer(); chrome(); $("#cartBtn").onclick=cart; $("#wlBtn").onclick=wishlist; (Object.assign({shop,product,track},pages)[PAGE]||(()=>{}))(); fixLinks(); reveal(); }
boot(PAGES);
})();
