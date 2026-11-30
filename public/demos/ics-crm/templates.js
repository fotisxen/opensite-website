/* ICS Workspace demo · document templates.
   Text uses {{field}} for blanks that fill from the client / case card. Line markers:
   "# " title (centred, bold) · "^ " centred · "> " right-aligned · "~ " small print · empty line = space.
   Staff can edit the text of any template in the app; the edited version is stored with the demo data. */
window.ICS_TPL = [
 { id: "auth", cat: "auth", lang: "el", n: ["Authorisation (Greek)", "Εξουσιοδότηση", "Autorisation (grec)"],
   body: `# ΕΞΟΥΣΙΟΔΟΤΗΣΗ

Ο/Η κάτωθι υπογεγραμμένος/η {{nameGr}}, του {{father}} και της {{mother}}, γεννηθείς/είσα στις {{dob}} στ. {{pob}}, κάτοικος {{addr}}, με Α.Δ.Τ./Διαβατήριο {{idno}} και Α.Φ.Μ. {{afm}},

^ ΕΞΟΥΣΙΟΔΟΤΩ

τον/την {{rep}}, υπάλληλο της εταιρείας Integrated Consulting Services (ICS), Λεωφ. Συγγρού 233, 171 21 Νέα Σμύρνη,

να υποβάλει, να παραλάβει και να υπογράψει για λογαριασμό μου κάθε αναγκαίο έγγραφο ενώπιον {{authority}}, με σκοπό: {{purpose}}.

Η παρούσα ισχύει μέχρι την ολοκλήρωση της παραπάνω ενέργειας.

> {{place}}, {{date}}

> Ο/Η εξουσιοδοτών/ούσα



> ……………………………………
> {{nameGr}}

~ Βεβαίωση του γνησίου της υπογραφής από αρμόδια αρχή, ΚΕΠ ή μέσω gov.gr.` },

 { id: "poa", cat: "poa", lang: "el", n: ["Power of attorney draft · inheritance", "Σχέδιο πληρεξουσίου · αποδοχή κληρονομιάς", "Projet de procuration · succession"],
   body: `# ΣΧΕΔΙΟ ΕΙΔΙΚΟΥ ΠΛΗΡΕΞΟΥΣΙΟΥ

~ Για υπογραφή ενώπιον συμβολαιογράφου ή στο Ελληνικό Προξενείο {{consulate}}.

Ο/Η {{nameGr}}, του {{father}} και της {{mother}}, γεννηθείς/είσα στις {{dob}} στ. {{pob}}, κάτοικος {{addr}}, κάτοχος Α.Δ.Τ./Διαβατηρίου {{idno}}, Α.Φ.Μ. {{afm}},

διορίζω πληρεξούσιό μου τον/την {{rep}} και του/της δίνω την εντολή και την πληρεξουσιότητα:

1. Να αποδεχθεί για λογαριασμό μου την κληρονομία του/της αποβιώσαντος/ούσης {{deceased}}, που απεβίωσε στις {{deathDate}}, εξ αδιαθέτου ή από διαθήκη.
2. Να υπογράψει τη σχετική συμβολαιογραφική πράξη αποδοχής για το ακίνητο {{propAddr}}, με ΚΑΕΚ {{kaek}}, και να προβεί στη μεταγραφή της στο αρμόδιο Κτηματολογικό Γραφείο.
3. Να υποβάλει τη δήλωση φόρου κληρονομίας, να ζητήσει και να παραλάβει πιστοποιητικά από κάθε δημόσια υπηρεσία, Δ.Ο.Υ., Δήμο και Ληξιαρχείο.
4. Να με εκπροσωπεί σε κάθε αρχή για τις παραπάνω ενέργειες και να υπογράφει κάθε σχετικό έγγραφο.

> {{place}}, {{date}}

> Ο/Η εντολέας



> ……………………………………
> {{nameGr}}

~ Σχέδιο προς έλεγχο από τον/την δικηγόρο της υπόθεσης {{caseId}} πριν την υπογραφή.` },

 { id: "certreq", cat: "app", lang: "el", n: ["Application · family status certificate", "Αίτηση · πιστοποιητικό οικογενειακής κατάστασης", "Demande · certificat de situation familiale"],
   body: `# ΑΙΤΗΣΗ

^ Προς: Δήμο {{municipality}} · Τμήμα Δημοτολογίου

Ονοματεπώνυμο: {{nameGr}}
Πατρώνυμο: {{father}}
Μητρώνυμο: {{mother}}
Ημερομηνία γέννησης: {{dob}}
Τόπος γέννησης: {{pob}}
Α.Δ.Τ./Διαβατήριο: {{idno}}
Α.Φ.Μ.: {{afm}}
Διεύθυνση κατοικίας: {{addr}}
Τηλέφωνο: {{ph}} · Email: {{em}}

Παρακαλώ να μου χορηγήσετε πιστοποιητικό οικογενειακής κατάστασης, το οποίο θα χρησιμοποιηθεί για: {{purpose}}.

Το πιστοποιητικό θα παραλάβει για λογαριασμό μου ο/η {{rep}} (ICS), βάσει της συνημμένης εξουσιοδότησης.

> {{place}}, {{date}}

> Ο/Η αιτών/ούσα



> ……………………………………` },

 { id: "receipt", cat: "rec", lang: "el", n: ["Receipt of documents", "Βεβαίωση παραλαβής εγγράφων", "Accusé de réception de documents"],
   body: `# ΒΕΒΑΙΩΣΗ ΠΑΡΑΛΑΒΗΣ ΕΓΓΡΑΦΩΝ

Η εταιρεία Integrated Consulting Services (ICS) βεβαιώνει ότι παρέλαβε από τον/την {{nameGr}} (Α.Φ.Μ. {{afm}}) τα παρακάτω έγγραφα για την υπόθεση {{caseId}} · {{caseTitle}}:

{{docList}}

Τα έγγραφα φυλάσσονται με ασφάλεια και τα βλέπουν μόνο τα μέλη της ομάδας που χειρίζονται την υπόθεση.

> {{place}}, {{date}}

> Για την ICS



> {{rep}}` },

 { id: "engage", cat: "letter", lang: "en", n: ["Engagement letter (English)", "Επιστολή ανάθεσης (αγγλικά)", "Lettre de mission (anglais)"],
   body: `> {{place}}, {{date}}

{{n}}
{{addr}}

# ENGAGEMENT LETTER

Re: {{caseTitle}} · file {{caseId}}

Dear {{n}},

Thank you for choosing Integrated Consulting Services (ICS). This letter confirms the work we will carry out for you:

{{scope}}

Our fee for the above is {{fee}}, payable as agreed in your client portal. Government fees, notary fees and taxes are paid separately and passed on at cost.

You can follow every step of your file, upload documents and message your consultant in the client portal. Your consultant for this file is {{rep}}.

Please sign below to confirm, or simply accept online in your client portal.

Kind regards,



Anastasios Moussas
President, Integrated Consulting Services

> Accepted: …………………………………… {{n}}` },
];

/* Fields that fill the blanks. Keys match the client card; the rest come from the case or are typed in. */
window.ICS_DF = {
 nameGr: ["Full name (Greek)", "Ονοματεπώνυμο", "Nom complet (grec)"],
 n: ["Full name", "Ονοματεπώνυμο (λατινικά)", "Nom complet"],
 father: ["Father’s name", "Πατρώνυμο (στη γενική: Γεωργίου)", "Prénom du père"],
 mother: ["Mother’s name", "Μητρώνυμο (στη γενική: Μαρίας)", "Prénom de la mère"],
 dob: ["Date of birth", "Ημερομηνία γέννησης", "Date de naissance"],
 pob: ["Place of birth", "Τόπος γέννησης", "Lieu de naissance"],
 idno: ["ID / passport no.", "ΑΔΤ / Διαβατήριο", "No d’identité / passeport"],
 afm: ["AFM", "ΑΦΜ", "AFM"],
 amka: ["AMKA", "ΑΜΚΑ", "AMKA"],
 addr: ["Address", "Διεύθυνση", "Adresse"],
 ph: ["Phone", "Τηλέφωνο", "Téléphone"],
 em: ["Email", "Email", "Courriel"],
 caseId: ["Case no.", "Αρ. υπόθεσης", "No de dossier"],
 caseTitle: ["Case", "Υπόθεση", "Dossier"],
 propAddr: ["Property", "Ακίνητο", "Propriété"],
 kaek: ["KAEK", "ΚΑΕΚ", "KAEK"],
 deceased: ["Deceased", "Αποβιώσας/ούσα", "Défunt(e)"],
 deathDate: ["Date of death", "Ημερομηνία θανάτου", "Date du décès"],
 rep: ["ICS representative", "Εκπρόσωπος ICS", "Représentant ICS"],
 authority: ["Before (authority)", "Ενώπιον (αρχή)", "Devant (autorité)"],
 purpose: ["Purpose", "Σκοπός", "Objet"],
 municipality: ["Municipality", "Δήμος", "Municipalité"],
 consulate: ["Consulate", "Προξενείο", "Consulat"],
 docList: ["Documents received", "Έγγραφα που παραλήφθηκαν", "Documents reçus"],
 scope: ["Scope of work", "Αντικείμενο εργασίας", "Mandat"],
 fee: ["Fee", "Αμοιβή", "Honoraires"],
 place: ["Place", "Τόπος", "Lieu"],
 date: ["Date", "Ημερομηνία", "Date"],
};
