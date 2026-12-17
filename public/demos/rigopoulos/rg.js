/* Rigopoulos fine jewellery · OpenSite demo */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const PAGE = document.body.dataset.page || "home";
const H = document.documentElement;
try{ if(H.classList.contains("clean")) sessionStorage.setItem("rg-clean","1"); }catch(e){}
const CLEAN = (()=>{ try{ return sessionStorage.getItem("rg-clean")==="1"; }catch(e){ return false; } })();
if(CLEAN){ H.classList.add("clean"); H.classList.remove("notes"); }
function fixLinks(){ if(!CLEAN) return; $$("a[href$='.html'],a[href*='.html#']").forEach(a=>{ const h=a.getAttribute("href"); if(/^https?:/.test(h)||h.includes("clean")) return; const [p,hash]=h.split("#"); a.setAttribute("href", p+"?clean"+(hash?"#"+hash:"")); }); }
const io = new IntersectionObserver(e => e.forEach(x => { if(x.isIntersecting){ x.target.classList.add("in"); io.unobserve(x.target);} }), {threshold:.08});
const reveal = () => $$(".rv:not(.in)").forEach(e => io.observe(e));
const toast = t => { const el = $("#toast"); el.textContent = t; el.classList.add("on"); clearTimeout(el._t); el._t = setTimeout(()=>el.classList.remove("on"), 2600); };
const phoneOk = v => v.replace(/\D/g,"").length >= 10;
const SRC = (()=>{ try{ let s=sessionStorage.getItem("rg-src"); if(s) return s; const q=new URLSearchParams(location.search), us=(q.get("utm_source")||"").toLowerCase(), r=document.referrer;
  s = q.has("gclid")||q.has("gbraid")||q.has("wbraid") ? "Google Ads" : /instagram|facebook|ig|fb/.test(us)||/instagram|facebook/.test(r) ? "Instagram / Facebook" : /google\./.test(r) ? "Google (οργανικά)" : r&&!r.includes(location.host) ? "Άλλο site" : "Απευθείας";
  sessionStorage.setItem("rg-src",s); return s; }catch(e){ return "Απευθείας"; } })();
const LS = { get(k,d){ try{ return JSON.parse(localStorage.getItem(k)) ?? d; }catch(e){ return d; } }, set(k,v){ try{ localStorage.setItem(k,JSON.stringify(v)); }catch(e){} } };
document.addEventListener("click", e=>{ const a=e.target.closest('a[href^="tel:"],a[href^="viber:"]'); if(!a) return; const E=LS.get("rg-events",[]); E.unshift({site:"jewel",type:a.href.startsWith("tel")?"call":"viber",src:SRC,t:Date.now(),page:PAGE}); LS.set("rg-events",E.slice(0,400)); });
const IG = "https://www.instagram.com/rigopoulos_jewels/";
const TEL = "+302691061808", TELT = "26910 61808";
const MAPQ = "Βασιλέως Κωνσταντίνου 107, Αίγιο";
const NAV = [["monopetra.html","Μονόπετρα"],["demo.html#bapt","Βάπτιση"],["demo.html#atelier","Εργαστήριο"],["demo.html#golden","Golden Day"],["demo.html#visit","Κατάστημα"]];
document.body.insertAdjacentHTML("afterbegin", `
<div class="gd"><b>The Golden Day</b> · 24 Δεκεμβρίου · −30% σε όλα τα κοσμήματα του καταστήματος</div>
<header class="hdr"><div class="wrap">
  <button class="burger" id="burger" aria-label="Μενού"><span></span><span></span><span></span></button>
  <nav>${NAV.slice(0,3).map(([h,t])=>`<a href="${h}" class="${PAGE==="mono"&&h==="monopetra.html"?"on":""}">${t}</a>`).join("")}</nav>
  <a class="logo" href="demo.html"><b>RIGOPOULOS</b><small>fine jewellery</small></a>
  <div class="r"><a href="tel:${TEL}" style="font-size:13px;letter-spacing:.1em" class="tl">${TELT}</a><button class="btn btn-o" data-appt style="padding:12px 18px">Ραντεβού</button></div>
</div></header>
<div class="mmenu" id="mmenu"><button class="x" id="mx" aria-label="Κλείσιμο">×</button><a href="demo.html">Αρχική</a>${NAV.map(([h,t])=>`<a href="${h}">${t}</a>`).join("")}<p style="margin-top:26px;color:var(--mute)">Βασιλέως Κωνσταντίνου 107–109, Αίγιο<br><a href="tel:${TEL}">${TELT}</a></p></div>`);
document.body.insertAdjacentHTML("beforeend", `
<footer class="foot"><div class="wrap"><div class="g">
  <div><a class="logo" href="demo.html"><b>RIGOPOULOS</b><small>fine jewellery</small></a><p style="margin-top:16px;max-width:300px">Εργαστήριο κατασκευής κοσμημάτων στο Αίγιο. Μονόπετρα, βέρες, βαπτιστικά και κοσμήματα κατά παραγγελία.</p></div>
  <div><h4>Κατάστημα</h4><ul><li>Βασιλέως Κωνσταντίνου 107–109</li><li>Αίγιο, Αχαΐα</li><li><a href="https://maps.google.com/?q=${encodeURIComponent(MAPQ)}" target="_blank" rel="noopener">Οδηγίες →</a></li></ul></div>
  <div><h4>Συλλογές</h4><ul><li><a href="monopetra.html">Μονόπετρα</a></li><li><a href="monopetra.html#all">Δαχτυλίδια & βραχιόλια</a></li><li><a href="demo.html#bapt">Βαπτιστικά</a></li><li><a href="demo.html#atelier">Κατά παραγγελία</a></li></ul></div>
  <div><h4>Επικοινωνία</h4><ul><li><a href="tel:${TEL}">${TELT}</a></li><li><a href="${IG}" target="_blank" rel="noopener">Instagram</a></li><li><button data-appt style="color:var(--gold)">Κλείσε ραντεβού →</button></li></ul></div>
</div><div class="b"><span>© ${new Date().getFullYear()} Rigopoulos fine jewellery · Αίγιο</span><span><a href="crm.html">Διαχείριση (CRM)</a> · Demo από <a href="https://opensite.gr" target="_blank" rel="noopener">OpenSite</a></span></div></div></footer>
<div class="mbar"><a class="btn btn-o" href="tel:${TEL}">Κλήση</a><button class="btn btn-g" data-appt>Ραντεβού</button></div>
<div class="scrim" id="scrim"></div><aside class="drawer" id="drawer"><div class="dr-head"><h3 id="drT"></h3><button id="drX" aria-label="Κλείσιμο">×</button></div><div class="dr-body" id="drBody"></div></aside>
<div class="lb" id="lb"><button class="x" id="lbX" aria-label="Κλείσιμο">×</button><img id="lbImg" alt=""></div>
<div class="toast" id="toast" role="status"></div><button class="notes-toggle" id="notesToggle" type="button">Σημειώσεις demo</button>`);
const mm=$("#mmenu"); $("#burger").onclick=()=>mm.classList.add("on"); $("#mx").onclick=()=>mm.classList.remove("on"); $$("a",mm).forEach(a=>a.addEventListener("click",()=>mm.classList.remove("on")));
function openDr(t, html, bind){ $("#drT").textContent=t; $("#drBody").innerHTML=html; $("#drawer").classList.add("on"); $("#scrim").classList.add("on"); bind && bind($("#drBody")); fixLinks(); }
function closeDr(){ $("#drawer").classList.remove("on"); $("#scrim").classList.remove("on"); }
$("#drX").onclick=closeDr; $("#scrim").onclick=closeDr;
$("#lbX").onclick=()=>$("#lb").classList.remove("on"); $("#lb").onclick=e=>{ if(e.target.id==="lb") $("#lb").classList.remove("on"); };
document.addEventListener("click", e=>{ const z=e.target.closest(".zoom"); if(!z) return; $("#lbImg").src=z.src; $("#lb").classList.add("on"); });
addEventListener("keydown", e=>{ if(e.key==="Escape"){ closeDr(); $("#lb").classList.remove("on"); mm.classList.remove("on"); } });
$("#notesToggle").onclick=()=>H.classList.toggle("notes");

/* ραντεβού */
const REASONS = ["Μονόπετρο / πρόταση γάμου","Βέρες","Βάπτιση","Κόσμημα κατά παραγγελία","Επισκευή / αλλαγή μεγέθους","Άλλο"];
function appt(reason, extra){
  const days=[]; for(let i=1; days.length<8; i++){ const d=new Date(); d.setDate(d.getDate()+i); if(d.getDay()!==0) days.push(d); }
  let di=0, tm=null;
  const slots = d => d.getDay()===6 ? ["10:00","11:00","12:00","13:00"] : ["10:00","11:00","12:00","13:00","18:00","19:00","20:00"];
  const taken = new Set(["11:00","19:00"]);
  const draw = b => {
    $("#ad",b).innerHTML = days.map((d,i)=>`<button type="button" class="${i===di?"on":""}" data-d="${i}">${d.toLocaleDateString("el-GR",{weekday:"short"})}<small>${d.getDate()}/${d.getMonth()+1}</small></button>`).join("");
    $("#at",b).innerHTML = slots(days[di]).map(t=>`<button type="button" class="${t===tm?"on":""}" data-t="${t}" ${di===0&&taken.has(t)?"disabled":""}>${t}</button>`).join("");
    $$("[data-d]",b).forEach(x=>x.onclick=()=>{ di=+x.dataset.d; tm=null; draw(b); });
    $$("[data-t]",b).forEach(x=>x.onclick=()=>{ if(x.disabled) return; tm=x.dataset.t; draw(b); });
  };
  openDr("Ραντεβού στο κατάστημα", `
    ${extra?`<div class="note">${extra}</div>`:""}
    <label class="field"><span>Για</span><select id="ar">${REASONS.map(r=>`<option ${r===reason?"selected":""}>${r}</option>`).join("")}</select></label>
    <div class="opt"><div class="lbl" style="font:500 11px/1 Jost;letter-spacing:.2em;text-transform:uppercase;color:#7a7266;margin-bottom:8px">Ημέρα</div><div class="ch" id="ad"></div></div>
    <div class="opt"><div class="lbl" style="font:500 11px/1 Jost;letter-spacing:.2em;text-transform:uppercase;color:#7a7266;margin-bottom:8px">Ώρα</div><div class="ch" id="at"></div></div>
    <div class="two"><label class="field"><span>Ονοματεπώνυμο</span><input id="an" autocomplete="name"></label><label class="field"><span>Κινητό</span><input id="am" inputmode="tel" autocomplete="tel"></label></div>
    <label class="field"><span>Σημείωση</span><textarea id="ax" rows="2" placeholder="π.χ. προϋπολογισμός, μέγεθος δαχτύλου, ημερομηνία βάπτισης"></textarea></label>
    <p class="err" id="ae"></p><button class="btn btn-k" style="width:100%" id="ago" type="button">Κλείσιμο ραντεβού</button>
    <p style="font-size:13px;color:#7a7266;margin-top:12px">Το ραντεβού είναι χωρίς καμία δέσμευση. Σας αφιερώνουμε τον χρόνο που χρειάζεστε, χωρίς αναμονή.</p>`, b=>{
      draw(b);
      $("#ago",b).onclick=()=>{ const n=$("#an").value.trim(), m=$("#am").value;
        if(!tm){ $("#ae").textContent="Διαλέξτε ώρα."; return; }
        if(!n||!phoneOk(m)){ $("#ae").textContent="Συμπληρώστε όνομα και κινητό."; return; }
        const d=days[di]; const L=LS.get("rg-leads",[]); L.unshift({id:"L"+Date.now(),ref:"ΡΒ-"+(1600+L.filter(x=>x.site==="jewel").length+1),site:"jewel",src:SRC,created:Date.now(),status:"new",notes:[],type:"appt",what:$("#ar").value,desc:[extra,$("#ax").value.trim()].filter(Boolean).join(" · "),name:n,phone:m,appt:new Date(d.getFullYear(),d.getMonth(),d.getDate(),+tm.slice(0,2),+tm.slice(3)).getTime(),value:0}); LS.set("rg-leads",L);
        b.innerHTML = `<div class="done"><p class="kick" style="color:#9a7633">Το ραντεβού κλείστηκε</p><h3>Σας περιμένουμε</h3><p>${d.toLocaleDateString("el-GR",{weekday:"long",day:"numeric",month:"long"})}, ${tm}<br>${$("#ar").value}</p><p style="color:#7a7266;font-size:13.5px;margin-top:12px">Θα λάβετε SMS επιβεβαίωσης στο ${m} και υπενθύμιση την προηγούμενη μέρα. (demo)</p></div>`; };
  });
}
document.addEventListener("click", e=>{ const b=e.target.closest("[data-appt]"); if(!b) return; e.preventDefault(); appt(b.dataset.appt||REASONS[0], b.dataset.extra||""); });

/* Golden Day countdown */
const cd = $("#cd");
if(cd){ const tick=()=>{ const now=new Date(); let t=new Date(now.getFullYear(),11,24,9,0,0); if(now>new Date(now.getFullYear(),11,24,21)) t=new Date(now.getFullYear()+1,11,24,9); const s=Math.max(0,(t-now)/1000);
  const v=[Math.floor(s/86400),Math.floor(s%86400/3600),Math.floor(s%3600/60),Math.floor(s%60)];
  cd.innerHTML = v.map((x,i)=>`<div><b>${String(x).padStart(2,"0")}</b><small>${["Ημέρες","Ώρες","Λεπτά","Δευτ."][i]}</small></div>`).join(""); }; tick(); setInterval(tick,1000); }

/* διαμόρφωση μονόπετρου (επιλογές από το post τους) */
const cfg = $("#cfg");
if(cfg){
  const METAL = [["18","18 καράτια"],["14","14 καράτια"],["9","9 καράτια"]];
  const STONE = {nat:["Φυσικό διαμάντι",["18"]],lab:["Εργαστηριακό διαμάντι",["18","14"]],zir:["Ζιργκόν",["14","9"]]};
  const COLOR = [["y","Κίτρινο χρυσό","#d9b45a"],["w","Λευκό χρυσό","#d8d8d4"],["r","Ροζ χρυσό","#d9a08a"]];
  const CUT = ["Round brilliant","Oval","Princess","Cushion","Μαρκίζα"];
  const st = {m:"18",s:"nat",c:"w",cut:"Round brilliant",ct:0.5,sz:52};
  const draw = () => {
    $("#cMetal").innerHTML = METAL.map(([k,t])=>`<button type="button" class="${k===st.m?"on":""}" data-m="${k}">${t}</button>`).join("");
    $("#cStone").innerHTML = Object.entries(STONE).map(([k,[t,ok]])=>`<button type="button" class="${k===st.s?"on":""}" data-s="${k}" ${ok.includes(st.m)?"":"disabled title='Δεν διατίθεται με αυτό το χρυσό'"}>${t}</button>`).join("");
    $("#cColor").innerHTML = COLOR.map(([k,t,h])=>`<button type="button" class="${k===st.c?"on":""}" data-c="${k}"><i style="display:inline-block;width:11px;height:11px;border-radius:50%;background:${h};margin-right:7px;vertical-align:-1px"></i>${t}</button>`).join("");
    $("#cCut").innerHTML = CUT.map(k=>`<button type="button" class="${k===st.cut?"on":""}" data-cut="${k}">${k}</button>`).join("");
    $("#ctV").textContent = st.ct.toFixed(2)+" ct"; $("#szV").textContent = "Νο "+st.sz;
    $("#ctR").disabled = st.s==="zir";
    $$("[data-m]").forEach(b=>b.onclick=()=>{ st.m=b.dataset.m; if(!STONE[st.s][1].includes(st.m)) st.s=Object.keys(STONE).find(k=>STONE[k][1].includes(st.m)); draw(); });
    $$("[data-s]").forEach(b=>b.onclick=()=>{ if(b.disabled) return; st.s=b.dataset.s; draw(); });
    $$("[data-c]").forEach(b=>b.onclick=()=>{ st.c=b.dataset.c; draw(); });
    $$("[data-cut]").forEach(b=>b.onclick=()=>{ st.cut=b.dataset.cut; draw(); });
    const txt = `${METAL.find(x=>x[0]===st.m)[1]}, ${COLOR.find(x=>x[0]===st.c)[1].toLowerCase()} · ${STONE[st.s][0].toLowerCase()} ${st.cut}${st.s==="zir"?"":" "+st.ct.toFixed(2)+" ct"} · μέγεθος ${st.sz}`;
    $("#sumBox").innerHTML = `<div class="row"><span>Χρυσός</span><b>${METAL.find(x=>x[0]===st.m)[1]}</b></div><div class="row"><span>Χρώμα</span><b>${COLOR.find(x=>x[0]===st.c)[1]}</b></div><div class="row"><span>Πέτρα</span><b>${STONE[st.s][0]}</b></div><div class="row"><span>Κοπή</span><b>${st.cut}</b></div>${st.s==="zir"?"":`<div class="row"><span>Καράτια πέτρας</span><b>${st.ct.toFixed(2)} ct</b></div>`}<div class="row"><span>Μέγεθος</span><b>${st.sz}</b></div>
      <p style="font-size:13.5px;color:#7a7266;margin-top:14px">${st.s==="zir"?"Οικονομική επιλογή με λάμψη.":st.s==="lab"?"Ίδια χημική σύσταση και λάμψη με το φυσικό, με πιστοποιητικό IGI, σε πιο προσιτή τιμή.":"Φυσικό διαμάντι με πιστοποιητικό GIA ή IGI."}</p>
      <button class="btn btn-k" style="width:100%;margin-top:16px" data-appt="Μονόπετρο / πρόταση γάμου" data-extra="Το μονόπετρο που διαμορφώσατε: ${txt}">Κλείσε ραντεβού με αυτό</button>
      <a class="btn btn-o" style="width:100%;margin-top:8px;color:#9a7633;border-color:#9a7633" href="viber://chat?number=%2B302691061808">Στείλε το στο Viber μας</a>`;
  };
  $("#ctR").oninput = e => { st.ct=+e.target.value; draw(); };
  $("#szR").oninput = e => { st.sz=+e.target.value; draw(); };
  draw();
}

/* κομμάτια */
const PCS = [
 {im:"vintage",n:"Μονόπετρο Oval 2.02 ct",c:"mono",sp:[["Χρυσός","18 καράτια"],["Διαμάντι","Εργαστηριακό"],["Κοπή","Oval brilliant"],["Χρώμα / Καθαρότητα","D / VVS2"]],cert:"IGI"},
 {im:"igi",n:"Μονόπετρο Oval 1.56 ct",c:"mono",sp:[["Κοπή","Oval brilliant"],["Χρώμα","D"],["Καθαρότητα","VVS2"],["Θήκη","Rigopoulos"]],cert:"IGI"},
 {im:"princess",n:"Διαμάντι Princess 2.08 ct",c:"mono",sp:[["Κοπή","Princess cut"],["Χρώμα","D"],["Για","Μονόπετρο κατά παραγγελία"]],cert:"IGI"},
 {im:"gia",n:"Μονόπετρο Round 0.51 ct",c:"mono",sp:[["Χρυσός","18 καράτια"],["Διαμάντι","Φυσικό"],["Χρώμα / Καθαρότητα","J / SI1"],["Κοπή","Excellent"]],cert:"GIA"},
 {im:"velvet",n:"Μονόπετρο Oval 0.53 ct",c:"mono",sp:[["Χρυσός","18 καράτια"],["Διαμάντι","Εργαστηριακό"],["Κοπή","Oval brilliant"]],cert:"IGI"},
 {im:"solitaire",n:"Μονόπετρο 1 ct",c:"mono",sp:[["Χρυσός","18 καράτια"],["Διαμάντι","Φυσικό, 1 καράτι"],["Πιστοποιητικά","Όλα τα απαραίτητα"]],cert:"CERT",ph:1},
 {im:"oval",n:"Μονόπετρο vintage",c:"mono",sp:[["Χρυσός","18 καράτια"],["Δέσιμο","Με πλαϊνές πέτρες"]],ph:1},
 {im:"box",n:"Μονόπετρο σε θήκη δώρου",c:"mono",sp:[["Χρυσός","18 / 14 καράτια"],["Πέτρα","Κατ’ επιλογή"]],ph:1},
 {im:"hand",n:"Δαχτυλίδια με διαμάντια μαρκίζα",c:"ring",sp:[["Χρυσός","Ροζ / κίτρινος"],["Πέτρες","Μαρκίζα & brilliant"]],ph:1},
 {im:"daisy",n:"Δαχτυλίδι μαργαρίτες",c:"ring",sp:[["Χρυσός","Κίτρινος"],["Σχέδιο","Μαργαρίτες"]],ph:1},
 {im:"bracelet",n:"Χρυσό βραχιόλι",c:"brace",sp:[["Χρυσός","Κίτρινος"],["Πλέξη","Βενετσιάνικη"]],ph:1},
 {im:"daisy2",n:"Σετ μαργαρίτες",c:"ring",sp:[["Χρυσός","Κίτρινος"],["Θήκη","Rigopoulos"]],ph:1}
];
const pb = $("#pcsBox");
if(pb){
  const lim = +pb.dataset.limit || PCS.length;
  const card = p => `<article class="pc rv"><img class="zoom" src="img/${p.im}.webp" alt="${p.n} · Rigopoulos" loading="lazy"><div class="b">${p.cert?`<span class="cert">${p.cert==="CERT"?"Πιστοποιημένο":"Πιστοποιητικό "+p.cert}</span>`:""}<h3${p.ph?` class="ph" data-note="Περιγραφή από τη φωτογραφία: να επιβεβαιωθούν τα στοιχεία"`:""}>${p.n}</h3><ul>${p.sp.map(([a,b])=>`<li><span>${a}</span><span>${b}</span></li>`).join("")}</ul><button type="button" data-appt="${p.c==="mono"?"Μονόπετρο / πρόταση γάμου":"Άλλο"}" data-extra="Ενδιαφέρομαι για: ${p.n}">Δείτε το από κοντά →</button></div></article>`;
  const drawP = c => { pb.innerHTML = PCS.filter(p=>c==="all"||p.c===c).slice(0,lim).map(card).join(""); reveal(); };
  $$("[data-f]").forEach(b=>b.onclick=()=>{ $$("[data-f]").forEach(x=>x.classList.toggle("on",x===b)); drawP(b.dataset.f); });
  drawP(location.hash==="#all"?"all":(pb.dataset.start||"all"));
}
fixLinks(); reveal();
})();
