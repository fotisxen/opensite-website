/* Fairy Dream · second hand · OpenSite demo */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const H = document.documentElement;
try{ if(H.classList.contains("clean")) sessionStorage.setItem("fd-clean","1"); }catch(e){}
const CLEAN = (()=>{ try{ return sessionStorage.getItem("fd-clean")==="1"; }catch(e){ return false; } })();
if(CLEAN){ H.classList.add("clean"); H.classList.remove("notes"); }
const toast = t => { const el = $("#toast"); el.textContent = t; el.classList.add("on"); clearTimeout(el._t); el._t = setTimeout(()=>el.classList.remove("on"), 2800); };
const eur = n => n.toLocaleString("el-GR",{minimumFractionDigits:0,maximumFractionDigits:2}) + " €";
const pad = n => String(n).padStart(2,"0");
const store = (k, v) => { try{ if(v===undefined) return JSON.parse(localStorage.getItem(k)||"null"); localStorage.setItem(k, JSON.stringify(v)); }catch(e){ return null; } };

/* catalogue: from their posts (names, sizes, prices, measurements are demo values) */
// [img, name, cat, size, price, brand, {b:bust,w:waist,h:hips,l:length}, stretch, sold]
const P = [
 ["01","Μάξι φούστα κλος, μπεζ","bottoms","M",16,"",{w:72,h:110,l:92},false,false],
 ["02","Στράπλες mini φόρεμα με λουλούδια","dresses","S",18,"",{b:80,w:66,l:74},true,false],
 ["03","Low rise τζιν, ίσια γάμπα","denim","S/M",22,"",{w:76,h:94,l:102},false,true],
 ["04","Mini φόρεμα paisley, μπλε","dresses","S",17,"",{b:82,w:70,l:78},true,false],
 ["05","Slip φόρεμα ασύμμετρο, λιλά floral","dresses","M",19,"",{b:88,w:78,l:112},false,false],
 ["06","Baby tee με αυτοκινητάκι","tops","XS/S",12,"",{b:78,l:48},true,false],
 ["07","Μάξι φούστα με σκίσιμο, καφέ","bottoms","S",15,"",{w:68,h:92,l:96},false,false],
 ["08","Baby tee κόκκινο","tops","S",9,"",{b:80,l:46},true,true],
 ["09","Fleece ζακέτα με φερμουάρ, ροζ","tops","M",14,"",{b:100,l:58},false,false],
 ["10","Strapless top, ροζ ριγέ","tops","XS",8,"",{b:72,l:26},true,false],
 ["11","Bustier top ριγέ, μωβ","tops","S",13,"",{b:82,l:42},true,false],
 ["12","Τζιν σορτσάκι cut-off","denim","M",14,"",{w:76,h:98,l:30},false,true],
 ["13","Mini φόρεμα με βολάν, μαύρο","dresses","S",18,"",{b:80,w:68,l:80},true,false],
 ["14","Πουκάμισο tie dye","tops","M/L",15,"",{b:108,l:70},false,false],
 ["15","Τζιν μπουφάν, vintage wash","denim","M",26,"",{b:104,l:56},false,false],
 ["16","Halter top με σχέδια, τιρκουάζ","tops","S",13,"",{b:82,l:40},true,false],
 ["17","Halter top χακί","tops","S",10,"",{b:80,l:38},true,true],
 ["18","Παντελόνι καμπάνα, μαύρο","bottoms","S",17,"",{w:68,h:92,l:106},true,false],
 ["19","Δαντελένιο cami, floral","tops","S",14,"",{b:80,l:52},false,false],
 ["20","Τζιν bootcut, δύο αποχρώσεις","denim","M",20,"",{w:78,h:98,l:104},false,false],
 ["21","Mesh top με λουλούδια, πορτοκαλί","tops","S/M",12,"",{b:86,l:60},true,false],
 ["22","Mesh μακρυμάνικο floral","tops","S",13,"",{b:82,l:58},true,false],
 ["23","Πουκάμισο με σχέδια, μπλε-πράσινο","tops","M",14,"",{b:102,l:68},false,false],
 ["24","Mesh top με μοτίβα","tops","S",11,"",{b:80,l:56},true,false],
 ["25","Σορτσάκι φόρμας two tone","bottoms","M",16,"Levi's",{w:76,h:104,l:44},true,false],
 ["26","Δαντελένιο top, λάιμ","tops","S",14,"",{b:80,l:44},false,true],
 ["27","Patchwork μάξι φούστα","bottoms","S/M",24,"",{w:70,h:100,l:94},false,false]
].map((r,i)=>({id:"fd"+r[0], img:`img/j${r[0]}.webp`, n:r[1], cat:r[2], size:r[3], p:r[4], br:r[5], m:r[6], st:r[7], sold:r[8], i}));
const CAT = { all:"Όλα", dresses:"Φορέματα", tops:"Μπλούζες & tops", bottoms:"Φούστες & παντελόνια", denim:"Τζιν" };

/* body measurements & fit */
let ME = store("fd-me") || null;
function fit(it){
  if(!ME || !it.m) return null;
  const pairs = [];
  if(it.m.b && ME.b) pairs.push(it.m.b - ME.b);
  if(it.m.w && ME.w) pairs.push(it.m.w - ME.w);
  if(it.m.h && ME.h) pairs.push(it.m.h - ME.h);
  if(!pairs.length) return null;
  const lo = it.st ? -7 : -1, hi = 14;
  if(pairs.some(d => d < lo)) return ["tight","Μάλλον στενό"];
  if(pairs.every(d => d > hi)) return ["loose","Φαρδύ / oversized"];
  return ["ok","Σου κάνει"];
}

/* cart & holds */
const cart = store("fd-cart") || [];
const holds = store("fd-holds") || {};
const saveCart = () => { store("fd-cart", cart); $$(".bag b").forEach(b => b.textContent = cart.length); };
const held = id => holds[id] && holds[id] > Date.now();

/* grid */
const grid = $("#grid");
const F = { cat:"all", size:"all", avail:false, sort:"new" };
function card(it){
  const f = fit(it);
  return `<article class="it${it.sold?" sold":""}" data-id="${it.id}">
    <div class="im"><img src="${it.img}" alt="${it.n}" loading="lazy"><span class="tag">1 κομμάτι · ${it.size}</span>${held(it.id)?`<span class="hold">κρατημένο</span>`:""}</div>
    <div class="in"><div class="nm">${it.n}</div>
    <div class="row"><span class="pr">${eur(it.p)}</span>${f && !it.sold ? `<span class="fitc ${f[0]}">${f[1]}</span>` : `<span class="mono" style="color:var(--mute)">${it.br||CAT[it.cat]}</span>`}</div></div>
  </article>`;
}
function draw(){
  let L = P.filter(it => (F.cat==="all" || it.cat===F.cat) && (F.size==="all" || it.size.includes(F.size)) && (!F.avail || !it.sold));
  if(F.sort==="low") L.sort((a,b)=>a.p-b.p); else if(F.sort==="high") L.sort((a,b)=>b.p-a.p); else if(F.sort==="fit" && ME) L.sort((a,b)=>((fit(b)||[""])[0]==="ok")-((fit(a)||[""])[0]==="ok"));
  L.sort((a,b)=>a.sold-b.sold);
  grid.innerHTML = L.map(card).join("");
  $("#empty").style.display = L.length ? "none" : "block";
  $("#count").textContent = `${L.filter(x=>!x.sold).length} διαθέσιμα · ${L.filter(x=>x.sold).length} sold`;
}
if(grid){
  $("#cats").innerHTML = Object.entries(CAT).map(([k,v])=>`<button class="ch${k==="all"?" on":""}" data-c="${k}">${v}</button>`).join("");
  $("#cats").onclick = e => { const b = e.target.closest(".ch"); if(!b) return; F.cat = b.dataset.c; $$("#cats .ch").forEach(x=>x.classList.toggle("on", x===b)); draw(); };
  $("#size").onchange = e => { F.size = e.target.value; draw(); };
  $("#sort").onchange = e => { F.sort = e.target.value; draw(); };
  $("#avail").onclick = e => { F.avail = !F.avail; e.currentTarget.classList.toggle("on", F.avail); draw(); };
  grid.onclick = e => { const c = e.target.closest(".it"); if(!c) return; const it = P.find(x=>x.id===c.dataset.id); if(it.sold){ toast("Αυτό έφυγε! Γράψε στο «Ψάχνω κάτι» και σου στέλνουμε όταν βρούμε παρόμοιο."); return; } open(it); };
  draw();
}

/* measurements form */
const mf = $("#meForm");
if(mf){
  if(ME){ $("#mb").value = ME.b||""; $("#mw").value = ME.w||""; $("#mh").value = ME.h||""; }
  const upd = () => { const v = id => +$(id).value || 0; ME = { b:v("#mb"), w:v("#mw"), h:v("#mh") }; if(!ME.b && !ME.w && !ME.h) ME = null; store("fd-me", ME); draw();
    $("#meMsg").textContent = ME ? `Δες στις κάρτες ποια κομμάτια σου κάνουν: ${P.filter(x=>!x.sold && (fit(x)||[""])[0]==="ok").length} από ${P.filter(x=>!x.sold).length}.` : "Τα μέτρα μένουν μόνο στη συσκευή σου."; };
  $$("input", mf).forEach(i => i.addEventListener("input", upd));
  mf.onsubmit = e => { e.preventDefault(); upd(); location.hash = "shop"; };
  upd();
}

/* product modal */
const mod = $("#mod");
function open(it){
  const f = fit(it), lab = { b:"Στήθος (περιφέρεια)", w:"Μέση", h:"Γοφοί", l:"Μήκος" };
  $("#mImg").src = it.img; $("#mImg").alt = it.n;
  $("#mName").textContent = it.n;
  $("#mMeta").textContent = `${CAT[it.cat]} · νούμερο ${it.size}${it.br?" · "+it.br:""} · ${it.st?"με ελαστικότητα":"χωρίς ελαστικότητα"}`;
  $("#mPrice").textContent = eur(it.p);
  $("#mFit").innerHTML = f ? `<span class="fitc ${f[0]}">${f[1]}</span>` : `<a href="#fit" class="mono" style="border-bottom:1px solid" data-close>Βάλε τα μέτρα σου για να δεις αν σου κάνει</a>`;
  $("#mTable").innerHTML = Object.entries(it.m).map(([k,v])=>`<tr><td>${lab[k]}</td><td>${v} cm${ME && ME[k] ? ` <span class="you">· εσύ ${ME[k]}</span>` : ""}</td></tr>`).join("");
  const inCart = cart.includes(it.id);
  $("#mAdd").textContent = inCart ? "Είναι ήδη στο καλάθι" : "Στο καλάθι";
  $("#mAdd").onclick = () => { if(!cart.includes(it.id)){ cart.push(it.id); saveCart(); } mod.classList.remove("on"); toast("Μπήκε στο καλάθι. Είναι μοναδικό, μην το αφήσεις πολύ!"); };
  $("#mHold").textContent = held(it.id) ? "Κρατημένο για σένα" : "Κράτησέ το 24 ώρες";
  $("#mHold").onclick = () => { holds[it.id] = Date.now() + 864e5; store("fd-holds", holds); draw(); mod.classList.remove("on"); toast("Το κρατάμε για σένα 24 ώρες. Θα σου έρθει υπενθύμιση πριν λήξει."); };
  mod.classList.add("on");
}
mod?.addEventListener("click", e => { if(e.target===mod || e.target.closest("[data-close]")) mod.classList.remove("on"); });

/* cart drawer */
const drw = $("#drw");
function drawCart(){
  const L = cart.map(id => P.find(x=>x.id===id)).filter(Boolean);
  $("#cLs").innerHTML = L.length ? L.map(it=>`<div class="ln"><img src="${it.img}" alt=""><div><b style="font-weight:700">${it.n}</b><div class="mono" style="color:var(--mute)">${it.size}</div><button class="mono" style="color:var(--red);margin-top:4px" data-rm="${it.id}">αφαίρεση</button></div><span>${eur(it.p)}</span></div>`).join("") : `<p class="mono" style="padding:30px 0;color:var(--mute)">Άδειο. Πήγαινε να ψάξεις θησαυρούς.</p>`;
  const sub = L.reduce((a,x)=>a+x.p,0), how = ($("input[name=ship]:checked")||{}).value || "elta";
  const ship = how==="elta" ? 3 : 0;
  $("#cSub").textContent = eur(sub); $("#cShip").textContent = ship ? eur(ship) : "Δωρεάν"; $("#cTot").textContent = eur(sub + (L.length?ship:0));
  $("#cityBox").style.display = how==="hand" ? "block" : "none";
}
$$(".bag").forEach(b => b.onclick = () => { drawCart(); drw.classList.add("on"); });
drw?.addEventListener("click", e => {
  if(e.target.classList.contains("bg") || e.target.closest("[data-x]")) drw.classList.remove("on");
  const rm = e.target.dataset.rm; if(rm){ cart.splice(cart.indexOf(rm),1); saveCart(); drawCart(); }
});
drw?.addEventListener("change", drawCart);
$("#pay")?.addEventListener("click", () => {
  if(!cart.length) return;
  if(($("#cTel").value||"").replace(/\D/g,"").length < 10){ toast("Βάλε ένα κινητό για να σου στείλουμε την απόδειξη και το tracking."); return; }
  const hand = ($("input[name=ship]:checked")||{}).value === "hand";
  cart.forEach(id => { const it = P.find(x=>x.id===id); if(it) it.sold = true; });
  cart.length = 0; saveCart(); draw(); drw.classList.remove("on");
  toast(hand ? "Η παραγγελία πέρασε! Θα σου στείλουμε μήνυμα για να κανονίσουμε πού θα βρεθούμε." : "Η παραγγελία πέρασε! Θα σου στείλουμε SMS με τον αριθμό ΕΛΤΑ.");
});
saveCart();

/* drop countdown: next Sunday 20:00 */
const cd = $("#dropCd");
if(cd){
  const next = () => { const d = new Date(); d.setHours(20,0,0,0); const add = (7 - d.getDay()) % 7; d.setDate(d.getDate() + add); if(d <= new Date()) d.setDate(d.getDate()+7); return d; };
  const T = next();
  const tick = () => { let s = Math.max(0, Math.floor((T - new Date())/1000)); const d = Math.floor(s/86400); s%=86400; const h = Math.floor(s/3600); s%=3600; const m = Math.floor(s/60); const sec = s%60;
    cd.innerHTML = `${d}<small>μέρες</small>${pad(h)}<small>ώρες</small>${pad(m)}<small>λεπτά</small>${pad(sec)}<small>δευτ.</small>`; };
  tick(); setInterval(tick, 1000);
  $("#dropForm").onsubmit = e => { e.preventDefault(); const v = $("#dropMail").value; if(!/\S+@\S+\.\S+/.test(v) && v.replace(/\D/g,"").length<10){ toast("Βάλε email ή κινητό."); return; } e.target.reset(); toast("Θα σε ειδοποιήσουμε 10 λεπτά πριν ανέβει το drop."); };
}
$("#lfForm")?.addEventListener("submit", e => { e.preventDefault(); if(($("#lfWhat").value||"").trim().length < 4){ toast("Γράψε τι ψάχνεις, π.χ. «low rise τζιν, S»."); return; } e.target.reset(); toast("Το σημειώσαμε! Μόλις βρούμε κάτι σαν αυτό, σου στέλνουμε πρώτη."); });
$("#sellForm")?.addEventListener("submit", e => { e.preventDefault(); e.target.reset(); toast("Λάβαμε τις φωτογραφίες σου. Θα σου απαντήσουμε με πρόταση μέσα σε 2 μέρες."); });

/* chrome */
$(".notes-toggle")?.addEventListener("click", e => { const on = H.classList.toggle("notes"); e.target.textContent = "Σημειώσεις demo: " + (on?"ON":"OFF"); });
})();
