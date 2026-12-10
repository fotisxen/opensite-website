/* chilai · OpenSite demo */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const PAGE = document.body.dataset.page || "home";
const H = document.documentElement;
/* ?clean ακολουθεί σε όλες τις σελίδες του demo */
try{ if(H.classList.contains("clean")) sessionStorage.setItem("ch-clean","1"); }catch(e){}
const CLEAN = (()=>{ try{ return sessionStorage.getItem("ch-clean")==="1"; }catch(e){ return false; } })();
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
  $("#notesToggle").onclick = () => { const on = H.classList.toggle("notes"); try{ localStorage.setItem("ch-notes", on?"on":"off"); }catch(e){} };
  fixLinks(); reveal();
}
function openDr(title, html, bind){ $("#drT").textContent = title; $("#drBody").innerHTML = html; $("#drawer").classList.add("on"); $("#scrim").classList.add("on"); bind && bind($("#drBody")); }
function closeDr(){ $("#drawer").classList.remove("on"); $("#scrim").classList.remove("on"); }
const store = { get(k,d){ try{ return JSON.parse(localStorage.getItem("ch-"+k)) ?? d; }catch(e){ return d; } }, set(k,v){ try{ localStorage.setItem("ch-"+k, JSON.stringify(v)); }catch(e){} } };
const phoneOk = v => v.replace(/\D/g,"").length >= 10;
const IG = "https://www.instagram.com/chilai_wine_restaurant_bar/", TEL = "+302313054550", TELV = "2313 054 550", ADDR = "Αγίου Μηνά 4, Θεσσαλονίκη 546 25";
const NAV = [["demo.html#now","Τώρα σερβίρουμε","now"],["demo.html#wine","Τι κρασί πάει;","wine"],["revellion.html","Ρεβεγιόν 31/12","rev"],["demo.html#visit","Βρείτε μας","v"]];
document.body.insertAdjacentHTML("afterbegin", `
<header class="hdr"><div class="wrap">
  <button class="burger" id="burger" aria-label="Μενού"><span></span><span></span></button>
  <a class="logo" href="demo.html">CHILAI</a>
  <nav>${NAV.map(([h,t,k])=>`<a href="${h}" class="${k===PAGE?"on":""}">${t}</a>`).join("")}</nav>
  <div class="r"><a class="btn" style="height:42px;padding:0 18px" href="tel:${TEL}">Κράτηση · ${TELV}</a></div>
</div></header>
<div class="mmenu" id="mmenu" style="color:var(--ink)"><button class="x" id="mx" aria-label="Κλείσιμο">×</button><div class="wrap">
  <a class="l" href="demo.html">Αρχική</a>${NAV.map(([h,t])=>`<a class="l" href="${h}">${t}</a>`).join("")}
  <p style="margin-top:22px;color:var(--mute)">${ADDR}<br><a href="tel:${TEL}">${TELV}</a></p></div></div>`);
document.body.insertAdjacentHTML("beforeend", `
<footer class="foot"><div class="wrap"><div class="g">
  <div><a class="logo" href="demo.html">CHILAI</a><p style="color:var(--mute);margin-top:14px;max-width:330px">Elevated place in Thessaloniki. Brunch, wine, cocktails, dining, στα στενά πίσω από την πλατεία Εμπορίου.</p></div>
  <div><h4>Βρείτε μας</h4><ul><li>${ADDR}</li><li><a href="tel:${TEL}">${TELV}</a></li><li class="ph" data-note="Ωράριο από κατάλογο, να το επιβεβαιώσουμε">Καθημερινά από τις 09:00</li></ul></div>
  <div><h4>Social</h4><ul><li><a href="${IG}" target="_blank" rel="noopener">Instagram</a></li><li><a href="revellion.html">Ρεβεγιόν 31/12</a></li></ul></div>
</div><div class="b"><span>© ${new Date().getFullYear()} Chilai Wine Bar Restaurant</span><span>Demo από <a href="https://opensite.gr" target="_blank" rel="noopener">OpenSite</a></span></div></div></footer>
<div class="mbar"><a class="btn" href="tel:${TEL}">Κλήση</a><a class="btn btn-g" href="revellion.html">31/12</a></div>`);
chrome();
/* τώρα σερβίρουμε */
const NOW = [
  {k:"brunch",t:"Brunch",h:[9,13],img:"03",d:"Πρωινό που κρατάει ως το μεσημέρι. Καφές, χυμοί, κάτι αλμυρό και ένα spritz αν είναι Σάββατο.",l:[["Καφές & φρέσκοι χυμοί","από τις 9 το πρωί"],["Μπρουσκέτες & αυγά","μέχρι τη 1"],["Spritz & mimosa","για τα Σάββατα"]]},
  {k:"dining",t:"Dining",h:[13,19],img:"05",d:"Από τη 1 το μεσημέρι η κουζίνα ανοίγει για φαγητό: ζυμαρικά, κρέατα, πιάτα για μοίρασμα.",l:[["Το νέο μας menu","Chilai's new food menu"],["Πιάτα για τη μέση","ιδανικά με κρασί"],["Κρέατα & ζυμαρικά","κυρίως"]]},
  {k:"wine",t:"Wine",h:[19,23],img:"00",d:"Κρασί από ελληνικούς αμπελώνες σε ποτήρι ή μπουκάλι, μαζί με το βραδινό φαγητό.",l:[["Ελληνικές ποικιλίες","σε ποτήρι"],["Πιάτα για τη μέση","μέχρι αργά"],["Ρωτήστε τον sommelier","τι πάει με τι"]]},
  {k:"cocktails",t:"Cocktails",h:[23,27],img:"04",d:"Μετά τις 11 τα φώτα χαμηλώνουν, η μουσική ανεβαίνει και το bar παίρνει τη σκυτάλη.",l:[["Signature cocktails","από το bar"],["Live & DJ","κάποια βράδια"],["Ανοιχτά ως αργά","κάθε μέρα"]]}
];
const nb = $("#nowTl");
if(nb){ const hr = new Date().getHours()+(new Date().getHours()<4?24:0); const cur = (NOW.find(n=>hr>=n.h[0]&&hr<n.h[1])||NOW[0]).k;
  const show = k => { const n = NOW.find(x=>x.k===k); $$("button",nb).forEach(b=>b.classList.toggle("on",b.dataset.k===k)); $("#nowPane").innerHTML = `<img src="img/${n.img}.jpg" alt="${n.t} στο Chilai"><div class="d"><p class="k ph" data-note="Ώρες ενδεικτικές">${String(n.h[0]).padStart(2,"0")}:00 – ${String(n.h[1]%24).padStart(2,"0")}:00</p><h3>${n.t}</h3><p style="color:var(--mute)">${n.d}</p><ul>${n.l.map(([a,b])=>`<li>${a}<span>${b}</span></li>`).join("")}</ul></div>`; };
  nb.innerHTML = NOW.map(n=>`<button type="button" data-k="${n.k}">${n.t}${n.k===cur?`<small>τώρα<i class="live"></i></small>`:`<small>${String(n.h[0]).padStart(2,"0")}:00</small>`}</button>`).join("");
  $$("button",nb).forEach(b=>b.onclick=()=>show(b.dataset.k)); show(cur); }
/* τι κρασί πάει */
const PAIR = [
  {k:"brus",n:"Μπρουσκέτες & finger food",img:"03",w:"Ασύρτικο",r:"Σαντορίνη · λευκό",why:"Οξύτητα και αλμύρα που «καθαρίζουν» το στόμα ανάμεσα στις μπουκιές.",alt:"Ή ένα ελληνικό αφρώδες brut",c:"#e8d9a0"},
  {k:"meat",n:"Σουβλάκια & ψητά για τη μέση",img:"07",w:"Ξινόμαυρο",r:"Νάουσα · ερυθρό",why:"Τανίνες και φρέσκια οξύτητα που στέκονται δίπλα στο ψητό κρέας και τις σάλτσες.",alt:"Ή Λημνιό για πιο ελαφρύ",c:"#7a1f24"},
  {k:"pasta",n:"Ζυμαρικά με μανιτάρια",img:"05",w:"Μαλαγουζιά",r:"Μακεδονία · λευκό",why:"Αρωματική, με σώμα, δένει με τη γήινη γεύση των μανιταριών.",alt:"Ή ροζέ Ξινόμαυρου",c:"#e3cf8d"},
  {k:"cheek",n:"Μοσχαρίσιο μάγουλο & κόκκινη σάλτσα",img:"00",w:"Αγιωργίτικο",r:"Νεμέα · ερυθρό",why:"Μαλακό, φρουτώδες, με αρκετό σώμα για αργομαγειρεμένο κρέας.",alt:"Ή Μαυροδάφνη ξηρή",c:"#5c1420"},
  {k:"dess",n:"Γλυκό με κόκκινα φρούτα",img:"08",w:"Μοσχάτο Σάμου",r:"Σάμος · γλυκό",why:"Γλυκό κρασί που δεν «χάνεται» δίπλα στο γλυκό, με νότες βερίκοκου.",alt:"Ή Vinsanto Σαντορίνης",c:"#d89b3a"}
];
const db = $("#dishes");
if(db){ const glass = c => `<svg width="70" height="110" viewBox="0 0 70 110" aria-hidden="true"><path d="M12 6h46c2 22-4 40-23 44C16 46 10 28 12 6z" fill="none" stroke="#c9a56b" stroke-width="1.5"/><path d="M14 24h42c-1 14-7 23-21 25C21 47 15 38 14 24z" fill="${c}" opacity=".9"/><line x1="35" y1="50" x2="35" y2="96" stroke="#c9a56b" stroke-width="1.5"/><line x1="18" y1="100" x2="52" y2="100" stroke="#c9a56b" stroke-width="1.5"/></svg>`;
  const show = k => { const p = PAIR.find(x=>x.k===k); $$(".dish",db).forEach(b=>b.classList.toggle("on",b.dataset.k===k));
    $("#glass").innerHTML = `${glass(p.c)}<p class="k" style="margin-bottom:6px">Για ${p.n.toLowerCase()}</p><p class="w">${p.w}</p><p class="r2">${p.r}</p><p>${p.why}</p><p class="alt">${p.alt}</p><p class="small ph" data-note="Τα κρασιά μπαίνουν από τη δική σας κάβα" style="margin-top:14px">Ρωτήστε μας για τις ετικέτες που έχουμε αυτή την εβδομάδα.</p>`; };
  db.innerHTML = PAIR.map(p=>`<button type="button" class="dish" data-k="${p.k}"><img src="img/${p.img}.jpg" alt="" loading="lazy"><span>${p.n}</span></button>`).join("");
  $$(".dish",db).forEach(b=>b.onclick=()=>show(b.dataset.k)); show("meat"); }
/* ρεβεγιόν: επιλογή κυρίως ανά καλεσμένο */
const gb = $("#guests");
if(gb){ let n = 2, ch = ["cheek","pork"];
  const draw = () => { ch = Array.from({length:n},(_,i)=>ch[i]||"cheek");
    gb.innerHTML = ch.map((c,i)=>`<div class="guest"><span>Άτομο ${i+1}</span><button type="button" data-i="${i}" data-c="cheek" class="${c==="cheek"?"on":""}">Μοσχαρίσιο μάγουλο</button><button type="button" data-i="${i}" data-c="pork" class="${c==="pork"?"on":""}">Μαύρος χοίρος</button></div>`).join("");
    const a = ch.filter(c=>c==="cheek").length; $("#tally").innerHTML = `<span><b>${a}</b> μάγουλο</span><span><b>${n-a}</b> μαύρος χοίρος</span>`; $("#gn").textContent = n; };
  gb.addEventListener("click", e => { const b = e.target.closest("[data-i]"); if(!b) return; ch[+b.dataset.i] = b.dataset.c; draw(); });
  $("#minus").onclick = () => { if(n>1){ n--; draw(); } }; $("#plus").onclick = () => { if(n<12){ n++; draw(); } };
  $("#rgo").onclick = () => { if(!$("#rn").value.trim()||!phoneOk($("#rm").value)){ $("#re").textContent = "Όνομα και κινητό."; return; }
    const a = ch.filter(c=>c==="cheek").length;
    $("#rform").innerHTML = `<div class="done"><h3>Τα λέμε στις 31/12</h3><p>Τραπέζι για ${n} στις 22:00. Η κουζίνα ξέρει ήδη: ${a} μάγουλο, ${n-a} μαύρος χοίρος.</p><p class="small" style="margin-top:10px">Θα λάβετε SMS επιβεβαίωσης. (demo)</p></div>`; };
  draw(); }
})();
