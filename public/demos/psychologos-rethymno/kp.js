/* Κατερίνα Παπαχρήστου · OpenSite demo · κοινό header/footer/ραντεβού */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const page = document.body.dataset.page || "home";
const TEL = "+302831028331", TELV = "28310 28331", MOB = "+306978892143", MOBV = "6978 892 143";
const MAIL = "papachrk@gmail.com", ADDR = "Βαλέστρα 5 & Τιμολέοντος Βάσσου, 741 00 Ρέθυμνο";

const NAV = [["about.html","Η Κατερίνα","about"],["approach.html","Προσέγγιση","approach"],["group.html","Ομαδικό παιχνίδι","group"],["thoughts.html","Σκέψεις","thoughts"],["blog.html","Άρθρα","blog"],["contact.html","Επικοινωνία","contact"]];
document.body.insertAdjacentHTML("afterbegin", `
<header class="hdr" id="hdr"><div class="wrap">
  <a class="brand" href="demo.html"><span class="mk">Κ</span><span><b>Κατερίνα Παπαχρήστου</b><small>Ψυχολόγος · Σωματική Ψυχοθεραπεύτρια</small></span></a>
  <nav class="nav">${NAV.map(([h,t,k])=>`<a href="${h}" class="${k===page?"on":""}">${t}</a>`).join("")}</nav>
  <div class="hdr-cta">
    <a class="btn btn-line tel" href="tel:${MOB}" style="padding:11px 18px;font-size:14px">${MOBV}</a>
    <button class="btn btn-sage" data-cta style="padding:11px 20px;font-size:14px">Κλείστε ραντεβού</button>
    <button class="burger" id="burger" aria-label="Μενού"><span></span><span></span></button>
  </div>
</div></header>
<div class="mmenu" id="mmenu"><button class="x" id="mx" aria-label="Κλείσιμο">×</button><div class="wrap">
  <a class="l" href="demo.html">Αρχική</a>${NAV.map(([h,t])=>`<a class="l" href="${h}">${t}</a>`).join("")}
  <p class="small" style="margin-top:26px">${ADDR}<br><a href="tel:${MOB}">${MOBV}</a> · <a href="tel:${TEL}">${TELV}</a></p>
  <button class="btn btn-sage" data-cta style="margin-top:22px;width:100%">Κλείστε ραντεβού</button>
</div></div>`);

const crisis = `Αν βρίσκεστε σε κρίση ή σκέφτεστε να βλάψετε τον εαυτό σας, καλέστε αμέσως τη <b>Γραμμή Παρέμβασης για την Αυτοκτονία 1018</b> (24ώρη) ή το <b>112</b>.`;
document.body.insertAdjacentHTML("beforeend", `
<footer class="foot"><div class="wrap">
  <div class="foot-grid">
    <div><p class="h3" style="color:#fff">Ένας ασφαλής χώρος για να <em style="color:#e2a98d">ακουστείτε</em>.</p>
      <p class="small" style="color:#b9b0a5;margin-top:12px">Ψυχοθεραπεία και σωματική ψυχοθεραπεία για ενήλικες, στο Ρέθυμνο και στην Αθήνα. Με απόλυτη εχεμύθεια.</p>
      <div class="crisis">${crisis}</div></div>
    <div><h4>Σελίδες</h4><ul>${NAV.map(([h,t])=>`<li><a href="${h}">${t}</a></li>`).join("")}</ul></div>
    <div><h4>Γραφείο Ρεθύμνου</h4><ul><li>${ADDR}</li><li>Δευτέρα–Παρασκευή, 10:00–21:00</li><li><a href="tel:${MOB}">${MOBV}</a></li><li><a href="tel:${TEL}">${TELV}</a></li><li><a href="mailto:${MAIL}">${MAIL}</a></li></ul></div>
    <div><h4>Πρώτο βήμα</h4><ul><li>Ένα σύντομο τηλεφώνημα γνωριμίας, χωρίς δέσμευση.</li><li><button class="btn btn-sage" data-cta style="padding:12px 20px;font-size:14px;margin-top:6px">Κλείστε ραντεβού</button></li></ul></div>
  </div>
  <div class="foot-bottom"><span>© ${new Date().getFullYear()} Κατερίνα Παπαχρήστου · Ψυχολόγος</span><span>Demo από <a href="https://opensite.gr" target="_blank" rel="noopener">OpenSite</a></span></div>
</div></footer>
<div class="mcta"><a class="btn-line" href="tel:${MOB}" style="background:var(--card);box-shadow:0 8px 24px -12px rgba(0,0,0,.35)">Κλήση</a><button class="btn-sage" data-cta style="background:var(--sage);color:#fff;box-shadow:0 8px 24px -12px rgba(0,0,0,.35)">Ραντεβού</button></div>
<div class="scrim" id="scrim"></div>
<aside class="drawer" id="drawer" aria-label="Κλείστε ραντεβού">
  <div class="dr-head"><div><p class="h3">Κλείστε ραντεβού</p><p class="small">Τρία απλά βήματα · απαντά η ίδια</p></div><button id="drX" aria-label="Κλείσιμο" style="font-size:30px;line-height:1;width:44px;height:44px">×</button></div>
  <div class="dr-body">
    <div class="field"><span>1 · Τι σας ενδιαφέρει</span>
      <div class="seg" id="bType">
        <button class="on" data-t="ind">Ατομική συνεδρία<small>50 λεπτά, στο γραφείο</small></button>
        <button data-t="body">Σωματική ψυχοθεραπεία<small>λόγος & σώμα</small></button>
        <button data-t="online">Online συνεδρία<small>από όπου βρίσκεστε</small></button>
        <button data-t="group">Ομαδικό παιχνίδι<small>Τετάρτη 20:00</small></button>
      </div></div>
    <div class="field"><span>2 · Ημέρα</span><div class="days" id="bDays"></div></div>
    <div class="field"><span>Ώρα</span><div class="slots" id="bSlots"></div></div>
    <label class="field"><span>3 · Ονοματεπώνυμο</span><input id="cName" autocomplete="name"></label>
    <label class="field"><span>Κινητό</span><input id="cTel" inputmode="tel" autocomplete="tel"></label>
    <label class="field"><span>Email (προαιρετικό)</span><input id="cMail" type="email" inputmode="email" autocomplete="email"></label>
    <label class="field"><span>Θέλετε να μου πείτε κάτι από πριν; (προαιρετικό)</span><textarea id="cNote" rows="3" placeholder="Μόνο όσα θέλετε. Τα υπόλοιπα τα λέμε από κοντά."></textarea></label>
    <p class="privacy"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg><span>Τα στοιχεία σας τα βλέπει μόνο η Κατερίνα. Δεν μοιράζονται με κανέναν και δεν χρησιμοποιούνται για διαφήμιση.</span></p>
  </div>
  <div class="dr-foot">
    <button class="btn btn-ink" id="cGo" style="width:100%">Αίτημα ραντεβού</button>
    <div class="okbox" id="cOk"></div>
  </div>
</aside>
<div id="lb" style="position:fixed;inset:0;z-index:95;background:rgba(20,18,16,.92);display:none;align-items:center;justify-content:center;padding:24px"><img id="lbI" alt="" style="max-height:88vh;border-radius:14px"></div>
<button class="notes-toggle" id="notesToggle" type="button">Σημειώσεις demo</button>`);

const hdr = $("#hdr");
const solid = () => hdr.classList.toggle("solid", scrollY > 30 || page !== "home");
addEventListener("scroll", solid, {passive:true}); solid();
$("#burger").onclick = () => $("#mmenu").classList.add("on");
$("#mx").onclick = () => $("#mmenu").classList.remove("on");

const io = new IntersectionObserver(e => e.forEach(x => { if(x.isIntersecting){ x.target.classList.add("in"); io.unobserve(x.target);} }), {threshold:.12});
$$(".rv").forEach(e => io.observe(e));

/* ---- ραντεβού ---- */
const DN = ["Κυρ","Δευ","Τρί","Τετ","Πέμ","Παρ","Σάβ"], MN = ["Ιαν","Φεβ","Μαρ","Απρ","Μαΐ","Ιουν","Ιουλ","Αυγ","Σεπ","Οκτ","Νοε","Δεκ"];
let bType = "ind", bDay = null, bSlot = null;
function days(){
  const out = []; const d = new Date(); d.setHours(12,0,0,0);
  while(out.length < 12){ d.setDate(d.getDate()+1); const w = d.getDay(); if(w===0||w===6) continue; if(bType==="group" && w!==3) continue; out.push(new Date(d)); }
  return out;
}
function renderDays(){
  const ds = days(); if(!bDay || !ds.some(x=>x.toDateString()===bDay.toDateString())) bDay = ds[0];
  $("#bDays").innerHTML = ds.map((x,i)=>`<button data-i="${i}" class="${x.toDateString()===bDay.toDateString()?"on":""}">${DN[x.getDay()]}<b>${x.getDate()}</b>${MN[x.getMonth()]}</button>`).join("");
  $$("#bDays button").forEach(b => b.onclick = () => { bDay = ds[+b.dataset.i]; bSlot = null; renderDays(); });
  renderSlots();
}
function renderSlots(){
  const hrs = bType==="group" ? ["20:00"] : ["10:00","11:00","12:00","13:00","17:00","18:00","19:00","20:00"];
  const seed = bDay.getDate()*7 + bDay.getMonth();
  $("#bSlots").innerHTML = hrs.map((h,i)=>{ const busy = bType!=="group" && ((seed+i*3)%5===0); return `<button ${busy?"disabled":""} class="${h===bSlot?"on":""}">${h}</button>`; }).join("");
  $$("#bSlots button:not(:disabled)").forEach(b => b.onclick = () => { bSlot = b.textContent; renderSlots(); });
}
$$("#bType button").forEach(b => b.onclick = () => { $$("#bType button").forEach(x=>x.classList.remove("on")); b.classList.add("on"); bType = b.dataset.t; bSlot = null; renderDays(); });
renderDays();

const openDr = (t) => { if(t){ const b = $(`#bType [data-t="${t}"]`); if(b) b.click(); }
  $("#drawer").classList.add("on"); $("#scrim").classList.add("on"); $("#mmenu").classList.remove("on"); };
const closeDr = () => { $("#drawer").classList.remove("on"); $("#scrim").classList.remove("on"); };
window.KPopen = openDr;
window.KPbind = root => $$("[data-cta]", root || document).forEach(b => b.onclick = () => openDr(b.dataset.type));
window.KPbind();
$("#drX").onclick = closeDr; $("#scrim").onclick = closeDr;
addEventListener("keydown", e => { if(e.key==="Escape"){ closeDr(); $("#lb").style.display="none"; } });
$("#cGo").onclick = () => { const o = $("#cOk");
  if(!bSlot){ o.textContent = "Διαλέξτε μια ώρα που σας βολεύει."; o.classList.add("on"); return; }
  if(!$("#cName").value.trim() || $("#cTel").value.replace(/\D/g,"").length < 10){ o.textContent = "Συμπληρώστε όνομα και κινητό (10 ψηφία)."; o.classList.add("on"); return; }
  const lbl = $("#bType .on").childNodes[0].textContent.trim();
  if(window.KPDB){ const nm = $("#cName").value.trim().split(/\s+/), lbl2 = lbl;
    KPDB.addClient({ first: nm[0], last: nm.slice(1).join(" "), email: $("#cMail").value.trim(), tel: $("#cTel").value.trim(),
      note: `Αίτημα: ${lbl2}, ${DN[bDay.getDay()]} ${bDay.getDate()} ${MN[bDay.getMonth()]} ${bSlot}` + ($("#cNote").value.trim() ? ` · «${$("#cNote").value.trim()}»` : ""), src: "Ραντεβού" }); }
  o.innerHTML = `✓ <b>Το αίτημα στάλθηκε.</b><br>${lbl}, ${DN[bDay.getDay()]} ${bDay.getDate()} ${MN[bDay.getMonth()]} στις ${bSlot}. Η Κατερίνα θα σας καλέσει για να το επιβεβαιώσει.<br><span class="small">(demo: δεν στέλνεται τίποτα)</span>`;
  o.classList.add("on"); };

/* lightbox */
window.KPlightbox = sel => $$(sel).forEach(im => { im.style.cursor = "zoom-in"; im.onclick = () => { $("#lbI").src = im.src; $("#lb").style.display = "flex"; }; });
$("#lb").onclick = () => $("#lb").style.display = "none";

$("#notesToggle").onclick = () => { const on = document.documentElement.classList.toggle("notes");
  try{ localStorage.setItem("kp-notes", on?"on":"off"); }catch(e){} };
})();
