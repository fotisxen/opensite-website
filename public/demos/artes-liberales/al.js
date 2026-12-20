/* Artes Liberales · OpenSite demo */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const PAGE = document.body.dataset.page || "home";
const MAIL = "dassera.art@gmail.com", TEL = "+30 210 7719432";
const ADDR = "c/o Dassera Art Space · 146A Papadiamantopoulou Street · 15773 Athens, Greece";
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem("al-" + k)) ?? d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem("al-" + k, JSON.stringify(v)); } catch (e) {} }
};
const esc = s => String(s).replace(/[<>&"]/g, c => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;" }[c]));

/* ---------- chrome (not on the CRM) ---------- */
if (PAGE !== "admin") {
  const NAV = [["work.html", "Work", "work"], ["film.html", "Counting Happiness", "film"], ["dassera.html", "Dassera", "dassera"], ["about.html", "About", "about"], ["contact.html", "Contact", "contact"]];
  document.body.insertAdjacentHTML("afterbegin", `
  <header class="hdr" id="hdr"><div class="wrap">
    <a class="logo" href="demo.html">Artes Liberales</a>
    <nav>${NAV.map(([h, t, k]) => `<a href="${h}" class="${k === PAGE ? "on" : ""}">${t}</a>`).join("")}</nav>
    <button class="burger" id="burger" aria-label="Menu"><span></span><span></span><span></span></button>
  </div></header>
  <div class="mmenu" id="mmenu"><button class="x" id="mx" aria-label="Close">&times;</button>
    <a href="demo.html">Home</a>${NAV.map(([h, t]) => `<a href="${h}">${t}</a>`).join("")}<a href="admin.html">Studio desk</a>
    <p class="small" style="margin-top:30px">${MAIL}<br>${TEL}</p></div>`);

  document.body.insertAdjacentHTML("beforeend", `
  <footer class="foot"><div class="wrap"><div class="g">
    <div><p class="logo" style="display:block;margin-bottom:16px">Artes Liberales</p>
      <p style="max-width:300px">An independent production house and art space founded by Venetia Evripiotou. Films, video art and interdisciplinary work, from Athens to the world.</p></div>
    <div><h4>Work</h4><ul><li><a href="film.html">Counting Happiness</a></li><li><a href="work.html#alina">Alina Hatson</a></li><li><a href="work.html#might">Might Be</a></li><li><a href="work.html#minor">Minor We</a></li><li><a href="work.html#videoart">Video art</a></li></ul></div>
    <div><h4>Studio</h4><ul><li><a href="about.html">About Venetia</a></li><li><a href="dassera.html">Dassera Art Space</a></li><li><a href="contact.html">Press kit</a></li><li><a href="admin.html">Studio desk</a></li></ul></div>
    <div><h4>Contact</h4><ul><li>${ADDR}</li><li><a href="mailto:${MAIL}">${MAIL}</a></li><li><a href="tel:+302107719432">${TEL}</a></li></ul></div>
  </div><div class="b"><span>© ${new Date().getFullYear()} Artes Liberales · Athens</span><span>Demo by <a href="https://opensite.gr" target="_blank" rel="noopener">OpenSite</a></span></div></div></footer>
  <div class="scrim" id="scrim"></div>
  <aside class="drawer" id="drawer"><div class="dr-head"><h3 id="drT"></h3><button id="drX" aria-label="Close">&times;</button></div><div class="dr-body" id="drBody"></div></aside>
  <div class="lb" id="lb"><img alt=""></div>`);

  const mm = $("#mmenu");
  $("#burger").onclick = () => mm.classList.add("on");
  $("#mx").onclick = () => mm.classList.remove("on");
  $$("a", mm).forEach(a => a.addEventListener("click", () => mm.classList.remove("on")));
  const hdr = $("#hdr");
  const onScroll = () => hdr.classList.toggle("sc", scrollY > 40);
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  const lb = $("#lb");
  document.addEventListener("click", e => {
    const i = e.target.closest(".gal img"); if (!i) return;
    lb.firstElementChild.src = i.src; lb.firstElementChild.alt = i.alt; lb.classList.add("on");
  });
  lb.onclick = () => lb.classList.remove("on");

  window.openDr = (title, html, bind) => { $("#drT").textContent = title; $("#drBody").innerHTML = html; $("#drawer").classList.add("on"); $("#scrim").classList.add("on"); bind && bind($("#drBody")); };
  const closeDr = () => { $("#drawer").classList.remove("on"); $("#scrim").classList.remove("on"); };
  $("#drX").onclick = closeDr; $("#scrim").onclick = closeDr;
  addEventListener("keydown", e => { if (e.key === "Escape") { closeDr(); mm.classList.remove("on"); lb.classList.remove("on"); } });
}

const ob = new IntersectionObserver(e => e.forEach(x => { if (x.isIntersecting) { x.target.classList.add("in"); ob.unobserve(x.target); } }), { threshold: .07 });
const reveal = () => $$(".rv:not(.in)").forEach(e => ob.observe(e));
reveal();

/* ---------- shared forms ---------- */
function formHandler(prefix, kind, title, done) {
  const btn = $("#" + prefix + "go"); if (!btn) return;
  btn.onclick = () => {
    const n = ($("#" + prefix + "n").value || "").trim(), m = ($("#" + prefix + "m").value || "").trim();
    if (n.length < 3 || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(m)) { $("#" + prefix + "e").textContent = "Please add your name and a valid email address."; return; }
    const o = { kind, n, m, org: ($("#" + prefix + "o") || {}).value || "", msg: ($("#" + prefix + "t") || {}).value || "", d: new Date().toISOString() };
    const all = store.get("inq", []); all.unshift(o); store.set("inq", all);
    const box = btn.closest("form") || btn.parentElement;
    box.innerHTML = `<div class="ok"><b>${title}</b><p class="small" style="margin:0">${done}</p></div>`;
  };
}

/* ================= CONTACT ================= */
if (PAGE === "contact") {
  formHandler("c", "General enquiry", "Thank you.", "Your message has reached the studio. We reply within 24 hours.");
  formHandler("p", "Press kit request", "On its way.", "A download link with stills, posters and the full press notes has been sent to your inbox.");
}
/* ================= HOME newsletter ================= */
if (PAGE === "home" || PAGE === "work" || PAGE === "dassera") {
  const b = $("#nlgo");
  if (b) b.onclick = () => {
    const m = ($("#nlm").value || "").trim();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(m)) { $("#nle").textContent = "Please enter a valid email address."; return; }
    const all = store.get("subs", []); all.unshift({ m, d: new Date().toISOString() }); store.set("subs", all);
    b.parentElement.innerHTML = `<div class="ok"><b>You are on the list.</b><p class="small" style="margin:0">We write a few times a year, when there is a screening or an opening worth your evening.</p></div>`;
  };
}
/* ================= FILM page ================= */
if (PAGE === "film") {
  const b = $("#scgo");
  if (b) b.onclick = () => window.openDr("Request a screening", `
    <p class="small" style="margin-bottom:16px">Festivals, cultural institutions, universities and art spaces may request a screener or a public screening of <i>Counting Happiness</i>. Tell us where and when and we will send the terms and the DCP details.</p>
    <label class="field"><span>Name</span><input id="sn"></label>
    <label class="field"><span>Organisation</span><input id="so"></label>
    <label class="field"><span>Email</span><input id="sm" inputmode="email"></label>
    <label class="field"><span>Where & when</span><textarea id="st" placeholder="City, venue, dates"></textarea></label>
    <p class="err" id="se"></p><button class="btn btn-f" style="width:100%" id="sgo">Send request</button>`, box => {
    $("#sgo").onclick = () => {
      const n = $("#sn").value.trim(), m = $("#sm").value.trim();
      if (n.length < 3 || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(m)) { $("#se").textContent = "Please add your name and a valid email address."; return; }
      const all = store.get("inq", []); all.unshift({ kind: "Screening request", n, m, org: $("#so").value, msg: $("#st").value, d: new Date().toISOString() }); store.set("inq", all);
      box.innerHTML = `<div class="ok"><b>Request received.</b><p class="small" style="margin:0">We will come back to you within 24 hours with the screener link and the terms.</p></div>`;
    };
  });
}

/* ================= CRM ================= */
if (PAGE === "admin") {
  const FILMS = [
    { t: "Minor We", y: "2026", st: "Festival run", stc: "g", pr: 100, note: "In competition. 4 submissions awaiting reply.", aw: 2, sub: 11 },
    { t: "Alina Hatson", y: "2019", st: "Distribution", stc: "b", pr: 100, note: "Co-production with the Greek Film Centre.", aw: 6, sub: 34 },
    { t: "Counting Happiness", y: "2016", st: "Library", stc: "b", pr: 100, note: "9 international awards. Still requested for retrospectives.", aw: 9, sub: 52 },
    { t: "Might Be", y: "2014", st: "Library", stc: "b", pr: 100, note: "Shot in India.", aw: 0, sub: 18 },
    { t: "Untitled (working)", y: "2027", st: "Development", stc: "y", pr: 35, note: "Treatment with two funders. Greek Film Centre deadline 28 Feb.", aw: 0, sub: 0 }
  ];
  const SUBS = [
    ["Clermont-Ferrand ISFF", "Minor We", "2027-01-15", "Submitted", "y", "€ 40"],
    ["Berlinale Shorts", "Minor We", "2026-10-28", "Not selected", "r", "€ 60"],
    ["Drama ISFF", "Minor We", "2027-03-10", "Deadline in 80 days", "y", "€ 0"],
    ["Palm Springs ShortFest", "Minor We", "2027-02-04", "Deadline in 46 days", "y", "$ 55"],
    ["Thessaloniki IFF", "Minor We", "2026-09-12", "Selected", "g", "€ 0"],
    ["Tampere Film Festival", "Alina Hatson", "2026-11-30", "Awarded · Special Mention", "g", "€ 35"],
    ["Aesthetica SFF", "Alina Hatson", "2026-08-31", "Selected", "g", "£ 30"],
    ["Encounters Bristol", "Counting Happiness", "2026-06-15", "Retrospective invite", "b", "€ 0"]
  ];
  const INQ = [
    ["Mathilde R.", "Curator", "Centre Pompidou", "Screening request", "Minor We for the spring programme", "2 days ago", "Open", "y"],
    ["Dimitris K.", "Journalist", "Kathimerini", "Press kit", "Interview + stills for the Sunday edition", "4 days ago", "Sent", "g"],
    ["Yuki T.", "Programmer", "Image Forum Tokyo", "Screening request", "Asks about Japanese subtitles", "1 week ago", "Open", "y"],
    ["Elena S.", "Gallerist", "Athens", "Dassera", "Proposes a two-week photography show in May", "1 week ago", "Meeting set", "b"],
    ["Prof. A. Lang", "Academic", "UCL", "Screener", "Teaching copy for a documentary course", "2 weeks ago", "Sent", "g"],
    ["Nikos P.", "Producer", "Athens", "Collaboration", "Co-production for the 2027 project", "3 weeks ago", "Open", "y"]
  ];
  const SCREEN = [
    ["12 Jan 2027", "Clermont-Ferrand, FR", "Minor We", "Competition", "Travel booked"],
    ["04 Feb 2027", "Athens · Dassera", "Minor We", "Greek premiere", "Invitations to send"],
    ["21 Feb 2027", "London · UCL", "Counting Happiness", "Academic screening", "Screener sent"],
    ["08 Mar 2027", "Tokyo · Image Forum", "Alina Hatson", "Programme", "Subtitles pending"]
  ];
  const DEADL = [
    ["Greek Film Centre · development grant", "28 Feb 2027", "Untitled (2027)", 70],
    ["Creative Europe · MEDIA shorts", "15 Mar 2027", "Untitled (2027)", 45],
    ["Clermont-Ferrand · submit DCP", "20 Dec 2026", "Minor We", 95],
    ["Dassera · spring programme locked", "31 Jan 2027", "Dassera Art Space", 30]
  ];
  const inq = store.get("inq", []), subs = store.get("subs", []);

  $("#kpi").innerHTML = [
    [5, "Projects"], [17 + 0, "Awards to date"], [SUBS.length + 27, "Festival submissions"], [inq.length + INQ.length, "Open enquiries"]
  ].map(([v, t]) => `<div><b>${v}</b><span>${t}</span></div>`).join("");

  $("#pDash").innerHTML = `
    <div class="note">Everything the studio handles by email today — screener requests, press kits, festival deadlines, Dassera bookings — lands here instead, with a record of what was answered and when.</div>
    <h3 style="margin-bottom:14px">Next deadlines</h3>
    <table class="tbl"><thead><tr><th>What</th><th>Due</th><th>Project</th><th class="r">Ready</th></tr></thead><tbody>
    ${DEADL.map(d => `<tr><td><b>${d[0]}</b></td><td>${d[1]}</td><td>${d[2]}</td><td class="r" style="width:150px">${d[3]}%<div class="prog"><i style="width:${d[3]}%"></i></div></td></tr>`).join("")}
    </tbody></table>
    <h3 style="margin:34px 0 14px">Upcoming screenings</h3>
    <table class="tbl"><thead><tr><th>Date</th><th>Where</th><th>Film</th><th>Type</th><th>Status</th></tr></thead><tbody>
    ${SCREEN.map(s => `<tr><td><b>${s[0]}</b></td><td>${s[1]}</td><td>${s[2]}</td><td>${s[3]}</td><td><span class="pill">${s[4]}</span></td></tr>`).join("")}
    </tbody></table>`;

  $("#pProj").innerHTML = `
    <div class="note">Every project with its stage, its awards and how many festivals it has been sent to. The public pages of the site read from the same place, so a film you mark as released appears on the site by itself.</div>
    <table class="tbl"><thead><tr><th>Project</th><th>Year</th><th>Stage</th><th class="r">Awards</th><th class="r">Submissions</th><th>Note</th></tr></thead><tbody>
    ${FILMS.map(f => `<tr><td><b>${f.t}</b></td><td>${f.y}</td><td><span class="pill ${f.stc}">${f.st}</span></td><td class="r">${f.aw || "—"}</td><td class="r">${f.sub || "—"}</td><td class="small" style="color:var(--mute)">${f.note}</td></tr>`).join("")}
    </tbody></table>`;

  const drawSubs = (q = "", st = "all") => {
    const rows = SUBS.filter(s => (st === "all" || s[4].toLowerCase().includes(st)) && (s[0] + s[1]).toLowerCase().includes(q.toLowerCase()));
    $("#subsT").innerHTML = `<table class="tbl"><thead><tr><th>Festival</th><th>Film</th><th>Deadline / date</th><th>Status</th><th class="r">Fee</th></tr></thead><tbody>
      ${rows.map(s => `<tr><td><b>${s[0]}</b></td><td>${s[1]}</td><td>${s[2]}</td><td><span class="pill ${s[4]}">${s[3]}</span></td><td class="r">${s[5]}</td></tr>`).join("") || `<tr><td colspan="5" class="small">Nothing matches.</td></tr>`}
      </tbody></table>`;
  };
  $("#pSubs").innerHTML = `
    <div class="note">The festival tracker: who you sent what to, what it cost, what came back. Fees add up to € 1.240 this season, and the site reminds you three weeks before each deadline.</div>
    <div class="bar"><input id="subQ" placeholder="Search festival or film"><select id="subS"><option value="all">All statuses</option><option value="submitted">Submitted</option><option value="deadline">Deadline ahead</option><option value="selected">Selected</option><option value="awarded">Awarded</option><option value="not selected">Not selected</option></select></div>
    <div id="subsT"></div>`;
  $("#subQ").oninput = () => drawSubs($("#subQ").value, $("#subS").value);
  $("#subS").onchange = () => drawSubs($("#subQ").value, $("#subS").value);
  drawSubs();

  const liveInq = inq.map(i => [esc(i.n), "From the site", esc(i.org || "—"), esc(i.kind), esc((i.msg || "").slice(0, 70) || "—"), "just now", "New", "y"]);
  $("#pInq").innerHTML = `
    <div class="note">Every form on the site arrives here and by email. Screener links, press kits and replies are sent from this screen, so nothing is lost in an inbox.</div>
    <table class="tbl"><thead><tr><th>Who</th><th>Role</th><th>Organisation</th><th>Asking for</th><th>About</th><th>When</th><th>Status</th></tr></thead><tbody>
    ${liveInq.concat(INQ).map(r => `<tr><td><b>${r[0]}</b></td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td><td class="small" style="color:var(--mute)">${r[4]}</td><td>${r[5]}</td><td><span class="pill ${r[7]}">${r[6]}</span></td></tr>`).join("")}
    </tbody></table>`;

  $("#pDass").innerHTML = `
    <div class="note">Dassera's own calendar: who is exhibiting, when the space is free, and what still has to be done before each opening.</div>
    <table class="tbl"><thead><tr><th>Dates</th><th>Project</th><th>Artist</th><th>Type</th><th>Status</th></tr></thead><tbody>
    ${[["04 – 18 Feb 2027", "Minor We · Greek premiere", "Venetia Evripiotou", "Screening + installation", "Confirmed", "g"],
       ["01 – 14 Mar 2027", "Untitled photography show", "Elena S.", "Exhibition", "In discussion", "y"],
       ["21 Mar 2027", "Spring opera night", "K. Paschou & guests", "Music", "Confirmed", "g"],
       ["Apr 2027", "Open call · emerging artists", "—", "Collective show", "Call to publish", "y"],
       ["12 – 26 May 2027", "Encage the City II", "Collective", "Exhibition", "Held", "b"]]
      .map(r => `<tr><td><b>${r[0]}</b></td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td><td><span class="pill ${r[5]}">${r[4]}</span></td></tr>`).join("")}
    </tbody></table>`;

  $("#pList").innerHTML = `
    <div class="note">${subs.length ? subs.length + " new subscriber" + (subs.length > 1 ? "s" : "") + " from this demo. " : ""}1.842 people on the list: festival programmers, journalists, collectors and the Dassera audience, kept apart so each gets the right letter.</div>
    <table class="tbl"><thead><tr><th>Segment</th><th class="r">People</th><th>Last letter</th><th class="r">Opened</th></tr></thead><tbody>
    ${[["Festival programmers & curators", 214, "Minor We · now in competition", "68%"],
       ["Press & critics", 186, "Press kit · Minor We", "59%"],
       ["Dassera audience (Athens)", 1104, "Spring programme", "41%"],
       ["Collectors & patrons", 97, "Studio letter, autumn", "72%"],
       ["Students & academics", 241, "Screener for teaching", "47%"]]
      .map(r => `<tr><td><b>${r[0]}</b></td><td class="r">${r[1]}</td><td>${r[2]}</td><td class="r">${r[3]}</td></tr>`).join("")}
    </tbody></table>`;

  $("#pSite").innerHTML = `
    <div class="note">The content of the site, edited from here. Text, stills, posters, trailers and press notes — no code, no developer.</div>
    <table class="tbl"><thead><tr><th>Page</th><th>Last edited</th><th>Images</th><th>Status</th></tr></thead><tbody>
    ${[["Home", "3 days ago", "6", "Published", "g"], ["Minor We", "3 days ago", "14", "Published", "g"],
       ["Counting Happiness", "2 months ago", "22", "Published", "g"], ["Alina Hatson", "2 months ago", "18", "Published", "g"],
       ["Might Be", "6 months ago", "9", "Published", "g"], ["Dassera Art Space", "1 month ago", "31", "Published", "g"],
       ["Untitled (2027)", "yesterday", "2", "Draft · hidden", "y"], ["About", "1 month ago", "3", "Published", "g"]]
      .map(r => `<tr><td><b>${r[0]}</b></td><td>${r[1]}</td><td>${r[2]}</td><td><span class="pill ${r[4]}">${r[3]}</span></td></tr>`).join("")}
    </tbody></table>
    <h3 style="margin:34px 0 14px">Press kits</h3>
    <table class="tbl"><thead><tr><th>Film</th><th>Contents</th><th class="r">Downloads</th><th>Access</th></tr></thead><tbody>
    ${[["Minor We", "Poster, 14 stills, notes, credits, trailer link", 38, "On request", "y"],
       ["Alina Hatson", "Poster, 18 stills, notes, credits", 112, "Public", "g"],
       ["Counting Happiness", "Poster, 22 stills, notes, awards list", 274, "Public", "g"]]
      .map(r => `<tr><td><b>${r[0]}</b></td><td class="small" style="color:var(--mute)">${r[1]}</td><td class="r">${r[2]}</td><td><span class="pill ${r[4]}">${r[3]}</span></td></tr>`).join("")}
    </tbody></table>`;

  const show = id => {
    $$(".pane").forEach(p => p.classList.toggle("on", p.id === id));
    $$(".side a").forEach(a => a.classList.toggle("on", a.dataset.p === id));
    $("#pt").textContent = $(`.side a[data-p="${id}"]`).textContent;
  };
  $(".side").onclick = e => { const a = e.target.closest("[data-p]"); if (!a) return; e.preventDefault(); show(a.dataset.p); };
  show("pDash");
}
})();
