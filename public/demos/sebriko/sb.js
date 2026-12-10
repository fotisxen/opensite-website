/* sebriko · OpenSite demo */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const PAGE = document.body.dataset.page || "home";
const H = document.documentElement;
/* ?clean ακολουθεί σε όλες τις σελίδες του demo */
try{ if(H.classList.contains("clean")) sessionStorage.setItem("sb-clean","1"); }catch(e){}
const CLEAN = (()=>{ try{ return sessionStorage.getItem("sb-clean")==="1"; }catch(e){ return false; } })();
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
  $("#notesToggle").onclick = () => { const on = H.classList.toggle("notes"); try{ localStorage.setItem("sb-notes", on?"on":"off"); }catch(e){} };
  fixLinks(); reveal();
}
function openDr(title, html, bind){ $("#drT").textContent = title; $("#drBody").innerHTML = html; $("#drawer").classList.add("on"); $("#scrim").classList.add("on"); bind && bind($("#drBody")); }
function closeDr(){ $("#drawer").classList.remove("on"); $("#scrim").classList.remove("on"); }
const store = { get(k,d){ try{ return JSON.parse(localStorage.getItem("sb-"+k)) ?? d; }catch(e){ return d; } }, set(k,v){ try{ localStorage.setItem("sb-"+k, JSON.stringify(v)); }catch(e){} } };
const phoneOk = v => v.replace(/\D/g,"").length >= 10;
const IG = "https://www.instagram.com/sebriko_restaurant/", ADDR = "Φράγκων 2, Λαδάδικα";
const NAV = [["demo.html#fav","Τα αγαπημένα","fav"],["menu.html","Τραπέζι για παρέα","menu"],["demo.html#visit","Πού είμαστε","v"]];
document.body.insertAdjacentHTML("afterbegin", `
<header class="hdr"><div class="wrap">
  <button class="burger" id="burger" aria-label="Μενού"><span></span><span></span></button>
  <a class="logo" href="demo.html">Sebriko</a>
  <nav>${NAV.map(([h,t,k])=>`<a href="${h}" class="${k===PAGE?"on":""}">${t}</a>`).join("")}</nav>
  <div class="r"><a class="btn" style="height:42px" href="menu.html">Κλείστε τραπέζι</a></div>
</div></header>
<div class="mmenu" id="mmenu"><button class="x" id="mx" aria-label="Κλείσιμο">×</button><div class="wrap">
  <a class="l" href="demo.html">Αρχική</a>${NAV.map(([h,t])=>`<a class="l" href="${h}">${t}</a>`).join("")}
  <p style="margin-top:22px;color:var(--mute)">${ADDR}, Θεσσαλονίκη</p></div></div>`);
document.body.insertAdjacentHTML("beforeend", `
<footer class="foot"><div class="wrap"><div class="g">
  <div><a class="logo" href="demo.html">Sebriko</a><p style="margin-top:12px;max-width:330px;color:var(--mute)">Greek cuisine, wines, beers. Μεζέδες για μοίρασμα, στα στενά του Φραγκομαχαλά.</p></div>
  <div><h4>Πού είμαστε</h4><ul><li class="ph" data-note="Διεύθυνση από κατάλογο, να την επιβεβαιώσουμε">${ADDR}, Θεσσαλονίκη</li><li class="ph" data-note="Τηλέφωνο: μπαίνει από εσάς">Τηλ. κρατήσεων</li><li class="ph" data-note="Ωράριο: μπαίνει από εσάς">Ωράριο</li></ul></div>
  <div><h4>Social</h4><ul><li><a href="${IG}" target="_blank" rel="noopener">Instagram @sebriko_restaurant</a></li></ul></div>
</div><div class="b"><span>© ${new Date().getFullYear()} Sebriko</span><span>Demo από <a href="https://opensite.gr" target="_blank" rel="noopener">OpenSite</a></span></div></div></footer>
<div class="mbar"><a class="btn btn-o" href="demo.html#visit">Χάρτης</a><a class="btn" href="menu.html">Κράτηση</a></div>`);
chrome();
/* τραπέζι για παρέα */
const B = $("#builder");
if(B){
  const M = [
    {c:"Κρύα & σαλάτες",per:3,l:[["salb","Σαλάτα με μοτσαρέλα, ντοματίνια & πέστο","σε φρυγανισμένο ψωμάκι","03"],["salh","Σαλάτα με χαλούμι σχάρας","ρόκα, παξιμάδι, σταφίδες","07"],["mel","Καπνιστή μελιτζανοσαλάτα","με ταχίνι",null],["tar","Ταραμοσαλάτα","λευκή",null]]},
    {c:"Θάλασσα",per:2,l:[["okt","Χταπόδι σχάρας","με ταραμά","01"],["sar","Σαρδέλες σε αμπελόφυλλο","στα κάρβουνα",null],["xif","Ξιφίας σχάρας","ψητά λαχανικά, σάλτσα λεμονιού","11"],["psa","Ψάρι με κρούστα μυρωδικών","τραγανά πράσα","05"]]},
    {c:"Από τη φωτιά",per:2,l:[["souv","Σουβλάκι σε γιαούρτι","ψητή κολοκύθα, λάδι μυρωδικών","02"],["kot","Χοιρινό με πουρέ","αργοψημένο","00"],["mos","Μοσχάρι με πέστο","πουρέ σελινόριζας","06"]]},
    {c:"Γλυκό",per:4,l:[["str","Φράουλες με κρέμα","κουλί κόκκινων φρούτων, δυόσμος","10"]]}
  ];
  const ALL = M.flatMap(c=>c.l.map(([k,n,d,img])=>({k,n,d,img,c:c.c})));
  let ppl = 4, q = {};
  const auto = () => { q = {}; M.forEach(c => { const need = Math.max(1, Math.round(ppl/c.per)); c.l.slice(0, Math.min(need, c.l.length)).forEach((it,i)=>{ q[it[0]] = 1 + (need > c.l.length && i < need - c.l.length ? 1 : 0); }); }); };
  const draw = () => {
    $("#pplN").textContent = ppl;
    $("#cats").innerHTML = M.map(c=>`<div class="cat"><h3>${c.c}<small>προτείνουμε ${Math.max(1,Math.round(ppl/c.per))}</small></h3><div class="items">${c.l.map(([k,n,d,img])=>`<div class="it ${q[k]?"on":""}">${img?`<img src="img/${img}.jpg" alt="" loading="lazy">`:`<span class="ni">${n[0]}</span>`}<div><b>${n}</b><span>${d}</span></div><div class="q"><button type="button" data-m="${k}" aria-label="Λιγότερο">−</button><i>${q[k]||0}</i><button type="button" data-p="${k}" aria-label="Περισσότερο">+</button></div></div>`).join("")}</div></div>`).join("");
    const tot = Object.values(q).reduce((a,b)=>a+b,0), need = ppl*1.15, pct = Math.min(100, tot/need*100);
    const pics = ALL.filter(x=>q[x.k]&&x.img).flatMap(x=>Array(q[x.k]).fill(x.img)).slice(0,10);
    const pos = [[8,10],[38,6],[68,12],[14,52],[44,48],[72,56],[26,30],[56,28],[4,70],[80,32]];
    $("#tbl").innerHTML = pics.map((p,i)=>`<img src="img/${p}.jpg" alt="" style="left:${pos[i][0]}%;top:${pos[i][1]}%">`).join("");
    $("#meter").style.width = pct+"%";
    $("#mtxt").textContent = tot===0 ? "Το τραπέζι είναι άδειο" : pct<70 ? "Λίγο για "+ppl+" άτομα, βάλτε κάτι ακόμα" : pct<100 ? "Σχεδόν, ένα πιάτο ακόμα" : pct<135 ? "Ιδανικό για "+ppl+" άτομα" : "Πολύ φαγητό, θα πάρετε και πακέτο";
    $("#tlist").innerHTML = ALL.filter(x=>q[x.k]).map(x=>`<div><span>${x.n}</span><span>× ${q[x.k]}</span></div>`).join("");
    $("#tcount").textContent = tot + (tot===1?" πιάτο":" πιάτα");
  };
  B.addEventListener("click", e => { const p = e.target.closest("[data-p]"), m = e.target.closest("[data-m]");
    if(p){ q[p.dataset.p] = (q[p.dataset.p]||0)+1; draw(); } if(m && q[m.dataset.m]){ q[m.dataset.m]--; if(!q[m.dataset.m]) delete q[m.dataset.m]; draw(); } });
  $("#pm").onclick = () => { if(ppl>2){ ppl--; auto(); draw(); } }; $("#pp").onclick = () => { if(ppl<16){ ppl++; auto(); draw(); } };
  $("#clr").onclick = () => { q = {}; draw(); };
  $("#send").onclick = () => { const tot = Object.values(q).reduce((a,b)=>a+b,0);
    const d0 = new Date(Date.now()+864e5).toISOString().slice(0,10);
    openDr("Κράτηση για " + ppl, `<p class="small" style="margin-bottom:14px">${tot ? "Η κουζίνα θα έχει έτοιμο το τραπέζι σας ("+tot+" πιάτα) όταν φτάσετε." : "Μπορείτε να παραγγείλετε και στο τραπέζι."}</p>
      <label class="field"><span>Ημέρα</span><input type="date" id="bd" value="${d0}" min="${d0}"></label><label class="field"><span>Ώρα</span><select id="bt"><option>13:30</option><option>14:30</option><option>19:30</option><option selected>20:30</option><option>21:30</option><option>22:30</option></select></label>
      <label class="field"><span>Όνομα</span><input id="bn" autocomplete="name"></label><label class="field"><span>Κινητό</span><input id="bm" inputmode="tel"></label><p class="err" id="be"></p><button class="btn" style="width:100%" id="bgo">Επιβεβαίωση</button>`,
      () => { $("#bgo").onclick = () => { if(!$("#bn").value.trim()||!phoneOk($("#bm").value)){ $("#be").textContent = "Όνομα και κινητό."; return; }
        $("#drBody").innerHTML = `<div class="done"><h3>Σας περιμένουμε</h3><p>${ppl} άτομα, ${new Date($("#bd").value+"T12:00").toLocaleDateString("el-GR",{weekday:"long",day:"numeric",month:"long"})} στις ${$("#bt").value}.</p><p class="small" style="margin-top:8px">Θα λάβετε SMS επιβεβαίωσης. (demo)</p></div>`; }; }); };
  auto(); draw();
}
})();
