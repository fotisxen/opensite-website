/* ziog · OpenSite demo */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const PAGE = document.body.dataset.page || "home";
const H = document.documentElement;
/* ?clean ακολουθεί σε όλες τις σελίδες του demo */
try{ if(H.classList.contains("clean")) sessionStorage.setItem("zg-clean","1"); }catch(e){}
const CLEAN = (()=>{ try{ return sessionStorage.getItem("zg-clean")==="1"; }catch(e){ return false; } })();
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
  $("#notesToggle").onclick = () => { const on = H.classList.toggle("notes"); try{ localStorage.setItem("zg-notes", on?"on":"off"); }catch(e){} };
  fixLinks(); reveal();
}
function openDr(title, html, bind){ $("#drT").textContent = title; $("#drBody").innerHTML = html; $("#drawer").classList.add("on"); $("#scrim").classList.add("on"); bind && bind($("#drBody")); }
function closeDr(){ $("#drawer").classList.remove("on"); $("#scrim").classList.remove("on"); }
const store = { get(k,d){ try{ return JSON.parse(localStorage.getItem("zg-"+k)) ?? d; }catch(e){ return d; } }, set(k,v){ try{ localStorage.setItem("zg-"+k, JSON.stringify(v)); }catch(e){} } };
const phoneOk = v => v.replace(/\D/g,"").length >= 10;
const IG = "https://www.instagram.com/ziogboutique/";
const ST = [
  {k:"mit", sh:"Κέντρο", n:"Μητροπόλεως 97", a:"Κέντρο Θεσσαλονίκης", q:"Μητροπόλεως 97, Θεσσαλονίκη"},
  {k:"ven", sh:"Αμπελόκηποι", n:"Βενιζέλου 54", a:"Αμπελόκηποι", q:"Βενιζέλου 54, Αμπελόκηποι Θεσσαλονίκη"},
  {k:"evo", sh:"Εύοσμος", n:"Μ. Αλεξάνδρου 116", a:"& Τζαβέλλα 13, Εύοσμος", q:"Μεγάλου Αλεξάνδρου 116, Εύοσμος"}
];
// looks από τα posts F/W · κομμάτια περιγραφικά, τιμές ενδεικτικές
const L = [
  {id:"00",t:"Leopard & leather",it:"Ολόσωμη φόρμα λεοπάρ · καφέ δερμάτινο jacket",c:"set",p:89,s:["mit","ven","evo"],z:["S","M","L"]},
  {id:"01",t:"Lace slip, brown leather",it:"Σατέν φόρεμα με δαντέλα · oversized jacket",c:"dress",p:69,s:["mit","evo"],z:["S","M"]},
  {id:"02",t:"Emerald wrap",it:"Σατέν κρουαζέ φόρεμα σε σμαραγδί",c:"dress",p:59,s:["mit","ven"],z:["XS","S","M","L"]},
  {id:"03",t:"Grey tailoring",it:"Γκρι κοστούμι · παλτό faux fur λεοπάρ",c:"suit",p:119,s:["mit"],z:["S","M","L"]},
  {id:"04",t:"Knit & boots",it:"Πλεκτό φόρεμα με ζώνη · μπότες ως το γόνατο",c:"dress",p:55,s:["ven","evo"],z:["S","M","L"]},
  {id:"05",t:"Champagne sequins",it:"Φόρεμα με παγιέτες · μπεζ blazer",c:"dress",p:79,s:["mit","ven","evo"],z:["XS","S","M"]},
  {id:"06",t:"Burgundy suit",it:"Σακάκι και παντελόνι σε μπορντό",c:"suit",p:99,s:["mit","evo"],z:["S","M","L","XL"]},
  {id:"07",t:"Wild side",it:"Παντελόνι λεοπάρ · δερμάτινο jacket",c:"set",p:65,s:["ven"],z:["S","M","L"]},
  {id:"10",t:"Rainy Mitropoleos",it:"Slip φόρεμα · φαρδύ παντελόνι · καπέλο",c:"set",p:72,s:["mit"],z:["S","M"]},
  {id:"11",t:"Croco & black",it:"Φούστα κροκό · δερμάτινο jacket · καπιτονέ τσάντα",c:"set",p:84,s:["mit","ven","evo"],z:["XS","S","M","L"]},
  {id:"08",t:"Teddy coat",it:"Παλτό teddy σε κρεμ · bucket hat",c:"coat",p:95,s:["evo"],z:["S/M","L/XL"]}
];
const NAV = [["lookbook.html","Lookbook","look"],["demo.html#stores","Καταστήματα","st"],[IG,"Instagram","ig"]];
document.body.insertAdjacentHTML("afterbegin", `
<div class="top-note">Νέα F/W συλλογή · κράτηση κομματιού για δοκιμή σε όποιο από τα 3 καταστήματα</div>
<header class="hdr"><div class="wrap">
  <nav>${NAV.slice(0,2).map(([h,t,k])=>`<a href="${h}" class="${k===PAGE?"on":""}">${t}</a>`).join("")}</nav>
  <button class="burger" id="burger" aria-label="Μενού"><span></span><span></span></button>
  <a class="logo" href="demo.html">Zio<i>G</i></a>
  <div class="r"><a class="lk" href="${IG}" target="_blank" rel="noopener">Instagram</a><button class="bag" id="bagBtn" type="button">Κρατήσεις<b id="bagN">0</b></button></div>
</div></header>
<div class="mmenu" id="mmenu"><button class="x" id="mx" aria-label="Κλείσιμο">×</button><div class="wrap">
  <a class="l" href="demo.html">Αρχική</a>${NAV.map(([h,t])=>`<a class="l" href="${h}"${h.startsWith("http")?' target="_blank" rel="noopener"':""}>${t}</a>`).join("")}
  <p style="margin-top:24px;color:var(--mute)">${ST.map(s=>s.n+", "+s.a).join("<br>")}</p>
</div></div>`);
document.body.insertAdjacentHTML("beforeend", `
<footer class="foot"><div class="wrap"><div class="g">
  <div><div class="logo">Zio<i>G</i></div><p style="margin-top:12px;max-width:280px">A Greek brand with sophisticated Italian style.</p></div>
  ${ST.map(s=>`<div><h4>${s.sh}</h4><ul><li>${s.n}</li><li>${s.a}</li><li><a href="https://maps.google.com/?q=${encodeURIComponent(s.q)}" target="_blank" rel="noopener">Οδηγίες →</a></li></ul></div>`).join("")}
</div><div class="b"><span>© ${new Date().getFullYear()} ZioG Boutique · Θεσσαλονίκη</span><span><a href="${IG}" target="_blank" rel="noopener">@ziogboutique</a> · Demo από <a href="https://opensite.gr" target="_blank" rel="noopener">OpenSite</a></span></div></div></footer>
<div class="mbar"><a class="btn btn-o" href="demo.html#stores">Καταστήματα</a><a class="btn btn-d" href="lookbook.html">Lookbook</a></div>`);
chrome();
/* κρατήσεις για δοκιμή */
let R = store.get("res", []);
const stN = k => ST.find(s=>s.k===k).n;
function syncBag(){ store.set("res", R); $("#bagN").textContent = R.length; $$("[data-res]").forEach(b=>{ const on = R.some(r=>r.id===b.dataset.res); b.classList.toggle("on",on); b.textContent = on ? "Κρατήθηκε ✓" : "Κράτησέ το"; }); }
function pick(id){
  const l = L.find(x=>x.id===id); let size = null, st = l.s[0];
  openDr("Κράτηση για δοκιμή", `
    <div class="res-item" style="border:0"><img src="img/${l.id}.jpg" alt=""><div><b style="font-weight:500">${l.t}</b><br><small>${l.it}</small></div><b style="font-weight:500">${eur(l.p)}</b></div>
    <p class="kick" style="margin:14px 0 6px">Μέγεθος</p><div class="sizes" id="sz">${l.z.map(z=>`<button type="button" data-z="${z}">${z}</button>`).join("")}</div>
    <p class="kick" style="margin:14px 0 6px">Σε ποιο κατάστημα θα περάσεις;</p>
    <div class="filters" id="stp">${ST.map(s=>`<button type="button" class="chip ${s.k===st?"on":""}" data-st="${s.k}" ${l.s.includes(s.k)?"":"disabled style='opacity:.35;text-decoration:line-through'"}>${s.n}</button>`).join("")}</div>
    <p style="font-size:13.5px;color:var(--mute);margin:-6px 0 18px">Το κρατάμε στην άκρη 48 ώρες. Δεν πληρώνεις τίποτα από πριν.</p>
    <p class="err" id="e1"></p><button class="btn btn-d" style="width:100%" id="add" type="button">Πρόσθεσε στις κρατήσεις</button>`, b => {
      $$("[data-z]",b).forEach(x=>x.onclick=()=>{ size=x.dataset.z; $$("[data-z]",b).forEach(y=>y.classList.toggle("on",y===x)); });
      $$("[data-st]",b).forEach(x=>x.onclick=()=>{ if(x.disabled) return; st=x.dataset.st; $$("[data-st]",b).forEach(y=>y.classList.toggle("on",y===x)); });
      $("#add",b).onclick=()=>{ if(!size){ $("#e1").textContent="Διάλεξε μέγεθος."; return; } R = R.filter(r=>r.id!==id).concat({id,size,st}); syncBag(); toast("Κρατήθηκε για δοκιμή · "+stN(st)); showRes(); };
  });
}
function showRes(){
  if(!R.length){ openDr("Κρατήσεις", `<p style="text-align:center;color:var(--mute);padding:30px 0">Δεν έχεις κρατήσει κάτι ακόμα.<br><br><a class="btn btn-o" href="lookbook.html">Δες το lookbook</a></p>`); fixLinks(); return; }
  openDr("Κρατήσεις για δοκιμή", R.map(r=>{ const l=L.find(x=>x.id===r.id); return `<div class="res-item"><img src="img/${l.id}.jpg" alt=""><div><b style="font-weight:500">${l.t}</b><br><small>Μέγεθος ${r.size} · ${stN(r.st)}</small></div><button data-rm="${r.id}" aria-label="Αφαίρεση" style="font-size:20px">×</button></div>`; }).join("") + `
    <div style="margin-top:20px"><label class="field"><span>Ονοματεπώνυμο</span><input id="fn" autocomplete="name"></label><label class="field"><span>Κινητό</span><input id="fm" inputmode="tel" autocomplete="tel"></label><label class="field"><span>Πότε θα περάσεις;</span><select id="fd"><option>Σήμερα</option><option>Αύριο</option><option>Μέσα στις επόμενες 2 μέρες</option></select></label>
    <p class="err" id="e2"></p><button class="btn btn-d" style="width:100%" id="go" type="button">Επιβεβαίωση κράτησης</button></div>`, b => {
      $$("[data-rm]",b).forEach(x=>x.onclick=()=>{ R=R.filter(r=>r.id!==x.dataset.rm); syncBag(); showRes(); });
      $("#go",b).onclick=()=>{ const n=$("#fn").value.trim(), m=$("#fm").value; if(!n||!phoneOk(m)){ $("#e2").textContent="Συμπλήρωσε όνομα και κινητό."; return; }
        const by = [...new Set(R.map(r=>stN(r.st)))].join(" & ");
        b.innerHTML = `<div class="done"><h3>Σε περιμένουμε</h3><p>${R.length} ${R.length===1?"κομμάτι κρατήθηκε":"κομμάτια κρατήθηκαν"} στο κατάστημα ${by}, ${$("#fd").value.toLowerCase()}.</p><p style="color:var(--mute);font-size:13.5px;margin-top:10px">Θα λάβεις SMS επιβεβαίωσης στο ${m}. (demo)</p></div>`; R=[]; syncBag(); };
  });
}
$("#bagBtn").onclick = showRes;
function card(l, big){ return `<article class="look rv${big?" big":""}" data-c="${l.c}" data-s="${l.s.join(" ")}">
  <div class="ph-w zoom"><img src="img/${l.id}.jpg" alt="${l.t} · ZioG" loading="lazy"><span class="no">№ ${l.id}</span></div>
  <h3>${l.t}</h3><p class="it">${l.it}</p>
  <div class="avail">${ST.map(s=>`<span class="${l.s.includes(s.k)?"":"no-st"}" title="${l.s.includes(s.k)?"Διαθέσιμο":"Μη διαθέσιμο"}">${s.sh}</span>`).join("")}</div>
  <div class="pr"><b class="ph" data-note="Ενδεικτική τιμή">${eur(l.p)}</b><button type="button" data-res="${l.id}">Κράτησέ το</button></div></article>`; }
const box = $("#looks");
if(box){
  const lim = +box.dataset.limit || L.length;
  const draw = (c="all", s="all") => { const list = L.filter(l=>(c==="all"||l.c===c)&&(s==="all"||l.s.includes(s))).slice(0,lim);
    box.innerHTML = list.length ? list.map((l,i)=>card(l, box.dataset.big==="1"&&i===0)).join("") : `<p style="color:var(--mute)">Δεν υπάρχει look με αυτά τα φίλτρα αυτή τη στιγμή.</p>`; syncBag(); reveal(); };
  let fc="all", fs="all";
  $$("[data-fc]").forEach(b=>b.onclick=()=>{ fc=b.dataset.fc; $$("[data-fc]").forEach(x=>x.classList.toggle("on",x===b)); draw(fc,fs); });
  $$("[data-fs]").forEach(b=>b.onclick=()=>{ fs=b.dataset.fs; $$("[data-fs]").forEach(x=>x.classList.toggle("on",x===b)); draw(fc,fs); });
  draw();
}
document.addEventListener("click", e => { const b = e.target.closest("[data-res]"); if(!b) return; if(R.some(r=>r.id===b.dataset.res)) showRes(); else pick(b.dataset.res); });
const sbox = $("#storesBox");
if(sbox) sbox.innerHTML = ST.map((s,i)=>`<div class="store rv"><span class="n">0${i+1}</span><h3>${s.n}</h3><p>${s.a}<br><span class="ph" data-note="Ωράριο: να το επιβεβαιώσουμε μαζί τους">Δευ–Σάβ · ωράριο καταστημάτων</span></p><a class="u" href="https://maps.google.com/?q=${encodeURIComponent(s.q)}" target="_blank" rel="noopener">Οδηγίες</a></div>`).join("");
syncBag(); reveal();
})();
