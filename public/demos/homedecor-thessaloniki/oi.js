/* Οικίας Ένδυση · OpenSite demo · κοινά: header, menu, footer, lightbox */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const page = document.body.dataset.page || "home";
const TEL = "+302310488751", TELV = "2310 488 751", ADDR = "Αιγαίου 48, Καλαμαριά 551 33";
const IG = "https://www.instagram.com/homedecor.thessaloniki/", SHOP = "https://oikias.gr/";
const NAV = [["window.html","Σχεδιάστε το παράθυρό σας","win"],["projects.html","Έργα","proj"]];
document.body.insertAdjacentHTML("afterbegin", `
<div class="top">Συστήματα σκίασης εσωτερικού & εξωτερικού χώρου · <a href="tel:${TEL}" style="text-decoration:underline">${TELV}</a></div>
<header class="hdr"><div class="wrap">
  <a class="brand" href="demo.html"><b>Οικίας Ένδυση</b><small>κουρτίνες · στόρια · σκίαση</small></a>
  <nav class="nav"><a href="demo.html" class="${page==="home"?"on":""}">Αρχική</a><a href="demo.html#solutions">Λύσεις</a>${NAV.map(([h,t,k])=>`<a href="${h}" class="${k===page?"on":""}">${t}</a>`).join("")}<a href="${SHOP}" target="_blank" rel="noopener">E-shop ↗</a></nav>
  <div style="display:flex;gap:6px;align-items:center"><a class="btn btn-olive" href="window.html#measure"><span class="t">Ραντεβού μέτρησης</span><span aria-hidden="true">📏</span></a><button class="burger" id="burger" aria-label="Μενού"><span></span><span></span></button></div>
</div></header>
<div class="mmenu" id="mmenu"><button class="x" id="mx" aria-label="Κλείσιμο">×</button><div class="wrap">
  <a class="l" href="demo.html">Αρχική</a><a class="l" href="demo.html#solutions">Λύσεις</a>${NAV.map(([h,t])=>`<a class="l" href="${h}">${t}</a>`).join("")}<a class="l" href="${SHOP}" target="_blank" rel="noopener">E-shop ↗</a>
  <p style="margin-top:24px">${ADDR}<br><a href="tel:${TEL}"><b>${TELV}</b></a></p>
</div></div>`);
document.body.insertAdjacentHTML("beforeend", `
<footer class="foot"><div class="wrap">
  <div class="foot-grid">
    <div><p style="font:500 30px/1.15 var(--serif);color:#fff">Μεγάλες αλλαγές<br>με μικρές παρεμβάσεις.</p><p style="margin-top:12px">Για το σπίτι, το γραφείο, το εξοχικό, ακόμα και το σκάφος σας.</p></div>
    <div><h4>Showroom</h4><ul><li>${ADDR}</li><li><a href="https://maps.google.com/?q=Αιγαίου+48+Καλαμαριά" target="_blank" rel="noopener">Οδηγίες →</a></li><li class="ph" data-note="Ενδεικτικό ωράριο">Δευ–Παρ 09:00–14:00 & 17:30–20:30 · Σάβ 09:00–14:00</li></ul></div>
    <div><h4>Επικοινωνία</h4><ul><li><a href="tel:${TEL}">${TELV}</a></li><li><a href="window.html#measure">Ραντεβού μέτρησης</a></li></ul></div>
    <div><h4>Online</h4><ul><li><a href="${SHOP}" target="_blank" rel="noopener">E-shop oikias.gr</a></li><li><a href="${IG}" target="_blank" rel="noopener">Instagram</a></li></ul></div>
  </div>
  <div class="foot-bottom"><span>© ${new Date().getFullYear()} Οικίας Ένδυση · Καλαμαριά</span><span>Demo από <a href="https://opensite.gr" target="_blank" rel="noopener">OpenSite</a></span></div>
</div></footer>
<div class="mbar"><a class="btn" href="tel:${TEL}" style="background:#fff">📞 Κλήση</a><a class="btn btn-olive" href="window.html">Σχεδιάστε το παράθυρο</a></div>
<div class="lb" id="lb"><button class="x" id="lbX" aria-label="Κλείσιμο">×</button><button class="pv" id="lbP" aria-label="Προηγούμενη">‹</button><img id="lbImg" alt=""><button class="nx" id="lbN" aria-label="Επόμενη">›</button><p id="lbC"></p></div>
<div class="toast" id="toast"></div>
<button class="notes-toggle" id="notesToggle" type="button">Σημειώσεις demo</button>`);
$("#burger").onclick = () => $("#mmenu").classList.add("on"); $("#mx").onclick = () => $("#mmenu").classList.remove("on");
$$("#mmenu a").forEach(a => a.addEventListener("click", () => $("#mmenu").classList.remove("on")));
const io = new IntersectionObserver(e => e.forEach(x => { if(x.isIntersecting){ x.target.classList.add("in"); io.unobserve(x.target);} }), {threshold:.08});
window.OIreveal = () => $$(".rv:not(.in)").forEach(e => io.observe(e)); OIreveal();
window.OItoast = t => { const el = $("#toast"); el.textContent = t; el.classList.add("on"); clearTimeout(el._t); el._t = setTimeout(()=>el.classList.remove("on"), 2300); };
let set = [], cur = 0; const show = () => { const im = set[cur].querySelector("img") || set[cur]; $("#lbImg").src = im.src; $("#lbC").textContent = im.alt; };
const close = () => $("#lb").classList.remove("on");
document.addEventListener("click", e => { const z = e.target.closest(".zoom"); if(!z || z.offsetParent === null) return; set = $$(".zoom").filter(x=>x.offsetParent!==null); cur = set.indexOf(z); show(); $("#lb").classList.add("on"); });
$("#lbX").onclick = close; $("#lbP").onclick = () => { cur = (cur-1+set.length)%set.length; show(); }; $("#lbN").onclick = () => { cur = (cur+1)%set.length; show(); };
$("#lb").onclick = e => { if(e.target.id === "lb") close(); };
addEventListener("keydown", e => { if(e.key === "Escape"){ close(); $("#mmenu").classList.remove("on"); } });
$("#notesToggle").onclick = () => { const on = document.documentElement.classList.toggle("notes"); try{ localStorage.setItem("oi-notes", on?"on":"off"); }catch(e){} };
})();
