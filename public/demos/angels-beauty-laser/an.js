/* Angels Beauty & Laser · OpenSite demo · κοινά + θεραπείες */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const page = document.body.dataset.page || "home";
const TEL = "+302317009911", TELV = "2317 009 911", ADDR = "Λεωφ. Μίκη Θεοδωράκη 205, Σταυρούπολη";
const IG = "https://www.instagram.com/angels_beauty_and_laser_skg/";
// Τιμές μόνο όσες έχουν δημοσιεύσει στα posts τους
window.AN_T = [
  {k:"reset",c:"face",n:"Angels Skin Reset",p:60,sig:1,d:"Signature θεραπεία: βαθύς καθαρισμός, detox μάσκα, δερμοαπόξεση με διαμάντι, φωτοθεραπεία, μάσκα βαθιάς ενυδάτωσης."},
  {k:"clean",c:"face",n:"Βαθύς καθαρισμός & ενυδάτωση",p:50,d:"Καθαρή, λεία, ενυδατωμένη επιδερμίδα."},
  {k:"diamond",c:"face",n:"Δερμοαπόξεση με διαμάντι",p:30,d:"Απομάκρυνση νεκρών κυττάρων για πιο λεία υφή και λάμψη."},
  {k:"eyes",c:"face",n:"Μεσοθεραπεία ματιών",d:"Ενυδάτωση, σφριγηλότητα και ελαστικότητα γύρω από τα μάτια, λιγότερες λεπτές γραμμές."},
  {k:"presso",c:"body",n:"Πρεσσοθεραπεία · 5 επισκέψεις",p:50,d:"Ανάλαφρα πόδια, αναζωογόνηση και χαλάρωση. Ένα πραγματικό wellness break."},
  {k:"laser",c:"laser",n:"Αποτρίχωση laser",d:"Σύγχρονος εξοπλισμός για αποτελεσματική και ασφαλή αποτρίχωση, για εκείνη και για εκείνον."}
];
const NAV = [["treatments.html","Θεραπείες & τιμές","tr"],["giftcard.html","Gift card","gift"]];
document.body.insertAdjacentHTML("afterbegin", `
<header class="hdr" id="hdr"><div class="wrap">
  <a class="brand" href="demo.html"><b>Angels</b><small>beauty & laser</small></a>
  <nav class="nav"><a href="demo.html" class="${page==="home"?"on":""}">Αρχική</a>${NAV.map(([h,t,k])=>`<a href="${h}" class="${k===page?"on":""}">${t}</a>`).join("")}<a href="demo.html#visit">Επικοινωνία</a></nav>
  <div style="display:flex;gap:6px;align-items:center"><a class="btn btn-gold" href="demo.html#book"><span class="t">Ραντεβού</span><span aria-hidden="true">✦</span></a><button class="burger" id="burger" aria-label="Μενού"><span></span><span></span></button></div>
</div></header>
<div class="mmenu" id="mmenu"><button class="x" id="mx" aria-label="Κλείσιμο">×</button><div class="wrap">
  <a class="l" href="demo.html">Αρχική</a>${NAV.map(([h,t])=>`<a class="l" href="${h}">${t}</a>`).join("")}<a class="l" href="demo.html#visit">Επικοινωνία</a>
  <p style="margin-top:24px">${ADDR}<br><a href="tel:${TEL}">${TELV}</a></p>
</div></div>`);
document.body.insertAdjacentHTML("beforeend", `
<footer class="foot"><div class="wrap">
  <div class="foot-grid">
    <div><p style="font:italic 400 40px/1 var(--serif);color:var(--gold2)">Angels</p><p style="margin-top:10px">Φροντίδα · Λάμψη · Ανανέωση. Beauty & laser experts στη Σταυρούπολη.</p></div>
    <div><h4>Επισκεφθείτε μας</h4><ul><li>${ADDR}</li><li><a href="tel:${TEL}">${TELV}</a></li><li class="ph" data-note="Ενδεικτικό ωράριο">Δευ–Παρ 10:00–21:00 · Σάβ 10:00–15:00</li></ul></div>
    <div><h4>Social</h4><ul><li><a href="${IG}" target="_blank" rel="noopener">Instagram</a></li><li><a href="giftcard.html">Angels Gift Card</a></li></ul></div>
  </div>
  <div class="foot-bottom"><span>© ${new Date().getFullYear()} Angels Beauty & Laser</span><span>Demo από <a href="https://opensite.gr" target="_blank" rel="noopener">OpenSite</a></span></div>
</div></footer>
<div class="mbar"><a class="btn" href="tel:${TEL}" style="background:#fff">Κλήση</a><a class="btn btn-gold" href="giftcard.html">🎁 Gift card</a></div>
<div class="lb" id="lb"><button class="x" id="lbX" aria-label="Κλείσιμο">×</button><img id="lbImg" alt=""></div>
<div class="toast" id="toast"></div>
<button class="notes-toggle" id="notesToggle" type="button">Σημειώσεις demo</button>`);
const hdr = $("#hdr"), solid = () => hdr.classList.toggle("solid", scrollY > 30); solid(); addEventListener("scroll", solid, {passive:true});
$("#burger").onclick = () => $("#mmenu").classList.add("on"); $("#mx").onclick = () => $("#mmenu").classList.remove("on");
$$("#mmenu a").forEach(a => a.addEventListener("click", () => $("#mmenu").classList.remove("on")));
const io = new IntersectionObserver(e => e.forEach(x => { if(x.isIntersecting){ x.target.classList.add("in"); io.unobserve(x.target);} }), {threshold:.08});
window.ANreveal = () => $$(".rv:not(.in)").forEach(e => io.observe(e)); ANreveal();
window.ANtoast = t => { const el = $("#toast"); el.textContent = t; el.classList.add("on"); clearTimeout(el._t); el._t = setTimeout(()=>el.classList.remove("on"), 2400); };
document.addEventListener("click", e => { const z = e.target.closest(".zoom"); if(!z) return; const im = z.querySelector("img") || z; $("#lbImg").src = im.src; $("#lbImg").alt = im.alt; $("#lb").classList.add("on"); });
const close = () => $("#lb").classList.remove("on"); $("#lbX").onclick = close; $("#lb").onclick = e => { if(e.target.id === "lb") close(); };
addEventListener("keydown", e => { if(e.key === "Escape"){ close(); $("#mmenu").classList.remove("on"); } });
$("#notesToggle").onclick = () => { const on = document.documentElement.classList.toggle("notes"); try{ localStorage.setItem("an-notes", on?"on":"off"); }catch(e){} };
})();
