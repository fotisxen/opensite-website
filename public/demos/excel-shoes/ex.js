/* excel-shoes · OpenSite demo */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const PAGE = document.body.dataset.page || "home";
const H = document.documentElement;
/* ?clean ακολουθεί σε όλες τις σελίδες του demo */
try{ if(H.classList.contains("clean")) sessionStorage.setItem("ex-clean","1"); }catch(e){}
const CLEAN = (()=>{ try{ return sessionStorage.getItem("ex-clean")==="1"; }catch(e){ return false; } })();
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
  $("#notesToggle").onclick = () => { const on = H.classList.toggle("notes"); try{ localStorage.setItem("ex-notes", on?"on":"off"); }catch(e){} };
  fixLinks(); reveal();
}
function openDr(title, html, bind){ $("#drT").textContent = title; $("#drBody").innerHTML = html; $("#drawer").classList.add("on"); $("#scrim").classList.add("on"); bind && bind($("#drBody")); }
function closeDr(){ $("#drawer").classList.remove("on"); $("#scrim").classList.remove("on"); }
const store = { get(k,d){ try{ return JSON.parse(localStorage.getItem("ex-"+k)) ?? d; }catch(e){ return d; } }, set(k,v){ try{ localStorage.setItem("ex-"+k, JSON.stringify(v)); }catch(e){} } };
const phoneOk = v => v.replace(/\D/g,"").length >= 10;
const IG = "https://www.instagram.com/excelshoes_gr/", TEL = "+302310521580", TELV = "2310 521580", ADDR = "Εγνατίας 30Α, Θεσσαλονίκη";
const SZ = [35,36,37,38,39,40,41];
// προϊόντα από τα posts · ονόματα περιγραφικά, τιμές & νούμερα ενδεικτικά
const P = [
  {id:"00",n:"Loafers με χρυσή αγκράφα",m:"Εκρού · δίπατη σόλα",c:"loafers",p:39.9,z:[36,37,38,39,40],nw:1},
  {id:"09",n:"Slingback με φιόγκο",m:"Λευκό · kitten heel",c:"heels",p:34.9,z:[36,37,38,39],nw:1},
  {id:"10",n:"Γόβα πλατφόρμα",m:"Μαύρο λουστρίνι · 12 εκ.",c:"heels",p:45.9,z:[36,37,38,39,40],nw:1},
  {id:"02",n:"Chunky sneakers",m:"Λευκό · διχτυωτό",c:"sneakers",p:42.9,z:[36,37,38,39,40,41],nw:1},
  {id:"07",n:"Μυτερές γόβες",m:"Nude · λεπτό τακούνι",c:"heels",p:34.9,z:[35,36,37,38,39,40]},
  {id:"01",n:"Slingback mesh",m:"Χρυσό ή μαύρο",c:"heels",p:34.9,z:[36,37,38,39]},
  {id:"04",n:"Loafers με κρίκους",m:"Μαύρο · φούντα",c:"loafers",p:39.9,z:[37,38,39,40,41]},
  {id:"11",n:"Πλατφόρμες με λουράκι",m:"Nude · χοντρό τακούνι",c:"platforms",p:46.9,z:[36,37,38,39]},
  {id:"06",n:"Slingback με φιόγκο",m:"Μαύρο · χαμηλό τακούνι",c:"heels",p:32.9,z:[36,37,38,39,40]},
  {id:"08",n:"Running sneakers",m:"Λευκό · ασημί",c:"sneakers",p:44.9,z:[37,38,39,40,41]},
  {id:"03",n:"Mules με μύτη",m:"Λευκό",c:"heels",p:36.9,z:[36,37,38,39]}
];
const CAT = {heels:"Γόβες",loafers:"Loafers",sneakers:"Sneakers",platforms:"Πλατφόρμες"};
const NAV = [["shop.html","Όλα","shop"],["shop.html?c=heels","Γόβες","h"],["shop.html?c=loafers","Loafers","l"],["shop.html?c=sneakers","Sneakers","s"],["demo.html#sizes","Νούμερα","z"],["demo.html#visit","Κατάστημα","v"]];
document.body.insertAdjacentHTML("afterbegin", `
<div class="ship">Αποστολή σε <b>Ελλάδα & Κύπρο</b> · Παραλαβή από το κατάστημα στην Εγνατίας 30Α</div>
<header class="hdr"><div class="wrap">
  <button class="burger" id="burger" aria-label="Μενού"><span></span><span></span></button>
  <a class="logo" href="demo.html"><span class="x">e</span>xcelshoes</a>
  <nav>${NAV.map(([h,t,k])=>`<a href="${h}" class="${k===PAGE?"on":""}">${t}</a>`).join("")}</nav>
  <div class="r"><a class="ig" href="${IG}" target="_blank" rel="noopener" style="font-weight:600;font-size:14px">Instagram</a><button class="cartb" id="cartBtn" type="button">Καλάθι <b id="cartN">0</b></button></div>
</div></header>
<div class="mmenu" id="mmenu"><button class="x" id="mx" aria-label="Κλείσιμο">×</button><div class="wrap">
  <a class="l" href="demo.html">Αρχική</a>${NAV.map(([h,t])=>`<a class="l" href="${h}">${t}</a>`).join("")}
  <p style="margin-top:22px;color:var(--mute)">${ADDR}<br><a href="tel:${TEL}">${TELV}</a></p></div></div>`);
document.body.insertAdjacentHTML("beforeend", `
<footer class="foot"><div class="wrap"><div class="g">
  <div><a class="logo" href="demo.html"><span class="x">e</span>xcelshoes</a><p style="color:var(--mute);margin-top:10px;max-width:320px">Παπούτσια για κάθε περίσταση. Στην Εγνατίας 30Α και με αποστολή σε όλη την Ελλάδα και την Κύπρο.</p></div>
  <div><h4>Κατάστημα</h4><ul><li>${ADDR}</li><li><a href="tel:${TEL}">${TELV}</a></li><li class="ph" data-note="Ωράριο: να το επιβεβαιώσουμε">Δευ–Σάβ, ωράριο καταστήματος</li></ul></div>
  <div><h4>Αγορές</h4><ul><li><a href="demo.html#sizes">Οδηγός νούμερων</a></li><li><a href="demo.html#ship">Αποστολές & επιστροφές</a></li><li><a href="${IG}" target="_blank" rel="noopener">@excelshoes_gr</a></li></ul></div>
</div><div class="b"><span>© ${new Date().getFullYear()} ExcelShoes</span><span>Demo από <a href="https://opensite.gr" target="_blank" rel="noopener">OpenSite</a></span></div></div></footer>
<div class="mbar"><a class="btn btn-o" href="tel:${TEL}">Κλήση</a><button class="btn btn-r" type="button" id="mCart">Καλάθι</button></div>`);
chrome();
/* καλάθι */
let C = store.get("cart", []);
const pOf = id => P.find(x=>x.id===id);
const sub = () => C.reduce((s,c)=>s+pOf(c.id).p*c.q,0);
const SHIP = {gr:{t:"Ελλάδα",d:"courier 1–2 εργάσιμες",f:sub=>sub>=50?0:3.5},cy:{t:"Κύπρος",d:"courier 3–5 εργάσιμες",f:sub=>sub>=90?0:9},pk:{t:"Παραλαβή",d:"Εγνατίας 30Α",f:()=>0}};
let ship = "gr", pay = "card";
function sync(){ store.set("cart", C); const n = C.reduce((s,c)=>s+c.q,0); $("#cartN").textContent = n; }
function product(id){
  const x = pOf(id); let s = null;
  openDr(CAT[x.c], `<div class="pd"><img src="img/${x.id}.jpg" alt="${x.n}"><h3>${x.n}</h3><p class="small">${x.m}</p><p class="p ph" data-note="Ενδεικτική τιμή" style="margin-top:8px;display:inline-block">${eur(x.p)}</p>
    <p style="margin-top:16px;font-weight:700">Νούμερο</p><div class="sizes">${SZ.map(z=>`<button type="button" data-z="${z}" ${x.z.includes(z)?"":"disabled"}>${z}</button>`).join("")}</div>
    <p class="small">Δεν ξέρεις το νούμερό σου; <a href="demo.html#sizes" style="color:var(--red);font-weight:700">Μέτρα το πόδι σου →</a></p>
    <p class="err" id="pe" style="margin-top:10px"></p><button class="btn btn-r" style="width:100%" id="padd" type="button">Προσθήκη στο καλάθι</button>
    <p class="small" style="margin-top:12px">Ελλάδα: δωρεάν αποστολή από 50 € · Κύπρος: από 90 €</p></div>`, b => {
    $$("[data-z]",b).forEach(e=>e.onclick=()=>{ s=+e.dataset.z; $$("[data-z]",b).forEach(y=>y.classList.toggle("on",y===e)); $("#pe").textContent=""; });
    $("#padd",b).onclick=()=>{ if(!s){ $("#pe").textContent="Διάλεξε νούμερο."; return; } const ex=C.find(c=>c.id===id&&c.s===s); ex?ex.q++:C.push({id,s,q:1}); sync(); toast(x.n+" · νούμερο "+s+" στο καλάθι"); cart(); };
    fixLinks(); });
}
function cart(step){
  if(!C.length){ openDr("Καλάθι", `<p style="text-align:center;color:var(--mute);padding:34px 0">Το καλάθι είναι άδειο.<br><br><a class="btn btn-k" href="shop.html">Δες τα παπούτσια</a></p>`); fixLinks(); return; }
  const s = sub(), sh = SHIP[ship].f(s), cod = pay==="cod"?2:0;
  if(step==="co"){
    openDr("Ολοκλήρωση", `<label class="field"><span>Ονοματεπώνυμο</span><input id="cn" autocomplete="name"></label><label class="field"><span>Κινητό</span><input id="cm" inputmode="tel" autocomplete="tel"></label>
      ${ship!=="pk"?`<label class="field"><span>Διεύθυνση</span><input id="ca" autocomplete="street-address"></label><label class="field"><span>Πόλη · ΤΚ</span><input id="cc"></label>`:`<p class="small" style="margin-bottom:12px">Θα σε ειδοποιήσουμε με SMS όταν είναι έτοιμα στην Εγνατίας 30Α.</p>`}
      <p style="font-weight:700;margin:6px 0 4px">Πληρωμή</p><div class="seg" id="pay">${[["card","Κάρτα"],["iris","IRIS"],["cod",ship==="pk"?"Στο κατάστημα":"Αντικαταβολή"]].map(([k,t])=>`<button type="button" data-p="${k}" class="${k===pay?"on":""}">${t}${k==="cod"&&ship!=="pk"?"<small>+2 €</small>":""}</button>`).join("")}</div>
      <div class="tot b"><span>Σύνολο</span><span id="ctot">${eur(s+sh+(ship==="pk"?0:cod))}</span></div>
      <p class="err" id="ce"></p><button class="btn btn-r" style="width:100%" id="cgo" type="button">Ολοκλήρωση παραγγελίας</button><p class="small" style="text-align:center;margin-top:10px">Demo: δεν γίνεται χρέωση</p>`, b => {
      $$("[data-p]",b).forEach(e=>e.onclick=()=>{ pay=e.dataset.p; cart("co"); });
      $("#cgo",b).onclick=()=>{ if(!$("#cn").value.trim()||!phoneOk($("#cm").value)||(ship!=="pk"&&!$("#ca").value.trim())){ $("#ce").textContent="Συμπλήρωσε τα στοιχεία σου."; return; }
        const no = "EX-"+(1000+Math.floor(Math.random()*9000));
        b.innerHTML = `<div class="done"><h3>Ευχαριστούμε!</h3><p>Η παραγγελία <b>${no}</b> καταχωρήθηκε.</p><p class="small" style="margin-top:10px">${ship==="pk"?"Θα σε ειδοποιήσουμε όταν είναι έτοιμη για παραλαβή.":"Αποστολή σε "+SHIP[ship].t+", "+SHIP[ship].d+"."} Θα λάβεις email και SMS με τον αριθμό αποστολής.</p></div>`; C=[]; sync(); };
    }); return; }
  openDr("Καλάθι", C.map((c,i)=>{ const x=pOf(c.id); return `<div class="ci"><img src="img/${x.id}.jpg" alt=""><div><b style="font-weight:700">${x.n}</b><br><span class="small">Νούμερο ${c.s} · ${c.q} τεμ.</span></div><div style="text-align:right"><b>${eur(x.p*c.q)}</b><br><button data-rm="${i}" class="small" style="text-decoration:underline">αφαίρεση</button></div></div>`; }).join("") + `
    <p style="font-weight:700;margin:18px 0 4px">Αποστολή</p><div class="seg" id="shp">${Object.entries(SHIP).map(([k,v])=>`<button type="button" data-s="${k}" class="${k===ship?"on":""}">${v.t}<small>${v.f(s)===0?"δωρεάν":eur(v.f(s))}</small></button>`).join("")}</div>
    <p class="small" style="margin-bottom:8px">${ship==="gr"&&s<50?`Πρόσθεσε ${eur(50-s)} για δωρεάν αποστολή.`:ship==="cy"&&s<90?`Δωρεάν αποστολή στην Κύπρο από 90 €.`:SHIP[ship].d}</p>
    <div class="tot"><span>Υποσύνολο</span><span>${eur(s)}</span></div><div class="tot"><span>Μεταφορικά</span><span>${sh?eur(sh):"δωρεάν"}</span></div>
    <div class="tot b"><span>Σύνολο</span><span>${eur(s+sh)}</span></div>
    <button class="btn btn-r" style="width:100%;margin-top:14px" id="toCo" type="button">Συνέχεια</button>`, b => {
    $$("[data-rm]",b).forEach(e=>e.onclick=()=>{ C.splice(+e.dataset.rm,1); sync(); cart(); });
    $$("[data-s]",b).forEach(e=>e.onclick=()=>{ ship=e.dataset.s; cart(); });
    $("#toCo",b).onclick=()=>cart("co"); });
}
$("#cartBtn").onclick = () => cart(); $("#mCart").onclick = () => cart();
const card = x => `<article class="pr rv" data-open="${x.id}"><div class="im"><img src="img/${x.id}.jpg" alt="${x.n}" loading="lazy">${x.nw?`<span class="new">New in</span>`:""}</div><h3>${x.n}</h3><p class="m">${x.m}</p><p class="p">${eur(x.p)}</p><p class="sz">${x.z[0]}–${x.z[x.z.length-1]}</p></article>`;
document.addEventListener("click", e => { const o = e.target.closest("[data-open]"); if(o) product(o.dataset.open); });
const g = $("#grid");
if(g){
  const q = new URLSearchParams(location.search); let fc = q.get("c")||"all", fz = 0;
  const lim = +g.dataset.limit || 99;
  const draw = () => { const L = P.filter(x=>(fc==="all"||x.c===fc)&&(!fz||x.z.includes(fz))).slice(0,lim); g.innerHTML = L.length?L.map(card).join(""):`<p class="small">Δεν βρέθηκαν παπούτσια σε αυτό το νούμερο. Στείλε μας μήνυμα και θα σε ενημερώσουμε μόλις έρθουν.</p>`; const c=$("#count"); if(c) c.textContent = L.length+" προϊόντα"; reveal(); };
  $$("[data-fc]").forEach(b=>{ b.classList.toggle("on", b.dataset.fc===fc); b.onclick=()=>{ fc=b.dataset.fc; $$("[data-fc]").forEach(x=>x.classList.toggle("on",x===b)); draw(); }; });
  $$("[data-fz]").forEach(b=>b.onclick=()=>{ fz=+b.dataset.fz; $$("[data-fz]").forEach(x=>x.classList.toggle("on",x===b)); draw(); });
  draw();
}
/* οδηγός νούμερων: μήκος πέλματος → EU */
const SF = [[22.5,35],[23,36],[23.7,37],[24.4,38],[25,39],[25.7,40],[26.4,41]];
const r = $("#cmR");
if(r){ const up = () => { const v = +r.value; $("#cmV").textContent = v.toFixed(1).replace(".",",")+" εκ."; let eu = SF.find(([cm])=>v<=cm+0.25); eu = eu?eu[1]:41; $("#euV").textContent = eu; $("#euA").href = "shop.html?z="+eu; $("#euN").textContent = P.filter(x=>x.z.includes(eu)).length+" σχέδια διαθέσιμα στο "+eu; };
  r.oninput = up; up(); }
const qz = +new URLSearchParams(location.search).get("z"); if(qz){ const b = $(`[data-fz="${qz}"]`); b && b.click(); }
sync();
})();
