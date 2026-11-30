// One-off: hooks the document generator (templates.js + docgen.js) into the CRM demo page.
const fs = require("fs"), path = require("path");
const f = path.join(__dirname, "../../public/demos/ics-crm/demo.html");
let s = fs.readFileSync(f, "utf8");
const rep = (a, b) => { if (!s.includes(a)) throw new Error("missing: " + a.slice(0, 80)); s = s.replace(a, b); };

rep(`['clients','☺',['Clients','Πελάτες','Clients']],`, `['clients','☺',['Clients','Πελάτες','Clients']],['templates','📝',['Document templates','Πρότυπα εγγράφων','Modèles de documents']],`);
rep(`[['Records','Αρχείο','Dossiers'],['cases','clients']]`, `[['Records','Αρχείο','Dossiers'],['cases','clients','templates']]`);
rep(`(R.v==='client'&&v==='clients')?'on':''}`, `(R.v==='client'&&v==='clients')||(R.v==='doc'&&v==='templates')?'on':''}`);
// client card: new document button + list of documents made for this client
rep(`<button class="btn g" id="nc">+ \${T('New case','Νέα υπόθεση','Nouveau dossier')}</button></div></div>`,
  `<button class="btn l" id="ndoc">📄 \${T('New document','Νέο έγγραφο','Nouveau document')}</button><button class="btn g" id="nc">+ \${T('New case','Νέα υπόθεση','Nouveau dossier')}</button></div></div>`);
rep(` <div class="card box"><h3>\${T('Invoices','Τιμολόγια','Factures')}</h3>\${S.invoices.filter(i=>cs.some(k=>k.id===i.c))`,
  ` <div class="card box"><h3>\${T('Documents','Έγγραφα','Documents')}<button class="btn l s" id="ndoc2">📄 \${T('From a template','Από πρότυπο','Depuis un modèle')}</button></h3>\${window.DG?(DG.GD().filter(g=>g.cl===c.id).map(g=>DG.gdRow(g)).join('')||\`<div class="muted" style="font-size:13.5px">\${T('Authorisations, powers of attorney and letters made for this client appear here.','Εδώ εμφανίζονται εξουσιοδοτήσεις, πληρεξούσια και επιστολές για αυτόν τον πελάτη.','Les autorisations, procurations et lettres de ce client apparaissent ici.')}</div>\`):''}</div>
 <div class="card box"><h3>\${T('Invoices','Τιμολόγια','Factures')}</h3>\${S.invoices.filter(i=>cs.some(k=>k.id===i.c))`);
rep(` $('#nc').onclick=()=>newCase(c.id)}`,
  ` $('#nc').onclick=()=>newCase(c.id);const nd=()=>window.DG&&DG.pickClientFor?DG.pickClientFor(c.id):window.DG&&DG.newDoc('auth',c.id);$('#ndoc').onclick=nd;$('#ndoc2').onclick=nd;$$('#view [data-gd]').forEach(b=>b.onclick=()=>DG.openSaved(b.dataset.gd))}`);
// case documents tab: create from template; generated documents reopen in the editor
rep(`<button class="btn l s" id="addDoc">+ \${T('Request a document','Αίτημα εγγράφου','Demander un document')}</button></h3>`,
  `<span style="display:flex;gap:6px;flex-wrap:wrap"><button class="btn l s" id="genDoc">📄 \${T('From a template','Από πρότυπο','Depuis un modèle')}</button><button class="btn l s" id="addDoc">+ \${T('Request a document','Αίτημα εγγράφου','Demander un document')}</button></span></h3>`);
rep(`<b style="font-weight:600">\${esc(d.n)}</b>`, `<b style="font-weight:600">\${esc(d.n)}</b>\${d.gen?\` <button class="linkb" data-gen="\${d.gen}">✎ \${T('open & edit','άνοιγμα & επεξεργασία','ouvrir')}</button>\`:''}`);
rep(`on('addInv',()=>newInvoice(c.id));`, `on('addInv',()=>newInvoice(c.id));on('genDoc',()=>window.DG&&DG.pickClientFor(c.cl[0]?c.cl[0][0]:'',c.id));$$('[data-gen]').forEach(b=>b.onclick=()=>DG.openSaved(b.dataset.gen));`);
// load the two scripts after the main one
rep(`</script>\n</body>`, `</script>\n<script src="templates.js?v=1"></script>\n<script src="docgen.js?v=1"></script>\n</body>`);
fs.writeFileSync(f, s);
console.log("CRM patched");
