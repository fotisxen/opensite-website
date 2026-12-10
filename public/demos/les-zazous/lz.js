/* les-zazous · OpenSite demo */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const PAGE = document.body.dataset.page || "home";
const H = document.documentElement;
/* ?clean ακολουθεί σε όλες τις σελίδες του demo */
try{ if(H.classList.contains("clean")) sessionStorage.setItem("lz-clean","1"); }catch(e){}
const CLEAN = (()=>{ try{ return sessionStorage.getItem("lz-clean")==="1"; }catch(e){ return false; } })();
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
  $("#notesToggle").onclick = () => { const on = H.classList.toggle("notes"); try{ localStorage.setItem("lz-notes", on?"on":"off"); }catch(e){} };
  fixLinks(); reveal();
}
function openDr(title, html, bind){ $("#drT").textContent = title; $("#drBody").innerHTML = html; $("#drawer").classList.add("on"); $("#scrim").classList.add("on"); bind && bind($("#drBody")); }
function closeDr(){ $("#drawer").classList.remove("on"); $("#scrim").classList.remove("on"); }
const store = { get(k,d){ try{ return JSON.parse(localStorage.getItem("lz-"+k)) ?? d; }catch(e){ return d; } }, set(k,v){ try{ localStorage.setItem("lz-"+k, JSON.stringify(v)); }catch(e){} } };
const phoneOk = v => v.replace(/\D/g,"").length >= 10;
const IG = "https://www.instagram.com/les.zazous/", TEL = "+302310420600", TELV = "2310 420 600", ADDR = "Θεμιστοκλή Σοφούλη 108, Καλαμαριά";
const NAV = [["demo.html#day","Η μέρα μας","day"],["demo.html#events","Εκδηλώσεις","ev"],["reserve.html#nye","Ρεβεγιόν 31/12","nye"],["demo.html#visit","Επικοινωνία","v"]];
document.body.insertAdjacentHTML("afterbegin", `
<header class="hdr" id="hdr"><div class="wrap">
  <button class="burger" id="burger" aria-label="Μενού"><span></span><span></span></button>
  <a class="logo" href="demo.html">Les Zazous</a>
  <nav>${NAV.map(([h,t,k])=>`<a href="${h}">${t}</a>`).join("")}</nav>
  <div class="r"><a class="btn ${PAGE==="home"?"btn-w":"btn-s"}" id="hBtn" href="reserve.html" style="height:42px;padding:0 18px">Κράτηση</a></div>
</div></header>
<div class="mmenu" id="mmenu"><button class="x" id="mx" aria-label="Κλείσιμο">×</button><div class="wrap">
  <a class="l" href="demo.html">Αρχική</a>${NAV.map(([h,t])=>`<a class="l" href="${h}">${t}</a>`).join("")}<a class="l" href="reserve.html">Κράτηση τραπεζιού</a>
  <p style="margin-top:22px;color:var(--mute)">${ADDR}</p></div></div>`);
document.body.insertAdjacentHTML("beforeend", `
<footer class="foot"><div class="wrap"><div class="g">
  <div><a class="logo" href="demo.html">Les Zazous</a><p style="margin-top:14px;max-width:340px">All day seafront bar restaurant στη Θεσσαλονίκη. Elegant atmosphere, perfect view, fine drinking, fine dining.</p></div>
  <div><h4>Βρείτε μας</h4><ul><li>${ADDR}</li><li class="ph" data-note="Τηλέφωνο από κατάλογο, να το επιβεβαιώσουμε"><a href="tel:${TEL}">${TELV}</a></li><li class="ph" data-note="Ωράριο: να το επιβεβαιώσουμε">Καθημερινά, από το πρωί</li></ul></div>
  <div><h4>Περισσότερα</h4><ul><li><a href="reserve.html">Κράτηση τραπεζιού</a></li><li><a href="reserve.html#events">Ιδιωτικές & εταιρικές εκδηλώσεις</a></li><li><a href="${IG}" target="_blank" rel="noopener">Instagram @les.zazous</a></li></ul></div>
</div><div class="b"><span>© ${new Date().getFullYear()} Les Zazous · Καλαμαριά</span><span>Demo από <a href="https://opensite.gr" target="_blank" rel="noopener">OpenSite</a></span></div></div></footer>
<div class="mbar"><a class="btn btn-o" href="tel:${TEL}">Κλήση</a><a class="btn btn-s" href="reserve.html">Κράτηση</a></div>`);
chrome();
if(PAGE==="home"){ const h=$("#hdr"), b=$("#hBtn"); const on=()=>{ const s=scrollY>innerHeight*.7; h.classList.toggle("solid",s); b.classList.toggle("btn-w",!s); b.classList.toggle("btn-s",s); }; addEventListener("scroll",on,{passive:true}); on(); }
/* κρατήσεις */
const R = $("#resv");
if(R){
  const ZONES = [{k:"win",t:"Στο τζάμι",d:"Με θέα στη θάλασσα",img:"04",cap:2},{k:"fire",t:"Δίπλα στη φωτιά",d:"Lounge με καναπέδες",img:"03",cap:4},{k:"hall",t:"Σάλα",d:"Τραπεζαρία",img:"02",cap:6},{k:"bar",t:"Στο bar",d:"Για 2, cocktails",img:"07",cap:3}];
  let zone="win", time=null, mode="table";
  const T = ["09:30","11:00","12:30","14:00","19:30","20:00","20:30","21:00","21:30","22:00"];
  const full = (d,t) => { const h=(d.split("-").reduce((a,x)=>a+ +x,0)+t.length+ +t.slice(0,2))%7; return h===0; };
  const dEl=$("#rd"), pEl=$("#rp");
  const today=new Date(); dEl.min=today.toISOString().slice(0,10); dEl.value=new Date(today.getTime()+864e5).toISOString().slice(0,10);
  const drawZ = () => { const p=+pEl.value; $("#zones").innerHTML = ZONES.map(z=>{ const no = p>z.cap*2; if(no&&zone===z.k) zone="hall"; return `<button type="button" class="zone ${zone===z.k?"on":""} ${no?"full":""}" data-zone="${z.k}"><img src="img/${z.img}.jpg" alt=""><span><b>${z.t}</b>${no?"Όχι για "+p+" άτομα":z.d}</span></button>`; }).join(""); };
  const drawT = () => { $("#times").innerHTML = T.map(t=>`<button type="button" data-t="${t}" class="${t===time?"on":""}" ${full(dEl.value,t)?"disabled":""}>${t}</button>`).join(""); };
  const sum = () => { const z=ZONES.find(x=>x.k===zone); $("#sum").innerHTML = `<div><span>Ημέρα</span><b>${new Date(dEl.value+"T12:00").toLocaleDateString("el-GR",{weekday:"short",day:"numeric",month:"long"})}</b></div><div><span>Ώρα</span><b>${time||"—"}</b></div><div><span>Άτομα</span><b>${pEl.value}</b></div><div><span>Θέση</span><b>${z.t}</b></div>`; $("#sideImg").src = "img/"+z.img+".jpg"; };
  R.addEventListener("click", e => { const z=e.target.closest("[data-zone]"), t=e.target.closest("[data-t]"); if(z){ zone=z.dataset.zone; drawZ(); sum(); } if(t){ time=t.dataset.t; drawT(); sum(); } });
  dEl.onchange = () => { time=null; drawT(); sum(); }; pEl.onchange = () => { drawZ(); sum(); };
  $("#rgo").onclick = () => { if(!time){ $("#re").textContent="Διάλεξε ώρα."; return; } if(!$("#rn").value.trim()||!phoneOk($("#rm").value)){ $("#re").textContent="Όνομα και κινητό για την επιβεβαίωση."; return; }
    const z=ZONES.find(x=>x.k===zone); $("#tblForm").innerHTML = `<div class="done"><h3>Σας περιμένουμε</h3><p>${pEl.value} άτομα, ${new Date(dEl.value+"T12:00").toLocaleDateString("el-GR",{weekday:"long",day:"numeric",month:"long"})} στις ${time}, ${z.t.toLowerCase()}.</p><p class="small" style="margin-top:10px">Θα λάβετε SMS επιβεβαίωσης και υπενθύμιση το πρωί της ημέρας. (demo)</p></div>`; };
  drawZ(); drawT(); sum();
  /* ρεβεγιόν */
  const np=$("#np"); const upN=()=>{ const n=+np.value; $("#nTot").textContent=eur(n*140); $("#nDep").textContent=eur(n*70); }; np.oninput=upN; upN();
  $("#ngo").onclick=()=>{ if(!$("#nn").value.trim()||!phoneOk($("#nm").value)){ $("#ne").textContent="Όνομα και κινητό."; return; }
    $("#nyeForm").innerHTML=`<div class="done"><h3>Καλή χρονιά!</h3><p>Κρατήσαμε ${np.value} θέσεις για τις 31/12. Σας στείλαμε link για την προκαταβολή των ${$("#nDep").textContent}.</p><p class="small" style="margin-top:10px">(demo, χωρίς χρέωση)</p></div>`; };
  /* εκδηλώσεις */
  $("#ego").onclick=()=>{ if(!$("#en").value.trim()||!phoneOk($("#em").value)){ $("#ee").textContent="Όνομα και τηλέφωνο."; return; }
    $("#evForm").innerHTML=`<div class="done"><h3>Ευχαριστούμε</h3><p>Λάβαμε το αίτημα για ${$("#et").value.toLowerCase()}, περίπου ${$("#ep").value} άτομα. Θα σας στείλουμε πρόταση με μενού και χώρο μέσα σε 24 ώρες.</p></div>`; };
  const tabs = $$("[data-tab]"), show = k => { tabs.forEach(t=>t.classList.toggle("on",t.dataset.tab===k)); $$("[data-pane]").forEach(p=>p.hidden = p.dataset.pane!==k); };
  tabs.forEach(t=>t.onclick=()=>{ show(t.dataset.tab); history.replaceState(null,"","#"+t.dataset.tab); });
  const hsh = location.hash.slice(1); show(["nye","events"].includes(hsh)?hsh:"table");
  addEventListener("hashchange",()=>{ const h=location.hash.slice(1); if(["nye","events","table"].includes(h)) show(h); });
}
})();
