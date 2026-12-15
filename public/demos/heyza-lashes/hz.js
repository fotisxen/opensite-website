/* Heyza Lashes · OpenSite demo */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const H = document.documentElement, PAGE = document.body.dataset.page || "home";
try{ if(H.classList.contains("clean")) sessionStorage.setItem("hz-clean","1"); }catch(e){}
const CLEAN = (()=>{ try{ return sessionStorage.getItem("hz-clean")==="1"; }catch(e){ return false; } })();
if(CLEAN){ H.classList.add("clean"); H.classList.remove("notes"); }
const IG = "https://www.instagram.com/heyza_lashes/";
const toast = t => { const el = $("#toast"); el.textContent = t; el.classList.add("on"); clearTimeout(el._t); el._t = setTimeout(()=>el.classList.remove("on"), 2800); };
const eur = n => n.toLocaleString("el-GR",{minimumFractionDigits:0,maximumFractionDigits:2}) + " €";
const pad = n => String(n).padStart(2,"0");
const MON = ["Ιανουάριος","Φεβρουάριος","Μάρτιος","Απρίλιος","Μάιος","Ιούνιος","Ιούλιος","Αύγουστος","Σεπτέμβριος","Οκτώβριος","Νοέμβριος","Δεκέμβριος"];
const MONG = ["Ιανουαρίου","Φεβρουαρίου","Μαρτίου","Απριλίου","Μαΐου","Ιουνίου","Ιουλίου","Αυγούστου","Σεπτεμβρίου","Οκτωβρίου","Νοεμβρίου","Δεκεμβρίου"];
const DOW = ["Κυριακή","Δευτέρα","Τρίτη","Τετάρτη","Πέμπτη","Παρασκευή","Σάββατο"];

/* ---------- chrome ---------- */
const cart = (() => { try{ return JSON.parse(localStorage.getItem("hz-cart")||"[]"); }catch(e){ return []; } })();
const saveCart = () => { try{ localStorage.setItem("hz-cart", JSON.stringify(cart)); }catch(e){} $$(".cartb b").forEach(b => b.textContent = cart.reduce((a,c)=>a+c.q,0)); };
const links = [["demo.html","Αρχική","home"],["demo.html#looks","Looks","looks"],["kratisi.html","Ραντεβού","book"],["academy.html","Σεμινάρια & Le Mat","academy"]];
document.body.insertAdjacentHTML("afterbegin", `
<div class="ann">Νέος χώρος στο <b>Λιμάνι</b> Θεσσαλονίκης · Τα ραντεβού του μήνα κλείνουν γρήγορα, <a href="kratisi.html" style="border-bottom:1px solid">δες διαθεσιμότητα</a></div>
<header class="top"><div class="wrap">
  <a href="demo.html" class="logo">heyza<i>.</i><small>lashes · skg</small></a>
  <nav class="nav">${links.map(l=>`<a href="${l[0]}" class="${l[2]===PAGE?"on":""}">${l[1]}</a>`).join("")}</nav>
  <button class="cartb d" type="button">Καλάθι<b>0</b></button>
  <a class="btn sm" href="kratisi.html">Κλείσε ραντεβού</a>
  <button class="burger" aria-label="Μενού"><i></i><i></i><i></i></button>
</div></header>
<nav class="mnav">${links.map(l=>`<a href="${l[0]}">${l[1]}</a>`).join("")}<a href="#" class="cartb">Καλάθι <b>0</b></a></nav>`);
document.body.insertAdjacentHTML("beforeend", `
<footer class="foot"><div class="wrap">
  <div><div class="logo">heyza<i>.</i></div><p style="margin-top:14px;max-width:340px;color:#a9a39a">Βλεφαρίδες, φρύδια και PMU στη Θεσσαλονίκη. Εκπαίδευση για lash artists και τα επαγγελματικά προϊόντα Le Mat.</p></div>
  <div><h4>Χώρος</h4><ul><li class="ph" data-note="Ακριβής διεύθυνση: θα μπει η δική σας">Περιοχή Λιμάνι</li><li>Θεσσαλονίκη</li><li>Μόνο με ραντεβού</li></ul></div>
  <div><h4>Ραντεβού</h4><ul><li><a href="kratisi.html">Online κράτηση</a></li><li><a href="${IG}" target="_blank" rel="noopener">Instagram</a></li><li class="ph" data-note="Τηλέφωνο: θα μπει το δικό σας">69x xxx xxxx</li></ul></div>
  <div><h4>Για επαγγελματίες</h4><ul><li><a href="academy.html">Σεμινάρια</a></li><li><a href="academy.html#shop">Le Mat προϊόντα</a></li></ul></div>
  <div class="legal"><span>© ${new Date().getFullYear()} Heyza Lashes · Όροι ραντεβού · Απόρρητο</span><span>Demo από <a href="https://opensite.gr" style="border-bottom:1px solid">OpenSite</a></span></div>
</div></footer>
<div class="mbar"><a href="${IG}" target="_blank" rel="noopener">Instagram</a><a href="kratisi.html">Ραντεβού</a></div>
<div class="drawer" id="drawer"><div class="bg"></div><div class="pn">
  <div class="hd"><b>Καλάθι</b><button type="button" data-x aria-label="Κλείσιμο" style="font-size:26px">×</button></div>
  <div class="ls" id="cartLs"></div>
  <div class="ft"><div style="display:flex;justify-content:space-between"><span>Σύνολο</span><b id="cartTot" style="font:400 28px/1 var(--serif)">0 €</b></div>
  <p style="font-size:12.5px;color:var(--mute)">Αποστολή σε όλη την Ελλάδα ή παραλαβή από τον χώρο μας στο Λιμάνι.</p>
  <button class="btn" type="button" id="checkout">Ολοκλήρωση παραγγελίας</button></div>
</div></div>
<div id="toast" role="status"></div>
${CLEAN?"":`<button class="notes-toggle" type="button">Σημειώσεις demo: ON</button>`}`);
$(".burger").onclick = () => $(".mnav").classList.toggle("on");
$(".notes-toggle")?.addEventListener("click", e => { const on = H.classList.toggle("notes"); e.target.textContent = "Σημειώσεις demo: " + (on?"ON":"OFF"); });
if(CLEAN) $$("a[href$='.html'],a[href*='.html#'],a[href*='.html?']").forEach(a=>{ const h=a.getAttribute("href"); if(/^https?:/.test(h)) return; const [p,hash]=h.split("#"); a.setAttribute("href", p+(p.includes("?")?"&":"?")+"clean"+(hash?"#"+hash:"")); });
const io = new IntersectionObserver(e => e.forEach(x => { if(x.isIntersecting){ x.target.classList.add("in"); io.unobserve(x.target);} }), {threshold:.08});
$$(".rv").forEach(e => io.observe(e));

/* ---------- cart (Le Mat shop) ---------- */
const PRO = () => { try{ return localStorage.getItem("hz-pro")==="1"; }catch(e){ return false; } };
function drawCart(){
  const ls = $("#cartLs"); if(!ls) return;
  if(!cart.length){ ls.innerHTML = `<p style="padding:30px 0;color:var(--mute)">Το καλάθι είναι άδειο.</p>`; $("#cartTot").textContent = "0 €"; return; }
  ls.innerHTML = cart.map((c,i)=>`<div class="ln"><img src="${c.img}" alt=""><div><b style="font-weight:600">${c.n}</b><div class="qty"><button type="button" data-d="${i}">−</button><span>${c.q}</span><button type="button" data-u="${i}">+</button></div></div><span>${eur(c.p*c.q)}</span></div>`).join("");
  $("#cartTot").textContent = eur(cart.reduce((a,c)=>a+c.p*c.q,0));
}
$$(".cartb").forEach(b => b.onclick = e => { e.preventDefault(); drawCart(); $("#drawer").classList.add("on"); $(".mnav").classList.remove("on"); });
$("#drawer").onclick = e => {
  if(e.target.classList.contains("bg") || e.target.closest("[data-x]")) $("#drawer").classList.remove("on");
  const u = e.target.dataset.u, d = e.target.dataset.d;
  if(u!==undefined){ cart[u].q++; saveCart(); drawCart(); }
  if(d!==undefined){ cart[d].q--; if(cart[d].q<=0) cart.splice(d,1); saveCart(); drawCart(); }
};
$("#checkout").onclick = () => { if(!cart.length) return; cart.length = 0; saveCart(); drawCart(); $("#drawer").classList.remove("on"); toast("Η παραγγελία καταχωρήθηκε. Θα λάβεις email με την απόδειξη και το tracking."); };
saveCart();
window.HZ = { cart, saveCart, drawCart, toast, eur, PRO };

/* ---------- lash builder ---------- */
const EFFECTS = {
  natural:{n:"Natural", f:t=>0.55+0.35*Math.sin(Math.PI*Math.min(1,t*1.1))},
  doll:{n:"Doll eye", f:t=>0.35+0.65*Math.sin(Math.PI*t)},
  fox:{n:"Fox / Foxy eyes", f:t=>0.3+0.7*Math.pow(t,1.35)},
  hybrid:{n:"Doll & Fox hybrid", f:t=>0.35+0.65*Math.exp(-Math.pow((t-0.66)/0.3,2))},
  wet:{n:"Wet effect", f:(t,i)=>(0.45+0.4*Math.sin(Math.PI*t))*(i%4===0?1.18:0.86)},
  kylie:{n:"Kylie effect", f:(t,i)=>(0.5+0.45*Math.sin(Math.PI*Math.min(1,t*1.05)))*(i%2?0.78:1.08)},
  anime:{n:"Anime effect", f:(t,i)=>(0.4+0.45*Math.sin(Math.PI*t))*(i%5===0?1.45:0.62)}
};
const CURL = { C:{b:0.18,lift:0.05}, D:{b:0.32,lift:0.12}, L:{b:0.1,lift:0.34}, M:{b:0.26,lift:0.3} };
const VOL = { "Classic":1, "2D":2, "3D":3, "4D":4, "5D":5, "Mega":7 };
const PRICE = { Classic:45, "2D":50, "3D":55, "4D":60, "5D":65, Mega:75 };
const EXTRA = { wet:5, kylie:5, anime:10 };
function drawLashes(svg, s){
  const P0={x:70,y:228}, C={x:260,y:92}, P1={x:470,y:206};
  const B = t => ({x:(1-t)*(1-t)*P0.x+2*(1-t)*t*C.x+t*t*P1.x, y:(1-t)*(1-t)*P0.y+2*(1-t)*t*C.y+t*t*P1.y});
  const D = t => ({x:2*(1-t)*(C.x-P0.x)+2*t*(P1.x-C.x), y:2*(1-t)*(C.y-P0.y)+2*t*(P1.y-C.y)});
  const N = 44, cu = CURL[s.curl], v = VOL[s.vol], ef = EFFECTS[s.eff];
  let paths = "";
  for(let i=0;i<N;i++){
    const t = 0.03 + i/(N-1)*0.94, b = B(t), d = D(t), len = Math.hypot(d.x,d.y);
    let nx = d.y/len, ny = -d.x/len; if(ny>0){ nx=-nx; ny=-ny; }
    const flare = (t-0.42)*0.9; const ca = Math.cos(flare), sa = Math.sin(flare);
    const ux = nx*ca - ny*sa, uy = nx*sa + ny*ca;
    const jit = (Math.sin(i*12.9898)*43758.5453) % 1;
    const mm = s.min + (s.max - s.min) * Math.max(0, Math.min(1.25, ef.f(t,i)));
    const L = mm * 8.2 * (1 + jit*0.07);
    for(let k=0;k<v;k++){
      const spread = v>1 ? (k-(v-1)/2) * (0.21/Math.sqrt(v)) + jit*0.03 : jit*0.03;
      const vx = ux*Math.cos(spread) - uy*Math.sin(spread), vy = ux*Math.sin(spread) + uy*Math.cos(spread);
      // curl: the lash leaves the lid along the normal, then bends upward (towards -y) near the tip
      const bend = cu.b*1.25 + cu.lift*0.5;
      const cx = b.x + vx*L*(0.5 - cu.lift*0.25), cy = b.y + vy*L*(0.5 - cu.lift*0.25);
      const tx = b.x + vx*L*(1 - bend*0.45), ty = b.y + vy*L - L*bend*0.62;
      paths += `<path d="M${b.x.toFixed(1)} ${b.y.toFixed(1)} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${tx.toFixed(1)} ${ty.toFixed(1)}"/>`;
    }
  }
  const w = v>=5 ? 0.7 : v>=3 ? 0.9 : v===2 ? 1.25 : 1.9;
  svg.innerHTML = `
    <defs><radialGradient id="iris" cx="50%" cy="45%"><stop offset="0" stop-color="#3d5c39"/><stop offset=".55" stop-color="#7a6a3c"/><stop offset="1" stop-color="#2a2418"/></radialGradient></defs>
    <path d="M60 232 Q260 96 480 210 Q300 330 60 232Z" fill="#fbf8f3" stroke="#cfc6b8" stroke-width="1.2"/>
    <clipPath id="eyec"><path d="M60 232 Q260 96 480 210 Q300 330 60 232Z"/></clipPath>
    <g clip-path="url(#eyec)"><circle cx="268" cy="214" r="62" fill="url(#iris)"/><circle cx="268" cy="214" r="25" fill="#111"/><circle cx="287" cy="196" r="9" fill="#fff" opacity=".9"/></g>
    <path d="M60 232 Q260 96 480 210" fill="none" stroke="#1a1a1a" stroke-width="3.2" stroke-linecap="round"/>
    <g fill="none" stroke="#111" stroke-width="${w}" stroke-linecap="round" opacity=".92">${paths}</g>`;
}
const bsvg = $("#lashSvg");
if(bsvg){
  const S = { eff:"hybrid", curl:"D", vol:"4D", min:8, max:12 };
  const render = () => {
    drawLashes(bsvg, S);
    $("#bLbl").textContent = EFFECTS[S.eff].n;
    $("#bRec").textContent = `${EFFECTS[S.eff].n} • ${S.curl} curl • ${S.vol==="Classic"?"Classic 1:1":S.vol+" volume"} • ${S.min}–${S.max} mm`;
    $("#bMin").textContent = S.min+" mm"; $("#bMax").textContent = S.max+" mm";
    $("#bPrice").textContent = eur(PRICE[S.vol] + (EXTRA[S.eff]||0));
    $("#bBook").href = `kratisi.html?look=${S.eff}&curl=${S.curl}&vol=${S.vol}&len=${S.min}-${S.max}` + (CLEAN?"&clean":"");
  };
  $$("[data-g]").forEach(g => g.addEventListener("click", e => {
    const b = e.target.closest(".opt"); if(!b) return;
    $$(".opt", g).forEach(x => x.classList.toggle("on", x===b)); S[g.dataset.g] = b.dataset.v; render();
  }));
  $("#rMin").oninput = e => { S.min = +e.target.value; if(S.min >= S.max){ S.max = S.min+1; $("#rMax").value = S.max; } render(); };
  $("#rMax").oninput = e => { S.max = +e.target.value; if(S.max <= S.min){ S.min = S.max-1; $("#rMin").value = S.min; } render(); };
  render();
}

/* portfolio filter */
$("#wf")?.addEventListener("click", e => {
  const b = e.target.closest(".opt"); if(!b) return;
  $$("#wf .opt").forEach(x=>x.classList.toggle("on", x===b));
  $$(".work").forEach(w => w.classList.toggle("hide", b.dataset.f!=="all" && !w.dataset.k.includes(b.dataset.f)));
});

/* ---------- booking ---------- */
if(PAGE === "book"){
  const q = new URLSearchParams(location.search);
  const S = { svc:null, who:"me", day:null, time:null, look:null };
  const SV = {
    full:{n:"Πλήρες σετ", d:150, p:60}, half:{n:"Half set", d:90, p:40}, fill2:{n:"Συμπλήρωση έως 2 εβδομάδες", d:75, p:35},
    fill3:{n:"Συμπλήρωση έως 3 εβδομάδες", d:90, p:45}, lift:{n:"Lash lift & βαφή", d:60, p:35}, brows:{n:"Φρύδια: σχήμα & βαφή", d:40, p:20},
    pmu:{n:"PMU φρύδια · συνάντηση γνωριμίας", d:30, p:0}, rem:{n:"Αφαίρεση βλεφαρίδων", d:30, p:15}
  };
  const look = q.get("look");
  if(look){ S.look = `${({natural:"Natural",doll:"Doll eye",fox:"Fox / Foxy eyes",hybrid:"Doll & Fox hybrid",wet:"Wet effect",kylie:"Kylie effect",anime:"Anime effect"})[look]||look} • ${q.get("curl")} curl • ${q.get("vol")} • ${q.get("len")} mm`;
    $("#lookBox").style.display = "block"; $("#lookTxt").textContent = S.look;
    const v = q.get("vol"); SV.full.p = PRICE[v] ? PRICE[v] + (EXTRA[look]||0) : SV.full.p;
    $(`input[value=full]`).checked = true; S.svc = "full";
  }
  $$(".svc label").forEach(l => { const k = l.querySelector("input").value; l.querySelector(".p").textContent = SV[k].p ? eur(SV[k].p) : "Δωρεάν"; });
  // capacity of the founder this month
  const LIMIT = 20, used = 17;
  const left = LIMIT - used;
  $("#meLeft").textContent = left; $("#meBar").style.width = (used/LIMIT*100)+"%";
  const today = new Date(); today.setHours(0,0,0,0);
  let view = new Date(today.getFullYear(), today.getMonth(), 1);
  const hash = s => [...s].reduce((a,c)=>(a*33+c.charCodeAt(0))>>>0, 5);
  const avail = d => {
    if(d < today || d.getDay()===0) return false;
    if(d.getMonth()===11 && (d.getDate()===25||d.getDate()===26)) return false;
    if(S.who==="me") return [2,4,6].includes(d.getDay()) && hash(d.toDateString())%3!==0 && (d - today) > 864e5*1;
    return hash(d.toDateString()+"t")%5!==0;
  };
  function cal(){
    $("#calT").textContent = MON[view.getMonth()] + " " + view.getFullYear();
    const first = (view.getDay()+6)%7, n = new Date(view.getFullYear(), view.getMonth()+1, 0).getDate();
    let h = ["Δ","Τ","Τ","Π","Π","Σ","Κ"].map(x=>`<span class="dw">${x}</span>`).join("") + "<span></span>".repeat(first);
    for(let i=1;i<=n;i++){ const d = new Date(view.getFullYear(), view.getMonth(), i); const a = avail(d);
      h += `<button type="button" data-d="${d.toISOString()}" class="${a?"av":""}${S.day&&S.day.getTime()===d.getTime()?" on":""}" ${a?"":"disabled"}>${i}</button>`; }
    $("#cal").innerHTML = h;
    $("#prev").disabled = view <= new Date(today.getFullYear(), today.getMonth(), 1);
  }
  function times(){
    const box = $("#times");
    if(!S.day){ box.innerHTML = `<p style="font-size:14px;color:var(--mute)">Διάλεξε μέρα για να δεις τις ώρες.</p>`; return; }
    const dur = S.svc ? SV[S.svc].d : 60, out = [];
    for(let m = 10*60; m + dur <= 20*60; m += 30){ if(hash(S.day.toDateString()+m+S.who)%3===0) continue; out.push(m); }
    box.innerHTML = out.length ? out.map(m=>{ const t = pad(Math.floor(m/60))+":"+pad(m%60); return `<button type="button" data-t="${t}" class="${S.time===t?"on":""}">${t}</button>`; }).join("") : `<p style="font-size:14px">Δεν έμειναν ώρες αυτή τη μέρα.</p>`;
  }
  function sum(){
    const sv = S.svc ? SV[S.svc] : null;
    let price = sv ? sv.p : 0; if(sv && S.who==="team" && price) price = Math.round(price*0.8);
    $("#sSvc").textContent = sv ? sv.n : "—";
    $("#sWho").textContent = S.who==="me" ? "Με εμένα (founder)" : "Lash artist της ομάδας";
    $("#sDay").textContent = S.day ? `${DOW[S.day.getDay()]} ${S.day.getDate()} ${MONG[S.day.getMonth()]}` : "—";
    $("#sTime").textContent = S.time ? `${S.time} · ${sv?sv.d:60}′` : "—";
    $("#sTot").textContent = sv ? (price ? eur(price) : "Δωρεάν") : "—";
    $("#teamSave").style.display = S.who==="team" && sv && sv.p ? "block" : "none";
    const isFull = S.svc==="full" || S.svc==="half";
    $("#refill").style.display = isFull && S.day ? "flex" : "none";
    if(isFull && S.day){ const r = new Date(S.day); r.setDate(r.getDate()+18); $("#refDate").textContent = `${DOW[r.getDay()]} ${r.getDate()} ${MONG[r.getMonth()]}`; }
  }
  $(".svc").addEventListener("change", e => { S.svc = e.target.value; S.time = null; times(); sum(); });
  $$(".who button").forEach(b => b.onclick = () => { S.who = b.dataset.w; $$(".who button").forEach(x=>x.classList.toggle("on", x===b)); S.day = null; S.time = null; cal(); times(); sum(); });
  $("#cal").onclick = e => { const b = e.target.closest("button[data-d]"); if(!b || b.disabled) return; S.day = new Date(b.dataset.d); S.time = null; cal(); times(); sum(); };
  $("#times").onclick = e => { const b = e.target.closest("button[data-t]"); if(!b) return; S.time = b.dataset.t; times(); sum(); };
  $("#prev").onclick = () => { view = new Date(view.getFullYear(), view.getMonth()-1, 1); cal(); };
  $("#next").onclick = () => { view = new Date(view.getFullYear(), view.getMonth()+1, 1); cal(); };
  cal(); times(); sum();
  $("#bkForm").onsubmit = e => {
    e.preventDefault();
    let err = "";
    if(!S.svc) err = "Διάλεξε υπηρεσία.";
    else if(!S.day || !S.time) err = "Διάλεξε μέρα και ώρα.";
    else if($("#nm").value.trim().length < 3) err = "Γράψε το ονοματεπώνυμό σου.";
    else if($("#tel").value.replace(/\D/g,"").length < 10) err = "Το κινητό θέλει 10 ψηφία.";
    else if(!$("#terms").checked) err = "Χρειάζεται να αποδεχτείς τους όρους ραντεβού.";
    $("#err").textContent = err; if(err) return;
    const [hh,mm] = S.time.split(":").map(Number); const st = new Date(S.day); st.setHours(hh,mm);
    const en = new Date(st.getTime() + SV[S.svc].d*60000);
    const f = d => d.getFullYear()+pad(d.getMonth()+1)+pad(d.getDate())+"T"+pad(d.getHours())+pad(d.getMinutes())+"00";
    const ics = `BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//Heyza//EL\r\nBEGIN:VEVENT\r\nUID:${Date.now()}@heyza\r\nDTSTART:${f(st)}\r\nDTEND:${f(en)}\r\nSUMMARY:Heyza Lashes · ${SV[S.svc].n}\r\nLOCATION:Heyza Lashes, Λιμάνι, Θεσσαλονίκη\r\nEND:VEVENT\r\nEND:VCALENDAR`;
    $("#icsA").href = "data:text/calendar;charset=utf-8," + encodeURIComponent(ics);
    $("#mTxt").textContent = `${SV[S.svc].n} · ${$("#sDay").textContent}, ${S.time}. Θα λάβεις SMS επιβεβαίωσης και υπενθύμιση την προηγούμενη μέρα.`;
    $("#done").classList.add("on");
  };
  $("#done").onclick = e => { if(e.target.id==="done" || e.target.closest("[data-close]")) $("#done").classList.remove("on"); };
}

/* ---------- academy & shop ---------- */
if(PAGE === "academy"){
  $$(".dates button").forEach(b => b.onclick = () => { if(b.disabled) return; $$(".dates button").forEach(x=>x.classList.toggle("on", x===b)); $("#cDate").value = b.dataset.d; });
  $("#cForm").onsubmit = e => { e.preventDefault(); if(!$("#cDate").value){ toast("Διάλεξε ημερομηνία σεμιναρίου."); return; } if($("#cTel").value.replace(/\D/g,"").length<10){ toast("Συμπλήρωσε ένα κινητό."); return; } e.target.reset(); $$(".dates button").forEach(x=>x.classList.remove("on")); toast("Η θέση σου κρατήθηκε για 48 ώρες. Θα σου στείλω τα στοιχεία για την προκαταβολή."); };
  const pro = $("#pro"); pro.checked = PRO();
  const prices = () => { const p = pro.checked; try{ localStorage.setItem("hz-pro", p?"1":"0"); }catch(e){}
    $$(".prd").forEach(c => { const r = +c.dataset.p, w = +c.dataset.w; c.querySelector(".ft span").innerHTML = p ? `${eur(w)} <small style="text-decoration:line-through;font:400 13px var(--sans);color:var(--mute)">${eur(r)}</small>` : eur(r); }); };
  pro.onchange = prices; prices();
  $$(".prd .btn").forEach(b => b.onclick = () => { const c = b.closest(".prd"), n = c.querySelector("b").textContent, p = PRO() ? +c.dataset.w : +c.dataset.p;
    const ex = cart.find(x => x.n===n); if(ex){ ex.q++; ex.p = p; } else cart.push({n, p, q:1, img:c.querySelector("img").getAttribute("src")}); saveCart(); toast(`Μπήκε στο καλάθι: ${n}`); });
}
})();
