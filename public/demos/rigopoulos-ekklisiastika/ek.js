/* Rigopoulos · Εκκλησιαστικά · OpenSite demo */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const H = document.documentElement, PAGE = document.body.dataset.page || "home";
const TEL = "+302691061808", TELT = "26910 61808", VIBER = "viber://chat?number=%2B302691061808";
const IG = "https://www.instagram.com/rigopoulos_jewels/";
const ADDR = "Βασιλέως Κωνσταντίνου 107–109, Αίγιο";
const store = { get(k, d){ try{ return JSON.parse(localStorage.getItem(k)) ?? d; }catch(e){ return d; } }, set(k, v){ try{ localStorage.setItem(k, JSON.stringify(v)); }catch(e){} } };
const eur = n => n.toLocaleString("el-GR") + " €";
const phoneOk = v => v.replace(/\D/g,"").length >= 10;
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

/* demo notes */
try{ const q = new URLSearchParams(location.search); if(q.has("clean")) sessionStorage.setItem("ek-clean","1"); if(sessionStorage.getItem("ek-clean")==="1"){ H.classList.remove("notes"); H.classList.add("clean"); } }catch(e){}

/* πηγή επισκέπτη: Google Ads / Google / Instagram / απευθείας (για το CRM) */
const SRC = (() => {
  try{
    let s = sessionStorage.getItem("ek-src"); if(s) return s;
    const q = new URLSearchParams(location.search), us = (q.get("utm_source")||"").toLowerCase(), um = (q.get("utm_medium")||"").toLowerCase(), r = document.referrer;
    s = q.has("gclid") || q.has("gbraid") || q.has("wbraid") || (us==="google" && /cpc|ppc|paid/.test(um)) ? "Google Ads"
      : /instagram|facebook|ig|fb/.test(us) || /instagram|facebook/.test(r) ? "Instagram / Facebook"
      : /google\./.test(r) ? "Google (οργανικά)" : r && !r.includes(location.host) ? "Άλλο site" : "Απευθείας";
    sessionStorage.setItem("ek-src", s); return s;
  }catch(e){ return "Απευθείας"; }
})();
const track = type => { const E = store.get("rg-events", []); E.unshift({ site:"ekkl", type, src:SRC, t:Date.now(), page:PAGE }); store.set("rg-events", E.slice(0, 400)); };
const saveLead = o => { const L = store.get("rg-leads", []); const ref = "ΕΚ-" + (2500 + L.filter(x=>x.site==="ekkl").length + 1); L.unshift({ id:"L"+Date.now(), ref, site:"ekkl", src:SRC, created:Date.now(), status:"new", notes:[], ...o }); store.set("rg-leads", L); return ref; };

/* σχέδια */
const CROSS = `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M10.6 2h2.8v5.2H19v2.8h-5.6V22h-2.8V10H5V7.2h5.6z"/></svg>`;
const LOGO = `<svg viewBox="0 0 30 38" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M2 37V14C2 6.8 7.8 1 15 1s13 5.8 13 13v23z"/><path d="M15 9v20M9.5 15h11M11.5 25.5l7-3" stroke-width="1.6"/></svg>`;
const BAG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M6 3h12v18l-6-4-6 4z"/></svg>`;

/* κατάλογος (ενδεικτικός) */
const CATS = {
  naos: [["skevi","Θεία Ευχαριστία"],["kandilia","Κανδήλια ναού"],["fos","Μανουάλια & κηροπήγια"],["thymiata","Θυμιατά"],["stavroi","Σταυροί ευλογίας"],["epend","Επενδύσεις & τέμπλο"]],
  spiti: [["kandilia-s","Κανδήλια σπιτιού"],["eikones","Επάργυρες εικόνες"],["eikonostasia","Εικονοστάσια"],["thymiata-s","Θυμιατά σπιτιού"],["stavroi-s","Σταυροί"],["dora","Δώρα"]]
};
const MAT = { s:"Ασήμι 925", e:"Επάργυρο", g:"Επίχρυσο", b:"Ορείχαλκος" };
const P = [
 {id:"n1",g:"naos",c:"skevi",im:"e10",n:"Σετ Θείας Ευχαριστίας",p:980,m:"seg",d:"Δισκοπότηρο, δισκάριο, αστερίσκος, λόγχη και λαβίδα, σε θήκη.",sp:[["Ύψος δισκοποτήρου","24 cm"],["Χρόνος κατασκευής","4–6 εβδομάδες"]]},
 {id:"n2",g:"naos",c:"skevi",im:"e09",pos:"62% 70%",n:"Δισκοπότηρο με σμάλτο",p:1450,m:"sg",d:"Χαρακτό σε ασήμι με σμάλτο και μικρές εικόνες στη βάση.",sp:[["Ύψος","28 cm"],["Σμάλτο","Βυζαντινό μπλε / κόκκινο"]]},
 {id:"n3",g:"naos",c:"kandilia",im:"e02",n:"Κανδήλι ναού «Βυζαντινό»",p:380,m:"seg",d:"Κρεμαστό, σφυρήλατο, με κόκκινο ή πράσινο ποτήρι.",sp:[["Ύψος","38 cm"],["Αλυσίδα","100 cm"]]},
 {id:"n4",g:"naos",c:"kandilia",im:"e04",n:"Κανδήλι ναού ασημένιο",p:420,m:"se",d:"Διάτρητο, με σφαιρίδια στις αλυσίδες, για προσκυνητάρι.",sp:[["Ύψος","34 cm"],["Ποτήρι","Γυάλινο, ανταλλακτικό"]]},
 {id:"n5",g:"naos",c:"kandilia",im:"e25",pos:"40% 40%",n:"Κανδήλι τέμπλου κρεμαστό",p:0,m:"seg",d:"Κατασκευάζεται στις διαστάσεις του ναού σας, μετά από αυτοψία.",sp:[["Διαστάσεις","Κατά παραγγελία"]]},
 {id:"n6",g:"naos",c:"fos",im:"e15",n:"Μανουάλι ναού",p:690,m:"eb",d:"Ορειχάλκινο με επαργύρωση ή επιχρύσωση, με θέσεις για 30 κεριά.",sp:[["Ύψος","110 cm"],["Θέσεις","30 κεριά"]]},
 {id:"n7",g:"naos",c:"fos",im:"e16",n:"Πολυκάντηλο προσκυνηταριού",p:540,m:"eg",d:"Για μπροστά από την εικόνα του προσκυνηταριού.",sp:[["Πλάτος","60 cm"]]},
 {id:"n8",g:"naos",c:"thymiata",im:"e17",pos:"52% 40%",n:"Θυμιατό λειτουργικό",p:260,m:"seg",d:"Με 12 κουδουνάκια, για την καθημερινή λειτουργία.",sp:[["Κουδουνάκια","12"],["Αλυσίδα","Διπλή"]]},
 {id:"n9",g:"naos",c:"stavroi",im:"e13",pos:"45% 55%",n:"Σταυρός ευλογίας",p:340,m:"sg",d:"Σκαλιστός, με πέτρες, για τον ιερέα. Χάραξη αφιέρωσης στην πίσω πλευρά.",sp:[["Μήκος","22 cm"]]},
 {id:"n10",g:"naos",c:"epend",im:"e06",n:"Επένδυση Ευαγγελίου",p:1200,m:"sg",d:"Σφυρήλατη επένδυση με παραστάσεις, στις διαστάσεις του βιβλίου σας.",sp:[["Παραστάσεις","Ανάσταση / Ευαγγελιστές"]]},
 {id:"n11",g:"naos",c:"epend",im:"e28",n:"Επένδυση εικόνας τέμπλου",p:0,m:"sg",d:"Ασημένια ή επάργυρη επένδυση για δεσποτικές εικόνες.",sp:[["Διαστάσεις","Μετά από αυτοψία"]]},
 {id:"n12",g:"naos",c:"stavroi",im:"e01",pos:"50% 30%",n:"Εξαπτέρυγα (ζεύγος)",p:1100,m:"eg",d:"Σφυρήλατα, με ξύλινο κοντάρι, για λιτανείες.",sp:[["Ύψος","180 cm"]]},
 {id:"s1",g:"spiti",c:"kandilia-s",im:"e03",n:"Κανδήλι σπιτιού",p:45,m:"eb",d:"Κρεμαστό, με κόκκινο ποτήρι.",sp:[["Ύψος","14 cm"]]},
 {id:"s2",g:"spiti",c:"eikonostasia",im:"e22",n:"Εικονοστάσι τοίχου",p:120,m:"b",d:"Ξύλινο με επάργυρη διακόσμηση και θέση για κανδήλι.",sp:[["Πλάτος","40 cm"]]},
 {id:"s3",g:"spiti",c:"eikones",im:"e19",pos:"50% 35%",n:"Επάργυρη εικόνα Παναγίας",p:85,m:"eg",d:"Σε ξύλο, με θήκη δώρου.",sp:[["Διαστάσεις","20 × 26 cm"]]},
 {id:"s4",g:"spiti",c:"eikones",im:"e18",pos:"45% 40%",n:"Επάργυρη εικόνα Χριστού",p:85,m:"eg",d:"Σε ξύλο, με θήκη δώρου.",sp:[["Διαστάσεις","20 × 26 cm"]]},
 {id:"s5",g:"spiti",c:"eikones",im:"e23",pos:"50% 45%",n:"Εικόνα με ασημένια επένδυση",p:240,m:"s",d:"Χειροποίητη επένδυση 925 σε αγιογραφία.",sp:[["Διαστάσεις","25 × 33 cm"]]},
 {id:"s6",g:"spiti",c:"thymiata-s",im:"e04",pos:"50% 75%",n:"Θυμιατό σπιτιού",p:38,m:"eb",d:"Μικρό, κρεμαστό ή με λαβή.",sp:[["Ύψος","12 cm"]]},
 {id:"s7",g:"spiti",c:"stavroi-s",im:"e31",n:"Ασημένιοι σταυροί",p:35,m:"sg",d:"Σε διάφορα μεγέθη, με αλυσίδα.",sp:[["Μήκος","2–5 cm"]]},
 {id:"s8",g:"spiti",c:"dora",im:"e26",n:"Δώρο χειροτονίας",p:150,m:"sg",d:"Επιστήθιος σταυρός ή εικόνα, με χαραγμένη αφιέρωση.",sp:[["Συσκευασία","Θήκη με βελούδο"]]},
 {id:"s9",g:"spiti",c:"dora",im:"e29",pos:"50% 40%",n:"Εικόνα δώρου γάμου",p:120,m:"eg",d:"Ζεύγος εικόνων για το στεφάνωμα ή δώρο στο ζευγάρι.",sp:[["Διαστάσεις","15 × 20 cm"]]},
 {id:"s10",g:"spiti",c:"kandilia-s",im:"e02",pos:"50% 55%",n:"Κανδήλι σπιτιού ασημένιο",p:160,m:"s",d:"Σφυρήλατο, 925, με χαραγμένα ονόματα.",sp:[["Ύψος","18 cm"]]}
];
const byId = id => P.find(p => p.id === id);
const priceTxt = p => p.p ? `από <b>${eur(p.p)}</b>` : `<b>Τιμή μετά από μελέτη</b>`;

/* header / footer */
const NAV = [["naos.html","Για τον ναό"],["spiti.html","Για το σπίτι & δώρα"],["epargyrosi.html","Επαργύρωση & επισκευή"],["demo.html#ergastirio","Εργαστήριο"],["demo.html#epikoinonia","Επικοινωνία"]];
const on = h => (PAGE==="naos"&&h==="naos.html")||(PAGE==="spiti"&&h==="spiti.html")||(PAGE==="epa"&&h==="epargyrosi.html");
document.body.insertAdjacentHTML("afterbegin", `
<div class="bar"><div class="wrap"><span>Αποστολή σε όλη την Ελλάδα και την Κύπρο · <a href="epargyrosi.html#pascha">Επαργύρωση πριν το Πάσχα: κλείστε έγκαιρα</a></span><span><a href="tel:${TEL}" data-track="call">${TELT}</a> · Δευ–Σάβ</span></div></div>
<header class="hdr"><div class="wrap">
  <a class="logo" href="demo.html">${LOGO}<span><b>RIGOPOULOS</b><small>Εκκλησιαστικά · Αίγιο</small></span></a>
  <nav>${NAV.map(([h,t])=>`<a href="${h}" class="${on(h)?"on":""}">${t}</a>`).join("")}</nav>
  <div class="r"><a class="btn btn-p" href="prosfora.html">Ζητήστε προσφορά</a><button class="ql" id="qlBtn" aria-label="Λίστα προσφοράς">${BAG}<i id="qlN"></i></button><button class="burger" id="burger" aria-label="Μενού"><span></span><span></span><span></span></button></div>
</div></header>
<div class="mmenu" id="mmenu"><button class="x" id="mx" aria-label="Κλείσιμο">×</button><a href="demo.html">Αρχική</a>${NAV.map(([h,t])=>`<a href="${h}">${t}</a>`).join("")}<a href="prosfora.html" style="color:var(--por)">Ζητήστε προσφορά</a><p style="margin-top:24px;color:var(--mute)">${ADDR}<br><a href="tel:${TEL}" data-track="call">${TELT}</a></p></div>`);
document.body.insertAdjacentHTML("beforeend", `
<footer class="foot"><div class="wrap"><div class="g">
  <div><a class="logo" href="demo.html" style="color:var(--gold2)">${LOGO}<span><b>RIGOPOULOS</b><small>Εκκλησιαστικά · Αίγιο</small></span></a><p style="margin-top:18px;max-width:330px">Εργαστήριο εκκλησιαστικής αργυροχρυσοχοΐας. Ιερά σκεύη, κανδήλια, επενδύσεις εικόνων, επαργύρωση και επισκευή, για ναούς, μονές και σπίτια.</p></div>
  <div><h4>Για τον ναό</h4><ul>${CATS.naos.map(([k,t])=>`<li><a href="naos.html#${k}">${t}</a></li>`).join("")}</ul></div>
  <div><h4>Για το σπίτι</h4><ul>${CATS.spiti.map(([k,t])=>`<li><a href="spiti.html#${k}">${t}</a></li>`).join("")}</ul></div>
  <div><h4>Επικοινωνία</h4><ul><li>${ADDR}</li><li><a href="tel:${TEL}" data-track="call">${TELT}</a></li><li><a href="${VIBER}" data-track="viber">Viber</a></li><li><a href="${IG}" target="_blank" rel="noopener">Instagram</a></li><li><a href="prosfora.html" style="color:var(--gold2)">Αίτημα προσφοράς →</a></li></ul></div>
</div><div class="bt"><span>© ${new Date().getFullYear()} Rigopoulos · Εκκλησιαστικά είδη · Αίγιο</span><span><a href="../rigopoulos/crm.html">Διαχείριση (CRM)</a> · Demo από <a href="https://opensite.gr" target="_blank" rel="noopener">OpenSite</a></span></div></div></footer>
<div class="mbar"><a class="btn btn-o" href="tel:${TEL}" data-track="call">Κλήση</a><a class="btn btn-p" href="prosfora.html">Προσφορά</a></div>
<div class="scrim" id="scrim"></div><aside class="drawer" id="drawer" aria-hidden="true"><div class="dr-h"><h3 id="drT"></h3><button id="drX" aria-label="Κλείσιμο">×</button></div><div class="dr-b" id="drB"></div></aside>
<div class="toast" id="toast" role="status"></div><button class="ntog" id="ntog" type="button">Σημειώσεις demo</button>`);

const toast = t => { const el=$("#toast"); el.textContent=t; el.classList.add("on"); clearTimeout(el._t); el._t=setTimeout(()=>el.classList.remove("on"),2600); };
const mm = $("#mmenu"); $("#burger").onclick=()=>mm.classList.add("on"); $("#mx").onclick=()=>mm.classList.remove("on"); $$("a",mm).forEach(a=>a.addEventListener("click",()=>mm.classList.remove("on")));
const openDr = (t, html, bind) => { $("#drT").textContent=t; $("#drB").innerHTML=html; $("#drawer").classList.add("on"); $("#scrim").classList.add("on"); bind && bind($("#drB")); };
const closeDr = () => { $("#drawer").classList.remove("on"); $("#scrim").classList.remove("on"); };
$("#drX").onclick=closeDr; $("#scrim").onclick=closeDr;
addEventListener("keydown", e => { if(e.key==="Escape"){ closeDr(); mm.classList.remove("on"); } });
$("#ntog").onclick = () => H.classList.toggle("notes");
document.addEventListener("click", e => { const a = e.target.closest("[data-track]"); if(a) track(a.dataset.track); });

/* λίστα προσφοράς */
let LIST = store.get("ek-list", []);
const saveList = () => { store.set("ek-list", LIST); $("#qlN").textContent = LIST.length ? LIST.reduce((s,x)=>s+x.q,0) : ""; $$("[data-add]").forEach(b => { const inL = LIST.some(x=>x.id===b.dataset.add); b.classList.toggle("in", inL); b.textContent = inL ? "Στη λίστα ✓" : "Προσθήκη στη λίστα"; }); };
const addList = (id, q=1, mat="", note="") => { const x = LIST.find(i=>i.id===id); if(x){ x.q += q; if(mat) x.mat=mat; if(note) x.note=note; } else LIST.push({id,q,mat:mat||MAT[byId(id).m[0]],note}); saveList(); toast(`«${byId(id).n}» μπήκε στη λίστα προσφοράς`); };
function showList(){
  const draw = b => {
    b.innerHTML = LIST.length ? `<p class="note">Δεν είναι καλάθι αγοράς. Μαζέψτε ό,τι σας ενδιαφέρει και στείλτε ένα αίτημα· σας απαντάμε με τιμή και χρόνο παράδοσης, συνήθως την ίδια μέρα.</p>${LIST.map((x,i)=>{ const p=byId(x.id); return `<div class="li"><img src="img/${p.im}.jpg" alt=""><div><b>${p.n}</b><small>${x.mat} · ${x.q} τεμ.${x.note?` · «${esc(x.note)}»`:""}</small></div><div style="text-align:right"><div class="qty" style="transform:scale(.85);transform-origin:right"><button type="button" data-m="${i}">−</button><input value="${x.q}" readonly aria-label="Ποσότητα"><button type="button" data-p="${i}">+</button></div><br><button type="button" class="rm" data-r="${i}">Αφαίρεση</button></div></div>`; }).join("")}
      <a class="btn btn-p" style="width:100%;margin-top:24px" href="prosfora.html">Συνέχεια στο αίτημα</a><a class="btn btn-o" style="width:100%;margin-top:8px" href="${VIBER}" data-track="viber">Στείλτε τη λίστα στο Viber</a>`
      : `<div class="empty"><p style="font:400 24px/1.3 'EB Garamond',serif;color:var(--ink);margin-bottom:8px">Η λίστα είναι άδεια</p>Πατήστε «Προσθήκη στη λίστα» σε όποιο είδος σας ενδιαφέρει.</div><a class="btn btn-o" style="width:100%" href="naos.html">Για τον ναό</a><a class="btn btn-o" style="width:100%;margin-top:8px" href="spiti.html">Για το σπίτι & δώρα</a>`;
    $$("[data-m]",b).forEach(x=>x.onclick=()=>{ const it=LIST[+x.dataset.m]; if(it.q>1) it.q--; saveList(); draw(b); });
    $$("[data-p]",b).forEach(x=>x.onclick=()=>{ LIST[+x.dataset.p].q++; saveList(); draw(b); });
    $$("[data-r]",b).forEach(x=>x.onclick=()=>{ LIST.splice(+x.dataset.r,1); saveList(); draw(b); });
  };
  openDr("Λίστα προσφοράς", "", draw);
}
$("#qlBtn").onclick = showList;

/* καρτέλα είδους */
function showItem(id){
  const p = byId(id); let mat = MAT[p.m[0]], q = 1;
  openDr(p.n, `<div class="hero-im"><img src="img/${p.im}.jpg" alt="${p.n}" style="object-position:${p.pos||"50% 50%"}"></div>
    <p class="kick">${[...CATS.naos,...CATS.spiti].find(c=>c[0]===p.c)[1]}</p>
    <p style="font:400 22px/1.3 'EB Garamond',serif;margin:8px 0 6px" class="ph" data-note="Ενδεικτικές τιμές: θα μπουν οι πραγματικές του καταστήματος">${p.p?"από "+eur(p.p):"Τιμή μετά από μελέτη"}</p>
    <p style="color:var(--ink2)">${p.d}</p>
    <ul class="spec">${p.sp.map(([a,b])=>`<li><span>${a}</span><span>${b}</span></li>`).join("")}<li><span>Παράδοση</span><span>Σε όλη την Ελλάδα, ασφαλισμένη</span></li></ul>
    <label class="field"><span>Υλικό</span></label><div class="seg" id="iMat">${[...p.m].map(k=>`<button type="button" class="${MAT[k]===mat?"on":""}" data-mat="${MAT[k]}">${MAT[k]}</button>`).join("")}</div>
    <label class="field" style="margin-top:18px"><span>Χάραξη αφιέρωσης (προαιρετικά)</span><input id="iNote" maxlength="80" placeholder="π.χ. Αφιέρωμα της οικογένειας Παπαδόπουλου, 2027"></label>
    <div style="display:flex;gap:12px;align-items:center;margin:6px 0 22px"><span style="font-size:13px;color:var(--mute)">Ποσότητα</span><div class="qty"><button type="button" id="qm">−</button><input id="qv" value="1" readonly aria-label="Ποσότητα"><button type="button" id="qp">+</button></div></div>
    <button class="btn btn-p" style="width:100%" id="iAdd" type="button">Προσθήκη στη λίστα προσφοράς</button>
    <a class="btn btn-o" style="width:100%;margin-top:8px" href="${VIBER}" data-track="viber">Ρωτήστε μας στο Viber</a>
    <p style="font-size:13px;color:var(--mute);margin-top:14px">Η φωτογραφία είναι ενδεικτική. Κάθε κομμάτι φτιάχνεται ή προσαρμόζεται στο εργαστήριό μας.</p>`, b => {
      $$("[data-mat]",b).forEach(x=>x.onclick=()=>{ mat=x.dataset.mat; $$("[data-mat]",b).forEach(y=>y.classList.toggle("on",y===x)); });
      $("#qm",b).onclick=()=>{ q=Math.max(1,q-1); $("#qv",b).value=q; }; $("#qp",b).onclick=()=>{ q++; $("#qv",b).value=q; };
      $("#iAdd",b).onclick=()=>{ addList(p.id,q,mat,$("#iNote",b).value.trim()); showList(); };
    });
}

const card = p => `<article class="card rv"><div class="im" data-item="${p.id}"><img src="img/${p.im}.jpg" alt="${p.n}" loading="lazy" style="object-position:${p.pos||"50% 50%"}"><span class="badge">${[...p.m].map(k=>MAT[k]).join(" · ")}</span></div><div class="b"><small>${[...CATS.naos,...CATS.spiti].find(c=>c[0]===p.c)[1]}</small><h3 data-item="${p.id}">${p.n}</h3><p class="pr">${priceTxt(p)}</p><button type="button" class="add" data-add="${p.id}">Προσθήκη στη λίστα</button></div></article>`;
document.addEventListener("click", e => { const i = e.target.closest("[data-item]"); if(i){ showItem(i.dataset.item); return; } const a = e.target.closest("[data-add]"); if(a){ if(LIST.some(x=>x.id===a.dataset.add)) showList(); else addList(a.dataset.add); } });

/* reveal */
const io = new IntersectionObserver(es => es.forEach(x => { if(x.isIntersecting){ x.target.classList.add("in"); io.unobserve(x.target); } }), { threshold:.06 });
const reveal = () => $$(".rv:not(.in)").forEach(e => io.observe(e));

/* κατάλογος σελίδας */
const cat = $("#cat");
if(cat){
  const g = cat.dataset.g, cats = CATS[g];
  $("#chips").innerHTML = `<button type="button" class="on" data-c="">Όλα</button>` + cats.map(([k,t])=>`<button type="button" data-c="${k}">${t}</button>`).join("");
  const draw = c => { cat.innerHTML = P.filter(p=>p.g===g && (!c||p.c===c)).map(card).join(""); $$("#chips button").forEach(b=>b.classList.toggle("on", b.dataset.c===c)); saveList(); reveal(); };
  $$("#chips button").forEach(b => b.onclick = () => { draw(b.dataset.c); history.replaceState(null,"",b.dataset.c?"#"+b.dataset.c:location.pathname+location.search); });
  const h = location.hash.slice(1); draw(cats.some(c=>c[0]===h) ? h : "");
  addEventListener("hashchange", () => { const h = location.hash.slice(1); if(cats.some(c=>c[0]===h)){ draw(h); cat.scrollIntoView({behavior:"smooth"}); } });
}
const feat = $("#feat");
if(feat){ feat.innerHTML = feat.dataset.ids.split(",").map(id=>card(byId(id))).join(""); }

/* αντίστροφη μέτρηση: Ορθόδοξο Πάσχα 2/5/2027 */
const cd = $("#cd");
if(cd){ const T = new Date(2027,4,2,0,0,0); const tick = () => { const s = Math.max(0,(T-new Date())/1000); const v=[Math.floor(s/86400/7),Math.floor(s/86400%7),Math.floor(s%86400/3600)]; cd.innerHTML = v.map((x,i)=>`<div><b>${x}</b><small>${["Εβδομάδες","Ημέρες","Ώρες"][i]}</small></div>`).join(""); }; tick(); setInterval(tick, 60000); }

/* αφιέρωση: ζωντανή προεπισκόπηση */
const eng = $("#engIn");
if(eng){
  const pl = $("#plate"), pt = $("#plateT");
  const upd = () => { pt.textContent = eng.value.trim() || "Αφιέρωμα\nτης οικογένειας Ιωάννου\nεις μνήμην γονέων\nΑίγιο 2027"; };
  eng.oninput = upd; upd();
  $$("[data-pl]").forEach(b => b.onclick = () => { pl.classList.toggle("gold", b.dataset.pl==="g"); $$("[data-pl]").forEach(x=>x.classList.toggle("on",x===b)); });
  $("#engGo").onclick = () => { sessionStorage.setItem("ek-eng", pt.textContent); location.href = "prosfora.html?t=engr"; };
}

/* πριν / μετά */
$$(".ba").forEach(ba => {
  const set = x => { const r = ba.getBoundingClientRect(), p = Math.min(100, Math.max(0, (x - r.left) / r.width * 100)); $(".bf",ba).style.clipPath = `inset(0 ${100-p}% 0 0)`; $(".hd",ba).style.left = p + "%"; };
  let d = false; ba.addEventListener("pointerdown", e => { d = true; ba.setPointerCapture(e.pointerId); set(e.clientX); });
  ba.addEventListener("pointermove", e => d && set(e.clientX)); ba.addEventListener("pointerup", () => d = false);
});

/* εκτίμηση επαργύρωσης */
const est = $("#estK");
if(est){
  const R = { kandili:[45,"Κανδήλι"], thymiato:[60,"Θυμιατό"], disko:[140,"Σετ Θείας Ευχαριστίας"], manouali:[220,"Μανουάλι / κηροπήγιο"], epend:[180,"Επένδυση εικόνας / Ευαγγελίου"], exapt:[260,"Εξαπτέρυγα (ζεύγος)"] };
  const st = { k:"kandili", n:1, t:"e" };
  const draw = () => {
    $("#estK").innerHTML = Object.entries(R).map(([k,[_,t]])=>`<button type="button" class="${k===st.k?"on":""}" data-k="${k}">${t}</button>`).join("");
    $$("#estK [data-k]").forEach(b=>b.onclick=()=>{ st.k=b.dataset.k; draw(); });
    $$("#estT [data-t]").forEach(b=>b.classList.toggle("on", b.dataset.t===st.t));
    const base = R[st.k][0] * (st.t==="g"?1.8:st.t==="c"?.45:1), tot = Math.round(base*st.n/5)*5;
    $("#estN").textContent = st.n;
    $("#estR").innerHTML = `<span style="font-size:13px;color:var(--mute);letter-spacing:.14em;text-transform:uppercase">Ενδεικτικά</span><b style="display:block;font:400 46px/1.1 'EB Garamond',serif;color:var(--por);margin:6px 0">${eur(tot)}${st.n>1?"":""}</b><span style="font-size:14px;color:var(--ink2)">${st.n} × ${R[st.k][1].toLowerCase()} · ${({e:"επαργύρωση",g:"επιχρύσωση",c:"καθαρισμός & γυάλισμα"})[st.t]}. Η τελική τιμή δίνεται αφού δούμε τα κομμάτια.</span>`;
  };
  $$("#estT [data-t]").forEach(b=>b.onclick=()=>{ st.t=b.dataset.t; draw(); });
  $("#estM").onclick=()=>{ st.n=Math.max(1,st.n-1); draw(); }; $("#estP").onclick=()=>{ st.n++; draw(); };
  $("#estGo").onclick=()=>{ sessionStorage.setItem("ek-est", `${st.n} × ${R[st.k][1]} · ${({e:"επαργύρωση",g:"επιχρύσωση",c:"καθαρισμός"})[st.t]}`); location.href="prosfora.html?t=epa"; };
  draw();
}

/* αίτημα προσφοράς */
const wiz = $("#wiz");
if(wiz){
  const q = new URLSearchParams(location.search);
  const W = { who:"", what: q.get("t")==="epa" ? "epa" : q.get("t")==="engr" ? "new" : LIST.length ? "list" : "", deadline:"", feast:"", files:[], extra: sessionStorage.getItem("ek-est") || "", eng: sessionStorage.getItem("ek-eng") || "" };
  let step = 0;
  const WHO = [["naos","Ναός / ενορία","Εκκλησιαστικό συμβούλιο, επίτροποι"],["moni","Ιερά μονή","Μονή, μετόχι, ησυχαστήριο"],["iereas","Ιερέας","Προσωπική παραγγελία ή δώρο"],["idiotis","Ιδιώτης","Για το σπίτι, δώρο, τάμα"]];
  const WHAT = [["list","Τα είδη της λίστας μου",""],["new","Νέα κατασκευή","Ιερό σκεύος, κανδήλι, επένδυση"],["epa","Επαργύρωση / επιχρύσωση","Παλιά σκεύη που θέλουν φρεσκάρισμα"],["rep","Επισκευή","Σπασμένο, λυγισμένο, λείπει κομμάτι"]];
  const asideDraw = () => { $("#wAside").innerHTML = `<h4>Το αίτημά σας</h4>${LIST.length?LIST.map(x=>{const p=byId(x.id);return `<div class="it"><img src="img/${p.im}.jpg" alt=""><div><b style="font-weight:500">${p.n}</b><br><span style="color:var(--mute)">${x.q} τεμ. · ${x.mat}</span></div></div>`}).join(""):`<p style="color:var(--mute);font-size:14px">Δεν έχετε προσθέσει είδη από τον κατάλογο. Δεν πειράζει: περιγράψτε μας τι χρειάζεστε.</p>`}${W.extra?`<p class="note" style="margin-top:14px">${esc(W.extra)}</p>`:""}${W.eng?`<p class="note" style="margin-top:14px;white-space:pre-line">Αφιέρωση:\n${esc(W.eng)}</p>`:""}
    <div style="margin-top:22px;font-size:14px;color:var(--ink2)"><b style="font:500 19px/1.2 'EB Garamond',serif;display:block;margin-bottom:6px">Θέλετε να μιλήσουμε;</b><a href="tel:${TEL}" data-track="call" class="lnk">${TELT}</a></div>`; };
  const sel = (arr, key) => `<div class="opts">${arr.filter(([k])=>key!=="what"||k!=="list"||LIST.length).map(([k,t,s])=>`<button type="button" class="${W[key]===k?"on":""}" data-o="${key}:${k}"><b>${t}</b><span>${s||(k==="list"?LIST.length+" είδη":"")}</span></button>`).join("")}</div>`;
  const steps = [
    () => `<h2>Για ποιον είναι;</h2><p class="sub">Βήμα 1 από 3</p>${sel(WHO,"who")}${W.who==="naos"||W.who==="moni"?`<div class="two"><label class="field"><span>Ναός / Μονή</span><input id="wN" placeholder="π.χ. Ι.Ν. Αγίου Νικολάου" value="${esc(W.naos||"")}"></label><label class="field"><span>Πόλη / Μητρόπολη</span><input id="wC" value="${esc(W.city||"")}"></label></div><label class="field"><span>Πότε γιορτάζει ο ναός; (προαιρετικά)</span><input id="wF" placeholder="π.χ. 6 Δεκεμβρίου" value="${esc(W.feast)}"></label>`:""}`,
    () => `<h2>Τι χρειάζεστε;</h2><p class="sub">Βήμα 2 από 3</p>${sel(WHAT,"what")}
      <label class="field"><span>Περιγραφή</span><textarea id="wD" rows="4" placeholder="${W.what==="epa"||W.what==="rep"?"π.χ. 2 κανδήλια και ένα θυμιατό, μαυρισμένα, θέλουμε επαργύρωση πριν το Πάσχα":"π.χ. σετ Θείας Ευχαριστίας σε ασήμι, με χαραγμένο τον Άγιο του ναού"}">${esc(W.desc||"")}</textarea></label>
      <div class="two"><label class="field"><span>Μέχρι πότε το χρειάζεστε;</span><select id="wT">${["Δεν βιάζομαι","Μέσα στον μήνα","Πριν το Πάσχα","Για την εορτή του ναού","Συγκεκριμένη ημερομηνία"].map(o=>`<option ${W.deadline===o?"selected":""}>${o}</option>`).join("")}</select></label>
      <label class="field"><span>Προϋπολογισμός (προαιρετικά)</span><select id="wB">${["—","Έως 300 €","300–1.000 €","1.000–3.000 €","Πάνω από 3.000 €"].map(o=>`<option ${W.budget===o?"selected":""}>${o}</option>`).join("")}</select></label></div>
      <label class="field"><span>Φωτογραφίες (προαιρετικά)</span></label><label class="up">Ανεβάστε φωτογραφίες των σκευών ή ενός σχεδίου που σας αρέσει<input type="file" id="wU" accept="image/*" multiple hidden></label><div class="thumbs" id="wTh">${W.files.map(f=>`<span>${esc(f)}</span>`).join("")}</div>`,
    () => `<h2>Πού να σας απαντήσουμε;</h2><p class="sub">Βήμα 3 από 3 · Απαντάμε συνήθως την ίδια εργάσιμη μέρα</p>
      <div class="two"><label class="field"><span>Ονοματεπώνυμο</span><input id="wNm" autocomplete="name" value="${esc(W.name||"")}"></label><label class="field"><span>Κινητό</span><input id="wPh" inputmode="tel" autocomplete="tel" value="${esc(W.phone||"")}"></label></div>
      <label class="field"><span>Email (προαιρετικά)</span><input id="wEm" type="email" autocomplete="email" value="${esc(W.email||"")}"></label>
      <label class="field"><span>Πώς προτιμάτε;</span></label><div class="seg" id="wPref">${["Τηλέφωνο","Viber","Email"].map(o=>`<button type="button" class="${(W.pref||"Τηλέφωνο")===o?"on":""}" data-pref="${o}">${o}</button>`).join("")}</div>
      <label style="display:flex;gap:10px;align-items:flex-start;font-size:13.5px;color:var(--ink2);margin-top:18px"><input type="checkbox" id="wInv" ${W.inv?"checked":""} style="margin-top:4px"> Χρειαζόμαστε τιμολόγιο (για ναό ή μονή)</label>`
  ];
  const keep = () => {
    const v = id => { const el = $("#"+id); return el ? el.value.trim() : undefined; };
    if(step===0){ if(v("wN")!==undefined){ W.naos=v("wN"); W.city=v("wC"); W.feast=v("wF"); } }
    if(step===1){ W.desc=v("wD"); W.deadline=v("wT"); W.budget=v("wB"); }
    if(step===2){ W.name=v("wNm"); W.phone=v("wPh"); W.email=v("wEm"); W.inv=$("#wInv").checked; }
  };
  const draw = () => {
    $("#wProg").innerHTML = [0,1,2].map(i=>`<i class="${i<=step?"on":""}"></i>`).join("");
    $("#wBody").innerHTML = steps[step]();
    $("#wBack").style.visibility = step ? "visible" : "hidden";
    $("#wNext").textContent = step===2 ? "Αποστολή αιτήματος" : "Συνέχεια";
    $("#wErr").textContent = "";
    $$("[data-o]").forEach(b => b.onclick = () => { keep(); const [k,v] = b.dataset.o.split(":"); W[k]=v; draw(); });
    $$("[data-pref]").forEach(b => b.onclick = () => { W.pref=b.dataset.pref; $$("[data-pref]").forEach(x=>x.classList.toggle("on",x===b)); });
    const u = $("#wU"); if(u) u.onchange = () => { W.files = [...u.files].map(f=>f.name); $("#wTh").innerHTML = W.files.map(f=>`<span>${esc(f)}</span>`).join(""); };
    asideDraw();
  };
  $("#wBack").onclick = () => { keep(); step--; draw(); };
  $("#wNext").onclick = () => {
    keep();
    if(step===0 && !W.who){ $("#wErr").textContent="Διαλέξτε μία επιλογή."; return; }
    if(step===1 && !W.what){ $("#wErr").textContent="Διαλέξτε τι χρειάζεστε."; return; }
    if(step===1 && !W.desc && W.what!=="list"){ $("#wErr").textContent="Γράψτε μας δυο λόγια για το τι χρειάζεστε."; return; }
    if(step<2){ step++; draw(); window.scrollTo({top:wiz.offsetTop-100,behavior:"smooth"}); return; }
    if(!W.name || !phoneOk(W.phone||"")){ $("#wErr").textContent="Συμπληρώστε όνομα και κινητό."; return; }
    const items = LIST.map(x=>{ const p=byId(x.id); return { n:p.n, q:x.q, mat:x.mat, note:x.note||"", p:p.p }; });
    const est = items.reduce((s,i)=>s+(i.p||0)*i.q,0);
    const ref = saveLead({ type:"quote", who:WHO.find(w=>w[0]===W.who)[1], naos:W.naos||"", city:W.city||"", feast:W.feast||"", what:WHAT.find(w=>w[0]===W.what)[1], desc:W.desc||"", deadline:W.deadline, budget:W.budget, files:W.files, name:W.name, phone:W.phone, email:W.email||"", pref:W.pref||"Τηλέφωνο", invoice:!!W.inv, items, extra:[W.extra,W.eng&&("Αφιέρωση: "+W.eng)].filter(Boolean).join(" · "), value: est });
    LIST = []; saveList(); sessionStorage.removeItem("ek-est"); sessionStorage.removeItem("ek-eng");
    wiz.innerHTML = `<div class="wbox done" style="grid-column:1/-1;max-width:760px;margin:0 auto"><div class="orn" style="justify-content:center">${CROSS}</div><p class="kick">Λάβαμε το αίτημά σας</p><h2>Σας ευχαριστούμε.</h2><div class="ref">${ref}</div><p style="color:var(--ink2);max-width:520px;margin:0 auto 26px">Θα σας ${W.pref==="Email"?"στείλουμε email":W.pref==="Viber"?"γράψουμε στο Viber":"τηλεφωνήσουμε"} με τιμή και χρόνο παράδοσης, συνήθως μέσα στην ίδια εργάσιμη μέρα.</p><a class="btn btn-o" href="demo.html">Επιστροφή στην αρχική</a>
      <p class="note" style="text-align:left;margin:34px 0 0">Demo: σε αυτή τη σελίδα μετράει η «μετατροπή» του Google Ads. Το αίτημα μπήκε ήδη στο <a href="../rigopoulos/crm.html" style="text-decoration:underline">CRM</a> με πηγή «${SRC}».</p></div>`;
    window.scrollTo({top:0,behavior:"smooth"});
  };
  draw();
}

saveList(); reveal();
})();
