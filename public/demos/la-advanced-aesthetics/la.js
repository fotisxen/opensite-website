/* L.A. Advanced Aesthetics · OpenSite demo · κοινά: header, menu, footer, θεραπείες, ραντεβού (drawer), lightbox */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const page = document.body.dataset.page || "home";
const TEL = "+302317004222", TELV = "2317 004 222", ADDR = "Ερμού 53, Θεσσαλονίκη 546 21";
const IG = "https://www.instagram.com/laadvancedaesthetics/";
// Θεραπείες από τα posts τους · τιμές μόνο όπου τις έχουν δημοσιεύσει · διάρκειες/συνεδρίες ενδεικτικές
window.LA_T = [
  {k:"deep", c:"face", n:"Βαθύς καθαρισμός προσώπου", img:"facial-massage", p:"70€", d:"Απομακρύνει σμήγμα, ρύπους και νεκρά κύτταρα, αφήνοντας την επιδερμίδα λεία και ανανεωμένη.", dur:75, ses:"1 · ανά 4–6 εβδ."},
  {k:"hydra", c:"face", n:"Υδροδερμοαπόξεση", img:"facial-device", d:"«The Ultimate Shortcut»: καθαρίζει τους πόρους σε βάθος και εγχύει βιταμίνες για άμεσο plump εφέ.", dur:60, ses:"1 · ανά μήνα"},
  {k:"micro", c:"face", n:"Microneedling με βιταμίνη C", img:"microneedling", d:"Ενισχύει κολλαγόνο και ελαστίνη, βελτιώνει φωτεινότητα, λεπτές γραμμές, δυσχρωμίες και πόρους.", dur:60, ses:"3–4 · ανά 4 εβδ."},
  {k:"glow", c:"face", n:"Θεραπεία λάμψης βιταμίνης C", img:"vitc-mask", d:"Απολέπιση, ενυδάτωση, βιταμίνη C & φωτοθεραπεία για δέρμα φωτεινό και έτοιμο για ήλιο.", dur:50, ses:"1"},
  {k:"acne", c:"face", n:"Θεραπείες για σημάδια ακμής", img:"ba-before", d:"Εξατομικευμένες λύσεις με βάση την αξιολόγηση της επιδερμίδας σας, γιατί κάθε δέρμα είναι διαφορετικό.", dur:60, ses:"κατόπιν αξιολόγησης"},
  {k:"lip", c:"face", n:"Lip Booster", img:"room", p:"45€", d:"Ενυδάτωση, λάμψη και διακριτικός φυσικός όγκος, είτε έχετε κάνει υαλουρονικό είτε όχι.", dur:30, ses:"1"},
  {k:"presso", c:"body", n:"Πρεσσοθεραπεία σώματος", img:"pressotherapy", p:"25€", d:"Ενεργοποιεί τη λεμφική κυκλοφορία: λιγότερη κατακράτηση, πιο λεία υφή, ελαφριά πόδια.", dur:40, ses:"πακέτο 10"},
  {k:"ems", c:"body", n:"EMS Sculpt", img:"ems-sculpt", d:"Ηλεκτρομαγνητικοί παλμοί που προκαλούν χιλιάδες μυϊκές συσπάσεις: σμίλευση, τόνωση, μείωση τοπικού λίπους.", dur:30, ses:"4 · 2 την εβδομάδα"},
  {k:"laser", c:"laser", n:"Laser Alexandrite · GentleMax Pro® Candela", img:"laser-body", d:"Αλεξανδρίτης 755nm + Nd:YAG 1064nm: ασφαλής αποτρίχωση όλο τον χρόνο, ακόμα και σε μαυρισμένη επιδερμίδα.", dur:45, ses:"6–8 · ανά 4–8 εβδ."}
];
const NAV = [["treatments.html","Θεραπείες","tr"],["laser.html","Laser planner","laser"]];
document.body.insertAdjacentHTML("afterbegin", `
<header class="hdr" id="hdr"><div class="wrap">
  <a class="brand" href="demo.html"><span class="mono">LA</span><span><b>L.A. Advanced Aesthetics</b><small>Lakidis · Ερμού 53</small></span></a>
  <nav class="nav"><a href="demo.html" class="${page==="home"?"on":""}">Αρχική</a>${NAV.map(([h,t,k])=>`<a href="${h}" class="${k===page?"on":""}">${t}</a>`).join("")}<a href="demo.html#murad">Murad</a><a href="demo.html#visit">Επικοινωνία</a></nav>
  <div style="display:flex;gap:6px;align-items:center"><button class="btn btn-esp" type="button" data-book><span class="t">Ραντεβού</span><span aria-hidden="true">✦</span></button><button class="burger" id="burger" aria-label="Μενού"><span></span><span></span></button></div>
</div></header>
<div class="mmenu" id="mmenu"><button class="x" id="mx" aria-label="Κλείσιμο">×</button><div class="wrap">
  <a class="l" href="demo.html">Αρχική</a>${NAV.map(([h,t])=>`<a class="l" href="${h}">${t}</a>`).join("")}<a class="l" href="demo.html#murad">Murad</a><a class="l" href="demo.html#visit">Επικοινωνία</a>
  <p style="margin-top:26px">${ADDR}<br><a href="tel:${TEL}"><b>${TELV}</b></a></p>
</div></div>`);
document.body.insertAdjacentHTML("beforeend", `
<footer class="foot"><div class="wrap">
  <div class="foot-grid">
    <div><p style="font:300 30px/1.2 var(--serif);color:#fff">Ένας χώρος φροντίδας,<br><em style="color:var(--gold)">αισθητικής και τεχνολογίας.</em></p></div>
    <div><h4>Επισκεφθείτε μας</h4><ul><li>${ADDR}</li><li>Στάση Πλατεία Αριστοτέλους</li><li><a href="https://maps.google.com/?q=Ερμού+53+Θεσσαλονίκη" target="_blank" rel="noopener">Οδηγίες →</a></li></ul></div>
    <div><h4>Ραντεβού</h4><ul><li><a href="tel:${TEL}">${TELV}</a></li><li><button type="button" data-book style="text-decoration:underline">Online κράτηση</button></li><li class="ph" data-note="Ενδεικτικό ωράριο">Δευ–Παρ 10:00–21:00 · Σάβ 10:00–16:00</li></ul></div>
    <div><h4>Social</h4><ul><li><a href="${IG}" target="_blank" rel="noopener">Instagram</a></li><li>Επίσημο σημείο Murad</li></ul></div>
  </div>
  <div class="foot-bottom"><span>© ${new Date().getFullYear()} L.A. Advanced Aesthetics · Lakidis</span><span>Demo από <a href="https://opensite.gr" target="_blank" rel="noopener">OpenSite</a></span></div>
</div></footer>
<div class="mbar"><a class="btn" href="tel:${TEL}" style="background:#fff">Κλήση</a><button class="btn btn-esp" type="button" data-book>Κλείστε ραντεβού</button></div>
<div class="scrim" id="scrim"></div>
<aside class="drawer" id="drawer" aria-label="Ραντεβού"><div class="dr-head"><h3>Κλείστε ραντεβού</h3><button id="drX" style="font-size:32px;width:44px;height:44px" aria-label="Κλείσιμο">×</button></div><div class="dr-body" id="drBody"></div></aside>
<div class="lb" id="lb"><button class="x" id="lbX" aria-label="Κλείσιμο">×</button><img id="lbImg" alt=""></div>
<div class="toast" id="toast"></div>
<button class="notes-toggle" id="notesToggle" type="button">Σημειώσεις demo</button>`);
const hdr = $("#hdr"), solid = () => hdr.classList.toggle("solid", scrollY > 30); solid(); addEventListener("scroll", solid, {passive:true});
$("#burger").onclick = () => $("#mmenu").classList.add("on"); $("#mx").onclick = () => $("#mmenu").classList.remove("on");
$$("#mmenu a").forEach(a => a.addEventListener("click", () => $("#mmenu").classList.remove("on")));
const io = new IntersectionObserver(e => e.forEach(x => { if(x.isIntersecting){ x.target.classList.add("in"); io.unobserve(x.target);} }), {threshold:.08});
window.LAreveal = () => $$(".rv:not(.in)").forEach(e => io.observe(e)); LAreveal();
window.LAtoast = t => { const el = $("#toast"); el.textContent = t; el.classList.add("on"); clearTimeout(el._t); el._t = setTimeout(()=>el.classList.remove("on"), 2400); };
/* ραντεβού */
const B = {k:"deep", date:"", t:null, note:""};
const iso = d => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
function drawB(){
  if(!B.date){ const d = new Date(); d.setDate(d.getDate()+1); if(d.getDay()===0) d.setDate(d.getDate()+1); B.date = iso(d); }
  const day = new Date(B.date+"T12:00").getDay(), end = day===6 ? 16 : 21, sl = [];
  if(day !== 0) for(let h = 10; h < end; h++) for(const m of [0,30]){ const busy = (h*7 + m + new Date(B.date).getDate()) % 4 === 0; sl.push({t:`${h}:${m?"30":"00"}`, busy}); }
  $("#drBody").innerHTML = `
    <label class="field"><span>Θεραπεία</span><select id="bk">${LA_T.map(x=>`<option value="${x.k}" ${x.k===B.k?"selected":""}>${x.n}</option>`).join("")}<option value="eval" ${B.k==="eval"?"selected":""}>Αξιολόγηση επιδερμίδας</option></select></label>
    <label class="field"><span>Ημερομηνία</span><input type="date" id="bd" value="${B.date}" min="${iso(new Date())}"></label>
    <div class="field"><span>Ώρα</span>${day===0?`<p class="small">Κυριακή κλειστά. Διαλέξτε άλλη μέρα.</p>`:`<div class="slots">${sl.map(s=>`<button type="button" data-t="${s.t}" ${s.busy?"disabled style='opacity:.35;text-decoration:line-through'":""} class="${B.t===s.t?"on":""}">${s.t}</button>`).join("")}</div>`}</div>
    ${B.note?`<p class="small" style="background:var(--ivory);padding:10px 12px;border-radius:10px">✦ ${B.note}</p>`:""}
    <label class="field"><span>Ονοματεπώνυμο</span><input id="bn" autocomplete="name"></label>
    <label class="field"><span>Κινητό</span><input id="bm" inputmode="tel" autocomplete="tel"></label>
    <p class="err" id="be"></p>
    <button class="btn btn-esp" id="bgo" type="button">Επιβεβαίωση ραντεβού</button>
    <p class="small">Θα λάβετε SMS επιβεβαίωσης και υπενθύμιση. Ή καλέστε στο <a href="tel:${TEL}" style="font-weight:700">${TELV}</a>.</p>`;
  $("#bk").onchange = e => { B.k = e.target.value; };
  $("#bd").onchange = e => { B.date = e.target.value; B.t = null; drawB(); };
  $$(".slots button").forEach(b => b.onclick = () => { B.t = b.dataset.t; $$(".slots button").forEach(x=>x.classList.toggle("on", x===b)); });
  $("#bgo").onclick = () => { const n = $("#bn").value.trim(), m = $("#bm").value.replace(/\D/g,"");
    if(!B.t){ $("#be").textContent = "Διαλέξτε ώρα."; return; } if(!n || m.length < 10){ $("#be").textContent = "Συμπληρώστε ονοματεπώνυμο και κινητό."; return; }
    const tn = B.k==="eval" ? "Αξιολόγηση επιδερμίδας" : LA_T.find(x=>x.k===B.k).n;
    $("#drBody").innerHTML = `<div style="text-align:center;padding:30px 4px"><span class="eye">Ευχαριστούμε</span><h3 style="font-size:34px;margin:14px 0">Σας περιμένουμε, ${n.split(" ")[0].replace(/[<>&]/g,"")}.</h3><p>${tn}<br>${new Date(B.date+"T12:00").toLocaleDateString("el-GR",{weekday:"long",day:"numeric",month:"long"})} · ${B.t}</p><p class="small" style="margin-top:14px">Ερμού 53 · στάση Πλατεία Αριστοτέλους. (demo: δεν στέλνεται τίποτα)</p><button class="btn btn-line" id="bag" style="margin-top:22px">Νέο ραντεβού</button></div>`;
    $("#bag").onclick = () => { B.t = null; drawB(); }; };
}
window.LAbook = (o = {}) => { Object.assign(B, {note:""}, o); drawB(); $("#drawer").classList.add("on"); $("#scrim").classList.add("on"); };
const close = () => { $("#drawer").classList.remove("on"); $("#scrim").classList.remove("on"); $("#lb").classList.remove("on"); };
document.addEventListener("click", e => { const b = e.target.closest("[data-book]"); if(b){ e.preventDefault(); $("#mmenu").classList.remove("on"); LAbook(b.dataset.k ? {k:b.dataset.k} : {}); return; }
  const z = e.target.closest(".zoom"); if(z){ const im = z.querySelector("img") || z; $("#lbImg").src = im.src; $("#lbImg").alt = im.alt; $("#lb").classList.add("on"); } });
$("#drX").onclick = close; $("#scrim").onclick = close; $("#lbX").onclick = close; $("#lb").onclick = e => { if(e.target.id === "lb") close(); };
addEventListener("keydown", e => { if(e.key === "Escape"){ close(); $("#mmenu").classList.remove("on"); } });
$("#notesToggle").onclick = () => { const on = document.documentElement.classList.toggle("notes"); try{ localStorage.setItem("la-notes", on?"on":"off"); }catch(e){} };
})();
