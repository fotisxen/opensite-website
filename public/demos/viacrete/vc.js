/* ViaCrete · OpenSite demo · header, footer with legal details, cookie consent, language */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const page = document.body.dataset.page || "home";
const H = document.documentElement;
let lang = "en"; try { lang = localStorage.getItem("vc-lang") || "en"; } catch(e) {}
H.dataset.l = lang; H.lang = lang;

// Company details: in WordPress these come from Settings → ViaCrete Legal (plugin viacrete-legal)
const CO = { name:"ViaCrete.gr Travel Services", legal:"[Επωνυμία / Legal name]", vat:"[ΑΦΜ]", doy:"[ΔΟΥ]", gemi:"[Αρ. ΓΕΜΗ]", mhte:"[Αρ. ΜΗ.Τ.Ε. / EOT licence]", addr:"[Διεύθυνση έδρας], Κρήτη", tel:"+30 698 461 5446", telh:"+306984615446", mail:"[info@viacrete.gr]", ins:"[Ασφαλιστική εταιρεία & αρ. συμβολαίου]" };
const t = (el, en) => `<span class="el">${el}</span><span class="en">${en}</span>`;
const NAV = [["demo.html#services", t("Υπηρεσίες","Services"),"services"],["book.html", t("Κράτηση","Book"),"book"],["legal.html", t("Νομικά & όροι","Legal & terms"),"legal"],["legal.html#company", t("Στοιχεία","Company"),"company"]];

document.body.insertAdjacentHTML("afterbegin", `
<div class="topbar"><div class="wrap"><span>${t("Ταξιδιωτικές υπηρεσίες στην Κρήτη","Travel services in Crete")} · <a href="tel:${CO.telh}">${CO.tel}</a></span><span class="ph" data-note="Ο αριθμός ΜΗ.Τ.Ε. εμφανίζεται σε κάθε σελίδα">${t("Αρ. ΜΗ.Τ.Ε.","EOT reg. no.")} ${CO.mhte}</span></div></div>
<header class="hdr"><div class="wrap">
  <a class="brand" href="demo.html"><span class="lg">VC</span><span><b>ViaCrete</b><small>${t("ταξιδιωτικές υπηρεσίες","travel services")}</small></span></a>
  <nav class="nav">${NAV.map(([h,l,k])=>`<a href="${h}" class="${k===page?"on":""}">${l}</a>`).join("")}</nav>
  <div class="hdr-r"><div class="lang"><button data-l="el">EL</button><button data-l="en">EN</button></div><a class="btn btn-sun" href="book.html">${t("Κράτηση","Book now")}</a><button class="burger" id="burger" aria-label="Menu"><span></span><span></span></button></div>
</div></header>
<div class="mmenu" id="mmenu"><button class="x" id="mx" aria-label="Close">×</button><div class="wrap"><a href="demo.html">${t("Αρχική","Home")}</a>${NAV.map(([h,l])=>`<a href="${h}">${l}</a>`).join("")}</div></div>`);

document.body.insertAdjacentHTML("beforeend", `
<footer class="foot"><div class="wrap">
  <div class="foot-grid">
    <div><p style="color:#fff;font-weight:700;font-size:18px">ViaCrete</p><p class="small" style="color:#94a3b8;margin-top:6px">${t("Online ταξιδιωτικό γραφείο: όλες οι ταξιδιωτικές υπηρεσίες της Κρήτης σε ένα σημείο.","An online travel agency that makes all travel services in Crete accessible to travellers.")}</p></div>
    <div><h4>${t("Υπηρεσίες","Services")}</h4><ul><li><a href="book.html?s=transfer">${t("Μεταφορές","Transfers")}</a></li><li><a href="book.html?s=car">${t("Ενοικίαση αυτοκινήτου","Car rental")}</a></li><li><a href="book.html?s=tour">${t("Εκδρομές","Excursions")}</a></li><li><a href="book.html?s=ferry">${t("Εισιτήρια πλοίων","Ferry tickets")}</a></li></ul></div>
    <div><h4>${t("Νομικά","Legal")}</h4><ul>
      <li><a href="legal.html#terms">${t("Όροι χρήσης & κρατήσεων","Terms & booking conditions")}</a></li>
      <li><a href="legal.html#cancel">${t("Ακυρώσεις & επιστροφές","Cancellations & refunds")}</a></li>
      <li><a href="legal.html#privacy">${t("Πολιτική απορρήτου","Privacy policy")}</a></li>
      <li><a href="legal.html#cookies">${t("Πολιτική cookies","Cookie policy")}</a></li>
      <li><a href="legal.html#complaints">${t("Παράπονα & επίλυση διαφορών","Complaints & disputes")}</a></li>
      <li><a href="legal.html#company">${t("Στοιχεία επιχείρησης","Company details")}</a></li></ul></div>
    <div><h4>${t("Επικοινωνία","Contact")}</h4><ul><li><a href="tel:${CO.telh}">${CO.tel}</a></li><li class="ph" data-note="Από τον πελάτη">${CO.mail}</li><li class="ph" data-note="Από τον πελάτη">${CO.addr}</li></ul></div>
  </div>
  <div class="legalbar">
    <b>${CO.legal}</b> · ${t("Διακριτικός τίτλος","Trade name")}: ${CO.name} · ${t("ΑΦΜ","VAT")}: ${CO.vat} · ${t("ΔΟΥ","Tax office")}: ${CO.doy} · ${t("Αρ. ΓΕΜΗ","Business reg. (GEMI)")}: ${CO.gemi} · <b>${t("Αρ. ΜΗ.Τ.Ε.","EOT registry (MHTE)")}: ${CO.mhte}</b> · ${t("Ασφάλιση επαγγελματικής ευθύνης","Professional liability insurance")}: ${CO.ins}<br>
    © ${new Date().getFullYear()} ${CO.name} · ${t("Οι τιμές περιλαμβάνουν ΦΠΑ.","Prices include VAT.")} · <a href="#" id="ccOpen">${t("Ρυθμίσεις cookies","Cookie settings")}</a> · Demo ${t("από","by")} <a href="https://opensite.gr" target="_blank" rel="noopener">OpenSite</a>
  </div>
</div></footer>
<div class="cc" id="cc" role="dialog" aria-label="Cookies">
  <b>🍪 ${t("Cookies","Cookies")}</b>
  <p>${t("Χρησιμοποιούμε απαραίτητα cookies για να λειτουργεί η σελίδα. Με τη συγκατάθεσή σας, και cookies στατιστικών και διαφήμισης. Μπορείτε να αλλάξετε γνώμη όποτε θέλετε.","We use essential cookies to run this site. With your consent, also analytics and marketing cookies. You can change your mind at any time.")} <a href="legal.html#cookies">${t("Πολιτική cookies","Cookie policy")}</a></p>
  <div class="prefs" id="ccPrefs">
    <label>${t("Απαραίτητα (πάντα ενεργά)","Essential (always on)")}<input type="checkbox" checked disabled></label>
    <label>${t("Στατιστικά","Analytics")}<input type="checkbox" id="ccA"></label>
    <label>${t("Διαφήμιση","Marketing")}<input type="checkbox" id="ccM"></label>
  </div>
  <div class="row"><button id="ccRej">${t("Απόρριψη","Reject all")}</button><button id="ccPref">${t("Επιλογές","Preferences")}</button><button id="ccAcc">${t("Αποδοχή","Accept all")}</button></div>
</div>
<button class="ccbtn" id="ccBtn" aria-label="Cookie settings" title="Cookie settings">🍪</button>
<button class="notes-toggle" id="notesToggle" type="button">Demo notes</button>`);

$$(".lang button").forEach(b => { b.classList.toggle("on", b.dataset.l===lang); b.onclick = () => { lang = b.dataset.l; H.dataset.l = lang; H.lang = lang; try{ localStorage.setItem("vc-lang", lang); }catch(e){} $$(".lang button").forEach(x=>x.classList.toggle("on", x.dataset.l===lang)); document.dispatchEvent(new Event("vc-lang")); }; });
$("#burger").onclick = () => $("#mmenu").classList.add("on"); $("#mx").onclick = () => $("#mmenu").classList.remove("on");
$$("#mmenu a").forEach(a => a.addEventListener("click", () => $("#mmenu").classList.remove("on")));

/* consent: nothing non-essential loads before a choice; the choice is stored with a date */
const read = () => { try { return JSON.parse(localStorage.getItem("vc-consent")||"null"); } catch(e) { return null; } };
const save = (a, m) => { try { localStorage.setItem("vc-consent", JSON.stringify({ analytics:a, marketing:m, at:new Date().toISOString(), v:1 })); } catch(e) {} $("#cc").classList.remove("on"); };
const open = () => { const c = read(); $("#ccA").checked = !!(c && c.analytics); $("#ccM").checked = !!(c && c.marketing); $("#cc").classList.add("on"); };
if (!read()) open();
$("#ccAcc").onclick = () => save(true, true);
$("#ccRej").onclick = () => save(false, false);
$("#ccPref").onclick = () => { const p = $("#ccPrefs"); if (p.classList.contains("on")) save($("#ccA").checked, $("#ccM").checked); else { p.classList.add("on"); $("#ccPref").innerHTML = t("Αποθήκευση","Save choices"); } };
$("#ccBtn").onclick = open; $("#ccOpen").onclick = e => { e.preventDefault(); open(); };

window.VC = { CO, t };
$("#notesToggle").onclick = () => { const on = H.classList.toggle("notes"); try{ localStorage.setItem("vc-notes", on?"on":"off"); }catch(e){} };
})();
