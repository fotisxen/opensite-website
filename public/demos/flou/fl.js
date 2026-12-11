/* flou · OpenSite demo */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const PAGE = document.body.dataset.page || "home";
const H = document.documentElement;
/* ?clean ακολουθεί σε όλες τις σελίδες του demo */
try{ if(H.classList.contains("clean")) sessionStorage.setItem("fl-clean","1"); }catch(e){}
const CLEAN = (()=>{ try{ return sessionStorage.getItem("fl-clean")==="1"; }catch(e){ return false; } })();
if(CLEAN){ H.classList.add("clean"); H.classList.remove("notes"); }
function fixLinks(){ if(!CLEAN) return; $$("a[href$='.html'],a[href*='.html#'],a[href*='.html?']").forEach(a=>{ const h=a.getAttribute("href"); if(/^https?:/.test(h)||h.includes("clean")) return; const [p,hash]=h.split("#"); a.setAttribute("href", p+(p.includes("?")?"&":"?")+"clean"+(hash?"#"+hash:"")); }); }
const io = new IntersectionObserver(e => e.forEach(x => { if(x.isIntersecting){ x.target.classList.add("in"); io.unobserve(x.target);} }), {threshold:.08});
const reveal = () => $$(".rv:not(.in)").forEach(e => io.observe(e));
const toast = t => { const el = $("#toast"); el.textContent = t; el.classList.add("on"); clearTimeout(el._t); el._t = setTimeout(()=>el.classList.remove("on"), 2600); };
const eur = n => n.toLocaleString("el-GR",{minimumFractionDigits:n%1?2:0,maximumFractionDigits:2})+" €";
function chrome(){
  document.body.insertAdjacentHTML("beforeend", `<div class="scrim" id="scrim"></div><aside class="drawer" id="drawer"><div class="dr-head"><h3 id="drT"></h3><button id="drX" aria-label="Κλείσιμο">×</button></div><div class="dr-body" id="drBody"></div></aside><div class="lb" id="lb"><button class="x" id="lbX" aria-label="Κλείσιμο">×</button><img id="lbImg" alt=""></div><div class="toast" id="toast" role="status"></div><button class="notes-toggle" id="notesToggle" type="button">Σημειώσεις demo</button>`);
  const mm = $("#mmenu"); if(mm){ $("#burger").onclick = () => mm.classList.add("on"); $("#mx").onclick = () => mm.classList.remove("on"); $$("a", mm).forEach(a => a.addEventListener("click", () => mm.classList.remove("on"))); }
  $("#drX").onclick = closeDr; $("#scrim").onclick = closeDr;
  $("#lbX").onclick = () => $("#lb").classList.remove("on"); $("#lb").onclick = e => { if(e.target.id==="lb") $("#lb").classList.remove("on"); };
  document.addEventListener("click", e => { const z = e.target.closest(".zoom"); if(!z || e.target.closest("button")) return; const im = z.tagName==="IMG" ? z : z.querySelector("img"); if(!im) return; $("#lbImg").src = im.src; $("#lbImg").alt = im.alt; $("#lb").classList.add("on"); });
  addEventListener("keydown", e => { if(e.key==="Escape"){ closeDr(); $("#lb").classList.remove("on"); mm && mm.classList.remove("on"); } });
  $("#notesToggle").onclick = () => { const on = H.classList.toggle("notes"); try{ localStorage.setItem("fl-notes", on?"on":"off"); }catch(e){} };
  fixLinks(); reveal();
}
function openDr(title, html, bind){ $("#drT").textContent = title; $("#drBody").innerHTML = html; $("#drawer").classList.add("on"); $("#scrim").classList.add("on"); bind && bind($("#drBody")); }
function closeDr(){ $("#drawer").classList.remove("on"); $("#scrim").classList.remove("on"); }
const store = { get(k,d){ try{ return JSON.parse(localStorage.getItem("fl-"+k)) ?? d; }catch(e){ return d; } }, set(k,v){ try{ localStorage.setItem("fl-"+k, JSON.stringify(v)); }catch(e){} } };
const phoneOk = v => v.replace(/\D/g,"").length >= 10;
const NA = "New Age Fashion", KC = "Katerina Chatzipetraki", GD = "Greek designer";
const P = [
 {id:"silky", n:"Silky touch παντελόνα", ds:NA, p:89, c:"rouxa", im:["00","19"], sz:"S M L XL", col:["#efe6d8"], tg:"Every closet needs"},
 {id:"printset", n:"Σετ πουκάμισο & παντελόνα με print", ds:NA, p:159, c:"set", im:["02","21"], sz:"S M L", col:["#d9c3a6","#c84a3a"], tg:"SS'26"},
 {id:"pyjama", n:"Pajama set «Blue blossom»", ds:NA, p:139, c:"set", im:["03","37"], sz:"S M L XL", col:["#f1ead7","#6d7fc4"]},
 {id:"hamsa", n:"Πουκάμισο «Hamsa»", ds:GD, p:95, c:"rouxa", im:["17","18"], sz:"S M L", col:["#f4efe6","#d2443a"], tg:"Νέο"},
 {id:"creamtop", n:"Λινό top με ρίγες", ds:GD, p:69, c:"rouxa", im:["20","19"], sz:"S M L", col:["#efe6d8"]},
 {id:"rust", n:"Σακάκι σε χρώμα σκουριάς", ds:GD, p:145, old:189, c:"rouxa", im:["07"], sz:"S M L", col:["#8d3b2c"], tg:"Bazaar"},
 {id:"redblazer", n:"Κόκκινο blazer", ds:GD, p:155, c:"rouxa", im:["12"], sz:"S M L XL", col:["#d02b26"]},
 {id:"pinkemb", n:"Κεντημένο ροζ πουκάμισο", ds:GD, p:99, c:"rouxa", im:["13"], sz:"S M L", col:["#f3c6cc"]},
 {id:"whitedress", n:"Φόρεμα με χρυσά κιονόκρανα", ds:GD, p:149, c:"rouxa", im:["11"], sz:"S M L", col:["#f5f0e6","#b99a3d"]},
 {id:"greenshirt", n:"Διάφανο πουκάμισο «Garden»", ds:GD, p:89, c:"rouxa", im:["05"], sz:"S M L", col:["#4f6b4a","#e7a1b0"]},
 {id:"knit", n:"Πλεκτό με λιλά μοτίβο", ds:GD, p:75, c:"rouxa", im:["04"], sz:"S M L", col:["#c9b3d6"]},
 {id:"blackset", n:"Total black σετ", ds:GD, p:129, c:"set", im:["31"], sz:"S M L XL", col:["#1c1a1a"]},
 {id:"branch", n:"Σκουλαρίκια «Κλαδί»", ds:KC, p:68, c:"kosm", im:["06"], sz:"One", col:["#c9a04a"], tg:"Χειροποίητα"},
 {id:"bluestone", n:"Κολιέ & σκουλαρίκια με μπλε πέτρα", ds:KC, p:72, c:"kosm", im:["10"], sz:"One", col:["#3d5fa8"]},
 {id:"dagger", n:"Κολιέ «Στιλέτο»", ds:KC, p:58, c:"kosm", im:["16"], sz:"One", col:["#c9a04a"]},
 {id:"bracelets", n:"Βραχιόλια με πέτρες", ds:KC, p:45, c:"kosm", im:["22"], sz:"One", col:["#5a6fa0"]},
 {id:"rings", n:"Δαχτυλίδια ρητίνης", ds:KC, p:42, c:"kosm", im:["24"], sz:"One", col:["#9a5a2a"]},
 {id:"necklaces", n:"Κολιέ «Eye & heart»", ds:KC, p:85, c:"kosm", im:["26"], sz:"One", col:["#4fa3c2","#c9a04a"]},
 {id:"hearts", n:"Σκουλαρίκια καρδιές", ds:KC, p:38, c:"kosm", im:["14"], sz:"One", col:["#c9a04a"]},
 {id:"sequin", n:"Τσάντα με παγιέτες", ds:GD, p:65, c:"axes", im:["08"], sz:"One", col:["#2a2a2a"]},
 {id:"belt", n:"Δερμάτινη ζώνη", ds:GD, p:39, c:"axes", im:["09"], sz:"One", col:["#7a4b2a","#c9a46a"]},
 {id:"basket", n:"Ψάθινο καλάθι", ds:GD, p:49, c:"axes", im:["01"], sz:"One", col:["#c9a46a"]},
 {id:"giftbox", n:"Gift box φυσικής περιποίησης", ds:GD, p:45, c:"dora", im:["15"], sz:"One", col:["#c94a3a"]},
 {id:"heartneck", n:"Κολιέ με κόκκινη καρδιά", ds:KC, p:64, c:"kosm", im:["29"], sz:"One", col:["#9b1d1d"]}
];
const CATS = {all:"Όλα", rouxa:"Ρούχα", set:"Σετ", kosm:"Κοσμήματα", axes:"Αξεσουάρ", dora:"Δώρα"};
const img = n => `img/${n}.jpg`;
const byId = id => P.find(x=>x.id===id);
function hsh(s){ let h=2166136261; for(const c of s){ h^=c.charCodeAt(0); h=Math.imul(h,16777619); } return (h>>>0)/4294967295; }
const out = (p,s) => p.sz!=="One" && hsh(p.id+s)<.17;
const FREE = 60;
const LOGO = `<svg viewBox="0 0 170 62" aria-label="FLOU Athens"><defs><path id="arc" d="M112 40 A26 26 0 0 1 162 22"/></defs><text x="0" y="58" font-family="Inter Tight" font-weight="900" font-size="50" letter-spacing="-2" fill="currentColor">FLOU</text><text font-family="Inter Tight" font-weight="700" font-size="11" letter-spacing="2.5" fill="currentColor"><textPath href="#arc">ATHENS</textPath></text></svg>`;
const heart = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>`;

/* chrome */
const NAV=[["demo.html","Αρχική"],["shop.html","Νέα συλλογή"],["shop.html?c=kosm","Κοσμήματα"],["demo.html#visit","Το κατάστημα"]];
function header(){
  const cur=(location.pathname.split("/").pop()||"demo.html")+location.search;
  document.body.insertAdjacentHTML("afterbegin",`<div class="ann">Δωρεάν αποστολή από ${FREE} € · Δοκίμασέ το στο κατάστημα, Πορίνου 2 · <b>Ακρόπολη</b></div>
  <header class="hdr"><div class="wrap"><nav class="nav">${NAV.map(([u,t])=>`<a href="${u}" class="${cur===u?"on":""}">${t}</a>`).join("")}</nav><button class="burger icons" id="burger" aria-label="Μενού" style="width:42px;height:42px;place-items:center">☰</button>
  <a class="logo" href="demo.html">${LOGO}</a>
  <div class="icons"><a href="shop.html" aria-label="Αναζήτηση"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg></a><button id="wlBtn" aria-label="Αγαπημένα">${heart}</button><button id="cartBtn" aria-label="Καλάθι"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 8h14l-1 12H6z"/><path d="M9 8a3 3 0 0 1 6 0"/></svg></button></div></div></header>
  <div class="mmenu" id="mmenu"><button class="x" id="mx" aria-label="Κλείσιμο">×</button><div class="wrap">${NAV.map(([u,t])=>`<a class="l" href="${u}">${t}</a>`).join("")}<a class="l" href="admin.html">Διαχείριση (demo)</a></div></div>`);
  badges();
}
function footer(){
  document.body.insertAdjacentHTML("beforeend",`<footer class="foot"><div class="wrap"><div class="g"><div><a class="logo" href="demo.html">${LOGO}</a><p class="q">Your self-expression tools.</p></div>
  <div><h4>Κατάστημα</h4><p>Πορίνου 2, Ακρόπολη<br>στάση μετρό Ακρόπολη</p><a href="tel:+302130290054">213 029 0054</a><a href="tel:+306946196433">694 619 6433</a></div>
  <div><h4>Αγορές</h4><a href="shop.html">Νέα συλλογή</a><a href="shop.html?c=kosm">Κοσμήματα</a><a href="shop.html?c=dora">Δώρα</a><a href="admin.html">Διαχείριση</a></div>
  <div><h4>Βοήθεια</h4><a href="#">Αποστολές & επιστροφές</a><a href="#">Οδηγός μεγεθών</a><a href="https://www.instagram.com/flouathens.fashionstore/" target="_blank" rel="noopener">Instagram</a></div></div>
  <div class="bt"><span>© ${new Date().getFullYear()} FLOU Athens Store</span><span>Demo από την OpenSite · opensite.gr</span></div></div></footer>
  <div class="mbar"><a href="tel:+302130290054">Κλήση</a><a class="c" href="shop.html">Αγορές</a></div>`);
}
function badges(){ const c=store.get("cart",[]).reduce((s,i)=>s+i.q,0), w=store.get("wl",[]).length; [["#cartBtn",c],["#wlBtn",w]].forEach(([s,n])=>{ const b=$(s); if(!b) return; b.querySelector("b")?.remove(); if(n) b.insertAdjacentHTML("beforeend",`<b>${n}</b>`); }); }
function card(p){ const wl=store.get("wl",[]).includes(p.id); return `<article class="pc rv"><a class="im" href="product.html?id=${p.id}"><img class="a" src="${img(p.im[0])}" alt="${p.n}" loading="lazy">${p.im[1]?`<img class="b" src="${img(p.im[1])}" alt="" loading="lazy">`:""}</a>${p.tg?`<span class="tg ${p.old?"c":""}">${p.tg}</span>`:""}<button class="wl ${wl?"on":""}" data-wl="${p.id}" aria-label="Αγαπημένα">${heart}</button>${p.sz!=="One"?`<div class="qa"><span>Γρήγορη προσθήκη</span>${p.sz.split(" ").map(s=>`<button data-qa="${p.id}|${s}" ${out(p,s)?"disabled":""}>${s}</button>`).join("")}</div>`:""}<span class="ds">${p.ds}</span><h3><a href="product.html?id=${p.id}">${p.n}</a></h3><span class="pr">${eur(p.p)}${p.old?`<s>${eur(p.old)}</s>`:""}</span><div class="sw">${p.col.map(c=>`<i style="background:${c}"></i>`).join("")}</div></article>`; }
function bindCards(root=document){
  $$("[data-wl]",root).forEach(b=>b.onclick=e=>{ e.preventDefault(); let w=store.get("wl",[]); const id=b.dataset.wl; w=w.includes(id)?w.filter(x=>x!==id):[...w,id]; store.set("wl",w); b.classList.toggle("on"); badges(); toast(w.includes(id)?"Στα αγαπημένα σου":"Αφαιρέθηκε"); });
  $$("[data-qa]",root).forEach(b=>b.onclick=()=>{ const [id,s]=b.dataset.qa.split("|"); add(id,s); });
}
function add(id,s,q=1){ const c=store.get("cart",[]); const it=c.find(i=>i.id===id&&i.s===s); if(it) it.q+=q; else c.push({id,s,q}); store.set("cart",c); badges(); cart(); }

/* cart + checkout in drawer */
let CK={step:0, ship:"acs", pay:"card", wrap:false};
function totals(){ const c=store.get("cart",[]); const sub=c.reduce((s,i)=>s+byId(i.id).p*i.q,0); const sh=CK.ship==="store"?0:sub>=FREE?0:3.9; const cod=CK.pay==="cod"?2:0; const wr=CK.wrap?3:0; return {c,sub,sh,cod,wr,tot:sub+sh+cod+wr}; }
function cart(){
  const T=totals(); CK.step=0;
  if(!T.c.length) return openDr("Το καλάθι σου",`<p style="color:var(--mute)">Είναι άδειο. Η νέα συλλογή SS'26 σε περιμένει.</p><a class="btn" style="margin-top:20px" href="shop.html">Δες τη συλλογή</a>`);
  const left=Math.max(0,FREE-T.sub);
  openDr("Το καλάθι σου",`<div class="steps"><span class="on">Καλάθι</span><span>Στοιχεία</span><span>Πληρωμή</span></div>
   <div class="free">${left?`Σου λείπουν <b>${eur(left)}</b> για δωρεάν αποστολή`:"✓ Έχεις δωρεάν αποστολή"}<div class="b"><i style="width:${Math.min(100,T.sub/FREE*100)}%"></i></div></div>
   ${T.c.map((i,ix)=>{ const p=byId(i.id); return `<div class="ci"><img src="${img(p.im[0])}" alt=""><div><h5>${p.n}</h5><small>${p.ds}${i.s!=="One"?" · "+i.s:""}</small><span class="qty"><button data-d="${ix}|-1">−</button><span>${i.q}</span><button data-d="${ix}|1">+</button></span><button class="rm" data-d="${ix}|x">Αφαίρεση</button></div><b>${eur(p.p*i.q)}</b></div>`; }).join("")}
   <label class="ck"><input type="checkbox" id="wrap" ${CK.wrap?"checked":""}> <span>Συσκευασία δώρου με κάρτα · 3 €</span></label>
   <div class="tots"><div class="r t"><span>Υποσύνολο</span><span>${eur(T.sub)}</span></div></div>
   <button class="btn btn-c" style="width:100%;margin-top:14px" id="next">Ολοκλήρωση παραγγελίας</button>`, b=>{
    $$("[data-d]",b).forEach(x=>x.onclick=()=>{ const [ix,v]=x.dataset.d.split("|"); const c=store.get("cart",[]); if(v==="x") c.splice(+ix,1); else { c[+ix].q=Math.max(1,c[+ix].q+ +v); } store.set("cart",c); badges(); cart(); });
    $("#wrap",b).onchange=e=>CK.wrap=e.target.checked;
    $("#next",b).onclick=details;
  });
}
function details(){
  $("#drT").textContent="Στοιχεία αποστολής";
  $("#drBody").innerHTML=`<div class="steps"><span>Καλάθι</span><span class="on">Στοιχεία</span><span>Πληρωμή</span></div>
   <label class="field"><span>Ονοματεπώνυμο</span><input id="fn" autocomplete="name"></label><label class="field"><span>Email</span><input id="fe" type="email" autocomplete="email"></label><label class="field"><span>Κινητό</span><input id="fp" inputmode="tel" autocomplete="tel"></label>
   <h4 style="font:600 11px var(--sans);letter-spacing:.16em;text-transform:uppercase;margin:16px 0 8px">Παράδοση</h4>
   <div class="paym"><button data-sh="acs" class="${CK.ship==="acs"?"on":""}">Courier<small>1–2 εργάσιμες</small></button><button data-sh="store" class="${CK.ship==="store"?"on":""}">Από το κατάστημα<small>Πορίνου 2 · δωρεάν</small></button></div>
   <div id="addr" ${CK.ship==="store"?"hidden":""}><label class="field"><span>Διεύθυνση</span><input id="fa" autocomplete="street-address"></label><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px"><label class="field"><span>Πόλη</span><input id="fc"></label><label class="field"><span>Τ.Κ.</span><input id="fz" inputmode="numeric"></label></div></div>
   <p class="err" id="ferr"></p><button class="btn btn-c" style="width:100%" id="next">Συνέχεια στην πληρωμή</button><button class="ul" style="display:block;margin:14px auto 0;font-size:13px" id="back">Πίσω στο καλάθι</button>`;
  const b=$("#drBody");
  $$("[data-sh]",b).forEach(x=>x.onclick=()=>{ CK.ship=x.dataset.sh; $$("[data-sh]",b).forEach(y=>y.classList.toggle("on",y===x)); $("#addr").hidden=CK.ship==="store"; });
  $("#back").onclick=cart;
  $("#next").onclick=()=>{ const e=$("#ferr"); if($("#fn").value.trim().length<3) return e.textContent="Συμπλήρωσε το ονοματεπώνυμο."; if(!/^\S+@\S+\.\S+$/.test($("#fe").value)) return e.textContent="Το email δεν φαίνεται σωστό."; if(!phoneOk($("#fp").value)) return e.textContent="Γράψε ένα κινητό για τον courier."; if(CK.ship==="acs"&&$("#fa").value.trim().length<4) return e.textContent="Συμπλήρωσε τη διεύθυνση."; CK.name=$("#fn").value.trim(); pay(); };
}
function pay(){
  $("#drT").textContent="Πληρωμή";
  const r=()=>{ const T=totals(); $("#drBody").innerHTML=`<div class="steps"><span>Καλάθι</span><span>Στοιχεία</span><span class="on">Πληρωμή</span></div>
   <div class="paym">${[["card","Κάρτα","Visa · Mastercard"],["apple","Apple / Google Pay","με ένα άγγιγμα"],["iris","IRIS","από την τράπεζά σου"],["cod","Αντικαταβολή","+2 €"],["inst","Άτοκες δόσεις","έως 3 χωρίς τόκο"],["store","Στο κατάστημα","όταν το παραλάβεις"]].filter(x=>x[0]!=="store"||CK.ship==="store").map(([k,t,s])=>`<button data-pm="${k}" class="${CK.pay===k?"on":""}">${t}<small>${s}</small></button>`).join("")}</div>
   <div class="tots"><div class="r"><span>Προϊόντα</span><span>${eur(T.sub)}</span></div><div class="r"><span>Αποστολή</span><span>${T.sh?eur(T.sh):"Δωρεάν"}</span></div>${T.wr?`<div class="r"><span>Συσκευασία δώρου</span><span>${eur(3)}</span></div>`:""}${T.cod?`<div class="r"><span>Αντικαταβολή</span><span>${eur(2)}</span></div>`:""}<div class="r t"><span>Σύνολο</span><span>${eur(T.tot)}</span></div></div>
   <button class="btn btn-c" style="width:100%;margin-top:16px" id="paygo">Πληρωμή ${eur(T.tot)}</button><p style="font-size:12px;color:var(--mute);text-align:center;margin-top:10px">Demo: δεν γίνεται πραγματική χρέωση · Επιστροφή εντός 14 ημερών</p>`;
   $$("[data-pm]").forEach(x=>x.onclick=()=>{ CK.pay=x.dataset.pm; r(); });
   $("#paygo").onclick=()=>{ const code="FL-"+Math.floor(10000+Math.random()*89999); const o=store.get("orders",[]); o.unshift({code,tot:T.tot,n:CK.name,items:T.c.reduce((s,i)=>s+i.q,0),ship:CK.ship,t:Date.now()}); store.set("orders",o); store.set("cart",[]); badges();
     $("#drBody").innerHTML=`<div style="text-align:center;padding:24px 0"><p class="ey">Ευχαριστούμε${CK.name?", "+CK.name.split(" ")[0]:""}</p><h3 style="font:400 38px/1.1 var(--serif);margin:14px 0">Η παραγγελία σου <em style="color:var(--coral)">πέρασε</em></h3><p style="color:var(--mute)">Κωδικός <b>${code}</b>. ${CK.ship==="store"?"Θα σου στείλουμε μήνυμα μόλις είναι έτοιμη στο κατάστημα.":"Θα λάβεις email με το tracking του courier."}</p><button class="btn" style="margin-top:22px" onclick="document.getElementById('drX').click()">Συνέχεια αγορών</button></div>`; };
  }; r();
}
function wishlist(){ const w=store.get("wl",[]).map(byId).filter(Boolean); openDr("Αγαπημένα",w.length?w.map(p=>`<div class="ci"><img src="${img(p.im[0])}" alt=""><div><h5>${p.n}</h5><small>${eur(p.p)}</small><a class="ul" style="font-size:13px" href="product.html?id=${p.id}">Δες το</a></div></div>`).join(""):`<p style="color:var(--mute)">Πάτα την καρδιά σε ό,τι σου αρέσει και θα το βρίσκεις εδώ.</p>`); }

/* pages */
function home(){
  $("#newin").innerHTML=["printset","hamsa","silky","pyjama"].map(id=>card(byId(id))).join("");
  $("#jw").innerHTML=["branch","bluestone","dagger","bracelets","necklaces","rings"].map(id=>{ const p=byId(id); return `<a href="product.html?id=${id}"><img src="${img(p.im[0])}" alt="${p.n}" loading="lazy"><span>${eur(p.p)}</span></a>`; }).join("");
  bindCards();
  const base=[41,33,26]; const voted=store.get("vote",null);
  function show(v){ const t=base.map((x,i)=>x+(v===i?1:0)); const s=t.reduce((a,b)=>a+b,0); $$(".po").forEach((el,i)=>{ el.classList.toggle("me",v===i); $(".bar i",el).style.width=Math.round(t[i]/s*100)+"%"; $(".pct",el).textContent=Math.round(t[i]/s*100)+"% · "+t[i]+" ψήφοι"; }); $("#pollNote").textContent="Ευχαριστούμε! Το νικητήριο κομμάτι έχει κρατήσει τα νούμερα S και M για σένα για 24 ώρες."; }
  $$(".po").forEach((el,i)=>el.onclick=()=>{ if(store.get("vote",null)!=null) return; store.set("vote",i); show(i); });
  if(voted!=null) show(voted);
  const d=new Date().getDay(); $$("#hrs tr").forEach(tr=>tr.classList.toggle("today", tr.dataset.d.split(",").includes(String(d))));
  $("#nl").onsubmit=e=>{ e.preventDefault(); if(!/^\S+@\S+\.\S+$/.test($("#nle").value)) return toast("Γράψε ένα σωστό email"); $("#nl").innerHTML=`<p style="padding:14px;width:100%;font:italic 400 20px var(--serif)">Ο κωδικός <b style="color:var(--coral)">FLOU10</b> είναι στο email σου.</p>`; };
}
function shop(){
  const q=new URLSearchParams(location.search); let F={c:q.get("c")||"all", ds:[], sz:null, max:200, sort:"new"};
  $("#cats").innerHTML=Object.entries(CATS).map(([k,v])=>`<button data-c="${k}" class="${F.c===k?"on":""}">${v}</button>`).join("");
  $("#fds").innerHTML=[NA,KC,GD].map(d=>`<label><input type="checkbox" value="${d}"> ${d==="Greek designer"?"Άλλοι Έλληνες σχεδιαστές":d}</label>`).join("");
  function r(){
    let L=P.filter(p=>(F.c==="all"||p.c===F.c)&&(!F.ds.length||F.ds.includes(p.ds))&&p.p<=F.max&&(!F.sz||p.sz.split(" ").includes(F.sz)&&!out(p,F.sz)));
    if(F.sort==="lo") L.sort((a,b)=>a.p-b.p); if(F.sort==="hi") L.sort((a,b)=>b.p-a.p);
    $("#cnt").textContent=L.length+" κομμάτια"; $("#pgrid").innerHTML=L.map(card).join("")||`<p style="color:var(--mute)">Δεν βρέθηκε κάτι. Δοκίμασε λιγότερα φίλτρα.</p>`; bindCards(); reveal();
  }
  $$("#cats button").forEach(b=>b.onclick=()=>{ F.c=b.dataset.c; $$("#cats button").forEach(x=>x.classList.toggle("on",x===b)); r(); });
  $$("#fds input").forEach(i=>i.onchange=()=>{ F.ds=$$("#fds input:checked").map(x=>x.value); r(); });
  $$("#fsz button").forEach(b=>b.onclick=()=>{ F.sz=F.sz===b.textContent?null:b.textContent; $$("#fsz button").forEach(x=>x.classList.toggle("on",x.textContent===F.sz)); r(); });
  $("#fmax").oninput=e=>{ F.max=+e.target.value; $("#fmaxv").textContent="έως "+eur(F.max); r(); };
  $("#sort").onchange=e=>{ F.sort=e.target.value; r(); };
  $("#fopen").onclick=()=>$("#filt").classList.add("on"); $("#fclose").onclick=()=>$("#filt").classList.remove("on");
  r();
}
function product(){
  const p=byId(new URLSearchParams(location.search).get("id"))||P[1]; document.title=p.n+" · FLOU Athens";
  let s=null, fit=1;
  const ims=[...p.im, ...(p.c==="kosm"?["27","28"]:p.c==="axes"?["18"]:["18","32"])].slice(0,3);
  $("#gal").innerHTML=ims.map(n=>`<img class="zoom" src="${img(n)}" alt="${p.n}">`).join("");
  $("#crumb").innerHTML=`<a href="demo.html">Αρχική</a> / <a href="shop.html?c=${p.c}">${CATS[p.c]}</a> / ${p.n}`;
  $("#ds").textContent=p.ds; $("#nm").textContent=p.n; $("#pr").innerHTML=eur(p.p)+(p.old?` <s style="color:var(--mute);font-weight:400;font-size:16px">${eur(p.old)}</s>`:"")+`<small>ή 3 άτοκες δόσεις των ${eur(Math.round(p.p/3*100)/100)}</small>`;
  const one=p.sz==="One";
  $("#szbox").hidden=one;
  $("#szs").innerHTML=p.sz.split(" ").map(x=>`<button data-s="${x}" class="${out(p,x)?"out":""}">${x}</button>`).join("");
  const upd=()=>{ const o=s&&out(p,s); $("#add").textContent= one?"Στο καλάθι":!s?"Διάλεξε μέγεθος":o?"Ειδοποίησέ με όταν έρθει":"Στο καλάθι · "+eur(p.p); $("#add").disabled=!one&&!s; $("#stock").className="stock"+(s&&hsh(p.id+s)<.4?" low":""); $("#stock span").textContent= !s&&!one?"Διαθέσιμο στο eshop και στο κατάστημα": o?"Εξαντλήθηκε σε αυτό το μέγεθος": (one||hsh(p.id+s)>=.4)?"Άμεσα διαθέσιμο · αποστολή αύριο":"Τελευταία κομμάτια σε "+s; };
  $$("#szs button").forEach(b=>b.onclick=()=>{ s=b.dataset.s; $$("#szs button").forEach(x=>x.classList.toggle("on",x===b)); upd(); });
  upd();
  $("#add").onclick=()=>{ if(s&&out(p,s)){ toast("Θα σου στείλουμε μήνυμα μόλις έρθει το "+s); return; } add(p.id, one?"One":s); };
  const wl=$("#wlb"); wl.dataset.wl=p.id; wl.classList.toggle("on",store.get("wl",[]).includes(p.id)); bindCards($(".info"));
  $("#sizeHelp").onclick=()=>openDr("Ποιο μέγεθος μου κάνει;",`<p style="color:var(--mute);margin-bottom:14px">Πες μας τι φοράς συνήθως και πώς σου αρέσει να πέφτει.</p><label class="field"><span>Συνήθως φοράω</span><select id="usual"><option>XS</option><option selected>S</option><option>M</option><option>L</option><option>XL</option></select></label><p style="font:600 11px var(--sans);letter-spacing:.14em;text-transform:uppercase;margin:12px 0 6px">Μου αρέσει</p><div class="fit"><button data-f="0">Εφαρμοστό</button><button data-f="1" class="on">Κανονικό</button><button data-f="2">Χαλαρό</button></div><div id="rec" style="background:var(--blush2);padding:16px;margin-top:12px;font:400 20px var(--serif)"></div>`,b=>{ const go=()=>{ const sizes=["XS","S","M","L","XL"]; const u=sizes.indexOf($("#usual",b).value); const rec=sizes[Math.max(0,Math.min(4,u+(fit===2?1:0)))]; $("#rec",b).innerHTML=`Σου προτείνουμε <b style="color:var(--coral)">${rec}</b>.<br><small style="font:13px var(--sans);color:var(--mute)">Τα ρούχα της ${p.ds} έχουν κανονική εφαρμογή.</small>`; }; $$("[data-f]",b).forEach(x=>x.onclick=()=>{ fit=+x.dataset.f; $$("[data-f]",b).forEach(y=>y.classList.toggle("on",y===x)); go(); }); $("#usual",b).onchange=go; go(); });
  $("#reserve").onclick=()=>openDr("Κράτησέ το για δοκιμή",`<p style="color:var(--mute)">Το κρατάμε στο κατάστημα για 48 ώρες. Έρχεσαι, το δοκιμάζεις και αποφασίζεις, χωρίς καμία υποχρέωση.</p><div style="display:flex;gap:12px;align-items:center;margin:16px 0"><img src="${img(p.im[0])}" style="width:64px;height:84px;object-fit:cover" alt=""><div><b style="font:400 18px var(--serif)">${p.n}</b><br><small style="color:var(--mute)">${one?"":"Μέγεθος "+(s||"–")}</small></div></div>${!one&&!s?`<p class="err">Διάλεξε πρώτα μέγεθος.</p>`:`<label class="field"><span>Όνομα</span><input id="rn"></label><label class="field"><span>Κινητό</span><input id="rp" inputmode="tel"></label><p class="err" id="re"></p><button class="btn btn-c" style="width:100%" id="rgo">Κράτησέ το για μένα</button>`}`,b=>{ const g=$("#rgo",b); if(g) g.onclick=()=>{ if($("#rn",b).value.trim().length<2) return $("#re",b).textContent="Γράψε το όνομά σου."; if(!phoneOk($("#rp",b).value)) return $("#re",b).textContent="Χρειαζόμαστε ένα κινητό."; const R=store.get("res",[]); R.unshift({id:p.id,s:s||"One",n:$("#rn",b).value.trim(),t:Date.now()}); store.set("res",R); $("#drBody").innerHTML=`<div style="text-align:center;padding:30px 0"><h3 style="font:400 34px var(--serif)">Σε <em style="color:var(--coral)">περιμένει</em></h3><p style="color:var(--mute);margin-top:12px">Πορίνου 2, δίπλα στο μετρό Ακρόπολη. Το κρατάμε μέχρι ${new Date(Date.now()+1728e5).toLocaleDateString("el-GR",{weekday:"long",day:"numeric",month:"long"})}.</p></div>`; }; });
  $("#viber").href="viber://chat?number=%2B306946196433"; $("#wa").href="https://wa.me/306946196433?text="+encodeURIComponent("Γεια σας! Ενδιαφέρομαι για: "+p.n);
  $("#also").innerHTML=P.filter(x=>x.id!==p.id&&(x.c===p.c||x.c==="kosm")).slice(0,4).map(card).join(""); bindCards($("#also"));
}
function admin(){
  const o=store.get("orders",[]), R=store.get("res",[]);
  const extra=o.reduce((s,x)=>s+x.tot,0);
  $("#kpis").innerHTML=[["Πωλήσεις eshop · μήνας",eur(3840+extra),"+38% από τον προηγούμενο"],["Παραγγελίες",46+o.length,"χωρίς ούτε ένα DM"],["Κρατήσεις για δοκιμή",9+R.length,"7 έγιναν αγορά στο κατάστημα"],["Καλάθια που ξέμειναν",12,"5 ανακτήθηκαν με email"]].map(k=>`<div class="kpi"><span>${k[0]}</span><b>${k[1]}</b><small>${k[2]}</small></div>`).join("");
  const W=[["Δευ",320,140],["Τρί",410,120],["Τετ",280,160],["Πέμ",520,180],["Παρ",610,210],["Σάβ",480,260],["Κυρ",390,0]]; const mx=Math.max(...W.map(w=>w[1]+w[2]));
  $("#chart").innerHTML=W.map(w=>`<div><div class="bb"><i class="s" style="height:${w[1]/mx*100}%"></i><i class="d" style="height:${w[2]/mx*100}%"></i></div><span>${w[0]}</span></div>`).join("");
  const rows=o.slice(0,3).map(x=>[x.code,x.n||"Πελάτισσα",x.items+" τεμ.",eur(x.tot),x.ship==="store"?["y","Παραλαβή"]:["c","Νέα"]]).concat([["FL-48213","Ελένη Κ.","2 τεμ.","228 €",["g","Στάλθηκε"]],["FL-48207","Μαρία Π.","1 τεμ.","89 €",["g","Στάλθηκε"]],["FL-48199","Κατερίνα Δ.","3 τεμ.","197 €",["k","Παραδόθηκε"]],["FL-48190","Anna S. (Berlin)","1 τεμ.","159 €",["g","Στάλθηκε"]]]);
  $("#tord").innerHTML=rows.slice(0,6).map(r=>`<tr><td><b>${r[0]}</b></td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td><td><span class="pill ${r[4][0]}">${r[4][1]}</span></td></tr>`).join("");
  $("#lows").innerHTML=[["Σετ με print · M","1 τεμ."],["Pajama set · S","1 τεμ."],["Σκουλαρίκια «Κλαδί»","2 τεμ."],["Silky παντελόνα · L","εξαντλήθηκε · 4 σε αναμονή"]].map(l=>`<li><span>${l[0]}</span><b>${l[1]}</b></li>`).join("");
  $("#res").innerHTML=(R.slice(0,3).map(r=>`<li><span>${r.n} · ${byId(r.id).n} (${r.s})</span><span class="pill c">νέα</span></li>`).join(""))+[["Δέσποινα","Κόκκινο blazer (M)"],["Σοφία","Πουκάμισο «Hamsa» (S)"]].map(r=>`<li><span>${r[0]} · ${r[1]}</span><span class="pill y">σήμερα</span></li>`).join("");
}

header(); footer(); chrome();
$("#cartBtn").onclick=cart; $("#wlBtn").onclick=wishlist;
({home,shop,product,admin}[PAGE]||(()=>{}))();
fixLinks(); reveal();
})();
