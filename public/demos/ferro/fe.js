/* Ferro Clothing · OpenSite demo */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const PAGE = document.body.dataset.page || "home";
const H = document.documentElement;
try{ if(H.classList.contains("clean")) sessionStorage.setItem("fe-clean","1"); }catch(e){}
const CLEAN = (()=>{ try{ return sessionStorage.getItem("fe-clean")==="1"; }catch(e){ return false; } })();
if(CLEAN){ H.classList.add("clean"); H.classList.remove("notes"); }
function fixLinks(){ if(!CLEAN) return; $$("a[href$='.html'],a[href*='.html#'],a[href*='.html?']").forEach(a=>{ const h=a.getAttribute("href"); if(/^https?:/.test(h)||h.includes("clean")) return; const [p,hash]=h.split("#"); a.setAttribute("href", p+(p.includes("?")?"&":"?")+"clean"+(hash?"#"+hash:"")); }); }
const io = new IntersectionObserver(e => e.forEach(x => { if(x.isIntersecting){ x.target.classList.add("in"); io.unobserve(x.target);} }), {threshold:.06});
const reveal = () => $$(".rv:not(.in)").forEach(e => io.observe(e));
const toast = t => { const el = $("#toast"); el.textContent = t; el.classList.add("on"); clearTimeout(el._t); el._t = setTimeout(()=>el.classList.remove("on"), 2400); };
const eur = n => n.toLocaleString("el-GR",{minimumFractionDigits:2,maximumFractionDigits:2})+" €";
const phoneOk = v => v.replace(/\D/g,"").length >= 10;
const store = { get(k,d){ try{ return JSON.parse(localStorage.getItem("fe-"+k)) ?? d; }catch(e){ return d; } }, set(k,v){ try{ localStorage.setItem("fe-"+k, JSON.stringify(v)); }catch(e){} } };
const IG = "https://www.instagram.com/ferroclothing.gr/";
const FREE = 50, SHIP = 5;
const CAT = {set:"Σετ",hood:"Hoodies",zip:"Ζακέτες",tee:"T-shirts",pant:"Παντελόνια & jean",short:"Σορτς",top:"Πουκάμισα & jackets"};
const S5 = ["S","M","L","XL","XXL"], S2 = ["S/M","L/XL"], SJ = ["29","30","31","32","33","34","36"];
// Προϊόντα από τα posts του @ferroclothing.gr · τιμές ενδεικτικές (εκτός από το oversized t-shirt, 29 € όπως στο site)
const P = [
 {id:"set-white",n:"Set τρίκλωνο φούτερ λευκό",d:"Hoodie και baggy παντελόνι σε τρίκλωνο φούτερ. Βαρύ, ζεστό ύφασμα που κρατάει το σχήμα του.",c:"set",p:64.9,im:"look00",z:S5,col:["#f1f0ec"],tag:"Νέο",out:["S"]},
 {id:"set-black34",n:"Oversized set 3/4 hoodie",d:"Hoodie με μανίκι 3/4 και oversized παντελόνι φούτερ. Made in Ferro.",c:"set",p:59.9,im:"look01",z:S5,col:["#111"]},
 {id:"set-zip",n:"Oversized set zip pants",d:"3/4 hoodie και παντελόνι με φερμουάρ στο πλάι.",c:"set",p:62.9,im:"look02",z:S5,col:["#111"],tag:"Best seller"},
 {id:"set-beige",n:"Oversized set μπεζ",d:"Κοντομάνικο oversized φούτερ και φαρδύ παντελόνι, σε ζεστό μπεζ.",c:"set",p:54.9,im:"out-beige",z:S5,col:["#c9a58a"]},
 {id:"set-lilac",n:"Oversized set λιλά",d:"Hoodie 3/4 και παντελόνι φούτερ σε απαλό λιλά.",c:"set",p:59.9,im:"out-pink",z:S5,col:["#c8b3c4"],out:["XXL"]},
 {id:"hood-grey",n:"Hoodie τρίκλωνο φούτερ",d:"Το κλασικό hoodie σε τρίκλωνο φούτερ, με εσωτερικό χνούδι.",c:"hood",p:34.9,im:"look03",z:S5,col:["#9a99a0","#111","#f1f0ec"]},
 {id:"hood-mint",n:"Hoodie μέντα",d:"Oversized hoodie σε χρώμα μέντας.",c:"hood",p:32.9,im:"look04",z:S5,col:["#8fc1b0"]},
 {id:"hood-white",n:"Λευκό hoodie με τύπωμα",d:"Λευκό τρίκλωνο φούτερ με μικρό τύπωμα στο στήθος.",c:"hood",p:34.9,im:"look05",z:S5,col:["#f1f0ec"],tag:"Νέο"},
 {id:"hood-black",n:"Μαύρο hoodie Ferro",d:"Μαύρο hoodie με τύπωμα, ταιριάζει με το jogger.",c:"hood",p:34.9,im:"look11",z:S5,col:["#111"]},
 {id:"zip-burg",n:"Ζακέτα τρίκλωνο μπορντό",d:"Ζακέτα με κουκούλα και φερμουάρ, σε βαθύ μπορντό.",c:"zip",p:39.9,im:"look06",z:S5,col:["#6d1a24"]},
 {id:"zip-navy",n:"Ζακέτα τρίκλωνο μπλε",d:"Ζακέτα φούτερ με φερμουάρ και τσέπες.",c:"zip",p:39.9,im:"look07",z:S5,col:["#26324d"]},
 {id:"zip-beige",n:"Ζακέτα τρίκλωνο μπεζ",d:"Ζακέτα φούτερ σε μπεζ, για πάνω από t-shirt.",c:"zip",p:39.9,im:"look08",z:S5,col:["#c9a58a"],out:["S","M"]},
 {id:"zip-lilac",n:"Ζακέτα φούτερ λιλά",d:"Ζακέτα με φερμουάρ σε απαλό λιλά.",c:"zip",p:37.9,im:"look09",z:S5,col:["#b7a6bf"]},
 {id:"zip-black",n:"Μαύρη ζακέτα με τύπωμα",d:"Ζακέτα φούτερ με τύπωμα στο στήθος.",c:"zip",p:39.9,im:"look13",z:S5,col:["#111"]},
 {id:"tee-black",n:"Ferro Oversized T-shirt Μαύρο",d:"Oversized t-shirt σε δύο μεγέθη. Το φοράς χαλαρά, όπως στη φωτογραφία.",c:"tee",p:29,im:"out-black",z:S2,col:["#111","#c8102e"],real:1,tag:"Best seller"},
 {id:"tee-sand",n:"Oversized t-shirt άμμου",d:"Oversized t-shirt με τύπωμα στο στήθος.",c:"tee",p:24.9,im:"p16",z:S2,col:["#c9a58a"]},
 {id:"tee-white",n:"Oversized t-shirt λευκό",d:"Λευκό oversized με γαλάζιο τύπωμα Ferro.",c:"tee",p:24.9,im:"p18",z:S2,col:["#f1f0ec"]},
 {id:"tee-khaki",n:"T-shirt Chill out",d:"Χακί t-shirt με τύπωμα, ταιριάζει με τη βερμούδα jean.",c:"tee",p:19.9,im:"p22",z:S5,col:["#7c805e"]},
 {id:"tee-navy",n:"T-shirt με τύπωμα",d:"Σκούρο μπλε t-shirt με τύπωμα μπροστά.",c:"tee",p:19.9,im:"p23",z:S5,col:["#262a33"]},
 {id:"tee-plain",n:"Λευκό t-shirt basic",d:"Βαμβακερό t-shirt με μικρό λογότυπο στο στήθος.",c:"tee",p:16.9,im:"p20",z:S5,col:["#f1f0ec"]},
 {id:"pant-baggy",n:"Jean baggy",d:"Φαρδύ jean με χαλαρή γραμμή.",c:"pant",p:44.9,im:"p29",z:SJ,col:["#7d9bc2"]},
 {id:"pant-light",n:"Jean ανοιχτό μπλε",d:"Ίσια γραμμή, ανοιχτό πλύσιμο.",c:"pant",p:39.9,im:"p33",z:SJ,col:["#9fbfdf"],tag:"Νέο"},
 {id:"short-fl",n:"Σορτς φούτερ",d:"Σορτς φούτερ με λάστιχο και κορδόνι. Γκρι, κόκκινο, ραφ.",c:"short",p:19.9,im:"p25",z:S5,col:["#b9bbbd","#c8102e","#6f8fb7"]},
 {id:"set-terra",n:"Set κεραμιδί",d:"Oversized t-shirt και σορτς στο ίδιο χρώμα.",c:"set",p:39.9,im:"p19",z:S5,col:["#c86a4c"]},
 {id:"top-linen",n:"Πουκάμισο μάο γαλάζιο",d:"Ελαφρύ πουκάμισο με γιακά μάο.",c:"top",p:32.9,im:"p21",z:S5,col:["#a9c4e6"]},
 {id:"top-bomber",n:"Bomber jacket",d:"Ελαφρύ bomber με φερμουάρ και τσέπη στο μανίκι.",c:"top",p:49.9,im:"p31",z:S5,col:["#4b4f5a"]},
 {id:"top-polo",n:"Polo γαλάζιο",d:"Πικέ polo με κοντό μανίκι.",c:"top",p:24.9,im:"p32",z:S5,col:["#8db6e8","#7a2a3a"]}
];
const NAV = [["shop.html","Όλα"],["shop.html?c=set","Σετ"],["shop.html?c=hood","Hoodies"],["shop.html?c=tee","T-shirts"],["demo.html#store","Κατάστημα"]];
const logo = `<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M8 4c-3 9-3 19 2 26 3 4 7 6 10 6s7-2 10-6c5-7 5-17 2-26h-7c2 7 2 14-1 19-1 2-2 3-4 3s-3-1-4-3c-3-5-3-12-1-19z" fill="currentColor"/><circle cx="20" cy="30" r="3.2" fill="#c8102e"/></svg>`;
document.body.insertAdjacentHTML("afterbegin", `
<div class="bar">Δωρεάν μεταφορικά για αγορές άνω των <b>${FREE} €</b> · Αντικαταβολή σε όλη την Ελλάδα</div>
<header class="hdr"><div class="wrap">
  <button class="burger" id="burger" aria-label="Μενού"><span></span><span></span><span></span></button>
  <nav>${NAV.slice(0,4).map(([h,t])=>`<a href="${h}">${t}</a>`).join("")}</nav>
  <a class="logo" href="demo.html">${logo}<span>FERRO<small>CLOTHING</small></span></a>
  <div class="r"><a href="${IG}" target="_blank" rel="noopener" style="display:none" class="igl">Instagram</a><button class="cartb" id="cartBtn" type="button">Καλάθι <b id="cartN">0</b></button></div>
</div></header>
<div class="mmenu" id="mmenu"><button class="x" id="mx" aria-label="Κλείσιμο">×</button><a href="demo.html">Αρχική</a>${NAV.map(([h,t])=>`<a href="${h}">${t}</a>`).join("")}<p style="margin-top:28px;opacity:.7">Πάροδος Ι. Μεταξά 5, Άγιος Αθανάσιος</p></div>`);
document.body.insertAdjacentHTML("beforeend", `
<footer class="foot"><div class="wrap"><div class="g">
  <div><a class="logo" href="demo.html">${logo}<span>FERRO<small>CLOTHING</small></span></a><p style="margin-top:14px;max-width:290px">Ανδρικά ρούχα που φτιάχνουμε εμείς. Oversized, βαριά φούτερ, σετ για κάθε μέρα. #madeinferro</p></div>
  <div><h4>Κατάστημα</h4><ul><li>Πάροδος Ιωάννου Μεταξά 5</li><li>Άγιος Αθανάσιος, Θεσσαλονίκη 570 03</li><li><a href="https://maps.google.com/?q=${encodeURIComponent("Πάροδος Ιωάννου Μεταξά 5, Άγιος Αθανάσιος Θεσσαλονίκη")}" target="_blank" rel="noopener">Οδηγίες →</a></li></ul></div>
  <div><h4>Αγορές</h4><ul><li>Αντικαταβολή ${SHIP},00 €</li><li>Δωρεάν άνω των ${FREE} €</li><li><span class="ph" data-note="Να επιβεβαιωθεί η πολιτική επιστροφών">Αλλαγές σε 14 ημέρες</span></li><li>Παραλαβή από το κατάστημα</li></ul></div>
  <div><h4>Follow</h4><ul><li><a href="${IG}" target="_blank" rel="noopener">Instagram</a></li><li><a href="https://www.facebook.com/ferrofashion" target="_blank" rel="noopener">Facebook</a></li><li><a href="https://www.instagram.com/petalucky_store/" target="_blank" rel="noopener">Petalucky store</a></li></ul></div>
</div><div class="b"><span>© ${new Date().getFullYear()} Ferro Clothing · Θεσσαλονίκη</span><span>Demo από <a href="https://opensite.gr" target="_blank" rel="noopener">OpenSite</a></span></div></div></footer>
<div class="scrim" id="scrim"></div><aside class="drawer" id="drawer"><div class="dr-head"><h3 id="drT"></h3><button id="drX" aria-label="Κλείσιμο">×</button></div><div class="dr-body" id="drBody"></div></aside>
<div class="lb" id="lb"><button class="x" id="lbX" aria-label="Κλείσιμο">×</button><img id="lbImg" alt=""></div>
<div class="toast" id="toast" role="status"></div><button class="notes-toggle" id="notesToggle" type="button">Σημειώσεις demo</button>`);
const mm=$("#mmenu"); $("#burger").onclick=()=>mm.classList.add("on"); $("#mx").onclick=()=>mm.classList.remove("on");
function openDr(t, html, bind){ $("#drT").textContent=t; $("#drBody").innerHTML=html; $("#drBody").scrollTop=0; $("#drawer").classList.add("on"); $("#scrim").classList.add("on"); bind && bind($("#drBody")); fixLinks(); }
function closeDr(){ $("#drawer").classList.remove("on"); $("#scrim").classList.remove("on"); }
$("#drX").onclick=closeDr; $("#scrim").onclick=closeDr;
$("#lbX").onclick=()=>$("#lb").classList.remove("on"); $("#lb").onclick=e=>{ if(e.target.id==="lb") $("#lb").classList.remove("on"); };
document.addEventListener("click", e=>{ const z=e.target.closest(".zoom"); if(!z) return; $("#lbImg").src=z.src; $("#lb").classList.add("on"); });
addEventListener("keydown", e=>{ if(e.key==="Escape"){ closeDr(); $("#lb").classList.remove("on"); mm.classList.remove("on"); } });
$("#notesToggle").onclick=()=>H.classList.toggle("notes");

/* καλάθι */
let C = store.get("cart", []);
const byId = id => P.find(p=>p.id===id);
const sub = () => C.reduce((s,i)=>s+byId(i.id).p*i.q,0);
function sync(){ store.set("cart", C); $("#cartN").textContent = C.reduce((s,i)=>s+i.q,0); }
function add(id,size,q=1){ const ex=C.find(i=>i.id===id&&i.z===size); if(ex) ex.q+=q; else C.push({id,z:size,q}); sync(); }
const price = p => `<b${p.real?"":` class="ph" data-note="Ενδεικτική τιμή"`}>${eur(p.p)}</b>`;
function card(p){ return `<article class="prod rv">
  <div class="im" data-open="${p.id}"><img src="img/${p.im}.webp" alt="${p.n} · Ferro" loading="lazy">${p.tag?`<span class="badge${p.tag==="Νέο"?" r":""}">${p.tag}</span>`:""}<button class="qa" type="button" data-open="${p.id}">Γρήγορη αγορά</button></div>
  <h3>${p.n}</h3><div class="m"><span class="sw">${p.col.map(c=>`<i style="background:${c}"></i>`).join("")}</span>${price(p)}</div></article>`; }
function sizeTable(){ openDr("Οδηγός μεγεθών", `<p style="color:var(--mute);margin-bottom:14px">Τα oversized κομμάτια είναι κομμένα φαρδιά. Αν θες πιο κανονική εφαρμογή, πάρε ένα νούμερο μικρότερο.</p>
  <table class="sz ph" data-note="Ενδεικτικές μετρήσεις, μπαίνουν οι δικές σας"><tr><th>Μέγεθος</th><th>Στήθος</th><th>Μήκος</th><th>Ύψος</th></tr>
  <tr><td>S</td><td>112</td><td>70</td><td>1,65–1,72</td></tr><tr><td>M</td><td>118</td><td>72</td><td>1,72–1,78</td></tr><tr><td>L</td><td>124</td><td>74</td><td>1,78–1,84</td></tr><tr><td>XL</td><td>130</td><td>76</td><td>1,84–1,90</td></tr><tr><td>XXL</td><td>136</td><td>78</td><td>1,90+</td></tr></table>
  <p style="margin-top:16px;font-size:14px">Oversized t-shirt σε δύο μεγέθη: <b>S/M</b> και <b>L/XL</b>.</p>`); }
function view(id){
  const p = byId(id); let size=null, q=1;
  openDr(CAT[p.c], `<div class="pv"><img class="zoom" src="img/${p.im}.webp" alt="${p.n}"><h4>${p.n}</h4><div class="pr">${price(p)}</div><p style="color:var(--mute)">${p.d}</p>
    <div class="lbl"><span>Μέγεθος</span><button type="button" id="szg">Οδηγός μεγεθών</button></div>
    <div class="chips" id="zz">${p.z.map(z=>`<button type="button" class="chip" data-z="${z}" ${(p.out||[]).includes(z)?"disabled title='Εξαντλήθηκε'":""}>${z}</button>`).join("")}</div>
    ${(p.out||[]).length?`<p style="font-size:13px;color:var(--mute);margin-top:8px">Εξαντλημένο: ${p.out.join(", ")}. <button type="button" style="text-decoration:underline" id="ntf">Ειδοποίησέ με</button></p>`:""}
    <div class="lbl"><span>Ποσότητα</span></div><div class="qty"><button type="button" id="qm">−</button><b id="qn">1</b><button type="button" id="qp">+</button></div>
    <p class="err" id="ve" style="margin-top:12px"></p><button class="btn btn-k" style="width:100%" id="addb" type="button">Προσθήκη στο καλάθι</button>
    <p style="font-size:13px;color:var(--mute);margin-top:14px">Αποστολή σε 1–3 εργάσιμες · Αντικαταβολή ή κάρτα · Δωρεάν παραλαβή από το κατάστημα</p></div>`, b=>{
      $$("[data-z]",b).forEach(x=>x.onclick=()=>{ if(x.disabled) return; size=x.dataset.z; $$("[data-z]",b).forEach(y=>y.classList.toggle("on",y===x)); $("#ve").textContent=""; });
      $("#szg",b).onclick=sizeTable;
      const nt=$("#ntf",b); if(nt) nt.onclick=()=>toast("Θα σε ειδοποιήσουμε όταν ξαναέρθει (demo)");
      $("#qm",b).onclick=()=>{ q=Math.max(1,q-1); $("#qn").textContent=q; }; $("#qp",b).onclick=()=>{ q=Math.min(9,q+1); $("#qn").textContent=q; };
      $("#addb",b).onclick=()=>{ if(!size){ $("#ve").textContent="Διάλεξε μέγεθος."; return; } add(p.id,size,q); toast("Μπήκε στο καλάθι · "+p.n+" ("+size+")"); showCart(); };
  });
}
function totals(method){ const s=sub(); const ship = method==="pickup"||s>=FREE ? 0 : SHIP; return {s,ship,t:s+ship}; }
function showCart(){
  if(!C.length){ openDr("Καλάθι", `<div class="done"><h3>Άδειο</h3><p style="color:var(--mute)">Δεν έχεις βάλει κάτι ακόμα.</p><a class="btn btn-k" style="margin-top:20px" href="shop.html">Στο κατάστημα</a></div>`); return; }
  const s=sub(), left=Math.max(0,FREE-s);
  openDr("Καλάθι", `<p style="font-size:14px">${left?`Σου λείπουν <b>${eur(left)}</b> για δωρεάν μεταφορικά.`:`<b>Έχεις δωρεάν μεταφορικά.</b>`}</p><div class="ship"><i style="width:${Math.min(100,s/FREE*100)}%"></i></div>
    ${C.map((i,k)=>{ const p=byId(i.id); return `<div class="ci"><img src="img/${p.im}.webp" alt=""><div><b style="font-size:14px">${p.n}</b><br><small>Μέγεθος ${i.z}</small><div class="qty" style="margin-top:6px"><button type="button" data-m="${k}">−</button><b>${i.q}</b><button type="button" data-p="${k}">+</button></div></div><b>${eur(p.p*i.q)}</b></div>`; }).join("")}
    <div style="margin-top:16px"><div class="tot"><span>Υποσύνολο</span><b>${eur(s)}</b></div><div class="tot"><span>Μεταφορικά</span><b>${s>=FREE?"Δωρεάν":eur(SHIP)}</b></div><div class="tot big"><span>Σύνολο</span><span>${eur(totals("ship").t)}</span></div></div>
    <button class="btn btn-r" style="width:100%;margin-top:18px" id="co" type="button">Ολοκλήρωση παραγγελίας</button>`, b=>{
      $$("[data-m]",b).forEach(x=>x.onclick=()=>{ const i=C[+x.dataset.m]; i.q--; if(!i.q) C.splice(+x.dataset.m,1); sync(); showCart(); });
      $$("[data-p]",b).forEach(x=>x.onclick=()=>{ C[+x.dataset.p].q++; sync(); showCart(); });
      $("#co",b).onclick=checkout;
  });
}
function checkout(){
  let method="cod";
  const draw = b => { const t = totals(method==="pickup"?"pickup":"ship"); $("#ttl",b).innerHTML = `<div class="tot"><span>Υποσύνολο</span><b>${eur(t.s)}</b></div><div class="tot"><span>${method==="pickup"?"Παραλαβή από το κατάστημα":"Μεταφορικά"}</span><b>${t.ship?eur(t.ship):"Δωρεάν"}</b></div><div class="tot big"><span>Σύνολο</span><span>${eur(t.t)}</span></div>`; $("#adr",b).style.display = method==="pickup"?"none":""; };
  openDr("Ταμείο", `
    <div class="two"><label class="field"><span>Όνομα</span><input id="c1" autocomplete="given-name"></label><label class="field"><span>Επώνυμο</span><input id="c2" autocomplete="family-name"></label></div>
    <label class="field"><span>Κινητό</span><input id="c3" inputmode="tel" autocomplete="tel"></label>
    <div id="adr"><label class="field"><span>Διεύθυνση</span><input id="c4" autocomplete="street-address"></label><div class="two"><label class="field"><span>Πόλη</span><input id="c5"></label><label class="field"><span>Τ.Κ.</span><input id="c6" inputmode="numeric"></label></div></div>
    <p class="lbl"><span>Τρόπος πληρωμής</span></p>
    <div class="pay">${[["cod","Αντικαταβολή","όπως τώρα"],["card","Κάρτα","Visa · Mastercard"],["iris","IRIS",""],["pickup","Πληρωμή στο κατάστημα","παραλαβή"]].map(([k,t,s])=>`<label class="${k===method?"on":""}"><input type="radio" name="pm" value="${k}" ${k===method?"checked":""}> ${t}<small>${s}</small></label>`).join("")}</div>
    <div id="ttl"></div><p class="err" id="ce"></p><button class="btn btn-r" style="width:100%" id="go" type="button">Αποστολή παραγγελίας</button>`, b=>{
      draw(b);
      $$("[name=pm]",b).forEach(r=>r.onchange=()=>{ method=r.value; $$(".pay label",b).forEach(l=>l.classList.toggle("on",l.contains(r))); draw(b); });
      $("#go",b).onclick=()=>{ const n=$("#c1").value.trim(), m=$("#c3").value;
        if(!n||!phoneOk(m)||(method!=="pickup"&&!$("#c4").value.trim())){ $("#ce").textContent="Συμπλήρωσε όνομα, κινητό"+(method==="pickup"?"":" και διεύθυνση")+"."; return; }
        const no = "FR-"+String(Date.now()).slice(-5), t=totals(method==="pickup"?"pickup":"ship");
        b.innerHTML = `<div class="done"><p class="kick" style="color:var(--red)">Παραγγελία ${no}</p><h3>Ευχαριστούμε, ${n}</h3><p>Σύνολο ${eur(t.t)}. ${method==="pickup"?"Θα σε πάρουμε τηλέφωνο μόλις είναι έτοιμη στο κατάστημα.":"Θα φύγει μέσα σε 1–2 εργάσιμες και θα λάβεις SMS με τον αριθμό αποστολής."}</p><p style="color:var(--mute);font-size:13.5px;margin-top:12px">Η παραγγελία πηγαίνει στο email σας και στη λίστα παραγγελιών του admin. (demo)</p></div>`;
        C=[]; sync(); };
  });
}
$("#cartBtn").onclick = showCart;
document.addEventListener("click", e=>{ const o=e.target.closest("[data-open]"); if(o){ e.preventDefault(); view(o.dataset.open); } const sg=e.target.closest("[data-sizes]"); if(sg) sizeTable(); });

/* αρχική: επιλεγμένα */
const fb = $("#featBox");
if(fb) fb.innerHTML = ["set-zip","tee-black","zip-burg","set-white","hood-white","set-beige","zip-navy","pant-light"].map(id=>card(byId(id))).join("");

/* shop */
const gb = $("#gridBox");
if(gb){
  const q = new URLSearchParams(location.search); let fc = CAT[q.get("c")] ? q.get("c") : "all", sort="new";
  $("#catChips").innerHTML = [["all","Όλα"],...Object.entries(CAT)].map(([k,t])=>`<button type="button" class="chip ${k===fc?"on":""}" data-c="${k}">${t}</button>`).join("");
  const draw = () => { let L = P.filter(p=>fc==="all"||p.c===fc); if(sort==="lo") L=[...L].sort((a,b)=>a.p-b.p); if(sort==="hi") L=[...L].sort((a,b)=>b.p-a.p);
    gb.innerHTML = L.map(card).join(""); $("#cnt").textContent = L.length+" προϊόντα"; $("#shT").textContent = fc==="all"?"Όλα":CAT[fc]; reveal(); };
  $$("[data-c]").forEach(b=>b.onclick=()=>{ fc=b.dataset.c; $$("[data-c]").forEach(x=>x.classList.toggle("on",x===b)); history.replaceState(null,"",fc==="all"?location.pathname+location.search.replace(/[?&]c=\w+/,""):"?c="+fc+(CLEAN?"&clean":"")); draw(); });
  $("#sort").onchange = e => { sort=e.target.value; draw(); };
  draw();
}
sync(); fixLinks(); reveal();
})();
