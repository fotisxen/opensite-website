/* vasix · OpenSite demo */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const PAGE = document.body.dataset.page || "home";
const H = document.documentElement;
/* ?clean ακολουθεί σε όλες τις σελίδες του demo */
try{ if(H.classList.contains("clean")) sessionStorage.setItem("vx-clean","1"); }catch(e){}
const CLEAN = (()=>{ try{ return sessionStorage.getItem("vx-clean")==="1"; }catch(e){ return false; } })();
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
  $("#notesToggle").onclick = () => { const on = H.classList.toggle("notes"); try{ localStorage.setItem("vx-notes", on?"on":"off"); }catch(e){} };
  fixLinks(); reveal();
}
function openDr(title, html, bind){ $("#drT").textContent = title; $("#drBody").innerHTML = html; $("#drawer").classList.add("on"); $("#scrim").classList.add("on"); bind && bind($("#drBody")); }
function closeDr(){ $("#drawer").classList.remove("on"); $("#scrim").classList.remove("on"); }
const store = { get(k,d){ try{ return JSON.parse(localStorage.getItem("vx-"+k)) ?? d; }catch(e){ return d; } }, set(k,v){ try{ localStorage.setItem("vx-"+k, JSON.stringify(v)); }catch(e){} } };
const phoneOk = v => v.replace(/\D/g,"").length >= 10;
/* VASI.X by Bampolina · data + pages */
const G = "2 4 6 8 10 12 14", GS="4 6 8 10 12", B="1 2 3";
const P = [
 {id:"bw-midi", n:"Κεντημένο midi φόρεμα «Black & White»", ds:"Vasi.X · κορίτσι", p:49, c:"koritsi", tags:["forema","giortes"], im:["04","05"], sz:"6 8 10 12 14", tg:"Νέα σειρά", d:"Κεντημένο βαμβακερό φόρεμα με διάτρητο λουλουδένιο μοτίβο, μανίκια καμπάνα και φαρδιά ζώνη-φιόγκο. Σε λευκό και σε ασπρόμαυρο."},
 {id:"wh-midi", n:"Λευκό κεντημένο φόρεμα με ζώνη", ds:"Vasi.X · κορίτσι", p:49, c:"koritsi", tags:["forema","giortes"], im:["06","05"], sz:"6 8 10 12 14", d:"Embroidered midi dress σε λευκό. Για γιορτές, βαπτίσεις και την πρώτη μέρα του καλοκαιριού."},
 {id:"karo", n:"Σετ καρό σακάκι & σορτς", ds:"Κορίτσι", p:42, c:"koritsi", tags:["set"], im:["07"], sz:GS, tg:"Best seller"},
 {id:"puffer", n:"Αμάνικο μπουφάν ροζ-μαύρο", ds:"Κορίτσι", p:34, c:"koritsi", tags:["set"], im:["08"], sz:G},
 {id:"yellow", n:"Φόρμα κίτρινη με κουκούλα", ds:"Κορίτσι · φόρμα", p:32, c:"koritsi", tags:["set"], im:["09"], sz:G},
 {id:"smile", n:"Φόρεμα φούτερ «Smile»", ds:"Κορίτσι", p:26, c:"koritsi", tags:["forema"], im:["10"], sz:G},
 {id:"redtrack", n:"Κόκκινη φόρμα crop", ds:"Κορίτσι · φόρμα", p:32, c:"koritsi", tags:["set"], im:["11"], sz:G},
 {id:"aqua", n:"Φόρμα βεραμάν με φερμουάρ", ds:"Κορίτσι · φόρμα", p:34, c:"koritsi", tags:["set"], im:["12"], sz:G, tg:"Νέο"},
 {id:"pretty", n:"Φόρεμα «Always feel pretty»", ds:"Κορίτσι", p:27, c:"koritsi", tags:["forema"], im:["13"], sz:G},
 {id:"puppy", n:"Φόρεμα με βολάν και κουταβάκι", ds:"Κορίτσι", p:29, c:"koritsi", tags:["forema"], im:["14"], sz:G},
 {id:"dreaming", n:"Φούτερ-φόρεμα «Never stop dreaming»", ds:"Κορίτσι", p:28, c:"koritsi", tags:["forema"], im:["15"], sz:G},
 {id:"pastel", n:"Φόρεμα με παστέλ βολάν", ds:"Κορίτσι", p:29, c:"koritsi", tags:["forema"], im:["17"], sz:G},
 {id:"navylace", n:"Μπλε φόρεμα με δαντέλα", ds:"Vasi.X · κορίτσι", p:36, c:"koritsi", tags:["forema","giortes"], im:["18"], sz:G},
 {id:"shine", n:"Φόρεμα «Shine» με αστέρι", ds:"Κορίτσι", p:27, c:"koritsi", tags:["forema"], im:["19"], sz:G},
 {id:"seaskirt", n:"Σετ t-shirt & φούστα με τριαντάφυλλα", ds:"Κορίτσι", p:31, c:"koritsi", tags:["set"], im:["20"], sz:G},
 {id:"tulle", n:"Λευκό φόρεμα με τούλι", ds:"Vasi.X · γιορτή", p:58, c:"koritsi", tags:["forema","giortes"], im:["22","21"], sz:G, tg:"Για γιορτές"},
 {id:"suspend", n:"Σετ καρό πουκάμισο, τιράντες & παπιγιόν", ds:"Αγόρι", p:39, c:"agori", tags:["set","giortes"], im:["23"], sz:G},
 {id:"bowtie", n:"Σετ πουκάμισο με παπιγιόν & βερμούδα", ds:"Αγόρι", p:37, c:"agori", tags:["set","giortes"], im:["24"], sz:G},
 {id:"brooklyn", n:"T-shirt «Brooklyn»", ds:"Αγόρι", p:14, c:"agori", im:["33"], sz:G},
 {id:"trouble", n:"Φόρμα «Trouble maker»", ds:"Αγόρι · φόρμα", p:29, c:"agori", tags:["set"], im:["34"], sz:G},
 {id:"wset", n:"Φόρμα «W» μπλε σκούρο", ds:"Αγόρι · φόρμα", p:31, c:"agori", tags:["set"], im:["36"], sz:G},
 {id:"youth", n:"Φόρμα «Youth dance» μπεζ", ds:"Κορίτσι · φόρμα", p:29, c:"koritsi", tags:["set"], im:["35"], sz:G},
 {id:"bluebag", n:"Γαλάζιο φόρεμα με τσαντάκι", ds:"Βρεφικό", p:33, c:"vrefika", tags:["forema"], im:["25"], sz:B},
 {id:"baptism", n:"Λευκό δαντελένιο φόρεμα βάπτισης", ds:"Βρεφικό · βάπτιση", p:65, c:"vrefika", tags:["forema","giortes"], im:["26"], sz:B, tg:"Βάπτιση"},
 {id:"dots", n:"Πουά φόρεμα με λουλούδι", ds:"Βρεφικό", p:32, c:"vrefika", tags:["forema"], im:["27"], sz:B},
 {id:"pinkknit", n:"Ροζ πλεκτό σετ με κουκούλα", ds:"Βρεφικό", p:30, c:"vrefika", tags:["set"], im:["29"], sz:B},
 {id:"overall", n:"Σετ ροζ σαλοπέτα & φόρεμα", ds:"Βρεφικό", p:36, c:"vrefika", tags:["set"], im:["31"], sz:B}
];
const HT={1:80,2:92,3:98,4:104,6:116,8:128,10:140,12:152,14:164};
const B2B = () => store.get("b2b",false);
if(B2B()) document.documentElement.classList.add("b2b");
const CFG = {
 name:"Vasi.X by Bampolina", code:"VX",
 logo:`<img src="img/28.jpg" alt="Vasi.X by Bampolina kids wear">`,
 get ann(){ return B2B()?"Βλέπεις <b>τιμές χονδρικής</b> χωρίς ΦΠΑ · ελάχιστη παραγγελία μία σειρά μεγεθών":"Παιδικά ρούχα από 1 έως 14 ετών · <b>δωρεάν αποστολή από 40 €</b> · Ολύμπου 34, Θεσσαλονίκη"; },
 nav:[["shop.html?c=koritsi","Κορίτσι"],["shop.html?c=agori","Αγόρι"],["shop.html?c=vrefika","Βρεφικά"],["shop.html?c=giortes","Γιορτές & βάπτιση"],["xondriki.html","Χονδρική"]],
 tag:"Ρούχα για παιδιά που δεν κάθονται ποτέ ακίνητα.", addr:"Ολύμπου 34, Θεσσαλονίκη", phones:["2310 545775"],
 social:[["https://www.facebook.com/VSXcollection","Facebook"]],
 free:40, shipCost:3.5, shipText:"1–2 εργάσιμες", pickup:"Ολύμπου 34", mbar:"Κατάστημα",
 cats:{all:"Όλα", koritsi:"Κορίτσι", agori:"Αγόρι", vrefika:"Βρεφικά 1–3", forema:"Φορέματα", set:"Σετ & φόρμες", giortes:"Γιορτές"},
 sizes:["1","2","3","4","6","8","10","12","14"], maxPrice:70,
 qaLabel:"Γρήγορη προσθήκη · ηλικία",
 priceFor:p=>B2B()?Math.round(p.p*.52*100)/100:p.p,
 get iconsPre(){ return `<span class="mode" role="group" aria-label="Τιμές"><button data-m="0" class="${B2B()?"":"on"}">Λιανική</button><button data-m="1" class="${B2B()?"on":""}">Χονδρική</button></span>`; },
 defDesc:"Βαμβακερό, μαλακό στο δέρμα και φτιαγμένο να αντέχει πολλά πλυσίματα. Τα νούμερα αντιστοιχούν σε ηλικία.",
 cartNote:T=>B2B()?`Παραγγελία χονδρικής · τιμές χωρίς ΦΠΑ. Θα λάβεις τιμολόγιο στο ΑΦΜ σου.`:"",
 sizeHelp:(p,pick)=>openDr("Ποιο νούμερο να πάρω;",`<p style="color:var(--mute);font-size:14px">Τα νούμερα μας είναι σε ηλικία. Πες μας το ύψος του παιδιού για να είσαι σίγουρη.</p>
   <label class="field" style="margin-top:14px"><span>Ύψος (εκ.)</span><input id="hh" inputmode="numeric" placeholder="π.χ. 118"></label>
   <label class="ck2"><input type="checkbox" id="gr" checked> Μεγαλώνει γρήγορα, πάρε ένα νούμερο πάνω</label>
   <button class="btn btn-c" style="width:100%;margin-top:16px" id="hgo">Βρες νούμερο</button><div id="hres" style="margin-top:14px"></div>`, b=>{
    $("#hgo",b).onclick=()=>{ const h=+$("#hh",b).value; if(!(h>=60&&h<=180)) return $("#hres",b).innerHTML=`<p class="err">Γράψε το ύψος σε εκατοστά.</p>`; const s=advise(h,$("#gr",b).checked,p.sz.split(" ")); $("#hres",b).innerHTML=`<div class="res"><span class="big">${s}</span><div><b>${s==="1"?"1 έτους":s+" ετών"}</b><p style="color:var(--mute);font-size:13.5px">Για ύψος έως ${HT[s]||"—"} εκ.</p></div></div><button class="btn" style="width:100%;margin-top:12px" id="hpick">Διάλεξε το ${s}</button>`; $("#hpick",b).onclick=()=>pick(s); };
   }),
 onProduct(p){ if(B2B()) $("#pr").insertAdjacentHTML("beforeend",` <small>χονδρική χωρίς ΦΠΑ · λιανική ${eur(p.p)}</small>`); $("#fitnote").textContent=p.sz===B?"Βρεφικά νούμερα σε ηλικία (1–3 ετών).":"Νούμερα σε ηλικία · 2 έως 14 ετών."; }
};
function advise(h,grow,list){ const L=list.map(Number); let s=L.find(x=>HT[x]>=h)||L[L.length-1]; if(grow){ const i=L.indexOf(s); if(i<L.length-1) s=L[i+1]; } return String(s); }
function modeBind(){ $$(".mode button").forEach(b=>b.onclick=()=>{ store.set("b2b",b.dataset.m==="1"); location.reload(); }); }
const kid = `<svg viewBox="0 0 60 160" aria-hidden="true"><circle cx="30" cy="18" r="14" fill="#f2c9a7"/><path d="M16 14c2-10 26-12 28 0-6-4-20-4-28 0z" fill="#6b4a32"/><path d="M14 40c0-6 6-8 16-8s16 2 16 8l6 46H8z" fill="#e0456e"/><rect x="17" y="86" width="10" height="62" rx="4" fill="#23263f"/><rect x="33" y="86" width="10" height="62" rx="4" fill="#23263f"/><path d="M6 46 L0 76M54 46 L60 76" stroke="#f2c9a7" stroke-width="7" stroke-linecap="round"/><rect x="13" y="146" width="15" height="8" rx="4" fill="#fff" stroke="#23263f"/><rect x="32" y="146" width="15" height="8" rx="4" fill="#fff" stroke="#23263f"/></svg>`;
function home(){
  modeBind();
  $("#feat").innerHTML=P.filter(p=>["bw-midi","aqua","suspend","tulle","karo","baptism","puppy","trouble"].includes(p.id)).map(card).join(""); bindCards($("#feat"));
  /* size finder */
  const st={age:6,h:116,grow:true};
  $("#meter").innerHTML=[80,100,120,140,160].map(v=>`<i style="bottom:${(v-60)/120*100}%">${v}</i>`).join("");
  const draw=()=>{ const s=advise(st.h,st.grow,G.split(" ")); $("#sAge").textContent=st.age; $("#sH").textContent=st.h; $("#sRes").innerHTML=`<span class="big">${s}</span><div><b>Νούμερο ${s}</b><p style="color:var(--mute);font-size:13.5px">${st.grow?"Ένα νούμερο πάνω, για να το φοράει και του χρόνου.":"Ακριβώς στο ύψος του."}</p></div>`; $("#kidSvg").style.height=Math.max(30,(st.h-60)/120*100)+"%"; $("#sGo").href=(CLEAN?"shop.html?clean&":"shop.html?")+"c="+(st.age<=3?"vrefika":"all")+"&s="+s; store.set("kid",{...st,s}); };
  $("#ageR").oninput=e=>{ st.age=+e.target.value; st.h=Math.round(st.age<=1?76:st.age<=3?80+st.age*6:80+st.age*6); $("#hR").value=st.h; draw(); };
  $("#hR").oninput=e=>{ st.h=+e.target.value; draw(); };
  $("#grow").onchange=e=>{ st.grow=e.target.checked; draw(); };
  draw();
  /* hours */
  const d=new Date().getDay(); $$(".hrs tr").forEach(tr=>{ if((tr.dataset.d||"").split(",").includes(String(d))) tr.classList.add("today"); });
}
function xondriki(){
  modeBind();
  const q={}; const rows=P.filter(p=>p.sz!==B).slice(0,12);
  $("#pt").innerHTML=rows.map(p=>{ const n=p.sz.split(" ").length; return `<tr><td><img src="${img(p.im[0])}" alt=""></td><td><b>${p.n}</b><br><small style="color:var(--mute)">Σειρά ${p.sz.replace(/ /g,"-")} · ${n} τεμ.</small></td><td>${eur(Math.round(p.p*.52*100)/100)}<br><small style="color:var(--mute)"><s>${eur(p.p)}</s></small></td><td><span class="q"><button data-q="${p.id}|-1" aria-label="Λιγότερες σειρές">−</button><span id="q-${p.id}">0</span><button data-q="${p.id}|1" aria-label="Περισσότερες σειρές">+</button></span></td></tr>`; }).join("");
  const sum=()=>{ let pcs=0, net=0; rows.forEach(p=>{ const k=q[p.id]||0, n=p.sz.split(" ").length; pcs+=k*n; net+=k*n*Math.round(p.p*.52*100)/100; }); const disc=net>=1500?.08:net>=800?.04:0; $$(".tier div").forEach((x,i)=>x.classList.toggle("on",[0,.04,.08][i]===disc&&net>0));
    $("#wsT").innerHTML=`<div class="tots"><div class="r"><span>Τεμάχια</span><span>${pcs}</span></div><div class="r"><span>Αξία χωρίς ΦΠΑ</span><span>${eur(net)}</span></div>${disc?`<div class="r"><span>Έκπτωση όγκου ${disc*100}%</span><span>−${eur(Math.round(net*disc*100)/100)}</span></div>`:""}<div class="r"><span>ΦΠΑ 24%</span><span>${eur(Math.round(net*(1-disc)*.24*100)/100)}</span></div><div class="r t"><span>Σύνολο</span><span>${eur(Math.round(net*(1-disc)*1.24*100)/100)}</span></div></div>`; $("#wsGo").disabled=!pcs; };
  $$("[data-q]").forEach(b=>b.onclick=()=>{ const [id,v]=b.dataset.q.split("|"); q[id]=Math.max(0,(q[id]||0)+ +v); $("#q-"+id).textContent=q[id]; sum(); });
  sum();
  $("#wsGo").onclick=()=>openDr("Αίτημα παραγγελίας χονδρικής",`<label class="field"><span>Επωνυμία καταστήματος</span><input id="wn"></label><label class="field"><span>ΑΦΜ</span><input id="wa" inputmode="numeric"></label><label class="field"><span>Πόλη</span><input id="wc"></label><label class="field"><span>Κινητό</span><input id="wp" inputmode="tel"></label><p class="err" id="werr"></p><button class="btn btn-c" style="width:100%" id="wsend">Αποστολή αιτήματος</button>`, b=>{
    $("#wsend",b).onclick=()=>{ if($("#wn",b).value.trim().length<2) return $("#werr",b).textContent="Γράψε την επωνυμία."; if($("#wa",b).value.replace(/\D/g,"").length!==9) return $("#werr",b).textContent="Το ΑΦΜ έχει 9 ψηφία."; if(!phoneOk($("#wp",b).value)) return $("#werr",b).textContent="Γράψε ένα κινητό."; $("#drBody").innerHTML=`<div style="text-align:center;padding:30px 0"><p class="dh">Το λάβαμε!</p><p style="color:var(--mute)">Θα σε καλέσουμε σήμερα για να επιβεβαιώσουμε διαθεσιμότητα και χρόνο παράδοσης. Η προσφορά ισχύει 7 μέρες.</p></div>`; };
  });
}
function shopx(){ modeBind(); const s=new URLSearchParams(location.search).get("s"); if(s){ const b=$$("#fsz button").find(x=>x.textContent===s); b&&b.click(); } }
CFG.onShop=shopx;
const PAGES={home, xondriki, product:()=>{ modeBind(); product(); }, track:()=>{ modeBind(); track(); }};
/* ---- shop core (shared by eshop demos) ---- */
const img = n => `img/${n}.jpg`;
const byId = id => P.find(x=>x.id===id);
function hsh(s){ let h=2166136261; for(const c of s){ h^=c.charCodeAt(0); h=Math.imul(h,16777619); } return (h>>>0)/4294967295; }
const out = (p,s) => p.sz!=="One" && hsh(p.id+s)<.15;
const heart = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>`;
const priceOf = p => (CFG.priceFor ? CFG.priceFor(p) : p.p);
const pfmt = p => (CFG.pfmt ? CFG.pfmt(p) : eur(priceOf(p)));
function header(){
  const cur=(location.pathname.split("/").pop()||"demo.html")+location.search;
  document.body.insertAdjacentHTML("afterbegin",`<div class="ann">${CFG.ann}</div>
  <header class="hdr"><div class="wrap"><nav class="nav">${CFG.nav.map(([u,t])=>`<a href="${u}" class="${cur===u?"on":""}">${t}</a>`).join("")}</nav><button class="burger" id="burger" aria-label="Μενού">☰</button>
  <a class="logo" href="demo.html">${CFG.logo}</a>
  <div class="icons">${CFG.iconsPre||""}<a href="shop.html" aria-label="Αναζήτηση"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg></a><button id="wlBtn" aria-label="Αγαπημένα">${heart}</button><button id="cartBtn" aria-label="Καλάθι"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M5 8h14l-1 12H6z"/><path d="M9 8a3 3 0 0 1 6 0"/></svg></button></div></div></header>
  <div class="mmenu" id="mmenu"><button class="x" id="mx" aria-label="Κλείσιμο">×</button><div class="wrap">${CFG.nav.map(([u,t])=>`<a class="l" href="${u}">${t}</a>`).join("")}${CFG.admin?`<a class="l" href="admin.html">Διαχείριση (demo)</a>`:""}</div></div>`);
  badges();
}
function footer(){
  document.body.insertAdjacentHTML("beforeend",`<footer class="foot"><div class="wrap"><div class="g"><div><a class="logo" href="demo.html">${CFG.logo}</a><p class="q">${CFG.tag}</p></div>
  <div><h4>Κατάστημα</h4><p>${CFG.addr}</p>${CFG.phones.map(t=>`<a href="tel:${t.replace(/\s/g,"")}">${t}</a>`).join("")}</div>
  <div><h4>Αγορές</h4>${CFG.nav.map(([u,t])=>`<a href="${u}">${t}</a>`).join("")}${CFG.admin?`<a href="admin.html">Διαχείριση</a>`:""}</div>
  <div><h4>Βοήθεια</h4><a href="track.html">Πού είναι η παραγγελία μου;</a><a href="#">Αποστολές & επιστροφές</a>${CFG.social.map(([u,t])=>`<a href="${u}" target="_blank" rel="noopener">${t}</a>`).join("")}</div></div>
  <div class="bt"><span>© ${new Date().getFullYear()} ${CFG.name}</span><span>Demo από την OpenSite · opensite.gr</span></div></div></footer>
  <div class="mbar"><a href="tel:${CFG.phones[0].replace(/\s/g,"")}">Κλήση</a><a class="c" href="shop.html">${CFG.mbar||"Αγορές"}</a></div>`);
}
function badges(){ const c=store.get("cart",[]).reduce((s,i)=>s+i.q,0), w=store.get("wl",[]).length; [["#cartBtn",c],["#wlBtn",w]].forEach(([s,n])=>{ const b=$(s); if(!b) return; b.querySelector("b")?.remove(); if(n) b.insertAdjacentHTML("beforeend",`<b>${n}</b>`); }); }
function card(p){ const wl=store.get("wl",[]).includes(p.id); return `<article class="pc rv"><div class="imw"><a class="im" href="product.html?id=${p.id}"><img class="a" src="${img(p.im[0])}" alt="${p.n}" loading="lazy" style="object-position:${p.pos||"center"}">${p.im[1]?`<img class="b" src="${img(p.im[1])}" alt="" loading="lazy">`:""}</a>${p.tg?`<span class="tg ${p.old?"c":""}">${p.tg}</span>`:""}<button class="wl ${wl?"on":""}" data-wl="${p.id}" aria-label="Αγαπημένα">${heart}</button>${p.sz!=="One"?`<div class="qa"><span>${CFG.qaLabel||"Γρήγορη προσθήκη"}</span>${p.sz.split(" ").map(s=>`<button data-qa="${p.id}|${s}" ${out(p,s)?"disabled":""}>${s}</button>`).join("")}</div>`:""}</div><span class="ds">${p.ds}</span><h3><a href="product.html?id=${p.id}">${p.n}</a></h3><span class="pr">${pfmt(p)}${p.old?`<s>${eur(p.old)}</s>`:""}</span>${p.note?`<span class="pn">${p.note}</span>`:""}</article>`; }
function bindCards(root=document){
  $$("[data-wl]",root).forEach(b=>b.onclick=e=>{ e.preventDefault(); let w=store.get("wl",[]); const id=b.dataset.wl; w=w.includes(id)?w.filter(x=>x!==id):[...w,id]; store.set("wl",w); b.classList.toggle("on"); badges(); toast(w.includes(id)?"Στα αγαπημένα σου":"Αφαιρέθηκε"); });
  $$("[data-qa]",root).forEach(b=>b.onclick=()=>{ const [id,s]=b.dataset.qa.split("|"); add(id,s); });
}
function add(id,s,q=1){ const c=store.get("cart",[]); const it=c.find(i=>i.id===id&&i.s===s); if(it) it.q+=q; else c.push({id,s,q}); store.set("cart",c); badges(); cart(); }
let CK={ship:"courier", pay:"card", wrap:false};
function totals(){ const c=store.get("cart",[]); const sub=c.reduce((s,i)=>s+priceOf(byId(i.id))*i.q,0); const sh=CK.ship==="store"?0:sub>=CFG.free?0:CFG.shipCost; const cod=CK.pay==="cod"?2:0; const wr=CK.wrap?3:0; return {c,sub,sh,cod,wr,tot:sub+sh+cod+wr}; }
function cart(){
  const T=totals();
  if(!T.c.length) return openDr("Το καλάθι σου",`<p style="opacity:.7">Είναι άδειο ακόμα.</p><a class="btn" style="margin-top:20px" href="shop.html">Δες τα προϊόντα</a>`);
  const left=Math.max(0,CFG.free-T.sub);
  openDr("Το καλάθι σου",`<div class="steps"><span class="on">Καλάθι</span><span>Στοιχεία</span><span>Πληρωμή</span></div>
   ${CFG.cartNote?`<p class="cnote">${CFG.cartNote(T)}</p>`:""}
   <div class="free">${left?`Σου λείπουν <b>${eur(left)}</b> για δωρεάν αποστολή`:"✓ Έχεις δωρεάν αποστολή"}<div class="b"><i style="width:${Math.min(100,T.sub/CFG.free*100)}%"></i></div></div>
   ${T.c.map((i,ix)=>{ const p=byId(i.id); return `<div class="ci"><img src="${img(p.im[0])}" alt=""><div><h5>${p.n}</h5><small>${p.ds}${i.s!=="One"?" · "+i.s:""}</small><span class="qty"><button data-d="${ix}|-1" aria-label="Λιγότερα">−</button><span>${i.q}</span><button data-d="${ix}|1" aria-label="Περισσότερα">+</button></span><button class="rm" data-d="${ix}|x">Αφαίρεση</button></div><b>${eur(priceOf(p)*i.q)}</b></div>`; }).join("")}
   <label class="ck"><input type="checkbox" id="wrap" ${CK.wrap?"checked":""}> <span>Συσκευασία δώρου με κάρτα · 3 €</span></label>
   <div class="tots"><div class="r t"><span>Υποσύνολο</span><span>${eur(T.sub)}</span></div></div>
   <button class="btn btn-c" style="width:100%;margin-top:14px" id="next">Ολοκλήρωση παραγγελίας</button>`, b=>{
    $$("[data-d]",b).forEach(x=>x.onclick=()=>{ const [ix,v]=x.dataset.d.split("|"); const c=store.get("cart",[]); if(v==="x") c.splice(+ix,1); else c[+ix].q=Math.max(1,c[+ix].q+ +v); store.set("cart",c); badges(); cart(); });
    $("#wrap",b).onchange=e=>CK.wrap=e.target.checked;
    $("#next",b).onclick=details;
  });
}
function details(){
  $("#drT").textContent="Στοιχεία αποστολής";
  $("#drBody").innerHTML=`<div class="steps"><span>Καλάθι</span><span class="on">Στοιχεία</span><span>Πληρωμή</span></div>
   <label class="field"><span>Ονοματεπώνυμο</span><input id="fn" autocomplete="name"></label><label class="field"><span>Email</span><input id="fe" type="email" autocomplete="email"></label><label class="field"><span>Κινητό</span><input id="fp" inputmode="tel" autocomplete="tel"></label>
   <p class="lbl">Παράδοση</p>
   <div class="paym"><button data-sh="courier" class="${CK.ship==="courier"?"on":""}">Courier<small>${CFG.shipText}</small></button><button data-sh="store" class="${CK.ship==="store"?"on":""}">Από το κατάστημα<small>${CFG.pickup} · δωρεάν</small></button></div>
   <div id="addr" ${CK.ship==="store"?"hidden":""}><label class="field"><span>Διεύθυνση</span><input id="fa" autocomplete="street-address"></label><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px"><label class="field"><span>Πόλη</span><input id="fc"></label><label class="field"><span>Τ.Κ.</span><input id="fz" inputmode="numeric"></label></div></div>
   <p class="err" id="ferr"></p><button class="btn btn-c" style="width:100%" id="next">Συνέχεια στην πληρωμή</button><button class="ul" style="display:block;margin:14px auto 0;font-size:13px" id="back">Πίσω στο καλάθι</button>`;
  const b=$("#drBody");
  $$("[data-sh]",b).forEach(x=>x.onclick=()=>{ CK.ship=x.dataset.sh; $$("[data-sh]",b).forEach(y=>y.classList.toggle("on",y===x)); $("#addr").hidden=CK.ship==="store"; });
  $("#back").onclick=cart;
  $("#next").onclick=()=>{ const e=$("#ferr"); if($("#fn").value.trim().length<3) return e.textContent="Συμπλήρωσε το ονοματεπώνυμο."; if(!/^\S+@\S+\.\S+$/.test($("#fe").value)) return e.textContent="Το email δεν φαίνεται σωστό."; if(!phoneOk($("#fp").value)) return e.textContent="Γράψε ένα κινητό για τον courier."; if(CK.ship==="courier"&&$("#fa").value.trim().length<4) return e.textContent="Συμπλήρωσε τη διεύθυνση."; CK.name=$("#fn").value.trim(); pay(); };
}
function pay(){
  $("#drT").textContent="Πληρωμή";
  const r=()=>{ const T=totals(); $("#drBody").innerHTML=`<div class="steps"><span>Καλάθι</span><span>Στοιχεία</span><span class="on">Πληρωμή</span></div>
   <div class="paym">${[["card","Κάρτα","Visa · Mastercard"],["apple","Apple / Google Pay","με ένα άγγιγμα"],["iris","IRIS","από την τράπεζά σου"],["cod","Αντικαταβολή","+2 €"],["store","Στο κατάστημα","όταν το παραλάβεις"]].filter(x=>x[0]!=="store"||CK.ship==="store").map(([k,t,s])=>`<button data-pm="${k}" class="${CK.pay===k?"on":""}">${t}<small>${s}</small></button>`).join("")}</div>
   <div class="tots"><div class="r"><span>Προϊόντα</span><span>${eur(T.sub)}</span></div><div class="r"><span>Αποστολή</span><span>${T.sh?eur(T.sh):"Δωρεάν"}</span></div>${T.wr?`<div class="r"><span>Συσκευασία δώρου</span><span>${eur(3)}</span></div>`:""}${T.cod?`<div class="r"><span>Αντικαταβολή</span><span>${eur(2)}</span></div>`:""}<div class="r t"><span>Σύνολο</span><span>${eur(T.tot)}</span></div></div>
   <button class="btn btn-c" style="width:100%;margin-top:16px" id="paygo">Πληρωμή ${eur(T.tot)}</button><p class="fine">Demo: δεν γίνεται πραγματική χρέωση</p>`;
   $$("[data-pm]").forEach(x=>x.onclick=()=>{ CK.pay=x.dataset.pm; r(); });
   $("#paygo").onclick=()=>{ const code=CFG.code+"-"+Math.floor(10000+Math.random()*89999); const o=store.get("orders",[]); o.unshift({code,tot:T.tot,n:CK.name,items:T.c.reduce((s,i)=>s+i.q,0),ship:CK.ship,t:Date.now()}); store.set("orders",o); store.set("cart",[]); badges();
     $("#drBody").innerHTML=`<div style="text-align:center;padding:24px 0"><p class="ey">Ευχαριστούμε${CK.name?", "+CK.name.split(" ")[0]:""}</p><h3 class="dh">Η παραγγελία σου <em>πέρασε</em></h3><p style="opacity:.75">Κωδικός <b>${code}</b>. ${CK.ship==="store"?"Θα σου στείλουμε μήνυμα μόλις είναι έτοιμη.":"Θα λάβεις SMS με το tracking του courier."}</p><a class="btn" style="margin-top:22px" href="track.html?c=${code}">Παρακολούθηση παραγγελίας</a></div>`; };
  }; r();
}
function wishlist(){ const w=store.get("wl",[]).map(byId).filter(Boolean); openDr("Αγαπημένα",w.length?w.map(p=>`<div class="ci"><img src="${img(p.im[0])}" alt=""><div><h5>${p.n}</h5><small>${pfmt(p)}</small><a class="ul" style="font-size:13px" href="product.html?id=${p.id}">Δες το</a></div></div>`).join(""):`<p style="opacity:.7">Πάτα την καρδιά σε ό,τι σου αρέσει και θα το βρίσκεις εδώ.</p>`); }
function shop(){
  const q=new URLSearchParams(location.search); let F={c:q.get("c")||"all", ds:[], sz:null, max:CFG.maxPrice, sort:"new"};
  $("#cats").innerHTML=Object.entries(CFG.cats).map(([k,v])=>`<button data-c="${k}" class="${F.c===k?"on":""}">${v}</button>`).join("");
  $("#fsz") && ($("#fsz").innerHTML=CFG.sizes.map(s=>`<button>${s}</button>`).join(""));
  $("#fmax").max=CFG.maxPrice; $("#fmax").value=CFG.maxPrice; $("#fmaxv").textContent="έως "+eur(CFG.maxPrice);
  function r(){
    let L=P.filter(p=>(F.c==="all"||p.c===F.c||(p.tags||[]).includes(F.c))&&priceOf(p)<=F.max&&(!F.sz||p.sz.split(" ").includes(F.sz)&&!out(p,F.sz))&&(!CFG.shopFilter||CFG.shopFilter(p)));
    if(F.sort==="lo") L.sort((a,b)=>priceOf(a)-priceOf(b)); if(F.sort==="hi") L.sort((a,b)=>priceOf(b)-priceOf(a));
    $("#cnt").textContent=L.length+" προϊόντα"; $("#pgrid").innerHTML=L.map(card).join("")||`<p style="opacity:.7">Δεν βρέθηκε κάτι. Δοκίμασε λιγότερα φίλτρα.</p>`; bindCards(); reveal();
  }
  $$("#cats button").forEach(b=>b.onclick=()=>{ F.c=b.dataset.c; $$("#cats button").forEach(x=>x.classList.toggle("on",x===b)); r(); });
  $$("#fsz button").forEach(b=>b.onclick=()=>{ F.sz=F.sz===b.textContent?null:b.textContent; $$("#fsz button").forEach(x=>x.classList.toggle("on",x.textContent===F.sz)); r(); });
  $("#fmax").oninput=e=>{ F.max=+e.target.value; $("#fmaxv").textContent="έως "+eur(F.max); r(); };
  $("#sort").onchange=e=>{ F.sort=e.target.value; r(); };
  $("#fopen").onclick=()=>$("#filt").classList.add("on"); $("#fclose").onclick=()=>$("#filt").classList.remove("on");
  CFG.rerender=r; r(); CFG.onShop && CFG.onShop();
}
function product(){
  const p=byId(new URLSearchParams(location.search).get("id"))||P[0]; document.title=p.n+" · "+CFG.name;
  let s=null;
  const ims=[...p.im, ...(CFG.extraImgs?CFG.extraImgs(p):[])].filter((v,i,a)=>a.indexOf(v)===i).slice(0,3);
  $("#gal").innerHTML=ims.map(n=>`<img class="zoom" src="${img(n)}" alt="${p.n}">`).join("");
  $("#crumb").innerHTML=`<a href="demo.html">Αρχική</a> / <a href="shop.html?c=${p.c}">${CFG.cats[p.c]||"Προϊόντα"}</a> / ${p.n}`;
  $("#ds").textContent=p.ds; $("#nm").textContent=p.n; $("#pr").innerHTML=pfmt(p)+(p.old?` <s>${eur(p.old)}</s>`:"");
  $("#desc").innerHTML=p.d||CFG.defDesc;
  const one=p.sz==="One";
  $("#szbox").hidden=one;
  $("#szs").innerHTML=p.sz.split(" ").map(x=>`<button data-s="${x}" class="${out(p,x)?"out":""}">${x}</button>`).join("");
  $("#fitnote").innerHTML=p.fit||"";
  const upd=()=>{ const o=s&&out(p,s); $("#add").textContent= one?"Στο καλάθι · "+eur(priceOf(p)):!s?"Διάλεξε μέγεθος":o?"Ειδοποίησέ με όταν έρθει":"Στο καλάθι · "+eur(priceOf(p)); $("#add").disabled=!one&&!s; $("#stock").className="stock"+(s&&hsh(p.id+s)<.4?" low":""); $("#stock span").textContent= !s&&!one?"Διαθέσιμο":o?"Εξαντλήθηκε σε αυτό το μέγεθος":(one||hsh(p.id+s)>=.4)?"Άμεσα διαθέσιμο · αποστολή αύριο":"Τελευταία κομμάτια σε "+s; };
  $$("#szs button").forEach(b=>b.onclick=()=>{ s=b.dataset.s; $$("#szs button").forEach(x=>x.classList.toggle("on",x===b)); upd(); });
  upd();
  $("#add").onclick=()=>{ if(s&&out(p,s)){ toast("Θα σου στείλουμε μήνυμα μόλις έρθει το "+s); return; } add(p.id, one?"One":s); };
  const wl=$("#wlb"); wl.dataset.wl=p.id; wl.classList.toggle("on",store.get("wl",[]).includes(p.id)); bindCards($(".info"));
  $("#sizeHelp").onclick=()=>CFG.sizeHelp(p, v=>{ const b=$(`#szs [data-s="${v}"]`); if(b){ b.click(); closeDr(); toast("Επιλέχθηκε "+v); } });
  const ph=CFG.phones[CFG.phones.length-1].replace(/\D/g,"");
  $("#viber").href="viber://chat?number=%2B30"+ph.slice(-10); $("#wa").href="https://wa.me/30"+ph.slice(-10)+"?text="+encodeURIComponent("Γεια σας! Ενδιαφέρομαι για: "+p.n);
  $("#also").innerHTML=P.filter(x=>x.id!==p.id&&(x.c===p.c)).concat(P.filter(x=>x.c!==p.c)).slice(0,4).map(card).join(""); bindCards($("#also"));
  CFG.onProduct && CFG.onProduct(p, ()=>s);
}
function track(){
  const q=new URLSearchParams(location.search).get("c"); if(q) $("#tc").value=q;
  const go=()=>{ const c=$("#tc").value.trim().toUpperCase(); if(c.length<5) return $("#terr").textContent="Γράψε τον κωδικό παραγγελίας από το email ή το SMS σου."; $("#terr").textContent="";
    const mine=store.get("orders",[]).find(o=>o.code===c); const st = mine ? 1 : 1+Math.floor(hsh(c)*3); const t=mine?new Date(mine.t):new Date(Date.now()-864e5*(st));
    const S=[["Η παραγγελία καταχωρήθηκε","Λάβαμε την πληρωμή σου"],["Συσκευάστηκε","Ετοιμάστηκε με προσοχή στο κατάστημα"],["Παραδόθηκε στον courier","Αριθμός αποστολής "+(7000000000+Math.floor(hsh(c+"v")*9e8))],["Παραδόθηκε","Καλή χρήση!"]];
    $("#tres").innerHTML=`<div class="tl">${S.map((x,i)=>`<div class="ts ${i<=st?"on":""} ${i===st?"now":""}"><i></i><div><b>${x[0]}</b><small>${i<=st?new Date(t.getTime()+i*7e6).toLocaleString("el-GR",{weekday:"short",day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})+" · "+x[1]:"εκκρεμεί"}</small></div></div>`).join("")}</div><p class="tnote">${st<3?`Εκτιμώμενη παράδοση: <b>${new Date(Date.now()+864e5*(3-st)).toLocaleDateString("el-GR",{weekday:"long",day:"numeric",month:"long"})}</b>. Θα λάβεις SMS σε κάθε αλλαγή.`:"Η παραγγελία σου παραδόθηκε."}</p>`; };
  $("#tgo").onclick=go; $("#tc").addEventListener("keydown",e=>{ if(e.key==="Enter") go(); }); if(q) go();
}
function boot(pages){ header(); footer(); chrome(); $("#cartBtn").onclick=cart; $("#wlBtn").onclick=wishlist; (Object.assign({shop,product,track},pages)[PAGE]||(()=>{}))(); fixLinks(); reveal(); }
boot(PAGES);
})();
