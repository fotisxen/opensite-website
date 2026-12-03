/* Δωροθέα Λαζαρίδου · OpenSite demo · κοινά: header, menu, footer */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const page = document.body.dataset.page || "home";
const TEL = "+302310533705", TELV = "2310 533 705", MAIL = "doralaz.therapy@gmail.com", ADDR = "Βίκτωρος Ουγκώ 14, Θεσσαλονίκη 546 24";
const IG = "https://www.instagram.com/psycho_therapy_office/";
const NAV = [["groups.html","Ομάδα & workshops","groups"],["contact.html","Ραντεβού","contact"]];
const leaf = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M5 19c8 0 14-6 14-14C11 5 5 11 5 19z"/><path d="M5 19l8-8"/></svg>`;
document.body.insertAdjacentHTML("afterbegin", `
<header class="hdr" id="hdr"><div class="wrap">
  <a class="brand" href="demo.html"><span class="lg">${leaf}</span><span><b>Δωροθέα Λαζαρίδου</b><small>Σύμβουλος Ψυχικής Υγείας · Ψυχοθεραπεύτρια</small></span></a>
  <nav class="nav"><a href="demo.html" class="${page==="home"?"on":""}">Αρχική</a><a href="demo.html#about">Σχετικά</a>${NAV.map(([h,t,k])=>`<a href="${h}" class="${k===page?"on":""}">${t}</a>`).join("")}</nav>
  <div style="display:flex;gap:6px;align-items:center"><a class="btn btn-sage" href="contact.html"><span class="t">Κλείστε ραντεβού</span><span aria-hidden="true">→</span></a><button class="burger" id="burger" aria-label="Μενού"><span></span><span></span></button></div>
</div></header>
<div class="mmenu" id="mmenu"><button class="x" id="mx" aria-label="Κλείσιμο">×</button><div class="wrap">
  <a class="l" href="demo.html">Αρχική</a><a class="l" href="demo.html#about">Σχετικά</a>${NAV.map(([h,t])=>`<a class="l" href="${h}">${t}</a>`).join("")}
  <p style="margin-top:26px">${ADDR}<br><a href="tel:${TEL}">${TELV}</a></p>
</div></div>`);
document.body.insertAdjacentHTML("beforeend", `
<footer class="foot"><div class="wrap">
  <div class="foot-grid">
    <div><p style="font:400 28px/1.25 var(--serif);color:#fff">«Ζεστασιά, φροντίδα, αγκαλιά.»</p><p style="margin-top:10px">Ψυχοθεραπεία ενηλίκων, ζευγαριών και ομάδων. Δια ζώσης και online.</p></div>
    <div><h4>Γραφείο</h4><ul><li>${ADDR}</li><li><a href="https://maps.google.com/?q=Βίκτωρος+Ουγκώ+14+Θεσσαλονίκη" target="_blank" rel="noopener">Οδηγίες →</a></li><li class="ph" data-note="Ενδεικτικό ωράριο">Δευ–Παρ κατόπιν ραντεβού</li></ul></div>
    <div><h4>Επικοινωνία</h4><ul><li><a href="tel:${TEL}">${TELV}</a></li><li><a href="mailto:${MAIL}">${MAIL}</a></li><li><a href="${IG}" target="_blank" rel="noopener">Instagram</a></li></ul></div>
  </div>
  <p class="help">Αν βρίσκεστε σε κρίση ή κίνδυνο, καλέστε το <b>1018</b> (Γραμμή Παρέμβασης για την Αυτοκτονία) ή το <b>112</b>.</p>
  <div class="foot-bottom"><span>© ${new Date().getFullYear()} Δωροθέα Λαζαρίδου · Ψυχοθεραπεία</span><span>Demo από <a href="https://opensite.gr" target="_blank" rel="noopener">OpenSite</a></span></div>
</div></footer>
<div class="mbar"><a class="btn" href="tel:${TEL}" style="background:#fff">Κλήση</a><a class="btn btn-sage" href="contact.html">Κλείστε ραντεβού</a></div>
<div class="toast" id="toast"></div>
<button class="notes-toggle" id="notesToggle" type="button">Σημειώσεις demo</button>`);
const hdr = $("#hdr"), solid = () => hdr.classList.toggle("solid", scrollY > 30); solid(); addEventListener("scroll", solid, {passive:true});
$("#burger").onclick = () => $("#mmenu").classList.add("on"); $("#mx").onclick = () => $("#mmenu").classList.remove("on");
$$("#mmenu a").forEach(a => a.addEventListener("click", () => $("#mmenu").classList.remove("on")));
const io = new IntersectionObserver(e => e.forEach(x => { if(x.isIntersecting){ x.target.classList.add("in"); io.unobserve(x.target);} }), {threshold:.08});
$$(".rv").forEach(e => io.observe(e));
window.DLtoast = t => { const el = $("#toast"); el.textContent = t; el.classList.add("on"); clearTimeout(el._t); el._t = setTimeout(()=>el.classList.remove("on"), 2400); };
addEventListener("keydown", e => { if(e.key === "Escape") $("#mmenu").classList.remove("on"); });
$("#notesToggle").onclick = () => { const on = document.documentElement.classList.toggle("notes"); try{ localStorage.setItem("dl-notes", on?"on":"off"); }catch(e){} };
})();
