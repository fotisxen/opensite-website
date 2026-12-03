/* ICS Workspace demo · everything the current CRM (Ultima) holds, in the Workspace design.
   Loaded last: uses the main script's globals (S, ME, T, tr, esc, go, R, CT, VIEWS, openM, closeAll, toast, save, audit,
   C, K, U, OFF, TYPES, DOCST, money, av, cav, ini, offN, typeP, tName, roleN, apRow, taskRow, bindCommon, bindTasks, rel, loc, newAppt, newCase, newClient, importWiz).
   Goal: an Ultima database can be imported with no field left behind, and every field has a place on screen.
   Field names follow Ultima (Dec 2026 read-out); lists marked "to confirm" were not visible and stay free-text. */
(function(){
'use strict';
/* ---------------- master data (as in Ultima) ---------------- */
const MD={
 projCats:['Acceptance of Inheritance','Banking','Change of Revenue Agency','Inherited Bank Account','Parental Grant','Sale of Property','Taxation','AMKA Issuance','Acceptance of Donation','Civil Registry','Grant of Property - Other Than Parental','Land Registation - Ktimatologio','Legal Representation','Pension','Property Appraisal','Property Management','Renunciation of Estate','Title Search','Application for Permanent Residency GR','Division of Horizontal Ownership','Issuance of AFM','Legalization of Property','Opening of Bank Account','Personal Info Update for Bank Account','Purchase of Property','Renovation Project','Citizenship','Company Closure','Correction of vital statistics','Family Registration','Obtain Family Records Copies from GR','Recognition of Court Decision in GR','Registration of foreign divorce in GR','Authentication of the docs','Death Registration','Draft of Proxy 3rd Party','Revokation of POA','Translation','Golden Visa','Incorporation of a business in Greece','Letter for Negotiation Settlement','Property Status Report','Representation in Canada','Will in GR'],
 taskCats:['ACCOUNTING','APPOINTMENT BOOKING','BANKING','COMMUNICATION','DOCUMENT REQUEST','EVALUATION','SALE','TAXATION','UPDATE','UTILITIES','VISIT'],
 docCats:['Uncategorized','IR','Banking','DIKASTIKA','DOCS for Acceptance','Diaxeirisi-DEH-NERO-ASFALEIA-KOINOXRHSTA','EMAIL','Exoda','Forologika','GENERAL','KTHMATOLOGIO','Lixiarhika','NOK','NTC','PENSION','PISTOPOIITIKA DIKASTHRIWN','POA','Passports- IDs','REAL ESTATE','Registrations','SYMVOLAIO','Topografika Diagrammata','Translations','UTILITY BILLS','WILL'],
 professions:['Accountant','BANKING EMPLOYEE','Civil Engineer','Cleaner','Contractor-Renovations','Lawyer','Moving Company','Notary Public'],
 insurers:['e-ΕΦΚΑ (ΙΚΑ-ΕΤΑΜ)','e-ΕΦΚΑ (ΟΑΕΕ)','e-ΕΦΚΑ (ΟΓΑ)','e-ΕΦΚΑ (Δημόσιο)','ΝΑΤ','CPP – Canada Pension Plan','OAS – Old Age Security','QPP – Québec Pension Plan','Social Security (USA)'],
 banks:[{id:'BANK001',n:'CIBC',country:'CANADA',code:'010',swift:'CIBCCATT',on:true},{id:'BANK002',n:'Toronto Dominion',country:'CANADA',code:'004',swift:'TDOMCATTTOR',on:true},{id:'BANK003',n:'Εθνική Τράπεζα της Ελλάδος',country:'GREECE',code:'011',swift:'ETHNGRAAXXX',on:true},{id:'BANK004',n:'Εθνική Κτηματική Τράπεζα της Ελλάδος',country:'GREECE',code:'642',swift:'ETHNEGCAXXX',on:true}],
 geo:{CANADA:{'ONTARIO (ON)':['TORONTO','SCARBOROUGH','NORTH YORK','MISSISSAUGA','MARKHAM','RICHMOND HILL','LONDON','WATERLOO','BINBROOK','LUCAN'],'QUEBEC (QC)':['MONTREAL','LAVAL'],'BRITISH COLUMBIA (BC)':['VANCOUVER'],'ALBERTA (AB)':['CALGARY','EDMONTON']},
  USA:{'NEW YORK (NY)':['ASTORIA','NEW YORK'],'ILLINOIS (IL)':['CHICAGO']},
  GREECE:{'ΑΤΤΙΚΗ':['ΑΘΗΝΑ','ΝΕΑ ΣΜΥΡΝΗ','ΓΛΥΦΑΔΑ','ΒΥΡΩΝΑΣ'],'ΜΕΣΣΗΝΙΑ':['ΚΑΛΑΜΑΤΑ','ΜΕΣΣΗΝΗ'],'ΘΕΣΣΑΛΟΝΙΚΗ':['ΘΕΣΣΑΛΟΝΙΚΗ','ΚΑΛΑΜΑΡΙΑ'],'ΛΑΚΩΝΙΑ':['ΣΠΑΡΤΗ'],'ΑΡΚΑΔΙΑ':['ΤΡΙΠΟΛΗ']},
  CYPRUS:{'ΛΕΥΚΩΣΙΑ':['ΛΕΥΚΩΣΙΑ']},AUSTRALIA:{'VICTORIA (VIC)':['MELBOURNE']},PHILIPPINES:{'METRO MANILA':['MANILA']},'PUERTO RICO':{'SAN JUAN':['SAN JUAN']}},
 marital:['Single','Married','Divorced','Widowed','Separated','Civil partnership'],
 prio:['Low','Normal','High','Urgent'],
 reliab:['Low','Medium','High'],
 propType:['Apartment','House','Land','Plot','Store','Other'],
 propStatus:['Empty','Rented'],
 propMarket:['Sale','Own','ShortTerm','LongTerm'],
 passAuth:['Passport Canada','U.S. Department of State','Ελληνική Αστυνομία · Διεύθυνση Διαβατηρίων','Προξενείο της Ελλάδας στο Τορόντο','Προξενείο της Ελλάδας στο Μόντρεαλ'],
 idAuth:['Τ.Α. Καλαμάτας','Τ.Α. Νέας Σμύρνης','Τ.Α. Καλαμαριάς','Τ.Α. Αθηνών'],
 off:{}
};
/* the 8 places an original document can be (Ultima document status) */
const LOC={sto_ath:['Sent to Athens','Στάλθηκε στην Αθήνα'],rin_ath:['Received in Athens','Παραλήφθηκε στην Αθήνα'],sto_tor:['Sent to Toronto','Στάλθηκε στο Τορόντο'],rin_tor:['Received in Toronto','Παραλήφθηκε στο Τορόντο'],sto_mtl:['Sent to Montreal','Στάλθηκε στο Μόντρεαλ'],rin_mtl:['Received in Montreal','Παραλήφθηκε στο Μόντρεαλ'],sto_cli:['Sent to client','Στάλθηκε στον πελάτη'],rfr_cli:['Received from client','Παραλήφθηκε από τον πελάτη']};
const LIFE=[['created',['Created','Άνοιξε']],['assigned',['Assigned','Ανατέθηκε']],['inprogress',['In progress','Σε εξέλιξη']],['completed',['Completed','Ολοκληρώθηκε']],['settled',['Settled','Εξοφλήθηκε / έκλεισε']],['abandoned',['Abandoned','Εγκαταλείφθηκε']]];
const ROLEMAP=[['Admin','Διαχειριστής · τα πάντα','admin'],['Supervisor','Όλες οι υποθέσεις','all'],['Superuser','Βάσει γραφείου / ειδικότητας','office / acct']];
const DEFCAT={inh:['Acceptance of Inheritance'],tax:['Taxation'],re:['Sale of Property'],tr:['Translation'],bank:['Issuance of AFM','Opening of Bank Account'],imm:['Representation in Canada']};
const OFFC={Toronto:'TOR',Montreal:'MTL','New York':'NYC',Athens:'ATH',Thessaloniki:'SKG',Nicosia:'NIC'};

/* ---------------- small helpers ---------------- */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const E=(en,el)=>T(en,el,en);
const L2=a=>E(a[0],a[1]);
const day=n=>ICS.day(n);
const iso=ts=>{const d=new Date(ts);d.setHours(12);return d.toISOString().slice(0,10)};
const dTo=s=>s?Math.round((new Date(s+'T12:00')-new Date(day(0)+'T12:00'))/864e5):null;
const dF=s=>s?new Date(s+'T12:00').toLocaleDateString(loc(),{day:'2-digit',month:'2-digit',year:'numeric'}):'—';
const getP=(o,p)=>p.split('.').reduce((a,k)=>a==null?a:a[k],o);
const setP=(o,p,v)=>{const ks=p.split('.'),last=ks.pop();let a=o;ks.forEach(k=>{if(a[k]==null)a[k]=/^\d+$/.test(k)?[]:{};a=a[k]});a[last]=v};
const seq=k=>{S.seq=S.seq||{};S.seq[k]=(S.seq[k]||0)+1;return S.seq[k]};
const pad=(n,w)=>String(n).padStart(w,'0');
const md=k=>(S.md&&S.md[k])||MD[k];
const active=k=>md(k).filter(x=>!((S.md.off||{})[k]||[]).includes(x));
const uName=id=>U[id]?.n||id||'—';
const opt=(list,v,blank)=>{const l=[...list];if(v&&!l.includes(v))l.push(v);return (blank!==false?`<option value="">—</option>`:'')+l.map(x=>`<option ${x===v?'selected':''}>${esc(x)}</option>`).join('')};
const expPill=s=>{const n=dTo(s);if(n==null)return '';if(n<0)return `<span class="pill red">${E('expired','έληξε')}</span>`;if(n<=7)return `<span class="pill red">⏳ ${n} ${E('days','μέρες')}</span>`;if(n<=30)return `<span class="pill amber">⏳ ${n} ${E('days','μέρες')}</span>`;return ''};
const caseClients=k=>k.cl.map(x=>C(x[0])).filter(Boolean);
const rr=()=>{const v=$('#view'),y=v.scrollTop;render();v.scrollTop=y};
const printBtn=()=>`<button class="btn l" onclick="window.print()">🖨 ${E('Print / PDF','Εκτύπωση / PDF')}</button>`;
let curM=null;
const M=(title,body,fn)=>{openM(`<h2>${title}<button type="button" data-uxclose aria-label="close">×</button></h2>${body}`);$$('#modal [data-uxclose]').forEach(b=>b.onclick=()=>{closeAll();curM=null;rr()});bindUX($('#modal'));curM=fn||null};

/* ---------------- field definitions (Ultima name last) ---------------- */
/* type: ro text email tel date num bool area sel:<list> dl:<list> geo0 geo1:<countryPath> geo2:<countryPath>:<provPath> user */
const CLIENT=[
 ['basic','👤',['Basic information','Βασικά στοιχεία'],[
  ['code',['Client ID','Κωδικός πελάτη'],'ro','Client ID'],['first',['Name','Όνομα'],'text','Name'],['last',['Surname','Επώνυμο'],'text','Surname'],
  ['grFirst',['Name in Greek','Όνομα (ελληνικά)'],'text','GrName'],['grLast',['Surname in Greek','Επώνυμο (ελληνικά)'],'text','GrSurname'],
  ['occupation',['Occupation','Επάγγελμα'],'text','Occupation'],['lang',['Language','Γλώσσα'],'text',''],['src',['Source','Πηγή'],'text','']]],
 ['contact','☎',['Contact','Επικοινωνία'],[
  ['em.0',['E-mail','E-mail'],'email','E-mail'],['ph.0',['Mobile 1','Κινητό 1'],'tel','Cell phone 1 / Mobile 1'],['ph.1',['Mobile 2','Κινητό 2'],'tel','Cell phone 2 / Mobile 2'],
  ['tel1',['Phone 1','Τηλέφωνο 1'],'tel','Telephone 1 / Phone 1'],['tel2',['Phone 2','Τηλέφωνο 2'],'tel','Telephone 2 / Phone 2']]],
 ['loc','📍',['Address','Διεύθυνση'],[
  ['country',['Country','Χώρα'],'geo0','Country'],['province',['Province / region','Επαρχία / νομός'],'geo1:country','Province'],['city',['City','Πόλη'],'geo2:country:province','City'],
  ['addr',['Address','Διεύθυνση'],'text','Address'],['zip',['ZIP / postal code','Τ.Κ. / Postal code'],'text','ZIP / PC'],['off',['ICS office','Γραφείο ICS'],'sel:offices','']]],
 ['pers','🪪',['Personal','Προσωπικά'],[
  ['dob',['Date of birth','Ημ. γέννησης'],'date','Birth Date'],['pob',['Place of birth','Τόπος γέννησης'],'text','Birth Place'],
  ['father',['Father’s full name','Ονοματεπώνυμο πατέρα'],'text','Father fullname'],['mother',['Mother’s full name','Ονοματεπώνυμο μητέρας'],'text','Mother fullname'],
  ['marital',['Marital status','Οικογ. κατάσταση'],'sel:marital','Marital Status'],['retired',['Retired','Συνταξιούχος'],'bool','Retired'],['deceased',['Deceased','Απεβίωσε'],'bool','Deceased']]],
 ['tax','🧾',['Tax','Φορολογικά'],[
  ['afm',['Greek AFM','ΑΦΜ'],'text','AFM'],['taxOffice',['Tax office (ΔΟΥ)','ΔΟΥ'],'text','Tax office'],['tin',['TIN / SIN','TIN / SIN'],'text','TIN / SIN'],['amka',['AMKA','ΑΜΚΑ'],'text','AMKA'],
  ['taxMgmt',['Tax management by ICS','Φορολογική διαχείριση από ICS'],'bool','Tax Management'],['taxRepOn',['Tax representation','Φορολογική εκπροσώπηση'],'bool','Tax Representation'],
  ['taxRep',['Tax representative','Φορολογικός εκπρόσωπος'],'area','Tax Representative']]],
 ['pass','🛂',['Passport & Greek ID','Διαβατήριο & ταυτότητα'],[
  ['pass.country',['Passport country','Χώρα διαβατηρίου'],'geo0','Passport Country'],['pass.no',['Passport number','Αρ. διαβατηρίου'],'text','Passport Number'],
  ['pass.issue',['Issued','Έκδοση'],'date','Passport Issue Date'],['pass.exp',['Expires','Λήξη'],'date','Passport Expire Date'],['pass.auth',['Issuing authority','Αρχή έκδοσης'],'dl:passAuth','Passport Issuance Authority'],
  ['idno',['Greek ID number','Αρ. ταυτότητας (ΑΔΤ)'],'text','Police ID / GR ID Number'],['grid.auth',['ID issuing authority','Αρχή έκδοσης ΑΔΤ'],'dl:idAuth','GR ID Issuance Authority'],['grid.issue',['ID issued','Έκδοση ΑΔΤ'],'date','GR ID Issue Date']]],
 ['pen','🏛',['Pensions','Συντάξεις'],[
  ['pen1.country',['Pension 1 · country','Σύνταξη 1 · χώρα'],'geo0','Pension Country 1'],['pen1.carrier',['Pension 1 · fund','Σύνταξη 1 · φορέας'],'dl:insurers','Insurance Carrier 1 / Public Insurance 1'],['pen1.info',['Pension 1 · details','Σύνταξη 1 · στοιχεία'],'text','Pension Info 1'],
  ['pen2.country',['Pension 2 · country','Σύνταξη 2 · χώρα'],'geo0','Pension Country 2'],['pen2.carrier',['Pension 2 · fund','Σύνταξη 2 · φορέας'],'dl:insurers','Insurance Carrier 2 / Public Insurance 2'],['pen2.info',['Pension 2 · details','Σύνταξη 2 · στοιχεία'],'text','Pension Info 2']]],
 ['sys','⚙',['Record','Εγγραφή'],[
  ['active',['Active','Ενεργός'],'bool','Active'],['createdBy',['Created by','Δημιουργήθηκε από'],'user-ro','User'],['createdAt',['Created on','Ημ. δημιουργίας'],'ro-date','Created'],['note',['Notes','Σημειώσεις'],'area','Notes']]]
];
const CASEF=[['id',['Case ID','Κωδικός'],'ro','Project ID'],['t',['Title','Τίτλος'],'text','Title'],['fileCode',['File code','Κωδικός φακέλου'],'text','File Code'],['own',['Consultant','Υπεύθυνος'],'user','Consultant'],['off',['Office','Γραφείο'],'sel:offices',''],['deadline',['Deadline','Προθεσμία'],'date','Deadline'],['tax',['Taxation project','Φορολογική υπόθεση'],'bool','Taxation'],['info',['Details','Λεπτομέρειες'],'area','Details'],['notes',['Notes','Σημειώσεις'],'area','Notes']];
const DOCF=[['id',['Document ID','Κωδικός'],'ro','Document ID'],['n',['Title','Τίτλος'],'text','Title'],['cat',['Category','Κατηγορία'],'sel:docCats','Category'],['valid',['Valid until','Ισχύει έως'],'date','Valid until'],['orig',['Original','Πρωτότυπο'],'bool','Original'],['traf',['Travels between offices','Διακινείται μεταξύ γραφείων'],'bool','Trafficable'],['notes',['Notes','Σημειώσεις'],'area','Notes']];
const PROPF=[['id',['Property ID','Κωδικός'],'ro','Property ID'],['a',['Description','Περιγραφή'],'text','Description'],['type',['Type','Τύπος'],'sel:propType','Type'],['k',['KAEK / title ref.','ΚΑΕΚ / στοιχεία τίτλου'],'text',''],['sh',['Shares','Ποσοστά'],'text',''],
 ['country',['Country','Χώρα'],'geo0','Country'],['province',['Region','Νομός / επαρχία'],'geo1:country','Province'],['city',['City','Πόλη'],'geo2:country:province','City'],['loc',['Location / address','Τοποθεσία / διεύθυνση'],'text','Location'],['year',['Construction year','Έτος κατασκευής'],'num','Construction Year'],
 ['status',['Status','Κατάσταση'],'sel:propStatus','Status'],['market',['Market','Αγορά'],'sel:propMarket','Market'],['broker',['Broker','Μεσίτης'],'text','Broker'],['value',['Value (€)','Αξία (€)'],'num','Value of property'],['active',['Active','Ενεργό'],'bool','Active'],['notes',['Notes','Σημειώσεις'],'area','Notes']];
const CONF=[['n',['Full name','Ονοματεπώνυμο'],'text','Full name'],['father',['Father’s full name','Ονοματεπώνυμο πατέρα'],'text','Father fullname'],['mother',['Mother’s full name','Ονοματεπώνυμο μητέρας'],'text','Mother fullname'],['conn',['Connection','Σχέση με την υπόθεση'],'text','Connection'],
 ['city',['City','Πόλη'],'text','City'],['addr',['Address','Διεύθυνση'],'text','Address'],['em',['E-mail','E-mail'],'email','E-mail'],['prof',['Profession','Επάγγελμα'],'sel:professions','Profession'],['tel',['Telephone','Τηλέφωνο'],'tel','Telephone'],['cell',['Mobile','Κινητό'],'tel','Cell phone'],
 ['rel',['Reliability','Αξιοπιστία'],'sel:reliab','Reliability'],['pro',['Linked professional','Συνεργάτης στο ευρετήριο'],'pro','Professional'],['active',['Active','Ενεργή'],'bool','Active'],['notes',['Notes','Σημειώσεις'],'area','Notes']];
const PROF=[['id',['Professional ID','Κωδικός'],'ro','Professional ID'],['n',['Full name','Ονοματεπώνυμο'],'text','Full name'],['prof',['Profession','Επάγγελμα'],'sel:professions','Profession'],['city',['City','Πόλη'],'text','City'],['addr',['Address','Διεύθυνση'],'text','Address'],
 ['em',['E-mail','E-mail'],'email','E-mail'],['tel',['Telephone','Τηλέφωνο'],'tel','Telephone'],['cell',['Mobile','Κινητό'],'tel','Cell phone'],['afm',['AFM','ΑΦΜ'],'text','AFM'],['bank',['Bank details','Τραπεζικά στοιχεία'],'text','Bank details'],['rel',['Reliability','Αξιοπιστία'],'sel:reliab','Reliability'],['active',['Active','Ενεργός'],'bool','Active'],['notes',['Notes','Σημειώσεις'],'area','Notes']];
const CASHF=[['id',['Entry ID','Κωδικός'],'ro','Accounting ID'],['c',['Case','Υπόθεση'],'case','Project'],['country',['Country','Χώρα'],'geo0','Country'],['date',['Transaction date','Ημερομηνία'],'date','Transaction date'],['u',['Consultant','Σύμβουλος'],'user','Consultant'],['kind',['Kind','Είδος'],'sel:cashKinds','Type / Kind'],['amt',['Amount (€)','Ποσό (€)'],'num','Amount expense / Amount payment'],['reason',['Reason','Αιτιολογία'],'area','Reason']];
const BACCF=[['id',['Account ID','Κωδικός'],'ro',''],['cl',['Client','Πελάτης'],'client','Client'],['bank',['Bank','Τράπεζα'],'bank','Bank'],['no',['Account number','Αρ. λογαριασμού'],'text','Account number'],['branch',['Branch number','Κατάστημα'],'text','Branch number'],['iban',['IBAN','IBAN'],'text','IBAN'],['on',['Account is active','Ενεργός λογαριασμός'],'bool','Account is active']];
const TAXF=[['id',['Taxation ID','Κωδικός'],'ro','Taxation ID'],['use',['Tax use','Αντικείμενο'],'text','Tax use'],['cl',['Client','Πελάτης'],'client','Client'],['u',['Consultant','Σύμβουλος'],'user','Consultant'],['deadline',['Deadline','Προθεσμία'],'date','Deadline'],['declared',['Declared','Υποβλήθηκε'],'bool','Declared'],['ddate',['Declaration date','Ημ. υποβολής'],'date','Declaration date'],['comment',['Comment','Σχόλιο'],'area','Comment']];
const TASKX=[['cat',['Category','Κατηγορία'],'sel:taskCats','Task Category'],['prio',['Priority','Προτεραιότητα'],'sel:prio','Priority'],['effort',['Effort (hours)','Χρόνος (ώρες)'],'num','Effort Time']];
const LISTS={offices:()=>Object.keys(OFF),cashKinds:()=>['Expense','Payment']};

/* ---------------- seed + keep every record complete ---------------- */
function seed(){
 const cl=(id,o)=>{const c=C(id);if(c)Object.assign(c,o)};
 cl('c1',{first:'Eleni',last:'Papas',grFirst:'Ελένη',grLast:'Παπά',nameGr:'Ελένη Παπά',occupation:'Retired teacher',country:'CANADA',province:'ONTARIO (ON)',city:'SCARBOROUGH',addr:'45 Example Crescent',zip:'M1B 2K4',tel1:'+1 416 555 0140',pob:'Kalamata, Greece',father:'Georgios Papas',mother:'Panagiota Papa',marital:'Widowed',retired:true,taxOffice:'ΔΟΥ Καλαμάτας',tin:'SIN 046 454 286',taxMgmt:true,taxRepOn:true,taxRep:'ICS Hellas · Athens office (authorisation on file)',
  pass:{country:'CANADA',no:'HP 000142',issue:'2016-12-14',exp:day(11),auth:'Passport Canada'},idno:'AK 123456',grid:{auth:'Τ.Α. Καλαμάτας',issue:'1981-05-20'},pen1:{country:'CANADA',carrier:'CPP – Canada Pension Plan',info:'CPP + OAS, monthly'},pen2:{country:'GREECE',carrier:'e-ΕΦΚΑ (ΙΚΑ-ΕΤΑΜ)',info:'Survivor pension (late husband)'}});
 cl('c2',{first:'Nikos',last:'Papas',grFirst:'Νικόλαος',grLast:'Παπάς',occupation:'Engineer',country:'CANADA',province:'ONTARIO (ON)',city:'MISSISSAUGA',addr:'12 Sample Road',zip:'L5B 1A1',pob:'Kalamata, Greece',father:'Georgios Papas',mother:'Panagiota Papa',marital:'Married',tin:'SIN 130 692 544',pass:{country:'CANADA',no:'HL 008811',issue:'2016-12-21',exp:day(18),auth:'Passport Canada'}});
 cl('c3',{first:'Sophie',last:'Dimas',occupation:'Nurse',country:'CANADA',province:'QUEBEC (QC)',city:'LAVAL',addr:'800 rue Exemple',zip:'H7V 3Y4',marital:'Single',pass:{country:'CANADA',no:'GA 552100',issue:'2021-03-02',exp:'2031-03-02',auth:'Passport Canada'}});
 cl('c4',{first:'Kostas',last:'Laskaris',grFirst:'Κωνσταντίνος',grLast:'Λάσκαρης',occupation:'Restaurant owner',country:'CANADA',province:'ONTARIO (ON)',city:'TORONTO',addr:'300 Danforth Ave',zip:'M4K 1N6',pob:'Thessaloniki, Greece',father:'Ioannis Laskaris',mother:'Sofia Laskari',marital:'Married',taxOffice:'ΔΟΥ Καλαμαριάς',tin:'SIN 527 113 909',taxMgmt:true,taxRepOn:true,taxRep:'ICS Hellas · Thessaloniki office',
  pass:{country:'GREECE',no:'AN 0920123',issue:'2021-12-07',exp:day(4),auth:'Προξενείο της Ελλάδας στο Τορόντο'},idno:'AI 554433',grid:{auth:'Τ.Α. Καλαμαριάς',issue:'1990-02-11'}});
 cl('c5',{first:'Andreas',last:'Mavros',country:'USA',province:'NEW YORK (NY)',city:'ASTORIA',addr:'32-75 Example St',zip:'11103',marital:'Single',pass:{country:'USA',no:'566100223',issue:'2019-06-01',exp:'2029-06-01',auth:'U.S. Department of State'}});
 cl('c6',{first:'Ioanna',last:'Kosta',grFirst:'Ιωάννα',grLast:'Κώστα',occupation:'Graphic designer',country:'GREECE',province:'ΑΤΤΙΚΗ',city:'ΑΘΗΝΑ',addr:'Οδός Παραδείγματος 10',zip:'105 52',marital:'Single',taxOffice:'ΔΟΥ Α’ Αθηνών',amka:'08089912345',idno:'AM 765432',grid:{auth:'Τ.Α. Αθηνών',issue:'2017-09-01'}});
 cl('c7',{first:'Maria',last:'Laskari',grFirst:'Μαρία',grLast:'Λάσκαρη',occupation:'Pharmacist',country:'GREECE',province:'ΘΕΣΣΑΛΟΝΙΚΗ',city:'ΚΑΛΑΜΑΡΙΑ',addr:'Οδός Παραδείγματος 4',zip:'551 33',father:'Ioannis Laskaris',mother:'Sofia Laskari',marital:'Married',taxOffice:'ΔΟΥ Καλαμαριάς',idno:'AE 112233',grid:{auth:'Τ.Α. Καλαμαριάς',issue:'1988-04-02'},pen1:{country:'GREECE',carrier:'e-ΕΦΚΑ (ΟΑΕΕ)',info:'Insured, not retired'}});
 const k=(id,o)=>{const c=K(id);if(c)Object.assign(c,o);return c};
 const h=n=>Date.now()-n*3600e3;
 const a=k('ICS-2418',{fileCode:'TOR/002418/06-2026',cats:['Acceptance of Inheritance','Taxation','Inherited Bank Account','Property Management'],tax:true,deadline:day(38),life:{created:iso(h(900)),assigned:iso(h(880)),inprogress:iso(h(700))},notes:'Heirs prefer video calls on Thursdays.',fx:0.92,
  contacts:[{id:'CON001',n:'Dimitris Kalogeropoulos',conn:'Lawyer for the acceptance (Kalamata)',city:'ΚΑΛΑΜΑΤΑ',addr:'Αριστομένους 1',em:'d.kalogeropoulos@example.com',prof:'Lawyer',tel:'+30 2721 000000',cell:'+30 694 000 0001',rel:'High',pro:'PRO001',active:true,notes:''},
   {id:'CON002',n:'Vasiliki Papa',father:'Georgios Papas',conn:'Aunt · keeps the house keys',city:'ΚΑΛΑΜΑΤΑ',em:'',prof:'',tel:'',cell:'+30 697 000 0002',rel:'Medium',active:true}],
  bank:[{acc:'BCA001',cl:'c1',notes:'Inherited deposit account of the deceased · to be transferred to the heirs'}]});
 if(a){a.docs.push({n:'Certificate of non-publication of a will',s:'rec',by:'mk',d:h(140),cat:'PISTOPOIITIKA DIKASTHRIWN',valid:day(6),orig:true,traf:true,loc:'rin_ath',locLog:[['mk',h(140),'rin_ath']]},{n:'Certificate of no renunciation of inheritance',s:'rec',by:'mk',d:h(130),cat:'PISTOPOIITIKA DIKASTHRIWN',valid:day(24),orig:true,traf:true,loc:'sto_tor',locLog:[['mk',h(129),'rin_ath'],['mk',h(20),'sto_tor']]});
  const sd=(n,o)=>{const d=a.docs.find(x=>x.n===n);if(d)Object.assign(d,o)};
  sd('Death certificate.pdf',{cat:'Lixiarhika',orig:true,loc:'rin_ath',locLog:[['mk',h(400),'rin_ath']]});
  sd('Will (notarised).pdf',{cat:'WILL',orig:true,loc:'rin_tor',locLog:[['mm',h(500),'rfr_cli'],['mm',h(450),'sto_ath'],['mk',h(330),'rin_ath'],['mk',h(260),'sto_tor'],['mm',h(200),'rin_tor']]});
  sd('Family status certificate',{cat:'Lixiarhika',valid:'',traf:true});
  sd('Power of attorney · Eleni.pdf',{cat:'POA',orig:true,loc:'rin_ath',locLog:[['mm',h(900),'sto_ath'],['mk',h(800),'rin_ath']]});
  a.props.forEach((p,i)=>Object.assign(p,i===0?{type:'House',country:'GREECE',province:'ΜΕΣΣΗΝΙΑ',city:'ΚΑΛΑΜΑΤΑ',loc:'Οδός Παραδείγματος 22',year:1978,status:'Empty',market:'Own',value:145000,cls:['c1','c2']}:{type:'Land',country:'GREECE',province:'ΜΕΣΣΗΝΙΑ',city:'ΚΑΛΑΜΑΤΑ',loc:'Θέση Παράδειγμα',status:'Empty',market:'Sale',value:38000,broker:'ICS Real Estate',cls:['c1','c2']}))}
 k('ICS-2422',{fileCode:'TOR/002422/11-2026',cats:['Taxation'],tax:true,deadline:day(20),life:{created:iso(h(48)),assigned:iso(h(47))}});
 k('ICS-2425',{fileCode:'MTL/002425/11-2026',cats:['Translation','Authentication of the docs'],life:{created:iso(h(20)),assigned:iso(h(20)),inprogress:iso(h(18))}});
 const re=k('ICS-2427',{fileCode:'SKG/002427/09-2026',cats:['Sale of Property','Title Search','Property Management'],deadline:day(55),life:{created:iso(h(300)),assigned:iso(h(299)),inprogress:iso(h(250))},fx:0.92,
  contacts:[{id:'CON003',n:'Aikaterini Stavrou',conn:'Notary for the sale contract',city:'ΘΕΣΣΑΛΟΝΙΚΗ',em:'a.stavrou@example.com',prof:'Notary Public',tel:'+30 2310 000000',cell:'',rel:'High',pro:'PRO002',active:true},{id:'CON004',n:'Nikos Varvaresos',conn:'Engineer · energy certificate & legalisation',city:'ΘΕΣΣΑΛΟΝΙΚΗ',prof:'Civil Engineer',cell:'+30 697 000 0004',rel:'High',pro:'PRO003',active:true}]});
 if(re){re.docs.forEach(d=>{if(/Title deed/i.test(d.n))Object.assign(d,{cat:'SYMVOLAIO',orig:false,traf:false})});re.docs.push({n:'Ktimatologio extract (Κτηματολόγιο)',s:'rec',by:'gt',d:h(90),cat:'KTHMATOLOGIO',valid:day(19),orig:true,traf:false,loc:'',locLog:[]});
  re.props.forEach(p=>Object.assign(p,{type:'Apartment',country:'GREECE',province:'ΘΕΣΣΑΛΟΝΙΚΗ',city:'ΚΑΛΑΜΑΡΙΑ',loc:'Οδός Παραδείγματος 4, 3ος όροφος',year:1996,status:'Rented',market:'Sale',broker:'ICS Real Estate',value:168000,cls:['c4','c7']}))}
 k('ICS-2430',{fileCode:'NYC/002430/10-2026',cats:['Issuance of AFM','Opening of Bank Account'],life:{created:iso(h(70)),assigned:iso(h(70)),inprogress:iso(h(60))},bank:[{acc:'BCA003',cl:'c5',notes:'New account opened by ICS'}]});
 k('ICS-2436',{fileCode:'TOR/002436/08-2026',cats:['Representation in Canada'],life:{created:iso(h(120)),assigned:iso(h(119)),inprogress:iso(h(100))}});
 /* finished cases, so statistics have history */
 const old=(id,t,type,off,own,cl,cats,cr,co,se,extra)=>{if(K(id))return;S.cases.push(Object.assign({id,t,type,off,own,st:TYPES[type].steps.length-1,cl,props:[],docs:[],info:'',portal:{on:false,msgs:[]},log:[[own,Date.now()-co*864e5,'Case completed.'],[own,Date.now()-cr*864e5,'Case opened.']],cats,tax:cats.includes('Taxation'),life:{created:day(-cr),assigned:day(-cr+1),inprogress:day(-cr+3),completed:day(-co),settled:se?day(-se):''},deadline:''},extra||{}))};
 old('ICS-2301','Certified translation · 3 pages','tr','Montreal','md',[['c3','Applicant']],['Translation'],140,131,128);
 old('ICS-2288','Parental grant · Sparti','inh','Athens','ag',[['c6','Owner']],['Parental Grant','Taxation'],260,150,140);
 old('ICS-2315','AMKA & AFM issuance','bank','New York','mm',[['c5','Applicant']],['AMKA Issuance','Issuance of AFM'],120,61,55);
 old('ICS-2340','Greek tax declaration 2025','tax','Thessaloniki','gt',[['c7','Owner']],['Taxation'],200,156,150);
 old('ICS-2352','E9 correction · Kalamata','tax','Toronto','sr',[['c1','Owner']],['Taxation','Property Status Report'],95,30,0);
 [['ICS-2301','Deliver certified translation',3],['ICS-2288','Sign parental grant at notary',4],['ICS-2288','Pay transfer tax',1.5],['ICS-2315','Book AMKA appointment',1],['ICS-2340','File E1',2.5],['ICS-2352','Submit E9 correction',2]].forEach(([c,t,e],i)=>S.tasks.push({id:S.nid++,t,k:'act',c,from:K(c).own,to:K(c).own,due:K(c).life.completed,done:true,at:Date.now()-90*864e5,cm:[],effort:e}));
 S.pros=[{id:'PRO001',n:'Dimitris Kalogeropoulos',prof:'Lawyer',city:'ΚΑΛΑΜΑΤΑ',addr:'Αριστομένους 1',em:'d.kalogeropoulos@example.com',tel:'+30 2721 000000',cell:'+30 694 000 0001',afm:'000000001',bank:'GR16 0110 1250 0000 0001 2300 695',rel:'High',active:true,notes:'Fast with acceptances in Messinia.'},
  {id:'PRO002',n:'Aikaterini Stavrou',prof:'Notary Public',city:'ΘΕΣΣΑΛΟΝΙΚΗ',em:'a.stavrou@example.com',tel:'+30 2310 000000',cell:'+30 694 000 0002',afm:'000000002',bank:'',rel:'High',active:true},
  {id:'PRO003',n:'Nikos Varvaresos',prof:'Civil Engineer',city:'ΘΕΣΣΑΛΟΝΙΚΗ',cell:'+30 697 000 0004',afm:'000000003',rel:'High',active:true},
  {id:'PRO004',n:'Vasiliki Ioannou',prof:'Accountant',city:'ΑΘΗΝΑ',em:'v.ioannou@example.com',cell:'+30 694 000 0005',afm:'000000004',rel:'Medium',active:true},
  {id:'PRO005',n:'Theodoros Kapsalis',prof:'Contractor-Renovations',city:'ΚΑΛΑΜΑΤΑ',cell:'+30 697 000 0006',rel:'Medium',active:true,notes:'Quote for roof repair pending.'},
  {id:'PRO006',n:'Hellas Movers',prof:'Moving Company',city:'ΘΕΣΣΑΛΟΝΙΚΗ',tel:'+30 2310 000001',rel:'Low',active:false}];
 S.bacc=[{id:'BCA001',cl:'c1',bank:'BANK003',no:'123/456789-01',branch:'130',iban:'GR96 0110 1300 0000 1234 5678 901',on:true},{id:'BCA002',cl:'c1',bank:'BANK001',no:'00012-345678',branch:'00012',iban:'',on:true},{id:'BCA003',cl:'c5',bank:'BANK003',no:'130/998877-02',branch:'130',iban:'GR41 0110 1300 0000 9988 7700 2',on:true}];
 S.cash=[{id:'CASH0001',c:'ICS-2418',country:'GREECE',date:day(-12),u:'ag',kind:'Expense',amt:5,reason:'Παράβολο ΤΑΧΔΙΚ · πιστοποιητικό μη δημοσίευσης διαθήκης'},{id:'CASH0002',c:'ICS-2418',country:'GREECE',date:day(-9),u:'mk',kind:'Expense',amt:43,reason:'Έντυπο οφειλής για μεταγραφή αποδοχής'},{id:'CASH0003',c:'ICS-2418',country:'CANADA',date:day(-8),u:'mm',kind:'Expense',amt:38.5,reason:'Courier Athens → Toronto · original certificates'},{id:'CASH0004',c:'ICS-2418',country:'CANADA',date:day(-30),u:'mm',kind:'Payment',amt:800,reason:'Client advance for expenses'},{id:'CASH0005',c:'ICS-2427',country:'GREECE',date:day(-6),u:'gt',kind:'Expense',amt:60,reason:'Bank commission · search at the land registry'},{id:'CASH0006',c:'ICS-2427',country:'GREECE',date:day(-3),u:'el',kind:'Expense',amt:120,reason:'Energy certificate (ΠΕΑ) · engineer fee'},{id:'CASH0007',c:'ICS-2430',country:'GREECE',date:day(-2),u:'sr',kind:'Expense',amt:9.5,reason:'Certified copy · Taxisnet registration'}];
 S.taxp=[{id:'TAX0001',use:'Income (E1) · tax year 2026',cl:'c4',u:'sr',deadline:'2027-07-15',declared:false,ddate:'',comment:'Rental income from Kalamaria.'},{id:'TAX0002',use:'E9 correction 2014–2026',cl:'c1',u:'sr',deadline:day(25),declared:false,ddate:'',comment:'Waiting for the new law to pass.'},{id:'TAX0003',use:'Income (E1) · tax year 2025',cl:'c7',u:'sr',deadline:'2026-07-15',declared:true,ddate:'2026-06-30',comment:''}];
 S.ann=[{id:1,by:'sr',at:Date.now()-2*864e5,t:'Tax declarations 2027 · deadlines',b:'Submissions open 15/03/2027 and close 15/07/2027. Start collecting T4s and rent receipts now.'},{id:2,by:'sr',at:Date.now()-3*864e5,t:'Vehicle tax 2027',b:'Vehicle tax notices are out. Deadline to pay: 31/12/2026.'},{id:3,by:'ag',at:Date.now()-20*864e5,t:'Wills · Athens notaries on strike',b:'Athens notaries continue to abstain from publishing wills until the next general meeting. Plan acceptances accordingly.'}];
 S.tasks.forEach(t=>{t.effort=t.effort??({1:1,2:0.5,3:0.5,4:2,5:3,6:1,7:0.5,8:2}[t.id]??'');if(t.id===3)t.prio='High';if(t.id===4)t.prio='High'});
}
const guessCat=n=>/death|θαν|birth|γέννησ|family|οικογ/i.test(n)?'Lixiarhika':/will|διαθήκ/i.test(n)?'WILL':/attorney|πληρεξ|poa/i.test(n)?'POA':/e1|e9|t4|tax|φορολ|income/i.test(n)?'Forologika':/title|deed|συμβόλ/i.test(n)?'SYMVOLAIO':/passport|διαβατ|id\b|ταυτότ/i.test(n)?'Passports- IDs':/translat|μετάφρ|degree/i.test(n)?'Translations':/bank|τράπεζ|iban/i.test(n)?'Banking':'Uncategorized';
let UPCAT='';
function ensure(){
 if(!S||!S.clients)return;
 if(!S.md){S.md=JSON.parse(JSON.stringify(MD))}
 Object.keys(MD).forEach(k=>{if(S.md[k]==null)S.md[k]=JSON.parse(JSON.stringify(MD[k]))});
 if(!S.uxSeed){S.uxSeed=1;try{seed()}catch(e){console.warn(e)}}
 ['pros','bacc','cash','taxp','ann'].forEach(k=>S[k]=S[k]||[]);
 S.clients.forEach(c=>{
  if(!c.code)c.code='CLI'+pad(100+seq('cli'),4);
  if(c.first==null){const p=String(c.n||'').trim().split(/\s+/);c.first=p[0]||'';c.last=p.slice(1).join(' ')}
  ['pass','grid','pen1','pen2'].forEach(k=>c[k]=c[k]||{});c.ph=c.ph||[];c.em=c.em||[];
  if(c.active==null)c.active=true;if(c.createdBy==null)c.createdBy=c.by||'mm';if(!c.createdAt)c.createdAt=iso(Date.now()-((c.id.charCodeAt(1)||1)*97)*3600e3);
  if(!c.country&&c.off){c.country={Toronto:'CANADA',Montreal:'CANADA','New York':'USA',Athens:'GREECE',Thessaloniki:'GREECE',Nicosia:'CYPRUS'}[c.off]||''}
  c.x=c.x||{}});
 S.cases.forEach(k=>{
  k.cats=k.cats||[...(DEFCAT[k.type]||[])];if(k.tax==null)k.tax=k.type==='tax';
  k.life=k.life||{created:iso(Date.now()-3*864e5)};if(!k.fileCode)k.fileCode=`${OFFC[k.off]||'ICS'}/${pad(String(k.id).replace(/\D/g,'')||seq('file'),6)}/${k.life.created.slice(5,7)}-${k.life.created.slice(0,4)}`;
  k.contacts=k.contacts||[];k.bank=k.bank||[];if(k.fx==null)k.fx=0.92;if(k.notes==null)k.notes='';if(k.deadline==null)k.deadline='';
  k.docs.forEach(d=>{if(!d.id)d.id='DOC'+pad(17400+seq('doc'),5);if(!d.cat)d.cat=UPCAT||guessCat(d.n);if(d.loc==null)d.loc='';d.locLog=d.locLog||[];if(d.orig==null)d.orig=false;if(d.traf==null)d.traf=true;if(d.valid==null)d.valid='';d.cls=d.cls||[]});
  k.props.forEach(p=>{if(!p.id)p.id='PROP'+pad(seq('prop'),4);if(p.active==null)p.active=true;p.cls=p.cls||k.cl.map(x=>x[0])})});
 S.tasks.forEach(t=>{if(!t.cat)t.cat={doc:'DOCUMENT REQUEST',call:'COMMUNICATION',upd:'UPDATE'}[t.k]||({tax:'TAXATION',bank:'BANKING',re:'SALE'}[K(t.c)?.type])||'COMMUNICATION';if(!t.prio)t.prio='Normal';if(t.effort==null)t.effort=''});
 expiryNotifs();
}
/* Ultima: passport_expiring / document_expiring at 30 and 7 days */
function expiryNotifs(){
 S.uxN=S.uxN||{};const add=(key,to,txt,g)=>{if(S.uxN[key])return;S.uxN[key]=1;S.notif.unshift({to,at:Date.now(),text:txt,go:g,read:false})};
 S.clients.forEach(c=>{const n=dTo(c.pass?.exp);if(n==null||n<0||n>30)return;const w=n<=7?7:30,own=S.cases.find(k=>k.cl.some(x=>x[0]===c.id))?.own||'mm';
  add(`p:${c.id}:${c.pass.exp}:${w}`,own,[`Passport of ${c.n} (${c.code}) expires in ${n} days`,`Το διαβατήριο του/της ${c.n} (${c.code}) λήγει σε ${n} μέρες`],['client',c.id])});
 S.cases.forEach(k=>k.docs.forEach(d=>{const n=dTo(d.valid);if(n==null||n<0||n>30)return;const w=n<=7?7:30;
  add(`d:${d.id}:${d.valid}:${w}`,k.own,[`“${d.n}” (${d.id}) expires in ${n} days · ${k.id}`,`«${d.n}» (${d.id}) λήγει σε ${n} μέρες · ${k.id}`],['case',k.id])}));
}

/* ---------------- field renderer + one binder for everything ---------------- */
const OBJ={cl:id=>C(id),k:id=>K(id),pro:id=>S.pros.find(x=>x.id===id),tx:id=>S.taxp.find(x=>x.id===id),cash:id=>S.cash.find(x=>x.id===id),bacc:id=>S.bacc.find(x=>x.id===id),
 doc:id=>{const [c,d]=id.split('~');return K(c)?.docs.find(x=>x.id===d)},prop:id=>{const [c,p]=id.split('~');return K(c)?.props.find(x=>x.id===p)},con:id=>{const [c,p]=id.split('~');return K(c)?.contacts.find(x=>x.id===p)},
 bl:id=>{const [c,i]=id.split('~');return K(c)?.bank[+i]},task:id=>S.tasks.find(x=>String(x.id)===id)};
function input(kind,id,o,f){
 const [p,lab,ty]=f,v=getP(o,p),key=`data-ux="${kind}|${id}|${p}|${ty}"`;
 if(ty==='ro')return `<span class="ux-ro">${esc(v||'—')}</span>`;
 if(ty==='ro-date')return `<span class="ux-ro">${dF(v)}</span>`;
 if(ty==='user-ro')return `<span class="ux-ro">${esc(uName(v))}</span>`;
 if(ty==='bool')return `<button type="button" class="sw ${v?'on':''}" ${key} aria-label="${esc(L2(lab))}"></button>`;
 if(ty==='area')return `<textarea ${key} rows="2">${esc(v)}</textarea>`;
 if(ty==='date')return `<span class="ux-dt"><input type="date" ${key} value="${esc(v||'')}">${/exp|valid|deadline/.test(p)?expPill(v):''}</span>`;
 if(ty==='num')return `<input type="number" step="any" ${key} value="${esc(v??'')}">`;
 if(ty==='user')return `<select ${key}>${opt([],'',true).slice(0,0)}${Object.entries(U).map(([uid,u])=>`<option value="${uid}" ${uid===v?'selected':''}>${esc(u.n)} · ${offN(u.off)}</option>`).join('')}</select>`;
 if(ty==='client')return `<select ${key}><option value="">—</option>${S.clients.map(c=>`<option value="${c.id}" ${c.id===v?'selected':''}>${esc(c.n)} · ${c.code}</option>`).join('')}</select>`;
 if(ty==='case')return `<select ${key}><option value="">—</option>${S.cases.map(c=>`<option value="${c.id}" ${c.id===v?'selected':''}>${c.id} · ${esc(c.t)}</option>`).join('')}</select>`;
 if(ty==='bank')return `<select ${key}><option value="">—</option>${md('banks').map(b=>`<option value="${b.id}" ${b.id===v?'selected':''}>${esc(b.n)} · ${b.country}</option>`).join('')}</select>`;
 if(ty==='pro')return `<select ${key}><option value="">—</option>${S.pros.map(x=>`<option value="${x.id}" ${x.id===v?'selected':''}>${esc(x.n)} · ${esc(x.prof)}</option>`).join('')}</select>`;
 if(ty.startsWith('sel:')){const k=ty.slice(4),list=LISTS[k]?LISTS[k]():active(k);return `<select ${key}>${opt(list,v)}</select>`}
 if(ty.startsWith('dl:')){const k=ty.slice(3);return `<input list="uxdl-${k}" ${key} value="${esc(v||'')}"><datalist id="uxdl-${k}">${active(k).map(x=>`<option value="${esc(x)}">`).join('')}</datalist>`}
 if(ty==='geo0')return `<select ${key}>${opt(Object.keys(md('geo')),v)}</select>`;
 if(ty.startsWith('geo1:')){const cp=ty.split(':')[1],g=md('geo')[getP(o,cp)]||{};return `<select ${key}>${opt(Object.keys(g),v)}</select>`}
 if(ty.startsWith('geo2:')){const [,cp,pp]=ty.split(':'),g=(md('geo')[getP(o,cp)]||{})[getP(o,pp)]||[];return `<select ${key}>${opt(g,v)}</select>`}
 return `<input type="${ty==='email'?'email':ty==='tel'?'tel':'text'}" ${key} value="${esc(v??'')}">`;
}
const kv=(kind,id,o,defs)=>`<dl class="kv ux-kv">${defs.map(f=>`<dt>${esc(L2(f[1]))}</dt><dd>${input(kind,id,o,f)}</dd>`).join('')}</dl>`;
const RR=/^(first|last|grFirst|grLast|pass\.exp|valid|deadline|country|province|pass\.country|pen\d\.country|active|deceased|retired|declared|tax|kind|amt|c|cl|bank|own|cat|prof|type|status|market|orig|traf|t|n|on|loc)$/;
function bindUX(root){
 (root||document).querySelectorAll('[data-ux]').forEach(el=>{
  const fire=()=>{const [kind,id,p,ty]=el.dataset.ux.split('|'),o=OBJ[kind]&&OBJ[kind](id);if(!o)return;
   let v=ty==='bool'?!getP(o,p):el.value;if(ty==='num')v=el.value===''?'':+el.value;
   setP(o,p,v);
   if(kind==='cl'){if(p==='first'||p==='last')o.n=`${o.first||''} ${o.last||''}`.trim();if(p==='grFirst'||p==='grLast')o.nameGr=`${o.grFirst||''} ${o.grLast||''}`.trim();if(p==='country'){o.province='';o.city=''}if(p==='province')o.city=''}
   if(p==='country'&&kind==='prop'){o.province='';o.city=''}
   audit(`${kind==='cl'?'Client '+o.n:kind==='k'?o.id:(o.id||kind)} · ${p} edited`);save();
   const inModal=!!el.closest('#modal');
   if(inModal){rr();if(RR.test(p)&&curM)curM()}else if(RR.test(p)||ty==='bool')rr();
   toast(E('Saved','Αποθηκεύτηκε'))};
  if(el.classList.contains('sw'))el.onclick=fire;else el.onchange=fire});
}

/* ---------------- styles ---------------- */
const st=document.createElement('style');st.textContent=`
.ctabs{flex-wrap:wrap;overflow:visible}
.ux-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(340px,1fr));gap:14px;align-items:start}
.ux-kv{grid-template-columns:150px 1fr;align-items:center}
.ux-kv dd{min-width:0}
.ux-kv input:not([type=date]),.ux-kv select{box-shadow:inset 0 -1px 0 rgba(15,21,18,.09);border-radius:6px 6px 0 0}
.ux-kv select,.ux-kv textarea,.ux-kv input[type=date],.ux-kv input[type=number]{width:100%;border:0;padding:5px 6px;margin:-4px -6px;border-radius:6px;background:transparent;font:500 14px/1.3 var(--f);color:var(--ink);min-width:0}
.ux-kv textarea{resize:vertical;background:#f7f6f1;margin:0;padding:8px}
.ux-kv select:hover,.ux-kv input:hover{background:#f4f3ee}
.ux-kv .sw{display:block}
.ux-ro{color:var(--muted);font-weight:600;letter-spacing:.02em}
.ux-dt{display:flex;gap:6px;align-items:center}
.ux-dt input{flex:1}
.ux-sec h3 .ic{width:26px;height:26px;border-radius:8px;background:var(--lime2);display:inline-grid;place-items:center;font-size:14px;margin-right:8px}
.ux-sec h3 span:first-child{display:flex;align-items:center}
.ux-alert{display:flex;gap:10px;align-items:center;padding:12px 14px;border-radius:12px;background:#fff4e0;color:#7a4a00;margin-bottom:12px;font-weight:500}
.ux-alert.red{background:#fde7dc;color:var(--red)}
.ux-dl{display:flex;flex-wrap:wrap;gap:5px;margin-top:6px}
.ux-cats{display:flex;flex-wrap:wrap;gap:6px}
.ux-cats button{padding:7px 10px;border-radius:999px;box-shadow:inset 0 0 0 1px var(--line);font:600 12.5px/1 var(--f);background:#fff;color:#47524b}
.ux-cats button.on{background:var(--ink);color:#fff;box-shadow:none}
.ux-life{display:grid;grid-template-columns:repeat(6,1fr);gap:6px}
.ux-life>div{padding:10px;border-radius:10px;border-top:4px solid #dddcd4;background:#fafaf6}
.ux-life>div.on{border-color:var(--lime);background:#fff}
.ux-life>div.cur{border-color:var(--ink)}
.ux-life>div.ab{border-color:var(--red)}
.ux-life b{display:block;font-size:12.5px;margin-bottom:6px}
.ux-life input{width:100%;border:0;background:transparent;font:500 12.5px var(--f);padding:2px 0}
.ux-doc{display:flex;flex-wrap:wrap;gap:5px;margin-top:5px;align-items:center}
.ux-doc .linkb{font-size:12.5px}
.ux-loc{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:6px 0 4px}
.ux-loc button{padding:8px 6px;border-radius:9px;box-shadow:inset 0 0 0 1px var(--line);font:600 12px/1.2 var(--f);background:#fff;text-align:left}
.ux-loc button.on{background:var(--ink);color:#fff;box-shadow:none}
.ux-tl{display:grid;gap:0;margin-top:8px}
.ux-tl div{display:grid;grid-template-columns:14px 1fr auto;gap:10px;padding:7px 0;border-top:1px dashed var(--line);font-size:13px;align-items:center}
.ux-tl div:first-child{border-top:0}
.ux-tl i{width:10px;height:10px;border-radius:50%;background:var(--lime)}
.ux-tl div:first-child i{background:var(--ink)}
.ux-cal{display:grid;grid-template-columns:repeat(7,1fr);border-top:1px solid var(--line);border-left:1px solid var(--line)}
.ux-cal>div{min-height:92px;border-right:1px solid var(--line);border-bottom:1px solid var(--line);padding:5px;font-size:12px;display:flex;flex-direction:column;gap:3px;min-width:0}
.ux-cal>div.out{background:#fafaf6;color:#b3b8b2}
.ux-cal>div.today{background:#f6f9e4}
.ux-cal>.hd{min-height:0;font:700 11px/1 var(--f);text-transform:uppercase;letter-spacing:.06em;color:var(--muted);padding:8px 6px;background:#fafaf6}
.ux-ev{display:block;text-align:left;font:600 11px/1.25 var(--f);color:#fff;padding:3px 6px;border-radius:5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;width:100%}
.ux-leg{display:flex;flex-wrap:wrap;gap:12px;font-size:12.5px;color:var(--muted);margin:2px 0 10px}
.ux-leg i{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:5px;vertical-align:-1px}
.e-case{background:#2f6fd6}.e-task{background:#8a4fc7}.e-tax{background:#1f9e8f}.e-d30{background:#e08a1e}.e-d7{background:#c43c2a}.e-pass{background:#d4a017}.e-appt{background:#7f9a00}
.ux-ann{padding:12px 0;border-top:1px solid var(--line)}.ux-ann:first-of-type{border-top:0}
.ux-ann b{display:block}.ux-ann p{margin:4px 0;font-size:13.5px}
.ux-exp{display:grid;grid-template-columns:1fr auto;gap:8px;padding:9px 0;border-top:1px solid var(--line);font-size:13.5px;cursor:pointer;align-items:center}.ux-exp:first-of-type{border-top:0}
.ux-map td{vertical-align:top}.ux-map code{font:12px ui-monospace,Consolas,monospace;background:#f1f0ea;padding:2px 5px;border-radius:5px}
.ux-ok{color:var(--green);font-weight:700}
.ux-stat{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-bottom:14px}
.ux-stat .card{padding:14px 16px}.ux-stat b{display:block;font:600 28px/1.1 var(--f)}.ux-stat small{color:var(--muted)}
.ux-tabs{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px}
.ux-chips{display:flex;flex-wrap:wrap;gap:4px}
.ux-li{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px 2px;border-top:1px solid var(--line)}.ux-li:first-child{border-top:0}
.ux-li.off span{color:#b3b8b2;text-decoration:line-through}
.ux-sum{display:flex;gap:16px;flex-wrap:wrap;font-size:13.5px;margin:8px 0 2px}
.ux-note{font-size:12.5px;color:var(--muted);margin-top:8px}
@media(max-width:900px){.ux-life{grid-template-columns:repeat(3,1fr)}.ux-stat{grid-template-columns:1fr 1fr}.ux-loc{grid-template-columns:1fr 1fr}.ux-kv{grid-template-columns:120px 1fr}}
@media print{.side,.top,.burger,.flt,.ctabs,.tip,.toast,.btn,.back{display:none!important}.app,.main,.view{display:block!important;height:auto!important;overflow:visible!important}body{background:#fff}.card{box-shadow:none;border:1px solid #ddd}}
`;document.head.appendChild(st);

/* ---------------- client: full card in tabs ---------------- */
let CLT='card',CLTid=null;
function vClientX(){const c=C(R.id);if(!c)return go('clients');if(CLTid!==c.id){CLT='card';CLTid=c.id}
 const cs=S.cases.filter(k=>k.cl.some(x=>x[0]===c.id)),docs=cs.flatMap(k=>k.docs.map(d=>[k,d])),props=cs.flatMap(k=>k.props.filter(p=>(p.cls||[]).includes(c.id)).map(p=>[k,p])),acc=S.bacc.filter(b=>b.cl===c.id),cash=S.cash.filter(x=>cs.some(k=>k.id===x.c)),inv=S.invoices.filter(i=>cs.some(k=>k.id===i.c)),tx=S.taxp.filter(x=>x.cl===c.id);
 const TB=[['card','☺',E('Client card','Καρτέλα'),''],['cases','▣',E('Cases','Υποθέσεις'),cs.length],['props','🏠',E('Properties','Ακίνητα'),props.length||''],['docs','📄',E('Documents','Έγγραφα'),docs.length||''],['bank','🏦',E('Bank accounts','Τράπεζες'),acc.length||''],['acct','€',E('Accounting & tax','Λογιστικά & φορολογικά'),(cash.length+inv.length+tx.length)||'']];
 const n=dTo(c.pass?.exp),alert=n!=null&&n<=30?`<div class="ux-alert ${n<=7?'red':''}">🛂 ${n<0?E('Passport expired on','Το διαβατήριο έληξε στις'):E('Passport expires on','Το διαβατήριο λήγει στις')} <b>${dF(c.pass.exp)}</b>${n>=0?` · ${n} ${E('days left','μέρες ακόμα')}`:''}. ${E('Ask the client for the new one before signing anything.','Ζητήστε το νέο από τον πελάτη πριν από οποιαδήποτε υπογραφή.')}</div>`:'';
 let body='';
 if(CLT==='card')body=`${alert}<div class="ux-g">${CLIENT.map(([k,ic,t,fs])=>`<div class="card box ux-sec"><h3><span><span class="ic">${ic}</span>${esc(L2(t))}</span></h3>${kv('cl',c.id,c,fs)}</div>`).join('')}${Object.keys(c.x||{}).length?`<div class="card box ux-sec"><h3><span><span class="ic">⇄</span>${E('Other fields from Ultima','Άλλα πεδία από το Ultima')}</span></h3><dl class="kv">${Object.entries(c.x).map(([k,v])=>`<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl></div>`:''}</div>`;
 if(CLT==='cases')body=`<div class="card box"><div style="display:grid;gap:8px">${cs.map(k=>`<button class="chip" data-case="${k.id}"><span><b>${k.id} · ${esc(k.t)}</b><small>${esc(k.fileCode)} · ${roleN(k.cl.find(x=>x[0]===c.id)[1])} · ${lifeNow(k)[1]} · ${esc(k.cats.join(', '))}</small></span>${typeP(k.type)}</button>`).join('')||`<div class="empty">${E('Not on any case yet.','Σε καμία υπόθεση.')}</div>`}</div><div style="margin-top:12px"><button class="btn g s" id="uxNc">+ ${E('New case','Νέα υπόθεση')}</button></div></div>`;
 if(CLT==='props')body=`<div class="ux-g">${props.map(([k,p])=>propCard(k,p)).join('')||`<div class="card empty">${E('No properties linked to this client.','Κανένα ακίνητο συνδεδεμένο με τον πελάτη.')}</div>`}</div>`;
 if(CLT==='docs')body=`<div class="card scroll">${docTable(docs)}</div><div class="card box" style="margin-top:14px"><h3>${E('Made from templates','Από πρότυπα')}<button class="btn l s" id="ndoc3">📄 ${E('New document','Νέο έγγραφο')}</button></h3>${window.DG?(DG.GD().filter(g=>g.cl===c.id).map(g=>DG.gdRow(g)).join('')||`<div class="muted">—</div>`):''}</div>`;
 if(CLT==='bank')body=`<div class="card box"><h3>${E('Client bank accounts','Τραπεζικοί λογαριασμοί πελάτη')}<button class="btn l s" id="uxAcc">+ ${E('Account','Λογαριασμός')}</button></h3>${acc.map(b=>accRow(b)).join('')||`<div class="muted">${E('No accounts.','Κανένας λογαριασμός.')}</div>`}</div>
  <div class="card box" style="margin-top:14px"><h3>${E('Accounts used on cases','Λογαριασμοί σε υποθέσεις')}</h3>${cs.flatMap(k=>k.bank.map((b,i)=>[k,b,i])).filter(([,b])=>b.cl===c.id).map(([k,b])=>`<div class="tr" style="grid-template-columns:1fr auto;cursor:default"><div><b>${k.id} · ${esc(k.t)}</b><div class="meta">${esc(accLabel(b.acc))} · ${esc(b.notes||'')}</div></div><button class="pill" data-case="${k.id}">${k.id}</button></div>`).join('')||`<div class="muted">—</div>`}</div>`;
 if(CLT==='acct')body=`<div class="grid2"><div class="card box"><h3>${E('Invoices','Τιμολόγια')}</h3>${inv.map(i=>`<div class="tr" style="grid-template-columns:1fr auto;cursor:default"><div><b>${esc(i.desc)}</b><div class="meta">${i.id} · ${i.c}</div></div><div style="text-align:right"><b>${money(i.amt,i.cur)}</b><br><span class="pill ${i.st==='paid'?'green':'amber'}">${i.st==='paid'?E('Paid','Πληρώθηκε'):E('Due','Ανεξόφλητο')}</span></div></div>`).join('')||`<div class="muted">—</div>`}</div>
  <div class="card box"><h3>${E('Tax declarations','Φορολογικές δηλώσεις')}<button class="btn l s" id="uxTx">+</button></h3>${tx.map(x=>`<div class="tr" style="grid-template-columns:1fr auto" data-tx="${x.id}"><div><b>${esc(x.use)}</b><div class="meta">${x.id} · ${uName(x.u)} · ${E('deadline','προθεσμία')} ${dF(x.deadline)}</div></div><span class="pill ${x.declared?'green':'amber'}">${x.declared?E('Declared','Υποβλήθηκε')+' '+dF(x.ddate):E('Pending','Εκκρεμεί')}</span></div>`).join('')||`<div class="muted">—</div>`}</div></div>
  <div class="card box" style="margin-top:14px"><h3>${E('Case expenses & payments','Έξοδα & πληρωμές υποθέσεων')}</h3>${cashTable(cash)}</div>`;
 const flags=`${c.deceased?`<span class="pill red">✝ ${E('Deceased','Απεβίωσε')}</span>`:''}${c.retired?`<span class="pill">${E('Retired','Συνταξιούχος')}</span>`:''}${c.active===false?`<span class="pill red">${E('Inactive','Ανενεργός')}</span>`:''}${c.taxMgmt?`<span class="pill green">${E('Tax management','Φορολογική διαχείριση')}</span>`:''}`;
 $('#view').innerHTML=`<button class="back" data-go="clients">← ${E('Clients','Πελάτες')}</button>
 <div class="dh"><div class="who"><span class="av" style="background:#5b6b16;width:52px;height:52px;font-size:17px">${ini(c.n)}</span><div><h1>${esc(c.n)}${c.nameGr?` <span class="muted" style="font-weight:500;font-size:18px">· ${esc(c.nameGr)}</span>`:''}</h1><div class="sub"><span class="pill">${esc(c.code)}</span><span class="pill">${offN(c.off)}</span>${c.city?`<span class="pill">📍 ${esc(c.city)}${c.country?', '+esc(c.country):''}</span>`:''}<span class="pill">${esc(c.lang||'')}</span>${flags}</div></div></div>
 <div style="display:flex;gap:8px;flex-wrap:wrap">${c.ph[0]?`<a class="btn l" href="tel:${c.ph[0].replace(/\s/g,'')}">📞 ${E('Call','Κλήση')}</a>`:''}${c.em[0]?`<a class="btn l" href="mailto:${c.em[0]}">✉ Email</a>`:''}<button class="btn l" id="ndoc">📄 ${E('New document','Νέο έγγραφο')}</button><button class="btn g" id="nc">+ ${E('New case','Νέα υπόθεση')}</button></div></div>
 <div class="ctabs">${TB.map(([k,ic,l,n])=>`<button class="${CLT===k?'on':''}" data-clt="${k}"><span>${ic}</span>${l}${n!==''?`<em>${n}</em>`:''}</button>`).join('')}</div>${body}`;
 bindCommon();bindUX($('#view'));bindRows();
 $$('[data-clt]').forEach(b=>b.onclick=()=>{CLT=b.dataset.clt;vClientX()});
 const nd=()=>window.DG&&DG.pickClientFor?DG.pickClientFor(c.id):window.DG&&DG.newDoc('auth',c.id);
 const on=(id,fn)=>{const e=$('#'+id);if(e)e.onclick=fn};
 on('ndoc',nd);on('ndoc3',nd);on('nc',()=>newCase(c.id));on('uxNc',()=>newCase(c.id));
 on('uxAcc',()=>{const b={id:'BCA'+pad(S.bacc.length+1+seq('bacc'),3),cl:c.id,bank:'',no:'',branch:'',iban:'',on:true};S.bacc.push(b);save();accModal(b.id,true)});
 on('uxTx',()=>{const x={id:'TAX'+pad(S.taxp.length+1+seq('tax'),4),use:'',cl:c.id,u:S.me,deadline:'',declared:false,ddate:'',comment:''};S.taxp.push(x);save();txModal(x.id,true)});
 $$('#view [data-gd]').forEach(b=>b.onclick=()=>DG.openSaved(b.dataset.gd));
}
const accLabel=id=>{const b=S.bacc.find(x=>x.id===id);if(!b)return id||'—';const bk=md('banks').find(x=>x.id===b.bank);return `${bk?bk.n:'—'} · ${b.no||'—'}${b.iban?' · '+b.iban:''}`};
const accRow=b=>{const bk=md('banks').find(x=>x.id===b.bank);return `<div class="tr" style="grid-template-columns:30px 1fr auto" data-acc="${b.id}"><span>🏦</span><div><b>${esc(bk?bk.n:E('Bank not set','Χωρίς τράπεζα'))}</b><div class="meta">${b.id} · ${E('Account','Λογ.')} ${esc(b.no||'—')} · ${E('Branch','Κατ.')} ${esc(b.branch||'—')}${b.iban?' · '+esc(b.iban):''}</div></div><span class="pill ${b.on?'green':''}">${b.on?E('Active','Ενεργός'):E('Inactive','Ανενεργός')}</span></div>`};

/* ---------------- documents: where is the original ---------------- */
const locPill=d=>d.loc?`<span class="pill ${/^rin|^rfr/.test(d.loc)?'green':'blue'}">📍 ${esc(L2(LOC[d.loc]))}</span>`:'';
const docMeta=d=>`<span class="pill">${esc(d.cat)}</span>${locPill(d)}${d.orig?`<span class="pill lime">★ ${E('Original','Πρωτότυπο')}</span>`:''}${d.traf?'':`<span class="pill">${E('Stays in office','Μένει στο γραφείο')}</span>`}${d.valid?`<span class="pill ${dTo(d.valid)<=7?'red':dTo(d.valid)<=30?'amber':''}">${E('valid until','ισχύει έως')} ${dF(d.valid)}</span>`:''}`;
function docTable(rows){return `<table class="tbl"><thead><tr><th>${E('Document','Έγγραφο')}</th><th class="hm">${E('Case','Υπόθεση')}</th><th class="hm">${E('Category','Κατηγορία')}</th><th>${E('Original is at','Πρωτότυπο')}</th><th class="hm">${E('Valid until','Ισχύει έως')}</th><th class="hm">${E('Status','Κατάσταση')}</th></tr></thead><tbody>${rows.map(([k,d])=>`<tr class="row" data-doc="${k.id}~${d.id}"><td><b>${esc(d.n)}</b><div class="muted" style="font-size:12px">${d.id}${d.orig?' · ★ '+E('original','πρωτότυπο'):''}</div></td><td class="hm"><span class="pill">${k.id}</span></td><td class="hm">${esc(d.cat)}</td><td>${locPill(d)||'<span class="muted">—</span>'}${d.locLog.length?`<div class="muted" style="font-size:12px;margin-top:3px">${dF(iso(d.locLog[d.locLog.length-1][1]))}</div>`:''}</td><td class="hm">${d.valid?dF(d.valid)+' '+expPill(d.valid):'—'}</td><td class="hm"><span class="pill ${DOCST[d.s]?.[3]||''}">${esc(DOCST[d.s]?tr(DOCST[d.s]):d.s)}</span></td></tr>`).join('')||`<tr><td colspan="6" class="empty">—</td></tr>`}</tbody></table>`}
function docModal(key){const o=OBJ.doc(key);if(!o)return;const [cid]=key.split('~'),k=K(cid);
 M(`📄 ${esc(o.n)}`,`<div class="muted" style="margin:-6px 0 12px">${k.id} · ${esc(k.t)}</div>
 <div style="font:600 12.5px var(--f);color:var(--muted);margin-bottom:4px">${E('Where is the original now? One click logs the move.','Πού είναι τώρα το πρωτότυπο; Ένα κλικ καταγράφει τη μετακίνηση.')}</div>
 <div class="ux-loc">${Object.entries(LOC).map(([kk,v])=>`<button type="button" data-loc="${kk}" class="${o.loc===kk?'on':''}">${esc(L2(v))}</button>`).join('')}</div>
 <div class="ux-tl">${[...o.locLog].reverse().map(l=>`<div><i></i><span><b>${esc(L2(LOC[l[2]]||[l[2],l[2]]))}</b> · ${esc(uName(l[0]))}</span><small class="muted">${new Date(l[1]).toLocaleString(loc(),{day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'})}</small></div>`).join('')||`<div><i></i><span class="muted">${E('No movements logged yet.','Καμία μετακίνηση ακόμα.')}</span><span></span></div>`}</div>
 <div style="margin-top:14px">${kv('doc',key,o,DOCF)}</div>
 <dl class="kv ux-kv" style="margin-top:8px"><dt>${E('Workflow status','Κατάσταση εργασίας')}</dt><dd><select id="uxDs">${Object.entries(DOCST).map(([kk,v])=>`<option value="${kk}" ${o.s===kk?'selected':''}>${esc(tr(v))}</option>`).join('')}</select></dd>
 <dt>${E('Clients on this document','Πελάτες του εγγράφου')}</dt><dd class="ux-chips">${caseClients(k).map(c=>`<button type="button" class="pill ${o.cls.includes(c.id)?'lime':''}" data-dcl="${c.id}">${o.cls.includes(c.id)?'✓ ':''}${esc(c.n)}</button>`).join('')}</dd></dl>`,()=>docModal(key));
 $$('#modal [data-loc]').forEach(b=>b.onclick=()=>{o.loc=b.dataset.loc;o.locLog.push([ME,Date.now(),o.loc]);k.log.unshift([ME,Date.now(),`${o.n}: ${LOC[o.loc][0]}`]);audit(`${k.id} · ${o.id} → ${LOC[o.loc][0]}`);save();rr();docModal(key);toast(E('Logged: ','Καταγράφηκε: ')+L2(LOC[o.loc]))});
 $('#uxDs').onchange=e=>{o.s=e.target.value;save();rr()};
 $$('#modal [data-dcl]').forEach(b=>b.onclick=()=>{const id=b.dataset.dcl;o.cls=o.cls.includes(id)?o.cls.filter(x=>x!==id):[...o.cls,id];save();docModal(key)});
}
let DF={q:'',cat:'',loc:'',exp:false};
function vDocs(){const all=S.cases.filter(canSee).flatMap(k=>k.docs.map(d=>[k,d]));
 const list=all.filter(([k,d])=>(!DF.q||(d.n+d.id+k.id+k.t).toLowerCase().includes(DF.q.toLowerCase()))&&(!DF.cat||d.cat===DF.cat)&&(!DF.loc||(DF.loc==='-'?!d.loc:d.loc===DF.loc))&&(!DF.exp||(d.valid&&dTo(d.valid)<=30)));
 const away=all.filter(([,d])=>/^sto_/.test(d.loc)).length,exp=all.filter(([,d])=>d.valid&&dTo(d.valid)>=0&&dTo(d.valid)<=30).length,orig=all.filter(([,d])=>d.orig).length;
 $('#view').innerHTML=`<div class="h1"><div><h1>${E('Documents & originals','Έγγραφα & πρωτότυπα')}</h1><p>${E('Every document of every case: category, expiry, and where the original paper is right now (Athens, Toronto, Montreal or the client).','Όλα τα έγγραφα όλων των υποθέσεων: κατηγορία, λήξη και πού βρίσκεται τώρα το πρωτότυπο (Αθήνα, Τορόντο, Μόντρεαλ ή πελάτης).')}</p></div>${printBtn()}</div>
 <div class="kp"><div class="card"><b>${all.length}</b><small>${E('documents','έγγραφα')}</small></div><div class="card"><b>${orig}</b><small>${E('originals on file','πρωτότυπα')}</small></div><div class="card"><b style="color:${away?'var(--blue)':''}">${away}</b><small>${E('originals in transit','πρωτότυπα σε μεταφορά')}</small></div><div class="card"><b style="color:${exp?'var(--amber)':''}">${exp}</b><small>${E('expire in 30 days','λήγουν σε 30 μέρες')}</small></div></div>
 <div class="flt"><input id="dq" placeholder="${E('Title, ID, case…','Τίτλος, κωδικός, υπόθεση…')}" value="${esc(DF.q)}"><select id="dc"><option value="">${E('All categories','Όλες οι κατηγορίες')}</option>${opt(md('docCats'),DF.cat,false)}</select><select id="dl"><option value="">${E('Anywhere','Οπουδήποτε')}</option><option value="-" ${DF.loc==='-'?'selected':''}>${E('No movement logged','Χωρίς μετακίνηση')}</option>${Object.entries(LOC).map(([k,v])=>`<option value="${k}" ${DF.loc===k?'selected':''}>${esc(L2(v))}</option>`).join('')}</select><label class="pill" style="cursor:pointer"><input type="checkbox" id="dx" ${DF.exp?'checked':''}> ${E('Expiring ≤ 30 days','Λήγουν ≤ 30 μέρες')}</label></div>
 <div class="card scroll">${docTable(list)}</div>`;
 $('#dq').oninput=e=>{DF.q=e.target.value;const p=e.target.selectionStart;vDocs();$('#dq').focus();$('#dq').setSelectionRange(p,p)};$('#dc').onchange=e=>{DF.cat=e.target.value;vDocs()};$('#dl').onchange=e=>{DF.loc=e.target.value;vDocs()};$('#dx').onchange=e=>{DF.exp=e.target.checked;vDocs()};
 bindRows();bindCommon()}

/* ---------------- properties ---------------- */
const propCard=(k,p)=>`<div class="card box" style="cursor:pointer" data-prop="${k.id}~${p.id}"><h3><span>🏠 ${esc(p.a)}</span><span class="pill">${esc(p.type||'—')}</span></h3><div class="muted" style="font-size:13px">${p.id} · ${k.id} · ${esc([p.city,p.province,p.country].filter(Boolean).join(', '))}</div><div class="ux-dl">${p.status?`<span class="pill ${p.status==='Rented'?'green':''}">${esc(p.status)}</span>`:''}${p.market?`<span class="pill blue">${esc(p.market)}</span>`:''}${p.value?`<span class="pill lime">€ ${(+p.value).toLocaleString(loc())}</span>`:''}${p.k?`<span class="pill">${esc(p.k)}</span>`:''}${p.sh?`<span class="pill">${esc(p.sh)}</span>`:''}</div></div>`;
function propModal(key,isNew){const o=OBJ.prop(key);if(!o)return;const [cid]=key.split('~'),k=K(cid);
 M(`🏠 ${isNew?E('New property','Νέο ακίνητο'):esc(o.a||E('Property','Ακίνητο'))}`,`<div class="muted" style="margin:-6px 0 12px">${k.id} · ${esc(k.t)}</div>${kv('prop',key,o,PROPF)}
 <dl class="kv ux-kv" style="margin-top:8px"><dt>${E('Linked clients','Συνδεδεμένοι πελάτες')}</dt><dd class="ux-chips">${caseClients(k).map(c=>`<button type="button" class="pill ${o.cls.includes(c.id)?'lime':''}" data-pcl="${c.id}">${o.cls.includes(c.id)?'✓ ':''}${esc(c.n)} · ${c.code}</button>`).join('')}</dd></dl>
 <div class="fm"><div class="acts"><button type="button" class="btn l" id="uxDel">${E('Delete','Διαγραφή')}</button><button type="button" class="btn g" data-uxclose>${E('Done','Έτοιμο')}</button></div></div>`,()=>propModal(key));
 $$('#modal [data-uxclose]').forEach(b=>b.onclick=()=>{closeAll();curM=null;rr()});
 $$('#modal [data-pcl]').forEach(b=>b.onclick=()=>{const id=b.dataset.pcl;o.cls=o.cls.includes(id)?o.cls.filter(x=>x!==id):[...o.cls,id];save();propModal(key)});
 $('#uxDel').onclick=()=>{if(!confirm(E('Delete this property?','Διαγραφή του ακινήτου;')))return;k.props=k.props.filter(x=>x!==o);audit(`${k.id} · property ${o.id} deleted`);save();closeAll();rr()}}
let PF={q:'',type:'',status:'',market:''};
function vProps(){const all=S.cases.filter(canSee).flatMap(k=>k.props.map(p=>[k,p]));
 const list=all.filter(([k,p])=>(!PF.q||(p.a+p.id+k.id+(p.city||'')+(p.k||'')).toLowerCase().includes(PF.q.toLowerCase()))&&(!PF.type||p.type===PF.type)&&(!PF.status||p.status===PF.status)&&(!PF.market||p.market===PF.market));
 const val=list.reduce((s,[,p])=>s+(+p.value||0),0);
 $('#view').innerHTML=`<div class="h1"><div><h1>${E('Properties','Ακίνητα')}</h1><p>${E('All properties on all cases, with type, status, market and value. Properties marked “Sale” can be published on the real-estate site.','Όλα τα ακίνητα όλων των υποθέσεων, με τύπο, κατάσταση, αγορά και αξία. Όσα είναι «Sale» μπορούν να βγουν στο site ακινήτων.')}</p></div>${printBtn()}</div>
 <div class="flt"><input id="pq" placeholder="${E('Description, KAEK, city…','Περιγραφή, ΚΑΕΚ, πόλη…')}" value="${esc(PF.q)}"><select id="pt"><option value="">${E('Any type','Κάθε τύπος')}</option>${opt(md('propType'),PF.type,false)}</select><select id="ps"><option value="">${E('Any status','Κάθε κατάσταση')}</option>${opt(md('propStatus'),PF.status,false)}</select><select id="pm"><option value="">${E('Any market','Κάθε αγορά')}</option>${opt(md('propMarket'),PF.market,false)}</select></div>
 <div class="card scroll"><table class="tbl"><thead><tr><th>${E('Property','Ακίνητο')}</th><th class="hm">${E('Case','Υπόθεση')}</th><th>${E('Type','Τύπος')}</th><th class="hm">${E('Location','Τοποθεσία')}</th><th class="hm">${E('Status','Κατάσταση')}</th><th class="hm">${E('Market','Αγορά')}</th><th>${E('Value','Αξία')}</th></tr></thead><tbody>${list.map(([k,p])=>`<tr class="row" data-prop="${k.id}~${p.id}"><td><b>${esc(p.a)}</b><div class="muted" style="font-size:12px">${p.id}${p.k?' · '+esc(p.k):''}${p.active===false?' · '+E('inactive','ανενεργό'):''}</div></td><td class="hm"><span class="pill">${k.id}</span></td><td>${esc(p.type||'—')}</td><td class="hm">${esc([p.city,p.province,p.country].filter(Boolean).join(', ')||'—')}</td><td class="hm">${esc(p.status||'—')}</td><td class="hm">${esc(p.market||'—')}</td><td>${p.value?'€ '+(+p.value).toLocaleString(loc()):'—'}</td></tr>`).join('')||`<tr><td colspan="7" class="empty">—</td></tr>`}</tbody></table></div>
 <div class="ux-sum"><span>${list.length} ${E('properties','ακίνητα')}</span><span>${E('Total value','Συνολική αξία')}: <b>€ ${val.toLocaleString(loc())}</b></span></div>`;
 $('#pq').oninput=e=>{PF.q=e.target.value;const p=e.target.selectionStart;vProps();$('#pq').focus();$('#pq').setSelectionRange(p,p)};$('#pt').onchange=e=>{PF.type=e.target.value;vProps()};$('#ps').onchange=e=>{PF.status=e.target.value;vProps()};$('#pm').onchange=e=>{PF.market=e.target.value;vProps()};
 bindRows();bindCommon()}

/* ---------------- professionals ---------------- */
let FF={q:'',prof:''};
function vPros(){const list=S.pros.filter(p=>(!FF.q||(p.n+p.id+(p.city||'')+(p.afm||'')).toLowerCase().includes(FF.q.toLowerCase()))&&(!FF.prof||p.prof===FF.prof));
 const used=id=>S.cases.filter(k=>k.contacts.some(x=>x.pro===id)).length;
 $('#view').innerHTML=`<div class="h1"><div><h1>${E('Professionals','Συνεργάτες')}</h1><p>${E('Lawyers, notaries, engineers, accountants and contractors ICS works with in Greece: reliability, AFM, bank details and the cases they are on.','Δικηγόροι, συμβολαιογράφοι, μηχανικοί, λογιστές και τεχνίτες με τους οποίους δουλεύει η ICS στην Ελλάδα: αξιοπιστία, ΑΦΜ, τραπεζικά και σε ποιες υποθέσεις συμμετέχουν.')}</p></div><div style="display:flex;gap:8px">${printBtn()}<button class="btn g" id="uxNp">+ ${E('Professional','Συνεργάτης')}</button></div></div>
 <div class="flt"><input id="fq" placeholder="${E('Name, city, AFM…','Όνομα, πόλη, ΑΦΜ…')}" value="${esc(FF.q)}"><select id="fp"><option value="">${E('All professions','Όλα τα επαγγέλματα')}</option>${opt(md('professions'),FF.prof,false)}</select></div>
 <div class="card scroll"><table class="tbl"><thead><tr><th>${E('Professional','Συνεργάτης')}</th><th>${E('Profession','Επάγγελμα')}</th><th class="hm">${E('City','Πόλη')}</th><th class="hm">${E('Reliability','Αξιοπιστία')}</th><th class="hm">AFM</th><th class="hm">${E('Bank details','Τραπεζικά')}</th><th>${E('Cases','Υποθέσεις')}</th></tr></thead><tbody>${list.map(p=>`<tr class="row" data-pro="${p.id}" style="${p.active===false?'opacity:.55':''}"><td><b>${esc(p.n)}</b><div class="muted" style="font-size:12px">${p.id} · ${esc(p.cell||p.tel||'')}</div></td><td><span class="pill">${esc(p.prof||'—')}</span></td><td class="hm">${esc(p.city||'—')}</td><td class="hm">${p.rel?`<span class="pill ${p.rel==='High'?'green':p.rel==='Low'?'red':'amber'}">${esc(p.rel)}</span>`:'—'}</td><td class="hm">${esc(p.afm||'—')}</td><td class="hm" style="font-size:12.5px">${esc(p.bank||'—')}</td><td>${used(p.id)||'—'}</td></tr>`).join('')||`<tr><td colspan="7" class="empty">—</td></tr>`}</tbody></table></div>`;
 $('#fq').oninput=e=>{FF.q=e.target.value;const p=e.target.selectionStart;vPros();$('#fq').focus();$('#fq').setSelectionRange(p,p)};$('#fp').onchange=e=>{FF.prof=e.target.value;vPros()};
 $('#uxNp').onclick=()=>{const p={id:'PRO'+pad(S.pros.length+1+seq('pro'),3),n:'',prof:'',city:'',rel:'',active:true};S.pros.unshift(p);save();proModal(p.id,true)};
 bindRows();bindCommon()}
function proModal(id,isNew){const o=OBJ.pro(id);if(!o)return;const on=S.cases.filter(k=>k.contacts.some(x=>x.pro===id));
 M(`🤝 ${isNew?E('New professional','Νέος συνεργάτης'):esc(o.n)}`,`${kv('pro',id,o,PROF)}<div class="ux-note">${E('On cases','Σε υποθέσεις')}: ${on.map(k=>`<button class="pill" data-case="${k.id}">${k.id}</button>`).join(' ')||'—'}</div>
 <div class="fm"><div class="acts"><button type="button" class="btn l" id="uxDel">${E('Delete','Διαγραφή')}</button><button type="button" class="btn g" data-uxclose>${E('Done','Έτοιμο')}</button></div></div>`,()=>proModal(id));
 $$('#modal [data-uxclose]').forEach(b=>b.onclick=()=>{closeAll();curM=null;rr()});$$('#modal [data-case]').forEach(b=>b.onclick=()=>{closeAll();go('case',b.dataset.case)});
 $('#uxDel').onclick=()=>{if(!confirm(E('Delete?','Διαγραφή;')))return;S.pros=S.pros.filter(x=>x!==o);save();closeAll();rr()}}

/* ---------------- accounting (case expenses / payments) ---------------- */
const eur=v=>new Intl.NumberFormat(loc(),{style:'currency',currency:'EUR'}).format(+v||0);
function cashTable(rows){const ex=rows.filter(x=>x.kind==='Expense').reduce((s,x)=>s+(+x.amt||0),0),pa=rows.filter(x=>x.kind==='Payment').reduce((s,x)=>s+(+x.amt||0),0);
 return `<div class="scroll"><table class="tbl"><thead><tr><th>${E('Entry','Εγγραφή')}</th><th class="hm">${E('Case','Υπόθεση')}</th><th class="hm">${E('Date','Ημ/νία')}</th><th class="hm">${E('Consultant','Σύμβουλος')}</th><th>${E('Expense','Έξοδο')}</th><th>${E('Payment','Πληρωμή')}</th></tr></thead><tbody>${rows.map(x=>`<tr class="row" data-cash="${x.id}"><td><b>${esc(x.reason||'—')}</b><div class="muted" style="font-size:12px">${x.id} · ${esc(x.country||'')}</div></td><td class="hm"><span class="pill">${x.c}</span></td><td class="hm">${dF(x.date)}</td><td class="hm">${esc(uName(x.u))}</td><td>${x.kind==='Expense'?eur(x.amt):''}</td><td>${x.kind==='Payment'?`<b style="color:var(--green)">${eur(x.amt)}</b>`:''}</td></tr>`).join('')||`<tr><td colspan="6" class="empty">${E('No entries.','Καμία εγγραφή.')}</td></tr>`}</tbody></table></div>
 <div class="ux-sum"><span>${E('Expenses','Έξοδα')}: <b>${eur(ex)}</b></span><span>${E('Payments','Πληρωμές')}: <b>${eur(pa)}</b></span><span>${E('Balance','Υπόλοιπο')}: <b style="color:${pa-ex<0?'var(--red)':'var(--green)'}">${eur(pa-ex)}</b></span></div>`}
function cashModal(id,isNew){const o=OBJ.cash(id);if(!o)return;
 M(`€ ${isNew?E('New accounting entry','Νέα λογιστική εγγραφή'):o.id}`,`${kv('cash',id,o,CASHF)}<div class="fm"><div class="acts"><button type="button" class="btn l" id="uxDel">${E('Delete','Διαγραφή')}</button><button type="button" class="btn g" data-uxclose>${E('Done','Έτοιμο')}</button></div></div>`,()=>cashModal(id));
 $$('#modal [data-uxclose]').forEach(b=>b.onclick=()=>{closeAll();curM=null;rr()});$('#uxDel').onclick=()=>{S.cash=S.cash.filter(x=>x!==o);save();closeAll();rr()}}
const newCash=c=>{const x={id:'CASH'+pad(S.cash.length+1+seq('cash'),4),c:c||'',country:'GREECE',date:day(0),u:S.me,kind:'Expense',amt:'',reason:''};S.cash.unshift(x);save();cashModal(x.id,true)};
let AF={from:'',to:'',c:'',kind:'',u:'',q:''};
function vCash(){const list=S.cash.filter(x=>(!AF.from||x.date>=AF.from)&&(!AF.to||x.date<=AF.to)&&(!AF.c||x.c===AF.c)&&(!AF.kind||x.kind===AF.kind)&&(!AF.u||x.u===AF.u)&&(!AF.q||(x.reason||'').toLowerCase().includes(AF.q.toLowerCase()))).sort((a,b)=>b.date.localeCompare(a.date));
 $('#view').innerHTML=`<div class="h1"><div><h1>${E('Case expenses & payments','Έξοδα & πληρωμές υποθέσεων')}</h1><p>${E('Fees, stamps, courier, commissions paid for each case, and advances received. Separate from invoices.','Παράβολα, χαρτόσημα, courier, προμήθειες που πληρώνονται για κάθε υπόθεση και προκαταβολές που εισπράττονται. Ξεχωριστά από τα τιμολόγια.')}</p></div><div style="display:flex;gap:8px">${printBtn()}<button class="btn g" id="uxNcash">+ ${E('Entry','Εγγραφή')}</button></div></div>
 <div class="flt"><input type="date" id="af" value="${AF.from}" title="${E('From','Από')}"><input type="date" id="at" value="${AF.to}" title="${E('To','Έως')}"><select id="ac"><option value="">${E('All cases','Όλες οι υποθέσεις')}</option>${S.cases.map(k=>`<option value="${k.id}" ${AF.c===k.id?'selected':''}>${k.id}</option>`).join('')}</select><select id="ak"><option value="">${E('Any kind','Κάθε είδος')}</option>${opt(['Expense','Payment'],AF.kind,false)}</select><select id="au"><option value="">${E('Any consultant','Κάθε σύμβουλος')}</option>${Object.entries(U).map(([id,u])=>`<option value="${id}" ${AF.u===id?'selected':''}>${esc(u.n)}</option>`).join('')}</select><input id="aq" placeholder="${E('Reason contains…','Αιτιολογία…')}" value="${esc(AF.q)}"></div>
 <div class="card box">${cashTable(list)}</div>`;
 [['af','from'],['at','to'],['ac','c'],['ak','kind'],['au','u']].forEach(([i,k])=>$('#'+i).onchange=e=>{AF[k]=e.target.value;vCash()});
 $('#aq').oninput=e=>{AF.q=e.target.value;const p=e.target.selectionStart;vCash();$('#aq').focus();$('#aq').setSelectionRange(p,p)};
 $('#uxNcash').onclick=()=>newCash(AF.c);bindRows();bindCommon()}

/* ---------------- tax declarations ---------------- */
function txModal(id,isNew){const o=OBJ.tx(id);if(!o)return;
 M(`🧾 ${isNew?E('New tax declaration','Νέα φορολογική δήλωση'):esc(o.use||o.id)}`,`${kv('tx',id,o,TAXF)}<div class="fm"><div class="acts"><button type="button" class="btn l" id="uxDel">${E('Delete','Διαγραφή')}</button><button type="button" class="btn g" data-uxclose>${E('Done','Έτοιμο')}</button></div></div>`,()=>txModal(id));
 $$('#modal [data-uxclose]').forEach(b=>b.onclick=()=>{closeAll();curM=null;rr()});$('#uxDel').onclick=()=>{S.taxp=S.taxp.filter(x=>x!==o);save();closeAll();rr()}}
let XF='';
function vTaxp(){const list=S.taxp.filter(x=>XF===''||(XF==='y'?x.declared:!x.declared)).sort((a,b)=>(a.deadline||'9').localeCompare(b.deadline||'9'));
 $('#view').innerHTML=`<div class="h1"><div><h1>${E('Tax declarations','Φορολογικές δηλώσεις')}</h1><p>${E('One line per client and tax object (E1, E9, ENFIA…): who handles it, the deadline and whether it is filed. Deadlines appear in the calendar.','Μία γραμμή ανά πελάτη και αντικείμενο (Ε1, Ε9, ΕΝΦΙΑ…): ποιος τη χειρίζεται, η προθεσμία και αν υποβλήθηκε. Οι προθεσμίες μπαίνουν στο ημερολόγιο.')}</p></div><div style="display:flex;gap:8px">${printBtn()}<button class="btn g" id="uxNt">+ ${E('Declaration','Δήλωση')}</button></div></div>
 <div class="flt"><select id="xf"><option value="">${E('All','Όλες')}</option><option value="n" ${XF==='n'?'selected':''}>${E('Not declared','Εκκρεμούν')}</option><option value="y" ${XF==='y'?'selected':''}>${E('Declared','Υποβλήθηκαν')}</option></select></div>
 <div class="card scroll"><table class="tbl"><thead><tr><th>${E('Tax use','Αντικείμενο')}</th><th>${E('Client','Πελάτης')}</th><th class="hm">${E('Consultant','Σύμβουλος')}</th><th>${E('Deadline','Προθεσμία')}</th><th>${E('Declared','Υποβολή')}</th></tr></thead><tbody>${list.map(x=>`<tr class="row" data-tx="${x.id}"><td><b>${esc(x.use||'—')}</b><div class="muted" style="font-size:12px">${x.id}</div></td><td>${esc(C(x.cl)?.n||'—')}</td><td class="hm">${esc(uName(x.u))}</td><td>${dF(x.deadline)} ${x.declared?'':expPill(x.deadline)}</td><td><span class="pill ${x.declared?'green':'amber'}">${x.declared?'✓ '+dF(x.ddate):E('Pending','Εκκρεμεί')}</span></td></tr>`).join('')||`<tr><td colspan="5" class="empty">—</td></tr>`}</tbody></table></div>`;
 $('#xf').onchange=e=>{XF=e.target.value;vTaxp()};
 $('#uxNt').onclick=()=>{const x={id:'TAX'+pad(S.taxp.length+1+seq('tax'),4),use:'',cl:'',u:S.me,deadline:'',declared:false,ddate:'',comment:''};S.taxp.unshift(x);save();txModal(x.id,true)};
 bindRows();bindCommon()}

/* bank account modal */
function accModal(id,isNew){const o=OBJ.bacc(id);if(!o)return;
 M(`🏦 ${isNew?E('New bank account','Νέος τραπεζικός λογαριασμός'):esc(accLabel(id))}`,`${kv('bacc',id,o,BACCF)}<div class="fm"><div class="acts"><button type="button" class="btn l" id="uxDel">${E('Delete','Διαγραφή')}</button><button type="button" class="btn g" data-uxclose>${E('Done','Έτοιμο')}</button></div></div>`,()=>accModal(id));
 $$('#modal [data-uxclose]').forEach(b=>b.onclick=()=>{closeAll();curM=null;rr()});$('#uxDel').onclick=()=>{S.bacc=S.bacc.filter(x=>x!==o);save();closeAll();rr()}}

/* one click handler for rows that open modals */
function bindRows(){
 $$('#view [data-doc]').forEach(r=>r.onclick=()=>docModal(r.dataset.doc));
 $$('#view [data-prop]').forEach(r=>r.onclick=()=>propModal(r.dataset.prop));
 $$('#view [data-pro]').forEach(r=>r.onclick=()=>proModal(r.dataset.pro));
 $$('#view [data-cash]').forEach(r=>r.onclick=()=>cashModal(r.dataset.cash));
 $$('#view [data-tx]').forEach(r=>r.onclick=()=>txModal(r.dataset.tx));
 $$('#view [data-acc]').forEach(r=>r.onclick=()=>accModal(r.dataset.acc));
 $$('#view [data-con]').forEach(r=>r.onclick=()=>conModal(r.dataset.con));
}

/* ---------------- case: extra tabs + file details ---------------- */
const lifeNow=k=>{const l=k.life||{};if(l.abandoned)return['abandoned',L2(LIFE[5][1])];for(let i=4;i>=0;i--)if(l[LIFE[i][0]])return[LIFE[i][0],L2(LIFE[i][1])];return['created',L2(LIFE[0][1])]};
function conModal(key,isNew){const o=OBJ.con(key);if(!o)return;const [cid]=key.split('~'),k=K(cid);
 M(`👥 ${isNew?E('New contact','Νέα επαφή'):esc(o.n||E('Contact','Επαφή'))}`,`<div class="muted" style="margin:-6px 0 12px">${k.id} · ${esc(k.t)}</div>${kv('con',key,o,CONF)}<div class="fm"><div class="acts"><button type="button" class="btn l" id="uxDel">${E('Delete','Διαγραφή')}</button><button type="button" class="btn g" data-uxclose>${E('Done','Έτοιμο')}</button></div></div>`,()=>conModal(key));
 $$('#modal [data-uxclose]').forEach(b=>b.onclick=()=>{closeAll();curM=null;rr()});$('#uxDel').onclick=()=>{k.contacts=k.contacts.filter(x=>x!==o);save();closeAll();rr()}}
const XT=[['file','🗂',['File details','Στοιχεία φακέλου']],['contacts','👥',['Contacts','Επαφές']],['props','🏠',['Properties','Ακίνητα']],['bank','🏦',['Bank accounts','Τράπεζες']],['cash','€',['Expenses','Έξοδα']],['appts','◷',['Appointments','Ραντεβού']]];
function caseTab(k,t){
 if(t==='file'){const [cur]=lifeNow(k);return `<div class="card box" style="margin-bottom:14px"><h3>${E('Case lifecycle','Κύκλος ζωής φακέλου')}<span class="muted" style="font-weight:500;font-size:12.5px">${E('set a date to move it on','βάλτε ημερομηνία για να προχωρήσει')}</span></h3><div class="ux-life">${LIFE.map(([key,lab])=>`<div class="${k.life[key]?(key==='abandoned'?'ab':'on'):''} ${cur===key?'cur':''}"><b>${esc(L2(lab))}</b><input type="date" data-ux="k|${k.id}|life.${key}|date" value="${k.life[key]||''}"></div>`).join('')}</div><div class="ux-note">${E('This is the office status (as in Ultima). The client portal shows the friendlier stage bar above.','Αυτή είναι η εσωτερική κατάσταση (όπως στο Ultima). Η πύλη πελάτη δείχνει τα πιο απλά στάδια επάνω.')}</div></div>
  <div class="cols"><div class="card box ux-sec"><h3><span><span class="ic">🗂</span>${E('File','Φάκελος')}</span></h3>${kv('k',k.id,k,CASEF)}<dl class="kv ux-kv" style="margin-top:8px"><dt>${E('Primary client','Κύριος πελάτης')}</dt><dd>${k.cl[0]?`<button class="pill lime" data-cl="${k.cl[0][0]}">${esc(C(k.cl[0][0])?.n||'')}</button>`:'—'}</dd></dl></div>
  <div class="card box"><h3>${E('Categories','Κατηγορίες')} <span class="muted" style="font-weight:500;font-size:12.5px">${k.cats.length} ${E('selected','επιλεγμένες')}</span></h3><input id="uxCq" placeholder="${E('Find a category…','Αναζήτηση κατηγορίας…')}" style="width:100%;padding:8px 10px;border-radius:9px;border:0;box-shadow:inset 0 0 0 1px var(--line);margin-bottom:10px"><div class="ux-cats" id="uxCats">${[...k.cats,...active('projCats').filter(x=>!k.cats.includes(x))].map(x=>`<button type="button" class="${k.cats.includes(x)?'on':''}" data-cat="${esc(x)}">${k.cats.includes(x)?'✓ ':''}${esc(x)}</button>`).join('')}</div></div></div>`}
 if(t==='contacts')return `<div class="card box"><h3>${E('People involved in the case','Πρόσωπα που εμπλέκονται στην υπόθεση')}<button class="btn l s" id="uxCon">+ ${E('Contact','Επαφή')}</button></h3>${k.contacts.map(x=>`<div class="tr" style="grid-template-columns:34px 1fr auto" data-con="${k.id}~${x.id}">${cav(x.n||'?')}<div><b>${esc(x.n||'—')}</b><div class="meta">${esc(x.conn||'')}${x.prof?` · <span class="pill">${esc(x.prof)}</span>`:''}${x.city?' · '+esc(x.city):''}${x.cell||x.tel?' · '+esc(x.cell||x.tel):''}</div></div>${x.rel?`<span class="pill ${x.rel==='High'?'green':x.rel==='Low'?'red':'amber'}">${esc(x.rel)}</span>`:''}</div>`).join('')||`<div class="empty">${E('Lawyers, notaries, relatives, tenants… anyone the team needs to reach for this case.','Δικηγόροι, συμβολαιογράφοι, συγγενείς, ενοικιαστές… όποιος χρειάζεται η ομάδα για την υπόθεση.')}</div>`}</div>`;
 if(t==='props')return `<div style="display:flex;justify-content:flex-end;margin-bottom:10px"><button class="btn g s" id="uxProp">+ ${E('Property','Ακίνητο')}</button></div><div class="ux-g">${k.props.map(p=>propCard(k,p)).join('')||`<div class="card empty">${E('No properties on this case.','Κανένα ακίνητο.')}</div>`}</div>`;
 if(t==='bank')return `<div class="card box"><h3>${E('Bank accounts used on this case','Τραπεζικοί λογαριασμοί της υπόθεσης')}<button class="btn l s" id="uxBl">+ ${E('Link account','Σύνδεση λογαριασμού')}</button></h3>${k.bank.map((b,i)=>`<div class="tr" style="grid-template-columns:30px 1fr auto;cursor:default"><span>🏦</span><div><b>${esc(accLabel(b.acc))}</b><div class="meta">${esc(C(b.cl)?.n||'—')}</div><dl class="kv ux-kv" style="margin-top:6px"><dt>${E('Client','Πελάτης')}</dt><dd><select data-ux="bl|${k.id}~${i}|cl|client">${caseClients(k).map(c=>`<option value="${c.id}" ${c.id===b.cl?'selected':''}>${esc(c.n)}</option>`).join('')}</select></dd><dt>${E('Account','Λογαριασμός')}</dt><dd><select data-ux="bl|${k.id}~${i}|acc|sel"><option value="">—</option>${S.bacc.filter(a=>a.cl===b.cl).map(a=>`<option value="${a.id}" ${a.id===b.acc?'selected':''}>${esc(accLabel(a.id))}</option>`).join('')}</select></dd><dt>${E('Notes','Σημειώσεις')}</dt><dd><textarea data-ux="bl|${k.id}~${i}|notes|area" rows="2">${esc(b.notes||'')}</textarea></dd></dl></div><button class="x muted" data-blrm="${i}">×</button></div>`).join('')||`<div class="muted">${E('No bank accounts linked.','Κανένας λογαριασμός.')}</div>`}<div class="ux-note">${E('Accounts belong to the client card (tab “Bank accounts”); here you choose which one this case uses.','Οι λογαριασμοί ανήκουν στην καρτέλα του πελάτη (καρτέλα «Τράπεζες»)· εδώ επιλέγετε ποιον χρησιμοποιεί η υπόθεση.')}</div></div>`;
 if(t==='cash'){const rows=S.cash.filter(x=>x.c===k.id);return `<div class="card box"><h3><span>${E('Expenses & payments','Έξοδα & πληρωμές')}</span><span style="display:flex;gap:8px;align-items:center;font-size:13px;font-weight:500">1 USD = <input type="number" step="0.01" data-ux="k|${k.id}|fx|num" value="${k.fx}" style="width:70px;padding:5px 7px;border-radius:7px;border:0;box-shadow:inset 0 0 0 1px var(--line)"> EUR<button class="btn g s" id="uxCash">+ ${E('Entry','Εγγραφή')}</button></span></h3>${cashTable(rows)}<div class="ux-note">${E('Invoices to the client are in the “Invoices” tab.','Τα τιμολόγια προς τον πελάτη είναι στην καρτέλα «Τιμολόγια».')}</div></div>`}
 if(t==='appts'){const as=S.appts.filter(a=>a.c===k.id).sort((a,b)=>a.ts-b.ts);return `<div class="card box"><h3>${E('Appointments','Ραντεβού')}<button class="btn g s" id="uxAp">+ ${E('Appointment','Ραντεβού')}</button></h3>${as.map(apRow).join('')||`<div class="muted">${E('No appointments for this case.','Κανένα ραντεβού.')}</div>`}</div>`}
 return '';
}
const vCase0=vCase;
vCase=function(){const k=K(R.id);if(!k)return vCase0();ensure();
 const mine=XT.some(x=>x[0]===CT)?CT:null;if(mine)CT='overview';
 vCase0();if(mine)CT=mine;
 const tabs=$('#view .ctabs');if(!tabs)return;
 const mk=([key,ic,lab])=>{const b=document.createElement('button');b.dataset.uxt=key;b.innerHTML=`<span>${ic}</span>${esc(L2(lab))}`;const n={contacts:k.contacts.length,props:k.props.length,bank:k.bank.length,cash:S.cash.filter(x=>x.c===k.id).length,appts:S.appts.filter(a=>a.c===k.id).length}[key];if(n)b.innerHTML+=`<em>${n}</em>`;if(CT===key)b.classList.add('on');b.onclick=()=>{CT=key;vCase()};return b};
 const ov=tabs.querySelector('[data-tab="overview"]'),log=tabs.querySelector('[data-tab="log"]');
 ov.after(mk(XT[0]));XT.slice(1).forEach(x=>tabs.insertBefore(mk(x),log));
 const sub=$('#view .dh .sub');if(sub)sub.insertAdjacentHTML('beforeend',`<span class="pill">🗂 ${esc(k.fileCode)}</span><span class="pill ${lifeNow(k)[0]==='abandoned'?'red':lifeNow(k)[0]==='completed'||lifeNow(k)[0]==='settled'?'green':'blue'}">${esc(lifeNow(k)[1])}</span>`);
 if(mine){tabs.querySelectorAll('button').forEach(b=>b.classList.toggle('on',(b.dataset.uxt||b.dataset.tab)===mine));while(tabs.nextSibling)tabs.nextSibling.remove();tabs.insertAdjacentHTML('afterend',caseTab(k,mine));
  bindUX($('#view'));bindRows();bindCommon();
  const on=(id,fn)=>{const e=$('#'+id);if(e)e.onclick=fn};
  $$('#view [data-cat]').forEach(b=>b.onclick=()=>{const c=b.dataset.cat;k.cats=k.cats.includes(c)?k.cats.filter(x=>x!==c):[...k.cats,c];audit(`${k.id} · categories: ${k.cats.join(', ')}`);save();vCase()});
  const cq=$('#uxCq');if(cq)cq.oninput=()=>{const q=cq.value.toLowerCase();$$('#uxCats button').forEach(b=>b.style.display=b.dataset.cat.toLowerCase().includes(q)?'':'none')};
  on('uxCon',()=>{const x={id:'CON'+pad(seq('con')+10,3),n:'',conn:'',city:'',addr:'',em:'',prof:'',tel:'',cell:'',rel:'',pro:'',active:true,notes:''};k.contacts.push(x);save();conModal(`${k.id}~${x.id}`,true)});
  on('uxProp',()=>{const p={id:'PROP'+pad(seq('prop'),4),a:'',k:'',sh:'',type:'',country:'GREECE',province:'',city:'',loc:'',status:'',market:'',broker:'',value:'',active:true,cls:k.cl.map(x=>x[0])};k.props.push(p);save();propModal(`${k.id}~${p.id}`,true)});
  on('uxBl',()=>{const c0=k.cl[0]?.[0]||'';k.bank.push({acc:S.bacc.find(a=>a.cl===c0)?.id||'',cl:c0,notes:''});save();vCase()});
  $$('#view [data-blrm]').forEach(b=>b.onclick=()=>{k.bank.splice(+b.dataset.blrm,1);save();vCase()});
  on('uxCash',()=>newCash(k.id));on('uxAp',()=>newAppt());
  return}
 if(CT==='overview'){const right=$('#view .cols > .stack:last-child');if(right)right.insertAdjacentHTML('afterbegin',`<div class="card box"><h3>${E('File','Φάκελος')}<button class="btn l s" data-uxgo="file">${E('All details','Όλα τα στοιχεία')} →</button></h3><dl class="kv"><dt>${E('File code','Κωδ. φακέλου')}</dt><dd>${esc(k.fileCode)}</dd><dt>${E('Status','Κατάσταση')}</dt><dd>${esc(lifeNow(k)[1])}</dd><dt>${E('Deadline','Προθεσμία')}</dt><dd>${dF(k.deadline)} ${expPill(k.deadline)}</dd><dt>${E('Categories','Κατηγορίες')}</dt><dd class="ux-chips">${k.cats.map(x=>`<span class="pill">${esc(x)}</span>`).join('')}</dd>${k.tax?`<dt>${E('Taxation','Φορολογικό')}</dt><dd><span class="pill green">✓</span></dd>`:''}</dl></div>`);
  $$('#view [data-uxgo]').forEach(b=>b.onclick=()=>{CT=b.dataset.uxgo;vCase()})}
 if(CT==='docs'){const rows=$$('#view .doc');rows.forEach((r,i)=>{const d=k.docs[i];if(!d)return;const info=r.children[1];if(info)info.insertAdjacentHTML('beforeend',`<div class="ux-doc">${docMeta(d)}<button class="linkb" data-doc="${k.id}~${d.id}">📍 ${E('Details & movements','Στοιχεία & διακίνηση')}</button></div>`)});
  const box=$('#view .card.box h3');if(box)box.insertAdjacentHTML('afterend',`<div class="flt" style="margin:0 0 8px"><select id="uxUp" title="${E('Upload into category','Ανέβασμα στην κατηγορία')}"><option value="">${E('Upload into: automatic category','Ανέβασμα σε: αυτόματη κατηγορία')}</option>${opt(md('docCats'),UPCAT,false)}</select><select id="uxFc"><option value="">${E('All categories','Όλες οι κατηγορίες')}</option>${[...new Set(k.docs.map(d=>d.cat))].map(c=>`<option>${esc(c)}</option>`).join('')}</select></div>`);
  const up=$('#uxUp');if(up)up.onchange=e=>{UPCAT=e.target.value};
  const fc=$('#uxFc');if(fc)fc.onchange=e=>{rows.forEach((r,i)=>{r.style.display=!e.target.value||k.docs[i]?.cat===e.target.value?'':'none'})};
  bindRows()}
};
/* tasks: Ultima category, priority, effort inside the task drawer */
const openTask0=openTask;
openTask=function(id,keep){openTask0(id,keep);const t=S.tasks.find(x=>x.id===id);if(!t)return;ensure();const h=$('#drawer .dhd');if(!h||h.querySelector('.ux-kv'))return;
 h.insertAdjacentHTML('beforeend',`<dl class="kv ux-kv" style="margin-top:10px;font-size:13px">${TASKX.map(f=>`<dt>${esc(L2(f[1]))}</dt><dd>${input('task',String(t.id),t,f)}</dd>`).join('')}<dt>${E('Assigner → assignee','Ανάθεση από → σε')}</dt><dd>${esc(uName(t.from))} → ${esc(uName(t.to))}</dd></dl>`);
 h.querySelectorAll('[data-ux]').forEach(el=>el.onchange=()=>{const [,, p,ty]=el.dataset.ux.split('|');t[p]=ty==='num'?(el.value===''?'':+el.value):el.value;save();toast(E('Saved','Αποθηκεύτηκε'))})};

/* ---------------- clients list with Ultima columns ---------------- */
let CQ={q:'',country:'',act:'',dec:'',ret:''};
function vClientsX(){const yn=(f,v)=>!f||(f==='y'?!!v:!v);
 const list=S.clients.filter(c=>(!CQ.q||(c.n+c.code+(c.nameGr||'')+c.ph.join()+c.em.join()+(c.afm||'')+(c.city||'')).toLowerCase().includes(CQ.q.toLowerCase()))&&(!CQ.country||c.country===CQ.country)&&yn(CQ.act,c.active!==false)&&yn(CQ.dec,c.deceased)&&yn(CQ.ret,c.retired));
 const yno=(id,lab,v)=>`<select id="${id}"><option value="">${lab}: ${E('all','όλοι')}</option><option value="y" ${v==='y'?'selected':''}>${lab}: ${E('yes','ναι')}</option><option value="n" ${v==='n'?'selected':''}>${lab}: ${E('no','όχι')}</option></select>`;
 $('#view').innerHTML=`<div class="h1"><div><h1>${E('Clients','Πελάτες')}</h1><p>${S.clients.length} ${E('client cards','καρτέλες πελατών')}</p></div><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn l" id="imp">⬆ ${E('Import','Εισαγωγή')}</button><button class="btn l" id="exp">⬇ ${E('Export all fields (CSV)','Εξαγωγή όλων των πεδίων (CSV)')}</button><button class="btn g" id="qCl">+ ${E('Client','Πελάτης')}</button></div></div>
 <div class="flt"><input id="qf" placeholder="${E('Name, ID, phone, email, AFM, city…','Όνομα, κωδικός, τηλέφωνο, email, ΑΦΜ, πόλη…')}" value="${esc(CQ.q)}" style="flex:1;max-width:380px"><select id="qc"><option value="">${E('All countries','Όλες οι χώρες')}</option>${opt(Object.keys(md('geo')),CQ.country,false)}</select>${yno('qa',E('Active','Ενεργοί'),CQ.act)}${yno('qd',E('Deceased','Απεβίωσαν'),CQ.dec)}${yno('qr',E('Retired','Συνταξιούχοι'),CQ.ret)}</div>
 <div class="card scroll"><table class="tbl"><thead><tr><th>${E('Client','Πελάτης')}</th><th class="hm">${E('Mobile','Κινητό')}</th><th class="hm">Email</th><th class="hm">${E('Country / city','Χώρα / πόλη')}</th><th>${E('Cases','Υποθέσεις')}</th><th class="hm"></th></tr></thead><tbody>
 ${list.map(c=>{const cs=S.cases.filter(k=>k.cl.some(x=>x[0]===c.id)),n=dTo(c.pass?.exp);return `<tr class="row ${c.fresh?'fresh':''}" data-cl="${c.id}" style="${c.active===false?'opacity:.55':''}"><td><div class="who">${cav(c.n)}<span><b>${esc(c.n)}</b><small>${c.code}${c.nameGr?' · '+esc(c.nameGr):''}</small></span></div></td><td class="hm">${esc(c.ph[0]||'')}</td><td class="hm">${esc(c.em[0]||'')}</td><td class="hm">${esc(c.country||'—')}<div class="muted" style="font-size:12px">${esc([c.city,c.province].filter(Boolean).join(', '))}</div></td><td>${cs.map(k=>`<span class="pill" style="margin:2px">${k.id}</span>`).join('')||'—'}</td><td class="hm">${c.deceased?`<span class="pill red">✝</span>`:''}${c.retired?`<span class="pill">${E('Retired','Συνταξ.')}</span>`:''}${n!=null&&n<=30?`<span class="pill ${n<=7?'red':'amber'}">🛂 ${n<0?E('expired','έληξε'):n+E('d','μ')}</span>`:''}</td></tr>`}).join('')||`<tr><td colspan="6" class="empty">—</td></tr>`}</tbody></table></div>`;
 S.clients.forEach(c=>c.fresh=false);
 $('#qf').oninput=e=>{CQ.q=e.target.value;const p=e.target.selectionStart;vClientsX();$('#qf').focus();$('#qf').setSelectionRange(p,p)};
 [['qc','country'],['qa','act'],['qd','dec'],['qr','ret']].forEach(([i,k])=>$('#'+i).onchange=e=>{CQ[k]=e.target.value;vClientsX()});
 bindCommon();$('#qCl').onclick=()=>newClient();$('#imp').onclick=importWiz;$('#exp').onclick=exportAll}
/* full export: every Ultima field */
function exportAll(){const fs=CLIENT.flatMap(s=>s[3]);const q=v=>`"${String(v??'').replace(/"/g,'""')}"`;
 const head=fs.map(f=>f[3]||f[1][0]);const rows=S.clients.map(c=>fs.map(f=>{const v=getP(c,f[0]);return typeof v==='boolean'?(v?'Yes':'No'):f[2]==='user-ro'?uName(v):v}).map(q).join(','));
 const blob=new Blob(['﻿'+[head.map(q).join(','),...rows].join('\n')],{type:'text/csv'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='ics-clients-all-fields.csv';a.click();
 audit('Export · clients CSV (all fields)');save();toast(E(`${S.clients.length} clients · ${fs.length} fields each`,`${S.clients.length} πελάτες · ${fs.length} πεδία ο καθένας`))}

/* cases list: file code + categories + office status */
const vCases0=vCases;
vCases=function(){vCases0();$$('#view tr.row[data-case]').forEach(r=>{const k=K(r.dataset.case);if(!k)return;const td=r.children[0];td.insertAdjacentHTML('beforeend',`<div class="muted" style="font-size:12px;margin-top:4px">🗂 ${esc(k.fileCode)} · ${esc(lifeNow(k)[1])}${k.deadline?' · ⏱ '+dF(k.deadline):''}</div><div class="ux-chips" style="margin-top:4px">${k.cats.slice(0,3).map(c=>`<span class="pill" style="font-size:10.5px">${esc(c)}</span>`).join('')}${k.cats.length>3?`<span class="pill" style="font-size:10.5px">+${k.cats.length-3}</span>`:''}</div>`)})};

/* ---------------- home: announcements + what expires ---------------- */
function expiring(){const out=[];
 S.clients.forEach(c=>{const n=dTo(c.pass?.exp);if(n!=null&&n<=30)out.push({n,ic:'🛂',t:`${E('Passport','Διαβατήριο')} · ${c.n}`,s:`${c.code} · ${c.pass.no||''}`,go:()=>go('client',c.id)})});
 S.cases.filter(canSee).forEach(k=>k.docs.forEach(d=>{const n=dTo(d.valid);if(n!=null&&n<=30)out.push({n,ic:'📄',t:d.n,s:`${d.id} · ${k.id}`,go:()=>docModal(`${k.id}~${d.id}`)})}));
 S.taxp.filter(x=>!x.declared).forEach(x=>{const n=dTo(x.deadline);if(n!=null&&n<=30)out.push({n,ic:'🧾',t:x.use,s:`${x.id} · ${C(x.cl)?.n||''}`,go:()=>txModal(x.id)})});
 return out.sort((a,b)=>a.n-b.n)}
const vHome0=vHome;
vHome=function(){vHome0();const kp=$('#view .kp');if(!kp)return;const ex=expiring();window.__uxEx=ex;
 kp.insertAdjacentHTML('afterend',`<div class="grid2" style="margin-bottom:14px"><div class="card box"><h3>${E('Expiring soon','Λήγουν σύντομα')}<span class="muted" style="font-weight:500;font-size:12.5px">${E('next 30 days','επόμενες 30 μέρες')}</span></h3>${ex.map((x,i)=>`<div class="ux-exp" data-exi="${i}"><span>${x.ic} <b>${esc(x.t)}</b><br><small class="muted">${esc(x.s)}</small></span>${expPill(day(x.n))}</div>`).join('')||`<div class="muted">✓ ${E('Nothing expires in the next 30 days.','Τίποτα δεν λήγει τις επόμενες 30 μέρες.')}</div>`}</div>
 <div class="card box"><h3>${E('Announcements','Ανακοινώσεις')}<button class="btn l s" id="uxAnn">+</button></h3>${S.ann.slice().sort((a,b)=>b.at-a.at).map(a=>`<div class="ux-ann"><b>${esc(a.t)}</b><p>${esc(a.b)}</p><small class="muted">${esc(uName(a.by))} · ${rel(a.at)}</small>${a.by===S.me||perm()==='admin'?` <button class="linkb" data-annrm="${a.id}" style="font-size:12px">${E('Remove','Αφαίρεση')}</button>`:''}</div>`).join('')||`<div class="muted">—</div>`}</div></div>`);
 $$('#view [data-exi]').forEach(r=>r.onclick=()=>ex[+r.dataset.exi].go());
 $('#uxAnn').onclick=()=>{openM(`<h2>${E('New announcement','Νέα ανακοίνωση')}<button type="button" onclick="closeAll()">×</button></h2><form class="fm" id="annF"><label>${E('Title','Τίτλος')}<input name="t" required></label><label>${E('Text','Κείμενο')}<textarea name="b" rows="4"></textarea></label><div class="acts"><button class="btn g">${E('Publish to the team','Δημοσίευση στην ομάδα')}</button></div></form>`);
  $('#annF').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);S.ann.unshift({id:Date.now(),by:S.me,at:Date.now(),t:f.get('t'),b:f.get('b')});audit('Announcement published');save();closeAll();rr();toast(E('Published · everyone sees it on their home page','Δημοσιεύτηκε · τη βλέπουν όλοι στην αρχική τους'))}};
 $$('#view [data-annrm]').forEach(b=>b.onclick=()=>{S.ann=S.ann.filter(a=>String(a.id)!==b.dataset.annrm);save();rr()})};

/* ---------------- calendar: month view with every Ultima event type ---------------- */
let CM=0;
function events(){const ev=[];const p=(date,cls,t,fn)=>{if(date)ev.push({date,cls,t,fn})};
 S.cases.filter(canSee).forEach(k=>{p(k.deadline,'e-case',`${E('Case deadline','Προθεσμία υπόθεσης')}: ${k.id}`,()=>go('case',k.id));k.docs.forEach(d=>{if(d.valid){const n=dTo(d.valid);p(d.valid,n<=7?'e-d7':'e-d30',`${E('Document expires','Λήγει έγγραφο')}: ${d.n}`,()=>docModal(`${k.id}~${d.id}`))}})});
 S.tasks.filter(t=>!t.done&&canSee(K(t.c)||{})).forEach(t=>p(t.due,'e-task',`${E('Task','Εργασία')}: ${t.t}`,()=>openTask(t.id)));
 S.taxp.filter(x=>!x.declared).forEach(x=>p(x.deadline,'e-tax',`${E('Tax deadline','Φορολ. προθεσμία')}: ${x.use}`,()=>txModal(x.id)));
 S.clients.forEach(c=>p(c.pass?.exp,'e-pass',`${E('Passport expires','Λήγει διαβατήριο')}: ${c.n}`,()=>go('client',c.id)));
 S.appts.forEach(a=>p(iso(a.ts),'e-appt',`${E('Appointment','Ραντεβού')}: ${a.who}`,()=>a.c?go('case',a.c):null));
 return ev}
const vCal0=vCal;
vCal=function(){vCal0();const h=$('#view .h1');if(!h)return;const now=new Date();const m=new Date(now.getFullYear(),now.getMonth()+CM,1);
 const start=new Date(m);start.setDate(1-((m.getDay()+6)%7));const ev=events();window.__uxEv=ev;const td=day(0);
 const cells=[];for(let i=0;i<42;i++){const d=new Date(start);d.setDate(start.getDate()+i);const s=iso(d.getTime());cells.push(`<div class="${d.getMonth()!==m.getMonth()?'out':''} ${s===td?'today':''}"><small>${d.getDate()}</small>${ev.map((e,j)=>e.date===s?`<button class="ux-ev ${e.cls}" data-ev="${j}" title="${esc(e.t)}">${esc(e.t)}</button>`:'').join('')}</div>`)}
 const wd=[...Array(7)].map((_,i)=>new Date(2024,0,1+i).toLocaleDateString(loc(),{weekday:'short'}));
 const lg=[['e-case',E('Case deadline','Προθεσμία υπόθεσης')],['e-task',E('Task deadline','Προθεσμία εργασίας')],['e-tax',E('Tax deadline','Φορολογική προθεσμία')],['e-d30',E('Document expiring (30d)','Λήξη εγγράφου (30 μ.)')],['e-d7',E('Document expiring (7d)','Λήξη εγγράφου (7 μ.)')],['e-pass',E('Passport expiring','Λήξη διαβατηρίου')],['e-appt',E('Appointment','Ραντεβού')]];
 h.insertAdjacentHTML('afterend',`<div class="card box" style="margin-bottom:16px"><h3><span style="display:flex;gap:6px;align-items:center"><button class="btn l s" id="cmP">‹</button><button class="btn l s" id="cmT">${E('Today','Σήμερα')}</button><button class="btn l s" id="cmN">›</button></span><span style="text-transform:capitalize">${m.toLocaleDateString(loc(),{month:'long',year:'numeric'})}</span></h3><div class="ux-leg">${lg.map(([c,l])=>`<span><i class="${c}"></i>${l}</span>`).join('')}</div><div class="ux-cal">${wd.map(w=>`<div class="hd">${w}</div>`).join('')}${cells.join('')}</div></div>`);
 $('#cmP').onclick=()=>{CM--;vCal()};$('#cmN').onclick=()=>{CM++;vCal()};$('#cmT').onclick=()=>{CM=0;vCal()};
 $$('#view [data-ev]').forEach(b=>b.onclick=()=>ev[+b.dataset.ev].fn&&ev[+b.dataset.ev].fn())};

/* ---------------- statistics (as in Ultima) ---------------- */
let SF={from:'',to:''};
function vStats(){const inR=s=>s&&(!SF.from||s>=SF.from)&&(!SF.to||s<=SF.to);
 const ks=S.cases.filter(canSee),started=ks.filter(k=>inR(k.life.created)),done=ks.filter(k=>inR(k.life.completed));
 const dur=done.map(k=>Math.max(0,Math.round((new Date(k.life.completed)-new Date(k.life.created))/864e5)));
 const avg=dur.length?(dur.reduce((a,b)=>a+b,0)/dur.length).toFixed(1):'—';
 const tk=S.tasks.filter(t=>done.some(k=>k.id===t.c));
 const by=(arr,fn)=>{const m={};arr.forEach(k=>fn(k).forEach(x=>m[x]=(m[x]||0)+1));return Object.entries(m).sort((a,b)=>b[1]-a[1])};
 const bars=rows=>{const mx=Math.max(1,...rows.map(r=>r[1]));return `<div class="bars">${rows.map(r=>`<div class="bar"><span>${esc(r[0])}</span><i style="width:${Math.max(4,r[1]/mx*100)}%"></i><b>${r[1]}</b></div>`).join('')||'<div class="muted">—</div>'}</div>`};
 const hours=Object.entries(U).map(([id,u])=>[u.n,S.tasks.filter(t=>t.to===id&&t.done).reduce((s,t)=>s+(+t.effort||0),0)]).filter(r=>r[1]);
 $('#view').innerHTML=`<div class="h1"><div><h1>${E('Statistics','Στατιστικά')}</h1><p>${E('Cases started and completed, average duration, per category and per consultant. Same numbers as Ultima, live.','Υποθέσεις που ξεκίνησαν και ολοκληρώθηκαν, μέση διάρκεια, ανά κατηγορία και ανά σύμβουλο. Τα ίδια νούμερα με το Ultima, ζωντανά.')}</p></div>${printBtn()}</div>
 <div class="flt"><label class="pill">${E('From','Από')} <input type="date" id="sf" value="${SF.from}"></label><label class="pill">${E('To','Έως')} <input type="date" id="st" value="${SF.to}"></label></div>
 <div class="ux-stat"><div class="card"><b>${started.length}</b><small>${E('Cases started','Υποθέσεις που ξεκίνησαν')}</small></div><div class="card"><b>${done.length}</b><small>${E('Cases completed','Ολοκληρώθηκαν')}</small></div><div class="card"><b>${avg}</b><small>${E('Avg duration (days)','Μέση διάρκεια (μέρες)')}${dur.length?` · min ${Math.min(...dur)} · max ${Math.max(...dur)}`:''}</small></div><div class="card"><b>${tk.filter(t=>t.done).length} / ${tk.length}</b><small>${E('Tasks done (completed cases)','Εργασίες (ολοκληρωμένες υποθ.)')}</small></div></div>
 <div class="grid2"><div class="card box"><h3>${E('Started by category','Ξεκίνησαν ανά κατηγορία')}</h3>${bars(by(started,k=>k.cats))}</div><div class="card box"><h3>${E('Completed by category','Ολοκληρώθηκαν ανά κατηγορία')}</h3>${bars(by(done,k=>k.cats))}</div>
 <div class="card box"><h3>${E('Cases by consultant','Υποθέσεις ανά σύμβουλο')}</h3>${bars(by(started,k=>[uName(k.own)]))}</div><div class="card box"><h3>${E('Office status','Κατάσταση φακέλων')}</h3>${bars(by(ks,k=>[lifeNow(k)[1]]))}</div>
 <div class="card box"><h3>${E('Hours logged on finished tasks','Ώρες σε ολοκληρωμένες εργασίες')}</h3>${bars(hours)}</div><div class="card box"><h3>${E('Tasks by category','Εργασίες ανά κατηγορία')}</h3>${bars(by(S.tasks,t=>[t.cat]))}</div></div>`;
 $('#sf').onchange=e=>{SF.from=e.target.value;vStats()};$('#st').onchange=e=>{SF.to=e.target.value;vStats()}}

/* ---------------- lists & categories (Ultima "Master data") ---------------- */
let LT='projCats';
const LNAMES={projCats:['Case categories','Κατηγορίες υποθέσεων'],taskCats:['Task categories','Κατηγορίες εργασιών'],docCats:['Document categories','Κατηγορίες εγγράφων'],professions:['Professions','Επαγγέλματα'],insurers:['Pension funds','Ασφαλιστικοί φορείς'],banks:['Banks','Τράπεζες'],geo:['Countries, regions, cities','Χώρες, περιοχές, πόλεις'],marital:['Marital status','Οικογενειακή κατάσταση'],prio:['Task priority','Προτεραιότητα'],reliab:['Reliability','Αξιοπιστία'],propType:['Property type','Τύπος ακινήτου'],propStatus:['Property status','Κατάσταση ακινήτου'],propMarket:['Property market','Αγορά ακινήτου'],passAuth:['Passport authorities','Αρχές διαβατηρίων'],idAuth:['ID authorities','Αρχές ταυτοτήτων'],loc:['Document movement','Διακίνηση εγγράφων'],roles:['User roles','Ρόλοι χρηστών']};
const CONFIRM=['insurers','marital','prio','reliab','passAuth','idAuth'];
function vLists(){if(perm()!=='admin'){$('#view').innerHTML=`<div class="h1"><div><h1>${E('Lists & categories','Λίστες & κατηγορίες')}</h1></div></div><div class="card empty">🔒 ${E('Only administrators can change lists.','Μόνο οι διαχειριστές αλλάζουν λίστες.')}</div>`;return}
 const off=(S.md.off=S.md.off||{});let body='';
 if(Array.isArray(MD[LT])&&typeof MD[LT][0]==='string'){const l=md(LT),o=off[LT]||[];body=`<div class="card box"><h3>${esc(L2(LNAMES[LT]))} <span class="muted" style="font-weight:500;font-size:12.5px">${l.length}</span></h3>${CONFIRM.includes(LT)?`<div class="ux-alert">${E('Values not visible in Ultima yet: confirm with the ICS team. Any value imported from Ultima is kept even if it is not in this list.','Τιμές που δεν φάνηκαν στο Ultima: επιβεβαίωση με την ομάδα της ICS. Όποια τιμή έρθει από το Ultima κρατιέται, ακόμα κι αν δεν είναι στη λίστα.')}</div>`:''}
  ${l.map((x,i)=>`<div class="ux-li ${o.includes(x)?'off':''}"><span>${esc(x)}</span><span style="display:flex;gap:8px;align-items:center"><small class="muted">${o.includes(x)?E('inactive','ανενεργό'):E('active','ενεργό')}</small><button class="sw ${o.includes(x)?'':'on'}" data-li="${i}"></button></span></div>`).join('')}
  <form class="flt" id="liAdd" style="margin:12px 0 0"><input name="v" placeholder="${E('Add a value…','Νέα τιμή…')}" required style="flex:1"><button class="btn g">${E('Add','Προσθήκη')}</button></form></div>`}
 else if(LT==='banks')body=`<div class="card scroll"><table class="tbl"><thead><tr><th>ID</th><th>${E('Bank','Τράπεζα')}</th><th>${E('Country','Χώρα')}</th><th>${E('Bank code','Κωδ. τράπεζας')}</th><th>SWIFT</th><th>${E('Active','Ενεργή')}</th></tr></thead><tbody>${md('banks').map((b,i)=>`<tr><td>${b.id}</td><td><b>${esc(b.n)}</b></td><td>${esc(b.country)}</td><td>${esc(b.code)}</td><td>${esc(b.swift)}</td><td><button class="sw ${b.on?'on':''}" data-bk="${i}"></button></td></tr>`).join('')}</tbody></table></div>
  <form class="card box fm" id="bkAdd" style="margin-top:14px"><div class="r2"><label>${E('Bank','Τράπεζα')}<input name="n" required></label><label>${E('Country','Χώρα')}<select name="country">${opt(Object.keys(md('geo')),'GREECE',false)}</select></label></div><div class="r2"><label>${E('Bank code','Κωδ. τράπεζας')}<input name="code"></label><label>SWIFT<input name="swift"></label></div><div class="acts"><button class="btn g">+ ${E('Add bank','Προσθήκη τράπεζας')}</button></div></form>`;
 else if(LT==='geo')body=`<div class="ux-g">${Object.entries(md('geo')).map(([c,ps])=>`<div class="card box"><h3>${esc(c)}<span class="muted" style="font-size:12.5px;font-weight:500">${Object.keys(ps).length} ${E('regions','περιοχές')}</span></h3>${Object.entries(ps).map(([p,cs])=>`<div class="ux-li" style="display:block"><b style="font-size:13px">${esc(p)}</b><div class="muted" style="font-size:12.5px">${cs.map(esc).join(' · ')}</div></div>`).join('')}<form class="flt" data-geo="${esc(c)}" style="margin:10px 0 0"><input name="p" placeholder="${E('Region','Περιοχή')}" required style="flex:1;min-width:0"><input name="c" placeholder="${E('City','Πόλη')}" required style="flex:1;min-width:0"><button class="btn l s">+</button></form></div>`).join('')}</div>`;
 else if(LT==='loc')body=`<div class="card box">${Object.entries(LOC).map(([k,v])=>`<div class="ux-li"><span>${esc(v[0])} · ${esc(v[1])}</span><code class="muted">${k}</code></div>`).join('')}<div class="ux-note">${E('Fixed list (offices). A new office adds two lines.','Σταθερή λίστα (γραφεία). Ένα νέο γραφείο προσθέτει δύο γραμμές.')}</div></div>`;
 else if(LT==='roles')body=`<div class="card scroll"><table class="tbl"><thead><tr><th>${E('Ultima role','Ρόλος στο Ultima')}</th><th>${E('In the Workspace','Στο Workspace')}</th></tr></thead><tbody>${ROLEMAP.map(r=>`<tr><td><b>${r[0]}</b></td><td>${esc(r[1])} <code class="muted">${r[2]}</code></td></tr>`).join('')}</tbody></table><div class="box ux-note">${E('Per-user extras from Ultima (can assign tasks, accounting passport countries, sort order, photo) are kept on each user and editable in Settings → Users.','Τα επιπλέον πεδία χρήστη από το Ultima (ανάθεση εργασιών, χώρες λογιστικής, σειρά, φωτογραφία) κρατιούνται σε κάθε χρήστη και αλλάζουν στις Ρυθμίσεις → Χρήστες.')}</div></div>`;
 $('#view').innerHTML=`<div class="h1"><div><h1>${E('Lists & categories','Λίστες & κατηγορίες')}</h1><p>${E('The values behind every drop-down: the same lists as in Ultima, ready to edit. Turning a value off hides it from new records; old records keep it.','Οι τιμές πίσω από κάθε λίστα επιλογών: οι ίδιες με το Ultima, έτοιμες για αλλαγές. Μια ανενεργή τιμή δεν εμφανίζεται σε νέες εγγραφές· οι παλιές την κρατούν.')}</p></div></div>
 <div class="ux-tabs seg">${Object.keys(LNAMES).map(k=>`<button class="${LT===k?'on':''}" data-lt="${k}">${esc(L2(LNAMES[k]))}</button>`).join('')}</div>${body}`;
 $$('[data-lt]').forEach(b=>b.onclick=()=>{LT=b.dataset.lt;vLists()});
 $$('[data-li]').forEach(b=>b.onclick=()=>{const x=md(LT)[+b.dataset.li],o=off[LT]=off[LT]||[];off[LT]=o.includes(x)?o.filter(y=>y!==x):[...o,x];audit(`Lists · ${LT} · ${x} toggled`);save();vLists()});
 const la=$('#liAdd');if(la)la.onsubmit=e=>{e.preventDefault();const v=new FormData(la).get('v').trim();if(v&&!md(LT).includes(v)){S.md[LT].push(v);audit(`Lists · ${LT} + ${v}`);save()}vLists()};
 $$('[data-bk]').forEach(b=>b.onclick=()=>{const x=S.md.banks[+b.dataset.bk];x.on=!x.on;save();vLists()});
 const ba=$('#bkAdd');if(ba)ba.onsubmit=e=>{e.preventDefault();const f=new FormData(ba);S.md.banks.push({id:'BANK'+pad(S.md.banks.length+1,3),n:f.get('n'),country:f.get('country'),code:f.get('code'),swift:f.get('swift'),on:true});save();vLists()};
 $$('[data-geo]').forEach(f=>f.onsubmit=e=>{e.preventDefault();const d=new FormData(f),c=f.dataset.geo,p=d.get('p').trim().toUpperCase(),ct=d.get('c').trim().toUpperCase();const g=S.md.geo[c];g[p]=g[p]||[];if(!g[p].includes(ct))g[p].push(ct);save();vLists()})}

/* ---------------- migration map: every Ultima field has a home ---------------- */
function vMigrate(){
 const ent=[
  ['Clients','Data Management → Clients','Πελάτες → καρτέλα (8 ενότητες)',CLIENT.flatMap(s=>s[3]).filter(f=>f[3]).map(f=>[f[3],L2(f[1])])],
  ['Projects','Data Management → Projects','Υποθέσεις → Στοιχεία φακέλου',[...CASEF.filter(f=>f[3]).map(f=>[f[3],L2(f[1])]),['Categories',E('Categories (multi)','Κατηγορίες (πολλαπλές)')],['Primary client',E('First client on the case','Πρώτος πελάτης της υπόθεσης')],['Created / Assigned / In progress / Completed / Settled / Abandoned',E('Case lifecycle (dates)','Κύκλος ζωής (ημερομηνίες)')],['Clients (tab)',E('Clients on this case + role','Πελάτες της υπόθεσης + ρόλος')]]],
  ['Documents','Project → Documents','Υπόθεση → Έγγραφα · Έγγραφα & πρωτότυπα',[...DOCF.filter(f=>f[3]).map(f=>[f[3],L2(f[1])]),['Project / Client',E('Case + clients on the document','Υπόθεση + πελάτες του εγγράφου')],['File',E('Uploaded file','Αρχείο')],['Status · Status date · Log status',E('Where the original is + movement log','Πού είναι το πρωτότυπο + ιστορικό διακίνησης')],['Document Category (Title · Order by · Active)',E('Lists → Document categories','Λίστες → Κατηγορίες εγγράφων')]]],
  ['Project tasks','Project → Tasks','Εργασίες (συζήτηση ανά εργασία)',[['Project',E('Case','Υπόθεση')],['Title',E('Title','Τίτλος')],['Details',E('First message','Πρώτο μήνυμα')],...TASKX.map(f=>[f[3],L2(f[1])]),['Assigner / Assignee',E('From → to','Από → προς')],['Deadline',E('Due date','Προθεσμία')],['Status',E('Open / done','Ανοιχτή / ολοκληρωμένη')],['Task comments (#, time, by, comment)',E('Messages in the task','Μηνύματα της εργασίας')]]],
  ['Properties','Project → Properties','Υπόθεση → Ακίνητα · Ακίνητα',[...PROPF.filter(f=>f[3]).map(f=>[f[3],L2(f[1])]),['Linked clients',E('Linked clients','Συνδεδεμένοι πελάτες')],['Project',E('Case','Υπόθεση')]]],
  ['Client contacts','Project → Client contacts','Υπόθεση → Επαφές',[...CONF.filter(f=>f[3]).map(f=>[f[3],L2(f[1])]),['Project',E('Case','Υπόθεση')]]],
  ['Professionals','Data Management → Professionals','Συνεργάτες',PROF.filter(f=>f[3]).map(f=>[f[3],L2(f[1])])],
  ['Accounting','Data Management → Accounting','Έξοδα υποθέσεων',[...CASHF.filter(f=>f[3]).map(f=>[f[3],L2(f[1])]),['Currency rate (1 USD = x EUR)',E('Case → Expenses → rate','Υπόθεση → Έξοδα → ισοτιμία')]]],
  ['Bank client accounts','Client → Bank client accounts','Πελάτης → Τράπεζες',BACCF.filter(f=>f[3]).map(f=>[f[3],L2(f[1])])],
  ['Bank project accounts','Project → Bank project accounts','Υπόθεση → Τράπεζες',[['Project',E('Case','Υπόθεση')],['Client',E('Client','Πελάτης')],['Bank Client Account',E('Account','Λογαριασμός')],['Notes',E('Notes','Σημειώσεις')]]],
  ['Taxation projects','Data Management → Taxation Projects','Φορολογικές δηλώσεις',TAXF.filter(f=>f[3]).map(f=>[f[3],L2(f[1])])],
  ['Appointments','Project → Appointments · Calendar','Ημερολόγιο · Υπόθεση → Ραντεβού',[['Appointment',E('Appointment (time, office, mode, consultant)','Ραντεβού (ώρα, γραφείο, τρόπος, σύμβουλος)')]]],
  ['Consultants','Administration → Consultants','Ρυθμίσεις → Χρήστες',[['Full name · E-mail · Telephone · Cell phone',E('User profile','Προφίλ χρήστη')],['Role (Admin / Supervisor / Superuser)',E('Permissions','Δικαιώματα')],['Username · Password',E('New sign-in (password reset by email)','Νέα σύνδεση (νέος κωδικός με email)')],['Order by · Photo · Can Assign Tasks · Accounting passport countries · Active',E('User settings','Ρυθμίσεις χρήστη')]]],
  ['Master data','Administration → Banks, Insurance Carriers, Professions, Project / Task Categories · Regions','Λίστες & κατηγορίες',[['Banks (ID, Bank, Country, Bank code, Swift, Active)',E('Banks','Τράπεζες')],['Insurance Carriers',E('Pension funds','Ασφαλιστικοί φορείς')],['Professions',E('Professions','Επαγγέλματα')],['Project Categories · Task Categories',E('Categories','Κατηγορίες')],['Countries · Provinces · Cities',E('Countries, regions, cities','Χώρες, περιοχές, πόλεις')]]],
  ['Dashboard','Dashboard · Notifications','Η μέρα μου · Ημερολόγιο · 🔔',[['Announcements',E('Announcements','Ανακοινώσεις')],['My Notifications (passport_expiring, document_expiring)',E('Bell notifications at 30 and 7 days','Ειδοποιήσεις στις 30 και 7 μέρες')],['Expiring documents / passports',E('Expiring soon','Λήγουν σύντομα')],['Calendar (7 event types)',E('Month calendar, same 7 types','Μηνιαίο ημερολόγιο, ίδιοι 7 τύποι')]]],
  ['Reports & logs','Reports · Statistics · Logs','Αναφορές · Στατιστικά · Ρυθμίσεις → Ιστορικό',[['Client / Project / Task / Property / Document / Accounting reports + Print/PDF',E('Lists with filters + Print/PDF','Λίστες με φίλτρα + Εκτύπωση/PDF')],['Statistics',E('Statistics','Στατιστικά')],['Logs (When, Actor, Action, Target, IP, Success, Message, Changes)',E('Audit log','Ιστορικό ενεργειών')]]],
  ['Tools','Tools','Ανακοινώσεις / Πρότυπα εγγράφων',[['Useful links & internal posts',E('Announcements','Ανακοινώσεις')]]]
 ];
 const total=ent.reduce((s,e)=>s+e[3].length,0);
 $('#view').innerHTML=`<div class="h1"><div><h1>${E('Moving from Ultima','Μεταφορά από το Ultima')}</h1><p>${E('Every screen and field of the current CRM and where it lives here. The import keeps the Ultima IDs (CLI…, PRJ…, DOC…, TASK…, CASH…), the files and the history.','Κάθε οθόνη και πεδίο του σημερινού CRM και πού βρίσκεται εδώ. Η μεταφορά κρατά τους κωδικούς του Ultima (CLI…, PRJ…, DOC…, TASK…, CASH…), τα αρχεία και το ιστορικό.')}</p></div>${printBtn()}</div>
 <div class="ux-stat"><div class="card"><b>${ent.length}</b><small>${E('Ultima areas','ενότητες Ultima')}</small></div><div class="card"><b>${total}</b><small>${E('fields & features mapped','πεδία & λειτουργίες')}</small></div><div class="card"><b class="ux-ok">0</b><small>${E('fields without a place','πεδία χωρίς θέση')}</small></div><div class="card"><b>${S.clients.length} / ${S.cases.length}</b><small>${E('clients / cases in this demo','πελάτες / υποθέσεις στο demo')}</small></div></div>
 <div class="card box" style="margin-bottom:14px"><h3>${E('How the move works','Πώς γίνεται η μεταφορά')}</h3><ol style="margin:0 0 0 18px;display:grid;gap:6px;font-size:14px"><li>${E('Copy of the Ultima database and files (read-only, nothing changes on Ultima).','Αντίγραφο της βάσης και των αρχείων του Ultima (μόνο ανάγνωση, τίποτα δεν αλλάζει στο Ultima).')}</li><li>${E('Test import here; the team checks 20 clients and 20 cases side by side.','Δοκιμαστική εισαγωγή εδώ· η ομάδα ελέγχει 20 πελάτες και 20 υποθέσεις δίπλα-δίπλα.')}</li><li>${E('Count check per table (clients, cases, documents, tasks, entries) must match 100%.','Έλεγχος πλήθους ανά πίνακα (πελάτες, υποθέσεις, έγγραφα, εργασίες, εγγραφές): πρέπει να ταιριάζει 100%.')}</li><li>${E('Final import on a weekend; Ultima stays available read-only.','Τελική μεταφορά Σαββατοκύριακο· το Ultima μένει διαθέσιμο για ανάγνωση.')}</li></ol><div class="ux-note">${E('Anything unexpected found in the database (an extra column) is kept on the record under “Other fields from Ultima”, never dropped.','Ό,τι απρόβλεπτο βρεθεί στη βάση (μια επιπλέον στήλη) κρατιέται στην εγγραφή, στην ενότητα «Άλλα πεδία από το Ultima», ποτέ δεν χάνεται.')}</div></div>
 ${ent.map(([n,u,o,fs],i)=>`<details class="card box" style="margin-bottom:10px" ${i<1?'open':''}><summary style="cursor:pointer;display:flex;justify-content:space-between;gap:10px;align-items:center;font-weight:600"><span>${esc(n)} <small class="muted" style="font-weight:500">· ${esc(u)}</small></span><span style="display:flex;gap:8px;align-items:center"><span class="pill lime">→ ${esc(o)}</span><span class="pill green">${fs.length}/${fs.length} ✓</span></span></summary><table class="tbl ux-map" style="margin-top:10px"><thead><tr><th>Ultima</th><th>${E('Here','Εδώ')}</th><th></th></tr></thead><tbody>${fs.map(([a,b])=>`<tr><td><code>${esc(a)}</code></td><td>${esc(b)}</td><td class="ux-ok">✓</td></tr>`).join('')}</tbody></table></details>`).join('')}`}

/* ---------------- register ---------------- */
VIEWS.client=vClientX;VIEWS.clients=vClientsX;VIEWS.case=vCase;VIEWS.cases=vCases;VIEWS.home=vHome;VIEWS.calendar=vCal;
VIEWS.docs=vDocs;VIEWS.props=vProps;VIEWS.pros=vPros;VIEWS.cash=vCash;VIEWS.taxp=vTaxp;VIEWS.stats=vStats;VIEWS.lists=vLists;VIEWS.migrate=vMigrate;
const render0=render;render=function(){ensure();render0()};
window.UX={ensure,MD,CLIENT};
ensure();save();render();
})();
