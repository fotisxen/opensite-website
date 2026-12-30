import { LANDING_PATHS } from "./routes";

// Copy of the Greek site (/el/). Written for Greek readers, not translated
// line by line: shorter, concrete, and only things that are true. Anything
// that needs a number (price, delivery time) is left out until the config has it.

export const GREEK_NAV = [
  { href: "/el/ypiresies/", label: "Υπηρεσίες" },
  { href: "/el/ergasies/", label: "Δουλειές" },
  { href: "/el/arthra/", label: "Άρθρα" },
  { href: "/el/schetika/", label: "Σχετικά" },
  { href: "/el/epikoinonia/", label: "Επικοινωνία" },
] as const;

// The ad landing pages, listed in the Greek footer so none of them is an
// orphan (a page with no internal link is rarely indexed by Google).
export const GREEK_LANDING_NAV = [
  { href: `${LANDING_PATHS[0]}/`, label: "Κατασκευή ιστοσελίδων Θεσσαλονίκη" },
  { href: `${LANDING_PATHS[1]}/`, label: "Κατασκευή eshop Θεσσαλονίκη" },
  { href: `${LANDING_PATHS[3]}/`, label: "Κατασκευή ιστοσελίδων" },
  { href: `${LANDING_PATHS[4]}/`, label: "Δημιουργία eshop" },
  { href: `${LANDING_PATHS[2]}/`, label: "Ανακατασκευή ιστοσελίδας" },
  { href: `${LANDING_PATHS[7]}/`, label: "Κατασκευή ιστοσελίδων Πάτρα" },
  { href: `${LANDING_PATHS[8]}/`, label: "Κατασκευή ιστοσελίδων Λάρισα" },
  { href: `${LANDING_PATHS[9]}/`, label: "Κατασκευή ιστοσελίδων Αθήνα" },
  { href: `${LANDING_PATHS[10]}/`, label: "Κατασκευή ιστοσελίδων Ηράκλειο" },
] as const;

export interface GreekService {
  id: string;
  title: string;
  summary: string;
  points: string[];
  // Dedicated landing page (the ones the ads point to), if there is one.
  landing?: string;
  // Nationwide version of that landing page. Linked from here so it is not an
  // orphan: with no internal link, Google treats a page as unimportant and
  // leaves it out of the index (18/12/2026: both were uncrawled).
  landingGreece?: string;
  icon: string; // name in lib/icons.ts
  // A real project that shows this service, if there is one.
  image?: { src: string; width: number; height: number; alt: string };
}

export const greekServices: GreekService[] = [
  {
    id: "storytelling",
    icon: "auto_awesome",
    image: { src: "/work/platterie-box.webp", width: 800, height: 500, alt: "Το site του The Platterie Box" },
    title: "Storytelling sites",
    summary:
      "Για επιχειρήσεις που έχουν κάτι να πουν. Το site αφηγείται την ιστορία σας, αντί να είναι απλώς ένας κατάλογος.",
    points: [
      "Η ιστορία σας σε κεφάλαια που ξετυλίγονται καθώς ο επισκέπτης κάνει scroll",
      "Ιδανικό για μικρές και μεσαίες επιχειρήσεις με χαρακτήρα: μαγαζιά, παραγωγούς, εστίαση, οινοποιεία",
      "Οι άνθρωποι, τα προϊόντα και ο χώρος σας, όπως στο The Platterie Box",
    ],
  },
  {
    id: "istoselides",
    icon: "code",
    image: { src: "/work/akinita-fotiadis.webp", width: 800, height: 500, alt: "Το site των Ακινήτων Φωτιάδη" },
    title: "Ιστοσελίδες",
    summary: "Site για επιχειρήσεις που θέλουν να τις βρίσκουν και να τις καλούν.",
    points: [
      "Σχεδιασμός για κινητό πρώτα, γιατί από εκεί έρχονται οι περισσότεροι",
      "Σαφής δρόμος από την πρώτη σελίδα μέχρι το τηλέφωνο ή τη φόρμα",
      "Αλλάζετε κείμενα και φωτογραφίες μόνοι σας",
      "Επιλέγουμε το εργαλείο που ταιριάζει στο έργο σας",
    ],
    landing: LANDING_PATHS[0],
    landingGreece: LANDING_PATHS[3],
  },
  {
    id: "eshop",
    icon: "shopping_cart",
    image: { src: "/work/gkonias.webp", width: 800, height: 500, alt: "Το e-shop της Γκώνιας Τροφοδοσίες" },
    title: "E-shop",
    summary: "Ηλεκτρονικό κατάστημα με απλή διαδρομή από το προϊόν στο checkout.",
    points: [
      "Σελίδες προϊόντων και κατηγοριών σχεδιασμένες πρώτα για το κινητό",
      "Απλή διαδρομή από το προϊόν μέχρι την παραγγελία",
      "Περνάτε προϊόντα και βλέπετε παραγγελίες μόνοι σας",
    ],
    landing: LANDING_PATHS[1],
    landingGreece: LANDING_PATHS[4],
  },
  {
    id: "anakataskevi",
    icon: "build",
    image: { src: "/work/adonis-sail-yachts.webp", width: 800, height: 500, alt: "Το νέο site των Adonis Sail Yachts" },
    title: "Ανακατασκευή site",
    summary: "Το υπάρχον site είναι αργό ή παλιό; Το ξαναφτιάχνουμε και κρατάτε το domain και το περιεχόμενό σας.",
    points: [
      "Κρατάτε το domain και το περιεχόμενό σας",
      "Αλλάζει η ταχύτητα, ο σχεδιασμός και η εικόνα στο κινητό",
      "Από ένα αργό WordPress σε γρήγορο, σύγχρονο site, όπως στο OneMenoo και στους Adonis Sail Yachts",
    ],
    landing: LANDING_PATHS[2],
  },
  {
    id: "crm",
    icon: "hub",
    image: { src: "/work/crm-panel.webp", width: 800, height: 500, alt: "Σχεδιαστική απεικόνιση του πίνακα ακινήτων στο CRM, με τις πραγματικές του στήλες" },
    title: "CRM και διαχειριστικά",
    summary: "Ιδιωτικό πάνελ για να διαχειρίζεστε μόνοι σας αγγελίες, πελάτες και επαφές.",
    points: [
      "Είσοδος μόνο για το προσωπικό, με δικαιώματα ανά χρήστη",
      "Πελάτες, επαφές και φωτογραφίες σε ένα σημείο",
      "Σύνδεση του site και του e-shop με τη λίστα των πελατών σας",
    ],
  },
  {
    id: "intranet",
    icon: "lan",
    image: { src: "/case-studies/starbulk-intranet.svg", width: 800, height: 500, alt: "Απεικόνιση του intranet (όχι πραγματικό screenshot)" },
    title: "Intranet και SharePoint",
    summary: "Εσωτερικό portal για εταιρείες που δουλεύουν ήδη με Microsoft 365.",
    points: [
      "SharePoint με custom web parts (SPFx)",
      "Η σύνδεση και τα δικαιώματα έρχονται από το Microsoft 365 της εταιρείας",
      "Το περιεχόμενο το ενημερώνει η ίδια η ομάδα, χωρίς developer",
    ],
  },
  {
    id: "efarmoges",
    icon: "devices",
    image: { src: "/case-studies/hoopstruct.png", width: 1200, height: 630, alt: "HoopStruct, το δικό μας προϊόν" },
    title: "Εφαρμογές desktop και mobile",
    summary: "Εφαρμογές για Windows, Mac, iOS και Android, με κοινό backend.",
    points: [
      "Μία βάση κώδικα για περισσότερες πλατφόρμες όπου γίνεται",
      "Ένα cloud backend που τις εξυπηρετεί όλες",
      "Το δικό μας προϊόν, το HoopStruct, έχει website, δύο desktop και δύο mobile εφαρμογές",
    ],
  },
  {
    id: "seo",
    icon: "search",
    image: { src: "/work/df-real-estate.webp", width: 800, height: 500, alt: "Το site του DF Real Estate" },
    title: "SEO",
    summary: "Τεχνική βελτιστοποίηση, ώστε το Google να καταλαβαίνει και να δείχνει σωστά το site.",
    points: [
      "Ταχύτητα και σωστή δομή σελίδων",
      "Κάθε νέα σελίδα γίνεται αυτόματα γνωστή στο Google",
      "Δική σελίδα για κάθε αγγελία ή προϊόν, όπως στο DF Real Estate",
    ],
  },
  {
    id: "diafimisi",
    icon: "trending_up",
    image: {
      src: "/work/diafimiseis-google-ads.webp",
      width: 1600,
      height: 1000,
      alt: "Διαφήμιση στην κορυφή της αναζήτησης Google και γράφημα μετρήσιμων επικοινωνιών",
    },
    title: "Google Ads και Meta",
    summary:
      "Διαφημίσεις που φέρνουν τηλέφωνα και μηνύματα, με καθαρή μέτρηση του τι απέδωσε και τι όχι.",
    points: [
      "Καμπάνιες σε Google Ads και σε Meta, δηλαδή Facebook και Instagram",
      "Σωστή μέτρηση μετατροπών: ξέρετε πόσο σας κοστίζει κάθε επικοινωνία, όχι μόνο πόσα κλικ πληρώσατε",
      "Καταχώριση και ρύθμιση στο Google Business Profile, για να βγαίνετε στον χάρτη της περιοχής σας",
      "Μηνιαία διαχείριση και αναφορά σε απλά ελληνικά, με πρόταση για το πού αξίζει το budget",
    ],
  },
];

export const greekSteps = [
  { title: "Μας λέτε τι χρειάζεστε", text: "Με μια φόρμα ή ένα τηλεφώνημα. Απαντάμε μέσα σε 24 ώρες." },
  { title: "Βλέπετε δωρεάν ένα δείγμα", text: "Χωρίς καμία δέσμευση, πριν αποφασίσετε οτιδήποτε." },
  { title: "Παίρνετε γραπτή προσφορά", text: "Αν σας αρέσει, με τιμή και ημερομηνία παράδοσης. Εγκρίνετε το site πριν βγει στον αέρα." },
] as const;

export const greekWhy = [
  {
    title: "Μιλάτε με αυτόν που το φτιάχνει",
    text: "Το OpenSite είναι στούντιο στη Θεσσαλονίκη. Δεν υπάρχει ενδιάμεσος και δεν χάνεται τίποτα στη μεταφορά.",
  },
  {
    title: "Ξέρετε τι θα πληρώσετε και πότε θα έχετε το site",
    text: "Η προσφορά έχει τιμή και ημερομηνία παράδοσης. Δεν υπάρχουν κρυφά κόστη.",
  },
  {
    title: "Φτιάχνουμε και δικά μας προϊόντα",
    text: "Το HoopStruct, με website και τέσσερις εφαρμογές, είναι δικό μας. Ξέρουμε τι σημαίνει να στηρίζει κανείς ένα προϊόν μετά την παράδοση.",
  },
] as const;

export interface GreekCase {
  slug: string; // same slug as the English case study
  name: string;
  field: string;
  platform: string;
  intro: string;
  problem: string[];
  built: { title: string; text: string }[];
  link?: string;
  image?: { src: string; width: number; height: number; alt?: string };
}

export const greekCases: GreekCase[] = [
  {
    slug: "gkonias",
    name: "Γκώνιας Τροφοδοσίες",
    field: "E-shop · Τροφοδοσίες εστίασης",
    platform: "PrestaShop 8",
    intro:
      "Εταιρεία τροφοδοσίας στη ΒΙ.ΠΕ. Λαμίας, από το 1993, για εστιατόρια, καφέ και ξενοδοχεία. Φτιάξαμε e-shop για επαγγελματίες, συνδεδεμένο με το ERP SoftOne της εταιρείας.",
    problem: [
      "Το παλιό e-shop το είχε στήσει ο ίδιος ο ιδιοκτήτης και ήθελε κάτι επαγγελματικό",
      "Προϊόντα, ποσότητες και προτάσεις να έρχονται από το SoftOne, όχι με το χέρι",
      "Να μη χαθούν οι σελίδες που ήδη βρίσκουν οι πελάτες στο Google",
    ],
    built: [
      { title: "Τιμές χωρίς και με ΦΠΑ", text: "Κάθε προϊόν δείχνει και τις δύο τιμές, ανά κιλό, τεμάχιο ή συσκευασία." },
      { title: "Σύνδεση με SoftOne", text: "Ελάχιστες ποσότητες, μονάδες και «Οι προτάσεις μας» ορίζονται στο ERP και φαίνονται στο shop." },
      { title: "Γρήγορη παραγγελία", text: "Αναζήτηση, πλακίδια κατηγοριών, μάρκες και επιλογή ποσότητας με −/+." },
      { title: "Ίδιες διευθύνσεις", text: "Ο νέος σχεδιασμός κράτησε τα URL προϊόντων και κατηγοριών, για να μη χαθεί η θέση στο Google." },
    ],
    link: "https://gkonias.gr/",
    image: { src: "/work/gkonias.webp", width: 800, height: 500, alt: "Το e-shop της Γκώνιας Τροφοδοσίες" },
  },
  {
    slug: "archontiko",
    name: "Αρχοντικό Meat Restaurant",
    field: "Site εστιατορίου · Κρεατοφαγία",
    platform: "HTML / JS",
    intro:
      "Εστιατόριο κρεατοφαγίας με δύο μαγαζιά: Θέρμη τον χειμώνα, Αγία Παρασκευή Χαλκιδικής το καλοκαίρι. Στο site ο επισκέπτης ανοίγει τη βιτρίνα, διαλέγει κοπή και κλείνει τραπέζι στο σωστό μαγαζί.",
    problem: [
      "Δεν είχε site, οπότε ωράρια, κατάλογος και ποιο μαγαζί είναι ανοιχτό υπήρχαν μόνο στο Instagram",
      "Να φαίνονται οι premium κοπές, Wagyu και Kobe, όπως στη βιτρίνα",
      "Κάθε κράτηση να πηγαίνει στο σωστό μαγαζί",
    ],
    built: [
      { title: "Η βιτρίνα", text: "12 premium κοπές, από Ουρουγουάη μέχρι Miyazaki, με φωτογραφία, κατηγορία και βάρος." },
      { title: "Προπαραγγελία για το τραπέζι", text: "Ο πελάτης διαλέγει κοπές και ποσότητες σε ζυγαριά και τις στέλνει μαζί με την κράτηση." },
      { title: "Δύο μαγαζιά, ένα site", text: "Σεζόν, ωράρια και φωτογραφίες αλλάζουν ανάμεσα σε Θέρμη και Χαλκιδική." },
      { title: "Κατάλογος σε δύο γλώσσες", text: "Όλα τα πιάτα με περιγραφή και τιμή, στα ελληνικά και στα αγγλικά." },
    ],
    link: "https://archontikomeat.com/",
    image: { src: "/work/archontiko.webp", width: 800, height: 500, alt: "Το site του Αρχοντικό Meat Restaurant" },
  },
  {
    slug: "chalkidis-katharismoi",
    name: "Χαλκίδης Καθαρισμοί",
    field: "Site για τοπική επιχείρηση · Συνεργείο καθαρισμού",
    platform: "HTML / JS",
    intro:
      "Οικογενειακό συνεργείο καθαρισμού με πάνω από 30 χρόνια στη Θεσσαλονίκη. Στο site ο επισκέπτης καθαρίζει ο ίδιος ένα βρώμικο τζάμι, βλέπει τη διαφορά και ζητάει προσφορά με ένα βήμα.",
    problem: [
      "Δεν είχε site, οπότε νέοι πελάτες τον έβρισκαν μόνο από στόμα σε στόμα",
      "Να φαίνεται η ποιότητα της δουλειάς χωρίς φωτογραφίες από στοκ",
      "Να είναι το αίτημα προσφοράς τόσο εύκολο όσο ένα τηλεφώνημα",
    ],
    built: [
      { title: "Καθαρίστε το τζάμι", text: "Ένα βρώμικο τζάμι που ο επισκέπτης καθαρίζει με το μάκτρο, με το ποντίκι ή το δάχτυλο." },
      { title: "Πριν και μετά", text: "Σύρετε τη μπάρα και το δωμάτιο γίνεται από βρώμικο πεντακάθαρο." },
      { title: "Τι χρειάζεστε;", text: "Διαλέγετε χώρο, βλέπετε τι ακριβώς καθαρίζεται και ζητάτε προσφορά." },
      { title: "Τοπικό SEO", text: "Λογότυπο, δικό του domain, στοιχεία επιχείρησης και περιοχές για το Google." },
    ],
    link: "https://chalkidis-katharismoi.gr/",
    image: { src: "/work/chalkidis-katharismoi.webp", width: 800, height: 500 },
  },
  {
    slug: "platterie-box",
    name: "The Platterie Box",
    field: "Storytelling site · Deli και κρασί",
    platform: "Next.js",
    intro:
      "Δεν είναι κατάλογος προϊόντων: το site αφηγείται την ιστορία κάθε πιατέλας, από τους μικρούς παραγωγούς μέχρι το τραπέζι.",
    problem: [
      "Να ξεχωρίζει από τα μαγαζιά που απλώς παραθέτουν προϊόντα",
      "Να γνωρίσει ο επισκέπτης τους μικρούς παραγωγούς πίσω από κάθε τυρί και κρασί",
      "Να φαίνεται ο χώρος για πάρτι και workshops",
    ],
    built: [
      { title: "Η ιστορία σε κεφάλαια", text: "Το βουνό, το κελάρι, τα αλλαντικά και ο αμπελώνας, καθώς ο επισκέπτης κάνει scroll." },
      { title: "Οι παραγωγοί με το όνομά τους", text: "Κάθε τυρί και αλλαντικό με τον παραγωγό και τον τόπο του." },
      { title: "Τυρί και κρασί", text: "Διαλέγετε τυρί και το site προτείνει το κρασί που ταιριάζει." },
      { title: "Μενού και χώρος", text: "Ολόκληρο το μενού με τιμές και ο χώρος για πάρτι και workshops." },
    ],
    link: "https://theplatteriebox.gr/",
    image: { src: "/work/platterie-box.webp", width: 800, height: 500 },
  },
  {
    slug: "akinita-fotiadis",
    name: "Ακίνητα Φωτιάδης",
    field: "Μεσιτικό γραφείο",
    platform: "Webflow",
    intro: "Το παλιό site ήταν αργό και δεν έδειχνε την ποιότητα του γραφείου. Το νέο είναι γρήγορο και οδηγεί τον επισκέπτη στην επικοινωνία.",
    problem: [
      "Το WordPress site ήταν αργό και είχε συχνά προβλήματα",
      "Ο σχεδιασμός δεν έδειχνε την ποιότητα του γραφείου",
      "Δεν υπήρχε καθαρός δρόμος από τον επισκέπτη μέχρι την επικοινωνία",
    ],
    built: [
      { title: "Σχεδιασμός με βάση την ταυτότητα", text: "Κάθε σελίδα δείχνει το γραφείο όπως είναι." },
      { title: "Καθαρή ροή", text: "Από την αναζήτηση ακινήτου μέχρι την επικοινωνία με το γραφείο." },
      { title: "Κινητό, tablet, desktop", text: "Φτιαγμένο να δουλεύει σωστά σε όλες τις οθόνες." },
      { title: "Καταχώριση ακινήτων", text: "Σελίδες ακινήτων και φόρμες επικοινωνίας." },
    ],
    image: { src: "/work/akinita-fotiadis.webp", width: 800, height: 500 },
  },
  {
    slug: "df-real-estate",
    name: "DF Real Estate",
    field: "Μεσιτικό γραφείο",
    platform: "Next.js και Supabase",
    intro: "Κάθε ακίνητο έχει δική του σελίδα, σε δύο γλώσσες, και οι αγγελίες περνούν αυτόματα στο Spitogatos.",
    problem: [
      "Δεν υπήρχε site, χρειαζόταν ολόκληρη κατασκευή",
      "Κάθε αγγελία έπρεπε να έχει δική της σελίδα με σωστά δεδομένα για το Google",
      "Οι αγγελίες έπρεπε να περνάνε αυτόματα στο Spitogatos",
    ],
    built: [
      { title: "SEO από την αρχή", text: "Δική σελίδα, metadata και structured data για κάθε αγγελία." },
      { title: "Feed προς Spitogatos", text: "Ένα XML feed κρατά το πορτάλ συγχρονισμένο με το site." },
      { title: "Supabase backend", text: "Βάση δεδομένων, αποθήκευση φωτογραφιών και σύνδεση χρηστών." },
      { title: "Δίγλωσσο", text: "Περιεχόμενο και διεπαφή για ελληνόφωνους πελάτες." },
    ],
    link: "https://df-real-estate.com",
    image: { src: "/work/df-real-estate.webp", width: 800, height: 500 },
  },
  {
    slug: "adonis-sail-yachts",
    name: "Adonis Sail Yachts",
    field: "Ναύλωση ιστιοπλοϊκών",
    platform: "Webflow",
    intro: "Εταιρεία με δραστηριότητα από το 2000. Ο επισκέπτης βλέπει τα σκάφη και φτάνει εύκολα στην κράτηση.",
    problem: [
      "Το WordPress site ήταν αργό",
      "Δεν φαινόταν πού να πατήσει ο επισκέπτης για να ζητήσει ναύλωση",
      "Ο σχεδιασμός δεν έδειχνε την εμπειρία του ταξιδιού",
    ],
    built: [
      { title: "Οπτικός σχεδιασμός", text: "Εικόνες και διάταξη που δείχνουν την εμπειρία." },
      { title: "Ροή προς το αίτημα", text: "Σαφή κουμπιά από κάθε ενότητα προς το αίτημα ναύλωσης." },
      { title: "Πρώτα για κινητό", text: "Πολλοί ψάχνουν ναύλωση από το κινητό." },
      { title: "Hosting στο Webflow", text: "Σταθερή απόδοση χωρίς τον φόρτο του WordPress." },
    ],
    link: "https://www.adonis-sailyachts.com/",
    image: { src: "/work/adonis-sail-yachts.webp", width: 800, height: 500 },
  },
  {
    slug: "one-menoo",
    name: "OneMenoo",
    field: "Πλατφόρμα QR menu",
    platform: "Next.js",
    intro: "Για εστιατόρια. Το αργό site ξαναχτίστηκε, φορτώνει σε κάτω από 2 δευτερόλεπτα και έχει ξεπεράσει τα 45.000 σκαναρίσματα.",
    problem: [
      "Το WordPress site ήταν αργό για ένα σύγχρονο προϊόν",
      "Το SEO ήταν αδύναμο",
      "Δεν υπήρχε βάση για νέες λειτουργίες",
    ],
    built: [
      { title: "Ταχύτητα", text: "Φτιαγμένο από την αρχή με προτεραιότητα στη φόρτωση." },
      { title: "Βάση για SEO", text: "Server-side rendering, structured data και σωστά metadata." },
      { title: "Επεκτάσιμη αρχιτεκτονική", text: "Νέες λειτουργίες μπαίνουν χωρίς να ξαναχτίζεται το site." },
      { title: "Χωρίς page builder", text: "Κάθε στοιχείο φτιάχτηκε για τον σκοπό του." },
    ],
    link: "https://onemenoo.com/en",
    image: { src: "/work/one-menoo.webp", width: 800, height: 500 },
  },
  {
    slug: "df-real-estate-crm",
    name: "DF Real Estate CRM",
    field: "Διαχειριστικό για μεσιτικό",
    platform: "Next.js και Supabase",
    intro: "Ιδιωτικό πάνελ για να διαχειρίζεται το γραφείο μόνο του αγγελίες και πελάτες.",
    problem: [
      "Δεν υπήρχε τρόπος να προστεθεί ή να αλλάξει μια αγγελία χωρίς developer",
      "Οι πελάτες και οι επαφές δεν είχαν ασφαλές μέρος",
      "Έπρεπε η πρόσβαση να είναι μόνο για το προσωπικό",
    ],
    built: [
      { title: "Διαχείριση αγγελιών", text: "Δημιουργία, αλλαγή και διαγραφή αγγελιών και φωτογραφιών." },
      { title: "Ιδιωτικό αρχείο πελατών", text: "Το βλέπουν μόνο συνδεδεμένοι χρήστες, με Row Level Security." },
      { title: "Κλειστή πρόσβαση", text: "Είσοδος με πρόσκληση, χωρίς δημόσια εγγραφή." },
      { title: "Φτιαγμένο από το μηδέν", text: "Όχι έτοιμο CRM, αλλά σύστημα στα μέτρα του γραφείου." },
    ],
    image: { src: "/work/df-real-estate-crm.webp", width: 800, height: 500 },
  },
  {
    slug: "starbulk-intranet",
    name: "Star Bulk Intranet",
    field: "Intranet ναυτιλιακής εταιρείας",
    platform: "SharePoint και SPFx",
    intro: "Εσωτερικό portal για μια ναυτιλιακή εταιρεία, με νέα, εργαλεία και πληροφορίες σε ένα μέρος.",
    problem: [
      "Εργαλεία και πληροφορίες ήταν σκόρπια σε πολλά σημεία",
      "Τα εσωτερικά νέα και τα έγγραφα δύσκολα βρίσκονταν",
      "Χρειαζόταν ασφαλής πρόσβαση μέσα στο υπάρχον Microsoft περιβάλλον",
    ],
    built: [
      { title: "Custom web parts (SPFx)", text: "Στοιχεία φτιαγμένα για την εταιρεία αντί για τα γενικά του SharePoint." },
      { title: "Εταιρική εμφάνιση", text: "Σύγχρονος και ενιαίος σχεδιασμός." },
      { title: "Ασφάλεια", text: "Η πρόσβαση έρχεται από τη σύνδεση και τα δικαιώματα του Microsoft 365." },
      { title: "Εύκολη συντήρηση", text: "Όποιος διαχειρίζεται το περιεχόμενο ενημερώνει τις σελίδες μόνος του." },
    ],
    // Illustration, not a screenshot: the real intranet is private.
    image: { src: "/case-studies/starbulk-intranet.svg", width: 800, height: 500, alt: "Απεικόνιση του intranet (όχι πραγματικό screenshot)" },
  },
  {
    slug: "hoopstruct",
    name: "HoopStruct",
    field: "Δικό μας προϊόν",
    platform: "Next.js, Electron, React Native",
    intro: "Στατιστικά μπάσκετ και scouting reports, με website, δύο desktop και δύο mobile εφαρμογές.",
    problem: [
      "Το box score δίνει μόνο βασικά νούμερα",
      "Η καταχώριση αγώνων με το χέρι είναι αργή",
      "Οι παίκτες σπάνια βλέπουν την ανάλυση της ομάδας",
    ],
    built: [
      { title: "Τρεις τρόποι εισαγωγής", text: "Φωτογραφία box score που διαβάζει η τεχνητή νοημοσύνη, εισαγωγή play-by-play ή χειροκίνητα." },
      { title: "Προχωρημένα στατιστικά", text: "PIR, PER, PIE, Four Factors και Impact Rating φτιαγμένο από την αρχή." },
      { title: "Scouting reports", text: "Δυνατά και αδύνατα σημεία και πώς κερδίζεται μια ομάδα, από τα δεδομένα." },
      { title: "Desktop και mobile", text: "Windows και macOS για προπονητές, iOS και Android για παίκτες, με κοινό backend." },
    ],
    link: "https://hoopstruct.com",
    image: { src: "/case-studies/hoopstruct.png", width: 1200, height: 630 },
  },
];

export function getGreekCase(slug: string) {
  return greekCases.find((c) => c.slug === slug);
}
