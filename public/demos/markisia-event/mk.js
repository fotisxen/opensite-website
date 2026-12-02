/* Markisia Event · OpenSite demo · shared header/footer/lightbox */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const page = document.body.dataset.page || "home";
const IG = "https://www.instagram.com/markisia_event/";
const NAV = [["demo.html#ekdiloseis","Εκδηλώσεις","e"],["portfolio.html","Έργα","portfolio"],["demo.html#eidi","Μπομπονιέρες & λαμπάδες","p"],["plan.html","Σχεδίασε τη γιορτή σου","plan"]];

document.body.insertAdjacentHTML("afterbegin", `
<header class="hdr" id="hdr"><div class="wrap">
  <a class="brand" href="demo.html"><span class="mk"><span>M</span></span><span><b>MARKISIA</b><small>Event Planning · Χανιά</small></span></a>
  <nav class="nav">${NAV.map(([h,t,k])=>`<a href="${h}" class="${k===page?"on":""}">${t}</a>`).join("")}</nav>
  <div class="hdr-cta"><a class="btn btn-ink" href="plan.html" style="padding:13px 20px">Ζήτα πρόταση</a><button class="burger" id="burger" aria-label="Μενού"><span></span><span></span></button></div>
</div></header>
<div class="mmenu" id="mmenu"><button class="x" id="mx" aria-label="Κλείσιμο">×</button><div class="wrap">
  <a class="l" href="demo.html">Αρχική</a>${NAV.map(([h,t])=>`<a class="l" href="${h}">${t}</a>`).join("")}
  <a class="btn btn-rose" href="plan.html" style="margin-top:24px;width:100%">Σχεδίασε τη γιορτή σου</a>
</div></div>`);

document.body.insertAdjacentHTML("beforeend", `
<footer class="foot"><div class="wrap">
  <div class="foot-grid">
    <div><p class="h3" style="color:#fff;max-width:22ch">Made with love, <em style="color:var(--blush)">designed with elegance.</em></p><p class="small" style="color:#bdb3a7;margin-top:12px">Στολισμός και διοργάνωση για γάμους, βαπτίσεις, πάρτι και gender reveal στα Χανιά.</p></div>
    <div><h4>Εκδηλώσεις</h4><ul><li>Γάμος</li><li>Βάπτιση</li><li>Πάρτι & γενέθλια</li><li>Gender reveal · Welcome baby</li></ul></div>
    <div><h4>Είδη</h4><ul><li>Μπομπονιέρες</li><li>Λαμπάδες</li><li>Βαπτιστικά</li><li>Μαρτάκια</li></ul></div>
    <div><h4>Επικοινωνία</h4><ul><li>Χανιά, Κρήτη</li><li class="ph" data-note="Τηλέφωνο από την πελάτισσα">69x xxx xxxx</li><li><a href="${IG}" target="_blank" rel="noopener">Instagram @markisia_event</a></li></ul></div>
  </div>
  <div class="foot-bottom"><span>© ${new Date().getFullYear()} Markisia Event Planning</span><span>Demo από <a href="https://opensite.gr" target="_blank" rel="noopener">OpenSite</a></span></div>
</div></footer>
<div class="mcta"><a class="btn btn-rose" href="plan.html">Σχεδίασε τη γιορτή σου</a></div>
<div class="lb" id="lb"><button id="lbP" style="left:10px">‹</button><img id="lbI" alt=""><button id="lbN" style="right:10px">›</button><button id="lbX" style="top:10px;right:10px">×</button></div>
<button class="notes-toggle" id="notesToggle" type="button">Σημειώσεις demo</button>`);

const hdr = $("#hdr"); const solid = () => hdr.classList.toggle("solid", scrollY > 40 || page !== "home");
addEventListener("scroll", solid, {passive:true}); solid();
$("#burger").onclick = () => $("#mmenu").classList.add("on"); $("#mx").onclick = () => $("#mmenu").classList.remove("on");
$$("#mmenu a").forEach(a => a.addEventListener("click", () => $("#mmenu").classList.remove("on")));
const io = new IntersectionObserver(e => e.forEach(x => { if(x.isIntersecting){ x.target.classList.add("in"); io.unobserve(x.target);} }), {threshold:.1});
window.MKreveal = () => $$(".rv:not(.in)").forEach(e => io.observe(e)); MKreveal();
let L = [], li = 0;
window.MKlightbox = sel => { L = $$(sel); L.forEach((im,i) => { im.style.cursor = "zoom-in"; im.onclick = () => show(i); }); };
const show = i => { li = (i + L.length) % L.length; $("#lbI").src = L[li].src; $("#lb").classList.add("on"); };
$("#lbN").onclick = e => { e.stopPropagation(); show(li+1); }; $("#lbP").onclick = e => { e.stopPropagation(); show(li-1); };
$("#lbX").onclick = () => $("#lb").classList.remove("on"); $("#lb").onclick = e => { if(e.target.id==="lb") $("#lb").classList.remove("on"); };
addEventListener("keydown", e => { if(!$("#lb").classList.contains("on")) return; if(e.key==="Escape") $("#lb").classList.remove("on"); if(e.key==="ArrowRight") show(li+1); if(e.key==="ArrowLeft") show(li-1); });
$("#notesToggle").onclick = () => { const on = document.documentElement.classList.toggle("notes"); try{ localStorage.setItem("mk-notes", on?"on":"off"); }catch(e){} };
})();
