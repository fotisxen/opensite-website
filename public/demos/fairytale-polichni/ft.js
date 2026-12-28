/* Fairytale · OpenSite demo */
const S=(()=>{const A={};["k00","k01","k02","k03","k04","k05","k07","k08","k09","k10","k11"].forEach(k=>A[k]=1.636);
/* κόψιμο: κέντρο x, y και πλάτος σε ποσοστό της φωτογραφίας */
const C=(f,cx,cy,w)=>{const a=A[f]||4/3,W=Math.min(1,a/(4/3)),H=Math.min(1,(4/3)/a),s=Math.max(1,W/w),v=W/s,h=H/s,o=(c,k)=>k>.995?50:Math.max(0,Math.min(100,Math.round((c-k/2)/(1-k)*100)));return `${f}~${o(cx,v)},${o(cy,h)},${s.toFixed(2)}`};
const X=["S","M","L","XL"],J=["36","38","40","42"],N=["37","38","39","40"],O=["Ένα μέγεθος"];
const p=(id,n,c,b,pr,cols,o)=>({id,n,c,b,p:pr,cols,nw:1,sz:X,...o});
return {k:"ft",name:"Fairytale",mark:"F",city:"Πολίχνη, Θεσσαλονίκη",on:"FT",code:"FAIRY10",ig:"fairytale_luxury",
logo:`<span class="lg lgf"><b>Fairytale</b><small>clothes</small></span>`,
note:"ενδεικτικές τιμές και νούμερα, φωτογραφίες από το Instagram του καταστήματος",
foot:"Γυναικεία ρούχα στην Πολίχνη. Μαυρομιχάλη 43, Θεσσαλονίκη.",
nl:"Μαθαίνεις πρώτη πού πάμε απόψε και τι φοράμε.",
ann:["Μαυρομιχάλη 43, <b>Πολίχνη</b>","Παραγγελίες και στο <b>2314 066385</b>","Αποστολές <b>σε όλη την Ελλάδα</b>","<b>-10%</b> στην πρώτη παραγγελία με το newsletter"],
nav:[["shop.html","Κατάστημα","shop"],["apopse.html","Πού πας απόψε;","apopse","hot"],["shop.html?c=foremata","Φορέματα","foremata"],["shop.html?c=panwforia","Γούνες","panwforia"],["outfits.html","Σύνολα","outfits"],["giftcard.html","Δωροκάρτα","gift"]],
sug:["Φόρεμα","Γούνα","Κόκκινο","Παγιέτα","Πλεκτό","Καπέλο"],
pick:"Μαυρομιχάλη 43, Πολίχνη",pickAt:"Μαυρομιχάλη 43, Πολίχνη",STORES:[{n:"Πολίχνη"}],
slots:["10:30","11:30","12:30","13:30","18:00","19:00","20:00"],
lock:["Πολίχνη · Κέντρο","Σταυρούπολη · Κέντρο","Εύοσμος · Κέντρο","Νεάπολη · Κέντρο","Θεσσαλονίκη · Κέντρο","Καλαμαριά · Κέντρο","Κιλκίς · Κέντρο","Αθήνα · Σύνταγμα"],
HEX:{"Καφέ":"#5c4634","Κόκκινο":"#d1181f","Μπορντό":"#5a1f2a","Λευκό":"#f4f0ea","Χρυσό":"radial-gradient(circle,#f5e2b4 0 25%,#b48b4c 28%)","Λεμονί":"#f1edb4","Μελί":"#7a5a2c","Μαύρο":"#17171a","Λεοπάρ":"radial-gradient(circle,#2a1c12 0 30%,#8a6238 32%)","Ροζ":"#e4a89c","Πολύχρωμο":"linear-gradient(135deg,#1a1a1c 0 40%,#b86a4c 40% 65%,#2f6a74 65%)","Μπεζ":"#d8c7a9","Μπορντό σχέδιο":"radial-gradient(circle,#d8b9a0 0 24%,#4a1f26 26%)"},
CAT:{foremata:"Φορέματα & φόρμες",panwforia:"Γούνες & jackets",plekta:"Πλεκτά",mplouzes:"Μπλούζες & πουκάμισα",kato:"Παντελόνια",axesouar:"Καπέλα & αξεσουάρ"},
COLL:{new:"Νέες αφίξεις",gift:"Για δώρο"},
BRANDS:["Απόψε","Κάθε μέρα","Γιορτή"],
care:{foremata:"Χέρι ή στεγνό καθάρισμα.",panwforia:"Στεγνό καθάρισμα.",plekta:"Χέρι, χλιαρό νερό. Στέγνωμα οριζόντια.",mplouzes:"Ευαίσθητα στους 30°.",kato:"30°, από την ανάποδη.",axesouar:"Μαλακό στεγνό πανί.",all:"30°."},
intro:{all:"Διάλεξε πρώτα πού πας. Το ρούχο είναι εύκολο.",new:"Βγήκε μόλις από τη σακούλα της παραλαβής.",gift:"Αν δεν της κάνει, το αλλάζει.",foremata:"Κόκκινο, μπορντό, παγιέτα.",panwforia:"Για να μπεις στο μαγαζί και να μη θέλεις να τη βγάλεις.",plekta:"Μαλακά, για μέρες που μιλάς πολύ.",mplouzes:"Κέντημα, φιόγκος και λίγη λάμψη.",kato:"Με τσάκιση, με λάστιχο, σατέν.",axesouar:"Ένα καπέλο αλλάζει ολόκληρη ιστορία.","Απόψε":"Κλαρίνα, ουίσκι, μέγαρο.","Κάθε μέρα":"Πλεκτό, παντελόνι και φύγαμε.","Γιορτή":"Παγιέτα, κόκκινο και γούνα."},
BASE:[
p("gouna-makria","Μακριά καφέ γούνα","panwforia","Γιορτή",220,[["Καφέ",["p96","p97","p003"]]],{t:"Best seller",d:"Ως κάτω από το γόνατο, με μεγάλο γιακά. Τη φοράει και μέσα στο μαγαζί.",mat:"Συνθετική γούνα",fit:"Μακριά, άνετη."}),
p("forema-kokkino","Κόκκινο φόρεμα με έναν ώμο","foremata","Απόψε",75,[["Κόκκινο",["k01",C("k01",.42,.79,.52)]]],{t:"Best seller",d:"Σούρα στο πλάι, ένας ώμος έξω. Αντέχει χορό.",mat:"Ελαστικό ζέρσεϊ",fit:"Εφαρμοστό."}),
p("forema-mpornto","Μακρύ μπορντό φόρεμα","foremata","Απόψε",89,[["Μπορντό",[C("k02",.62,.52,.5),"k02"]]],{t:"Best seller",d:"Τετράγωνο ντεκολτέ, μακρύ μανίκι, σούρα στη μέση.",mat:"Ελαστικό ζέρσεϊ",fit:"Μακρύ, εφαρμοστό."}),
p("plekto-dantela","Μπορντό πλεκτό με δαντέλα","plekta","Απόψε",65,[["Μπορντό",[C("p036",.5,.38,.7),"p037","p035"]]],{t:"Best seller",gift:1,d:"Βολάν από δαντέλα στον λαιμό και κορδέλα που δένει. Το φοράς και με έναν ώμο έξω.",mat:"Λεπτό πλεκτό, δαντέλα",fit:"Άνετο."}),
p("panteloni-mpornto","Μπορντό παντελόνι","kato","Απόψε",59,[["Μπορντό",[C("p036",.55,.75,.5),"p033","p034"]]],{t:"Νέο",d:"Με τσάκιση, ψηλή μέση, ίδιο χρώμα με το πλεκτό.",mat:"Κρεπ",fit:"Ψηλή μέση, στενεύει κάτω."}),
p("kapelo-stroggylo","Στρογγυλό μπορντό καπέλο","axesouar","Απόψε",29,[["Μπορντό",[C("k03",.5,.2,.62)]]],{t:"Best seller",gift:1,d:"Μικρό γείσο που γυρίζει προς τα πάνω.",mat:"Τσόχα",fit:"Ένα μέγεθος.",sz:O}),
p("zoni-agkrafa","Μαύρη ζώνη με οβάλ αγκράφα","axesouar","Κάθε μέρα",25,[["Μαύρο",[C("k03",.3,.87,.42)]]],{gift:1,d:"Μεγάλη ασημί αγκράφα, για να φαίνεται πάνω από το πλεκτό.",mat:"Δερμάτινη όψη",fit:"Ένα μέγεθος.",sz:O}),
p("plekto-aspro","Κοντό λευκό πλεκτό","plekta","Κάθε μέρα",39,[["Λευκό",["p047","p048",C("p044",.55,.36,.55)]]],{t:"Νέο",gift:1,d:"Ψηλός λαιμός, πλεξούδα στο μανίκι.",mat:"Μαλακό πλεκτό",fit:"Κοντό, εφαρμοστό."}),
p("panteloni-saten","Κόκκινο σατέν παντελόνι","kato","Γιορτή",49,[["Κόκκινο",[C("p044",.6,.7,.62),"p046","p045"]]],{t:"Best seller",d:"Λευκές ρίγες στο πλάι και λάστιχο στη μέση. Φόρμα που πάει σε γιορτή.",mat:"Σατέν",fit:"Φαρδύ."}),
p("kapelo-pleko","Λευκό πλεκτό καπελάκι","axesouar","Κάθε μέρα",22,[["Λευκό",[C("k04",.35,.28,.55)]]],{gift:1,d:"Με γεισάκι, για να μη σε βλέπουν πριν τον καφέ.",mat:"Πλεκτό",fit:"Ένα μέγεθος.",sz:O}),
p("forema-pagieta","Χρυσό φόρεμα με παγιέτα","foremata","Γιορτή",99,[["Χρυσό",[C("k05",.55,.46,.42),"k05"]]],{t:"Best seller",d:"Παγιέτα παντού, βαθύ V μπροστά. Φτιάχτηκε για πίστα.",mat:"Παγιέτα, φόδρα",fit:"Εφαρμοστό."}),
p("kapelo-platy","Πλατύγυρο μπορντό καπέλο","axesouar","Γιορτή",32,[["Μπορντό",[C("k05",.55,.36,.5)]]],{t:"Νέο",gift:1,d:"Μεγάλο γείσο που σκεπάζει το ένα μάτι.",mat:"Τσόχα",fit:"Ένα μέγεθος.",sz:O}),
p("zaketa-mpoukle","Μελί πλεκτό μπουκλέ","plekta","Κάθε μέρα",59,[["Μελί",[C("k07",.62,.46,.72),"k07"]]],{t:"Best seller",d:"Αυτό που φοράει στις παραλαβές. Άρα αντέχει.",mat:"Μπουκλέ πλεκτό",fit:"Άνετο."}),
p("panteloni-kafe","Σκούρο καφέ παντελόνι","kato","Κάθε μέρα",55,[["Καφέ",[C("p088",.58,.78,.5),"p087"]]],{d:"Με τσάκιση και ψηλή μέση.",mat:"Κρεπ",fit:"Ψηλή μέση, άνετο."}),
p("plekto-lemoni","Λεμονί πλεκτό","plekta","Κάθε μέρα",49,[["Λεμονί",["p087","p086","p088"]]],{t:"Best seller",gift:1,d:"Μαλακό σαν κουβερτάκι. Βγάλε έναν γαλάζιο γιακά από μέσα.",mat:"Μοχέρ υφή",fit:"Άνετο."}),
p("kaskol-karo","Καρό κασκόλ","axesouar","Κάθε μέρα",25,[["Ροζ",[C("k09",.6,.5,.62),"k09"]],["Πολύχρωμο",[C("k09",.55,.72,.6)]]],{t:"Νέο",gift:1,d:"Ολόκληρη στοίβα, από ροζ μέχρι φούξια. Γράψε μας ποιο θέλεις.",mat:"Μαλλί υφή",fit:"Μεγάλο.",sz:O}),
p("gantia-mavra","Μαύρα γάντια με γούνα","axesouar","Κάθε μέρα",22,[["Μαύρο",[C("k09",.68,.42,.46)]]],{gift:1,d:"Γούνα στον καρπό και μια μικρή αλυσίδα.",mat:"Σουέτ υφή, συνθετική γούνα",fit:"Ένα μέγεθος.",sz:O}),
p("jacket-leopar","Λεοπάρ jacket με γούνα","panwforia","Απόψε",149,[["Λεοπάρ",["k10",C("k10",.45,.4,.75)]]],{t:"Best seller",d:"Γιακάς που φτάνει ως τον ώμο. Με τζιν και λευκό μπλουζάκι, τίποτε άλλο.",mat:"Συνθετική γούνα",fit:"Κοντό, γεμάτο."}),
p("olosomi-kokkini","Κόκκινη ολόσωμη φόρμα","foremata","Γιορτή",85,[["Κόκκινο",[C("k11",.55,.34,.46),"k11",C("k11",.45,.78,.5)]]],{t:"Best seller",d:"Μανίκι που φουσκώνει, άνοιγμα στον λαιμό, καμπάνα κάτω.",mat:"Κρεπ",fit:"Κλειστή μέση, καμπάνα."}),
p("mplouza-kentiti","Μπλούζα με λουλούδια","mplouzes","Απόψε",55,[["Πολύχρωμο",[C("p94",.52,.48,.5),"p95"]]],{t:"Νέο",d:"Μεγάλα λουλούδια και μπορντούρα χαμηλά. Μόλις βγήκε από τη σακούλα.",mat:"Ζακάρ",fit:"Ίσια γραμμή."}),
p("poukamisa-fiogkos","Πουκαμίσα με φιόγκο","mplouzes","Κάθε μέρα",49,[["Μπορντό σχέδιο",[C("p92",.45,.42,.8)]]],{t:"Νέο",gift:1,d:"Μικρό σχέδιο, φιόγκος στον λαιμό, βολάν στη μανσέτα.",mat:"Βισκόζη",fit:"Μακριά, άνετη."}),
p("mplouza-lampsi","Μαύρη μπλούζα με λάμψη","mplouzes","Απόψε",45,[["Μαύρο",[C("p90",.5,.52,.72)]]],{t:"Νέο",d:"Ανάγλυφη ρίγα που γυαλίζει λίγο. Όσο πρέπει.",mat:"Λούρεξ",fit:"Ίσια γραμμή."}),
p("zaketa-kentima","Μπεζ ζακετάκι με κέντημα","mplouzes","Κάθε μέρα",59,[["Μπεζ",[C("p91",.62,.6,.6)]]],{t:"Νέο",d:"Κλαδιά κεντημένα και λευκό πουκάμισο που βγαίνει από κάτω.",mat:"Σουέτ υφή, κέντημα",fit:"Κοντό."})
],
LOOKS:[
{im:"k01",n:"στα κλαρίνα",t:"Στα κλαρίνα",d:"Κόκκινο που αντέχει μέχρι τον τελευταίο χορό.",it:[["forema-kokkino",45,78],["gouna-makria"]]},
{im:"k02",n:"για ένα ουίσκι",t:"Για ένα ουίσκι",d:"Μακρύ, μπορντό. Παραγγέλνουν οι άλλοι.",it:[["forema-mpornto",64,60],["gantia-mavra"]]},
{im:"k03",n:"στο μέγαρο",t:"Στο μέγαρο",d:"Όλο μπορντό, με καπέλο. Στη γκαρνταρόμπα το δίνεις τελευταία.",it:[["kapelo-stroggylo",50,15],["plekto-dantela",45,75],["zoni-agkrafa",27,91],["panteloni-mpornto",75,96]]},
{im:"k05",n:"να χορέψω",t:"Να χορέψω",d:"Παγιέτα από πάνω ως κάτω. Τα φώτα θα κάνουν τα υπόλοιπα.",it:[["forema-pagieta",50,85],["kapelo-platy",55,38]]},
{im:"k11",n:"κάπου με κόκκινο",t:"Κάπου με κόκκινο",d:"Μία φόρμα και είσαι έτοιμη.",it:[["olosomi-kokkini",48,70],["jacket-leopar"]]},
{im:"k04",n:"για κάλαντα",t:"Για κάλαντα",d:"Πλεκτό, σατέν παντελόνι, καπελάκι. Τρίγωνο δεν πουλάμε.",it:[["kapelo-pleko",35,25],["plekto-aspro",30,60],["panteloni-saten",30,94]]},
{im:"k08",n:"πουθενά, μέσα",t:"Πουθενά, μέσα",d:"Λεμονί πλεκτό και κανένας δεν ρωτάει τίποτα.",it:[["plekto-lemoni",65,75],["panteloni-kafe"]]}
],
cats:[["foremata",C("k11",.55,.34,.46)],["panwforia","k10"],["plekta","p087"],["mplouzes",C("p92",.45,.42,.8)],["kato",C("p044",.6,.7,.62)],["axesouar",C("k03",.5,.2,.62)]],
occ:[["Απόψε","k02","Φορέματα & καπέλα"],["Γιορτή","k05","Παγιέτα & κόκκινο"],["Κάθε μέρα","p088","Πλεκτά & παντελόνια"]],
best:["jacket-leopar","olosomi-kokkini","plekto-dantela","forema-pagieta"],
reels:[["p036","Στο μέγαρο","plekto-dantela,panteloni-mpornto,kapelo-stroggylo,zoni-agkrafa"],["p046","Για κάλαντα","plekto-aspro,panteloni-saten,kapelo-pleko"],["p087","Μια μέρα στο μαγαζί","plekto-lemoni,panteloni-kafe"],["p94","Νέες παραλαβές","mplouza-kentiti,poukamisa-fiogkos,mplouza-lampsi,zaketa-kentima"],["k05","Να χορέψω","forema-pagieta,kapelo-platy"],["p96","Γούνα μέσα στο μαγαζί","gouna-makria"]],
rv:["megaro","kalanta","lemoni"],vid:{"plekto-dantela":"megaro","panteloni-mpornto":"megaro","plekto-aspro":"kalanta","panteloni-saten":"kalanta","plekto-lemoni":"lemoni","panteloni-kafe":"lemoni"},
girls:[["k10","jacket-leopar"],["k02","forema-mpornto"],["k04","panteloni-saten"],["k09","kaskol-karo"],["k11","olosomi-kokkini"],["k07","zaketa-mpoukle"],["k03","plekto-dantela"],["p97","gouna-makria"],["k05","forema-pagieta"],["k01","forema-kokkino"]],
ext:({$,$$,byId,eur})=>{const b=$("#ap");if(!b)return;const L=S.LOOKS,n=L.length;let c=-1,lock=0;
b.innerHTML=`<div class="aw"><p class="aq">Απόψε πάω</p><div class="awh"><ul id="al" tabindex="0" role="listbox" aria-label="Πού πας απόψε;">${L.map((l,i)=>`<li role="option" id="ao${i}" data-i="${i}">${l.n}</li>`).join("")}</ul></div><button type="button" class="btn hb2" id="ar">Διάλεξε εσύ για μένα</button></div><div class="ai">${L.map((l,i)=>`<img src="img/${l.im}.jpg" alt="${l.t}" ${i?'loading="lazy"':""}>`).join("")}</div><div class="at"><p id="ad"></p><div class="lst" id="ax"></div><button type="button" class="btn btn-w" id="ab">Όλο το σύνολο</button></div>`;
const u=$("#al"),li=$$("li",u),hh=()=>li[0].offsetHeight,im=$$(".ai img",b);
const set=i=>{if(i===c)return;c=i;li.forEach((e,k)=>{e.classList.toggle("on",k===i);e.setAttribute("aria-selected",k===i)});u.setAttribute("aria-activedescendant","ao"+i);im.forEach((e,k)=>e.classList.toggle("on",k===i));const l=L[i];$("#ad").textContent=l.d;$("#ax").innerHTML=l.it.map(([id])=>{const p=byId(id);return `<a href="product.html?id=${id}"><span>${p.n}</span><b>${eur(p.p)}</b></a>`}).join("");$("#ab").dataset.look=i};
const go=(i,s)=>u.scrollTo({top:i*hh(),behavior:s?"smooth":"instant"});
u.addEventListener("scroll",()=>set(Math.max(0,Math.min(n-1,Math.round(u.scrollTop/hh())))),{passive:true});
u.addEventListener("keydown",e=>{const k={ArrowDown:1,ArrowUp:-1}[e.key];if(k){e.preventDefault();go(Math.max(0,Math.min(n-1,c+k)),1)}});
li.forEach((e,i)=>e.onclick=()=>go(i,1));$("#ar").onclick=()=>{let r;do r=Math.floor(Math.random()*n);while(r===c);go(r,1)};set(2);go(2)}
};})();

try{ Object.assign(S, JSON.parse(localStorage.getItem("ft-sv") || "{}")); }catch(e){}
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const PAGE = document.body.dataset.page || "home";
const store = { get(k,d){ try{ return JSON.parse(localStorage.getItem(S.k+"-"+k)) ?? d; }catch(e){ return d; } }, set(k,v){ try{ localStorage.setItem(S.k+"-"+k, JSON.stringify(v)); }catch(e){} } };
const eur = n => n.toLocaleString("el-GR",{minimumFractionDigits:n%1?2:0,maximumFractionDigits:2})+" €";
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const IG = "https://www.instagram.com/"+S.ig+"/", DM = "https://ig.me/m/"+S.ig;

/* ---------- κατάλογος ---------- */
const {HEX, CAT, COLL, BRANDS, BASE, LOOKS, STORES} = S;
const OV = store.get("ov", {});
/* αλλαγές από το απλό διαχειριστικό: τιμή, νούμερα, είδος, όνομα, περιγραφή, φωτογραφίες, προσφορές */
const r2 = n => Math.round(n * 100) / 100, SALE = +(S.saleAll || 0);
const P = [...store.get("custom", []), ...BASE].filter(p => !(OV[p.id] && OV[p.id].off)).map(p => { const o = OV[p.id] || {};
  let q = {...p, ...(o.p ? {p: o.p} : {}), ...(o.sz && o.sz.length ? {sz: o.sz} : {}), ...(o.c ? {c: o.c} : {}), ...(o.n ? {n: o.n} : {}), ...(o.d ? {d: o.d} : {})};
  if(o.ph && o.ph.length) q.cols = q.cols.map((c, i) => i ? c : [c[0], [...o.ph, ...c[1]]]);
  const pct = o.sale != null ? +o.sale : (SALE && (!S.saleCat || S.saleCat === q.c) ? SALE : 0);
  if(pct > 0){ q.was = q.p; q.p = Math.round(q.p * (1 - pct / 100)); q.t = "-" + pct + "%"; }
  return q; });
if(SALE > 0) S.ann = [`<b>-${SALE}%</b> ${S.saleCat && CAT[S.saleCat] ? "σε " + CAT[S.saleCat].toLowerCase() : "σε όλο το μαγαζί"}`, ...S.ann];
if(P.some(p => p.was)){ COLL.sale = COLL.sale || "Προσφορές"; if(!S.nav.some(n => n[2] === "sale")) S.nav.splice(1, 0, ["shop.html?col=sale", "Προσφορές", "sale", "hot"]); }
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
  <div><h4>Βοήθεια</h4><ul><li><a href="info.html#ship">Αποστολή & πληρωμή</a></li><li><a href="info.html#world">Αποστολές Κύπρο</a></li><li><a href="info.html#returns">Αλλαγές & επιστροφές</a></li><li><a href="info.html#size">Οδηγός μεγεθών</a></li><li><a href="info.html#track">Πού είναι η παραγγελία μου</a></li><li><a href="info.html#faq">Συχνές ερωτήσεις</a></li><li><a href="legal.html">Όροι & πολιτικές</a></li></ul></div>
  <div><h4>${S.name}</h4><ul>${(S.links||[]).map(([h,t])=>`<li><a href="${h}">${t}</a></li>`).join("")}<li><a href="info.html#store">${STORES.length>1?"Τα καταστήματα":"Το κατάστημα"}</a></li><li><a href="info.html#try">Κράτηση για δοκιμή</a></li><li><a href="${DM}" target="_blank" rel="noopener">Στείλε μας DM</a></li><li><a href="${IG}" target="_blank" rel="noopener">Instagram</a></li><li><a href="admin.html">Διαχείριση</a></li></ul></div>
</div><div class="b"><span>© ${new Date().getFullYear()} ${S.name}${S.city?" · "+S.city:""} · <a href="legal.html#terms">Όροι</a> · <a href="legal.html#privacy">Απόρρητο</a> · <a href="legal.html#cookies">Cookies</a> · <a href="legal.html#withdraw">Υπαναχώρηση</a></span><span>Demo από <a href="https://opensite.gr" target="_blank" rel="noopener">OpenSite</a> · ${S.note}</span></div></div></footer>
<div class="mbar"><a class="btn btn-o" href="shop.html">Κατάστημα</a><button class="btn" id="mCart">Καλάθι · <span id="mCartN">0</span></button></div>`);
document.body.insertAdjacentHTML("beforeend", `<div class="scrim" id="scrim"></div><aside class="drawer" id="drawer" aria-modal="true" role="dialog"><div class="dr-head"><h3 id="drT"></h3><button id="drX" aria-label="Κλείσιμο">×</button></div><div class="dr-body" id="drBody"></div></aside>
<div class="lb" id="lb"><button class="x" id="lbX" aria-label="Κλείσιμο">×</button><img id="lbImg" alt=""></div><div class="toast" id="toast" role="status"></div>`);

/* ---------- cookies & υπαναχώρηση ---------- */
const ckBar = (force) => { if(!force && store.get("ck", null)) return; if($("#ckb")) return;
  document.body.insertAdjacentHTML("beforeend", `<div id="ckb" role="dialog" aria-label="Cookies" style="position:fixed;left:12px;right:12px;bottom:12px;z-index:90;max-width:520px;margin:0 auto;background:#fff;border-radius:16px;box-shadow:0 10px 40px rgba(0,0,0,.18);padding:18px 18px 16px;font-size:14px;line-height:1.5"><p style="margin:0 0 12px">Χρησιμοποιούμε μόνο τα απαραίτητα για το καλάθι. Με την άδειά σου, και cookies μέτρησης για να βελτιώνουμε το site. <a href="legal.html#cookies" style="text-decoration:underline">Περισσότερα</a></p><div style="display:flex;gap:8px"><button class="btn btn-o" style="flex:1;height:44px" data-cka="0">Μόνο απαραίτητα</button><button class="btn" style="flex:1;height:44px" data-cka="1">Αποδοχή</button></div></div>`);
  $("#ckb").onclick = e => { const b = e.target.closest("[data-cka]"); if(!b) return; store.set("ck", {a: +b.dataset.cka, d: Date.now()}); $("#ckb").remove(); }; };
setTimeout(() => ckBar(false), 900);
document.addEventListener("click", e => { if(e.target.closest("[data-ck]")){ e.preventDefault(); ckBar(true); }
  if(e.target.closest("#wdBtn")){ const no = (store.get("orders", [])[0] || {}).no || "";
    openDr("Υπαναχώρηση", `<p style="margin-bottom:14px;color:var(--ink2)">Συμπλήρωσε τα στοιχεία σου και θα λάβεις email επιβεβαίωσης με τα επόμενα βήματα.</p><form id="wdF" style="display:grid;gap:10px"><input required placeholder="Αριθμός παραγγελίας" value="${no}" style="height:48px;padding:0 12px;box-shadow:inset 0 0 0 1px var(--line2)"><input required placeholder="Ονοματεπώνυμο" style="height:48px;padding:0 12px;box-shadow:inset 0 0 0 1px var(--line2)"><input required type="email" placeholder="Email" style="height:48px;padding:0 12px;box-shadow:inset 0 0 0 1px var(--line2)"><textarea rows="3" placeholder="Ποια κομμάτια; (προαιρετικό)" style="padding:12px;box-shadow:inset 0 0 0 1px var(--line2)"></textarea><button class="btn" style="height:52px">Επιβεβαίωση υπαναχώρησης</button></form>`, b => { $("#wdF").onsubmit = ev => { ev.preventDefault(); const v = [...ev.target.elements].map(x => x.value); const W = store.get("wd", []); W.unshift({no:v[0], n:v[1], e:v[2], t:v[3], d:Date.now()}); store.set("wd", W); b.innerHTML = `<div class="done"><h3>Η υπαναχώρηση καταχωρήθηκε</h3><p style="color:var(--ink2);margin-top:10px">Σου στείλαμε email επιβεβαίωσης στο ${esc(v[2])} με τη διεύθυνση επιστροφής.</p></div>`; }; }); } });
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
if(SHOP) $("#news").onsubmit = e => { e.preventDefault(); store.set("nl", 1); { const m = (e.target.querySelector("input[type=email]") || e.target.querySelector("input") || {}).value; if(m){ const L = store.get("nlist", []); if(!L.some(x => x.e === m)) L.unshift({e:m, d:Date.now()}); store.set("nlist", L); } } toast("Καλώς ήρθες! Ο κωδικός σου: "+S.code); e.target.reset(); };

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
const FREE = S.free ?? 60;
const SHIP = {acs:["ACS στην πόρτα σου","1-2 εργάσιμες σε όλη την Ελλάδα",3.5],boxnow:["Box Now locker","Παραλαβή από locker κοντά σου",2.5],store:["Παραλαβή από το κατάστημα",S.pick,0],world:["Κύπρος","Courier, 3-5 εργάσιμες",12]};
const PAY = {card:["Κάρτα","Visa, Mastercard, Apple Pay, Google Pay",0],iris:["IRIS","Από την εφαρμογή της τράπεζάς σου",0],cod:["Αντικαταβολή","Πληρώνεις όταν το παραλάβεις, μόνο στην Ελλάδα",2]};
let co = {ship:"acs", pay:"card", step:1, code:""};
const LOCK = S.lock;
const COUP = () => [{c:S.code, pct:10, on:1}, ...(S.coupons || [])].filter(x => x.on);
const cpct = () => (COUP().find(x => x.c === co.code) || {}).pct || 0;
const disc = () => Math.round(cart.filter(i=>!i.gift).reduce((a,i)=>a+lineP(i)*i.q,0)*cpct())/100;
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
   <div style="margin-top:12px"><div class="sumr"><span>Προϊόντα</span><span>${eur(T.s)}</span></div>${T.d?`<div class="sumr d"><span>Κωδικός ${co.code} (-${cpct()}%)</span><span>−${eur(T.d)}</span></div>`:""}<div class="sumr"><span>Αποστολή</span><span>${T.sh?eur(T.sh):"Δωρεάν"}</span></div>${T.cod?`<div class="sumr"><span>Αντικαταβολή</span><span>${eur(T.cod)}</span></div>`:""}<div class="sumr t"><span>Σύνολο</span><span>${eur(T.t)}</span></div></div>
   <p class="err" id="cerr"></p><button class="btn" style="width:100%" id="place" aria-describedby="legalNote">${co.pay==="card"?"Πληρωμή "+eur(T.t):co.pay==="iris"?"Πληρωμή με IRIS":"Ολοκλήρωση παραγγελίας"}</button><p id="legalNote" style="font-size:12px;color:var(--ink2);margin-top:10px;text-align:center">Με την ολοκλήρωση αποδέχεσαι τους <a href="legal.html#terms" style="text-decoration:underline">Όρους</a> και την <a href="legal.html#privacy" style="text-decoration:underline">Πολιτική απορρήτου</a>. Έχεις 14 ημέρες για <a href="legal.html#withdraw" style="text-decoration:underline">υπαναχώρηση</a>.</p>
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
    if(t.closest("#codeBtn")){ const v = $("#code").value.trim().toUpperCase(); if(COUP().some(x => x.c === v)){ co.code = v; b.innerHTML = cartHTML(); toast("Ο κωδικός εφαρμόστηκε"); } else { $("#cerr").textContent = "Ο κωδικός δεν ισχύει."; } }
    if(t.closest("#place")){ const n = $("#cn").value.trim(), m = $("#cm").value, em = $("#ce").value.trim(), a = $("#ca").value.trim();
      if(!n || m.replace(/\D/g,"").length < 10 || !/^\S+@\S+\.\S+$/.test(em) || !a){ $("#cerr").textContent = "Συμπλήρωσε email, ονοματεπώνυμο, κινητό και διεύθυνση ή locker."; return; }
      store.set("me", {n, m, e:em});
      const T = totals(), no = S.on + "-" + (21872 + Math.floor(Math.random()*40));
      const orders = store.get("orders", []); orders.unshift({no, em, n, t:Math.round(T.t*100)/100, items:cart.reduce((a,i)=>a+i.q,0), pay:co.pay, ship:co.ship, d:Date.now(), first:(cart.find(i=>!i.gift)||{}).id||null, lines:cart.filter(i=>!i.gift).map(i=>({id:i.id,col:i.col,size:i.size,q:i.q})), ph:(document.getElementById("cm")||{}).value||"", ad:["ca","cc"].map(k=>(document.getElementById(k)||{}).value||"").filter(Boolean).join(", ")}); store.set("orders", orders);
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
    $("#psz").innerHTML = `<div class="l"><span>Μέγεθος${sz?": <b style='font-weight:500'>"+sz+"</b>":""}</span><button type="button" id="sg">Οδηγός μεγεθών</button></div>${sz&&sz===mySz?`<p class="small" style="margin:-4px 0 10px">Το ${sz} είναι το νούμερό σου.</p>`:""}<div class="szs">${p.sz.map(s=>`<button type="button" data-sz="${s}" class="${s===sz?"on":""} ${out.includes(s)?"out":""}">${s}</button>`).join("")}</div>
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
  const mates = [...new Set([...((OV[p.id] && OV[p.id].mates) || []), ...inLooks(p.id).flatMap(([l])=>l.it.map(x=>x[0]))])].filter(x=>x!==p.id && byId(x)), rest = P.filter(x=>x.c!==p.c && !mates.includes(x.id) && x.id!==p.id).sort((a,b)=>(b.b===p.b)-(a.b===p.b));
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
/* βίντεο από τα reels τους: παίζουν μόνο όταν φαίνονται */
const vio = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && !matchMedia("(prefers-reduced-motion:reduce)").matches ? e.target.play().catch(()=>0) : e.target.pause()), {threshold:.3});
const vtag = (v,im,l) => `<video class="vd" src="vid/${v}.mp4" poster="img/${im.split("~")[0]}.jpg" muted loop playsinline preload="none" aria-label="${esc(l)}"></video>`;
const vgo = r => $$("video.vd", r || document).forEach(v => vio.observe(v));
if(S.vid){ if($("#gal")){ const p = byId(new URLSearchParams(location.search).get("id")) || P[0], v = S.vid[p.id]; if(v){ const put = () => { if($("#gal .vd")) return; $("#gal").insertAdjacentHTML("beforeend", `<div class="g gv">${vtag(v, photos(p)[0], p.n+" σε κίνηση")}</div>`); vgo($("#gal")); }; new MutationObserver(put).observe($("#gal"),{childList:true}); put(); } }
  $$("[data-reel]").forEach((b,i) => { const v = (S.rv||[])[i]; if(v){ b.insertAdjacentHTML("afterbegin", vtag(v, S.reels[i][0], S.reels[i][1])); } }); vgo(); }
S.ext && S.ext.length !== undefined && (S.H2 = {vtag, vgo});
S.ext && S.ext({$, $$, S, P, byId, eur, esc, store, toast, pic, photos, openDr, openCart, card, cart:() => cart, IG, DM, PAGE});
})();
