/* Blade Barbershop · OpenSite demo · κοινά + lookbook data */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const page = document.body.dataset.page || "home";
const TEL = "+302310681514", TELV = "2310 681 514", ADDR = "28ης Οκτωβρίου 11, Ευκαρπία";
const IG = "https://www.instagram.com/bladebarbershop.skg/", FRESHA = "https://l.fresha.com/3w7v1pc0p";
// Κουρέματα από τα posts τους · οι ονομασίες στυλ είναι περιγραφικές
window.BL_L = [
  {img:"textured-fade",n:"Textured crop & mid fade",t:["fade","textured"]},{img:"curly-textured",n:"Curly textured top",t:["curly","textured"]},
  {img:"beard-fade",n:"Fade & γένια",t:["fade","beard","classic"]},{img:"side-part",n:"Side part με χωρίστρα",t:["classic","fade"]},
  {img:"curly-fade",n:"Curly crop & low fade",t:["curly","fade"]},{img:"slick-side",n:"Slick side part",t:["classic"]},
  {img:"design-curls",n:"Μπούκλες με σχέδιο",t:["design","curly"]},{img:"design-line",n:"Fade με σχέδιο",t:["design","fade"]},
  {img:"crop-low-fade",n:"French crop",t:["textured","fade"]},{img:"mid-fade",n:"Mid fade & fringe",t:["fade","textured"]},
  {img:"crop-fade",n:"Crop fade",t:["fade"]},{img:"blond-curls",n:"Blond curls",t:["curly","textured"]},{img:"mullet-taper",n:"Modern mullet taper",t:["textured","fade"]}
];
const NAV = [["lookbook.html","Lookbook","look"],["book.html","Ραντεβού","book"]];
document.body.insertAdjacentHTML("afterbegin", `
<header class="hdr" id="hdr"><div class="wrap">
  <a class="brand" href="demo.html"><span class="pole" aria-hidden="true"></span><span><b>BLADE</b><br><small>barbershop · Ευκαρπία</small></span></a>
  <nav class="nav"><a href="demo.html" class="${page==="home"?"on":""}">Αρχική</a>${NAV.map(([h,t,k])=>`<a href="${h}" class="${k===page?"on":""}">${t}</a>`).join("")}<a href="demo.html#shop">Το μαγαζί</a></nav>
  <div style="display:flex;gap:6px;align-items:center"><a class="btn btn-neon" href="book.html"><span class="t">Κλείσε θέση</span><span aria-hidden="true">✂</span></a><button class="burger" id="burger" aria-label="Μενού"><span></span><span></span></button></div>
</div></header>
<div class="mmenu" id="mmenu"><button class="x" id="mx" aria-label="Κλείσιμο">×</button><div class="wrap">
  <a class="l" href="demo.html">Αρχική</a>${NAV.map(([h,t])=>`<a class="l" href="${h}">${t}</a>`).join("")}<a class="l" href="demo.html#shop">Το μαγαζί</a>
  <p style="margin-top:24px">${ADDR}<br><a href="tel:${TEL}">${TELV}</a></p>
</div></div>`);
document.body.insertAdjacentHTML("beforeend", `
<footer class="foot"><div class="wrap">
  <div class="foot-grid">
    <div><p style="font:800 34px/1.05 var(--slab);color:var(--bone)">Precision cuts<br><span class="neon">& timeless style.</span></p></div>
    <div><h4>Το μαγαζί</h4><ul><li>${ADDR}</li><li><a href="tel:${TEL}">${TELV}</a></li><li class="ph" data-note="Ενδεικτικό ωράριο">Τρ–Παρ 10:00–20:00 · Σάβ 09:00–17:00</li></ul></div>
    <div><h4>Online</h4><ul><li><a href="${IG}" target="_blank" rel="noopener">Instagram</a></li><li><a href="${FRESHA}" target="_blank" rel="noopener">Fresha</a></li></ul></div>
  </div>
  <div class="foot-bottom"><span>© ${new Date().getFullYear()} Blade Barbershop · Ευκαρπία</span><span>Demo από <a href="https://opensite.gr" target="_blank" rel="noopener">OpenSite</a></span></div>
</div></footer>
<div class="mbar"><a class="btn" href="tel:${TEL}" style="background:#fff">📞 Κλήση</a><a class="btn btn-neon" href="book.html">Κλείσε θέση</a></div>
<div class="lb" id="lb"><button class="x" id="lbX" aria-label="Κλείσιμο">×</button><img id="lbImg" alt=""></div>
<div class="toast" id="toast"></div>
<button class="notes-toggle" id="notesToggle" type="button">Σημειώσεις demo</button>`);
const hdr = $("#hdr"), solid = () => hdr.classList.toggle("solid", scrollY > 30); solid(); addEventListener("scroll", solid, {passive:true});
$("#burger").onclick = () => $("#mmenu").classList.add("on"); $("#mx").onclick = () => $("#mmenu").classList.remove("on");
$$("#mmenu a").forEach(a => a.addEventListener("click", () => $("#mmenu").classList.remove("on")));
const io = new IntersectionObserver(e => e.forEach(x => { if(x.isIntersecting){ x.target.classList.add("in"); io.unobserve(x.target);} }), {threshold:.08});
window.BLreveal = () => $$(".rv:not(.in)").forEach(e => io.observe(e)); BLreveal();
window.BLtoast = t => { const el = $("#toast"); el.textContent = t; el.classList.add("on"); clearTimeout(el._t); el._t = setTimeout(()=>el.classList.remove("on"), 2300); };
document.addEventListener("click", e => { const z = e.target.closest(".zoom"); if(!z) return; const im = z.querySelector("img") || z; $("#lbImg").src = im.src; $("#lbImg").alt = im.alt; $("#lb").classList.add("on"); });
const close = () => $("#lb").classList.remove("on"); $("#lbX").onclick = close; $("#lb").onclick = e => { if(e.target.id === "lb") close(); };
addEventListener("keydown", e => { if(e.key === "Escape"){ close(); $("#mmenu").classList.remove("on"); } });
$("#notesToggle").onclick = () => { const on = document.documentElement.classList.toggle("notes"); try{ localStorage.setItem("bl-notes", on?"on":"off"); }catch(e){} };
})();
