/* MAORI Brunch · Cafe · OpenSite demo · κοινά: header, menu, footer, lightbox */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const page = document.body.dataset.page || "home";
const TEL = "+302310285552", TELV = "2310 285 552", ADDR = "Καρόλου Ντηλ 29, Θεσσαλονίκη";
const IG = "https://www.instagram.com/maori_cafe_skg/";
const NAV = [["order.html","Coffee run","order"],["franchise.html","Franchise","franchise"]];
const feather = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20 4C11 5 6 10 5 19l1 1c1-3 3-6 6-8-2 3-3 5-3 8 7-1 11-7 11-16z" fill="#fff"/></svg>`;

document.body.insertAdjacentHTML("afterbegin", `
<header class="hdr"><div class="bar">
  <a class="brand" href="demo.html"><span class="lg">${feather}</span><span><b>MAORI</b><small>BRUNCH · CAFE</small></span></a>
  <nav class="nav"><a href="demo.html" class="${page==="home"?"on":""}">Αρχική</a><a href="demo.html#menu">Μενού</a>${NAV.map(([h,t,k])=>`<a href="${h}" class="${k===page?"on":""}">${t}</a>`).join("")}<a href="demo.html#find">Πού είμαστε</a></nav>
  <div style="display:flex;gap:8px;align-items:center"><a class="btn btn-cup" href="order.html">☕<span class="t">Παράγγειλε</span></a><button class="burger" id="burger" aria-label="Μενού"><span></span><span></span></button></div>
</div></header>
<div class="mmenu" id="mmenu"><button class="x" id="mx" aria-label="Κλείσιμο">×</button><div class="wrap">
  <a class="l" href="demo.html">Αρχική</a><a class="l" href="demo.html#menu">Μενού</a>${NAV.map(([h,t])=>`<a class="l" href="${h}">${t}</a>`).join("")}<a class="l" href="demo.html#find">Πού είμαστε</a>
  <p class="hand" style="margin-top:28px;font-size:20px">${ADDR}<br><a href="tel:${TEL}">${TELV}</a></p>
</div></div>`);

document.body.insertAdjacentHTML("beforeend", `
<footer class="foot"><div class="wrap">
  <div class="foot-grid">
    <div><p style="font:800 34px/1.05 var(--head);color:#fff;letter-spacing:-.03em">Start your day<br>with coffee.<br><span class="hand" style="font-weight:500">Start your day with smile.</span></p></div>
    <div><h4>Βρες μας</h4><ul><li>${ADDR}</li><li>Εύοσμος · <span class="hand">σύντομα!</span></li></ul></div>
    <div><h4>Delivery</h4><ul><li>Δευτέρα – Παρασκευή</li><li>08:00 – 18:00</li><li><a href="tel:${TEL}">☎ ${TELV}</a></li><li>Wolt · efood</li></ul></div>
    <div><h4>Social</h4><ul><li><a href="${IG}" target="_blank" rel="noopener">Instagram @maori_cafe_skg</a></li><li><a href="franchise.html">Franchise συνεργασίες</a></li></ul></div>
  </div>
  <div class="foot-bottom"><span>© ${new Date().getFullYear()} MAORI Brunch · Cafe · est. 2022</span><span>Demo από <a href="https://opensite.gr" target="_blank" rel="noopener">OpenSite</a></span></div>
</div></footer>
<div class="mbar"><a class="btn btn-white" href="tel:${TEL}">☎ Κλήση</a><a class="btn btn-cup" href="order.html">☕ Coffee run</a></div>
<div class="lb" id="lb"><button class="x" id="lbX" aria-label="Κλείσιμο">×</button><button class="pv" id="lbP" aria-label="Προηγούμενη">‹</button><img id="lbImg" alt=""><button class="nx" id="lbN" aria-label="Επόμενη">›</button></div>
<div class="toast" id="toast"></div>
<button class="notes-toggle" id="notesToggle" type="button">Σημειώσεις demo</button>`);

$("#burger").onclick = () => $("#mmenu").classList.add("on"); $("#mx").onclick = () => $("#mmenu").classList.remove("on");
$$("#mmenu a").forEach(a => a.addEventListener("click", () => $("#mmenu").classList.remove("on")));
const io = new IntersectionObserver(e => e.forEach(x => { if(x.isIntersecting){ x.target.classList.add("in"); io.unobserve(x.target);} }), {threshold:.1});
$$(".rv").forEach(e => io.observe(e));
window.MOtoast = t => { const el = $("#toast"); el.textContent = t; el.classList.add("on"); clearTimeout(el._t); el._t = setTimeout(()=>el.classList.remove("on"), 2300); };
let set = [], cur = 0;
const show = () => { const im = set[cur].querySelector("img") || set[cur]; $("#lbImg").src = im.src; $("#lbImg").alt = im.alt; };
const close = () => $("#lb").classList.remove("on");
document.addEventListener("click", e => { const z = e.target.closest(".zoom"); if(!z) return; set = $$(".zoom"); cur = set.indexOf(z); show(); $("#lb").classList.add("on"); });
$("#lbX").onclick = close; $("#lbP").onclick = () => { cur = (cur-1+set.length)%set.length; show(); }; $("#lbN").onclick = () => { cur = (cur+1)%set.length; show(); };
$("#lb").onclick = e => { if(e.target.id === "lb") close(); };
addEventListener("keydown", e => { if(e.key === "Escape"){ close(); $("#mmenu").classList.remove("on"); } });
/* ποτήρι MAORI με όνομα (για το coffee run) */
window.MOcup = (name, line, cold) => `<svg class="cupsvg" viewBox="0 0 120 160" width="100%" role="img" aria-label="Ποτήρι για ${name}">
  <path d="M18 34h84l-10 118a8 8 0 0 1-8 7H36a8 8 0 0 1-8-7z" fill="${cold?"#e9f1ea":"#8c2b22"}"/>
  ${cold?`<path d="M24 60h72l-7 92a6 6 0 0 1-6 5H37a6 6 0 0 1-6-5z" fill="${cold}" opacity=".85"/><rect x="62" y="2" width="5" height="40" rx="2" fill="#2e1f1a" transform="rotate(12 64 22)"/>`:""}
  <rect x="12" y="22" width="96" height="16" rx="6" fill="${cold?"#dfe8f0":"#f4ede4"}"/>
  <rect x="26" y="82" width="68" height="36" rx="6" fill="#fff" opacity=".95"/>
  <text x="60" y="98" text-anchor="middle" font-family="Playpen Sans, cursive" font-size="13" fill="#2e1f1a">${name.slice(0,10)}</text>
  <text x="60" y="112" text-anchor="middle" font-family="Geologica, sans-serif" font-size="7.5" fill="#7a675d">${line.slice(0,22)}</text>
</svg>`;
$("#notesToggle").onclick = () => { const on = document.documentElement.classList.toggle("notes"); try{ localStorage.setItem("mo-notes", on?"on":"off"); }catch(e){} };
})();
