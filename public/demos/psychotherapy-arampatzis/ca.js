/* Χρήστος Αραμπατζής · OpenSite demo · κοινά + εκδηλώσεις */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const page = document.body.dataset.page || "home";
const TEL = "+306944528509", TELV = "6944 528 509", MAIL = "11startlife@gmail.com", ADDR = "Καπετάν Γκόνη 4 (Σοφούλη), Καλαμαριά";
const IG = "https://www.instagram.com/psychotherapy_arampatzis/", YT = "https://www.youtube.com/channel/UCSsYfPD2SdRlHYDEKZGqg1g";
// Εκδηλώσεις από τα posts του (2026)
window.CA_E = [
  {d:"2026-05-10",t:"17:00–21:00",n:"Περιοριστικές πεποιθήσεις",k:"seminar",p:25,img:"jar-poster",x:"Πώς δημιουργούνται, πώς ανακαλύπτονται, πώς αλλάζουν. 50% έκπτωση έως 30 ετών."},
  {d:"2026-05-23",t:"17:00–21:00",n:"Διαχείριση άγχους, στρες & χρόνου",k:"seminar",p:25,img:"stress-poster",x:"Πρακτικές συνήθειες, τεχνικές αποφόρτισης και καλύτερη διαχείριση χρόνου."},
  {d:"2026-09-16",t:"17:00–21:00",n:"Εργαστήριο Συστημικής Αναπαράστασης",k:"systemic",p:30,who:"Αγάπη Αλεξομανωλάκη",x:"«Όταν βλέπεις το σύστημα διαφορετικά, ίσως αρχίσεις να βλέπεις και τον εαυτό σου διαφορετικά.»"},
  {d:"2026-09-19",t:"18:00–20:00",n:"Η κρυφή ατζέντα των συναισθημάτων",k:"free",p:0,x:"Γιατί νιώθεις όσα νιώθεις και τι πραγματικά σου ζητούν να αλλάξεις."},
  {d:"2026-09-26",t:"18:00–20:00",n:"Κόπος ή τρόπος;",k:"online",p:0,x:"Από τον αυτόματο πιλότο της πίεσης στην ουσιαστική ισορροπία. Online μέσω Zoom."},
  {d:"2026-10-21",t:"17:00–21:00",n:"Εργαστήριο Συστημικής Αναπαράστασης",k:"systemic",p:30,who:"Αγάπη Αλεξομανωλάκη",x:"Με τη συντονίστρια συστημικών αναπαραστάσεων."},
  {d:"2026-10-24",t:"18:00–20:00",n:"Μοναξιά ή μοναχικότητα;",k:"free",p:0,x:"Όταν αισθανόμαστε μόνοι ανάμεσα σε ανθρώπους."},
  {d:"2026-10-31",t:"18:00–21:00",n:"Αναβλητικότητα: ο αόρατος σαμποτέρ",k:"seminar",p:30,x:"Γιατί ενώ ξέρω τι πρέπει να κάνω, δεν το κάνω;"},
  {d:"2026-11-07",t:"19:00–21:00",n:"Ψυχοθεραπεία ΤΕΛΟΣ! Ζήτω τα social και το AI!",k:"free",p:0,x:"Δωρεάν ομιλία ψυχικής υγείας."},
  {d:"2026-11-28",t:"18:00–21:00",n:"Περιοριστικές πεποιθήσεις",k:"seminar",p:30,img:"beliefs-poster",x:"«Μήπως δεν σε περιορίζει η ζωή, αλλά όσα πιστεύεις γι’ αυτήν;»"},
  {d:"2026-12-12",t:"18:00–20:00",n:"Δωρεάν ομιλία Δεκεμβρίου",k:"free",p:0,ph:1,x:"Το θέμα ανακοινώνεται σύντομα."},
  {d:"2026-12-19",t:"18:00–21:00",n:"Βιωματικό σεμινάριο Δεκεμβρίου",k:"seminar",p:30,ph:1,x:"Το θέμα ανακοινώνεται σύντομα."}
];
const NAV = [["events.html","Σεμινάρια & ομιλίες","ev"],["contact.html","Ραντεβού","ct"]];
document.body.insertAdjacentHTML("afterbegin", `
<header class="hdr"><div class="wrap">
  <a class="brand" href="demo.html"><span class="tree" aria-hidden="true">✿</span><span><b>Χρήστος Αραμπατζής</b><small>Πολυχώρος Ψυχικής Υγείας · Καλαμαριά</small></span></a>
  <nav class="nav"><a href="demo.html" class="${page==="home"?"on":""}">Αρχική</a><a href="demo.html#services">Υπηρεσίες</a>${NAV.map(([h,t,k])=>`<a href="${h}" class="${k===page?"on":""}">${t}</a>`).join("")}</nav>
  <div style="display:flex;gap:6px;align-items:center"><a class="btn btn-sun" href="contact.html"><span class="t">Κλείστε συνάντηση</span><span aria-hidden="true">→</span></a><button class="burger" id="burger" aria-label="Μενού"><span></span><span></span></button></div>
</div></header>
<div class="mmenu" id="mmenu"><button class="x" id="mx" aria-label="Κλείσιμο">×</button><div class="wrap">
  <a class="l" href="demo.html">Αρχική</a><a class="l" href="demo.html#services">Υπηρεσίες</a>${NAV.map(([h,t])=>`<a class="l" href="${h}">${t}</a>`).join("")}
  <p style="margin-top:24px">${ADDR}<br><a href="tel:${TEL}">${TELV}</a></p>
</div></div>`);
document.body.insertAdjacentHTML("beforeend", `
<footer class="foot"><div class="wrap">
  <div class="foot-grid">
    <div><p style="font:600 28px/1.2 var(--serif);color:#fff">«Η επανεκκίνηση<br><em style="color:var(--sun2)">ξεκινά από εσένα.</em>»</p></div>
    <div><h4>Πολυχώρος Ψυχικής Υγείας</h4><ul><li>${ADDR}</li><li><a href="tel:${TEL}">${TELV}</a></li><li><a href="mailto:${MAIL}">${MAIL}</a></li></ul></div>
    <div><h4>Online</h4><ul><li><a href="${YT}" target="_blank" rel="noopener">YouTube</a></li><li><a href="${IG}" target="_blank" rel="noopener">Instagram</a></li><li><a href="events.html#restart">RESTART MYSELF</a></li></ul></div>
  </div>
  <p class="help">Σε κρίση ή κίνδυνο: καλέστε το <b>1018</b> (Γραμμή Παρέμβασης για την Αυτοκτονία) ή το <b>112</b>.</p>
  <div class="foot-bottom"><span>© ${new Date().getFullYear()} Χρήστος Αραμπατζής</span><span>Demo από <a href="https://opensite.gr" target="_blank" rel="noopener">OpenSite</a></span></div>
</div></footer>
<div class="mbar"><a class="btn" href="tel:${TEL}" style="background:#fff">Κλήση</a><a class="btn btn-sun" href="events.html">Επόμενα σεμινάρια</a></div>
<div class="lb" id="lb"><button class="x" id="lbX" aria-label="Κλείσιμο">×</button><img id="lbImg" alt=""></div>
<div class="toast" id="toast"></div>
<button class="notes-toggle" id="notesToggle" type="button">Σημειώσεις demo</button>`);
$("#burger").onclick = () => $("#mmenu").classList.add("on"); $("#mx").onclick = () => $("#mmenu").classList.remove("on");
$$("#mmenu a").forEach(a => a.addEventListener("click", () => $("#mmenu").classList.remove("on")));
const io = new IntersectionObserver(e => e.forEach(x => { if(x.isIntersecting){ x.target.classList.add("in"); io.unobserve(x.target);} }), {threshold:.08});
window.CAreveal = () => $$(".rv:not(.in)").forEach(e => io.observe(e)); CAreveal();
window.CAtoast = t => { const el = $("#toast"); el.textContent = t; el.classList.add("on"); clearTimeout(el._t); el._t = setTimeout(()=>el.classList.remove("on"), 2400); };
document.addEventListener("click", e => { const z = e.target.closest(".zoom"); if(!z) return; const im = z.querySelector("img") || z; $("#lbImg").src = im.src; $("#lbImg").alt = im.alt; $("#lb").classList.add("on"); });
const close = () => $("#lb").classList.remove("on"); $("#lbX").onclick = close; $("#lb").onclick = e => { if(e.target.id === "lb") close(); };
addEventListener("keydown", e => { if(e.key === "Escape"){ close(); $("#mmenu").classList.remove("on"); } });
$("#notesToggle").onclick = () => { const on = document.documentElement.classList.toggle("notes"); try{ localStorage.setItem("ca-notes", on?"on":"off"); }catch(e){} };
})();
