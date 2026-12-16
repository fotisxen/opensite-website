/* Sis Boutique · OpenSite demo */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const PAGE = document.body.dataset.page || "home";
const store = { get(k,d){ try{ return JSON.parse(localStorage.getItem("sb-"+k)) ?? d; }catch(e){ return d; } }, set(k,v){ try{ localStorage.setItem("sb-"+k, JSON.stringify(v)); }catch(e){} } };
const eur = n => n.toLocaleString("el-GR",{minimumFractionDigits:n%1?2:0,maximumFractionDigits:2})+" €";
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const IG = "https://www.instagram.com/sis.boutique_/", DM = "https://ig.me/m/sis.boutique_", VIBER = "viber://chat?number=%2B306983239037";

/* ---------- κατάλογος ---------- */
const HEX = {"Μαύρο":"#0d0b0b","Λευκό":"#f7f4ef","Εκρού":"#efe6d6","Σαμπανί":"linear-gradient(135deg,#cdb48c,#f1e3c6 50%,#cdb48c)","Χρυσό":"linear-gradient(135deg,#a7843c,#ead49a 50%,#a7843c)","Ασημί":"linear-gradient(135deg,#9a9a9e,#e9e9ec 50%,#9a9a9e)","Καμηλό":"#b98b5c","Καφέ":"#6a4630","Κόκκινο":"#b3141f","Μπορντό":"#5c1625","Μωβ":"#5b2a6e","Φούξια":"#b0185f","Πράσινο":"#14553f","Κοραλλί":"#f0525a","Μαύρο-χρυσό":"linear-gradient(135deg,#0d0b0b 0 45%,#c9a96a 45% 60%,#0d0b0b 60%)"};
const CAT = {mini:"Mini & midi φορέματα",maxi:"Μακριά φορέματα",sets:"Σακάκια & κοστούμια",tops:"Bodysuits & tops",coats:"Γούνες & παλτά"};
const COLL = {new:"Νέες αφίξεις",party:"Festive",sale:"Προσφορές"};
const BRANDS = ["Βραδινή έξοδος","Γάμος & βάφτιση","Γιορτές","Κάθε μέρα"];
const BASE = [
 {id:"pagieta-sampani",n:"Σαμπανί φόρεμα με παγιέτα",c:"mini",b:"Γιορτές",p:79.9,t:"Festive",pt:1,nw:1,d:"Mini φόρεμα με παγιέτα σε σαμπανί που πιάνει το φως από κάθε γωνία. Λεπτές τιράντες, ίσια γραμμή και φόδρα που δεν τσιμπάει.",mat:"Παγιέτα σε βάση πολυέστερ, φόδρα",fit:"Εφαρμοστό. Το μοντέλο φοράει S.",cols:[["Σαμπανί",["u00","u03"]],["Ασημί",[]]],sz:["XS","S","M","L"]},
 {id:"krossia-xryso",n:"Χρυσό φόρεμα με κρόσσια",c:"mini",b:"Γιορτές",p:74.9,pt:1,nw:1,d:"Χρυσά κρόσσια που κουνιούνται σε κάθε βήμα. Το φόρεμα που θα φορέσεις όταν χτυπήσει δώδεκα.",mat:"Κρόσσια με χάντρες, φόδρα πολυέστερ",fit:"Ίσια γραμμή, μήκος πάνω από το γόνατο.",cols:[["Χρυσό",["u01"]]],sz:["S","M","L"],out:["L"]},
 {id:"pagieta-mavro-v",n:"Μαύρο mini με παγιέτα και βαθύ V",c:"mini",b:"Βραδινή έξοδος",p:69.9,t:"Best seller",pt:1,d:"Μαύρη παγιέτα, βαθύ V και ανοιχτή πλάτη. Δεν χρειάζεται τίποτα άλλο, μόνο ένα ψηλό πέδιλο.",mat:"Παγιέτα, φόδρα",fit:"Εφαρμοστό με ελαστική φόδρα.",cols:[["Μαύρο",["u02"]]],sz:["XS","S","M","L"]},
 {id:"pagieta-mov",n:"Μωβ φόρεμα με παγιέτα",c:"mini",b:"Βραδινή έξοδος",p:59.9,was:84.9,d:"Βαθύ μωβ με παγιέτα σε όλη την επιφάνεια και λαιμόκοψη V. Για πάρτι γενεθλίων και βραδιές που θέλεις να ξεχωρίσεις.",mat:"Παγιέτα σε βάση πολυέστερ",fit:"Εφαρμοστό.",cols:[["Μωβ",["u04"]]],sz:["S","M"]},
 {id:"kokkino-gantia",n:"Κόκκινο μακρύ φόρεμα με γάντια",c:"maxi",b:"Γιορτές",p:129,t:"Νέο",pt:1,nw:1,d:"Κόκκινη παγιέτα από τον λαιμό μέχρι τον αστράγαλο και διάφανα γάντια στο ίδιο χρώμα. Το φόρεμα για το ρεβεγιόν που θα θυμούνται όλοι.",mat:"Παγιέτα, φόδρα, γάντια από τούλι",fit:"Εφαρμοστό, γραμμή γοργόνα. Τα γάντια περιλαμβάνονται.",cols:[["Κόκκινο",["u07","u08"]]],sz:["XS","S","M","L"]},
 {id:"kokkino-pagieta-maxi",n:"Κόκκινο μακρύ με παγιέτα και σκίσιμο",c:"maxi",b:"Βραδινή έξοδος",p:139,t:"Best seller",pt:1,d:"Κεντημένη παγιέτα, βαθύ V και σκίσιμο στο πόδι. Το φόρεμα που μας ρωτάτε περισσότερο στα μηνύματα.",mat:"Κέντημα με παγιέτα σε τούλι, φόδρα",fit:"Εφαρμοστό. Αν είσαι ανάμεσα σε δύο νούμερα, πάρε το μεγαλύτερο.",cols:[["Κόκκινο",["u09"]]],sz:["XS","S","M","L"],out:["XS"]},
 {id:"glitter-mavro",n:"Μαύρο μακρύ φόρεμα glitter",c:"maxi",b:"Βραδινή έξοδος",p:119,d:"Μαύρο φόρεμα με λεπτό glitter, ανοιχτή πλάτη και ουρά που σέρνεται λίγο στο πάτωμα.",mat:"Τούλι με glitter, φόδρα",fit:"Εφαρμοστό στο σώμα, ανοίγει στο τέλος.",cols:[["Μαύρο",["u13","u10"]]],sz:["S","M","L"]},
 {id:"tul-bordo",n:"Μπορντό τούλινο φόρεμα",c:"maxi",b:"Γάμος & βάφτιση",p:149,t:"Κουμπάρα",nw:1,d:"Μπορντό τούλι με κέντημα στο μπούστο και φούστα που γεμίζει όλη την αίθουσα. Για κουμπάρα, για βάφτιση, για χορό.",mat:"Τούλι με κέντημα, μεσοφόρι",fit:"Μπούστο με μπανέλες, φερμουάρ στην πλάτη.",cols:[["Μπορντό",["u14","u15"]]],sz:["XS","S","M","L"]},
 {id:"dantela-midi",n:"Μαύρο δαντελένιο midi",c:"mini",b:"Γάμος & βάφτιση",p:64.9,d:"Δαντέλα στο μπούστο και στα μανίκια, φούστα που κινείται. Κομψό για βάφτιση το μεσημέρι και δείπνο το βράδυ.",mat:"Δαντέλα, σιφόν, φόδρα",fit:"Εφαρμοστό στη μέση, φαρδύ από κάτω.",cols:[["Μαύρο",["u17"]]],sz:["S","M","L","XL"]},
 {id:"dantela-korse",n:"Δαντελένιο φόρεμα κορσέ",c:"maxi",b:"Βραδινή έξοδος",p:99.9,d:"Μπούστο κορσέ με δαντέλα και διάφανη λαιμόκοψη. Αγκαλιάζει τη σιλουέτα χωρίς να σε σφίγγει.",mat:"Δαντέλα, ελαστικό τούλι, μπανέλες",fit:"Εφαρμοστό. Το μοντέλο φοράει M.",cols:[["Μαύρο",["u18","u22"]]],sz:["S","M","L"]},
 {id:"dantela-gantia",n:"Δαντελένιο mini με γάντια",c:"mini",b:"Βραδινή έξοδος",p:69.9,d:"Μαύρο mini με δαντέλα, τιράντες και ψηλά δαντελένια γάντια. Λίγο vintage, πολύ σέξι.",mat:"Δαντέλα, φόδρα",fit:"Εφαρμοστό.",cols:[["Μαύρο",["u19"]]],sz:["S","M","L"],out:["S"]},
 {id:"veloudo-mini",n:"Βελούδινο mini με δαντέλα",c:"mini",b:"Γιορτές",p:54.9,pt:1,nw:1,d:"Μαύρο βελούδο με δαντέλα στη λαιμόκοψη και στο τελείωμα. Το πιο απλό γιορτινό φόρεμα, και γι' αυτό το πιο κομψό.",mat:"Βελούδο, δαντέλα",fit:"Ίσια γραμμή.",cols:[["Μαύρο",["u20~62,50,1"]]],sz:["XS","S","M","L"]},
 {id:"volan-tul",n:"Τούλινο φόρεμα με βολάν",c:"maxi",b:"Γάμος & βάφτιση",p:189,t:"Τελευταία",d:"Μαύρα βολάν από τούλι, μπούστο με ανοιχτούς ώμους και φούστα που ανοίγει μπροστά. Φόρεμα για φωτογραφίες.",mat:"Τούλι με glitter, φόδρα",fit:"Εφαρμοστό στο μπούστο.",cols:[["Μαύρο",["u24~50,40,1"]]],sz:["S","M"],out:["M"]},
 {id:"velvet-skisimo",n:"Μακρύ βελούδινο με σκίσιμο",c:"maxi",b:"Βραδινή έξοδος",p:89.9,d:"Μαύρο βελούδο, λεπτές τιράντες και ψηλό σκίσιμο. Κλασικό, χωρίς ημερομηνία λήξης.",mat:"Βελούδο, ελαστάνη",fit:"Εφαρμοστό.",cols:[["Μαύρο",["u25"]]],sz:["XS","S","M","L"]},
 {id:"gorgona-bordo",n:"Μπορντό φόρεμα γοργόνα",c:"maxi",b:"Γάμος & βάφτιση",p:159,t:"Κουμπάρα",d:"Μπορντό σατέν, γραμμή γοργόνα και ουρά. Το φόρεμα που φοράς όταν είσαι η κουμπάρα και θέλεις να το δείχνεις.",mat:"Σατέν, φόδρα",fit:"Πολύ εφαρμοστό ως το γόνατο.",cols:[["Μπορντό",["u26"]]],sz:["S","M","L"]},
 {id:"saten-kokkino",n:"Κόκκινο σατέν μακρύ φόρεμα",c:"maxi",b:"Γάμος & βάφτιση",p:94.9,d:"Κόκκινο σατέν με τιράντες, V και σκίσιμο στο πόδι. Λάμπει χωρίς παγιέτα.",mat:"Σατέν πολυέστερ",fit:"Εφαρμοστό στο μπούστο, ρέει από τη μέση.",cols:[["Κόκκινο",["u29","u31"]],["Μωβ",["u30"]],["Φούξια",[]]],sz:["XS","S","M","L"]},
 {id:"slip-saten",n:"Σατέν slip mini",c:"mini",b:"Βραδινή έξοδος",p:42.9,d:"Μαύρο σατέν slip φόρεμα με λεπτές τιράντες. Μόνο του το καλοκαίρι, κάτω από γούνα τον χειμώνα.",mat:"Σατέν",fit:"Χαλαρή γραμμή.",cols:[["Μαύρο",["u36"]]],sz:["XS","S","M","L"]},
 {id:"set-crop",n:"Σετ crop top & mini φούστα",c:"tops",b:"Βραδινή έξοδος",p:54.9,nw:1,d:"Crop top με δέσιμο μπροστά και ψηλόμεσο mini. Φοριούνται μαζί ή χωριστά με τζιν και σακάκι.",mat:"Πολυέστερ, ελαστάνη",fit:"Εφαρμοστό.",cols:[["Μαύρο",["u37"]]],sz:["S","M","L"]},
 {id:"kokkino-bodycon",n:"Κοραλλί εφαρμοστό mini",c:"mini",b:"Κάθε μέρα",p:39.9,d:"Ελαστικό mini με μακριά μανίκια. Με sneakers το πρωί, με μπότα το βράδυ.",mat:"Βισκόζη, ελαστάνη",fit:"Πολύ εφαρμοστό, ελαστικό.",cols:[["Κοραλλί",["u39"]],["Μαύρο",[]]],sz:["XS","S","M","L"]},
 {id:"lefko-sakaki",n:"Εκρού σακάκι με λουλούδι",c:"sets",b:"Γάμος & βάφτιση",p:79.9,d:"Εκρού σακάκι με κόκκινο υφασμάτινο λουλούδι στο πέτο. Με το ίδιο παντελόνι γίνεται κοστούμι για βάφτιση.",mat:"Πολυέστερ, βισκόζη",fit:"Κανονική γραμμή.",cols:[["Εκρού",["u41"]]],sz:["S","M","L"]},
 {id:"mavro-kostoumi",n:"Μαύρο κοστούμι",c:"sets",b:"Κάθε μέρα",p:119,t:"Σετ",d:"Σακάκι με βάτα και ίσιο παντελόνι. Με κορμάκι από μέσα για το βράδυ, με λευκό t-shirt για το γραφείο.",mat:"Πολυέστερ, βισκόζη, ελαστάνη",fit:"Σακάκι ελαφρώς oversized, παντελόνι ψηλόμεσο.",cols:[["Μαύρο",["u43","u42"]]],sz:["XS","S","M","L","XL"]},
 {id:"kafe-kostoumi",n:"Καφέ κοστούμι",c:"sets",b:"Κάθε μέρα",p:109,d:"Σοκολατί κοστούμι με μακρύ σακάκι και φαρδύ παντελόνι. Φοριέται και ως σύνολο και χωριστά.",mat:"Πολυέστερ, βισκόζη",fit:"Χαλαρή γραμμή.",cols:[["Καφέ",["u44"]],["Μαύρο",[]]],sz:["S","M","L"]},
 {id:"kokkino-body",n:"Κόκκινο κορμάκι",c:"tops",b:"Βραδινή έξοδος",p:32.9,d:"Κόκκινο κορμάκι χωρίς τιράντες. Κάτω από σακάκι, με τζιν ή με σατέν φούστα.",mat:"Πολυαμίδιο, ελαστάνη",fit:"Εφαρμοστό, κούμπωμα με σούστες.",cols:[["Κόκκινο",["u48"]],["Μαύρο",[]]],sz:["XS","S","M","L"]},
 {id:"prasino-tul",n:"Πράσινο τούλινο φόρεμα",c:"maxi",b:"Γάμος & βάφτιση",p:149,d:"Σμαραγδί τούλι με glitter, μπούστο καρδιά και φούστα μέχρι το πάτωμα.",mat:"Τούλι με glitter, φόδρα",fit:"Εφαρμοστό στο μπούστο.",cols:[["Πράσινο",["u49"]]],sz:["S","M","L"]},
 {id:"volan-kokkino",n:"Κόκκινο φόρεμα με βολάν",c:"mini",b:"Βραδινή έξοδος",p:64.9,pt:1,d:"Κόκκινο mini με βολάν στους ώμους. Δυνατό χρώμα, απλό κόψιμο.",mat:"Σατέν πολυέστερ",fit:"Εφαρμοστό.",cols:[["Κόκκινο",["u52~38,40,1"]]],sz:["S","M","L"]},
 {id:"tul-asteria",n:"Μπορντό τούλι με κεντητά αστέρια",c:"maxi",b:"Γάμος & βάφτιση",p:169,nw:1,d:"Στράπλες μπούστο και φούστα από τούλι με κεντητά αστέρια σε όλο το μήκος. Το πιο ονειρικό φόρεμα του καταστήματος.",mat:"Τούλι με κέντημα, μεσοφόρι",fit:"Μπούστο με μπανέλες.",cols:[["Μπορντό",["u62"]]],sz:["XS","S","M"]},
 {id:"semizie-bordo",n:"Μπορντό σεμιζιέ φόρεμα",c:"mini",b:"Κάθε μέρα",p:54.9,d:"Midi σεμιζιέ με κουμπιά και ζώνη. Για το γραφείο, για τον καφέ, για το οικογενειακό τραπέζι.",mat:"Βισκόζη",fit:"Κανονική γραμμή με ζώνη.",cols:[["Μπορντό",["u63"]]],sz:["S","M","L","XL"]},
 {id:"kroise-bordo",n:"Μπορντό σατέν κρουαζέ",c:"maxi",b:"Γιορτές",p:99.9,pt:1,d:"Μακρύ κρουαζέ φόρεμα σε μπορντό σατέν με μακριά μανίκια και σκίσιμο. Για το χριστουγεννιάτικο τραπέζι.",mat:"Σατέν",fit:"Δένει στη μέση, ταιριάζει σε πολλά νούμερα.",cols:[["Μπορντό",["u64"]]],sz:["S/M","M/L"]},
 {id:"slip-bordo",n:"Μπορντό slip midi",c:"mini",b:"Βραδινή έξοδος",p:49.9,d:"Μπορντό slip φόρεμα με λεπτές τιράντες. Με λεπτό πλεκτό από πάνω για τη μέρα.",mat:"Σατέν",fit:"Χαλαρή γραμμή.",cols:[["Μπορντό",["u65~45,40,1"]]],sz:["XS","S","M","L"]},
 {id:"cutout-mavro",n:"Μαύρο φόρεμα με cut-out",c:"mini",b:"Βραδινή έξοδος",p:59.9,t:"Νέο",nw:1,d:"Μαύρο εφαρμοστό με ανοίγματα στη μέση και ασύμμετρη λαιμόκοψη.",mat:"Βισκόζη, ελαστάνη",fit:"Εφαρμοστό.",cols:[["Μαύρο",["u66","u70"]]],sz:["XS","S","M","L"]},
 {id:"plekto-lefko",n:"Λευκό πλεκτό εφαρμοστό",c:"mini",b:"Κάθε μέρα",p:44.9,d:"Λευκό πλεκτό midi με ρίμπα που αγκαλιάζει το σώμα. Με χρυσά κοσμήματα και καμηλό παλτό.",mat:"Βισκόζη, πολυαμίδιο",fit:"Εφαρμοστό, ελαστικό.",cols:[["Λευκό",["u67"]]],sz:["One size"]},
 {id:"offshoulder-kokkino",n:"Κόκκινο off-shoulder mini",c:"mini",b:"Γιορτές",p:44.9,pt:1,d:"Κόκκινο mini με έναν ώμο και μακρύ μανίκι. Το πιο εύκολο γιορτινό.",mat:"Βισκόζη, ελαστάνη",fit:"Εφαρμοστό.",cols:[["Κόκκινο",["u68"]]],sz:["XS","S","M","L"]},
 {id:"xryso-mavro",n:"Μαύρο-χρυσό off-shoulder με παγιέτα",c:"mini",b:"Γιορτές",p:79.9,pt:1,nw:1,d:"Μαύρη βάση με χρυσή παγιέτα σε σχέδιο, ανοιχτοί ώμοι και μακριά μανίκια.",mat:"Παγιέτα, φόδρα",fit:"Εφαρμοστό.",cols:[["Μαύρο-χρυσό",["u69"]]],sz:["S","M","L"]},
 {id:"zivagko",n:"Μαύρο ζιβάγκο φόρεμα",c:"mini",b:"Κάθε μέρα",p:42.9,d:"Πλεκτό ζιβάγκο φόρεμα με μακριά μανίκια. Με μπορντό καλσόν και μπότα.",mat:"Βισκόζη, πολυέστερ",fit:"Εφαρμοστό.",cols:[["Μαύρο",["u71"]]],sz:["S","M","L"]},
 {id:"gouna-kamilo",n:"Οικολογική γούνα",c:"coats",b:"Γιορτές",p:129,d:"Μακριά οικολογική γούνα σε καμηλό. Πάνω από φόρεμα με παγιέτα, πάνω από τζιν, πάνω από όλα.",mat:"Οικολογική γούνα, φόδρα σατέν",fit:"Oversized.",cols:[["Καμηλό",["u72"]]],sz:["S/M","M/L"]},
 {id:"gouna-bordo",n:"Μπορντό faux fur jacket",c:"coats",b:"Βραδινή έξοδος",p:99.9,t:"Νέο",nw:1,d:"Κοντό jacket από μπορντό οικολογική γούνα. Το κομμάτι που κάνει ένα απλό μαύρο σύνολο να μοιάζει styled.",mat:"Οικολογική γούνα",fit:"Χαλαρή γραμμή.",cols:[["Μπορντό",["u73","u74"]],["Μαύρο",[]]],sz:["S/M","M/L"]},
 {id:"palto-mavro",n:"Μαύρο μακρύ παλτό",c:"coats",b:"Κάθε μέρα",p:119,d:"Μακρύ μαύρο παλτό με πέτο. Πάει με κοστούμι, με φόρεμα, με φόρμα.",mat:"Μείγμα μαλλιού",fit:"Κανονική γραμμή.",cols:[["Μαύρο",["u75"]]],sz:["S","M","L"]}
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
const NAV = [["shop.html?col=new","Νέες αφίξεις","new"],["shop.html","Ρούχα","shop"],["shop.html?col=party","Festive","party","hot"],["outfits.html","Looks","outfits"],["info.html#salon","Hair salon","salon"],["giftcard.html","Δωροκάρτα","gift"]];
const qs0 = new URLSearchParams(location.search), here = PAGE === "shop" ? (qs0.get("col") || "shop") : PAGE;
const annT = `<span><b>Δωρεάν αποστολή</b> για αγορές άνω των 60 €</span><span>Στέλνουμε <b>σε όλο τον κόσμο</b> · Κύπρος σε 2-4 ημέρες</span><span><b>-10%</b> στην πρώτη σου παραγγελία με εγγραφή στο newsletter</span><span>Παραλαβή από το κατάστημα στο <b>Περιστέρι</b></span>`;
const SHOP = PAGE !== "admin";
if(SHOP) document.body.insertAdjacentHTML("afterbegin", `
<div class="ann" role="note"><div class="tr">${annT}${annT}${annT}${annT}</div></div>
<header class="hdr"><div class="wrap">
  <div style="display:flex;align-items:center"><button class="burger" id="burger" aria-label="Μενού"><span></span><span></span><span></span></button><nav>${NAV.slice(0,5).map(([h,t,k,c])=>`<a href="${h}" class="${k===here?"on":""} ${c||""}">${t}</a>`).join("")}</nav></div>
  <a class="logo" href="demo.html" aria-label="Sis Boutique, αρχική"><b>SIS</b><small>boutique</small></a>
  <div class="r"><button class="ic" id="srchBtn" aria-label="Αναζήτηση">${ic.search}</button><button class="ic" id="favBtn" aria-label="Αγαπημένα">${ic.heart}<i id="favN"></i></button><button class="ic" id="cartBtn" aria-label="Καλάθι">${ic.bag}<i id="cartN"></i></button></div>
</div></header>
<div class="mmenu" id="mmenu"><button class="x" id="mx" aria-label="Κλείσιμο">×</button><div class="wrap">
  ${NAV.map(([h,t])=>`<a class="l" href="${h}">${t}</a>`).join("")}
  <div style="margin-top:20px">${Object.entries(CAT).map(([k,v])=>`<a class="s" href="shop.html?c=${k}">${v}</a>`).join("")}<a class="s" href="info.html">Αποστολές & αλλαγές</a><a class="s" href="info.html#store">Το κατάστημα</a><a class="s" href="info.html#salon">Sis hair salon</a><a class="s" href="${IG}" target="_blank" rel="noopener">Instagram</a></div>
</div></div>
<div class="srch" id="srch" role="dialog" aria-label="Αναζήτηση"><div class="wrap"><div class="in">${ic.search.replace("<svg",'<svg style="width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:1.4"')}<input id="sq" placeholder="Τι ψάχνεις;" autocomplete="off"><button class="x" id="sx" aria-label="Κλείσιμο">×</button></div>
  <div class="sg">${["Παγιέτα","Δαντέλα","Σατέν","Μπορντό","Κουμπάρα","Γούνα"].map(s=>`<button type="button" data-sg="${s}">${s}</button>`).join("")}</div><div class="res" id="sres"></div></div></div>`);
if(SHOP) document.body.insertAdjacentHTML("beforeend", `
<section class="nl"><div class="wrap"><p class="up">Sis list</p><h2 style="margin-top:12px">-10% στην πρώτη σου παραγγελία</h2><p>Μαθαίνεις πρώτη για τα νέα φορέματα, πριν ανέβουν στο Instagram και πριν τελειώσουν τα νούμερα.</p><form id="news"><input type="email" required placeholder="Το email σου" aria-label="Email"><button class="btn" style="height:52px">Εγγραφή</button></form></div></section>
<footer class="foot"><div class="wrap"><div class="g">
  <div><a class="logo" href="demo.html"><b>SIS</b><small>boutique</small></a><p style="margin-top:18px;max-width:320px">Γυναικεία ρούχα για κάθε βράδυ που μετράει. Αιμ. Βεάκη & Δελφών 20, Περιστέρι. Αποστολή σε όλη την Ελλάδα και σε όλο τον κόσμο.</p>
   <div class="pay"><span>Visa</span><span>Mastercard</span><span>Apple Pay</span><span>Google Pay</span><span>IRIS</span><span>Αντικαταβολή</span><span>ACS</span><span>DHL</span></div></div>
  <div><h4>Κατάστημα</h4><ul><li><a href="shop.html?col=new">Νέες αφίξεις</a></li>${Object.entries(CAT).map(([k,v])=>`<li><a href="shop.html?c=${k}">${v}</a></li>`).join("")}<li><a href="giftcard.html">Δωροκάρτα</a></li></ul></div>
  <div><h4>Βοήθεια</h4><ul><li><a href="info.html#ship">Αποστολή & πληρωμή</a></li><li><a href="info.html#world">Αποστολές εξωτερικού</a></li><li><a href="info.html#returns">Αλλαγές & επιστροφές</a></li><li><a href="info.html#size">Οδηγός μεγεθών</a></li><li><a href="info.html#faq">Συχνές ερωτήσεις</a></li></ul></div>
  <div><h4>Sis</h4><ul><li><a href="info.html#store">Το κατάστημα στο Περιστέρι</a></li><li><a href="info.html#salon">Sis hair salon</a></li><li><a href="tel:+302105769816">210 576 9816</a></li><li><a href="${VIBER}">Viber 698 323 9037</a></li><li><a href="${IG}" target="_blank" rel="noopener">Instagram</a></li><li><a href="admin.html">Διαχείριση</a></li></ul></div>
</div><div class="b"><span>© ${new Date().getFullYear()} Sis Boutique · Περιστέρι · <a href="info.html#returns">Όροι χρήσης</a></span><span>Demo από <a href="https://opensite.gr" target="_blank" rel="noopener">OpenSite</a> · ενδεικτικές τιμές και φωτογραφίες</span></div></div></footer>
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
if(SHOP) $("#news").onsubmit = e => { e.preventDefault(); store.set("nl", 1); toast("Καλώς ήρθες! Ο κωδικός σου: SIS10"); e.target.reset(); };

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
const SHIP = {acs:["ACS στην πόρτα σου","1-2 εργάσιμες σε όλη την Ελλάδα",3.5],boxnow:["Box Now locker","Παραλαβή από locker κοντά σου",2.5],store:["Παραλαβή από το κατάστημα","Περιστέρι, έτοιμο την ίδια μέρα",0],world:["Κύπρος & εξωτερικό","DHL Express, 2-5 εργάσιμες",15]};
const PAY = {card:["Κάρτα","Visa, Mastercard, Apple Pay, Google Pay",0],iris:["IRIS","Από την εφαρμογή της τράπεζάς σου",0],cod:["Αντικαταβολή","Πληρώνεις όταν το παραλάβεις, μόνο στην Ελλάδα",2]};
let co = {ship:"acs", pay:"card", step:1, code:""};
const LOCK = ["Περιστέρι · Πλατεία Δημαρχείου","Περιστέρι · Θηβών","Αιγάλεω · Ιερά Οδός","Πετρούπολη · Κέντρο","Αθήνα · Ομόνοια","Αθήνα · Σύνταγμα","Πειραιάς · Πασαλιμάνι","Θεσσαλονίκη · Αριστοτέλους"];
const disc = () => co.code === "SIS10" ? Math.round(cart.filter(i=>!i.gift).reduce((a,i)=>a+lineP(i)*i.q,0)*10)/100 : 0;
const shipCost = () => { if(cart.every(i=>i.gift)) return 0; const c = SHIP[co.ship][2]; if(co.ship === "world") return sub() >= 150 ? 0 : c; return sub() >= FREE ? 0 : c; };
const totals = () => { const s = sub(), d = disc(), sh = shipCost(), cod = co.ship === "world" ? 0 : PAY[co.pay][2]; return {s,d,sh,cod,t:s-d+sh+cod}; };
function openCart(){ co.step = 1; openDr("Καλάθι", cartHTML(), bindCart); }
const lineImg = i => i.gift ? `<div style="width:82px;aspect-ratio:3/4;background:${i.dsg==="k"?"var(--ink)":i.dsg==="w"?"#fff;box-shadow:inset 0 0 0 1px var(--line)":"var(--blush)"};display:grid;place-items:center;font:400 15px/1 var(--disp);letter-spacing:.08em;color:${i.dsg==="k"?"var(--gold)":"var(--ink)"}">SIS</div>` : pic(photos(byId(i.id), Math.max(0, byId(i.id).cols.findIndex(c=>c[0]===i.col)))[0]);
const cartHTML = () => {
  if(!cart.length) return `<div class="done"><h3>Το καλάθι σου είναι άδειο</h3><p class="small">Ρίξε μια ματιά στις νέες αφίξεις.</p><a class="btn" style="margin-top:20px" href="shop.html?col=new">Νέες αφίξεις</a></div>`;
  const T = totals();
  if(co.step === 1) return `<div class="prog">${T.s >= FREE ? "Έχεις <b>δωρεάν αποστολή</b> σε όλη την Ελλάδα." : `Πρόσθεσε <b>${eur(Math.round((FREE-T.s)*100)/100)}</b> ακόμα για δωρεάν αποστολή.`}<div class="b"><i style="width:${Math.min(100, T.s/FREE*100)}%"></i></div></div>` + cart.map((i,k)=>{ const p = i.gift ? null : byId(i.id); return `<div class="ci">${lineImg(i)}<div>${i.gift?`Δωροκάρτα Sis<small>Για: ${esc(i.to||"—")}</small>`:`<a href="product.html?id=${p.id}">${p.n}</a><small>${i.col} · ${i.size}</small>`}<div class="q"><button data-dq="${k}" aria-label="Λιγότερα">−</button>${i.q}<button data-iq="${k}" aria-label="Περισσότερα">+</button></div></div><div style="text-align:right">${eur(lineP(i)*i.q)}<br><button class="rm" data-rm="${k}">Αφαίρεση</button></div></div>`; }).join("") +
   `<div style="margin-top:18px"><div class="sumr"><span>Υποσύνολο</span><span>${eur(T.s)}</span></div><div class="sumr"><span>Αποστολή</span><span>${T.s >= FREE ? "Δωρεάν" : "από 2,50 €"}</span></div><div class="sumr t"><span>Σύνολο</span><span>${eur(T.s)}</span></div></div>
   <button class="btn" style="width:100%;margin-top:18px" id="goCo">Ταμείο</button><p class="small" style="text-align:center;margin-top:12px">Αλλαγή μεγέθους ή επιστροφή μέσα σε 14 ημέρες.</p><div class="paylogos" style="justify-content:center">${["Visa","Mastercard","Apple Pay","IRIS","Αντικαταβολή","DHL"].map(x=>`<span>${x}</span>`).join("")}</div>`;
  const opt = (name, obj, cur) => `<div class="opts">${Object.entries(obj).map(([k,[n,d,c]])=>`<label><input type="radio" name="${name}" value="${k}" ${cur===k?"checked":""}><span>${n}<small>${d}</small></span><em>${name==="ship"?(k==="world"?(sub()>=150?"Δωρεάν":"+"+eur(c)):(c&&sub()<FREE?"+"+eur(c):"Δωρεάν")):(c?"+"+eur(c):"")}</em></label>`).join("")}</div>`;
  return `<button class="small" id="back" style="text-decoration:underline">← Πίσω στο καλάθι</button>
   <p class="stepn">1 · Στοιχεία</p>
   <label class="field"><span>Email</span><input id="ce" type="email" autocomplete="email" value="${esc(store.get("me",{}).e||"")}"></label>
   <div class="two"><label class="field"><span>Ονοματεπώνυμο</span><input id="cn" autocomplete="name" value="${esc(store.get("me",{}).n||"")}"></label><label class="field"><span>Κινητό</span><input id="cm" inputmode="tel" autocomplete="tel" value="${esc(store.get("me",{}).m||"")}"></label></div>
   <p class="stepn">2 · Παράδοση</p>${opt("ship", SHIP, co.ship)}
   ${co.ship==="boxnow"?`<label class="field"><span>Locker Box Now</span><select id="ca">${LOCK.map(l=>`<option>${l}</option>`).join("")}</select></label>`:co.ship==="acs"?`<label class="field"><span>Διεύθυνση, Τ.Κ., πόλη</span><input id="ca" autocomplete="street-address"></label>`:co.ship==="world"?`<div class="two"><label class="field"><span>Χώρα</span><select id="cc">${["Κύπρος","Γερμανία","Ηνωμένο Βασίλειο","Βέλγιο","Ολλανδία","Ελβετία","Σουηδία","ΗΠΑ","Αυστραλία"].map(c=>`<option>${c}</option>`).join("")}</select></label><label class="field"><span>Διεύθυνση, πόλη, Τ.Κ.</span><input id="ca" autocomplete="street-address"></label></div><p class="small" style="margin-bottom:6px">Δωρεάν αποστολή στο εξωτερικό για αγορές άνω των 150 €. Για χώρες εκτός ΕΕ ενδέχεται να υπάρχουν τελωνειακά τέλη.</p>`:`<input type="hidden" id="ca" value="Κατάστημα"><p class="small" style="margin-bottom:6px">Θα σου στείλουμε SMS μόλις είναι έτοιμη η παραγγελία σου.</p>`}
   <p class="stepn">3 · Πληρωμή</p>${opt("pay", co.ship==="world" ? {card:PAY.card} : PAY, co.ship==="world" ? "card" : co.pay)}
   <div style="display:flex;gap:8px;margin:16px 0 6px"><input id="code" placeholder="Κωδικός έκπτωσης" value="${co.code}" style="flex:1;height:44px;padding:0 12px;box-shadow:inset 0 0 0 1px var(--line2);background:#fff;text-transform:uppercase"><button class="btn btn-o" style="height:44px;padding:0 16px" id="codeBtn" type="button">Εφαρμογή</button></div>
   ${store.get("nl",0)&&!co.code?`<p class="small">Έχεις κωδικό από το newsletter: <button class="lnk" id="useCode">SIS10</button></p>`:""}
   <div style="margin-top:12px"><div class="sumr"><span>Προϊόντα</span><span>${eur(T.s)}</span></div>${T.d?`<div class="sumr d"><span>Κωδικός SIS10 (-10%)</span><span>−${eur(T.d)}</span></div>`:""}<div class="sumr"><span>Αποστολή</span><span>${T.sh?eur(T.sh):"Δωρεάν"}</span></div>${T.cod?`<div class="sumr"><span>Αντικαταβολή</span><span>${eur(T.cod)}</span></div>`:""}<div class="sumr t"><span>Σύνολο</span><span>${eur(T.t)}</span></div></div>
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
    if(t.closest("#useCode")){ co.code = "SIS10"; b.innerHTML = cartHTML(); toast("Ο κωδικός εφαρμόστηκε"); }
    if(t.closest("#codeBtn")){ const v = $("#code").value.trim().toUpperCase(); if(v === "SIS10"){ co.code = v; b.innerHTML = cartHTML(); toast("Ο κωδικός εφαρμόστηκε"); } else { $("#cerr").textContent = "Ο κωδικός δεν ισχύει."; } }
    if(t.closest("#place")){ const n = $("#cn").value.trim(), m = $("#cm").value, em = $("#ce").value.trim(), a = $("#ca").value.trim();
      if(!n || m.replace(/\D/g,"").length < 10 || !/^\S+@\S+\.\S+$/.test(em) || !a){ $("#cerr").textContent = "Συμπλήρωσε email, ονοματεπώνυμο, κινητό και διεύθυνση ή locker."; return; }
      store.set("me", {n, m, e:em});
      const T = totals(), no = "SIS-" + (21872 + Math.floor(Math.random()*40));
      const orders = store.get("orders", []); orders.unshift({no, n, t:Math.round(T.t*100)/100, items:cart.reduce((a,i)=>a+i.q,0), pay:co.pay, ship:co.ship, d:Date.now(), first:(cart.find(i=>!i.gift)||{}).id||null}); store.set("orders", orders);
      const pay = co.pay === "iris" ? `<p class="small" style="margin-top:14px">Άνοιξε την εφαρμογή της τράπεζάς σου και πλήρωσε με IRIS στο <b>Sis Boutique</b> με αιτιολογία <b>${no}</b>.</p>` : "";
      cart = []; saveCart(); co = {ship:"acs", pay:"card", step:1, code:""};
      b.innerHTML = `<div class="done"><p class="up">Παραγγελία ${no}</p><h3>Ευχαριστούμε, ${esc(n.split(" ")[0])}!</h3><p class="small">Σου στείλαμε email επιβεβαίωσης στο ${esc(em)}. Μόλις φύγει το δέμα θα πάρεις SMS με τον κωδικό παρακολούθησης. Θες να ρωτήσεις κάτι; Γράψε μας στο Viber.</p>${pay}<a class="btn btn-o" style="margin-top:22px" href="shop.html">Συνέχεια αγορών</a></div>`; }
  };
  b.onchange = e => { if(e.target.name === "pay" || e.target.name === "ship"){ const keep = {e:$("#ce").value, n:$("#cn").value, m:$("#cm").value}; store.set("me", keep); co[e.target.name] = e.target.value; if(co.ship === "world") co.pay = "card"; b.innerHTML = cartHTML(); } };
};
if(SHOP){ $("#cartBtn").onclick = openCart; $("#mCart").onclick = openCart; }
if(SHOP) $("#favBtn").onclick = () => openDr("Αγαπημένα", favs.length ? `<div class="grid" style="grid-template-columns:1fr 1fr;gap:24px 10px">${favs.filter(byId).map(id=>card(byId(id))).join("")}</div>` : `<div class="done"><h3>Δεν έχεις αγαπημένα ακόμα</h3><p class="small">Πάτα την καρδιά σε ό,τι σου αρέσει και θα το βρίσκεις εδώ, ακόμα κι αν κλείσεις τη σελίδα.</p></div>`, b => $$(".rv", b).forEach(x => x.classList.add("in")));

/* ---------- reels ---------- */
const REELS = [
 ["u09","Το κόκκινο με την παγιέτα που ρωτήσατε όλες","kokkino-pagieta-maxi,kokkino-gantia,saten-kokkino"],
 ["u02","Festive: τρία φορέματα για το ρεβεγιόν","pagieta-mavro-v,pagieta-sampani,krossia-xryso"],
 ["u14","Είσαι κουμπάρα; Δες αυτά","tul-bordo,gorgona-bordo,prasino-tul,tul-asteria"],
 ["u43","Total black: γραφείο και βράδυ","mavro-kostoumi,kokkino-body,palto-mavro"],
 ["u73","Faux fur πάνω από όλα","gouna-bordo,gouna-kamilo,slip-saten"],
 ["u27","Girls night out","saten-kokkino,xryso-mavro,cutout-mavro"]
];
const reelHTML = () => REELS.map(([im,t,ids],i)=>`<button class="reel rv" type="button" data-reel="${i}">${pic(im, t)}<span class="v">${ic.play} Reel</span><span class="c">${t}<small>${ids.split(",").length} κομμάτια · Δες τα</small></span></button>`).join("");
document.addEventListener("click", e => { const r = e.target.closest("[data-reel]"); if(!r) return; const [im, t, ids] = REELS[+r.dataset.reel];
  openDr("Από το reel", `<div style="display:grid;grid-template-columns:110px 1fr;gap:14px;align-items:end;margin-bottom:20px"><div style="aspect-ratio:9/16;overflow:hidden">${pic(im)}</div><div><p class="up" style="color:var(--mute)">@sis.boutique_</p><p style="font:400 24px/1.15 var(--disp);margin-top:6px">${t}</p></div></div><div class="grid" style="grid-template-columns:1fr 1fr;gap:24px 10px">${ids.split(",").map(id=>card(byId(id))).join("")}</div>`, b => $$(".rv", b).forEach(x => x.classList.add("in"))); });

/* ---------- πρόσφατα ---------- */
const seen = store.get("seen", []).filter(byId);

/* =============== σελίδες =============== */
if(PAGE === "home"){
  $("#cats").innerHTML = [["mini","u02","Mini & midi"],["maxi","u29","Μακριά φορέματα"],["sets","u43","Κοστούμια"],["coats","u73","Γούνες & παλτά"],["tops","u48","Bodysuits & tops"],["maxi","u62","Τούλινα"]].map(([k,im,t])=>`<a class="rv" href="shop.html?c=${k}"><div class="im">${pic(im, t)}</div><span>${t}<small>${P.filter(p=>p.c===k).length}</small></span></a>`).join("");
  $("#occ").innerHTML = [["Βραδινή έξοδος","u13","Για τα Σάββατα"],["Γάμος & βάφτιση","u15","Κουμπάρα & καλεσμένη"],["Γιορτές","u07","Ρεβεγιόν & Πρωτοχρονιά"],["Κάθε μέρα","u63","Γραφείο & καφές"]].map(([b,im,sm])=>`<a class="rv" href="shop.html?b=${encodeURIComponent(b)}">${pic(im, b)}<span>${b}<small>${sm} · ${P.filter(p=>p.b===b).length} κομμάτια</small></span></a>`).join("");
  $("#newIn").innerHTML = P.filter(isNew).map(card).join("");
  $("#best").innerHTML = ["kokkino-pagieta-maxi","pagieta-mavro-v","tul-bordo","gouna-bordo"].map(id=>card(byId(id))).join("");
  $("#reels").innerHTML = reelHTML();
  $("#girls").innerHTML = [["u28","saten-kokkino"],["u47","mavro-kostoumi"],["u33","saten-kokkino"],["u46","kokkino-body"],["u08","kokkino-gantia"],["u70","cutout-mavro"],["u77","xryso-mavro"],["u15","tul-bordo"],["u31","saten-kokkino"],["u74","gouna-bordo"]].map(([im,id])=>`<a href="product.html?id=${id}">${pic(im, byId(id).n)}<span>${byId(id).n}</span></a>`).join("");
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
    document.title = t.replace(/[«»]/g,"") + " · Sis Boutique";
    $("#title").textContent = t;
    $("#crumb").innerHTML = `<a href="demo.html">Αρχική</a> / <a href="shop.html">Ρούχα</a>${f.c!=="all"||f.col?" / "+(f.col?COLL[f.col]:CAT[f.c]):""}`;
    $("#intro").textContent = f.col==="party" ? "Παγιέτα, κρόσσια, βελούδο, κόκκινο και χρυσό. Ό,τι χρειάζεσαι για τα τραπέζια, τα πάρτι και το ρεβεγιόν, με παράδοση πριν τις γιορτές." : f.col==="new" ? "Ό,τι μπήκε στο κατάστημα τις τελευταίες μέρες. Τα περισσότερα τα είδες ήδη στα reels μας." : f.col==="sale" ? "Λίγα κομμάτια σε καλύτερη τιμή, μέχρι να τελειώσουν." : f.b.length===1 && f.c==="all" ? ({"Βραδινή έξοδος":"Φορέματα και σύνολα για τα Σάββατα, τα γενέθλια και τα δείπνα.","Γάμος & βάφτιση":"Για κουμπάρες, καλεσμένες και μητέρες της βάφτισης. Τούλι, σατέν, δαντέλα.","Γιορτές":"Ρεβεγιόν, Πρωτοχρονιά, εταιρικά πάρτι.","Κάθε μέρα":"Κοστούμια, πλεκτά και φορέματα για το γραφείο και τον καφέ."})[f.b[0]] : "Γυναικεία ρούχα από το κατάστημά μας στο Περιστέρι. Νέα κομμάτια κάθε εβδομάδα, σε λίγα τεμάχια από το καθένα.";
    $("#chips").innerHTML = `<a href="shop.html" class="${f.c==="all"&&!f.col?"on":""}">Όλα <small>${P.length}</small></a>` + Object.entries(COLL).map(([k,v])=>`<button type="button" data-col="${k}" class="${f.col===k?"on":""}">${v}</button>`).join("") + Object.entries(CAT).map(([k,v])=>`<button type="button" data-c="${k}" class="${f.c===k?"on":""}">${v} <small>${P.filter(p=>p.c===k).length}</small></button>`).join(""); };
  const drawG = () => { const L = list(); $("#cnt").textContent = L.length + (L.length===1?" προϊόν":" προϊόντα"); $("#fN").textContent = nF() || "";
    $("#grid").innerHTML = L.length ? L.map(card).join("") : `<p class="empty">Δεν βρήκαμε κάτι με αυτά τα φίλτρα.<br><button class="lnk" style="margin-top:10px" id="clr">Καθαρισμός φίλτρων</button></p>`; reveal(); };
  $("#chips").onclick = e => { const c = e.target.closest("[data-c]"), k = e.target.closest("[data-col]"); if(c){ f.c = f.c===c.dataset.c ? "all" : c.dataset.c; f.col = null; } if(k){ f.col = f.col===k.dataset.col ? null : k.dataset.col; f.c = "all"; } if(c||k){ const u = new URL(location); u.search = f.col ? "?col="+f.col : f.c!=="all" ? "?c="+f.c : ""; history.replaceState(null,"",u); drawHead(); drawG(); } };
  const fHTML = () => `<div class="fgrp"><h4>Περίσταση</h4><div class="cl">${BRANDS.map(b=>`<button type="button" data-fb="${b}" class="${f.b.includes(b)?"on":""}">${b} <small>${P.filter(p=>p.b===b).length}</small></button>`).join("")}</div></div>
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
  document.title = p.n + " · Sis Boutique";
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
  const PAIR = {mini:["coats","tops"],maxi:["coats","sets"],sets:["tops","coats"],tops:["sets","coats"],coats:["mini","maxi"]}[p.c];
  $("#pair").innerHTML = P.filter(x=>PAIR.includes(x.c)).sort((a,b)=>(a.id.length*7%5)-(b.id.length*7%5)).slice(0,4).map(card).join("");
  $("#rel").innerHTML = P.filter(x=>x.c===p.c && x.id!==p.id).slice(0,4).map(card).join("");
  const sn = seen.filter(x=>x!==p.id); if(sn.length){ $("#seenS").hidden = false; $("#seen").innerHTML = sn.slice(0,4).map(id=>card(byId(id))).join(""); }
  draw(); reveal();
}
const SIZE_HTML = `<p class="small" style="margin-bottom:14px">Μετρήσεις σώματος σε εκατοστά. Τα S/M, M/L και One size είναι ελαστικά ή φαρδιά κομμάτια που καλύπτουν περισσότερα νούμερα.</p><table class="tbl"><tr><th></th><th>XS</th><th>S</th><th>M</th><th>L</th><th>XL</th></tr><tr><td>Στήθος</td><td>80-84</td><td>84-88</td><td>88-92</td><td>92-98</td><td>98-104</td></tr><tr><td>Μέση</td><td>60-64</td><td>64-68</td><td>68-72</td><td>72-78</td><td>78-84</td></tr><tr><td>Γοφοί</td><td>86-90</td><td>90-94</td><td>94-98</td><td>98-104</td><td>104-110</td></tr><tr><td>EU</td><td>34</td><td>36</td><td>38</td><td>40</td><td>42</td></tr></table><p class="small" style="margin-top:16px">Ακόμα δεν είσαι σίγουρη; <a class="lnk" href="${DM}" target="_blank" rel="noopener">Στείλε μας μήνυμα</a> με το ύψος σου και το νούμερο που φοράς συνήθως και σου λέμε εμείς.</p>`;

if(PAGE === "outfits"){
  const LOOKS = [
   ["u73","Πρωτοχρονιά έξω","Μπορντό faux fur πάνω από μαύρη παγιέτα. Ζεστό, λαμπερό, έτοιμο.",["gouna-bordo","pagieta-mavro-v"]],
   ["u43","Δείπνο μετά το γραφείο","Μαύρο κοστούμι και κόκκινο κορμάκι από μέσα. Βγάζεις το σακάκι και είσαι για έξοδο.",["mavro-kostoumi","kokkino-body"]],
   ["u72","Christmas party","Χρυσά κρόσσια και οικολογική γούνα. Δεν περνάς απαρατήρητη.",["krossia-xryso","gouna-kamilo"]],
   ["u29","Γάμος το βράδυ","Κόκκινο σατέν και μια γούνα για την επιστροφή.",["saten-kokkino","gouna-kamilo"]],
   ["u41","Βάφτιση το μεσημέρι","Εκρού σακάκι πάνω από το μαύρο δαντελένιο midi.",["lefko-sakaki","dantela-midi"]],
   ["u75","Χειμωνιάτικη βόλτα","Μακρύ μαύρο παλτό πάνω από ζιβάγκο φόρεμα.",["palto-mavro","zivagko"]],
   ["u37","Girls night","Το σετ crop top και φούστα, με faux fur για το κρύο.",["set-crop","gouna-bordo"]],
   ["u36","Πρώτο ραντεβού","Σατέν slip και μαύρο παλτό. Απλό και σίγουρο.",["slip-saten","palto-mavro"]]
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
  $("#retBtn").onclick = () => openDr("Αλλαγή ή επιστροφή", `<label class="field"><span>Αριθμός παραγγελίας</span><input id="ro" placeholder="SIS-…"></label><label class="field"><span>Email παραγγελίας</span><input id="rm" type="email"></label><label class="field"><span>Τι θέλεις να κάνεις;</span><select id="rt"><option>Αλλαγή μεγέθους</option><option>Αλλαγή με άλλο προϊόν</option><option>Επιστροφή χρημάτων</option></select></label><p class="err" id="re"></p><button class="btn" style="width:100%" id="rgo">Συνέχεια</button>`,
    b => { $("#rgo").onclick = () => { if($("#ro").value.trim().length < 4 || !$("#rm").value.includes("@")){ $("#re").textContent = "Συμπλήρωσε αριθμό παραγγελίας και email."; return; }
      b.innerHTML = `<div class="done"><h3>Έτοιμο</h3><p class="small">${$("#rt").value} για την ${esc($("#ro").value.toUpperCase())}. Άφησε το δέμα σε οποιοδήποτε locker Box Now με τον κωδικό:</p><p style="font:400 42px/1 var(--disp);letter-spacing:.12em;margin:22px 0">${Math.floor(100000+Math.random()*899999)}</p><p class="small">Μόλις το παραλάβουμε σου στέλνουμε ${$("#rt").value.startsWith("Επιστροφή")?"τα χρήματα πίσω":"το νέο κομμάτι"}.</p></div>`; }; });
  $("#calcGo").onclick = () => { const b = +$("#cb").value, w = +$("#cw").value, h = +$("#ch").value; if(!b && !w && !h){ $("#calcOut").innerHTML = "Συμπλήρωσε τουλάχιστον μία μέτρηση."; return; }
    const T = [["XS",84,64,90],["S",88,68,94],["M",92,72,98],["L",98,78,104],["XL",104,84,110]]; const pick = (v,k) => v ? (T.find(r=>v<=r[k])||T[4])[0] : null; const r = [pick(b,1),pick(w,2),pick(h,3)].filter(Boolean); const idx = Math.max(...r.map(x=>T.findIndex(t=>t[0]===x)));
    $("#calcOut").innerHTML = `Σου προτείνουμε <b>${T[idx][0]}</b> (EU ${34+idx*2}). ${new Set(r).size>1?"Οι μετρήσεις σου πέφτουν σε διαφορετικά νούμερα, οπότε κράτησε το μεγαλύτερο για παλτά και σακάκια.":""}`; };
}

if(PAGE === "admin"){
  const orders = store.get("orders", []), notify = store.get("notify", []), custom = store.get("custom", []);
  const SH = {boxnow:"Box Now",acs:"ACS",store:"Κατάστημα",world:"DHL εξωτερικό"}, PY = {card:"Κάρτα",iris:"IRIS",cod:"Αντικαταβολή"};
  const SAMPLE = [["SIS-21871","Μαρία Κ.",139,"card","acs","kokkino-pagieta-maxi","Νέα",0],["SIS-21870","Ελπίδα Ν. (Λευκωσία)",228.8,"card","world","tul-bordo","Νέα",0],["SIS-21869","Δέσποινα Α.",69.9,"iris","boxnow","pagieta-mavro-v","Νέα",1],["SIS-21868","Γεωργία Π.",99.9,"card","store","gouna-bordo","Έτοιμη για παραλαβή",1],["SIS-21867","Κατερίνα Μ.",154.8,"cod","acs","pagieta-sampani","Σε συσκευασία",2],["SIS-21866","Sofia L. (Stuttgart)",159,"card","world","gorgona-bordo","Στάλθηκε",3],["SIS-21865","Χριστίνα Β.",74.9,"card","boxnow","krossia-xryso","Στάλθηκε",4],["SIS-21864","Άννα Τ.",119,"iris","acs","mavro-kostoumi","Παραδόθηκε",6],["SIS-21863","Ειρήνη Σ.",129,"card","acs","kokkino-gantia","Παραδόθηκε",8],["SIS-21862","Βασιλική Ρ.",42.9,"cod","boxnow","slip-saten","Παραδόθηκε",9],["SIS-21861","Νίκη Φ.",94.9,"card","acs","saten-kokkino","Παραδόθηκε",12],["SIS-21860","Ιωάννα Δ.",64.9,"iris","store","dantela-midi","Παραδόθηκε",13]];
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
  $("#top").innerHTML = [["kokkino-pagieta-maxi",21],["pagieta-mavro-v",18],["tul-bordo",14],["gouna-bordo",12],["pagieta-sampani",11]].map(([id,k])=>{ const p = byId(id); return `<div>${pic(photos(p)[0])}<span>${p.n}<br><small class="small">${eur(p.p)}</small></span><b style="font-weight:500">${k}</b></div>`; }).join("");
  $("#low").innerHTML = [["Κόκκινο μακρύ με παγιέτα","XS","0 τεμ."],["Τούλινο φόρεμα με βολάν","M","0 τεμ."],["Χρυσό φόρεμα με κρόσσια","L","0 τεμ."],["Μπορντό τούλινο φόρεμα","S","1 τεμ."],["Κόκκινο μακρύ με γάντια","M","2 τεμ."]].map(([a,b,c])=>`<div><span>${a} · ${b}</span><b style="font-weight:500;color:${c.startsWith("0")?"#b3261e":"#8a5a14"}">${c}</b></div>`).join("") + `<p class="small" style="margin-top:10px">${3 + notify.length} πελάτισσες περιμένουν ειδοποίηση για επαναφορά.</p>`;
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
    try{ localStorage.setItem("sb-custom", JSON.stringify(list)); }catch(e){ $("#nerr").textContent = "Η φωτογραφία είναι πολύ μεγάλη για το demo, δοκίμασε άλλη."; return; }
    $("#nerr").textContent = ""; $("#nok").innerHTML = `<div class="prog" style="margin-top:14px">Δημοσιεύτηκε! <a class="lnk" href="product.html?id=${id}" target="_blank">Δες το στο e-shop</a> · <a class="lnk" href="shop.html?col=new" target="_blank">στις Νέες αφίξεις</a></div>`; toast("Το προϊόν ανέβηκε στο e-shop"); };
  $("#ncol").innerHTML = Object.keys(HEX).map(c=>`<option>${c}</option>`).join(""); $("#nb").innerHTML = BRANDS.map(b=>`<option>${b}</option>`).join(""); $("#nc").innerHTML = Object.entries(CAT).map(([k,v])=>`<option value="${k}">${v}</option>`).join("");
  $("#nsz").innerHTML = ["XS","S","M","L","XL","S/M","M/L","One size"].map(s=>`<label><input type="checkbox" value="${s}" ${["S","M","L"].includes(s)?"checked":""}>${s}</label>`).join("");
  $("#cust").innerHTML = custom.length ? custom.map(p=>`<div class="lowst"><div><span>${esc(p.n)} · ${eur(p.p)}</span><button class="lnk small" data-del="${p.id}">Αφαίρεση</button></div></div>`).join("") : `<p class="small">Δεν έχεις ανεβάσει ακόμα προϊόν από εδώ.</p>`;
  $("#cust").onclick = e => { const d = e.target.closest("[data-del]"); if(!d) return; store.set("custom", store.get("custom", []).filter(x=>x.id!==d.dataset.del)); d.closest(".lowst").remove(); toast("Αφαιρέθηκε"); };
  prev();
}

/* ---------- Sis hair salon ---------- */
document.addEventListener("click", e => { if(!e.target.closest("[data-book]")) return; const d0 = new Date(); d0.setDate(d0.getDate()+1);
  openDr("Ραντεβού στο Sis hair salon", `<p class="small" style="margin-bottom:16px">Κλείσε χτένισμα για την ίδια μέρα που παραλαμβάνεις το φόρεμα. Θα σου στείλουμε επιβεβαίωση με SMS.</p>
   <label class="field"><span>Υπηρεσία</span><select id="bs"><option>Χτένισμα · 25 €</option><option>Χτένισμα με μπούκλες ή κότσο · 35 €</option><option>Βάψιμο ρίζας · 30 €</option><option>Κούρεμα & χτένισμα · 30 €</option><option>Μακιγιάζ · 40 €</option></select></label>
   <div class="two"><label class="field"><span>Ημέρα</span><input id="bd" type="date" value="${d0.toISOString().slice(0,10)}"></label><label class="field"><span>Ώρα</span><select id="bt">${["10:00","10:45","11:30","12:15","13:00","17:30","18:15","19:00"].map((t,i)=>`<option ${i===3?"disabled":""}>${t}${i===3?" · κλεισμένο":""}</option>`).join("")}</select></label></div>
   <div class="two"><label class="field"><span>Όνομα</span><input id="bn" autocomplete="name"></label><label class="field"><span>Κινητό</span><input id="bm" inputmode="tel" autocomplete="tel"></label></div>
   <label class="field" style="display:flex;gap:10px;align-items:center"><input type="checkbox" id="bw" style="width:18px;height:18px;box-shadow:none" checked><span style="margin:0">Θα έχω μαζί το φόρεμα που πήρα από το Sis</span></label>
   <p class="err" id="be"></p><button class="btn" style="width:100%" id="bgo">Κλείσε το ραντεβού</button>`,
   b => { $("#bgo").onclick = () => { const n = $("#bn").value.trim(); if(!n || $("#bm").value.replace(/\D/g,"").length < 10){ $("#be").textContent = "Γράψε όνομα και κινητό."; return; }
     const L = store.get("book", []); L.unshift({n, s:$("#bs").value, d:$("#bd").value, t:$("#bt").value}); store.set("book", L);
     b.innerHTML = `<div class="done"><p class="up">Sis hair salon</p><h3>Τα λέμε, ${esc(n.split(" ")[0])}!</h3><p class="small">${esc($("#bs").value.split(" · ")[0])} στις ${esc(new Date($("#bd").value).toLocaleDateString("el-GR",{weekday:"long",day:"numeric",month:"long"}))}, ${esc($("#bt").value)}. Αιμ. Βεάκη & Δελφών 20, Περιστέρι.</p></div>`; }; }); });

badge(); reveal();
})();
