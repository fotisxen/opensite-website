/* Κατερίνα Παπαχρήστου · OpenSite demo · αποθήκη άρθρων & πελατών
   Στο demo όλα μένουν στον browser (localStorage). Στο κανονικό site: βάση δεδομένων στον server, με κωδικό & κρυπτογράφηση. */
(() => {
const KP = "kp-posts-v1", KC = "kp-clients-v1";
const SEED = [
  { id: "somatiki", title: "Τι είναι η σωματική ψυχοθεραπεία;", cat: "Σωματική ψυχοθεραπεία", date: "2026-11-24", img: "img/office1.jpg", pub: true,
    excerpt: "Δεν μιλάμε μόνο με λέξεις. Το σώμα κρατά κι αυτό τις ιστορίες μας, και στη θεραπεία μπορεί να γίνει σύμμαχος.",
    body: "Πολλές φορές νιώθουμε κάτι πριν μπορέσουμε να το πούμε. Ένα σφίξιμο στο στομάχι, μια ανάσα που κόβεται, ώμοι που ανεβαίνουν χωρίς να το καταλάβουμε.\n\n## Λόγος και σώμα μαζί\nΗ σωματική ψυχοθεραπεία δεν αφήνει έξω τον λόγο. Τον συνδέει με όσα συμβαίνουν στο σώμα: την αναπνοή, τη στάση, την κίνηση. Έτσι η εμπειρία γίνεται πιο ολοκληρωμένη.\n\n> Το σώμα θυμάται όσα το μυαλό προσπαθεί να ξεχάσει.\n\n## Σε ποιον ταιριάζει\nΣε όποιον νιώθει ότι «τα έχει καταλάβει όλα» αλλά κάτι μέσα του δεν αλλάζει. Η πρώτη συνάντηση είναι πάντα μια γνωριμία, χωρίς δέσμευση." },
  { id: "agxos-soma", title: "Όταν το άγχος μιλά μέσα από το σώμα", cat: "Άγχος", date: "2026-11-10", img: "img/office2.jpg", pub: true,
    excerpt: "Ταχυπαλμία, αϋπνία, ένταση στον αυχένα. Μερικές φορές το άγχος φαίνεται πρώτα στο σώμα και μετά στις σκέψεις.",
    body: "Το άγχος δεν είναι εχθρός. Είναι ένα σήμα ότι κάτι χρειάζεται την προσοχή μας. Όταν όμως γίνεται μόνιμος σύντροφος, κουράζει το σώμα και τις σχέσεις μας.\n\n## Τρία μικρά βήματα για σήμερα\nΣταματήστε για ένα λεπτό και παρατηρήστε την ανάσα σας, χωρίς να την αλλάξετε.\n\nΑφήστε τους ώμους να πέσουν και τα πόδια να πατήσουν καλά στο πάτωμα.\n\nΓράψτε σε ένα χαρτί τι σας απασχολεί. Συχνά μικραίνει όταν βγει από το κεφάλι.\n\n## Πότε να ζητήσετε βοήθεια\nΑν το άγχος σάς εμποδίζει να κοιμηθείτε, να δουλέψετε ή να χαρείτε όσα αγαπάτε, αξίζει να το συζητήσετε με έναν ειδικό." },
  { id: "omada", title: "Γιατί να δοκιμάσω μια θεραπευτική ομάδα;", cat: "Ομάδα", date: "2026-10-28", img: "img/office3.jpg", pub: true,
    excerpt: "Στην ομάδα ανακαλύπτουμε ότι δεν είμαστε μόνοι. Και μέσα από το παιχνίδι, βλέπουμε τον εαυτό μας αλλιώς.",
    body: "Η ομάδα είναι ένας μικρός κόσμος. Εκεί εμφανίζονται οι τρόποι που σχετιζόμαστε, οι φόβοι και οι δυνάμεις μας, με ασφάλεια και φροντίδα.\n\n## Το παιχνίδι ως εργαλείο\nΜέσα από βιωματικές ασκήσεις, κίνηση και ρόλους, πράγματα που είναι δύσκολο να ειπωθούν βρίσκουν άλλο δρόμο να εκφραστούν.\n\n> Δεν χρειάζεται εμπειρία. Χρειάζεται μόνο διάθεση να είστε εκεί.\n\nΑν σας ενδιαφέρει, μπορείτε να κλείσετε μια θέση για την επόμενη συνάντηση." }
];
const read = (k, d) => { try{ const v = JSON.parse(localStorage.getItem(k)); return Array.isArray(v) ? v : d; }catch(e){ return d; } };
const write = (k, v) => { try{ localStorage.setItem(k, JSON.stringify(v)); return true; }catch(e){ alert("Δεν χωράει άλλο στη μνήμη του browser (demo). Δοκιμάστε μικρότερη εικόνα."); return false; } };
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const MN = ["Ιανουαρίου","Φεβρουαρίου","Μαρτίου","Απριλίου","Μαΐου","Ιουνίου","Ιουλίου","Αυγούστου","Σεπτεμβρίου","Οκτωβρίου","Νοεμβρίου","Δεκεμβρίου"];
window.KPDB = {
  CATS: ["Σωματική ψυχοθεραπεία","Άγχος","Σχέσεις","Ομάδα","Αυτογνωσία"],
  posts: () => read(KP, SEED.map(p => ({...p, seed: true}))),
  savePosts: v => write(KP, v),
  post: id => KPDB.posts().find(p => p.id === id),
  clients: () => read(KC, []),
  saveClients: v => write(KC, v),
  addClient(c){
    const all = KPDB.clients(), em = (c.email || "").trim().toLowerCase();
    const ex = em && all.find(x => (x.email || "").toLowerCase() === em);
    if(ex){ Object.assign(ex, Object.fromEntries(Object.entries(c).filter(([,v]) => v))); ex.updated = Date.now(); }
    else all.unshift({ id: Date.now().toString(36) + Math.random().toString(36).slice(2,5), created: Date.now(), ...c });
    return KPDB.saveClients(all);
  },
  reset(){ localStorage.removeItem(KP); localStorage.removeItem(KC); },
  esc,
  date: s => { const d = new Date(s + "T12:00"); return isNaN(d) ? "" : `${d.getDate()} ${MN[d.getMonth()]} ${d.getFullYear()}`; },
  /* απλή μορφοποίηση: κενή γραμμή = παράγραφος, «## » = υπότιτλος, «> » = παράθεμα */
  render(body){
    const out = []; let para = [];
    const flush = () => { if(para.length) out.push(`<p>${para.map(esc).join("<br>")}</p>`); para = []; };
    String(body || "").replace(/\r/g,"").split("\n").forEach(l => { const t = l.trim();
      if(!t) flush();
      else if(t.startsWith("## ")){ flush(); out.push(`<h2>${esc(t.slice(3))}</h2>`); }
      else if(t.startsWith("> ")){ flush(); out.push(`<blockquote>${esc(t.slice(2))}</blockquote>`); }
      else para.push(t); });
    flush(); return out.join("");
  },
  readMin: body => Math.max(1, Math.round(String(body || "").split(/\s+/).length / 180))
};
})();
