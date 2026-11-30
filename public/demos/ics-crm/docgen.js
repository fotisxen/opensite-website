/* ICS Workspace demo · documents from templates.
   Loaded after the main script: uses its globals (S, ME, T, tr, esc, go, VIEWS, openM, closeAll, toast, save, audit, C, K, U, OFF, TYPES, money).
   Flow: pick a template → pick the client (and case) → blanks fill from the client card → edit fields or the text itself →
   print / save as PDF, download Word, or save into the case and the client card. */
(function(){
const st=document.createElement('style');st.textContent=`
.dg{display:grid;grid-template-columns:330px 1fr;gap:16px;align-items:start}
.dg-side{position:sticky;top:12px;display:grid;gap:12px}
.dg-f{display:grid;gap:8px;max-height:calc(100vh - 260px);overflow:auto;padding-right:4px}
.dg-f label{display:grid;gap:4px;font:600 11.5px/1.2 var(--f);letter-spacing:.04em;text-transform:uppercase;color:var(--muted)}
.dg-f input,.dg-f textarea,.dg-sel select{font:400 14px/1.35 var(--f);letter-spacing:0;text-transform:none;color:var(--ink);padding:9px 10px;border-radius:9px;border:0;box-shadow:inset 0 0 0 1px var(--line);background:#fff;min-width:0;width:100%}
.dg-f input.miss,.dg-f textarea.miss{box-shadow:inset 0 0 0 2px #e8a33c;background:#fff8ec}
.dg-f label small{font-weight:500;text-transform:none;letter-spacing:0;color:#9a6a1c}
.dg-sel{display:grid;gap:8px}
.dg-sel label{display:grid;gap:4px;font:600 11.5px/1.2 var(--f);color:var(--muted);text-transform:uppercase;letter-spacing:.04em}
.dg-bar{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:12px}
.dg-paper{background:#e9e8e1;border-radius:16px;padding:24px;overflow:auto}
.a4{width:min(794px,100%);min-height:1050px;margin:0 auto;background:#fff;box-shadow:0 10px 40px rgba(0,0,0,.12);padding:64px 70px 70px;font:15.5px/1.6 "Noto Serif Display",Georgia,serif;color:#1a1a1a;outline:none}
.a4 .lh{display:flex;justify-content:space-between;align-items:flex-start;border-bottom:2px solid #9eaf00;padding-bottom:12px;margin-bottom:34px;font:12px/1.45 "Inter Tight",system-ui,sans-serif;color:#555}
.a4 .lh b{font:700 20px/1 "Inter Tight",system-ui,sans-serif;color:#0f1512;letter-spacing:-.02em}
.a4 h1{font:700 19px/1.3 "Inter Tight",system-ui,sans-serif;text-align:center;letter-spacing:.06em;margin:6px 0 22px}
.a4 p{margin:0 0 10px;min-height:1em}
.a4 .c{text-align:center;font-weight:700;letter-spacing:.08em}
.a4 .r{text-align:right;margin-bottom:2px}
.a4 .sm{font-size:12.5px;color:#666;font-style:italic}
.a4 .fld{background:#eef6c8;border-radius:3px;padding:0 2px;box-shadow:inset 0 -1px 0 #9eaf00}
.a4 .fld.empty{background:#fff1d6;box-shadow:inset 0 -1px 0 #e8a33c;color:#b07514;cursor:pointer}
.a4 .fld.hl{outline:2px solid #9eaf00}
.dg-tip{font-size:12.5px;color:var(--muted);text-align:center;margin-top:10px}
.tpl-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:12px}
.tpl{padding:18px;display:flex;flex-direction:column;gap:8px}
.tpl h3{font:600 16px/1.3 var(--f);margin:0}
.tpl pre{font:12.5px/1.45 var(--f);white-space:pre-wrap;color:var(--muted);max-height:96px;overflow:hidden;margin:0;-webkit-mask:linear-gradient(#000 60%,transparent)}
.tpl .acts{display:flex;gap:6px;flex-wrap:wrap;margin-top:auto}
.te textarea{width:100%;min-height:340px;font:13.5px/1.5 ui-monospace,Consolas,monospace;padding:12px;border-radius:10px;border:0;box-shadow:inset 0 0 0 1px var(--line)}
.te .chips{display:flex;gap:5px;flex-wrap:wrap;margin:8px 0}
.te .chips button{font:600 11.5px/1 var(--f);padding:6px 8px;border-radius:7px;background:#eef1dc}
.gd{display:flex;gap:10px;align-items:center;padding:9px 0;border-bottom:1px solid var(--line);cursor:pointer;text-align:left;width:100%}
.gd:last-child{border:0}.gd .ic{width:30px;height:36px;border-radius:5px;background:#f6e9e6;color:#b23a26;display:grid;place-items:center;font:700 10px/1 var(--f);flex:none}
@media (max-width:1000px){.dg{grid-template-columns:1fr}.dg-side{position:static}.dg-f{max-height:none}.a4{padding:36px 28px;min-height:0}}
`;document.head.appendChild(st);

const TPL=()=>{if(!S.templates)S.templates=JSON.parse(JSON.stringify(window.ICS_TPL));return S.templates};
const GD=()=>{if(!S.gdocs)S.gdocs=[];return S.gdocs};
const DF=window.ICS_DF;
const keysOf=body=>[...new Set([...body.matchAll(/\{\{(\w+)\}\}/g)].map(m=>m[1]))];
const fdate=(iso,lang)=>{if(!iso)return '';const d=new Date(iso.length===10?iso+'T12:00':iso);return isNaN(d)?iso:d.toLocaleDateString(lang==='el'?'el-GR':'en-CA',{day:'2-digit',month:'2-digit',year:'numeric'})};
function ctx(t,c,k){const el=t.lang==='el',p=k&&k.props&&k.props[0],own=k?U[k.own]:U[ME],off=(own||U[ME]).off;
 const inv=k?S.invoices.find(i=>i.c===k.id):null;
 return {nameGr:c?(c.nameGr||c.n):'',n:c?c.n:'',father:c?c.father||'':'',mother:c?c.mother||'':'',dob:c?fdate(c.dob,t.lang):'',pob:c?c.pob||'':'',idno:c?c.idno||'':'',afm:c?c.afm||'':'',amka:c?c.amka||'':'',addr:c?c.addr||'':'',ph:c?c.ph[0]||'':'',em:c?c.em[0]||'':'',
  caseId:k?k.id:'',caseTitle:k?k.t:'',propAddr:p?p.a:'',kaek:p?p.k:'',deceased:'',deathDate:'',
  rep:own?own.n:'',authority:el?'κάθε αρμόδιας Δ.Ο.Υ., Δήμου, Ληξιαρχείου και του Κτηματολογίου':'',purpose:k?k.t:'',municipality:'',consulate:c?(el?OFF[c.off].el:c.off):'',
  docList:k?k.docs.filter(d=>d.s!=='req').map(d=>'• '+d.n.replace(/\.pdf$/i,'')).join('\n'):'',
  scope:k?TYPES[k.type].steps.map(s=>'• '+s[0]).join('\n'):'',fee:inv?money(inv.amt,inv.cur):'',
  place:el?OFF[off].el:off,date:fdate(new Date().toISOString(),t.lang)}}

let D=null; // the document being edited
function bodyHtml(t,vals){const f=k=>{const v=(vals[k]??'').trim();return `<span class="fld${v?'':' empty'}" data-k="${k}">${v?esc(v).replace(/\n/g,'<br>'):'……………'}</span>`};
 return t.body.split('\n').map(line=>{const m=line.match(/^(#|\^|>|~) ?/),txt=(m?line.slice(m[0].length):line).replace(/\{\{(\w+)\}\}/g,(a,k)=>f(k));
  if(!line.trim())return '<p></p>';return m?({'#':`<h1>${txt}</h1>`,'^':`<p class="c">${txt}</p>`,'>':`<p class="r">${txt}</p>`,'~':`<p class="sm">${txt}</p>`})[m[1]]:`<p>${txt}</p>`}).join('')}
const head=()=>`<div class="lh" contenteditable="false"><div><b>ICS</b><br>Integrated Consulting Services</div><div style="text-align:right">233 Leof. Syggrou · 171 21 Nea Smyrni, Athens<br>1315 Lawrence Ave E. #203 · Toronto ON M3A 3R3<br>info@icsgr.com · 1.866.496.4539</div></div>`;

function newDoc(tplId,clId,kId){const t=TPL().find(x=>x.id===tplId)||TPL()[0];const c=clId?C(clId):null;let k=kId?K(kId):null;
 if(!k&&c)k=S.cases.find(x=>x.cl.some(y=>y[0]===c.id))||null;
 D={tpl:t.id,cl:c?c.id:'',k:k?k.id:'',vals:ctx(t,c,k),html:null,saved:null};go('doc')}
function openSaved(id){const g=GD().find(x=>x.id===id);if(!g)return;D={tpl:g.tpl,cl:g.cl,k:g.k,vals:{...g.vals},html:g.html,saved:g.id};go('doc')}

function vDoc(){if(!D)return go('templates');const t=TPL().find(x=>x.id===D.tpl)||TPL()[0],c=C(D.cl),cs=c?S.cases.filter(k=>k.cl.some(y=>y[0]===c.id)):[];
 const keys=keysOf(t.body),miss=keys.filter(k=>!(D.vals[k]||'').trim()).length;
 const clientKeys=['nameGr','father','mother','dob','pob','idno','afm','amka','addr'];
 $('#view').innerHTML=`<button class="back" data-go="${D.cl?'client':'templates'}" ${D.cl?`data-id="${D.cl}"`:''}>← ${D.cl?esc(c?c.n:''):T('Templates','Πρότυπα','Modèles')}</button>
 <div class="h1"><div><h1>${esc(tr(t.n))}</h1><p>${c?esc(c.n):T('No client selected','Δεν επιλέχθηκε πελάτης','Aucun client')}${D.k?' · '+D.k:''} · ${miss?`<b style="color:#b07514">${miss} ${T('blanks to fill','κενά για συμπλήρωση','champs à remplir')}</b>`:`<b style="color:#4c5800">✓ ${T('all filled in','όλα συμπληρωμένα','tout est rempli')}</b>`}</p></div>
 <div class="dg-bar"><button class="btn l" id="dgTpl">✎ ${T('Edit template text','Επεξεργασία προτύπου','Modifier le modèle')}</button><button class="btn l" id="dgWord">⬇ Word</button><button class="btn l" id="dgPrint">🖨 ${T('Print / PDF','Εκτύπωση / PDF','Imprimer / PDF')}</button><button class="btn g" id="dgSave">💾 ${D.saved?T('Update in the file','Ενημέρωση στον φάκελο','Mettre à jour'):T('Save to the file','Αποθήκευση στον φάκελο','Enregistrer au dossier')}</button></div></div>
 <div class="dg"><div class="dg-side">
  <div class="card box dg-sel"><label>${T('Template','Πρότυπο','Modèle')}<select id="dgT">${TPL().map(x=>`<option value="${x.id}" ${x.id===t.id?'selected':''}>${esc(tr(x.n))}</option>`).join('')}</select></label>
   <label>${T('Client','Πελάτης','Client')}<select id="dgC"><option value="">—</option>${S.clients.map(x=>`<option value="${x.id}" ${x.id===D.cl?'selected':''}>${esc(x.n)}</option>`).join('')}</select></label>
   <label>${T('Case','Υπόθεση','Dossier')}<select id="dgK"><option value="">—</option>${cs.map(x=>`<option value="${x.id}" ${x.id===D.k?'selected':''}>${x.id} · ${esc(x.t)}</option>`).join('')}</select></label></div>
  <div class="card box"><h3 style="margin-bottom:10px">${T('Details','Στοιχεία','Détails')} <span class="muted" style="font-weight:500;font-size:12.5px">${T('from the client card · edit freely','από την καρτέλα · αλλάζουν ελεύθερα','de la fiche · modifiables')}</span></h3>
   <div class="dg-f">${keys.map(k=>{const v=D.vals[k]||'',big=/docList|scope/.test(k)||v.includes('\n');return `<label>${esc(tr(DF[k]||[k,k,k]))}${!v.trim()?` <small>· ${T('missing','λείπει','manquant')}</small>`:''}${big?`<textarea rows="3" data-v="${k}" class="${v.trim()?'':'miss'}">${esc(v)}</textarea>`:`<input data-v="${k}" value="${esc(v)}" class="${v.trim()?'':'miss'}">`}</label>`}).join('')}</div>
   ${c?`<button class="btn l s" id="dgBack" style="margin-top:10px;width:100%">↩ ${T('Copy new details back to the client card','Πέρασμα νέων στοιχείων στην καρτέλα πελάτη','Copier dans la fiche client')}</button>`:''}</div>
 </div>
 <div><div class="dg-paper"><div class="a4" id="a4" contenteditable="true" spellcheck="false">${D.html||head()+bodyHtml(t,D.vals)}</div></div>
 <div class="dg-tip">${T('Click anywhere on the page to change the wording. Orange marks are blanks still to fill.','Πατήστε οπουδήποτε στη σελίδα για να αλλάξετε τη διατύπωση. Τα πορτοκαλί σημεία είναι κενά που μένουν.','Cliquez sur la page pour modifier le texte. Les marques orange sont des champs à remplir.')}</div></div></div>`;
 bindCommon();$$('#view .back').forEach(b=>b.onclick=()=>D.cl?go('client',D.cl):go('templates'));
 const a4=$('#a4');const keep=()=>{D.html=a4.innerHTML};a4.oninput=keep;
 $$('.dg-f [data-v]').forEach(i=>{i.oninput=()=>{const k=i.dataset.v,v=i.value;D.vals[k]=v;i.classList.toggle('miss',!v.trim());const m2=keys.filter(k2=>!(D.vals[k2]||'').trim()).length,pb=$('#view .h1 p b');if(pb){pb.style.color=m2?'#b07514':'#4c5800';pb.textContent=m2?`${m2} ${T('blanks to fill','κενά για συμπλήρωση','champs à remplir')}`:`✓ ${T('all filled in','όλα συμπληρωμένα','tout est rempli')}`}const lb=i.closest('label').querySelector('small');if(lb)lb.style.display=v.trim()?'none':'';a4.querySelectorAll(`.fld[data-k="${k}"]`).forEach(s=>{s.classList.toggle('empty',!v.trim());s.innerHTML=v.trim()?esc(v).replace(/\n/g,'<br>'):'……………'});keep()};
  i.onfocus=()=>{a4.querySelectorAll(`.fld[data-k="${i.dataset.v}"]`).forEach(s=>s.classList.add('hl'));const f=a4.querySelector(`.fld[data-k="${i.dataset.v}"]`);if(f)f.scrollIntoView({block:'center',behavior:'smooth'})};
  i.onblur=()=>a4.querySelectorAll('.fld.hl').forEach(s=>s.classList.remove('hl'))});
 a4.onclick=e=>{const f=e.target.closest('.fld');if(f&&f.classList.contains('empty')){const i=$(`.dg-f [data-v="${f.dataset.k}"]`);if(i){e.preventDefault();i.focus()}}};
 $('#dgT').onchange=e=>{const t2=TPL().find(x=>x.id===e.target.value);const base=ctx(t2,C(D.cl),K(D.k));D={...D,tpl:t2.id,vals:{...base,...Object.fromEntries(Object.entries(D.vals).filter(([k,v])=>v&&!['date','place','authority','purpose'].includes(k)))},html:null};vDoc()};
 $('#dgC').onchange=e=>{const c2=C(e.target.value),k2=c2?S.cases.find(x=>x.cl.some(y=>y[0]===c2.id)):null;D={...D,cl:c2?c2.id:'',k:k2?k2.id:'',vals:ctx(t,c2,k2),html:null};vDoc()};
 $('#dgK').onchange=e=>{const k2=K(e.target.value);D={...D,k:k2?k2.id:'',vals:{...D.vals,...Object.fromEntries(Object.entries(ctx(t,C(D.cl),k2)).filter(([k])=>['caseId','caseTitle','propAddr','kaek','purpose','docList','scope','fee','rep'].includes(k)))},html:null};vDoc()};
 if($('#dgBack'))$('#dgBack').onclick=()=>{const c2=C(D.cl);let n=0;clientKeys.forEach(k=>{let v=(D.vals[k]||'').trim();if(!v||!keys.includes(k))return;if(k==='nameGr'&&v===c2.n)return;if(k==='dob'){const m=v.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);if(m)v=`${m[3]}-${m[2]}-${m[1]}`}if((c2[k]||'')!==v){c2[k]=v;n++}});audit(`Client ${c2.n} · ${n} fields updated from a document`);save();toast(n?T(`${n} fields saved to the client card`,`${n} στοιχεία αποθηκεύτηκαν στην καρτέλα`,`${n} champs enregistrés`):T('The card already has these details','Η καρτέλα έχει ήδη αυτά τα στοιχεία','La fiche est déjà à jour'))};
 $('#dgTpl').onclick=()=>editTpl(t.id,true);
 $('#dgPrint').onclick=()=>printDoc(a4.innerHTML,tr(t.n));
 $('#dgWord').onclick=()=>{const name=`${tr(t.n)}${c?' - '+c.n:''}.doc`;const h=`<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word"><head><meta charset="utf-8"><style>${PRINT_CSS}</style></head><body>${clean(a4.innerHTML)}</body></html>`;const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['﻿'+h],{type:'application/msword'}));a.download=name;a.click();toast(T('Word file downloaded','Το αρχείο Word κατέβηκε','Fichier Word téléchargé'))};
 $('#dgSave').onclick=()=>{const k2=K(D.k),title=`${tr(t.n)}${c?' – '+c.n:''}`;let g=D.saved&&GD().find(x=>x.id===D.saved);
  if(g){Object.assign(g,{html:a4.innerHTML,vals:{...D.vals},at:Date.now(),by:ME})}
  else{g={id:'D'+(GD().length+101),tpl:t.id,cl:D.cl,k:D.k,title,html:a4.innerHTML,vals:{...D.vals},at:Date.now(),by:ME};GD().unshift(g);D.saved=g.id;
   if(k2){k2.docs.push({n:title+'.pdf',s:'rec',by:ME,d:Date.now(),fresh:true,gen:g.id});k2.log.unshift([ME,Date.now(),'Created “'+title+'” from a template'])}}
  audit(`Document “${title}” ${D.saved===g.id?'saved':'updated'}${k2?' in '+k2.id:''}`);save();vDoc();
  toast(k2?T(`Saved in ${k2.id} › Documents and in the client card`,`Αποθηκεύτηκε στο ${k2.id} › Έγγραφα και στην καρτέλα του πελάτη`,`Enregistré dans ${k2.id} › Documents et la fiche client`):T('Saved in the client card','Αποθηκεύτηκε στην καρτέλα του πελάτη','Enregistré dans la fiche client'))};
}
const PRINT_CSS=`@page{size:A4;margin:18mm 20mm}body{font:12pt/1.55 "Noto Serif Display",Georgia,serif;color:#111;margin:0}
.lh{display:flex;justify-content:space-between;border-bottom:2px solid #9eaf00;padding-bottom:10px;margin-bottom:28px;font:9pt/1.45 Arial,sans-serif;color:#555}.lh b{font:700 15pt Arial,sans-serif;color:#0f1512}
h1{font:700 14pt/1.3 Arial,sans-serif;text-align:center;letter-spacing:.06em;margin:4px 0 18px}p{margin:0 0 8px;min-height:1em}.c{text-align:center;font-weight:700;letter-spacing:.08em}.r{text-align:right;margin-bottom:2px}.sm{font-size:9.5pt;color:#666;font-style:italic}`;
const clean=h=>h.replace(/<span class="fld empty"[^>]*>[^<]*<\/span>/g,'………………………').replace(/<span class="fld[^"]*"[^>]*>(.*?)<\/span>/g,'$1').replace(/ contenteditable="[^"]*"/g,'');
function printDoc(html,title){const f=document.createElement('iframe');f.style.cssText='position:fixed;right:0;bottom:0;width:0;height:0;border:0';document.body.appendChild(f);
 const d=f.contentDocument;d.open();d.write(`<!doctype html><html><head><meta charset="utf-8"><title>${esc(title)}</title><style>${PRINT_CSS}</style></head><body>${clean(html)}</body></html>`);d.close();
 setTimeout(()=>{f.contentWindow.focus();f.contentWindow.print();setTimeout(()=>f.remove(),60000)},250)}

function editTpl(id,fromDoc){const t=id?TPL().find(x=>x.id===id):null;const keys=Object.keys(DF);
 openM(`<h2>${t?T('Edit template','Επεξεργασία προτύπου','Modifier le modèle'):T('New template','Νέο πρότυπο','Nouveau modèle')}${X}</h2><form class="fm te" id="tef">
 <label>${T('Name','Όνομα','Nom')}<input name="n" value="${esc(t?tr(t.n):'')}" required></label>
 <label>${T('Text','Κείμενο','Texte')}<textarea name="b" id="teB">${esc(t?t.body:'# ΤΙΤΛΟΣ\n\nΟ/Η {{nameGr}}, του {{father}}, με Α.Φ.Μ. {{afm}}, …\n\n> {{place}}, {{date}}')}</textarea></label>
 <div class="muted" style="font-size:12.5px">${T('Click a field to insert it where the cursor is. Lines starting with # are titles, ^ centred, > right-aligned.','Πατήστε ένα πεδίο για να μπει εκεί που είναι ο κέρσορας. Γραμμές με # είναι τίτλοι, ^ στο κέντρο, > δεξιά.','Cliquez sur un champ pour l’insérer au curseur. # titre, ^ centré, > à droite.')}</div>
 <div class="chips">${keys.map(k=>`<button type="button" data-ins="${k}">${esc(tr(DF[k]))}</button>`).join('')}</div>
 <div style="display:flex;gap:8px;justify-content:flex-end">${cancelBtn()}<button class="btn g">${T('Save template','Αποθήκευση προτύπου','Enregistrer')}</button></div></form>`);
 const ta=$('#teB');$$('[data-ins]').forEach(b=>b.onclick=()=>{const s=ta.selectionStart,e=ta.selectionEnd,ins=`{{${b.dataset.ins}}}`;ta.value=ta.value.slice(0,s)+ins+ta.value.slice(e);ta.focus();ta.selectionStart=ta.selectionEnd=s+ins.length});
 $('#tef').onsubmit=e=>{e.preventDefault();const n=e.target.n.value.trim(),b=ta.value;let tt=t;
  if(tt){tt.body=b;tt.n=[n,n,n]}else{tt={id:'t'+Date.now(),cat:'custom',lang:/[α-ω]/i.test(b)?'el':'en',n:[n,n,n],body:b};TPL().push(tt)}
  audit(`Template “${n}” ${t?'edited':'created'}`);save();closeAll();toast(T('Template saved · every new document uses it','Το πρότυπο αποθηκεύτηκε · το χρησιμοποιούν όλα τα νέα έγγραφα','Modèle enregistré'));
  if(fromDoc&&D){D.tpl=tt.id;D.vals={...ctx(tt,C(D.cl),K(D.k)),...D.vals};D.html=null;vDoc()}else vTpl()}}

function pickClient(tplId){openM(`<h2>${T('New document','Νέο έγγραφο','Nouveau document')}${X}</h2><div class="fm">
 <label>${T('Template','Πρότυπο','Modèle')}<select id="pkT">${TPL().map(x=>`<option value="${x.id}" ${x.id===tplId?'selected':''}>${esc(tr(x.n))}</option>`).join('')}</select></label>
 <label>${T('For client','Για τον πελάτη','Pour le client')}<select id="pkC">${S.clients.map(x=>`<option value="${x.id}">${esc(x.n)}${x.afm?' · ΑΦΜ '+esc(x.afm):''}</option>`).join('')}</select></label>
 <div class="muted" style="font-size:13px">${T('The blanks fill in from the client card and the client’s case. You can change everything before printing.','Τα κενά συμπληρώνονται από την καρτέλα και την υπόθεση του πελάτη. Μπορείτε να αλλάξετε τα πάντα πριν την εκτύπωση.','Les champs se remplissent depuis la fiche et le dossier du client. Tout reste modifiable.')}</div>
 <div style="display:flex;gap:8px;justify-content:flex-end">${cancelBtn()}<button class="btn g" id="pkGo">${T('Create','Δημιουργία','Créer')}</button></div></div>`);
 $('#pkGo').onclick=()=>{closeAll();newDoc($('#pkT').value,$('#pkC').value)}}

function pickClientFor(clId,kId){const c=C(clId);if(!c)return pickClient();
 openM(`<h2>${T('New document for ','Νέο έγγραφο για ','Nouveau document pour ')}${esc(c.n)}${X}</h2><div class="fm">
 <div style="display:grid;gap:8px">${TPL().map(t=>`<button class="chip" data-pt="${t.id}" style="text-align:left"><span><b>${esc(tr(t.n))}</b><small>${keysOf(t.body).length} ${T('fields fill in from the card','πεδία από την καρτέλα','champs depuis la fiche')}</small></span><span class="pill">${t.lang==='el'?'ΕΛ':'EN'}</span></button>`).join('')}</div>
 <div style="display:flex;gap:8px;justify-content:flex-end">${cancelBtn()}</div></div>`);
 $$('[data-pt]').forEach(b=>b.onclick=()=>{closeAll();newDoc(b.dataset.pt,c.id,kId)})}

function vTpl(){const gd=GD();
 $('#view').innerHTML=`<div class="h1"><div><h1>${T('Document templates','Πρότυπα εγγράφων','Modèles de documents')}</h1><p>${T('Authorisations, powers of attorney, applications, letters. Pick a template and a client: the blanks fill themselves.','Εξουσιοδοτήσεις, πληρεξούσια, αιτήσεις, επιστολές. Διαλέξτε πρότυπο και πελάτη: τα κενά συμπληρώνονται μόνα τους.','Autorisations, procurations, demandes, lettres. Choisissez un modèle et un client : les champs se remplissent seuls.')}</p></div>
 <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn l" id="tNew">+ ${T('New template','Νέο πρότυπο','Nouveau modèle')}</button><button class="btn g" id="tDoc">📄 ${T('New document','Νέο έγγραφο','Nouveau document')}</button></div></div>
 <div class="tpl-g">${TPL().map(t=>`<div class="card tpl"><div style="display:flex;justify-content:space-between;gap:8px;align-items:flex-start"><h3>${esc(tr(t.n))}</h3><span class="pill">${t.lang==='el'?'ΕΛ':'EN'}</span></div><pre>${esc(t.body.replace(/^[#^>~] /gm,'').trim().slice(0,260))}</pre><div class="muted" style="font-size:12px">${keysOf(t.body).length} ${T('fields fill in automatically','πεδία συμπληρώνονται αυτόματα','champs automatiques')}</div><div class="acts"><button class="btn g s" data-nd="${t.id}">📄 ${T('Use','Χρήση','Utiliser')}</button><button class="btn l s" data-et="${t.id}">✎ ${T('Edit text','Επεξεργασία','Modifier')}</button></div></div>`).join('')}</div>
 <div class="card box" style="margin-top:14px"><h3>${T('Recent documents','Πρόσφατα έγγραφα','Documents récents')}</h3>${gd.map(g=>gdRow(g,true)).join('')||`<div class="muted">${T('None yet. Create one from a template or from a client card.','Κανένα ακόμη. Φτιάξτε ένα από πρότυπο ή από την καρτέλα πελάτη.','Aucun pour l’instant.')}</div>`}</div>`;
 bindCommon();$('#tNew').onclick=()=>editTpl(null);$('#tDoc').onclick=()=>pickClient();
 $$('[data-nd]').forEach(b=>b.onclick=()=>pickClient(b.dataset.nd));$$('[data-et]').forEach(b=>b.onclick=()=>editTpl(b.dataset.et));$$('[data-gd]').forEach(b=>b.onclick=()=>openSaved(b.dataset.gd))}
const gdRow=(g,showClient)=>`<button class="gd" data-gd="${g.id}"><span class="ic">PDF</span><span style="flex:1"><b style="font-weight:600">${esc(g.title)}</b><div class="muted" style="font-size:12.5px">${showClient&&C(g.cl)?esc(C(g.cl).n)+' · ':''}${g.k?g.k+' · ':''}${U[g.by]?.n.split(' ')[0]||''} · ${rel(g.at)}</div></span><span class="muted">✎</span></button>`;

VIEWS.templates=vTpl;VIEWS.doc=vDoc;
window.DG={newDoc,pickClient,pickClientFor,openSaved,gdRow,GD};
if(R.v==='templates'||R.v==='doc')render(); else chrome();
})();
