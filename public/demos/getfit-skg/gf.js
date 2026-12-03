/* GET FIT · OpenSite demo · κοινά + τιμοκατάλογος */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const page = document.body.dataset.page || "home";
const TEL = "+302316076332", TELV = "2316 076 332", ADDR = "Προέκταση Μαιάνδρου 43, Εύοσμος";
const IG = "https://www.instagram.com/getfit_skg/";
// Από τους τιμοκαταλόγους Pilates Reformer & WOD Group που δημοσίευσαν (τιμή μέλους / νέου μέλους)
window.GF_P = {
  pilates:{n:"Pilates Reformer", packs:[[5,45,55,50],[10,75,85,80],[15,95,105,120],[30,169,180,180]]},
  wod:{n:"WOD Group", packs:[[1,10,12,30],[4,28,36,30],[8,55,65,30],[12,69,78,30],[16,89,99,30],[20,99,110,30]]}
};
const NAV = [["packages.html","Πακέτα","pk"],["games.html","Get Fit Games","games"]];
document.body.insertAdjacentHTML("afterbegin", `
<header class="hdr" id="hdr"><div class="wrap">
  <a class="brand" href="demo.html">get<i>fit</i></a>
  <nav class="nav"><a href="demo.html" class="${page==="home"?"on":""}">Home</a><a href="demo.html#programs">Προγράμματα</a>${NAV.map(([h,t,k])=>`<a href="${h}" class="${k===page?"on":""}">${t}</a>`).join("")}</nav>
  <div style="display:flex;gap:8px;align-items:center"><a class="btn btn-t" href="packages.html#trial"><span class="tx">Δωρεάν δοκιμή</span><span aria-hidden="true">⚡</span></a><button class="burger" id="burger" aria-label="Μενού"><span></span><span></span></button></div>
</div></header>
<div class="mmenu" id="mmenu"><button class="x" id="mx" aria-label="Κλείσιμο">×</button><div class="wrap">
  <a class="l" href="demo.html">Home</a><a class="l" href="demo.html#programs">Προγράμματα</a>${NAV.map(([h,t])=>`<a class="l" href="${h}">${t}</a>`).join("")}
  <p style="margin-top:24px;font-weight:700">${ADDR}<br><a href="tel:${TEL}">${TELV}</a></p>
</div></div>`);
document.body.insertAdjacentHTML("beforeend", `
<footer class="foot"><div class="wrap">
  <div class="foot-grid">
    <div><p style="font:900 italic 46px/.95 var(--disp);text-transform:uppercase;color:#fff">No excuses.<br><span class="t">Just results.</span></p></div>
    <div><h4>Βρες μας</h4><ul><li>${ADDR}</li><li><a href="tel:${TEL}">${TELV}</a></li><li class="ph" data-note="Ενδεικτικό ωράριο">Δευ–Παρ 07:00–23:00 · Σαβ 09:00–17:00</li></ul></div>
    <div><h4>Follow</h4><ul><li><a href="${IG}" target="_blank" rel="noopener">Instagram @getfit_skg</a></li><li><a href="games.html">Get Fit Games · 24/1</a></li></ul></div>
  </div>
  <div class="foot-bottom"><span>© ${new Date().getFullYear()} GET FIT · Εύοσμος</span><span>Demo από <a href="https://opensite.gr" target="_blank" rel="noopener">OpenSite</a></span></div>
</div></footer>
<div class="mbar"><a class="btn btn-line" href="tel:${TEL}">📞 Κλήση</a><a class="btn btn-t" href="packages.html">Βρες πακέτο</a></div>
<div class="lb" id="lb"><button class="x" id="lbX" aria-label="Κλείσιμο">×</button><img id="lbImg" alt=""></div>
<div class="toast" id="toast"></div>
<button class="notes-toggle" id="notesToggle" type="button">Σημειώσεις demo</button>`);
const hdr = $("#hdr"), solid = () => hdr.classList.toggle("solid", scrollY > 30); solid(); addEventListener("scroll", solid, {passive:true});
$("#burger").onclick = () => $("#mmenu").classList.add("on"); $("#mx").onclick = () => $("#mmenu").classList.remove("on");
$$("#mmenu a").forEach(a => a.addEventListener("click", () => $("#mmenu").classList.remove("on")));
const io = new IntersectionObserver(e => e.forEach(x => { if(x.isIntersecting){ x.target.classList.add("in"); io.unobserve(x.target);} }), {threshold:.08});
window.GFreveal = () => $$(".rv:not(.in)").forEach(e => io.observe(e)); GFreveal();
window.GFtoast = t => { const el = $("#toast"); el.textContent = t; el.classList.add("on"); clearTimeout(el._t); el._t = setTimeout(()=>el.classList.remove("on"), 2300); };
document.addEventListener("click", e => { const z = e.target.closest(".zoom"); if(!z) return; const im = z.querySelector("img") || z; $("#lbImg").src = im.src; $("#lbImg").alt = im.alt; $("#lb").classList.add("on"); });
const close = () => $("#lb").classList.remove("on"); $("#lbX").onclick = close; $("#lb").onclick = e => { if(e.target.id === "lb") close(); };
addEventListener("keydown", e => { if(e.key === "Escape"){ close(); $("#mmenu").classList.remove("on"); } });
$("#notesToggle").onclick = () => { const on = document.documentElement.classList.toggle("notes"); try{ localStorage.setItem("gf-notes", on?"on":"off"); }catch(e){} };
})();
