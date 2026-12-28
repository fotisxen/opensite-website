(async function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let S=await KZ.load();await KZ.resolve(S);
const CAT={gamos:'Γάμος',vaftisi:'Βάπτιση',istories:'Ιστορίες'};
let tab='home',gsel=S.galleries[0]&&S.galleries[0].id;

/* login (demo) */
if(sessionStorage.kzAdmin)enter();
$('#lf').onsubmit=e=>{e.preventDefault();if(!$('#pw').value){$('#pw').focus();return}sessionStorage.kzAdmin=1;enter()};
function enter(){$('#login').style.display='none';$('#app').classList.add('on');show(location.hash.slice(1)||'home');badge()}
$('#out').onclick=()=>{sessionStorage.removeItem('kzAdmin');location.reload()};
$('#reset').onclick=async()=>{if(!confirm('Να γυρίσουν όλα όπως ήταν στην αρχή; Θα σβηστούν οι αλλαγές και οι φωτογραφίες που ανεβάσατε.'))return;await KZ.reset();location.reload()};

/* save */
let tm;function save(){clearTimeout(tm);tm=setTimeout(async()=>{await KZ.save(S);const s=$('#saved');s.classList.add('on');clearTimeout(s._t);s._t=setTimeout(()=>s.classList.remove('on'),1800)},350)}
function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('on'),2200)}
async function badge(){const m=await KZ.messages();const b=$('#mc');b.hidden=!m.length;b.textContent=m.length}

/* tabs */
$('#tabs').onclick=e=>{const b=e.target.closest('button');if(b)show(b.dataset.t)};
function show(t){tab=t;history.replaceState(null,'','#'+t);$$('#tabs button').forEach(b=>b.classList.toggle('on',b.dataset.t===t));
  $('#tt').textContent={home:'Αρχική σελίδα',gal:'Γκαλερί',txt:'Κείμενα',pn:'Photonesto',info:'Στοιχεία επικοινωνίας',msg:'Μηνύματα'}[t]||'';
  ({home:pHome,gal:pGal,txt:pTxt,pn:pPn,info:pInfo,msg:pMsg}[t]||pHome)();scrollTo(0,0)}

/* bind inputs: data-k="path.to.key" */
function bind(root,obj){$$('[data-k]',root).forEach(el=>{const k=el.dataset.k;const v=k.split('.').reduce((o,x)=>o[x],obj);
  if(el.type==='checkbox')el.checked=!!v;else if(el.dataset.lines!==undefined)el.value=(v||[]).join('\n');else el.value=v??'';
  el.addEventListener(el.type==='checkbox'||el.tagName==='SELECT'?'change':'input',()=>{const ks=k.split('.');const last=ks.pop();const o=ks.reduce((o,x)=>o[x],obj);
    o[last]=el.type==='checkbox'?el.checked:el.dataset.lines!==undefined?el.value.split('\n').map(s=>s.trim()).filter(Boolean):el.value;save();el.dispatchEvent(new CustomEvent('saved',{bubbles:true}))})})}

/* photo grid with drag & drop */
function pics(arr,{cover,onCover,onChange}){
  const w=document.createElement('div');w.className='pics';
  const draw=()=>{w.innerHTML=arr.map((p,i)=>`<div class="pic" draggable="true" data-i="${i}"><img src="${KZ.url(p,'t')}" alt="">${cover===i?'<span class="cov">ΕΞΩΦΥΛΛΟ</span>':''}<span class="n">${i+1}</span>
    <div class="tools"><span style="display:flex;gap:4px"><button data-a="l" title="Πιο μπροστά">←</button><button data-a="r" title="Πιο πίσω">→</button></span><span style="display:flex;gap:4px">${onCover?`<button data-a="c" title="Εξώφυλλο">★</button>`:''}<button data-a="x" title="Αφαίρεση">✕</button></span></div></div>`).join('')+`<label class="add" data-add><span><b>+</b>Ανέβασμα<br>φωτογραφιών</span></label>`};
  const move=(a,b)=>{if(b<0||b>=arr.length)return;const [x]=arr.splice(a,1);arr.splice(b,0,x);if(cover!=null){if(cover===a)cover=b;else if(a<cover&&b>=cover)cover--;else if(a>cover&&b<=cover)cover++;onCover&&onCover(cover,true)}draw();onChange()};
  w.addEventListener('click',async e=>{const b=e.target.closest('button[data-a]');if(b){const i=+b.closest('.pic').dataset.i,a=b.dataset.a;
      if(a==='l')move(i,i-1);if(a==='r')move(i,i+1);
      if(a==='c'){cover=i;onCover(i);draw();toast('Ορίστηκε εξώφυλλο')}
      if(a==='x'){if(arr.length<2){toast('Χρειάζεται τουλάχιστον μία φωτογραφία');return}arr.splice(i,1);if(cover!=null&&cover>=arr.length){cover=0;onCover&&onCover(0,true)}else if(cover!=null&&i<cover){cover--;onCover&&onCover(cover,true)}draw();onChange();toast('Αφαιρέθηκε')}
      return}
    if(e.target.closest('[data-add]')){const f=$('#file');f.value='';f.onchange=async()=>{const fs=[...f.files];if(!fs.length)return;toast('Ανέβασμα '+fs.length+'…');for(const x of fs){arr.push(await KZ.shrink(x))}draw();onChange();toast('Προστέθηκαν '+fs.length+' φωτογραφίες')};f.click()}});
  let from=null;
  w.addEventListener('dragstart',e=>{const p=e.target.closest('.pic');if(!p)return;from=+p.dataset.i;p.classList.add('drag');e.dataTransfer.effectAllowed='move'});
  w.addEventListener('dragend',()=>{$$('.pic',w).forEach(p=>p.classList.remove('drag','over'))});
  w.addEventListener('dragover',e=>{const p=e.target.closest('.pic');if(!p||from==null)return;e.preventDefault();$$('.pic',w).forEach(x=>x.classList.toggle('over',x===p))});
  w.addEventListener('drop',e=>{const p=e.target.closest('.pic');if(!p||from==null)return;e.preventDefault();move(from,+p.dataset.i);from=null});
  draw();return w;
}

/* ---- Αρχική ---- */
function pHome(){
  $('#pane').innerHTML=`<div class="card"><h3>Κεντρικό μήνυμα</h3><p class="hint">Το πρώτο που βλέπει ο επισκέπτης.</p>
    <label class="f"><span>Τίτλος</span><input data-k="heroTitle"></label><label class="f" style="margin:0"><span>Υπότιτλος</span><textarea data-k="heroSub" style="min-height:70px"></textarea></label></div>
  <div class="card"><div style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;align-items:start"><div><h3>Φωτογραφίες που εναλλάσσονται</h3><p class="hint">Σύρετε για να αλλάξετε σειρά. Η πρώτη εμφανίζεται πρώτη.</p></div><button class="btn g" id="pick">+ Από τις γκαλερί</button></div><div id="hp"></div></div>`;
  bind($('#pane'),S);
  $('#hp').appendChild(pics(S.hero,{onChange:save}));
  $('#pick').onclick=()=>picker(sel=>{S.hero.push(...sel);save();pHome();toast('Προστέθηκαν '+sel.length)});
}
function picker(cb){
  const all=[];S.galleries.forEach(g=>g.photos.forEach(p=>all.push([g.title,p])));const chosen=new Set();
  $('#mbox').innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;gap:10px"><h3 style="font-weight:500">Διαλέξτε φωτογραφίες</h3><span style="display:flex;gap:8px"><button class="btn g" id="mc0">Άκυρο</button><button class="btn" id="mok">Προσθήκη</button></span></div>
    ${S.galleries.map(g=>`<p style="font-size:12px;color:var(--mute);margin:16px 0 8px">${esc(g.title)}</p><div class="pics">${g.photos.map(p=>{const i=all.findIndex(a=>a[1]===p);return `<div class="pic" data-i="${i}"><img loading="lazy" src="${KZ.url(p,'t')}" alt=""></div>`}).join('')}</div>`).join('')}`;
  $('#modal').classList.add('on');
  $('#mbox').onclick=e=>{const p=e.target.closest('.pic');if(p){const i=+p.dataset.i;chosen.has(i)?chosen.delete(i):chosen.add(i);p.classList.toggle('sel')}};
  $('#mc0').onclick=()=>$('#modal').classList.remove('on');
  $('#mok').onclick=()=>{$('#modal').classList.remove('on');if(chosen.size)cb([...chosen].map(i=>all[i][1].slice()))};
}

/* ---- Γκαλερί ---- */
function pGal(){
  const g=S.galleries.find(x=>x.id===gsel)||S.galleries[0];if(g)gsel=g.id;
  $('#pane').innerHTML=`<div class="gl"><div class="glist" id="gls"></div><div id="ged"></div></div>`;
  const drawList=()=>{$('#gls').innerHTML=Object.keys(CAT).map(c=>`<h4>${CAT[c]}</h4>`+S.galleries.filter(x=>x.cat===c).map(x=>`<button data-g="${x.id}" class="${x.id===gsel?'on':''} ${x.visible===false?'off':''}"><img src="${KZ.url(x.photos[x.cover]||x.photos[0],'t')}" alt=""><span>${esc(x.title)}<small>${x.photos.length} φωτ.${x.visible===false?' · κρυφή':''}</small></span></button>`).join('')).join('')+`<div style="padding:12px 8px 6px"><button class="btn g" id="newg" style="width:100%;justify-content:center">+ Νέα γκαλερί</button></div>`};
  drawList();
  $('#gls').onclick=e=>{const b=e.target.closest('[data-g]');if(b){gsel=b.dataset.g;pGal()}if(e.target.closest('#newg'))newGal()};
  if(!g)return;
  $('#ged').innerHTML=`<div class="card"><div style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:18px"><h3 style="font-size:20px;font-weight:400">${esc(g.title)}</h3><label class="tog"><input type="checkbox" data-k="visible"><i></i>Εμφανίζεται στο site</label></div>
    <div class="row"><label class="f"><span>Τίτλος</span><input data-k="title"></label><label class="f"><span>Κατηγορία</span><select data-k="cat">${Object.entries(CAT).map(([k,v])=>`<option value="${k}">${v}</option>`).join('')}</select></label></div>
    <label class="f"><span>Κείμενο</span><textarea data-k="text" style="min-height:70px"></textarea></label>
    <div class="row"><label class="f"><span>Εμφάνιση</span><select data-k="kind"><option value="album">Άλμπουμ (μία σελίδα τη φορά)</option><option value="grid">Πλέγμα φωτογραφιών</option></select></label>
    <label class="f"><span>Σύνδεσμος εκτυπώσεων στο Photonesto (προαιρετικό)</span><input data-k="buy" placeholder="https://photostation.photonesto.com/…"></label></div></div>
  <div class="card"><h3>Φωτογραφίες</h3><p class="hint">Σύρετε για σειρά · ★ για εξώφυλλο · ✕ για αφαίρεση.</p><div id="gp"></div></div>
  <div style="display:flex;justify-content:flex-end"><button class="btn r" id="delg">Διαγραφή γκαλερί</button></div>`;
  if(g.buy===undefined)g.buy='';if(g.visible===undefined)g.visible=true;
  bind($('#ged'),g);
  $('#ged').addEventListener('saved',drawList);
  $('#gp').appendChild(pics(g.photos,{cover:g.cover||0,onCover:(i)=>{g.cover=i;save();drawList()},onChange:()=>{save();drawList()}}));
  $('#delg').onclick=()=>{if(!confirm('Να διαγραφεί η γκαλερί «'+g.title+'»;'))return;S.galleries=S.galleries.filter(x=>x!==g);gsel=S.galleries[0]&&S.galleries[0].id;save();pGal();toast('Η γκαλερί διαγράφηκε')};
}
function newGal(){
  const f=$('#file');f.value='';toast('Διαλέξτε φωτογραφίες για τη νέα γκαλερί');
  f.onchange=async()=>{const fs=[...f.files];if(!fs.length)return;toast('Ανέβασμα '+fs.length+'…');const ph=[];for(const x of fs)ph.push(await KZ.shrink(x));
    const g={id:'g'+Date.now().toString(36),cat:'gamos',title:'Νέα γκαλερί',kind:'grid',text:'',photos:ph,cover:0,visible:true,buy:''};S.galleries.push(g);gsel=g.id;save();pGal();toast('Η γκαλερί δημιουργήθηκε')};
  f.click();
}

/* ---- Κείμενα ---- */
function pTxt(){
  $('#pane').innerHTML=`<div class="card"><h3>Το φωτογραφείο</h3><p class="hint">Η παρουσίαση στην αρχική σελίδα.</p>
    <label class="f"><span>Πρώτη παράγραφος (μεγάλα γράμματα)</span><textarea data-k="about"></textarea></label><label class="f" style="margin:0"><span>Δεύτερη παράγραφος</span><textarea data-k="about2"></textarea></label></div>
  <div class="card"><h3>Υπηρεσίες</h3><p class="hint">Μία ανά γραμμή.</p><textarea data-k="services" data-lines style="min-height:170px"></textarea></div>`;
  bind($('#pane'),S);
}

/* ---- Photonesto ---- */
function pPn(){
  $('#pane').innerHTML=`<div class="card"><div style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap"><div><h3>Σύνδεση με Photonesto</h3><p class="hint">Οι πελάτες σας βλέπουν και αγοράζουν τις φωτογραφίες τους στο Photonesto. Το site δείχνει τις γκαλερί σας και στέλνει τον πελάτη εκεί.</p></div><label class="tog"><input type="checkbox" data-k="pn.show"><i></i>Εμφάνιση στο site</label></div>
    <div class="row"><label class="f"><span>Όνομα λογαριασμού Photonesto</span><input data-k="pn.tenant" placeholder="photostation"></label><label class="f"><span>Διεύθυνση</span><input id="pnurl" readonly style="background:var(--soft)"></label></div>
    <button class="btn g" id="test">Έλεγχος σύνδεσης</button><div class="res" id="res"></div></div>
  <div class="card"><h3>Κείμενα ενότητας «Πελάτες»</h3><p class="hint">Εμφανίζονται στην αρχική και στη σελίδα Πελάτες.</p>
    <label class="f"><span>Τίτλος</span><input data-k="pn.title"></label><label class="f"><span>Κείμενο</span><textarea data-k="pn.text"></textarea></label><label class="f" style="margin:0"><span>Κουμπί</span><input data-k="pn.btn"></label></div>`;
  bind($('#pane'),S);
  const u=()=>$('#pnurl').value=`https://${S.pn.tenant}.photonesto.com`;u();$('#pane').addEventListener('saved',u);
  $('#test').onclick=async()=>{const r=$('#res');r.classList.add('on');r.textContent='Έλεγχος…';
    try{const x=await fetch(`https://${S.pn.tenant}.photonesto.com/v4/embedded/customer-zone`);if(!x.ok)throw 0;const j=await x.json();const n=(j.galleries||[]).length;
      r.innerHTML=`<b style="color:var(--ok)">✓ Συνδέθηκε.</b> Δημόσιες γκαλερί στο Photonesto: <b>${n}</b>. ${n?'Εμφανίζονται στη σελίδα Πελάτες.':'Οι ιδιωτικές γκαλερί δεν εμφανίζονται στη λίστα· ο πελάτης μπαίνει με τον κωδικό του.'}`}
    catch(e){r.innerHTML='<b style="color:var(--red)">Δεν βρέθηκε ο λογαριασμός.</b> Ελέγξτε το όνομα.'}};
}

/* ---- Στοιχεία ---- */
function pInfo(){
  $('#pane').innerHTML=`<div class="card"><div class="row"><label class="f"><span>Τηλέφωνο</span><input data-k="phone"></label><label class="f"><span>Email</span><input data-k="email" placeholder="—"></label></div>
    <label class="f"><span>Διεύθυνση</span><input data-k="address"></label><label class="f"><span>Σύνδεσμος Google Maps</span><input data-k="maps"></label>
    <div class="row"><label class="f"><span>Instagram</span><input data-k="instagram" placeholder="https://instagram.com/…"></label><label class="f"><span>Facebook</span><input data-k="facebook" placeholder="https://facebook.com/…"></label></div></div>`;
  bind($('#pane'),S);
}

/* ---- Μηνύματα ---- */
async function pMsg(){
  const m=await KZ.messages();
  $('#pane').innerHTML=`<div class="card">${m.length?m.map((x,i)=>`<div class="msg"><div><b style="font-weight:500">${esc(x.name)}</b> &nbsp;<a href="tel:${esc((x.phone||'').replace(/\s/g,''))}">${esc(x.phone)}</a><div style="margin-top:6px"><span class="pill">${esc(x.type)}</span>${x.date?`<span class="pill">${new Date(x.date).toLocaleDateString('el-GR')}</span>`:''}</div>${x.msg?`<p style="margin-top:8px;color:#555">${esc(x.msg)}</p>`:''}</div><div style="text-align:right"><small>${new Date(x.at).toLocaleString('el-GR',{dateStyle:'short',timeStyle:'short'})}</small><br><button data-d="${i}" style="color:var(--mute);font-size:12px;margin-top:8px">Διαγραφή</button></div></div>`).join(''):'<p style="color:var(--mute)">Δεν υπάρχουν μηνύματα ακόμη. Όταν κάποιος συμπληρώσει τη φόρμα επικοινωνίας, θα εμφανιστεί εδώ.</p>'}</div>`;
  $('#pane').onclick=async e=>{const b=e.target.closest('[data-d]');if(!b)return;m.splice(+b.dataset.d,1);await KZ.setMessages(m);badge();pMsg()};
}
})();
