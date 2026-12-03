/* Έπαυλη Μαρόκκου · OpenSite demo · κοινά: header, menu, footer, κράτηση με επιλογή χώρου, lightbox */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const page = document.body.dataset.page || "home";
const TEL = "+302310836233", TELV = "2310 836 233", ADDR = "Βασιλίσσης Όλγας 133, Θεσσαλονίκη";
const IG = "https://www.instagram.com/epavlimarokkou/";
const NAV = [["menu.html","Φαγητό & Ποτό","menu"],["backroom.html","The Backroom","backroom"],["spaces.html","Οι χώροι","spaces"]];
// Από τα posts τους (Νοέμβριος–Δεκέμβριος 2026)
const LINEUP = [
  {d:"2026-11-21",a:"Giannis Kanakis",b:"Nick Papadopoulos"},
  {d:"2026-11-28",a:"2 Non Blondes a.k.a. Goldie M.",b:"Gina S."},
  {d:"2026-12-05",a:"John Ballas",b:"DJ Seitan"},
  {d:"2026-12-12",a:"Dimitris Papagiannis",b:"DJ Overloods"},
  {d:"2026-12-19",a:"George Galanis",b:"Vagelis Moliviatis"},
  {d:"2026-12-26",a:"2 Non Blondes a.k.a. Goldie M.",b:"Gina S."}
];
window.EM_LINEUP = LINEUP;
const SPACES = [["front","Μπροστινή αυλή","κάτω από την έπαυλη"],["back","The Backyard","κρυμμένη πίσω αυλή"],["in","Μέσα στην έπαυλη","σαλόνια & πέτρα"],["backroom","The Backroom","Σάββατο 22:00–02:00"]];

document.body.insertAdjacentHTML("afterbegin", `
<header class="hdr" id="hdr"><div class="wrap">
  <nav class="nav"><a href="demo.html" class="${page==="home"?"on":""}">Αρχική</a>${NAV.map(([h,t,k])=>`<a href="${h}" class="${k===page?"on":""}">${t}</a>`).join("")}</nav>
  <button class="burger" id="burger" aria-label="Μενού"><span></span><span></span></button>
  <a class="brand" href="demo.html"><b>ΕΠΑΥΛΗ</b><small>ΜΑΡΟΚΚΟΥ</small></a>
  <div class="hdr-r"><button class="btn btn-brass" type="button" data-book><span class="t">Κράτηση</span><span aria-hidden="true">✦</span></button></div>
</div></header>
<div class="mmenu" id="mmenu"><button class="x" id="mx" aria-label="Κλείσιμο">×</button><div class="wrap">
  <a class="l" href="demo.html">Αρχική</a>${NAV.map(([h,t])=>`<a class="l" href="${h}">${t}</a>`).join("")}
  <p style="margin-top:30px;color:#d9c9b6">${ADDR}<br><a href="tel:${TEL}" style="color:#fff">${TELV}</a></p>
</div></div>`);

document.body.insertAdjacentHTML("beforeend", `
<footer class="foot"><div class="wrap">
  <div class="foot-grid">
    <div><p style="font:400 30px/1.2 var(--serif);color:var(--cream)">Μία νεοκλασική έπαυλη<br>που έγινε σημείο συνάντησης.</p><p style="margin-top:14px">Restaurant · street food · brunch · cocktail bar & fine drinking.</p></div>
    <div><h4>Επισκεφθείτε μας</h4><ul><li>${ADDR}</li><li><a href="https://maps.google.com/?q=Βασιλίσσης+Όλγας+133+Θεσσαλονίκη" target="_blank" rel="noopener">Οδηγίες →</a></li></ul></div>
    <div><h4>Κρατήσεις</h4><ul><li><a href="tel:${TEL}">${TELV}</a></li><li><button type="button" data-book style="text-decoration:underline">Online αίτημα κράτησης</button></li></ul></div>
    <div><h4>Ώρες</h4><ul class="ph" data-note="Ενδεικτικό ωράριο"><li>Καθημερινά 09:00 – 02:00</li><li>The Backroom: Σάββατο 22:00 – 02:00</li></ul><ul style="margin-top:12px"><li><a href="${IG}" target="_blank" rel="noopener">Instagram @epavlimarokkou</a></li></ul></div>
  </div>
  <div class="foot-bottom"><span>© ${new Date().getFullYear()} Έπαυλη Μαρόκκου</span><span>Demo από <a href="https://opensite.gr" target="_blank" rel="noopener">OpenSite</a></span></div>
</div></footer>
<div class="mbar"><a class="btn" href="tel:${TEL}" style="background:#fff;color:var(--ink)">Κλήση</a><button class="btn btn-ox" type="button" data-book>Κράτηση τραπεζιού</button></div>
<div class="scrim" id="scrim"></div>
<aside class="drawer" id="drawer" aria-label="Κράτηση"><div class="dr-head"><h3>Κράτηση τραπεζιού</h3><button id="drX" style="font-size:32px;width:44px;height:44px" aria-label="Κλείσιμο">×</button></div><div class="dr-body" id="drBody"></div></aside>
<div class="lb" id="lb"><button class="x" id="lbX" aria-label="Κλείσιμο">×</button><button class="pv" id="lbP" aria-label="Προηγούμενη">‹</button><img id="lbImg" alt=""><button class="nx" id="lbN" aria-label="Επόμενη">›</button><p id="lbC"></p></div>
<div class="toast" id="toast"></div>
<button class="notes-toggle" id="notesToggle" type="button">Σημειώσεις demo</button>`);

const hdr = $("#hdr"), solid = () => hdr.classList.toggle("solid", scrollY > 40 || document.body.dataset.solid === "1"); solid(); addEventListener("scroll", solid, {passive:true});
$("#burger").onclick = () => $("#mmenu").classList.add("on"); $("#mx").onclick = () => $("#mmenu").classList.remove("on");
const io = new IntersectionObserver(e => e.forEach(x => { if(x.isIntersecting){ x.target.classList.add("in"); io.unobserve(x.target);} }), {threshold:.1});
$$(".rv").forEach(e => io.observe(e));
const toast = t => { const el = $("#toast"); el.textContent = t; el.classList.add("on"); clearTimeout(el._t); el._t = setTimeout(()=>el.classList.remove("on"), 2400); };

/* ---------- κράτηση ---------- */
const iso = d => d.toISOString().slice(0,10);
const fmt = s => new Date(s+"T12:00").toLocaleDateString("el-GR",{weekday:"long",day:"numeric",month:"long"});
let B = {date: iso(new Date()), time:"20:30", ppl:2, space:"back"};
function times(date){ const sat = new Date(date+"T12:00").getDay() === 6; const out = [];
  for(let m = 9*60; m <= 24*60; m += 30) out.push(`${String(Math.floor(m/60)%24).padStart(2,"0")}:${String(m%60).padStart(2,"0")}`);
  if(sat) out.push("22:00 (Backroom)","23:00 (Backroom)"); return [...new Set(out)]; }
function drawBook(){
  const sat = new Date(B.date+"T12:00").getDay() === 6, gig = LINEUP.find(l => l.d === B.date);
  if(B.space === "backroom" && !sat) B.space = "in";
  $("#drBody").innerHTML = `
    <label class="field"><span>Ημερομηνία</span><input type="date" id="bD" value="${B.date}" min="${iso(new Date())}"></label>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
      <label class="field"><span>Ώρα</span><select id="bT">${times(B.date).map(t=>`<option ${t===B.time?"selected":""}>${t}</option>`).join("")}</select></label>
      <label class="field"><span>Άτομα</span><select id="bP">${[1,2,3,4,5,6,7,8,10,12,15,20].map(n=>`<option ${n===B.ppl?"selected":""} value="${n}">${n} ${n===1?"άτομο":"άτομα"}</option>`).join("")}</select></label>
    </div>
    <div class="field"><span>Πού θέλετε να καθίσετε;</span><div class="spaces">${SPACES.map(([k,n,d])=>`<button type="button" data-s="${k}" class="${B.space===k?"on":""}" ${k==="backroom"&&!sat?"disabled":""}><b>${n}</b>${d}</button>`).join("")}</div></div>
    ${B.space==="backroom" ? `<div class="okbox">${gig?`🎧 <b>${fmt(B.date)}</b>: ${gig.a} <i>vs</i> ${gig.b} · 80s & 90s Revisited`:"🎧 Βραδιά στο The Backroom, 22:00 – 02:00"}</div>` : ""}
    <label class="field"><span>Ονοματεπώνυμο</span><input id="bN" autocomplete="name"></label>
    <label class="field"><span>Κινητό</span><input id="bM" inputmode="tel" autocomplete="tel"></label>
    <label class="field"><span>Κάτι που πρέπει να ξέρουμε;</span><textarea id="bX" rows="2" placeholder="π.χ. γενέθλια, καρεκλάκι για μωρό"></textarea></label>
    <p class="err" id="bE"></p>
    <button class="btn btn-ox" id="bGo" type="button">Αποστολή αιτήματος</button>
    <p class="small">Θα λάβετε επιβεβαίωση με SMS. Για το The Backroom η κράτηση επιβεβαιώνεται τηλεφωνικά. Ή καλέστε στο <a href="tel:${TEL}" style="color:var(--ox);font-weight:700">${TELV}</a>.</p>`;
  $("#bD").onchange = e => { B.date = e.target.value; drawBook(); };
  $("#bT").onchange = e => { B.time = e.target.value; if(/Backroom/.test(B.time)) { B.space = "backroom"; drawBook(); } };
  $("#bP").onchange = e => B.ppl = +e.target.value;
  $$("[data-s]").forEach(b => b.onclick = () => { B.space = b.dataset.s; drawBook(); });
  $("#bGo").onclick = () => { const n = $("#bN").value.trim(), m = $("#bM").value.replace(/\D/g,"");
    if(!n || m.length < 10){ $("#bE").textContent = "Συμπληρώστε ονοματεπώνυμο και κινητό."; return; }
    const sp = SPACES.find(s=>s[0]===B.space)[1];
    $("#drBody").innerHTML = `<div style="text-align:center;padding:30px 4px"><span class="kicker">Ευχαριστούμε</span><h3 style="font-size:34px;margin:16px 0">Τα λέμε σύντομα, ${n.split(" ")[0]}.</h3><span class="orn"></span><p>${fmt(B.date)} · ${B.time.replace(" (Backroom)","")}<br>${B.ppl} ${B.ppl===1?"άτομο":"άτομα"} · ${sp}</p><p class="small" style="margin-top:16px">Το αίτημα στάλθηκε. Θα σας επιβεβαιώσουμε με SMS ή τηλεφωνικά. (demo: δεν στέλνεται τίποτα)</p><button class="btn btn-line" style="margin-top:24px" id="bAgain"><span>Νέα κράτηση</span></button></div>`;
    $("#bAgain").onclick = () => drawBook(); };
}
window.EMbook = (o = {}) => { Object.assign(B, o); drawBook(); $("#drawer").classList.add("on"); $("#scrim").classList.add("on"); };
const close = () => { $("#drawer").classList.remove("on"); $("#scrim").classList.remove("on"); $("#lb").classList.remove("on"); };
document.addEventListener("click", e => { const b = e.target.closest("[data-book]"); if(!b) return; e.preventDefault(); const o = {}; if(b.dataset.space) o.space = b.dataset.space; if(b.dataset.date) o.date = b.dataset.date; if(b.dataset.time) o.time = b.dataset.time; $("#mmenu").classList.remove("on"); EMbook(o); });
$("#drX").onclick = close; $("#scrim").onclick = close;

/* lightbox */
let set = [], cur = 0;
const show = () => { const el = set[cur], im = el.querySelector("img") || el; $("#lbImg").src = im.src; $("#lbC").textContent = el.dataset.cap || im.alt || ""; };
document.addEventListener("click", e => { const z = e.target.closest(".zoom"); if(!z) return; set = $$(".zoom"); cur = set.indexOf(z); show(); $("#lb").classList.add("on"); });
$("#lbX").onclick = close; $("#lbP").onclick = () => { cur = (cur - 1 + set.length) % set.length; show(); }; $("#lbN").onclick = () => { cur = (cur + 1) % set.length; show(); };
$("#lb").onclick = e => { if(e.target.id === "lb") close(); };
addEventListener("keydown", e => { if(e.key === "Escape"){ close(); $("#mmenu").classList.remove("on"); } if($("#lb").classList.contains("on")){ if(e.key==="ArrowLeft") $("#lbP").click(); if(e.key==="ArrowRight") $("#lbN").click(); } });
window.EMtoast = toast;
$("#notesToggle").onclick = () => { const on = document.documentElement.classList.toggle("notes"); try{ localStorage.setItem("em-notes", on?"on":"off"); }catch(e){} };
})();
