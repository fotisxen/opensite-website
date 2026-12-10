/* momentum · OpenSite demo */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const PAGE = document.body.dataset.page || "home";
const H = document.documentElement;
/* ?clean ακολουθεί σε όλες τις σελίδες του demo */
try{ if(H.classList.contains("clean")) sessionStorage.setItem("mo-clean","1"); }catch(e){}
const CLEAN = (()=>{ try{ return sessionStorage.getItem("mo-clean")==="1"; }catch(e){ return false; } })();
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
  $("#notesToggle").onclick = () => { const on = H.classList.toggle("notes"); try{ localStorage.setItem("mo-notes", on?"on":"off"); }catch(e){} };
  fixLinks(); reveal();
}
function openDr(title, html, bind){ $("#drT").textContent = title; $("#drBody").innerHTML = html; $("#drawer").classList.add("on"); $("#scrim").classList.add("on"); bind && bind($("#drBody")); }
function closeDr(){ $("#drawer").classList.remove("on"); $("#scrim").classList.remove("on"); }
const store = { get(k,d){ try{ return JSON.parse(localStorage.getItem("mo-"+k)) ?? d; }catch(e){ return d; } }, set(k,v){ try{ localStorage.setItem("mo-"+k, JSON.stringify(v)); }catch(e){} } };
const phoneOk = v => v.replace(/\D/g,"").length >= 10;
const IG = "https://www.instagram.com/momentum.fitness.club/", TEL = "+302310508393", TELV = "2310 508 393", MAIL = "momentumfitclub@gmail.com", ADDR = "Λέοντος Σοφού 18, Θεσσαλονίκη";
const NAV = [["demo.html#disc","Προπονήσεις","disc"],["demo.html#adv","Adventures","adv"],["schedule.html","Πρόγραμμα","sch"],["demo.html#trial","Δοκιμαστική","trial"]];
document.body.insertAdjacentHTML("afterbegin", `
<header class="hdr"><div class="wrap">
  <button class="burger" id="burger" aria-label="Μενού"><span></span><span></span></button>
  <a class="logo" href="demo.html">Momentum<small>fitness club</small></a>
  <nav>${NAV.map(([h,t,k])=>`<a href="${h}" class="${k===PAGE?"on":""}">${t}</a>`).join("")}</nav>
  <div class="r"><a class="btn" style="height:42px;padding:0 16px" href="demo.html#trial">Κλείσε δοκιμαστική</a></div>
</div></header>
<div class="mmenu" id="mmenu"><button class="x" id="mx" aria-label="Κλείσιμο">×</button><div class="wrap">
  <a class="l" href="demo.html">Αρχική</a>${NAV.map(([h,t])=>`<a class="l" href="${h}">${t}</a>`).join("")}
  <p style="margin-top:22px;color:var(--mute)">${ADDR}<br><a href="tel:${TEL}">${TELV}</a></p></div></div>`);
document.body.insertAdjacentHTML("beforeend", `
<footer class="foot"><div class="wrap"><div class="g">
  <div><a class="logo" href="demo.html">Momentum<small>fitness club</small></a><p style="margin-top:14px;max-width:340px;color:var(--mute)">We don't just train bodies. We build better movement, for life.</p></div>
  <div><h4>Το club</h4><ul><li>${ADDR}</li><li><a href="tel:${TEL}">${TELV}</a></li><li><a href="mailto:${MAIL}">${MAIL}</a></li></ul></div>
  <div><h4>Ωράριο</h4><ul class="ph" data-note="Από κατάλογο, να το επιβεβαιώσουμε"><li>Δευτέρα – Παρασκευή 09:00 – 22:00</li><li>Σάββατο 09:00 – 12:30</li><li><a href="${IG}" target="_blank" rel="noopener">Instagram</a></li></ul></div>
</div><div class="b"><span>© ${new Date().getFullYear()} Momentum Fitness Club</span><span>Demo από <a href="https://opensite.gr" target="_blank" rel="noopener">OpenSite</a></span></div></div></footer>
<div class="mbar"><a class="btn btn-o" href="tel:${TEL}">Κλήση</a><a class="btn" href="demo.html#trial">Δοκιμαστική</a></div>`);
chrome();
/* quiz → πρόταση + κράτηση δοκιμαστικής */
const Q = $("#quiz");
if(Q){ const st = {g:null,l:null,t:null};
  const REC = {
    strength:{n:"Personal Training",d:"Ένας προπονητής, ένα πρόγραμμα φτιαγμένο για εσένα, μετρήσεις κάθε μήνα."},
    move:{n:"Mobility WOD",d:"Κινητικότητα, σταθερότητα, αναπνοή. Για πλάτες που πονάνε και γόνατα που διαμαρτύρονται."},
    group:{n:"Group Training",d:"Μικρά γκρουπ λειτουργικής προπόνησης. Η ενέργεια της ομάδας σε σπρώχνει πιο μακριά."},
    pain:{n:"Physical Therapy",d:"Αξιολόγηση από φυσικοθεραπευτή και σταδιακή επιστροφή στην προπόνηση."},
    calm:{n:"Pilates & Yoga Board",d:"Έλεγχος, ισορροπία, core. Ήσυχα αλλά καθόλου εύκολα."}
  };
  const draw = () => { $$("[data-q]",Q).forEach(b=>b.classList.toggle("on",st[b.dataset.q]===b.dataset.v));
    let k = st.g || "group"; if(st.l==="0" && k==="strength") k="strength"; if(st.l==="0" && k==="group") k="move";
    const r = REC[k]; $("#qres").textContent = r.n; $("#qd").textContent = r.d + (st.l==="0" ? " Ξεκινάμε από τα βασικά, χωρίς άγχος." : "");
    $("#qt").textContent = st.t ? ({am:"Πρωινά",md:"Μεσημέρια",pm:"Απογεύματα"})[st.t] : "Όποτε σε βολεύει"; };
  Q.addEventListener("click", e => { const b = e.target.closest("[data-q]"); if(!b) return; st[b.dataset.q] = b.dataset.v; draw(); });
  $("#qgo").onclick = () => openDr("Δοκιμαστική προπόνηση", `<p class="small" style="margin-bottom:14px">${$("#qres").textContent} · ${$("#qt").textContent}. Η πρώτη προπόνηση είναι γνωριμία: συζήτηση, αξιολόγηση κίνησης και μια σύντομη προπόνηση.</p>
    <label class="field"><span>Όνομα</span><input id="tn" autocomplete="name"></label><label class="field"><span>Κινητό</span><input id="tm" inputmode="tel"></label>
    <label class="field"><span>Κάποιος τραυματισμός ή κάτι που πρέπει να ξέρουμε;</span><textarea id="tx"></textarea></label><p class="err" id="te"></p><button class="btn" style="width:100%" id="tgo">Κλείσε τη θέση</button>`,
    () => { $("#tgo").onclick = () => { if(!$("#tn").value.trim()||!phoneOk($("#tm").value)){ $("#te").textContent="Όνομα και κινητό."; return; }
      $("#drBody").innerHTML = `<div class="done"><h3>Τα λέμε σύντομα</h3><p>Θα σε πάρουμε τηλέφωνο σήμερα για να κλείσουμε ώρα. Φέρε νερό, πετσέτα και άνετα ρούχα.</p></div>`; }; });
  draw(); }
/* adventure */
const ab = $("#advGo");
if(ab){ ab.onclick = () => openDr("Outdoor Day · Νάουσα", `<p class="small" style="margin-bottom:14px">Πεζοπορία και προπόνηση στη φύση, Άγιος Νικόλαος Νάουσας.</p><label class="field"><span>Όνομα</span><input id="an"></label><label class="field"><span>Κινητό</span><input id="am" inputmode="tel"></label><label class="field"><span>Μεταφορά</span><select><option>Με το πούλμαν του club</option><option>Με δικό μου αυτοκίνητο</option></select></label><p class="err" id="ae"></p><button class="btn" style="width:100%" id="ago">Δήλωσε συμμετοχή</button>`,
  () => { $("#ago").onclick = () => { if(!$("#an").value.trim()||!phoneOk($("#am").value)){ $("#ae").textContent="Όνομα και κινητό."; return; } $("#drBody").innerHTML = `<div class="done"><h3>Είσαι μέσα</h3><p>Θα λάβεις τις λεπτομέρειες (ώρα αναχώρησης, τι να φέρεις) με SMS.</p></div>`; toast("Κρατήθηκε θέση"); }; }); }
/* εβδομαδιαίο πρόγραμμα */
const W = $("#week");
if(W){ const D = ["Δευτέρα","Τρίτη","Τετάρτη","Πέμπτη","Παρασκευή","Σάββατο"];
  const C = {fn:["Functional","group"],mob:["Mobility WOD","mob"],pil:["Pilates","pil"],yb:["Yoga Board","pil"],hiit:["Conditioning","group"]};
  const S = [[["09:00","fn"],["10:30","pil"],["18:00","fn"],["19:00","mob"],["20:00","hiit"]],[["09:00","mob"],["11:00","pil"],["18:00","yb"],["19:00","fn"],["20:30","fn"]],[["09:00","fn"],["10:30","pil"],["18:00","fn"],["19:00","mob"],["20:00","hiit"]],[["09:00","mob"],["11:00","yb"],["18:00","pil"],["19:00","fn"],["20:30","fn"]],[["09:00","fn"],["18:00","hiit"],["19:00","mob"],["20:00","fn"]],[["09:30","fn"],["10:45","mob"]]];
  let mine = store.get("mine",[]), f = "all";
  const cap = (d,i) => 10 - ((d*7+i*3)%9) - (mine.includes(d+"-"+i)?1:0);
  const mon = new Date(); mon.setDate(mon.getDate() - ((mon.getDay()+6)%7));
  const draw = () => { const td = (new Date().getDay()+6)%7;
    W.innerHTML = D.map((dn,d)=>{ const dt = new Date(mon); dt.setDate(mon.getDate()+d);
      return `<div class="day"><div class="dh ${d===td?"today":""}">${dn.slice(0,3)}<small>${dt.getDate()}/${dt.getMonth()+1}</small></div>${S[d].map(([t,k],i)=>{ const id=d+"-"+i, c=cap(d,i), m=mine.includes(id);
        return `<button type="button" class="cls ${m?"mine":""} ${c<=0&&!m?"full":""} ${f!=="all"&&C[k][1]!==f?"dim":""}" data-id="${id}"><b>${C[k][0]}</b><span>${t} · 50'</span><span class="sp">${m?"Είσαι μέσα ✓":c<=0?"Πλήρες · λίστα αναμονής":c+" θέσεις"}</span></button>`; }).join("")}</div>`; }).join("");
    $("#mineL").innerHTML = mine.length ? `<b>Οι κρατήσεις σου (${mine.length})</b><p class="small" style="margin-top:6px">${mine.map(id=>{ const [d,i]=id.split("-").map(Number); return D[d]+" "+S[d][i][0]+" · "+C[S[d][i][1]][0]; }).join("<br>")}</p>` : `<span class="small">Πάτα σε ένα μάθημα για να κλείσεις θέση. Ακύρωση με ένα πάτημα, έως 3 ώρες πριν.</span>`; };
  W.addEventListener("click", e => { const b = e.target.closest(".cls"); if(!b) return; const id = b.dataset.id;
    if(mine.includes(id)){ mine = mine.filter(x=>x!==id); toast("Η θέση ακυρώθηκε"); }
    else if(b.classList.contains("full")){ toast("Μπήκες στη λίστα αναμονής"); return; }
    else { mine.push(id); toast("Κράτηση έγινε"); }
    store.set("mine",mine); draw(); });
  $$("[data-f]").forEach(b=>b.onclick=()=>{ f=b.dataset.f; $$("[data-f]").forEach(x=>x.classList.toggle("on",x===b)); draw(); });
  draw(); }
})();
