/* Rigopoulos · κοινή διαχείριση περιεχομένου για τα 2 sites (demo: αποθήκευση στον browser) */
(function(){
const KEY = "rg-cms";
const SKIP = "#feat,#cat,#pcsBox,#cd,#sumBox,#cfg,#wiz,#estK,#estT,#estR,#chips,#plate,.seg,.chips,.field,form,iframe,script,svg,[data-cms-skip]";
const TXT = new Set(["H1","H2","H3","H4","P","SUMMARY","TD","LI","A","BUTTON","B","SPAN","SMALL","DIV","LABEL"]);
const INL = new Set(["BR","I","EM","B","STRONG"]);
const simple = e => [...e.querySelectorAll("*")].every(x => INL.has(x.tagName));
const esc = s => String(s).replace(/[&<>]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;"}[c]));
const md = s => esc(s).replace(/\*\*([^*]+)\*\*/g,"<b>$1</b>").replace(/\*([^*]+)\*/g,"<i>$1</i>").replace(/\n/g,"<br>");
const unmd = el => { const t = document.createElement("textarea");
  let s = el.innerHTML.replace(/\s+/g," ").replace(/<br\s*\/?>\s*/gi,"\n").replace(/<(b|strong)\b[^>]*>(.*?)<\/\1>/gi,"**$2**").replace(/<(i|em)\b[^>]*>(.*?)<\/\1>/gi,"*$2*").replace(/<[^>]+>/g,"");
  t.innerHTML = s; return t.value.split("\n").map(x=>x.trim()).join("\n").trim(); };
const KIND = { H1:"Κύριος τίτλος", H2:"Τίτλος ενότητας", H3:"Υπότιτλος", H4:"Υπότιτλος", P:"Κείμενο", SUMMARY:"Ερώτηση", TD:"Κελί πίνακα", LI:"Στοιχείο λίστας", A:"Κουμπί / σύνδεσμος", BUTTON:"Κουμπί", B:"Έντονο κείμενο", SPAN:"Μικρό κείμενο", SMALL:"Μικρό κείμενο", DIV:"Πλαίσιο", LABEL:"Ετικέτα", IMG:"Φωτογραφία" };

/* βρίσκει με σταθερή σειρά κάθε κείμενο και φωτογραφία μέσα στο <main> */
function scan(doc, page){
  const main = doc.querySelector("main"); if(!main) return { sections:[], fields:[] };
  const sections = [], fields = [];
  [...main.children].forEach((sec, si) => {
    const skey = page + ":s" + si, f = [];
    const walk = el => { [...el.children].forEach(c => {
      if(c.matches(SKIP)) return;
      if(c.tagName === "IMG"){ f.push({ el:c, type:"img", kind:KIND.IMG, val:c.getAttribute("src") }); return; }
      if(TXT.has(c.tagName) && simple(c) && c.textContent.trim()){ f.push({ el:c, type:"txt", kind:(c.classList.contains("kick")?"Μικρός τίτλος":KIND[c.tagName]), val:unmd(c) }); return; }
      walk(c); }); };
    walk(sec);
    const h = sec.querySelector("h1,h2") || sec.querySelector("h3,.kick");
    sections.push({ el:sec, key:skey, title:h ? unmd(h).replace(/\*/g,"").replace(/\n/g," ") : "Ενότητα " + (si+1), n:f.length });
    f.forEach((x, i) => { x.key = skey + ":" + i; x.sec = skey; fields.push(x); });
  });
  return { sections, fields };
}
const all = () => { try{ return JSON.parse(localStorage.getItem(KEY)) || {}; }catch(e){ return {}; } };
const get = site => { const a = all()[site] || {}; return { t:a.t||{}, hide:a.hide||[], o:a.o||{}, products:a.products||null }; };
const set = (site, v) => { const a = all(); a[site] = v; localStorage.setItem(KEY, JSON.stringify(a)); };

/* εφαρμογή στη σελίδα του site */
function apply(site, page){
  const c = get(site), r = scan(document, page);
  r.fields.forEach(f => { f.el.setAttribute("data-cms-key", f.key); const v = c.t[f.key]; if(v == null) return; if(f.type === "img") f.el.src = v; else f.el.innerHTML = md(v); });
  r.sections.forEach(s => { s.el.setAttribute("data-cms-sec", s.key); if(c.hide.includes(s.key)) s.el.style.display = "none"; });
  addEventListener("storage", e => { if(e.key === KEY && !window.__cmsLive) location.reload(); });
  return c;
}
const imgSrc = (im, ext) => /[./:]/.test(im) ? im : "img/" + im + "." + ext;
window.RGCMS = { scan, apply, get, set, md, unmd, imgSrc, esc };
})();
