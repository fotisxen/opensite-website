/* nayra · OpenSite demo */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const PAGE = document.body.dataset.page || "home";
const H = document.documentElement;
/* ?clean ακολουθεί σε όλες τις σελίδες του demo */
try{ if(H.classList.contains("clean")) sessionStorage.setItem("ny-clean","1"); }catch(e){}
const CLEAN = (()=>{ try{ return sessionStorage.getItem("ny-clean")==="1"; }catch(e){ return false; } })();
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
  $("#notesToggle").onclick = () => { const on = H.classList.toggle("notes"); try{ localStorage.setItem("ny-notes", on?"on":"off"); }catch(e){} };
  fixLinks(); reveal();
}
function openDr(title, html, bind){ $("#drT").textContent = title; $("#drBody").innerHTML = html; $("#drawer").classList.add("on"); $("#scrim").classList.add("on"); bind && bind($("#drBody")); }
function closeDr(){ $("#drawer").classList.remove("on"); $("#scrim").classList.remove("on"); }
const store = { get(k,d){ try{ return JSON.parse(localStorage.getItem("ny-"+k)) ?? d; }catch(e){ return d; } }, set(k,v){ try{ localStorage.setItem("ny-"+k, JSON.stringify(v)); }catch(e){} } };
const phoneOk = v => v.replace(/\D/g,"").length >= 10;
const IG = "https://www.instagram.com/nayraboutique__/", TT = "https://www.tiktok.com/@nayraboutique.gr";
const HEX = {"Μαύρο":"#1d1a19","Μπορντώ":"#5e1a26","Καφέ":"#5b3a29","Μπεζ":"#d8c2a3","Κρεμ":"#ece2d0","Λευκό":"#f5f1ea","Κόκκινο":"#b0141e","Λαδί":"#4d4a2b","Μπρονζέ":"#8d5c36","Σοκολά":"#3f2a20","Μπλε":"#1f2a44","Εμπριμέ":"linear-gradient(135deg,#7a4a2c 0 33%,#c49a6c 33% 66%,#4b3a2a 66%)"};
const CAT = {tops:"Μπλούζες & πουκάμισα",bodies:"Κορμάκια",corsets:"Κορσέδες",knit:"Πλεκτά & ζιβάγκο",dresses:"Φορέματα",jackets:"Jackets",fur:"Γούνες",pants:"Παντελόνια & σετ"};
const GROUP = {tops:"base",bodies:"base",corsets:"base",knit:"base",dresses:"base",jackets:"outer",fur:"outer",pants:"bottom"};
const P = [
 {id:"pagieta-dantela",n:"Διάφανη μπλούζα με παγιέτα & δαντέλα",c:"tops",p:34.9,t:"Νέο",d:"Η πιο εντυπωσιακή διάφανη μπλούζα, με παγιέτα και δαντέλα στο τελείωμα των μανικιών. Για τα γιορτινά τραπέζια και τις βραδινές έξοδους.",cols:[["Μπορντώ",["00","01","02","33"]],["Μαύρο",[]]],sz:["S/M","M/L"]},
 {id:"dermatino-jacket",n:"Δερμάτινο jacket με ζώνη",c:"jackets",p:54.9,t:"4 χρώματα",d:"Jacket από δερματίνη με πέτο και ζώνη στη μέση που το κάνει να «κάθεται» σωστά. Με τζιν το πρωί, με φόρεμα το βράδυ.",cols:[["Μπεζ",["49","50","55"]],["Καφέ",["56"]],["Μπορντώ",["51","57","58"]],["Μαύρο",["52","07"]]],sz:["S","M","L"]},
 {id:"gouna-krem",n:"Γούνινο jacket",c:"fur",p:69.9,d:"Αφράτη οικολογική γούνα, φαρδιά γραμμή, ζεστή χωρίς να βαραίνει. Πάνω από ένα απλό top και τζιν είναι ολόκληρο σύνολο.",cols:[["Κρεμ",["46","03","04","47"]]],sz:["S/M","M/L"]},
 {id:"zaketa-plekti",n:"Λευκή πλεκτή ζακέτα με κουμπιά",c:"knit",p:32.9,d:"Λευκή πλεκτή ζακέτα, ελαστική, με κουμπιά και λεπτομέρειες στα μανίκια.",cols:[["Λευκό",["34","06","35"]],["Καφέ",[]]],sz:["S/M","M/L"]},
 {id:"forema-pagieta",n:"Φόρεμα με παγιέτα & cowl λαιμόκοψη",c:"dresses",p:44.9,t:"Γιορτές",d:"Mini φόρεμα με λεπτή παγιέτα και μαλακή cowl λαιμόκοψη. Λάμπει χωρίς να φωνάζει.",cols:[["Μπρονζέ",["19","22","20"]],["Μαύρο",["23"]]],sz:["S","M","L"]},
 {id:"korses-pagieta",n:"Κορσές με παγιέτα",c:"corsets",p:34.9,d:"Κορσές με μπανέλες, παγιέτα και δαντέλα στο μπούστο. Με ψηλόμεσο τζιν γίνεται αμέσως βραδινό σύνολο.",cols:[["Καφέ",["26"]],["Μαύρο",["27"]]],sz:["S","M","L"]},
 {id:"poua-poukamiso",n:"Καφέ πουά πουκάμισο με φιόγκο",c:"tops",p:29.9,d:"Ανάλαφρο πουκάμισο με πουά σχέδιο, φουσκωτά μανίκια και φιόγκο στον λαιμό.",cols:[["Καφέ",["43","09"]]],sz:["S/M","M/L"]},
 {id:"zivagko-stras",n:"Λεπτό ζιβάγκο με στρας",c:"knit",p:24.9,d:"Λεπτό ζιβάγκο με στρας, εφαρμοστό. Διαθέσιμο σε μαύρο, κόκκινο και καφέ.",cols:[["Κόκκινο",["40"]],["Μαύρο",["41"]],["Καφέ",[]]],sz:["S/M","M/L"]},
 {id:"fleece-zivagko",n:"Fleece ζιβάγκο",c:"knit",p:19.9,d:"Ζεστή και ελαστική μπλούζα με fleece εσωτερικό. Διαθέσιμη σε μπεζ, καφέ και μαύρο.",cols:[["Μπεζ",["37"]],["Μαύρο",["38"]],["Καφέ",[]]],sz:["S/M","M/L"]},
 {id:"kordonia",n:"Μπλούζα με κορδόνια & στενή μέση",c:"tops",p:24.9,d:"Καφέ μπλούζα με κορδόνια και στενή μέση που τονίζει τη σιλουέτα.",cols:[["Καφέ",["39","13"]]],sz:["S/M","M/L"]},
 {id:"bodie",n:"Στενό bodie",c:"bodies",p:22.9,d:"Στενή μπλούζα-bodie με τέλεια εφαρμογή, σε μπεζ και μπορντώ.",cols:[["Μπορντώ",["42"]],["Μπεζ",[]]],sz:["S/M","M/L"]},
 {id:"dantela-body",n:"Δαντελένιο κορμάκι",c:"bodies",p:27.9,d:"Κορμάκι με δαντέλα και άνοιγμα στο στήθος. Κάτω από σακάκι ή μόνο του με ψηλόμεσο παντελόνι.",cols:[["Καφέ",["29","32","11"]]],sz:["S/M","M/L"]},
 {id:"halter",n:"Halter top με cowl",c:"tops",p:24.9,d:"Top που δένει στον λαιμό, με ανοιχτή πλάτη και μαλακή cowl πτύχωση μπροστά.",cols:[["Μαύρο",["30","r09"]],["Καφέ",["31"]]],sz:["S/M","M/L"]},
 {id:"dantelenio-poukamiso",n:"Δαντελένιο πουκάμισο με βολάν",c:"tops",p:29.9,d:"Διάφανο πουκάμισο με δαντέλα και βολάν στα μανίκια.",cols:[["Μαύρο",["44","14","08"]]],sz:["S/M","M/L"]},
 {id:"saten-fiogkos",n:"Σατέν μπλούζα με φιόγκο",c:"tops",p:29.9,d:"Σατέν μπλούζα με φαρδιά μανίκια και κορδόνι-φιόγκο στο ντεκολτέ.",cols:[["Λαδί",["45"]]],sz:["S/M","M/L"]},
 {id:"forema-dantela",n:"Μαύρο φόρεμα με δαντέλα",c:"dresses",p:42.9,d:"Εφαρμοστό mini φόρεμα με δαντέλα στο μπούστο και μακριά μανίκια.",cols:[["Μαύρο",["17","18"]]],sz:["S","M","L"]},
 {id:"forema-midi-bordo",n:"Midi φόρεμα με σούρα",c:"dresses",p:46.9,d:"Μακρυμάνικο midi φόρεμα που αγκαλιάζει το σώμα, με σούρα στο πλάι.",cols:[["Μπορντώ",["25","24"]]],sz:["S","M","L"]},
 {id:"forema-emprime",n:"Εμπριμέ midi φόρεμα",c:"dresses",p:39.9,d:"Διάφανο εμπριμέ φόρεμα σε γήινους τόνους, με εσωτερική φόδρα.",cols:[["Εμπριμέ",["15","16"]]],sz:["S","M","L"]},
 {id:"forema-asymmetro",n:"Μαύρο ασύμμετρο mini φόρεμα",c:"dresses",p:36.9,d:"Αμάνικο mini φόρεμα με ασύμμετρο τελείωμα και δαντέλα στο στρίφωμα.",cols:[["Μαύρο",["21"]]],sz:["S","M","L"]},
 {id:"saten-korses",n:"Σατέν κορσές με κορδόνια",c:"corsets",p:32.9,d:"Στράπλες σατέν κορσές με κορδόνια μπροστά. Το κόκκινο των γιορτών.",cols:[["Κόκκινο",["28"]]],sz:["S","M","L"]},
 {id:"makria-gouna",n:"Μακρύ γούνινο παλτό με ζώνη",c:"fur",p:89.9,d:"Μακρύ παλτό από οικολογική γούνα με ζώνη. Το κομμάτι που κάνει ένα απλό σύνολο να μοιάζει ακριβό.",cols:[["Σοκολά",["53","54"]]],sz:["S/M","M/L"]},
 {id:"konti-gouna",n:"Κοντή γούνα",c:"fur",p:64.9,d:"Κοντή οικολογική γούνα με όγκο, για τζιν και μπότα.",cols:[["Σοκολά",["48"]]],sz:["S/M","M/L"]},
 {id:"mpluza-kafe",n:"Μακρυμάνικη εφαρμοστή μπλούζα",c:"tops",p:22.9,d:"Απλή εφαρμοστή μπλούζα με στρογγυλή λαιμόκοψη. Η βάση για κάθε jacket.",cols:[["Καφέ",["36","05"]]],sz:["S/M","M/L"]},
 {id:"pantaloni-kampana",n:"Ψηλόμεσο παντελόνι καμπάνα",c:"pants",p:34.9,d:"Ψηλόμεσο παντελόνι με φαρδιά καμπάνα και εμφανή ραφή.",cols:[["Μπλε",["10"]]],sz:["S","M","L"]},
 {id:"dermatino-set",n:"Δερμάτινο σετ σακάκι & παντελόνι",c:"pants",p:79.9,d:"Σετ από δερματίνη: σακάκι με ζώνη και ίσιο παντελόνι. Φοριέται μαζί ή χωριστά.",cols:[["Μπορντώ",["12"]]],sz:["S","M","L"]}
];
const byId = id => P.find(x=>x.id===id);
const imgOf = (p,ci=0) => { const c = p.cols[ci]; return "img/"+((c&&c[1][0])||p.cols[0][1][0])+".jpg"; };
const allImgs = p => p.cols.flatMap(c=>c[1]);
const sw = n => `background:${HEX[n]||"#ccc"}`;
const SHIP = {boxnow:["Box Now","Παραλαβή από locker κοντά σας",2.5],acs:["ACS Courier","Στην πόρτα σας, 1-3 εργάσιμες",3.5],geniki:["Γενική Ταχυδρομική","Στην πόρτα σας, 1-3 εργάσιμες",3]};
const COD_FEE = 2;
/* ---- header / footer ---- */
const NAV = [["shop.html","Νέα συλλογή","shop"],["shop.html?c=dresses","Φορέματα","dr"],["shop.html?c=fur","Γούνες & jackets","fur"],["look.html","Φτιάξε το look σου","look"],["info.html","Αποστολές","info"]];
const svg = {bag:`<svg viewBox="0 0 24 24"><path d="M5 8h14l-1 13H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>`,heart:`<svg viewBox="0 0 24 24"><path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/></svg>`,search:`<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/></svg>`,vid:`<svg viewBox="0 0 24 24"><rect x="3" y="6" width="13" height="12" rx="1"/><path d="M16 10l5-3v10l-5-3"/></svg>`};
document.body.insertAdjacentHTML("afterbegin", `
<p class="ann">Δωρεάν μεταφορικά με <b>IRIS</b> ή <b>τραπεζική κατάθεση</b><span class="x2"> · Αποστολές σε όλη την Ελλάδα · Επιστροφή σε 14 ημέρες</span></p>
<header class="hdr"><div class="wrap">
  <div style="display:flex;align-items:center;gap:6px"><button class="burger" id="burger" aria-label="Μενού"><span></span><span></span></button><nav>${NAV.slice(0,3).map(([h,t,k])=>`<a href="${h}" class="${k===PAGE?"on":""}">${t}</a>`).join("")}</nav></div>
  <a class="logo" href="demo.html"><b>NAYRA</b><small>BOUTIQUE</small></a>
  <div class="r"><nav style="margin-right:14px">${NAV.slice(3).map(([h,t,k])=>`<a href="${h}" class="${k===PAGE?"on":""}">${t}</a>`).join("")}</nav><a class="ic" href="shop.html" aria-label="Αναζήτηση">${svg.search}</a><button class="ic" id="favBtn" aria-label="Αγαπημένα">${svg.heart}<i id="favN"></i></button><button class="ic" id="cartBtn" aria-label="Καλάθι">${svg.bag}<i id="cartN"></i></button></div>
</div></header>
<div class="mmenu" id="mmenu"><button class="x" id="mx" aria-label="Κλείσιμο">×</button><div class="wrap">
  <a class="l" href="demo.html">Αρχική</a>${NAV.map(([h,t])=>`<a class="l" href="${h}">${t}</a>`).join("")}<a class="l" href="admin.html">Για τη Nayra (διαχείριση)</a>
  <p style="margin-top:22px;color:var(--mute)">Παραγγελίες σε όλη την Ελλάδα · Based in Crete</p></div></div>`);
document.body.insertAdjacentHTML("beforeend", `
<footer class="foot"><div class="wrap"><div class="g">
  <div><a class="logo" href="demo.html"><b>NAYRA</b><small>BOUTIQUE</small></a><p style="margin-top:16px;font:italic 300 20px/1.3 var(--disp);color:#efe3d3">wear your confidence</p><p style="margin-top:10px;max-width:300px">Γυναικεία ρούχα από την Κρήτη, με αποστολή σε όλη την Ελλάδα.</p>
   <form class="news" id="news"><input type="email" placeholder="Το email σου" aria-label="Email"><button>Εγγραφή</button></form><p class="small" style="color:#8f7f70;margin-top:6px">Μαθαίνεις πρώτη για τις νέες αφίξεις.</p></div>
  <div><h4>Κατάστημα</h4><ul><li><a href="shop.html">Νέα συλλογή</a></li><li><a href="shop.html?c=dresses">Φορέματα</a></li><li><a href="shop.html?c=tops">Μπλούζες</a></li><li><a href="shop.html?c=fur">Γούνες</a></li><li><a href="look.html">Φτιάξε το look σου</a></li></ul></div>
  <div><h4>Εξυπηρέτηση</h4><ul><li><a href="info.html#ship">Αποστολές & πληρωμές</a></li><li><a href="info.html#returns">Επιστροφές & αλλαγές</a></li><li><a href="info.html#size">Οδηγός μεγεθών</a></li><li><a href="info.html#faq">Συχνές ερωτήσεις</a></li></ul></div>
  <div><h4>Επικοινωνία</h4><ul><li><a href="${IG}" target="_blank" rel="noopener">Instagram</a></li><li><a href="${TT}" target="_blank" rel="noopener">TikTok</a></li><li class="ph" data-note="Τηλέφωνο / email: μπαίνουν από εσάς">Τηλ. · email</li><li>Κρήτη, Ελλάδα</li></ul>
   <div class="pay"><span>IRIS</span><span>Κατάθεση</span><span>Αντικαταβολή</span><span>Box Now</span><span>ACS</span><span>Γενική Ταχ.</span></div></div>
</div><div class="b"><span>© ${new Date().getFullYear()} NAYRA Boutique · <a href="info.html#returns">Όροι & επιστροφές</a> · <a href="admin.html">Διαχείριση</a></span><span>Demo από <a href="https://opensite.gr" target="_blank" rel="noopener">OpenSite</a></span></div></div></footer>
<div class="mbar"><a class="btn btn-o" href="shop.html">Κατάστημα</a><button class="btn" id="mCart">Καλάθι · <span id="mCartN">0</span></button></div>`);
chrome();
$("#news").onsubmit = e => { e.preventDefault(); toast("Ευχαριστούμε! Θα μαθαίνεις πρώτη τα νέα."); e.target.reset(); };
/* ---- state ---- */
let cart = store.get("cart", []), favs = store.get("favs", []);
const saveCart = () => { store.set("cart", cart); badge(); };
const badge = () => { const n = cart.reduce((a,b)=>a+b.q,0); $("#cartN").textContent = n || ""; $("#mCartN").textContent = n; $("#favN").textContent = favs.length || ""; };
const sub = () => cart.reduce((a,i)=>a+byId(i.id).p*i.q,0);
const lookOn = () => { const g = new Set(cart.map(i=>GROUP[byId(i.id).c])); return g.has("base") && (g.has("outer")||g.has("bottom")); };
const disc = () => lookOn() ? Math.round(sub()*0.2*100)/100 : 0;
const toggleFav = id => { favs = favs.includes(id) ? favs.filter(x=>x!==id) : [...favs, id]; store.set("favs", favs); badge(); $$(`[data-fav="${id}"]`).forEach(b=>b.classList.toggle("on", favs.includes(id))); toast(favs.includes(id) ? "Στα αγαπημένα σου" : "Αφαιρέθηκε από τα αγαπημένα"); };
const addToCart = (id, col, size, q=1) => { const ex = cart.find(i=>i.id===id&&i.col===col&&i.size===size); if(ex) ex.q += q; else cart.push({id,col,size,q}); saveCart(); };
/* ---- cards ---- */
const card = p => { const im = allImgs(p); return `<article class="pc rv">
  <a class="im" href="product.html?id=${p.id}">${p.t?`<span class="tag">${p.t}</span>`:""}<img src="img/${im[0]}.jpg" alt="${p.n}" loading="lazy">${im[1]?`<img src="img/${im[1]}.jpg" alt="" loading="lazy">`:""}</a>
  <button class="fav ${favs.includes(p.id)?"on":""}" data-fav="${p.id}" aria-label="Αγαπημένο">${svg.heart}</button>
  <button class="qa" data-qa="${p.id}">Γρήγορη αγορά</button>
  <h3><a href="product.html?id=${p.id}">${p.n}</a></h3><p class="pr"><span class="ph" data-note="Ενδεικτικές τιμές">${eur(p.p)}</span></p>
  <div class="dots">${p.cols.map(c=>`<i style="${sw(c[0])}" title="${c[0]}"></i>`).join("")}</div></article>`; };
document.addEventListener("click", e => {
  const f = e.target.closest("[data-fav]"); if(f){ e.preventDefault(); toggleFav(f.dataset.fav); return; }
  const q = e.target.closest("[data-qa]"); if(q){ quick(byId(q.dataset.qa)); return; }
});
const quick = p => { let ci = 0, sz = null;
  const draw = () => `<div style="display:grid;grid-template-columns:120px 1fr;gap:14px"><img src="${imgOf(p,ci)}" alt="" style="width:120px;aspect-ratio:3/4;object-fit:cover" id="qImg"><div><p style="font:400 20px/1.2 var(--disp)">${p.n}</p><p style="margin-top:6px">${eur(p.p)}</p><a class="lnk" style="display:inline-block;margin-top:12px" href="product.html?id=${p.id}">Όλες οι λεπτομέρειες</a></div></div>
    <p class="stepn">Χρώμα · ${p.cols[ci][0]}</p><div class="sw">${p.cols.map((c,i)=>`<button type="button" data-ci="${i}" class="${i===ci?"on":""}" style="${sw(c[0])}" aria-label="${c[0]}"></button>`).join("")}</div>
    <p class="stepn">Μέγεθος</p><div class="szs">${p.sz.map(s=>`<button type="button" data-sz="${s}" class="${s===sz?"on":""}">${s}</button>`).join("")}</div>
    <p class="err" id="qe" style="margin-top:12px"></p><button class="btn" style="width:100%" id="qAdd">Στο καλάθι · ${eur(p.p)}</button>`;
  const bind = b => { b.onclick = e => { const c = e.target.closest("[data-ci]"), s = e.target.closest("[data-sz]"); if(c){ ci = +c.dataset.ci; b.innerHTML = draw(); } if(s){ sz = s.dataset.sz; b.innerHTML = draw(); } if(e.target.closest("#qAdd")){ if(!sz){ $("#qe").textContent = "Διάλεξε μέγεθος."; return; } addToCart(p.id, p.cols[ci][0], sz); toast("Προστέθηκε στο καλάθι"); openCart(); } }; };
  openDr("Γρήγορη αγορά", draw(), b => { bind(b); fixLinks(); }); };
/* ---- cart & checkout ---- */
let co = {ship:"boxnow", pay:"iris", step:1};
const totals = () => { const s = sub(), d = disc(), free = co.pay!=="cod", sh = free ? 0 : SHIP[co.ship][2], cod = co.pay==="cod" ? COD_FEE : 0; return {s,d,sh,cod,t:Math.max(0,s-d)+sh+cod}; };
function openCart(){ openDr("Το καλάθι σου", cartHTML(), bindCart); }
const cartHTML = () => { if(!cart.length) return `<div class="done"><h3>Άδειο προς το παρόν</h3><p class="small">Ρίξε μια ματιά στη νέα συλλογή.</p><a class="btn" style="margin-top:18px" href="shop.html">Νέα συλλογή</a></div>`;
  const T = totals(), g = new Set(cart.map(i=>GROUP[byId(i.id).c]));
  const lk = lookOn() ? `<div class="prog"><b>Έκπτωση συνόλου -20%</b> ενεργή. Συνδύασες πάνω κομμάτι με jacket ή παντελόνι.</div>` : (g.has("base") ? `<div class="prog">Πρόσθεσε ένα <a class="lnk" href="look.html" style="font-size:11px">jacket ή παντελόνι</a> και κέρδισε <b>-20% σε όλο το σύνολο</b>.<div class="b"><i style="width:50%"></i></div></div>` : (g.size ? `<div class="prog">Πρόσθεσε μια μπλούζα ή ένα φόρεμα και κέρδισε <b>-20%</b> στο σύνολο.<div class="b"><i style="width:50%"></i></div></div>` : ""));
  if(co.step===1) return lk + cart.map((i,k)=>{ const p = byId(i.id), ci = Math.max(0,p.cols.findIndex(c=>c[0]===i.col)); return `<div class="ci"><img src="${imgOf(p,ci)}" alt=""><div><a href="product.html?id=${p.id}">${p.n}</a><small>${i.col} · ${i.size}</small><div class="q"><button data-dq="${k}" aria-label="Λιγότερα">−</button>${i.q}<button data-iq="${k}" aria-label="Περισσότερα">+</button></div></div><div style="text-align:right">${eur(p.p*i.q)}<br><button class="rm" data-rm="${k}">Αφαίρεση</button></div></div>`; }).join("") +
    `<div style="margin-top:16px"><div class="sumr"><span>Υποσύνολο</span><span>${eur(T.s)}</span></div>${T.d?`<div class="sumr d"><span>Έκπτωση συνόλου -20%</span><span>−${eur(T.d)}</span></div>`:""}<div class="sumr"><span>Μεταφορικά</span><span>Δωρεάν με IRIS / κατάθεση</span></div><div class="sumr t"><span>Σύνολο</span><span>${eur(T.s-T.d)}</span></div></div><button class="btn" style="width:100%;margin-top:16px" id="goCo">Ολοκλήρωση παραγγελίας</button><p class="small" style="text-align:center;margin-top:10px">Επιστροφή χρημάτων σε 14 ημέρες, χωρίς αιτιολόγηση.</p>`;
  return `<button class="small" id="back" style="text-decoration:underline">← Πίσω στο καλάθι</button>
    <p class="stepn">1 · Πληρωμή</p><div class="opts2">
      <label><input type="radio" name="pay" value="iris" ${co.pay==="iris"?"checked":""}><span>IRIS<small>Από την εφαρμογή της τράπεζάς σου, σε δευτερόλεπτα</small></span><em>Δωρεάν μεταφορικά</em></label>
      <label><input type="radio" name="pay" value="bank" ${co.pay==="bank"?"checked":""}><span>Τραπεζική κατάθεση<small>Στέλνουμε μόλις φανεί η κατάθεση</small></span><em>Δωρεάν μεταφορικά</em></label>
      <label><input type="radio" name="pay" value="cod" ${co.pay==="cod"?"checked":""}><span>Αντικαταβολή<small>Πληρώνεις όταν το παραλάβεις</small></span><em class="ph" data-note="Χρέωση αντικαταβολής: από εσάς">+${eur(COD_FEE)}</em></label></div>
    <p class="stepn">2 · Αποστολή</p><div class="opts2">${Object.entries(SHIP).map(([k,[n,d,c]])=>`<label><input type="radio" name="ship" value="${k}" ${co.ship===k?"checked":""}><span>${n}<small>${d}</small></span><em>${co.pay==="cod"?`<span class="ph" data-note="Τιμές μεταφορικών: από εσάς">${eur(c)}</span>`:"Δωρεάν"}</em></label>`).join("")}</div>
    <p class="stepn">3 · Στοιχεία</p>
    <label class="field"><span>Ονοματεπώνυμο</span><input id="cn" autocomplete="name"></label><label class="field"><span>Κινητό</span><input id="cm" inputmode="tel" autocomplete="tel"></label>
    ${co.ship==="boxnow"?`<label class="field"><span>Locker Box Now</span><select id="ca"><option>Ηράκλειο · Πλατεία Ελευθερίας</option><option>Ηράκλειο · Μασταμπάς</option><option>Χανιά · Δημοτική Αγορά</option><option>Ρέθυμνο · Κέντρο</option><option>Αθήνα · Σύνταγμα</option><option>Θεσσαλονίκη · Αριστοτέλους</option></select></label>`:`<label class="field"><span>Διεύθυνση, Τ.Κ., πόλη</span><input id="ca" autocomplete="street-address"></label>`}
    <label class="field"><span>Instagram (προαιρετικά, για ενημέρωση στο DM)</span><input id="cig" placeholder="@"></label>
    <div style="margin-top:6px"><div class="sumr"><span>Προϊόντα</span><span>${eur(T.s)}</span></div>${T.d?`<div class="sumr d"><span>Έκπτωση συνόλου -20%</span><span>−${eur(T.d)}</span></div>`:""}<div class="sumr"><span>Μεταφορικά</span><span>${T.sh?eur(T.sh):"Δωρεάν"}</span></div>${T.cod?`<div class="sumr"><span>Αντικαταβολή</span><span>${eur(T.cod)}</span></div>`:""}<div class="sumr t"><span>Σύνολο</span><span>${eur(T.t)}</span></div></div>
    <p class="err" id="ce"></p><button class="btn" style="width:100%" id="place">${co.pay==="iris"?"Πληρωμή με IRIS":co.pay==="bank"?"Ολοκλήρωση · οδηγίες κατάθεσης":"Ολοκλήρωση παραγγελίας"}</button>`; };
const qr = () => { let h = ""; for(let i=0;i<121;i++){ const x=i%11, y=Math.floor(i/11), corner=(x<3&&y<3)||(x>7&&y<3)||(x<3&&y>7); h += `<i style="background:${corner||(((i*i*37+i*13+x*y*7)%11)<5)?"#2e211b":"transparent"}"></i>`; } return `<div style="display:grid;grid-template-columns:repeat(11,1fr);width:170px;height:170px;margin:16px auto;padding:10px;background:#fff;border:1px solid var(--line)">${h}</div>`; };
const bindCart = b => { fixLinks();
  b.onclick = e => { const t = e.target;
    const dq = t.closest("[data-dq]"), iq = t.closest("[data-iq]"), rm = t.closest("[data-rm]");
    if(dq){ const i = cart[+dq.dataset.dq]; i.q--; if(!i.q) cart.splice(+dq.dataset.dq,1); saveCart(); b.innerHTML = cartHTML(); fixLinks(); }
    if(iq){ cart[+iq.dataset.iq].q++; saveCart(); b.innerHTML = cartHTML(); fixLinks(); }
    if(rm){ cart.splice(+rm.dataset.rm,1); saveCart(); b.innerHTML = cartHTML(); fixLinks(); }
    if(t.closest("#goCo")){ co.step = 2; b.innerHTML = cartHTML(); }
    if(t.closest("#back")){ co.step = 1; b.innerHTML = cartHTML(); fixLinks(); }
    if(t.closest("#place")){ const n=$("#cn").value.trim(), m=$("#cm").value, a=$("#ca").value.trim(); if(!n||!phoneOk(m)||!a){ $("#ce").textContent = "Συμπλήρωσε όνομα, κινητό και διεύθυνση ή locker."; return; }
      const T = totals(), no = "NY-" + (2400 + Math.floor(Math.random()*500));
      const orders = store.get("orders", []); orders.unshift({no, n, t:T.t, items:cart.reduce((a,i)=>a+i.q,0), pay:co.pay, ship:co.ship, d:new Date().toISOString(), first:cart[0].id}); store.set("orders", orders);
      const pay = co.pay==="iris" ? `<p class="small">Σκάναρε με την εφαρμογή της τράπεζάς σου:</p>${qr()}<p class="small">Ποσό ${eur(T.t)} · Αιτιολογία ${no}</p>` : co.pay==="bank" ? `<div class="ship" style="text-align:left"><b>Οδηγίες κατάθεσης</b><br><span class="ph" data-note="IBAN: μπαίνει από εσάς">IBAN GR00 0000 0000 0000 0000 0000 000</span><br>Ποσό ${eur(T.t)} · Αιτιολογία <b>${no}</b></div>` : "";
      cart = []; saveCart(); co.step = 1;
      b.innerHTML = `<div class="done"><p class="ey">Παραγγελία ${no}</p><h3>Ευχαριστούμε, ${n.split(" ")[0]}!</h3><p class="small">Σου στείλαμε SMS επιβεβαίωσης${$("#cig")&&$("#cig").value?" και μήνυμα στο Instagram":""}. Θα λάβεις τον αριθμό αποστολής μόλις φύγει το δέμα.</p>${pay}<a class="btn btn-o" style="margin-top:18px" href="shop.html">Συνέχεια αγορών</a></div>`; fixLinks(); }
  };
  b.onchange = e => { if(e.target.name==="pay"){ co.pay = e.target.value; b.innerHTML = cartHTML(); } if(e.target.name==="ship"){ co.ship = e.target.value; b.innerHTML = cartHTML(); } };
};
$("#cartBtn").onclick = () => { co.step = 1; openCart(); }; $("#mCart").onclick = () => { co.step = 1; openCart(); };
$("#favBtn").onclick = () => openDr("Αγαπημένα", favs.length ? `<div class="grid" style="grid-template-columns:1fr 1fr;gap:20px 10px">${favs.map(id=>card(byId(id))).join("")}</div>` : `<div class="done"><h3>Τίποτα ακόμα</h3><p class="small">Πάτα την καρδιά σε ό,τι σου αρέσει για να το βρεις εδώ.</p></div>`, b => { $$(".rv",b).forEach(x=>x.classList.add("in")); fixLinks(); });
/* ---- βίντεο μέσω DM ---- */
const videoReq = (p, col, size) => openDr("Ζήτα βίντεο", `<p class="small" style="margin-bottom:14px">Σου στέλνουμε βίντεο με το ρούχο πάνω σε μοντέλο, για να το δεις να κινείται πριν το παραγγείλεις.</p>
  ${p?`<div style="display:grid;grid-template-columns:64px 1fr;gap:12px;align-items:center;margin-bottom:14px"><img src="${imgOf(p)}" alt="" style="width:64px;aspect-ratio:3/4;object-fit:cover"><div>${p.n}<br><span class="small">${col||p.cols[0][0]}${size?" · "+size:""}</span></div></div>`:""}
  <label class="field"><span>Πού να σου το στείλουμε;</span><select id="vch"><option>Instagram DM</option><option>Viber</option><option>WhatsApp</option></select></label>
  <label class="field"><span>Instagram ή κινητό</span><input id="vto" placeholder="@ ή 69…"></label>
  <label class="field"><span>Κάτι συγκεκριμένο; (π.χ. ύψος μοντέλου, πώς πέφτει στη μέση)</span><textarea id="vx"></textarea></label>
  <p class="err" id="ve"></p><button class="btn" style="width:100%" id="vgo">Στείλε αίτημα</button>`, b => {
  $("#vgo").onclick = () => { const to = $("#vto").value.trim(); if(to.length<3){ $("#ve").textContent = "Γράψε το Instagram ή το κινητό σου."; return; }
    const v = store.get("vreq", []); v.unshift({p:p?p.id:null, to, ch:$("#vch").value, d:new Date().toISOString()}); store.set("vreq", v);
    b.innerHTML = `<div class="done"><h3>Το είδαμε!</h3><p class="small">Θα σου στείλουμε το βίντεο στο ${$("#vch")?$("#vch").value:"DM"} μέσα στη μέρα.</p></div>`; };
});
/* ================= σελίδες ================= */
if(PAGE==="home"){
  $("#newIn").innerHTML = ["pagieta-dantela","dermatino-jacket","forema-pagieta","gouna-krem","korses-pagieta","zaketa-plekti","poua-poukamiso","makria-gouna"].map(id=>card(byId(id))).join("");
  $("#homeVid").onclick = () => videoReq(null);
}
if(PAGE==="shop"){
  const qs = new URLSearchParams(location.search); let f = {c:qs.get("c")||"all", col:null, sz:null, sort:"new", q:""};
  const cnt = c => c==="all" ? P.length : P.filter(p=>p.c===c).length;
  const cols = [...new Set(P.flatMap(p=>p.cols.map(c=>c[0])))];
  const drawF = () => { $("#fc").innerHTML = [["all","Όλα"],...Object.entries(CAT)].map(([k,n])=>`<button type="button" data-c="${k}" class="${f.c===k?"on":""}">${n}<small>${cnt(k)}</small></button>`).join("");
    $("#fcol").innerHTML = cols.map(c=>`<button type="button" data-col="${c}" class="${f.col===c?"on":""}" style="${sw(c)}" title="${c}" aria-label="${c}"></button>`).join("");
    $("#fsz").innerHTML = ["S","M","L","S/M","M/L"].map(s=>`<button type="button" data-fsz="${s}" class="${f.sz===s?"on":""}">${s}</button>`).join(""); };
  const drawG = () => { let L = P.filter(p => (f.c==="all"||p.c===f.c) && (!f.col||p.cols.some(c=>c[0]===f.col)) && (!f.sz||p.sz.includes(f.sz)) && (!f.q||p.n.toLowerCase().includes(f.q)));
    if(f.sort==="lo") L = [...L].sort((a,b)=>a.p-b.p); if(f.sort==="hi") L = [...L].sort((a,b)=>b.p-a.p);
    $("#title").textContent = f.c==="all" ? "Νέα συλλογή" : CAT[f.c]; $("#cnt").textContent = L.length + (L.length===1?" κομμάτι":" κομμάτια");
    $("#grid").innerHTML = L.length ? L.map(card).join("") : `<p class="empty">Δεν βρήκαμε κάτι με αυτά τα φίλτρα. <button class="lnk" id="clr">Καθαρισμός</button></p>`; reveal(); fixLinks(); };
  $("#filt").onclick = e => { const c=e.target.closest("[data-c]"), co=e.target.closest("[data-col]"), s=e.target.closest("[data-fsz]");
    if(c) f.c = c.dataset.c; if(co) f.col = f.col===co.dataset.col ? null : co.dataset.col; if(s) f.sz = f.sz===s.dataset.fsz ? null : s.dataset.fsz;
    if(e.target.closest("#fx")) $("#filt").classList.remove("on");
    if(c||co||s){ drawF(); drawG(); } };
  document.addEventListener("click", e => { if(e.target.closest("#clr")){ f = {c:"all",col:null,sz:null,sort:f.sort,q:""}; $("#q").value=""; drawF(); drawG(); } });
  $("#sort").onchange = e => { f.sort = e.target.value; drawG(); }; $("#q").oninput = e => { f.q = e.target.value.trim().toLowerCase(); drawG(); };
  $("#fopen").onclick = () => $("#filt").classList.add("on");
  drawF(); drawG();
}
if(PAGE==="product"){
  const p = byId(new URLSearchParams(location.search).get("id")) || P[0]; let ci = 0, sz = null, ii = 0;
  document.title = p.n + " · NAYRA Boutique";
  const imgs = () => { const l = p.cols[ci][1].length ? p.cols[ci][1] : p.cols[0][1]; return l; };
  const draw = () => { const L = imgs(); if(ii>=L.length) ii = 0;
    $("#gal").innerHTML = `<div class="th">${L.map((x,i)=>`<button type="button" data-ii="${i}" class="${i===ii?"on":""}"><img src="img/${x}.jpg" alt=""></button>`).join("")}</div><div class="main zoom"><img src="img/${L[ii]}.jpg" alt="${p.n} σε ${p.cols[ci][0].toLowerCase()}"></div>`;
    $("#crumb").innerHTML = `<a href="shop.html">Κατάστημα</a> / <a href="shop.html?c=${p.c}">${CAT[p.c]}</a>`;
    $("#pn").textContent = p.n; $("#pp").innerHTML = `<span class="ph" data-note="Ενδεικτική τιμή">${eur(p.p)}</span>`; $("#pd").textContent = p.d;
    $("#pcol").innerHTML = `<div class="l"><span>Χρώμα · ${p.cols[ci][0]}</span></div><div class="sw">${p.cols.map((c,i)=>`<button type="button" data-ci="${i}" class="${i===ci?"on":""}" style="${sw(c[0])}" aria-label="${c[0]}"></button>`).join("")}</div>${!p.cols[ci][1].length?`<p class="small" style="margin-top:8px">Φωτογραφίες σε ${p.cols[ci][0].toLowerCase()} σύντομα. <button class="lnk" style="font-size:11px" data-vid>Ζήτα βίντεο</button></p>`:""}`;
    $("#psz").innerHTML = `<div class="l"><span>Μέγεθος${sz?" · "+sz:""}</span><button type="button" id="sg">Οδηγός μεγεθών</button></div><div class="szs">${p.sz.map(s=>`<button type="button" data-sz="${s}" class="${s===sz?"on":""}">${s}</button>`).join("")}</div>`;
    $("#pfav").classList.toggle("on", favs.includes(p.id)); fixLinks(); };
  document.addEventListener("click", e => { const a=e.target.closest("[data-ci]"), s=e.target.closest("[data-sz]"), t=e.target.closest("[data-ii]");
    if(a && a.closest("#pcol")){ ci = +a.dataset.ci; ii = 0; draw(); } if(s && s.closest("#psz")){ sz = s.dataset.sz; draw(); $("#pe").textContent=""; } if(t){ ii = +t.dataset.ii; draw(); }
    if(e.target.closest("[data-vid]")) videoReq(p, p.cols[ci][0], sz);
    if(e.target.closest("#sg")) openDr("Οδηγός μεγεθών", SIZE_HTML); });
  $("#padd").onclick = () => { if(!sz){ $("#pe").textContent = "Διάλεξε μέγεθος."; return; } addToCart(p.id, p.cols[ci][0], sz); toast("Προστέθηκε στο καλάθι"); co.step = 1; openCart(); };
  $("#pfav").onclick = () => { toggleFav(p.id); $("#pfav").classList.toggle("on", favs.includes(p.id)); };
  const g = GROUP[p.c], want = g==="base" ? ["outer","bottom"] : ["base"];
  const pair = P.filter(x=>x.id!==p.id && want.includes(GROUP[x.c])).slice(0,4);
  $("#pair").innerHTML = pair.map(card).join(""); $("#pairT").innerHTML = g==="base" ? "Ολοκλήρωσέ το<br><em>με ένα jacket</em>" : "Τι να φορέσεις<br><em>από μέσα</em>";
  $("#rel").innerHTML = P.filter(x=>x.c===p.c && x.id!==p.id).slice(0,4).map(card).join("") || P.slice(0,4).map(card).join("");
  draw(); reveal();
}
const SIZE_HTML = `<p class="small" style="margin-bottom:12px">Μετρήσεις σώματος σε εκατοστά. Τα S/M και M/L είναι ελαστικά κομμάτια που καλύπτουν δύο νούμερα.</p><table class="sizet ph" data-note="Ενδεικτικός πίνακας: μπαίνουν οι δικές σας μετρήσεις"><tr><th></th><th>S</th><th>M</th><th>L</th></tr><tr><td>Στήθος</td><td>84-88</td><td>88-92</td><td>92-98</td></tr><tr><td>Μέση</td><td>64-68</td><td>68-72</td><td>72-78</td></tr><tr><td>Περιφέρεια</td><td>90-94</td><td>94-98</td><td>98-104</td></tr><tr><td>EU</td><td>36</td><td>38</td><td>40</td></tr></table><p class="small" style="margin-top:14px">Δεν είσαι σίγουρη; Στείλε μας το ύψος σου και το νούμερο που φοράς συνήθως και σου λέμε εμείς.</p>`;
if(PAGE==="look"){
  const S = [["base","Το βασικό","μπλούζα, κορμάκι, κορσές ή φόρεμα"],["outer","Από πάνω","jacket ή γούνα"],["bottom","Από κάτω","προαιρετικά"]];
  let pick = store.get("look", {base:"korses-pagieta", outer:"dermatino-jacket", bottom:null});
  const draw = () => { $("#slots").innerHTML = S.map(([k,t,s])=>`<div class="slot"><h3>${t}<small>${s}</small></h3><div class="rail">${P.filter(p=>GROUP[p.c]===k).map(p=>`<button type="button" data-k="${k}" data-id="${p.id}" class="${pick[k]===p.id?"on":""}"><img src="${imgOf(p)}" alt="" loading="lazy"><span>${p.n}<br><b>${eur(p.p)}</b></span></button>`).join("")}</div></div>`).join("");
    const L = S.map(([k])=>pick[k]).filter(Boolean).map(byId), s = L.reduce((a,p)=>a+p.p,0), ok = pick.base && (pick.outer||pick.bottom), d = ok ? Math.round(s*20)/100 : 0;
    $("#stack").innerHTML = S.slice(0,2).map(([k,t])=>pick[k]?`<div><img src="${imgOf(byId(pick[k]))}" alt=""></div>`:`<div>${t}</div>`).join("") + (pick.bottom?`<div style="grid-column:span 2;aspect-ratio:2/1"><img src="${imgOf(byId(pick.bottom))}" alt="" style="object-position:center 70%"></div>`:"");
    $("#sum").innerHTML = L.map(p=>`<div class="sumr"><span>${p.n}</span><span>${eur(p.p)}</span></div>`).join("") + (ok?`<div class="sumr d"><span>Έκπτωση συνόλου -20%</span><span>−${eur(d)}</span></div>`:`<p class="small" style="margin:8px 0">Διάλεξε ένα βασικό κι ένα jacket ή παντελόνι για -20%.</p>`) + `<div class="sumr t"><span>Σύνολο look</span><span>${eur(s-d)}</span></div>`;
    $("#lgo").disabled = !L.length; store.set("look", pick); };
  $("#slots").onclick = e => { const b = e.target.closest("[data-k]"); if(!b) return; const k = b.dataset.k; pick[k] = pick[k]===b.dataset.id && k!=="base" ? null : b.dataset.id; draw(); };
  $("#lgo").onclick = () => { const L = S.map(([k])=>pick[k]).filter(Boolean).map(byId);
    openDr("Μεγέθη για το look", L.map((p,i)=>`<div style="display:grid;grid-template-columns:60px 1fr;gap:12px;margin-bottom:16px"><img src="${imgOf(p)}" alt="" style="width:60px;aspect-ratio:3/4;object-fit:cover"><div><p>${p.n}</p><div class="szs" style="margin-top:8px" data-li="${i}">${p.sz.map(s=>`<button type="button" data-s="${s}">${s}</button>`).join("")}</div></div></div>`).join("") + `<p class="err" id="le"></p><button class="btn" style="width:100%" id="lAdd">Όλο το look στο καλάθι</button>`,
      b => { const ch = {}; b.onclick = e => { const s = e.target.closest("[data-s]"); if(s){ const i = s.parentElement.dataset.li; ch[i] = s.dataset.s; $$("button",s.parentElement).forEach(x=>x.classList.toggle("on",x===s)); }
        if(e.target.closest("#lAdd")){ if(Object.keys(ch).length < L.length){ $("#le").textContent = "Διάλεξε μέγεθος για κάθε κομμάτι."; return; } L.forEach((p,i)=>addToCart(p.id, p.cols[0][0], ch[i])); toast("Το look μπήκε στο καλάθι"); co.step = 1; openCart(); } }; }); };
  draw();
}
if(PAGE==="admin"){
  const orders = store.get("orders", []), vreq = store.get("vreq", []);
  const SAMPLE = [["NY-2391","Μαρία Κ.",89.8,"iris","boxnow","pagieta-dantela","Νέα"],["NY-2390","Ελένη Π.",54.9,"cod","acs","dermatino-jacket","Στάλθηκε"],["NY-2389","Δέσποινα Μ.",107.04,"bank","boxnow","forema-pagieta","Στάλθηκε"],["NY-2388","Κατερίνα Λ.",34.9,"iris","geniki","korses-pagieta","Παραδόθηκε"],["NY-2387","Ιωάννα Τ.",69.9,"iris","boxnow","gouna-krem","Παραδόθηκε"],["NY-2386","Σοφία Α.",47.8,"cod","acs","zivagko-stras","Παραδόθηκε"]];
  const rows = [...orders.map(o=>[o.no,o.n,o.t,o.pay,o.ship,o.first,"Νέα"]), ...SAMPLE];
  const PAY = {iris:"IRIS",bank:"Κατάθεση",cod:"Αντικαταβολή"};
  $("#orders").innerHTML = `<tr><th>Παραγγελία</th><th>Πελάτισσα</th><th class="hm">Πληρωμή</th><th class="hm">Αποστολή</th><th>Ποσό</th><th>Κατάσταση</th></tr>` + rows.slice(0,8).map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td><td class="hm">${PAY[r[3]]}</td><td class="hm">${SHIP[r[4]][0]}</td><td>${eur(r[2])}</td><td><span class="st ${r[6]==="Παραδόθηκε"?"s1":r[6]==="Νέα"?"s2":""}">${r[6]}</span></td></tr>`).join("");
  const base = 46, rev = 2694 + orders.reduce((a,o)=>a+o.t,0);
  $("#k1").textContent = base + orders.length; $("#k2").textContent = eur(Math.round(rev)); $("#k3").textContent = eur(Math.round(rev/(base+orders.length)*100)/100); $("#k4").textContent = 18 + vreq.length;
  $("#top").innerHTML = [["pagieta-dantela",14],["dermatino-jacket",11],["forema-pagieta",9],["korses-pagieta",8],["gouna-krem",6]].map(([id,n])=>{ const p = byId(id); return `<div><img src="${imgOf(p)}" alt=""><span>${p.n}</span><b>${n}</b></div>`; }).join("");
  const W = [5,7,6,9,12,10,8]; $("#bars").innerHTML = ["Δευ","Τρι","Τετ","Πεμ","Παρ","Σαβ","Κυρ"].map((d,i)=>`<div style="height:${W[i]/12*100}%"><span>${d}</span></div>`).join("");
  $("#vreqs").innerHTML = (vreq.length ? vreq.slice(0,5).map(v=>`<tr><td>${v.p?byId(v.p).n:"Γενικό"}</td><td>${v.ch}</td><td>${v.to}</td><td><span class="st s2">Νέο</span></td></tr>`).join("") : "") + `<tr><td>Γούνινο jacket</td><td>Instagram DM</td><td>@eleni.k</td><td><span class="st s1">Στάλθηκε</span></td></tr><tr><td>Δερμάτινο jacket με ζώνη</td><td>Viber</td><td>69…</td><td><span class="st s1">Στάλθηκε</span></td></tr>`;
  const src = [["Instagram",58],["Google",21],["TikTok",13],["Απευθείας",8]]; $("#src").innerHTML = src.map(([n,v])=>`<div style="margin-bottom:12px"><div class="sumr" style="padding:0 0 5px"><span>${n}</span><span>${v}%</span></div><div style="height:6px;background:var(--line)"><i style="display:block;height:100%;width:${v}%;background:var(--wine)"></i></div></div>`).join("");
}
badge(); reveal();
if(PAGE==="info"){ $("#retBtn").onclick = () => openDr("Επιστροφή ή αλλαγή", `<label class="field"><span>Αριθμός παραγγελίας</span><input id="ro" placeholder="NY-…"></label><label class="field"><span>Τι θέλεις;</span><select id="rt"><option>Επιστροφή χρημάτων</option><option>Αλλαγή μεγέθους</option><option>Αλλαγή με άλλο προϊόν</option></select></label><label class="field"><span>Θες να μας πεις γιατί; (προαιρετικό)</span><textarea></textarea></label><p class="err" id="re"></p><button class="btn" style="width:100%" id="rgo">Συνέχεια</button>`,
  b => { $("#rgo").onclick = () => { if($("#ro").value.trim().length<4){ $("#re").textContent = "Γράψε τον αριθμό παραγγελίας."; return; }
    b.innerHTML = `<div class="done"><h3>Έτοιμο</h3><p class="small">${$("#rt").value} για την ${$("#ro").value.toUpperCase()}. Πήγαινε το δέμα σε οποιοδήποτε locker Box Now με τον κωδικό:</p><p style="font:300 40px/1 var(--disp);letter-spacing:.12em;margin:18px 0">${Math.floor(100000+Math.random()*899999)}</p><p class="small">Μόλις το παραλάβουμε σε ενημερώνουμε για την ${$("#rt").value.startsWith("Επιστροφή")?"επιστροφή των χρημάτων":"αλλαγή"}.</p></div>`; }; }); }
badge();
})();
