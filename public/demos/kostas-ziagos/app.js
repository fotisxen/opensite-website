(async function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let S=await KZ.load();await KZ.resolve(S);
const CAT={gamos:['Γάμος','Γάμοι'],vaftisi:['Βάπτιση','Βαπτίσεις'],istories:['Ιστορίες','Ιστορίες']};
const vis=()=>S.galleries.filter(g=>g.visible!==false&&g.photos.length);
const byCat=c=>vis().filter(g=>g.cat===c);
const cover=g=>g.photos[g.cover]||g.photos[0];
const img=(p,cls='',size='t',alt='')=>p?`<img class="lz ${cls}" src="${KZ.url(p,size)}" width="${p[1]}" height="${p[2]}" alt="${esc(alt)}" loading="lazy" decoding="async">`:'';
const num=n=>String(n).padStart(2,'0');
const tel=()=>S.phone.replace(/\s/g,'');
const pnBase=()=>`https://${(S.pn.tenant||'').trim()}.photonesto.com`;
const split=t=>esc(t).split(' ').map(w=>`<span><i>${w}</i></span>`).join(' ');

/* ---------- pages ---------- */
function home(){
  const c=k=>{if(k==='gamos'){const h=S.hero.find(p=>p[0]==='s/7');if(h)return h}const g=byCat(k)[0];return g?cover(g):null};
  const feat=byCat('gamos')[0];
  const par=vis().find(g=>g.id==='paramythia')||byCat('istories')[0];
  return `<div class="page">
  <section class="wrap hero">
    <div class="txt">
      <div class="lbl rv"><span class="dot"></span>&nbsp; Φωτογραφείο · Παραμυθιά</div>
      <h1 class="split" style="margin-top:26px">${split(S.heroTitle)}</h1>
      <p class="rv d2">${esc(S.heroSub)}</p>
      <div class="cta rv d3"><a class="btn" href="#/gamos">Δείτε δουλειές <span class="ar">→</span></a><a class="lnk" href="#/epikoinonia">Κλείστε ραντεβού</a></div>
    </div>
    <div class="rv d1">
      <div class="stage" id="stage">${S.hero.map((p,i)=>`<img src="${KZ.url(p,'p')}" alt="" ${i?'loading="lazy"':''} class="${i?'':'on'}">`).join('')}</div>
      <div class="stage-meta"><span id="sc">01 / ${num(S.hero.length)}</span><span class="bar"><i id="sbar"></i></span><span class="stage-nav"><button id="sp" aria-label="Προηγούμενη">←</button><button id="sn" aria-label="Επόμενη">→</button></span></div>
    </div>
  </section>
  <section class="wrap sec"><div class="intro">
    <div class="lbl rv">Το φωτογραφείο</div>
    <div><p class="big rv">${esc(S.about)}</p><p class="rv d1">${esc(S.about2)}</p>
      <div class="svc rv d2">${S.services.map((s,i)=>`<div><span>${num(i+1)}</span>${esc(s)}</div>`).join('')}</div></div>
  </div></section>
  <section class="wrap sec tight">
    <div class="head"><h2 class="rv">Δουλειές</h2><span class="lbl rv">Γάμος · Βάπτιση · Ιστορίες</span></div>
    <div class="cats">${['gamos','vaftisi','istories'].map((k,i)=>`<a class="cat rv d${i}" href="#/${k}"><div class="im">${img(c(k),'','t',CAT[k][0])}</div><div class="ct"><h3>${CAT[k][1]}</h3><span class="n">${num(byCat(k).length)}</span></div></a>`).join('')}</div>
  </section>
  ${feat?`<section class="wrap sec"><div class="head"><h2 class="rv">Από το <em>άλμπουμ</em></h2><a class="lnk rv" href="#/gamos">Όλοι οι γάμοι</a></div>
    <a class="feature rv" href="#/g/${feat.id}"><div class="im">${img(cover(feat),'','p',feat.title)}</div><div class="cap"><h3>${esc(feat.title)}</h3><span class="lbl">${feat.photos.length} σελίδες</span></div></a></section>`:''}
  ${par?`<section class="sec tight"><div class="wrap head"><h2 class="rv">${esc(par.title)}</h2><a class="lnk rv" href="#/g/${par.id}">Όλη η σειρά</a></div>
    <div class="strip" id="strip">${par.photos.slice(0,14).map((p,i)=>`<a href="#/g/${par.id}/${i}">${img(p,'','t',par.title)}</a>`).join('')}</div></section>`:''}
  ${S.pn.show?pnBlock(false):''}
  ${contactBlock()}
  </div>`;
}
function pnBlock(full){
  return `<section class="sec pn"><div class="wrap"><div class="pin">
    <div><div class="lbl rv">Για τους πελάτες μας</div><h2 class="rv" style="margin-top:20px">${esc(S.pn.title)}</h2><p class="rv d1">${esc(S.pn.text)}</p>
      <div class="cta rv d2" style="margin-top:34px;display:flex;gap:24px;align-items:center;flex-wrap:wrap"><a class="btn" href="${pnBase()}/" target="_blank" rel="noopener">${esc(S.pn.btn)} <span class="ar">↗</span></a>${full?'':'<a class="lnk" href="#/pelates">Πώς λειτουργεί</a>'}</div>
      <div class="via rv d3">Οι γκαλερί φιλοξενούνται με ασφάλεια στο Photonesto</div></div>
    <div class="steps rv d1">
      <div><b>01</b><span><h4>Παίρνετε τον κωδικό σας</h4><p>Μετά την εκδήλωση σας στέλνουμε σύνδεσμο και κωδικό.</p></span></div>
      <div><b>02</b><span><h4>Διαλέγετε τις αγαπημένες</h4><p>Μαρκάρετε με μια καρδιά όσες θέλετε στο άλμπουμ.</p></span></div>
      <div><b>03</b><span><h4>Παραγγέλνετε ή κατεβάζετε</h4><p>Εκτυπώσεις και αρχεία, απευθείας από τη γκαλερί σας.</p></span></div>
    </div></div>
    ${full?`<div style="margin-top:clamp(60px,8vw,110px)"><div class="head" style="margin-bottom:0"><h2 class="rv" style="font-size:clamp(28px,3vw,42px)">Γκαλερί πελατών</h2><span class="live off" id="live"><i></i> Σύνδεση με Photonesto…</span></div><div id="czw"></div></div>`:''}
  </div></section>`;
}
function contactBlock(){
  return `<section class="wrap sec" id="contact"><div class="contact">
    <div><div class="lbl rv">Επικοινωνία</div><h2 class="rv" style="margin-top:20px">Πείτε μας για τη <em>μέρα σας.</em></h2>
      <div class="cinfo rv d1">
        <a href="tel:${tel()}"><span class="lbl">Τηλέφωνο</span>${esc(S.phone)}</a>
        <a href="${esc(S.maps)}" target="_blank" rel="noopener"><span class="lbl">Φωτογραφείο</span>${esc(S.address)}</a>
        ${S.email?`<a href="mailto:${esc(S.email)}"><span class="lbl">Email</span>${esc(S.email)}</a>`:''}
        ${S.instagram||S.facebook?`<div><span class="lbl">Social</span>${S.instagram?`<a class="lnk" style="display:inline" href="${esc(S.instagram)}" target="_blank" rel="noopener">Instagram</a>&nbsp;&nbsp; `:''}${S.facebook?`<a class="lnk" style="display:inline" href="${esc(S.facebook)}" target="_blank" rel="noopener">Facebook</a>`:''}</div>`:''}
      </div></div>
    <form class="form rv d1" id="form" novalidate>
      <div class="fld"><input id="f1" name="name" placeholder=" " required><label for="f1">Όνομα</label></div>
      <div class="fld"><input id="f2" name="phone" type="tel" placeholder=" " required><label for="f2">Τηλέφωνο</label></div>
      <div class="fld sel"><select id="f3" name="type"><option>Γάμος</option><option>Βάπτιση</option><option>Εκδήλωση</option><option>Φωτογράφιση στο στούντιο</option><option>Άλλο</option></select><label for="f3">Τι ετοιμάζετε</label></div>
      <div class="fld sel"><input id="f4" name="date" type="date"><label for="f4">Ημερομηνία</label></div>
      <div class="fld full"><textarea id="f5" name="msg" placeholder=" "></textarea><label for="f5">Λίγα λόγια</label></div>
      <div class="full" style="grid-column:1/-1"><button class="btn" type="submit">Αποστολή <span class="ar">→</span></button></div>
      <div class="sent">Ευχαριστούμε! Λάβαμε το μήνυμά σας και θα σας καλέσουμε σύντομα.</div>
    </form></div></section>`;
}
function listPage(k){
  const L=byCat(k);const t={gamos:['Γάμος','Κάθε γάμος γίνεται ένα άλμπουμ. Ξεφυλλίστε μερικά από αυτά.'],vaftisi:['Βάπτιση','Παιδιά, οικογένειες και πολύ φως.'],istories:['Ιστορίες','Όταν δεν υπάρχει εκδήλωση, φωτογραφίζουμε τον τόπο μας: την Παραμυθιά, τους ανθρώπους και τις ιστορίες της.']}[k];
  return `<div class="page"><section class="wrap ph"><div class="lbl rv">${num(L.length)} ${k==='istories'?'σειρές':'άλμπουμ'}</div><h1 class="split" style="margin-top:22px">${split(t[0])}</h1><p class="rv d2">${esc(t[1])}</p></section>
  <section class="wrap"><div class="glist ${k==='istories'?'three':''}">${L.map((g,i)=>{const c=cover(g);const ar=k==='istories'?'4/5':'2/1';return `<a class="gi rv d${i%3}" href="#/g/${g.id}"><div class="im" style="--ar:${ar}">${img(c,'','t',g.title)}</div><div class="ct"><h3>${esc(g.title)}</h3><span class="n">${g.photos.length} ${g.kind==='album'?'σελίδες':'φωτ.'}</span></div><p>${esc(g.text)}</p></a>`}).join('')}</div></section></div>`;
}
function galleryPage(g){
  const L=vis().filter(x=>x.cat===g.cat);const nx=L[(L.indexOf(g)+1)%L.length];
  const body=g.kind==='album'
    ?`<div class="album">${g.photos.map((p,i)=>`<div class="rv"><button data-i="${i}">${img(p,'','p',g.title)}</button><div class="pg">${num(i+1)} / ${num(g.photos.length)}</div></div>`).join('')}</div>`
    :`<div class="grid ${g.id==='prokritoi'?'port':''}">${g.photos.map((p,i)=>`<button class="rv" data-i="${i}">${img(p,'','t',g.title)}</button>`).join('')}</div>`;
  return `<div class="page"><section class="wrap gh"><div><a class="back" href="#/${g.cat}">← ${CAT[g.cat][0]}</a><h1 class="split">${split(g.title)}</h1></div>
    <div class="rv d2"><p>${esc(g.text)}</p><div class="meta"><span class="lbl">${g.photos.length} ${g.kind==='album'?'σελίδες άλμπουμ':'φωτογραφίες'}</span>${g.buy?`<a class="btn ghost" href="${esc(g.buy)}" target="_blank" rel="noopener">Εκτυπώσεις <span class="ar">↗</span></a>`:''}</div></div></section>
  <section class="wrap">${body}</section>
  ${nx&&nx!==g?`<section class="wrap"><div class="next"><span class="lbl">Επόμενο</span><a href="#/g/${nx.id}"><h3>${esc(nx.title)}</h3><div class="im">${img(cover(nx),'','t',nx.title)}</div></a></div></section>`:''}</div>`;
}
function clientsPage(){return `<div class="page"><section class="wrap ph" style="padding-bottom:30px"><div class="lbl rv">Πελάτες</div><h1 class="split" style="margin-top:22px">${split('Η γκαλερί σας')}</h1></section>${pnBlock(true)}</div>`}
function contactPage(){return `<div class="page">${contactBlock()}<section class="wrap" style="padding-bottom:clamp(90px,12vw,160px)"><div class="map rv"><iframe loading="lazy" title="Χάρτης" src="https://www.google.com/maps?q=${encodeURIComponent('Πλατεία 49 Προκρίτων, Παραμυθιά')}&output=embed"></iframe></div></section></div>`}

/* ---------- router ---------- */
let lastR='';
function route(){
  const h=location.hash.replace(/^#\/?/,'');const [a,b,c]=h.split('/');
  let html,title='Κώστας Ζιάγκος · Φωτογραφείο · Παραμυθιά',g;
  if(!a)html=home();
  else if(CAT[a]){html=listPage(a);title=CAT[a][0]+' · Κώστας Ζιάγκος'}
  else if(a==='g'&&(g=vis().find(x=>x.id===b))){html=galleryPage(g);title=g.title+' · Κώστας Ζιάγκος'}
  else if(a==='pelates')html=clientsPage();
  else if(a==='epikoinonia'){html=contactPage();title='Επικοινωνία · Κώστας Ζιάγκος'}
  else html=home();
  const key=a+'/'+(b||'');const same=key===lastR;lastR=key;
  const go=()=>{document.title=title;$('#app').innerHTML=html;if(!same)scrollTo(0,0);wire(g,c)};
  closeMenu();
  if(same){if(g&&c!==undefined)openLB(g,+c);return}
  if(document.startViewTransition&&!matchMedia('(prefers-reduced-motion:reduce)').matches)document.startViewTransition(go);else go();
  $$('#nav a').forEach(x=>x.classList.toggle('on',x.dataset.r===a||(a==='g'&&g&&x.dataset.r===g.cat)));
}
addEventListener('hashchange',route);

/* ---------- behaviour ---------- */
let io,timer;
function wire(g,c){
  $$('img.lz').forEach(i=>{if(i.complete&&i.naturalWidth)i.classList.add('ld');else i.addEventListener('load',()=>i.classList.add('ld'),{once:true})});
  io&&io.disconnect();
  io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px',threshold:.06});
  $$('.rv,.split').forEach(el=>io.observe(el));
  clearInterval(timer);
  const st=$('#stage');if(st)hero(st);
  const f=$('#form');if(f)f.addEventListener('submit',async e=>{e.preventDefault();const d=Object.fromEntries(new FormData(f));if(!d.name||!d.phone){f.querySelector(!d.name?'#f1':'#f2').focus();return}d.at=new Date().toISOString();await KZ.addMessage(d);f.classList.add('ok');f.querySelector('button[type=submit]').disabled=true});
  const sp=$('#strip');if(sp)drag(sp);
  if(g){$$('[data-i]').forEach(b=>b.addEventListener('click',()=>{history.replaceState(null,'',`#/g/${g.id}/${b.dataset.i}`);openLB(g,+b.dataset.i)}));if(c!==undefined&&c!=='')setTimeout(()=>openLB(g,+c),350)}
  if($('#czw'))loadCZ();
}
function hero(st){
  const ims=$$('img',st),n=ims.length;let i=0;const bar=$('#sbar'),sc=$('#sc');
  const show=k=>{ims[i].classList.remove('on');i=(k+n)%n;ims[i].classList.add('on');sc.textContent=num(i+1)+' / '+num(n);bar.classList.remove('run');void bar.offsetWidth;bar.classList.add('run')};
  const auto=()=>{clearInterval(timer);timer=setInterval(()=>show(i+1),5500)};
  bar.classList.add('run');auto();
  $('#sn').onclick=()=>{show(i+1);auto()};$('#sp').onclick=()=>{show(i-1);auto()};
  let x0=null;st.addEventListener('touchstart',e=>x0=e.touches[0].clientX,{passive:true});st.addEventListener('touchend',e=>{if(x0==null)return;const d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>40){show(i+(d<0?1:-1));auto()}x0=null});
}
function drag(el){let d=false,x,s,moved;el.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;d=true;moved=false;x=e.clientX;s=el.scrollLeft;el.style.scrollSnapType='none'});addEventListener('pointermove',e=>{if(!d)return;const dx=e.clientX-x;if(Math.abs(dx)>4)moved=true;el.scrollLeft=s-dx});addEventListener('pointerup',()=>{if(!d)return;d=false;el.style.scrollSnapType=''});el.addEventListener('click',e=>{if(moved){e.preventDefault();moved=false}},true)}

/* lightbox */
const lb=$('#lb'),lbf=$('#lbf');let LG=null,LI=0,cur=null;
function openLB(g,i){LG=g;LI=Math.max(0,Math.min(i,g.photos.length-1));$('#lbt').textContent=g.title;lb.classList.add('on');lb.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';put(0)}
function put(dir){
  const p=LG.photos[LI];const im=new Image();im.src=KZ.url(p,'p');im.alt=LG.title;im.className=dir?(dir>0?'out-r':'out-l'):'out-r';
  lbf.appendChild(im);const old=cur;cur=im;
  const go=()=>requestAnimationFrame(()=>requestAnimationFrame(()=>{im.className='';if(old){old.className=dir>0?'out-l':'out-r';setTimeout(()=>old.remove(),600)}}));
  im.decode?im.decode().then(go,go):go();
  $('#lbc').textContent=num(LI+1)+' / '+num(LG.photos.length);
  const n=LG.photos[(LI+1)%LG.photos.length];new Image().src=KZ.url(n,'p');
}
function step(d){if(!LG)return;LI=(LI+d+LG.photos.length)%LG.photos.length;history.replaceState(null,'',`#/g/${LG.id}/${LI}`);put(d)}
function closeLB(){lb.classList.remove('on');lb.setAttribute('aria-hidden','true');document.body.style.overflow='';if(LG)history.replaceState(null,'',`#/g/${LG.id}`);setTimeout(()=>{if(!lb.classList.contains('on')){lbf.querySelectorAll('img').forEach(x=>x.remove());cur=null}},500);LG=null}
$('#lbx').onclick=closeLB;$('#lbn').onclick=$('#lbn2').onclick=()=>step(1);$('#lbp').onclick=$('#lbp2').onclick=()=>step(-1);
addEventListener('keydown',e=>{if(!lb.classList.contains('on'))return;if(e.key==='Escape')closeLB();if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)});
let tx0=null;lbf.addEventListener('touchstart',e=>tx0=e.touches[0].clientX,{passive:true});lbf.addEventListener('touchend',e=>{if(tx0==null)return;const d=e.changedTouches[0].clientX-tx0;if(Math.abs(d)>45)step(d<0?1:-1);tx0=null});

/* photonesto: η επίσημη λίστα γκαλερί του λογαριασμού */
async function loadCZ(){
  const w=$('#czw'),live=$('#live');
  try{
    const r=await fetch(pnBase()+'/v4/embedded/customer-zone');if(!r.ok)throw 0;const j=await r.json();
    live.classList.remove('off');live.innerHTML='<i></i> Συνδεδεμένο με Photonesto';
    const G=j.galleries||[];
    w.innerHTML=G.length?`<div class="cz">${G.map(x=>`<a href="${pnBase()+x.url}" target="_blank" rel="noopener"><div class="im" style="${x.cover?`background-image:url('${pnBase()+x.cover}');background-position:${x.position||'center'}`:''}"></div><h4>${esc(x.name)}</h4></a>`).join('')}</div>`
      :`<div class="czempty"><p>Οι γκαλερί των πελατών μας είναι ιδιωτικές. Μπείτε με τον σύνδεσμο και τον κωδικό που σας στείλαμε.</p><a class="btn" href="${pnBase()}/" target="_blank" rel="noopener">${esc(S.pn.btn)} <span class="ar">↗</span></a></div>`;
  }catch(e){live.innerHTML='<i></i> Photonesto';w.innerHTML=`<div class="czempty"><p>Μπείτε στη γκαλερί σας με τον σύνδεσμο και τον κωδικό που σας στείλαμε.</p><a class="btn" href="${pnBase()}/" target="_blank" rel="noopener">${esc(S.pn.btn)} <span class="ar">↗</span></a></div>`}
}

/* header + menu */
let ly=0;const hd=$('#hd');
addEventListener('scroll',()=>{const y=scrollY;hd.classList.toggle('sc',y>20);hd.classList.toggle('hide',y>ly&&y>300&&!document.body.classList.contains('mopen'));ly=y},{passive:true});
function closeMenu(){document.body.classList.remove('mopen')}
$('#burger').onclick=()=>document.body.classList.toggle('mopen');
$('#mfoot').innerHTML=`${esc(S.phone)}<br>${esc(S.address)}`;
$('#ft').innerHTML=`<span>© ${new Date().getFullYear()} Κώστας Ζιάγκος · Φωτογραφείο</span><span>${esc(S.address)} · <a href="tel:${tel()}">${esc(S.phone)}</a></span>`;
if(!S.pn.show)$$('a[href="#/pelates"]').forEach(a=>a.remove());
route();
})();
