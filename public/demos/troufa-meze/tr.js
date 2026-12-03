/* Τρούφα Μεζεδοπωλείο · OpenSite demo · κοινά + πιάτα */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const page = document.body.dataset.page || "home";
const TEL = "+302314070032", TELV = "2314 070 032", ADDR = "Ολυμπιάδος 101, Εύοσμος";
const IG = "https://www.instagram.com/troufa_meze/";
// Πιάτα: με όνομα όσα αναγράφονται στα «Menu highlights» τους, τα υπόλοιπα περιγραφικά (ph)
window.TR_D = [
  {k:"kol",n:"Κολοκυθοκεφτέδες",c:"Ορεκτικά",img:"kolokythokeftedes",t:["veg"],real:1},
  {k:"dol",n:"Ντολμαδάκια με σάλτσα γιαουρτιού",c:"Ορεκτικά",img:"dolmades",t:["veg"]},
  {k:"pit",n:"Τραγανά πιτάκια με αλοιφή τυριών",c:"Ορεκτικά",img:"spread-pies",t:["veg"]},
  {k:"tig",n:"Τηγανιά χοιρινή",c:"Κρεατικά",img:"tigania",t:["meat"],real:1},
  {k:"kef",n:"Κεφτεδάκια σε σάλτσα ντομάτας με φέτα",c:"Κρεατικά",img:"meatballs-sauce",t:["meat"]},
  {k:"kri",n:"Κριθαρότο γαρίδας",c:"Θαλασσινά",img:"kritharoto",t:["sea"],real:1},
  {k:"riz",n:"Ριζότο μανιταριών",c:"Κυρίως",img:"risotto",t:["veg"],real:1},
  {k:"pas",n:"Χειροποίητα ζυμαρικά",c:"Κυρίως",img:"pasta",t:["meat"]}
];
const NAV = [["menu.html","Μενού & τραπέζι παρέας","menu"],["book.html","Κράτηση","book"]];
document.body.insertAdjacentHTML("afterbegin", `
<header class="hdr" id="hdr"><div class="wrap">
  <nav class="nav"><a href="demo.html" class="${page==="home"?"on":""}">Αρχική</a>${NAV.map(([h,t,k])=>`<a href="${h}" class="${k===page?"on":""}">${t}</a>`).join("")}</nav>
  <button class="burger" id="burger" aria-label="Μενού"><span></span><span></span></button>
  <a class="brand" href="demo.html"><b>ΤΡΟΥΦΑ</b><small>μεζεδοπωλειο</small></a>
  <a class="btn btn-gold" href="book.html"><span class="t">Κράτηση</span><span aria-hidden="true">🍷</span></a>
</div></header>
<div class="mmenu" id="mmenu"><button class="x" id="mx" aria-label="Κλείσιμο">×</button><div class="wrap">
  <a class="l" href="demo.html">Αρχική</a>${NAV.map(([h,t])=>`<a class="l" href="${h}">${t}</a>`).join("")}
  <p style="margin-top:24px">${ADDR}<br><a href="tel:${TEL}">${TELV}</a></p>
</div></div>`);
document.body.insertAdjacentHTML("beforeend", `
<footer class="foot"><div class="wrap">
  <div class="foot-grid">
    <div><p style="font:400 34px/1.1 var(--serif);color:var(--gold2)">Έρχεσαι για το φαγητό…<br>μένεις για την εμπειρία.</p></div>
    <div><h4>Μεζεδοπωλείο</h4><ul><li>${ADDR}, 562 24</li><li><a href="tel:${TEL}">${TELV}</a></li><li class="ph" data-note="Ενδεικτικό ωράριο">Καθημερινά 12:00 – 00:30</li></ul></div>
    <div><h4>Social</h4><ul><li><a href="${IG}" target="_blank" rel="noopener">Instagram @troufa_meze</a></li><li><a href="book.html">Online κράτηση</a></li></ul></div>
  </div>
  <div class="foot-bottom"><span>© ${new Date().getFullYear()} Τρούφα Μεζεδοπωλείο</span><span>Demo από <a href="https://opensite.gr" target="_blank" rel="noopener">OpenSite</a></span></div>
</div></footer>
<div class="mbar"><a class="btn" href="tel:${TEL}" style="background:#fff">📞 Κλήση</a><a class="btn btn-gold" href="book.html">Κράτηση</a></div>
<div class="lb" id="lb"><button class="x" id="lbX" aria-label="Κλείσιμο">×</button><img id="lbImg" alt=""></div>
<div class="toast" id="toast"></div>
<button class="notes-toggle" id="notesToggle" type="button">Σημειώσεις demo</button>`);
const hdr = $("#hdr"), solid = () => hdr.classList.toggle("solid", scrollY > 30); solid(); addEventListener("scroll", solid, {passive:true});
$("#burger").onclick = () => $("#mmenu").classList.add("on"); $("#mx").onclick = () => $("#mmenu").classList.remove("on");
$$("#mmenu a").forEach(a => a.addEventListener("click", () => $("#mmenu").classList.remove("on")));
const io = new IntersectionObserver(e => e.forEach(x => { if(x.isIntersecting){ x.target.classList.add("in"); io.unobserve(x.target);} }), {threshold:.08});
window.TRreveal = () => $$(".rv:not(.in)").forEach(e => io.observe(e)); TRreveal();
window.TRtoast = t => { const el = $("#toast"); el.textContent = t; el.classList.add("on"); clearTimeout(el._t); el._t = setTimeout(()=>el.classList.remove("on"), 2400); };
document.addEventListener("click", e => { const z = e.target.closest(".zoom"); if(!z) return; const im = z.querySelector("img") || z; $("#lbImg").src = im.src; $("#lbImg").alt = im.alt; $("#lb").classList.add("on"); });
const close = () => $("#lb").classList.remove("on"); $("#lbX").onclick = close; $("#lb").onclick = e => { if(e.target.id === "lb") close(); };
addEventListener("keydown", e => { if(e.key === "Escape"){ close(); $("#mmenu").classList.remove("on"); } });
$("#notesToggle").onclick = () => { const on = document.documentElement.classList.toggle("notes"); try{ localStorage.setItem("tr-notes", on?"on":"off"); }catch(e){} };
})();
