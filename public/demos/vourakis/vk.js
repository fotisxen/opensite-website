/* Vourakis · demo e-boutique από OpenSite. Όλα τα δεδομένα μένουν στον browser (localStorage). */
"use strict";
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const PAGE = document.body.dataset.page || "home";
const store = { get(k, d){ try{ return JSON.parse(localStorage.getItem("vk-" + k)) ?? d; }catch(e){ return d; } }, set(k, v){ try{ localStorage.setItem("vk-" + k, JSON.stringify(v)); }catch(e){} } };
const eur = n => n.toLocaleString("el-GR", {minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2}) + " €";
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const IG = "https://www.instagram.com/vourakis.official/", TEL = "+302103221600", TELT = "210 322 1600", ADDR = "Βουκουρεστίου 8, 106 73 Αθήνα";
const MAP = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Vourakis Βουκουρεστίου 8 Αθήνα");

/* ---------- κατάλογος ---------- */
const CAT = {rings:"Δαχτυλίδια", earrings:"Σκουλαρίκια", necklaces:"Κολιέ & μενταγιόν", bracelets:"Βραχιόλια"};
const COLL = {centenaire:"Εκατό · 1926–2026", riviera:"Riviera", solitaire:"Μονόπετρα & βέρες", couleur:"Τα χρώματα της Maison", email:"Σμάλτο", hj:"Υψηλή κοσμηματοποιία"};
const STONE = {d:"Διαμάντια", e:"Σμαράγδια", r:"Ρουμπίνια", s:"Ζαφείρια", t:"Τανζανίτης", m:"Σμάλτο"};
/* id, όνομα, κατηγορία, συλλογές, προδιαγραφές, λίθοι, τιμή (0 = κατόπιν επικοινωνίας), φωτογραφίες, κατά παραγγελία, περιγραφή */
const BASE = [
 ["riviera-225","Ριβιέρα 2,25 ct","bracelets","riviera,centenaire","Λευκόχρυσος 18Κ · στρογγυλά διαμάντια 2,25 ct","d",8300,["v42","v06~70,50,1.5"],0,"Η κλασική ριβιέρα της Maison: μία σειρά από στρογγυλά μπριγιάν, δεμένα ένα ένα στο χέρι ώστε το βραχιόλι να κυλά στον καρπό σαν ύφασμα."],
 ["riviera-126","Ριβιέρα 1,26 ct","bracelets","riviera","Λευκόχρυσος 18Κ · στρογγυλά διαμάντια 1,26 ct","d",5200,["v43"],0,"Πιο λεπτή εκδοχή της ριβιέρας μας, για καθημερινή χρήση ή για να φορεθεί μαζί με ρολόι."],
 ["riviera-kyani","Ριβιέρα Κυανή","bracelets","riviera,couleur","Λευκόχρυσος 18Κ · ζαφείρια 1,62 ct και διαμάντια","s,d",2750,["v44"],0,"Ζαφείρια βαθιού μπλε εναλλάσσονται με μπριγιάν. Ένα κομμάτι που φοριέται και μόνο του και μαζί με τη λευκή ριβιέρα."],
 ["vraxioli-asteri","Βραχιόλι Αστέρι","bracelets","hj","Λευκόχρυσος 18Κ · διαμάντια 2,34 ct","d",24500,["v45"],1,"Διαμάντια σε σχήμα αστεριού, σε ευλύγιστη βάση. Κατασκευάζεται στο εργαστήριό μας στο μέγεθος του καρπού σας."],
 ["vraxioli-kyma","Βραχιόλι Κύμα","bracelets","centenaire","Λευκόχρυσος 18Κ · ελαστική βάση · διαμάντια 2,86 ct","d",23900,["v46"],1,"Ελαστική κατασκευή που ανοίγει και κλείνει χωρίς κούμπωμα. Μία από τις πιο απαιτητικές τεχνικές του εργαστηρίου μας."],
 ["vraxioli-anthos","Βραχιόλι Άνθος","bracelets","centenaire","Λευκόχρυσος 18Κ · διαμάντια marquise 3,12 ct","d",20900,["v47"],0,"Μικρά άνθη από διαμάντια marquise σε συνεχή σειρά. Σχέδιο εμπνευσμένο από το αρχείο της Maison."],
 ["monopetro-dakry","Μονόπετρο Δάκρυ","rings","solitaire","Λευκόχρυσος 18Κ · διαμάντι πουάρ 1,18 ct","d",8500,["v32"],0,"Διαμάντι σε κοπή πουάρ με λεπτό halo, πάνω σε βέρα με pavé. Συνοδεύεται από πιστοποιητικό διαμαντιού."],
 ["dakry-halo","Δαχτυλίδι Δάκρυ Halo","rings","solitaire","Λευκόχρυσος 18Κ · πουάρ και στρογγυλά διαμάντια","d",10200,["v33"],0,"Το πουάρ μας με διπλό halo από μπριγιάν. Για πρόταση γάμου που θα θυμούνται όλοι."],
 ["rodo","Δαχτυλίδι Ρόδο","rings","centenaire","Λευκόχρυσος 18Κ · διαμάντια rose cut 1,25 ct","d",8250,["v36"],0,"Η κοπή rose cut, αγαπημένη των παλιών Αθηναίων τεχνιτών, με μαλακή λάμψη που θυμίζει κερί."],
 ["monopetro-1926","Μονόπετρο 1926","rings","solitaire,centenaire","Λευκόχρυσος 18Κ · διαμάντι 1,95 ct","d",11800,["v35"],0,"Το μονόπετρο της επετείου: ένα μπριγιάν 1,95 ct σε έξι νύχια, με το έτος ίδρυσης χαραγμένο στο εσωτερικό."],
 ["kyano","Δαχτυλίδι Κυανό","rings","couleur","Λευκόχρυσος 18Κ · ζαφείρι 0,57 ct και διαμάντια","s,d",1500,["v37"],0,"Οβάλ ζαφείρι μέσα σε πλαίσιο από μπριγιάν."],
 ["vera-baguette","Βέρα Baguette","rings","solitaire","Λευκόχρυσος 18Κ · διαμάντια baguette","d",7500,["v38"],0,"Ολόβερο με διαμάντια baguette. Φοριέται μόνο του ή δίπλα σε μονόπετρο."],
 ["stavroto","Δαχτυλίδι Σταυρωτό","rings","","Λευκόχρυσος 18Κ · baguette και στρογγυλά διαμάντια","d",2100,["v34"],0,"Δύο σειρές διαμάντια που διασταυρώνονται. Ελαφρύ, για κάθε μέρα."],
 ["smaragdi-ring","Δαχτυλίδι Σμαράγδι","rings","couleur","Λευκόχρυσος 18Κ · σμαράγδι emerald cut","e",1600,["v39"],0,"Σμαράγδι σε κοπή emerald, πάνω σε λεπτή βέρα. Το πράσινο της Maison."],
 ["kladi","Δαχτυλίδι Κλαδί","rings","couleur","Κίτρινος χρυσός 18Κ · σμαράγδι και διαμάντια","e,d",2300,["v40"],0,"Ανοιχτό σχέδιο που αγκαλιάζει το δάχτυλο, με ένα σμαράγδι στο κέντρο."],
 ["roubini-ring","Δαχτυλίδι Ρουμπίνι","rings","couleur","Λευκόχρυσος 18Κ · ρουμπίνι 0,67 ct και διαμάντια","r,d",2050,["v31"],0,"Ρουμπίνι μέσα σε halo από μπριγιάν, σε βέρα με διπλή σειρά."],
 ["toi-et-moi","Δαχτυλίδι Toi et Moi","rings","couleur,centenaire","Λευκόχρυσος 18Κ · ρουμπίνια 1,05 ct και 0,70 ct","r,d",7500,["v41"],1,"Δύο πέτρες που κοιτάζονται: ένα σχέδιο αγαπημένο από τις αρχές του περασμένου αιώνα."],
 ["katarraktis","Κολιέ Καταρράκτης","necklaces","couleur,hj","Λευκόχρυσος 18Κ · ζαφείρια και διαμάντια","s,d",18200,["v49"],1,"Ζαφείρια σε σχήμα δάκρυ κρέμονται από μία σειρά μπριγιάν. Κατασκευή κατά παραγγελία."],
 ["cushion","Μενταγιόν Cushion","necklaces","","Λευκόχρυσος 18Κ · διαμάντι κοπής cushion","d",1800,["v50"],0,"Μικρό, λαμπερό και καθημερινό. Η αλυσίδα ρυθμίζεται σε δύο μήκη."],
 ["dakry-pendant","Μενταγιόν Δάκρυ","necklaces","solitaire","Λευκόχρυσος 18Κ · διαμάντι πουάρ","d",6300,["v51"],0,"Ένα πουάρ διαμάντι με halo, που ταιριάζει με το Μονόπετρο Δάκρυ."],
 ["halo-pendant","Μενταγιόν Halo","necklaces","","Λευκόχρυσος 18Κ · διαμάντια","d",3300,["v52"],0,"Στρογγυλό μπριγιάν σε διπλό πλαίσιο από μικρότερα διαμάντια."],
 ["smaragdi-pendant","Μενταγιόν Σμαράγδι","necklaces","couleur","Λευκόχρυσος 18Κ · σμαράγδι και διαμάντια","e,d",6300,["v53"],0,"Σμαράγδι κοπής emerald μέσα σε πλαίσιο από μπριγιάν, σε λεπτή αλυσίδα."],
 ["riviera-kolie","Κολιέ Ριβιέρα","necklaces","riviera,hj","Λευκόχρυσος 18Κ · διαμάντια","d",23500,["v54"],1,"Η ριβιέρα σε κολιέ, με διαβαθμισμένα διαμάντια που μεγαλώνουν προς το κέντρο."],
 ["athina","Κολιέ Αθηνά","necklaces","hj,centenaire","Λευκόχρυσος 18Κ · διαμάντια · κομμάτι μοναδικό","d",0,["v55~72,45,1.45","v03~50,40,1.2"],1,"Κομμάτι υψηλής κοσμηματοποιίας, φτιαγμένο για την επέτειο των 100 χρόνων. Υπάρχει σε ένα μόνο αντίτυπο."],
 ["roubini-pendant","Μενταγιόν Ρουμπίνι","necklaces","couleur","Λευκόχρυσος 18Κ · ρουμπίνι","r",2400,["v57"],0,"Ρουμπίνι σε σχήμα δάκρυ, σε απλή βάση που αφήνει το χρώμα να μιλήσει."],
 ["art-deco","Κολιέ Art Deco","necklaces","hj","Λευκόχρυσος 18Κ · διαμάντια · κομμάτι μοναδικό","d",0,["v58"],1,"Γεωμετρικό σχέδιο από το αρχείο μας, ξαναφτιαγμένο στο εργαστήριο με παλιές τεχνικές."],
 ["roz-zafeiri","Μενταγιόν Ροζ Ζαφείρι","necklaces","couleur,hj","Λευκόχρυσος 18Κ · ροζ ζαφείρι και διαμάντια","s,d",17800,["v59"],1,"Ροζ ζαφείρι μέσα σε δαντελωτό πλαίσιο από διαμάντια, με κρεμαστό μαργαριτάρι."],
 ["gardenia","Μενταγιόν Γαρδένια","necklaces","email,centenaire","Κίτρινος χρυσός 18Κ · λευκό σμάλτο και διαμάντια","m,d",3800,["v68"],0,"Η γαρδένια σε λευκό σμάλτο, μια τεχνική που η Maison δουλεύει εδώ και δεκαετίες."],
 ["fylla-elias","Σκουλαρίκια Φύλλα Ελιάς","earrings","centenaire","Λευκόχρυσος 18Κ · διαμάντια πουάρ 4,8 ct","d",8700,["v60","v13~60,45,1.2"],0,"Κλαδιά ελιάς από διαμάντια πουάρ και marquise. Το πιο ελληνικό σχέδιο της συλλογής Εκατό."],
 ["dini","Κρίκοι Δίνη","earrings","","Λευκόχρυσος 18Κ · pavé μπριγιάν","d",14800,["v61"],0,"Κρίκοι που στρίβουν γύρω από τον εαυτό τους, καλυμμένοι με pavé μπριγιάν."],
 ["solo-071","Καρφωτά 0,71 ct","earrings","solitaire","Λευκόχρυσος 18Κ · μπριγιάν 0,71 ct","d",4500,["v62","v12~50,40,1.3"],0,"Τα καρφωτά που φοριούνται κάθε μέρα και δεν βγαίνουν ποτέ."],
 ["halo-135","Καρφωτά Halo 1,35 ct","earrings","solitaire","Λευκόχρυσος 18Κ · μπριγιάν 1,35 ct","d",7600,["v63"],0,"Μπριγιάν μέσα σε halo, για μεγαλύτερη λάμψη χωρίς μεγαλύτερο βάρος."],
 ["katarraktis-earrings","Σκουλαρίκια Καταρράκτης","earrings","","Λευκόχρυσος 18Κ · μπριγιάν 1,59 ct","d",6300,["v64","v08~50,40,1.2"],0,"Κρεμαστά σε τρία επίπεδα που κινούνται με κάθε βήμα."],
 ["fos","Σκουλαρίκια Φως","earrings","","Λευκόχρυσος 18Κ · διαμάντι 0,80 ct","d",4650,["v65"],0,"Ένα μπριγιάν σε halo που κρέμεται από ένα δεύτερο, μικρότερο."],
 ["tanzanitis","Σκουλαρίκια Τανζανίτης","earrings","couleur","Λευκόχρυσος 18Κ · τανζανίτες και διαμάντια","t,d",5100,["v66"],0,"Τανζανίτες σε ένα μπλε που φεύγει προς το μωβ, μέσα σε άνθη από διαμάντια."],
 ["roubini-earrings","Σκουλαρίκια Ρουμπίνι","earrings","couleur","Λευκόχρυσος 18Κ · ρουμπίνια","r",9900,["v67"],1,"Ρουμπίνια σε δύο μεγέθη, για βράδια που θέλουν χρώμα."],
 ["smaragdi-earrings","Σκουλαρίκια Σμαράγδι","earrings","couleur","Λευκόχρυσος 18Κ · σμαράγδια και διαμάντια","e,d",7300,["v56","v10~50,45,1.15"],0,"Σμαράγδια σε κρεμαστό σχέδιο chandelier, το αγαπημένο μας κομμάτι για γάμους."],
 ["nychta","Σκουλαρίκια Νύχτα","earrings","email,hj","Λευκόχρυσος 18Κ · μαύρο σμάλτο και διαμάντι","m,d",16800,["v15","v16~50,50,1.15"],1,"Μαύρο σμάλτο, λευκό διαμάντι. Η αντίθεση που ξεχωρίζει τη Maison εδώ και έναν αιώνα."]
];
const P = BASE.map(([id,n,c,co,sp,st,p,im,mo,d]) => ({id,n,c,co:co?co.split(","):[],sp,st:st.split(","),p,im,mo,d}));
const byId = id => P.find(x => x.id === id);
const ref = p => "VK-" + ({rings:"R",earrings:"E",necklaces:"N",bracelets:"B"}[p.c]) + String(1000 + P.indexOf(p) * 37).slice(-4);
const pic = (r, alt = "", lazy = true) => { const [f, crop] = r.split("~"); const L = lazy ? ' loading="lazy"' : ""; if(!crop) return `<img src="img/${f}.jpg" alt="${esc(alt)}"${L}>`; const [x, y, s] = crop.split(","); return `<img src="img/${f}.jpg" alt="${esc(alt)}"${L} style="object-position:${x}% ${y}%;transform:scale(${s});transform-origin:${x}% ${y}%">`; };
const base0 = r => r.split("~")[0];
const gallery = p => { const g = [...p.im]; g.push(base0(p.im[0]) + "~50,42,1.7"); if(g.length < 4) g.push(base0(p.im[0]) + "~35,60,2.2"); return g; };
const priceT = p => p.p ? eur(p.p) : "Τιμή κατόπιν επικοινωνίας";
const inst = p => p.p >= 600 ? `ή 12 άτοκες δόσεις των ${eur(Math.round(p.p / 12 * 100) / 100)}` : "";

/* ---------- εικονίδια ---------- */
const ic = {
 search:'<svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5l5 5"/></svg>',
 heart:'<svg viewBox="0 0 24 24"><path d="M12 20s-7.5-4.4-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.6-7.5 10-7.5 10z"/></svg>',
 bag:'<svg viewBox="0 0 24 24"><path d="M5 8h14l-1 12H6z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/></svg>',
 phone:'<svg viewBox="0 0 24 24"><path d="M6.5 3.5h3l1.5 4-2 1.3a11 11 0 0 0 6.2 6.2l1.3-2 4 1.5v3a2 2 0 0 1-2 2A16 16 0 0 1 4.5 5.5a2 2 0 0 1 2-2z"/></svg>',
 cal:'<svg viewBox="0 0 24 24"><rect x="3.5" y="5" width="17" height="15.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>',
 chat:'<svg viewBox="0 0 24 24"><path d="M4 5h16v11H9l-5 4z"/></svg>',
 mail:'<svg viewBox="0 0 24 24"><rect x="3" y="5.5" width="18" height="13"/><path d="M3 6l9 7 9-7"/></svg>',
 pin:'<svg viewBox="0 0 24 24"><path d="M12 21s-6.5-6.2-6.5-11.2a6.5 6.5 0 0 1 13 0C18.5 14.8 12 21 12 21z"/><circle cx="12" cy="9.8" r="2.3"/></svg>',
 l:'<svg viewBox="0 0 24 24"><path d="M15 4l-8 8 8 8"/></svg>', r:'<svg viewBox="0 0 24 24"><path d="M9 4l8 8-8 8"/></svg>',
 shield:'<svg viewBox="0 0 32 32"><path d="M16 3l11 4v8c0 7-5 12-11 14C10 27 5 22 5 15V7z"/><path d="M11 16l4 4 7-8"/></svg>',
 cert:'<svg viewBox="0 0 32 32"><rect x="5" y="4" width="22" height="18"/><path d="M10 10h12M10 15h8"/><circle cx="21" cy="24" r="4"/><path d="M19 27.5V31l2-1 2 1v-3.5"/></svg>',
 card:'<svg viewBox="0 0 32 32"><rect x="3" y="7" width="26" height="18"/><path d="M3 12h26M7 20h6"/></svg>',
 gift:'<svg viewBox="0 0 32 32"><rect x="4" y="12" width="24" height="16"/><path d="M2 8h28v4H2zM16 8v20M16 8c-2-5-8-5-8-1s8 1 8 1zm0 0c2-5 8-5 8-1s-8 1-8 1z"/></svg>'
};

/* ---------- κέλυφος σελίδας ---------- */
const NAV = [["shop.html","Κοσμήματα","shop",1],["shop.html?col=hj","Υψηλή κοσμηματοποιία","hj"],["shop.html?col=solitaire","Μονόπετρα & βέρες","solitaire"],["bespoke.html","Bespoke","bespoke"],["maison.html","Η Maison","maison"],["boutique.html","Η boutique","boutique"]];
const qs = new URLSearchParams(location.search);
const here = PAGE === "shop" ? (["hj","solitaire"].includes(qs.get("col")) ? qs.get("col") : "shop") : PAGE;
const SHOP = PAGE !== "admin";
const mega = `<div class="mega"><div class="wrap">
 <div><h5>Κατηγορίες</h5><ul>${Object.entries(CAT).map(([k,v])=>`<li><a href="shop.html?c=${k}">${v}</a></li>`).join("")}<li><a href="shop.html">Όλα τα κοσμήματα</a></li></ul></div>
 <div><h5>Πολύτιμοι λίθοι</h5><ul>${["d","e","r","s"].map(k=>`<li><a href="shop.html?st=${k}">${STONE[k]}</a></li>`).join("")}</ul></div>
 <div><h5>Συλλογές</h5><ul>${["centenaire","riviera","couleur","email"].map(k=>`<li><a href="shop.html?col=${k}">${COLL[k]}</a></li>`).join("")}</ul></div>
 <div class="ft"><a href="shop.html?col=centenaire"><div>${pic("v19~40,50,1","Συλλογή Εκατό")}</div><span>Η συλλογή Εκατό</span></a><a href="bespoke.html"><div>${pic("v21","Το εργαστήριο")}</div><span>Bespoke: το δικό σας κόσμημα</span></a></div>
</div></div>`;
if(SHOP) document.body.insertAdjacentHTML("afterbegin", `
<div class="bar"><div class="wrap"><span class="s"><a href="${MAP}" target="_blank" rel="noopener">${ADDR.split(",")[0]}, Αθήνα</a></span><span class="c">Η Maison γιορτάζει 100 χρόνια · 1926–2026<a class="tl" href="maison.html"> · Η ιστορία μας</a></span><span class="s"><a href="tel:${TEL}">${TELT}</a></span></div></div>
<header class="hdr" id="hdr"><div class="wrap">
 <div class="row">
  <div class="l"><button class="burger" id="burger" aria-label="Μενού"><span></span><span></span><span></span></button><button class="ib" id="srchBtn" aria-label="Αναζήτηση">${ic.search}<span>Αναζήτηση</span></button></div>
  <a class="logo" href="demo.html" aria-label="Vourakis, αρχική"><b>VOURAKIS</b><small>ΑΘΗΝΑ · 1926</small></a>
  <div class="r"><a class="ib" href="boutique.html" aria-label="Ραντεβού">${ic.cal}<span>Ραντεβού</span></a><button class="ib" id="wlBtn" aria-label="Η λίστα μου">${ic.heart}<i id="wlN"></i></button><button class="ib" id="bagBtn" aria-label="Τσάντα">${ic.bag}<i id="bagN"></i></button></div>
 </div>
 <nav class="nav">${NAV.map(([h,t,k,m])=> m ? `<div><a href="${h}" class="${k===here?"on":""}">${t}</a>${mega}</div>` : `<a href="${h}" class="${k===here?"on":""}">${t}</a>`).join("")}</nav>
</div></header>
<div class="mm" id="mm"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:28px"><a class="logo" href="demo.html" style="align-items:flex-start"><b style="font-size:22px;margin:0">VOURAKIS</b><small>ΑΘΗΝΑ · 1926</small></a><button class="x" id="mmx" aria-label="Κλείσιμο">×</button></div>
 ${NAV.map(([h,t])=>`<a class="big" href="${h}">${t}</a>`).join("")}<hr>
 ${Object.entries(CAT).map(([k,v])=>`<a class="sm" href="shop.html?c=${k}">${v}</a>`).join("")}<a class="sm" href="shop.html?col=centenaire">Η συλλογή Εκατό</a><hr>
 <a class="sm" href="tel:${TEL}">Τηλέφωνο · ${TELT}</a><a class="sm" href="${MAP}" target="_blank" rel="noopener">${ADDR}</a><a class="sm" href="${IG}" target="_blank" rel="noopener">Instagram</a></div>
<div class="srch" id="srch" role="dialog" aria-label="Αναζήτηση"><div class="wrap"><div class="in">${ic.search.replace("<svg",'<svg style="width:26px;height:26px;fill:none;stroke:currentColor;stroke-width:1.1"')}<input id="sq" placeholder="Αναζητήστε ένα κόσμημα" autocomplete="off"><button class="x" id="sx" aria-label="Κλείσιμο">×</button></div>
 <div class="sg">${["Μονόπετρο","Ριβιέρα","Σμαράγδι","Ρουμπίνι","Σκουλαρίκια","Σμάλτο"].map(s=>`<button type="button" data-sg="${s}">${s}</button>`).join("")}</div><div class="res" id="sres"></div></div></div>`);
if(SHOP) document.body.insertAdjacentHTML("beforeend", `
<section class="sec tight nl" style="border-top:1px solid var(--line)"><div class="narrow"><p class="up mute">Τα νέα της Maison</p><h2 style="margin-top:16px;font-size:clamp(28px,3vw,40px)">Πρώτοι στις νέες δημιουργίες</h2><p class="small" style="margin-top:14px">Προσκλήσεις σε ιδιωτικές παρουσιάσεις, νέα κομμάτια από το εργαστήριο και οι εκδηλώσεις της επετείου.</p><form id="news"><input type="email" required placeholder="Η διεύθυνση email σας" aria-label="Email"><button>Εγγραφή</button></form></div></section>
<footer class="foot"><div class="wrap"><div class="g">
 <div><a class="logo" href="demo.html"><b>VOURAKIS</b><small>ΑΘΗΝΑ · 1926</small></a><p class="small" style="margin-top:22px;max-width:330px">Χειροποίητα κοσμήματα υψηλής κοσμηματοποιίας και δημιουργίες κατά παραγγελία, από το 1926 στην Αθήνα.</p><p class="small" style="margin-top:16px">${ADDR}<br><a href="tel:${TEL}">${TELT}</a></p></div>
 <div><h4>Κοσμήματα</h4><ul>${Object.entries(CAT).map(([k,v])=>`<li><a href="shop.html?c=${k}">${v}</a></li>`).join("")}<li><a href="shop.html?col=hj">Υψηλή κοσμηματοποιία</a></li><li><a href="shop.html?col=solitaire">Μονόπετρα & βέρες</a></li></ul></div>
 <div><h4>Υπηρεσίες</h4><ul><li><a href="boutique.html">Ραντεβού στη boutique</a></li><li><a href="boutique.html?m=video">Ραντεβού με βιντεοκλήση</a></li><li><a href="bespoke.html">Bespoke</a></li><li><a href="boutique.html?s=care">Καθαρισμός & επισκευή</a></li><li><a href="maison.html#care">Παράδοση & επιστροφές</a></li></ul></div>
 <div><h4>Η Maison</h4><ul><li><a href="maison.html">100 χρόνια Vourakis</a></li><li><a href="maison.html#craft">Το εργαστήριο</a></li><li><a href="maison.html#press">Τύπος</a></li><li><a href="${IG}" target="_blank" rel="noopener">Instagram</a></li><li><a href="admin.html">Διαχείριση</a></li></ul></div>
</div><div class="b"><span>© ${new Date().getFullYear()} Vourakis · Αθήνα · Όροι χρήσης · Πολιτική απορρήτου</span><span>Demo από <a href="https://opensite.gr" target="_blank" rel="noopener" class="tl">OpenSite</a> · ενδεικτικές φωτογραφίες</span></div></div></footer>
<div class="mbar"><a class="btn btn-o" href="boutique.html">Ραντεβού</a><button class="btn" id="mBag">Τσάντα · <span id="mBagN">0</span></button></div>`);
document.body.insertAdjacentHTML("beforeend", `<div class="scrim" id="scrim"></div><aside class="drawer" id="drawer" role="dialog" aria-modal="true"><div class="dr-h"><h3 id="drT"></h3><button id="drX" aria-label="Κλείσιμο">×</button></div><div class="dr-b" id="drB"></div></aside>
<div class="lb" id="lb"><button class="x" aria-label="Κλείσιμο">×</button><img id="lbImg" alt=""></div><div class="toast" id="toast" role="status"></div>`);

const toast = t => { const el = $("#toast"); el.textContent = t; el.classList.add("on"); clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove("on"), 2800); };
const io = new IntersectionObserver(e => e.forEach(x => { if(x.isIntersecting){ x.target.classList.add("in"); io.unobserve(x.target); } }), {threshold:.08, rootMargin:"0px 0px -40px 0px"});
const reveal = () => $$(".rv:not(.in)").forEach(e => io.observe(e));
function openDr(t, html, bind){ $("#drT").textContent = t; $("#drB").innerHTML = html; $("#drawer").classList.add("on"); $("#scrim").classList.add("on"); document.body.style.overflow = "hidden"; bind && bind($("#drB")); }
function closeAll(){ $("#drawer").classList.remove("on"); $("#scrim").classList.remove("on"); document.body.style.overflow = ""; const s = $("#srch"); s && s.classList.remove("on"); const m = $("#mm"); m && m.classList.remove("on"); $("#lb").classList.remove("on"); }
$("#drX").onclick = closeAll; $("#scrim").onclick = closeAll; $("#lb").onclick = () => $("#lb").classList.remove("on");
addEventListener("keydown", e => { if(e.key === "Escape") closeAll(); });
document.addEventListener("click", e => { const z = e.target.closest(".zoomable"); if(!z) return; const im = z.querySelector("img"); $("#lbImg").src = im.src; $("#lb").classList.add("on"); });
if(SHOP){
  $("#burger").onclick = () => $("#mm").classList.add("on"); $("#mmx").onclick = () => $("#mm").classList.remove("on");
  const h = $("#hdr"); const onS = () => { h.classList.toggle("solid", scrollY > 40); h.classList.toggle("sh", scrollY > 10); }; addEventListener("scroll", onS, {passive:true}); onS();
  $("#news").onsubmit = e => { e.preventDefault(); toast("Ευχαριστούμε. Θα λαμβάνετε τα νέα της Maison."); e.target.reset(); };
}

/* ---------- αναζήτηση ---------- */
const norm = s => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
const find = q => { const w = norm(q).split(/\s+/).filter(Boolean); return P.filter(p => { const h = norm(`${p.n} ${CAT[p.c]} ${p.sp} ${p.co.map(c=>COLL[c]).join(" ")} ${p.st.map(s=>STONE[s]).join(" ")}`); return w.every(x => h.includes(x.slice(0, Math.max(3, x.length - 2)))); }); };
const drawS = () => { const q = $("#sq").value.trim(), L = q ? find(q) : P.filter(p => p.co.includes("centenaire"));
  $("#sres").innerHTML = (q ? `<p class="small" style="grid-column:1/-1">${L.length} κοσμήματα · <a class="tl" href="shop.html?q=${encodeURIComponent(q)}">Δείτε τα όλα</a></p>` : `<p class="up mute" style="grid-column:1/-1">Από τη συλλογή Εκατό</p>`) + L.slice(0, 6).map(p => `<a href="product.html?id=${p.id}"><div class="im">${pic(p.im[0], p.n)}</div><span>${p.n}<br><span class="mute">${priceT(p)}</span></span></a>`).join(""); };
if(SHOP){ $("#srchBtn").onclick = () => { $("#srch").classList.add("on"); $("#scrim").classList.add("on"); drawS(); setTimeout(() => $("#sq").focus(), 120); };
  $("#sx").onclick = closeAll; $("#sq").oninput = drawS; $("#sq").onkeydown = e => { if(e.key === "Enter" && $("#sq").value.trim()) location.href = "shop.html?q=" + encodeURIComponent($("#sq").value.trim()); };
  $(".sg").onclick = e => { const b = e.target.closest("[data-sg]"); if(b){ $("#sq").value = b.dataset.sg; drawS(); } }; }

/* ---------- λίστα & τσάντα ---------- */
let bag = store.get("bag", []).filter(i => byId(i.id)), wl = store.get("wl", []).filter(byId);
const badge = () => { if(!SHOP) return; const n = bag.length; $("#bagN").textContent = n || ""; $("#mBagN").textContent = n; $("#wlN").textContent = wl.length || ""; };
const saveBag = () => { store.set("bag", bag); badge(); };
const toggleWl = id => { wl = wl.includes(id) ? wl.filter(x => x !== id) : [...wl, id]; store.set("wl", wl); badge(); $$(`[data-wl="${id}"]`).forEach(b => b.classList.toggle("on", wl.includes(id))); toast(wl.includes(id) ? "Προστέθηκε στη λίστα σας" : "Αφαιρέθηκε από τη λίστα σας"); };
const card = (p, cls = "") => `<article class="pc rv ${cls}"><a class="im" href="product.html?id=${p.id}">${p.co.includes("hj") ? '<span class="tg">Υψηλή κοσμηματοποιία</span>' : p.co.includes("centenaire") ? '<span class="tg">Εκατό</span>' : ""}${pic(p.im[0], p.n)}${pic(p.im[1] || base0(p.im[0]) + "~50,45,1.45", "")}</a><button class="wl ${wl.includes(p.id) ? "on" : ""}" data-wl="${p.id}" aria-label="Στη λίστα μου">${ic.heart}</button><a class="nm" href="product.html?id=${p.id}">${p.n}</a><span class="sp">${p.sp.split(" · ")[0]}</span><span class="pr">${priceT(p)}</span></article>`;
document.addEventListener("click", e => { const w = e.target.closest("[data-wl]"); if(w){ e.preventDefault(); toggleWl(w.dataset.wl); } });

/* ---------- ταμείο ---------- */
const SHIP = {btq:["Παραλαβή από τη boutique","Βουκουρεστίου 8 · με ιδιωτική παρουσίαση του κοσμήματος",0],att:["Παράδοση στο χέρι εντός Αττικής","Από συνεργάτη της Maison, κατόπιν συνεννόησης, εργάσιμες",0],gr:["Ασφαλισμένη αποστολή στην Ελλάδα","Courier αξιών, 1-3 εργάσιμες, με υπογραφή",0],intl:["Ασφαλισμένη αποστολή στο εξωτερικό","Express αξιών, 2-5 εργάσιμες, δασμοί κατά περίπτωση",45]};
const PAY = {card:["Κάρτα","Visa, Mastercard, American Express, Apple Pay"],inst:["Άτοκες δόσεις","Έως 12 δόσεις με πιστωτική κάρτα ελληνικής τράπεζας"],bank:["Τραπεζική μεταφορά","Η παραγγελία δεσμεύεται για 3 εργάσιμες"],btq:["Πληρωμή στη boutique","Κατά την παραλαβή, με κάρτα ή μεταφορά"]};
let co = {step:1, ship:"btq", pay:"card", gift:true, n:6};
const bagSub = () => bag.reduce((a, i) => a + byId(i.id).p, 0);
const shipC = () => SHIP[co.ship][2];
function openBag(){ co.step = 1; openDr("Η τσάντα σας", bagHTML(), bindBag); }
const bagHTML = () => {
  if(!bag.length) return `<div class="done"><p class="up mute">Η τσάντα σας</p><h3>Είναι άδεια</h3><p class="small">Ανακαλύψτε τη συλλογή Εκατό ή κλείστε ένα ραντεβού για να δείτε τα κομμάτια από κοντά.</p><div style="display:grid;gap:10px;margin-top:28px"><a class="btn" href="shop.html?col=centenaire">Η συλλογή Εκατό</a><a class="btn btn-o" href="boutique.html">Ραντεβού στη boutique</a></div></div>`;
  const s = bagSub();
  if(co.step === 1) return bag.map((i, k) => { const p = byId(i.id); return `<div class="ci"><div class="im">${pic(p.im[0])}</div><div><a href="product.html?id=${p.id}">${p.n}</a><small>${p.sp}${i.size ? `<br>Νούμερο ${i.size}` : ""}${i.eng ? `<br>Χαραγή: «${esc(i.eng)}»` : ""}</small><button class="rm" data-rm="${k}">Αφαίρεση</button></div><div style="text-align:right">${eur(p.p)}</div></div>`; }).join("") +
    `<div class="giftnote"><div class="box">VK</div><div>Κάθε κόσμημα παραδίδεται στη θήκη της Maison, με πιστοποιητικό γνησιότητας και κάρτα με το μήνυμά σας.</div></div>
     <div style="margin-top:22px"><div class="sumr"><span>Υποσύνολο</span><span>${eur(s)}</span></div><div class="sumr"><span>Ασφαλισμένη παράδοση</span><span>Δωρεάν στην Ελλάδα</span></div><div class="sumr t"><span>Σύνολο</span><span>${eur(s)}</span></div><p class="small mute" style="margin-top:8px">ή 12 άτοκες δόσεις των ${eur(Math.round(s / 12 * 100) / 100)}</p></div>
     <button class="btn" style="width:100%;margin-top:24px" id="goCo">Ολοκλήρωση αγοράς</button><a class="btn btn-o" style="width:100%;margin-top:8px" href="boutique.html">Θέλω να τα δω πρώτα στη boutique</a>`;
  const T = s + shipC();
  const opt = (name, obj, cur) => `<div class="opts">${Object.entries(obj).map(([k, v]) => `<label><input type="radio" name="${name}" value="${k}" ${cur === k ? "checked" : ""}><span>${v[0]}<small>${v[1]}</small></span>${name === "ship" ? `<em>${v[2] ? eur(v[2]) : "Δωρεάν"}</em>` : ""}</label>`).join("")}</div>`;
  const me = store.get("me", {});
  return `<button class="small tl" id="back">← Επιστροφή στην τσάντα</button>
   <p class="stepn">1 · Στοιχεία</p>
   <div class="two"><label class="field"><span>Ονοματεπώνυμο</span><input id="cn" autocomplete="name" value="${esc(me.n || "")}"></label><label class="field"><span>Τηλέφωνο</span><input id="cm" inputmode="tel" autocomplete="tel" value="${esc(me.m || "")}"></label></div>
   <label class="field"><span>Email</span><input id="ce" type="email" autocomplete="email" value="${esc(me.e || "")}"></label>
   <p class="stepn">2 · Παράδοση</p>${opt("ship", SHIP, co.ship)}
   ${co.ship === "btq" ? `<p class="small" style="margin-top:12px">Θα σας καλέσουμε για να ορίσουμε ημέρα και ώρα. Το κόσμημα σας περιμένει στο ιδιωτικό σαλόνι της boutique.</p><input type="hidden" id="ca" value="Boutique">` : co.ship === "intl" ? `<div class="two" style="margin-top:12px"><label class="field"><span>Χώρα</span><select id="cc">${["Κύπρος","Ηνωμένο Βασίλειο","Γαλλία","Γερμανία","Ελβετία","Ηνωμένα Αραβικά Εμιράτα","ΗΠΑ"].map(c => `<option>${c}</option>`).join("")}</select></label><label class="field"><span>Διεύθυνση</span><input id="ca" autocomplete="street-address"></label></div>` : `<label class="field" style="margin-top:12px"><span>Διεύθυνση, Τ.Κ., πόλη</span><input id="ca" autocomplete="street-address"></label>`}
   <label class="chk"><input type="checkbox" id="cg" ${co.gift ? "checked" : ""}><span>Είναι δώρο · συσκευασία δώρου και κάρτα με μήνυμα, χωρίς τιμή στο δέμα</span></label>
   ${co.gift ? `<label class="field" style="margin-top:12px"><span>Το μήνυμά σας</span><textarea id="cgm" placeholder="Γράφεται με το χέρι σε κάρτα της Maison"></textarea></label>` : ""}
   <p class="stepn">3 · Πληρωμή</p>${opt("pay", co.ship === "intl" ? {card:PAY.card, bank:PAY.bank} : co.ship === "btq" ? PAY : {card:PAY.card, inst:PAY.inst, bank:PAY.bank}, co.pay)}
   ${co.pay === "inst" ? `<label class="field" style="margin-top:12px"><span>Αριθμός δόσεων</span><select id="cnI">${[3,6,9,12].map(n => `<option value="${n}" ${co.n === n ? "selected" : ""}>${n} άτοκες δόσεις των ${eur(Math.round(T / n * 100) / 100)}</option>`).join("")}</select></label>` : ""}
   <div style="margin-top:22px"><div class="sumr"><span>Κοσμήματα</span><span>${eur(s)}</span></div><div class="sumr"><span>Παράδοση</span><span>${shipC() ? eur(shipC()) : "Δωρεάν"}</span></div><div class="sumr t"><span>Σύνολο</span><span>${eur(T)}</span></div></div>
   <p class="err" id="cerr"></p><button class="btn" style="width:100%" id="place">${co.pay === "card" ? "Πληρωμή " + eur(T) : co.pay === "inst" ? `Πληρωμή σε ${co.n} δόσεις` : "Υποβολή παραγγελίας"}</button>
   <p class="small mute" style="text-align:center;margin-top:12px">Ασφαλής πληρωμή με 3-D Secure. Κάθε παραγγελία επιβεβαιώνεται τηλεφωνικά από σύμβουλο της Maison.</p>`;
};
const bindBag = b => {
  b.onclick = e => { const t = e.target, rm = t.closest("[data-rm]");
    if(rm){ bag.splice(+rm.dataset.rm, 1); saveBag(); b.innerHTML = bagHTML(); }
    if(t.closest("#goCo")){ co.step = 2; $("#drT").textContent = "Ολοκλήρωση αγοράς"; b.innerHTML = bagHTML(); b.scrollTop = 0; }
    if(t.closest("#back")){ co.step = 1; $("#drT").textContent = "Η τσάντα σας"; b.innerHTML = bagHTML(); }
    if(t.closest("#place")){ const n = $("#cn").value.trim(), m = $("#cm").value, em = $("#ce").value.trim(), a = $("#ca").value.trim();
      if(!n || m.replace(/\D/g, "").length < 10 || !/^\S+@\S+\.\S+$/.test(em) || !a){ $("#cerr").textContent = "Συμπληρώστε ονοματεπώνυμο, τηλέφωνο, email και διεύθυνση."; return; }
      store.set("me", {n, m, e:em});
      const T = bagSub() + shipC(), no = "VK-" + (26410 + Math.floor(Math.random() * 30));
      const orders = store.get("orders", []); orders.unshift({no, n, t:T, items:bag.map(i => i.id), pay:co.pay, ship:co.ship, d:Date.now()}); store.set("orders", orders);
      const bank = co.pay === "bank" ? `<p class="small" style="margin-top:16px;background:var(--ivory);padding:16px;text-align:left">Τραπεζική μεταφορά στον λογαριασμό της Maison με αιτιολογία <b>${no}</b>. Τα στοιχεία σάς στάλθηκαν και με email.</p>` : "";
      bag = []; saveBag(); co = {step:1, ship:"btq", pay:"card", gift:true, n:6};
      b.innerHTML = `<div class="done"><p class="up mute">Παραγγελία ${no}</p><h3>Σας ευχαριστούμε, ${esc(n.split(" ")[0])}</h3><p class="small">Ένας σύμβουλος της Maison θα σας τηλεφωνήσει σήμερα για να επιβεβαιώσει τις λεπτομέρειες. Η επιβεβαίωση στάλθηκε στο ${esc(em)}.</p>${bank}<a class="btn btn-o" style="margin-top:26px" href="shop.html">Συνέχεια</a></div>`; }
  };
  b.onchange = e => { const t = e.target; const keep = () => { if($("#cn")) store.set("me", {n:$("#cn").value, m:$("#cm").value, e:$("#ce").value}); };
    if(t.name === "ship" || t.name === "pay"){ keep(); co[t.name] = t.value; if(co.ship === "intl" && !["card","bank"].includes(co.pay)) co.pay = "card"; if(co.ship !== "btq" && co.pay === "btq") co.pay = "card"; b.innerHTML = bagHTML(); }
    if(t.id === "cg"){ keep(); co.gift = t.checked; b.innerHTML = bagHTML(); }
    if(t.id === "cnI"){ keep(); co.n = +t.value; b.innerHTML = bagHTML(); }
  };
};
if(SHOP){ $("#bagBtn").onclick = openBag; $("#mBag").onclick = openBag;
  $("#wlBtn").onclick = () => openDr("Η λίστα μου", wl.length ? `<p class="small" style="margin-bottom:22px">Μπορείτε να ζητήσετε να δείτε τα κομμάτια της λίστας σας στη boutique, σε ένα ραντεβού.</p><div class="grid" style="grid-template-columns:1fr 1fr;gap:30px 12px">${wl.map(id => card(byId(id), "in")).join("")}</div><a class="btn" style="width:100%;margin-top:30px" href="boutique.html?wl=1">Ραντεβού για τη λίστα μου</a>` : `<div class="done"><h3>Η λίστα σας είναι άδεια</h3><p class="small">Πατήστε την καρδιά σε όποιο κόσμημα σας αρέσει. Θα το βρίσκετε εδώ και θα μπορείτε να το ζητήσετε στο ραντεβού σας.</p></div>`); }
badge();

/* ---------- ερώτηση για κόσμημα (σύμβουλος) ---------- */
const askHTML = p => `<p class="small" style="margin-bottom:22px">${p ? `Για το <b>${p.n}</b> (${ref(p)}). ` : ""}Ένας σύμβουλος της Maison θα σας απαντήσει την ίδια μέρα, με τον τρόπο που προτιμάτε.</p>
 <div class="two"><label class="field"><span>Ονοματεπώνυμο</span><input id="an"></label><label class="field"><span>Τηλέφωνο</span><input id="am" inputmode="tel"></label></div>
 <label class="field"><span>Email</span><input id="ae" type="email"></label>
 <label class="field"><span>Πώς να επικοινωνήσουμε;</span><select id="aw"><option>Τηλεφωνικά</option><option>Με email</option><option>Με μήνυμα στο Instagram</option><option>Με βιντεοκλήση</option></select></label>
 <label class="field"><span>Μήνυμα</span><textarea id="ax">${p ? `Θα ήθελα περισσότερες πληροφορίες για το ${p.n}.` : ""}</textarea></label>
 <p class="err" id="aerr"></p><button class="btn" style="width:100%" id="asend">Αποστολή</button>
 <div class="adv" style="margin-top:26px"><a href="tel:${TEL}">${ic.phone} ${TELT}</a><a href="${IG}" target="_blank" rel="noopener">${ic.chat} Μήνυμα στο Instagram</a></div>`;
const openAsk = p => openDr(p && !p.p ? "Ιδιωτική παρουσίαση" : "Μιλήστε με σύμβουλο", askHTML(p), b => { $("#asend", b).onclick = () => { const n = $("#an").value.trim(), m = $("#am").value;
  if(!n || m.replace(/\D/g, "").length < 10){ $("#aerr").textContent = "Συμπληρώστε όνομα και τηλέφωνο."; return; }
  const L = store.get("asks", []); L.unshift({n, m, e:$("#ae").value, w:$("#aw").value, p:p ? p.id : null, x:$("#ax").value, d:Date.now()}); store.set("asks", L);
  b.innerHTML = `<div class="done"><p class="up mute">Το μήνυμά σας στάλθηκε</p><h3>Σας ευχαριστούμε</h3><p class="small">Θα επικοινωνήσουμε μαζί σας σήμερα, ${$("#aw") ? "" : ""}στο ${esc(m)}.</p></div>`; }; });
document.addEventListener("click", e => { const a = e.target.closest("[data-ask]"); if(a){ e.preventDefault(); openAsk(byId(a.dataset.ask)); } });

/* ========== ΣΕΛΙΔΕΣ ========== */
if(PAGE === "home"){
  $("#cats").innerHTML = [["rings","v32","Από 1.500 €"],["earrings","v60","Από 4.500 €"],["necklaces","v52","Από 1.800 €"],["bracelets","v42~50,50,1.25","Από 2.750 €"]].map(([k, im, t], i) => `<a class="cat rv d${i}" href="shop.html?c=${k}"><div class="im">${pic(im, CAT[k])}</div><p>${CAT[k]}</p><small class="mute small">${t}</small></a>`).join("");
  $("#rail").innerHTML = ["monopetro-1926","fylla-elias","riviera-225","smaragdi-earrings","gardenia","toi-et-moi","dini","katarraktis","rodo"].map(id => card(byId(id))).join("");
  $("#hjN").innerHTML = ["athina","art-deco","nychta"].map(id => { const p = byId(id); return `<a href="product.html?id=${id}" style="display:flex;justify-content:space-between;gap:20px;padding:16px 0;border-top:1px solid rgba(255,255,255,.16)"><span class="disp" style="font-size:19px">${p.n}</span><span class="small">${p.p ? eur(p.p) : "Κατόπιν επικοινωνίας"}</span></a>`; }).join("");
  $("#ig").innerHTML = ["v09","v11","v06","v16","v03","v19"].map(im => `<a href="${IG}" target="_blank" rel="noopener" aria-label="Instagram">${pic(im)}</a>`).join("");
  const rail = $("#rail"); $("#rl").onclick = () => rail.scrollBy({left:-rail.clientWidth * .8, behavior:"smooth"}); $("#rr").onclick = () => rail.scrollBy({left:rail.clientWidth * .8, behavior:"smooth"});
}

if(PAGE === "shop"){
  const f = {c:qs.get("c") || "", st:qs.get("st") || "", col:qs.get("col") || "", pr:"", sort:"rec", q:qs.get("q") || ""};
  const HEAD = {
    "": ["Κοσμήματα","Όλες οι δημιουργίες της Maison. Κάθε κόσμημα κατασκευάζεται με το χέρι στο εργαστήριό μας στην Αθήνα."],
    rings: ["Δαχτυλίδια","Μονόπετρα, βέρες και δαχτυλίδια με πολύτιμους λίθους, σε λευκόχρυσο και χρυσό 18 καρατίων."],
    earrings: ["Σκουλαρίκια","Από τα καθημερινά καρφωτά μέχρι τα κρεμαστά για τις μεγάλες βραδιές."],
    necklaces: ["Κολιέ & μενταγιόν","Μενταγιόν για κάθε μέρα και κολιέ υψηλής κοσμηματοποιίας."],
    bracelets: ["Βραχιόλια","Οι ριβιέρες της Maison και βραχιόλια που κατασκευάζονται στο μέγεθος του καρπού σας."],
    centenaire: ["Η συλλογή Εκατό","Δημιουργίες για τα 100 χρόνια της Maison, εμπνευσμένες από το αρχείο του 1926."],
    hj: ["Υψηλή κοσμηματοποιία","Κομμάτια μοναδικά ή σε ελάχιστα αντίτυπα. Τα παρουσιάζουμε σε ιδιωτικό ραντεβού."],
    solitaire: ["Μονόπετρα & βέρες","Για την πιο σημαντική ερώτηση. Κάθε διαμάντι συνοδεύεται από πιστοποιητικό."],
    riviera: ["Riviera","Η ριβιέρα σε βραχιόλι και κολιέ, ένα από τα πιο αγαπημένα σχέδια της Maison."],
    couleur: ["Τα χρώματα της Maison","Σμαράγδια, ρουμπίνια, ζαφείρια και τανζανίτες, επιλεγμένα ένα ένα."],
    email: ["Σμάλτο","Μια τεχνική που η Maison δουλεύει εδώ και δεκαετίες."]
  };
  const draw = () => {
    const [h, d] = f.q ? [`«${f.q}»`, "Αποτελέσματα αναζήτησης"] : f.st && !f.c && !f.col ? [STONE[f.st], "Κοσμήματα με " + STONE[f.st].toLowerCase() + ", επιλεγμένα ένα ένα από τον γεμολόγο μας."] : (f.col && HEAD[f.col]) || HEAD[f.c] || HEAD[""];
    $("#phT").textContent = h; $("#phD").textContent = d; $("#crumbT").textContent = h; document.title = h.replace(/[«»]/g, "") + " · Vourakis";
    let L = f.q ? find(f.q) : P.slice();
    if(f.c) L = L.filter(p => p.c === f.c); if(f.st) L = L.filter(p => p.st.includes(f.st)); if(f.col) L = L.filter(p => p.co.includes(f.col));
    if(f.pr === "a") L = L.filter(p => p.p && p.p < 5000); if(f.pr === "b") L = L.filter(p => p.p >= 5000 && p.p <= 15000); if(f.pr === "c") L = L.filter(p => !p.p || p.p > 15000);
    if(f.sort === "lo") L.sort((a, b) => (a.p || 1e9) - (b.p || 1e9)); if(f.sort === "hi") L.sort((a, b) => (b.p || 1e9) - (a.p || 1e9));
    $("#cnt").textContent = L.length + (L.length === 1 ? " κόσμημα" : " κοσμήματα");
    $$("#fc button").forEach(b => b.classList.toggle("on", b.dataset.c === f.c));
    const ed = `<a class="edt rv" href="${f.c === "rings" || f.col === "solitaire" ? "bespoke.html" : "maison.html"}">${pic(f.c === "rings" || f.col === "solitaire" ? "v06" : f.c === "earrings" ? "v16" : f.c === "necklaces" ? "v02" : "v19", "")}<div class="t"><span class="up">${f.c === "rings" || f.col === "solitaire" ? "Bespoke" : "Η Maison"}</span><p>${f.c === "rings" || f.col === "solitaire" ? "Το δαχτυλίδι που ονειρεύεστε δεν χρειάζεται να υπάρχει ακόμα." : "Κάθε κόσμημα γεννιέται στο εργαστήριό μας, όπως το 1926."}</p><span class="lnk">${f.c === "rings" || f.col === "solitaire" ? "Σχεδιάστε το μαζί μας" : "Η ιστορία μας"}</span></div></a>`;
    const cards = L.map(p => card(p));
    if(cards.length > 5) cards.splice(4, 0, ed);
    $("#grid").innerHTML = cards.join("") || `<div class="empty"><h3>Δεν βρέθηκαν κοσμήματα</h3><p class="small" style="margin:12px 0 24px">Δοκιμάστε άλλο φίλτρο ή ζητήστε μας να το δημιουργήσουμε για εσάς.</p><a class="btn" href="bespoke.html">Bespoke</a></div>`;
    reveal();
  };
  $("#fc").innerHTML = `<button data-c="">Όλα</button>` + Object.entries(CAT).map(([k, v]) => `<button data-c="${k}">${v}</button>`).join("");
  $("#fst").innerHTML = `<option value="">Λίθος: όλοι</option>` + Object.entries(STONE).map(([k, v]) => `<option value="${k}">${v}</option>`).join(""); $("#fst").value = f.st;
  $("#fcol").innerHTML = `<option value="">Συλλογή: όλες</option>` + Object.entries(COLL).map(([k, v]) => `<option value="${k}">${v}</option>`).join(""); $("#fcol").value = f.col;
  $("#fc").onclick = e => { const b = e.target.closest("[data-c]"); if(b){ f.c = b.dataset.c; f.q = ""; draw(); } };
  $("#fst").onchange = e => { f.st = e.target.value; draw(); }; $("#fcol").onchange = e => { f.col = e.target.value; draw(); };
  $("#fpr").onchange = e => { f.pr = e.target.value; draw(); }; $("#fso").onchange = e => { f.sort = e.target.value; draw(); };
  draw();
}

if(PAGE === "product"){
  const p = byId(qs.get("id")) || P[0], g = gallery(p);
  document.title = p.n + " · Vourakis";
  const seen = [p.id, ...store.get("seen", []).filter(x => x !== p.id)].slice(0, 10); store.set("seen", seen);
  const isRing = p.c === "rings", SIZES = [48,49,50,51,52,53,54,55,56,57,58,59,60,61];
  let size = null;
  $("#crumb").innerHTML = `<a href="demo.html">Αρχική</a> &nbsp;/&nbsp; <a href="shop.html?c=${p.c}">${CAT[p.c]}</a> &nbsp;/&nbsp; ${p.n}`;
  $("#gal").innerHTML = g.map((im, i) => `<div class="zoomable">${pic(im, p.n, i > 0)}</div>`).join("");
  $("#info").innerHTML = `<p class="up mute">${p.co.includes("hj") ? "Υψηλή κοσμηματοποιία" : p.co.includes("centenaire") ? "Συλλογή Εκατό · 1926–2026" : CAT[p.c]}</p>
   <h1>${p.n}</h1><p class="spec">${p.sp}</p>
   <p class="price">${priceT(p)}</p>${p.p ? `<p class="inst">${inst(p)}</p>` : `<p class="inst">Παρουσιάζεται σε ιδιωτικό ραντεβού στη boutique ή με βιντεοκλήση.</p>`}
   <p class="avail"><i class="${p.mo ? "mo" : ""}"></i>${p.mo ? "Κατασκευάζεται κατά παραγγελία στο εργαστήριό μας · 4 έως 6 εβδομάδες" : "Διαθέσιμο · αποστολή σε 1-3 εργάσιμες ή παραλαβή από τη boutique"}</p>
   ${p.p ? `${isRing ? `<div class="opt"><div class="lbl"><span>Νούμερο</span><button class="tl" id="szG" style="letter-spacing:.06em;text-transform:none">Βρείτε το νούμερό σας</button></div><div class="sizes" id="sizes">${SIZES.map(s => `<button type="button" data-s="${s}">${s}</button>`).join("")}</div></div>` : ""}
   <label class="chk" style="margin-top:22px"><input type="checkbox" id="eng"><span>Δωρεάν χαραγή ${isRing ? "στο εσωτερικό" : "στο πίσω μέρος"} · έως 20 χαρακτήρες</span></label>
   <div class="engr" id="engw"><input id="engt" maxlength="20" placeholder="π.χ. Για πάντα · 17.12.2026"></div>
   <div class="acts"><button class="btn" id="add">Προσθήκη στην τσάντα</button><button class="wlb ${wl.includes(p.id) ? "on" : ""}" data-wl="${p.id}" aria-label="Στη λίστα μου">${ic.heart}</button></div>` :
   `<div class="acts"><button class="btn" data-ask="${p.id}">Ζητήστε ιδιωτική παρουσίαση</button><button class="wlb ${wl.includes(p.id) ? "on" : ""}" data-wl="${p.id}" aria-label="Στη λίστα μου">${ic.heart}</button></div>`}
   <div class="adv"><a href="boutique.html?p=${p.id}">${ic.cal} Κλείστε ραντεβού για να το δείτε από κοντά</a><button data-ask="${p.id}">${ic.chat} Μιλήστε με σύμβουλο</button><a href="tel:${TEL}">${ic.phone} ${TELT}</a></div>
   <div class="acc">
    <details open><summary>Περιγραφή</summary><div class="in"><p>${p.d}</p></div></details>
    <details><summary>Λεπτομέρειες</summary><div class="in"><table><tr><td>Κωδικός</td><td>${ref(p)}</td></tr><tr><td>Μέταλλο</td><td>${p.sp.split(" · ")[0]}</td></tr><tr><td>Λίθοι</td><td>${p.sp.split(" · ").slice(1).join(", ")}</td></tr><tr><td>Κατασκευή</td><td>Χειροποίητο, Αθήνα</td></tr><tr><td>Πιστοποίηση</td><td>${p.st.includes("d") ? "Πιστοποιητικό διαμαντιών" : "Πιστοποιητικό λίθου"} και γνησιότητας Vourakis</td></tr></table></div></details>
    <details><summary>Παράδοση & επιστροφές</summary><div class="in"><p>Δωρεάν ασφαλισμένη παράδοση σε όλη την Ελλάδα, με υπογραφή. Παράδοση στο χέρι εντός Αττικής ή παραλαβή από τη boutique με ιδιωτική παρουσίαση. Επιστροφή μέσα σε 14 ημέρες για κοσμήματα χωρίς χαραγή ή μετατροπή.</p></div></details>
    <details><summary>Φροντίδα & εγγύηση</summary><div class="in"><p>Εγγύηση κατασκευής εφ' όρου ζωής. Δωρεάν καθαρισμός και έλεγχος των νυχιών στη boutique, όσες φορές χρειαστεί. Αλλαγή νούμερου στα δαχτυλίδια χωρίς χρέωση τον πρώτο χρόνο.</p></div></details>
   </div>`;
  if(p.p){
    if(isRing){ $("#sizes").onclick = e => { const b = e.target.closest("[data-s]"); if(!b) return; size = +b.dataset.s; $$("#sizes button").forEach(x => x.classList.toggle("on", x === b)); };
      $("#szG").onclick = () => openDr("Το νούμερό σας", `<p class="small" style="margin-bottom:20px">Μετρήστε την περιφέρεια του δαχτύλου σας σε χιλιοστά με μια κλωστή. Το ελληνικό νούμερο είναι σχεδόν ίδιο με την περιφέρεια.</p><table class="tbl"><tr><th>Νούμερο</th><th>Περιφέρεια</th><th>Διάμετρος</th></tr>${SIZES.map(s => `<tr><td>${s}</td><td>${s} mm</td><td>${(s / Math.PI).toFixed(1)} mm</td></tr>`).join("")}</table><p class="small" style="margin-top:20px">Δεν είστε σίγουροι; Επιλέξτε το πλησιέστερο. Η αλλαγή νούμερου είναι δωρεάν τον πρώτο χρόνο. Μπορούμε επίσης να σας στείλουμε δωρεάν δακτυλιόμετρο.</p>`); }
    $("#eng").onchange = e => $("#engw").classList.toggle("on", e.target.checked);
    $("#add").onclick = () => { if(isRing && !size){ toast("Επιλέξτε νούμερο"); $("#sizes").scrollIntoView({behavior:"smooth", block:"center"}); return; }
      bag.push({id:p.id, size, eng:$("#eng").checked ? $("#engt").value.trim() : ""}); saveBag(); toast(p.n + " · στην τσάντα σας"); openBag(); };
  }
  const sib = P.filter(x => x.id !== p.id && x.c !== p.c && x.st.some(s => p.st.includes(s) && s !== "d")).slice(0, 4);
  const more = [...sib, ...P.filter(x => x.id !== p.id && x.c === p.c && !sib.includes(x))].slice(0, 4);
  $("#moreT").textContent = sib.length ? "Ολοκληρώστε το σετ" : "Μπορεί επίσης να σας αρέσουν";
  $("#more").innerHTML = more.map(x => card(x)).join("");
  const sn = seen.slice(1).map(byId).filter(Boolean); if(sn.length){ $("#seenS").hidden = false; $("#seen").innerHTML = sn.slice(0, 4).map(x => card(x)).join(""); }
  reveal();
}

/* ---------- ραντεβού ---------- */
const PURP = {view:["Προβολή κοσμημάτων","Δείτε και δοκιμάστε κομμάτια της επιλογής σας"],bridal:["Μονόπετρα & βέρες","Για πρόταση γάμου ή για τις βέρες σας"],bespoke:["Bespoke","Σχεδιάστε ένα κόσμημα μαζί με το εργαστήριο"],care:["Καθαρισμός & επισκευή","Φροντίδα, αλλαγή νούμερου, έλεγχος νυχιών"],val:["Εκτίμηση","Εκτίμηση οικογενειακού κοσμήματος"]};
const MODE = {btq:["Στη boutique","Βουκουρεστίου 8, στο ιδιωτικό μας σαλόνι"],video:["Βιντεοκλήση","Από όπου βρίσκεστε, με σύμβουλο της Maison"]};
const DAYS = ["Κυρ","Δευ","Τρί","Τετ","Πέμ","Παρ","Σάβ"], MON = ["Ιαν","Φεβ","Μαρ","Απρ","Μαΐ","Ιουν","Ιουλ","Αυγ","Σεπ","Οκτ","Νοε","Δεκ"];
const SLOTS = ["10:00","11:00","12:00","13:00","15:00","16:00","17:00","18:00","19:00"];
const taken = (d, s) => ((d.getDate() * 7 + SLOTS.indexOf(s) * 3) % 5 === 0) || (d.getDay() === 6 && SLOTS.indexOf(s) > 4);
if(PAGE === "boutique"){
  const b = {pur:qs.get("s") && PURP[qs.get("s")] ? qs.get("s") : qs.get("p") ? "view" : "view", mode:qs.get("m") === "video" ? "video" : "btq", day:null, slot:null, items:[...(qs.get("p") ? [qs.get("p")] : []), ...(qs.get("wl") ? wl : [])].filter((x, i, a) => byId(x) && a.indexOf(x) === i)};
  const dl = []; const t0 = new Date(); t0.setHours(0,0,0,0); for(let i = 1; dl.length < 16; i++){ const d = new Date(t0); d.setDate(t0.getDate() + i); dl.push(d); }
  const fmt = d => `${DAYS[d.getDay()]} ${d.getDate()} ${MON[d.getMonth()]}`;
  const draw = () => {
    $("#bp").innerHTML = Object.entries(PURP).map(([k, [t, s]]) => `<button type="button" data-pur="${k}" class="${b.pur === k ? "on" : ""}"><b>${t}</b><small>${s}</small></button>`).join("");
    $("#bm").innerHTML = Object.entries(MODE).map(([k, [t, s]]) => `<button type="button" data-mode="${k}" class="${b.mode === k ? "on" : ""}"><b>${t}</b><small>${s}</small></button>`).join("");
    $("#bd").innerHTML = dl.map((d, i) => `<button type="button" data-day="${i}" class="${b.day === i ? "on" : ""}" ${d.getDay() === 0 ? "disabled" : ""}>${DAYS[d.getDay()]}<b>${d.getDate()}</b>${MON[d.getMonth()]}</button>`).join("");
    $("#bs").innerHTML = b.day === null ? `<p class="small mute" style="grid-column:1/-1">Επιλέξτε πρώτα ημέρα.</p>` : SLOTS.filter(s => dl[b.day].getDay() !== 6 || s < "16:00").map(s => `<button type="button" data-slot="${s}" class="${b.slot === s ? "on" : ""}" ${taken(dl[b.day], s) ? "disabled" : ""}>${s}</button>`).join("");
    $("#bi").innerHTML = b.items.length ? b.items.map(id => { const p = byId(id); return `<div style="display:grid;grid-template-columns:56px 1fr auto;gap:12px;align-items:center;margin-bottom:10px"><div style="aspect-ratio:1;overflow:hidden;background:var(--stone)">${pic(p.im[0])}</div><span style="font-size:13px">${p.n}</span><button class="small mute" data-rmi="${id}" aria-label="Αφαίρεση">×</button></div>`; }).join("") : `<p class="small mute">Κανένα ακόμα. Προσθέστε κομμάτια από τον κατάλογο ή τη λίστα σας και θα τα έχουμε έτοιμα.</p>`;
    $("#sum").innerHTML = `<dt>Λόγος</dt><dd>${PURP[b.pur][0]}</dd><dt>Πού</dt><dd>${MODE[b.mode][0]}</dd><dt>Πότε</dt><dd>${b.day !== null ? fmt(dl[b.day]) + (b.slot ? " · " + b.slot : "") : "—"}</dd><dt>Κοσμήματα</dt><dd>${b.items.length || "—"}</dd>`;
  };
  document.addEventListener("click", e => { const t = e.target;
    const pu = t.closest("[data-pur]"), mo = t.closest("[data-mode]"), dy = t.closest("[data-day]"), sl = t.closest("[data-slot]"), ri = t.closest("[data-rmi]");
    if(pu) b.pur = pu.dataset.pur; if(mo) b.mode = mo.dataset.mode; if(dy){ b.day = +dy.dataset.day; b.slot = null; } if(sl) b.slot = sl.dataset.slot; if(ri) b.items = b.items.filter(x => x !== ri.dataset.rmi);
    if(pu || mo || dy || sl || ri) draw(); });
  $("#addW").onclick = () => { const add = wl.filter(x => !b.items.includes(x)); if(!add.length){ toast(wl.length ? "Η λίστα σας είναι ήδη στο ραντεβού" : "Η λίστα σας είναι άδεια"); return; } b.items.push(...add); draw(); toast("Προστέθηκαν " + add.length + " κοσμήματα"); };
  const me = store.get("me", {}); $("#fn").value = me.n || ""; $("#fm").value = me.m || ""; $("#fe").value = me.e || "";
  $("#bookBtn").onclick = () => { const n = $("#fn").value.trim(), m = $("#fm").value;
    if(b.day === null || !b.slot){ $("#berr").textContent = "Επιλέξτε ημέρα και ώρα."; return; }
    if(!n || m.replace(/\D/g, "").length < 10){ $("#berr").textContent = "Συμπληρώστε ονοματεπώνυμο και τηλέφωνο."; return; }
    store.set("me", {n, m, e:$("#fe").value});
    const L = store.get("appts", []); L.unshift({n, m, pur:b.pur, mode:b.mode, when:fmt(dl[b.day]) + " · " + b.slot, items:b.items, note:$("#fx").value, d:Date.now()}); store.set("appts", L);
    $("#bookF").innerHTML = `<div class="done" style="text-align:left;padding:0"><p class="up mute">Το ραντεβού σας</p><h2 style="margin:16px 0 20px">${fmt(dl[b.day])}, ${b.slot}</h2><p class="lede" style="font-size:22px">${b.mode === "btq" ? "Σας περιμένουμε στη Βουκουρεστίου 8." : "Θα λάβετε τον σύνδεσμο της βιντεοκλήσης με email και SMS."}</p><p class="small" style="margin-top:18px;max-width:520px">${PURP[b.pur][0]}${b.items.length ? ` · θα έχουμε έτοιμα ${b.items.length === 1 ? "το κόσμημα" : b.items.length + " κοσμήματα"} της επιλογής σας` : ""}. Θα σας στείλουμε υπενθύμιση την προηγούμενη ημέρα. Για αλλαγή ώρας, καλέστε στο ${TELT}.</p><div style="display:flex;gap:10px;margin-top:32px;flex-wrap:wrap"><a class="btn" href="shop.html">Συνέχεια</a><a class="btn btn-o" href="${MAP}" target="_blank" rel="noopener">Οδηγίες χάρτη</a></div></div>`;
    $("#bookF").scrollIntoView({behavior:"smooth", block:"start"}); };
  draw();
}

/* ---------- bespoke ---------- */
if(PAGE === "bespoke"){
  const s = {step:0, type:null, stone:null, metal:"Λευκόχρυσος 18Κ", budget:null, when:null, contact:"btq"};
  const TYPES = [["eng","Μονόπετρο αρραβώνα","v32"],["band","Βέρες","v38"],["ear","Σκουλαρίκια","v60"],["neck","Κολιέ ή μενταγιόν","v51"],["brace","Βραχιόλι","v43"],["re","Μετατροπή οικογενειακού κοσμήματος","v27"]];
  const STN = [["Διαμάντι","Λευκό, σε όποια κοπή θέλετε","v27"],["Σμαράγδι","Το πράσινο της Maison","v24"],["Ζαφείρι","Μπλε, ροζ ή κίτρινο","v25"],["Ρουμπίνι","Βαθύ κόκκινο","v26"],["Χωρίς λίθο","Καθαρό μέταλλο ή σμάλτο","v23"],["Θα αποφασίσουμε μαζί","Ο γεμολόγος μας θα σας προτείνει","v22"]];
  const BUD = ["2.000 – 5.000 €","5.000 – 10.000 €","10.000 – 25.000 €","Άνω των 25.000 €"], WHEN = ["Σε 1 μήνα","Σε 2-3 μήνες","Σε 6 μήνες","Δεν βιάζομαι"];
  const NAMES = ["Κόσμημα","Λίθος","Λεπτομέρειες","Επικοινωνία"];
  const draw = () => {
    $("#bsSteps").innerHTML = NAMES.map((n, i) => `<span class="${i === s.step ? "on" : i < s.step ? "ok" : ""}">${i + 1} · ${n}</span>`).join("");
    let h = "";
    if(s.step === 0) h = `<h3 class="center" style="margin-bottom:34px">Τι θα θέλατε να δημιουργήσουμε;</h3><div class="tiles">${TYPES.map(([k, t, im]) => `<button type="button" data-ty="${k}" class="${s.type === k ? "on" : ""}"><div class="im">${pic(im, t)}</div><b>${t}</b></button>`).join("")}</div>`;
    if(s.step === 1) h = `<h3 class="center" style="margin-bottom:34px">Ποιος λίθος σας συγκινεί;</h3><div class="tiles">${STN.map(([t, d, im]) => `<button type="button" data-sn="${t}" class="${s.stone === t ? "on" : ""}"><div class="im">${pic(im, t)}</div><b>${t}</b><small>${d}</small></button>`).join("")}</div>
      <p class="qh" style="margin-top:44px">Μέταλλο</p><div class="tiles t4 txt">${["Λευκόχρυσος 18Κ","Κίτρινος χρυσός 18Κ","Ροζ χρυσός 18Κ","Πλατίνα"].map(m => `<button type="button" data-me="${m}" class="${s.metal === m ? "on" : ""}"><b>${m}</b></button>`).join("")}</div>`;
    if(s.step === 2) h = `<p class="qh">Προϋπολογισμός</p><div class="tiles t4 txt">${BUD.map(x => `<button type="button" data-bu="${x}" class="${s.budget === x ? "on" : ""}"><b>${x}</b></button>`).join("")}</div>
      <p class="qh">Πότε το χρειάζεστε;</p><div class="tiles t4 txt">${WHEN.map(x => `<button type="button" data-wh="${x}" class="${s.when === x ? "on" : ""}"><b>${x}</b></button>`).join("")}</div>
      <p class="qh">Πείτε μας την ιστορία του</p><label class="field"><textarea id="bsx" placeholder="Για ποιον είναι, τι του αρέσει, ένα κόσμημα που σας έχει μείνει στο μυαλό...">${esc(s.x || "")}</textarea></label>
      <label class="field"><span>Φωτογραφία έμπνευσης (προαιρετικά)</span><input type="file" id="bsf" accept="image/*" style="padding:12px 14px;height:auto"></label>`;
    if(s.step === 3) h = `<p class="qh">Πώς θέλετε να συνεχίσουμε;</p><div class="tiles txt" style="grid-template-columns:repeat(3,1fr)">${[["btq","Συνάντηση στη boutique","Με τον σχεδιαστή μας, στη Βουκουρεστίου"],["video","Βιντεοκλήση","Από όπου βρίσκεστε"],["phone","Τηλεφωνικά","Θα σας καλέσουμε εμείς"]].map(([k, t, d]) => `<button type="button" data-co="${k}" class="${s.contact === k ? "on" : ""}"><b>${t}</b><small>${d}</small></button>`).join("")}</div>
      <div class="two" style="margin-top:34px"><label class="field"><span>Ονοματεπώνυμο</span><input id="bsn" value="${esc(store.get("me", {}).n || "")}"></label><label class="field"><span>Τηλέφωνο</span><input id="bsm" inputmode="tel" value="${esc(store.get("me", {}).m || "")}"></label></div><label class="field"><span>Email</span><input id="bse" type="email" value="${esc(store.get("me", {}).e || "")}"></label>
      <p class="small mute" style="margin-top:10px">Η πρώτη συνάντηση και τα αρχικά σκίτσα δεν έχουν καμία δέσμευση.</p>`;
    $("#bsBody").innerHTML = h;
    $("#bsPrev").style.visibility = s.step ? "visible" : "hidden";
    $("#bsNext").textContent = s.step === 3 ? "Αποστολή αιτήματος" : "Συνέχεια";
    $("#bsErr").textContent = "";
  };
  document.addEventListener("click", e => { const t = e.target; const ty = t.closest("[data-ty]"), sn = t.closest("[data-sn]"), me = t.closest("[data-me]"), bu = t.closest("[data-bu]"), wh = t.closest("[data-wh]"), cc = t.closest("[data-co]");
    if($("#bsx")) s.x = $("#bsx").value;
    if(ty) s.type = ty.dataset.ty; if(sn) s.stone = sn.dataset.sn; if(me) s.metal = me.dataset.me; if(bu) s.budget = bu.dataset.bu; if(wh) s.when = wh.dataset.wh; if(cc) s.contact = cc.dataset.co;
    if(ty || sn || me || bu || wh || cc) draw(); });
  $("#bsPrev").onclick = () => { if($("#bsx")) s.x = $("#bsx").value; s.step--; draw(); $("#bsTop").scrollIntoView({behavior:"smooth"}); };
  $("#bsNext").onclick = () => {
    if(s.step === 0 && !s.type){ $("#bsErr").textContent = "Επιλέξτε ένα κόσμημα."; return; }
    if(s.step === 1 && !s.stone){ $("#bsErr").textContent = "Επιλέξτε λίθο ή «Θα αποφασίσουμε μαζί»."; return; }
    if(s.step === 2){ s.x = $("#bsx").value; if(!s.budget){ $("#bsErr").textContent = "Επιλέξτε ένα εύρος προϋπολογισμού."; return; } }
    if(s.step === 3){ const n = $("#bsn").value.trim(), m = $("#bsm").value;
      if(!n || m.replace(/\D/g, "").length < 10){ $("#bsErr").textContent = "Συμπληρώστε ονοματεπώνυμο και τηλέφωνο."; return; }
      store.set("me", {n, m, e:$("#bse").value});
      const no = "BSP-" + (1180 + Math.floor(Math.random() * 20)), L = store.get("bespoke", []);
      L.unshift({no, n, m, type:TYPES.find(x => x[0] === s.type)[1], stone:s.stone, metal:s.metal, budget:s.budget, when:s.when || "—", contact:s.contact, x:s.x, d:Date.now()}); store.set("bespoke", L);
      $("#bsWrap").innerHTML = `<div class="done narrow"><p class="up mute">Αίτημα ${no}</p><h2 style="margin:18px 0 22px">Ας το δημιουργήσουμε μαζί</h2><p class="lede" style="font-size:22px">${TYPES.find(x => x[0] === s.type)[1]} · ${s.stone} · ${s.metal}</p><p class="small" style="margin:20px auto 0;max-width:520px">Ο σχεδιαστής μας θα σας καλέσει μέσα σε μία εργάσιμη για να ορίσετε ${s.contact === "btq" ? "συνάντηση στη boutique" : s.contact === "video" ? "βιντεοκλήση" : "μια πρώτη κουβέντα"}. Στην πρώτη συνάντηση θα δείτε σκίτσα και λίθους, χωρίς καμία δέσμευση.</p><div style="display:flex;gap:10px;justify-content:center;margin-top:34px;flex-wrap:wrap"><a class="btn" href="maison.html#craft">Το εργαστήριο</a><a class="btn btn-o" href="shop.html">Κοσμήματα</a></div></div>`;
      $("#bsTop").scrollIntoView({behavior:"smooth"}); return; }
    s.step++; draw(); $("#bsTop").scrollIntoView({behavior:"smooth"});
  };
  draw();
}

/* ---------- διαχείριση ---------- */
if(PAGE === "admin"){
  const now = Date.now(), H = 36e5;
  const SO = [["VK-26409","Ελένη Καραμανλή",["monopetro-dakry"],"inst","btq",3,"Προς παράδοση"],["VK-26408","Νικόλας Αντωνίου",["riviera-225","solo-071"],"card","att",9,"Απεστάλη"],["VK-26407","Sophie Laurent",["fylla-elias"],"card","intl",20,"Απεστάλη"],["VK-26406","Μαρία Βλάχου",["gardenia"],"card","gr",27,"Παραδόθηκε"],["VK-26405","Γιώργος Παππάς",["monopetro-1926"],"bank","btq",44,"Παραδόθηκε"],["VK-26404","Dimitri Haddad",["dini","riviera-kolie"],"bank","intl",70,"Παραδόθηκε"],["VK-26403","Αναστασία Ρήγα",["kyano"],"card","gr",96,"Παραδόθηκε"]];
  const orders = [...store.get("orders", []).map(o => ({...o, mine:1, st:"Νέα"})), ...SO.map(([no, n, items, pay, ship, h, st]) => ({no, n, items, pay, ship, d:now - h * H, t:items.reduce((a, id) => a + byId(id).p, 0) + SHIP[ship][2], st}))];
  const SA = [["Κατερίνα Λ.","bridal","btq","Αύριο · 12:00",["monopetro-dakry","dakry-halo","vera-baguette"]],["Mr. & Mrs. Okafor","view","video","Αύριο · 17:00",["athina"]],["Δημήτρης Σ.","bespoke","btq","Πέμ · 11:00",[]],["Ιωάννα Τ.","care","btq","Παρ · 13:00",[]]];
  const appts = [...store.get("appts", []).map(a => ({...a, mine:1})), ...SA.map(([n, pur, mode, when, items]) => ({n, pur, mode, when, items}))];
  const SB = [["BSP-1179","Αλέξανδρος Μ.","Μονόπετρο αρραβώνα","Διαμάντι","10.000 – 25.000 €","Σκίτσα"],["BSP-1178","Χριστίνα Π.","Μετατροπή οικογενειακού κοσμήματος","Θα αποφασίσουμε μαζί","2.000 – 5.000 €","Συνάντηση"],["BSP-1176","Layla A.","Σκουλαρίκια","Σμαράγδι","Άνω των 25.000 €","Στο εργαστήριο"]];
  const besp = [...store.get("bespoke", []).map(x => ({...x, st:"Νέο", mine:1})), ...SB.map(([no, n, type, stone, budget, st]) => ({no, n, type, stone, budget, st}))];
  const asks = store.get("asks", []);
  const myRev = store.get("orders", []).reduce((a, o) => a + o.t, 0);
  const rel = d => { const h = Math.round((now - d) / H); return h < 1 ? "Μόλις τώρα" : h < 24 ? `Πριν ${h} ώρ.` : `Πριν ${Math.round(h / 24)} ημ.`; };
  const tab = store.get("admTab", "ov");
  const kp = `<div class="kpis"><div class="kpi"><span class="up mute">Έσοδα Δεκεμβρίου</span><b>${eur(186400 + myRev)}</b><small>+38% από πέρυσι</small></div><div class="kpi"><span class="up mute">Online παραγγελίες</span><b>${23 + store.get("orders", []).length}</b><small>Μέση αξία 8.100 €</small></div><div class="kpi"><span class="up mute">Ραντεβού εβδομάδας</span><b>${14 + store.get("appts", []).length}</b><small>6 από Instagram</small></div><div class="kpi"><span class="up mute">Αιτήματα bespoke</span><b>${7 + store.get("bespoke", []).length}</b><small>3 νέα</small></div><div class="kpi"><span class="up mute">Ερωτήσεις</span><b>${11 + asks.length}</b><small>Απάντηση σε 2 ώρ.</small></div></div>`;
  const tOrders = `<div class="panel"><h3>Παραγγελίες</h3><table class="tbl"><tr><th>Αρ.</th><th>Πελάτης</th><th>Κοσμήματα</th><th>Παράδοση</th><th>Πληρωμή</th><th>Σύνολο</th><th>Κατάσταση</th></tr>${orders.map(o => `<tr class="${o.mine ? "new" : ""}"><td>${o.no}<br><small class="mute">${rel(o.d)}</small></td><td>${esc(o.n)}</td><td>${o.items.map(id => byId(id) ? byId(id).n : id).join(", ")}</td><td>${SHIP[o.ship][0].replace("Ασφαλισμένη ", "")}</td><td>${PAY[o.pay][0]}</td><td>${eur(o.t)}</td><td><span class="st ${o.st === "Νέα" ? "a" : o.st === "Παραδόθηκε" ? "g" : ""}">${o.st}</span></td></tr>`).join("")}</table></div>`;
  const tAppts = `<div class="panel"><h3>Ραντεβού</h3><table class="tbl"><tr><th>Πότε</th><th>Πελάτης</th><th>Λόγος</th><th>Πού</th><th>Κοσμήματα για προετοιμασία</th></tr>${appts.map(a => `<tr class="${a.mine ? "new" : ""}"><td>${a.when}</td><td>${esc(a.n)}${a.m ? `<br><small class="mute">${esc(a.m)}</small>` : ""}</td><td>${PURP[a.pur][0]}</td><td><span class="st ${a.mode === "video" ? "a" : ""}">${MODE[a.mode][0]}</span></td><td>${a.items.length ? a.items.map(id => byId(id).n).join(", ") : "—"}</td></tr>`).join("")}</table></div>`;
  const tBesp = `<div class="panel"><h3>Αιτήματα bespoke</h3><table class="tbl"><tr><th>Αρ.</th><th>Πελάτης</th><th>Κόσμημα</th><th>Λίθος</th><th>Προϋπολογισμός</th><th>Στάδιο</th></tr>${besp.map(x => `<tr class="${x.mine ? "new" : ""}"><td>${x.no}</td><td>${esc(x.n)}</td><td>${x.type}</td><td>${x.stone}</td><td>${x.budget}</td><td><span class="st ${x.st === "Νέο" ? "a" : x.st === "Στο εργαστήριο" ? "g" : ""}">${x.st}</span></td></tr>`).join("")}</table>${asks.length ? `<h3 style="margin-top:34px">Ερωτήσεις πελατών</h3><table class="tbl"><tr><th>Πότε</th><th>Πελάτης</th><th>Κόσμημα</th><th>Επικοινωνία</th><th>Μήνυμα</th></tr>${asks.map(a => `<tr class="new"><td>${rel(a.d)}</td><td>${esc(a.n)}<br><small class="mute">${esc(a.m)}</small></td><td>${a.p ? byId(a.p).n : "—"}</td><td>${esc(a.w)}</td><td style="white-space:normal;max-width:320px">${esc(a.x)}</td></tr>`).join("")}</table>` : ""}</div>`;
  const tProd = `<div class="panel"><h3>Κοσμήματα (${P.length})</h3><table class="tbl"><tr><th></th><th>Κωδικός</th><th>Όνομα</th><th>Κατηγορία</th><th>Τιμή</th><th>Διαθεσιμότητα</th><th>Στη λίστα πελατών</th></tr>${P.map((p, i) => `<tr><td><div style="width:46px;height:46px;overflow:hidden;background:var(--stone)">${pic(p.im[0])}</div></td><td>${ref(p)}</td><td>${p.n}</td><td>${CAT[p.c]}</td><td>${priceT(p)}</td><td><select class="sts"><option ${p.mo ? "" : "selected"}>Στη boutique</option><option ${p.mo ? "selected" : ""}>Κατά παραγγελία</option><option>Κρατημένο</option><option>Εξαντλήθηκε</option></select></td><td>${(i * 7) % 19 + (wl.includes(p.id) ? 1 : 0)}</td></tr>`).join("")}</table></div>`;
  const sp = [62,48,71,55,80,66,92,74,88,101,96,140];
  const tOv = `<div class="cols2"><div class="panel"><h3>Έσοδα ανά μήνα</h3><p class="small mute">Online και boutique, σε χιλιάδες €</p><div class="spark">${sp.map(v => `<i style="height:${v / 1.45}%" title="${v}K"></i>`).join("")}</div><div style="display:flex;justify-content:space-between;font-size:11px;color:var(--mute);margin-top:8px"><span>Ιαν</span><span>Δεκ</span></div></div>
    <div class="panel"><h3>Από πού έρχονται</h3><div class="bars">${[["Instagram",46],["Google",27],["Απευθείας",15],["Τύπος & PR",8],["Newsletter",4]].map(([k, v]) => `<div><span>${k}</span><i><b style="width:${v * 2}%"></b></i><span>${v}%</span></div>`).join("")}</div></div></div>
    <div class="cols2"><div class="panel"><h3>Δημοφιλή κοσμήματα</h3><table class="tbl">${["monopetro-dakry","fylla-elias","riviera-225","monopetro-1926","gardenia"].map((id, i) => `<tr><td style="width:56px"><div style="width:46px;height:46px;overflow:hidden;background:var(--stone)">${pic(byId(id).im[0])}</div></td><td>${byId(id).n}</td><td>${[312, 268, 241, 197, 164][i]} προβολές</td><td>${[5, 3, 4, 2, 6][i]} πωλήσεις</td></tr>`).join("")}</table></div>
    <div class="panel"><h3>Επόμενα ραντεβού</h3>${appts.slice(0, 4).map(a => `<div style="padding:12px 0;border-bottom:1px solid var(--line)"><b style="font-weight:400">${a.when}</b> · ${esc(a.n)}<br><small class="mute">${PURP[a.pur][0]} · ${MODE[a.mode][0]}</small></div>`).join("")}</div></div>` + tOrders;
  const TABS = {ov:["Επισκόπηση", tOv], orders:["Παραγγελίες", tOrders], appts:["Ραντεβού", tAppts], besp:["Bespoke & ερωτήσεις", tBesp], prod:["Κοσμήματα", tProd]};
  const drawA = k => { store.set("admTab", k); $("#atabs").innerHTML = Object.entries(TABS).map(([t, [n]]) => `<button data-t="${t}" class="${t === k ? "on" : ""}">${n}</button>`).join(""); $("#abody").innerHTML = kp + TABS[k][1]; };
  $("#atabs").onclick = e => { const b = e.target.closest("[data-t]"); if(b) drawA(b.dataset.t); };
  drawA(TABS[tab] ? tab : "ov");
}

reveal();
