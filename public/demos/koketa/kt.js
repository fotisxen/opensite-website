/* Kokèta boutique · OpenSite demo */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const PAGE = document.body.dataset.page || "home";
const store = { get(k,d){ try{ return JSON.parse(localStorage.getItem("kt-"+k)) ?? d; }catch(e){ return d; } }, set(k,v){ try{ localStorage.setItem("kt-"+k, JSON.stringify(v)); }catch(e){} } };
const eur = n => n.toLocaleString("el-GR",{minimumFractionDigits:n%1?2:0,maximumFractionDigits:2})+" €";
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const IG = "https://www.instagram.com/koketa_boutique_patra/", DM = "https://ig.me/m/koketa_boutique_patra";

/* ---------- κατάλογος ---------- */
const HEX = {"Μαύρο":"#161214","Λευκό":"#f7f4ef","Εκρού":"#efe6d6","Κρεμ":"#e8dcc4","Μπεζ":"#d4bf9f","Καμηλό":"#b98b5c","Καφέ":"#6a4630","Γκρι μελανζέ":"#a9a6a3","Γκρι":"#8d8a88","Ροζ":"#efb6cc","Κόκκινο":"#b3141f","Μπορντώ":"#5c1625","Κεραμιδί":"#c4593b","Χρυσό":"linear-gradient(135deg,#a7843c,#ead49a 50%,#a7843c)","Σκούρο μπλε":"#1e2a40","Ανοιχτό μπλε":"#9fb6cf","Μπλε":"#4d6c94","Γαλάζιο":"#bcd3e6","Ασπρόμαυρο":"repeating-linear-gradient(45deg,#161214 0 4px,#f7f4ef 4px 8px)","Εμπριμέ":"linear-gradient(135deg,#f3ece4 0 40%,#d77a8a 40% 55%,#7e9a6a 55% 70%,#f3ece4 70%)"};
const CAT = {knit:"Πλεκτά",tops:"Μπλούζες & πουκάμισα",blazers:"Σακάκια & σετ",dresses:"Φορέματα",bottoms:"Παντελόνια, τζιν & φούστες",coats:"Παλτά & jackets"};
const COLL = {new:"Νέες αφίξεις",party:"Γιορτινά",sale:"Προσφορές"};
const BRANDS = ["Kokèta","We Coss","Eirianna","Trikogia","Teem","Melika"];
const BASE = [
 {id:"plekto-cloud",n:"Χοντρό πλεκτό πουλόβερ",c:"knit",b:"Trikogia",p:42.9,t:"Νέο",nw:1,d:"Το πουλόβερ που θα φοράς όλο τον χειμώνα. Χοντρή, μαλακή πλέξη, χαλαρή γραμμή και μανίκια που πέφτουν λίγο πιο κάτω από τον καρπό.",mat:"50% ακρυλικό, 30% μαλλί, 20% πολυαμίδιο",fit:"Φαρδιά γραμμή. Αν σου αρέσει πιο εφαρμοστό, ρώτησέ μας.",cols:[["Γκρι μελανζέ",["p01"]],["Εκρού",[]]],sz:["One size"]},
 {id:"mohair",n:"Αφράτο πουλόβερ mohair",c:"knit",b:"Trikogia",p:39.9,nw:1,d:"Ελαφρύ σαν σύννεφο, ζεστό σαν κουβέρτα. Ταιριάζει με τα πάντα: τζιν, σατέν φούστα, δερμάτινο παντελόνι.",mat:"Μείγμα mohair και ακρυλικού",fit:"Κανονική γραμμή, λίγο κοντύτερο στη μέση.",cols:[["Εκρού",["p02"]]],sz:["One size"]},
 {id:"plekto-rimpa",n:"Πουλόβερ με ρίμπα",c:"knit",b:"Trikogia",p:36.9,d:"Ρίμπα σε όλο το σώμα, στρογγυλή λαιμόκοψη και ζεστό καφέ που ταιριάζει με μπεζ, εκρού και τζιν.",mat:"70% ακρυλικό, 30% μαλλί",fit:"Εφαρμοστό, ελαστικό.",cols:[["Καφέ",["p03"]],["Μαύρο",[]]],sz:["S/M","M/L"]},
 {id:"poukamiso-oversized",n:"Λευκό oversized πουκάμισο",c:"tops",b:"Kokèta",p:32.9,d:"Το λευκό πουκάμισο που λείπει από κάθε ντουλάπα. Μέσα σε τζιν, ανοιχτό πάνω από body ή κάτω από πουλόβερ με τον γιακά έξω.",mat:"100% βαμβάκι",fit:"Oversized. Αν είσαι ανάμεσα σε δύο νούμερα, πάρε το μικρότερο.",cols:[["Λευκό",["p04"]],["Γαλάζιο",[]]],sz:["XS","S","M","L"]},
 {id:"sakaki-louloudi",n:"Σακάκι με καρφίτσα λουλούδι",c:"blazers",b:"We Coss",p:69.9,t:"Best seller",d:"Εκρού σακάκι με ίσια γραμμή και αποσπώμενη καρφίτσα λουλούδι στο πέτο. Το φοράς στο γραφείο με παντελόνι και το βράδυ πάνω από μαύρο φόρεμα.",mat:"Πολυέστερ με φόδρα",fit:"Κανονική γραμμή. Το μοντέλο φοράει S.",cols:[["Εκρού",["p05"]]],sz:["S","M","L"],out:["S"]},
 {id:"sakaki-mavro",n:"Μαύρο σακάκι κοστουμιού",c:"blazers",b:"We Coss",p:64.9,d:"Καθαρές γραμμές, ελαφριά βάτα στους ώμους και ένα κουμπί. Ταιριάζει με το ίδιο παντελόνι για total black ή με τζιν για κάθε μέρα.",mat:"Βισκόζη, πολυέστερ, ελαστάνη",fit:"Ελαφρώς oversized.",cols:[["Μαύρο",["p06","p09"]]],sz:["XS","S","M","L","XL"]},
 {id:"sakaki-karo",n:"Oversized καρό σακάκι",c:"blazers",b:"Teem",p:59.9,d:"Ασπρόμαυρο καρό που κάνει ένα απλό σύνολο να ξεχωρίζει. Με μαύρο παντελόνι και λευκό t-shirt είναι έτοιμο.",mat:"Πολυέστερ, βισκόζη",fit:"Oversized, μακρύ στους γοφούς.",cols:[["Ασπρόμαυρο",["p07"]]],sz:["S","M","L"]},
 {id:"set-mpez",n:"Σετ σακάκι & παντελόνι",c:"blazers",b:"Teem",p:89.9,t:"Σετ",d:"Σακάκι και ίσιο ψηλόμεσο παντελόνι στο ίδιο μπεζ. Φοριούνται μαζί για γραφείο και γάμο ημέρας, χωριστά για όλα τα άλλα.",mat:"Πολυέστερ, βισκόζη, ελαστάνη",fit:"Κανονική γραμμή. Το παντελόνι έχει ελαστικό πίσω στη μέση.",cols:[["Μπεζ",["p08"]],["Μαύρο",[]]],sz:["S","M","L"]},
 {id:"forema-zoni",n:"Φόρεμα με ζώνη",c:"dresses",b:"Eirianna",p:44.9,d:"Κοντομάνικο φόρεμα που δένει στη μέση με ζώνη από το ίδιο ύφασμα. Με sneakers τη μέρα, με μπότα το βράδυ.",mat:"Βισκόζη",fit:"Κανονική γραμμή, μήκος πάνω από το γόνατο.",cols:[["Κεραμιδί",["p10"]]],sz:["S","M","L"]},
 {id:"mpluza-zoni",n:"Μπλούζα με κέντημα και ζώνη",c:"tops",b:"Melika",p:36.9,nw:1,d:"Μαύρη μπλούζα με φαρδιά μανίκια, κέντημα στο στήθος και ζώνη που σφίγγει τη μέση.",mat:"Βαμβάκι, πολυέστερ",fit:"Χαλαρή, με ζώνη.",cols:[["Μαύρο",["p11"]]],sz:["S","M","L"]},
 {id:"forema-floral",n:"Φλοράλ midi φόρεμα",c:"dresses",b:"Eirianna",p:49.9,was:64.9,d:"Ανάλαφρο φόρεμα με λουλούδια, λεπτές τιράντες και φούστα που κινείται. Για βάφτιση, γάμο ημέρας ή απλώς για να σου φτιάξει τη μέρα.",mat:"Πολυέστερ με φόδρα",fit:"Εφαρμοστό στο μπούστο, φαρδύ από τη μέση.",cols:[["Εμπριμέ",["p12"]]],sz:["XS","S","M"]},
 {id:"pantaloni-kordoni",n:"Παντελόνι με κορδόνι",c:"bottoms",b:"Melika",p:39.9,d:"Ψηλόμεσο, φαρδύ παντελόνι που δένει στη μέση με κορδόνι. Με λευκό top γίνεται σύνολο που ξεχωρίζει.",mat:"Βισκόζη, λινό",fit:"Φαρδύ πόδι, ψηλή μέση.",cols:[["Κόκκινο",["p13"]]],sz:["S","M","L"]},
 {id:"dermatino-jacket",n:"Δερμάτινο jacket",c:"coats",b:"Teem",p:79.9,d:"Jacket από δερματίνη με φερμουάρ και μεταλλικές λεπτομέρειες. Πάει με τα πάντα, από φόρεμα μέχρι φόρμα.",mat:"Δερματίνη (PU), φόδρα πολυέστερ",fit:"Κανονική γραμμή, κοντό στη μέση.",cols:[["Μαύρο",["p14"]]],sz:["S","M","L"]},
 {id:"veloudo-kampana",n:"Βελούδινο παντελόνι καμπάνα",c:"bottoms",b:"Melika",p:42.9,nw:1,d:"Μπορντό βελούδο, ψηλή μέση και καμπάνα που μακραίνει το πόδι. Με μαύρο ζιβάγκο και jacket.",mat:"Βελούδο, ελαστάνη",fit:"Εφαρμοστό ως το γόνατο, καμπάνα από κάτω.",cols:[["Μπορντώ",["p15"]]],sz:["S","M","L"]},
 {id:"palto-kamilo",n:"Παλτό με ζώνη",c:"coats",b:"Kokèta",p:119,t:"Νέο",nw:1,d:"Το παλτό της σεζόν. Καμηλό, με πέτο, ζώνη και μήκος κάτω από το γόνατο. Ζεστό χωρίς να είναι βαρύ.",mat:"Μείγμα μαλλιού, φόδρα βισκόζη",fit:"Κανονική γραμμή, χωράει πουλόβερ από μέσα.",cols:[["Καμηλό",["p16","p17"]]],sz:["S","M","L"]},
 {id:"trench",n:"Trench coat",c:"coats",b:"We Coss",p:99.9,d:"Κλασικό trench με διπλό κούμπωμα, ζώνη και επωμίδες. Για τις μέρες που δεν ξέρεις αν θα βρέξει.",mat:"Βαμβάκι, πολυέστερ",fit:"Χαλαρή γραμμή.",cols:[["Μπεζ",["p18"]]],sz:["S","M","L"]},
 {id:"palto-ekru",n:"Μακρύ εκρού παλτό",c:"coats",b:"We Coss",p:109,d:"Μακρύ παλτό σε εκρού, με τσέπες και κρυφό κούμπωμα. Με κασκόλ και sneakers για κάθε μέρα.",mat:"Μείγμα μαλλιού",fit:"Oversized.",cols:[["Εκρού",["p19"]]],sz:["S/M","M/L"]},
 {id:"top-louloudi",n:"Top με λουλούδι",c:"tops",b:"Eirianna",p:34.9,pt:1,nw:1,d:"Μαύρο top με τετράγωνη λαιμόκοψη και υφασμάτινο λευκό λουλούδι. Με τη σατέν φούστα γίνεται το πιο κομψό σύνολο για το γιορτινό τραπέζι.",mat:"Πολυέστερ, ελαστάνη",fit:"Εφαρμοστό.",cols:[["Μαύρο",["p20"]]],sz:["S","M","L"]},
 {id:"fousta-saten",n:"Σατέν midi φούστα",c:"bottoms",b:"Eirianna",p:44.9,pt:1,d:"Σατέν φούστα που λάμπει διακριτικά, με ελαστική μέση και μήκος κάτω από το γόνατο.",mat:"Σατέν πολυέστερ",fit:"Ελαστική μέση.",cols:[["Χρυσό",["p21"]],["Μαύρο",[]]],sz:["S","M","L"]},
 {id:"forema-kokkino",n:"Σατέν maxi φόρεμα με σκίσιμο",c:"dresses",b:"Eirianna",p:69.9,t:"Γιορτές",pt:1,d:"Κόκκινο σατέν, λεπτές τιράντες και σκίσιμο στο πόδι. Για το ρεβεγιόν, για γάμο, για όταν θέλεις να σε θυμούνται.",mat:"Σατέν πολυέστερ",fit:"Εφαρμοστό, μήκος ως τον αστράγαλο.",cols:[["Κόκκινο",["p22"]]],sz:["XS","S","M"]},
 {id:"pagieta-mavro",n:"Μαύρο φόρεμα με παγιέτα",c:"dresses",b:"Melika",p:59.9,pt:1,d:"Mini φόρεμα με παγιέτα σε όλη την επιφάνεια και βαθύ V. Με απλό πέδιλο και τίποτα άλλο.",mat:"Παγιέτα σε βάση πολυέστερ, φόδρα",fit:"Εφαρμοστό.",cols:[["Μαύρο",["p23"]]],sz:["S","M","L"]},
 {id:"pagieta-xryso",n:"Φόρεμα με παγιέτα και κρόσσια",c:"dresses",b:"Melika",p:64.9,t:"Τελευταία",pt:1,d:"Χρυσό φόρεμα με παγιέτα και κρόσσια που κουνιούνται σε κάθε βήμα. Το φόρεμα της αλλαγής του χρόνου.",mat:"Παγιέτα, φόδρα",fit:"Εφαρμοστό, mini.",cols:[["Χρυσό",["p24"]]],sz:["S","M"],out:["M"]},
 {id:"tzin-skinny",n:"Ψηλόμεσο skinny τζιν",c:"bottoms",b:"Teem",p:39.9,d:"Σκούρο τζιν, ψηλή μέση και ελαστικό ύφασμα που κρατάει το σχήμα του όλη μέρα.",mat:"98% βαμβάκι, 2% ελαστάνη",fit:"Skinny, ψηλή μέση.",cols:[["Σκούρο μπλε",["p25"]]],sz:["XS","S","M","L","XL"]},
 {id:"tzin-mom",n:"Mom τζιν με δέσιμο",c:"bottoms",b:"Teem",p:42.9,d:"Ανοιχτό μπλε mom fit με υφασμάτινο δέσιμο στη μέση. Χαλαρό στον γοφό, στενεύει στον αστράγαλο.",mat:"100% βαμβάκι",fit:"Mom fit. Αν είσαι ανάμεσα σε δύο νούμερα, πάρε το μεγαλύτερο.",cols:[["Ανοιχτό μπλε",["p26"]]],sz:["XS","S","M","L"]},
 {id:"tzin-mpoufan",n:"Oversized τζιν μπουφάν",c:"coats",b:"Teem",p:49.9,d:"Το τζιν μπουφάν που φοράς από τον Σεπτέμβρη ως τον Μάιο. Φαρδύ, με τσέπες στο στήθος.",mat:"100% βαμβάκι",fit:"Oversized.",cols:[["Μπλε",["p27"]]],sz:["S/M","M/L"]},
 {id:"zaketa-koumpia",n:"Πλεκτή ζακέτα με κουμπιά",c:"knit",b:"Trikogia",p:38.9,nw:1,d:"Λεπτή πλεκτή ζακέτα με V και κουμπιά. Κλειστή φοριέται σαν μπλούζα, ανοιχτή πάνω από top.",mat:"Βισκόζη, πολυαμίδιο",fit:"Κανονική γραμμή.",cols:[["Κρεμ",["p28"]],["Λευκό",["p31"]]],sz:["One size"]},
 {id:"zaketa-gkri",n:"Χοντρή πλεκτή ζακέτα",c:"knit",b:"Trikogia",p:36.9,d:"Ζεστή γκρι ζακέτα με χοντρή πλέξη. Για τα πρωινά με καφέ και τα βράδια στον καναπέ.",mat:"Ακρυλικό, μαλλί",fit:"Oversized.",cols:[["Γκρι",["p29"]]],sz:["One size"]},
 {id:"poulover-roz",n:"Ροζ cropped πουλόβερ",c:"knit",b:"Kokèta",p:29.9,d:"Ροζ, κοντό, μαλακό. Με ψηλόμεσο τζιν ή φούστα, φτάνει ακριβώς εκεί που πρέπει.",mat:"Ακρυλικό",fit:"Cropped.",cols:[["Ροζ",["p30"]],["Εκρού",[]]],sz:["One size"]},
 {id:"forema-giaka",n:"Μαύρο φόρεμα με γιακά",c:"dresses",b:"Kokèta",p:49.9,d:"Μακρυμάνικο μαύρο φόρεμα με γιακά και μανσέτες. Απλό, κομψό, για γραφείο και δείπνο.",mat:"Πολυέστερ, ελαστάνη",fit:"Εφαρμοστό στη μέση.",cols:[["Μαύρο",["p32"]]],sz:["S","M","L"]},
 {id:"zaketa-bordo",n:"Μπορντό ζακέτα με χρυσά κουμπιά",c:"knit",b:"Trikogia",p:44.9,t:"Γιορτές",pt:1,nw:1,d:"Πλεκτή ζακέτα σε μπορντό με χρυσά κουμπιά. Με λευκή φούστα και καλσόν είναι το πιο χριστουγεννιάτικο σύνολο της ντουλάπας σου.",mat:"Ακρυλικό, μαλλί",fit:"Κανονική γραμμή.",cols:[["Μπορντώ",["s6"]]],sz:["S/M","M/L"]},
 {id:"palto-kokkino",n:"Κόκκινο παλτό",c:"coats",b:"Kokèta",p:124,nw:1,d:"Κόκκινο παλτό με διπλό κούμπωμα. Ένα κομμάτι αρκεί για να αλλάξει όλο το χειμωνιάτικο σύνολο.",mat:"Μείγμα μαλλιού",fit:"Κανονική γραμμή.",cols:[["Κόκκινο",["s4"]]],sz:["S","M","L"]}
];
const P = [...store.get("custom", []), ...BASE];
const byId = id => P.find(x => x.id === id);
const photos = (p, ci = 0) => { const c = p.cols[ci]; return (c && c[1].length) ? c[1] : p.cols[0][1]; };
const src = f => f.startsWith("data:") ? f : `img/${f}.jpg`;
const pic = (ref, alt = "", lazy = true) => { const [f, crop] = ref.split("~"); if(!crop) return `<img src="${src(f)}" alt="${esc(alt)}"${lazy?' loading="lazy"':""}>`; const [x, y, s] = crop.split(","); return `<img src="${src(f)}" alt="${esc(alt)}"${lazy?' loading="lazy"':""} style="object-position:${x}% ${y}%;transform:scale(${s});transform-origin:${x}% ${y}%">`; };
const gallery = (p, ci) => { const L = photos(p, ci); const g = [...L]; if(g.length < 3){ g.push(L[0] + "~50,32,1.9"); } if(g.length < 3){ g.push(L[0] + "~50,74,1.7"); } return g; };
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
const NAV = [["shop.html?col=new","Νέες αφίξεις","new"],["shop.html","Ρούχα","shop"],["shop.html?col=party","Γιορτινά","party","hot"],["outfits.html","Outfits","outfits"],["giftcard.html","Δωροκάρτα","gift"]];
const qs0 = new URLSearchParams(location.search), here = PAGE === "shop" ? (qs0.get("col") || "shop") : PAGE;
const annT = `<span>Δωρεάν αποστολή με <b>Box Now</b> σε όλη την Ελλάδα</span><span>Παραλαβή από το κατάστημα στην <b>Πάτρα</b></span><span><b>-10%</b> στην πρώτη σου παραγγελία με εγγραφή στο newsletter</span><span>Αλλαγή μεγέθους μέσα σε <b>14 ημέρες</b></span>`;
const SHOP = PAGE !== "admin";
if(SHOP) document.body.insertAdjacentHTML("afterbegin", `
<div class="ann" role="note"><div class="tr">${annT}${annT}${annT}${annT}</div></div>
<header class="hdr"><div class="wrap">
  <div style="display:flex;align-items:center"><button class="burger" id="burger" aria-label="Μενού"><span></span><span></span><span></span></button><nav>${NAV.slice(0,4).map(([h,t,k,c])=>`<a href="${h}" class="${k===here?"on":""} ${c||""}">${t}</a>`).join("")}</nav></div>
  <a class="logo" href="demo.html" aria-label="Kokèta, αρχική"><b>Kokèta</b><small>boutique</small></a>
  <div class="r"><button class="ic" id="srchBtn" aria-label="Αναζήτηση">${ic.search}</button><button class="ic" id="favBtn" aria-label="Αγαπημένα">${ic.heart}<i id="favN"></i></button><button class="ic" id="cartBtn" aria-label="Καλάθι">${ic.bag}<i id="cartN"></i></button></div>
</div></header>
<div class="mmenu" id="mmenu"><button class="x" id="mx" aria-label="Κλείσιμο">×</button><div class="wrap">
  ${NAV.map(([h,t])=>`<a class="l" href="${h}">${t}</a>`).join("")}
  <div style="margin-top:20px">${Object.entries(CAT).map(([k,v])=>`<a class="s" href="shop.html?c=${k}">${v}</a>`).join("")}<a class="s" href="info.html">Αποστολές & αλλαγές</a><a class="s" href="info.html#store">Το κατάστημα</a><a class="s" href="${IG}" target="_blank" rel="noopener">Instagram</a></div>
</div></div>
<div class="srch" id="srch" role="dialog" aria-label="Αναζήτηση"><div class="wrap"><div class="in">${ic.search.replace("<svg",'<svg style="width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:1.4"')}<input id="sq" placeholder="Τι ψάχνεις;" autocomplete="off"><button class="x" id="sx" aria-label="Κλείσιμο">×</button></div>
  <div class="sg">${["Παλτό","Πλεκτά","Παγιέτα","Τζιν","Σακάκι","Φόρεμα"].map(s=>`<button type="button" data-sg="${s}">${s}</button>`).join("")}</div><div class="res" id="sres"></div></div></div>`);
if(SHOP) document.body.insertAdjacentHTML("beforeend", `
<section class="nl"><div class="wrap"><p class="up">Newsletter</p><h2 style="margin-top:12px">-10% στην πρώτη σου παραγγελία</h2><p>Γράψου και μαθαίνεις πρώτη για τις νέες αφίξεις και τις προσφορές. Ένα email την εβδομάδα, όχι παραπάνω.</p><form id="news"><input type="email" required placeholder="Το email σου" aria-label="Email"><button class="btn" style="height:52px">Εγγραφή</button></form></div></section>
<footer class="foot"><div class="wrap"><div class="g">
  <div><a class="logo" href="demo.html"><b>Kokèta</b><small>boutique</small></a><p style="margin-top:18px;max-width:300px">Life is too short. Make every outfit count. Γυναικεία ρούχα από την Πάτρα, με αποστολή σε όλη την Ελλάδα.</p>
   <div class="pay"><span>Visa</span><span>Mastercard</span><span>Apple Pay</span><span>Google Pay</span><span>IRIS</span><span>Αντικαταβολή</span><span>Box Now</span></div></div>
  <div><h4>Κατάστημα</h4><ul><li><a href="shop.html?col=new">Νέες αφίξεις</a></li>${Object.entries(CAT).slice(0,5).map(([k,v])=>`<li><a href="shop.html?c=${k}">${v}</a></li>`).join("")}<li><a href="giftcard.html">Δωροκάρτα</a></li></ul></div>
  <div><h4>Βοήθεια</h4><ul><li><a href="info.html#ship">Αποστολή & πληρωμή</a></li><li><a href="info.html#returns">Αλλαγές & επιστροφές</a></li><li><a href="info.html#size">Οδηγός μεγεθών</a></li><li><a href="info.html#faq">Συχνές ερωτήσεις</a></li></ul></div>
  <div><h4>Kokèta</h4><ul><li><a href="info.html#store">Το κατάστημα στην Πάτρα</a></li><li><a href="${IG}" target="_blank" rel="noopener">Instagram</a></li><li><a href="${DM}" target="_blank" rel="noopener">Στείλε μας μήνυμα</a></li><li><a href="admin.html">Διαχείριση</a></li></ul></div>
</div><div class="b"><span>© ${new Date().getFullYear()} Kokèta boutique · Πάτρα · <a href="info.html#returns">Όροι χρήσης</a></span><span>Demo από <a href="https://opensite.gr" target="_blank" rel="noopener">OpenSite</a> · ενδεικτικές τιμές και φωτογραφίες</span></div></div></footer>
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
if(SHOP) $("#news").onsubmit = e => { e.preventDefault(); store.set("nl", 1); toast("Καλώς ήρθες! Ο κωδικός σου: KOKETA10"); e.target.reset(); };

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
const card = p => { const L = photos(p), alt2 = L[1] || (L[0] + "~50,36,1.7"); const tag = p.was ? `<span class="tag pk">-${Math.round((1-p.p/p.was)*100)}%</span>` : p.t ? `<span class="tag ${p.t==="Γιορτές"?"dk":p.t==="Τελευταία"?"pk":""}">${p.t}</span>` : "";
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
const SHIP = {boxnow:["Box Now locker","Παραλαβή από locker κοντά σου, 1-2 εργάσιμες",0],acs:["ACS στην πόρτα σου","1-3 εργάσιμες",3.5],store:["Παραλαβή από το κατάστημα","Πάτρα, έτοιμο την ίδια μέρα",0]};
const PAY = {card:["Κάρτα","Visa, Mastercard, Apple Pay, Google Pay",0],iris:["IRIS","Από την εφαρμογή της τράπεζάς σου",0],cod:["Αντικαταβολή","Πληρώνεις όταν το παραλάβεις",2]};
let co = {ship:"boxnow", pay:"card", step:1, code:""};
const LOCK = ["Πάτρα · Πλατεία Γεωργίου","Πάτρα · Ρήγα Φεραίου","Πάτρα · Ρίο, Πανεπιστήμιο","Αίγιο · Κέντρο","Πύργος · Πλατεία","Αθήνα · Σύνταγμα","Θεσσαλονίκη · Αριστοτέλους"];
const disc = () => co.code === "KOKETA10" ? Math.round(cart.filter(i=>!i.gift).reduce((a,i)=>a+lineP(i)*i.q,0)*10)/100 : 0;
const totals = () => { const s = sub(), d = disc(), sh = cart.every(i=>i.gift) ? 0 : SHIP[co.ship][2], cod = PAY[co.pay][2]; return {s,d,sh,cod,t:s-d+sh+cod}; };
function openCart(){ co.step = 1; openDr("Καλάθι", cartHTML(), bindCart); }
const lineImg = i => i.gift ? `<div style="width:82px;aspect-ratio:3/4;background:${i.dsg==="k"?"var(--ink)":i.dsg==="w"?"#fff;box-shadow:inset 0 0 0 1px var(--line)":"var(--blush)"};display:grid;place-items:center;font:400 15px/1 var(--disp);color:${i.dsg==="k"?"#fff":"var(--ink)"}">Kokèta</div>` : pic(photos(byId(i.id), Math.max(0, byId(i.id).cols.findIndex(c=>c[0]===i.col)))[0]);
const cartHTML = () => {
  if(!cart.length) return `<div class="done"><h3>Το καλάθι σου είναι άδειο</h3><p class="small">Ρίξε μια ματιά στις νέες αφίξεις.</p><a class="btn" style="margin-top:20px" href="shop.html?col=new">Νέες αφίξεις</a></div>`;
  const T = totals();
  if(co.step === 1) return `<div class="prog">Η αποστολή με <b>Box Now είναι δωρεάν</b>, για κάθε παραγγελία.</div>` + cart.map((i,k)=>{ const p = i.gift ? null : byId(i.id); return `<div class="ci">${lineImg(i)}<div>${i.gift?`Δωροκάρτα Kokèta<small>Για: ${esc(i.to||"—")}</small>`:`<a href="product.html?id=${p.id}">${p.n}</a><small>${i.col} · ${i.size}</small>`}<div class="q"><button data-dq="${k}" aria-label="Λιγότερα">−</button>${i.q}<button data-iq="${k}" aria-label="Περισσότερα">+</button></div></div><div style="text-align:right">${eur(lineP(i)*i.q)}<br><button class="rm" data-rm="${k}">Αφαίρεση</button></div></div>`; }).join("") +
   `<div style="margin-top:18px"><div class="sumr"><span>Υποσύνολο</span><span>${eur(T.s)}</span></div><div class="sumr"><span>Αποστολή Box Now</span><span>Δωρεάν</span></div><div class="sumr t"><span>Σύνολο</span><span>${eur(T.s)}</span></div></div>
   <button class="btn" style="width:100%;margin-top:18px" id="goCo">Ταμείο</button><p class="small" style="text-align:center;margin-top:12px">Αλλαγή μεγέθους ή επιστροφή μέσα σε 14 ημέρες.</p><div class="paylogos" style="justify-content:center">${["Visa","Mastercard","Apple Pay","IRIS","Αντικαταβολή"].map(x=>`<span>${x}</span>`).join("")}</div>`;
  const opt = (name, obj, cur) => `<div class="opts">${Object.entries(obj).map(([k,[n,d,c]])=>`<label><input type="radio" name="${name}" value="${k}" ${cur===k?"checked":""}><span>${n}<small>${d}</small></span><em>${c?"+"+eur(c):name==="ship"?"Δωρεάν":""}</em></label>`).join("")}</div>`;
  return `<button class="small" id="back" style="text-decoration:underline">← Πίσω στο καλάθι</button>
   <p class="stepn">1 · Στοιχεία</p>
   <label class="field"><span>Email</span><input id="ce" type="email" autocomplete="email" value="${esc(store.get("me",{}).e||"")}"></label>
   <div class="two"><label class="field"><span>Ονοματεπώνυμο</span><input id="cn" autocomplete="name" value="${esc(store.get("me",{}).n||"")}"></label><label class="field"><span>Κινητό</span><input id="cm" inputmode="tel" autocomplete="tel" value="${esc(store.get("me",{}).m||"")}"></label></div>
   <p class="stepn">2 · Παράδοση</p>${opt("ship", SHIP, co.ship)}
   ${co.ship==="boxnow"?`<label class="field"><span>Locker Box Now</span><select id="ca">${LOCK.map(l=>`<option>${l}</option>`).join("")}</select></label>`:co.ship==="acs"?`<label class="field"><span>Διεύθυνση, Τ.Κ., πόλη</span><input id="ca" autocomplete="street-address"></label>`:`<input type="hidden" id="ca" value="Κατάστημα"><p class="small" style="margin-bottom:6px">Θα σου στείλουμε SMS μόλις είναι έτοιμη η παραγγελία σου.</p>`}
   <p class="stepn">3 · Πληρωμή</p>${opt("pay", PAY, co.pay)}
   <div style="display:flex;gap:8px;margin:16px 0 6px"><input id="code" placeholder="Κωδικός έκπτωσης" value="${co.code}" style="flex:1;height:44px;padding:0 12px;box-shadow:inset 0 0 0 1px var(--line2);background:#fff;text-transform:uppercase"><button class="btn btn-o" style="height:44px;padding:0 16px" id="codeBtn" type="button">Εφαρμογή</button></div>
   ${store.get("nl",0)&&!co.code?`<p class="small">Έχεις κωδικό από το newsletter: <button class="lnk" id="useCode">KOKETA10</button></p>`:""}
   <div style="margin-top:12px"><div class="sumr"><span>Προϊόντα</span><span>${eur(T.s)}</span></div>${T.d?`<div class="sumr d"><span>Κωδικός KOKETA10 (-10%)</span><span>−${eur(T.d)}</span></div>`:""}<div class="sumr"><span>Αποστολή</span><span>${T.sh?eur(T.sh):"Δωρεάν"}</span></div>${T.cod?`<div class="sumr"><span>Αντικαταβολή</span><span>${eur(T.cod)}</span></div>`:""}<div class="sumr t"><span>Σύνολο</span><span>${eur(T.t)}</span></div></div>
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
    if(t.closest("#useCode")){ co.code = "KOKETA10"; b.innerHTML = cartHTML(); toast("Ο κωδικός εφαρμόστηκε"); }
    if(t.closest("#codeBtn")){ const v = $("#code").value.trim().toUpperCase(); if(v === "KOKETA10"){ co.code = v; b.innerHTML = cartHTML(); toast("Ο κωδικός εφαρμόστηκε"); } else { $("#cerr").textContent = "Ο κωδικός δεν ισχύει."; } }
    if(t.closest("#place")){ const n = $("#cn").value.trim(), m = $("#cm").value, em = $("#ce").value.trim(), a = $("#ca").value.trim();
      if(!n || m.replace(/\D/g,"").length < 10 || !/^\S+@\S+\.\S+$/.test(em) || !a){ $("#cerr").textContent = "Συμπλήρωσε email, ονοματεπώνυμο, κινητό και διεύθυνση ή locker."; return; }
      store.set("me", {n, m, e:em});
      const T = totals(), no = "KT-" + (10480 + Math.floor(Math.random()*400));
      const orders = store.get("orders", []); orders.unshift({no, n, t:Math.round(T.t*100)/100, items:cart.reduce((a,i)=>a+i.q,0), pay:co.pay, ship:co.ship, d:Date.now(), first:(cart.find(i=>!i.gift)||{}).id||null}); store.set("orders", orders);
      const pay = co.pay === "iris" ? `<p class="small" style="margin-top:14px">Άνοιξε την εφαρμογή της τράπεζάς σου και πλήρωσε με IRIS στο <b>Kokèta</b> με αιτιολογία <b>${no}</b>.</p>` : "";
      cart = []; saveCart(); co = {ship:"boxnow", pay:"card", step:1, code:""};
      b.innerHTML = `<div class="done"><p class="up">Παραγγελία ${no}</p><h3>Ευχαριστούμε, ${esc(n.split(" ")[0])}!</h3><p class="small">Σου στείλαμε email επιβεβαίωσης στο ${esc(em)}. Μόλις φύγει το δέμα θα πάρεις SMS με τον κωδικό παρακολούθησης.</p>${pay}<a class="btn btn-o" style="margin-top:22px" href="shop.html">Συνέχεια αγορών</a></div>`; }
  };
  b.onchange = e => { if(e.target.name === "pay" || e.target.name === "ship"){ const keep = {e:$("#ce").value, n:$("#cn").value, m:$("#cm").value}; store.set("me", keep); co[e.target.name] = e.target.value; b.innerHTML = cartHTML(); } };
};
if(SHOP){ $("#cartBtn").onclick = openCart; $("#mCart").onclick = openCart; }
if(SHOP) $("#favBtn").onclick = () => openDr("Αγαπημένα", favs.length ? `<div class="grid" style="grid-template-columns:1fr 1fr;gap:24px 10px">${favs.filter(byId).map(id=>card(byId(id))).join("")}</div>` : `<div class="done"><h3>Δεν έχεις αγαπημένα ακόμα</h3><p class="small">Πάτα την καρδιά σε ό,τι σου αρέσει και θα το βρίσκεις εδώ, ακόμα κι αν κλείσεις τη σελίδα.</p></div>`, b => $$(".rv", b).forEach(x => x.classList.add("in")));

/* ---------- reels ---------- */
const REELS = [
 ["p16","Το παλτό που ζητήσατε όλες","palto-kamilo,tzin-skinny,plekto-cloud"],
 ["p23","Ρεβεγιόν: τρία φορέματα, ένα βράδυ","pagieta-mavro,pagieta-xryso,forema-kokkino"],
 ["p05","Πώς φοριέται το εκρού σακάκι","sakaki-louloudi,poukamiso-oversized,tzin-mom"],
 ["p28","Mirror outfit: κρεμ & τζιν","zaketa-koumpia,tzin-mom"],
 ["p14","Total black για έξοδο","dermatino-jacket,forema-giaka,tzin-skinny"],
 ["p20","Gold & black για το γιορτινό τραπέζι","top-louloudi,fousta-saten"]
];
const reelHTML = () => REELS.map(([im,t,ids],i)=>`<button class="reel rv" type="button" data-reel="${i}">${pic(im, t)}<span class="v">${ic.play} Reel</span><span class="c">${t}<small>${ids.split(",").length} κομμάτια · Δες τα</small></span></button>`).join("");
document.addEventListener("click", e => { const r = e.target.closest("[data-reel]"); if(!r) return; const [im, t, ids] = REELS[+r.dataset.reel];
  openDr("Από το reel", `<div style="display:grid;grid-template-columns:110px 1fr;gap:14px;align-items:end;margin-bottom:20px"><div style="aspect-ratio:9/16;overflow:hidden">${pic(im)}</div><div><p class="up" style="color:var(--mute)">@koketa_boutique_patra</p><p style="font:400 24px/1.15 var(--disp);margin-top:6px">${t}</p></div></div><div class="grid" style="grid-template-columns:1fr 1fr;gap:24px 10px">${ids.split(",").map(id=>card(byId(id))).join("")}</div>`, b => $$(".rv", b).forEach(x => x.classList.add("in"))); });

/* ---------- πρόσφατα ---------- */
const seen = store.get("seen", []).filter(byId);

/* =============== σελίδες =============== */
if(PAGE === "home"){
  $("#cats").innerHTML = [["knit","p02","Πλεκτά"],["coats","p16","Παλτά & jackets"],["dresses","p12","Φορέματα"],["blazers","p08","Σακάκια & σετ"],["bottoms","p26","Τζιν & παντελόνια"],["tops","p04","Μπλούζες"]].map(([k,im,t])=>`<a class="rv" href="shop.html?c=${k}"><div class="im">${pic(im, t)}</div><span>${t}<small>${P.filter(p=>p.c===k).length}</small></span></a>`).join("");
  $("#newIn").innerHTML = P.filter(isNew).map(card).join("");
  $("#best").innerHTML = ["sakaki-louloudi","palto-kamilo","forema-kokkino","plekto-cloud"].map(id=>card(byId(id))).join("");
  $("#reels").innerHTML = reelHTML();
  $("#girls").innerHTML = [["p09","sakaki-mavro"],["p31","zaketa-koumpia"],["p17","palto-kamilo"],["p27","tzin-mpoufan"],["p30","poulover-roz"],["p11","mpluza-zoni"],["p15","veloudo-kampana"],["p29","zaketa-gkri"],["p19","palto-ekru"],["p13","pantaloni-kordoni"]].map(([im,id])=>`<a href="product.html?id=${id}">${pic(im, byId(id).n)}<span>${byId(id).n}</span></a>`).join("");
  $$("[data-rail]").forEach(b => b.onclick = () => { const r = $("#" + b.dataset.rail); r.scrollBy({left:(b.dataset.dir==="1"?1:-1)*r.clientWidth*.8, behavior:"smooth"}); });
  if(seen.length > 1){ $("#seenS").hidden = false; $("#seen").innerHTML = seen.slice(0,8).map(id=>card(byId(id))).join(""); }
}

if(PAGE === "shop"){
  const qs = new URLSearchParams(location.search);
  let f = {c:qs.get("c")||"all", col:qs.get("col")||null, b:qs.get("b")?[qs.get("b")]:[], clr:[], sz:[], max:130, sort:"rec", q:qs.get("q")||""};
  const cols = [...new Set(P.flatMap(p=>p.cols.map(c=>c[0])))];
  const SZ = ["XS","S","M","L","XL","S/M","M/L","One size"];
  const list = () => { let L = P.filter(p => (f.c==="all"||p.c===f.c) && (!f.col||(f.col==="new"?isNew(p):f.col==="party"?p.pt:p.was)) && (!f.b.length||f.b.includes(p.b)) && (!f.clr.length||p.cols.some(c=>f.clr.includes(c[0]))) && (!f.sz.length||p.sz.some(s=>f.sz.includes(s)&&!(p.out||[]).includes(s))) && p.p <= f.max);
    if(f.q){ const F = find(f.q); L = L.filter(p => F.includes(p)); }
    if(f.sort==="lo") L = [...L].sort((a,b)=>a.p-b.p); if(f.sort==="hi") L = [...L].sort((a,b)=>b.p-a.p); if(f.sort==="new") L = [...L].sort((a,b)=>(isNew(b)?1:0)-(isNew(a)?1:0));
    return L; };
  const nF = () => f.b.length + f.clr.length + f.sz.length + (f.max<130?1:0);
  const drawHead = () => { const t = f.q ? `«${f.q}»` : f.col ? COLL[f.col] : f.c!=="all" ? CAT[f.c] : f.b.length===1 ? f.b[0] : "Όλα τα ρούχα";
    document.title = t.replace(/[«»]/g,"") + " · Kokèta boutique";
    $("#title").textContent = t;
    $("#crumb").innerHTML = `<a href="demo.html">Αρχική</a> / <a href="shop.html">Ρούχα</a>${f.c!=="all"||f.col?" / "+(f.col?COLL[f.col]:CAT[f.c]):""}`;
    $("#intro").textContent = f.col==="party" ? "Παγιέτα, σατέν, κόκκινο και χρυσό. Ό,τι χρειάζεσαι για τα τραπέζια, τα πάρτι και το ρεβεγιόν, με παράδοση πριν τις γιορτές." : f.col==="new" ? "Ό,τι μπήκε στο κατάστημα τις τελευταίες μέρες. Τα περισσότερα τα είδες ήδη στα reels μας." : f.col==="sale" ? "Λίγα κομμάτια σε καλύτερη τιμή, μέχρι να τελειώσουν." : "Γυναικεία ρούχα από το κατάστημά μας στην Πάτρα. Νέα κομμάτια κάθε εβδομάδα, σε λίγα τεμάχια από το καθένα.";
    $("#chips").innerHTML = `<a href="shop.html" class="${f.c==="all"&&!f.col?"on":""}">Όλα <small>${P.length}</small></a>` + Object.entries(COLL).map(([k,v])=>`<button type="button" data-col="${k}" class="${f.col===k?"on":""}">${v}</button>`).join("") + Object.entries(CAT).map(([k,v])=>`<button type="button" data-c="${k}" class="${f.c===k?"on":""}">${v} <small>${P.filter(p=>p.c===k).length}</small></button>`).join(""); };
  const drawG = () => { const L = list(); $("#cnt").textContent = L.length + (L.length===1?" προϊόν":" προϊόντα"); $("#fN").textContent = nF() || "";
    $("#grid").innerHTML = L.length ? L.map(card).join("") : `<p class="empty">Δεν βρήκαμε κάτι με αυτά τα φίλτρα.<br><button class="lnk" style="margin-top:10px" id="clr">Καθαρισμός φίλτρων</button></p>`; reveal(); };
  $("#chips").onclick = e => { const c = e.target.closest("[data-c]"), k = e.target.closest("[data-col]"); if(c){ f.c = f.c===c.dataset.c ? "all" : c.dataset.c; f.col = null; } if(k){ f.col = f.col===k.dataset.col ? null : k.dataset.col; f.c = "all"; } if(c||k){ const u = new URL(location); u.search = f.col ? "?col="+f.col : f.c!=="all" ? "?c="+f.c : ""; history.replaceState(null,"",u); drawHead(); drawG(); } };
  const fHTML = () => `<div class="fgrp"><h4>Brand</h4><div class="cl">${BRANDS.map(b=>`<button type="button" data-fb="${b}" class="${f.b.includes(b)?"on":""}">${b} <small>${P.filter(p=>p.b===b).length}</small></button>`).join("")}</div></div>
    <div class="fgrp"><h4>Χρώμα</h4><div class="sw">${cols.map(c=>`<button type="button" data-fc="${c}" class="${f.clr.includes(c)?"on":""}" style="${sw(c)}" title="${c}" aria-label="${c}"></button>`).join("")}</div>${f.clr.length?`<p class="small" style="margin-top:8px">${f.clr.join(", ")}</p>`:""}</div>
    <div class="fgrp"><h4>Μέγεθος (διαθέσιμο)</h4><div class="szs">${SZ.map(s=>`<button type="button" data-fs="${s}" class="${f.sz.includes(s)?"on":""}">${s}</button>`).join("")}</div></div>
    <div class="fgrp"><h4>Τιμή έως <span id="mx">${eur(f.max)}</span></h4><div class="range"><input type="range" min="30" max="130" step="5" value="${f.max}" id="fmax"></div></div>
    <div style="display:grid;grid-template-columns:1fr 1.4fr;gap:8px;margin-top:22px"><button class="btn btn-o" type="button" id="fclr">Καθαρισμός</button><button class="btn" type="button" id="fok">Δες ${list().length}</button></div>`;
  const bindF = b => { b.onclick = e => { const x = e.target.closest("[data-fb]"), y = e.target.closest("[data-fc]"), z = e.target.closest("[data-fs]"); const tg = (a,v) => a.includes(v) ? a.filter(q=>q!==v) : [...a, v];
      if(x) f.b = tg(f.b, x.dataset.fb); if(y) f.clr = tg(f.clr, y.dataset.fc); if(z) f.sz = tg(f.sz, z.dataset.fs);
      if(e.target.closest("#fclr")){ f.b = []; f.clr = []; f.sz = []; f.max = 130; }
      if(e.target.closest("#fok")){ closeDr(); return; }
      if(x||y||z||e.target.closest("#fclr")){ b.innerHTML = fHTML(); drawHead(); drawG(); } };
    b.oninput = e => { if(e.target.id === "fmax"){ f.max = +e.target.value; $("#mx").textContent = eur(f.max); $("#fok").textContent = "Δες " + list().length; drawG(); } }; };
  $("#fopen").onclick = () => openDr("Φίλτρα", fHTML(), bindF);
  $("#sort").onchange = e => { f.sort = e.target.value; drawG(); };
  $$("[data-g]").forEach(b => b.onclick = () => { $$("[data-g]").forEach(x=>x.classList.toggle("on", x===b)); $("#grid").style.gridTemplateColumns = b.dataset.g==="2" ? "repeat(2,1fr)" : ""; });
  document.addEventListener("click", e => { if(e.target.closest("#clr")){ f = {c:"all",col:null,b:[],clr:[],sz:[],max:130,sort:f.sort,q:""}; history.replaceState(null,"","shop.html"); drawHead(); drawG(); } });
  drawHead(); drawG();
}

if(PAGE === "product"){
  const p = byId(new URLSearchParams(location.search).get("id")) || P[0]; let ci = 0, sz = p.sz.length === 1 ? p.sz[0] : null;
  document.title = p.n + " · Kokèta boutique";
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
  $("#pfav").onclick = () => toggleFav(p.id);
  const PAIR = {knit:["bottoms","coats"],tops:["bottoms","blazers"],blazers:["tops","bottoms"],dresses:["coats","blazers"],bottoms:["tops","knit"],coats:["knit","dresses"]}[p.c];
  $("#pair").innerHTML = P.filter(x=>PAIR.includes(x.c)).sort((a,b)=>(a.id.length*7%5)-(b.id.length*7%5)).slice(0,4).map(card).join("");
  $("#rel").innerHTML = P.filter(x=>x.c===p.c && x.id!==p.id).slice(0,4).map(card).join("");
  const sn = seen.filter(x=>x!==p.id); if(sn.length){ $("#seenS").hidden = false; $("#seen").innerHTML = sn.slice(0,4).map(id=>card(byId(id))).join(""); }
  draw(); reveal();
}
const SIZE_HTML = `<p class="small" style="margin-bottom:14px">Μετρήσεις σώματος σε εκατοστά. Τα S/M, M/L και One size είναι ελαστικά ή φαρδιά κομμάτια που καλύπτουν περισσότερα νούμερα.</p><table class="tbl"><tr><th></th><th>XS</th><th>S</th><th>M</th><th>L</th><th>XL</th></tr><tr><td>Στήθος</td><td>80-84</td><td>84-88</td><td>88-92</td><td>92-98</td><td>98-104</td></tr><tr><td>Μέση</td><td>60-64</td><td>64-68</td><td>68-72</td><td>72-78</td><td>78-84</td></tr><tr><td>Γοφοί</td><td>86-90</td><td>90-94</td><td>94-98</td><td>98-104</td><td>104-110</td></tr><tr><td>EU</td><td>34</td><td>36</td><td>38</td><td>40</td><td>42</td></tr></table><p class="small" style="margin-top:16px">Ακόμα δεν είσαι σίγουρη; <a class="lnk" href="${DM}" target="_blank" rel="noopener">Στείλε μας μήνυμα</a> με το ύψος σου και το νούμερο που φοράς συνήθως και σου λέμε εμείς.</p>`;

if(PAGE === "outfits"){
  const LOOKS = [
   ["p06","Δευτέρα στο γραφείο","Μαύρο σακάκι, λευκό πουκάμισο, σκούρο τζιν. Δεν χρειάζεται να το σκεφτείς.",["sakaki-mavro","poukamiso-oversized","tzin-skinny"]],
   ["p20","Γιορτινό τραπέζι","Το top με το λουλούδι και η χρυσή σατέν φούστα. Κομψό χωρίς να είναι υπερβολικό.",["top-louloudi","fousta-saten"]],
   ["p16","Κυριακή στην πόλη","Καμηλό παλτό πάνω από χοντρό πλεκτό, με τζιν και ό,τι παπούτσι θες.",["palto-kamilo","plekto-cloud","tzin-skinny"]],
   ["p24","Αλλαγή του χρόνου","Χρυσή παγιέτα και ένα trench για να φτάσεις εκεί.",["pagieta-xryso","trench"]],
   ["p27","Βόλτα στον Μώλο","Τζιν μπουφάν, ροζ πουλόβερ και mom τζιν. Άνετο και χαριτωμένο.",["tzin-mpoufan","poulover-roz","tzin-mom"]],
   ["s6","Χριστουγεννιάτικο","Μπορντό ζακέτα με χρυσά κουμπιά, σατέν φούστα, κόκκινο παλτό.",["zaketa-bordo","fousta-saten","palto-kokkino"]],
   ["p08","Γάμος ημέρας","Το μπεζ σετ με λευκό πουκάμισο. Κομψό από το πρωί ως το βράδυ.",["set-mpez","poukamiso-oversized"]],
   ["p14","Έξοδος","Δερμάτινο jacket πάνω από μαύρο φόρεμα.",["dermatino-jacket","forema-giaka"]]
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
  $("#retBtn").onclick = () => openDr("Αλλαγή ή επιστροφή", `<label class="field"><span>Αριθμός παραγγελίας</span><input id="ro" placeholder="KT-…"></label><label class="field"><span>Email παραγγελίας</span><input id="rm" type="email"></label><label class="field"><span>Τι θέλεις να κάνεις;</span><select id="rt"><option>Αλλαγή μεγέθους</option><option>Αλλαγή με άλλο προϊόν</option><option>Επιστροφή χρημάτων</option></select></label><p class="err" id="re"></p><button class="btn" style="width:100%" id="rgo">Συνέχεια</button>`,
    b => { $("#rgo").onclick = () => { if($("#ro").value.trim().length < 4 || !$("#rm").value.includes("@")){ $("#re").textContent = "Συμπλήρωσε αριθμό παραγγελίας και email."; return; }
      b.innerHTML = `<div class="done"><h3>Έτοιμο</h3><p class="small">${$("#rt").value} για την ${esc($("#ro").value.toUpperCase())}. Άφησε το δέμα σε οποιοδήποτε locker Box Now με τον κωδικό:</p><p style="font:400 42px/1 var(--disp);letter-spacing:.12em;margin:22px 0">${Math.floor(100000+Math.random()*899999)}</p><p class="small">Μόλις το παραλάβουμε σου στέλνουμε ${$("#rt").value.startsWith("Επιστροφή")?"τα χρήματα πίσω":"το νέο κομμάτι"}.</p></div>`; }; });
  $("#calcGo").onclick = () => { const b = +$("#cb").value, w = +$("#cw").value, h = +$("#ch").value; if(!b && !w && !h){ $("#calcOut").innerHTML = "Συμπλήρωσε τουλάχιστον μία μέτρηση."; return; }
    const T = [["XS",84,64,90],["S",88,68,94],["M",92,72,98],["L",98,78,104],["XL",104,84,110]]; const pick = (v,k) => v ? (T.find(r=>v<=r[k])||T[4])[0] : null; const r = [pick(b,1),pick(w,2),pick(h,3)].filter(Boolean); const idx = Math.max(...r.map(x=>T.findIndex(t=>t[0]===x)));
    $("#calcOut").innerHTML = `Σου προτείνουμε <b>${T[idx][0]}</b> (EU ${34+idx*2}). ${new Set(r).size>1?"Οι μετρήσεις σου πέφτουν σε διαφορετικά νούμερα, οπότε κράτησε το μεγαλύτερο για παλτά και σακάκια.":""}`; };
}

if(PAGE === "admin"){
  const orders = store.get("orders", []), notify = store.get("notify", []), custom = store.get("custom", []);
  const SH = {boxnow:"Box Now",acs:"ACS",store:"Κατάστημα"}, PY = {card:"Κάρτα",iris:"IRIS",cod:"Αντικαταβολή"};
  const SAMPLE = [["KT-10471","Δήμητρα Π.",119,"card","boxnow","palto-kamilo","Νέα",0],["KT-10470","Ελένη Κ.",104.8,"iris","boxnow","forema-kokkino","Νέα",1],["KT-10469","Μαρίνα Σ.",69.9,"card","store","sakaki-louloudi","Έτοιμη για παραλαβή",2],["KT-10468","Κατερίνα Λ.",82.8,"cod","acs","plekto-cloud","Στάλθηκε",3],["KT-10467","Νικολέτα Α.",59.9,"card","boxnow","pagieta-mavro","Στάλθηκε",4],["KT-10466","Βάσω Τ.",134.7,"iris","boxnow","set-mpez","Παραδόθηκε",6],["KT-10465","Χριστίνα Μ.",44.9,"card","boxnow","fousta-saten","Παραδόθηκε",8],["KT-10464","Ιωάννα Ρ.",42.9,"cod","acs","tzin-mom","Παραδόθηκε",9],["KT-10463","Σοφία Δ.",79.9,"card","boxnow","dermatino-jacket","Παραδόθηκε",11],["KT-10462","Άννα Γ.",36.9,"iris","store","zaketa-gkri","Παραδόθηκε",13]];
  const ago = h => h < 1 ? "μόλις τώρα" : h < 24 ? `πριν ${h} ώρ${h===1?"α":"ες"}` : "χθες";
  const rows = [...orders.map(o=>[o.no,o.n,o.t,o.pay,o.ship,o.first,"Νέα",0,1]), ...SAMPLE];
  const stc = s => s==="Παραδόθηκε"?"s1":s==="Νέα"?"s2":s==="Έτοιμη για παραλαβή"?"s3":"";
  const tr = (r, full) => `<tr><td><b style="font-weight:500">${r[0]}</b><br><small class="small">${r[8]?"μόλις τώρα":ago(r[7])}</small></td><td>${esc(r[1])}</td><td class="hm">${r[5]&&byId(r[5])?byId(r[5]).n:"Δωροκάρτα"}</td><td class="hm">${PY[r[3]]}</td><td class="hm">${SH[r[4]]}</td><td>${eur(r[2])}</td><td>${full?`<select data-st style="font-size:12.5px;box-shadow:inset 0 0 0 1px var(--line2);padding:4px 6px">${["Νέα","Σε συσκευασία","Έτοιμη για παραλαβή","Στάλθηκε","Παραδόθηκε"].map(s=>`<option ${s===r[6]?"selected":""}>${s}</option>`).join("")}</select>`:`<span class="st ${stc(r[6])}">${r[6]}</span>`}</td></tr>`;
  const head = `<tr><th>Παραγγελία</th><th>Πελάτισσα</th><th class="hm">Προϊόν</th><th class="hm">Πληρωμή</th><th class="hm">Αποστολή</th><th>Ποσό</th><th>Κατάσταση</th></tr>`;
  $("#ord").innerHTML = head + rows.slice(0,6).map(r=>tr(r)).join("");
  $("#ordAll").innerHTML = head + rows.map(r=>tr(r,1)).join("");
  $("#ordAll").onchange = e => { if(e.target.matches("[data-st]")) toast(e.target.value === "Στάλθηκε" ? "Η πελάτισσα πήρε SMS με τον κωδικό αποστολής" : e.target.value === "Έτοιμη για παραλαβή" ? "Η πελάτισσα πήρε SMS ότι η παραγγελία είναι έτοιμη" : "Η κατάσταση άλλαξε σε «" + e.target.value + "»"); };
  const base = 37, rev = 2486 + orders.reduce((a,o)=>a+o.t,0), n = base + orders.length;
  $("#k1").textContent = n; $("#k2").textContent = eur(Math.round(rev)); $("#k3").textContent = eur(Math.round(rev/n*100)/100); $("#k4").textContent = "3,1%";
  const W = [4,6,5,7,9,11,6], D = ["Δευ","Τρι","Τετ","Πεμ","Παρ","Σαβ","Κυρ"]; $("#bars").innerHTML = D.map((d,i)=>`<div class="${W[i]===11?"hi":""}" style="height:${W[i]/11*100}%"><b>${W[i]}</b><span>${d}</span></div>`).join("");
  $("#top").innerHTML = [["palto-kamilo",9],["sakaki-louloudi",8],["forema-kokkino",7],["plekto-cloud",6],["pagieta-mavro",5]].map(([id,k])=>{ const p = byId(id); return `<div>${pic(photos(p)[0])}<span>${p.n}<br><small class="small">${eur(p.p)}</small></span><b style="font-weight:500">${k}</b></div>`; }).join("");
  $("#low").innerHTML = [["Σακάκι με καρφίτσα λουλούδι","S","0 τεμ."],["Φόρεμα με παγιέτα και κρόσσια","M","0 τεμ."],["Παλτό με ζώνη","M","1 τεμ."],["Σατέν maxi φόρεμα","XS","2 τεμ."]].map(([a,b,c])=>`<div><span>${a} · ${b}</span><b style="font-weight:500;color:${c.startsWith("0")?"#b3261e":"#8a5a14"}">${c}</b></div>`).join("") + `<p class="small" style="margin-top:10px">${3 + notify.length} πελάτισσες περιμένουν ειδοποίηση για επαναφορά.</p>`;
  const src = [["Instagram (bio & stories)",61],["Google",17],["Απευθείας / αποθηκευμένο",14],["Facebook",8]]; $("#src").innerHTML = src.map(([k,v])=>`<div style="margin-bottom:13px"><div class="sumr" style="padding:0 0 5px;font-size:13px"><span>${k}</span><span>${v}%</span></div><div style="height:5px;background:var(--line)"><i style="display:block;height:100%;width:${v}%;background:var(--rose)"></i></div></div>`).join("");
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
    try{ localStorage.setItem("kt-custom", JSON.stringify(list)); }catch(e){ $("#nerr").textContent = "Η φωτογραφία είναι πολύ μεγάλη για το demo, δοκίμασε άλλη."; return; }
    $("#nerr").textContent = ""; $("#nok").innerHTML = `<div class="prog" style="margin-top:14px">Δημοσιεύτηκε! <a class="lnk" href="product.html?id=${id}" target="_blank">Δες το στο e-shop</a> · <a class="lnk" href="shop.html?col=new" target="_blank">στις Νέες αφίξεις</a></div>`; toast("Το προϊόν ανέβηκε στο e-shop"); };
  $("#ncol").innerHTML = Object.keys(HEX).map(c=>`<option>${c}</option>`).join(""); $("#nb").innerHTML = BRANDS.map(b=>`<option>${b}</option>`).join(""); $("#nc").innerHTML = Object.entries(CAT).map(([k,v])=>`<option value="${k}">${v}</option>`).join("");
  $("#nsz").innerHTML = ["XS","S","M","L","XL","S/M","M/L","One size"].map(s=>`<label><input type="checkbox" value="${s}" ${["S","M","L"].includes(s)?"checked":""}>${s}</label>`).join("");
  $("#cust").innerHTML = custom.length ? custom.map(p=>`<div class="lowst"><div><span>${esc(p.n)} · ${eur(p.p)}</span><button class="lnk small" data-del="${p.id}">Αφαίρεση</button></div></div>`).join("") : `<p class="small">Δεν έχεις ανεβάσει ακόμα προϊόν από εδώ.</p>`;
  $("#cust").onclick = e => { const d = e.target.closest("[data-del]"); if(!d) return; store.set("custom", store.get("custom", []).filter(x=>x.id!==d.dataset.del)); d.closest(".lowst").remove(); toast("Αφαιρέθηκε"); };
  prev();
}

badge(); reveal();
})();
