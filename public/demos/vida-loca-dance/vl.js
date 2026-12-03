/* Vida Loca Dance Studios · OpenSite demo · κοινά + πρόγραμμα */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const page = document.body.dataset.page || "home";
const TEL = "+302310660035", TELV = "2310 660 035", ADDR = "25ης Μαρτίου 91, Εύοσμος";
const IG = "https://www.instagram.com/vida_loca_dancestudios/";
// Τμήματα από την αφίσα εγγραφών τους · ώρες ενδεικτικές εκτός από Salsa & Bachata ενηλίκων (Τετάρτη 19:00–21:00)
window.VL_S = ["Latin","Salsa Bachata","Hip Hop","Kpop","Street Dance","Oriental","Commercial","Dance-Physical Activity","Ελληνικοί χοροί","Acro-dance"];
window.VL_C = [
  {d:1,t:"17:00",e:"18:00",s:"Acro-dance",a:"kids"},{d:1,t:"18:00",e:"19:00",s:"Latin",a:"kids"},{d:1,t:"19:00",e:"20:00",s:"Hip Hop",a:"teens"},{d:1,t:"20:00",e:"21:00",s:"Commercial",a:"adults"},
  {d:2,t:"17:00",e:"18:00",s:"Kpop",a:"kids"},{d:2,t:"18:00",e:"19:00",s:"Street Dance",a:"teens"},{d:2,t:"19:00",e:"20:00",s:"Oriental",a:"adults"},{d:2,t:"20:00",e:"21:00",s:"Dance-Physical Activity",a:"adults"},
  {d:3,t:"17:00",e:"18:00",s:"Latin",a:"teens"},{d:3,t:"18:00",e:"19:00",s:"Ελληνικοί χοροί",a:"adults"},{d:3,t:"19:00",e:"21:00",s:"Salsa Bachata",a:"adults",real:1},
  {d:4,t:"17:00",e:"18:00",s:"Hip Hop",a:"kids"},{d:4,t:"18:00",e:"19:00",s:"Kpop",a:"teens"},{d:4,t:"19:00",e:"20:00",s:"Latin",a:"adults"},{d:4,t:"20:00",e:"21:00",s:"Oriental",a:"adults"},
  {d:5,t:"17:00",e:"18:00",s:"Acro-dance",a:"kids"},{d:5,t:"18:00",e:"19:00",s:"Commercial",a:"teens"},{d:5,t:"19:00",e:"20:00",s:"Street Dance",a:"adults"}
];
const NAV = [["schedule.html","Πρόγραμμα","sch"],["trial.html","Δωρεάν δοκιμή","trial"]];
document.body.insertAdjacentHTML("afterbegin", `
<header class="hdr" id="hdr"><div class="wrap">
  <a class="brand" href="demo.html"><span class="vl">V<i></i>L</span><b>Vida Loca</b></a>
  <nav class="nav"><a href="demo.html" class="${page==="home"?"on":""}">Αρχική</a>${NAV.map(([h,t,k])=>`<a href="${h}" class="${k===page?"on":""}">${t}</a>`).join("")}<a href="demo.html#wedding">Χορός γάμου</a></nav>
  <div style="display:flex;gap:8px;align-items:center"><a class="btn btn-pk" href="trial.html"><span class="t">Έλα να χορέψεις</span><span aria-hidden="true">💃</span></a><button class="burger" id="burger" aria-label="Μενού"><span></span><span></span></button></div>
</div></header>
<div class="mmenu" id="mmenu"><button class="x" id="mx" aria-label="Κλείσιμο">×</button><div class="wrap">
  <a class="l" href="demo.html">Αρχική</a>${NAV.map(([h,t])=>`<a class="l" href="${h}">${t}</a>`).join("")}<a class="l" href="demo.html#wedding">Χορός γάμου</a>
  <p style="margin-top:24px">${ADDR}<br><a href="tel:${TEL}">${TELV}</a></p>
</div></div>`);
document.body.insertAdjacentHTML("beforeend", `
<footer class="foot"><div class="wrap">
  <div class="foot-grid">
    <div><p style="font:800 italic 40px/1 var(--disp);text-transform:uppercase;color:#fff">x3 World<br><span class="pk">Latin champions</span></p><p style="margin-top:12px">Σχολή χορού στον Εύοσμο, για παιδιά, εφήβους και ενήλικες.</p></div>
    <div><h4>Η σχολή</h4><ul><li>${ADDR}, 562 24</li><li><a href="tel:${TEL}">${TELV}</a></li><li>Πληροφορίες & εγγραφές 18:00 – 21:00</li></ul></div>
    <div><h4>Follow</h4><ul><li><a href="${IG}" target="_blank" rel="noopener">Instagram</a></li><li>TikTok</li><li><a href="trial.html">Δωρεάν δοκιμαστικό</a></li></ul></div>
  </div>
  <div class="foot-bottom"><span>© ${new Date().getFullYear()} Vida Loca Dance Studios</span><span>Demo από <a href="https://opensite.gr" target="_blank" rel="noopener">OpenSite</a></span></div>
</div></footer>
<div class="mbar"><a class="btn btn-wh" href="tel:${TEL}">📞 Κλήση</a><a class="btn btn-pk" href="trial.html">Δωρεάν δοκιμή</a></div>
<div class="lb" id="lb"><button class="x" id="lbX" aria-label="Κλείσιμο">×</button><img id="lbImg" alt=""></div>
<div class="toast" id="toast"></div>
<button class="notes-toggle" id="notesToggle" type="button">Σημειώσεις demo</button>`);
const hdr = $("#hdr"), solid = () => hdr.classList.toggle("solid", scrollY > 30); solid(); addEventListener("scroll", solid, {passive:true});
$("#burger").onclick = () => $("#mmenu").classList.add("on"); $("#mx").onclick = () => $("#mmenu").classList.remove("on");
$$("#mmenu a").forEach(a => a.addEventListener("click", () => $("#mmenu").classList.remove("on")));
const io = new IntersectionObserver(e => e.forEach(x => { if(x.isIntersecting){ x.target.classList.add("in"); io.unobserve(x.target);} }), {threshold:.08});
window.VLreveal = () => $$(".rv:not(.in)").forEach(e => io.observe(e)); VLreveal();
window.VLtoast = t => { const el = $("#toast"); el.textContent = t; el.classList.add("on"); clearTimeout(el._t); el._t = setTimeout(()=>el.classList.remove("on"), 2300); };
document.addEventListener("click", e => { const z = e.target.closest(".zoom"); if(!z) return; const im = z.querySelector("img") || z; $("#lbImg").src = im.src; $("#lbImg").alt = im.alt; $("#lb").classList.add("on"); });
const close = () => $("#lb").classList.remove("on"); $("#lbX").onclick = close; $("#lb").onclick = e => { if(e.target.id === "lb") close(); };
addEventListener("keydown", e => { if(e.key === "Escape"){ close(); $("#mmenu").classList.remove("on"); } });
$("#notesToggle").onclick = () => { const on = document.documentElement.classList.toggle("notes"); try{ localStorage.setItem("vl-notes", on?"on":"off"); }catch(e){} };
})();
