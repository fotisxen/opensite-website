/* mario-konstantini · OpenSite demo */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const PAGE = document.body.dataset.page || "home";
const H = document.documentElement;
/* ?clean ακολουθεί σε όλες τις σελίδες του demo */
try{ if(H.classList.contains("clean")) sessionStorage.setItem("mk-clean","1"); }catch(e){}
const CLEAN = (()=>{ try{ return sessionStorage.getItem("mk-clean")==="1"; }catch(e){ return false; } })();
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
  $("#notesToggle").onclick = () => { const on = H.classList.toggle("notes"); try{ localStorage.setItem("mk-notes", on?"on":"off"); }catch(e){} };
  fixLinks(); reveal();
}
function openDr(title, html, bind){ $("#drT").textContent = title; $("#drBody").innerHTML = html; $("#drawer").classList.add("on"); $("#scrim").classList.add("on"); bind && bind($("#drBody")); }
function closeDr(){ $("#drawer").classList.remove("on"); $("#scrim").classList.remove("on"); }
const store = { get(k,d){ try{ return JSON.parse(localStorage.getItem("mk-"+k)) ?? d; }catch(e){ return d; } }, set(k,v){ try{ localStorage.setItem("mk-"+k, JSON.stringify(v)); }catch(e){} } };
const phoneOk = v => v.replace(/\D/g,"").length >= 10;
/* MARIO KONSTANTINI · data + pages */
const P = [
 {id:"strass", n:"Πλεκτή μπλούζα με στρας στα μανίκια", ds:"One size · στήθος έως 150", p:32, b:150, c:"mplouzes", im:["04","17"], sz:"Μαύρο Γκρι", cimg:{"Μαύρο":"04","Γκρι":"05"}, tg:"Η αγαπημένη σας", d:"Θα τη λατρέψεις. Μαλακό πλεκτό με λαιμόκοψη ζιβάγκο και στρας σε όλο το μανίκι, που πιάνουν το φως με κάθε κίνηση. Φοριέται με τζιν το πρωί και με δερμάτινο παντελόνι το βράδυ."},
 {id:"palto", n:"Παλτό με ζώνη", ds:"One size · στήθος έως 115", p:57, b:115, c:"panofoia", im:["00","02"], sz:"Μαύρο Μπεζ Μπορντό Γκρι", cimg:{"Μαύρο":"00","Μπεζ":"01","Μπορντό":"02","Γκρι":"03"}, tg:"4 χρώματα", d:"Ένα παλτό που θα σου κλέψει την καρδιά. Ίσια γραμμή, ψηλός γιακάς και ζώνη στη μέση. Διάλεξε το χρώμα που θα φορέσεις."},
 {id:"sokolati", n:"Μπουφάν σοκολατί με γούνινο γιακά", ds:"Στήθος έως 105", p:85, b:105, c:"panofoia", im:["07","19"], sz:"One", tg:"Λίγα κομμάτια", d:"Η πολυτέλεια κρύβεται στις λεπτομέρειες. Μπουφάν σε σοκολατί απόχρωση, με εντυπωσιακό γούνινο γιακά, διάτρητες λεπτομέρειες και ζώνη που αναδεικνύει τη σιλουέτα. Ένα ξεχωριστό κομμάτι για κομψές εμφανίσεις."},
 {id:"xaki", n:"Δερμάτινο μπουφάν χακί με γούνα", ds:"Στήθος έως 108", p:79, b:108, c:"panofoia", im:["08"], sz:"One", d:"Κοντό δερμάτινο μπουφάν σε χακί, με αφράτο γιακά και μανσέτες. Ζεσταίνει χωρίς να βαραίνει το σύνολο."},
 {id:"pagietes", n:"Μαύρη μπλούζα με παγιέτες", ds:"Στήθος έως 105", p:25, b:105, c:"mplouzes", im:["10","15"], sz:"One", d:"Και το μαύρο μπορεί να είναι λαμπερό, με λεπτομέρειες που το κάνουν να ξεχωρίζει. Ταιριάζει με το μαύρο παντελόνι της ίδιας σειράς."},
 {id:"mauro-pant", n:"Μαύρο παντελόνι με λάστιχο", ds:"Περιφέρεια έως 110", p:28, h:110, c:"pantelonia", im:["12"], pos:"center 85%", sz:"One", d:"Το παντελόνι που ταιριάζει με όλα. Καλύπτει περιφέρεια έως 110 εκ."},
 {id:"veloudo", n:"Βαμβακερή μπλούζα με βελουδένια αίσθηση", ds:"One size · στήθος έως 140", p:32, b:140, c:"mplouzes", im:["06","18"], sz:"One", tg:"Ξανά σε απόθεμα", d:"Μένετε απόλυτα ευχαριστημένες με αυτή τη μπλούζα και χαιρόμαστε πολύ γι' αυτό! Βαμβακερή, one size, με βελουδένια αίσθηση. Καλύπτει στήθος έως 140 εκ."},
 {id:"viral", n:"Το viral βαμβακερό παντελόνι", ds:"Περιφέρεια έως 135", p:24, h:135, c:"pantelonia", im:["17"], pos:"center 90%", sz:"Μαύρο Γκρι", tg:"Viral", d:"Αυτό που μας ζητάτε ξανά και ξανά. Βαμβακερό, άνετο, και καλύπτει περιφέρεια έως 135 εκ."},
 {id:"louloudi", n:"Λευκή μπλούζα με χρυσό λουλούδι", ds:"Στήθος έως 130", p:25, b:130, c:"mplouzes", im:["09","21"], sz:"One", d:"Λευκή φαρδιά μπλούζα με κεντημένο λουλούδι σε μαύρο και χρυσό. Εύκολη και λαμπερή."},
 {id:"3d", n:"Μαύρη μπλούζα με 3D λουλούδια", ds:"Στήθος έως 140", p:35, b:140, c:"mplouzes", im:["11","20"], sz:"One", d:"Μαύρη μπλούζα με ανάγλυφα λουλούδια και πετραδάκια στο μανίκι. Στήθος έως 140 εκ."},
 {id:"petradakia", n:"Γκρι πλεκτό με πολύχρωμα πετραδάκια", ds:"Στήθος έως 150", p:38, b:150, c:"mplouzes", im:["16"], sz:"One", tg:"+ δώρο κολιέ", d:"Μαζί με το λαμπερό σύνολο, δώρο το κολιέ που φοράμε στο βίντεο. Η μπλούζα καλύπτει στήθος έως 150 εκ."},
 {id:"set", n:"Σετ μπλούζα με στρας & παντελόνι", ds:"Στήθος 150 · περιφέρεια 135", p:58, old:62, b:150, h:135, c:"set", im:["23","16"], sz:"One", tg:"Σετ", d:"Μπλούζα 38 € και παντελόνι 24 €, μαζί στα 58 €. Η μπλούζα καλύπτει στήθος έως 150 εκ. και το παντελόνι περιφέρεια έως 135 εκ."},
 {id:"midi", n:"Μαύρο παλτό μίντι με ζώνη", ds:"Στήθος έως 112", p:69, b:112, c:"panofoia", im:["12"], sz:"One", d:"Μίντι μήκος, ζώνη και καθαρές γραμμές. Το παλτό που θα φοράς όλο τον χειμώνα."},
 {id:"choker", n:"Χρυσό κολιέ choker", ds:"Κόσμημα", p:18, c:"kosm", im:["14"], sz:"One", tg:"💍", d:"Χρυσό κολιέ choker σε τρεις σειρές. Δίνει αμέσως άλλη διάθεση σε ένα απλό μαύρο πλεκτό."}
];
const fits = (p,m) => (!p.b||p.b>=m.b)&&(!p.h||p.h>=m.h);
const room = (p,m) => Math.min(p.b?p.b-m.b:99, p.h?p.h-m.h:99);
const ME = () => store.get("me",null);
const CFG = {
 name:"Mario Konstantini Boutique", code:"MK",
 logo:`<span class="w">Mario Konstantini</span><span class="s">Boutique · Θεσσαλονίκη</span>`,
 ann:"Αποστολή σε όλη την Ελλάδα · <b>δωρεάν από 50 €</b> · παραλαβή από το κατάστημα στην Αριστοτέλους",
 nav:[["shop.html","Νέες αφίξεις"],["shop.html?c=panofoia","Παλτό & μπουφάν"],["live.html","Live"],["track.html","Η παραγγελία μου"]],
 tag:"Δεν υπάρχουν μέρες για καλά ρούχα.", addr:"Αριστοτέλους, Θεσσαλονίκη", phones:["2310 610708"],
 social:[["https://www.instagram.com/mario_konstantini/","Instagram"]],
 free:50, shipCost:3.5, shipText:"1–3 εργάσιμες", pickup:"Αριστοτέλους", mbar:"Συλλογή",
 cats:{all:"Όλα", mplouzes:"Μπλούζες", pantelonia:"Παντελόνια", panofoia:"Παλτό & μπουφάν", set:"Σετ", kosm:"Κοσμήματα"},
 sizes:[], maxPrice:90, qaLabel:"Γρήγορη προσθήκη · χρώμα",
 defDesc:"Ρούχα που διαλέγουμε ένα ένα για το κατάστημα της Αριστοτέλους.",
 cartNote:T=>{ const g=T.c.some(i=>i.id==="petradakia"||i.id==="set"); return g?"🎁 Το κολιέ-δώρο μπήκε αυτόματα στην παραγγελία σου.":""; },
 sizeHelp:(p)=>openDr("Θα μου κάνει;",`<p style="color:var(--mute);font-size:14px">Τα περισσότερα κομμάτια μας είναι one size. Γράψε τις μετρήσεις σου και σου λέμε αμέσως.</p>
   <label class="field" style="margin-top:16px"><span>Στήθος (εκ.)</span><input id="mb" inputmode="numeric" value="${ME()?.b||""}"></label><label class="field"><span>Περιφέρεια (εκ.)</span><input id="mh" inputmode="numeric" value="${ME()?.h||""}"></label>
   <p class="err" id="merr"></p><button class="btn btn-c" style="width:100%" id="mgo">Έλεγχος</button><div id="mres" style="margin-top:16px"></div>`, b=>{
    $("#mgo",b).onclick=()=>{ const m={b:+$("#mb",b).value,h:+$("#mh",b).value||90}; if(!(m.b>=70&&m.b<=180)) return $("#merr",b).textContent="Γράψε το στήθος σε εκατοστά, π.χ. 104."; $("#merr",b).textContent=""; store.set("me",m); const ok=fits(p,m);
      $("#mres",b).innerHTML=`<p class="dh" style="font-size:28px">${ok?"Σου κάνει <em>άνετα</em>":"Μάλλον <em>θα στενέψει</em>"}</p><p style="color:var(--mute)">${ok?`Περισσεύουν περίπου ${room(p,m)} εκ., άρα θα πέφτει χαλαρά όπως στο βίντεο.`:"Δες παρακάτω κάτι παρόμοιο που σου κάνει σίγουρα."}</p>${ok?"":P.filter(x=>x.c===p.c&&fits(x,m)).slice(0,2).map(x=>`<a class="ci" href="product.html?id=${x.id}"><img src="${img(x.im[0])}" alt=""><div><h5>${x.n}</h5><small>${eur(x.p)}</small></div></a>`).join("")}`; fixLinks(); mark(); };
   }),
 shopFilter:p=>{ const m=store.get("ffon",false)&&ME(); return !m||fits(p,m); },
 onShop(){ const t=$("#fitT"); const r=()=>{ const m=ME(), on=store.get("ffon",false); t.checked=on; $("#fitTxt").innerHTML=m?`Μόνο ό,τι μου κάνει <small style="color:var(--mute)">(στήθος ${m.b} · περιφέρεια ${m.h})</small>`:`Μόνο ό,τι μου κάνει <small style="color:var(--mute)">(βάλε μετρήσεις)</small>`; };
   r(); t.onchange=()=>{ if(!ME()){ t.checked=false; return location.href=(CLEAN?"demo.html?clean":"demo.html")+"#fit"; } store.set("ffon",t.checked); CFG.rerender(); r(); }; },
 onProduct(p){
   $$("#szs button").forEach(b=>b.addEventListener("click",()=>{ const n=p.cimg&&p.cimg[b.dataset.s]; if(n){ const g=$("#gal img"); g.style.opacity=.2; setTimeout(()=>{ g.src=img(n); g.style.opacity=1; },180); } }));
   const m=ME(); $("#fitnote").innerHTML=`<span>${[p.b?`Καλύπτει στήθος έως <b>${p.b} εκ.</b>`:"",p.h?`περιφέρεια έως <b>${p.h} εκ.</b>`:""].filter(Boolean).join(" · ")}</span>${m&&(p.b||p.h)?`<br><span class="fitb ${fits(p,m)?"":"n"}">${fits(p,m)?`✓ Με τις μετρήσεις σου σου κάνει (+${room(p,m)} εκ.)`:"Με τις μετρήσεις σου μάλλον θα στενέψει"}</span>`:""}`;
   $("#szlbl").textContent=p.sz==="One"?"":"Χρώμα"; if(p.sz==="One"&&(p.b||p.h)){ $("#szbox").hidden=false; $("#szs").innerHTML=""; }
 }
};
function mark(){ /* placeholder for notes in drawers */ }
function rule(el, min, max, val, cb){
  el.innerHTML=`<input type="range" min="${min}" max="${max}" value="${val}" aria-label="${el.dataset.l}">`+Array.from({length:(max-min)/10+1},(_,i)=>`<span class="n" style="left:${i*10/(max-min)*100}%">${min+i*10}</span>`).join("")+`<i class="k"></i>`;
  const i=$("input",el), k=$(".k",el); const set=()=>{ k.style.left=((i.value-min)/(max-min)*100)+"%"; cb(+i.value); }; i.oninput=set; set();
}
function home(){
  /* fit finder */
  const m=ME()||{b:104,h:108};
  const draw=()=>{ const L=P.filter(p=>(p.b||p.h)&&fits(p,m)); $("#vb").textContent=m.b; $("#vh").textContent=m.h;
    $("#ffsum").innerHTML=`Με στήθος <b>${m.b}</b> και περιφέρεια <b>${m.h}</b> σου κάνουν <b>${L.length}</b> από τα ${P.filter(p=>p.b||p.h).length} κομμάτια της εβδομάδας.`;
    $("#ffres").innerHTML=L.slice(0,6).map(p=>card(p).replace('<span class="pr">',`<span class="fitb">✓ +${room(p,m)} εκ. άνεση</span><span class="pr">`)).join(""); bindCards($("#ffres")); reveal(); fixLinks(); };
  rule($("#rb"),80,160,m.b,v=>{ m.b=v; draw(); }); rule($("#rh"),80,150,m.h,v=>{ m.h=v; draw(); });
  $("#ffsave").onclick=()=>{ store.set("me",{...m}); store.set("ffon",true); toast("Κρατήσαμε τις μετρήσεις σου. Το κατάστημα θα σου δείχνει μόνο ό,τι σου κάνει."); setTimeout(()=>location.href=CLEAN?"shop.html?clean":"shop.html",900); };
  /* new in */
  $("#newin").innerHTML=P.slice(0,8).map(card).join(""); bindCards($("#newin"));
  /* coat */
  const C=byId("palto"); let cur="Μαύρο";
  $("#cst").innerHTML=Object.entries(C.cimg).map(([k,v],i)=>`<img src="${img(v)}" alt="Παλτό ${k}" class="${i?"":"on"}" data-k="${k}">`).join("");
  const hex={"Μαύρο":"#1d1a1b","Μπεζ":"#d9c7ad","Μπορντό":"#5e1626","Γκρι":"#8d8c8a"};
  $("#sws").innerHTML=Object.keys(C.cimg).map((k,i)=>`<button style="background:${hex[k]}" data-k="${k}" class="${i?"":"on"}" aria-label="${k}"></button>`).join("");
  $$("#sws button").forEach(b=>b.onclick=()=>{ cur=b.dataset.k; $$("#sws button").forEach(x=>x.classList.toggle("on",x===b)); $$("#cst img").forEach(x=>x.classList.toggle("on",x.dataset.k===cur)); $("#swn").textContent=cur; });
  $("#coatAdd").onclick=()=>{ if(out(C,cur)) return toast("Το "+cur.toLowerCase()+" τελείωσε. Θα σου στείλουμε μήνυμα μόλις έρθει."); add("palto",cur); };
  /* xmas cutoff */
  const cut=new Date(new Date().getFullYear(),11,18,23,59); const tick=()=>{ let s=Math.max(0,(cut-Date.now())/1000); const d=Math.floor(s/86400), h=Math.floor(s%86400/3600), mi=Math.floor(s%3600/60); $("#dl").innerHTML=[[d,"μέρες"],[h,"ώρες"],[mi,"λεπτά"]].map(([v,l])=>`<div><b>${String(v).padStart(2,"0")}</b><small>${l}</small></div>`).join(""); }; tick(); setInterval(tick,30000);
  $("#pgo").onclick=()=>{ const v=$("#pcode").value.trim(); location.href=(CLEAN?"track.html?clean&c=":"track.html?c=")+encodeURIComponent(v||"MK-48213"); };
}
function live(){
  /* next live: επόμενη Πέμπτη 21:00 */
  const nx=()=>{ const d=new Date(); d.setHours(21,0,0,0); let add=(4-d.getDay()+7)%7; if(add===0&&Date.now()>d) add=7; d.setDate(d.getDate()+add); return d; };
  const T=nx(); $("#ldate").textContent=T.toLocaleDateString("el-GR",{weekday:"long",day:"numeric",month:"long"})+" · 21:00";
  const tick=()=>{ let s=Math.max(0,(T-Date.now())/1000); $("#cd").innerHTML=[[Math.floor(s/86400),"μέρες"],[Math.floor(s%86400/3600),"ώρες"],[Math.floor(s%3600/60),"λεπτά"],[Math.floor(s%60),"δευτ."]].map(([v,l])=>`<div><b>${String(v).padStart(2,"0")}</b><small>${l}</small></div>`).join(""); }; tick(); setInterval(tick,1000);
  $("#remind").onclick=()=>{ const ics=["BEGIN:VCALENDAR","VERSION:2.0","BEGIN:VEVENT","DTSTART:"+T.toISOString().replace(/[-:]/g,"").slice(0,15)+"Z","DURATION:PT1H","SUMMARY:Live · Mario Konstantini Boutique","DESCRIPTION:instagram.com/mario_konstantini","END:VEVENT","END:VCALENDAR"].join("\r\n"); const a=document.createElement("a"); a.href=URL.createObjectURL(new Blob([ics],{type:"text/calendar"})); a.download="live-mario-konstantini.ics"; a.click(); toast("Μπήκε στο ημερολόγιό σου"); };
  /* vote */
  const base=[14,9,31,22], lab=["13:00","18:30","21:00","22:30"], my=store.get("vote",null);
  const show=v=>{ const t=base.map((x,i)=>x+(v===i?1:0)), s=t.reduce((a,b)=>a+b,0); $$("#vote button").forEach((b,i)=>{ b.classList.toggle("me",v===i); $("i",b).style.width=Math.round(t[i]/s*100)+"%"; $("small",b).textContent=Math.round(t[i]/s*100)+"% · "+t[i]+" ψήφοι"; }); };
  $("#vote").innerHTML=lab.map(l=>`<button><i></i><b>${l}</b><small>ψήφισε</small></button>`).join("");
  $$("#vote button").forEach((b,i)=>b.onclick=()=>{ store.set("vote",i); show(i); toast("Ευχαριστούμε! Η ψήφος σου μετράει για το επόμενο live."); });
  if(my!==null) show(my);
  /* code reservation */
  const codes={}; P.forEach((p,i)=>codes[String(i+1)]=p);
  $("#codeList").innerHTML=P.slice(0,6).map((p,i)=>`<span style="white-space:nowrap">#${i+1} ${p.n.split(" ").slice(0,3).join(" ")}</span>`).join(" · ");
  const R=()=>{ const r=store.get("res",[]); $("#myres").innerHTML=r.length?`<p class="lbl">Οι κρατήσεις σου</p>`+r.map(x=>{ const p=byId(x.id); const left=Math.max(0,Math.round((x.t+864e5-Date.now())/36e5)); return `<div class="found"><img src="${img(p.im[0])}" alt=""><div><b style="font:400 19px var(--serif)">${p.n}</b><p style="color:var(--mute);font-size:13.5px">${eur(p.p)} · κρατημένο για ακόμα ${left} ώρες</p><button class="btn btn-s" data-buy="${p.id}" style="margin-top:8px">Ολοκλήρωση αγοράς</button></div></div>`; }).join(""):""; $$("[data-buy]").forEach(b=>b.onclick=()=>{ const p=byId(b.dataset.buy); add(p.id,p.sz.split(" ")[0]); }); };
  $("#cgo").onclick=()=>{ const v=$("#code").value.replace(/\D/g,""); const p=codes[v]; if(!p) return $("#cerr").textContent="Δεν βρήκαμε αυτόν τον κωδικό. Γράψε τον αριθμό που είπαμε στο live, π.χ. 3."; $("#cerr").textContent=""; const r=store.get("res",[]); if(!r.some(x=>x.id===p.id)) r.unshift({id:p.id,t:Date.now()}); store.set("res",r); R(); toast("Το κρατήσαμε για σένα για 24 ώρες"); };
  $("#code").addEventListener("keydown",e=>{ if(e.key==="Enter") $("#cgo").click(); });
  R();
}
const PAGES={home, live};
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
