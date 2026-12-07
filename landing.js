(() => {
  const THEME_KEY = 'oneos-landing-theme';
  const VALID_THEMES = new Set(['system', 'light', 'dark']);
  const LANG_KEY = 'oneos-landing-lang';
  const VALID_LANGS = new Set(['el', 'en', 'de']);

  const TRANSLATIONS = {
    el: {
      'meta.title': 'OneOs by IndieGoWeb — Ζωντανά Demos Πινάκων Ελέγχου ΜΜΕ',
      'meta.description': 'Εξερευνήστε 6 ζωντανά, self-hosted demos του OneOs με πίνακες Επισκόπησης, ραβδογράμματα, δείκτες υγείας, χάρτες αποστολών και ροές EUR.',
      'nav.demos': '6 Ζωντανά Demos',
      'nav.langAria': 'Γλώσσα',
      'nav.themeAria': 'Θέμα',
      'theme.system': 'Σύστημα',
      'theme.light': 'Φωτεινό',
      'theme.dark': 'Σκοτεινό',
      'hero.eyebrow': 'IndieGoWeb Ltd · Self-Hosted Πίνακες Ελέγχου Λειτουργιών',
      'hero.h1': 'Διοικήστε την Επιχείρησή σας από την Πρώτη Οθόνη',
      'hero.desc1': 'Το OneOs μετατρέπει τα διάσπαρτα υπολογιστικά φύλλα και τις καρτέλες SaaS σε έναν ήρεμο, ενιαίο χώρο εργασίας. Κάθε demo ανοίγει απευθείας σε μια εκτελεστική',
      'hero.descStrong': 'Επισκόπηση',
      'hero.desc2': '— ζωντανά KPIs, ραβδογράμματα, δείκτες υγείας, χάρτες αποστολών και άμεσες καρτέλες εγγραφών — self-hosted στη δική σας υποδομή χωρίς δέσμευση.',
      'hero.cta': 'Εξερευνήστε τις 6 Ζωντανές Επισκοπήσεις ↓',
      'hero.ctaNote': '3 Φωτεινά + 3 Σκοτεινά θέματα · Έτοιμο για EUR · 100% διαδραστικά δεδομένα δείγματος',
      'hero.stat1': 'Κλαδικοί Χώροι Εργασίας',
      'hero.stat2': 'Docker Container',
      'hero.stat3': 'Χρεώσεις SaaS ανά Θέση',
      'val.1.title': 'Εκτελεστική Επισκόπηση Πρώτα',
      'val.1.desc': 'Ανοίξτε απευθείας σε KPIs, ραβδογράμματα και ζωντανούς δείκτες υγείας.',
      'val.2.title': 'Self-Hosted Docker',
      'val.2.desc': 'Ανάπτυξη σε ένα container στον δικό σας VPS ή διακομιστή γραφείου.',
      'val.3.title': 'Πάντα HTTPS',
      'val.3.desc': 'Αυτόματα πιστοποιητικά TLS έτοιμα από την αρχή μέσω Caddy.',
      'val.4.title': 'Λογαριασμοί & Δικαιώματα',
      'val.4.desc': 'Ενσωματωμένη σύνδεση με δικαιώματα πρόσβασης ανά σελίδα και ενέργεια.',
      'val.5.title': 'Έτοιμο για Ευρωπαϊκές ΜΜΕ',
      'val.5.desc': 'Λογιστική σε EUR (€), ροές VAT/AFM και πολυκαναλικές λειτουργίες.',
      'demos.h2': '6 Κλάδοι, 6 Ξεχωριστά Θέματα — Σχεδιασμένα γύρω από την Επισκόπηση',
      'demos.sub': 'Κάθε προεπισκόπηση παρακάτω είναι μια ζωντανή λήψη της αρχικής οθόνης της εφαρμογής. Κάντε κλικ σε οποιαδήποτε κάρτα για να αλληλεπιδράσετε με πραγματικά γραφήματα, φίλτρα, καρτέλες και πίνακες drag-and-drop.',
      'card.pill': 'Επισκόπηση',
      'card.cta': 'Εξερεύνηση Ζωντανής Επισκόπησης',
      'card.clinic.badge': 'Υγεία',
      'card.clinic.swatch': 'Φωτεινό · Σμαραγδί',
      'card.clinic.desc': 'Κέντρο ελέγχου εξωτερικού ιατρείου — δείτε τη σημερινή αναμονή, 6μηνες μπάρες χρεώσεων και δείκτες υγείας κλινικής με μια ματιά.',
      'card.clinic.li1b': 'Πρώτη όψη Επισκόπησης:',
      'card.clinic.li1t': 'Μηνιαίες μπάρες χρέωσης, δείκτες είσπραξης & αναμονής και ζωντανές ενέργειες check-in',
      'card.clinic.li2b': 'Ραντεβού:',
      'card.clinic.li2t': 'Φίλτρα κατάστασης, πρόγραμμα ιατρών και λεπτομέρειες επίσκεψης',
      'card.clinic.li3b': 'Ασθενείς & Χρεώσεις:',
      'card.clinic.li3t': 'Αναζητήσιμο μητρώο, κλινικές σημειώσεις και αποδείξεις σε EUR',
      'card.hospitality.badge': 'Φιλοξενία',
      'card.hospitality.swatch': 'Φωτεινό · Μπλε Αιγαίου',
      'card.hospitality.desc': 'Λειτουργίες boutique βιλών & διαμερισμάτων σε ελληνικά νησιά και Αθήνα — παρακολουθήστε RevPAR, έσοδα καναλιών και ετοιμότητα δωματίων σε μία όψη.',
      'card.hospitality.li1b': 'Πρώτη όψη Επισκόπησης:',
      'card.hospitality.li1t': 'Μπάρες εσόδων καναλιών, γράφημα μεριδίων, δείκτες πληρότητας & έτοιμων δωματίων',
      'card.hospitality.li2b': 'Κρατήσεις:',
      'card.hospitality.li2t': 'Κρατήσεις Direct, Booking.com & Airbnb με καρτέλες επισκεπτών',
      'card.hospitality.li3b': 'Προετοιμασίες:',
      'card.hospitality.li3t': 'Πίνακας καθαριότητας & συντήρησης με drag-and-drop',
      'card.realEstate.badge': 'Ακίνητα',
      'card.realEstate.swatch': 'Σκοτεινό · Κεχριμπαρί Χρυσό',
      'card.realEstate.desc': 'Μεσιτικό γραφείο οικιστικών & επαγγελματικών ακινήτων σε Ελλάδα και ΕΕ — παρακολουθήστε χαρτοφυλάκιο €10,79M, γεωγραφική κατανομή και ταχύτητα συμφωνιών.',
      'card.realEstate.li1b': 'Πρώτη όψη Επισκόπησης:',
      'card.realEstate.li1t': 'Μπάρες χωνιού αιτημάτων-κλεισιμάτων, δακτύλιος χαρτοφυλακίου & δείκτες pipeline',
      'card.realEstate.li2b': 'Αγγελίες:',
      'card.realEstate.li2t': 'Διαδραστικός χάρτης OpenStreetMap χαρτοφυλακίου & καρτέλες ακινήτων',
      'card.realEstate.li3b': 'Αγοραστές & Υποδείξεις:',
      'card.realEstate.li3t': 'Εξέλιξη σταδίων & προγραμματισμένες υποδείξεις',
      'card.accounting.badge': 'Λογιστική',
      'card.accounting.swatch': 'Φωτεινό · Βασιλικό Βιολετί',
      'card.accounting.desc': 'Φορολογικές προθεσμίες, ετοιμότητα εγγράφων πελατών και μηνιαίες συνδρομές — δείτε την υγεία συμμόρφωσης και τις ροές συνδρομών πριν το πρώτο κλικ.',
      'card.accounting.li1b': 'Πρώτη όψη Επισκόπησης:',
      'card.accounting.li1t': '6μηνες μπάρες συνδρομών, δείκτες υποβολών & ετοιμότητας εγγράφων και πίνακας προθεσμιών',
      'card.accounting.li2b': 'Πελάτες:',
      'card.accounting.li2t': 'Νομικές μορφές (ΙΚΕ, ΑΕ, ΟΕ), φίλτρα VAT/AFM & κατάστασης εγγράφων',
      'card.accounting.li3b': 'Συνδρομές:',
      'card.accounting.li3t': 'Επαναλαμβανόμενη τιμολόγηση EUR & αναλυτικές γραμμές τιμολογίων',
      'card.fieldOps.badge': 'Τεχνικά Συνεργεία',
      'card.fieldOps.swatch': 'Σκοτεινό · Ηλεκτρικό Κυανό',
      'card.fieldOps.desc': 'Τεχνικές αποστολές, ζωντανός χάρτης εγκαταστάσεων και συμβάσεις SLA — συνδυάστε μηνιαίες μπάρες απόδοσης SLA και δείκτες ακριβώς πάνω από τον χάρτη συνεργείων.',
      'card.fieldOps.li1b': 'Πρώτη όψη Επισκόπησης:',
      'card.fieldOps.li1t': 'Μπάρες ολοκλήρωσης SLA, δείκτες αποστολών, ζωντανός χάρτης & επείγουσα ουρά',
      'card.fieldOps.li2b': 'Εντολές Εργασίας:',
      'card.fieldOps.li2t': 'Αναθέσεις συνεργείων & ενημερώσεις κατάστασης πεδίου με ένα κλικ',
      'card.fieldOps.li3b': 'Συμβάσεις:',
      'card.fieldOps.li3t': 'SLA συντήρησης, πλήθος εγκαταστάσεων & παρακολούθηση ανανεώσεων',
      'card.commerce.badge': 'Ηλεκτρονικό Εμπόριο',
      'card.commerce.swatch': 'Σκοτεινό · Ζωηρό Ροζ',
      'card.commerce.desc': 'Πολυκαναλική διεκπεραίωση παραγγελιών, αποστολές courier και απόθεμα SKU — ελέγξτε έσοδα 30 ημερών, μπάρες καναλιών και υγεία αποθέματος από μία οθόνη.',
      'card.commerce.li1b': 'Πρώτη όψη Επισκόπησης:',
      'card.commerce.li1t': 'Καμπύλη εσόδων 30 ημερών, δείκτες SLA & αποθέματος, μπάρες παραγγελιών & ειδοποιήσεις',
      'card.commerce.li2b': 'Παραγγελίες:',
      'card.commerce.li2t': 'Καρτέλες παραγγελιών Shopify, WooCommerce & B2B με κατάσταση courier',
      'card.commerce.li3b': 'Απόθεμα:',
      'card.commerce.li3t': 'Όρια αναπαραγγελίας, χρόνοι προμηθευτών & εντολές αναπλήρωσης με ένα κλικ',
      'promo.h2': 'Σχεδιασμένο για Πραγματικές Λειτουργίες — Προσαρμοσμένο στην Επιχείρησή σας',
      'promo.p': 'Κάθε χώρος εργασίας OneOs παραπάνω βασίζεται στον ίδιο καθαρό πυρήνα React + TypeScript. Η IndieGoWeb Ltd προσαρμόζει τις ενότητες, τα δικαιώματα και τις διασυνδέσεις backend στις ακριβείς ροές εργασίας σας — φιλοξενούμενο στον δικό σας διακομιστή.',
      'promo.cta': 'Δοκιμάστε Οποιοδήποτε Demo Παραπάνω ↑',
      'footer.copy': '© IndieGoWeb Ltd · OneOs',
      'footer.disclaimer': 'Διαδραστικές στατικές παρουσιάσεις με δεδομένα δείγματος EUR — χωρίς backend ή πραγματικά στοιχεία πελατών.',
    },
    en: {
      'meta.title': 'OneOs by IndieGoWeb — Live SMB Control Panel Demos',
      'meta.description': 'Explore 6 live, self-hosted OneOs operations control panels with executive Overview dashboards, stacked bar charts, health gauges, dispatch maps, and EUR workflows.',
      'nav.demos': '6 Live Demos',
      'nav.langAria': 'Language',
      'nav.themeAria': 'Theme',
      'theme.system': 'System',
      'theme.light': 'Light',
      'theme.dark': 'Dark',
      'hero.eyebrow': 'IndieGoWeb Ltd · Self-Hosted Operations Control Panels',
      'hero.h1': 'Command Your Business from the Very First Screen',
      'hero.desc1': 'OneOs turns scattered spreadsheets and SaaS tabs into one calm, single-URL workspace. Every demo opens directly onto an executive',
      'hero.descStrong': 'Overview',
      'hero.desc2': '— live KPIs, stacked bar charts, health gauges, dispatch maps, and instant record drawers — self-hosted on your own infrastructure with zero lock-in.',
      'hero.cta': 'Explore the 6 Live Overviews ↓',
      'hero.ctaNote': '3 Light + 3 Dark themes · EUR-ready · 100% interactive sample data',
      'hero.stat1': 'Industry Workspaces',
      'hero.stat2': 'Docker Container',
      'hero.stat3': 'Per-Seat SaaS Fees',
      'val.1.title': 'Executive Overview First',
      'val.1.desc': 'Open straight to KPIs, stacked bars, and live health gauges.',
      'val.2.title': 'Self-Hosted Docker',
      'val.2.desc': 'Single-container deploy on your own VPS or office server.',
      'val.3.title': 'Always HTTPS',
      'val.3.desc': 'Automatic TLS certificates out of the box via Caddy.',
      'val.4.title': 'Accounts & Permissions',
      'val.4.desc': 'Built-in login with page- and action-level access ticks.',
      'val.5.title': 'European SMB Ready',
      'val.5.desc': 'EUR (€) accounting, VAT/AFM workflows, and multi-channel ops.',
      'demos.h2': '6 Industries, 6 Distinct Themes — Built Around the Overview',
      'demos.sub': 'Every preview below is a live capture of the app’s opening screen. Click any card to interact with real charts, filters, drawers, and drag-and-drop boards.',
      'card.pill': 'Overview',
      'card.cta': 'Explore Live Overview',
      'card.clinic.badge': 'Healthcare',
      'card.clinic.swatch': 'Light · Emerald',
      'card.clinic.desc': 'Outpatient medical practice command center — spot today’s queue, 6-month collection bars, and clinic health gauges at a glance.',
      'card.clinic.li1b': 'Overview first view:',
      'card.clinic.li1t': 'Monthly billing bars, collection & queue gauges, and live check-in actions',
      'card.clinic.li2b': 'Appointments:',
      'card.clinic.li2t': 'Status filters, clinician schedule, and consultation details',
      'card.clinic.li3b': 'Patients & Billing:',
      'card.clinic.li3t': 'Searchable roster, clinical notes, and EUR receipts',
      'card.hospitality.badge': 'Hospitality',
      'card.hospitality.swatch': 'Light · Aegean Blue',
      'card.hospitality.desc': 'Boutique villa & apartment operations across Greek islands and Athens — monitor RevPAR, channel revenue, and room readiness in one view.',
      'card.hospitality.li1b': 'Overview first view:',
      'card.hospitality.li1t': 'Channel revenue bars, mix donut, occupancy & rooms-ready gauges',
      'card.hospitality.li2b': 'Bookings:',
      'card.hospitality.li2t': 'Direct, Booking.com & Airbnb reservations with guest drawers',
      'card.hospitality.li3b': 'Turnovers:',
      'card.hospitality.li3t': 'Drag-and-drop housekeeping & maintenance board',
      'card.realEstate.badge': 'Real Estate',
      'card.realEstate.swatch': 'Dark · Amber Gold',
      'card.realEstate.desc': 'Prime residential & commercial brokerage across Greece and EU partners — track €10.79M pipeline, regional split, and deal velocity immediately.',
      'card.realEstate.li1b': 'Overview first view:',
      'card.realEstate.li1t': 'Inquiries-to-closings bars, portfolio donut & pipeline health gauges',
      'card.realEstate.li2b': 'Listings:',
      'card.realEstate.li2t': 'Interactive OpenStreetMap portfolio & property drawers',
      'card.realEstate.li3b': 'Buyers & Viewings:',
      'card.realEstate.li3t': 'Stage progression & scheduled viewings',
      'card.accounting.badge': 'Accounting',
      'card.accounting.swatch': 'Light · Royal Violet',
      'card.accounting.desc': 'Statutory tax deadlines, client document readiness, and monthly retainers — see compliance health and retainer cashflow before the first click.',
      'card.accounting.li1b': 'Overview first view:',
      'card.accounting.li1t': '6-month retainer bars, filing & docs-ready gauges, and deadline table',
      'card.accounting.li2b': 'Clients:',
      'card.accounting.li2t': 'Legal regimes (IKE, SA, OE), VAT/AFM & doc-status filters',
      'card.accounting.li3b': 'Retainers:',
      'card.accounting.li3t': 'Recurring EUR billing & invoice line items',
      'card.fieldOps.badge': 'Field Service',
      'card.fieldOps.swatch': 'Dark · Electric Cyan',
      'card.fieldOps.desc': 'Technical dispatch, live site map, and SLA contracts — pair monthly SLA performance bars and gauges right above your active crew map.',
      'card.fieldOps.li1b': 'Overview first view:',
      'card.fieldOps.li1t': 'SLA completion bars, dispatch gauges, live site map & urgent queue',
      'card.fieldOps.li2b': 'Work Orders:',
      'card.fieldOps.li2t': 'Crew assignments & one-click on-site status updates',
      'card.fieldOps.li3b': 'Contracts:',
      'card.fieldOps.li3t': 'Maintenance SLAs, site counts & renewal tracking',
      'card.commerce.badge': 'E-Commerce',
      'card.commerce.swatch': 'Dark · Vivid Rose',
      'card.commerce.desc': 'Multi-channel order fulfilment, courier dispatch, and SKU inventory — command 30-day revenue, channel bars, and stock health from one screen.',
      'card.commerce.li1b': 'Overview first view:',
      'card.commerce.li1t': '30-day revenue curve, SLA & stock gauges, channel order bars & alerts',
      'card.commerce.li2b': 'Orders:',
      'card.commerce.li2t': 'Shopify, WooCommerce & B2B order drawers with courier status',
      'card.commerce.li3b': 'Inventory:',
      'card.commerce.li3t': 'Reorder points, supplier lead times & one-click restock POs',
      'promo.h2': 'Built for Real Operations — Tailored to Your Business',
      'promo.p': 'Every OneOs workspace above runs on the same clean React + TypeScript core. IndieGoWeb Ltd adapts the modules, permissions, and backend integrations to match your exact workflows — hosted on your own server.',
      'promo.cta': 'Try Any Demo Above ↑',
      'footer.copy': '© IndieGoWeb Ltd · OneOs',
      'footer.disclaimer': 'Interactive static showcases with sample EUR data — no backend or real customer records.',
    },
    de: {
      'meta.title': 'OneOs by IndieGoWeb — Live-Demos für KMU-Kontrollpanels',
      'meta.description': 'Entdecken Sie 6 selbst gehostete Live-Demos von OneOs mit Executive-Übersicht, Balkendiagrammen, Zustandsanzeigen, Einsatzkarten und EUR-Workflows.',
      'nav.demos': '6 Live-Demos',
      'nav.langAria': 'Sprache',
      'nav.themeAria': 'Design',
      'theme.system': 'System',
      'theme.light': 'Hell',
      'theme.dark': 'Dunkel',
      'hero.eyebrow': 'IndieGoWeb Ltd · Selbst gehostete Operations-Kontrollpanels',
      'hero.h1': 'Steuern Sie Ihr Unternehmen ab dem ersten Bildschirm',
      'hero.desc1': 'OneOs verwandelt verstreute Tabellen und SaaS-Tabs in einen ruhigen Arbeitsbereich unter einer einzigen URL. Jede Demo öffnet direkt mit einer Executive-',
      'hero.descStrong': 'Übersicht',
      'hero.desc2': '— Live-KPIs, gestapelte Balkendiagramme, Zustandsanzeigen, Einsatzkarten und sofortige Detailansichten — selbst gehostet auf Ihrer eigenen Infrastruktur ohne Lock-in.',
      'hero.cta': 'Die 6 Live-Übersichten entdecken ↓',
      'hero.ctaNote': '3 Helle + 3 Dunkle Themes · EUR-fähig · 100 % interaktive Beispieldaten',
      'hero.stat1': 'Branchen-Workspaces',
      'hero.stat2': 'Docker-Container',
      'hero.stat3': 'SaaS-Gebühren pro Platz',
      'val.1.title': 'Executive-Übersicht zuerst',
      'val.1.desc': 'Direkter Einstieg mit KPIs, Balkendiagrammen und Live-Zustandsanzeigen.',
      'val.2.title': 'Self-Hosted Docker',
      'val.2.desc': 'Einzelner Container auf Ihrem eigenen VPS oder Büroserver.',
      'val.3.title': 'Immer HTTPS',
      'val.3.desc': 'Automatische TLS-Zertifikate ab Werk über Caddy.',
      'val.4.title': 'Konten & Berechtigungen',
      'val.4.desc': 'Integrierter Login mit seiten- und aktionsgenauen Zugriffsrechten.',
      'val.5.title': 'Bereit für europäische KMU',
      'val.5.desc': 'EUR (€)-Abrechnung, VAT/AFM-Workflows und Multikanal-Betrieb.',
      'demos.h2': '6 Branchen, 6 eigenständige Themes — Rund um die Übersicht gebaut',
      'demos.sub': 'Jede Vorschau unten zeigt den Startbildschirm der Anwendung. Klicken Sie auf eine Karte, um mit echten Diagrammen, Filtern, Detailansichten und Drag-and-Drop-Boards zu arbeiten.',
      'card.pill': 'Übersicht',
      'card.cta': 'Live-Übersicht öffnen',
      'card.clinic.badge': 'Gesundheitswesen',
      'card.clinic.swatch': 'Hell · Smaragd',
      'card.clinic.desc': 'Leitstand für ambulante Praxen — heutige Warteschlange, 6-Monats-Umsatzbalken und Praxiskennzahlen auf einen Blick.',
      'card.clinic.li1b': 'Übersicht zuerst:',
      'card.clinic.li1t': 'Monatliche Abrechnungsbalken, Inkasso- & Warteschlangen-Anzeigen und Live-Check-in',
      'card.clinic.li2b': 'Termine:',
      'card.clinic.li2t': 'Statusfilter, Ärzteplan und Behandlungsdetails',
      'card.clinic.li3b': 'Patienten & Abrechnung:',
      'card.clinic.li3t': 'Durchsuchbare Kartei, klinische Notizen und EUR-Belege',
      'card.hospitality.badge': 'Gastgewerbe',
      'card.hospitality.swatch': 'Hell · Ägäisblau',
      'card.hospitality.desc': 'Boutique-Villen und Apartments auf griechischen Inseln und in Athen — RevPAR, Kanalumsätze und Zimmerstatus in einer Ansicht.',
      'card.hospitality.li1b': 'Übersicht zuerst:',
      'card.hospitality.li1t': 'Kanalumsatz-Balken, Mix-Donut, Auslastungs- & Zimmerbereit-Anzeigen',
      'card.hospitality.li2b': 'Buchungen:',
      'card.hospitality.li2t': 'Direct-, Booking.com- & Airbnb-Reservierungen mit Gästeansichten',
      'card.hospitality.li3b': 'Zimmerwechsel:',
      'card.hospitality.li3t': 'Drag-and-Drop-Board für Housekeeping & Wartung',
      'card.realEstate.badge': 'Immobilien',
      'card.realEstate.swatch': 'Dunkel · Bernsteingold',
      'card.realEstate.desc': 'Wohn- und Gewerbeimmobilien in Griechenland und der EU — €10,79M Pipeline, regionale Verteilung und Abschlussgeschwindigkeit sofort im Blick.',
      'card.realEstate.li1b': 'Übersicht zuerst:',
      'card.realEstate.li1t': 'Anfragen-zu-Abschluss-Balken, Portfolio-Donut & Pipeline-Anzeigen',
      'card.realEstate.li2b': 'Objekte:',
      'card.realEstate.li2t': 'Interaktive OpenStreetMap-Portfoliokarte & Objektansichten',
      'card.realEstate.li3b': 'Käufer & Besichtigungen:',
      'card.realEstate.li3t': 'Phasenfortschritt & geplante Besichtigungen',
      'card.accounting.badge': 'Buchhaltung',
      'card.accounting.swatch': 'Hell · Königsviolett',
      'card.accounting.desc': 'Gesetzliche Steuerfristen, Belegstatus der Mandanten und monatliche Pauschalen — Compliance-Status und Honorarfluss vor dem ersten Klick.',
      'card.accounting.li1b': 'Übersicht zuerst:',
      'card.accounting.li1t': '6-Monats-Pauschalenbalken, Abgabe- & Beleg-Anzeigen sowie Fristentabelle',
      'card.accounting.li2b': 'Mandanten:',
      'card.accounting.li2t': 'Rechtsformen (IKE, SA, OE), VAT/AFM- & Belegstatus-Filter',
      'card.accounting.li3b': 'Pauschalen:',
      'card.accounting.li3t': 'Wiederkehrende EUR-Abrechnung & Rechnungspositionen',
      'card.fieldOps.badge': 'Außendienst',
      'card.fieldOps.swatch': 'Dunkel · Elektrisches Cyan',
      'card.fieldOps.desc': 'Technische Disposition, Live-Standortkarte und SLA-Verträge — monatliche SLA-Leistungsbalken und Kennzahlen direkt über Ihrer Teamkarte.',
      'card.fieldOps.li1b': 'Übersicht zuerst:',
      'card.fieldOps.li1t': 'SLA-Erfüllungsbalken, Dispositions-Anzeigen, Live-Karte & Eilaufträge',
      'card.fieldOps.li2b': 'Arbeitsaufträge:',
      'card.fieldOps.li2t': 'Teamzuweisungen & Ein-Klick-Statusupdates vor Ort',
      'card.fieldOps.li3b': 'Verträge:',
      'card.fieldOps.li3t': 'Wartungs-SLAs, Standortanzahl & Verlängerungsverfolgung',
      'card.commerce.badge': 'E-Commerce',
      'card.commerce.swatch': 'Dunkel · Lebhaftes Pink',
      'card.commerce.desc': 'Multikanal-Auftragsabwicklung, Kurierversand und SKU-Bestand — 30-Tage-Umsatz, Kanalbalken und Bestandsstatus auf einem Bildschirm.',
      'card.commerce.li1b': 'Übersicht zuerst:',
      'card.commerce.li1t': '30-Tage-Umsatzkurve, SLA- & Bestandsanzeigen, Kanalbalken & Warnungen',
      'card.commerce.li2b': 'Bestellungen:',
      'card.commerce.li2t': 'Shopify-, WooCommerce- & B2B-Bestellansichten mit Kurierstatus',
      'card.commerce.li3b': 'Lagerbestand:',
      'card.commerce.li3t': 'Meldebestände, Lieferzeiten & Nachbestellungen per Klick',
      'promo.h2': 'Für echte Abläufe gebaut — Auf Ihr Unternehmen zugeschnitten',
      'promo.p': 'Jeder OneOs-Workspace oben läuft auf demselben sauberen React + TypeScript-Kern. IndieGoWeb Ltd passt Module, Berechtigungen und Backend-Integrationen exakt an Ihre Abläufe an — gehostet auf Ihrem eigenen Server.',
      'promo.cta': 'Beliebige Demo oben testen ↑',
      'footer.copy': '© IndieGoWeb Ltd · OneOs',
      'footer.disclaimer': 'Interaktive statische Demos mit EUR-Beispieldaten — kein Backend und keine echten Kundendaten.',
    },
  };

  const root = document.documentElement;
  const media = window.matchMedia('(prefers-color-scheme: light)');
  const themeSelect = document.getElementById('theme-select');
  const langSelect = document.getElementById('lang-select');

  function readMode() {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      return saved && VALID_THEMES.has(saved) ? saved : 'system';
    } catch {
      return 'system';
    }
  }

  function resolveTheme(mode) {
    if (mode === 'light' || mode === 'dark') return mode;
    return media.matches ? 'light' : 'dark';
  }

  function applyTheme(mode) {
    root.dataset.theme = resolveTheme(mode);
    if (themeSelect) themeSelect.value = mode;
  }

  function readLang() {
    try {
      const saved = localStorage.getItem(LANG_KEY);
      return saved && VALID_LANGS.has(saved) ? saved : 'el';
    } catch {
      return 'el';
    }
  }

  function applyLanguage(lang) {
    const targetLang = VALID_LANGS.has(lang) ? lang : 'el';
    const dict = TRANSLATIONS[targetLang];
    root.lang = targetLang;
    if (dict['meta.title']) {
      document.title = dict['meta.title'];
    }
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && dict['meta.description']) {
      metaDesc.setAttribute('content', dict['meta.description']);
    }
    for (const el of document.querySelectorAll('[data-i18n]')) {
      const key = el.dataset.i18n;
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        el.textContent = dict[key];
      }
    }
    for (const el of document.querySelectorAll('[data-i18n-aria]')) {
      const key = el.dataset.i18nAria;
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        el.setAttribute('aria-label', dict[key]);
      }
    }
    if (langSelect) langSelect.value = targetLang;
  }

  if (themeSelect) {
    themeSelect.addEventListener('change', () => {
      const choice = themeSelect.value;
      if (!VALID_THEMES.has(choice)) return;
      try {
        localStorage.setItem(THEME_KEY, choice);
      } catch {}
      applyTheme(choice);
    });
  }

  if (langSelect) {
    langSelect.addEventListener('change', () => {
      const choice = langSelect.value;
      if (!VALID_LANGS.has(choice)) return;
      try {
        localStorage.setItem(LANG_KEY, choice);
      } catch {}
      applyLanguage(choice);
    });
  }

  for (const trigger of document.querySelectorAll('[data-scroll-to]')) {
    trigger.addEventListener('click', () => {
      const id = trigger.dataset.scrollTo;
      const target = id ? document.getElementById(id) : null;
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  media.addEventListener('change', () => {
    if (readMode() === 'system') {
      applyTheme('system');
    }
  });

  applyTheme(readMode());
  applyLanguage(readLang());
})();
