/* Beyond the Walls · OpenSite demo */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const PAGE = document.body.dataset.page || "home";
const H = document.documentElement;
try{ if(H.classList.contains("clean")) sessionStorage.setItem("bw-clean","1"); }catch(e){}
const CLEAN = (()=>{ try{ return sessionStorage.getItem("bw-clean")==="1"; }catch(e){ return false; } })();
if(CLEAN){ H.classList.add("clean"); H.classList.remove("notes"); }
function fixLinks(){ if(!CLEAN) return; $$("a[href$='.html'],a[href*='.html#']").forEach(a=>{ const h=a.getAttribute("href"); if(/^https?:/.test(h)||h.includes("clean")) return; const [p,hash]=h.split("#"); a.setAttribute("href", p+"?clean"+(hash?"#"+hash:"")); }); }
const io = new IntersectionObserver(e => e.forEach(x => { if(x.isIntersecting){ x.target.classList.add("in"); io.unobserve(x.target);} }), {threshold:.08});
const reveal = () => $$(".rv:not(.in)").forEach(e => io.observe(e));
const toast = t => { const el = $("#toast"); el.textContent = t; el.classList.add("on"); clearTimeout(el._t); el._t = setTimeout(()=>el.classList.remove("on"), 2600); };
const phoneOk = v => v.replace(/\D/g,"").length >= 10;
const IG = "https://www.instagram.com/beyond.thessaloniki/";
const TEL = "+302310545400", TELT = "2310 545400";
const ADDR = "Φράγκων 2 & Ολυμπίου Διαμάντη 1, Θεσσαλονίκη 546 26";
const MAPQ = "Beyond the Walls, Φράγκων 2, Θεσσαλονίκη";

const NAV = [["demo.html#day","Η μέρα μας"],["menu.html","Μενού"],["demo.html#events","Εκδηλώσεις"],["demo.html#private","Ιδιωτικές εκδηλώσεις"],["demo.html#visit","Επικοινωνία"]];
document.body.insertAdjacentHTML("afterbegin", `
<header class="hdr${PAGE==="home"?"":" solid"}" id="hdr"><div class="wrap">
  <a class="logo" href="demo.html"><b>BEYOND</b><small>THE WALLS</small></a>
  <nav>${NAV.map(([h,t])=>`<a href="${h}" class="${(PAGE==="menu"&&h==="menu.html")?"on":""}">${t}</a>`).join("")}</nav>
  <div class="r"><a class="btn btn-o" href="tel:${TEL}" style="padding:10px 16px">${TELT}</a><button class="btn btn-g" data-book style="padding:11px 20px">Κράτηση</button><button class="burger" id="burger" aria-label="Μενού" style="color:var(--cream)"><span></span><span></span></button></div>
</div></header>
<div class="mmenu" id="mmenu"><button class="x" id="mx" aria-label="Κλείσιμο">×</button>
  <a href="demo.html">Αρχική</a>${NAV.map(([h,t])=>`<a href="${h}">${t}</a>`).join("")}
  <p style="margin-top:30px;opacity:.7;font-size:14px">${ADDR}<br><a href="tel:${TEL}">${TELT}</a></p></div>`);
document.body.insertAdjacentHTML("beforeend", `
<footer class="foot"><div class="wrap"><div class="g">
  <div><a class="logo" href="demo.html"><b>BEYOND</b><small>THE WALLS</small></a><p style="margin-top:16px;max-width:300px">Your favourite hidden place. Θα μας βρεις λίγο πιο πέρα από τα αρχαία τείχη της πόλης.</p></div>
  <div><h4>Βρες μας</h4><ul><li>Φράγκων 2</li><li>& Ολυμπίου Διαμάντη 1</li><li>Θεσσαλονίκη 546 26</li><li><a href="https://maps.google.com/?q=${encodeURIComponent(MAPQ)}" target="_blank" rel="noopener">Οδηγίες →</a></li></ul></div>
  <div><h4>Ωράριο</h4><ul><li>Δευτέρα–Παρασκευή</li><li>08:00 – 01:00</li><li>Σάββατο & Κυριακή</li><li>09:00 – 02:00</li></ul></div>
  <div><h4>Επικοινωνία</h4><ul><li><a href="tel:${TEL}">${TELT}</a></li><li><a href="${IG}" target="_blank" rel="noopener">Instagram</a></li><li><a href="https://www.facebook.com/299847650782014" target="_blank" rel="noopener">Facebook</a></li><li><button data-book style="color:var(--gold2)">Κάνε κράτηση →</button></li></ul></div>
</div><div class="b"><span>© ${new Date().getFullYear()} Beyond the Walls · Θεσσαλονίκη</span><span>Demo από <a href="https://opensite.gr" target="_blank" rel="noopener">OpenSite</a></span></div></div></footer>
<div class="mbar"><a class="btn btn-o" style="color:var(--cream)" href="tel:${TEL}">Κλήση</a><button class="btn btn-g" data-book>Κράτηση τραπεζιού</button></div>
<div class="scrim" id="scrim"></div><aside class="drawer" id="drawer"><div class="dr-head"><h3 id="drT"></h3><button id="drX" aria-label="Κλείσιμο">×</button></div><div class="dr-body" id="drBody"></div></aside>
<div class="lb" id="lb"><button class="x" id="lbX" aria-label="Κλείσιμο">×</button><img id="lbImg" alt=""></div>
<div class="toast" id="toast" role="status"></div><button class="notes-toggle" id="notesToggle" type="button">Σημειώσεις demo</button>`);

const hdr = $("#hdr");
if(PAGE==="home"){ const f=()=>hdr.classList.toggle("solid", scrollY>60); addEventListener("scroll", f, {passive:true}); f(); }
const mm = $("#mmenu"); $("#burger").onclick = () => mm.classList.add("on"); $("#mx").onclick = () => mm.classList.remove("on"); $$("a", mm).forEach(a => a.addEventListener("click", () => mm.classList.remove("on")));
function openDr(t, html, bind){ $("#drT").textContent=t; $("#drBody").innerHTML=html; $("#drawer").classList.add("on"); $("#scrim").classList.add("on"); bind && bind($("#drBody")); }
function closeDr(){ $("#drawer").classList.remove("on"); $("#scrim").classList.remove("on"); }
$("#drX").onclick = closeDr; $("#scrim").onclick = closeDr;
$("#lbX").onclick = () => $("#lb").classList.remove("on"); $("#lb").onclick = e => { if(e.target.id==="lb") $("#lb").classList.remove("on"); };
document.addEventListener("click", e => { const z = e.target.closest(".zoom"); if(!z) return; $("#lbImg").src = z.src; $("#lb").classList.add("on"); });
addEventListener("keydown", e => { if(e.key==="Escape"){ closeDr(); $("#lb").classList.remove("on"); mm.classList.remove("on"); } });
$("#notesToggle").onclick = () => H.classList.toggle("notes");

/* κράτηση τραπεζιού */
const dayName = d => d.toLocaleDateString("el-GR",{weekday:"short",day:"numeric",month:"short"});
function slots(d){ const we = [0,6].includes(d.getDay()); const out=[]; for(let h=we?9:8; h<=(we?23:23); h++) for(const m of [0,30]) out.push(String(h).padStart(2,"0")+":"+(m?"30":"00")); return out; }
function book(pre){
  const days = [...Array(10)].map((_,i)=>{ const d=new Date(); d.setDate(d.getDate()+i); return d; });
  let di = 0, time = null, ppl = 2, area = "Κήπος";
  const full = new Set(["20:30","21:00","21:30"]);
  const draw = b => {
    const d = days[di], now = new Date();
    const ts = slots(d).filter(t => di>0 || (+t.slice(0,2)*60 + +t.slice(3)) > now.getHours()*60+now.getMinutes()+30);
    $("#bd",b).innerHTML = days.map((x,i)=>`<button type="button" class="chip ${i===di?"on":""}" data-d="${i}">${i===0?"Σήμερα":i===1?"Αύριο":dayName(x)}</button>`).join("");
    $("#bt",b).innerHTML = ts.length ? ts.map(t=>`<button type="button" class="chip ${t===time?"on":""}" data-t="${t}" ${(di<2&&full.has(t)&&area==="Κήπος")?"disabled title='Γεμάτο'":""}>${t}</button>`).join("") : `<p style="color:var(--mute)">Για σήμερα δεν υπάρχουν άλλες ώρες. Διάλεξε άλλη μέρα.</p>`;
    $$("[data-d]",b).forEach(x=>x.onclick=()=>{ di=+x.dataset.d; time=null; draw(b); });
    $$("[data-t]",b).forEach(x=>x.onclick=()=>{ if(x.disabled) return; time=x.dataset.t; draw(b); });
  };
  openDr("Κράτηση τραπεζιού", `
    ${pre?`<p style="background:var(--cream);padding:12px 14px;border-radius:4px;margin-bottom:16px;font-size:14px">Για: <b>${pre}</b></p>`:""}
    <p class="kick" style="margin-bottom:10px">Ημέρα</p><div class="chips" id="bd"></div>
    <p class="kick" style="margin-bottom:10px">Πού θέλεις να καθίσεις;</p>
    <div class="chips" id="ba">${["Κήπος","Μέσα","Bar"].map(a=>`<button type="button" class="chip ${a===area?"on":""}" data-a="${a}">${a}</button>`).join("")}</div>
    <p class="kick" style="margin-bottom:10px">Ώρα</p><div class="chips" id="bt"></div>
    <p class="kick" style="margin-bottom:10px">Άτομα</p>
    <div style="display:flex;align-items:center;gap:16px;margin-bottom:20px"><button class="chip" id="pm" type="button">−</button><b id="pn" style="font-size:20px;min-width:30px;text-align:center">2</b><button class="chip" id="pp" type="button">+</button><small style="color:var(--mute)">Για 9+ άτομα δες τις <a href="demo.html#private" style="text-decoration:underline">ιδιωτικές εκδηλώσεις</a></small></div>
    <div class="two"><label class="field"><span>Όνομα</span><input id="bn" autocomplete="name"></label><label class="field"><span>Κινητό</span><input id="bm" inputmode="tel" autocomplete="tel"></label></div>
    <label class="field"><span>Σημείωση (προαιρετικό)</span><input id="bx" placeholder="π.χ. γενέθλια, καρεκλάκι για μωρό"></label>
    <p class="err" id="be"></p><button class="btn btn-n" style="width:100%" id="bgo" type="button">Επιβεβαίωση κράτησης</button>`, b => {
      draw(b);
      $$("[data-a]",b).forEach(x=>x.onclick=()=>{ area=x.dataset.a; $$("[data-a]",b).forEach(y=>y.classList.toggle("on",y===x)); draw(b); });
      $("#pm",b).onclick=()=>{ ppl=Math.max(1,ppl-1); $("#pn").textContent=ppl; };
      $("#pp",b).onclick=()=>{ ppl=Math.min(8,ppl+1); $("#pn").textContent=ppl; };
      $("#bgo",b).onclick=()=>{ const n=$("#bn").value.trim(), m=$("#bm").value;
        if(!time){ $("#be").textContent="Διάλεξε ώρα."; return; }
        if(!n||!phoneOk(m)){ $("#be").textContent="Συμπλήρωσε όνομα και κινητό."; return; }
        const d = days[di];
        b.innerHTML = `<div class="done"><p class="kick">Επιβεβαιώθηκε</p><h3>Τα λέμε ${di===0?"σήμερα":di===1?"αύριο":dayName(d)}</h3><p>${ppl} ${ppl===1?"άτομο":"άτομα"} · ${area} · ${time}</p><p style="color:var(--mute);font-size:13.5px;margin-top:14px">Θα λάβεις SMS επιβεβαίωσης στο ${m}. Αν αργήσεις πάνω από 15', κράτα μας ένα τηλέφωνο. (demo)</p><button class="btn btn-o" style="margin-top:20px" id="cl">Κλείσιμο</button></div>`;
        $("#cl",b).onclick=closeDr; };
  });
  fixLinks();
}
document.addEventListener("click", e => { const b=e.target.closest("[data-book]"); if(!b) return; e.preventDefault(); book(b.dataset.book||""); });

/* εκδηλώσεις (από τα posts τους) */
const EV = [
  {img:"p-nye",d:"Πέμ 31 Δεκεμβρίου · από 21:00",t:"New Year’s Eve",p:"Εορταστικό μενού για την τελευταία νύχτα της χρονιάς. Οι θέσεις είναι περιορισμένες.",b:"New Year’s Eve · 31/12"},
  {img:"p-vinyl",d:"Κάθε Κυριακή · από 16:00",t:"Vintage Vinyl Sundays",p:"DJ party με βινύλια από τα Itembooks και aperitivo στον κήπο.",b:"Vintage Vinyl Sunday"},
  {img:"p-jazz",d:"Full moon live nights",t:"Jazzmanian Devils",p:"Live jazz κάτω από την πανσέληνο, στον κήπο πίσω από τα τείχη.",b:"Full moon live night"},
  {img:"p-sundays",d:"Καλοκαίρι · κάθε Κυριακή 20:00",t:"Καλοκαιρινές Κυριακές",p:"Με καλή ελληνική μουσική και DJ set, όλο το καλοκαίρι.",b:"Καλοκαιρινή Κυριακή"}
];
const evb = $("#evBox");
if(evb) evb.innerHTML = EV.map(e=>`<article class="rv"><img class="zoom" src="img/${e.img}.webp" alt="${e.t} · Beyond the Walls" loading="lazy"><div class="b"><span class="d">${e.d}</span><h3>${e.t}</h3><p>${e.p}</p><button type="button" data-book="${e.b}">Κλείσε τραπέζι →</button></div></article>`).join("");

/* ιδιωτικές εκδηλώσεις */
const pf = $("#peForm");
if(pf) pf.addEventListener("submit", e => { e.preventDefault();
  const n=$("#pn1").value.trim(), m=$("#pm1").value, g=+$("#pg").value;
  if(!n||!phoneOk(m)||!g){ $("#pe1").textContent="Συμπλήρωσε όνομα, κινητό και αριθμό ατόμων."; return; }
  pf.innerHTML = `<div class="done"><p class="kick">Λάβαμε το αίτημα</p><h3>Ευχαριστούμε, ${n.split(" ")[0]}</h3><p>${$("#pt").value} για ${g} άτομα. Θα σε καλέσουμε μέσα στην ημέρα με προτάσεις μενού και διαθεσιμότητα.</p><p style="color:var(--mute);font-size:13.5px;margin-top:10px">(demo · το αίτημα θα πήγαινε στο email σας)</p></div>`; });

/* μενού */
const M = window.BW_MENU;
const mb = $("#menuBox");
if(mb && M){
  mb.innerHTML = M.map(c=>`<section class="mcat" id="${c.id}"><h2>${c.t}</h2><p class="sub">${c.s}</p>${c.i.map(i=>`<div class="mi"><div><h4>${i[0]}${i[3]?`<span class="tag">${i[3]}</span>`:""}</h4><p>${i[1]}</p></div><b class="ph" data-note="Ενδεικτική τιμή">${i[2]} €</b></div>`).join("")}</section>`).join("");
  const tb = $("#tabs");
  tb.innerHTML = M.map((c,i)=>`<button type="button" class="${i?"":"on"}" data-go="${c.id}">${c.t}</button>`).join("");
  $$("[data-go]",tb).forEach(b=>b.onclick=()=>document.getElementById(b.dataset.go).scrollIntoView({behavior:"smooth"}));
  const so = new IntersectionObserver(es=>es.forEach(x=>{ if(x.isIntersecting) $$("[data-go]",tb).forEach(b=>b.classList.toggle("on",b.dataset.go===x.target.id)); }),{rootMargin:"-40% 0px -55% 0px"});
  $$(".mcat").forEach(s=>so.observe(s));
}
fixLinks(); reveal();
})();
