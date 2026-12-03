/* ΚΑΠΤΑΙΝ · Meat Greek · OpenSite demo · κοινά: header, menu, footer, καλάθι παραγγελίας, lightbox */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const page = document.body.dataset.page || "home";
const TEL = "+302311827514", TELV = "2311 827 514", ADDR = "Προξένου Κορομηλά 9, Θεσσαλονίκη 546 22";
const IG = "https://www.instagram.com/captain.skg/";
const NAV = [["menu.html","Μενού & Παραγγελία","menu"],["shop.html","Το μαγαζί","shop"]];

document.body.insertAdjacentHTML("afterbegin", `
<header class="hdr" id="hdr"><div class="wrap">
  <a class="brand" href="demo.html"><img src="img/logo.jpg" alt="Λογότυπο ΚΑΠΤΑΙΝ"><span><b>Καπταίν</b><small>meat greek</small></span></a>
  <nav class="nav"><a href="demo.html" class="${page==="home"?"on":""}">Αρχική</a>${NAV.map(([h,t,k])=>`<a href="${h}" class="${k===page?"on":""}">${t}</a>`).join("")}</nav>
  <div class="hdr-cta"><button class="bag" id="bagBtn" type="button"><span class="t">Παραγγελία</span><i id="bagN">0</i></button><button class="burger" id="burger" aria-label="Μενού"><span></span><span></span></button></div>
</div></header>
<div class="mmenu" id="mmenu"><button class="x" id="mx" aria-label="Κλείσιμο">×</button><div class="wrap">
  <a class="l" href="demo.html">Αρχική</a>${NAV.map(([h,t])=>`<a class="l" href="${h}">${t}</a>`).join("")}
  <p style="margin-top:26px;color:#bdb6a8">${ADDR}<br><a href="tel:${TEL}" style="color:#fff;font-weight:700">${TELV}</a></p>
</div></div>`);

document.body.insertAdjacentHTML("beforeend", `
<footer class="foot"><div class="wrap">
  <div class="foot-grid">
    <div><p class="brush" style="font-size:34px;color:#fff;line-height:1.1">Ο αρχηγός στο σουβλάκι.</p>
      <p style="margin-top:12px">Σουβλάκια, πίτες και γενναίες μερίδες πατάτες στο κέντρο της Θεσσαλονίκης, από τις 23 Δεκεμβρίου 2022.</p></div>
    <div><h4>Βρείτε μας</h4><ul><li>${ADDR}</li><li><a href="https://maps.google.com/?q=Προξένου+Κορομηλά+9+Θεσσαλονίκη" target="_blank" rel="noopener">Οδηγίες στον χάρτη →</a></li></ul></div>
    <div><h4>Παραγγελίες</h4><ul><li><a href="tel:${TEL}">📞 ${TELV}</a></li><li><a href="menu.html">Online από το site</a></li><li>Delivery και μέσω Wolt</li></ul></div>
    <div><h4>Social</h4><ul><li><a href="${IG}" target="_blank" rel="noopener">Instagram @captain.skg</a></li><li class="ph" data-note="Ενδεικτικό ωράριο, μπαίνει το δικό σας">Καθημερινά 12:00–01:00</li></ul></div>
  </div>
  <div class="foot-bottom"><span>© ${new Date().getFullYear()} ΚΑΠΤΑΙΝ · Meat Greek</span><span>Demo από <a href="https://opensite.gr" target="_blank" rel="noopener">OpenSite</a></span></div>
</div></footer>
<div class="mbar"><a class="btn btn-chalk" href="tel:${TEL}" style="background:#fff;box-shadow:0 8px 24px -10px rgba(0,0,0,.5)">📞 Κλήση</a><a class="btn btn-red" href="menu.html#builder">Παραγγελία</a></div>
<div class="scrim" id="scrim"></div>
<aside class="drawer" id="drawer" aria-label="Παραγγελία"><div class="dr-head"><h3>Η παραγγελία σου</h3><button id="drX" style="font-size:32px;width:44px;height:44px" aria-label="Κλείσιμο">×</button></div><div class="dr-body" id="drBody"></div><div class="dr-foot" id="drFoot"></div></aside>
<div class="lb" id="lb"><button class="x" id="lbX" aria-label="Κλείσιμο">×</button><button class="pv" id="lbP" aria-label="Προηγούμενη">‹</button><img id="lbImg" alt=""><button class="nx" id="lbN" aria-label="Επόμενη">›</button><p id="lbC"></p></div>
<div class="toast" id="toast"></div>
<button class="notes-toggle" id="notesToggle" type="button">Σημειώσεις demo</button>`);

/* header */
const hdr = $("#hdr"); const solid = () => hdr.classList.toggle("solid", scrollY > 30 || page !== "home"); solid(); addEventListener("scroll", solid, {passive:true});
$("#burger").onclick = () => $("#mmenu").classList.add("on"); $("#mx").onclick = () => $("#mmenu").classList.remove("on");
const io = new IntersectionObserver(e => e.forEach(x => { if(x.isIntersecting){ x.target.classList.add("in"); io.unobserve(x.target);} }), {threshold:.12});
$$(".rv").forEach(e => io.observe(e));
const toast = t => { const el = $("#toast"); el.textContent = t; el.classList.add("on"); clearTimeout(el._t); el._t = setTimeout(()=>el.classList.remove("on"), 2200); };
window.CPtoast = toast;

/* παραγγελία (χωρίς τιμές: μπαίνει ο δικός τους τιμοκατάλογος) */
let bag = []; try{ bag = JSON.parse(localStorage.getItem("cp-bag")||"[]"); }catch(e){}
let mode = "pickup", done = false;
const save = () => { try{ localStorage.setItem("cp-bag", JSON.stringify(bag)); }catch(e){} badge(); };
const badge = () => { $("#bagN").textContent = bag.reduce((a,b)=>a+b.q,0); };
badge();
window.CPadd = (name, det = "", q = 1) => {
  const ex = bag.find(b => b.name === name && b.det === det); if(ex) ex.q += q; else bag.push({name, det, q});
  save(); const b = $("#bagBtn"); b.classList.remove("bump"); void b.offsetWidth; b.classList.add("bump"); toast("Μπήκε στην παραγγελία ✓ " + name);
};
function draw(){
  const body = $("#drBody"), foot = $("#drFoot");
  if(done) return;
  if(!bag.length){ body.innerHTML = `<div style="text-align:center;padding:40px 10px"><p class="brush" style="font-size:30px">Άδειο ακόμα!</p><p class="small" style="margin:8px 0 18px">Φτιάξε την πίτα σου ή διάλεξε από το μενού.</p><a class="btn btn-red" href="menu.html#builder">Στο μενού</a></div>`; foot.innerHTML = ""; return; }
  body.innerHTML = bag.map((b,i)=>`<div class="li"><div><b>${b.name}</b>${b.det?`<div class="small">${b.det}</div>`:""}</div><div style="display:flex;flex-direction:column;gap:6px;align-items:flex-end"><span class="qty"><button data-m="${i}" aria-label="Λιγότερο">−</button><span>${b.q}</span><button data-p="${i}" aria-label="Περισσότερο">+</button></span><button class="rm" data-r="${i}">Αφαίρεση</button></div></div>`).join("")
   + `<div class="seg" role="tablist"><button data-mode="pickup" class="${mode==="pickup"?"on":""}">Παραλαβή</button><button data-mode="delivery" class="${mode==="delivery"?"on":""}">Delivery</button></div>
   <label class="field"><span>Όνομα</span><input id="oName" autocomplete="name"></label>
   <label class="field"><span>Κινητό</span><input id="oTel" inputmode="tel" autocomplete="tel"></label>
   ${mode==="delivery"?`<label class="field"><span>Διεύθυνση & όροφος</span><input id="oAddr" autocomplete="street-address" placeholder="π.χ. Τσιμισκή 40, 3ος, κουδούνι Παπαδόπουλος"></label>`:`<label class="field"><span>Ώρα παραλαβής</span><select id="oTime">${slots()}</select></label>`}
   <label class="field"><span>Σχόλια</span><textarea id="oNote" rows="2" placeholder="π.χ. χωρίς κρεμμύδι, έξτρα σάλτσα"></textarea></label>
   <p class="note ph" data-note="Τιμές & ελάχιστη παραγγελία από τον δικό σας τιμοκατάλογο">Το σύνολο υπολογίζεται αυτόματα με τις τιμές του καταστήματος.</p>`;
  foot.innerHTML = `<p class="err" id="oErr"></p><button class="btn btn-red" id="oGo" style="width:100%">Στείλε την παραγγελία</button><p class="small" style="text-align:center">Ή πάρε τηλέφωνο: <a href="tel:${TEL}" style="color:var(--ink);font-weight:700">${TELV}</a></p>`;
  $$("[data-p]",body).forEach(b=>b.onclick=()=>{ bag[+b.dataset.p].q++; save(); draw(); });
  $$("[data-m]",body).forEach(b=>b.onclick=()=>{ const x = bag[+b.dataset.m]; x.q--; if(!x.q) bag.splice(+b.dataset.m,1); save(); draw(); });
  $$("[data-r]",body).forEach(b=>b.onclick=()=>{ bag.splice(+b.dataset.r,1); save(); draw(); });
  $$("[data-mode]",body).forEach(b=>b.onclick=()=>{ mode = b.dataset.mode; draw(); });
  $("#oGo").onclick = () => {
    const n = $("#oName").value.trim(), t = $("#oTel").value.replace(/\D/g,"");
    if(!n || t.length < 10){ $("#oErr").textContent = "Συμπλήρωσε όνομα και κινητό (10 ψηφία)."; return; }
    if(mode==="delivery" && !$("#oAddr").value.trim()){ $("#oErr").textContent = "Γράψε τη διεύθυνση παράδοσης."; return; }
    const cnt = bag.reduce((a,b)=>a+b.q,0), when = mode==="pickup" ? $("#oTime").value : "σε περίπου 30–40′";
    done = true; body.innerHTML = `<div style="text-align:center;padding:30px 6px"><img src="img/logo.jpg" alt="" style="width:110px;border-radius:50%;margin:0 auto 14px"><p class="brush" style="font-size:34px">Ευχαριστούμε, ${n.split(" ")[0]}!</p><p style="margin:10px 0">Η παραγγελία σου (${cnt} ${cnt===1?"τεμάχιο":"τεμάχια"}) πήγε κατευθείαν στην κουζίνα.<br><b>${mode==="pickup"?"Παραλαβή: "+when:"Delivery "+when}</b></p><p class="small">Θα λάβεις SMS επιβεβαίωσης. (demo: δεν στέλνεται τίποτα)</p></div>`;
    foot.innerHTML = `<button class="btn btn-line" id="oNew" style="width:100%">Νέα παραγγελία</button>`;
    bag = []; save(); $("#oNew").onclick = () => { done = false; close(); };
  };
}
function slots(){ const d = new Date(); let m = d.getHours()*60 + d.getMinutes() + 20; m = Math.ceil(m/15)*15; const out = ["<option>Όσο πιο γρήγορα γίνεται (~20′)</option>"];
  for(let i=0;i<8;i++){ const x = m + i*15; const h = Math.floor(x/60)%24, mm = x%60; out.push(`<option>${String(h).padStart(2,"0")}:${String(mm).padStart(2,"0")}</option>`); } return out.join(""); }
const open = () => { draw(); $("#drawer").classList.add("on"); $("#scrim").classList.add("on"); };
const close = () => { $("#drawer").classList.remove("on"); $("#scrim").classList.remove("on"); $("#lb").classList.remove("on"); };
window.CPopen = open;
$("#bagBtn").onclick = open; $("#drX").onclick = close; $("#scrim").onclick = close;

/* lightbox για ό,τι έχει .zoom */
let set = [], cur = 0;
const show = () => { const el = set[cur]; $("#lbImg").src = el.dataset.full || el.querySelector("img")?.src || el.src; $("#lbC").textContent = el.dataset.cap || el.querySelector("img")?.alt || el.alt || ""; };
document.addEventListener("click", e => { const z = e.target.closest(".zoom"); if(!z) return; set = $$(".zoom"); cur = set.indexOf(z); show(); $("#lb").classList.add("on"); });
$("#lbX").onclick = close; $("#lbP").onclick = () => { cur = (cur - 1 + set.length) % set.length; show(); }; $("#lbN").onclick = () => { cur = (cur + 1) % set.length; show(); };
$("#lb").onclick = e => { if(e.target.id === "lb") close(); };
addEventListener("keydown", e => { if(e.key === "Escape"){ close(); $("#mmenu").classList.remove("on"); } if($("#lb").classList.contains("on")){ if(e.key==="ArrowLeft") $("#lbP").click(); if(e.key==="ArrowRight") $("#lbN").click(); } });

$("#notesToggle").onclick = () => { const on = document.documentElement.classList.toggle("notes"); try{ localStorage.setItem("cp-notes", on?"on":"off"); }catch(e){} };
})();
