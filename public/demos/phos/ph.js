/* Phos Bar Restaurant · OpenSite demo */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const H = document.documentElement, PAGE = document.body.dataset.page || "home";
try{ if(H.classList.contains("clean")) sessionStorage.setItem("ph-clean","1"); }catch(e){}
const CLEAN = (()=>{ try{ return sessionStorage.getItem("ph-clean")==="1"; }catch(e){ return false; } })();
if(CLEAN){ H.classList.add("clean"); H.classList.remove("notes"); }
const TEL = "+306987168451", TELT = "698 71 68 451", IG = "https://www.instagram.com/phos_athens/";
const ADDR = "Πανόρμου 113, Αμπελόκηποι, Αθήνα";
const toast = t => { const el = $("#toast"); el.textContent = t; el.classList.add("on"); clearTimeout(el._t); el._t = setTimeout(()=>el.classList.remove("on"), 2800); };
const pad = n => String(n).padStart(2,"0");
const DOW = ["Κυρ","Δευ","Τρι","Τετ","Πεμ","Παρ","Σαβ"];
const MON = ["Ιανουαρίου","Φεβρουαρίου","Μαρτίου","Απριλίου","Μαΐου","Ιουνίου","Ιουλίου","Αυγούστου","Σεπτεμβρίου","Οκτωβρίου","Νοεμβρίου","Δεκεμβρίου"];

/* ---------- header / footer ---------- */
const logo = `<span class="logo">ph<span class="ring"></span>s<small>Find your light</small></span>`;
const links = [["demo.html","Αρχική","home"],["menu.html","Μενού","menu"],["kratisi.html","Κράτηση","book"],["demo.html#events","Events","ev"]];
document.body.insertAdjacentHTML("afterbegin", `
<header class="top" id="top"><div class="wrap">
  <a href="demo.html" aria-label="Phos, αρχική">${logo}</a>
  <nav class="nav">${links.map(l=>`<a href="${l[0]}" class="${l[2]===PAGE?"on":""}">${l[1]}</a>`).join("")}</nav>
  <a class="btn" href="kratisi.html">Κράτηση</a>
  <button class="burger" aria-label="Μενού"><i></i><i></i><i></i></button>
</div></header>
<nav class="mnav">${links.map(l=>`<a href="${l[0]}">${l[1]}</a>`).join("")}<a href="tel:${TEL}">${TELT}</a></nav>`);
document.body.insertAdjacentHTML("beforeend", `
<footer class="foot"><div class="wrap">
  <div><div class="big">ph<span class="ring" style="color:var(--amber)"></span>s</div><p style="margin-top:18px;max-width:340px">Rooftop bar restaurant στους Αμπελόκηπους. Κοκτέιλ, κουζίνα για μοίρασμα και η καλύτερη golden hour της Αθήνας.</p></div>
  <div><h4>Βρείτε μας</h4><ul><li>${ADDR}</li><li>Μετρό Πανόρμου (γραμμή 3)</li></ul></div>
  <div><h4>Κρατήσεις</h4><ul><li><a href="tel:${TEL}">${TELT}</a></li><li><a href="kratisi.html">Online κράτηση</a></li><li><a href="${IG}" target="_blank" rel="noopener">Instagram DM</a></li></ul></div>
  <div><h4>Ώρες</h4><ul class="ph" data-note="Ωράριο ενδεικτικό: θέλει επιβεβαίωση"><li>Καθημερινά</li><li>13:00 – 02:00</li></ul></div>
  <div class="legal"><span>© ${new Date().getFullYear()} Phos Bar Restaurant · Πολιτική απορρήτου · Cookies</span><span>Demo από <a href="https://opensite.gr" style="border-bottom:1px solid">OpenSite</a></span></div>
</div></footer>
<div class="mbar"><a href="tel:${TEL}">Τηλέφωνο</a><a href="kratisi.html">Κράτηση</a></div>
<div id="toast" role="status"></div>
${CLEAN?"":`<button class="notes-toggle" type="button">Σημειώσεις demo: ON</button>`}`);
const top = $("#top"), onScroll = () => top.classList.toggle("solid", scrollY > 40 || PAGE !== "home");
addEventListener("scroll", onScroll, {passive:true}); onScroll();
$(".burger").onclick = () => $(".mnav").classList.toggle("on");
$(".notes-toggle")?.addEventListener("click", e => { const on = H.classList.toggle("notes"); e.target.textContent = "Σημειώσεις demo: " + (on?"ON":"OFF"); });
if(CLEAN) $$("a[href$='.html'],a[href*='.html#']").forEach(a=>{ const h=a.getAttribute("href"); if(/^https?:/.test(h)) return; const [p,hash]=h.split("#"); a.setAttribute("href", p+"?clean"+(hash?"#"+hash:"")); });
const io = new IntersectionObserver(e => e.forEach(x => { if(x.isIntersecting){ x.target.classList.add("in"); io.unobserve(x.target);} }), {threshold:.08});
$$(".rv").forEach(e => io.observe(e));

/* ---------- sunset for Athens (NOAA approximation) ---------- */
function sunset(d){
  const lat = 37.99 * Math.PI/180, lon = 23.76;
  const start = Date.UTC(d.getFullYear(),0,0), N = Math.floor((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate()) - start)/864e5);
  const g = 2*Math.PI/365*(N-1);
  const eq = 229.18*(0.000075+0.001868*Math.cos(g)-0.032077*Math.sin(g)-0.014615*Math.cos(2*g)-0.040849*Math.sin(2*g));
  const dec = 0.006918-0.399912*Math.cos(g)+0.070257*Math.sin(g)-0.006758*Math.cos(2*g)+0.000907*Math.sin(2*g)-0.002697*Math.cos(3*g)+0.00148*Math.sin(3*g);
  const ha = Math.acos(Math.cos(90.833*Math.PI/180)/(Math.cos(lat)*Math.cos(dec)) - Math.tan(lat)*Math.tan(dec)) * 180/Math.PI;
  const min = 720 - 4*(lon - ha) - eq;
  return new Date(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate()) + min*60000);
}
const athens = dt => dt.toLocaleTimeString("el-GR",{hour:"2-digit",minute:"2-digit",hour12:false,timeZone:"Europe/Athens"});
const athMin = dt => { const [h,m] = athens(dt).split(":").map(Number); return h*60+m; };
window.PHOS = { sunset, athens, athMin };

/* golden hour strip */
const gh = $("#gh");
if(gh){
  const now = new Date(), ss = sunset(now), ssMin = athMin(ss), nowMin = athMin(now);
  const goldStart = ssMin - 50, tableAt = Math.floor((ssMin - 40)/15)*15;
  $("#ghTime").textContent = athens(ss);
  $("#ghTable").textContent = `${pad(Math.floor(tableAt/60))}:${pad(tableAt%60)}`;
  const from = goldStart - 120, to = ssMin + 60, pos = Math.min(100, Math.max(0, (nowMin - from)/(to - from)*100));
  const bar = $("#ghBar");
  const mark = (m, t) => `<span style="left:${(m-from)/(to-from)*100}%">${t}</span>`;
  bar.innerHTML = `<i style="left:calc(${pos}% - 6px)"></i>${mark(goldStart,"golden hour")}${mark(ssMin,"δύση")}`;
  let msg;
  if(nowMin < goldStart) { const left = goldStart - nowMin; msg = `Η golden hour ξεκινά σε ${left>=60?Math.floor(left/60)+" ώρ. ":""}${left%60} λεπτά.`; }
  else if(nowMin <= ssMin) msg = "Τώρα. Το φως πέφτει στον Λυκαβηττό αυτή τη στιγμή.";
  else msg = "Ο ήλιος έδυσε. Η πόλη ανάβει, το bar μένει ανοιχτό ως αργά.";
  $("#ghMsg").textContent = msg;
}

/* spirits board */
$$(".board li").forEach(li => li.onclick = () => { const on = li.classList.contains("on"); $$(".board li").forEach(x=>x.classList.remove("on")); if(!on) li.classList.add("on"); });

/* christmas countdown */
const cd = $("#cd");
if(cd){
  const target = new Date("2026-12-24T21:00:00+02:00");
  const tick = () => { let s = Math.max(0, Math.floor((target - new Date())/1000)); if(!s){ cd.innerHTML = "Απόψε!"; return; }
    const d = Math.floor(s/86400); s%=86400; const h = Math.floor(s/3600); s%=3600; const m = Math.floor(s/60);
    cd.innerHTML = `<b>${d}</b> μέρες &nbsp; <b>${pad(h)}</b> ώρες &nbsp; <b>${pad(m)}</b> λεπτά για την Παραμονή`; };
  tick(); setInterval(tick, 30000);
}

/* ---------- menu page ---------- */
if(PAGE === "menu"){
  const tabs = $$(".mtabs a"), secs = $$(".msec");
  const spy = new IntersectionObserver(e => e.forEach(x => { if(x.isIntersecting){ tabs.forEach(t => t.classList.toggle("on", t.getAttribute("href") === "#"+x.target.id)); } }), {rootMargin:"-45% 0px -50% 0px"});
  secs.forEach(s => spy.observe(s));
  $$(".chips").forEach(box => box.addEventListener("click", e => {
    const c = e.target.closest(".chip"); if(!c) return;
    $$(".chip", box).forEach(x => x.classList.toggle("on", x === c));
    const f = c.dataset.f, list = box.nextElementSibling;
    $$(".mi", list).forEach(mi => mi.style.display = (f === "all" || (mi.dataset.k||"").includes(f)) ? "" : "none");
  }));
}

/* ---------- booking page ---------- */
if(PAGE === "book"){
  const S = { day:null, slot:null, ppl:2, zone:"edge" };
  const ZN = { edge:"Πρώτη σειρά, θέα Λυκαβηττό", bar:"Στο bar", lounge:"Lounge (καναπέδες)" };
  const hash = s => [...s].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0, 7);
  const daysEl = $("#days"), slotsEl = $("#slots");
  const today = new Date(); today.setHours(0,0,0,0);
  const days = [...Array(14)].map((_,i)=>{ const d = new Date(today); d.setDate(d.getDate()+i); return d; });
  const special = d => (d.getMonth()===11 && (d.getDate()===24||d.getDate()===25)) ? "Christmas · DJ" : (d.getMonth()===11 && d.getDate()===31) ? "Παραμονή" : (d.getDay()===5||d.getDay()===6) ? "DJ set" : "";
  daysEl.innerHTML = days.map((d,i)=>`<button type="button" class="day" data-i="${i}"><small>${i===0?"Σήμερα":DOW[d.getDay()]}</small><b>${d.getDate()}</b><em>${special(d)}</em></button>`).join("");
  function drawSlots(){
    const d = days[S.day], ss = athMin(sunset(d)), list = [];
    for(let m = 13*60; m <= 24*60+30; m += 30) list.push(m);
    const nowMin = new Date().getHours()*60 + new Date().getMinutes();
    slotsEl.innerHTML = list.map(m => {
      const t = `${pad(Math.floor(m/60)%24)}:${pad(m%60)}`;
      const past = S.day === 0 && m <= nowMin + 30;
      const full = hash(d.toDateString()+t+S.zone) % 6 === 0;
      const gold = m >= ss - 75 && m <= ss;
      return `<button type="button" class="slot${gold?" gold":""}${S.slot===t?" on":""}" data-t="${t}" ${past||full?"disabled":""}>${t}</button>`;
    }).join("");
    $("#ssNote").textContent = `Δύση ηλίου ${d.getDate()} ${MON[d.getMonth()]}: ${athens(sunset(d))}`;
  }
  daysEl.onclick = e => { const b = e.target.closest(".day"); if(!b) return; S.day = +b.dataset.i; S.slot = null; $$(".day").forEach(x=>x.classList.toggle("on", x===b)); drawSlots(); sum(); };
  slotsEl.onclick = e => { const b = e.target.closest(".slot"); if(!b || b.disabled) return; S.slot = b.dataset.t; $$(".slot").forEach(x=>x.classList.toggle("on", x===b)); sum(); };
  $("#minus").onclick = () => { S.ppl = Math.max(1, S.ppl-1); sum(); };
  $("#plus").onclick = () => { S.ppl = Math.min(20, S.ppl+1); sum(); };
  $$(".zone").forEach(z => z.onclick = () => { S.zone = z.dataset.z; $$(".zone").forEach(x=>x.classList.toggle("on", x===z)); if(S.day!==null) drawSlots(); sum(); });
  function sum(){
    $("#ppl").textContent = S.ppl;
    $("#big").style.display = S.ppl > 8 ? "block" : "none";
    const d = S.day!==null ? days[S.day] : null;
    $("#sDay").textContent = d ? `${DOW[d.getDay()]} ${d.getDate()} ${MON[d.getMonth()]}` : "—";
    $("#sTime").textContent = S.slot || "—";
    $("#sPpl").textContent = S.ppl + (S.ppl===1?" άτομο":" άτομα");
    $("#sZone").textContent = ZN[S.zone];
    $("#sImg").src = $(`.zone[data-z="${S.zone}"] img`).src;
    const ev = d ? special(d) : ""; $("#sEv").textContent = ev || "—";
  }
  const qd = new URLSearchParams(location.search).get("d");
  const first = qd ? days.findIndex(d => `${d.getMonth()+1}-${d.getDate()}` === qd) : 0;
  $$(".day")[first >= 0 ? first : 0].click();
  $("#bookForm").onsubmit = e => {
    e.preventDefault();
    const name = $("#nm").value.trim(), ph = $("#tel").value.replace(/\D/g,"");
    let err = "";
    if(!S.slot) err = "Διάλεξε ώρα.";
    else if(name.length < 3) err = "Γράψε το ονοματεπώνυμό σου.";
    else if(ph.length < 10) err = "Το κινητό θέλει 10 ψηφία.";
    $("#err").textContent = err; if(err) return;
    const code = "PH-" + (hash(name+S.slot+Date.now()) % 9000 + 1000);
    try{ const all = JSON.parse(localStorage.getItem("ph-bk")||"[]"); all.push({code,name,day:$("#sDay").textContent,time:S.slot,ppl:S.ppl,zone:S.zone}); localStorage.setItem("ph-bk", JSON.stringify(all)); }catch(x){}
    $("#mCode").textContent = code;
    $("#mTxt").textContent = `${$("#sDay").textContent}, ${S.slot} · ${S.ppl} άτομα · ${ZN[S.zone]}. Θα λάβεις SMS επιβεβαίωσης στο ${$("#tel").value}.`;
    $("#done").classList.add("on");
  };
  $("#done").onclick = e => { if(e.target.id==="done" || e.target.closest("[data-close]")) $("#done").classList.remove("on"); };
  $("#evForm").onsubmit = e => { e.preventDefault(); if($("#evTel").value.replace(/\D/g,"").length<10){ toast("Συμπλήρωσε ένα κινητό για να σε καλέσουμε."); return; } e.target.reset(); toast("Το αίτημα στάλθηκε. Θα σε καλέσουμε μέσα στη μέρα."); };
}
})();
