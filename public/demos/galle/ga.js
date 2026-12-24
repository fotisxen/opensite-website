/* Gallé · OpenSite demo */
const S = (() => {
const C=(f,cx,cy,w)=>{const o=c=>Math.max(0,Math.min(100,Math.round((c-w/2)/(1-w)*100)));return `${f}~${o(cx)},${o(cy)},${(1/w).toFixed(2)}`};
const X=["XS","S","M","L","XL"],O=["Ένα μέγεθος"];
return {k:"ga",name:"Gallé",mark:"G",city:"Καβάλα",on:"GL",code:"GALLE10",ig:"galle.shop",logo:`<img class="lgi" src="img/logo.jpg" alt="Gallé">`,
note:"ενδεικτικές τιμές, φωτογραφίες από το Instagram του καταστήματος",
foot:"Ρούχα και αξεσουάρ από τα δύο καταστήματα Gallé στην Καβάλα. Στυλ για κάθε εκδοχή σου.",
nl:"Μαθαίνεις πρώτη ποια βιτρίνα αλλάζει, πριν ανέβει στο Instagram και πριν τελειώσουν τα νούμερα.",
ann:["<b>Δωρεάν αποστολή</b> για αγορές άνω των 60 €","Συσκευασία δώρου <b>χωρίς χρέωση</b>","Δοκίμασέ το σε ένα από τα <b>δύο καταστήματα</b> στην Καβάλα","<b>-10%</b> στην πρώτη παραγγελία με το newsletter"],
nav:[["shop.html?col=new","Νέες αφίξεις","new"],["shop.html","Κατάστημα","shop"],["shop.html?c=tsantes","Τσάντες","tsantes"],["outfits.html","Βιτρίνες","outfits"],["shop.html?col=party","Γιορτές","party","hot"],["giftcard.html","Δωροκάρτα","gift"]],
sug:["Γούνα","LIU·JO","Τσάντα","Παγιέτες","Βελούδο","ZAG"],
pick:"Ομονοίας 113 ή Παύλου Μελά 14, την ίδια μέρα",pickAt:"Καβάλα",
STORES:[{n:"Ομονοίας 113"},{n:"Παύλου Μελά 14"}],
slots:["10:30","11:30","12:30","13:30","18:00","19:00","20:00"],
lock:["Καβάλα · Κέντρο","Καβάλα · Περιγιάλι","Χρυσούπολη · Κέντρο","Δράμα · Κέντρο","Ξάνθη · Κέντρο","Σέρρες · Κέντρο","Θεσσαλονίκη · Κέντρο","Αθήνα · Κέντρο"],
HEX:{"Μωβ":"#4a1fa8","Νύχτα":"linear-gradient(135deg,#2a1650,#0d0a18 60%,#5a3aa0)","Πάγος":"#d8d0c4","Μαύρο":"#17151a","Χρυσό κέντημα":"linear-gradient(135deg,#17151a 0 55%,#b9762e 55%)","Λιλά":"#8a4fae","Ριγέ":"repeating-linear-gradient(90deg,#4a1f86 0 4px,#d8a35c 4px 8px)","Καφέ":"#4a3326","Δαμασκηνί":"#3f1a35","Μπεζ":"#cfa98c","Καμηλό":"#a9835f","Βυσσινί":"#6d2f3f","Παίσλεϊ":"linear-gradient(135deg,#a08c6b 0 40%,#5e5140 40% 70%,#c9b897 70%)","Χακί":"#5c5344","Κανελί":"#b1622a","Ταμπά":"#a8541f","Αργκάιλ":"linear-gradient(135deg,#7a4a5c 0 35%,#c98a4a 35% 65%,#d9cbb8 65%)","Τάουπ":"#9a8072","Λεοπάρ":"repeating-radial-gradient(circle,#2c1c10 0 3px,#b98246 3px 8px)","Χρυσό":"#d6ad4e","Εκρού":"#e9dfcf"},
CAT:{panwforia:"Γούνες & πανωφόρια",rouxa:"Μπλούζες & πλεκτά",sakakia:"Σακάκια",kato:"Παντελόνια & φούστες",tsantes:"Τσάντες",axesouar:"Αξεσουάρ"},
COLL:{new:"Νέες αφίξεις",party:"Γιορτές",sale:"Προσφορές"},
BRANDS:["Γιορτινή","Βραδινή","Χουχουλιάρα","Ανέμελη","Φθινοπωρινή","Κλασική"],
care:{panwforia:"Στεγνό καθάρισμα. Τίναγμα και κρεμάστρα, όχι σακούλα.",rouxa:"Χέρι ή ευαίσθητα στους 30°. Στέγνωμα οριζόντια.",sakakia:"Στεγνό καθάρισμα.",kato:"Χέρι ή ευαίσθητα στους 30°, από την ανάποδη.",tsantes:"Μαλακό στεγνό πανί. Φύλαξη στη θήκη της.",axesouar:"Μακριά από άρωμα και νερό.",all:"Ευαίσθητα στους 30°."},
intro:{all:"Ό,τι βλέπεις στις βιτρίνες μας, με τιμή και νούμερα. Παραλαβή από την Ομονοίας ή την Παύλου Μελά, ή αποστολή σε όλη την Ελλάδα.",new:"Ό,τι μπήκε στα δύο καταστήματα τις τελευταίες εβδομάδες.",party:"Παγιέτες, βελούδο και γούνα για τα τραπέζια των γιορτών, και ιδέες για δώρο.",tsantes:"LIU·JO και οι τσάντες που φοράνε οι κούκλες μας.",panwforia:"Οικολογικές γούνες, puffer και γιλέκα.",axesouar:"Κοσμήματα ZAG, καπέλα και φουλάρια.","Γιορτινή":"Παγιέτες, φτερά και μωβ. Δεν ζητάει συγγνώμη.","Βραδινή":"Βελούδο με χρυσό κέντημα και ένας φιόγκος.","Χουχουλιάρα":"Γούνα, puffer και κασκόλ, όλα μαζί.","Ανέμελη":"Παίσλεϊ, κρόσσια και γήινα.","Φθινοπωρινή":"Κανελί, ταμπά και σκουριά.","Κλασική":"Πλεκτό, καπιτονέ και ουδέτερα."},
BASE:[
{id:"top-payetes",n:"Τοπ με παγιέτες",c:"rouxa",b:"Γιορτινή",p:59,t:"Γιορτές",nw:1,pt:1,d:"Τοπ γεμάτο παγιέτες σε βαθύ μωβ. Με σακάκι από πάνω δουλεύει από το γραφείο μέχρι το ρεβεγιόν.",mat:"Παγιέτα σε τούλι, ελαστική φόδρα",fit:"Εφαρμοστό, πάρε το νούμερό σου.",cols:[["Μωβ",[C("p000",.3,.5,.5),"p000","p003"]]],sz:X},
{id:"fousta-ftera",n:"Φούστα με παγιέτες και φτερά",c:"kato",b:"Γιορτινή",p:89,t:"Best seller",nw:1,pt:1,d:"Μακριά φούστα με παγιέτες που σκουραίνουν προς τα κάτω, φτερά στη μέση και λεπτή ζώνη με τρουκς.",mat:"Παγιέτα σε τούλι, φτερά, σατέν φόδρα",fit:"Ψηλή μέση, ίσια γραμμή.",cols:[["Νύχτα",["p001",C("p000",.72,.78,.5),"p003"]]],sz:X,out:["XS"]},
{id:"zivago-framvala",n:"Ζιβάγκο με φραμπαλά στον λαιμό",c:"rouxa",b:"Γιορτινή",p:49,nw:1,pt:1,d:"Ριπ ζιβάγκο σε έντονο μωβ, με μικρό φραμπαλά στον λαιμό. Κάτω από γούνα φαίνεται μόνο το χρώμα.",mat:"Βισκόζη με ελαστάνη",fit:"Εφαρμοστό, ελαστικό.",cols:[["Μωβ",["p002","p001","p000"]]],sz:["S","M","L"]},
{id:"gouna-pagos",n:"Κοντό γούνινο ζακετάκι",c:"panwforia",b:"Γιορτινή",p:149,t:"Best seller",nw:1,pt:1,d:"Κοντό ζακετάκι από οικολογική γούνα με χρυσά κουμπιά. Πάνω από παγιέτες ή πάνω από τζιν.",mat:"Οικολογική γούνα, σατέν φόδρα",fit:"Κοντό, ίσια γραμμή.",cols:[["Πάγος",[C("p000",.76,.5,.5),"p001","p002"]]],sz:["S","M","L","XL"]},
{id:"veloudo-sakaki",n:"Βελούδινο σακάκι με χρυσό κέντημα",c:"sakakia",b:"Βραδινή",p:139,t:"Νέο",nw:1,pt:1,d:"Μαύρο βελούδο με κέντημα σε χρυσαφί. Φοριέται σαν κοστούμι ή μόνο του με τζιν.",mat:"Βελούδο με κέντημα, φόδρα",fit:"Μεσάτο, με ένα κουμπί.",cols:[["Χρυσό κέντημα",["p042","p041","p040"]]],sz:X},
{id:"veloudo-panteloni",n:"Βελούδινο παντελόνι με χρυσό κέντημα",c:"kato",b:"Βραδινή",p:79,nw:1,pt:1,d:"Το παντελόνι του βελούδινου κοστουμιού, με χαλαρή γραμμή και μάζεμα κάτω.",mat:"Βελούδο με κέντημα",fit:"Χαλαρή γραμμή, λάστιχο στη μέση.",cols:[["Χρυσό κέντημα",[C("p040",.66,.72,.52),"p040","p041"]]],sz:X},
{id:"poukamiso-fiogkos",n:"Σατέν πουκάμισο με φιόγκο",c:"rouxa",b:"Βραδινή",p:65,nw:1,pt:1,d:"Μωβ πουκάμισο με μεγάλο φιόγκο που δένεις όπως θέλεις. Βγαίνει έξω από κάθε πέτο.",mat:"Σατέν βισκόζη",fit:"Κανονική εφαρμογή.",cols:[["Λιλά",[C("p042",.55,.42,.52),"p041","p040"]]],sz:["S","M","L","XL"]},
{id:"sakaki-zoni",n:"Μαύρο σακάκι με ζώνη",c:"sakakia",b:"Βραδινή",p:129,nw:1,d:"Μαλακό μαύρο σακάκι που δένει στη μέση, με φαρδύ πέτο. Στρώνει πάνω από πουκάμισο και ζακέτα.",mat:"Μείγμα μαλλιού",fit:"Oversize, κλείνει με ζώνη.",cols:[["Μαύρο",["p043","p044","p040"]]],sz:["S","M","L"]},
{id:"zaketa-rige",n:"Ριγέ ζακέτα μωβ με χρυσό",c:"rouxa",b:"Χουχουλιάρα",p:55,nw:1,d:"Λεπτή ζακέτα με ρίγες. Κουμπωμένη μέσα από σακάκι ή δεμένη στους ώμους σαν κασκόλ.",mat:"Βισκόζη, μεταλλική ίνα",fit:"Κανονική, κοντή γραμμή.",cols:[["Ριγέ",[C("p043",.5,.5,.5),C("p061",.55,.4,.55),"p060"]]],sz:["S","M","L"]},
{id:"tsanta-krossia",n:"Τσάντα ώμου με κρόσσια",c:"tsantes",b:"Ανέμελη",p:79,t:"Best seller",nw:1,pt:1,d:"Στρογγυλή τσάντα ώμου με μακριά κρόσσια που κινούνται όταν περπατάς. Χρυσό φερμουάρ και κρίκοι.",mat:"Σουέτ υφή",fit:"Κρεμιέται στον ώμο ή χιαστί.",dim:"30 × 26 × 8 εκ.",cols:[["Μαύρο",["p044","p043"]],["Καφέ",["p082","p081","p080"]]],sz:O},
{id:"clutch-veloudo",n:"Βελούδινο clutch με χρυσό κούμπωμα",c:"tsantes",b:"Βραδινή",p:49,nw:1,pt:1,d:"Χωράει κινητό, κραγιόν και κάρτα. Δηλαδή όλα.",mat:"Βελούδο, μεταλλικό πλαίσιο",dim:"24 × 13 × 4 εκ.",cols:[["Μαύρο",[C("p042",.36,.66,.42),"p041"]]],sz:O},
{id:"gouna-koukoula",n:"Γούνα με κουκούλα",c:"panwforia",b:"Χουχουλιάρα",p:189,t:"Νέο",nw:1,pt:1,d:"Οικολογική γούνα σε βαθύ δαμασκηνί, με κουκούλα και φερμουάρ. Μακριά όσο πρέπει.",mat:"Οικολογική γούνα, φόδρα",fit:"Oversize, αν είσαι ανάμεσα πάρε το μικρότερο.",cols:[["Δαμασκηνί",["p061","p060","p062"]]],sz:["S","M","L","XL"]},
{id:"puffer-mpez",n:"Puffer με σατέν όψη",c:"panwforia",b:"Χουχουλιάρα",p:139,nw:1,d:"Φουσκωτό μπουφάν με γυαλιστερή υφή και ψηλό γιακά. Έρχεται με ασορτί γάντια.",mat:"Πολυεστέρας, συνθετική γέμιση",fit:"Κανονική εφαρμογή, κοντό.",cols:[["Μπεζ",["p063","p065","p060"]]],sz:["S","M","L"]},
{id:"liujo-tote",n:"Γούνινη τσάντα tote LIU·JO",br:"LIU·JO",c:"tsantes",b:"Χουχουλιάρα",p:149,t:"Best seller",nw:1,pt:1,d:"Μεγάλη τσάντα χειρός από οικολογική γούνα με ανάγλυφο LIU·JO. Χωράει laptop και τα υπόλοιπα.",mat:"Οικολογική γούνα, υφασμάτινη φόδρα",dim:"38 × 30 × 14 εκ.",cols:[["Δαμασκηνί",["p062","p060"]],["Καμηλό",["p010",C("p010",.4,.3,.6)]]],sz:O},
{id:"kapelo-bucket",n:"Γούνινο καπέλο bucket",c:"axesouar",b:"Χουχουλιάρα",p:39,nw:1,pt:1,d:"Ζεστό, μαλακό και λύνει το θέμα μαλλί.",mat:"Οικολογική γούνα",fit:"Ελαστικό, 55-58 εκ.",cols:[["Καμηλό",["p065",C("p030",.22,.35,.5),"p030"]]],sz:O},
{id:"liujo-alysida",n:"Τσάντα LIU·JO με αλυσίδα",br:"LIU·JO",c:"tsantes",b:"Βραδινή",p:159,t:"Νέο",nw:1,pt:1,d:"Μικρή τσάντα ώμου με το μονόγραμμα σε χρυσό και χοντρή αλυσίδα που μπλέκεται με δέρμα.",mat:"Οικολογικό δέρμα ή σουέτ",dim:"24 × 16 × 8 εκ.",cols:[["Δαμασκηνί",["p064","p063"]],["Βυσσινί",["p070",C("p070",.5,.6,.6)]]],sz:O},
{id:"liujo-xeiros",n:"Τσάντα χειρός LIU·JO σουέτ",br:"LIU·JO",c:"tsantes",b:"Κλασική",p:139,nw:1,d:"Σταθερή τσάντα χειρός σε σουέτ υφή, με μεταλλικό λογότυπο και αποσπώμενο λουρί.",mat:"Σουέτ υφή, υφασμάτινη φόδρα",dim:"34 × 27 × 13 εκ.",cols:[["Βυσσινί",["p090",C("p090",.5,.5,.6)]]],sz:O},
{id:"jacket-paisley",n:"Τζάκετ παίσλεϊ",c:"sakakia",b:"Ανέμελη",p:119,t:"Νέο",nw:1,d:"Bomber με σχέδιο παίσλεϊ και πλεκτή μανσέτα. Δένει με το παντελόνι του ή με ό,τι έχεις.",mat:"Ζακάρ βαμβάκι",fit:"Φαρδιά γραμμή.",cols:[["Παίσλεϊ",["p081","p080","p082"]]],sz:["S","M","L"]},
{id:"panteloni-paisley",n:"Παντελόνι παίσλεϊ",c:"kato",b:"Ανέμελη",p:85,nw:1,d:"Barrel παντελόνι στο ίδιο σχέδιο με το τζάκετ. Μαζί γίνεται σύνολο.",mat:"Ζακάρ βαμβάκι",fit:"Ψηλή μέση, barrel γραμμή.",cols:[["Παίσλεϊ",[C("p080",.63,.72,.5),"p080"]]],sz:X},
{id:"gileko-gouna",n:"Γούνινο γιλέκο",c:"panwforia",b:"Ανέμελη",p:99,nw:1,d:"Γιλέκο με μακρύ τρίχωμα, πάνω από ζακέτα ή δερμάτινο. Αλλάζει αμέσως ένα απλό σύνολο.",mat:"Οικολογική γούνα",fit:"Κανονική εφαρμογή.",cols:[["Καφέ",["p083","p081","p080"]]],sz:["S","M","L"]},
{id:"tsanta-plekti",n:"Πλεκτή τσάντα χειρός",c:"tsantes",b:"Ανέμελη",p:89,nw:1,d:"Πλεγμένη στο χέρι, με μαλακά χερούλια που δένουν κόμπο.",mat:"Οικολογικό δέρμα",dim:"32 × 24 × 14 εκ.",cols:[["Χακί",["p084","p080"]]],sz:O},
{id:"gouna-kaneli",n:"Κανελί γούνινο ζακετάκι",c:"panwforia",b:"Φθινοπωρινή",p:129,nw:1,d:"Σγουρή οικολογική γούνα στο χρώμα της κανέλας, κοντή και αφράτη.",mat:"Οικολογική γούνα",fit:"Κοντό, φαρδύ μανίκι.",cols:[["Κανελί",[C("p100",.24,.3,.62),"p100"]]],sz:["S","M","L"]},
{id:"dermatino-giakas",n:"Δερμάτινο με γούνινο γιακά",c:"panwforia",b:"Φθινοπωρινή",p:169,nw:1,d:"Δερμάτινη όψη σε κόκκινο της σκουριάς, με γούνινο γιακά που βγαίνει.",mat:"Οικολογικό δέρμα, γούνινος γιακάς",fit:"Ίσια γραμμή.",cols:[["Κανελί",[C("p100",.76,.36,.55),"p100"]]],sz:["S","M","L"],out:["L"]},
{id:"tsanta-tampa",n:"Ταμπά τσάντα χειρός",c:"tsantes",b:"Φθινοπωρινή",p:89,nw:1,d:"Σουέτ υφή, μαλακό σχήμα και χρυσός κρίκος. Παίρνει το σχήμα από ό,τι βάλεις μέσα.",mat:"Σουέτ υφή",dim:"36 × 28 × 15 εκ.",cols:[["Ταμπά",[C("p100",.7,.85,.6),C("p100",.42,.57,.5),"p100"]]],sz:O},
{id:"zaketa-argyle",n:"Πλεκτή ζακέτα με ζώνη",c:"rouxa",b:"Κλασική",p:89,t:"Νέο",nw:1,d:"Μεγάλοι ρόμβοι σε δαμασκηνί, μουσταρδί και εκρού. Δένει στη μέση με ζώνη από το ίδιο πλεκτό.",mat:"Μείγμα μαλλιού",fit:"Oversize, με ζώνη.",cols:[["Αργκάιλ",[C("p110",.62,.39,.58),"p110"]]],sz:["S/M","M/L"]},
{id:"tsanta-kapitone",n:"Καπιτονέ τσάντα",c:"tsantes",b:"Κλασική",p:99,nw:1,d:"Καπιτονέ τσάντα χειρός σε τάουπ, που πάει με όλα τα παλτά σου.",mat:"Οικολογικό δέρμα",dim:"33 × 25 × 14 εκ.",cols:[["Τάουπ",[C("p110",.76,.62,.45),"p110"]]],sz:O},
{id:"panteloni-plekto",n:"Παντελόνι με ανάγλυφη ύφανση",c:"kato",b:"Κλασική",p:75,nw:1,d:"Ζεστό παντελόνι με ανάγλυφο σχέδιο, άνετο σαν φόρμα και σοβαρό σαν κουστούμι.",mat:"Μείγμα μαλλιού",fit:"Λάστιχο στη μέση, ίσια γραμμή.",cols:[["Καφέ",[C("p110",.28,.64,.5),"p110"]]],sz:["S","M","L","XL"]},
{id:"gileko-koukoula",n:"Γούνινο γιλέκο με κουκούλα",c:"panwforia",b:"Κλασική",p:109,nw:1,d:"Κοντότριχη γούνα με κουκούλα, για τις μέρες που το παλτό είναι πολύ και η ζακέτα λίγη.",mat:"Οικολογική γούνα",fit:"Κανονική εφαρμογή.",cols:[["Τάουπ",[C("p110",.22,.33,.56),"p110"]]],sz:["S","M","L"]},
{id:"zag-kolie",n:"Κολιέ ZAG με αλυσίδες",br:"ZAG",c:"axesouar",b:"Γιορτινή",p:35,nw:1,pt:1,d:"Χοντρές χρυσές αλυσίδες, μόνες τους ή μαζί η μία πάνω στην άλλη.",mat:"Ανοξείδωτο ατσάλι, επιχρύσωση",dim:"45 εκ. με προέκταση",cols:[["Χρυσό",[C("p050",.5,.33,.62),"p050"]]],sz:O},
{id:"zag-vraxioli",n:"Βραχιόλι ZAG",br:"ZAG",c:"axesouar",b:"Κλασική",p:25,t:"Για δώρο",nw:1,pt:1,d:"Λεπτά βραχιόλια με χάντρες και μικρά στοιχεία. Παίρνεις ένα και επιστρέφεις για τα υπόλοιπα.",mat:"Ανοξείδωτο ατσάλι, επιχρύσωση",dim:"Ρυθμιζόμενο",cols:[["Χρυσό",[C("p050",.42,.72,.72),"p050"]]],sz:O},
{id:"foulari-leopar",n:"Λεοπάρ φουλάρι με κρόσσια",c:"axesouar",b:"Φθινοπωρινή",p:35,nw:1,pt:1,d:"Μεγάλο μαλακό φουλάρι. Κασκόλ την ημέρα, εσάρπα το βράδυ.",mat:"Μείγμα μαλλιού",dim:"190 × 70 εκ.",cols:[["Λεοπάρ",[C("p030",.38,.72,.6),"p030"]]],sz:O},
{id:"tsanta-gouna-mini",n:"Μίνι τσάντα από γούνα",c:"tsantes",b:"Γιορτινή",p:75,nw:1,pt:1,d:"Μικρή, λευκή και αφράτη. Με χρυσό μονόγραμμα και κοντό λουρί.",mat:"Οικολογική γούνα",dim:"25 × 16 × 7 εκ.",cols:[["Εκρού",[C("p010",.68,.76,.55),"p010"]]],sz:O}
],
LOOKS:[
{im:"p000",t:"Γιορτινή",d:"Παγιέτες, φτερά και μωβ. Αν δεν τα φορέσεις τώρα, πότε;",it:[["top-payetes",25,55],["gouna-pagos",82,46],["zivago-framvala",66,48],["fousta-ftera",70,84]]},
{im:"p040",t:"Βραδινή",d:"Ένα κοστούμι που δεν μοιάζει με κοστούμι, και ένας φιόγκος.",it:[["veloudo-sakaki",76,45],["poukamiso-fiogkos",63,34],["veloudo-panteloni",66,76],["sakaki-zoni",30,38]]},
{im:"p060",t:"Χουχουλιάρα",d:"Κρύο κάνει. Ευκαιρία.",it:[["gouna-koukoula",83,42],["zaketa-rige",64,28],["puffer-mpez",20,40],["liujo-tote",73,73],["kapelo-bucket",27,14]]},
{im:"p080",t:"Ανέμελη",d:"Γήινα χρώματα, πολλές υφές, κανένα σίδερο.",it:[["jacket-paisley",50,30],["panteloni-paisley",60,70],["gileko-gouna",24,32],["tsanta-krossia",70,40]]},
{im:"p100",t:"Φθινοπωρινή",d:"Κανέλα, σκουριά και ταμπά από την κορυφή ως την τσάντα.",it:[["gouna-kaneli",18,30],["dermatino-giakas",84,38],["tsanta-tampa",72,90]]},
{im:"p110",t:"Κλασική",d:"Τα κομμάτια που θα φοράς και του χρόνου.",it:[["zaketa-argyle",62,38],["tsanta-kapitone",77,61],["panteloni-plekto",25,62],["gileko-koukoula",20,30]]}
],
cats:[["panwforia","p061"],["rouxa","p002"],["sakakia","p042"],["kato","p001"],["tsantes","p062"],["axesouar","p050"]],
occ:[["Γιορτινή","p003","Παγιέτες & φτερά"],["Χουχουλιάρα","p065","Γούνα & puffer"],["Ανέμελη","p081","Παίσλεϊ & κρόσσια"],["Κλασική","p110","Πλεκτά & ουδέτερα"]],
best:["gouna-pagos","liujo-tote","fousta-ftera","tsanta-krossia"],
reels:[["p003","Η βιτρίνα των γιορτών","top-payetes,fousta-ftera,gouna-pagos,zivago-framvala"],["p063","Μπεζ puffer, δαμασκηνί τσάντα","puffer-mpez,liujo-alysida,kapelo-bucket"],["p041","Κοστούμι με φιόγκο","veloudo-sakaki,veloudo-panteloni,poukamiso-fiogkos,clutch-veloudo"],["p082","Κρόσσια σε κίνηση","tsanta-krossia,jacket-paisley,panteloni-paisley"],["p050","Ιδέες για δώρο από ZAG","zag-kolie,zag-vraxioli,foulari-leopar"],["p100","Όλα στο κανελί","gouna-kaneli,dermatino-giakas,tsanta-tampa"]],
girls:[["p070","liujo-alysida"],["p084","tsanta-plekti"],["p064","liujo-alysida"],["p043","sakaki-zoni"],["p090","liujo-xeiros"],["p083","gileko-gouna"],["p010","liujo-tote"],["p030","kapelo-bucket"],["p044","tsanta-krossia"],["p061","gouna-koukoula"]]
};})();

(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const PAGE = document.body.dataset.page || "home";
const store = { get(k,d){ try{ return JSON.parse(localStorage.getItem(S.k+"-"+k)) ?? d; }catch(e){ return d; } }, set(k,v){ try{ localStorage.setItem(S.k+"-"+k, JSON.stringify(v)); }catch(e){} } };
const eur = n => n.toLocaleString("el-GR",{minimumFractionDigits:n%1?2:0,maximumFractionDigits:2})+" €";
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const IG = "https://www.instagram.com/"+S.ig+"/", DM = "https://ig.me/m/"+S.ig;

/* ---------- κατάλογος ---------- */
const {HEX, CAT, COLL, BRANDS, BASE, LOOKS, STORES} = S;
const P = [...store.get("custom", []), ...BASE];
const byId = id => P.find(x => x.id === id);
const photos = (p, ci = 0) => { const c = p.cols[ci]; return (c && c[1].length) ? c[1] : p.cols[0][1]; };
const src = f => f.startsWith("data:") ? f : `img/${f}.jpg`;
const pic = (ref, alt = "", lazy = true) => { const [f, crop] = ref.split("~"); if(!crop) return `<img src="${src(f)}" alt="${esc(alt)}"${lazy?' loading="lazy"':""}>`; const [x, y, s] = crop.split(","); return `<img src="${src(f)}" alt="${esc(alt)}"${lazy?' loading="lazy"':""} style="object-position:${x}% ${y}%;transform:scale(${s});transform-origin:${x}% ${y}%">`; };
const base0 = r => r.split("~")[0];
const full = r => r.includes("~") ? base0(r) : null;
const gallery = (p, ci) => { const L = photos(p, ci), g = [...L]; if(g.length < 3 && full(L[0]) && !g.includes(full(L[0]))) g.push(full(L[0])); return g; };
const th = (...a) => `<span class="th">${pic(...a)}</span>`;
const sw = n => `background:${HEX[n] || "#ccc"}`;
const price = p => p.was ? `<s>${eur(p.was)}</s><span class="sale">${eur(p.p)}</span>` : eur(p.p);
const isNew = p => p.nw || p.custom;
/* παράδοση: παραγγελία πριν τις 14:00 εργάσιμης φεύγει αυθημερόν */
const HOL = ["1-1","6-1","25-3","1-5","15-8","28-10","25-12","26-12"], off = d => d.getDay() === 0 || d.getDay() === 6 || HOL.includes(d.getDate()+"-"+(d.getMonth()+1));
const eta = () => { const n = new Date(), cut = new Date(n); cut.setHours(14,0,0,0); const today = !off(n) && n < cut, sh = new Date(n); if(!today) do sh.setDate(sh.getDate()+1); while(off(sh));
  const ar = new Date(sh); let k = 2; while(k){ ar.setDate(ar.getDate()+1); if(!off(ar)) k--; }
  const f = d => d.toLocaleDateString("el-GR",{weekday:"long",day:"numeric",month:"long"}), m = Math.max(1, Math.round((cut-n)/6e4));
  return (today ? `Παράγγειλε μέσα σε <b>${m>59?Math.floor(m/60)+" ώ. ":""}${m%60} λ.</b> και φεύγει σήμερα.` : `Φεύγει <b>${f(sh)}</b>.`) + ` Το έχεις έως <b>${f(ar)}</b>.`; };
const inLooks = id => LOOKS.map((l,i)=>[l,i]).filter(([l])=>l.it.some(x=>x[0]===id));
const pins = l => l.it.map(([id,x,y],k)=> x ? `<a class="pin" style="left:${x}%;top:${y}%" data-pin="${id}" href="product.html?id=${id}" aria-label="${esc(byId(id).n)}"><i></i><span>${byId(id).n}<b>${eur(byId(id).p)}</b></span></a>` : "").join("");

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
const NAV = S.nav;
const qs0 = new URLSearchParams(location.search), here = PAGE === "shop" ? (qs0.get("col") || (qs0.get("c") || "shop")) : PAGE;
const annT = S.ann.map(x=>`<span>${x}</span>`).join("");
const SHOP = PAGE !== "admin";
if(SHOP) document.body.insertAdjacentHTML("afterbegin", `
<div class="ann" role="note"><div class="tr">${annT}${annT}${annT}${annT}</div></div>
<header class="hdr"><div class="wrap">
  <div style="display:flex;align-items:center"><button class="burger" id="burger" aria-label="Μενού"><span></span><span></span><span></span></button><nav>${NAV.slice(0,5).map(([h,t,k,c])=>{ const a = `<a href="${h}" class="${k===here?"on":""} ${c||""}">${t}</a>`; return k!=="shop" ? a : `<span class="nm">${a}<div class="mg"><div class="wrap">${S.cats.map(([c,im])=>`<a href="shop.html?c=${c}"><div>${pic(im, CAT[c])}</div>${CAT[c]} <small>${P.filter(p=>p.c===c).length}</small></a>`).join("")}</div></div></span>`; }).join("")}</nav></div>
  <a class="logo" href="demo.html" aria-label="${S.name}, αρχική">${S.logo}</a>
  <div class="r"><button class="ic" id="srchBtn" aria-label="Αναζήτηση">${ic.search}</button><button class="ic" id="favBtn" aria-label="Αγαπημένα">${ic.heart}<i id="favN"></i></button><button class="ic" id="cartBtn" aria-label="Καλάθι">${ic.bag}<i id="cartN"></i></button></div>
</div></header>
<div class="mmenu" id="mmenu"><button class="x" id="mx" aria-label="Κλείσιμο">×</button><div class="wrap">
  ${NAV.map(([h,t])=>`<a class="l" href="${h}">${t}</a>`).join("")}
  <div style="margin-top:20px">${Object.entries(CAT).map(([k,v])=>`<a class="s" href="shop.html?c=${k}">${v}</a>`).join("")}<a class="s" href="info.html">Αποστολές & αλλαγές</a><a class="s" href="info.html#track">Πού είναι η παραγγελία μου</a><a class="s" href="info.html#store">Το κατάστημα</a><a class="s" href="info.html#try">Κράτηση για δοκιμή</a><a class="s" href="${IG}" target="_blank" rel="noopener">Instagram</a></div>
</div></div>
<div class="srch" id="srch" role="dialog" aria-label="Αναζήτηση"><div class="wrap"><div class="in">${ic.search.replace("<svg",'<svg style="width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:1.4"')}<input id="sq" placeholder="Τι ψάχνεις;" autocomplete="off"><button class="x" id="sx" aria-label="Κλείσιμο">×</button></div>
  <div class="sg">${S.sug.map(s=>`<button type="button" data-sg="${s}">${s}</button>`).join("")}</div><div class="res" id="sres"></div></div></div>`);
if(SHOP) document.body.insertAdjacentHTML("beforeend", `
<section class="nl"><div class="wrap"><p class="up">${S.name} list</p><h2 style="margin-top:12px">-10% στην πρώτη σου παραγγελία</h2><p>${S.nl}</p><form id="news"><input type="email" required placeholder="Το email σου" aria-label="Email"><button class="btn" style="height:52px">Εγγραφή</button></form></div></section>
<footer class="foot"><div class="wrap"><div class="g">
  <div><a class="logo" href="demo.html">${S.logo}</a><p style="margin-top:18px;max-width:320px">${S.foot}</p>
   <div class="pay"><span>Visa</span><span>Mastercard</span><span>Apple Pay</span><span>Google Pay</span><span>IRIS</span><span>Αντικαταβολή</span><span>ACS</span><span>Box Now</span></div></div>
  <div><h4>Κατάστημα</h4><ul><li><a href="shop.html?col=new">Νέες αφίξεις</a></li>${Object.entries(CAT).map(([k,v])=>`<li><a href="shop.html?c=${k}">${v}</a></li>`).join("")}<li><a href="giftcard.html">Δωροκάρτα</a></li></ul></div>
  <div><h4>Βοήθεια</h4><ul><li><a href="info.html#ship">Αποστολή & πληρωμή</a></li><li><a href="info.html#world">Αποστολές Κύπρο</a></li><li><a href="info.html#returns">Αλλαγές & επιστροφές</a></li><li><a href="info.html#size">Οδηγός μεγεθών</a></li><li><a href="info.html#track">Πού είναι η παραγγελία μου</a></li><li><a href="info.html#faq">Συχνές ερωτήσεις</a></li></ul></div>
  <div><h4>${S.name}</h4><ul>${(S.links||[]).map(([h,t])=>`<li><a href="${h}">${t}</a></li>`).join("")}<li><a href="info.html#store">${STORES.length>1?"Τα καταστήματα":"Το κατάστημα"}</a></li><li><a href="info.html#try">Κράτηση για δοκιμή</a></li><li><a href="${DM}" target="_blank" rel="noopener">Στείλε μας DM</a></li><li><a href="${IG}" target="_blank" rel="noopener">Instagram</a></li><li><a href="admin.html">Διαχείριση</a></li></ul></div>
</div><div class="b"><span>© ${new Date().getFullYear()} ${S.name}${S.city?" · "+S.city:""} · <a href="info.html#returns">Όροι χρήσης</a></span><span>Demo από <a href="https://opensite.gr" target="_blank" rel="noopener">OpenSite</a> · ${S.note}</span></div></div></footer>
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
if(SHOP) $("#news").onsubmit = e => { e.preventDefault(); store.set("nl", 1); toast("Καλώς ήρθες! Ο κωδικός σου: "+S.code); e.target.reset(); };

/* ---------- αναζήτηση ---------- */
const norm = s => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
const find = q => { const w = norm(q).split(/\s+/).filter(Boolean); return P.filter(p => { const h = norm(`${p.n} ${CAT[p.c]} ${p.b} ${p.cols.map(c=>c[0]).join(" ")} ${p.d}`); return w.every(x => h.includes(x.slice(0, Math.max(3, x.length - 2)))); }); };
const drawS = () => { const q = $("#sq").value.trim(); const L = q ? find(q) : P.filter(isNew).slice(0, 6);
  $("#sres").innerHTML = (q ? `<p class="small" style="grid-column:1/-1">${L.length} αποτελέσματα · <a class="lnk" href="shop.html?q=${encodeURIComponent(q)}">Δες τα όλα</a></p>` : `<p class="small" style="grid-column:1/-1">Μόλις ήρθαν</p>`) + L.slice(0, 6).map(p => `<a href="product.html?id=${p.id}">${th(photos(p)[0], p.n)}<span>${p.n}<br><b>${eur(p.p)}</b></span></a>`).join(""); };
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
const card = p => { const L = photos(p), alt2 = L[1] || full(L[0]) || (base0(L[0]) + "~50,40,1.5"); const tag = p.was ? `<span class="tag pk">-${Math.round((1-p.p/p.was)*100)}%</span>` : p.t ? `<span class="tag ${p.t==="Γιορτές"?"dk":p.t==="Τελευταία"?"pk":""}">${p.t}</span>` : "";
  return `<article class="pc rv">
  <a class="im" href="product.html?id=${p.id}">${tag}${pic(L[0], p.n)}${pic(alt2, "")}</a>
  <button class="fav ${favs.includes(p.id)?"on":""}" data-fav="${p.id}" aria-label="Αγαπημένο">${ic.heart}</button>
  <div class="qs"><p>Γρήγορη προσθήκη</p><div>${p.sz.map(s=>`<button type="button" data-qa="${p.id}" data-s="${s}" ${(p.out||[]).includes(s)?'disabled style="opacity:.35;text-decoration:line-through"':""}>${s}</button>`).join("")}</div></div>
  <p class="br">${p.br||p.b}</p><div class="meta" style="margin-top:3px"><a href="product.html?id=${p.id}">${p.n}</a><span class="pr">${price(p)}</span></div>
  ${p.x?`<q class="qx">${p.x}</q>`:""}${p.cols.length>1?`<div class="dots">${p.cols.map(c=>`<i style="${sw(c[0])}" title="${c[0]}"></i>`).join("")}</div>`:""}</article>`; };
document.addEventListener("click", e => {
  const f = e.target.closest("[data-fav]"); if(f){ e.preventDefault(); toggleFav(f.dataset.fav); return; }
  const q = e.target.closest("[data-qa]"); if(q){ const p = byId(q.dataset.qa); addToCart(p.id, p.cols[0][0], q.dataset.s); toast(`${p.n} · ${q.dataset.s} στο καλάθι`); openCart(); }
});

/* ---------- καλάθι & ταμείο ---------- */
const FREE = 60;
const SHIP = {acs:["ACS στην πόρτα σου","1-2 εργάσιμες σε όλη την Ελλάδα",3.5],boxnow:["Box Now locker","Παραλαβή από locker κοντά σου",2.5],store:["Παραλαβή από το κατάστημα",S.pick,0],world:["Κύπρος","Courier, 3-5 εργάσιμες",12]};
const PAY = {card:["Κάρτα","Visa, Mastercard, Apple Pay, Google Pay",0],iris:["IRIS","Από την εφαρμογή της τράπεζάς σου",0],cod:["Αντικαταβολή","Πληρώνεις όταν το παραλάβεις, μόνο στην Ελλάδα",2]};
let co = {ship:"acs", pay:"card", step:1, code:""};
const LOCK = S.lock;
const disc = () => co.code === S.code ? Math.round(cart.filter(i=>!i.gift).reduce((a,i)=>a+lineP(i)*i.q,0)*10)/100 : 0;
const shipCost = () => { if(cart.every(i=>i.gift)) return 0; const c = SHIP[co.ship][2]; if(co.ship === "world") return sub() >= 150 ? 0 : c; return sub() >= FREE ? 0 : c; };
const totals = () => { const s = sub(), d = disc(), sh = shipCost(), cod = co.ship === "world" ? 0 : PAY[co.pay][2]; return {s,d,sh,cod,t:s-d+sh+cod}; };
function openCart(){ co.step = 1; openDr("Καλάθι", cartHTML(), bindCart); }
const lineImg = i => i.gift ? `<div style="width:82px;aspect-ratio:3/4;background:${i.dsg==="k"?"var(--ink)":i.dsg==="w"?"#fff;box-shadow:inset 0 0 0 1px var(--line)":"var(--blush)"};display:grid;place-items:center;font:400 15px/1 var(--disp);letter-spacing:.08em;color:${i.dsg==="k"?"var(--gold)":"var(--ink)"}">${S.mark}</div>` : th(photos(byId(i.id), Math.max(0, byId(i.id).cols.findIndex(c=>c[0]===i.col)))[0]);
const cartHTML = () => {
  if(!cart.length) return `<div class="done"><h3>Το καλάθι σου είναι άδειο</h3><p class="small">Ρίξε μια ματιά στις νέες αφίξεις.</p><a class="btn" style="margin-top:20px" href="shop.html?col=new">Νέες αφίξεις</a></div>`;
  const T = totals();
  if(co.step === 1) return `<div class="prog">${T.s >= FREE ? "Έχεις <b>δωρεάν αποστολή</b> σε όλη την Ελλάδα." : `Πρόσθεσε <b>${eur(Math.round((FREE-T.s)*100)/100)}</b> ακόμα για δωρεάν αποστολή.`}<div class="b"><i style="width:${Math.min(100, T.s/FREE*100)}%"></i></div></div>` + cart.map((i,k)=>{ const p = i.gift ? null : byId(i.id); return `<div class="ci">${lineImg(i)}<div>${i.gift?`Δωροκάρτα ${S.name}<small>Για: ${esc(i.to||"—")}</small>`:`<a href="product.html?id=${p.id}">${p.n}</a><small>${i.col} · ${i.size}</small>`}<div class="q"><button data-dq="${k}" aria-label="Λιγότερα">−</button>${i.q}<button data-iq="${k}" aria-label="Περισσότερα">+</button></div></div><div style="text-align:right">${eur(lineP(i)*i.q)}<br><button class="rm" data-rm="${k}">Αφαίρεση</button></div></div>`; }).join("") +
   `<div style="margin-top:18px"><div class="sumr"><span>Υποσύνολο</span><span>${eur(T.s)}</span></div><div class="sumr"><span>Αποστολή</span><span>${T.s >= FREE ? "Δωρεάν" : "από 2,50 €"}</span></div><div class="sumr t"><span>Σύνολο</span><span>${eur(T.s)}</span></div></div>
   <button class="btn" style="width:100%;margin-top:18px" id="goCo">Ταμείο</button><p class="small" style="text-align:center;margin-top:12px">Αλλαγή μεγέθους ή επιστροφή μέσα σε 14 ημέρες.</p><div class="paylogos" style="justify-content:center">${["Visa","Mastercard","Apple Pay","IRIS","Αντικαταβολή","Box Now"].map(x=>`<span>${x}</span>`).join("")}</div>`;
  const opt = (name, obj, cur) => `<div class="opts">${Object.entries(obj).map(([k,[n,d,c]])=>`<label><input type="radio" name="${name}" value="${k}" ${cur===k?"checked":""}><span>${n}<small>${d}</small></span><em>${name==="ship"?(k==="world"?(sub()>=150?"Δωρεάν":"+"+eur(c)):(c&&sub()<FREE?"+"+eur(c):"Δωρεάν")):(c?"+"+eur(c):"")}</em></label>`).join("")}</div>`;
  return `<button class="small" id="back" style="text-decoration:underline">← Πίσω στο καλάθι</button>
   <p class="stepn">1 · Στοιχεία</p>
   <label class="field"><span>Email</span><input id="ce" type="email" autocomplete="email" value="${esc(store.get("me",{}).e||"")}"></label>
   <div class="two"><label class="field"><span>Ονοματεπώνυμο</span><input id="cn" autocomplete="name" value="${esc(store.get("me",{}).n||"")}"></label><label class="field"><span>Κινητό</span><input id="cm" inputmode="tel" autocomplete="tel" value="${esc(store.get("me",{}).m||"")}"></label></div>
   <p class="stepn">2 · Παράδοση</p>${opt("ship", SHIP, co.ship)}
   ${co.ship==="boxnow"?`<label class="field"><span>Locker Box Now</span><select id="ca">${LOCK.map(l=>`<option>${l}</option>`).join("")}</select></label>`:co.ship==="acs"?`<label class="field"><span>Διεύθυνση, Τ.Κ., πόλη</span><input id="ca" autocomplete="street-address"></label>`:co.ship==="world"?`<div class="two"><label class="field"><span>Χώρα</span><select id="cc">${["Κύπρος"].map(c=>`<option>${c}</option>`).join("")}</select></label><label class="field"><span>Διεύθυνση, πόλη, Τ.Κ.</span><input id="ca" autocomplete="street-address"></label></div><p class="small" style="margin-bottom:6px">Δωρεάν αποστολή στην Κύπρο για αγορές άνω των 150 €.</p>`:`${STORES.length>1?`<label class="field"><span>Από ποιο κατάστημα;</span><select id="ca">${STORES.map(x=>`<option>${x.n}</option>`).join("")}</select></label>`:`<input type="hidden" id="ca" value="Κατάστημα">`}<p class="small" style="margin-bottom:6px">Θα σου στείλουμε SMS μόλις είναι έτοιμη η παραγγελία σου.</p>`}
   <p class="stepn">3 · Πληρωμή</p>${opt("pay", co.ship==="world" ? {card:PAY.card} : PAY, co.ship==="world" ? "card" : co.pay)}
   <div style="display:flex;gap:8px;margin:16px 0 6px"><input id="code" placeholder="Κωδικός έκπτωσης" value="${co.code}" style="flex:1;height:44px;padding:0 12px;box-shadow:inset 0 0 0 1px var(--line2);background:#fff;text-transform:uppercase"><button class="btn btn-o" style="height:44px;padding:0 16px" id="codeBtn" type="button">Εφαρμογή</button></div>
   ${store.get("nl",0)&&!co.code?`<p class="small">Έχεις κωδικό από το newsletter: <button class="lnk" id="useCode">${S.code}</button></p>`:""}
   <div style="margin-top:12px"><div class="sumr"><span>Προϊόντα</span><span>${eur(T.s)}</span></div>${T.d?`<div class="sumr d"><span>Κωδικός ${S.code} (-10%)</span><span>−${eur(T.d)}</span></div>`:""}<div class="sumr"><span>Αποστολή</span><span>${T.sh?eur(T.sh):"Δωρεάν"}</span></div>${T.cod?`<div class="sumr"><span>Αντικαταβολή</span><span>${eur(T.cod)}</span></div>`:""}<div class="sumr t"><span>Σύνολο</span><span>${eur(T.t)}</span></div></div>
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
    if(t.closest("#useCode")){ co.code = S.code; b.innerHTML = cartHTML(); toast("Ο κωδικός εφαρμόστηκε"); }
    if(t.closest("#codeBtn")){ const v = $("#code").value.trim().toUpperCase(); if(v === S.code){ co.code = v; b.innerHTML = cartHTML(); toast("Ο κωδικός εφαρμόστηκε"); } else { $("#cerr").textContent = "Ο κωδικός δεν ισχύει."; } }
    if(t.closest("#place")){ const n = $("#cn").value.trim(), m = $("#cm").value, em = $("#ce").value.trim(), a = $("#ca").value.trim();
      if(!n || m.replace(/\D/g,"").length < 10 || !/^\S+@\S+\.\S+$/.test(em) || !a){ $("#cerr").textContent = "Συμπλήρωσε email, ονοματεπώνυμο, κινητό και διεύθυνση ή locker."; return; }
      store.set("me", {n, m, e:em});
      const T = totals(), no = S.on + "-" + (21872 + Math.floor(Math.random()*40));
      const orders = store.get("orders", []); orders.unshift({no, em, n, t:Math.round(T.t*100)/100, items:cart.reduce((a,i)=>a+i.q,0), pay:co.pay, ship:co.ship, d:Date.now(), first:(cart.find(i=>!i.gift)||{}).id||null}); store.set("orders", orders);
      const pay = co.pay === "iris" ? `<p class="small" style="margin-top:14px">Άνοιξε την εφαρμογή της τράπεζάς σου και πλήρωσε με IRIS στο <b>${S.name}</b> με αιτιολογία <b>${no}</b>.</p>` : "";
      store.set("last", cart.filter(i=>!i.gift).map(i=>i.id)); cart = []; saveCart(); co = {ship:"acs", pay:"card", step:1, code:""};
      b.innerHTML = `<div class="done"><p class="up">Παραγγελία ${no}</p><h3>Ευχαριστούμε, ${esc(n.split(" ")[0])}!</h3><p class="small">Σου στείλαμε email επιβεβαίωσης στο ${esc(em)}. Μόλις φύγει το δέμα θα πάρεις SMS με τον κωδικό παρακολούθησης. Θες να ρωτήσεις κάτι; Γράψε μας στο Instagram.</p>${pay}${S.after||""}<a class="btn btn-o" style="margin-top:22px" href="shop.html">Συνέχεια αγορών</a></div>`; }
  };
  b.onchange = e => { if(e.target.name === "pay" || e.target.name === "ship"){ const keep = {e:$("#ce").value, n:$("#cn").value, m:$("#cm").value}; store.set("me", keep); co[e.target.name] = e.target.value; if(co.ship === "world") co.pay = "card"; b.innerHTML = cartHTML(); } };
};
if(SHOP){ $("#cartBtn").onclick = openCart; $("#mCart").onclick = openCart; }
if(SHOP) $("#favBtn").onclick = () => openDr("Αγαπημένα", favs.length ? `<div class="grid" style="grid-template-columns:1fr 1fr;gap:24px 10px">${favs.filter(byId).map(id=>card(byId(id))).join("")}</div>` : `<div class="done"><h3>Δεν έχεις αγαπημένα ακόμα</h3><p class="small">Πάτα την καρδιά σε ό,τι σου αρέσει και θα το βρίσκεις εδώ, ακόμα κι αν κλείσεις τη σελίδα.</p></div>`, b => $$(".rv", b).forEach(x => x.classList.add("in")));

/* ---------- reels ---------- */
const REELS = S.reels;
const reelHTML = () => REELS.map(([im,t,ids],i)=>`<button class="reel rv" type="button" data-reel="${i}">${pic(im, t)}<span class="v">${ic.play} Reel</span><span class="c">${t}<small>${ids.split(",").length} κομμάτια · Δες τα</small></span></button>`).join("");
document.addEventListener("click", e => { const r = e.target.closest("[data-reel]"); if(!r) return; const [im, t, ids] = REELS[+r.dataset.reel];
  openDr("Από το reel", `<div style="display:grid;grid-template-columns:110px 1fr;gap:14px;align-items:end;margin-bottom:20px"><div style="aspect-ratio:9/16;overflow:hidden">${pic(im)}</div><div><p class="up" style="color:var(--mute)">@${S.ig}</p><p style="font:400 24px/1.15 var(--disp);margin-top:6px">${t}</p></div></div><div class="grid" style="grid-template-columns:1fr 1fr;gap:24px 10px">${ids.split(",").map(id=>card(byId(id))).join("")}</div>`, b => $$(".rv", b).forEach(x => x.classList.add("in"))); });

/* ---------- πρόσφατα ---------- */
const seen = store.get("seen", []).filter(byId);

/* ---------- βιτρίνα με σημεία ---------- */
if($("#win")){ let k = 0; const drawW = () => { const l = LOOKS[k], L = l.it.map(x=>byId(x[0]));
    $("#win").innerHTML = `<div class="wt" role="tablist">${LOOKS.map((x,i)=>`<button type="button" role="tab" aria-selected="${i===k}" class="${i===k?"on":""}" data-w="${i}">${x.t}</button>`).join("")}</div>
     <div class="stage"><img src="img/${l.im}.jpg" alt="${esc(l.t)}">${pins(l)}</div>
     <div class="wl"><p class="small">${l.d}</p>${L.map(p=>`<div class="it" data-row="${p.id}"><a href="product.html?id=${p.id}">${th(photos(p)[0])}</a><a href="product.html?id=${p.id}">${p.n}<small>${eur(p.p)}</small></a><button type="button" class="fav2 ${favs.includes(p.id)?"on":""}" data-fav="${p.id}" aria-label="Αγαπημένο">${ic.heart}</button></div>`).join("")}<button class="btn" type="button" data-look="${k}">Όλα μαζί · ${eur(L.reduce((a,p)=>a+p.p,0))}</button></div>`; };
  drawW(); $("#win").addEventListener("click", e => { const b = e.target.closest("[data-w]"); if(b){ k = +b.dataset.w; drawW(); } }); }
["mouseover","mouseout"].forEach(ev => document.addEventListener(ev, e => { const x = e.target.closest && e.target.closest("[data-pin],[data-row]"); if(!x) return; const id = x.dataset.pin || x.dataset.row, box = x.closest("#win,.look"); if(box) $$(`[data-pin="${id}"],[data-row="${id}"]`, box).forEach(q=>q.classList.toggle("hot", ev==="mouseover")); }));
/* ---------- ωράριο ---------- */
if(S.H){ const n = new Date(new Date().toLocaleString("en-US",{timeZone:"Europe/Athens"})), d = n.getDay(), t = n.getHours()+n.getMinutes()/60, hm = x => String(Math.floor(x)).padStart(2,"0")+":"+(x%1?"30":"00"), op = S.H[d].slice(1).find(r=>t>=r[0]&&t<r[1]);
  $$("[data-open]").forEach(e => e.textContent = op ? `Τώρα ανοιχτά, μέχρι τις ${hm(op[1])}` : "Τώρα κλειστά. Το e-shop όχι.");
  $$("[data-hours]").forEach(e => e.innerHTML = [1,2,3,4,5,6,0].map(k=>`<tr class="${k===d?"now":""}"><td>${S.H[k][0]}</td><td>${S.H[k].slice(1).map(r=>hm(r[0])+" – "+hm(r[1])).join(" · ")||"Κλειστά"}</td></tr>`).join("")); }

/* =============== σελίδες =============== */
if(PAGE === "home"){
  $("#cats").innerHTML = S.cats.map(([k,im])=>`<a class="rv" href="shop.html?c=${k}"><div class="im">${pic(im, CAT[k])}</div><span>${CAT[k]}<small>${P.filter(p=>p.c===k).length}</small></span></a>`).join("");
  $("#occ").innerHTML = S.occ.map(([b,im,sm])=>`<a class="rv" href="shop.html?b=${encodeURIComponent(b)}">${pic(im, b)}<span>${b}<small>${sm} · ${P.filter(p=>p.b===b).length} κομμάτια</small></span></a>`).join("");
  $("#newIn").innerHTML = P.filter(isNew).map(card).join("");
  $("#best").innerHTML = S.best.map(id=>card(byId(id))).join("");
  $("#reels").innerHTML = reelHTML();
  $("#girls").innerHTML = S.girls.map(([im,id])=>`<a href="product.html?id=${id}">${pic(im, byId(id).n)}<span>${byId(id).n}</span></a>`).join("");
  $$("[data-rail]").forEach(b => b.onclick = () => { const r = $("#" + b.dataset.rail); r.scrollBy({left:(b.dataset.dir==="1"?1:-1)*r.clientWidth*.8, behavior:"smooth"}); });
  if(seen.length > 1){ $("#seenS").hidden = false; $("#seen").innerHTML = seen.slice(0,8).map(id=>card(byId(id))).join(""); }
}

if(PAGE === "shop"){
  const qs = new URLSearchParams(location.search);
  const MX = Math.ceil(Math.max(...P.map(p=>p.p))/10)*10;
  let f = {c:qs.get("c")||"all", col:qs.get("col")||null, b:qs.get("b")?[qs.get("b")]:[], clr:[], sz:qs.get("s")?[qs.get("s")]:[], max:MX, sort:"rec", q:qs.get("q")||""};
  const cols = [...new Set(P.flatMap(p=>p.cols.map(c=>c[0])))];
  const SZ = [...new Set(P.flatMap(p=>p.sz))].filter(x=>x!=="Ένα μέγεθος");
  const list = () => { let L = P.filter(p => (f.c==="all"||p.c===f.c) && (!f.col||(f.col==="new"?isNew(p):f.col==="party"?p.pt:p.was)) && (!f.b.length||f.b.includes(p.b)) && (!f.clr.length||p.cols.some(c=>f.clr.includes(c[0]))) && (!f.sz.length||p.sz.some(s=>f.sz.includes(s)&&!(p.out||[]).includes(s))) && p.p <= f.max);
    if(f.q){ const F = find(f.q); L = L.filter(p => F.includes(p)); }
    if(f.sort==="lo") L = [...L].sort((a,b)=>a.p-b.p); if(f.sort==="hi") L = [...L].sort((a,b)=>b.p-a.p); if(f.sort==="new") L = [...L].sort((a,b)=>(isNew(b)?1:0)-(isNew(a)?1:0));
    return L; };
  const nF = () => f.b.length + f.clr.length + f.sz.length + (f.max<MX?1:0);
  const drawHead = () => { const t = f.q ? `«${f.q}»` : f.col ? COLL[f.col] : f.c!=="all" ? CAT[f.c] : f.b.length===1 ? f.b[0] : "Όλα τα κομμάτια";
    document.title = t.replace(/[«»]/g,"") + " · "+S.name;
    $("#title").textContent = t;
    $("#crumb").innerHTML = `<a href="demo.html">Αρχική</a> / <a href="shop.html">Κατάστημα</a>${f.c!=="all"||f.col?" / "+(f.col?COLL[f.col]:CAT[f.c]):""}`;
    $("#intro").textContent = (f.col ? S.intro[f.col] : f.c!=="all" ? S.intro[f.c] : f.b.length===1 ? S.intro[f.b[0]] : f.sz.length===1 && qs.get("s") ? "Ό,τι έχουμε διαθέσιμο στο "+f.sz[0]+"." : "") || S.intro.all;
    $("#chips").innerHTML = `<a href="shop.html" class="${f.c==="all"&&!f.col?"on":""}">Όλα <small>${P.length}</small></a>` + Object.entries(COLL).filter(([k])=>k!=="sale"||P.some(p=>p.was)).map(([k,v])=>`<button type="button" data-col="${k}" class="${f.col===k?"on":""}">${v}</button>`).join("") + Object.entries(CAT).map(([k,v])=>`<button type="button" data-c="${k}" class="${f.c===k?"on":""}">${v} <small>${P.filter(p=>p.c===k).length}</small></button>`).join(""); };
  const drawG = () => { const L = list(); $("#cnt").textContent = L.length + (L.length===1?" προϊόν":" προϊόντα"); $("#fN").textContent = nF() || "";
    $("#grid").innerHTML = L.length ? L.map(card).join("") : `<p class="empty">Δεν βρήκαμε κάτι με αυτά τα φίλτρα.<br><button class="lnk" style="margin-top:10px" id="clr">Καθαρισμός φίλτρων</button></p>`; reveal(); };
  $("#chips").onclick = e => { const c = e.target.closest("[data-c]"), k = e.target.closest("[data-col]"); if(c){ f.c = f.c===c.dataset.c ? "all" : c.dataset.c; f.col = null; } if(k){ f.col = f.col===k.dataset.col ? null : k.dataset.col; f.c = "all"; } if(c||k){ const u = new URL(location); u.search = f.col ? "?col="+f.col : f.c!=="all" ? "?c="+f.c : ""; history.replaceState(null,"",u); drawHead(); drawG(); } };
  const fHTML = () => `<div class="fgrp"><h4>Στυλ</h4><div class="cl">${BRANDS.map(b=>`<button type="button" data-fb="${b}" class="${f.b.includes(b)?"on":""}">${b} <small>${P.filter(p=>p.b===b).length}</small></button>`).join("")}</div></div>
    <div class="fgrp"><h4>Χρώμα</h4><div class="sw">${cols.map(c=>`<button type="button" data-fc="${c}" class="${f.clr.includes(c)?"on":""}" style="${sw(c)}" title="${c}" aria-label="${c}"></button>`).join("")}</div>${f.clr.length?`<p class="small" style="margin-top:8px">${f.clr.join(", ")}</p>`:""}</div>
    <div class="fgrp"><h4>Μέγεθος (διαθέσιμο)</h4><div class="szs">${SZ.map(s=>`<button type="button" data-fs="${s}" class="${f.sz.includes(s)?"on":""}">${s}</button>`).join("")}</div></div>
    <div class="fgrp"><h4>Τιμή έως <span id="mx">${eur(f.max)}</span></h4><div class="range"><input type="range" min="10" max="${MX}" step="5" value="${f.max}" id="fmax"></div></div>
    <div style="display:grid;grid-template-columns:1fr 1.4fr;gap:8px;margin-top:22px"><button class="btn btn-o" type="button" id="fclr">Καθαρισμός</button><button class="btn" type="button" id="fok">Δες ${list().length}</button></div>`;
  const bindF = b => { b.onclick = e => { const x = e.target.closest("[data-fb]"), y = e.target.closest("[data-fc]"), z = e.target.closest("[data-fs]"); const tg = (a,v) => a.includes(v) ? a.filter(q=>q!==v) : [...a, v];
      if(x) f.b = tg(f.b, x.dataset.fb); if(y) f.clr = tg(f.clr, y.dataset.fc); if(z) f.sz = tg(f.sz, z.dataset.fs);
      if(e.target.closest("#fclr")){ f.b = []; f.clr = []; f.sz = []; f.max = MX; }
      if(e.target.closest("#fok")){ closeDr(); return; }
      if(x||y||z||e.target.closest("#fclr")){ b.innerHTML = fHTML(); drawHead(); drawG(); } };
    b.oninput = e => { if(e.target.id === "fmax"){ f.max = +e.target.value; $("#mx").textContent = eur(f.max); $("#fok").textContent = "Δες " + list().length; drawG(); } }; };
  $("#fopen").onclick = () => openDr("Φίλτρα", fHTML(), bindF);
  $("#sort").onchange = e => { f.sort = e.target.value; drawG(); };
  $$("[data-g]").forEach(b => b.onclick = () => { $$("[data-g]").forEach(x=>x.classList.toggle("on", x===b)); $("#grid").style.gridTemplateColumns = b.dataset.g==="2" ? "repeat(2,1fr)" : ""; });
  document.addEventListener("click", e => { if(e.target.closest("#clr")){ f = {c:"all",col:null,b:[],clr:[],sz:[],max:MX,sort:f.sort,q:""}; history.replaceState(null,"","shop.html"); drawHead(); drawG(); } });
  drawHead(); drawG();
}

if(PAGE === "product"){
  const p = byId(new URLSearchParams(location.search).get("id")) || P[0]; const mySz = store.get("size", null); let ci = 0, sz = p.sz.length === 1 ? p.sz[0] : p.sz.includes(mySz) ? mySz : null;
  document.title = p.n + " · "+S.name;
  store.set("seen", [p.id, ...seen.filter(x=>x!==p.id)].slice(0, 12));
  const draw = () => { const G = gallery(p, ci); $("#gal").style.setProperty("--n", G.length);
    $("#gal").innerHTML = G.map((x,i)=>`<div class="g zoom">${pic(x, i?"":`${p.n} σε ${p.cols[ci][0].toLowerCase()}`, i>0)}</div>`).join("");
    $("#crumb").innerHTML = `<a href="demo.html">Αρχική</a> / <a href="shop.html?c=${p.c}">${CAT[p.c]}</a>`;
    $("#pb").innerHTML = `<a href="shop.html?b=${encodeURIComponent(p.b)}">${p.b}</a>`; $("#pn").textContent = p.n; $("#pp").innerHTML = price(p);
    $("#pcol").innerHTML = `<div class="l"><span>Χρώμα: <b style="font-weight:500">${p.cols[ci][0]}</b></span></div><div class="sw">${p.cols.map((c,i)=>`<button type="button" data-ci="${i}" class="${i===ci?"on":""}" style="${sw(c[0])}" aria-label="${c[0]}"></button>`).join("")}</div>${!p.cols[ci][1].length?`<p class="small" style="margin-top:8px">Φωτογραφίες σε ${p.cols[ci][0].toLowerCase()} σύντομα. <a class="lnk" href="${DM}" target="_blank" rel="noopener">Ζήτα μας βίντεο</a></p>`:""}`;
    const out = p.out || [];
    $("#psz").innerHTML = `<div class="l"><span>Μέγεθος${sz?": <b style='font-weight:500'>"+sz+"</b>":""}</span><button type="button" id="sg">Οδηγός μεγεθών</button></div>${sz&&sz===mySz?`<p class="small" style="margin:-4px 0 10px">Το ${sz} το βρήκες με τη μεζούρα.</p>`:""}<div class="szs">${p.sz.map(s=>`<button type="button" data-sz="${s}" class="${s===sz?"on":""} ${out.includes(s)?"out":""}">${s}</button>`).join("")}</div>
      ${sz&&out.includes(sz)?`<div class="prog" style="margin-top:12px">Το ${sz} τελείωσε. <button class="lnk" id="notify">Ειδοποίησέ με</button> μόλις ξαναέρθει.</div>`:sz?`<p class="stock ${p.sz.length<=2||p.id.length%3===0?"lo":""}">${p.sz.length<=2||p.id.length%3===0?"Λίγα κομμάτια σε "+sz:"Διαθέσιμο"}</p>`:""}`;
    $("#padd").textContent = sz && out.includes(sz) ? "Εξαντλήθηκε" : "Προσθήκη στο καλάθι · " + eur(p.p); $("#padd").disabled = !!(sz && out.includes(sz));
    $("#pfav").classList.toggle("on", favs.includes(p.id)); };
  $("#pd").textContent = p.d; $("#pm").textContent = p.mat || "Ρώτησέ μας για τη σύνθεση."; $("#pfit").textContent = p.fit || "";
  document.addEventListener("click", e => { const a = e.target.closest("[data-ci]"), s = e.target.closest("[data-sz]");
    if(a && a.closest("#pcol")){ ci = +a.dataset.ci; draw(); } if(s && s.closest("#psz")){ sz = s.dataset.sz; $("#pe").textContent = ""; draw(); }
    if(e.target.closest("#notify")) openDr("Ειδοποίηση", `<p class="small" style="margin-bottom:16px">Θα σου στείλουμε email μόλις το <b>${esc(p.n)}</b> ξαναέρθει σε ${sz}.</p><label class="field"><span>Email</span><input id="ne" type="email"></label><p class="err" id="nerr"></p><button class="btn" style="width:100%" id="ngo">Ειδοποίησέ με</button>`, b => { $("#ngo").onclick = () => { if(!/^\S+@\S+\.\S+$/.test($("#ne").value)){ $("#nerr").textContent = "Γράψε ένα σωστό email."; return; } const w = store.get("notify", []); w.unshift({id:p.id, sz, e:$("#ne").value, d:Date.now()}); store.set("notify", w); b.innerHTML = `<div class="done"><h3>Έγινε!</h3><p class="small">Θα είσαι η πρώτη που θα το μάθει.</p></div>`; }; });
    if(e.target.closest("#sg")) openDr("Οδηγός μεγεθών", SIZE_HTML); });
  $("#padd").onclick = () => { if(!sz){ $("#pe").textContent = "Διάλεξε μέγεθος."; return; } addToCart(p.id, p.cols[ci][0], sz); toast("Προστέθηκε στο καλάθι"); openCart(); };
  $("#pfav").onclick = () => toggleFav(p.id); const pb = $("[data-book]", $("main")); if(pb) pb.dataset.book = p.id;
  const mates = [...new Set(inLooks(p.id).flatMap(([l])=>l.it.map(x=>x[0])))].filter(x=>x!==p.id), rest = P.filter(x=>x.c!==p.c && !mates.includes(x.id) && x.id!==p.id).sort((a,b)=>(b.b===p.b)-(a.b===p.b));
  $("#pair").innerHTML = [...mates.map(byId), ...rest].slice(0,4).map(card).join("");
  const LK = inLooks(p.id); if(LK.length){ $("#lkS").hidden = false; $("#lk").innerHTML = LK.map(([l])=>`<div class="lkb"><div class="stage">${`<img src="img/${l.im}.jpg" alt="${esc(l.t)}" loading="lazy">`}${pins(l)}</div><div><p class="up" style="color:var(--mute)">Φοριέται στο look</p><h2 class="h2" style="margin:10px 0 12px">${l.t}</h2><p style="color:var(--ink2);max-width:420px">${l.d}</p>${l.it.map(([id])=>`<a class="it ${id===p.id?"me":""}" href="product.html?id=${id}">${th(photos(byId(id))[0])}<span>${byId(id).n}</span><span>${eur(byId(id).p)}</span></a>`).join("")}<a class="btn btn-o" style="margin-top:20px" href="outfits.html">Όλα τα looks</a></div></div>`).join(""); }
  const care = S.care[p.c] || S.care.all, spec = [["Κωδικός", S.on+"-"+(100+Math.max(0,BASE.indexOf(p)))], ["Κατηγορία", CAT[p.c]], ["Χρώματα", p.cols.map(c=>c[0]).join(", ")], ["Μεγέθη", p.sz.length > 6 ? p.sz[0]+" έως "+p.sz[p.sz.length-1] : p.sz.join(", ")], ["Σύνθεση", p.mat], ["Εφαρμογή", p.fit], ["Διαστάσεις", p.dim], ["Φροντίδα", care]].filter(x=>x[1]);
  $("#pspec").innerHTML = spec.map(([a,b])=>`<tr><td>${a}</td><td>${b}</td></tr>`).join("");
  $("#peta").innerHTML = eta(); setInterval(() => $("#peta").innerHTML = eta(), 3e4);
  if(p.x){ $("#pq").hidden = false; $("#pq").textContent = p.x; }
  const st = $("#pst"); if(st) st.innerHTML = STORES.map((x,i)=>{ const q = (p.id.length*3 + i*5) % 4; return `<div><span>${x.n}</span><b class="${q?"":"no"}">${q>1?"Διαθέσιμο":q?"Τελευταίο κομμάτι":"Με παραγγελία, 1 μέρα"}</b></div>`; }).join("");
  document.body.insertAdjacentHTML("beforeend", `<div class="pbar"><div>${th(photos(p)[0])}<span>${p.n}<b>${eur(p.p)}</b></span></div><button class="btn" type="button" id="pbA">Στο καλάθι</button></div>`); document.body.classList.add("haspb");
  $("#pbA").onclick = () => { if(!sz){ $("#psz").scrollIntoView({block:"center",behavior:"smooth"}); $("#pe").textContent = "Διάλεξε μέγεθος."; return; } $("#padd").click(); };
  $("#rel").innerHTML = P.filter(x=>x.c===p.c && x.id!==p.id).slice(0,4).map(card).join("");
  const sn = seen.filter(x=>x!==p.id); if(sn.length){ $("#seenS").hidden = false; $("#seen").innerHTML = sn.slice(0,4).map(id=>card(byId(id))).join(""); }
  draw(); reveal();
}
const SIZE_HTML = S.size ? S.size.replaceAll("{DM}", DM) : `<p class="small" style="margin-bottom:14px">Μετρήσεις σώματος σε εκατοστά. Τα S/M, M/L και One size είναι ελαστικά ή φαρδιά κομμάτια που καλύπτουν περισσότερα νούμερα.</p><table class="tbl"><tr><th></th><th>XS</th><th>S</th><th>M</th><th>L</th><th>XL</th></tr><tr><td>Στήθος</td><td>80-84</td><td>84-88</td><td>88-92</td><td>92-98</td><td>98-104</td></tr><tr><td>Μέση</td><td>60-64</td><td>64-68</td><td>68-72</td><td>72-78</td><td>78-84</td></tr><tr><td>Γοφοί</td><td>86-90</td><td>90-94</td><td>94-98</td><td>98-104</td><td>104-110</td></tr><tr><td>EU</td><td>34</td><td>36</td><td>38</td><td>40</td><td>42</td></tr></table><p class="small" style="margin-top:16px">Ακόμα δεν είσαι σίγουρη; <a class="lnk" href="${DM}" target="_blank" rel="noopener">Στείλε μας μήνυμα</a> με το ύψος σου και το νούμερο που φοράς συνήθως και σου λέμε εμείς.</p>`;

if(PAGE === "outfits"){
  $("#looks").innerHTML = LOOKS.map((l,i)=>{ const L = l.it.map(x=>byId(x[0])), t = L.reduce((a,p)=>a+p.p,0); return `<article class="look rv" id="look${i}"><div class="stage"><img src="img/${l.im}.jpg" alt="${esc(l.t)}" ${i>1?'loading="lazy"':""}>${pins(l)}</div><div class="tx"><h3>${l.t}</h3><p class="small">${l.d}</p><div style="margin-top:14px">${L.map(p=>`<a class="it" data-row="${p.id}" href="product.html?id=${p.id}">${th(photos(p)[0])}<span>${p.n}<br><small style="color:var(--mute)">${CAT[p.c]}</small></span><span>${eur(p.p)}</span></a>`).join("")}</div><div class="tot"><div class="sumr"><span>${L.length} κομμάτια</span><span>${eur(t)}</span></div><button class="btn" style="width:100%;margin-top:10px" data-look="${i}">Όλο το look στο καλάθι</button></div></div></article>`; }).join("");
}
if(LOOKS.length){
  document.addEventListener("click", e => { const b = e.target.closest("[data-look]"); if(!b) return; const L = LOOKS[+b.dataset.look].it.map(x=>byId(x[0]));
    openDr("Διάλεξε μεγέθη", L.map((p,i)=>`<div style="display:grid;grid-template-columns:64px 1fr;gap:14px;margin-bottom:20px"><div style="width:64px;aspect-ratio:3/4;overflow:hidden">${th(photos(p)[0])}</div><div><p>${p.n} · ${eur(p.p)}</p><div class="szs" style="margin-top:8px" data-li="${i}">${p.sz.map(s=>`<button type="button" data-s="${s}" class="${p.sz.length===1?"on":""} ${(p.out||[]).includes(s)?"out":""}" ${(p.out||[]).includes(s)?"disabled":""}>${s}</button>`).join("")}</div></div></div>`).join("") + `<p class="err" id="le"></p><button class="btn" style="width:100%" id="lAdd">Προσθήκη στο καλάθι</button>`,
      bd => { const ch = {}; L.forEach((p,i)=>{ if(p.sz.length===1) ch[i] = p.sz[0]; }); bd.onclick = ev => { const s = ev.target.closest("[data-s]"); if(s){ const i = s.parentElement.dataset.li; ch[i] = s.dataset.s; $$("button", s.parentElement).forEach(x=>x.classList.toggle("on", x===s)); }
        if(ev.target.closest("#lAdd")){ if(Object.keys(ch).length < L.length){ $("#le").textContent = "Διάλεξε μέγεθος για κάθε κομμάτι."; return; } L.forEach((p,i)=>addToCart(p.id, p.cols[0][0], ch[i])); toast("Το look μπήκε στο καλάθι"); openCart(); } }; }); });
}

if(PAGE === "gift"){
  let g = {amt:50, dsg:"p", to:"", from:"", msg:""};
  const draw = () => { $("#gcard").className = "gcard " + g.dsg; $("#gam").textContent = eur(g.amt); $("#gto").textContent = g.to ? "Για " + g.to + (g.from ? " · από " + g.from : "") : "Για κάποια που αγαπάς"; $("#gmsg").textContent = g.msg ? "«" + g.msg + "»" : ""; $("#gadd").textContent = "Προσθήκη στο καλάθι · " + eur(g.amt);
    $$("[data-amt]").forEach(b=>b.classList.toggle("on", +b.dataset.amt===g.amt)); $$("[data-dsg]").forEach(b=>b.classList.toggle("on", b.dataset.dsg===g.dsg)); };
  $("#amts").onclick = e => { const b = e.target.closest("[data-amt]"); if(b){ g.amt = +b.dataset.amt; $("#gcust").value = ""; draw(); } };
  $("#gcust").oninput = e => { const v = Math.round(+e.target.value); if(v >= 10 && v <= 500){ g.amt = v; draw(); } };
  $("#dsg").onclick = e => { const b = e.target.closest("[data-dsg]"); if(b){ g.dsg = b.dataset.dsg; draw(); } };
  ["to","from","msg"].forEach(k => $("#g"+k+"i").oninput = e => { g[k] = e.target.value.slice(0, k==="msg"?90:30); draw(); });
  $("#gadd").onclick = () => { if(!$("#gmail").value.includes("@")){ $("#gerr").textContent = "Γράψε το email της παραλήπτριας."; return; } $("#gerr").textContent = ""; cart.push({gift:true, id:"gift", amt:g.amt, to:g.to||"—", dsg:g.dsg, q:1}); saveCart(); toast("Η δωροκάρτα μπήκε στο καλάθι"); openCart(); };
  draw();
}

if(PAGE === "info"){
  $("#retBtn").onclick = () => openDr("Αλλαγή ή επιστροφή", `<label class="field"><span>Αριθμός παραγγελίας</span><input id="ro" placeholder="${S.on}-…"></label><label class="field"><span>Email παραγγελίας</span><input id="rm" type="email"></label><label class="field"><span>Τι θέλεις να κάνεις;</span><select id="rt"><option>Αλλαγή μεγέθους</option><option>Αλλαγή με άλλο προϊόν</option><option>Επιστροφή χρημάτων</option></select></label><p class="err" id="re"></p><button class="btn" style="width:100%" id="rgo">Συνέχεια</button>`,
    b => { $("#rgo").onclick = () => { if($("#ro").value.trim().length < 4 || !$("#rm").value.includes("@")){ $("#re").textContent = "Συμπλήρωσε αριθμό παραγγελίας και email."; return; }
      b.innerHTML = `<div class="done"><h3>Έτοιμο</h3><p class="small">${$("#rt").value} για την ${esc($("#ro").value.toUpperCase())}. Άφησε το δέμα σε οποιοδήποτε locker Box Now με τον κωδικό:</p><p style="font:400 42px/1 var(--disp);letter-spacing:.12em;margin:22px 0">${Math.floor(100000+Math.random()*899999)}</p><p class="small">Μόλις το παραλάβουμε σου στέλνουμε ${$("#rt").value.startsWith("Επιστροφή")?"τα χρήματα πίσω":"το νέο κομμάτι"}.</p></div>`; }; });
  $("#trGo").onclick = () => { const v = $("#trN").value.trim().toUpperCase(), o = store.get("orders", []).find(x=>x.no===v), dm = v === S.on+"-4205"; if(!o && !dm){ $("#trOut").innerHTML = `<p class="err">Δεν βρήκαμε αυτόν τον αριθμό. Δοκίμασε το <button class="lnk" type="button" id="trEx">${S.on}-4205</button> για παράδειγμα.</p>`; $("#trEx").onclick = () => { $("#trN").value = S.on+"-4205"; $("#trGo").click(); }; return; }
    const at = o ? 1 : 3, ST = ["Πήραμε την παραγγελία","Ετοιμάζεται στο κατάστημα","Παραδόθηκε στην courier","Στον δρόμο για σένα","Παραδόθηκε"]; $("#trOut").innerHTML = `<ol class="trk">${ST.map((x,i)=>`<li class="${i<at?"dn":i===at?"at":""}">${x}</li>`).join("")}</ol>${o?`<p class="small">${o.items} ${o.items===1?"κομμάτι":"κομμάτια"} · ${eur(o.t)}</p>`:""}`; };
  if($("#calcGo")) $("#calcGo").onclick = () => { const b = +$("#cb").value, w = +$("#cw").value, h = +$("#ch").value; if(!b && !w && !h){ $("#calcOut").innerHTML = "Συμπλήρωσε τουλάχιστον μία μέτρηση."; return; }
    const T = [["XS",84,64,90],["S",88,68,94],["M",92,72,98],["L",98,78,104],["XL",104,84,110]]; const pick = (v,k) => v ? (T.find(r=>v<=r[k])||T[4])[0] : null; const r = [pick(b,1),pick(w,2),pick(h,3)].filter(Boolean); const idx = Math.max(...r.map(x=>T.findIndex(t=>t[0]===x)));
    $("#calcOut").innerHTML = `Σου προτείνουμε <b>${T[idx][0]}</b> (EU ${34+idx*2}). ${new Set(r).size>1?"Οι μετρήσεις σου πέφτουν σε διαφορετικά νούμερα, οπότε κράτησε το μεγαλύτερο για παλτά και σακάκια.":""}`; };
}

if(PAGE === "admin"){
  const orders = store.get("orders", []), notify = store.get("notify", []), custom = store.get("custom", []);
  const SH = {boxnow:"Box Now",acs:"ACS",store:"Κατάστημα",world:"Κύπρος"}, PY = {card:"Κάρτα",iris:"IRIS",cod:"Αντικαταβολή"};
  const NM = ["Μαρία Κ.","Ελένη Ν.","Δέσποινα Α.","Γεωργία Π.","Κατερίνα Μ.","Μαρίνα Γ.","Χριστίνα Β.","Άννα Τ.","Ειρήνη Σ.","Βασιλική Ρ.","Νίκη Φ.","Ιωάννα Δ."], SS = ["Νέα","Νέα","Νέα","Έτοιμη για παραλαβή","Σε συσκευασία","Στάλθηκε","Στάλθηκε","Παραδόθηκε","Παραδόθηκε","Παραδόθηκε","Παραδόθηκε","Παραδόθηκε"], SP = ["card","card","iris","card","cod","card"], SQ = ["acs","world","boxnow","store","acs","boxnow"];
  const SAMPLE = NM.map((n,i)=>{ const p = BASE[(i*5+2)%BASE.length]; return [S.on+"-"+(4210-i), n, p.p, SP[i%6], SQ[i%6], p.id, SS[i], [0,0,1,1,2,3,4,6,8,9,12,13][i]]; });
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
  $("#top").innerHTML = S.best.map((id,i)=>{ const p = byId(id); return `<div><div style="width:40px;aspect-ratio:3/4;overflow:hidden">${th(photos(p)[0])}</div><span>${p.n}<br><small class="small">${eur(p.p)}</small></span><b style="font-weight:500">${[23,19,15,12,10][i]||8}</b></div>`; }).join("");
  $("#low").innerHTML = BASE.filter((_,i)=>i%4===1).slice(0,5).map((p,i)=>[p.n, p.sz[Math.min(1,p.sz.length-1)], [0,0,1,2,2][i]+" τεμ."]).map(([a,b,cc])=>`<div><span>${a} · ${b}</span><b style="font-weight:500;color:${cc.startsWith("0")?"#b3261e":"#8a5a14"}">${cc}</b></div>`).join("") + `<p class="small" style="margin-top:10px">${3 + notify.length} πελάτισσες περιμένουν ειδοποίηση για επαναφορά.</p>`;
  const bk = store.get("book", []); $("#bks").innerHTML = [...bk.map(b=>[b.n, byId(b.id)?byId(b.id).n:"", b.s, b.st||"", b.t]), ["Σοφία Λ.", BASE[3].n, BASE[3].sz[0], STORES[0].n, "12:00"], ["Αθηνά Χ.", BASE[7].n, BASE[7].sz[0], STORES[STORES.length-1].n, "13:00"]].slice(0,5).map(b=>`<div><span>${esc(b[0])} · ${esc(b[1])} (${esc(b[2])})${STORES.length>1?`<br><small class="small">${esc(b[3])}</small>`:""}</span><b style="font-weight:500">${esc(b[4])}</b></div>`).join("");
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
    try{ localStorage.setItem(S.k+"-custom", JSON.stringify(list)); }catch(e){ $("#nerr").textContent = "Η φωτογραφία είναι πολύ μεγάλη για το demo, δοκίμασε άλλη."; return; }
    $("#nerr").textContent = ""; $("#nok").innerHTML = `<div class="prog" style="margin-top:14px">Δημοσιεύτηκε! <a class="lnk" href="product.html?id=${id}" target="_blank">Δες το στο e-shop</a> · <a class="lnk" href="shop.html?col=new" target="_blank">στις Νέες αφίξεις</a></div>`; toast("Το προϊόν ανέβηκε στο e-shop"); };
  $("#ncol").innerHTML = Object.keys(HEX).map(c=>`<option>${c}</option>`).join(""); $("#nb").innerHTML = BRANDS.map(b=>`<option>${b}</option>`).join(""); $("#nc").innerHTML = Object.entries(CAT).map(([k,v])=>`<option value="${k}">${v}</option>`).join("");
  $("#nsz").innerHTML = [...new Set(BASE.flatMap(p=>p.sz))].slice(0,14).map(s=>`<label><input type="checkbox" value="${s}" ${["S","M","L"].includes(s)?"checked":""}>${s}</label>`).join("");
  $("#cust").innerHTML = custom.length ? custom.map(p=>`<div class="lowst"><div><span>${esc(p.n)} · ${eur(p.p)}</span><button class="lnk small" data-del="${p.id}">Αφαίρεση</button></div></div>`).join("") : `<p class="small">Δεν έχεις ανεβάσει ακόμα προϊόν από εδώ.</p>`;
  $("#cust").onclick = e => { const d = e.target.closest("[data-del]"); if(!d) return; store.set("custom", store.get("custom", []).filter(x=>x.id!==d.dataset.del)); d.closest(".lowst").remove(); toast("Αφαιρέθηκε"); };
  prev();
}

/* ---------- κράτηση για δοκιμή στο κατάστημα ---------- */
document.addEventListener("click", e => { const bk = e.target.closest("[data-book]"); if(!bk) return; const d0 = new Date(); d0.setDate(d0.getDate()+1); if(d0.getDay() === 0) d0.setDate(d0.getDate()+1); const pre = bk.dataset.book || "";
  openDr("Κράτησέ το για δοκιμή", `<p class="small" style="margin-bottom:16px">Διάλεξε κομμάτι και νούμερο και σου το κρατάμε 48 ώρες στο κατάστημα. Έρχεσαι, το δοκιμάζεις και αποφασίζεις. Χωρίς προκαταβολή.</p>
   <label class="field"><span>Κομμάτι</span><select id="bs">${P.map(p=>`<option value="${p.id}" ${p.id===pre?"selected":""}>${esc(p.n)} · ${eur(p.p)}</option>`).join("")}</select></label>
   <label class="field"><span>Νούμερο</span><select id="bz"></select></label>${STORES.length>1?`<label class="field"><span>Κατάστημα</span><select id="bst">${STORES.map(x=>`<option>${x.n}</option>`).join("")}</select></label>`:""}
   <div class="two"><label class="field"><span>Ημέρα</span><input id="bd" type="date" value="${d0.toISOString().slice(0,10)}"></label><label class="field"><span>Ώρα</span><select id="bt">${S.slots.map((t,i)=>`<option ${i===2?"disabled":""}>${t}${i===2?" · κλεισμένο":""}</option>`).join("")}</select></label></div>
   <div class="two"><label class="field"><span>Όνομα</span><input id="bn" autocomplete="name"></label><label class="field"><span>Κινητό</span><input id="bm" inputmode="tel" autocomplete="tel"></label></div>
   <p class="err" id="be"></p><button class="btn" style="width:100%" id="bgo">Κράτησέ το</button>`,
   b => { const fill = () => { const p = byId($("#bs").value), o = p.out || []; $("#bz").innerHTML = p.sz.map(s=>`<option ${o.includes(s)?"disabled":""}>${s}${o.includes(s)?" · εξαντλήθηκε":""}</option>`).join(""); const ok = p.sz.find(s=>!o.includes(s)); if(ok) $("#bz").value = ok; }; fill(); $("#bs").onchange = fill;
     $("#bgo").onclick = () => { const n = $("#bn").value.trim(); if(!n || $("#bm").value.replace(/\D/g,"").length < 10){ $("#be").textContent = "Γράψε όνομα και κινητό."; return; }
     const p = byId($("#bs").value), L = store.get("book", []); L.unshift({n, id:p.id, s:$("#bz").value, d:$("#bd").value, t:$("#bt").value, st:$("#bst")?$("#bst").value:""}); store.set("book", L); const wh = $("#bst") ? $("#bst").value : S.pickAt;
     b.innerHTML = `<div class="done"><p class="up">Κράτηση για δοκιμή</p><h3>Σε περιμένουμε, ${esc(n.split(" ")[0])}!</h3><div style="width:120px;margin:18px auto;aspect-ratio:3/4;overflow:hidden">${th(photos(p)[0], p.n)}</div><p class="small">${esc(p.n)} σε ${esc($("#bz").value)} · ${esc(new Date($("#bd").value).toLocaleDateString("el-GR",{weekday:"long",day:"numeric",month:"long"}))}, ${esc($("#bt").value)}.<br>${esc(wh)}. Θα πάρεις SMS επιβεβαίωσης.</p></div>`; }; }); });
badge(); reveal();
S.ext && S.ext({$, $$, S, P, byId, eur, esc, store, toast, pic, photos, openDr, openCart, card, cart:() => cart, IG, DM, PAGE});
})();
