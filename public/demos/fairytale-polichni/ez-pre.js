/* Fairytale · κείμενα, φωτογραφίες και ενότητες από το απλό διαχειριστικό.
   Τρέχει ΠΡΙΝ το ft.js, πάνω στο στατικό HTML της σελίδας. */
const EZP = (() => {
  const TXT = "h1,h2,h3,h4,p,li,summary,td,th,a.btn,button.btn,label > span";
  const INL = new Set(["B", "EM", "I", "STRONG", "BR", "SMALL", "SPAN", "U"]);
  const plain = el => [...el.children].every(c => INL.has(c.tagName) && !c.children.length);
  /* οι ενότητες μιας σελίδας: οι section της, αλλιώς όλο το main */
  const blocks = doc => { const m = doc.querySelector("main"); if (!m) return []; const s = [...m.querySelectorAll("section")].filter(x => !x.parentElement.closest("section")); return s.length ? s : [m]; };
  const scan = doc => blocks(doc).map((sec, si) => {
    const texts = [], imgs = [];
    [...sec.querySelectorAll(TXT)].forEach(el => {
      if (!plain(el)) return;
      if (el.parentElement.closest(TXT) && el.parentElement.closest(TXT) !== el) return;
      const t = el.textContent.replace(/\s+/g, " ").trim(); if (!/[A-Za-zΑ-Ωα-ωά-ώ0-9]/.test(t)) return;
      texts.push({el, k: "s" + si + "t" + texts.length, t, long: t.length > 70 || el.tagName === "P"});
    });
    [...sec.querySelectorAll("img")].forEach(el => { const s = el.getAttribute("src") || ""; if (s.startsWith("img/")) imgs.push({el, k: "s" + si + "i" + imgs.length, src: s}); });
    const h = sec.querySelector("h1,h2,h3"), name = h ? h.innerHTML.replace(/<br\s*\/?>/gi, " ").replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim() : (texts[0] ? texts[0].t.slice(0, 40) : "Ενότητα " + (si + 1));
    return {el: sec, k: "s" + si, name, texts, imgs};
  });
  const page = () => (location.pathname.split("/").pop() || "demo.html").replace(/\?.*/, "") || "demo.html";
  const get = (k, d) => { try { return JSON.parse(localStorage.getItem("ft-" + k)) ?? d; } catch (e) { return d; } };
  const apply = (doc, pg) => {
    const T = get("ez", {})[pg] || {}, I = get("ezimg", {})[pg] || {}, H = T._h || {};
    scan(doc).forEach(s => {
      if (H[s.k]) { s.el.hidden = true; s.el.style.display = "none"; }
      s.texts.forEach(x => { if (T[x.k] != null) { const has = x.el.innerHTML.includes("<br"); x.el.textContent = T[x.k]; if (has || T[x.k].includes("\n")) x.el.innerHTML = x.el.innerHTML.replace(/\n/g, "<br>"); } });
      s.imgs.forEach(x => { if (I[x.k]) x.el.setAttribute("src", I[x.k]); });
    });
  };
  if (document.body && document.body.dataset.page !== "easy") apply(document, page());
  return {scan, apply};
})();
