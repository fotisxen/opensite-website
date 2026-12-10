/* fitness-anatomy · OpenSite demo */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const PAGE = document.body.dataset.page || "home";
const H = document.documentElement;
/* ?clean ακολουθεί σε όλες τις σελίδες του demo */
try{ if(H.classList.contains("clean")) sessionStorage.setItem("fa-clean","1"); }catch(e){}
const CLEAN = (()=>{ try{ return sessionStorage.getItem("fa-clean")==="1"; }catch(e){ return false; } })();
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
  $("#notesToggle").onclick = () => { const on = H.classList.toggle("notes"); try{ localStorage.setItem("fa-notes", on?"on":"off"); }catch(e){} };
  fixLinks(); reveal();
}
function openDr(title, html, bind){ $("#drT").textContent = title; $("#drBody").innerHTML = html; $("#drawer").classList.add("on"); $("#scrim").classList.add("on"); bind && bind($("#drBody")); }
function closeDr(){ $("#drawer").classList.remove("on"); $("#scrim").classList.remove("on"); }
const store = { get(k,d){ try{ return JSON.parse(localStorage.getItem("fa-"+k)) ?? d; }catch(e){ return d; } }, set(k,v){ try{ localStorage.setItem("fa-"+k, JSON.stringify(v)); }catch(e){} } };
const phoneOk = v => v.replace(/\D/g,"").length >= 10;
const IG = "https://www.instagram.com/fitness_anatomy_studio/", T1 = "+306942623729", T1V = "694 262 3729", T2 = "+306973180389", T2V = "697 318 0389";
const NAV = [["demo.html#svc","Προπόνηση","svc"],["demo.html#prices","Πακέτα","prices"],["demo.html#team","Coaches","team"],["book.html","Κράτηση","book"]];
document.body.insertAdjacentHTML("afterbegin", `
<header class="hdr"><div class="wrap">
  <button class="burger" id="burger" aria-label="Μενού"><span></span><span></span></button>
  <a class="logo" href="demo.html">Fitness <b>Anatomy</b></a>
  <nav>${NAV.map(([h,t,k])=>`<a href="${h}" class="${k===PAGE?"on":""}">${t}</a>`).join("")}</nav>
  <div class="r"><a class="btn" style="height:42px;padding:0 18px" href="book.html">Κλείσε μάθημα</a></div>
</div></header>
<div class="mmenu" id="mmenu"><button class="x" id="mx" aria-label="Κλείσιμο">×</button><div class="wrap">
  <a class="l" href="demo.html">Αρχική</a>${NAV.map(([h,t])=>`<a class="l" href="${h}">${t}</a>`).join("")}
  <p style="margin-top:22px;color:var(--mute)">Εύοσμος, Θεσσαλονίκη<br><a href="tel:${T1}">${T1V}</a> · <a href="tel:${T2}">${T2V}</a></p></div></div>`);
document.body.insertAdjacentHTML("beforeend", `
<footer class="foot"><div class="wrap"><div class="g">
  <div><a class="logo" href="demo.html">Fitness <b>Anatomy</b></a><p style="margin-top:12px;max-width:330px;color:var(--mute)">Personal studio & pilates στον Εύοσμο. Μικρές ομάδες, προσωπική προσοχή.</p></div>
  <div><h4>Studio</h4><ul><li class="ph" data-note="Ακριβής διεύθυνση: μπαίνει από εσάς">Εύοσμος, Θεσσαλονίκη</li><li><a href="tel:${T1}">${T1V}</a></li><li><a href="tel:${T2}">${T2V}</a></li></ul></div>
  <div><h4>Social</h4><ul><li><a href="${IG}" target="_blank" rel="noopener">Instagram</a></li><li><a href="book.html">Κράτηση μαθήματος</a></li></ul></div>
</div><div class="b"><span>© ${new Date().getFullYear()} Fitness Anatomy Studio</span><span>Demo από <a href="https://opensite.gr" target="_blank" rel="noopener">OpenSite</a></span></div></div></footer>
<div class="mbar"><a class="btn btn-o" href="tel:${T1}">Κλήση</a><a class="btn" href="book.html">Κράτηση</a></div>`);
chrome();
/* πακέτα: επιλογή → κράτηση */
$$(".pk[data-pk]").forEach(b => b.onclick = () => { store.set("pkg", {n:+b.dataset.pk, left:+b.dataset.pk, name:b.dataset.name}); store.set("mine", []); store.set("log", []); toast("Πακέτο " + b.dataset.name + " · πάμε για κράτηση"); setTimeout(()=>location.href = "book.html" + (CLEAN ? "?clean" : ""), 700); });
/* κρατήσεις reformer */
const BK = $("#book");
if(BK){
  const CAP = 6, H = 3; // reformers ανά μάθημα, ώρες ακύρωσης
  const TIMES = [["08:00","Reformer"],["09:00","Reformer"],["10:00","Personal"],["17:00","Reformer"],["18:00","Reformer"],["19:00","Reformer"],["20:00","Personal"],["21:00","Reformer"]];
  let pkg = store.get("pkg", {n:12,left:9,name:"12 μαθήματα"}), mine = store.get("mine", null), log = store.get("log", []);
  const day0 = new Date(); day0.setHours(0,0,0,0);
  const iso = d => d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
  const at = (dk,t) => new Date(dk+"T"+t+":00");
  if(mine===null){ // demo: μία κράτηση σε λίγες ώρες ώστε να φαίνεται ο κανόνας των 3 ωρών
    const n = new Date(), nx = TIMES.find(([t])=>at(iso(n),t) - n > 3600e3 && at(iso(n),t) - n < H*3600e3);
    mine = nx ? [iso(n)+"_"+nx[0]] : []; const d2 = new Date(day0); d2.setDate(d2.getDate()+2); mine.push(iso(d2)+"_18:00"); pkg.left = pkg.n - 1 - mine.length; }
  let sel = iso(new Date(day0));
  const taken = (k) => { let h = 0; for(const c of k) h = (h*31 + c.charCodeAt(0)) % 997; return h % (CAP+1); };
  const save = () => { store.set("pkg",pkg); store.set("mine",mine); store.set("log",log); };
  const drawAcct = () => { $("#ring").style.setProperty("--p", (pkg.left/pkg.n*100)+"%"); $("#left").textContent = pkg.left; $("#pkN").textContent = pkg.name;
    $("#mineL").innerHTML = mine.length ? mine.slice().sort().map(k => { const [d,t] = k.split("_"); return `<div class="mi"><span>${new Date(d+"T12:00").toLocaleDateString("el-GR",{weekday:"short",day:"numeric",month:"short"})}</span><b>${t}</b></div>`; }).join("") : `<p class="small">Καμία κράτηση ακόμα.</p>`;
    $("#log").innerHTML = log.slice(-4).reverse().map(l=>`<div>${l}</div>`).join(""); };
  const drawDays = () => { const out = []; for(let i=0;i<14;i++){ const d = new Date(day0); d.setDate(d.getDate()+i); if(d.getDay()===0) continue; const k = iso(d);
      out.push(`<button type="button" data-d="${k}" class="${k===sel?"on":""} ${mine.some(m=>m.startsWith(k))?"has":""}"><small>${i===0?"Σήμερα":d.toLocaleDateString("el-GR",{weekday:"short"})}</small><b>${d.getDate()}</b></button>`); }
    $("#days").innerHTML = out.join(""); };
  const drawSlots = () => { const now = new Date(), sat = new Date(sel+"T12:00").getDay()===6;
    $("#slots").innerHTML = TIMES.filter(([t])=>!sat || +t.slice(0,2) < 14).map(([t,type]) => { const k = sel+"_"+t, m = mine.includes(k), st = at(sel,t), past = st < now, near = st - now < H*3600e3;
      const cap = type==="Personal" ? 1 : CAP, tk = m ? Math.min(cap-1, taken(k)) : (type==="Personal" ? taken(k)%2 : taken(k)), tot = tk + (m?1:0), free = cap - tot;
      const bar = type==="Personal" ? "" : `<div class="rf">${Array.from({length:cap},(_,i)=>`<i class="${i<tk?"t":i<tot?"me":""}"></i>`).join("")}</div>`;
      let act;
      if(past) act = `<span class="lock">Ολοκληρώθηκε</span>`;
      else if(m && near) act = `<span class="lock">Ακύρωση μόνο έως 3 ώρες πριν. Για αλλαγή, τηλέφωνο στο studio.</span>`;
      else if(m) act = `<button class="btn btn-o" type="button" data-x="${k}">Ακύρωση</button>`;
      else if(free<=0) act = `<span class="lock">Πλήρες</span>`;
      else if(pkg.left<=0) act = `<span class="lock">Το πακέτο τελείωσε</span>`;
      else act = `<button class="btn" type="button" data-b="${k}">Κράτηση</button>`;
      return `<div class="slot ${m?"mine":""} ${past?"past":""}"><time>${t}</time><div><b>${type==="Personal"?"Personal training":"Reformer pilates"}</b><div class="small">${type==="Personal"?(free>0?"1:1 με coach":"Κλεισμένο"):free+" από "+cap+" reformer ελεύθερα"}</div>${bar}</div><div>${act}</div></div>`; }).join(""); };
  const all = () => { drawAcct(); drawDays(); drawSlots(); };
  BK.addEventListener("click", e => { const d = e.target.closest("[data-d]"), b = e.target.closest("[data-b]"), x = e.target.closest("[data-x]");
    if(d){ sel = d.dataset.d; drawDays(); drawSlots(); }
    if(b){ mine.push(b.dataset.b); pkg.left--; const [dd,t] = b.dataset.b.split("_"); log.push(`Κράτηση ${new Date(dd+"T12:00").toLocaleDateString("el-GR",{day:"numeric",month:"short"})} ${t} · έμειναν ${pkg.left}`); save(); all(); toast("Κλείστηκε · θα λάβεις υπενθύμιση"); }
    if(x){ const k = x.dataset.x, [dd,t] = k.split("_"); if(at(dd,t) - new Date() < H*3600e3){ toast("Δεν γίνεται ακύρωση λιγότερο από 3 ώρες πριν"); return; }
      mine = mine.filter(y=>y!==k); pkg.left++; log.push(`Ακύρωση ${new Date(dd+"T12:00").toLocaleDateString("el-GR",{day:"numeric",month:"short"})} ${t} · το μάθημα επιστράφηκε`); save(); all(); toast("Ακυρώθηκε · το μάθημα επιστράφηκε στο πακέτο"); } });
  $("#reset").onclick = () => { localStorage.removeItem("fa-pkg"); localStorage.removeItem("fa-mine"); localStorage.removeItem("fa-log"); location.reload(); };
  all();
}
})();
