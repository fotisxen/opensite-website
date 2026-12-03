/* Capri Nuovo · OpenSite demo · κοινά */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const page = document.body.dataset.page || "home";
const TEL = "+302310302323", TELV = "2310 302 323", ADDR = "Νικολάου Πλαστήρα 62, Πυλαία";
const IG = "https://www.instagram.com/capri_nuovo_pylaia/";
const NAV = [["menu.html","Μενού","menu"],["book.html","Κράτηση","book"]];
document.body.insertAdjacentHTML("afterbegin", `
<header class="hdr" id="hdr"><div class="wrap">
  <nav class="nav"><a href="demo.html" class="${page==="home"?"on":""}">Αρχική</a>${NAV.map(([h,t,k])=>`<a href="${h}" class="${k===page?"on":""}">${t}</a>`).join("")}<a href="demo.html#find">Πού είμαστε</a></nav>
  <button class="burger" id="burger" aria-label="Μενού"><span></span><span></span></button>
  <a class="brand" href="demo.html"><b>CAPRI</b><small>NUOVO</small></a>
  <a class="btn btn-tom" href="book.html"><span class="t">Κλείστε τραπέζι</span><span aria-hidden="true">🍕</span></a>
</div></header>
<div class="mmenu" id="mmenu"><button class="x" id="mx" aria-label="Κλείσιμο">×</button><div class="wrap">
  <a class="l" href="demo.html">Αρχική</a>${NAV.map(([h,t])=>`<a class="l" href="${h}">${t}</a>`).join("")}<a class="l" href="demo.html#find">Πού είμαστε</a>
  <p style="margin-top:26px">${ADDR}<br><a href="tel:${TEL}">${TELV}</a></p>
</div></div>`);
document.body.insertAdjacentHTML("beforeend", `
<footer class="foot"><div class="wrap">
  <div class="foot-grid">
    <div><p style="font:italic 500 32px/1.15 var(--serif);color:#fff">Capri Nuovo · fatto con gusto.</p><p style="margin-top:10px">Αυθεντική ιταλική γεύση στην καρδιά της Πυλαίας.</p></div>
    <div><h4>Βρείτε μας</h4><ul><li>${ADDR}, Θεσσαλονίκη 555 35</li><li><a href="tel:${TEL}">${TELV}</a></li><li class="ph" data-note="Ενδεικτικό ωράριο">Καθημερινά 13:00 – 00:00</li></ul></div>
    <div><h4>Social</h4><ul><li><a href="${IG}" target="_blank" rel="noopener">Instagram @capri_nuovo_pylaia</a></li><li><a href="book.html">Online κράτηση</a></li></ul></div>
  </div>
  <div class="foot-bottom"><span>© ${new Date().getFullYear()} Capri Nuovo · Πυλαία</span><span>Demo από <a href="https://opensite.gr" target="_blank" rel="noopener">OpenSite</a></span></div>
</div></footer>
<div class="mbar"><a class="btn" href="tel:${TEL}" style="background:#fff">📞 Κλήση</a><a class="btn btn-tom" href="book.html">Κλείστε τραπέζι</a></div>
<div class="lb" id="lb"><button class="x" id="lbX" aria-label="Κλείσιμο">×</button><img id="lbImg" alt=""></div>
<div class="toast" id="toast"></div>
<button class="notes-toggle" id="notesToggle" type="button">Σημειώσεις demo</button>`);
const hdr = $("#hdr"), solid = () => hdr.classList.toggle("solid", scrollY > 30); solid(); addEventListener("scroll", solid, {passive:true});
$("#burger").onclick = () => $("#mmenu").classList.add("on"); $("#mx").onclick = () => $("#mmenu").classList.remove("on");
$$("#mmenu a").forEach(a => a.addEventListener("click", () => $("#mmenu").classList.remove("on")));
const io = new IntersectionObserver(e => e.forEach(x => { if(x.isIntersecting){ x.target.classList.add("in"); io.unobserve(x.target);} }), {threshold:.08});
window.CNreveal = () => $$(".rv:not(.in)").forEach(e => io.observe(e)); CNreveal();
window.CNtoast = t => { const el = $("#toast"); el.textContent = t; el.classList.add("on"); clearTimeout(el._t); el._t = setTimeout(()=>el.classList.remove("on"), 2300); };
document.addEventListener("click", e => { const z = e.target.closest(".zoom"); if(!z) return; const im = z.querySelector("img") || z; $("#lbImg").src = im.src; $("#lbImg").alt = im.alt; $("#lb").classList.add("on"); });
const close = () => $("#lb").classList.remove("on"); $("#lbX").onclick = close; $("#lb").onclick = e => { if(e.target.id === "lb") close(); };
addEventListener("keydown", e => { if(e.key === "Escape"){ close(); $("#mmenu").classList.remove("on"); } });
$("#notesToggle").onclick = () => { const on = document.documentElement.classList.toggle("notes"); try{ localStorage.setItem("cn-notes", on?"on":"off"); }catch(e){} };
})();
