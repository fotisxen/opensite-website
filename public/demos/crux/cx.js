/* crux · OpenSite demo */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const PAGE = document.body.dataset.page || "home";
const H = document.documentElement;
/* ?clean ακολουθεί σε όλες τις σελίδες του demo */
try{ if(H.classList.contains("clean")) sessionStorage.setItem("cx-clean","1"); }catch(e){}
const CLEAN = (()=>{ try{ return sessionStorage.getItem("cx-clean")==="1"; }catch(e){ return false; } })();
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
  $("#notesToggle").onclick = () => { const on = H.classList.toggle("notes"); try{ localStorage.setItem("cx-notes", on?"on":"off"); }catch(e){} };
  fixLinks(); reveal();
}
function openDr(title, html, bind){ $("#drT").textContent = title; $("#drBody").innerHTML = html; $("#drawer").classList.add("on"); $("#scrim").classList.add("on"); bind && bind($("#drBody")); }
function closeDr(){ $("#drawer").classList.remove("on"); $("#scrim").classList.remove("on"); }
const store = { get(k,d){ try{ return JSON.parse(localStorage.getItem("cx-"+k)) ?? d; }catch(e){ return d; } }, set(k,v){ try{ localStorage.setItem("cx-"+k, JSON.stringify(v)); }catch(e){} } };
const phoneOk = v => v.replace(/\D/g,"").length >= 10;
/* ---------- data ---------- */
const DN = ["Κυρ","Δευ","Τρί","Τετ","Πέμ","Παρ","Σάβ"], DNF = ["Κυριακή","Δευτέρα","Τρίτη","Τετάρτη","Πέμπτη","Παρασκευή","Σάββατο"];
const MN = ["Ιαν","Φεβ","Μαρ","Απρ","Μαΐ","Ιουν","Ιουλ","Αυγ","Σεπ","Οκτ","Νοε","Δεκ"];
const HOURS = {1:[11,23],2:[11,23],3:[11,23],4:[11,23],5:[11,23],6:[12,20],0:[12,18]};
const CAP = 40;
const pad = n => String(n).padStart(2,"0");
const addD = (d,n) => { const x = new Date(d); x.setDate(x.getDate()+n); return x; };
const iso = d => d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate());
const fmtD = d => DN[d.getDay()]+" "+d.getDate()+" "+MN[d.getMonth()];
function hsh(s){ let h=2166136261; for(const c of s){ h^=c.charCodeAt(0); h=Math.imul(h,16777619); } return (h>>>0)/4294967295; }
/* occupancy curve: low mid-day, peak 19-21 */
function occAt(day,h){ const base = {11:.18,12:.22,13:.25,14:.22,15:.2,16:.32,17:.5,18:.68,19:.86,20:.92,21:.74,22:.42}[h] ?? .15; const we = (day===0||day===6) ? .75 : 1; return Math.min(1, base*we*(0.85+hsh(day+"-"+h)*0.3)); }
const HOLD = {y:["Κίτρινο","var(--hold-y)"],g:["Πράσινο","var(--hold-g)"],b:["Μπλε","var(--hold-b)"],r:["Κόκκινο","var(--hold-r)"],o:["Πορτοκαλί","var(--hold-o)"],p:["Μωβ","var(--hold-p)"],k:["Μαύρο","var(--hold-k)"],w:["Λευκό","#e9e9e9"],m:["Ροζ","var(--mag2)"]};
const WALLS = {cave:"Cave 40°",ovh:"Overhang 25°",vert:"Vertical",slab:"Slab",moon:"MoonBoard",rope:"Rope wall"};
const GR = ["4","5a","5b","5c","6a","6a+","6b","6b+","6c","6c+","7a","7a+","7b","7c"];
const BLOCKS = [
 ["Ghost crimp","cave","6c","k","Νίκος",3],["Πέμπτη βράδυ","rope","6a","m","Ελένη",2],["Anti-beta","ovh","7a","p","Στέλιος",1],["Σουβλάκι με όλα","vert","5b","y","Ελένη",1],
 ["Το μπαλκόνι","slab","6a+","w","Νίκος",4],["Dyno dyno","ovh","6b+","o","Στέλιος",2],["Πρώτο ραντεβού","vert","4","g","Ελένη",6],["Κάτω από τη σκάλα","cave","6b","r","Νίκος",5],
 ["Heel hook στο Λευκό Πύργο","ovh","6c+","b","Στέλιος",3],["Μπετόν αρμέ","slab","5c","k","Ελένη",8],["Moon 1","moon","6b+","w","MoonBoard",99],["Moon 2","moon","7a","w","MoonBoard",99],
 ["Ζέρβα 20","vert","5a","b","Νίκος",9],["Τα πόδια μπροστά","slab","6b","p","Στέλιος",4],["Η κουλούρα","cave","5c","y","Ελένη",7],["Crux of the crux","ovh","7b","r","Νίκος",1],
 ["Καφές πρώτα","vert","5b","o","Στέλιος",10],["Ήσυχα ήσυχα","rope","5c","g","Ελένη",6],["Τρίτο σχοινί","rope","6b","b","Νίκος",4],["Χαλκιδική","vert","4","w","Στέλιος",12],
 ["Τρέμουν τα χέρια","cave","7a+","p","Νίκος",2],["Sloper party","ovh","6a","g","Ελένη",3],["Λάθος beta","slab","6c","o","Στέλιος",9],["Moon 3","moon","6c+","w","MoonBoard",99]
].map((b,i) => ({id:"b"+i, name:b[0], wall:b[1], gr:b[2], col:b[3], setter:b[4], age:b[5], sends: Math.round(8+hsh(b[0])*70), stars: 2+Math.round(hsh(b[0]+"s")*3)}));
const gi = g => GR.indexOf(g);
const EXPS = [
 {id:"entry", t:"Είσοδος bouldering", d:"Όλοι οι τοίχοι, όσο θέλεις μέσα στο ωράριο.", p:10, img:"img/03.jpg", min:60},
 {id:"intro", t:"Πρώτη φορά", d:"60' με εκπαιδευτή, παπούτσια και κιμωλία μέσα.", p:20, img:"img/21.jpg", min:60, shoes:true},
 {id:"rope", t:"Open Rope · Πέμπτη", d:"Σχοινί με δωρεάν εξοπλισμό και εκπαιδευτή, 19:00–21:00.", p:10, img:"img/13.jpg", thu:true},
 {id:"group", t:"Παρέα / εταιρικό", d:"Ιδιωτική ώρα για 6–20 άτομα, με εκπαιδευτή.", p:15, img:"img/14.jpg", min:90, shoes:true}
];
const SHOE = 3;
const PRODUCTS = [
 {id:"tee", n:"#wearingcrux T-shirt", br:"CRUX", p:22, cat:"merch", tile:["#111","CRUX","#e055c2"], tg:"Νέο"},
 {id:"hood", n:"CRUX Hoodie", br:"CRUX", p:45, cat:"merch", tile:["#c0389f","CRUX<br>HOOD","#fff"]},
 {id:"bag", n:"Chalk bag με ζώνη", br:"CRUX", p:18, cat:"gear", tile:["#f3cf2f","CHALK<br>BAG","#111"]},
 {id:"shaman", n:"Evolv Shaman", br:"Evolv", p:159, cat:"shoes", img:"img/20.jpg", tg:"Δοκίμασέ το στο gym"},
 {id:"kronos", n:"Evolv Kronos", br:"Evolv", p:139, cat:"shoes", img:"img/21.jpg"},
 {id:"defy", n:"Evolv Defy", br:"Evolv", p:99, old:115, cat:"shoes", img:"img/19.jpg", tg:"-14%"},
 {id:"chalk", n:"Κιμωλία 250 g", br:"CRUX", p:9, cat:"gear", tile:["#ececea","CHALK<br>250G","#111"]},
 {id:"liquid", n:"Liquid chalk", br:"CRUX", p:12, cat:"gear", tile:["#2f7fe0","LIQUID<br>CHALK","#fff"]},
 {id:"bar", n:"226ERS Energy bar", br:"226ERS", p:2.5, cat:"fuel", tile:["#f08a24","226ERS<br>BAR","#111"]},
 {id:"iso", n:"226ERS Isotonic", br:"226ERS", p:3, cat:"fuel", tile:["#3fbf6a","226ERS<br>ISO","#111"]},
 {id:"beer", n:"Κρύα μπύρα μετά", br:"Bar", p:4, cat:"fuel", tile:["#1b1b1f","BEER<br>O'CLOCK","#f3cf2f"]},
 {id:"brush", n:"Βούρτσα λαβών", br:"CRUX", p:7, cat:"gear", tile:["#8c55d8","BRUSH","#fff"]}
];
const PASSES = [
 {id:"p10", n:"10 είσοδοι", p:85, s:"Ισχύς 4 μήνες · μεταβιβάσιμη"},
 {id:"pm", n:"Μηνιαία συνδρομή", p:55, s:"Απεριόριστες είσοδοι · αυτόματη ανανέωση"},
 {id:"py", n:"Ετήσια", p:480, s:"Απεριόριστες + 1 μάθημα το μήνα"}
];

/* ---------- chrome ---------- */
const NAV = [["demo.html","Το gym"],["book.html","Κράτηση"],["routes.html","Μπλοκ & τοίχοι"],["academy.html","Ακαδημία"],["shop.html","Shop"]];
function isOpen(now=new Date()){ const [a,b]=HOURS[now.getDay()]; const h=now.getHours()+now.getMinutes()/60; return h>=a && h<b; }
function header(){
  const now = new Date(), o = isOpen(now), [a,b] = HOURS[now.getDay()];
  const cur = location.pathname.split("/").pop() || "demo.html";
  const cart = store.get("cart",[]).reduce((s,i)=>s+i.q,0);
  const h = `<div class="top"><div class="wrap"><span class="st ${o?"":"cl"}"><i></i>${o?`Ανοιχτά τώρα · κλείνει ${b}:00`:`Κλειστά · ανοίγει ${DNF[(now.getHours()>=b?addD(now,1):now).getDay()]} ${HOURS[(now.getHours()>=b?addD(now,1):now).getDay()][0]}:00`}</span><span class="x2">Ναπολέοντος Ζέρβα 20 · 2314 058 078</span></div></div>
  <header class="hdr"><div class="wrap"><a class="logo" href="demo.html"><img src="img/logo.jpg" alt="CRUX logo"><span>CRUX<small>CLIMBING & BOULDERING</small></span></a>
  <nav class="nav">${NAV.map(([u,t])=>`<a href="${u}" class="${cur===u?"on":""}">${t}</a>`).join("")}</nav>
  <a class="cartb" href="shop.html#cart" aria-label="Καλάθι" id="cartBtn"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2"><path d="M6 7h12l-1 13H7z"/><path d="M9 7a3 3 0 0 1 6 0"/></svg>${cart?`<b>${cart}</b>`:""}</a>
  <a class="btn btn-s" href="book.html">Κλείσε είσοδο</a><button class="burger" id="burger" aria-label="Μενού">☰</button></div></header>
  <div class="mmenu" id="mmenu"><button class="x" id="mx" aria-label="Κλείσιμο">×</button><div class="wrap">${NAV.map(([u,t])=>`<a class="l" href="${u}">${t}</a>`).join("")}<a class="l" href="admin.html">Διαχείριση (demo)</a></div></div>`;
  document.body.insertAdjacentHTML("afterbegin", h);
}
function footer(){
  document.body.insertAdjacentHTML("beforeend", `<footer class="foot"><div class="wrap"><div class="g">
  <div><a class="logo" href="demo.html" style="color:#fff"><img src="img/logo.jpg" alt=""><span>CRUX<small>CLIMBING & BOULDERING</small></span></a><p style="margin-top:16px;max-width:300px">Indoor climbing, bouldering, MoonBoard, γυμναστήριο, καφές και μπύρα. Στο κέντρο της Θεσσαλονίκης.</p></div>
  <div><h4>Επίσκεψη</h4><p>Ναπολέοντος Ζέρβα 20<br>546 40 Θεσσαλονίκη</p><a href="tel:+302314058078">2314 058 078</a></div>
  <div><h4>Σελίδες</h4>${NAV.map(([u,t])=>`<a href="${u}">${t}</a>`).join("")}<a href="admin.html">Διαχείριση</a></div>
  <div><h4>Social</h4><a href="https://www.instagram.com/crux_thessaloniki/" target="_blank" rel="noopener">Instagram</a><a href="book.html">Δωροκάρτα</a><a href="academy.html#bday">Πάρτι γενεθλίων</a></div></div>
  <div class="big">CRUX</div><div class="bt"><span>© ${new Date().getFullYear()} CRUX Climbing Gym</span><span>Demo από την OpenSite · opensite.gr</span></div></div></footer>
  <div class="mbar"><a href="tel:+302314058078">Κλήση</a><a class="m" href="book.html">Κράτηση</a></div>`);
}
const holdSvg = c => `<span class="hold" style="--c:${HOLD[c][1]}"></span>`;
function qrSvg(seed){ let s=""; const n=21; for(let y=0;y<n;y++) for(let x=0;x<n;x++){ const f=(x<7&&y<7)||(x>=n-7&&y<7)||(x<7&&y>=n-7); let on; if(f){ const fx=x>=n-7?x-(n-7):x, fy=y>=n-7?y-(n-7):y; on = fx===0||fy===0||fx===6||fy===6||(fx>=2&&fx<=4&&fy>=2&&fy<=4); } else on = hsh(seed+x+"."+y)>.52; if(on) s+=`<rect x="${x}" y="${y}" width="1" height="1"/>`; } return `<svg class="qr" viewBox="0 0 ${n} ${n}" shape-rendering="crispEdges" fill="#141416">${s}</svg>`; }
function ics(title, start, mins){ const f=d=>d.getUTCFullYear()+pad(d.getUTCMonth()+1)+pad(d.getUTCDate())+"T"+pad(d.getUTCHours())+pad(d.getUTCMinutes())+"00Z"; const e=new Date(start.getTime()+mins*6e4); const t=`BEGIN:VCALENDAR\nVERSION:2.0\nBEGIN:VEVENT\nSUMMARY:${title}\nLOCATION:CRUX Climbing Gym, Ναπολέοντος Ζέρβα 20, Θεσσαλονίκη\nDTSTART:${f(start)}\nDTEND:${f(e)}\nEND:VEVENT\nEND:VCALENDAR`; return "data:text/calendar;charset=utf-8,"+encodeURIComponent(t); }

/* ---------- cart ---------- */
function cartCount(){ const n = store.get("cart",[]).reduce((s,i)=>s+i.q,0); const b=$("#cartBtn"); if(b){ b.querySelector("b")?.remove(); if(n) b.insertAdjacentHTML("beforeend",`<b>${n}</b>`); } }
function addCart(id, opt=""){ const c = store.get("cart",[]); const k=id+opt; const it=c.find(i=>i.k===k); if(it) it.q++; else c.push({k,id,opt,q:1}); store.set("cart",c); cartCount(); }
function findItem(id){ return PRODUCTS.find(p=>p.id===id) || PASSES.find(p=>p.id===id) || (id==="gift"?{n:"Δωροκάρτα CRUX",p:0}:null); }
function cartDrawer(){
  const c = store.get("cart",[]);
  if(!c.length){ openDr("Το καλάθι σου",`<p style="color:var(--mute)">Άδειο ακόμα. Ρίξε μια ματιά στα παπούτσια ή πάρε ένα πακέτο εισόδων.</p><a class="btn" style="margin-top:18px" href="shop.html">Στο shop</a>`); return; }
  const rows = c.map((i,ix)=>{ const p=findItem(i.id); const price = i.id==="gift"? +i.opt : p.p; return `<div class="ci">${p.img?`<img src="${p.img}" alt="">`:`<div style="width:64px;height:76px;border-radius:5px;background:${p.tile?p.tile[0]:"var(--mag)"}"></div>`}<div><h5>${p.n}</h5><small>${i.id==="gift"?"":i.opt?("Νούμερο "+i.opt+" · "):""}${i.q} × ${eur(price)}</small><br><button class="rm" data-rm="${ix}">Αφαίρεση</button></div><b>${eur(price*i.q)}</b></div>`; }).join("");
  const tot = c.reduce((s,i)=>s+(i.id==="gift"?+i.opt:findItem(i.id).p)*i.q,0);
  openDr("Το καλάθι σου",`<div class="cartl">${rows}</div>
   <div style="border-top:1px solid var(--line2);margin-top:18px;padding-top:16px">
   <label class="field"><span>Παραλαβή</span><select id="ship"><option value="0">Από τη ρεσεψιόν του CRUX · δωρεάν</option><option value="3.5">Courier σε όλη την Ελλάδα · 3,50 €</option></select></label>
   <div style="display:flex;justify-content:space-between;font:900 28px var(--disp);margin:14px 0"><span>Σύνολο</span><span id="ctot">${eur(tot)}</span></div>
   <label class="field"><span>Ονοματεπώνυμο</span><input id="cn" autocomplete="name"></label><label class="field"><span>Κινητό</span><input id="cp" inputmode="tel" autocomplete="tel"></label><p class="err" id="cerr"></p>
   <button class="btn" style="width:100%" id="cgo">Πληρωμή με κάρτα</button><p style="font-size:12px;color:var(--mute);text-align:center;margin-top:10px">Demo: δεν γίνεται πραγματική χρέωση</p></div>`, b=>{
    $$("[data-rm]",b).forEach(x=>x.onclick=()=>{ const c2=store.get("cart",[]); c2.splice(+x.dataset.rm,1); store.set("cart",c2); cartCount(); cartDrawer(); });
    $("#ship",b).onchange=e=>$("#ctot",b).textContent=eur(tot+ +e.target.value);
    $("#cgo",b).onclick=()=>{ if($("#cn",b).value.trim().length<3) return $("#cerr",b).textContent="Γράψε το ονοματεπώνυμό σου."; if(!phoneOk($("#cp",b).value)) return $("#cerr",b).textContent="Χρειαζόμαστε ένα κινητό για να σε ενημερώσουμε."; const code="CX-"+Math.floor(1000+Math.random()*9000); const log=store.get("orders",[]); log.unshift({code,tot:tot+ +$("#ship",b).value,t:Date.now(),n:$("#cn",b).value.trim()}); store.set("orders",log); store.set("cart",[]); cartCount();
      $("#drBody").innerHTML=`<div style="text-align:center;padding:20px 0"><div style="font:900 60px var(--disp);color:var(--mag)">✓</div><h3 style="font:900 30px var(--disp);text-transform:uppercase">Η παραγγελία πέρασε</h3><p style="color:var(--mute);margin:10px 0 18px">Κωδικός <b>${code}</b>. Θα σου στείλουμε SMS μόλις είναι έτοιμη στη ρεσεψιόν.</p><button class="btn btn-k" onclick="document.getElementById('drX').click()">Κλείσιμο</button></div>`; };
  });
}

/* ---------- pages ---------- */
function home(){
  const now=new Date(), d=now.getDay(), h=now.getHours();
  const o = isOpen(now) ? occAt(d,h) : 0, n = Math.round(o*CAP);
  $("#occN").innerHTML = isOpen(now) ? `${n}<small>/ ${CAP} άτομα</small>` : `0<small>· κλειστά τώρα</small>`;
  setTimeout(()=>$("#occBar").style.width = Math.max(4,o*100)+"%", 300);
  let best=null; for(let k=h+1;k<HOURS[d][1];k++){ const v=occAt(d,k); if(!best||v<best[1]) best=[k,v]; }
  $("#occTip").textContent = !isOpen(now) ? "Δες πότε έχει λιγότερο κόσμο και κλείσε από πριν." : o<.4 ? "Ήσυχα. Ιδανική ώρα για projects." : o<.75 ? "Έχει κόσμο αλλά βρίσκεις τοίχο." : `Γεμάτο. ${best?`Πιο ήσυχα γύρω στις ${best[0]}:00.`:""}`;
  $("#newset").innerHTML = [...BLOCKS].filter(b=>b.wall!=="moon").sort((a,b)=>a.age-b.age).slice(0,4).map(b=>`<a class="blk rv" href="routes.html"><div class="dot" style="--c:${HOLD[b.col][1]}"></div><span class="g">${b.gr}</span><h4>${b.name}</h4><p>${WALLS[b.wall]} · ${b.age===1?"χθες":b.age+" μέρες πριν"}</p></a>`).join("");
  $("#hrs").innerHTML = [1,2,3,4,5,6,0].map(k=>`<tr class="${k===d?"today":""}"><td>${DNF[k]}${k===d?" · σήμερα":""}</td><td>${pad(HOURS[k][0])}:00 – ${HOURS[k][1]}:00</td></tr>`).join("");
}
function book(){
  const q = new URLSearchParams(location.search);
  let S = {exp: q.get("x") || "entry", day: 0, slot: null, ad: 1, kd: 0, shoes: [], pay: "card"};
  const days = [...Array(14)].map((_,i)=>addD(new Date(),i));
  function okDay(dt){ const e=EXPS.find(x=>x.id===S.exp); return !e.thu || dt.getDay()===4; }
  function renderExp(){ $("#exps").innerHTML = EXPS.map(e=>`<button class="exp ${S.exp===e.id?"on":""}" data-e="${e.id}"><img src="${e.img}" alt=""><div><h4>${e.t}</h4><p>${e.d}</p><span class="pp ${e.id==="group"?"ph":""}" data-note="Τιμές: από εσάς">${e.id==="rope"?"Είσοδος + παπούτσια":"από "+eur(e.p)+(e.id==="group"?" / άτομο":"")}</span></div></button>`).join(""); $$("[data-e]").forEach(b=>b.onclick=()=>{ S.exp=b.dataset.e; S.slot=null; if(!okDay(days[S.day])) S.day=days.findIndex(okDay); renderAll(); }); }
  function renderDays(){ $("#days").innerHTML = days.map((dt,i)=>`<button class="day ${i===S.day?"on":""} ${okDay(dt)?"":"x"}" data-d="${i}"><small>${i===0?"ΣΗΜΕΡΑ":DN[dt.getDay()].toUpperCase()}</small><b>${dt.getDate()}</b><small>${MN[dt.getMonth()]}</small></button>`).join(""); $$("[data-d]").forEach(b=>b.onclick=()=>{ S.day=+b.dataset.d; S.slot=null; renderAll(); }); }
  function renderSlots(){
    const dt=days[S.day], wd=dt.getDay(), [a,b]=HOURS[wd], now=new Date();
    const e=EXPS.find(x=>x.id===S.exp); let hs=[];
    if(e.thu) hs=[19]; else for(let h=a;h<b-1;h++) hs.push(h);
    $("#slots").innerHTML = hs.map(h=>{ const past = S.day===0 && h<=now.getHours(); const o=e.thu?.55+hsh(iso(dt))*.3:occAt(wd,h); const free=Math.max(0,Math.round(CAP*(1-o))); const cls=o<.5?"":o<.8?"m":"h"; const full = past || free<S.ad+S.kd; return `<button class="slot ${S.slot===h?"on":""} ${full?"full":""}" data-h="${h}"><b>${pad(h)}:00${e.thu?"–21:00":""}</b><div class="cap"><i class="${cls}" style="width:${Math.round(o*100)}%"></i></div><small>${past?"πέρασε":free+" θέσεις ελεύθερες"}</small></button>`; }).join("") || `<p style="color:var(--mute)">Δεν υπάρχουν ώρες αυτή τη μέρα.</p>`;
    $$("[data-h]").forEach(b=>b.onclick=()=>{ S.slot=+b.dataset.h; renderSlots(); renderSum(); });
  }
  function renderParty(){
    const e=EXPS.find(x=>x.id===S.exp), n=S.ad+S.kd;
    while(S.shoes.length<n) S.shoes.push(e.shoes?"":"no"); S.shoes.length=n;
    $("#party").innerHTML = `<div class="prow"><div><h5>Ενήλικες</h5><p>16+ ετών</p></div><div class="qty"><button data-q="ad" data-v="-1">−</button><span>${S.ad}</span><button data-q="ad" data-v="1">+</button></div></div>
     <div class="prow"><div><h5>Παιδιά 6–15</h5><p>Με συνοδό ενήλικα · έκπτωση 30%</p></div><div class="qty"><button data-q="kd" data-v="-1">−</button><span>${S.kd}</span><button data-q="kd" data-v="1">+</button></div></div>
     <div class="prow" style="border-bottom:0"><div><h5>Αναρριχητικά παπούτσια</h5><p>${e.shoes?"Περιλαμβάνονται στην τιμή":"Ενοικίαση "+eur(SHOE)+" / ζευγάρι"} · διάλεξε νούμερο για να είναι έτοιμα</p></div></div>
     <div class="shoes">${S.shoes.map((s,i)=>`<select data-s="${i}" aria-label="Νούμερο παπουτσιού άτομο ${i+1}"><option value="no" ${s==="no"?"selected":""}>Άτομο ${i+1}: έχω δικά μου</option>${[...Array(14)].map((_,k)=>`<option value="${33+k}" ${s==33+k?"selected":""}>Άτομο ${i+1}: Νο ${33+k}</option>`).join("")}</select>`).join("")}</div>`;
    $$("[data-q]").forEach(b=>b.onclick=()=>{ const k=b.dataset.q; S[k]=Math.max(k==="ad"?1:0, Math.min(10,S[k]+ +b.dataset.v)); renderParty(); renderSlots(); renderSum(); });
    $$("[data-s]").forEach(s=>s.onchange=()=>{ S.shoes[+s.dataset.s]=s.value; renderSum(); });
  }
  function price(){ const e=EXPS.find(x=>x.id===S.exp); const base = e.id==="rope"?10:e.p; const per = S.ad*base + S.kd*base*.7; const sh = e.shoes?0:S.shoes.filter(s=>s&&s!=="no").length*SHOE; return {per, sh, tot: per+sh}; }
  function renderSum(){ const e=EXPS.find(x=>x.id===S.exp), p=price(), dt=days[S.day];
    $("#sum").innerHTML = `<h3>Η κράτησή σου</h3><div class="r"><span>Τι</span><span>${e.t}</span></div><div class="r"><span>Πότε</span><span>${fmtD(dt)}${S.slot!=null?" · "+pad(S.slot)+":00":""}</span></div><div class="r"><span>Άτομα</span><span>${S.ad} ενήλ.${S.kd?" + "+S.kd+" παιδ.":""}</span></div><div class="r"><span>Παπούτσια</span><span>${e.shoes?"μέσα στην τιμή":p.sh?eur(p.sh):"δικά σας"}</span></div>
     <div class="pay">${[["card","Κάρτα"],["apple","Apple / G Pay"],["gym","Στο gym"]].map(([k,t])=>`<button data-p="${k}" class="${S.pay===k?"on":""}">${t}</button>`).join("")}</div>
     <div class="tot"><span>Σύνολο</span><b>${eur(p.tot)}</b></div><button class="btn" id="go" ${S.slot==null?"disabled":""}>${S.slot==null?"Διάλεξε ώρα":"Ολοκλήρωση"}</button><p class="note">Δωρεάν ακύρωση έως 3 ώρες πριν. Η υπεύθυνη δήλωση υπογράφεται μία φορά και ισχύει για πάντα.</p>`;
    $$("[data-p]").forEach(b=>b.onclick=()=>{ S.pay=b.dataset.p; renderSum(); });
    const go=$("#go"); if(go) go.onclick=finish;
  }
  function renderAll(){ renderExp(); renderDays(); renderSlots(); renderParty(); renderSum(); }
  /* signature pad */
  const cv=$("#sigc"), cx=cv.getContext("2d"); let drawing=false, signed=false;
  function fit(){ const r=cv.getBoundingClientRect(); cv.width=r.width*devicePixelRatio; cv.height=r.height*devicePixelRatio; cx.scale(devicePixelRatio,devicePixelRatio); cx.lineWidth=2.2; cx.lineCap="round"; cx.strokeStyle="#141416"; }
  fit(); addEventListener("resize",()=>{ if(!signed) fit(); });
  const pt=e=>{ const r=cv.getBoundingClientRect(); return [e.clientX-r.left,e.clientY-r.top]; };
  cv.addEventListener("pointerdown",e=>{ drawing=true; cv.setPointerCapture(e.pointerId); cx.beginPath(); cx.moveTo(...pt(e)); });
  cv.addEventListener("pointermove",e=>{ if(!drawing) return; cx.lineTo(...pt(e)); cx.stroke(); signed=true; $("#sigHint").hidden=true; });
  cv.addEventListener("pointerup",()=>drawing=false);
  $("#sigClr").onclick=()=>{ cx.clearRect(0,0,cv.width,cv.height); signed=false; $("#sigHint").hidden=false; };
  if(store.get("waiver",null)){ $("#waiver").innerHTML = `<p style="display:flex;gap:10px;align-items:center"><span class="pill g">✓ Υπογεγραμμένη</span> Έχεις ήδη υπογράψει την υπεύθυνη δήλωση στις ${new Date(store.get("waiver")).toLocaleDateString("el-GR")}. Δεν χρειάζεται ξανά.</p>`; signed=true; }
  function finish(){
    const err=$("#werr"); err.textContent="";
    const name=$("#wn")?.value.trim(), ph=$("#wp")?.value;
    if(!store.get("waiver",null)){
      if(!name || name.length<3) return err.textContent="Γράψε το ονοματεπώνυμό σου στη δήλωση.", $("#wn").focus();
      if(!phoneOk(ph||"")) return err.textContent="Χρειαζόμαστε ένα κινητό.", $("#wp").focus();
      if(!$("#wck").checked) return err.textContent="Τσέκαρε ότι διάβασες τη δήλωση.";
      if(!signed) return err.textContent="Υπέγραψε με το δάχτυλο ή το ποντίκι.";
      store.set("waiver", Date.now());
    }
    const e=EXPS.find(x=>x.id===S.exp), dt=days[S.day], p=price(), code="CX"+Math.floor(10000+Math.random()*89999);
    const st=new Date(dt); st.setHours(S.slot,0,0,0);
    const bk=store.get("bk",[]); bk.unshift({code,exp:e.t,d:iso(dt),h:S.slot,n:S.ad+S.kd,tot:p.tot,pay:S.pay,t:Date.now()}); store.set("bk",bk);
    $("#bkMain").innerHTML = `<div style="padding:30px 0 10px"><p class="ey">Έτοιμο</p><h2 class="h2" style="margin-bottom:26px">Τα λέμε <em>${S.day===0?"σήμερα":S.day===1?"αύριο":"την "+DNF[dt.getDay()]}</em></h2>
     <div class="ticket"><div class="tt"><b>CRUX</b><span class="mono">${code}</span></div><div class="tb"><div><p><b>${e.t}</b></p><p>${fmtD(dt)} · ${pad(S.slot)}:00</p><p>${S.ad+S.kd} ${S.ad+S.kd>1?"άτομα":"άτομο"}${S.shoes.some(s=>s&&s!=="no")?" · παπούτσια: "+S.shoes.filter(s=>s&&s!=="no").join(", "):""}</p><p>${S.pay==="gym"?"Πληρωμή στη ρεσεψιόν · "+eur(p.tot):"Πληρώθηκε · "+eur(p.tot)}</p></div>${qrSvg(code)}</div>
     <div class="tf"><a class="btn btn-s" href="${ics("CRUX · "+e.t, st, e.min||120)}" download="crux.ics">Στο ημερολόγιο</a><a class="btn btn-s btn-o" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent("Πάμε CRUX; "+fmtD(dt)+" "+pad(S.slot)+":00 · "+e.t)}">Στείλε στην παρέα</a></div></div>
     <p style="text-align:center;color:var(--mute);margin-top:18px;font-size:14px">Δείξε το QR στη ρεσεψιόν. Η υπεύθυνη δήλωση είναι ήδη στο σύστημα, οπότε μπαίνεις κατευθείαν.</p></div>`;
    $("#sum").innerHTML = `<h3>Μετά την αναρρίχηση</h3><p style="color:#c5c4cb;font-size:14px">Το bar έχει κρύα μπύρα και καφέ. Αν σου άρεσε, το πακέτο 10 εισόδων βγαίνει 8,50 € η είσοδος.</p><a class="btn" style="margin-top:16px" href="shop.html#passes">Δες τα πακέτα</a>`;
    scrollTo({top:0,behavior:"smooth"}); toast("Η κράτηση καταχωρήθηκε");
  }
  renderAll();
}
function routes(){
  let F = {g:"all", wall: new URLSearchParams(location.search).get("w") || "all", col:"all", sort:"new"};
  const sent = () => store.get("sent",[]);
  const RANGES = {all:[0,99],easy:[0,3],mid:[4,7],hard:[8,99]};
  function list(){
    let L = BLOCKS.filter(b=>{ const x=gi(b.gr), r=RANGES[F.g]; return x>=r[0]&&x<=r[1] && (F.wall==="all"||b.wall===F.wall) && (F.col==="all"||b.col===F.col); });
    L.sort(F.sort==="new"?(a,b)=>a.age-b.age:F.sort==="hard"?(a,b)=>gi(b.gr)-gi(a.gr):F.sort==="easy"?(a,b)=>gi(a.gr)-gi(b.gr):(a,b)=>b.stars-a.stars||b.sends-a.sends);
    const s=sent();
    $("#cnt").textContent = L.length+" μπλοκ";
    $("#blocks").innerHTML = L.map(b=>`<article class="bc ${s.includes(b.id)?"sent":""}">${b.age<=2?`<span class="new">Νέο</span>`:""}<div class="top2">${holdSvg(b.col)}<span class="gr">${b.gr}</span></div><h4>${b.name}</h4><div class="meta">${WALLS[b.wall]} · ${HOLD[b.col][0]} λαβές<br>Setter: ${b.setter} · ${b.age===99?"σταθερό πρόβλημα MoonBoard":b.age===1?"στήθηκε χθες":"στήθηκε πριν "+b.age+" μέρες"}</div><div class="acts"><span><span class="stars">${"★".repeat(b.stars)}${"☆".repeat(5-b.stars)}</span> · ${b.sends+(s.includes(b.id)?1:0)} sends</span><button class="send" data-sent="${b.id}">${s.includes(b.id)?"✓ Το έβγαλα":"+ Το έβγαλα"}</button></div></article>`).join("") || `<p style="color:var(--mute)">Τίποτα με αυτά τα φίλτρα.</p>`;
    $$("[data-sent]").forEach(x=>x.onclick=()=>{ let s=sent(); const id=x.dataset.sent; s = s.includes(id)? s.filter(i=>i!==id) : [...s,id]; store.set("sent",s); if(s.includes(id)) toast("Μπράβο! Μπήκε στο logbook σου"); list(); pyr(); });
    $$(".wz").forEach(z=>z.classList.toggle("on", z.dataset.w===F.wall));
  }
  function pyr(){
    const s=sent().map(id=>BLOCKS.find(b=>b.id===id)).filter(Boolean);
    const groups=[["4–5a",["4","5a"]],["5b–5c",["5b","5c"]],["6a–6a+",["6a","6a+"]],["6b–6b+",["6b","6b+"]],["6c–6c+",["6c","6c+"]],["7a+",["7a","7a+","7b","7c"]]];
    const cnt=groups.map(([l,g])=>[l,s.filter(b=>g.includes(b.gr)).length]); const mx=Math.max(1,...cnt.map(c=>c[1]));
    const top = s.length? s.reduce((a,b)=>gi(b.gr)>gi(a.gr)?b:a).gr : "–";
    $("#pyr").innerHTML = `<p class="ey">Το logbook σου</p><div class="big"><div><b>${s.length}</b><span>sends</span></div><div><b>${top}</b><span>max grade</span></div><div><b>${Math.round(s.length/BLOCKS.length*100)}%</b><span>του set</span></div></div>${cnt.reverse().map(([l,n])=>`<div class="row"><span>${l}</span><div class="b"><i style="width:${n/mx*100}%"></i></div><span style="text-align:right">${n}</span></div>`).join("")}<p style="font-size:12.5px;color:#a9a8ae;margin-top:12px">${s.length?"Αποθηκεύεται στο κινητό σου. Με λογαριασμό μέλους το βλέπεις παντού.":"Πάτα «Το έβγαλα» σε ένα μπλοκ και φτιάχνεται η πυραμίδα σου."}</p>`;
  }
  $$("[data-g]").forEach(b=>b.onclick=()=>{ F.g=b.dataset.g; $$("[data-g]").forEach(x=>x.classList.toggle("on",x===b)); list(); });
  $("#fcol").innerHTML = `<option value="all">Όλα τα χρώματα</option>`+Object.entries(HOLD).map(([k,v])=>`<option value="${k}">${v[0]}</option>`).join("");
  $("#fcol").onchange=e=>{ F.col=e.target.value; list(); };
  $("#fwall").onchange=e=>{ F.wall=e.target.value; list(); };
  $("#fsort").onchange=e=>{ F.sort=e.target.value; list(); };
  $$(".wz").forEach(z=>z.onclick=()=>{ F.wall = F.wall===z.dataset.w?"all":z.dataset.w; $("#fwall").value=F.wall; list(); });
  $("#fwall").value=F.wall;
  list(); pyr();
}
function academy(){
  const WEEK = {
    "Δευ":[["Παιδικό · 6–9","16:00–17:00","var(--hold-y)",3],["Παιδικό · 10–14","17:00–18:00","var(--hold-g)",1],["Ενηλίκων αρχάριοι","19:30–21:00","var(--mag2)",4]],
    "Τρί":[["Παιδικό · 6–9","16:00–17:00","var(--hold-y)",2],["Παιδικό · 10–14","17:00–18:00","var(--hold-g)",0],["Τεχνική & κίνηση","20:00–21:30","var(--hold-b)",5]],
    "Τετ":[["Παιδικό · 6–9","16:00–17:00","var(--hold-y)",4],["Παιδικό · 10–14","17:00–18:00","var(--hold-g)",2],["Ενηλίκων αρχάριοι","19:30–21:00","var(--mag2)",2]],
    "Πέμ":[["Παιδικό · 6–9","16:00–17:00","var(--hold-y)",1],["Παιδικό · 10–14","17:00–18:00","var(--hold-g)",3],["Open Rope","19:00–21:00","var(--hold-o)",8]],
    "Παρ":[["Παιδικό · μικτό","15:30–16:30","var(--hold-y)",2],["MoonBoard session","19:00–20:30","var(--hold-p)",3]],
    "Σάβ":[["Σεμινάριο σχοινιού","12:00–15:00","var(--hold-r)",2],["Οικογενειακό","15:00–16:00","var(--hold-g)",5]]
  };
  $("#week").innerHTML = `<thead><tr>${Object.keys(WEEK).map(d=>`<th>${d}</th>`).join("")}</tr></thead><tbody><tr>${Object.values(WEEK).map(cl=>`<td>${cl.map(([t,h,c,sp])=>`<button class="wc ${sp?"":"full"}" style="--c:${c}" data-su="${t}" data-h="${h}"><b>${t}</b><small>${h}</small><span class="sp">${sp?sp+" θέσεις":"Γεμάτο · λίστα αναμονής"}</span></button>`).join("")}</td>`).join("")}</tr></tbody>`;
  $$("[data-su]").forEach(b=>b.onclick=()=>signup(b.dataset.su, b.dataset.h));
}
function signup(t, when){
  const kid = /Παιδ|Οικογ/.test(t);
  openDr("Εγγραφή", `<p class="ey">${t}</p><p style="font:800 22px var(--disp);text-transform:uppercase;margin:8px 0 18px">${when||""}</p>
   <label class="field"><span>${kid?"Όνομα γονέα":"Ονοματεπώνυμο"}</span><input id="sn" autocomplete="name"></label>
   ${kid?`<label class="field"><span>Όνομα και ηλικία παιδιού</span><input id="sk" placeholder="π.χ. Ελένη, 8"></label>`:""}
   <label class="field"><span>Κινητό</span><input id="sp" inputmode="tel" autocomplete="tel"></label>
   <label class="field"><span>Έχει ξανά κάνει αναρρίχηση;</span><select><option>Ποτέ</option><option>Λίγες φορές</option><option>Τακτικά</option></select></label>
   <label class="field"><span>Κάτι που πρέπει να ξέρουμε (προαιρετικό)</span><textarea placeholder="Τραυματισμοί, αλλεργίες, απορίες"></textarea></label><p class="err" id="se"></p>
   <button class="btn" style="width:100%" id="sgo">${kid?"Κλείσε δοκιμαστικό μάθημα":"Κλείσε θέση"}</button><p style="font-size:12.5px;color:var(--mute);margin-top:10px;text-align:center">Το πρώτο μάθημα είναι δοκιμαστικό. Πληρώνεις μόνο αν συνεχίσεις.</p>`, b=>{
    $("#sgo",b).onclick=()=>{ if($("#sn",b).value.trim().length<3) return $("#se",b).textContent="Συμπλήρωσε όνομα."; if(!phoneOk($("#sp",b).value)) return $("#se",b).textContent="Γράψε ένα κινητό για επιβεβαίωση."; const L=store.get("su",[]); L.unshift({t,when,n:$("#sn",b).value.trim(),at:Date.now()}); store.set("su",L);
      $("#drBody").innerHTML=`<div style="text-align:center;padding:30px 0"><div style="font:900 60px var(--disp);color:var(--mag)">✓</div><h3 style="font:900 28px var(--disp);text-transform:uppercase">Κλείστηκε</h3><p style="color:var(--mute);margin-top:10px">Θα λάβεις SMS με όλες τις λεπτομέρειες και υπενθύμιση μια μέρα πριν.</p></div>`; };
  });
}
function shop(){
  let cat="all";
  function grid(){ $("#sgrid").innerHTML = PRODUCTS.filter(p=>cat==="all"||p.cat===cat).map(p=>`<article class="pc rv"><div class="im">${p.img?`<img class="zoom" src="${p.img}" alt="${p.n}" loading="lazy">`:`<div style="position:absolute;inset:0;background:${p.tile[0]};color:${p.tile[2]};display:grid;place-items:center;text-align:center;font:900 clamp(34px,4vw,50px)/.9 var(--disp);letter-spacing:.02em">${p.tile[1]}</div>`}${p.tg?`<span class="tg">${p.tg}</span>`:""}<button class="add" data-add="${p.id}" aria-label="Στο καλάθι">+</button></div><span class="br">${p.br}</span><h4>${p.n}</h4><span class="pp">${eur(p.p)}${p.old?`<s>${eur(p.old)}</s>`:""}</span></article>`).join(""); reveal();
    $$("[data-add]").forEach(b=>b.onclick=()=>{ const p=PRODUCTS.find(x=>x.id===b.dataset.add); if(p.cat==="shoes") return shoeSize(p); addCart(p.id); toast(p.n+" · στο καλάθι"); }); }
  $$("[data-c]").forEach(b=>b.onclick=()=>{ cat=b.dataset.c; $$("[data-c]").forEach(x=>x.classList.toggle("on",x===b)); grid(); });
  grid();
  $("#passGrid").innerHTML = PASSES.map((p,i)=>`<div class="pr ${i===1?"hl":""}">${i===1?`<span class="flag">Το πιο δημοφιλές</span>`:""}<span class="mono">${i===0?"Πακέτο":i===1?"Συνδρομή":"Για τους σοβαρούς"}</span><h3>${p.n}</h3><span class="p ph" data-note="Τιμές: από εσάς">${eur(p.p)}</span><ul><li>${p.s}</li><li>Check-in με QR, χωρίς κάρτα</li><li>Πληρωμή online, ανανέωση με ένα κλικ</li></ul><button class="btn ${i===1?"":"btn-k"}" data-pass="${p.id}">Αγορά</button></div>`).join("");
  $$("[data-pass]").forEach(b=>b.onclick=()=>{ addCart(b.dataset.pass); toast("Προστέθηκε στο καλάθι"); });
  let amt=30; $$("[data-amt]").forEach(b=>b.onclick=()=>{ amt=+b.dataset.amt; $$("[data-amt]").forEach(x=>x.classList.toggle("on",x===b)); $("#gAmt").textContent=eur(amt); });
  $("#gTo").oninput=e=>$("#gName").textContent = e.target.value.trim() || "Για κάποιον που θέλει να ανέβει";
  $("#gBuy").onclick=()=>{ addCart("gift", String(amt)); toast("Η δωροκάρτα μπήκε στο καλάθι"); };
  if(location.hash==="#cart") setTimeout(cartDrawer,200);
}
function shoeSize(p){
  openDr(p.n, `<img src="${p.img}" alt="" style="border-radius:8px;aspect-ratio:4/3;object-fit:cover;width:100%"><p style="margin:14px 0 6px;color:var(--mute)">Διάλεξε νούμερο. Αν δεν είσαι σίγουρος, κλείσε δοκιμή στο gym: φοράς το παπούτσι πάνω στον τοίχο πριν το αγοράσεις.</p>
   <div style="display:flex;flex-wrap:wrap;gap:8px;margin:14px 0 20px" id="sz">${[37,38,39,40,41,42,43,44,45].map(n=>`<button class="chip" data-z="${n}" ${hsh(p.id+n)<.18?"disabled style='opacity:.35;text-decoration:line-through'":""}>${n}</button>`).join("")}</div>
   <button class="btn" style="width:100%" id="zAdd" disabled>Διάλεξε νούμερο</button><button class="btn btn-o" style="width:100%;margin-top:10px" id="zTry">Κλείσε δοκιμή στο gym</button>`, b=>{
    let z=null; $$("[data-z]",b).forEach(x=>x.onclick=()=>{ z=x.dataset.z; $$("[data-z]",b).forEach(y=>y.classList.toggle("on",y===x)); $("#zAdd",b).disabled=false; $("#zAdd",b).textContent="Στο καλάθι · "+eur(p.p); });
    $("#zAdd",b).onclick=()=>{ addCart(p.id,z); closeDr(); toast(p.n+" Νο "+z+" · στο καλάθι"); };
    $("#zTry",b).onclick=()=>{ $("#drBody").innerHTML=`<div style="text-align:center;padding:30px 0"><div style="font:900 60px var(--disp);color:var(--mag)">✓</div><h3 style="font:900 26px var(--disp);text-transform:uppercase">Θα σε περιμένουν</h3><p style="color:var(--mute);margin-top:10px">Κρατάμε ${p.n} σε 3 νούμερα γύρω από το δικό σου για την επόμενη επίσκεψή σου.</p></div>`; };
  });
}
function admin(){
  const hh=new Date().getHours(); $("#greet").textContent = hh<12?"Καλημέρα":hh<18?"Καλό απόγευμα":"Καλησπέρα";
  const now=new Date(), d=now.getDay();
  const bk=store.get("bk",[]), su=store.get("su",[]), ord=store.get("orders",[]);
  const hrs=[]; for(let h=HOURS[d][0];h<HOURS[d][1];h++) hrs.push(h);
  const chk = hrs.reduce((s,h)=>s+(h<=now.getHours()?Math.round(occAt(d,h)*CAP*.6):0),0);
  const K=[["Check-ins σήμερα",chk+bk.filter(b=>b.d===iso(now)).length,"+12% vs περσινή Πέμπτη"],["Online κρατήσεις",18+bk.length,"+"+(18+bk.length)+" χωρίς τηλέφωνο"],["Ενεργά μέλη",214,"+9 αυτόν τον μήνα"],["Λήγουν σε 7 μέρες",11,"αυτόματο SMS ανανέωσης","dn"],["Shop σήμερα",eur(186+ord.reduce((s,o)=>s+o.tot,0)),"14 παραγγελίες"]];
  $("#kpis").innerHTML = K.map(k=>`<div class="kpi"><span class="mono">${k[0]}</span><b>${k[1]}</b><small class="${k[3]||""}">${k[2]}</small></div>`).join("");
  const mx=Math.max(...hrs.map(h=>occAt(d,h)));
  $("#hbars").innerHTML = hrs.map(h=>`<div><i class="${h===now.getHours()?"now":""}" style="height:${occAt(d,h)/mx*100}%;${h>now.getHours()?"opacity:.35":""}" title="${Math.round(occAt(d,h)*CAP)} άτομα"></i><span>${h}</span></div>`).join("");
  const demo=[["CX41822","Πρώτη φορά","18:00",2,"g","Πληρώθηκε"],["CX40371","Είσοδος bouldering","19:00",1,"g","Πληρώθηκε"],["CX40019","Open Rope · Πέμπτη","19:00",3,"y","Στο gym"],["CX39911","Παρέα / εταιρικό","20:00",12,"m","Προκαταβολή"],["CX39870","Είσοδος bouldering","20:00",2,"g","Πληρώθηκε"]];
  const rows=bk.slice(0,4).map(b=>[b.code,b.exp,pad(b.h)+":00",b.n,b.pay==="gym"?"y":"g",b.pay==="gym"?"Στο gym":"Πληρώθηκε",1]).concat(demo);
  $("#tbk").innerHTML = rows.slice(0,8).map(r=>`<tr><td><b>${r[0]}</b>${r[6]?` <span class="pill m">νέα</span>`:""}</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td><td><span class="pill ${r[4]}">${r[5]}</span></td><td>✓ δήλωση</td></tr>`).join("");
  $("#srcs").innerHTML = [["Site",46],["Instagram",22],["Google Maps",18],["Τηλέφωνο",14]].map(([n,v])=>`<div class="r"><span>${n}</span><div><i style="width:${v}%"></i></div><b>${v}%</b></div>`).join("");
  const F=[...su.slice(0,3).map(s=>["τώρα",`Νέα εγγραφή: <b>${s.n}</b> · ${s.t}`]),...ord.slice(0,2).map(o=>["τώρα",`Παραγγελία shop <b>${o.code}</b> · ${eur(o.tot)}`]),["17:42","Η Μαρία Κ. ανανέωσε μηνιαία συνδρομή online"],["17:20","3 νέα μπλοκ καταχωρήθηκαν στο Cave"],["16:58","Υπογράφηκαν 4 υπεύθυνες δηλώσεις"],["16:31","Παραγγελία Evolv Kronos Νο 41 για παραλαβή"],["15:10","Γεμάτο το Παιδικό 10–14 της Τρίτης · 2 σε αναμονή"]];
  $("#feed").innerHTML = F.slice(0,7).map(f=>`<li><time>${f[0]}</time><span>${f[1]}</span></li>`).join("");
  $("#exp").innerHTML = [["Αλέξανδρος Π.","Μηνιαία","σε 2 μέρες"],["Δέσποινα Μ.","10 είσοδοι · 1 έμεινε","—"],["Γιώργος Τ.","Μηνιαία","σε 4 μέρες"],["Κατερίνα Λ.","Ετήσια","σε 6 μέρες"]].map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td><span class="pill y">SMS στάλθηκε</span></td></tr>`).join("");
}

/* ---------- boot ---------- */
header(); footer(); chrome();
$("#cartBtn") && ($("#cartBtn").onclick = e => { e.preventDefault(); cartDrawer(); });
({home, book, routes, academy, shop, admin}[PAGE] || (()=>{}))();
fixLinks(); reveal();
})();
