/* Το Κεντρικόν · OpenSite demo · κοινά + ζώνες delivery */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const page = document.body.dataset.page || "home";
const TEL = "+302310286686", TELV = "2310 286 686", ADDR = "Βασιλέως Ηρακλείου 40, Θεσσαλονίκη 546 23";
const IG = "https://www.instagram.com/to_kentrikon_deli/";
// Ζώνες & ελάχιστη χρέωση delivery από τον κατάλογό τους
window.KT_Z = [
  {k:"red",n:"Κόκκινη ζώνη",min:40,c:"#c0392b",a:["Ιστορικό κέντρο Θεσσαλονίκης"]},
  {k:"blue",n:"Μπλε ζώνη",min:50,c:"#2c5aa0",a:["Ολυμπιάδος","Συκιές","40 Εκκλησιές","Καυτανζόγλειο","Βαρδάρης","Θεαγένειο"]},
  {k:"green",n:"Πράσινη ζώνη",min:60,c:"#2e8b57",a:["Αμπελόκηποι","Νεάπολη","Πολίχνη","Σταυρούπολη","Άγ. Παύλος","Τριανδρία","Άνω Τούμπα","Χαριλάου","Ντεπώ"]},
  {k:"black",n:"Υπόλοιπη Θεσσαλονίκη",min:70,c:"#222",a:["Υπόλοιπες περιοχές"]}
];
const NAV = [["christmas.html","Γιορτινό τραπέζι","xmas"],["delivery.html","Delivery","del"]];
document.body.insertAdjacentHTML("afterbegin", `
<header class="hdr"><div class="wrap">
  <a class="brand" href="demo.html"><b>Το ΚΕΝΤΡΙΚόΝ</b><small>κρεοπωλείο delicatessen</small></a>
  <nav class="nav"><a href="demo.html" class="${page==="home"?"on":""}">Αρχική</a><a href="demo.html#range">Προϊόντα</a>${NAV.map(([h,t,k])=>`<a href="${h}" class="${k===page?"on":""}">${t}</a>`).join("")}</nav>
  <div style="display:flex;gap:6px;align-items:center"><a class="btn btn-cp" href="christmas.html"><span class="t">Παραγγελία γιορτών</span><span aria-hidden="true">🎄</span></a><button class="burger" id="burger" aria-label="Μενού"><span></span><span></span></button></div>
</div></header>
<div class="mmenu" id="mmenu"><button class="x" id="mx" aria-label="Κλείσιμο">×</button><div class="wrap">
  <a class="l" href="demo.html">Αρχική</a><a class="l" href="demo.html#range">Προϊόντα</a>${NAV.map(([h,t])=>`<a class="l" href="${h}">${t}</a>`).join("")}
  <p style="margin-top:24px">${ADDR}<br><a href="tel:${TEL}">${TELV}</a></p>
</div></div>`);
document.body.insertAdjacentHTML("beforeend", `
<footer class="foot"><div class="wrap">
  <div class="foot-grid">
    <div><p style="font:700 30px/1.15 var(--serif);color:#fff">Τα καλύτερα ελληνικά κρέατα,<br><span class="cp">στην καρδιά της πόλης.</span></p><p style="margin-top:10px">Gourmet παρασκευάσματα έτοιμα για ψήσιμο, με φροντίδα και ποιότητα.</p></div>
    <div><h4>Κατάστημα</h4><ul><li>${ADDR}</li><li><a href="tel:${TEL}">${TELV}</a></li><li>Parking «Πλατεία»: δωρεάν 1 ώρα για αγορές άνω των 30€</li></ul></div>
    <div><h4>Social</h4><ul><li><a href="${IG}" target="_blank" rel="noopener">Instagram @to_kentrikon_deli</a></li><li>Facebook · Το Κεντρικόν κρεοπωλείο delicatessen</li></ul></div>
  </div>
  <div class="foot-bottom"><span>© ${new Date().getFullYear()} Το Κεντρικόν · Κρεοπωλείο Delicatessen</span><span>Demo από <a href="https://opensite.gr" target="_blank" rel="noopener">OpenSite</a></span></div>
</div></footer>
<div class="mbar"><a class="btn btn-line" href="tel:${TEL}" style="background:#fff">📞 Κλήση</a><a class="btn btn-cp" href="christmas.html">🎄 Γιορτινό τραπέζι</a></div>
<div class="lb" id="lb"><button class="x" id="lbX" aria-label="Κλείσιμο">×</button><img id="lbImg" alt=""></div>
<div class="toast" id="toast"></div>
<button class="notes-toggle" id="notesToggle" type="button">Σημειώσεις demo</button>`);
$("#burger").onclick = () => $("#mmenu").classList.add("on"); $("#mx").onclick = () => $("#mmenu").classList.remove("on");
$$("#mmenu a").forEach(a => a.addEventListener("click", () => $("#mmenu").classList.remove("on")));
const io = new IntersectionObserver(e => e.forEach(x => { if(x.isIntersecting){ x.target.classList.add("in"); io.unobserve(x.target);} }), {threshold:.08});
window.KTreveal = () => $$(".rv:not(.in)").forEach(e => io.observe(e)); KTreveal();
window.KTtoast = t => { const el = $("#toast"); el.textContent = t; el.classList.add("on"); clearTimeout(el._t); el._t = setTimeout(()=>el.classList.remove("on"), 2400); };
document.addEventListener("click", e => { const z = e.target.closest(".zoom"); if(!z) return; const im = z.querySelector("img") || z; $("#lbImg").src = im.src; $("#lbImg").alt = im.alt; $("#lb").classList.add("on"); });
const close = () => $("#lb").classList.remove("on"); $("#lbX").onclick = close; $("#lb").onclick = e => { if(e.target.id === "lb") close(); };
addEventListener("keydown", e => { if(e.key === "Escape"){ close(); $("#mmenu").classList.remove("on"); } });
$("#notesToggle").onclick = () => { const on = document.documentElement.classList.toggle("notes"); try{ localStorage.setItem("kt-notes", on?"on":"off"); }catch(e){} };
})();
