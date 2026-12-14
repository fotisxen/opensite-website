/* Phenom demo: shared data for the site (demo.html) and the admin (admin.html).
   Everything is kept in this browser only (localStorage "ph-db"). */
(() => {
const FIVE = [
  { pos: "PG", x: 50, y: 82, ini: "AP", name: "Alex Papasiopis", role: "Co-founder", lic: "FIBA Licence No. 202000124", facts: ["Law · Aristotle University", "Ex semi-pro player", "Agent since 2010"], bio: ["Graduated from the Law School of the Aristotle University of Thessaloniki in 2004 and has been involved in basketball for 20 years, playing semi-professionally in Greece until 2010.", "Sports journalist for 5 years and GM at ICBS B.C. (A2) for 3. Holder of the official Greek Basketball Federation Agents Licence since 2010, he started at Sfera Sports Group before founding Phenom with Nick Chaitoglou in 2020. He has signed American, European and other players across Greece and Europe."] },
  { pos: "SG", x: 21, y: 52, ini: "NC", name: "Nick Chaitoglou", role: "Co-founder", lic: "", facts: ["Anatolia College · ULV", "U18 National Champion", "Ex VP SAAK Anatolia"], bio: ["Graduated from Anatolia College of Thessaloniki and holds a Business Administration degree from ULV.", "U18 National Champion with Iraklis B.C. in 1995, semi-pro until 2008. From 2015 to 2020 he was VP of Basketball Operations at SAAK Anatolia B.C., leading the club to a title and promotion to the Greek A2, before launching Phenom in 2020."] },
  { pos: "SF", x: 79, y: 52, ini: "ZC", name: "Zois Christou", role: "Agent", lic: "FIBA Licence No. 201800434", facts: ["Physical Education · Athens", "Ex Greece Deaf NT assistant", "FIBA agent since 2018"], bio: ["Graduated in Physical Education and Sport Science in Athens, with a postgraduate degree in Special Education.", "Assistant coach of the Greek National Deaf Basketball teams: European champions with the Women in 2016 and 4th at the Deaflympics with the Men (2013, 2017). FIBA agent since February 2018, at Phenom since 2020."] },
  { pos: "PF", x: 30, y: 24, ini: "AL", name: "Alexandra Liaga", role: "Head of Legal Services", lic: "", facts: ["LLM International Law", "Member of the BAR since 2004", "Certified Mediator"], bio: ["Law School graduate of the Aristotle University of Thessaloniki with an LLM in International Law from the same university.", "Member of the BAR since 2004 and a certified Mediator in civil and commercial cases. Fluent in Greek, English, French, Italian and German."] },
  { pos: "C", x: 70, y: 24, ini: "FT", name: "Fotis Triantafillidis", role: "Media & Communications Coordinator", lic: "", facts: ["20 years semi-pro", "Ex Team Manager SAAK Anatolia", "Title in B division"], bio: ["Born in Thessaloniki. Semi-professional player for 20 years, then Team Manager of SAAK Anatolia B.C., winning the B division title.", "Joined Phenom in 2020 to run media and communications."] }
];
const PLAY = [
  { t: "Player representation", d: "We represent players and coaches with one goal: the right team, at the right moment, on the right terms.", ph: true, path: "M250 400 L250 300" },
  { t: "Scouting & placement", d: "We study every market, follow the clubs and match each client with the team and role that fits.", ph: true, path: "M90 300 Q120 200 170 150" },
  { t: "Contract negotiation", d: "We negotiate and draft contracts between our clients and basketball clubs. The most obvious is sometimes the most difficult. We pursue every possible benefit so our clients get the best possible deal. In some cases, maybe even the impossible one!", path: "M410 300 Q380 200 330 150" },
  { t: "Legal services", d: "Our legal team of experienced lawyers in Sports and International Law covers all matters of Sports and Employment Law, including contract disputes at ASEAD, Labor Courts, BAT or CAS.", path: "M170 150 L330 150" },
  { t: "Endorsements & brand building", d: "We actively seek endorsements and marketing opportunities, working with advertising companies and media outlets to present our clients to brands looking for a face for their products.", path: "M330 150 Q300 90 250 70" },
  { t: "Social media & image building", d: "Regular weekly updates that connect athletes with their fans, protection against fake profiles and fake news, and Social Media Awareness so they use social media responsibly.", path: "M170 150 Q200 90 250 70" },
  { t: "Wealth management", d: "Upon request, we advise on investment opportunities and help tackle tax issues that may arise depending on the country of employment.", path: "M250 300 L250 120" },
  { t: "Post career planning", d: "When the playing career is over, our work doesn't stop. Coaching, sports media or a legacy plan: we help veterans navigate their next steps.", path: "M250 120 L250 58" }
];
const U = "https://www.phenomsports.eu/uploads/9/4/2/2/9422596/";
const R = {
  guards: [["ryan-allen", "Ryan Allen"], ["ermeidis-dimitris-2025-signed", "Dimitrios Ermeidis"], ["james-signed", "Christian James"], ["mclean-signed", "Zavian McLean"], ["tyler-peterson-2025-signed", "Tyler Peterson"], ["kyle-pulliam", "Kyle Pulliam"], ["rhyjon-blackwell-2", "Rhyjon Blackwell"], ["tyre-cathright-2026-2", "Tyre Gathright"], ["alex-komnia-2", "Alex Komnia", 1], ["reggie-mesidor-si", "Reggie Mesidor"], ["poulianitis-m-2", "M. Poulianitis"], ["justice-shoats-2", "Justice Shoats"], ["tyree-boykin-signed-25", "Tyree Boykin"], ["quentin-hardrict-2023-si", "Quentin Hardrict"], ["komnianidis-ioannis-2", "Ioannis Komnianidis", 1], ["naoumis-2021-sign", "Naoumis"], ["stelios-poulianitis-2025-signed", "Stelios Poulianitis"], ["evan-taylor-2025-signed", "Evan Taylor"], ["anthony-durham-ii-2025-signed", "Anthony Durham II"], ["supreme-hannah-2025-si", "Supreme Hannah"], ["aleksa-kovaceviv-si", "Aleksa Kovacevic"], ["jack-pagenkopf-signed-25", "Jack Pagenkopf"], ["gyasi-powell-2025-signed", "Gyasi Powell"], ["jamarii-thomas-signed-2025", "Jamarii Thomas"]],
  wings: [["dalan-ancrum-2022-2", "Dalan Ancrum"], ["eikens-signed", "DeSean Eikens"], ["jesse-hafemeister-2", "Jesse Hafemeister"], ["craig-lecesne-2026-signed", "Craig LeCesne"], ["giannis-sidiroilias-2024-si", "Giannis Sidiroilias"], ["barnes-auston-signed", "Auston Barnes"], ["justin-elder-davis-2025-signed", "Justin Elder-Davis"], ["justin-gray-2025-signed", "Justin Gray"], ["manthopoulos-si", "Manthopoulos", 1], ["skoulidas-2025-signed", "Skoulidas"], ["judah-brown-4", "Judah Brown"], ["georgiou-christos-2022-signed", "Christos Georgiou"], ["signed", "Jehloni James"], ["greg-mckay-2025-si", "Greg McKay"], ["nick-stampley-2", "Nick Stampley"], ["tyree-eady-si", "Tyree Eady"], ["gravas-2022-signed", "Gravas"], ["kamaras-2025-signed", "Kamaras"], ["ioannis-mermigkis-2025-signed", "Ioannis Mermigkis"], ["elijah-watson-2025-2", "Elijah Watson"]],
  bigs: [["adams-eric-2023-signed", "Eric Adams"], ["keyshawn-feazell-2023-signed", "Keyshawn Feazell"], ["iatridis-2023-2", "Iatridis"], ["kavvadas-signed-22", "Kavvadas"], ["eralpenn2", "Eral Penn"], ["nana-2", "Nana Antwi-Boasiako"], ["georgalas-2023", "Georgalas"], ["tristan-ikpe-si", "Tristan Ikpe"], ["kottas-2022-signed", "Kottas"], ["sachpatzidis-2021-sign", "Sachpatzidis"], ["signed-2", "Nehemiah Benson"], ["gkiouzelis-si", "Gkiouzelis"], ["2", "Saiquan Jamison"], ["kouze2", "Ioannis Kouzeloglou"], ["stamatogiannis-2023-signed", "Stamatogiannis"], ["bold-signed", "Nikiforos Boldoglou"], ["signed-3", "Alex Holt"], ["kamperidis-signed-2023", "Kamperidis"], ["malelis-fotis-2022-signed", "Fotis Malelis"], ["thanos-vlachos-2", "Thanos Vlachos", 1]],
  coaches: [["chasanidis-2024-signed", "Chasanidis"], ["livadiotis-2021-si", "Livadiotis"], ["mexas-signed", "Mexas"], ["nerantzakis-signed", "Nerantzakis"], ["kalyvas-av", "Kalyvas"], ["ziagkos-2024-signed", "Ziagkos"], ["vincent-van-sliedregt", "Vincent van Sliedregt"]]
};
const GROUPS = [["guards", "Guards"], ["wings", "Wings & Forwards"], ["bigs", "Bigs"], ["young", "Young prospects"], ["coaches", "Coaches"]];

const KEY = "ph-db", V = 1;
const day = n => { const d = new Date(); d.setDate(d.getDate() + n); return new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10); };
const blank = () => ({ pos: "", born: "", ht: "", nat: "", phone: "", email: "", ig: "", video: "", bio: "", status: "", team: "", league: "", ask: "", avail: false, feat: false, agr: "",
  stats: { season: "", gp: "", ppg: "", rpg: "", apg: "" }, contract: { start: "", end: "", salary: "", fee: "", option: "" }, docs: [], notes: [] });
const mk = o => { const b = blank(); return { ...b, ...o, stats: { ...b.stats, ...o.stats }, contract: { ...b.contract, ...o.contract } }; };

function seed() {
  const players = Object.entries(R).flatMap(([g, list]) => list.map(([f, n, y]) => mk({ id: f, f, n, g, y: !!y, vis: true })));
  // Fictional people, so the contracts, payments and offers pages have something to show.
  const S = [
    { id: "s1", n: "Νίκος Δείγμας", g: "guards", pos: "PG", born: "2001-03-14", ht: 188, nat: "Greece", status: "signed", team: "Ομάδα Α", league: "Ελλάδα, 1η κατηγορία", agr: day(210), bio: "Sample player. Two-way point guard with a quick first step.", stats: { season: "2026-27", gp: 9, ppg: 11.4, rpg: 3.1, apg: 5.6 }, contract: { start: day(-120), end: day(38), salary: 60000, fee: 10, option: "Option ομάδας για +1 χρόνο" }, docs: [{ t: "Διαβατήριο", exp: day(900) }, { t: "Ιατρικές εξετάσεις", exp: day(21) }], notes: [{ d: day(-6), t: "Θέλει να μείνει Ελλάδα. Να μιλήσουμε με την ομάδα πριν ανοίξει το option." }] },
    { id: "s2", n: "Marcus Sample", g: "bigs", pos: "C", born: "1998-11-02", ht: 208, nat: "USA", status: "signed", team: "Club B", league: "Γερμανία, 2η κατηγορία", agr: day(64), bio: "Sample player. Rim protector who runs the floor.", stats: { season: "2026-27", gp: 11, ppg: 13.8, rpg: 8.9, apg: 1.2 }, contract: { start: day(-110), end: day(190), salary: 85000, fee: 10, option: "" }, docs: [{ t: "Διαβατήριο", exp: day(45) }, { t: "Άδεια παραμονής / Visa", exp: day(52) }] },
    { id: "s3", n: "Jordan Example", g: "wings", pos: "SF", born: "1999-07-21", ht: 201, nat: "USA", status: "free", ask: 70000, agr: day(330), bio: "Sample player. Catch-and-shoot wing who guards three positions.", stats: { season: "2025-26", gp: 28, ppg: 15.2, rpg: 5.7, apg: 2.1 }, docs: [{ t: "Διαβατήριο", exp: day(1400) }], notes: [{ d: day(-2), t: "Διαθέσιμος αμέσως. Προτιμά Ισπανία ή Ιταλία." }] },
    { id: "s4", n: "Γιώργος Παράδειγμας", g: "bigs", pos: "PF", born: "2005-01-30", ht: 205, nat: "Greece", y: true, status: "talks", team: "Ομάδα Γ", league: "Ελλάδα, 2η κατηγορία", ask: 25000, agr: day(500), bio: "Sample player. Young stretch four.", stats: { season: "2026-27", gp: 8, ppg: 9.3, rpg: 6.4, apg: 1.0 }, contract: { start: day(-460), end: day(12), salary: 18000, fee: 8, option: "" }, docs: [{ t: "Ιατρικές εξετάσεις", exp: day(-4) }] },
    { id: "s5", n: "Άλεξ Δοκιμάς", g: "guards", pos: "SG", born: "1996-05-09", ht: 193, nat: "Cyprus", status: "injured", team: "Ομάδα Δ", league: "Κύπρος, 1η κατηγορία", agr: day(150), bio: "Sample player. Scoring guard.", stats: { season: "2026-27", gp: 4, ppg: 12.0, rpg: 2.5, apg: 3.3 }, contract: { start: day(-100), end: day(200), salary: 42000, fee: 10, option: "" }, notes: [{ d: day(-9), t: "Διάστρεμμα. Επανεξέταση σε δύο εβδομάδες." }] }
  ].map(p => mk({ ...p, f: "", vis: false, sample: true }));
  return {
    v: V, players: [...S, ...players],
    offers: [
      { id: "o1", pid: "s3", club: "Club E", league: "Ισπανία, 2η κατηγορία", amt: 65000, stage: 2, next: day(1), note: "Περιμένουν απάντηση για σπίτι και αυτοκίνητο." },
      { id: "o2", pid: "s3", club: "Club F", league: "Ιταλία, 2η κατηγορία", amt: 72000, stage: 1, next: day(3), note: "Ζήτησαν βίντεο από τα τελευταία 5 παιχνίδια." },
      { id: "o3", pid: "s4", club: "Ομάδα Α", league: "Ελλάδα, 1η κατηγορία", amt: 28000, stage: 2, next: day(0), note: "Θέλουν διετές." },
      { id: "o4", pid: "s1", club: "Club H", league: "Πολωνία, 1η κατηγορία", amt: "", stage: 0, next: day(6), note: "" }
    ],
    needs: [
      { id: "n1", club: "Club E", league: "Ισπανία, 2η κατηγορία", g: "wings", ht: 198, budget: 80000, by: day(7), note: "Σουτέρ που παίζει άμυνα, άμεσα." },
      { id: "n2", club: "Ομάδα Κ", league: "Ελλάδα, 2η κατηγορία", g: "bigs", ht: 203, budget: 30000, by: day(14), note: "" }
    ],
    pays: [
      { id: "p1", pid: "s1", label: "1η δόση", due: day(-40), amt: 3000, paid: day(-37) }, { id: "p2", pid: "s1", label: "2η δόση", due: day(-5), amt: 3000, paid: "" },
      { id: "p3", pid: "s2", label: "1η δόση", due: day(-30), amt: 4250, paid: day(-30) }, { id: "p4", pid: "s2", label: "2η δόση", due: day(18), amt: 4250, paid: "" },
      { id: "p5", pid: "s5", label: "Εφάπαξ", due: day(40), amt: 4200, paid: "" }
    ],
    msgs: [{ id: "m1", d: day(-1), who: "Club", name: "Club E (δείγμα)", email: "sports@example.com", text: "We are looking for a wing who can shoot, available now. Could you send us two or three names?", read: false, done: false }],
    tasks: [{ id: "t1", t: "Τηλέφωνο στην Ομάδα Α για τον Παράδειγμα", due: day(0), done: false }, { id: "t2", t: "Μοντάζ highlights για τον Jordan Example", due: day(2), done: false }],
    news: [],
    site: {
      kicker: "FIBA licensed basketball agency · Thessaloniki · since 2020", h1: "Game", h2: "changers.",
      lead: "We represent players and coaches across Greece and Europe. From the first contract to the day after the last game. Take a shot first →",
      office: "Palaiologon 4, 57001 Thermi, Thessaloniki, Greece", phone: "", email: "", intro: true,
      ig: "https://www.instagram.com/phenom_sports_services/", fb: "https://www.facebook.com/Phenom-Sports-Services-100538754901573/", tw: "https://twitter.com/Phenom_Agency", yt: "https://www.youtube.com/channel/UChjUc5V5wjHsEHDuiixTYMQ",
      people: FIVE, services: PLAY
    }
  };
}
// Game briefs and Brevo emails. Sample players only: fictional games, teams and recipients.
// s = [minutes, 2P made, 2P att, 3P made, 3P att, FT made, FT att, rebounds, assists, steals, blocks, turnovers]
function auto() {
  const g = (id, pid, n, opp, home, us, them, s, sent, o = {}) => ({ id, pid, d: day(n), time: "20:00", opp, home, us, them, s, sent: sent ? day(n) + " " + sent : "", done: true, ...o });
  return {
    games: [
      g("g1", "s1", -2, "Ομάδα Ζ", true, 84, 77, [32, 5, 9, 3, 6, 2, 2, 4, 9, 2, 0, 2], "21:58"),
      g("g2", "s2", -2, "Club K", false, 71, 79, [27, 6, 10, 0, 0, 3, 5, 11, 1, 0, 3, 1], "22:06"),
      g("g3", "s4", -3, "Ομάδα Θ", true, 68, 61, [24, 4, 7, 1, 4, 2, 4, 8, 1, 1, 1, 2], ""),
      g("g4", "s1", -9, "Ομάδα Η", false, 73, 80, [30, 4, 10, 1, 5, 4, 4, 3, 6, 1, 0, 4], "22:01"),
      g("g5", "s2", -9, "Club L", true, 88, 70, [25, 7, 9, 0, 1, 2, 2, 9, 2, 1, 2, 2], "21:49"),
      g("g6", "s1", -23, "Ομάδα Ι", true, 91, 85, [34, 4, 8, 4, 7, 4, 5, 5, 10, 2, 0, 3], "22:10"),
      g("g7", "s2", -23, "Club M", false, 76, 74, [29, 5, 8, 0, 0, 4, 6, 12, 1, 0, 2, 3], "22:03"),
      g("g8", "s4", -24, "Ομάδα Λ", false, 59, 66, [21, 3, 8, 1, 3, 0, 0, 6, 0, 0, 1, 1], "23:15"),
      g("g9", "s1", -30, "Ομάδα Μ", false, 78, 74, [31, 6, 11, 1, 4, 3, 4, 4, 7, 3, 0, 2], "21:55"),
      g("g10", "s2", -30, "Club N", true, 82, 69, [24, 6, 7, 0, 0, 1, 2, 8, 0, 1, 4, 1], "21:52"),
      g("g11", "s1", 0, "Ομάδα Ν", true, 86, 81, [33, 6, 10, 4, 8, 2, 2, 5, 11, 1, 0, 2], "", { done: false }),
      g("g12", "s4", 0, "Ομάδα Ξ", false, 64, 70, [26, 5, 9, 1, 3, 2, 2, 10, 2, 0, 1, 2], "", { done: false, time: "17:00" }),
      g("g13", "s2", 1, "Club O", false, 77, 72, [28, 8, 12, 0, 0, 2, 4, 10, 2, 1, 2, 2], "", { done: false, time: "19:30" })
    ],
    track: {
      s1: { on: true, src: "api", to: "designer@example.com", rcpt: "player1@example.com, coach.a@example.com", lang: "el" },
      s2: { on: true, src: "api", to: "designer@example.com", rcpt: "player2@example.com, club.b@example.com", lang: "en" },
      s4: { on: true, src: "sheet", to: "designer@example.com", rcpt: "player4@example.com", lang: "el" }
    },
    months: {}, mailset: { hour: "10:00", check: true },
    letters: [{ id: "l1", subj: "Phenom weekly: best performances", list: "clubs", text: "Here is how our players did this week.", perf: true, sent: "" }]
  };
}
const full = d => d.games ? d : Object.assign(d, auto());
let mem = null;
const load = () => { try { const d = JSON.parse(localStorage.getItem(KEY)); if (d && d.v === V) return full(d); } catch (e) {} return mem || (mem = full(seed())); };
const save = db => { mem = db; try { localStorage.setItem(KEY, JSON.stringify(db)); return true; } catch (e) { return false; } };
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const url = s => /^https?:\/\//i.test(s || "") ? s : "";
const initials = n => String(n).split(/\s+/).map(w => w[0] || "").slice(0, 2).join("").toUpperCase();
const img = p => p.img || (p.f ? U + p.f + "_orig.png" : "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 108"><rect width="100" height="108" fill="#0d6e72"/><text x="50" y="66" text-anchor="middle" font-family="Arial" font-weight="900" font-style="italic" font-size="36" fill="#5fe3e0">' + esc(initials(p.n)) + "</text></svg>"));
window.PH = { KEY, GROUPS, load, save, seed, mk, esc, url, img, day, reset() { mem = null; localStorage.removeItem(KEY); } };
})();
