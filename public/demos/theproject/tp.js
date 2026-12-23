(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;

/* The sentence. Same four words, two directions. */
const IDS = ['epikoinonia', 'stratigiki', 'minyma', 'stoxos'];
const NOM = ['επικοινωνία', 'στρατηγική', 'μήνυμα', 'στόχος'];
const FWD = { w: ['επικοινωνία', 'στρατηγική', 'μήνυμα', 'στόχο'], c: ['Η', 'καθορίζεται από τη', 'που καθορίζεται από το', 'που καθορίζεται από τον'] };
const REV = { w: ['στόχος', 'μήνυμα', 'στρατηγική', 'επικοινωνία'], c: ['Ο', 'καθορίζει το', 'που καθορίζει τη', 'που καθορίζει την'] };
let rev = false;
const D = () => rev ? REV : FWD;
const order = () => rev ? [3, 2, 1, 0] : [0, 1, 2, 3];

const wheel = $('#wheel'), main = $('#main'), nav = $('#nav');
wheel.innerHTML = NOM.map(() => '<span class="w"></span>').join('') + NOM.map(() => '<span class="c"></span>').join('');
const W = $$('.w', wheel), C = $$('.c', wheel);

function words() {
  const d = D(), o = order();
  o.forEach((k, pos) => { W[k].textContent = d.w[pos] + (pos === 3 ? '.' : ''); C[pos].textContent = d.c[pos]; });
  $('#sent').textContent = d.c.map((c, i) => c + ' ' + d.w[i]).join(' ') + '.';
}
function chapters() {
  const d = D(), o = order();
  o.forEach((k, pos) => {
    const s = $('#' + IDS[k]);
    main.append(s);
    $('h2 small', s).textContent = d.c[pos];
    $('h2 span', s).textContent = d.w[pos] + (pos === 3 ? '.' : '');
  });
  nav.innerHTML = o.map(k => `<a href="#${IDS[k]}">${NOM[k][0].toUpperCase() + NOM[k].slice(1)}</a>`).join('');
  document.documentElement.classList.toggle('rev', rev);
  spy();
}

/* The words travel on an ellipse and stay upright. Halfway they form one line. */
let th = Math.PI / 2, raf = 0;
function place() {
  const fs = parseFloat(getComputedStyle(wheel).fontSize), hero = wheel.parentElement.clientHeight, row = Math.max(fs * 1.42, Math.min(fs * 2, (hero - 130) / 5));
  const vw = document.documentElement.clientWidth, cell = Math.min(vw * .235, 330);
  const s = Math.sin(th), c = Math.cos(th), mid = Math.min(1, cell * .9 / (fs * 6.3));
  W.forEach((el, k) => {
    const u = k - 1.5, sc = 1 - (1 - mid) * Math.pow(Math.abs(s), 1.4);
    el.style.transform = `translate(-50%,-50%) translate(${(u * cell * s).toFixed(1)}px,${(u * row * c).toFixed(1)}px) scale(${sc.toFixed(3)})`;
  });
  C.forEach((el, i) => { el.style.transform = `translate(-50%,-50%) translateY(${((i - 1.94) * row).toFixed(1)}px)`; });
}
function spin(to, swap) {
  cancelAnimationFrame(raf);
  const from = th, t0 = performance.now(), ms = calm ? 0 : 1300; let did = false, over = false;
  C.forEach(e => e.classList.add('off'));
  const end = () => { if (over) return; over = true; cancelAnimationFrame(raf); if (!did && swap) swap(); th = to % (2 * Math.PI); place(); C.forEach(e => e.classList.remove('off')); };
  const step = t => {
    if (over) return;
    const p = Math.min(1, Math.max(0, (t - t0) / ms)), e = p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
    if (p >= .5 && !did && swap) { did = true; swap(); }
    th = from + (to - from) * e; place();
    p < 1 ? raf = requestAnimationFrame(step) : end();
  };
  spin.finish && spin.finish(); spin.finish = null;
  if (!ms) return end();
  raf = requestAnimationFrame(step);
  const timer = setTimeout(end, ms + 250);
  spin.finish = () => { clearTimeout(timer); over = true; };
}
let target = 0;
function flip(toTop) {
  // keep the reader on the chapter they are in while the rest turns around it
  const line = innerHeight * .35, here = scrollY > innerHeight * .5 && !toTop && $$('.ch').find(s => { const r = s.getBoundingClientRect(); return r.top <= line && r.bottom > line; });
  const y = here && here.getBoundingClientRect().top;
  rev = !rev; chapters();
  if (here) scrollTo({ top: scrollY + here.getBoundingClientRect().top - y, behavior: 'instant' });
  if (toTop) scrollTo({ top: 0, behavior: 'instant' });
  target += Math.PI;
  spin(target, words); 
  target %= 2 * Math.PI;
}
$$('[data-flip]').forEach(b => b.addEventListener('click', () => flip('top' in b.dataset)));

function spy() {
  const line = innerHeight * .4; let id = '';
  $$('.ch').forEach(s => { if (s.getBoundingClientRect().top <= line) id = s.id; });
  $$('a', nav).forEach(a => a.classList.toggle('on', a.hash === '#' + id));
}
addEventListener('scroll', spy, { passive: true });

/* 1.112 dots, one per thousand views */
const cv = $('#dots'), N = [910, 157, 45], ALL = 1112; let shown = 0;
function dots(n) {
  shown = n;
  const w = cv.clientWidth, small = w < 600, cell = small ? 11 : Math.max(13, w / 80), cols = Math.floor(w / cell), g = w / cols, h = Math.ceil(ALL / cols) * g, r = devicePixelRatio || 1;
  if (cv.width !== Math.round(w * r) || cv.height !== Math.round(h * r)) { cv.width = Math.round(w * r); cv.height = Math.round(h * r); cv.style.height = h + 'px'; }
  const x = cv.getContext('2d'); x.setTransform(r, 0, 0, r, 0, 0); x.clearRect(0, 0, w, h);
  for (let i = 0; i < n; i++) {
    const a = (i % cols + .5) * g, b = (Math.floor(i / cols) + .5) * g;
    x.beginPath();
    if (i < N[0] + N[1]) { x.fillStyle = i < N[0] ? '#131b3f' : '#fff'; x.arc(a, b, g * .36, 0, 7); x.fill(); }
    else { x.strokeStyle = '#131b3f'; x.lineWidth = g * .13; x.arc(a, b, g * .29, 0, 7); x.stroke(); }
  }
}
new IntersectionObserver((es, io) => es.forEach(e => {
  if (!e.isIntersecting) return; io.disconnect();
  if (calm) return dots(ALL);
  const t0 = performance.now(), ms = 1900;
  const f = t => { const p = Math.min(1, Math.max(0, (t - t0) / ms)); dots(Math.round(ALL * (1 - Math.pow(1 - p, 2)))); if (p < 1) requestAnimationFrame(f); };
  requestAnimationFrame(f); setTimeout(() => dots(ALL), ms + 200);
}), { threshold: .15 }).observe(cv);

/* Reels, all from their own profile */
$('#reels').innerHTML = [
  ['i02', 'DZKV0H2ttsx', 'Cardiatrica', 'Ένα ιατρικό θέμα, με απλά λόγια'],
  ['i01', 'DZ__m3hNjJS', 'ΕυΖην', 'Τρεις υπηρεσίες ευεξίας σε ένα reel'],
  ['i04', 'DRPpF0TjAe7', 'easyDom', 'Από τη στρατηγική μέχρι το μοντάζ'],
  ['i06', 'DPi15qijLxt', 'Cardiatrica και ΣΑΑΚ Ανατόλια', 'Όταν η πρόληψη γίνεται storytelling'],
  ['i09', 'DObvkNrjSHq', 'ΠΑΕ Άρης, boutique', 'Με την On Time Productions, 2020'],
  ['i05', 'DRJupUDDAXr', 'ΕυΖην', 'Το βίντεο για τον βιοσυντονισμό'],
  ['i03', 'DRUuYrzjA-_', 'Cardiatrica', 'Καθαρό μήνυμα, σωστή πληροφορία'],
  ['i11', 'DOWhjb7DSEX', 'easyDom', 'Τι είναι μια αντλία θερμότητας']
].map(([i, id, a, b]) => `<a href="https://www.instagram.com/theproject.gr/reel/${id}/" target="_blank" rel="noopener"><img src="img/${i}.jpg" alt="" loading="lazy"><strong>${a}</strong><span>${b}</span></a>`).join('');

/* Ten seconds. Speaking time is estimated from Greek syllables. */
const LIM = 10, SYL = 5.6, msg = $('#msg'), mir = $('#mir'); let tm = [], total = 0, run = [];
const esc = s => s.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
const syl = w => { const m = w.toLowerCase().match(/αι|αί|ει|εί|οι|οί|υι|ου|ού|αυ|αύ|ευ|εύ|[αάεέηήιίϊΐοόυύϋΰωώaeiouy]/g); return m ? m.length : /[0-9]/.test(w) ? w.length * 2 : 0; };
const sec = n => n.toFixed(1).replace('.', ',');
function stop() { run.forEach(clearTimeout); run = []; mir.classList.remove('go'); $('#play').textContent = 'Πες το δυνατά'; $('#fill').style.transition = ''; }
function read() {
  stop(); let t = 0, over = 0; tm = [];
  mir.innerHTML = msg.value.split(/(\s+)/).map(w => {
    if (!w.trim()) return esc(w);
    const s = syl(w) / SYL; tm.push(t); t += s + (/[.!;·…]$/.test(w) ? .45 : /,$/.test(w) ? .2 : 0);
    const out = tm[tm.length - 1] + s > LIM; if (out) over++;
    return `<span${out ? ' class="out"' : ''}>${esc(w)}</span>`;
  }).join('') + '\u200b';
  total = t; msg.style.height = mir.offsetHeight + 'px';
  $('#fill').style.transform = `scaleX(${Math.min(1, t / LIM)})`;
  $('#play').disabled = !tm.length;
  $('#verdict').innerHTML = !tm.length ? 'Ξεκίνα να γράφεις.' : over ? `Θέλει περίπου <b>${sec(t)} δευτερόλεπτα</b>. Κόψε ${over} ${over === 1 ? 'λέξη' : 'λέξεις'}.` : `Θέλει περίπου <b>${sec(t)} δευτερόλεπτα</b>. Χωράει.`;
}
msg.addEventListener('input', read);
$('#clr').onclick = () => { msg.value = ''; msg.placeholder = 'Εμείς…'; read(); msg.focus(); };
$('#play').onclick = () => {
  if (run.length) return read();
  if (!tm.length) return;
  mir.classList.add('go'); $('#play').textContent = 'Σταμάτα';
  const f = $('#fill'); f.style.transition = 'none'; f.style.transform = 'scaleX(0)'; f.offsetWidth;
  f.style.transition = `transform ${Math.min(total, LIM)}s linear`; f.style.transform = `scaleX(${Math.min(1, total / LIM)})`;
  $$('span', mir).forEach((s, i) => run.push(setTimeout(() => s.classList.add('hit'), tm[i] * 1000)));
  run.push(setTimeout(read, total * 1000 + 700));
};

/* The brief */
$('#brief').onsubmit = e => {
  e.preventDefault(); const d = new FormData(e.target), v = k => esc(String(d.get(k)));
  const box = $('#done'); box.hidden = false; e.target.hidden = true;
  box.innerHTML = `<p class="big">Ευχαριστούμε, ${v('name')}. Ο στόχος είναι <b>${v('goal')}</b> ${v('when')}. Τώρα έχουμε από πού να ξεκινήσουμε.</p><p>Αυτό είναι δείγμα, οπότε δεν στάλθηκε τίποτα. Στο κανονικό site το αίτημα φτάνει αμέσως στο email σας.</p>`;
  box.focus({ preventScroll: true });
};

words(); chapters(); read(); place(); 
const start = () => { place(); read(); dots(shown); spin(0); };
document.fonts && document.fonts.ready ? document.fonts.ready.then(start) : start();
addEventListener('resize', () => { place(); dots(shown); if (!run.length) read(); });
})();
