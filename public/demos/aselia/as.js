/* aselia · OpenSite demo */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const PAGE = document.body.dataset.page || "home";
const H = document.documentElement;
/* ?clean ακολουθεί σε όλες τις σελίδες του demo */
try{ if(H.classList.contains("clean")) sessionStorage.setItem("as-clean","1"); }catch(e){}
const CLEAN = (()=>{ try{ return sessionStorage.getItem("as-clean")==="1"; }catch(e){ return false; } })();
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
  $("#notesToggle").onclick = () => { const on = H.classList.toggle("notes"); try{ localStorage.setItem("as-notes", on?"on":"off"); }catch(e){} };
  fixLinks(); reveal();
}
function openDr(title, html, bind){ $("#drT").textContent = title; $("#drBody").innerHTML = html; $("#drawer").classList.add("on"); $("#scrim").classList.add("on"); bind && bind($("#drBody")); }
function closeDr(){ $("#drawer").classList.remove("on"); $("#scrim").classList.remove("on"); }
const store = { get(k,d){ try{ return JSON.parse(localStorage.getItem("as-"+k)) ?? d; }catch(e){ return d; } }, set(k,v){ try{ localStorage.setItem("as-"+k, JSON.stringify(v)); }catch(e){} } };
const phoneOk = v => v.replace(/\D/g,"").length >= 10;
const IG = "https://www.instagram.com/aselia_store/", TEL = "+302314062627", TELV = "2314 062 627", ADDR = "Βασιλίσσης Όλγας 45, Θεσσαλονίκη 546 41";
// προϊόντα από τις φωτογραφίες τους · τιμές ενδεικτικές
const P = [
  {id:"03",n:"Tote λεοπάρ",m:"Σε μπεζ ή κεραμιδί",c:"bags",p:39.9},
  {id:"04",n:"Τσάντα χειρός",m:"Μαύρη, με λουράκι ώμου",c:"bags",p:34.9},
  {id:"05",n:"Τσάντα ώμου zebra",m:"Baguette, δερματίνη",c:"bags",p:29.9},
  {id:"06",n:"Σακίδιο DOCA",m:"Μπεζ με ρίγες σουέτ",c:"bags",p:44.9},
  {id:"09",n:"Χιαστί DOCA",m:"Μπεζ ή μαύρο",c:"bags",p:36.9},
  {id:"11",n:"Πλεκτή τσάντα crochet",m:"Χειροποίητη, λουλούδια",c:"bags",p:24.9},
  {id:"01",n:"Σακίδιο με κέντημα",m:"Μαύρο με τριαντάφυλλα",c:"bags",p:34.9},
  {id:"08",n:"Κολιέ με κοχύλια",m:"Επιχρυσωμένο, με charms",c:"acc",p:14.9},
  {id:"10",n:"Βραχιόλι σμάλτο",m:"Χειροπέδα, σε 2 αποχρώσεις",c:"acc",p:12.9},
  {id:"02",n:"Σετ κοσμημάτων",m:"Κολιέ & σκουλαρίκια",c:"acc",p:18.9},
  {id:"00",n:"Πορτοφόλι φίδι",m:"Και μαύρη τσάντα ώμου",c:"acc",p:16.9},
  {id:"07",n:"Σετ «Summer»",m:"Τσάντα παραλίας + νεσεσέρ",c:"bags",p:32.9}
];
const NAV = [["demo.html#shop","Τσάντες & αξεσουάρ","shop"],["gift.html","Φτιάξε ένα δώρο","gift"],["demo.html#visit","Το κατάστημα","visit"]];
document.body.insertAdjacentHTML("afterbegin", `
<header class="hdr"><div class="wrap">
  <button class="burger" id="burger" aria-label="Μενού"><span></span><span></span></button>
  <a class="logo" href="demo.html">ASELIA<small>bags · clothes · accessories</small></a>
  <nav>${NAV.map(([h,t,k])=>`<a href="${h}" class="${k===PAGE?"on":""}">${t}</a>`).join("")}</nav>
  <div class="r"><a class="tel" href="tel:${TEL}" style="font-weight:600;font-size:14px">${TELV}</a><button class="btn btn-o bagb" style="height:40px;padding:0 16px" id="bagBtn" type="button">Παραγγελία<b id="bagN">0</b></button></div>
</div></header>
<div class="mmenu" id="mmenu"><button class="x" id="mx" aria-label="Κλείσιμο">×</button><div class="wrap">
  <a class="l" href="demo.html">Αρχική</a>${NAV.map(([h,t])=>`<a class="l" href="${h}">${t}</a>`).join("")}
  <p style="margin-top:22px;color:var(--mute)">${ADDR}<br><a href="tel:${TEL}">${TELV}</a></p></div></div>`);
document.body.insertAdjacentHTML("beforeend", `
<footer class="foot"><div class="wrap"><div class="g">
  <div><a class="logo" href="demo.html">ASELIA<small>Everything you wear tells a story.</small></a></div>
  <div><h4>Κατάστημα</h4><ul><li>${ADDR}</li><li><a href="tel:${TEL}">${TELV}</a></li><li>Δευ–Παρ 10:00–20:30 · Σάβ 10:00–17:00</li></ul></div>
  <div><h4>Βρείτε μας</h4><ul><li><a href="${IG}" target="_blank" rel="noopener">Instagram @aselia_store</a></li><li><a href="gift.html">Φτιάξε ένα δώρο</a></li></ul></div>
</div><div class="b"><span>© ${new Date().getFullYear()} Aselia</span><span>Demo από <a href="https://opensite.gr" target="_blank" rel="noopener">OpenSite</a></span></div></div></footer>
<div class="mbar"><a class="btn btn-o" href="tel:${TEL}">Κλήση</a><a class="btn btn-a" href="gift.html">Φτιάξε δώρο</a></div>`);
chrome();
let O = store.get("order", []);
const pOf = id => P.find(x=>x.id===id);
function sync(){ store.set("order", O); $("#bagN").textContent = O.length; $$("[data-add]").forEach(b=>{ const on=O.includes(b.dataset.add); b.classList.toggle("on",on); b.textContent = on?"✓":"+"; b.setAttribute("aria-label", on?"Αφαίρεση":"Προσθήκη"); }); }
let how = "ship";
function order(){
  if(!O.length){ openDr("Παραγγελία", `<p style="text-align:center;color:var(--mute);padding:30px 0">Δεν έχεις διαλέξει κάτι ακόμα.</p>`); return; }
  const s = O.reduce((a,id)=>a+pOf(id).p,0), sh = how==="ship"?(s>=60?0:3.9):0;
  openDr("Η παραγγελία σου", O.map(id=>{ const x=pOf(id); return `<div class="ci"><img src="img/${x.id}.jpg" alt=""><div><b style="font-weight:600">${x.n}</b><br><span class="small">${x.m}</span></div><div style="text-align:right"><b>${eur(x.p)}</b><br><button class="small" data-rm="${id}" style="text-decoration:underline">αφαίρεση</button></div></div>`; }).join("")+`
   <div class="seg" style="margin-top:16px">${[["ship","Αποστολή"],["pick","Παραλαβή από Βασ. Όλγας"]].map(([k,t])=>`<button type="button" data-h="${k}" class="${k===how?"on":""}">${t}</button>`).join("")}</div>
   <div class="ci" style="grid-template-columns:1fr auto;border:0"><span>Σύνολο${sh?` (μεταφορικά ${eur(sh)})`:""}</span><b style="font-size:18px">${eur(s+sh)}</b></div>
   <label class="field"><span>Ονοματεπώνυμο</span><input id="on"></label><label class="field"><span>Κινητό</span><input id="om" inputmode="tel"></label>${how==="ship"?`<label class="field"><span>Διεύθυνση αποστολής</span><input id="oa"></label>`:""}
   <p class="err" id="oe"></p><button class="btn btn-d" style="width:100%" id="ogo" type="button">Αποστολή παραγγελίας</button>
   <p class="small" style="text-align:center;margin-top:10px">Ή τηλεφωνικά στο <a href="tel:${TEL}" style="color:var(--acc);font-weight:700">${TELV}</a></p>`, b => {
    $$("[data-rm]",b).forEach(e=>e.onclick=()=>{ O=O.filter(x=>x!==e.dataset.rm); sync(); order(); });
    $$("[data-h]",b).forEach(e=>e.onclick=()=>{ how=e.dataset.h; order(); });
    $("#ogo",b).onclick=()=>{ if(!$("#on").value.trim()||!phoneOk($("#om").value)||(how==="ship"&&!$("#oa").value.trim())){ $("#oe").textContent="Συμπλήρωσε τα στοιχεία σου."; return; }
      b.innerHTML=`<div class="done"><h3>Ευχαριστούμε!</h3><p>${how==="ship"?"Θα σε καλέσουμε για επιβεβαίωση και το δέμα φεύγει την ίδια μέρα.":"Θα τα έχουμε έτοιμα στη Βασιλίσσης Όλγας 45. Θα σου στείλουμε SMS."}</p><p class="small" style="margin-top:10px">(demo)</p></div>`; O=[]; sync(); };
  });
}
$("#bagBtn").onclick = order;
document.addEventListener("click", e => { const a = e.target.closest("[data-add]"); if(!a) return; const id=a.dataset.add; O = O.includes(id)?O.filter(x=>x!==id):[...O,id]; sync(); if(O.includes(id)) toast(pOf(id).n+" · στην παραγγελία"); });
const g = $("#grid");
if(g){ let c="all"; const draw=()=>{ g.innerHTML = P.filter(x=>c==="all"||x.c===c).map(x=>`<article class="it rv"><div class="im zoom"><img src="img/${x.id}.jpg" alt="${x.n}" loading="lazy"></div><div class="b"><h3>${x.n}</h3><p class="m">${x.m}</p><div class="f"><span class="p ph" data-note="Ενδεικτική τιμή">${eur(x.p)}</span><button class="add" type="button" data-add="${x.id}">+</button></div></div></article>`).join(""); sync(); reveal(); };
  $$("[data-tab]").forEach(b=>b.onclick=()=>{ c=b.dataset.tab; $$("[data-tab]").forEach(x=>x.classList.toggle("on",x===b)); draw(); }); draw(); }
/* ωράριο: ανοιχτά τώρα */
const hb = $("#hours");
if(hb){ const D=["Κυριακή","Δευτέρα","Τρίτη","Τετάρτη","Πέμπτη","Παρασκευή","Σάββατο"], H=d=>d===0?null:d===6?[10,17]:[10,20.5];
  const now=new Date(), d=now.getDay(), t=now.getHours()+now.getMinutes()/60, h=H(d), open=h&&t>=h[0]&&t<h[1];
  hb.innerHTML = [1,2,3,4,5,6,0].map(i=>{ const x=H(i); return `<tr class="${i===d?"now":""}"><td>${D[i]}</td><td>${x?`${String(x[0]).padStart(2,"0")}:00 – ${x[1]%1?Math.floor(x[1])+":30":x[1]+":00"}`:"Κλειστά"}</td></tr>`; }).join("");
  $("#openNow").textContent = open ? "Ανοιχτά τώρα" : "Κλειστά τώρα"; $("#openNow").style.color = open ? "#2f7a43" : "var(--acc)"; }
/* φτιάξε δώρο */
const gb = $("#gb");
if(gb){
  const BAGS = P.filter(x=>x.c==="bags"), SM = P.filter(x=>x.c==="acc");
  let budget = 60, bag = null, small = [], wrap = "box", who = "Για εκείνη";
  const total = () => (bag?pOf(bag).p:0) + small.reduce((a,id)=>a+pOf(id).p,0) + (wrap==="ribbon"?2:0);
  const draw = () => {
    $("#bagOpts").innerHTML = BAGS.map(x=>`<button type="button" class="opt ${bag===x.id?"on":""} ${x.p>budget?"off":""}" data-bag="${x.id}"><img src="img/${x.id}.jpg" alt=""><span><b>${x.n}</b>${eur(x.p)}</span></button>`).join("");
    $("#smOpts").innerHTML = SM.map(x=>`<button type="button" class="opt ${small.includes(x.id)?"on":""}" data-sm="${x.id}"><img src="img/${x.id}.jpg" alt=""><span><b>${x.n}</b>${eur(x.p)}</span></button>`).join("");
    const pics = [bag, ...small].filter(Boolean);
    $("#boxIn").innerHTML = (pics.length ? pics.map(id=>`<img src="img/${id}.jpg" alt="">`).join("") : `<p class="empty">Το κουτί σου<br>είναι ακόμα άδειο</p>`) + `<span class="ribbon"></span>`;
    $("#box").classList.toggle("wrapped", wrap==="ribbon");
    $("#cardMsg").textContent = $("#msg").value.trim() || "Το μήνυμά σου θα γραφτεί στο χέρι σε κάρτα.";
    const t = total(); $("#sumBag").textContent = bag?eur(pOf(bag).p):"—"; $("#sumSm").textContent = small.length?eur(small.reduce((a,id)=>a+pOf(id).p,0)):"—"; $("#sumW").textContent = wrap==="ribbon"?eur(2):"δωρεάν"; $("#sumT").textContent = eur(t);
    $("#over").textContent = t>budget ? `Είσαι ${eur(t-budget)} πάνω από τον προϋπολογισμό σου.` : bag ? `Σου μένουν ${eur(budget-t)} για κάτι ακόμα.` : "";
    $("#who").textContent = who;
  };
  $("#bud").oninput = e => { budget = +e.target.value; $("#budV").textContent = eur(budget); if(bag && pOf(bag).p>budget) bag=null; draw(); };
  gb.addEventListener("click", e => { const b=e.target.closest("[data-bag]"), s=e.target.closest("[data-sm]"), w=e.target.closest("[data-w]"), f=e.target.closest("[data-who]");
    if(b){ bag = bag===b.dataset.bag?null:b.dataset.bag; draw(); }
    if(s){ const id=s.dataset.sm; small = small.includes(id)?small.filter(x=>x!==id):[...small,id]; draw(); }
    if(w){ wrap=w.dataset.w; $$("[data-w]").forEach(x=>x.classList.toggle("on",x===w)); draw(); }
    if(f){ who=f.dataset.who; $$("[data-who]").forEach(x=>x.classList.toggle("on",x===f)); draw(); } });
  $("#msg").oninput = draw;
  $("#gGo").onclick = () => { if(!bag && !small.length){ toast("Διάλεξε τουλάχιστον ένα κομμάτι."); return; }
    O = [...new Set([...O, ...[bag,...small].filter(Boolean)])]; sync(); order(); toast("Το δώρο μπήκε στην παραγγελία · θα τυλιχτεί "+(wrap==="ribbon"?"με κορδέλα":"σε κουτί")); };
  draw();
}
sync();
})();
