/* epiplanaxos · OpenSite demo */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const PAGE = document.body.dataset.page || "home";
const H = document.documentElement;
/* ?clean ακολουθεί σε όλες τις σελίδες του demo */
try{ if(H.classList.contains("clean")) sessionStorage.setItem("mg-clean","1"); }catch(e){}
const CLEAN = (()=>{ try{ return sessionStorage.getItem("mg-clean")==="1"; }catch(e){ return false; } })();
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
  $("#notesToggle").onclick = () => { const on = H.classList.toggle("notes"); try{ localStorage.setItem("mg-notes", on?"on":"off"); }catch(e){} };
  fixLinks(); reveal();
}
function openDr(title, html, bind){ $("#drT").textContent = title; $("#drBody").innerHTML = html; $("#drawer").classList.add("on"); $("#scrim").classList.add("on"); bind && bind($("#drBody")); }
function closeDr(){ $("#drawer").classList.remove("on"); $("#scrim").classList.remove("on"); }
const store = { get(k,d){ try{ return JSON.parse(localStorage.getItem("mg-"+k)) ?? d; }catch(e){ return d; } }, set(k,v){ try{ localStorage.setItem("mg-"+k, JSON.stringify(v)); }catch(e){} } };
const phoneOk = v => v.replace(/\D/g,"").length >= 10;
/* Μαγγιώρος Έπιπλα Νάξος · data + pages */
const P = [
 {id:"chesterfield", n:"CHESTERFIELD Birmingham 4θέσιος", ds:"Καναπέδες", p:0, c:"saloni", im:["11"], sz:"One", tg:"Νέο", d:"Ο κλασικός καπιτονέ καναπές Chesterfield, τετραθέσιος, σε δέρμα Antique Green. Υπάρχει και σε διθέσιο και τριθέσιο, σε Antique Grey και Antique Red."},
 {id:"alex", n:"ALEX γωνιακός καναπές", ds:"Γωνιακοί καναπέδες", p:0, c:"saloni", im:["13"], sz:"One", d:"Γωνιακός καναπές σαλονιού, δεξιά γωνία, σε βελούδο Navy Blue Velure με μεταλλικά πόδια χρώμιο.", sp:[["Ταπετσαρία","Ύφασμα Navy Blue Velure"],["Πόδια","Μέταλλο χρώμιο"],["Συναρμολόγηση","K/D"]]},
 {id:"selena", n:"SELENA καναπές 3θέσιος relax", ds:"Καναπέδες", p:0, c:"saloni", im:["15"], sz:"One", d:"Πλάτες που ανακλίνονται σε θέση relax, για άνεση και εργονομία. Σε ανθρακί ύφασμα· υπάρχει και σε γκρι και σε διθέσιο.", sp:[["Διαστάσεις","225 × 99/115 × 95 εκ."],["Κάθισμα","157 × 60/80 εκ., ύψος 45"],["Ταπετσαρία","Ύφασμα ανθρακί"]]},
 {id:"banco", n:"BANCO γωνία αναστρέψιμη", ds:"Γωνιακοί καναπέδες", p:0, c:"saloni", im:["17"], sz:"One", d:"Μεγάλη αναστρέψιμη γωνία: μπαίνει δεξιά ή αριστερά, όπως βολεύει το σαλόνι σας.", sp:[["Διαστάσεις","300 × 170 × 105 εκ."],["Ανάκλιντρο","105 × 130 εκ."],["Ταπετσαρία","Ύφασμα γκρι"]]},
 {id:"myriam", n:"MYRIAM καρέκλα, Forest Green", ds:"Καρέκλες τραπεζαρίας", p:0, c:"saloni", im:["20"], sz:"One", note:"Συσκευασία 4 τεμαχίων", d:"Καπιτονέ καρέκλα τραπεζαρίας σε βελούδο Forest Green με μαύρα μεταλλικά πόδια.", sp:[["Διαστάσεις","50 × 56 × 83 εκ."],["Ύψος καθίσματος","47 εκ."],["Συσκευασία","4 τεμάχια"]]},
 {id:"naturale", n:"NATURALE καρέκλα, καρυδί", ds:"Καρέκλες τραπεζαρίας", p:0, c:"saloni", im:["22"], sz:"One", tags:["katalyma"], d:"Ξύλινη καρέκλα σε απόχρωση καρυδί με κάθισμα PU εκρού. Αντέχει στη χρήση, ιδανική για κουζίνα, τραπεζαρία ή ταβέρνα.", sp:[["Διαστάσεις","42 × 50 × 91 εκ."],["Σκελετός","Ξύλο, καρυδί"],["Κάθισμα","PU εκρού"]]},
 {id:"aria", n:"ARIA καρέκλα, suede μπεζ", ds:"Καρέκλες τραπεζαρίας", p:0, c:"saloni", im:["24"], sz:"One", d:"Λιτή καρέκλα τραπεζαρίας με μαύρα μεταλλικά πόδια και ταπετσαρία suede σε μπεζ.", sp:[["Διαστάσεις","44 × 55 × 86 εκ."],["Ύψος καθίσματος","46 εκ."]]},
 {id:"mn1321", n:"Καναπές-κρεβάτι MN-1321", ds:"Παιδικό δωμάτιο", p:540, c:"paidiko", im:["19"], sz:"One", tags:["katalyma"], d:"Δέχεται στρώμα 100 × 200 εκ., με κάγκελα σε τρεις πλευρές για ασφαλή ύπνο. Μεγαλώνει μαζί με το παιδί, από τα πρώτα χρόνια ως την εφηβεία. Παίρνει και δεύτερο συρτάρι-κρεβάτι από κάτω (178 €)."},
 {id:"trio9", n:"Κουκέτα TRIO STUDIO 9", ds:"Παιδικές κουκέτες", p:1162, c:"paidiko", im:["26"], sz:"One", tg:"Σύνθεση", d:"Σύνθεση με δύο κρεβάτια και γραφείο, για να αξιοποιήσετε κάθε εκατοστό του παιδικού δωματίου. Για στρώματα 0,90 × 2,00 και 1,00 × 2,00. Τα στρώματα δεν περιλαμβάνονται."},
 {id:"la1401", n:"Κουκέτα Lapel LA-1401", ds:"Παιδικές κουκέτες", p:810, c:"paidiko", im:["29"], sz:"One", tags:["katalyma"], d:"Μεγάλη κουκέτα για αγόρια και κορίτσια: πάνω στρώμα 0,90 × 2,00 και κάτω 0,90 ή 1,20 × 2,00. Συμβατή με ρομποτική σκούπα, με πιστοποιητικά ασφαλείας. Τα στρώματα δεν περιλαμβάνονται."},
 {id:"white10", n:"Κουκέτα WHITE STUDIO 10", ds:"Παιδικές κουκέτες", p:708, c:"paidiko", im:["27"], sz:"One", d:"Υπερυψωμένο πάνω κρεβάτι, ώστε τον κάτω χώρο να τον κάνετε ό,τι θέλετε: γραφείο, παιχνίδι ή ντουλάπα. Για στρώμα 0,90 × 2,00."},
 {id:"mocha9", n:"Κουκέτα MOCHA STUDIO 9", ds:"Παιδικές κουκέτες", p:708, c:"paidiko", im:["28"], sz:"One", d:"Υπερυψωμένο κρεβάτι σε φυσική απόχρωση mocha, με ελεύθερο χώρο από κάτω. Για στρώμα 0,90 × 2,00."},
 {id:"emery", n:"EMERY πολυθρόνα βεράντας", ds:"Βεράντα & κήπος", p:0, c:"exo", im:["30"], sz:"One", tags:["katalyma"], d:"Πολυθρόνα από PP-UV που δεν ξεθωριάζει στον ήλιο, σε sand beige με λευκά πόδια και μπεζ μαξιλάρι.", sp:[["Διαστάσεις","56 × 59 × 80 εκ."],["Υλικό","PP-UV"]]},
 {id:"dolli", n:"DOLLI πολυθρόνα, rope wicker", ds:"Βεράντα & κήπος", p:0, c:"exo", im:["32"], sz:"One", tags:["katalyma"], d:"Στοιβαζόμενη πολυθρόνα με πλάτη από πλεκτό σχοινί. Για βεράντες, καφέ και εστιατόρια.", sp:[["Διαστάσεις","58 × 53 × 77 εκ."],["Σκελετός","PP-UV γκρι"],["Στοιβαζόμενη","Ναι"]]},
 {id:"pool", n:"POOL ξαπλώστρα αλουμινίου", ds:"Ξαπλώστρες", p:0, c:"exo", im:["34"], sz:"One", tags:["katalyma"], d:"Ξαπλώστρα πισίνας από αλουμίνιο σε ανθρακί, με textilene σε μπεζ που στεγνώνει γρήγορα."},
 {id:"verano", n:"VERANO ξαπλώστρα, οξιά", ds:"Ξαπλώστρες", p:0, c:"exo", im:["38"], sz:"One", d:"Ξαπλώστρα από μασίφ οξιά σε καρυδί, με πλάτη τριών θέσεων.", sp:[["Διαστάσεις","74 × 213 × 22 εκ."],["Ξύλο","Μασίφ οξιά"],["Προέλευση","Ευρώπη"]]},
 {id:"acacia", n:"Σαιζ-λονγκ Acacia", ds:"Ξαπλώστρες", p:0, c:"exo", im:["36"], sz:"One", d:"Πτυσσόμενη σαιζ-λονγκ από ξύλο ακακίας με μπράτσα και ύφασμα εκρού που απωθεί το νερό."},
 {id:"omprela", n:"Ομπρέλα αλουμινίου Φ200", ds:"Ομπρέλες", p:0, c:"exo", im:["40"], sz:"One", tags:["katalyma"], d:"Στρογγυλή ομπρέλα διαμέτρου 200 εκ. με σκελετό αλουμινίου, αεραγωγό για τον αέρα και μανιβέλα για εύκολο άνοιγμα.", sp:[["Διάμετρος","200 εκ."],["Ύφασμα","Πολυεστέρας 180 gr/m², μπεζ"],["Ιστός","Αλουμίνιο 38 mm"]]},
 {id:"paris", n:"PARIS καναπές, olive green", ds:"Βεράντα & κήπος", p:0, c:"exo", im:["42"], sz:"One", d:"Lounge καναπές του οίκου Siesta από πολυπροπυλένιο με 20% fiber glass. Για μέσα και έξω, στοιβαζόμενος, πιστοποιημένος από τον ιταλικό οίκο CATAS."},
 {id:"monaco", n:"MONACO διθέσιος με μαξιλάρια", ds:"Βεράντα & κήπος", p:0, c:"exo", im:["43"], sz:"One", d:"Διθέσιος καναπές Siesta σε λευκό, με UV protection ώστε να μην ξεθωριάζει. Χωρίς μεταλλικό σκελετό, για μέσα και έξω."},
 {id:"led3", n:"Καθρέπτης LED-3 oval, αφής", ds:"Καθρέπτες", p:0, c:"deko", im:["44"], sz:"One", tags:["katalyma"], d:"Φωτιζόμενος οβάλ καθρέπτης μπάνιου με διακόπτη αφής και τρεις αποχρώσεις φωτός."},
 {id:"natal", n:"NATAL καθρέπτης, ακακία", ds:"Καθρέπτες", p:0, c:"deko", im:["46"], sz:"One", d:"Μεγάλος καθρέπτης με κορνίζα από φυσικό ξύλο ακακίας.", sp:[["Διαστάσεις","140 × 4 × 80 εκ."],["Υλικό","Ξύλο ακακίας, φυσικό"]]},
 {id:"romantic", n:"Καθρέφτης «Romantic», λευκό αντικέ", ds:"Καθρέπτες", p:40, old:60, c:"deko", im:["48"], sz:"One", tags:["sale"], tg:"−33%", d:"Ξύλινος καθρέφτης τοίχου σε λευκό αντικέ, 60 × 80 εκ. Ετοιμοπαράδοτος στην έκθεση."},
 {id:"kathreptis", n:"Καθρέπτης τοίχου με κορνίζα", ds:"Καθρέπτες", p:30, old:51, c:"deko", im:["49"], sz:"One", tags:["sale"], tg:"−41%", d:"Γυαλί, σίδερο και ξύλινη όψη, 51 × 60 εκ. Ετοιμοπαράδοτος στην έκθεση."},
 {id:"konsola", n:"Κονσόλα μέταλλο & γυαλί", ds:"Μικροέπιπλα", p:110, old:160, c:"deko", im:["50"], sz:"One", tags:["sale"], tg:"−31%", d:"Μεταλλική κονσόλα με φύλλα σε χρυσό και γυάλινο ράφι, 74 × 37 × 77 εκ. Ετοιμοπαράδοτη στην έκθεση."},
 {id:"skampo", n:"Σκαμπό Boho, μαύρο-μπεζ", ds:"Boho", p:30, old:40, c:"deko", im:["52"], sz:"One", tags:["sale"], tg:"−25%", d:"Υφασμάτινο σκαμπό με κρόσσια και ξύλινα πόδια, 30 × 30 × 38 εκ."},
 {id:"dapedou", n:"Φωτιστικό δαπέδου, ξύλο γκρι", ds:"Φωτιστικά", p:100, old:119.8, c:"deko", im:["53"], sz:"One", tags:["sale"], tg:"−17%", d:"Τρίποδο φωτιστικό δαπέδου από ξύλο σε αντικέ γκρι, ύψος 167 εκ., λάμπα E27."},
 {id:"trifoto", n:"Επιτραπέζιο φωτιστικό 3φωτο", ds:"Φωτιστικά", p:30, old:38, c:"deko", im:["54"], sz:"One", tags:["sale"], tg:"−21%", d:"Μεταλλικό, σε μαύρο, 23 × 20 × 55 εκ. Ωραίο με λάμπες filament."},
 {id:"epitrapezio", n:"Πορτατίφ ξύλινο, λευκό-γκρι", ds:"Φωτιστικά", p:25, old:34, c:"deko", im:["55"], sz:"One", tags:["sale"], tg:"−26%", d:"Υφασμάτινο καπέλο και ξύλινη βάση σε γκρι με λευκή λεπτομέρεια, ύψος 45,5 εκ., λάμπα E14."},
 {id:"fanari", n:"Ξύλινο φανάρι με γαλάζιες χάντρες", ds:"Διακόσμηση", p:20, old:26.25, c:"deko", im:["56"], sz:"One", tags:["sale"], tg:"−24%", d:"Φανάρι από έλατο και σίδερο, 19 × 19 × 33 εκ."},
 {id:"keramiko", n:"Κεραμικό φανάρι", ds:"Διακόσμηση", p:20, old:33, c:"deko", im:["57"], sz:"One", tags:["sale"], tg:"−39%", d:"Χρυσό διάτρητο κεραμικό φανάρι, 19,5 × 26,5 εκ."},
 {id:"kiropigio", n:"Κηροπήγιο δαπέδου «Φύλλο»", ds:"Διακόσμηση", p:35, old:45.15, c:"deko", im:["58"], sz:"One", tags:["sale"], tg:"−22%", d:"Μεταλλικό κηροπήγιο δαπέδου σε μαύρο, τριών θέσεων για ρεσώ, ύψος 65 εκ."},
 {id:"piatela", n:"Πιατέλα «φύλλο», χρυσή", ds:"Διακόσμηση", p:20, old:29.4, c:"deko", im:["59"], sz:"One", tags:["sale"], tg:"−32%", d:"Πιατέλα από polyresin, 36 × 32 εκ."},
 {id:"anemos", n:"Ξύλινο διακοσμητικό «Άνεμος»", ds:"Διακόσμηση", p:23, old:29.4, c:"deko", im:["60"], sz:"One", tags:["sale"], tg:"−22%", d:"Επιτραπέζιο γλυπτό από ξύλο, 32 × 10 × 83 εκ."},
 {id:"elefantas", n:"Διακοσμητικός ελέφαντας", ds:"Διακόσμηση", p:30.45, c:"deko", im:["61"], sz:"One"},
 {id:"koukouvagia", n:"Διακοσμητική κουκουβάγια", ds:"Διακόσμηση", p:21, c:"deko", im:["62"], sz:"One"}
];
const TEL="22850 22652", MAIL="sales@epiplanaxos.gr";
const CFG = {
 name:"Μαγγιώρος Έπιπλα Νάξος", code:"MG",
 logo:`<span class="w">ΜΑΓΓΙΩΡΟΣ</span><span class="s">Έπιπλα · Νάξος · από 1998</span>`,
 ann:`Νέα έκθεση στη Χώρα Νάξου, οδός Νικ. Ατταλιώτη · <b id="annOpen"></b>`,
 nav:[["shop.html","Έπιπλα"],["shop.html?c=exo","Εξωτερικού χώρου"],["shop.html?c=sale","Προσφορές"],["katalymata.html","Για καταλύματα"],["ekthesi.html","Η έκθεση"]],
 tag:"Έπιπλα εσωτερικού και εξωτερικού χώρου για σπίτια, ξενοδοχεία, ενοικιαζόμενα και επαγγελματικούς χώρους.", addr:"Νικ. Ατταλιώτη, Χώρα Νάξου 843 00", phones:[TEL],
 social:[["https://www.facebook.com/epiplanaxos","Facebook"]],
 free:150, shipCost:8, shipText:"σε όλη τη Νάξο", pickup:"Έκθεση Χώρας", mbar:"Έπιπλα",
 cats:{all:"Όλα", saloni:"Σαλόνι & τραπεζαρία", paidiko:"Παιδικό δωμάτιο", exo:"Βεράντα & πισίνα", deko:"Διακόσμηση & φως", sale:"Προσφορές"},
 sizes:[], maxPrice:1200, qaLabel:"",
 defDesc:"Από την έκθεσή μας στη Χώρα Νάξου. Περάστε να το δείτε από κοντά ή πάρτε μας τηλέφωνο για χρώματα και διαστάσεις.",
 pfmt:p=>p.p?eur(p.p):`<span class="askp">Τιμή κατόπιν ερώτησης</span>`,
 cartNote:T=>T.c.some(i=>byId(i.id).c!=="deko")?`🛠 Τα έπιπλα τα φέρνει και τα συναρμολογεί το συνεργείο μας.`:"",
 sizeHelp:()=>{},
 onProduct(p){
   $("#sizeHelp").hidden=true;
   const sp=[...(p.sp||[]),["Κωδικός στο e-shop",p.id.toUpperCase()]];
   $("#specs").innerHTML=sp.map(([a,b])=>`<tr><th>${a}</th><td>${b}</td></tr>`).join("");
   $(".ask").innerHTML=`<a href="tel:${TEL.replace(/\s/g,"")}">Τηλέφωνο ${TEL}</a><a href="mailto:${MAIL}?subject=${encodeURIComponent(p.n)}">Email</a><a href="ekthesi.html#rantevou">Δείτε το στην έκθεση</a>`;
   if(!p.p){
     const a=$("#add"); a.textContent="Ζητήστε τιμή & διαθεσιμότητα"; a.disabled=false; a.onclick=()=>ask(p);
     $("#stock span").textContent="Κατόπιν παραγγελίας · απάντηση την ίδια μέρα";
   } else if(p.old){ $("#stock span").textContent="Ετοιμοπαράδοτο στην έκθεση · παράδοση σε 1–3 ημέρες"; }
   else $("#stock span").textContent="Διαθέσιμο · παράδοση και συναρμολόγηση από εμάς";
   fixLinks();
 }
};
/* ---------- ωράριο (από το site τους) ---------- */
const HRS={1:[[930,1430]],2:[[930,1430],[1800,2100]],3:[[930,1430]],4:[[930,1430],[1800,2100]],5:[[930,1430],[1800,2100]],6:[[930,1430]],0:[]};
const DAYS=["Κυριακή","Δευτέρα","Τρίτη","Τετάρτη","Πέμπτη","Παρασκευή","Σάββατο"];
const hm=n=>Math.floor(n/100)+":"+String(n%100).padStart(2,"0");
function openState(d=new Date()){
  const now=d.getHours()*100+d.getMinutes(), w=HRS[d.getDay()];
  const cur=w.find(([a,b])=>now>=a&&now<b); if(cur) return {open:true, t:`Ανοιχτά τώρα έως ${hm(cur[1])}`};
  const later=w.find(([a])=>now<a); if(later) return {open:false, t:`Κλειστά · ανοίγουμε στις ${hm(later[0])}`};
  for(let i=1;i<8;i++){ const x=(d.getDay()+i)%7; if(HRS[x].length) return {open:false, t:`Κλειστά · ανοίγουμε ${i===1?"αύριο":DAYS[x]} ${hm(HRS[x][0][0])}`}; }
}
function paintOpen(){ const s=openState(); $$("[data-open]").forEach(e=>{ e.textContent=s.t; e.classList.toggle("on",s.open); }); const a=$("#annOpen"); if(a) a.textContent=s.t; }
function hoursTable(el){ const t=new Date().getDay(); el.innerHTML=[1,2,3,4,5,6,0].map(d=>`<tr class="${d===t?"today":""}"><th>${DAYS[d]}</th><td>${HRS[d].length?HRS[d].map(([a,b])=>hm(a)+" – "+hm(b)).join(" & "):"Κλειστά"}</td></tr>`).join(""); }
/* ---------- παράδοση ---------- */
const ZONES=[
 ["Χώρα, Γλινάδο, Γαλανάδο","Δωρεάν παράδοση & συναρμολόγηση","Την ίδια ή την επόμενη μέρα"],
 ["Αγ. Γεώργιος, Αγ. Προκόπιος, Αγ. Άννα, Πλάκα","Δωρεάν παράδοση & συναρμολόγηση","1–2 ημέρες"],
 ["Σαγκρί, Χαλκί, Φιλότι, Απείρανθος","Παράδοση με μικρή χρέωση","1–3 ημέρες"],
 ["Κόρωνος, Κωμιακή, Απόλλωνας, Μουτσούνα","Παράδοση με μικρή χρέωση","2–4 ημέρες"],
 ["Κουφονήσια, Ηρακλειά, Σχοινούσα, Δονούσα","Με το πλοίο · συναρμολόγηση κατόπιν συνεννόησης","3–7 ημέρες"],
 ["Πάρος, Αμοργός, Σαντορίνη","Με μεταφορική εταιρεία","Κατόπιν συνεννόησης"]
];
function zones(){ const el=$("#zones"); if(!el) return; const s=$("#zsel"); s.innerHTML=ZONES.map((z,i)=>`<option value="${i}">${z[0]}</option>`).join("");
  const r=()=>{ const z=ZONES[+s.value]; $("#zres").innerHTML=`<div><small>Παράδοση</small><b>${z[1]}</b></div><div><small>Πότε</small><b>${z[2]}</b></div>`; }; s.onchange=r; r(); }
/* ---------- αίτημα τιμής ---------- */
const reqCode=()=>"MG-"+Math.floor(1000+Math.random()*8999);
function ask(p){
  openDr("Τιμή & διαθεσιμότητα",`<div class="ci"><img src="${img(p.im[0])}" alt=""><div><h5>${p.n}</h5><small>${p.ds}</small></div></div>
   <p style="font-size:14px;color:var(--mute);margin:6px 0 16px">Σας απαντάμε με τιμή, χρώματα και χρόνο παράδοσης στη Νάξο, συνήθως μέσα στην ίδια μέρα.</p>
   <label class="field"><span>Ονοματεπώνυμο</span><input id="an" autocomplete="name"></label>
   <label class="field"><span>Κινητό</span><input id="ap" inputmode="tel" autocomplete="tel"></label>
   <div style="display:grid;grid-template-columns:1fr 110px;gap:10px"><label class="field"><span>Περιοχή παράδοσης</span><select id="az">${ZONES.map(z=>`<option>${z[0]}</option>`).join("")}</select></label><label class="field"><span>Τεμάχια</span><input id="aq" type="number" min="1" value="1"></label></div>
   <label class="field"><span>Θέλετε να μας πείτε κάτι; (χρώμα, διαστάσεις, για κατάλυμα…)</span><textarea id="am"></textarea></label>
   <p class="err" id="aerr"></p><button class="btn btn-c" style="width:100%" id="ago">Στείλτε το αίτημα</button>`, b=>{
    $("#ago",b).onclick=()=>{ if($("#an",b).value.trim().length<3) return $("#aerr",b).textContent="Γράψτε το ονοματεπώνυμό σας."; if(!phoneOk($("#ap",b).value)) return $("#aerr",b).textContent="Γράψτε ένα τηλέφωνο για να σας καλέσουμε.";
      const c=reqCode(); b.innerHTML=`<div style="text-align:center;padding:30px 0"><p class="ey">Αίτημα ${c}</p><h3 class="dh">Το λάβαμε, <em>ευχαριστούμε</em></h3><p style="color:var(--mute)">Θα σας καλέσουμε στο ${$("#ap",b).value} με τιμή και διαθεσιμότητα για «${p.n}».</p><a class="btn" style="margin-top:22px" href="shop.html">Συνέχεια στα έπιπλα</a></div>`; fixLinks(); };
  });
}
/* ---------- αρχική ---------- */
function home(){
  paintOpen(); zones();
  $("#saleGrid").innerHTML=P.filter(p=>(p.tags||[]).includes("sale")).slice(0,8).map(card).join("");
  $("#kidsGrid").innerHTML=P.filter(p=>p.c==="paidiko"&&p.id!=="mn1321").map(card).join("");
  $("#exoGrid").innerHTML=["emery","dolli","pool","omprela"].map(byId).map(card).join("");
  bindCards();
  const d=Math.ceil((new Date(new Date().getFullYear()+(new Date().getMonth()>4?1:0),4,1)-new Date())/864e5); $("#season").textContent=d;
}
/* ---------- η έκθεση ---------- */
function ekthesi(){
  paintOpen(); zones(); hoursTable($("#hrs"));
  const days=[]; for(let i=0;days.length<6;i++){ const d=new Date(Date.now()+864e5*i); if(HRS[d.getDay()].length) days.push(d); }
  let S={d:null,t:null};
  $("#rdays").innerHTML=days.map((d,i)=>`<button data-i="${i}"><small>${i===0&&d.toDateString()===new Date().toDateString()?"Σήμερα":DAYS[d.getDay()].slice(0,3)}</small><b>${d.getDate()}/${d.getMonth()+1}</b></button>`).join("");
  const slots=d=>{ const L=[]; HRS[d.getDay()].forEach(([a,b])=>{ for(let t=a;t<b-50;t+=(t%100===30?70:30)) L.push(t); }); const now=new Date(); return L.filter(t=>d.toDateString()!==now.toDateString()||t>now.getHours()*100+now.getMinutes()+60); };
  const drawSlots=()=>{ const L=slots(S.d); $("#rslots").innerHTML=L.length?L.map(t=>`<button data-t="${t}" class="${S.t===t?"on":""}">${hm(t)}</button>`).join(""):`<p style="color:var(--mute);font-size:14px">Δεν υπάρχει άλλη ώρα σήμερα. Διαλέξτε άλλη μέρα.</p>`;
    $$("#rslots button").forEach(b=>b.onclick=()=>{ S.t=+b.dataset.t; drawSlots(); }); };
  $$("#rdays button").forEach(b=>b.onclick=()=>{ S.d=days[+b.dataset.i]; S.t=null; $$("#rdays button").forEach(x=>x.classList.toggle("on",x===b)); drawSlots(); });
  $("#rdays button").click();
  $("#rgo").onclick=()=>{ const e=$("#rerr"); if(!S.t) return e.textContent="Διαλέξτε ώρα."; if($("#rn").value.trim().length<3) return e.textContent="Γράψτε το όνομά σας."; if(!phoneOk($("#rp").value)) return e.textContent="Γράψτε ένα τηλέφωνο."; e.textContent="";
    $("#rbox").innerHTML=`<div class="rok"><p class="ey">Ραντεβού κλείστηκε</p><h3 class="dh">${DAYS[S.d.getDay()]} ${S.d.getDate()}/${S.d.getMonth()+1}, <em>${hm(S.t)}</em></h3><p style="color:var(--mute)">Σας περιμένουμε στην έκθεση. Θα λάβετε SMS υπενθύμιση το πρωί της ίδιας μέρας.</p><a class="btn btn-o" style="margin-top:18px" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Μαγγιώρος Έπιπλα Νάξος")}" target="_blank" rel="noopener">Οδηγίες στον χάρτη</a></div>`; };
}
/* ---------- για καταλύματα ---------- */
const ROOMS={
 diklino:{n:"Δίκλινο", s:"2 άτομα", it:{dipla:1,strom2:1,komo:2,ntoul:1,kathr:1,kar:2,trap:1,polyth:2,trapex:1}},
 triklino:{n:"Τρίκλινο", s:"3 άτομα", it:{dipla:1,mona:1,strom2:1,strom1:1,komo:2,ntoul:1,kathr:1,kar:3,trap:1,polyth:3,trapex:1}},
 studio:{n:"Studio με κουζίνα", s:"2–3 άτομα", it:{dipla:1,kanapek:1,strom2:1,komo:2,ntoul:1,kathr:1,kar:2,trapk:1,polyth:2,trapex:1}},
 family:{n:"Οικογενειακό", s:"4 άτομα", it:{dipla:1,kouk:1,strom2:1,strom1:2,komo:2,ntoul:1,kathr:1,kar:4,trapk:1,polyth:4,trapex:1}}
};
const ITEMS={dipla:["Διπλά κρεβάτια",""],mona:["Μονά κρεβάτια",""],kouk:["Κουκέτες","la1401"],kanapek:["Καναπέδες-κρεβάτια","mn1321"],strom2:["Στρώματα διπλά",""],strom1:["Στρώματα μονά",""],komo:["Κομοδίνα",""],ntoul:["Ντουλάπες",""],kathr:["Καθρέπτες μπάνιου LED","led3"],kar:["Καρέκλες","naturale"],trap:["Τραπεζάκια δωματίου",""],trapk:["Τραπέζια κουζίνας",""],polyth:["Πολυθρόνες βεράντας","emery"],trapex:["Τραπέζια βεράντας",""],xapl:["Ξαπλώστρες πισίνας","pool"],ompr:["Ομπρέλες","omprela"]};
const STYLES=[["kyklad","Κυκλαδίτικο λευκό","07"],["fysiko","Φυσικό ξύλο","10"],["boho","Boho","05"],["modern","Μοντέρνο γκρι","03"]];
function katalymata(){
  const C=store.get("kt",{diklino:4,triklino:2,studio:2,family:1,pool:0,veranda:true,style:"kyklad"});
  $("#rooms").innerHTML=Object.entries(ROOMS).map(([k,r])=>`<div class="rm"><div><b>${r.n}</b><small>${r.s}</small></div><span class="qty"><button data-r="${k}|-1" aria-label="Λιγότερα">−</button><span id="n_${k}">0</span><button data-r="${k}|1" aria-label="Περισσότερα">+</button></span></div>`).join("");
  $("#styles").innerHTML=STYLES.map(([k,t,i])=>`<button data-s="${k}"><img src="${img(i)}" alt="" loading="lazy"><span>${t}</span></button>`).join("");
  $$("[data-r]").forEach(b=>b.onclick=()=>{ const [k,v]=b.dataset.r.split("|"); C[k]=Math.max(0,Math.min(40,(C[k]||0)+ +v)); r(); });
  $$("[data-s]").forEach(b=>b.onclick=()=>{ C.style=b.dataset.s; r(); });
  $("#pool").oninput=e=>{ C.pool=+e.target.value; r(); };
  $("#ver").onchange=e=>{ C.veranda=e.target.checked; r(); };
  function list(){ const L={}; Object.keys(ROOMS).forEach(k=>Object.entries(ROOMS[k].it).forEach(([i,q])=>{ if(!C.veranda&&(i==="polyth"||i==="trapex")) return; L[i]=(L[i]||0)+q*(C[k]||0); })); if(C.pool){ L.xapl=C.pool; L.ompr=Math.ceil(C.pool/2); } return L; }
  function r(){
    store.set("kt",C);
    Object.keys(ROOMS).forEach(k=>$("#n_"+k).textContent=C[k]||0);
    $$("[data-s]").forEach(b=>b.classList.toggle("on",b.dataset.s===C.style));
    $("#poolv").textContent=C.pool?C.pool+" ξαπλώστρες":"Χωρίς πισίνα"; $("#pool").value=C.pool; $("#ver").checked=C.veranda;
    const L=list(), rooms=Object.keys(ROOMS).reduce((s,k)=>s+(C[k]||0),0), beds=Object.keys(ROOMS).reduce((s,k)=>s+(C[k]||0)*(+ROOMS[k].s.match(/\d/g).pop()),0), pcs=Object.values(L).reduce((a,b)=>a+b,0);
    $("#ksum").innerHTML=`<div><b>${rooms}</b><small>δωμάτια</small></div><div><b>${beds}</b><small>κλίνες</small></div><div><b>${pcs}</b><small>κομμάτια</small></div>`;
    $("#klist").innerHTML=Object.entries(L).filter(([,q])=>q).map(([i,q])=>{ const [n,pid]=ITEMS[i]; const p=pid&&byId(pid); return `<li><b>${q}×</b><span>${n}${p?` <a class="ul" href="product.html?id=${pid}">π.χ. ${p.n}</a>`:""}</span></li>`; }).join("")||`<li><span style="color:var(--mute)">Προσθέστε δωμάτια για να φτιαχτεί η λίστα.</span></li>`;
    fixLinks();
  }
  r();
  $("#ktGrid").innerHTML=P.filter(p=>(p.tags||[]).includes("katalyma")).slice(0,8).map(card).join(""); bindCards($("#ktGrid"));
  const d=Math.ceil((new Date(new Date().getFullYear()+(new Date().getMonth()>4?1:0),4,1)-new Date())/864e5); $("#season").textContent=d;
  $("#kgo").onclick=()=>openDr("Ζητήστε προσφορά για το κατάλυμα",`<p style="font-size:14px;color:var(--mute);margin-bottom:14px">Στέλνουμε τη λίστα σας στο τμήμα επαγγελματικών έργων. Σας καλούμε για να τη δούμε μαζί και, αν θέλετε, ερχόμαστε στον χώρο για μέτρα.</p>
    <label class="field"><span>Όνομα καταλύματος</span><input id="kn"></label><label class="field"><span>Υπεύθυνος</span><input id="kp" autocomplete="name"></label>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px"><label class="field"><span>Κινητό</span><input id="kt" inputmode="tel"></label><label class="field"><span>ΑΦΜ (προαιρετικό)</span><input id="ka" inputmode="numeric" maxlength="9"></label></div>
    <label class="field"><span>Περιοχή</span><select>${ZONES.map(z=>`<option>${z[0]}</option>`).join("")}</select></label>
    <label class="field"><span>Πότε το θέλετε έτοιμο;</span><select><option>Πριν από το Πάσχα</option><option>Έως 1 Μαΐου</option><option>Έως 1 Ιουνίου</option><option>Δεν βιάζομαι</option></select></label>
    <label class="field"><span>Κάτοψη ή φωτογραφίες του χώρου</span><input type="file" multiple accept="image/*,.pdf"></label>
    <p class="err" id="kerr"></p><button class="btn btn-c" style="width:100%" id="ksend">Στείλτε τη λίστα</button>`, b=>{
     $("#ksend",b).onclick=()=>{ if($("#kn",b).value.trim().length<2) return $("#kerr",b).textContent="Γράψτε το όνομα του καταλύματος."; if(!phoneOk($("#kt",b).value)) return $("#kerr",b).textContent="Γράψτε ένα κινητό."; const a=$("#ka",b).value.trim(); if(a&&!/^\d{9}$/.test(a)) return $("#kerr",b).textContent="Ο ΑΦΜ έχει 9 ψηφία.";
       b.innerHTML=`<div style="text-align:center;padding:30px 0"><p class="ey">Αίτημα ${reqCode()}</p><h3 class="dh">Η λίστα <em>στάλθηκε</em></h3><p style="color:var(--mute)">${$("#kn",b).value}: ${Object.values(list()).reduce((x,y)=>x+y,0)} κομμάτια. Θα σας καλέσουμε μέσα στην ημέρα για να κλείσουμε ραντεβού.</p></div>`; }; });
}
const PAGES={home, ekthesi, katalymata};
setTimeout(paintOpen);
/* ---- shop core (shared by eshop demos) ---- */
const img = n => `img/${n}.jpg`;
const byId = id => P.find(x=>x.id===id);
function hsh(s){ let h=2166136261; for(const c of s){ h^=c.charCodeAt(0); h=Math.imul(h,16777619); } return (h>>>0)/4294967295; }
const out = (p,s) => p.sz!=="One" && hsh(p.id+s)<.15;
const heart = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>`;
const priceOf = p => (CFG.priceFor ? CFG.priceFor(p) : p.p);
const pfmt = p => (CFG.pfmt ? CFG.pfmt(p) : eur(priceOf(p)));
function header(){
  const cur=(location.pathname.split("/").pop()||"demo.html")+location.search;
  document.body.insertAdjacentHTML("afterbegin",`<div class="ann">${CFG.ann}</div>
  <header class="hdr"><div class="wrap"><nav class="nav">${CFG.nav.map(([u,t])=>`<a href="${u}" class="${cur===u?"on":""}">${t}</a>`).join("")}</nav><button class="burger" id="burger" aria-label="Μενού">☰</button>
  <a class="logo" href="demo.html">${CFG.logo}</a>
  <div class="icons">${CFG.iconsPre||""}<a href="shop.html" aria-label="Αναζήτηση"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg></a><button id="wlBtn" aria-label="Αγαπημένα">${heart}</button><button id="cartBtn" aria-label="Καλάθι"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M5 8h14l-1 12H6z"/><path d="M9 8a3 3 0 0 1 6 0"/></svg></button></div></div></header>
  <div class="mmenu" id="mmenu"><button class="x" id="mx" aria-label="Κλείσιμο">×</button><div class="wrap">${CFG.nav.map(([u,t])=>`<a class="l" href="${u}">${t}</a>`).join("")}${CFG.admin?`<a class="l" href="admin.html">Διαχείριση (demo)</a>`:""}</div></div>`);
  badges();
}
function footer(){
  document.body.insertAdjacentHTML("beforeend",`<footer class="foot"><div class="wrap"><div class="g"><div><a class="logo" href="demo.html">${CFG.logo}</a><p class="q">${CFG.tag}</p></div>
  <div><h4>Κατάστημα</h4><p>${CFG.addr}</p>${CFG.phones.map(t=>`<a href="tel:${t.replace(/\s/g,"")}">${t}</a>`).join("")}</div>
  <div><h4>Αγορές</h4>${CFG.nav.map(([u,t])=>`<a href="${u}">${t}</a>`).join("")}${CFG.admin?`<a href="admin.html">Διαχείριση</a>`:""}</div>
  <div><h4>Βοήθεια</h4><a href="track.html">Πού είναι η παραγγελία μου;</a><a href="#">Αποστολές & επιστροφές</a>${CFG.social.map(([u,t])=>`<a href="${u}" target="_blank" rel="noopener">${t}</a>`).join("")}</div></div>
  <div class="bt"><span>© ${new Date().getFullYear()} ${CFG.name}</span><span>Demo από την OpenSite · opensite.gr</span></div></div></footer>
  <div class="mbar"><a href="tel:${CFG.phones[0].replace(/\s/g,"")}">Κλήση</a><a class="c" href="shop.html">${CFG.mbar||"Αγορές"}</a></div>`);
}
function badges(){ const c=store.get("cart",[]).reduce((s,i)=>s+i.q,0), w=store.get("wl",[]).length; [["#cartBtn",c],["#wlBtn",w]].forEach(([s,n])=>{ const b=$(s); if(!b) return; b.querySelector("b")?.remove(); if(n) b.insertAdjacentHTML("beforeend",`<b>${n}</b>`); }); }
function card(p){ const wl=store.get("wl",[]).includes(p.id); return `<article class="pc rv"><div class="imw"><a class="im" href="product.html?id=${p.id}"><img class="a" src="${img(p.im[0])}" alt="${p.n}" loading="lazy" style="object-position:${p.pos||"center"}">${p.im[1]?`<img class="b" src="${img(p.im[1])}" alt="" loading="lazy">`:""}</a>${p.tg?`<span class="tg ${p.old?"c":""}">${p.tg}</span>`:""}<button class="wl ${wl?"on":""}" data-wl="${p.id}" aria-label="Αγαπημένα">${heart}</button>${p.sz!=="One"?`<div class="qa"><span>${CFG.qaLabel||"Γρήγορη προσθήκη"}</span>${p.sz.split(" ").map(s=>`<button data-qa="${p.id}|${s}" ${out(p,s)?"disabled":""}>${s}</button>`).join("")}</div>`:""}</div><span class="ds">${p.ds}</span><h3><a href="product.html?id=${p.id}">${p.n}</a></h3><span class="pr">${pfmt(p)}${p.old?`<s>${eur(p.old)}</s>`:""}</span>${p.note?`<span class="pn">${p.note}</span>`:""}</article>`; }
function bindCards(root=document){
  $$("[data-wl]",root).forEach(b=>b.onclick=e=>{ e.preventDefault(); let w=store.get("wl",[]); const id=b.dataset.wl; w=w.includes(id)?w.filter(x=>x!==id):[...w,id]; store.set("wl",w); b.classList.toggle("on"); badges(); toast(w.includes(id)?"Στα αγαπημένα σου":"Αφαιρέθηκε"); });
  $$("[data-qa]",root).forEach(b=>b.onclick=()=>{ const [id,s]=b.dataset.qa.split("|"); add(id,s); });
}
function add(id,s,q=1){ const c=store.get("cart",[]); const it=c.find(i=>i.id===id&&i.s===s); if(it) it.q+=q; else c.push({id,s,q}); store.set("cart",c); badges(); cart(); }
let CK={ship:"courier", pay:"card", wrap:false};
function totals(){ const c=store.get("cart",[]); const sub=c.reduce((s,i)=>s+priceOf(byId(i.id))*i.q,0); const sh=CK.ship==="store"?0:sub>=CFG.free?0:CFG.shipCost; const cod=CK.pay==="cod"?2:0; const wr=CK.wrap?3:0; return {c,sub,sh,cod,wr,tot:sub+sh+cod+wr}; }
function cart(){
  const T=totals();
  if(!T.c.length) return openDr("Το καλάθι σου",`<p style="opacity:.7">Είναι άδειο ακόμα.</p><a class="btn" style="margin-top:20px" href="shop.html">Δες τα προϊόντα</a>`);
  const left=Math.max(0,CFG.free-T.sub);
  openDr("Το καλάθι σου",`<div class="steps"><span class="on">Καλάθι</span><span>Στοιχεία</span><span>Πληρωμή</span></div>
   ${CFG.cartNote?`<p class="cnote">${CFG.cartNote(T)}</p>`:""}
   <div class="free">${left?`Σου λείπουν <b>${eur(left)}</b> για δωρεάν αποστολή`:"✓ Έχεις δωρεάν αποστολή"}<div class="b"><i style="width:${Math.min(100,T.sub/CFG.free*100)}%"></i></div></div>
   ${T.c.map((i,ix)=>{ const p=byId(i.id); return `<div class="ci"><img src="${img(p.im[0])}" alt=""><div><h5>${p.n}</h5><small>${p.ds}${i.s!=="One"?" · "+i.s:""}</small><span class="qty"><button data-d="${ix}|-1" aria-label="Λιγότερα">−</button><span>${i.q}</span><button data-d="${ix}|1" aria-label="Περισσότερα">+</button></span><button class="rm" data-d="${ix}|x">Αφαίρεση</button></div><b>${eur(priceOf(p)*i.q)}</b></div>`; }).join("")}
   <label class="ck"><input type="checkbox" id="wrap" ${CK.wrap?"checked":""}> <span>Συσκευασία δώρου με κάρτα · 3 €</span></label>
   <div class="tots"><div class="r t"><span>Υποσύνολο</span><span>${eur(T.sub)}</span></div></div>
   <button class="btn btn-c" style="width:100%;margin-top:14px" id="next">Ολοκλήρωση παραγγελίας</button>`, b=>{
    $$("[data-d]",b).forEach(x=>x.onclick=()=>{ const [ix,v]=x.dataset.d.split("|"); const c=store.get("cart",[]); if(v==="x") c.splice(+ix,1); else c[+ix].q=Math.max(1,c[+ix].q+ +v); store.set("cart",c); badges(); cart(); });
    $("#wrap",b).onchange=e=>CK.wrap=e.target.checked;
    $("#next",b).onclick=details;
  });
}
function details(){
  $("#drT").textContent="Στοιχεία αποστολής";
  $("#drBody").innerHTML=`<div class="steps"><span>Καλάθι</span><span class="on">Στοιχεία</span><span>Πληρωμή</span></div>
   <label class="field"><span>Ονοματεπώνυμο</span><input id="fn" autocomplete="name"></label><label class="field"><span>Email</span><input id="fe" type="email" autocomplete="email"></label><label class="field"><span>Κινητό</span><input id="fp" inputmode="tel" autocomplete="tel"></label>
   <p class="lbl">Παράδοση</p>
   <div class="paym"><button data-sh="courier" class="${CK.ship==="courier"?"on":""}">Courier<small>${CFG.shipText}</small></button><button data-sh="store" class="${CK.ship==="store"?"on":""}">Από το κατάστημα<small>${CFG.pickup} · δωρεάν</small></button></div>
   <div id="addr" ${CK.ship==="store"?"hidden":""}><label class="field"><span>Διεύθυνση</span><input id="fa" autocomplete="street-address"></label><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px"><label class="field"><span>Πόλη</span><input id="fc"></label><label class="field"><span>Τ.Κ.</span><input id="fz" inputmode="numeric"></label></div></div>
   <p class="err" id="ferr"></p><button class="btn btn-c" style="width:100%" id="next">Συνέχεια στην πληρωμή</button><button class="ul" style="display:block;margin:14px auto 0;font-size:13px" id="back">Πίσω στο καλάθι</button>`;
  const b=$("#drBody");
  $$("[data-sh]",b).forEach(x=>x.onclick=()=>{ CK.ship=x.dataset.sh; $$("[data-sh]",b).forEach(y=>y.classList.toggle("on",y===x)); $("#addr").hidden=CK.ship==="store"; });
  $("#back").onclick=cart;
  $("#next").onclick=()=>{ const e=$("#ferr"); if($("#fn").value.trim().length<3) return e.textContent="Συμπλήρωσε το ονοματεπώνυμο."; if(!/^\S+@\S+\.\S+$/.test($("#fe").value)) return e.textContent="Το email δεν φαίνεται σωστό."; if(!phoneOk($("#fp").value)) return e.textContent="Γράψε ένα κινητό για τον courier."; if(CK.ship==="courier"&&$("#fa").value.trim().length<4) return e.textContent="Συμπλήρωσε τη διεύθυνση."; CK.name=$("#fn").value.trim(); pay(); };
}
function pay(){
  $("#drT").textContent="Πληρωμή";
  const r=()=>{ const T=totals(); $("#drBody").innerHTML=`<div class="steps"><span>Καλάθι</span><span>Στοιχεία</span><span class="on">Πληρωμή</span></div>
   <div class="paym">${[["card","Κάρτα","Visa · Mastercard"],["apple","Apple / Google Pay","με ένα άγγιγμα"],["iris","IRIS","από την τράπεζά σου"],["cod","Αντικαταβολή","+2 €"],["store","Στο κατάστημα","όταν το παραλάβεις"]].filter(x=>x[0]!=="store"||CK.ship==="store").map(([k,t,s])=>`<button data-pm="${k}" class="${CK.pay===k?"on":""}">${t}<small>${s}</small></button>`).join("")}</div>
   <div class="tots"><div class="r"><span>Προϊόντα</span><span>${eur(T.sub)}</span></div><div class="r"><span>Αποστολή</span><span>${T.sh?eur(T.sh):"Δωρεάν"}</span></div>${T.wr?`<div class="r"><span>Συσκευασία δώρου</span><span>${eur(3)}</span></div>`:""}${T.cod?`<div class="r"><span>Αντικαταβολή</span><span>${eur(2)}</span></div>`:""}<div class="r t"><span>Σύνολο</span><span>${eur(T.tot)}</span></div></div>
   <button class="btn btn-c" style="width:100%;margin-top:16px" id="paygo">Πληρωμή ${eur(T.tot)}</button><p class="fine">Demo: δεν γίνεται πραγματική χρέωση</p>`;
   $$("[data-pm]").forEach(x=>x.onclick=()=>{ CK.pay=x.dataset.pm; r(); });
   $("#paygo").onclick=()=>{ const code=CFG.code+"-"+Math.floor(10000+Math.random()*89999); const o=store.get("orders",[]); o.unshift({code,tot:T.tot,n:CK.name,items:T.c.reduce((s,i)=>s+i.q,0),ship:CK.ship,t:Date.now()}); store.set("orders",o); store.set("cart",[]); badges();
     $("#drBody").innerHTML=`<div style="text-align:center;padding:24px 0"><p class="ey">Ευχαριστούμε${CK.name?", "+CK.name.split(" ")[0]:""}</p><h3 class="dh">Η παραγγελία σου <em>πέρασε</em></h3><p style="opacity:.75">Κωδικός <b>${code}</b>. ${CK.ship==="store"?"Θα σου στείλουμε μήνυμα μόλις είναι έτοιμη.":"Θα λάβεις SMS με το tracking του courier."}</p><a class="btn" style="margin-top:22px" href="track.html?c=${code}">Παρακολούθηση παραγγελίας</a></div>`; };
  }; r();
}
function wishlist(){ const w=store.get("wl",[]).map(byId).filter(Boolean); openDr("Αγαπημένα",w.length?w.map(p=>`<div class="ci"><img src="${img(p.im[0])}" alt=""><div><h5>${p.n}</h5><small>${pfmt(p)}</small><a class="ul" style="font-size:13px" href="product.html?id=${p.id}">Δες το</a></div></div>`).join(""):`<p style="opacity:.7">Πάτα την καρδιά σε ό,τι σου αρέσει και θα το βρίσκεις εδώ.</p>`); }
function shop(){
  const q=new URLSearchParams(location.search); let F={c:q.get("c")||"all", ds:[], sz:null, max:CFG.maxPrice, sort:"new"};
  $("#cats").innerHTML=Object.entries(CFG.cats).map(([k,v])=>`<button data-c="${k}" class="${F.c===k?"on":""}">${v}</button>`).join("");
  $("#fsz") && ($("#fsz").innerHTML=CFG.sizes.map(s=>`<button>${s}</button>`).join(""));
  $("#fmax").max=CFG.maxPrice; $("#fmax").value=CFG.maxPrice; $("#fmaxv").textContent="έως "+eur(CFG.maxPrice);
  function r(){
    let L=P.filter(p=>(F.c==="all"||p.c===F.c||(p.tags||[]).includes(F.c))&&priceOf(p)<=F.max&&(!F.sz||p.sz.split(" ").includes(F.sz)&&!out(p,F.sz))&&(!CFG.shopFilter||CFG.shopFilter(p)));
    if(F.sort==="lo") L.sort((a,b)=>priceOf(a)-priceOf(b)); if(F.sort==="hi") L.sort((a,b)=>priceOf(b)-priceOf(a));
    $("#cnt").textContent=L.length+" προϊόντα"; $("#pgrid").innerHTML=L.map(card).join("")||`<p style="opacity:.7">Δεν βρέθηκε κάτι. Δοκίμασε λιγότερα φίλτρα.</p>`; bindCards(); reveal();
  }
  $$("#cats button").forEach(b=>b.onclick=()=>{ F.c=b.dataset.c; $$("#cats button").forEach(x=>x.classList.toggle("on",x===b)); r(); });
  $$("#fsz button").forEach(b=>b.onclick=()=>{ F.sz=F.sz===b.textContent?null:b.textContent; $$("#fsz button").forEach(x=>x.classList.toggle("on",x.textContent===F.sz)); r(); });
  $("#fmax").oninput=e=>{ F.max=+e.target.value; $("#fmaxv").textContent="έως "+eur(F.max); r(); };
  $("#sort").onchange=e=>{ F.sort=e.target.value; r(); };
  $("#fopen").onclick=()=>$("#filt").classList.add("on"); $("#fclose").onclick=()=>$("#filt").classList.remove("on");
  CFG.rerender=r; r(); CFG.onShop && CFG.onShop();
}
function product(){
  const p=byId(new URLSearchParams(location.search).get("id"))||P[0]; document.title=p.n+" · "+CFG.name;
  let s=null;
  const ims=[...p.im, ...(CFG.extraImgs?CFG.extraImgs(p):[])].filter((v,i,a)=>a.indexOf(v)===i).slice(0,3);
  $("#gal").innerHTML=ims.map(n=>`<img class="zoom" src="${img(n)}" alt="${p.n}">`).join("");
  $("#crumb").innerHTML=`<a href="demo.html">Αρχική</a> / <a href="shop.html?c=${p.c}">${CFG.cats[p.c]||"Προϊόντα"}</a> / ${p.n}`;
  $("#ds").textContent=p.ds; $("#nm").textContent=p.n; $("#pr").innerHTML=pfmt(p)+(p.old?` <s>${eur(p.old)}</s>`:"");
  $("#desc").innerHTML=p.d||CFG.defDesc;
  const one=p.sz==="One";
  $("#szbox").hidden=one;
  $("#szs").innerHTML=p.sz.split(" ").map(x=>`<button data-s="${x}" class="${out(p,x)?"out":""}">${x}</button>`).join("");
  $("#fitnote").innerHTML=p.fit||"";
  const upd=()=>{ const o=s&&out(p,s); $("#add").textContent= one?"Στο καλάθι · "+eur(priceOf(p)):!s?"Διάλεξε μέγεθος":o?"Ειδοποίησέ με όταν έρθει":"Στο καλάθι · "+eur(priceOf(p)); $("#add").disabled=!one&&!s; $("#stock").className="stock"+(s&&hsh(p.id+s)<.4?" low":""); $("#stock span").textContent= !s&&!one?"Διαθέσιμο":o?"Εξαντλήθηκε σε αυτό το μέγεθος":(one||hsh(p.id+s)>=.4)?"Άμεσα διαθέσιμο · αποστολή αύριο":"Τελευταία κομμάτια σε "+s; };
  $$("#szs button").forEach(b=>b.onclick=()=>{ s=b.dataset.s; $$("#szs button").forEach(x=>x.classList.toggle("on",x===b)); upd(); });
  upd();
  $("#add").onclick=()=>{ if(s&&out(p,s)){ toast("Θα σου στείλουμε μήνυμα μόλις έρθει το "+s); return; } add(p.id, one?"One":s); };
  const wl=$("#wlb"); wl.dataset.wl=p.id; wl.classList.toggle("on",store.get("wl",[]).includes(p.id)); bindCards($(".info"));
  $("#sizeHelp").onclick=()=>CFG.sizeHelp(p, v=>{ const b=$(`#szs [data-s="${v}"]`); if(b){ b.click(); closeDr(); toast("Επιλέχθηκε "+v); } });
  const ph=CFG.phones[CFG.phones.length-1].replace(/\D/g,"");
  $("#viber").href="viber://chat?number=%2B30"+ph.slice(-10); $("#wa").href="https://wa.me/30"+ph.slice(-10)+"?text="+encodeURIComponent("Γεια σας! Ενδιαφέρομαι για: "+p.n);
  $("#also").innerHTML=P.filter(x=>x.id!==p.id&&(x.c===p.c)).concat(P.filter(x=>x.c!==p.c)).slice(0,4).map(card).join(""); bindCards($("#also"));
  CFG.onProduct && CFG.onProduct(p, ()=>s);
}
function track(){
  const q=new URLSearchParams(location.search).get("c"); if(q) $("#tc").value=q;
  const go=()=>{ const c=$("#tc").value.trim().toUpperCase(); if(c.length<5) return $("#terr").textContent="Γράψε τον κωδικό παραγγελίας από το email ή το SMS σου."; $("#terr").textContent="";
    const mine=store.get("orders",[]).find(o=>o.code===c); const st = mine ? 1 : 1+Math.floor(hsh(c)*3); const t=mine?new Date(mine.t):new Date(Date.now()-864e5*(st));
    const S=[["Η παραγγελία καταχωρήθηκε","Λάβαμε την πληρωμή σου"],["Συσκευάστηκε","Ετοιμάστηκε με προσοχή στο κατάστημα"],["Παραδόθηκε στον courier","Αριθμός αποστολής "+(7000000000+Math.floor(hsh(c+"v")*9e8))],["Παραδόθηκε","Καλή χρήση!"]];
    $("#tres").innerHTML=`<div class="tl">${S.map((x,i)=>`<div class="ts ${i<=st?"on":""} ${i===st?"now":""}"><i></i><div><b>${x[0]}</b><small>${i<=st?new Date(t.getTime()+i*7e6).toLocaleString("el-GR",{weekday:"short",day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})+" · "+x[1]:"εκκρεμεί"}</small></div></div>`).join("")}</div><p class="tnote">${st<3?`Εκτιμώμενη παράδοση: <b>${new Date(Date.now()+864e5*(3-st)).toLocaleDateString("el-GR",{weekday:"long",day:"numeric",month:"long"})}</b>. Θα λάβεις SMS σε κάθε αλλαγή.`:"Η παραγγελία σου παραδόθηκε."}</p>`; };
  $("#tgo").onclick=go; $("#tc").addEventListener("keydown",e=>{ if(e.key==="Enter") go(); }); if(q) go();
}
function boot(pages){ header(); footer(); chrome(); $("#cartBtn").onclick=cart; $("#wlBtn").onclick=wishlist; (Object.assign({shop,product,track},pages)[PAGE]||(()=>{}))(); fixLinks(); reveal(); }
boot(PAGES);
})();
