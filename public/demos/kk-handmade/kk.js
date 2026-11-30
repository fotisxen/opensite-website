/* K&K handmade & more · OpenSite demo · shared header/footer/cart */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const page = document.body.dataset.page || "home";
const IG = "https://www.instagram.com/kkhandmadeandmore/", TEL = "+306984346118", TELV = "698 434 6118", ADDR = "Μακεδονίας 50, Εύοσμος Θεσσαλονίκης";
const eur = n => n.toFixed(2).replace(".", ",") + "€";

// Τιμές & μεγέθη από τις περιγραφές των Reels τους (Νοέμβριος 2026)
const P = [
 {id:"velvet", nm:"Βελούδινο φόρεμα", age:"2–7 ετών", grp:"kids", cat:"Φορέματα", pr:19.90, img:"img/velvet-dress.jpg", tag:"Νέο", sz:["2","3","4","5","6","7"], out:["3"], d:"Απλό, βελούδινο, πολύ μαλακό. Ωραία ποιότητα για στυλ και άνεση, για κάθε μέρα και για γιορτές."},
 {id:"bow", nm:"Ροζ φορεματάκι με στρας", age:"2–6 ετών", grp:"kids", cat:"Φορέματα", pr:19.90, img:"img/pink-bow-dress.jpg", tag:"", sz:["2-3","3-4","4-5","5-6"], out:[], d:"Σε γλυκιά ροζ απόχρωση με φιογκάκια από στρας. Εύκολο και άνετο για όλες τις ώρες."},
 {id:"poodle", nm:"Σετ 3 τεμ. γιλέκο · πουκάμισο · παντελόνι", age:"6–18 μηνών", grp:"baby", cat:"Σετάκια", pr:27.90, img:"img/poodle-set.jpg", tag:"Ιδιαίτερο", sz:["6μ","9μ","12μ","18μ"], out:[], d:"Πανέμορφο πλεκτό γιλέκο με χαριτωμένα σχέδια, ριγέ πουκάμισο και παντελόνι σε μπλε απόχρωση."},
 {id:"sequin", nm:"Λαμπερό σετ με παγιέτες", age:"2–6 ετών", grp:"kids", cat:"Σετάκια", pr:29.90, img:"img/sequin-gold.jpg", tag:"Γιορτινό", sz:["2","3","4","5","6"], out:["2"], d:"Για τις γιορτές και τα πάρτι. Λαμπερό σετ σε χρυσό ή μπορντό."},
 {id:"bear", nm:"Βαμβακερό σετάκι «αρκουδάκι»", age:"1–5 ετών", grp:"kids", cat:"Σετάκια", pr:19.90, img:"img/bear-sweater.jpg", tag:"Βαμβακερό", sz:["1","2","3","4","5"], out:[], d:"Υπέροχη ποιότητα, πανέμορφα σχέδια, απίθανα χρώματα. Για αγοράκια και κοριτσάκια."},
 {id:"floralsw", nm:"Βαμβακερό σετ φλοράλ", age:"1–5 ετών", grp:"kids", cat:"Σετάκια", pr:19.90, img:"img/floral-sweat.jpg", tag:"Βαμβακερό", sz:["1","2","3","4","5"], out:["5"], d:"Μαλακό βαμβακερό σετ με λουλουδάκια. Διαθέσιμα κι άλλα σχεδιάκια στο κατάστημα."},
 {id:"floraldr", nm:"Σετ φορεματάκι & κολάν", age:"1–5 ετών", grp:"kids", cat:"Σετάκια", pr:19.90, img:"img/floral-dress-set.jpg", tag:"", sz:["1","2","3","4","5"], out:[], d:"Φλοράλ φορεματάκι με βολάν και ασορτί κολάν."},
 {id:"cozy", nm:"Χουχουλιάρικο σετ 3 τεμ.", age:"3–18 μηνών", grp:"baby", cat:"Βρεφικά", pr:24.90, img:"img/cozy-set.jpg", tag:"Χειμώνας", sz:["3-6μ","6-9μ","9-12μ","12-18μ"], out:[], d:"Κορμάκι, κολάν και χουχουλιάρικη ζακετούλα. Υπέροχη ποιότητα σε υπέροχα σχέδια."}
];
window.KK_P = P;

const NAV = [["shop.html","Κατάστημα","shop"],["sizes.html","Μεγέθη","sizes"],["visit.html","Το μαγαζί","visit"]];
document.body.insertAdjacentHTML("afterbegin", `
<div class="promo">🎀 <b>Το 2ο κομμάτι στη μισή τιμή</b> · υπολογίζεται αυτόματα στο καλάθι · Αποστολές Ελλάδα, Κύπρο & Γερμανία</div>
<header class="hdr" id="hdr"><div class="wrap">
  <a class="brand" href="demo.html"><span class="lg">K&amp;K</span><span><b>K&amp;K handmade</b><small>βρεφικά & παιδικά ρούχα · Εύοσμος</small></span></a>
  <nav class="nav"><a href="demo.html" class="${page==="home"?"on":""}">Αρχική</a>${NAV.map(([h,t,k])=>`<a href="${h}" class="${k===page?"on":""}">${t}</a>`).join("")}</nav>
  <div class="hdr-cta">
    <button class="cart-btn" id="cartBtn"><span class="t">Καλάθι</span> <i id="cartN">0</i></button>
    <button class="burger" id="burger" aria-label="Μενού"><span></span><span></span></button>
  </div>
</div></header>
<div class="mmenu" id="mmenu"><button class="x" id="mx" aria-label="Κλείσιμο">×</button><div class="wrap">
  <a class="l" href="demo.html">Αρχική</a>${NAV.map(([h,t])=>`<a class="l" href="${h}">${t}</a>`).join("")}
  <p class="small" style="margin-top:22px">${ADDR}<br><a href="tel:${TEL}">${TELV}</a></p>
</div></div>`);

document.body.insertAdjacentHTML("beforeend", `
<footer class="foot"><div class="wrap">
  <div class="foot-grid">
    <div><p class="h3" style="color:#fff">Χειροποίητα & επιλεγμένα ρουχαλάκια, με αγάπη από τον Εύοσμο.</p>
      <p class="small" style="color:#cfc4de;margin-top:10px">Βρεφικά, παιδικά και αξεσουάρ. Παραγγελία online, με τηλέφωνο ή από κοντά στο μαγαζί με ραντεβού.</p></div>
    <div><h4>Κατάστημα</h4><ul><li><a href="shop.html?g=baby">Βρεφικά</a></li><li><a href="shop.html?g=kids">Παιδικά</a></li><li><a href="shop.html?c=Σετάκια">Σετάκια</a></li><li><a href="sizes.html">Οδηγός μεγεθών</a></li></ul></div>
    <div><h4>Επικοινωνία</h4><ul><li>${ADDR}</li><li><a href="tel:${TEL}">${TELV}</a></li><li><a href="${IG}" target="_blank" rel="noopener">Instagram @kkhandmadeandmore</a></li></ul></div>
    <div><h4>Αποστολές</h4><ul><li>🇬🇷 Ελλάδα</li><li>🇨🇾 Κύπρος</li><li>🇩🇪 Γερμανία</li></ul></div>
  </div>
  <div class="foot-bottom"><span>© ${new Date().getFullYear()} K&amp;K handmade & more</span><span>Demo από <a href="https://opensite.gr" target="_blank" rel="noopener">OpenSite</a></span></div>
</div></footer>
<div class="scrim" id="scrim"></div>
<div class="qv" id="qv" role="dialog" aria-label="Προϊόν"><button class="x" id="qvX">×</button><div class="qimg"><img id="qvImg" alt=""></div><div class="qbody" id="qvBody"></div></div>
<aside class="drawer" id="drawer" aria-label="Καλάθι">
  <div class="dr-head"><p class="h3">Το καλάθι σου</p><button id="drX" style="font-size:30px;width:44px;height:44px">×</button></div>
  <div class="dr-body" id="drBody"></div>
  <div class="dr-foot" id="drFoot"></div>
</aside>
<div class="toast" id="toast"></div>
<button class="notes-toggle" id="notesToggle" type="button">Σημειώσεις demo</button>`);

$("#burger").onclick = () => $("#mmenu").classList.add("on");
$("#mx").onclick = () => $("#mmenu").classList.remove("on");
const io = new IntersectionObserver(e => e.forEach(x => { if(x.isIntersecting){ x.target.classList.add("in"); io.unobserve(x.target);} }), {threshold:.1});
window.KKreveal = () => $$(".rv:not(.in)").forEach(e => io.observe(e));
KKreveal();

/* ---------- cart ---------- */
let cart = []; try{ cart = JSON.parse(localStorage.getItem("kk-cart")||"[]"); }catch(e){}
let ship = "gr", step = "cart";
const SHIP = { gr:{n:"Ελλάδα",f:3.5,free:50}, cy:{n:"Κύπρος",f:9,free:0}, de:{n:"Γερμανία",f:12,free:0} };
const save = () => { try{ localStorage.setItem("kk-cart", JSON.stringify(cart)); }catch(e){} };
const units = () => cart.flatMap(c => Array(c.q).fill(P.find(p=>p.id===c.id).pr));
function totals(){
  const u = units().sort((a,b)=>b-a); const sub = u.reduce((a,b)=>a+b,0);
  let disc = 0; for(let i=1;i<u.length;i+=2) disc += u[i]/2;   // κάθε 2ο κομμάτι (το φθηνότερο του ζεύγους) -50%
  const s = SHIP[ship]; const after = sub - disc; const sh = !u.length ? 0 : (s.free && after >= s.free ? 0 : s.f);
  return {n:u.length, sub, disc, sh, tot: after + sh};
}
function badge(){ const n = cart.reduce((a,c)=>a+c.q,0); $("#cartN").textContent = n; }
badge();
function toast(t){ const el = $("#toast"); el.textContent = t; el.classList.add("on"); clearTimeout(el._t); el._t = setTimeout(()=>el.classList.remove("on"),1800); }
window.KKadd = (id, sz, q=1) => {
  const p = P.find(x=>x.id===id); sz = sz || p.sz.find(s=>!p.out.includes(s));
  const ex = cart.find(c=>c.id===id && c.sz===sz); if(ex) ex.q += q; else cart.push({id, sz, q});
  save(); badge(); const b = $("#cartBtn"); b.classList.remove("bump"); void b.offsetWidth; b.classList.add("bump");
  const t = totals(); toast(t.n % 2 === 1 ? "Μπήκε στο καλάθι · πρόσθεσε 1 ακόμα για -50% 🎀" : "Μπήκε στο καλάθι · κέρδισες -50% στο 2ο! 🎉");
};
function renderCart(){
  const body = $("#drBody"), foot = $("#drFoot");
  if(step === "done") return;
  if(!cart.length){ body.innerHTML = `<p class="small" style="text-align:center;padding:40px 0">Το καλάθι είναι άδειο.<br><a href="shop.html" style="color:var(--coral);font-weight:700">Δες τα ρουχαλάκια →</a></p>`; foot.innerHTML = ""; return; }
  const t = totals();
  if(step === "cart"){
    body.innerHTML = cart.map((c,i)=>{ const p = P.find(x=>x.id===c.id); return `<div class="ci"><img src="${p.img}" alt=""><div><b>${p.nm}</b><span class="small">Μέγεθος ${c.sz} · ${eur(p.pr)}</span><br><span class="qty" style="margin-top:6px"><button data-m="${i}">−</button><span>${c.q}</span><button data-p="${i}">+</button></span></div><button class="rm" data-r="${i}">Αφαίρεση</button></div>`; }).join("")
      + (t.n % 2 === 1 ? `<div class="hint">🎀 Πρόσθεσε <b>1 κομμάτι ακόμα</b> και το φθηνότερο βγαίνει <b>στη μισή τιμή</b>.</div>` : `<div class="hint" style="background:var(--mint)">🎉 Η προσφορά «2ο κομμάτι -50%» εφαρμόστηκε!</div>`)
      + `<div class="field"><span>Αποστολή σε</span><div class="ship">${Object.entries(SHIP).map(([k,s])=>`<button data-s="${k}" class="${k===ship?"on":""}">${s.n}<small class="ph" data-note="Ενδεικτικά κόστη">${s.free?`δωρεάν από ${s.free}€`:eur(s.f)}</small></button>`).join("")}</div></div>`;
    foot.innerHTML = `<div class="row"><span>Υποσύνολο</span><span>${eur(t.sub)}</span></div>${t.disc?`<div class="row disc"><span>2ο κομμάτι -50%</span><span>−${eur(t.disc)}</span></div>`:""}<div class="row"><span>Μεταφορικά (${SHIP[ship].n})</span><span>${t.sh?eur(t.sh):"Δωρεάν"}</span></div><div class="row tot"><span>Σύνολο</span><span>${eur(t.tot)}</span></div><button class="btn btn-coral" id="goCheck" style="width:100%">Ολοκλήρωση παραγγελίας</button><p class="small" style="text-align:center">Χωρίς DM, χωρίς αναμονή · 24 ώρες το 24ωρο</p>`;
    $$("[data-p]",body).forEach(b=>b.onclick=()=>{ cart[+b.dataset.p].q++; save(); badge(); renderCart(); });
    $$("[data-m]",body).forEach(b=>b.onclick=()=>{ const c = cart[+b.dataset.m]; c.q--; if(!c.q) cart.splice(+b.dataset.m,1); save(); badge(); renderCart(); });
    $$("[data-r]",body).forEach(b=>b.onclick=()=>{ cart.splice(+b.dataset.r,1); save(); badge(); renderCart(); });
    $$("[data-s]",body).forEach(b=>b.onclick=()=>{ ship = b.dataset.s; renderCart(); });
    $("#goCheck").onclick = () => { step = "check"; renderCart(); };
  } else {
    body.innerHTML = `<button class="small" id="back" style="text-align:left">← Πίσω στο καλάθι</button>
      <label class="field"><span>Ονοματεπώνυμο</span><input id="kName" autocomplete="name"></label>
      <label class="field"><span>Κινητό</span><input id="kTel" inputmode="tel" autocomplete="tel"></label>
      <label class="field"><span>Διεύθυνση αποστολής (${SHIP[ship].n})</span><input id="kAddr" autocomplete="street-address"></label>
      <label class="field"><span>Πληρωμή</span><select id="kPay"><option>Κάρτα</option><option>Αντικαταβολή</option><option>Τραπεζική κατάθεση / IRIS</option><option>Παραλαβή από το μαγαζί</option></select></label>
      <label class="field"><span>Σημείωση (π.χ. για δώρο)</span><textarea id="kNote" rows="2"></textarea></label>`;
    foot.innerHTML = `<div class="row tot"><span>Σύνολο</span><span>${eur(t.tot)}</span></div><button class="btn btn-plum" id="kGo" style="width:100%">Αποστολή παραγγελίας</button><div class="okbox" id="kOk"></div>`;
    $("#back").onclick = () => { step = "cart"; renderCart(); };
    $("#kGo").onclick = () => { const ok = $("#kOk");
      if(!$("#kName").value.trim() || $("#kTel").value.replace(/\D/g,"").length < 10){ ok.textContent = "Συμπλήρωσε όνομα και κινητό."; ok.classList.add("on"); return; }
      step = "done"; body.innerHTML = `<div style="text-align:center;padding:30px 6px"><div style="font-size:54px">🎁</div><p class="h3" style="margin:10px 0">Ευχαριστούμε!</p><p class="small">Η παραγγελία σου (${t.n} κομμάτια, ${eur(t.tot)}) καταχωρήθηκε. Θα λάβεις SMS και email με την επιβεβαίωση.<br><br>(demo: δεν στέλνεται τίποτα)</p></div>`;
      foot.innerHTML = `<button class="btn btn-line" id="again" style="width:100%">Συνέχεια αγορών</button>`;
      cart = []; save(); badge(); $("#again").onclick = () => { step = "cart"; closeAll(); };
    };
  }
}
const openCart = () => { if(step==="done") step="cart"; renderCart(); $("#drawer").classList.add("on"); $("#scrim").classList.add("on"); };
const closeAll = () => { $("#drawer").classList.remove("on"); $("#qv").classList.remove("on"); $("#scrim").classList.remove("on"); };
window.KKcart = openCart;
$("#cartBtn").onclick = openCart; $("#drX").onclick = closeAll; $("#scrim").onclick = closeAll; $("#qvX").onclick = closeAll;
addEventListener("keydown", e => { if(e.key==="Escape") closeAll(); });

/* ---------- quick view ---------- */
window.KKview = id => {
  const p = P.find(x=>x.id===id); let sz = null, q = 1;
  $("#qvImg").src = p.img; $("#qvImg").alt = p.nm;
  const draw = () => { $("#qvBody").innerHTML = `<span class="eyebrow">${p.cat} · ${p.age}</span><h2 style="font-size:26px">${p.nm}</h2><p style="font:700 24px/1 var(--round);color:var(--plum)">${eur(p.pr)}</p><p class="small">${p.d}</p>
    <div class="field"><span>Μέγεθος</span><div class="sizes">${p.sz.map(s=>`<button ${p.out.includes(s)?"disabled":""} class="${s===sz?"on":""}" data-z="${s}">${s}</button>`).join("")}</div></div>
    <a href="sizes.html" class="small" style="color:var(--coral);font-weight:700">Δεν ξέρεις το νούμερο; Βρες το σε 10'' →</a>
    <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-top:6px"><span class="qty"><button id="qm">−</button><span>${q}</span><button id="qp">+</button></span><button class="btn btn-coral" id="qAdd" style="flex:1">Στο καλάθι</button></div>
    <p class="small">🎀 Με 2ο κομμάτι, το ένα βγαίνει -50% · 📦 Αποστολές Ελλάδα, Κύπρο, Γερμανία</p>`;
    $$("[data-z]",$("#qvBody")).forEach(b=>b.onclick=()=>{ sz = b.dataset.z; draw(); });
    $("#qm").onclick = () => { q = Math.max(1,q-1); draw(); }; $("#qp").onclick = () => { q++; draw(); };
    $("#qAdd").onclick = () => { if(!sz){ $$(".sizes",$("#qvBody"))[0].style.outline="2px solid var(--coral)"; return; } KKadd(p.id, sz, q); closeAll(); };
  };
  draw(); $("#qv").classList.add("on"); $("#scrim").classList.add("on");
};
window.KKcard = p => `<article class="pc rv"><div class="ph-wrap" onclick="KKview('${p.id}')"><img src="${p.img}" alt="${p.nm}" loading="lazy">${p.tag?`<span class="tag ${p.tag==="Νέο"?"hot":""}">${p.tag}</span>`:""}</div><div class="body"><span class="age">${p.age}</span><h3>${p.nm}</h3><div class="pr"><b>${eur(p.pr)}</b><button class="add" aria-label="Στο καλάθι" onclick="KKview('${p.id}')">+</button></div></div></article>`;

$("#notesToggle").onclick = () => { const on = document.documentElement.classList.toggle("notes"); try{ localStorage.setItem("kk-notes", on?"on":"off"); }catch(e){} };
})();
