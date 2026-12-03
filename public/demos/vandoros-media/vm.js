/* Vandoros Media · OpenSite demo · κοινά: header, menu, footer, portfolio data, lightbox */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const page = document.body.dataset.page || "home";
const IG = "https://www.instagram.com/vandorosmedia/";
const P = s => `https://www.instagram.com/vandorosmedia/${s}/`;
// Πραγματικά projects από το Instagram τους (λεζάντες τους)
window.VM_WORK = [
  {t:"EDMA Estate", c:"Real estate", img:"edma-villa", ig:P("reel/CoEsSzQLPVm"), d:"«Luxury is in each detail.» Πολυτελής βίλα, εναέρια πλάνα."},
  {t:"Rothaus", c:"Food & drinks", img:"rothaus", ig:P("reel/CpQkcSjIFgg"), d:"Promotion video για το Rothaus · Schwarzwald im Gerber."},
  {t:"Hanaya Sushi", c:"Food & drinks", img:"hanaya", ig:P("reel/CokYGrYIWAP"), d:"Promotion video για το Hanaya Sushi Restaurant."},
  {t:"Anima Fitness & Wellness", c:"Wellness", img:"anima-pool", ig:P("reel/CoS29OpoxSe"), d:"«Self-care is how you take your power back.»"},
  {t:"Gold The Club", c:"Nightlife", img:"gold-club", ig:P("reel/CK4X3eLHG-4"), d:"Branding promo για ένα από τα μεγαλύτερα nightclubs της Ελλάδας."},
  {t:"Gran Canaria", c:"Travel", img:"gran-canaria", ig:P("reel/CK9h9_AHl3_"), d:"«Preserve your memories in the jars of art.»"},
  {t:"Pharmacy 128", c:"Business", img:"pharmacy128", ig:P("reel/CKonj17nbPI"), d:"Explainer video για σύγχρονο φαρμακείο."},
  {t:"Athanasiadis Design", c:"Art & product", img:"athanasiadis", ig:P("reel/CKrYntmnAln"), d:"Ξεχωριστό βίντεο για κάθε καμβά του brand."},
  {t:"Noma SKG", c:"Food & drinks", img:"noma", ig:P("reel/CKHXnjUHzWs"), d:"Opening promo video για το Instagram."},
  {t:"Calisthenics Academy", c:"Wellness", img:"calisthenics", ig:P("reel/CJjOlQinF0F"), d:"Η καθημερινότητα της ακαδημίας με τον Γιώργο Βότση."},
  {t:"Pro Dancers Studio", c:"Dance", img:"prodancers", ig:P("reel/CJtd6qpH7FT"), d:"Στο Ensayar bar, με τρεις χορεύτριες."},
  {t:"Cloud9 Pole Dancing", c:"Dance", img:"cloud9", ig:P("reel/CJdQnV9nVPX"), d:"Promo video για σχολή pole dancing."},
  {t:"Candy Bar SKG", c:"Food & drinks", img:"candybar", ig:P("reel/CJ6p6l5nQTG"), d:"«Creativity is intelligence having fun.»"},
  {t:"Shisha Art × Ellis", c:"Nightlife", img:"shisha-ellis", ig:P("reel/CJ9EvK6AkAb"), d:"4K λήψεις μέσα στο Ellis nightclub."},
  {t:"Gatsby Thessaloniki", c:"Nightlife", img:"gatsby", ig:P("reel/CJG3NHCndsP"), d:"Βόλτα μέσα στην ατμόσφαιρα του χώρου."},
  {t:"Mizutani Scissors", c:"Art & product", img:"mizutani", ig:P("reel/CJOo5VfHQyb"), d:"Product video για ψαλίδια Mizutani."},
  {t:"Damian Prosa", c:"YouTube", img:"damian-prosa", ig:P("reel/CKen5HyHfse"), d:"Promo για επίσημο κανάλι YouTube."},
  {t:"Les Felines", c:"Dance", img:"les-felines", ig:P("reel/CKPAccHHtEe"), d:"«Artistic creative vision, ultra sharp stabilized footage.»"},
  {t:"Sissy Valid Style", c:"YouTube", img:"sissy-valid", ig:P("reel/CI_Od_XHnFr"), d:"YouTube video στο Mediterranean Cosmos."}
];
const NAV = [["work.html","Portfolio","work"],["brief.html","Brief","brief"]];
document.body.insertAdjacentHTML("afterbegin", `
<header class="hdr" id="hdr"><div class="wrap">
  <a class="brand" href="demo.html"><span class="vk">VK</span><small>Konstantinos Vandoros<br>videography</small></a>
  <nav class="nav"><a href="demo.html" class="${page==="home"?"on":""}">Home</a>${NAV.map(([h,t,k])=>`<a href="${h}" class="${k===page?"on":""}">${t}</a>`).join("")}<a href="demo.html#services">Υπηρεσίες</a></nav>
  <div style="display:flex;gap:8px"><a class="btn btn-mag" href="brief.html"><span class="t">Book your video</span><span aria-hidden="true">●</span></a><button class="burger" id="burger" aria-label="Μενού"><span></span><span></span></button></div>
</div></header>
<div class="mmenu" id="mmenu"><button class="x" id="mx" aria-label="Κλείσιμο">×</button><div class="wrap">
  <a class="l" href="demo.html">Home</a>${NAV.map(([h,t])=>`<a class="l" href="${h}">${t}</a>`).join("")}<a class="l" href="demo.html#services">Υπηρεσίες</a>
  <p class="hash" style="margin-top:30px">#filmwithstyle</p>
</div></div>`);
document.body.insertAdjacentHTML("beforeend", `
<footer class="foot"><div class="wrap">
  <div class="foot-grid">
    <div><p style="font:700 34px/1.05 var(--disp);color:#fff;text-transform:uppercase">Stay creative.<br><span class="mag">Film with style.</span></p><p style="margin-top:14px">Videography από τη Θεσσαλονίκη. Από το Miami ως τη Mykonos.</p></div>
    <div><h4>Επικοινωνία</h4><ul><li><a href="${IG}" target="_blank" rel="noopener">Instagram @vandorosmedia</a></li><li><a href="brief.html">Φόρμα brief</a></li><li class="ph" data-note="Μπαίνει το δικό σας τηλέφωνο / email">hello@vandorosmedia.gr</li></ul></div>
    <div><h4>Βάση</h4><ul><li>Θεσσαλονίκη</li><li>Γυρίσματα σε όλη την Ελλάδα & εξωτερικό</li></ul></div>
  </div>
  <div class="foot-bottom"><span>© ${new Date().getFullYear()} Vandoros Media · Konstantinos Vandoros</span><span>Demo από <a href="https://opensite.gr" target="_blank" rel="noopener">OpenSite</a></span></div>
</div></footer>
<div class="mbar"><a class="btn btn-ghost" href="work.html">Portfolio</a><a class="btn btn-mag" href="brief.html">Book your video</a></div>
<div class="lb" id="lb"><button class="x" id="lbX" aria-label="Κλείσιμο">×</button><img id="lbImg" alt=""><p id="lbC"></p><a class="btn btn-mag" id="lbA" target="_blank" rel="noopener">▶ Δείτε το βίντεο στο Instagram</a></div>
<div class="toast" id="toast"></div>
<button class="notes-toggle" id="notesToggle" type="button">Σημειώσεις demo</button>`);
const hdr = $("#hdr"), solid = () => hdr.classList.toggle("solid", scrollY > 30); solid(); addEventListener("scroll", solid, {passive:true});
$("#burger").onclick = () => $("#mmenu").classList.add("on"); $("#mx").onclick = () => $("#mmenu").classList.remove("on");
$$("#mmenu a").forEach(a => a.addEventListener("click", () => $("#mmenu").classList.remove("on")));
const io = new IntersectionObserver(e => e.forEach(x => { if(x.isIntersecting){ x.target.classList.add("in"); io.unobserve(x.target);} }), {threshold:.08});
window.VMreveal = () => $$(".rv:not(.in)").forEach(e => io.observe(e)); VMreveal();
window.VMtoast = t => { const el = $("#toast"); el.textContent = t; el.classList.add("on"); clearTimeout(el._t); el._t = setTimeout(()=>el.classList.remove("on"), 2300); };
window.VMcard = (w, i) => `<button class="shot vf rv" type="button" data-w="${i}"><img src="img/${w.img}.jpg" alt="${w.t}: ${w.c}" loading="lazy"><span class="pill">${w.c}</span><span class="meta"><b>${w.t}</b><span>${w.d}</span></span></button>`;
document.addEventListener("click", e => { const b = e.target.closest("[data-w]"); if(!b) return; const w = VM_WORK[+b.dataset.w];
  $("#lbImg").src = `img/${w.img}.jpg`; $("#lbImg").alt = w.t; $("#lbC").textContent = `${w.t} · ${w.c} · ${w.d}`; $("#lbA").href = w.ig; $("#lb").classList.add("on"); });
const close = () => $("#lb").classList.remove("on");
$("#lbX").onclick = close; $("#lb").onclick = e => { if(e.target.id === "lb") close(); };
addEventListener("keydown", e => { if(e.key === "Escape"){ close(); $("#mmenu").classList.remove("on"); } });
$("#notesToggle").onclick = () => { const on = document.documentElement.classList.toggle("notes"); try{ localStorage.setItem("vm-notes", on?"on":"off"); }catch(e){} };
})();
