/* Eclectic Hair · OpenSite demo · κοινά: header, menu, footer, ωράριο, πριν/μετά slider, lightbox */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const page = document.body.dataset.page || "home";
const TEL = "+302310544202", TELV = "2310 544 202", ADDR = "Φράγκων 28, Θεσσαλονίκη 546 25";
const IG = "https://www.instagram.com/eclectichairskg/";
// Ωράριο από το «Weekly schedule» post τους (0 = Κυριακή)
const H = {0:null, 1:null, 2:[10,20], 3:[10,19], 4:[10,20], 5:[10,20], 6:[9,16]};
const DN = ["Κυριακή","Δευτέρα","Τρίτη","Τετάρτη","Πέμπτη","Παρασκευή","Σάββατο"];
window.EC_H = H; window.EC_DN = DN;
window.ECnow = () => { const d = new Date(), h = d.getHours() + d.getMinutes()/60, t = H[d.getDay()];
  if(t && h >= t[0] && h < t[1]) return {open:true, txt:`Ανοιχτά τώρα · έως ${t[1]}:00`};
  for(let i = 0; i < 8; i++){ const k = (d.getDay()+i)%7, x = H[k]; if(x && (i>0 || h < x[0])) return {open:false, txt:`Κλειστά · ανοίγουμε ${i===0?"σήμερα":i===1?"αύριο":DN[k]} ${String(x[0]).padStart(2,"0")}:00`}; }
  return {open:false, txt:"Κλειστά"}; };
const NAV = [["transformations.html","Μεταμορφώσεις","tr"],["book.html","Ραντεβού","book"]];

document.body.insertAdjacentHTML("afterbegin", `
<header class="hdr" id="hdr"><div class="wrap">
  <a class="wordmark" href="demo.html" aria-label="Eclectic Hair">eclectic<b>hair</b></a>
  <nav class="nav"><a href="demo.html" class="${page==="home"?"on":""}">Αρχική</a><a href="demo.html#services">Υπηρεσίες</a>${NAV.map(([h,t,k])=>`<a href="${h}" class="${k===page?"on":""}">${t}</a>`).join("")}<a href="demo.html#visit">Επικοινωνία</a></nav>
  <div style="display:flex;gap:6px;align-items:center"><a class="btn btn-ink" href="book.html"><span class="t">Κλείσε ραντεβού</span><span aria-hidden="true">→</span></a><button class="burger" id="burger" aria-label="Μενού"><span></span><span></span></button></div>
</div></header>
<div class="mmenu" id="mmenu"><button class="x" id="mx" aria-label="Κλείσιμο">×</button><div class="wrap">
  <a class="l" href="demo.html">Αρχική</a><a class="l" href="demo.html#services">Υπηρεσίες</a>${NAV.map(([h,t])=>`<a class="l" href="${h}">${t}</a>`).join("")}<a class="l" href="demo.html#visit">Επικοινωνία</a>
  <p style="margin-top:28px;color:#a7a097">${ADDR}<br><a href="tel:${TEL}" style="color:#fff">${TELV}</a></p>
</div></div>`);

const today = new Date().getDay();
document.body.insertAdjacentHTML("beforeend", `
<footer class="foot"><div class="wrap">
  <div class="foot-grid">
    <div><p class="wordmark" style="font-size:44px;color:#fff">eclectic<b>hair</b></p><p style="margin-top:14px;letter-spacing:.2em;font-size:12.5px;text-transform:uppercase;color:var(--blond)">Be unique · Be original · Be eclectic</p></div>
    <div><h4>Ωράριο</h4><table>${[1,2,3,4,5,6,0].map(k=>`<tr class="${k===today?"today":""}"><td>${DN[k]}</td><td>${H[k]?`${String(H[k][0]).padStart(2,"0")}:00 – ${H[k][1]}:00`:"Κλειστά"}</td></tr>`).join("")}</table></div>
    <div><h4>Επικοινωνία</h4><ul><li>${ADDR}</li><li><a href="tel:${TEL}">${TELV}</a></li><li><a href="https://maps.google.com/?q=Φράγκων+28+Θεσσαλονίκη" target="_blank" rel="noopener">Οδηγίες →</a></li></ul></div>
    <div><h4>Social</h4><ul><li><a href="${IG}" target="_blank" rel="noopener">Instagram @eclectichairskg</a></li></ul></div>
  </div>
  <div class="foot-bottom"><span>© ${new Date().getFullYear()} Eclectic Hair · Θεσσαλονίκη</span><span>Demo από <a href="https://opensite.gr" target="_blank" rel="noopener">OpenSite</a></span></div>
</div></footer>
<div class="mbar"><a class="btn" href="tel:${TEL}" style="background:#fff">Κλήση</a><a class="btn btn-ink" href="book.html">Ραντεβού online</a></div>
<div class="lb" id="lb"><button class="x" id="lbX" aria-label="Κλείσιμο">×</button><button class="pv" id="lbP" aria-label="Προηγούμενη">‹</button><img id="lbImg" alt=""><button class="nx" id="lbN" aria-label="Επόμενη">›</button></div>
<div class="toast" id="toast"></div>
<button class="notes-toggle" id="notesToggle" type="button">Σημειώσεις demo</button>`);

const hdr = $("#hdr"), solid = () => hdr.classList.toggle("solid", scrollY > 30); solid(); addEventListener("scroll", solid, {passive:true});
$("#burger").onclick = () => $("#mmenu").classList.add("on"); $("#mx").onclick = () => $("#mmenu").classList.remove("on");
$$("#mmenu a").forEach(a => a.addEventListener("click", () => $("#mmenu").classList.remove("on")));
const io = new IntersectionObserver(e => e.forEach(x => { if(x.isIntersecting){ x.target.classList.add("in"); io.unobserve(x.target);} }), {threshold:.1});
window.ECreveal = () => $$(".rv:not(.in)").forEach(e => io.observe(e)); ECreveal();
window.ECtoast = t => { const el = $("#toast"); el.textContent = t; el.classList.add("on"); clearTimeout(el._t); el._t = setTimeout(()=>el.classList.remove("on"), 2300); };
/* πριν / μετά */
window.ECba = (root = document) => $$(".ba:not(.ok)", root).forEach(b => { b.classList.add("ok");
  b.insertAdjacentHTML("beforeend", `<span class="hd"></span><span class="lab l">Πριν</span><span class="lab r">Μετά</span><input type="range" min="0" max="100" value="50" aria-label="Σύγκριση πριν και μετά">`);
  const r = $("input", b); r.oninput = () => b.style.setProperty("--p", r.value + "%"); });
ECba();
$$("[data-now]").forEach(el => { const n = ECnow(); el.classList.toggle("off", !n.open); el.innerHTML = `<i></i>${n.txt}`; });
/* lightbox */
let set = [], cur = 0; const show = () => { const im = set[cur].querySelector("img") || set[cur]; $("#lbImg").src = im.src; $("#lbImg").alt = im.alt; };
const close = () => $("#lb").classList.remove("on");
document.addEventListener("click", e => { const z = e.target.closest(".zoom"); if(!z) return; set = $$(".zoom"); cur = set.indexOf(z); show(); $("#lb").classList.add("on"); });
$("#lbX").onclick = close; $("#lbP").onclick = () => { cur = (cur-1+set.length)%set.length; show(); }; $("#lbN").onclick = () => { cur = (cur+1)%set.length; show(); };
$("#lb").onclick = e => { if(e.target.id === "lb") close(); };
addEventListener("keydown", e => { if(e.key === "Escape"){ close(); $("#mmenu").classList.remove("on"); } });
$("#notesToggle").onclick = () => { const on = document.documentElement.classList.toggle("notes"); try{ localStorage.setItem("ec-notes", on?"on":"off"); }catch(e){} };
})();
