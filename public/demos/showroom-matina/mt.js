/* Show Room by Matina · OpenSite demo */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const PAGE = document.body.dataset.page || "home";
const store = { get(k,d){ try{ return JSON.parse(localStorage.getItem("mt-"+k)) ?? d; }catch(e){ return d; } }, set(k,v){ try{ localStorage.setItem("mt-"+k, JSON.stringify(v)); }catch(e){} } };
const eur = n => n.toLocaleString("el-GR",{minimumFractionDigits:n%1?2:0,maximumFractionDigits:2})+" €";
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const IG = "https://www.instagram.com/showroom_matina/", DM = "https://ig.me/m/showroom_matina", VIBER = "viber://chat?number=%2B306978274919";

/* ---------- κατάλογος ---------- */
const HEX = {"Μαύρο":"#0d0b0b","Λευκό":"#f7f4ef","Εκρού":"#efe6d6","Χρυσό":"linear-gradient(135deg,#a7843c,#ead49a 50%,#a7843c)","Καφέ":"#4a2e20","Κόκκινο":"#a3161c","Ρουά":"#1f3fbf","Σκούρο μπλε":"#1e2a44","Λεοπάρ":"radial-gradient(circle at 30% 30%,#3a2412 0 16%,transparent 18%),radial-gradient(circle at 70% 68%,#3a2412 0 14%,transparent 16%),#c08a4a","Μπλε-χρυσό":"linear-gradient(135deg,#1b2340 0 55%,#c9a96a 55% 68%,#1b2340 68%)","Εκρού-καφέ":"linear-gradient(135deg,#efe6d6 0 60%,#4a2e20 60%)"};
const CAT = {gouna:"Γούνες",jacket:"Jackets & παλτά",plekta:"Πλεκτά",set:"Σετ",sakaki:"Σακάκια",jean:"Jean & παντελόνια",top:"Μπλούζες & τοπ"};
const COLL = {new:"Νέες αφίξεις",party:"Γιορτές",sale:"Προσφορές"};
const BRANDS = ["Statement","Casual chic","Βραδινό","Κάθε μέρα"];
const BASE = [
 {id:"mavri-gouna",n:"Μαύρη μακριά γούνα",c:"gouna",b:"Statement",p:159,t:"Best seller",pt:1,d:"Μακριά οικολογική γούνα σε βαθύ μαύρο, με γιακά και μανσέτες από πιο μακρύ τρίχωμα και ζώνη στη μέση. Πάνω από τζιν το πρωί, πάνω από βραδινό φόρεμα το βράδυ.",mat:"Οικολογική γούνα, φόδρα σατέν",fit:"Κανονική εφαρμογή. Το μοντέλο φοράει S.",cols:[["Μαύρο",["i31","i32","i33","i34","i35","i36"]]],sz:["S","M","L","XL"],out:["XL"]},
 {id:"leopard-gouna",n:"Λεοπάρ γούνα με καφέ γιακά",c:"gouna",b:"Statement",p:129,t:"Νέο",nw:1,pt:1,d:"Οικολογική γούνα σε λεοπάρ με μεγάλο σοκολατί γιακά και μανσέτες. Δένει στη μέση. Με ίσιο τζιν και μπότα, ή πάνω από μακρύ φόρεμα.",mat:"Οικολογική γούνα",fit:"Χαλαρή εφαρμογή. Το μοντέλο φοράει M.",cols:[["Λεοπάρ",["i21","i22","i23","i24"]]],sz:["S","M","L"]},
 {id:"leopard-jacket",n:"Λεοπάρ jacket με γούνινες μανσέτες",c:"gouna",b:"Statement",p:99.9,t:"Best seller",pt:1,d:"Κοντό jacket σε animal print με γιακά και μανσέτες από καφέ οικολογική γούνα. Με μαύρο τζιν και ψηλό τακούνι είσαι έτοιμη για έξοδο.",mat:"Βελουτέ ύφασμα, οικολογική γούνα",fit:"Κανονική εφαρμογή. Το μοντέλο φοράει S.",cols:[["Λεοπάρ",["i14","i15","i16","i17"]]],sz:["S","M","L"]},
 {id:"bomber-diplo",n:"Γούνινο bomber διπλής όψης",c:"gouna",b:"Casual chic",p:109,t:"Νέο",nw:1,d:"Bomber από καφέ οικολογική γούνα που γυρίζει ανάποδα και γίνεται ρουά. Δύο jackets στην τιμή του ενός, με φερμουάρ και ρίμπα στη μέση.",mat:"Οικολογική γούνα, σατέν",fit:"Oversized. Το μοντέλο φοράει One size.",cols:[["Καφέ",["i38","i39"]],["Ρουά",["i40"]]],sz:["One size"]},
 {id:"veloudo-kentima",n:"Βελούδινο παλτό με κέντημα & γούνα",c:"jacket",b:"Statement",p:149,t:"Νέο",nw:1,pt:1,d:"Σκούρο μπλε βελούδο με χρυσό φλοράλ κέντημα, γιακάς και μανσέτες από οικολογική γούνα. Μακρύ, με ζώνη. Κάνει ένα απλό μαύρο σύνολο να μοιάζει βραδινό.",mat:"Βελούδο με κέντημα, οικολογική γούνα, φόδρα",fit:"Κανονική εφαρμογή. Το μοντέλο φοράει S.",cols:[["Μπλε-χρυσό",["i05","i03","i04"]]],sz:["S","M","L"]},
 {id:"kokkino-dermatino",n:"Κόκκινο δερμάτινο jacket με γούνα",c:"jacket",b:"Statement",p:89.9,t:"Γιορτές",pt:1,d:"Κόκκινο οικολογικό δέρμα με φουσκωτά μανίκια, γιακά από οικολογική γούνα και ζώνη στη μέση. Πάνω από μαύρο, για όλες τις γιορτές.",mat:"Οικολογικό δέρμα, οικολογική γούνα",fit:"Εφαρμοστό στη μέση με τη ζώνη. Το μοντέλο φοράει S.",cols:[["Κόκκινο",["i11"]]],sz:["S","M","L"]},
 {id:"kafe-palto",n:"Καφέ παλτό με γούνινο γιακά",c:"jacket",b:"Κάθε μέρα",p:119,d:"Μακρύ σοκολατί παλτό με μεγάλο γιακά από οικολογική γούνα και ζώνη. Ζεστό, κομψό και πάει με όλα, από το γραφείο μέχρι το δείπνο.",mat:"Μείγμα μαλλιού, οικολογική γούνα",fit:"Κανονική εφαρμογή. Το μοντέλο φοράει S.",cols:[["Καφέ",["i12","i13"]]],sz:["S","M","L","XL"],out:["S"]},
 {id:"teddy-roua",n:"Ρουά teddy bomber",c:"jacket",b:"Casual chic",p:59.9,t:"Νέο",nw:1,d:"Κοντό bomber από σγουρό teddy σε έντονο ρουά. Ζεστό σαν γούνα, ελαφρύ σαν ζακέτα. Με τζιν και λευκό t-shirt γίνεται το πιο χαρούμενο ρούχο του χειμώνα.",mat:"Teddy πολυέστερ, φόδρα",fit:"Oversized. Το μοντέλο φοράει One size.",cols:[["Ρουά",["i00","i02","i01"]]],sz:["One size"]},
 {id:"teddy-kouk",n:"Teddy jacket με κουκούλα",c:"jacket",b:"Casual chic",p:69.9,was:89.9,d:"Εκρού teddy με καφέ σχέδια, κουκούλα και φερμουάρ. Για το Σαββατοκύριακο στο βουνό ή για τον καφέ της Κυριακής.",mat:"Teddy πολυέστερ",fit:"Oversized. Το μοντέλο φοράει S/M.",cols:[["Εκρού-καφέ",["i18","i19","i20"]]],sz:["S/M","M/L"]},
 {id:"kapa-plekti",n:"Πλεκτή κάπα με χρυσά κουμπιά",c:"plekta",b:"Κάθε μέρα",p:54.9,d:"Εκρού πλεκτή κάπα με ζιβάγκο, ανοίγματα για τα χέρια και διπλή σειρά χρυσά κουμπιά. Πάνω από τζιν, φούστα ή φόρεμα.",mat:"Πλεκτό βισκόζη-ακρυλικό",fit:"Ένα μέγεθος, φαρδιά γραμμή.",cols:[["Εκρού",["i06","i07","i10","i09"]]],sz:["One size"]},
 {id:"zaketa-strass",n:"Πλεκτή ζακέτα με στρας",c:"plekta",b:"Κάθε μέρα",p:49.9,d:"Μαύρη πλεκτή ζακέτα με φερμουάρ, ψηλό γιακά και διάσπαρτα στρας που λάμπουν διακριτικά. Με τζιν τη μέρα, με δερμάτινο το βράδυ.",mat:"Πλεκτό με στρας",fit:"Oversized. Το μοντέλο φοράει One size.",cols:[["Μαύρο",["i43","i42"]]],sz:["One size"]},
 {id:"set-strass",n:"Σετ ζακέτα & σορτς με στρας",c:"set",b:"Βραδινό",p:74.9,t:"Σετ",nw:1,pt:1,d:"Η μαύρη ζακέτα με τα στρας μαζί με ασορτί πλεκτό σορτς. Με διχτυωτό καλσόν και μπότα για έξοδο.",mat:"Πλεκτό με στρας",fit:"Ζακέτα One size, σορτς S/M ή M/L.",cols:[["Μαύρο",["i41","i37"]]],sz:["S/M","M/L"]},
 {id:"set-kapa",n:"Σετ πλεκτή κάπα & mini φούστα",c:"set",b:"Casual chic",p:79.9,t:"Σετ",d:"Η εκρού κάπα με τα χρυσά κουμπιά μαζί με την πλεκτή mini φούστα της. Φοριούνται μαζί ή χωριστά.",mat:"Πλεκτό βισκόζη-ακρυλικό",fit:"Κάπα One size, φούστα ελαστική S/M ή M/L.",cols:[["Εκρού",["i08","i07"]]],sz:["S/M","M/L"]},
 {id:"xryso-sakaki",n:"Χρυσό μεταλλιζέ σακάκι",c:"sakaki",b:"Βραδινό",p:64.9,t:"Γιορτές",pt:1,d:"Ελαφρύ σακάκι σε σαμπανί-χρυσό με ανάγλυφο σχέδιο και σατέν γυρισμένα μανίκια. Πάνω από λευκό τοπ και τζιν για το ρεβεγιόν.",mat:"Ζακάρ με μεταλλική κλωστή",fit:"Χαλαρή εφαρμογή. Το μοντέλο φοράει M.",cols:[["Χρυσό",["i26","i28","i29","i27","i30"]]],sz:["S","M","L"]},
 {id:"barrel-jean",n:"Barrel jean σε σκούρο μπλε",c:"jean",b:"Κάθε μέρα",p:44.9,nw:1,d:"Ψηλόμεσο jean με καμπύλη γραμμή στο πόδι και γυρισμένο τελείωμα. Το τζιν της σεζόν, με sneakers ή μυτερή μπότα.",mat:"Denim, βαμβάκι",fit:"Ψηλόμεσο, φαρδύ στο πόδι.",cols:[["Σκούρο μπλε",["i25~50,74,1.8","i25"]]],sz:["XS","S","M","L"]},
 {id:"iconic-fouter",n:"Φούτερ ICONIC",c:"top",b:"Casual chic",p:34.9,d:"Λευκό φούτερ με στάμπα, χαλαρή γραμμή και ρίμπα στα μανίκια. Με φαρδύ τζιν και sneakers.",mat:"Βαμβάκι, πολυέστερ",fit:"Oversized.",cols:[["Λευκό",["i25~50,24,1.9","i25"]]],sz:["One size"]}
];
const P = [...store.get("custom", []), ...BASE];
const byId = id => P.find(x => x.id === id);
const photos = (p, ci = 0) => { const c = p.cols[ci]; return (c && c[1].length) ? c[1] : p.cols[0][1]; };
const src = f => f.startsWith("data:") ? f : `img/${f}.jpg`;
const pic = (ref, alt = "", lazy = true) => { const [f, crop] = ref.split("~"); if(!crop) return `<img src="${src(f)}" alt="${esc(alt)}"${lazy?' loading="lazy"':""}>`; const [x, y, s] = crop.split(","); return `<img src="${src(f)}" alt="${esc(alt)}"${lazy?' loading="lazy"':""} style="object-position:${x}% ${y}%;transform:scale(${s});transform-origin:${x}% ${y}%">`; };
const base0 = r => r.split("~")[0];
const gallery = (p, ci) => { const L = photos(p, ci); const g = [...L]; if(g.length < 3){ g.push(base0(L[0]) + "~50,30,1.9"); } if(g.length < 3){ g.push(base0(L[0]) + "~50,72,1.7"); } return g; };
const sw = n => `background:${HEX[n] || "#ccc"}`;
const price = p => p.was ? `<s>${eur(p.was)}</s><span class="sale">${eur(p.p)}</span>` : eur(p.p);
const isNew = p => p.nw || p.custom;

/* ---------- εικονίδια ---------- */
const ic = {
 bag:`<svg viewBox="0 0 24 24"><path d="M5 8h14l-1.2 12.5H6.2z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/></svg>`,
 heart:`<svg viewBox="0 0 24 24"><path d="M12 20s-7.5-4.6-7.5-10.2A4.1 4.1 0 0 1 12 7.4a4.1 4.1 0 0 1 7.5 2.4C19.5 15.4 12 20 12 20z"/></svg>`,
 search:`<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.3-4.3"/></svg>`,
 box:`<svg viewBox="0 0 24 24"><path d="M3.5 7.5 12 3l8.5 4.5v9L12 21l-8.5-4.5z"/><path d="M3.5 7.5 12 12l8.5-4.5M12 12v9"/></svg>`,
 swap:`<svg viewBox="0 0 24 24"><path d="M4 8h14l-3-3M20 16H6l3 3"/></svg>`,
 store:`<svg viewBox="0 0 24 24"><path d="M4 9.5V20h16V9.5M3 9.5 5 4h14l2 5.5c0 1.4-1.2 2.5-2.6 2.5S16 10.9 16 9.5c0 1.4-1.2 2.5-2.6 2.5h-2.8C9.2 12 8 10.9 8 9.5 8 10.9 6.8 12 5.4 12S3 10.9 3 9.5z"/><path d="M10 20v-5h4v5"/></svg>`,
 card:`<svg viewBox="0 0 24 24"><rect x="3" y="5.5" width="18" height="13" rx="1.5"/><path d="M3 10h18M7 15h4"/></svg>`,
 dm:`<svg viewBox="0 0 24 24"><path d="M4 12a8 8 0 1 1 3.3 6.5L4 19.5l1-3.2A7.9 7.9 0 0 1 4 12z"/><path d="m8 13.5 3-3 2.2 2 3-3"/></svg>`,
 play:`<svg viewBox="0 0 24 24"><path d="M8 5.5v13l10.5-6.5z"/></svg>`,
 g2:`<svg viewBox="0 0 24 24"><rect x="3" y="3" width="8" height="18"/><rect x="13" y="3" width="8" height="18"/></svg>`,
 g4:`<svg viewBox="0 0 24 24"><rect x="2" y="3" width="4" height="18"/><rect x="7.3" y="3" width="4" height="18"/><rect x="12.6" y="3" width="4" height="18"/><rect x="18" y="3" width="4" height="18"/></svg>`
};

/* ---------- header / footer ---------- */
const NAV = [["shop.html?col=new","Νέες αφίξεις","new"],["shop.html?c=gouna","Γούνες","gouna"],["shop.html","Ρούχα","shop"],["shop.html?col=party","Γιορτές","party","hot"],["outfits.html","Looks","outfits"],["giftcard.html","Δωροκάρτα","gift"]];
const qs0 = new URLSearchParams(location.search), here = PAGE === "shop" ? (qs0.get("col") || (qs0.get("c")==="gouna"?"gouna":"shop")) : PAGE;
const annT = `<span><b>Δωρεάν αποστολή</b> για αγορές άνω των 60 €</span><span><b>Affordable luxury</b> από το 2006</span><span><b>-10%</b> στην πρώτη σου παραγγελία με εγγραφή στο newsletter</span><span>Παραλαβή από το κατάστημα στις <b>Αχαρνές</b></span>`;
const SHOP = PAGE !== "admin";
if(SHOP) document.body.insertAdjacentHTML("afterbegin", `
<div class="ann" role="note"><div class="tr">${annT}${annT}${annT}${annT}</div></div>
<header class="hdr"><div class="wrap">
  <div style="display:flex;align-items:center"><button class="burger" id="burger" aria-label="Μενού"><span></span><span></span><span></span></button><nav>${NAV.slice(0,5).map(([h,t,k,c])=>`<a href="${h}" class="${k===here?"on":""} ${c||""}">${t}</a>`).join("")}</nav></div>
  <a class="logo" href="demo.html" aria-label="Show Room by Matina, αρχική"><b>Show Room</b><small>by Matina</small></a>
  <div class="r"><button class="ic" id="srchBtn" aria-label="Αναζήτηση">${ic.search}</button><button class="ic" id="favBtn" aria-label="Αγαπημένα">${ic.heart}<i id="favN"></i></button><button class="ic" id="cartBtn" aria-label="Καλάθι">${ic.bag}<i id="cartN"></i></button></div>
</div></header>
<div class="mmenu" id="mmenu"><button class="x" id="mx" aria-label="Κλείσιμο">×</button><div class="wrap">
  ${NAV.map(([h,t])=>`<a class="l" href="${h}">${t}</a>`).join("")}
  <div style="margin-top:20px">${Object.entries(CAT).map(([k,v])=>`<a class="s" href="shop.html?c=${k}">${v}</a>`).join("")}<a class="s" href="info.html">Αποστολές & αλλαγές</a><a class="s" href="info.html#store">Το κατάστημα</a><a class="s" href="info.html#try">Κράτηση για δοκιμή</a><a class="s" href="${IG}" target="_blank" rel="noopener">Instagram</a></div>
</div></div>
<div class="srch" id="srch" role="dialog" aria-label="Αναζήτηση"><div class="wrap"><div class="in">${ic.search.replace("<svg",'<svg style="width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:1.4"')}<input id="sq" placeholder="Τι ψάχνεις;" autocomplete="off"><button class="x" id="sx" aria-label="Κλείσιμο">×</button></div>
  <div class="sg">${["Γούνα","Λεοπάρ","Teddy","Πλεκτό","Σετ","Χρυσό"].map(s=>`<button type="button" data-sg="${s}">${s}</button>`).join("")}</div><div class="res" id="sres"></div></div></div>`);
if(SHOP) document.body.insertAdjacentHTML("beforeend", `
<section class="nl"><div class="wrap"><p class="up">Show Room list</p><h2 style="margin-top:12px">-10% στην πρώτη σου παραγγελία</h2><p>Μαθαίνεις πρώτη για τις νέες αφίξεις, πριν ανέβουν στο Instagram και πριν τελειώσουν τα νούμερα.</p><form id="news"><input type="email" required placeholder="Το email σου" aria-label="Email"><button class="btn" style="height:52px">Εγγραφή</button></form></div></section>
<footer class="foot"><div class="wrap"><div class="g">
  <div><a class="logo" href="demo.html"><b>Show Room</b><small>by Matina</small></a><p style="margin-top:18px;max-width:320px">Affordable luxury από το 2006. Αθηνών 2, Αχαρνές 136 75. Αποστολή σε όλη την Ελλάδα και την Κύπρο.</p>
   <div class="pay"><span>Visa</span><span>Mastercard</span><span>Apple Pay</span><span>Google Pay</span><span>IRIS</span><span>Αντικαταβολή</span><span>ACS</span><span>Box Now</span></div></div>
  <div><h4>Κατάστημα</h4><ul><li><a href="shop.html?col=new">Νέες αφίξεις</a></li>${Object.entries(CAT).map(([k,v])=>`<li><a href="shop.html?c=${k}">${v}</a></li>`).join("")}<li><a href="giftcard.html">Δωροκάρτα</a></li></ul></div>
  <div><h4>Βοήθεια</h4><ul><li><a href="info.html#ship">Αποστολή & πληρωμή</a></li><li><a href="info.html#world">Αποστολές εξωτερικού</a></li><li><a href="info.html#returns">Αλλαγές & επιστροφές</a></li><li><a href="info.html#size">Οδηγός μεγεθών</a></li><li><a href="info.html#faq">Συχνές ερωτήσεις</a></li></ul></div>
  <div><h4>Show Room</h4><ul><li><a href="info.html#store">Το κατάστημα στις Αχαρνές</a></li><li><a href="info.html#try">Κράτηση για δοκιμή</a></li><li><a href="tel:+306978274919">697 827 4919</a></li><li><a href="${VIBER}">Viber 697 827 4919</a></li><li><a href="${IG}" target="_blank" rel="noopener">Instagram</a></li><li><a href="admin.html">Διαχείριση</a></li></ul></div>
</div><div class="b"><span>© ${new Date().getFullYear()} Show Room by Matina · Αχαρνές · <a href="info.html#returns">Όροι χρήσης</a></span><span>Demo από <a href="https://opensite.gr" target="_blank" rel="noopener">OpenSite</a> · ενδεικτικές τιμές και φωτογραφίες</span></div></div></footer>
<div class="mbar"><a class="btn btn-o" href="shop.html">Κατάστημα</a><button class="btn" id="mCart">Καλάθι · <span id="mCartN">0</span></button></div>`);
document.body.insertAdjacentHTML("beforeend", `<div class="scrim" id="scrim"></div><aside class="drawer" id="drawer" aria-modal="true" role="dialog"><div class="dr-head"><h3 id="drT"></h3><button id="drX" aria-label="Κλείσιμο">×</button></div><div class="dr-body" id="drBody"></div></aside>
<div class="lb" id="lb"><button class="x" id="lbX" aria-label="Κλείσιμο">×</button><img id="lbImg" alt=""></div><div class="toast" id="toast" role="status"></div>`);

const toast = t => { const el = $("#toast"); el.textContent = t; el.classList.add("on"); clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove("on"), 2600); };
const io = new IntersectionObserver(e => e.forEach(x => { if(x.isIntersecting){ x.target.classList.add("in"); io.unobserve(x.target); } }), {threshold:.06});
const reveal = () => $$(".rv:not(.in)").forEach(e => io.observe(e));
function openDr(title, html, bind){ $("#drT").textContent = title; $("#drBody").innerHTML = html; $("#drawer").classList.add("on"); $("#scrim").classList.add("on"); document.body.style.overflow = "hidden"; bind && bind($("#drBody")); }
function closeDr(){ $("#drawer").classList.remove("on"); $("#scrim").classList.remove("on"); document.body.style.overflow = ""; }
const mm = $("#mmenu") || document.createElement("div");
if(SHOP){ $("#burger").onclick = () => mm.classList.add("on"); $("#mx").onclick = () => mm.classList.remove("on"); }
$("#drX").onclick = closeDr; $("#scrim").onclick = () => { closeDr(); const sr = $("#srch"); sr && sr.classList.remove("on"); };
$("#lbX").onclick = () => $("#lb").classList.remove("on"); $("#lb").onclick = () => $("#lb").classList.remove("on");
addEventListener("keydown", e => { if(e.key === "Escape"){ closeDr(); $("#lb").classList.remove("on"); mm.classList.remove("on"); const sr = $("#srch"); sr && sr.classList.remove("on"); $("#scrim").classList.remove("on"); } });
document.addEventListener("click", e => { const z = e.target.closest(".zoom"); if(!z) return; const im = z.querySelector("img"); if(!im) return; $("#lbImg").src = im.src; $("#lbImg").alt = im.alt; $("#lb").classList.add("on"); });
if(SHOP) $("#news").onsubmit = e => { e.preventDefault(); store.set("nl", 1); toast("Καλώς ήρθες! Ο κωδικός σου: MATINA10"); e.target.reset(); };

/* ---------- αναζήτηση ---------- */
const norm = s => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
const find = q => { const w = norm(q).split(/\s+/).filter(Boolean); return P.filter(p => { const h = norm(`${p.n} ${CAT[p.c]} ${p.b} ${p.cols.map(c=>c[0]).join(" ")} ${p.d}`); return w.every(x => h.includes(x.slice(0, Math.max(3, x.length - 2)))); }); };
const drawS = () => { const q = $("#sq").value.trim(); const L = q ? find(q) : P.filter(isNew).slice(0, 6);
  $("#sres").innerHTML = (q ? `<p class="small" style="grid-column:1/-1">${L.length} αποτελέσματα · <a class="lnk" href="shop.html?q=${encodeURIComponent(q)}">Δες τα όλα</a></p>` : `<p class="small" style="grid-column:1/-1">Μόλις ήρθαν</p>`) + L.slice(0, 6).map(p => `<a href="product.html?id=${p.id}">${pic(photos(p)[0], p.n)}<span>${p.n}<br><b>${eur(p.p)}</b></span></a>`).join(""); };
if(SHOP){ $("#srchBtn").onclick = () => { $("#srch").classList.add("on"); $("#scrim").classList.add("on"); drawS(); setTimeout(() => $("#sq").focus(), 80); };
$("#sx").onclick = () => { $("#srch").classList.remove("on"); $("#scrim").classList.remove("on"); };
$("#sq").oninput = drawS; $("#sq").onkeydown = e => { if(e.key === "Enter" && $("#sq").value.trim()) location.href = "shop.html?q=" + encodeURIComponent($("#sq").value.trim()); };
$(".sg").onclick = e => { const b = e.target.closest("[data-sg]"); if(b){ $("#sq").value = b.dataset.sg; drawS(); } }; }

/* ---------- state ---------- */
let cart = store.get("cart", []), favs = store.get("favs", []);
const lineP = i => i.gift ? i.amt : byId(i.id) ? byId(i.id).p : 0;
cart = cart.filter(i => i.gift || byId(i.id));
const badge = () => { if(!SHOP) return; const n = cart.reduce((a,b)=>a+b.q,0); $("#cartN").textContent = n || ""; $("#mCartN").textContent = n; $("#favN").textContent = favs.length || ""; };
const saveCart = () => { store.set("cart", cart); badge(); };
const sub = () => cart.reduce((a,i)=>a+lineP(i)*i.q,0);
const toggleFav = id => { favs = favs.includes(id) ? favs.filter(x=>x!==id) : [...favs, id]; store.set("favs", favs); badge(); $$(`[data-fav="${id}"]`).forEach(b=>b.classList.toggle("on", favs.includes(id))); toast(favs.includes(id) ? "Αποθηκεύτηκε στα αγαπημένα" : "Αφαιρέθηκε από τα αγαπημένα"); };
const addToCart = (id, col, size, q = 1) => { const ex = cart.find(i=>!i.gift&&i.id===id&&i.col===col&&i.size===size); if(ex) ex.q += q; else cart.push({id,col,size,q}); saveCart(); };

/* ---------- κάρτα προϊόντος ---------- */
const card = p => { const L = photos(p), alt2 = L[1] || (base0(L[0]) + "~50,34,1.7"); const tag = p.was ? `<span class="tag pk">-${Math.round((1-p.p/p.was)*100)}%</span>` : p.t ? `<span class="tag ${p.t==="Γιορτές"?"dk":p.t==="Τελευταία"?"pk":""}">${p.t}</span>` : "";
  return `<article class="pc rv">
  <a class="im" href="product.html?id=${p.id}">${tag}${pic(L[0], p.n)}${pic(alt2, "")}</a>
  <button class="fav ${favs.includes(p.id)?"on":""}" data-fav="${p.id}" aria-label="Αγαπημένο">${ic.heart}</button>
  <div class="qs"><p>Γρήγορη προσθήκη</p><div>${p.sz.map(s=>`<button type="button" data-qa="${p.id}" data-s="${s}" ${(p.out||[]).includes(s)?'disabled style="opacity:.35;text-decoration:line-through"':""}>${s}</button>`).join("")}</div></div>
  <p class="br">${p.b}</p><div class="meta" style="margin-top:3px"><a href="product.html?id=${p.id}">${p.n}</a><span class="pr">${price(p)}</span></div>
  ${p.cols.length>1?`<div class="dots">${p.cols.map(c=>`<i style="${sw(c[0])}" title="${c[0]}"></i>`).join("")}</div>`:""}</article>`; };
document.addEventListener("click", e => {
  const f = e.target.closest("[data-fav]"); if(f){ e.preventDefault(); toggleFav(f.dataset.fav); return; }
  const q = e.target.closest("[data-qa]"); if(q){ const p = byId(q.dataset.qa); addToCart(p.id, p.cols[0][0], q.dataset.s); toast(`${p.n} · ${q.dataset.s} στο καλάθι`); openCart(); }
});

/* ---------- καλάθι & ταμείο ---------- */
const FREE = 60;
const SHIP = {acs:["ACS στην πόρτα σου","1-2 εργάσιμες σε όλη την Ελλάδα",3.5],boxnow:["Box Now locker","Παραλαβή από locker κοντά σου",2.5],store:["Παραλαβή από το κατάστημα","Αχαρνές, έτοιμο την ίδια μέρα",0],world:["Κύπρος","Courier, 3-5 εργάσιμες",12]};
const PAY = {card:["Κάρτα","Visa, Mastercard, Apple Pay, Google Pay",0],iris:["IRIS","Από την εφαρμογή της τράπεζάς σου",0],cod:["Αντικαταβολή","Πληρώνεις όταν το παραλάβεις, μόνο στην Ελλάδα",2]};
let co = {ship:"acs", pay:"card", step:1, code:""};
const LOCK = ["Αχαρνές · Πλατεία Αγίου Βλασίου","Αχαρνές · Λ. Φιλαδελφείας","Θρακομακεδόνες · Κέντρο","Άνω Λιόσια · Πλατεία","Μεταμόρφωση · Κέντρο","Αθήνα · Ομόνοια","Πειραιάς · Πασαλιμάνι","Θεσσαλονίκη · Αριστοτέλους"];
const disc = () => co.code === "MATINA10" ? Math.round(cart.filter(i=>!i.gift).reduce((a,i)=>a+lineP(i)*i.q,0)*10)/100 : 0;
const shipCost = () => { if(cart.every(i=>i.gift)) return 0; const c = SHIP[co.ship][2]; if(co.ship === "world") return sub() >= 150 ? 0 : c; return sub() >= FREE ? 0 : c; };
const totals = () => { const s = sub(), d = disc(), sh = shipCost(), cod = co.ship === "world" ? 0 : PAY[co.pay][2]; return {s,d,sh,cod,t:s-d+sh+cod}; };
function openCart(){ co.step = 1; openDr("Καλάθι", cartHTML(), bindCart); }
const lineImg = i => i.gift ? `<div style="width:82px;aspect-ratio:3/4;background:${i.dsg==="k"?"var(--ink)":i.dsg==="w"?"#fff;box-shadow:inset 0 0 0 1px var(--line)":"var(--blush)"};display:grid;place-items:center;font:400 15px/1 var(--disp);letter-spacing:.08em;color:${i.dsg==="k"?"var(--gold)":"var(--ink)"}">SR</div>` : pic(photos(byId(i.id), Math.max(0, byId(i.id).cols.findIndex(c=>c[0]===i.col)))[0]);
const cartHTML = () => {
  if(!cart.length) return `<div class="done"><h3>Το καλάθι σου είναι άδειο</h3><p class="small">Ρίξε μια ματιά στις νέες αφίξεις.</p><a class="btn" style="margin-top:20px" href="shop.html?col=new">Νέες αφίξεις</a></div>`;
  const T = totals();
  if(co.step === 1) return `<div class="prog">${T.s >= FREE ? "Έχεις <b>δωρεάν αποστολή</b> σε όλη την Ελλάδα." : `Πρόσθεσε <b>${eur(Math.round((FREE-T.s)*100)/100)}</b> ακόμα για δωρεάν αποστολή.`}<div class="b"><i style="width:${Math.min(100, T.s/FREE*100)}%"></i></div></div>` + cart.map((i,k)=>{ const p = i.gift ? null : byId(i.id); return `<div class="ci">${lineImg(i)}<div>${i.gift?`Δωροκάρτα Show Room<small>Για: ${esc(i.to||"—")}</small>`:`<a href="product.html?id=${p.id}">${p.n}</a><small>${i.col} · ${i.size}</small>`}<div class="q"><button data-dq="${k}" aria-label="Λιγότερα">−</button>${i.q}<button data-iq="${k}" aria-label="Περισσότερα">+</button></div></div><div style="text-align:right">${eur(lineP(i)*i.q)}<br><button class="rm" data-rm="${k}">Αφαίρεση</button></div></div>`; }).join("") +
   `<div style="margin-top:18px"><div class="sumr"><span>Υποσύνολο</span><span>${eur(T.s)}</span></div><div class="sumr"><span>Αποστολή</span><span>${T.s >= FREE ? "Δωρεάν" : "από 2,50 €"}</span></div><div class="sumr t"><span>Σύνολο</span><span>${eur(T.s)}</span></div></div>
   <button class="btn" style="width:100%;margin-top:18px" id="goCo">Ταμείο</button><p class="small" style="text-align:center;margin-top:12px">Αλλαγή μεγέθους ή επιστροφή μέσα σε 14 ημέρες.</p><div class="paylogos" style="justify-content:center">${["Visa","Mastercard","Apple Pay","IRIS","Αντικαταβολή","Box Now"].map(x=>`<span>${x}</span>`).join("")}</div>`;
  const opt = (name, obj, cur) => `<div class="opts">${Object.entries(obj).map(([k,[n,d,c]])=>`<label><input type="radio" name="${name}" value="${k}" ${cur===k?"checked":""}><span>${n}<small>${d}</small></span><em>${name==="ship"?(k==="world"?(sub()>=150?"Δωρεάν":"+"+eur(c)):(c&&sub()<FREE?"+"+eur(c):"Δωρεάν")):(c?"+"+eur(c):"")}</em></label>`).join("")}</div>`;
  return `<button class="small" id="back" style="text-decoration:underline">← Πίσω στο καλάθι</button>
   <p class="stepn">1 · Στοιχεία</p>
   <label class="field"><span>Email</span><input id="ce" type="email" autocomplete="email" value="${esc(store.get("me",{}).e||"")}"></label>
   <div class="two"><label class="field"><span>Ονοματεπώνυμο</span><input id="cn" autocomplete="name" value="${esc(store.get("me",{}).n||"")}"></label><label class="field"><span>Κινητό</span><input id="cm" inputmode="tel" autocomplete="tel" value="${esc(store.get("me",{}).m||"")}"></label></div>
   <p class="stepn">2 · Παράδοση</p>${opt("ship", SHIP, co.ship)}
   ${co.ship==="boxnow"?`<label class="field"><span>Locker Box Now</span><select id="ca">${LOCK.map(l=>`<option>${l}</option>`).join("")}</select></label>`:co.ship==="acs"?`<label class="field"><span>Διεύθυνση, Τ.Κ., πόλη</span><input id="ca" autocomplete="street-address"></label>`:co.ship==="world"?`<div class="two"><label class="field"><span>Χώρα</span><select id="cc">${["Κύπρος","Γερμανία","Ηνωμένο Βασίλειο","Βέλγιο","Ολλανδία","Ελβετία","Σουηδία","ΗΠΑ","Αυστραλία"].map(c=>`<option>${c}</option>`).join("")}</select></label><label class="field"><span>Διεύθυνση, πόλη, Τ.Κ.</span><input id="ca" autocomplete="street-address"></label></div><p class="small" style="margin-bottom:6px">Δωρεάν αποστολή στο εξωτερικό για αγορές άνω των 150 €. Για χώρες εκτός ΕΕ ενδέχεται να υπάρχουν τελωνειακά τέλη.</p>`:`<input type="hidden" id="ca" value="Κατάστημα"><p class="small" style="margin-bottom:6px">Θα σου στείλουμε SMS μόλις είναι έτοιμη η παραγγελία σου.</p>`}
   <p class="stepn">3 · Πληρωμή</p>${opt("pay", co.ship==="world" ? {card:PAY.card} : PAY, co.ship==="world" ? "card" : co.pay)}
   <div style="display:flex;gap:8px;margin:16px 0 6px"><input id="code" placeholder="Κωδικός έκπτωσης" value="${co.code}" style="flex:1;height:44px;padding:0 12px;box-shadow:inset 0 0 0 1px var(--line2);background:#fff;text-transform:uppercase"><button class="btn btn-o" style="height:44px;padding:0 16px" id="codeBtn" type="button">Εφαρμογή</button></div>
   ${store.get("nl",0)&&!co.code?`<p class="small">Έχεις κωδικό από το newsletter: <button class="lnk" id="useCode">MATINA10</button></p>`:""}
   <div style="margin-top:12px"><div class="sumr"><span>Προϊόντα</span><span>${eur(T.s)}</span></div>${T.d?`<div class="sumr d"><span>Κωδικός MATINA10 (-10%)</span><span>−${eur(T.d)}</span></div>`:""}<div class="sumr"><span>Αποστολή</span><span>${T.sh?eur(T.sh):"Δωρεάν"}</span></div>${T.cod?`<div class="sumr"><span>Αντικαταβολή</span><span>${eur(T.cod)}</span></div>`:""}<div class="sumr t"><span>Σύνολο</span><span>${eur(T.t)}</span></div></div>
   <p class="err" id="cerr"></p><button class="btn" style="width:100%" id="place">${co.pay==="card"?"Πληρωμή "+eur(T.t):co.pay==="iris"?"Πληρωμή με IRIS":"Ολοκλήρωση παραγγελίας"}</button>
   <p class="small" style="text-align:center;margin-top:10px">${co.pay==="card"?"Ασφαλής πληρωμή μέσω τράπεζας. Δεν αποθηκεύουμε στοιχεία κάρτας.":"Θα λάβεις email επιβεβαίωσης με τον αριθμό παραγγελίας."}</p>`; };
const bindCart = b => {
  b.onclick = e => { const t = e.target;
    const dq = t.closest("[data-dq]"), iq = t.closest("[data-iq]"), rm = t.closest("[data-rm]");
    if(dq){ const k = +dq.dataset.dq; cart[k].q--; if(!cart[k].q) cart.splice(k,1); saveCart(); b.innerHTML = cartHTML(); }
    if(iq){ cart[+iq.dataset.iq].q++; saveCart(); b.innerHTML = cartHTML(); }
    if(rm){ cart.splice(+rm.dataset.rm,1); saveCart(); b.innerHTML = cartHTML(); }
    if(t.closest("#goCo")){ co.step = 2; $("#drT").textContent = "Ταμείο"; b.innerHTML = cartHTML(); b.scrollTop = 0; }
    if(t.closest("#back")){ co.step = 1; $("#drT").textContent = "Καλάθι"; b.innerHTML = cartHTML(); }
    if(t.closest("#useCode")){ co.code = "MATINA10"; b.innerHTML = cartHTML(); toast("Ο κωδικός εφαρμόστηκε"); }
    if(t.closest("#codeBtn")){ const v = $("#code").value.trim().toUpperCase(); if(v === "MATINA10"){ co.code = v; b.innerHTML = cartHTML(); toast("Ο κωδικός εφαρμόστηκε"); } else { $("#cerr").textContent = "Ο κωδικός δεν ισχύει."; } }
    if(t.closest("#place")){ const n = $("#cn").value.trim(), m = $("#cm").value, em = $("#ce").value.trim(), a = $("#ca").value.trim();
      if(!n || m.replace(/\D/g,"").length < 10 || !/^\S+@\S+\.\S+$/.test(em) || !a){ $("#cerr").textContent = "Συμπλήρωσε email, ονοματεπώνυμο, κινητό και διεύθυνση ή locker."; return; }
      store.set("me", {n, m, e:em});
      const T = totals(), no = "SRM-" + (21872 + Math.floor(Math.random()*40));
      const orders = store.get("orders", []); orders.unshift({no, n, t:Math.round(T.t*100)/100, items:cart.reduce((a,i)=>a+i.q,0), pay:co.pay, ship:co.ship, d:Date.now(), first:(cart.find(i=>!i.gift)||{}).id||null}); store.set("orders", orders);
      const pay = co.pay === "iris" ? `<p class="small" style="margin-top:14px">Άνοιξε την εφαρμογή της τράπεζάς σου και πλήρωσε με IRIS στο <b>Show Room by Matina</b> με αιτιολογία <b>${no}</b>.</p>` : "";
      cart = []; saveCart(); co = {ship:"acs", pay:"card", step:1, code:""};
      b.innerHTML = `<div class="done"><p class="up">Παραγγελία ${no}</p><h3>Ευχαριστούμε, ${esc(n.split(" ")[0])}!</h3><p class="small">Σου στείλαμε email επιβεβαίωσης στο ${esc(em)}. Μόλις φύγει το δέμα θα πάρεις SMS με τον κωδικό παρακολούθησης. Θες να ρωτήσεις κάτι; Γράψε μας στο Viber.</p>${pay}<a class="btn btn-o" style="margin-top:22px" href="shop.html">Συνέχεια αγορών</a></div>`; }
  };
  b.onchange = e => { if(e.target.name === "pay" || e.target.name === "ship"){ const keep = {e:$("#ce").value, n:$("#cn").value, m:$("#cm").value}; store.set("me", keep); co[e.target.name] = e.target.value; if(co.ship === "world") co.pay = "card"; b.innerHTML = cartHTML(); } };
};
if(SHOP){ $("#cartBtn").onclick = openCart; $("#mCart").onclick = openCart; }
if(SHOP) $("#favBtn").onclick = () => openDr("Αγαπημένα", favs.length ? `<div class="grid" style="grid-template-columns:1fr 1fr;gap:24px 10px">${favs.filter(byId).map(id=>card(byId(id))).join("")}</div>` : `<div class="done"><h3>Δεν έχεις αγαπημένα ακόμα</h3><p class="small">Πάτα την καρδιά σε ό,τι σου αρέσει και θα το βρίσκεις εδώ, ακόμα κι αν κλείσεις τη σελίδα.</p></div>`, b => $$(".rv", b).forEach(x => x.classList.add("in")));

/* ---------- reels ---------- */
const REELS = [
 ["i33","Η μαύρη γούνα που ρωτήσατε όλες","mavri-gouna,set-strass,zaketa-strass"],
 ["i22","Λεοπάρ, δύο τρόποι","leopard-gouna,leopard-jacket,barrel-jean"],
 ["i19","Χιόνι και teddy","teddy-kouk,teddy-roua,barrel-jean"],
 ["i28","Χρυσό για το ρεβεγιόν","xryso-sakaki,set-strass,mavri-gouna"],
 ["i40","Διπλής όψης: καφέ ή ρουά;","bomber-diplo,zaketa-strass,barrel-jean"],
 ["i05","Βελούδο, κέντημα, γούνα","veloudo-kentima,kafe-palto,kokkino-dermatino"]
];
const reelHTML = () => REELS.map(([im,t,ids],i)=>`<button class="reel rv" type="button" data-reel="${i}">${pic(im, t)}<span class="v">${ic.play} Reel</span><span class="c">${t}<small>${ids.split(",").length} κομμάτια · Δες τα</small></span></button>`).join("");
document.addEventListener("click", e => { const r = e.target.closest("[data-reel]"); if(!r) return; const [im, t, ids] = REELS[+r.dataset.reel];
  openDr("Από το reel", `<div style="display:grid;grid-template-columns:110px 1fr;gap:14px;align-items:end;margin-bottom:20px"><div style="aspect-ratio:9/16;overflow:hidden">${pic(im)}</div><div><p class="up" style="color:var(--mute)">@showroom_matina</p><p style="font:400 24px/1.15 var(--disp);margin-top:6px">${t}</p></div></div><div class="grid" style="grid-template-columns:1fr 1fr;gap:24px 10px">${ids.split(",").map(id=>card(byId(id))).join("")}</div>`, b => $$(".rv", b).forEach(x => x.classList.add("in"))); });

/* ---------- πρόσφατα ---------- */
const seen = store.get("seen", []).filter(byId);

/* =============== σελίδες =============== */
if(PAGE === "home"){
  $("#cats").innerHTML = [["gouna","i31","Γούνες"],["jacket","i12","Jackets & παλτά"],["plekta","i06","Πλεκτά"],["set","i41","Σετ"],["sakaki","i26","Σακάκια"],["jean","i25","Jean"]].map(([k,im,t])=>`<a class="rv" href="shop.html?c=${k}"><div class="im">${pic(im, t)}</div><span>${t}<small>${P.filter(p=>p.c===k).length}</small></span></a>`).join("");
  $("#occ").innerHTML = [["Statement","i05","Κομμάτια που ξεχωρίζουν"],["Casual chic","i00","Τζιν, teddy & sneakers"],["Βραδινό","i28","Ρεβεγιόν & έξοδοι"],["Κάθε μέρα","i43","Γραφείο & καφές"]].map(([b,im,sm])=>`<a class="rv" href="shop.html?b=${encodeURIComponent(b)}">${pic(im, b)}<span>${b}<small>${sm} · ${P.filter(p=>p.b===b).length} κομμάτια</small></span></a>`).join("");
  $("#newIn").innerHTML = P.filter(isNew).map(card).join("");
  $("#best").innerHTML = ["mavri-gouna","leopard-jacket","kokkino-dermatino","teddy-roua"].map(id=>card(byId(id))).join("");
  $("#reels").innerHTML = reelHTML();
  $("#girls").innerHTML = [["i02","teddy-roua"],["i13","kafe-palto"],["i17","leopard-jacket"],["i20","teddy-kouk"],["i22","leopard-gouna"],["i29","xryso-sakaki"],["i34","mavri-gouna"],["i39","bomber-diplo"],["i42","zaketa-strass"],["i10","kapa-plekti"]].map(([im,id])=>`<a href="product.html?id=${id}">${pic(im, byId(id).n)}<span>${byId(id).n}</span></a>`).join("");
  $$("[data-rail]").forEach(b => b.onclick = () => { const r = $("#" + b.dataset.rail); r.scrollBy({left:(b.dataset.dir==="1"?1:-1)*r.clientWidth*.8, behavior:"smooth"}); });
  if(seen.length > 1){ $("#seenS").hidden = false; $("#seen").innerHTML = seen.slice(0,8).map(id=>card(byId(id))).join(""); }
}

if(PAGE === "shop"){
  const qs = new URLSearchParams(location.search);
  let f = {c:qs.get("c")||"all", col:qs.get("col")||null, b:qs.get("b")?[qs.get("b")]:[], clr:[], sz:[], max:200, sort:"rec", q:qs.get("q")||""};
  const cols = [...new Set(P.flatMap(p=>p.cols.map(c=>c[0])))];
  const SZ = ["XS","S","M","L","XL","S/M","M/L","One size"];
  const list = () => { let L = P.filter(p => (f.c==="all"||p.c===f.c) && (!f.col||(f.col==="new"?isNew(p):f.col==="party"?p.pt:p.was)) && (!f.b.length||f.b.includes(p.b)) && (!f.clr.length||p.cols.some(c=>f.clr.includes(c[0]))) && (!f.sz.length||p.sz.some(s=>f.sz.includes(s)&&!(p.out||[]).includes(s))) && p.p <= f.max);
    if(f.q){ const F = find(f.q); L = L.filter(p => F.includes(p)); }
    if(f.sort==="lo") L = [...L].sort((a,b)=>a.p-b.p); if(f.sort==="hi") L = [...L].sort((a,b)=>b.p-a.p); if(f.sort==="new") L = [...L].sort((a,b)=>(isNew(b)?1:0)-(isNew(a)?1:0));
    return L; };
  const nF = () => f.b.length + f.clr.length + f.sz.length + (f.max<200?1:0);
  const drawHead = () => { const t = f.q ? `«${f.q}»` : f.col ? COLL[f.col] : f.c!=="all" ? CAT[f.c] : f.b.length===1 ? f.b[0] : "Όλα τα κομμάτια";
    document.title = t.replace(/[«»]/g,"") + " · Show Room by Matina";
    $("#title").textContent = t;
    $("#crumb").innerHTML = `<a href="demo.html">Αρχική</a> / <a href="shop.html">Ρούχα</a>${f.c!=="all"||f.col?" / "+(f.col?COLL[f.col]:CAT[f.c]):""}`;
    $("#intro").textContent = f.col==="party" ? "Γούνες, χρυσό, στρας και κόκκινο. Ό,τι χρειάζεσαι για τα τραπέζια, τα πάρτι και το ρεβεγιόν, με παράδοση πριν τις γιορτές." : f.col==="new" ? "Ό,τι μπήκε στο κατάστημα τις τελευταίες μέρες. Τα περισσότερα τα είδες ήδη στα reels μας." : f.col==="sale" ? "Λίγα κομμάτια σε καλύτερη τιμή, μέχρι να τελειώσουν." : f.c==="gouna" ? "Οικολογικές γούνες σε μαύρο, καφέ και λεοπάρ. Μακριές, κοντές και διπλής όψης, σε λίγα κομμάτια από την καθεμία." : f.b.length===1 && f.c==="all" ? ({"Statement":"Τα κομμάτια που κάνουν όλο το outfit μόνα τους.","Casual chic":"Teddy, τζιν και φούτερ, με κάτι που ξεχωρίζει.","Βραδινό":"Χρυσό, στρας και μαύρο για τα βράδια που μετράνε.","Κάθε μέρα":"Παλτά, πλεκτά και τζιν για το γραφείο και τον καφέ."})[f.b[0]] : "Γυναικεία ρούχα από το κατάστημά μας στις Αχαρνές. Νέα κομμάτια κάθε εβδομάδα, σε λίγα τεμάχια από το καθένα.";
    $("#chips").innerHTML = `<a href="shop.html" class="${f.c==="all"&&!f.col?"on":""}">Όλα <small>${P.length}</small></a>` + Object.entries(COLL).map(([k,v])=>`<button type="button" data-col="${k}" class="${f.col===k?"on":""}">${v}</button>`).join("") + Object.entries(CAT).map(([k,v])=>`<button type="button" data-c="${k}" class="${f.c===k?"on":""}">${v} <small>${P.filter(p=>p.c===k).length}</small></button>`).join(""); };
  const drawG = () => { const L = list(); $("#cnt").textContent = L.length + (L.length===1?" προϊόν":" προϊόντα"); $("#fN").textContent = nF() || "";
    $("#grid").innerHTML = L.length ? L.map(card).join("") : `<p class="empty">Δεν βρήκαμε κάτι με αυτά τα φίλτρα.<br><button class="lnk" style="margin-top:10px" id="clr">Καθαρισμός φίλτρων</button></p>`; reveal(); };
  $("#chips").onclick = e => { const c = e.target.closest("[data-c]"), k = e.target.closest("[data-col]"); if(c){ f.c = f.c===c.dataset.c ? "all" : c.dataset.c; f.col = null; } if(k){ f.col = f.col===k.dataset.col ? null : k.dataset.col; f.c = "all"; } if(c||k){ const u = new URL(location); u.search = f.col ? "?col="+f.col : f.c!=="all" ? "?c="+f.c : ""; history.replaceState(null,"",u); drawHead(); drawG(); } };
  const fHTML = () => `<div class="fgrp"><h4>Στυλ</h4><div class="cl">${BRANDS.map(b=>`<button type="button" data-fb="${b}" class="${f.b.includes(b)?"on":""}">${b} <small>${P.filter(p=>p.b===b).length}</small></button>`).join("")}</div></div>
    <div class="fgrp"><h4>Χρώμα</h4><div class="sw">${cols.map(c=>`<button type="button" data-fc="${c}" class="${f.clr.includes(c)?"on":""}" style="${sw(c)}" title="${c}" aria-label="${c}"></button>`).join("")}</div>${f.clr.length?`<p class="small" style="margin-top:8px">${f.clr.join(", ")}</p>`:""}</div>
    <div class="fgrp"><h4>Μέγεθος (διαθέσιμο)</h4><div class="szs">${SZ.map(s=>`<button type="button" data-fs="${s}" class="${f.sz.includes(s)?"on":""}">${s}</button>`).join("")}</div></div>
    <div class="fgrp"><h4>Τιμή έως <span id="mx">${eur(f.max)}</span></h4><div class="range"><input type="range" min="30" max="200" step="5" value="${f.max}" id="fmax"></div></div>
    <div style="display:grid;grid-template-columns:1fr 1.4fr;gap:8px;margin-top:22px"><button class="btn btn-o" type="button" id="fclr">Καθαρισμός</button><button class="btn" type="button" id="fok">Δες ${list().length}</button></div>`;
  const bindF = b => { b.onclick = e => { const x = e.target.closest("[data-fb]"), y = e.target.closest("[data-fc]"), z = e.target.closest("[data-fs]"); const tg = (a,v) => a.includes(v) ? a.filter(q=>q!==v) : [...a, v];
      if(x) f.b = tg(f.b, x.dataset.fb); if(y) f.clr = tg(f.clr, y.dataset.fc); if(z) f.sz = tg(f.sz, z.dataset.fs);
      if(e.target.closest("#fclr")){ f.b = []; f.clr = []; f.sz = []; f.max = 200; }
      if(e.target.closest("#fok")){ closeDr(); return; }
      if(x||y||z||e.target.closest("#fclr")){ b.innerHTML = fHTML(); drawHead(); drawG(); } };
    b.oninput = e => { if(e.target.id === "fmax"){ f.max = +e.target.value; $("#mx").textContent = eur(f.max); $("#fok").textContent = "Δες " + list().length; drawG(); } }; };
  $("#fopen").onclick = () => openDr("Φίλτρα", fHTML(), bindF);
  $("#sort").onchange = e => { f.sort = e.target.value; drawG(); };
  $$("[data-g]").forEach(b => b.onclick = () => { $$("[data-g]").forEach(x=>x.classList.toggle("on", x===b)); $("#grid").style.gridTemplateColumns = b.dataset.g==="2" ? "repeat(2,1fr)" : ""; });
  document.addEventListener("click", e => { if(e.target.closest("#clr")){ f = {c:"all",col:null,b:[],clr:[],sz:[],max:200,sort:f.sort,q:""}; history.replaceState(null,"","shop.html"); drawHead(); drawG(); } });
  drawHead(); drawG();
}

if(PAGE === "product"){
  const p = byId(new URLSearchParams(location.search).get("id")) || P[0]; let ci = 0, sz = p.sz.length === 1 ? p.sz[0] : null;
  document.title = p.n + " · Show Room by Matina";
  store.set("seen", [p.id, ...seen.filter(x=>x!==p.id)].slice(0, 12));
  const draw = () => { const G = gallery(p, ci); $("#gal").style.setProperty("--n", G.length);
    $("#gal").innerHTML = G.map((x,i)=>`<div class="g zoom">${pic(x, i?"":`${p.n} σε ${p.cols[ci][0].toLowerCase()}`, i>0)}</div>`).join("");
    $("#crumb").innerHTML = `<a href="demo.html">Αρχική</a> / <a href="shop.html?c=${p.c}">${CAT[p.c]}</a>`;
    $("#pb").innerHTML = `<a href="shop.html?b=${encodeURIComponent(p.b)}">${p.b}</a>`; $("#pn").textContent = p.n; $("#pp").innerHTML = price(p);
    $("#pcol").innerHTML = `<div class="l"><span>Χρώμα: <b style="font-weight:500">${p.cols[ci][0]}</b></span></div><div class="sw">${p.cols.map((c,i)=>`<button type="button" data-ci="${i}" class="${i===ci?"on":""}" style="${sw(c[0])}" aria-label="${c[0]}"></button>`).join("")}</div>${!p.cols[ci][1].length?`<p class="small" style="margin-top:8px">Φωτογραφίες σε ${p.cols[ci][0].toLowerCase()} σύντομα. <a class="lnk" href="${DM}" target="_blank" rel="noopener">Ζήτα μας βίντεο</a></p>`:""}`;
    const out = p.out || [];
    $("#psz").innerHTML = `<div class="l"><span>Μέγεθος${sz?": <b style='font-weight:500'>"+sz+"</b>":""}</span><button type="button" id="sg">Οδηγός μεγεθών</button></div><div class="szs">${p.sz.map(s=>`<button type="button" data-sz="${s}" class="${s===sz?"on":""} ${out.includes(s)?"out":""}">${s}</button>`).join("")}</div>
      ${sz&&out.includes(sz)?`<div class="prog" style="margin-top:12px">Το ${sz} τελείωσε. <button class="lnk" id="notify">Ειδοποίησέ με</button> μόλις ξαναέρθει.</div>`:sz?`<p class="stock ${p.sz.length<=2||p.id.length%3===0?"lo":""}">${p.sz.length<=2||p.id.length%3===0?"Λίγα κομμάτια σε "+sz:"Διαθέσιμο, φεύγει αύριο"}</p>`:""}`;
    $("#padd").textContent = sz && out.includes(sz) ? "Εξαντλήθηκε" : "Προσθήκη στο καλάθι · " + eur(p.p); $("#padd").disabled = !!(sz && out.includes(sz));
    $("#pfav").classList.toggle("on", favs.includes(p.id)); };
  $("#pd").textContent = p.d; $("#pm").textContent = p.mat || "Ρώτησέ μας για τη σύνθεση."; $("#pfit").textContent = p.fit || "";
  document.addEventListener("click", e => { const a = e.target.closest("[data-ci]"), s = e.target.closest("[data-sz]");
    if(a && a.closest("#pcol")){ ci = +a.dataset.ci; draw(); } if(s && s.closest("#psz")){ sz = s.dataset.sz; $("#pe").textContent = ""; draw(); }
    if(e.target.closest("#notify")) openDr("Ειδοποίηση", `<p class="small" style="margin-bottom:16px">Θα σου στείλουμε email μόλις το <b>${esc(p.n)}</b> ξαναέρθει σε ${sz}.</p><label class="field"><span>Email</span><input id="ne" type="email"></label><p class="err" id="nerr"></p><button class="btn" style="width:100%" id="ngo">Ειδοποίησέ με</button>`, b => { $("#ngo").onclick = () => { if(!/^\S+@\S+\.\S+$/.test($("#ne").value)){ $("#nerr").textContent = "Γράψε ένα σωστό email."; return; } const w = store.get("notify", []); w.unshift({id:p.id, sz, e:$("#ne").value, d:Date.now()}); store.set("notify", w); b.innerHTML = `<div class="done"><h3>Έγινε!</h3><p class="small">Θα είσαι η πρώτη που θα το μάθει.</p></div>`; }; });
    if(e.target.closest("#sg")) openDr("Οδηγός μεγεθών", SIZE_HTML); });
  $("#padd").onclick = () => { if(!sz){ $("#pe").textContent = "Διάλεξε μέγεθος."; return; } addToCart(p.id, p.cols[ci][0], sz); toast("Προστέθηκε στο καλάθι"); openCart(); };
  $("#pfav").onclick = () => toggleFav(p.id); const pb = $("[data-book]", $("main")); if(pb) pb.dataset.book = p.id;
  const PAIR = {gouna:["plekta","jean"],jacket:["plekta","jean"],plekta:["gouna","jean"],set:["gouna","jacket"],sakaki:["top","jean"],jean:["gouna","top"],top:["jean","sakaki"]}[p.c];
  $("#pair").innerHTML = P.filter(x=>PAIR.includes(x.c)).sort((a,b)=>(a.id.length*7%5)-(b.id.length*7%5)).slice(0,4).map(card).join("");
  $("#rel").innerHTML = P.filter(x=>x.c===p.c && x.id!==p.id).slice(0,4).map(card).join("");
  const sn = seen.filter(x=>x!==p.id); if(sn.length){ $("#seenS").hidden = false; $("#seen").innerHTML = sn.slice(0,4).map(id=>card(byId(id))).join(""); }
  draw(); reveal();
}
const SIZE_HTML = `<p class="small" style="margin-bottom:14px">Μετρήσεις σώματος σε εκατοστά. Τα S/M, M/L και One size είναι ελαστικά ή φαρδιά κομμάτια που καλύπτουν περισσότερα νούμερα.</p><table class="tbl"><tr><th></th><th>XS</th><th>S</th><th>M</th><th>L</th><th>XL</th></tr><tr><td>Στήθος</td><td>80-84</td><td>84-88</td><td>88-92</td><td>92-98</td><td>98-104</td></tr><tr><td>Μέση</td><td>60-64</td><td>64-68</td><td>68-72</td><td>72-78</td><td>78-84</td></tr><tr><td>Γοφοί</td><td>86-90</td><td>90-94</td><td>94-98</td><td>98-104</td><td>104-110</td></tr><tr><td>EU</td><td>34</td><td>36</td><td>38</td><td>40</td><td>42</td></tr></table><p class="small" style="margin-top:16px">Ακόμα δεν είσαι σίγουρη; <a class="lnk" href="${DM}" target="_blank" rel="noopener">Στείλε μας μήνυμα</a> με το ύψος σου και το νούμερο που φοράς συνήθως και σου λέμε εμείς.</p>`;

if(PAGE === "outfits"){
  const LOOKS = [
   ["i33","Χριστουγεννιάτικο δείπνο","Η μαύρη γούνα πάνω από το σετ με τα στρας. Λάμπει χωρίς να φωνάζει.",["mavri-gouna","set-strass"]],
   ["i22","Λεοπάρ με τζιν","Λεοπάρ γούνα και barrel jean. Το πιο εύκολο statement του χειμώνα.",["leopard-gouna","barrel-jean"]],
   ["i28","Ρεβεγιόν σε χρυσό","Χρυσό σακάκι, λευκό από μέσα και σκούρο τζιν. Για το ρεβεγιόν στο σπίτι φίλων.",["xryso-sakaki","barrel-jean"]],
   ["i19","Σαββατοκύριακο στο βουνό","Teddy με κουκούλα πάνω από τη μαύρη ζακέτα με στρας.",["teddy-kouk","zaketa-strass"]],
   ["i00","Χρώμα στον χειμώνα","Ρουά teddy, λευκό φούτερ και τζιν.",["teddy-roua","iconic-fouter","barrel-jean"]],
   ["i07","Ολόλευκο","Η εκρού κάπα με τα χρυσά κουμπιά πάνω από σκούρο τζιν.",["kapa-plekti","barrel-jean"]],
   ["i13","Γραφείο τον Δεκέμβριο","Καφέ παλτό με γούνινο γιακά πάνω από μαύρη πλεκτή ζακέτα.",["kafe-palto","zaketa-strass"]],
   ["i11","Κόκκινο για τις γιορτές","Κόκκινο δερμάτινο με γούνα πάνω από το μαύρο σετ.",["kokkino-dermatino","set-strass"]]
  ];
  $("#looks").innerHTML = LOOKS.map(([im,t,d,ids],i)=>{ const L = ids.map(byId), s = L.reduce((a,p)=>a+p.p,0); return `<article class="look rv"><div class="main zoom">${pic(im, t)}<span>Outfit ${String(i+1).padStart(2,"0")}</span></div><div class="tx"><h3>${t}</h3><p class="small">${d}</p><div style="margin-top:14px">${L.map(p=>`<a class="it" href="product.html?id=${p.id}">${pic(photos(p)[0])}<span>${p.n}<br><small style="color:var(--mute)">${p.b}</small></span><span>${eur(p.p)}</span></a>`).join("")}</div><div class="tot"><div class="sumr"><span>${L.length} κομμάτια</span><span>${eur(s)}</span></div><button class="btn" style="width:100%;margin-top:10px" data-look="${i}">Όλο το outfit στο καλάθι</button></div></div></article>`; }).join("");
  document.addEventListener("click", e => { const b = e.target.closest("[data-look]"); if(!b) return; const L = LOOKS[+b.dataset.look][3].map(byId);
    openDr("Διάλεξε μεγέθη", L.map((p,i)=>`<div style="display:grid;grid-template-columns:64px 1fr;gap:14px;margin-bottom:20px"><div style="width:64px;aspect-ratio:3/4;overflow:hidden">${pic(photos(p)[0])}</div><div><p>${p.n} · ${eur(p.p)}</p><div class="szs" style="margin-top:8px" data-li="${i}">${p.sz.map(s=>`<button type="button" data-s="${s}" class="${p.sz.length===1?"on":""} ${(p.out||[]).includes(s)?"out":""}" ${(p.out||[]).includes(s)?"disabled":""}>${s}</button>`).join("")}</div></div></div>`).join("") + `<p class="err" id="le"></p><button class="btn" style="width:100%" id="lAdd">Προσθήκη στο καλάθι</button>`,
      bd => { const ch = {}; L.forEach((p,i)=>{ if(p.sz.length===1) ch[i] = p.sz[0]; }); bd.onclick = ev => { const s = ev.target.closest("[data-s]"); if(s){ const i = s.parentElement.dataset.li; ch[i] = s.dataset.s; $$("button", s.parentElement).forEach(x=>x.classList.toggle("on", x===s)); }
        if(ev.target.closest("#lAdd")){ if(Object.keys(ch).length < L.length){ $("#le").textContent = "Διάλεξε μέγεθος για κάθε κομμάτι."; return; } L.forEach((p,i)=>addToCart(p.id, p.cols[0][0], ch[i])); toast("Το outfit μπήκε στο καλάθι"); openCart(); } }; }); });
}

if(PAGE === "gift"){
  let g = {amt:50, dsg:"p", to:"", from:"", msg:""};
  const draw = () => { $("#gcard").className = "gcard " + g.dsg; $("#gam").textContent = eur(g.amt); $("#gto").textContent = g.to ? "Για " + g.to + (g.from ? " · από " + g.from : "") : "Για κάποια που αγαπάς"; $("#gmsg").textContent = g.msg ? "«" + g.msg + "»" : ""; $("#gadd").textContent = "Προσθήκη στο καλάθι · " + eur(g.amt);
    $$("[data-amt]").forEach(b=>b.classList.toggle("on", +b.dataset.amt===g.amt)); $$("[data-dsg]").forEach(b=>b.classList.toggle("on", b.dataset.dsg===g.dsg)); };
  $("#amts").onclick = e => { const b = e.target.closest("[data-amt]"); if(b){ g.amt = +b.dataset.amt; $("#gcust").value = ""; draw(); } };
  $("#gcust").oninput = e => { const v = Math.round(+e.target.value); if(v >= 10 && v <= 500){ g.amt = v; draw(); } };
  $("#dsg").onclick = e => { const b = e.target.closest("[data-dsg]"); if(b){ g.dsg = b.dataset.dsg; draw(); } };
  ["to","from","msg"].forEach(k => $("#g"+k+"i").oninput = e => { g[k] = e.target.value.slice(0, k==="msg"?90:30); draw(); });
  $("#gadd").onclick = () => { if(!$("#gmail").value.includes("@")){ $("#gerr").textContent = "Γράψε το email του παραλήπτη."; return; } $("#gerr").textContent = ""; cart.push({gift:true, id:"gift", amt:g.amt, to:g.to||"—", dsg:g.dsg, q:1}); saveCart(); toast("Η δωροκάρτα μπήκε στο καλάθι"); openCart(); };
  draw();
}

if(PAGE === "info"){
  $("#retBtn").onclick = () => openDr("Αλλαγή ή επιστροφή", `<label class="field"><span>Αριθμός παραγγελίας</span><input id="ro" placeholder="SRM-…"></label><label class="field"><span>Email παραγγελίας</span><input id="rm" type="email"></label><label class="field"><span>Τι θέλεις να κάνεις;</span><select id="rt"><option>Αλλαγή μεγέθους</option><option>Αλλαγή με άλλο προϊόν</option><option>Επιστροφή χρημάτων</option></select></label><p class="err" id="re"></p><button class="btn" style="width:100%" id="rgo">Συνέχεια</button>`,
    b => { $("#rgo").onclick = () => { if($("#ro").value.trim().length < 4 || !$("#rm").value.includes("@")){ $("#re").textContent = "Συμπλήρωσε αριθμό παραγγελίας και email."; return; }
      b.innerHTML = `<div class="done"><h3>Έτοιμο</h3><p class="small">${$("#rt").value} για την ${esc($("#ro").value.toUpperCase())}. Άφησε το δέμα σε οποιοδήποτε locker Box Now με τον κωδικό:</p><p style="font:400 42px/1 var(--disp);letter-spacing:.12em;margin:22px 0">${Math.floor(100000+Math.random()*899999)}</p><p class="small">Μόλις το παραλάβουμε σου στέλνουμε ${$("#rt").value.startsWith("Επιστροφή")?"τα χρήματα πίσω":"το νέο κομμάτι"}.</p></div>`; }; });
  $("#calcGo").onclick = () => { const b = +$("#cb").value, w = +$("#cw").value, h = +$("#ch").value; if(!b && !w && !h){ $("#calcOut").innerHTML = "Συμπλήρωσε τουλάχιστον μία μέτρηση."; return; }
    const T = [["XS",84,64,90],["S",88,68,94],["M",92,72,98],["L",98,78,104],["XL",104,84,110]]; const pick = (v,k) => v ? (T.find(r=>v<=r[k])||T[4])[0] : null; const r = [pick(b,1),pick(w,2),pick(h,3)].filter(Boolean); const idx = Math.max(...r.map(x=>T.findIndex(t=>t[0]===x)));
    $("#calcOut").innerHTML = `Σου προτείνουμε <b>${T[idx][0]}</b> (EU ${34+idx*2}). ${new Set(r).size>1?"Οι μετρήσεις σου πέφτουν σε διαφορετικά νούμερα, οπότε κράτησε το μεγαλύτερο για παλτά και σακάκια.":""}`; };
}

if(PAGE === "admin"){
  const orders = store.get("orders", []), notify = store.get("notify", []), custom = store.get("custom", []);
  const SH = {boxnow:"Box Now",acs:"ACS",store:"Κατάστημα",world:"Κύπρος"}, PY = {card:"Κάρτα",iris:"IRIS",cod:"Αντικαταβολή"};
  const SAMPLE = [["SRM-21871","Μαρία Κ.",139,"card","acs","mavri-gouna","Νέα",0],["SRM-21870","Ελπίδα Ν. (Λευκωσία)",228.8,"card","world","leopard-gouna","Νέα",0],["SRM-21869","Δέσποινα Α.",69.9,"iris","boxnow","teddy-roua","Νέα",1],["SRM-21868","Γεωργία Π.",99.9,"card","store","leopard-jacket","Έτοιμη για παραλαβή",1],["SRM-21867","Κατερίνα Μ.",154.8,"cod","acs","xryso-sakaki","Σε συσκευασία",2],["SRM-21866","Μαρίνα Γ. (Λεμεσός)",159,"card","world","veloudo-kentima","Στάλθηκε",3],["SRM-21865","Χριστίνα Β.",74.9,"card","boxnow","teddy-kouk","Στάλθηκε",4],["SRM-21864","Άννα Τ.",119,"iris","acs","kafe-palto","Παραδόθηκε",6],["SRM-21863","Ειρήνη Σ.",129,"card","acs","bomber-diplo","Παραδόθηκε",8],["SRM-21862","Βασιλική Ρ.",42.9,"cod","boxnow","zaketa-strass","Παραδόθηκε",9],["SRM-21861","Νίκη Φ.",94.9,"card","acs","kokkino-dermatino","Παραδόθηκε",12],["SRM-21860","Ιωάννα Δ.",64.9,"iris","store","set-strass","Παραδόθηκε",13]];
  const ago = h => h < 1 ? "μόλις τώρα" : h < 24 ? `πριν ${h} ώρ${h===1?"α":"ες"}` : "χθες";
  const rows = [...orders.map(o=>[o.no,o.n,o.t,o.pay,o.ship,o.first,"Νέα",0,1]), ...SAMPLE];
  const stc = s => s==="Παραδόθηκε"?"s1":s==="Νέα"?"s2":s==="Έτοιμη για παραλαβή"?"s3":"";
  const tr = (r, full) => `<tr><td><b style="font-weight:500">${r[0]}</b><br><small class="small">${r[8]?"μόλις τώρα":ago(r[7])}</small></td><td>${esc(r[1])}</td><td class="hm">${r[5]&&byId(r[5])?byId(r[5]).n:"Δωροκάρτα"}</td><td class="hm">${PY[r[3]]}</td><td class="hm">${SH[r[4]]}</td><td>${eur(r[2])}</td><td>${full?`<select data-st style="font-size:12.5px;box-shadow:inset 0 0 0 1px var(--line2);padding:4px 6px">${["Νέα","Σε συσκευασία","Έτοιμη για παραλαβή","Στάλθηκε","Παραδόθηκε"].map(s=>`<option ${s===r[6]?"selected":""}>${s}</option>`).join("")}</select>`:`<span class="st ${stc(r[6])}">${r[6]}</span>`}</td></tr>`;
  const head = `<tr><th>Παραγγελία</th><th>Πελάτισσα</th><th class="hm">Προϊόν</th><th class="hm">Πληρωμή</th><th class="hm">Αποστολή</th><th>Ποσό</th><th>Κατάσταση</th></tr>`;
  $("#ord").innerHTML = head + rows.slice(0,6).map(r=>tr(r)).join("");
  $("#ordAll").innerHTML = head + rows.map(r=>tr(r,1)).join("");
  $("#ordAll").onchange = e => { if(e.target.matches("[data-st]")) toast(e.target.value === "Στάλθηκε" ? "Η πελάτισσα πήρε SMS με τον κωδικό αποστολής" : e.target.value === "Έτοιμη για παραλαβή" ? "Η πελάτισσα πήρε SMS ότι η παραγγελία είναι έτοιμη" : "Η κατάσταση άλλαξε σε «" + e.target.value + "»"); };
  const base = 118, rev = 10486 + orders.reduce((a,o)=>a+o.t,0), n = base + orders.length;
  $("#k1").textContent = n; $("#k2").textContent = eur(Math.round(rev)); $("#k3").textContent = eur(Math.round(rev/n*100)/100); $("#k4").textContent = "3,4%";
  const W = [12,15,14,17,22,26,12], D = ["Δευ","Τρι","Τετ","Πεμ","Παρ","Σαβ","Κυρ"]; $("#bars").innerHTML = D.map((d,i)=>`<div class="${W[i]===26?"hi":""}" style="height:${W[i]/26*100}%"><b>${W[i]}</b><span>${d}</span></div>`).join("");
  $("#top").innerHTML = [["mavri-gouna",23],["leopard-jacket",19],["teddy-roua",15],["leopard-gouna",12],["xryso-sakaki",10]].map(([id,k])=>{ const p = byId(id); return `<div>${pic(photos(p)[0])}<span>${p.n}<br><small class="small">${eur(p.p)}</small></span><b style="font-weight:500">${k}</b></div>`; }).join("");
  $("#low").innerHTML = [["Μαύρη μακριά γούνα","XL","0 τεμ."],["Καφέ παλτό με γούνινο γιακά","S","0 τεμ."],["Λεοπάρ jacket με γούνινες μανσέτες","L","0 τεμ."],["Ρουά teddy bomber","One size","1 τεμ."],["Χρυσό μεταλλιζέ σακάκι","M","2 τεμ."]].map(([a,b,c])=>`<div><span>${a} · ${b}</span><b style="font-weight:500;color:${c.startsWith("0")?"#b3261e":"#8a5a14"}">${c}</b></div>`).join("") + `<p class="small" style="margin-top:10px">${3 + notify.length} πελάτισσες περιμένουν ειδοποίηση για επαναφορά.</p>`;
  const src = [["Instagram (bio, stories, reels)",64],["Google",14],["Απευθείας / αποθηκευμένο",11],["Facebook",7],["Viber / SMS",4]]; $("#src").innerHTML = src.map(([k,v])=>`<div style="margin-bottom:13px"><div class="sumr" style="padding:0 0 5px;font-size:13px"><span>${k}</span><span>${v}%</span></div><div style="height:5px;background:var(--line)"><i style="display:block;height:100%;width:${v}%;background:var(--rose)"></i></div></div>`).join("");
  $$(".adm .tabs button").forEach(b => b.onclick = () => { $$(".adm .tabs button").forEach(x=>x.classList.toggle("on", x===b)); $$("[data-tab]").forEach(t => t.hidden = t.dataset.tab !== b.dataset.t); });
  /* νέο προϊόν */
  let img = null;
  const prev = () => { const nm = $("#nn").value || "Όνομα προϊόντος", pr = +$("#np").value || 0; $("#nprev").innerHTML = `<div class="pc in" style="max-width:220px"><div class="im" style="background:${img?`url(${img}) center/cover`:"var(--card)"}">${img?"":`<span style="position:absolute;inset:0;display:grid;place-items:center;color:var(--mute);font-size:13px">Φωτογραφία</span>`}<span class="tag">Νέο</span></div><p class="br">${esc($("#nb").value)}</p><div class="meta" style="margin-top:3px"><span>${esc(nm)}</span><span>${eur(pr)}</span></div></div>`; };
  $("#drop").onclick = () => $("#nf").click();
  $("#nf").onchange = e => { const f = e.target.files[0]; if(!f) return; const r = new FileReader(); r.onload = () => { const im = new Image(); im.onload = () => { const c = document.createElement("canvas"), w = 600, h = Math.round(im.height * w / im.width); c.width = w; c.height = h; c.getContext("2d").drawImage(im, 0, 0, w, h); img = c.toDataURL("image/jpeg", .72); $("#drop").style.backgroundImage = `url(${img})`; $("#drop").textContent = ""; prev(); }; im.src = r.result; }; r.readAsDataURL(f); };
  ["nn","np","nb","nc"].forEach(k => $("#"+k).oninput = prev);
  $("#npub").onclick = () => { const nm = $("#nn").value.trim(), pr = +$("#np").value, sz = $$("#nsz input:checked").map(x=>x.value);
    if(!img || !nm || !pr || !sz.length){ $("#nerr").textContent = "Χρειάζονται φωτογραφία, όνομα, τιμή και τουλάχιστον ένα μέγεθος."; return; }
    const id = "custom-" + Date.now().toString(36); const list = store.get("custom", []); list.unshift({id, n:nm, c:$("#nc").value, b:$("#nb").value, p:pr, t:"Νέο", nw:1, custom:1, d:$("#nd").value.trim() || "Νέο κομμάτι στο κατάστημα.", cols:[[$("#ncol").value, [img]]], sz});
    try{ localStorage.setItem("mt-custom", JSON.stringify(list)); }catch(e){ $("#nerr").textContent = "Η φωτογραφία είναι πολύ μεγάλη για το demo, δοκίμασε άλλη."; return; }
    $("#nerr").textContent = ""; $("#nok").innerHTML = `<div class="prog" style="margin-top:14px">Δημοσιεύτηκε! <a class="lnk" href="product.html?id=${id}" target="_blank">Δες το στο e-shop</a> · <a class="lnk" href="shop.html?col=new" target="_blank">στις Νέες αφίξεις</a></div>`; toast("Το προϊόν ανέβηκε στο e-shop"); };
  $("#ncol").innerHTML = Object.keys(HEX).map(c=>`<option>${c}</option>`).join(""); $("#nb").innerHTML = BRANDS.map(b=>`<option>${b}</option>`).join(""); $("#nc").innerHTML = Object.entries(CAT).map(([k,v])=>`<option value="${k}">${v}</option>`).join("");
  $("#nsz").innerHTML = ["XS","S","M","L","XL","S/M","M/L","One size"].map(s=>`<label><input type="checkbox" value="${s}" ${["S","M","L"].includes(s)?"checked":""}>${s}</label>`).join("");
  $("#cust").innerHTML = custom.length ? custom.map(p=>`<div class="lowst"><div><span>${esc(p.n)} · ${eur(p.p)}</span><button class="lnk small" data-del="${p.id}">Αφαίρεση</button></div></div>`).join("") : `<p class="small">Δεν έχεις ανεβάσει ακόμα προϊόν από εδώ.</p>`;
  $("#cust").onclick = e => { const d = e.target.closest("[data-del]"); if(!d) return; store.set("custom", store.get("custom", []).filter(x=>x.id!==d.dataset.del)); d.closest(".lowst").remove(); toast("Αφαιρέθηκε"); };
  prev();
}

/* ---------- κράτηση για δοκιμή στο κατάστημα ---------- */
document.addEventListener("click", e => { const bk = e.target.closest("[data-book]"); if(!bk) return; const d0 = new Date(); d0.setDate(d0.getDate()+1); if(d0.getDay() === 0) d0.setDate(d0.getDate()+1); const pre = bk.dataset.book || "";
  openDr("Κράτησέ το για δοκιμή", `<p class="small" style="margin-bottom:16px">Διάλεξε κομμάτι και νούμερο και σου το κρατάμε 48 ώρες στο κατάστημα στις Αχαρνές. Έρχεσαι, το δοκιμάζεις και αποφασίζεις. Χωρίς προκαταβολή.</p>
   <label class="field"><span>Κομμάτι</span><select id="bs">${P.map(p=>`<option value="${p.id}" ${p.id===pre?"selected":""}>${esc(p.n)} · ${eur(p.p)}</option>`).join("")}</select></label>
   <label class="field"><span>Νούμερο</span><select id="bz"></select></label>
   <div class="two"><label class="field"><span>Ημέρα</span><input id="bd" type="date" value="${d0.toISOString().slice(0,10)}"></label><label class="field"><span>Ώρα</span><select id="bt">${["10:00","11:00","12:00","13:00","18:00","19:00","20:00"].map((t,i)=>`<option ${i===2?"disabled":""}>${t}${i===2?" · κλεισμένο":""}</option>`).join("")}</select></label></div>
   <div class="two"><label class="field"><span>Όνομα</span><input id="bn" autocomplete="name"></label><label class="field"><span>Κινητό</span><input id="bm" inputmode="tel" autocomplete="tel"></label></div>
   <p class="err" id="be"></p><button class="btn" style="width:100%" id="bgo">Κράτησέ το</button>`,
   b => { const fill = () => { const p = byId($("#bs").value), o = p.out || []; $("#bz").innerHTML = p.sz.map(s=>`<option ${o.includes(s)?"disabled":""}>${s}${o.includes(s)?" · εξαντλήθηκε":""}</option>`).join(""); const ok = p.sz.find(s=>!o.includes(s)); if(ok) $("#bz").value = ok; }; fill(); $("#bs").onchange = fill;
     $("#bgo").onclick = () => { const n = $("#bn").value.trim(); if(!n || $("#bm").value.replace(/\D/g,"").length < 10){ $("#be").textContent = "Γράψε όνομα και κινητό."; return; }
     const p = byId($("#bs").value), L = store.get("book", []); L.unshift({n, id:p.id, s:$("#bz").value, d:$("#bd").value, t:$("#bt").value}); store.set("book", L);
     b.innerHTML = `<div class="done"><p class="up">Κράτηση για δοκιμή</p><h3>Σε περιμένουμε, ${esc(n.split(" ")[0])}!</h3><div style="width:120px;margin:18px auto;aspect-ratio:3/4;overflow:hidden">${pic(photos(p)[0], p.n)}</div><p class="small">${esc(p.n)} σε ${esc($("#bz").value)} · ${esc(new Date($("#bd").value).toLocaleDateString("el-GR",{weekday:"long",day:"numeric",month:"long"}))}, ${esc($("#bt").value)}.<br>Αθηνών 2, Αχαρνές. Θα πάρεις SMS επιβεβαίωσης.</p></div>`; }; }); });
badge(); reveal();
})();
