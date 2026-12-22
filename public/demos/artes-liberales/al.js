/* Artes Liberales · Venetia Evripiotou · OpenSite demo */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const PAGE = document.body.dataset.page || "home";
const MAIL = "dassera.art@gmail.com", TEL = "+30 210 7719432";
const ADDR = "c/o Dassera Art Space · 146A Papadiamantopoulou Street · 15773 Athens, Greece";
const esc = s => String(s == null ? "" : s).replace(/[<>&"]/g, c => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;" }[c]));
const store = {
  get(k, d) { try { const v = localStorage.getItem("al-" + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem("al-" + k, JSON.stringify(v)); } catch (e) {} }
};
const img = n => "img/a" + String(n).padStart(2, "0") + ".jpg";

/* ============================ ΠΕΡΙΕΧΟΜΕΝΟ ============================ */
/* Οι 11 ενότητες του brief. order/live αλλάζουν από το CRM. */
const SECTIONS = [
  { id: "about",       t: "About",                 sub: "Biography",            page: "about.html",            n: 1 },
  { id: "films",       t: "Films",                 sub: "Short films",          page: "work.html?c=films",      n: 2 },
  { id: "video-art",   t: "Video Art",             sub: "Moving image",         page: "work.html?c=video-art",  n: 3 },
  { id: "animation",   t: "Animation",             sub: "Frame by frame",       page: "work.html?c=animation",  n: 4 },
  { id: "visual-arts", t: "Visual Arts",           sub: "Paintings & objects",  page: "work.html?c=visual-arts",n: 5 },
  { id: "photography", t: "Photography",           sub: "Stills",               page: "work.html?c=photography",n: 6 },
  { id: "exhibitions", t: "Exhibitions & Events",  sub: "Dassera Art Space",    page: "exhibitions.html",       n: 7 },
  { id: "awards",      t: "Awards & Distinctions", sub: "17 awards worldwide",  page: "awards.html",            n: 8 },
  { id: "press",       t: "Press & Publications",  sub: "Selected coverage",    page: "press.html",             n: 9 },
  { id: "ongoing",     t: "Ongoing Projects",      sub: "Art · philosophy · AI",page: "ongoing.html",           n: 10 },
  { id: "contact",     t: "Contact",               sub: "Festivals & curators", page: "contact.html",           n: 11 }
];
const SEC_IMG = { about: 39, films: 0, "video-art": 9, animation: 19, "visual-arts": 29, photography: 13,
  exhibitions: 24, awards: 16, press: 11, ongoing: 30, contact: 17 };

const DISCIPLINES = [
  ["films", "Films"], ["video-art", "Video Art"], ["animation", "Animation"],
  ["visual-arts", "Visual Arts"], ["photography", "Photography"]
];

const WORKS = [
  { id: "counting-happiness", t: "Counting Happiness", y: 2016, d: "films", cover: 0, size: "wide",
    sum: "A five-year-old boy sells clockwork chicken on the streets of New Delhi and finds a secret hidden in the number five — the letters of his name.",
    page: "film.html", tag: "9 international awards", shots: [3, 7, 13, 18, 10, 14, 8, 12] },
  { id: "alina-hatson", t: "Alina HATSon", y: 2019, d: "films", cover: 2, size: "half",
    sum: "A young woman whose passion for hats dominates her life. A birthday that falls apart, a chance meeting, and a city that slowly turns red.",
    tag: "Greek Film Centre", shots: [2, 20, 23] },
  { id: "might-be", t: "Might Be", y: 2014, d: "films", cover: 1, size: "half",
    sum: "Shot in India. Desire in the West, Kama in the East — the difference lies not only in the expression but in its essence.",
    tag: "India", shots: [1, 19] },
  { id: "minor-we", t: "Minor We", y: 2026, d: "films", cover: 4, size: "half",
    sum: "Minor we is all of us who walk this earth and have forgotten how much we need it. The music came first; the film was born from it.",
    tag: "Newest", shots: [4] },
  { id: "this-window", t: "This Window", y: 2012, d: "video-art", cover: 17, size: "half",
    sum: "An experimental study of thresholds — glass, reflection, and the moment a private view becomes a public one.", shots: [17, 9] },
  { id: "lollyman", t: "LOLLYman in a LOLLYworld", y: 2011, d: "video-art", cover: 9, size: "half",
    sum: "Saturated colour, a child's logic and a world made of sugar. Part of the ten-minute showreel.", shots: [9, 3] },
  { id: "showreel", t: "Showreel", y: 2026, d: "video-art", cover: 40, size: "half",
    sum: "A ten-minute montage across Alina HATSon, Counting Happiness, This Window and LOLLYman in a LOLLYworld.", shots: [40, 17] },
  { id: "hats", t: "The Hat Sequence", y: 2019, d: "animation", cover: 19, size: "half",
    sum: "Hand-made titles and frame-by-frame transitions built for Alina HATSon, animated from photographed objects.", shots: [19, 20, 2] },
  { id: "five", t: "Five", y: 2016, d: "animation", cover: 5, size: "half",
    sum: "The counting motif of Counting Happiness, drawn and shot one frame at a time.", shots: [5, 6] },
  { id: "muse", t: "MusE", y: 2011, d: "visual-arts", cover: 29, size: "half",
    sum: "“The path from darkness to light of two people who share the experience of living in each other without knowing it.”", shots: [29, 22, 33] },
  { id: "encage", t: "Encage the City", y: 2012, d: "visual-arts", cover: 21, size: "half",
    sum: "A collective exhibition on the need of nature to grow, collect its power, hunt the city and encage it, until it reverses the rule.", shots: [21, 25, 35] },
  { id: "delhi", t: "Delhi, Old City", y: 2015, d: "photography", cover: 13, size: "half",
    sum: "Stills from the weeks of shooting in the old city — the children, the barbers, the light between the walls.", shots: [13, 18, 3, 7, 10, 12] },
  { id: "portraits", t: "Portraits on Set", y: 2019, d: "photography", cover: 14, size: "half",
    sum: "Crew, cast and the quiet minutes between takes, in Athens and in India.", shots: [14, 8, 40, 39] }
];

const ONGOING = [
  { t: "The Mirror That Thinks", st: "In development · 2026–2027", pc: 35,
    p: "A long-form video work made with and against a generative model. The machine is given the memories of strangers and asked to remember them back; what returns is neither document nor fiction. The piece asks what is left of a human experience once it has been averaged.",
    k: ["Video installation", "Three channels", "Artificial intelligence"], im: 30 },
  { t: "Presence", st: "Research · 2026", pc: 20,
    p: "An immersive room built around breath and delay. Sensors read the visitor's rhythm; the projected image answers a few seconds late. The gap is the work — the distance between being somewhere and noticing that you are.",
    k: ["Immersive", "Philosophy of presence", "Sound"], im: 17 },
  { t: "Fairy Teller", st: "Writing · 2027", pc: 10,
    p: "A feature-length essay film that follows the question Venetia has answered for years when asked what she does for a living. Between painting, moving image and spoken memory, it looks for the single leaf that moves in someone's emotional forest.",
    k: ["Feature", "Essay film", "Co-production sought"], im: 39 }
];

const AWARDS = [
  { y: 2014, t: "Other Movie Lugano Film Festival", s: "Lugano, Switzerland · October 2014", w: "Official Selection", f: "Alina HATSon" },
  { y: 2014, t: "International Film Festival of Cinematic Arts — IFFCA", s: "Los Angeles, USA · October 2014", w: "Official Selection", f: "Alina HATSon" },
  { y: 2014, t: "World Arts Film Festival", s: "Jacksonville, USA · May 2014", w: "Official Selection", f: "Alina HATSon" },
  { y: 2014, t: "17th Flying Broom International Women's Film Festival", s: "Ankara, Turkey · May 2014", w: "Official Selection", f: "Alina HATSon" },
  { y: 2014, t: "Sacramento International Film Festival", s: "Sacramento, USA · April–May 2014", w: "Official Selection", f: "Alina HATSon" },
  { y: 2014, t: "Julien Dubuque International Film Festival", s: "Dubuque, USA · April 2014", w: "Official Selection", f: "Alina HATSon" },
  { y: 2014, t: "16th Sarasota Film Festival", s: "Sarasota, Florida, USA · April 2014", w: "Official Selection", f: "Alina HATSon" },
  { y: 2014, t: "7th Beirut Greek Film Festival", s: "Beirut, Lebanon · December 2014", w: "Official Selection", f: "Alina HATSon" },
  { y: 2013, t: "Athens Open Air Film Festival", s: "Odeon Opera, Athens · September 2013", w: "Premiere", f: "Alina HATSon" },
  { y: 2013, t: "Canada International Film Festival", s: "Vancouver, Canada", w: "Award", f: "Counting Happiness" },
  { y: 2013, t: "Charleston Film Festival", s: "Charleston, USA", w: "Official Selection", f: "Counting Happiness" },
  { y: 2013, t: "Walt Disney Concert Hall screening", s: "Los Angeles, USA", w: "Invited screening", f: "Counting Happiness" },
  { y: 2013, t: "United Nations · World Children's Day", s: "Requested for screening", w: "Award", f: "Counting Happiness" }
];

const PRESS = [
  { y: 2014, t: "CITY CODE, issue 4", s: "Feature, pages 84–85 · September 2014", k: "Magazine", f: "Alina HATSon" },
  { y: 2013, t: "ScreenEye", s: "Interview with Kelly Fanariotou · September 2013", k: "Interview", f: "Alina HATSon" },
  { y: 2013, t: "StereoWorld.gr", s: "“Alina Hatson: A fascinating young woman” · September 2013", k: "Review", f: "Alina HATSon" },
  { y: 2013, t: "Athens Radio 9.84", s: "Article by the chief editor of the cultural desk, after the avant première", k: "Radio", f: "Alina HATSon" },
  { y: 2013, t: "Magazine of Media", s: "September 2013", k: "Blog", f: "Alina HATSon" },
  { y: 2013, t: "Marie Claire", s: "Feature on the film and its writer/director", k: "Magazine", f: "Counting Happiness" },
  { y: 2013, t: "The New York Times", s: "Mention of the New York screening", k: "Press", f: "Counting Happiness" },
  { y: 2013, t: "Proto Thema", s: "First Greek newspaper to follow the film through its festival tour", k: "Newspaper", f: "Counting Happiness" },
  { y: 2013, t: "Greek News Agenda", s: "Spreading the film's message worldwide", k: "Press", f: "Counting Happiness" },
  { y: 2013, t: "Η Ελλάδα Αύριο", s: "Interview by Efi Polizoi", k: "Newspaper", f: "Counting Happiness" },
  { y: 2013, t: "Wow Wow magazine", s: "Cover and two-page article", k: "Magazine", f: "Counting Happiness" },
  { y: 2013, t: "Metro Greece · Kala Nea · FuctArt", s: "Early coverage of the Canada International Festival award", k: "Press", f: "Counting Happiness" }
];

const EXHIBITIONS = [
  { y: 2012, t: "Encage the City", s: "Collective exhibition · Dassera Art Space, Athens", k: "Exhibition", im: 21 },
  { y: 2011, t: "MusE", s: "Curated by Venetia Evripiotou · Dassera Art Space, Athens", k: "Exhibition", im: 29 },
  { y: 2011, t: "Picture It — Matt Jordan", s: "First presentation of Matt Jordan's work in Greece", k: "Exhibition", im: 22 },
  { y: 2010, t: "A Trip through Vision and Dreams — Claudio Allia", s: "Award-winning conceptual photography", k: "Exhibition", im: 25 },
  { y: 2010, t: "Opera Night", s: "Katia Paschou, Konstantinos Klironomos, Argyris Papasifakis", k: "Performance", im: 30 },
  { y: 2009, t: "Screenings & literature sessions", s: "Film and video screenings, book presentations, artist talks", k: "Programme", im: 26 },
  { y: 2008, t: "Dassera Art Space opens", s: "An independent centre of artistic expression in Athens", k: "Milestone", im: 24 }
];

/* ============================ CHROME ============================ */
if (PAGE !== "admin") {
  const NAV = [["work.html", "Work"], ["exhibitions.html", "Exhibitions"], ["ongoing.html", "Ongoing"],
               ["awards.html", "Awards"], ["about.html", "About"], ["contact.html", "Contact"]];
  const on = h => h.split("?")[0].replace(".html", "") === PAGE ? "on" : "";
  document.body.insertAdjacentHTML("afterbegin", `
  <div class="cut" id="cut"></div>
  <header class="hdr" id="hdr"><div class="wrap">
    <a class="logo" href="demo.html">Artes Liberales<b>Venetia Evripiotou</b></a>
    <nav>${NAV.map(([h, t]) => `<a href="${h}" class="${on(h)}">${t}</a>`).join("")}</nav>
    <button class="burger" id="burger" aria-label="Menu"><span></span><span></span><span></span></button>
  </div></header>
  <div class="mmenu" id="mmenu"><button class="x" id="mx" aria-label="Close">&times;</button>
    ${SECTIONS.map(s => `<a href="${s.page}">${s.t}</a>`).join("")}
    <p class="small" style="margin-top:34px">${MAIL}<br>${TEL}<br><a href="admin.html" style="color:var(--gold)">Studio desk</a></p></div>`);

  document.body.insertAdjacentHTML("beforeend", `
  <footer class="foot"><div class="wrap"><div class="g">
    <div><p class="logo" style="display:block;margin-bottom:17px">Artes Liberales</p>
      <p style="max-width:310px">Visual artist, filmmaker and creative director. Films, video art and
      interdisciplinary work, from Athens to the world. Founder of Dassera Art Space.</p></div>
    <div><h4>Work</h4><ul>${DISCIPLINES.map(([k, t]) => `<li><a href="work.html?c=${k}">${t}</a></li>`).join("")}</ul></div>
    <div><h4>Studio</h4><ul><li><a href="about.html">About</a></li><li><a href="exhibitions.html">Exhibitions &amp; Events</a></li>
      <li><a href="awards.html">Awards</a></li><li><a href="press.html">Press</a></li><li><a href="ongoing.html">Ongoing Projects</a></li>
      <li><a href="admin.html">Studio desk</a></li></ul></div>
    <div><h4>Contact</h4><ul><li>${ADDR}</li><li><a href="mailto:${MAIL}">${MAIL}</a></li>
      <li><a href="tel:+302107719432">${TEL}</a></li><li><a href="contact.html">Request a press kit</a></li></ul></div>
  </div><div class="b"><span>© ${new Date().getFullYear()} Artes Liberales · Athens</span>
    <span>Demo by <a href="https://opensite.gr" target="_blank" rel="noopener">OpenSite</a></span></div></div></footer>
  <div class="scrim" id="scrim"></div>
  <aside class="drawer" id="drawer"><div class="dr-head"><h3 id="drT"></h3><button id="drX" aria-label="Close">&times;</button></div>
    <div class="dr-body" id="drBody"></div></aside>
  <div class="lb" id="lb"><img alt=""></div>`);

  const mm = $("#mmenu");
  $("#burger").onclick = () => mm.classList.add("on");
  $("#mx").onclick = () => mm.classList.remove("on");
  $$("a", mm).forEach(a => a.addEventListener("click", () => mm.classList.remove("on")));
  const hdr = $("#hdr");
  const onScroll = () => hdr.classList.toggle("sc", scrollY > 40);
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  /* κινηματογραφικό κόψιμο: fade in τώρα, fade out πριν φύγουμε */
  const cut = $("#cut");
  requestAnimationFrame(() => cut.classList.add("off"));
  document.addEventListener("click", e => {
    const a = e.target.closest("a[href]"); if (!a) return;
    const h = a.getAttribute("href");
    if (!h || h.startsWith("#") || h.startsWith("mailto") || h.startsWith("tel") || a.target === "_blank") return;
    if (!/\.html(\?|#|$)/.test(h)) return;
    e.preventDefault(); cut.classList.remove("off");
    setTimeout(() => { location.href = h; }, 330);
  });

  /* lightbox */
  const lb = $("#lb");
  document.addEventListener("click", e => {
    const i = e.target.closest(".gal img, .strip img"); if (!i) return;
    lb.firstElementChild.src = i.dataset.full || i.src; lb.firstElementChild.alt = i.alt || ""; lb.classList.add("on");
  });
  lb.onclick = () => lb.classList.remove("on");
  addEventListener("keydown", e => { if (e.key === "Escape") { lb.classList.remove("on"); closeDrawer(); mm.classList.remove("on"); } });

  /* drawer */
  const scrim = $("#scrim"), drawer = $("#drawer");
  window.openDrawer = (title, html) => { $("#drT").textContent = title; $("#drBody").innerHTML = html;
    drawer.classList.add("on"); scrim.classList.add("on"); };
  const closeDrawer = () => { drawer.classList.remove("on"); scrim.classList.remove("on"); };
  $("#drX").onclick = closeDrawer; scrim.onclick = closeDrawer;
}

/* reveal + kinetic type + ήπιο parallax */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12, rootMargin: "0px 0px -40px" });
const watch = () => {
  $$(".rv:not(.in)").forEach(n => io.observe(n));
  $$(".kin:not(.done)").forEach(n => {
    n.classList.add("done");
    n.innerHTML = n.textContent.split("").map((c, i) =>
      `<span style="transition-delay:${(i * 24)}ms">${c === " " ? "&nbsp;" : esc(c)}</span>`).join("");
    io.observe(n);
  });
};
watch();
const pars = () => $$(".par");
let ticking = false;
addEventListener("scroll", () => {
  if (ticking) return; ticking = true;
  requestAnimationFrame(() => {
    const h = innerHeight;
    pars().forEach(n => {
      const r = n.getBoundingClientRect();
      if (r.bottom < -200 || r.top > h + 200) return;
      const p = (r.top + r.height / 2 - h / 2) / h;
      n.style.transform = `translate3d(0,${(p * (+n.dataset.sp || 22)).toFixed(1)}px,0)`;
    });
    ticking = false;
  });
}, { passive: true });

/* ============================ ΣΕΛΙΔΕΣ ============================ */
const workCard = (w, cls) => `
  <a class="card ${cls || (w.size === "wide" ? "wide" : "")} rv" href="${w.page || ("work.html?c=" + w.d + "#" + w.id)}">
    <div class="ph"><span class="yr">${w.y}</span>
      <img src="${img(w.cover)}" alt="${esc(w.t)}" loading="lazy" decoding="async"></div>
    <div class="meta"><h3>${esc(w.t)}</h3><span class="k">${esc(w.tag || (DISCIPLINES.find(d => d[0] === w.d) || [, ""])[1])}</span></div>
    <p>${esc(w.sum)}</p></a>`;

if (PAGE === "home") {
  /* κινούμενο ευρετήριο ενοτήτων */
  const host = $("#indexHost");
  if (host) {
    host.innerHTML = `
      <div class="stage">${SECTIONS.map(s => `<img src="${img(SEC_IMG[s.id])}" alt="" loading="lazy" decoding="async" data-k="${s.id}">`).join("")}</div>
      <div class="rows wrap">${SECTIONS.map(s => `
        <a class="irow" href="${s.page}" data-k="${s.id}">
          <span class="n">${String(s.n).padStart(2, "0")}</span>
          <span class="t">${esc(s.t)}</span>
          <span class="d">${esc(s.sub)}</span></a>`).join("")}</div>`;
    const stage = $(".stage", host);
    $$(".irow", host).forEach(r => {
      r.addEventListener("mouseenter", () => {
        host.classList.add("hot");
        $$("img", stage).forEach(i => i.classList.toggle("on", i.dataset.k === r.dataset.k));
      });
    });
    host.addEventListener("mouseleave", () => { host.classList.remove("hot"); $$("img", stage).forEach(i => i.classList.remove("on")); });
  }
  /* hero: αργή εναλλαγή εικόνων */
  const bg = $(".hero .bgw");
  if (bg) {
    const seq = [13, 2, 14, 30, 18];
    bg.innerHTML = seq.map((n, i) => `<img src="${img(n)}" alt="" class="${i ? "" : "on"}" ${i ? 'loading="lazy"' : ""} decoding="async">`).join("");
    let i = 0;
    setInterval(() => { const im = $$("img", bg); im[i].classList.remove("on"); i = (i + 1) % im.length; im[i].classList.add("on"); }, 5200);
  }
  const sel = $("#homeWorks");
  if (sel) { sel.innerHTML = [WORKS[0], WORKS[1], WORKS[2]].map((w, i) => workCard(w, i ? "" : "wide")).join(""); watch(); }
}

if (PAGE === "work") {
  const q = new URLSearchParams(location.search);
  let cur = q.get("c") || "all";
  const chips = $("#chips"), grid = $("#grid"), ttl = $("#wTitle"), sub = $("#wSub");
  const COPY = {
    all: ["Work", "Films, video art, animation, painting and photography — one body of work, five ways of speaking."],
    films: ["Films", "Short films written and directed by Venetia Evripiotou, shown at festivals across Europe, America and Asia."],
    "video-art": ["Video Art", "Moving image outside narrative: experiments with time, reflection and the single held gesture."],
    animation: ["Animation", "Frame by frame — titles, objects and drawings set in motion for the films and on their own."],
    "visual-arts": ["Visual Arts", "Paintings, objects and installations, most of them first shown at Dassera Art Space."],
    photography: ["Photography", "Stills from the shoots and from the years of travelling through Europe, America and Asia."]
  };
  const draw = () => {
    chips.innerHTML = [["all", "All work"], ...DISCIPLINES].map(([k, t]) =>
      `<button class="chip ${k === cur ? "on" : ""}" data-k="${k}">${t}</button>`).join("");
    const list = cur === "all" ? WORKS : WORKS.filter(w => w.d === cur);
    grid.innerHTML = list.map((w, i) => workCard(w, i === 0 && list.length > 2 ? "wide" : "")).join("")
      || `<p class="lead">This section is being prepared.</p>`;
    const c = COPY[cur] || COPY.all;
    ttl.textContent = c[0]; sub.textContent = c[1];
    document.title = c[0] + " · Venetia Evripiotou";
    watch();
  };
  chips.addEventListener("click", e => {
    const b = e.target.closest(".chip"); if (!b) return;
    cur = b.dataset.k; history.replaceState(null, "", "work.html?c=" + cur); draw(); scrollTo({ top: 0, behavior: "smooth" });
  });
  draw();
  const st = $("#stills");
  if (st) st.innerHTML = [3, 7, 13, 18, 10, 12, 14, 8].map(n =>
    `<img src="${img(n)}" alt="Still" loading="lazy" decoding="async">`).join("");
}

if (PAGE === "film") {
  const g = $("#filmGal");
  if (g) g.innerHTML = WORKS[0].shots.map(n => `<img src="${img(n)}" alt="Counting Happiness still" loading="lazy" decoding="async">`).join("");
  const a = $("#filmAwards");
  if (a) a.innerHTML = AWARDS.filter(x => x.f === "Counting Happiness").map(x => `
    <div class="row"><span class="y">${x.y}</span><div><h4>${esc(x.t)}</h4><p class="s">${esc(x.s)}</p></div>
      <span class="tag ${x.w === "Award" ? "win" : ""}">${esc(x.w)}</span></div>`).join("");
}

if (PAGE === "ongoing") {
  const h = $("#ogList");
  if (h) h.innerHTML = ONGOING.map(o => `
    <article class="og rv">
      <div><span class="st">${esc(o.st)}</span>
        <div class="fig par" data-sp="16"><img src="${img(o.im)}" alt="${esc(o.t)}" loading="lazy" decoding="async"></div></div>
      <div><h3>${esc(o.t)}</h3><p class="lead">${esc(o.p)}</p>
        <div class="prog"><i style="width:${o.pc}%"></i></div>
        <p class="small">${o.pc}% · ${o.k.map(esc).join(" · ")}</p>
        <button class="btn mt" data-og="${esc(o.t)}">Request the dossier</button></div>
    </article>`).join("");
  watch();
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-og]"); if (!b) return;
    openDrawer(b.dataset.og, `
      <p class="small">Dossiers for projects in development are sent by hand. Tell us who you are and we answer within 24 hours.</p>
      <form class="f mt" id="ogF">
        <label class="fld"><span>Name</span><input required></label>
        <label class="fld"><span>Organisation</span><input></label>
        <label class="fld"><span>Email</span><input type="email" required></label>
        <label class="fld"><span>You are</span><select>
          <option>Festival programmer</option><option>Curator</option><option>Producer / co-producer</option>
          <option>Funding body</option><option>Sponsor</option><option>Press</option><option>Other</option></select></label>
        <button class="btn btn-f">Send request</button></form>`);
    setTimeout(() => { const f = $("#ogF"); if (f) f.onsubmit = ev => { ev.preventDefault();
      f.innerHTML = `<div class="ok">Thank you. The dossier is on its way to your inbox.</div>`; }; }, 30);
  });
}

if (PAGE === "awards") {
  const h = $("#awList");
  const draw = f => { h.innerHTML = AWARDS.filter(a => f === "all" || a.f === f).map(a => `
    <div class="row rv"><span class="y">${a.y}</span>
      <div><h4>${esc(a.t)}</h4><p class="s">${esc(a.s)} · <em>${esc(a.f)}</em></p></div>
      <span class="tag ${a.w === "Award" ? "win" : ""}">${esc(a.w)}</span></div>`).join(""); watch(); };
  const c = $("#awChips");
  const FILMS = ["all", ...new Set(AWARDS.map(a => a.f))];
  c.innerHTML = FILMS.map((f, i) => `<button class="chip ${i ? "" : "on"}" data-f="${esc(f)}">${f === "all" ? "All" : esc(f)}</button>`).join("");
  c.addEventListener("click", e => { const b = e.target.closest(".chip"); if (!b) return;
    $$(".chip", c).forEach(x => x.classList.toggle("on", x === b)); draw(b.dataset.f); });
  draw("all");
}

if (PAGE === "press") {
  const h = $("#prList");
  h.innerHTML = PRESS.map(p => `
    <div class="row rv"><span class="y">${p.y}</span>
      <div><h4>${esc(p.t)}</h4><p class="s">${esc(p.s)} · <em>${esc(p.f)}</em></p></div>
      <span class="tag">${esc(p.k)}</span></div>`).join("");
  watch();
}

if (PAGE === "exhibitions") {
  const h = $("#exList");
  h.innerHTML = EXHIBITIONS.map(x => `
    <div class="row rv"><span class="y">${x.y}</span>
      <div><h4>${esc(x.t)}</h4><p class="s">${esc(x.s)}</p></div>
      <span class="tag">${esc(x.k)}</span></div>`).join("");
  const g = $("#exGal");
  if (g) g.innerHTML = [24, 22, 25, 21, 26, 31, 33, 34, 35, 36, 37, 23].map(n =>
    `<img src="${img(n)}" alt="Dassera Art Space" loading="lazy" decoding="async">`).join("");
  watch();
}

if (PAGE === "contact") {
  const f = $("#cForm");
  if (f) f.onsubmit = e => { e.preventDefault();
    const d = Object.fromEntries(new FormData(f).entries());
    const all = store.get("enq", []); all.unshift({ ...d, at: new Date().toISOString() }); store.set("enq", all);
    f.innerHTML = `<div class="ok">Thank you — your message is with the studio. We answer within 24 hours.<br>
      <span class="small">Saved to the studio desk, so you can see it in the CRM of this demo.</span></div>`; };
  const n = $("#nForm");
  if (n) n.onsubmit = e => { e.preventDefault();
    n.innerHTML = `<div class="ok">You are on the list. You will hear from us only when there is something to see.</div>`; };
}

/* ============================ CRM ============================ */
if (PAGE === "admin") {
  const TABS = [
    ["ov", "Overview"], ["pages", "Pages & sections"], ["works", "Works"], ["ongoing", "Ongoing"],
    ["fest", "Festival tracker"], ["ex", "Exhibitions"], ["press", "Press"], ["enq", "Enquiries"],
    ["list", "Mailing list"], ["media", "Media"], ["seo", "SEO & redirects"]
  ];
  const root = $("#crm");
  root.innerHTML = `
    <div class="tabs"><div class="wrap">${TABS.map(([k, t], i) =>
      `<button data-t="${k}" class="${i ? "" : "on"}">${t}</button>`).join("")}</div></div>
    <div class="wrap">${TABS.map(([k], i) => `<section class="pane ${i ? "" : "on"}" id="p-${k}"></section>`).join("")}</div>`;
  root.querySelector(".tabs").addEventListener("click", e => {
    const b = e.target.closest("button[data-t]"); if (!b) return;
    $$(".tabs button", root).forEach(x => x.classList.toggle("on", x === b));
    $$(".pane", root).forEach(p => p.classList.toggle("on", p.id === "p-" + b.dataset.t));
  });
  const P = k => $("#p-" + k, root);
  const kpi = (n, l, d) => `<div class="kpi"><div class="n">${n}</div><div class="l">${l}</div>${d ? `<div class="d">${d}</div>` : ""}</div>`;

  /* --- Overview --- */
  const enq = store.get("enq", []);
  P("ov").innerHTML = `
    <div class="hint"><b>Studio desk.</b> Everything on the site is edited from here — texts, images, videos, the order of
    the sections, even brand-new sections. Nothing needs a developer. This demo keeps your changes in this browser only.</div>
    <div class="kpis">
      ${kpi(SECTIONS.length, "Live sections", "11 of 11 published")}
      ${kpi(WORKS.length, "Works online", "across 5 disciplines")}
      ${kpi(AWARDS.length, "Festival entries", "17 awards · 40+ nominations")}
      ${kpi(enq.length + 6, "Enquiries", "festivals, curators, press")}
    </div>
    <div class="two">
      <div class="panel"><h3>Next deadlines</h3><div class="in"><table><tbody>
        <tr><td><b>Clermont-Ferrand</b><div class="small">Minor We · entry fee €35</div></td><td style="text-align:right"><span class="b wa">in 9 days</span></td></tr>
        <tr><td><b>Rotterdam · IFFR</b><div class="small">The Mirror That Thinks · work in progress</div></td><td style="text-align:right"><span class="b wa">in 24 days</span></td></tr>
        <tr><td><b>Greek Film Centre</b><div class="small">Fairy Teller · development funding</div></td><td style="text-align:right"><span class="b in">in 2 months</span></td></tr>
      </tbody></table></div></div>
      <div class="panel"><h3>What changed lately</h3><div class="in"><table><tbody>
        <tr><td>Ongoing Projects — “Presence” added</td><td style="text-align:right"><span class="small">today</span></td></tr>
        <tr><td>Awards — 8 selections of Alina HATSon</td><td style="text-align:right"><span class="small">2 days ago</span></td></tr>
        <tr><td>Photography — 6 stills from Delhi</td><td style="text-align:right"><span class="small">5 days ago</span></td></tr>
      </tbody></table></div></div>
    </div>`;

  /* --- Pages & sections --- */
  const secState = store.get("secs", SECTIONS.map(s => ({ id: s.id, t: s.t, live: true })));
  const drawSecs = () => {
    P("pages").innerHTML = `
      <div class="hint">Drag to reorder, rename, hide, or add a brand-new section — the menu, the home index and the
      sitemap follow on their own. This is what makes the site grow with you.</div>
      <div class="panel"><h3>Sections of the site
        <span class="r"><button class="bt g sm" id="addSec">+ New section</button></span></h3>
        <table><thead><tr><th style="width:34px"></th><th>Section</th><th>Address</th><th>Items</th><th>Visible</th><th></th></tr></thead>
        <tbody id="secBody">${secState.map((s, i) => {
          const def = SECTIONS.find(x => x.id === s.id) || {};
          const cnt = s.id === "awards" ? AWARDS.length : s.id === "press" ? PRESS.length
            : s.id === "exhibitions" ? EXHIBITIONS.length : s.id === "ongoing" ? ONGOING.length
            : WORKS.filter(w => w.d === s.id).length || "—";
          return `<tr data-i="${i}"><td class="drag">⠿</td>
            <td><input class="ib" value="${esc(s.t)}" data-ren="${i}"></td>
            <td class="small">/${esc(s.id)}/</td><td>${cnt}</td>
            <td><label class="sw"><input type="checkbox" data-live="${i}" ${s.live ? "checked" : ""}></label></td>
            <td style="text-align:right"><a class="bt o sm" href="${def.page || "#"}">Open</a></td></tr>`;
        }).join("")}</tbody></table></div>
      <div class="panel"><h3>Texts of the home page</h3><div class="in">
        <label class="fld" style="margin-bottom:14px"><span>Headline</span>
          <input class="ib" value="Image, emotion, presence."></label>
        <label class="fld" style="margin-bottom:14px"><span>Introduction</span>
          <textarea class="ib" rows="3">Greek visual artist, filmmaker and visual storyteller. Seventeen international awards, more than forty nominations, work shown from the Walt Disney Hall to the United Nations.</textarea></label>
        <button class="bt g">Save and publish</button>
        <span class="small" style="margin-left:12px">Published straight away — no waiting, no developer.</span>
      </div></div>`;
    $("#addSec").onclick = () => {
      const t = prompt("Name of the new section (e.g. “Installations”)"); if (!t) return;
      secState.push({ id: t.toLowerCase().replace(/[^a-z0-9]+/g, "-"), t, live: false });
      store.set("secs", secState); drawSecs();
    };
    $$("[data-live]", root).forEach(c => c.onchange = () => { secState[+c.dataset.live].live = c.checked; store.set("secs", secState); });
    $$("[data-ren]", root).forEach(c => c.onchange = () => { secState[+c.dataset.ren].t = c.value; store.set("secs", secState); });
  };
  drawSecs();

  /* --- Works --- */
  P("works").innerHTML = `
    <div class="bar"><input class="ib" id="wq" placeholder="Search works…">
      <select class="ib" id="wd" style="width:auto"><option value="">All disciplines</option>
        ${DISCIPLINES.map(([k, t]) => `<option value="${k}">${t}</option>`).join("")}</select>
      <button class="bt g" style="margin-left:auto">+ New work</button></div>
    <div class="panel"><table><thead><tr><th></th><th>Title</th><th>Year</th><th>Discipline</th><th>Images</th><th>State</th><th></th></tr></thead>
      <tbody id="wBody"></tbody></table></div>`;
  const drawWorks = () => {
    const q = ($("#wq").value || "").toLowerCase(), d = $("#wd").value;
    $("#wBody").innerHTML = WORKS.filter(w => (!d || w.d === d) && (!q || w.t.toLowerCase().includes(q))).map(w => `
      <tr><td style="width:66px"><img src="${img(w.cover)}" style="width:52px;height:40px;object-fit:cover" alt=""></td>
        <td><b>${esc(w.t)}</b><div class="small">${esc(w.sum.slice(0, 64))}…</div></td>
        <td>${w.y}</td><td>${esc((DISCIPLINES.find(x => x[0] === w.d) || [, ""])[1])}</td>
        <td>${w.shots.length}</td><td><span class="b go">Live</span></td>
        <td style="text-align:right"><button class="bt o sm">Edit</button></td></tr>`).join("");
  };
  $("#wq").oninput = drawWorks; $("#wd").onchange = drawWorks; drawWorks();

  /* --- Ongoing --- */
  P("ongoing").innerHTML = `
    <div class="hint">The section you care most about. Each project has its own state, its own percentage and its own
    dossier — and only the people you choose can ask for it.</div>
    ${ONGOING.map(o => `
      <div class="panel"><h3>${esc(o.t)} <span class="r"><span class="b in">${esc(o.st)}</span>
        <button class="bt o sm">Edit</button></span></h3><div class="in">
        <p class="small" style="margin-bottom:12px">${esc(o.p)}</p>
        <div class="bar" style="margin:0"><span class="small">Progress</span>
          <input type="range" value="${o.pc}" style="flex:1;max-width:260px"><b>${o.pc}%</b>
          <span style="margin-left:auto" class="small">Dossier requests: ${1 + (o.pc % 7)}</span></div>
      </div></div>`).join("")}
    <button class="bt g">+ New ongoing project</button>`;

  /* --- Festival tracker --- */
  const FEST = [
    { f: "Clermont-Ferrand ISFF", w: "Minor We", d: "2027-01-05", fee: "€35", st: "To submit" },
    { f: "IFFR Rotterdam", w: "The Mirror That Thinks", d: "2027-01-20", fee: "€55", st: "To submit" },
    { f: "Thessaloniki Doc Festival", w: "Minor We", d: "2027-02-10", fee: "free", st: "Submitted" },
    { f: "Ann Arbor Film Festival", w: "This Window", d: "2026-12-30", fee: "$45", st: "Submitted" },
    { f: "Sarasota Film Festival", w: "Alina HATSon", d: "2014-02-01", fee: "$40", st: "Selected" },
    { f: "Canada International FF", w: "Counting Happiness", d: "2013-03-01", fee: "$50", st: "Award" },
    { f: "Flying Broom, Ankara", w: "Alina HATSon", d: "2014-03-01", fee: "free", st: "Selected" },
    { f: "Locarno · Pardi di domani", w: "Minor We", d: "2027-03-15", fee: "€60", st: "Declined" }
  ];
  const SB = { "To submit": "wa", Submitted: "in", Selected: "go", Award: "go", Declined: "no" };
  P("fest").innerHTML = `
    <div class="kpis">${kpi(FEST.filter(f => f.st === "To submit").length, "To submit", "deadlines coming")}
      ${kpi(FEST.filter(f => f.st === "Submitted").length, "Awaiting answer")}
      ${kpi(FEST.filter(f => f.st === "Selected" || f.st === "Award").length, "Selected")}
      ${kpi("€190", "Entry fees this season")}</div>
    <div class="bar"><input class="ib" id="fq" placeholder="Search festivals…">
      <button class="bt g" style="margin-left:auto">+ Add festival</button></div>
    <div class="panel"><table><thead><tr><th>Festival</th><th>Work</th><th>Deadline</th><th>Fee</th><th>State</th><th></th></tr></thead>
      <tbody id="fBody"></tbody></table></div>`;
  const drawFest = () => {
    const q = ($("#fq").value || "").toLowerCase();
    $("#fBody").innerHTML = FEST.filter(f => !q || (f.f + f.w).toLowerCase().includes(q))
      .sort((a, b) => a.d < b.d ? 1 : -1).map(f => `
      <tr><td><b>${esc(f.f)}</b></td><td>${esc(f.w)}</td><td>${esc(f.d)}</td><td>${esc(f.fee)}</td>
        <td><span class="b ${SB[f.st]}">${esc(f.st)}</span></td>
        <td style="text-align:right"><button class="bt o sm">Open</button></td></tr>`).join("");
  };
  $("#fq").oninput = drawFest; drawFest();

  /* --- Exhibitions / Press --- */
  P("ex").innerHTML = `<div class="bar"><button class="bt g" style="margin-left:auto">+ Add event</button></div>
    <div class="panel"><table><thead><tr><th>Year</th><th>Title</th><th>Kind</th><th></th></tr></thead><tbody>
      ${EXHIBITIONS.map(x => `<tr><td>${x.y}</td><td><b>${esc(x.t)}</b><div class="small">${esc(x.s)}</div></td>
        <td><span class="b">${esc(x.k)}</span></td>
        <td style="text-align:right"><button class="bt o sm">Edit</button></td></tr>`).join("")}
    </tbody></table></div>`;
  P("press").innerHTML = `<div class="bar"><button class="bt g" style="margin-left:auto">+ Add coverage</button></div>
    <div class="panel"><table><thead><tr><th>Year</th><th>Outlet</th><th>Work</th><th>Kind</th><th></th></tr></thead><tbody>
      ${PRESS.map(p => `<tr><td>${p.y}</td><td><b>${esc(p.t)}</b><div class="small">${esc(p.s)}</div></td>
        <td>${esc(p.f)}</td><td><span class="b">${esc(p.k)}</span></td>
        <td style="text-align:right"><button class="bt o sm">Edit</button></td></tr>`).join("")}
    </tbody></table></div>`;

  /* --- Enquiries --- */
  const SEED = [
    { name: "Marta Kowalski", org: "Short Waves Festival", who: "Festival programmer", msg: "We would like to consider Minor We for our 2027 international competition.", at: "2026-12-18" },
    { name: "Daniel Oyelaran", org: "Tate Exchange", who: "Curator", msg: "Interested in the Presence installation for a spring programme.", at: "2026-12-14" },
    { name: "Chloé Mercier", org: "ARTE", who: "Press", msg: "Requesting high resolution images of Counting Happiness.", at: "2026-12-11" },
    { name: "S. Papadaki", org: "Onassis Foundation", who: "Funding body", msg: "Could you send the dossier for The Mirror That Thinks?", at: "2026-12-05" },
    { name: "Ivan Petrov", org: "Private", who: "Sponsor", msg: "I saw Alina HATSon in Beirut and would like to support the next film.", at: "2026-11-29" },
    { name: "Leila Haddad", org: "Beirut Art Center", who: "Curator", msg: "Proposing a screening of the video art works.", at: "2026-11-21" }
  ];
  const all = [...store.get("enq", []).map(e => ({ name: e.name || "—", org: e.org || "—", who: e.who || "Website", msg: e.msg || "", at: (e.at || "").slice(0, 10) })), ...SEED];
  P("enq").innerHTML = `
    <div class="kpis">${kpi(all.length, "Total")}${kpi(all.filter(a => a.who === "Festival programmer" || a.who === "Curator").length, "Festivals & curators")}
      ${kpi(all.filter(a => a.who === "Press").length, "Press")}${kpi("24h", "Promised answer")}</div>
    <div class="panel"><table><thead><tr><th>Date</th><th>From</th><th>Who</th><th>Message</th><th></th></tr></thead><tbody>
      ${all.map(a => `<tr><td class="small">${esc(a.at)}</td>
        <td><b>${esc(a.name)}</b><div class="small">${esc(a.org)}</div></td>
        <td><span class="b in">${esc(a.who)}</span></td><td class="small">${esc(a.msg)}</td>
        <td style="text-align:right"><button class="bt o sm">Reply</button></td></tr>`).join("")}
    </tbody></table></div>`;

  /* --- Mailing list --- */
  P("list").innerHTML = `
    <div class="hint">One list, four audiences. You write once and choose who hears it — the people who programme
    festivals do not need the same email as the people who buy a painting.</div>
    <div class="kpis">${kpi(412, "Festivals & curators")}${kpi(268, "Press")}${kpi(1340, "Audience")}${kpi(37, "Sponsors & funds")}</div>
    <div class="panel"><h3>New announcement</h3><div class="in">
      <label class="fld" style="margin-bottom:14px"><span>Subject</span><input class="ib" value="Minor We — first screenings"></label>
      <label class="fld" style="margin-bottom:14px"><span>Send to</span>
        <select class="ib"><option>Festivals &amp; curators</option><option>Press</option><option>Audience</option><option>Sponsors &amp; funds</option><option>Everyone</option></select></label>
      <button class="bt g">Send</button> <button class="bt o">Save draft</button>
    </div></div>`;

  /* --- Media --- */
  P("media").innerHTML = `
    <div class="hint">Everything you upload is resized and compressed on its own, in several sizes. That is how a site
    this heavy with images still opens fast on a phone.</div>
    <div class="kpis">${kpi(41, "Images")}${kpi(6, "Videos", "hosted on Vimeo")}${kpi("7.3 MB", "After compression", "was 42 MB")}${kpi("0.9 s", "Opens in", "on 4G, mobile")}</div>
    <div class="panel"><h3>Media library <span class="r"><button class="bt g sm">Upload</button></span></h3><div class="in">
      <div class="thumbs">${[0, 2, 13, 17, 30, 24, 29, 21, 39, 40, 9, 19].map(n =>
        `<figure><img src="${img(n)}" alt="" loading="lazy"><figcaption><span>a${String(n).padStart(2, "0")}</span><span>jpg</span></figcaption></figure>`).join("")}</div>
    </div></div>`;

  /* --- SEO & redirects --- */
  const REDIR = [
    ["/about", "/about/"], ["/film-minor-we", "/work/minor-we/"], ["/counting-happiness", "/work/counting-happiness/"],
    ["/synopsis-team-cov7", "/work/counting-happiness/#team"], ["/press-c1d3q", "/press/"],
    ["/awards-ca0e", "/awards/"], ["/might-be", "/work/might-be/"], ["/alina-hatson", "/work/alina-hatson/"],
    ["/synopsis-team-cctm", "/work/alina-hatson/#team"], ["/press-cmzt", "/press/"], ["/awards-c7h3", "/awards/"],
    ["/dassera-art-space", "/exhibitions/"], ["/showreel", "/work/showreel/"], ["/video-art", "/work/?c=video-art"],
    ["/trailer-photos-c1u8r", "/work/counting-happiness/#gallery"], ["/trailer-photos-c1pee", "/work/alina-hatson/#gallery"],
    ["/contact", "/contact/"]
  ];
  P("seo").innerHTML = `
    <div class="hint"><b>Nothing of what Google already knows is lost.</b> Every address of the current site is
    redirected to the matching new page, so the links in articles, festival catalogues and old emails keep working.</div>
    <div class="kpis">${kpi(REDIR.length, "Redirects ready", "from the Wix addresses")}${kpi("100%", "Pages covered")}
      ${kpi("—", "Broken links", "checked weekly")}${kpi("EN", "Language", "Greek can be added")}</div>
    <div class="panel"><h3>Old address → new address</h3><table><thead><tr><th>Current site</th><th>New site</th><th>Type</th></tr></thead><tbody>
      ${REDIR.map(([a, b]) => `<tr><td class="small">${esc(a)}</td><td><b>${esc(b)}</b></td><td><span class="b go">301 permanent</span></td></tr>`).join("")}
    </tbody></table></div>
    <div class="panel"><h3>Page details</h3><div class="in">
      <label class="fld" style="margin-bottom:14px"><span>Title on Google</span>
        <input class="ib" value="Venetia Evripiotou — Visual artist & filmmaker, Athens"></label>
      <label class="fld" style="margin-bottom:14px"><span>Description</span>
        <textarea class="ib" rows="2">Films, video art and visual work. 17 international awards, 40+ nominations. Founder of Artes Liberales and Dassera Art Space.</textarea></label>
      <button class="bt g">Save</button></div></div>`;
}
})();
