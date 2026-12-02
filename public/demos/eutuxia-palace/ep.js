/* Eutuxia Palace · OpenSite demo · shared header/footer/calendar/lightbox */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const page = document.body.dataset.page || "home";
const IG = "https://www.instagram.com/eutuxiapalace/";
const NAV = [["demo.html#xoros","Ο χώρος","x"],["demo.html#ekdiloseis","Εκδηλώσεις","e"],["gallery.html","Στιγμές","gallery"],["contact.html","Διαθεσιμότητα","contact"]];

document.body.insertAdjacentHTML("afterbegin", `
<header class="hdr" id="hdr"><div class="wrap">
  <a class="brand" href="demo.html"><b>Eutuxia Palace</b><small>Wedding & Event Center · Χανιά</small></a>
  <nav class="nav">${NAV.map(([h,t,k])=>`<a href="${h}" class="${k===page?"on":""}">${t}</a>`).join("")}</nav>
  <div class="hdr-cta"><a class="btn btn-gold" href="contact.html" style="padding:13px 20px">Ελέγξτε ημερομηνία</a><button class="burger" id="burger" aria-label="Μενού"><span></span><span></span></button></div>
</div></header>
<div class="mmenu" id="mmenu"><button class="x" id="mx" aria-label="Κλείσιμο">×</button><div class="wrap">
  <a class="l" href="demo.html">Αρχική</a>${NAV.map(([h,t])=>`<a class="l" href="${h}">${t}</a>`).join("")}
  <a class="btn btn-gold" href="contact.html" style="margin-top:26px;width:100%">Ελέγξτε την ημερομηνία σας</a>
</div></div>`);

document.body.insertAdjacentHTML("beforeend", `
<footer class="foot"><div class="wrap">
  <div class="foot-grid">
    <div><p class="h3" style="max-width:20ch">Όχι απλώς μια είσοδος. <em>Μια στιγμή.</em></p><p class="small" style="margin-top:12px">Χώρος δεξιώσεων και μουσικών εκδηλώσεων στα Χανιά. Γάμοι, βαπτίσεις, πάρτι και εταιρικές βραδιές.</p></div>
    <div><h4>Ο χώρος</h4><ul><li><a href="demo.html#xoros">Αίθουσα & πίστα</a></li><li><a href="demo.html#ekdiloseis">Εκδηλώσεις</a></li><li><a href="gallery.html">Στιγμές</a></li><li><a href="demo.html#synergates">Συνεργάτες</a></li></ul></div>
    <div><h4>Επικοινωνία</h4><ul><li class="ph" data-note="Διεύθυνση & τηλέφωνο από τον πελάτη">Χανιά, Κρήτη</li><li class="ph" data-note="Ενδεικτικό">28210 00000</li><li><a href="${IG}" target="_blank" rel="noopener">Instagram @eutuxiapalace</a></li></ul></div>
    <div><h4>Επόμενο βήμα</h4><ul><li>Ελέγξτε τη διαθεσιμότητα και κλείστε μια ξενάγηση στον χώρο.</li><li><a class="btn btn-line" href="contact.html" style="margin-top:8px;padding:12px 18px">Ξενάγηση</a></li></ul></div>
  </div>
  <div class="big-name">Eutuxia Palace</div>
  <div class="foot-bottom"><span>© ${new Date().getFullYear()} Eutuxia Palace · Χανιά</span><span>Demo από <a href="https://opensite.gr" target="_blank" rel="noopener">OpenSite</a></span></div>
</div></footer>
<div class="mcta"><a class="btn btn-gold" href="contact.html">Ελέγξτε την ημερομηνία σας</a></div>
<div class="lb" id="lb"><button id="lbP" style="left:10px">‹</button><img id="lbI" alt=""><button id="lbN" style="right:10px">›</button><button id="lbX" style="top:10px;right:10px">×</button></div>
<button class="notes-toggle" id="notesToggle" type="button">Σημειώσεις demo</button>`);

const hdr = $("#hdr"); const solid = () => hdr.classList.toggle("solid", scrollY > 40 || page !== "home");
addEventListener("scroll", solid, {passive:true}); solid();
$("#burger").onclick = () => $("#mmenu").classList.add("on"); $("#mx").onclick = () => $("#mmenu").classList.remove("on");
$$("#mmenu a").forEach(a => a.addEventListener("click", () => $("#mmenu").classList.remove("on")));
const io = new IntersectionObserver(e => e.forEach(x => { if(x.isIntersecting){ x.target.classList.add("in"); io.unobserve(x.target);} }), {threshold:.1});
window.EPreveal = () => $$(".rv:not(.in)").forEach(e => io.observe(e)); EPreveal();

/* lightbox */
let L = [], li = 0;
window.EPlightbox = sel => { L = $$(sel); L.forEach((im,i) => { im.style.cursor = "zoom-in"; im.onclick = () => show(i); }); };
const show = i => { li = (i + L.length) % L.length; $("#lbI").src = L[li].currentSrc || L[li].src; $("#lb").classList.add("on"); };
$("#lbN").onclick = e => { e.stopPropagation(); show(li+1); }; $("#lbP").onclick = e => { e.stopPropagation(); show(li-1); };
$("#lbX").onclick = () => $("#lb").classList.remove("on"); $("#lb").onclick = e => { if(e.target.id==="lb") $("#lb").classList.remove("on"); };
addEventListener("keydown", e => { if(!$("#lb").classList.contains("on")) return; if(e.key==="Escape") $("#lb").classList.remove("on"); if(e.key==="ArrowRight") show(li+1); if(e.key==="ArrowLeft") show(li-1); });

/* availability calendar: booked dates are a demo pattern (most summer Saturdays taken) */
const MN = ["Ιανουάριος","Φεβρουάριος","Μάρτιος","Απρίλιος","Μάιος","Ιούνιος","Ιούλιος","Αύγουστος","Σεπτέμβριος","Οκτώβριος","Νοέμβριος","Δεκέμβριος"];
const MNg = ["Ιανουαρίου","Φεβρουαρίου","Μαρτίου","Απριλίου","Μαΐου","Ιουνίου","Ιουλίου","Αυγούστου","Σεπτεμβρίου","Οκτωβρίου","Νοεμβρίου","Δεκεμβρίου"];
const DN = ["Κυριακή","Δευτέρα","Τρίτη","Τετάρτη","Πέμπτη","Παρασκευή","Σάββατο"];
function status(d){
  const w = d.getDay(), m = d.getMonth(), n = d.getDate(), high = m>=4 && m<=9;
  const h = (n*7 + m*13) % 10;
  if(w===6) return high ? (h<8?"booked":"few") : (h<4?"booked":(h<6?"few":"free"));
  if(w===0) return high ? (h<6?"booked":"few") : (h<2?"booked":"free");
  if(w===5) return high && h<4 ? "booked" : (h<2?"few":"free");
  return h<1 ? "booked" : "free";
}
window.EPcalendar = (root, onPick) => {
  const today = new Date(); today.setHours(0,0,0,0);
  let cur = new Date(today.getFullYear(), today.getMonth(), 1), sel = null;
  root.innerHTML = `<div class="cal-head"><button data-m="-1" aria-label="Προηγούμενος μήνας">‹</button><b></b><button data-m="1" aria-label="Επόμενος μήνας">›</button></div><div class="cal-grid"></div>
    <div class="legend"><span><i style="background:rgba(255,255,255,.08)"></i>Διαθέσιμη</span><span><i style="background:#e3a35c;border-radius:50%"></i>Λίγες ώρες ελεύθερες</span><span><i style="background:transparent;box-shadow:inset 0 0 0 1px #6b6157"></i>Κλεισμένη</span></div>
    <div class="cal-res"></div>`;
  const draw = () => {
    $("b", root).textContent = `${MN[cur.getMonth()]} ${cur.getFullYear()}`;
    const first = (cur.getDay()+6)%7, days = new Date(cur.getFullYear(), cur.getMonth()+1, 0).getDate();
    let h = ["Δε","Τρ","Τε","Πε","Πα","Σα","Κυ"].map(x=>`<span>${x}</span>`).join("") + "<i></i>".repeat(first);
    for(let i=1;i<=days;i++){ const d = new Date(cur.getFullYear(), cur.getMonth(), i); const st = d < today ? "past" : status(d);
      h += `<button data-d="${i}" class="${st} ${sel && +sel===+d ? "sel":""}" ${st==="past"||st==="booked"?"disabled":""}>${i}</button>`; }
    $(".cal-grid", root).innerHTML = h;
    $$(".cal-grid button:not([disabled])", root).forEach(b => b.onclick = () => { sel = new Date(cur.getFullYear(), cur.getMonth(), +b.dataset.d); draw(); result(); });
  };
  const result = () => { const r = $(".cal-res", root), st = status(sel);
    const s = `${DN[sel.getDay()]} ${sel.getDate()} ${MNg[sel.getMonth()]} ${sel.getFullYear()}`;
    r.innerHTML = st==="few" ? `✦ <b>${s}</b>: <b style="color:#e3a35c">σχεδόν κλεισμένη</b>. Υπάρχει ακόμα διαθεσιμότητα, αλλά βιαστείτε.` : `✦ <b>${s}</b>: <b style="color:var(--gold2)">διαθέσιμη</b>! Κλείστε μια ξενάγηση για να δείτε τον χώρο από κοντά.`;
    r.classList.add("on"); onPick && onPick(sel, s, st); };
  $$(".cal-head button", root).forEach(b => b.onclick = () => { const n = new Date(cur.getFullYear(), cur.getMonth()+ +b.dataset.m, 1); if(n >= new Date(today.getFullYear(), today.getMonth(), 1)) { cur = n; draw(); } });
  draw();
};

$("#notesToggle").onclick = () => { const on = document.documentElement.classList.toggle("notes"); try{ localStorage.setItem("ep-notes", on?"on":"off"); }catch(e){} };
})();
