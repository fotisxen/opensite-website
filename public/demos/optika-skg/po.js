/* Περί Οφθαλμού · OpenSite demo · κοινά + συλλογή + λίστα δοκιμής */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const page = document.body.dataset.page || "home";
const TEL = "+302310508597", TELV = "2310 508 597", ADDR = "Φράγκων 2, Θεσσαλονίκη 546 26";
const IG = "https://www.instagram.com/optika_skg/";
// Σκελετοί από τα posts τους · σχήμα/τύπος περιγραφικά
window.PO_F = [
  {id:"oscar-frank-gold",b:"Oscar x Frank",n:"Μεταλλικό οβάλ",t:"sun",s:"round"},{id:"oscar-frank-duo",b:"Oscar x Frank",n:"Aviator με φωτοχρωμικούς φακούς",t:"sun",s:"aviator"},
  {id:"wakawa-pilot",b:"Wakawa",n:"Pilot, έμπνευση από την Ιαπωνία",t:"sun",s:"aviator"},{id:"kaleos-havana",b:"Kaleos",n:"Ταρταρούγα με HD φακούς",t:"sun",s:"rect"},
  {id:"kaleos-lupoli",b:"Kaleos",n:"Lupoli",t:"sun",s:"square"},{id:"kaleos-titanium",b:"Kaleos",n:"Τιτάνιο, διπλή γέφυρα",t:"sun",s:"aviator"},
  {id:"canada-goose",b:"Canada Goose",n:"Στενή μαύρη γεωμετρία",t:"sun",s:"rect"},{id:"ferragamo-black",b:"Ferragamo",n:"Oversized μαύρο",t:"sun",s:"square"},
  {id:"ferragamo-burgundy",b:"Ferragamo",n:"Burgundy, ιταλική γραμμή",t:"sun",s:"square"},{id:"ana-hickmann",b:"Ana Hickmann",n:"Best seller χωρίς σκελετό",t:"sun",s:"round"},
  {id:"offwhite",b:"Off-White",n:"Bold μαύρο",t:"sun",s:"rect"},{id:"gucci-havana",b:"Gucci",n:"Cat-eye ταρταρούγα",t:"sun",s:"cat"},
  {id:"gast-anima",b:"Gast",n:"ANIMA Classic Havana",t:"optical",s:"round"},{id:"gast-jade",b:"Gast",n:"JADE OPT Matte Gold",t:"optical",s:"round"},
  {id:"gast-vetra",b:"Gast",n:"VETRA Black",t:"optical",s:"square"},{id:"gast-pai",b:"Gast",n:"PAI Mint-flavored",t:"sun",s:"rect"},
  {id:"gast-tutto",b:"Gast",n:"TUTTO Black Blue",t:"sun",s:"square"},{id:"gast-syn",b:"Gast",n:"SYN Classic Havana",t:"sun",s:"aviator"}
];
const NAV = [["collection.html","Συλλογή","col"],["visit.html","Κατάστημα & έλεγχος όρασης","visit"]];
document.body.insertAdjacentHTML("afterbegin", `
<header class="hdr"><div class="wrap">
  <a class="brand" href="demo.html"><span class="eyeic" aria-hidden="true"></span><span><b>Περί Οφθαλμού</b><small>οπτικά · since 2003</small></span></a>
  <nav class="nav"><a href="demo.html" class="${page==="home"?"on":""}">Αρχική</a>${NAV.map(([h,t,k])=>`<a href="${h}" class="${k===page?"on":""}">${t}</a>`).join("")}<a href="collection.html#shape">Βρες το σχήμα σου</a></nav>
  <div style="display:flex;gap:8px;align-items:center"><button class="wish" id="wishBtn" type="button" aria-label="Λίστα δοκιμής">♡<i id="wishN">0</i></button><a class="btn btn-r" href="visit.html#exam"><span class="t">Έλεγχος όρασης</span><span aria-hidden="true">👁</span></a><button class="burger" id="burger" aria-label="Μενού"><span></span><span></span></button></div>
</div></header>
<div class="mmenu" id="mmenu"><button class="x" id="mx" aria-label="Κλείσιμο">×</button><div class="wrap">
  <a class="l" href="demo.html">Αρχική</a>${NAV.map(([h,t])=>`<a class="l" href="${h}">${t}</a>`).join("")}<a class="l" href="collection.html#shape">Βρες το σχήμα σου</a>
  <p style="margin-top:24px">${ADDR}<br><a href="tel:${TEL}">${TELV}</a></p>
</div></div>`);
document.body.insertAdjacentHTML("beforeend", `
<footer class="foot"><div class="wrap">
  <div class="foot-grid">
    <div><p style="font:300 38px/1.05 var(--disp);color:#fff">Find your pair.</p><p style="margin-top:10px">Πάνω από 80 brands γυαλιών ηλίου & οράσεως στο κέντρο της Θεσσαλονίκης, από το 2003.</p></div>
    <div><h4>Κατάστημα</h4><ul><li>${ADDR}</li><li><a href="tel:${TEL}">${TELV}</a></li><li class="ph" data-note="Ενδεικτικό ωράριο">Δευ–Παρ 09:30–21:00 · Σάβ 09:30–15:30</li></ul></div>
    <div><h4>Social</h4><ul><li><a href="${IG}" target="_blank" rel="noopener">Instagram @optika_skg</a></li><li><a href="collection.html">Συλλογή</a></li></ul></div>
  </div>
  <div class="foot-bottom"><span>© ${new Date().getFullYear()} Οπτικά Περί Οφθαλμού</span><span>Demo από <a href="https://opensite.gr" target="_blank" rel="noopener">OpenSite</a></span></div>
</div></footer>
<div class="mbar"><a class="btn btn-line" href="tel:${TEL}" style="background:#fff">Κλήση</a><a class="btn btn-r" href="collection.html#shape">Βρες το σχήμα σου</a></div>
<div class="scrim" id="scrim"></div>
<aside class="drawer" id="drawer" aria-label="Λίστα δοκιμής"><div class="dr-head"><h3>Θέλω να τα δοκιμάσω</h3><button id="drX" style="font-size:32px;width:44px;height:44px" aria-label="Κλείσιμο">×</button></div><div class="dr-body" id="drBody"></div></aside>
<div class="lb" id="lb"><button class="x" id="lbX" aria-label="Κλείσιμο">×</button><img id="lbImg" alt=""></div>
<div class="toast" id="toast"></div>
<button class="notes-toggle" id="notesToggle" type="button">Σημειώσεις demo</button>`);
$("#burger").onclick = () => $("#mmenu").classList.add("on"); $("#mx").onclick = () => $("#mmenu").classList.remove("on");
$$("#mmenu a").forEach(a => a.addEventListener("click", () => $("#mmenu").classList.remove("on")));
const io = new IntersectionObserver(e => e.forEach(x => { if(x.isIntersecting){ x.target.classList.add("in"); io.unobserve(x.target);} }), {threshold:.08});
window.POreveal = () => $$(".rv:not(.in)").forEach(e => io.observe(e)); POreveal();
const toast = t => { const el = $("#toast"); el.textContent = t; el.classList.add("on"); clearTimeout(el._t); el._t = setTimeout(()=>el.classList.remove("on"), 2300); };
window.POtoast = toast;
/* λίστα δοκιμής στο κατάστημα */
let W = []; try{ W = JSON.parse(localStorage.getItem("po-wish")||"[]"); }catch(e){}
const save = () => { try{ localStorage.setItem("po-wish", JSON.stringify(W)); }catch(e){} $("#wishN").textContent = W.length; $$("[data-wish]").forEach(b => { const on = W.includes(b.dataset.wish); b.classList.toggle("on", on); b.textContent = on ? "✓ Στη λίστα δοκιμής" : "♡ Θέλω να το δοκιμάσω"; }); };
window.POwish = id => { W = W.includes(id) ? W.filter(x=>x!==id) : [...W, id]; save(); if(W.includes(id)) toast("Μπήκε στη λίστα δοκιμής ♡"); };
function drawW(done){ const b = $("#drBody");
  if(done) return;
  if(!W.length){ b.innerHTML = `<p class="small" style="text-align:center;padding:30px 0">Η λίστα είναι άδεια.<br><a href="collection.html" style="color:var(--rust);font-weight:600">Δες τη συλλογή →</a></p>`; return; }
  b.innerHTML = W.map(id => { const f = PO_F.find(x=>x.id===id); return `<div class="wi"><img src="img/${f.id}.jpg" alt=""><div><b>${f.b}</b><div class="small">${f.n}</div></div><button data-rm="${f.id}" style="color:var(--rust);font-size:13px">✕</button></div>`; }).join("")
   + `<p class="small">Τα κρατάμε στην άκρη για να τα δοκιμάσεις στη Φράγκων 2.</p><label class="field"><span>Όνομα</span><input id="wn"></label><label class="field"><span>Κινητό</span><input id="wm" inputmode="tel"></label><label class="field"><span>Πότε θα περάσεις;</span><input id="wd" type="date"></label><p class="err" id="we"></p><button class="btn btn-r" id="wgo" type="button">Κράτησέ τα για δοκιμή</button>`;
  $$("[data-rm]",b).forEach(x => x.onclick = () => { POwish(x.dataset.rm); drawW(); });
  $("#wgo").onclick = () => { const n = $("#wn").value.trim(), m = $("#wm").value.replace(/\D/g,"");
    if(!n || m.length < 10){ $("#we").textContent = "Όνομα και κινητό."; return; }
    b.innerHTML = `<div style="text-align:center;padding:30px 4px"><h3 style="font-size:32px">Σε περιμένουν! 👓</h3><p style="margin:10px 0">${W.length} ${W.length===1?"σκελετός κρατήθηκε":"σκελετοί κρατήθηκαν"} για δοκιμή${$("#wd").value?" στις "+new Date($("#wd").value+"T12:00").toLocaleDateString("el-GR",{day:"numeric",month:"long"}):""}.</p><p class="small">Θα λάβεις SMS επιβεβαίωσης. (demo)</p></div>`; W = []; save(); }; }
const open = () => { drawW(); $("#drawer").classList.add("on"); $("#scrim").classList.add("on"); };
const close = () => { $("#drawer").classList.remove("on"); $("#scrim").classList.remove("on"); $("#lb").classList.remove("on"); };
$("#wishBtn").onclick = open; $("#drX").onclick = close; $("#scrim").onclick = close;
document.addEventListener("click", e => { const w = e.target.closest("[data-wish]"); if(w){ POwish(w.dataset.wish); return; } const z = e.target.closest(".zoom"); if(!z) return; const im = z.querySelector("img") || z; $("#lbImg").src = im.src; $("#lbImg").alt = im.alt; $("#lb").classList.add("on"); });
$("#lbX").onclick = close; $("#lb").onclick = e => { if(e.target.id === "lb") close(); };
addEventListener("keydown", e => { if(e.key === "Escape"){ close(); $("#mmenu").classList.remove("on"); } });
window.POsave = save; save();
$("#notesToggle").onclick = () => { const on = document.documentElement.classList.toggle("notes"); try{ localStorage.setItem("po-notes", on?"on":"off"); }catch(e){} };
})();
