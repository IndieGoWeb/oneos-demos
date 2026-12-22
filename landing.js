(() => {
  const THEME_KEY = 'oneos-landing-theme';
  const VALID_THEMES = new Set(['system', 'light', 'dark']);
  const LANG_KEY = 'oneos-landing-lang';
  const VALID_LANGS = new Set(['el', 'en']);

  const TRANSLATIONS = {
    el: {
      'meta.title': 'OneOs — Ζωντανά Demos Πινάκων Ελέγχου ΜΜΕ',
      'meta.description': 'Εξερευνήστε {demos} ζωντανά, self-hosted demos του OneOs με πίνακες Επισκόπησης, γραφήματα, δείκτες υγείας, χάρτες αποστολών και ροές EUR.',
      'nav.demos': '{demos} Ζωντανά Demos',
      'nav.langAria': 'Γλώσσα',
      'nav.themeAria': 'Θέμα',
      'theme.system': 'Σύστημα',
      'theme.light': 'Φωτεινό',
      'theme.dark': 'Σκοτεινό',
      'hero.eyebrow': 'Self-Hosted Πίνακες Ελέγχου Λειτουργιών',
      'hero.h1': 'Διοικήστε την Επιχείρησή σας από την Πρώτη Οθόνη',
      'hero.desc1': 'Το OneOs είναι πίνακας ελέγχου με δικό του server. Κάθε demo ανοίγει απευθείας σε μια εκτελεστική',
      'hero.descStrong': 'Επισκόπηση',
      'hero.desc2': '— ζωντανά KPIs, γραφήματα, δείκτες υγείας, χάρτες αποστολών και άμεσες καρτέλες εγγραφών — self-hosted στη δική σας υποδομή.',
      'hero.cta': 'Εξερευνήστε τις {demos} Ζωντανές Επισκοπήσεις ↓',
      'hero.ctaNote': '{lightDemos} Φωτεινά + {darkDemos} Σκοτεινά θέματα · Έτοιμο για EUR · 100% διαδραστικά δεδομένα δείγματος',
      'hero.stat1': 'Κλαδικοί Χώροι Εργασίας',
      'hero.stat2': 'Εγκατάσταση Docker Compose',
      'hero.stat3': 'Modules στον κώδικα',
      'val.1.title': 'Εκτελεστική Επισκόπηση Πρώτα',
      'val.1.desc': 'Ανοίξτε απευθείας σε KPIs, ραβδογράμματα και ζωντανούς δείκτες υγείας.',
      'val.2.title': 'Docker στον δικό σας server',
      'val.2.desc': 'Μία εγκατάσταση Docker Compose (εφαρμογή, Caddy, updater) στον δικό σας VPS ή διακομιστή γραφείου.',
      'val.3.title': 'HTTPS μέσω Caddy',
      'val.3.desc': 'Με δημόσιο domain παίρνει πιστοποιητικό· αλλιώς τοπικό.',
      'val.4.title': 'Λογαριασμοί & Δικαιώματα',
      'val.4.desc': 'Ενσωματωμένη σύνδεση με δικαιώματα πρόσβασης ανά σελίδα και ενέργεια.',
      'val.5.title': 'Έτοιμο για Ευρωπαϊκές ΜΜΕ',
      'val.5.desc': 'Λογιστική σε EUR (€), ροές VAT/AFM και πολυκαναλικές λειτουργίες.',
      'demos.h2': '{demos} Κλάδοι, {demos} Ξεχωριστά Θέματα — Σχεδιασμένα γύρω από την Επισκόπηση',
      'demos.sub': 'Κάθε προεπισκόπηση παρακάτω είναι μια ζωντανή λήψη της αρχικής οθόνης της εφαρμογής. Κάντε κλικ σε οποιαδήποτε κάρτα για να αλληλεπιδράσετε με πραγματικά γραφήματα, φίλτρα, καρτέλες και πίνακες drag-and-drop.',
      'card.pill': 'Επισκόπηση',
      'card.cta': 'Εξερεύνηση Ζωντανής Επισκόπησης',
      'card.clinic.alt': 'Medora Clinic — ζωντανή οθόνη Επισκόπησης με μηνιαίες μπάρες χρέωσης και δείκτες υγείας της κλινικής',
      'card.clinic.open': 'Άνοιγμα του ζωντανού demo Medora Clinic',
      'card.clinic.badge': 'Υγεία',
      'card.clinic.swatch': 'Φωτεινό · Σμαραγδί',
      'card.clinic.desc': 'Κέντρο ελέγχου εξωτερικού ιατρείου — δείτε τη σημερινή αναμονή, 6μηνες μπάρες χρεώσεων και δείκτες υγείας κλινικής με μια ματιά.',
      'card.clinic.li1b': 'Πρώτη όψη Επισκόπησης:',
      'card.clinic.li1t': 'Μηνιαίες μπάρες χρέωσης, δείκτες είσπραξης & αναμονής και ζωντανές ενέργειες check-in',
      'card.clinic.li2b': 'Ραντεβού:',
      'card.clinic.li2t': 'Φίλτρα κατάστασης, πρόγραμμα ιατρών και λεπτομέρειες επίσκεψης',
      'card.clinic.li3b': 'Ασθενείς & Χρεώσεις:',
      'card.clinic.li3t': 'Αναζητήσιμο μητρώο, κλινικές σημειώσεις και αποδείξεις σε EUR',
      'card.hospitality.alt': 'Aegean Stay Ops — ζωντανή οθόνη Επισκόπησης με μπάρες εσόδων ανά κανάλι, γράφημα μεριδίων και δείκτες ετοιμότητας',
      'card.hospitality.open': 'Άνοιγμα του ζωντανού demo Aegean Stay Ops',
      'card.hospitality.badge': 'Φιλοξενία',
      'card.hospitality.swatch': 'Φωτεινό · Μπλε Αιγαίου',
      'card.hospitality.desc': 'Λειτουργίες boutique βιλών & διαμερισμάτων σε ελληνικά νησιά και Αθήνα — παρακολουθήστε RevPAR, έσοδα καναλιών και ετοιμότητα δωματίων σε μία όψη.',
      'card.hospitality.li1b': 'Πρώτη όψη Επισκόπησης:',
      'card.hospitality.li1t': 'Μπάρες εσόδων καναλιών, γράφημα μεριδίων, δείκτες πληρότητας & έτοιμων δωματίων',
      'card.hospitality.li2b': 'Κρατήσεις:',
      'card.hospitality.li2t': 'Κρατήσεις Direct, Booking.com & Airbnb με καρτέλες επισκεπτών',
      'card.hospitality.li3b': 'Προετοιμασίες:',
      'card.hospitality.li3t': 'Πίνακας καθαριότητας & συντήρησης με drag-and-drop',
      'card.realEstate.alt': 'Meridian Estates — ζωντανή οθόνη Επισκόπησης με μπάρες από αιτήματα ως κλεισίματα, δακτύλιο ανά περιοχή και δείκτες pipeline',
      'card.realEstate.open': 'Άνοιγμα του ζωντανού demo Meridian Estates',
      'card.realEstate.badge': 'Ακίνητα',
      'card.realEstate.swatch': 'Σκοτεινό · Κεχριμπαρί Χρυσό',
      'card.realEstate.desc': 'Μεσιτικό γραφείο οικιστικών & επαγγελματικών ακινήτων σε Ελλάδα και ΕΕ — παρακολουθήστε αξία pipeline €10,79M, γεωγραφική κατανομή και ταχύτητα συμφωνιών.',
      'card.realEstate.li1b': 'Πρώτη όψη Επισκόπησης:',
      'card.realEstate.li1t': 'Μπάρες χωνιού αιτημάτων-κλεισιμάτων, δακτύλιος χαρτοφυλακίου & δείκτες pipeline',
      'card.realEstate.li2b': 'Αγγελίες:',
      'card.realEstate.li2t': 'Διαδραστικός χάρτης OpenStreetMap χαρτοφυλακίου & καρτέλες ακινήτων',
      'card.realEstate.li3b': 'Αγοραστές & Υποδείξεις:',
      'card.realEstate.li3t': 'Εξέλιξη σταδίων & προγραμματισμένες υποδείξεις',
      'card.accounting.alt': 'Krono Advisory — ζωντανή οθόνη Επισκόπησης με μηνιαίες μπάρες συνδρομών και δείκτες ετοιμότητας συμμόρφωσης',
      'card.accounting.open': 'Άνοιγμα του ζωντανού demo Krono Advisory',
      'card.accounting.badge': 'Λογιστική',
      'card.accounting.swatch': 'Φωτεινό · Βασιλικό Βιολετί',
      'card.accounting.desc': 'Φορολογικές προθεσμίες, ετοιμότητα εγγράφων πελατών και μηνιαίες συνδρομές — δείτε την υγεία συμμόρφωσης και τις ροές συνδρομών πριν το πρώτο κλικ.',
      'card.accounting.li1b': 'Πρώτη όψη Επισκόπησης:',
      'card.accounting.li1t': '6μηνες μπάρες συνδρομών, δείκτες υποβολών & ετοιμότητας εγγράφων και πίνακας προθεσμιών',
      'card.accounting.li2b': 'Πελάτες:',
      'card.accounting.li2t': 'Νομικές μορφές (ΙΚΕ, ΑΕ, ΟΕ), φίλτρα VAT/AFM & κατάστασης εγγράφων',
      'card.accounting.li3b': 'Συνδρομές:',
      'card.accounting.li3t': 'Επαναλαμβανόμενη τιμολόγηση EUR & αναλυτικές γραμμές τιμολογίων',
      'card.fieldOps.alt': 'Helios Field Ops — ζωντανή οθόνη Επισκόπησης με μηνιαίες μπάρες SLA, δείκτες αποστολών και ζωντανό χάρτη εγκαταστάσεων',
      'card.fieldOps.open': 'Άνοιγμα του ζωντανού demo Helios Field Ops',
      'card.fieldOps.badge': 'Τεχνικά Συνεργεία',
      'card.fieldOps.swatch': 'Σκοτεινό · Ηλεκτρικό Κυανό',
      'card.fieldOps.desc': 'Τεχνικές αποστολές, ζωντανός χάρτης εγκαταστάσεων και συμβάσεις SLA — συνδυάστε μηνιαίες μπάρες απόδοσης SLA και δείκτες ακριβώς πάνω από τον χάρτη συνεργείων.',
      'card.fieldOps.li1b': 'Πρώτη όψη Επισκόπησης:',
      'card.fieldOps.li1t': 'Μπάρες ολοκλήρωσης SLA, δείκτες αποστολών, ζωντανός χάρτης & επείγουσα ουρά',
      'card.fieldOps.li2b': 'Εντολές Εργασίας:',
      'card.fieldOps.li2t': 'Αναθέσεις συνεργείων & ενημερώσεις κατάστασης πεδίου με ένα κλικ',
      'card.fieldOps.li3b': 'Συμβάσεις:',
      'card.fieldOps.li3t': 'SLA συντήρησης, πλήθος εγκαταστάσεων & παρακολούθηση ανανεώσεων',
      'card.commerce.alt': 'Veloce Commerce — ζωντανή οθόνη Επισκόπησης με καμπύλη εσόδων 30 ημερών, δείκτες εκτέλεσης και μπάρες παραγγελιών ανά κανάλι',
      'card.commerce.open': 'Άνοιγμα του ζωντανού demo Veloce Commerce',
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
      'promo.p': 'Κάθε χώρος εργασίας OneOs παραπάνω βασίζεται στον ίδιο καθαρό πυρήνα React + TypeScript. Οι ενότητες, τα δικαιώματα και οι διασυνδέσεις backend προσαρμόζονται στις ακριβείς ροές εργασίας σας — φιλοξενούμενο στον δικό σας διακομιστή.',
      'promo.cta': 'Δοκιμάστε Οποιοδήποτε Demo Παραπάνω ↑',
      'footer.copy': '© OneOs',
      'footer.disclaimer': 'Διαδραστικές στατικές παρουσιάσεις με δεδομένα δείγματος EUR — χωρίς backend ή πραγματικά στοιχεία πελατών.',
    },
    en: {
      'meta.title': 'OneOs — Live SMB Control Panel Demos',
      'meta.description': 'Explore 6 live, self-hosted OneOs operations control panels with executive Overview dashboards, charts, health gauges, dispatch maps, and EUR workflows.',
      'nav.demos': '{demos} Live Demos',
      'nav.langAria': 'Language',
      'nav.themeAria': 'Theme',
      'theme.system': 'System',
      'theme.light': 'Light',
      'theme.dark': 'Dark',
      'hero.eyebrow': 'Self-Hosted Operations Control Panels',
      'hero.h1': 'Command Your Business from the Very First Screen',
      'hero.desc1': 'OneOs is a control panel with a server of its own. Every demo opens directly onto an executive',
      'hero.descStrong': 'Overview',
      'hero.desc2': '— live KPIs, charts, health gauges, dispatch maps, and instant record drawers — self-hosted on your own infrastructure.',
      'hero.cta': 'Explore the {demos} Live Overviews ↓',
      'hero.ctaNote': '{lightDemos} Light + {darkDemos} Dark themes · EUR-ready · 100% interactive sample data',
      'hero.stat1': 'Industry Workspaces',
      'hero.stat2': 'Docker Compose Install',
      'hero.stat3': 'Modules in the Source',
      'val.1.title': 'Executive Overview First',
      'val.1.desc': 'Open straight to KPIs, bars, and live health gauges.',
      'val.2.title': 'Self-Hosted Docker',
      'val.2.desc': 'One Docker Compose install (app, Caddy, updater) on your own VPS or office server.',
      'val.3.title': 'HTTPS through Caddy',
      'val.3.desc': 'A public domain gets a certificate; otherwise a local one.',
      'val.4.title': 'Accounts & Permissions',
      'val.4.desc': 'Built-in login with page- and action-level access ticks.',
      'val.5.title': 'European SMB Ready',
      'val.5.desc': 'EUR (€) accounting, VAT/AFM workflows, and multi-channel ops.',
      'demos.h2': '{demos} Industries, {demos} Distinct Themes — Built Around the Overview',
      'demos.sub': 'Every preview below is a live capture of the app’s opening screen. Click any card to interact with real charts, filters, drawers, and drag-and-drop boards.',
      'card.pill': 'Overview',
      'card.cta': 'Explore Live Overview',
      'card.clinic.alt': 'Medora Clinic — live Overview dashboard with monthly billing bars and clinic health gauges',
      'card.clinic.open': 'Open Medora Clinic live demo',
      'card.clinic.badge': 'Healthcare',
      'card.clinic.swatch': 'Light · Emerald',
      'card.clinic.desc': 'Outpatient medical practice command center — spot today’s queue, 6-month collection bars, and clinic health gauges at a glance.',
      'card.clinic.li1b': 'Overview first view:',
      'card.clinic.li1t': 'Monthly billing bars, collection & queue gauges, and live check-in actions',
      'card.clinic.li2b': 'Appointments:',
      'card.clinic.li2t': 'Status filters, clinician schedule, and consultation details',
      'card.clinic.li3b': 'Patients & Billing:',
      'card.clinic.li3t': 'Searchable roster, clinical notes, and EUR receipts',
      'card.hospitality.alt': 'Aegean Stay Ops — live Overview dashboard with channel revenue bars, donut mix, and readiness gauges',
      'card.hospitality.open': 'Open Aegean Stay Ops live demo',
      'card.hospitality.badge': 'Hospitality',
      'card.hospitality.swatch': 'Light · Aegean Blue',
      'card.hospitality.desc': 'Boutique villa & apartment operations across Greek islands and Athens — monitor RevPAR, channel revenue, and room readiness in one view.',
      'card.hospitality.li1b': 'Overview first view:',
      'card.hospitality.li1t': 'Channel revenue bars, mix donut, occupancy & rooms-ready gauges',
      'card.hospitality.li2b': 'Bookings:',
      'card.hospitality.li2t': 'Direct, Booking.com & Airbnb reservations with guest drawers',
      'card.hospitality.li3b': 'Turnovers:',
      'card.hospitality.li3t': 'Drag-and-drop housekeeping & maintenance board',
      'card.realEstate.alt': 'Meridian Estates — live Overview dashboard with inquiries-to-closings funnel bars, regional donut, and pipeline gauges',
      'card.realEstate.open': 'Open Meridian Estates live demo',
      'card.realEstate.badge': 'Real Estate',
      'card.realEstate.swatch': 'Dark · Amber Gold',
      'card.realEstate.desc': 'Prime residential & commercial brokerage across Greece and EU partners — track €10.79M pipeline, regional split, and deal velocity immediately.',
      'card.realEstate.li1b': 'Overview first view:',
      'card.realEstate.li1t': 'Inquiries-to-closings bars, portfolio donut & pipeline health gauges',
      'card.realEstate.li2b': 'Listings:',
      'card.realEstate.li2t': 'Interactive OpenStreetMap portfolio & property drawers',
      'card.realEstate.li3b': 'Buyers & Viewings:',
      'card.realEstate.li3t': 'Stage progression & scheduled viewings',
      'card.accounting.alt': 'Krono Advisory — live Overview dashboard with monthly retainer bars and compliance readiness gauges',
      'card.accounting.open': 'Open Krono Advisory live demo',
      'card.accounting.badge': 'Accounting',
      'card.accounting.swatch': 'Light · Royal Violet',
      'card.accounting.desc': 'Statutory tax deadlines, client document readiness, and monthly retainers — see compliance health and retainer cashflow before the first click.',
      'card.accounting.li1b': 'Overview first view:',
      'card.accounting.li1t': '6-month retainer bars, filing & docs-ready gauges, and deadline table',
      'card.accounting.li2b': 'Clients:',
      'card.accounting.li2t': 'Legal regimes (IKE, SA, OE), VAT/AFM & doc-status filters',
      'card.accounting.li3b': 'Retainers:',
      'card.accounting.li3t': 'Recurring EUR billing & invoice line items',
      'card.fieldOps.alt': 'Helios Field Ops — live Overview dashboard with monthly SLA bars, dispatch gauges, and live site map',
      'card.fieldOps.open': 'Open Helios Field Ops live demo',
      'card.fieldOps.badge': 'Field Service',
      'card.fieldOps.swatch': 'Dark · Electric Cyan',
      'card.fieldOps.desc': 'Technical dispatch, live site map, and SLA contracts — pair monthly SLA performance bars and gauges right above your active crew map.',
      'card.fieldOps.li1b': 'Overview first view:',
      'card.fieldOps.li1t': 'SLA completion bars, dispatch gauges, live site map & urgent queue',
      'card.fieldOps.li2b': 'Work Orders:',
      'card.fieldOps.li2t': 'Crew assignments & one-click on-site status updates',
      'card.fieldOps.li3b': 'Contracts:',
      'card.fieldOps.li3t': 'Maintenance SLAs, site counts & renewal tracking',
      'card.commerce.alt': 'Veloce Commerce — live Overview dashboard with 30-day revenue curve, fulfilment gauges, and channel order bars',
      'card.commerce.open': 'Open Veloce Commerce live demo',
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
      'promo.p': 'Every OneOs workspace above runs on the same clean React + TypeScript core. The modules, permissions, and backend integrations adapt to your exact workflows — hosted on your own server.',
      'promo.cta': 'Try Any Demo Above ↑',
      'footer.copy': '© OneOs',
      'footer.disclaimer': 'Interactive static showcases with sample EUR data — no backend or real customer records.',
    },
  };

  // Newer sections keep their strings in landing-more.js (el, en), laid over these.
  const MORE = window.ONEOS_MORE || {};
  for (const lang of ['el', 'en']) Object.assign(TRANSLATIONS[lang], MORE[lang] || {});

  const FACT = /\{(demos|lightDemos|darkDemos)\}/g;
  // the counts already written in the page, until changelog.json is read
  let facts = Object.fromEntries([...document.querySelectorAll('[data-fact]')].map((el) => [el.dataset.fact, el.textContent]));
  window.oneosFacts = (read) => { facts = read; applyLanguage(readLang()); };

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
    // {demos} and the like come from changelog.json; until it is read, such a string is left out and the page's own text stays
    const dict = Object.fromEntries(Object.entries({ ...TRANSLATIONS.en, ...TRANSLATIONS[targetLang] })
      .map(([key, text]) => [key, text.replace(FACT, (hole, name) => facts[name] ?? hole)])
      .filter(([, text]) => !text.match(FACT)));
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
      if (key && typeof dict[key] === 'string') {
        el.textContent = dict[key];
      }
    }
    for (const el of document.querySelectorAll('[data-i18n-aria]')) {
      const key = el.dataset.i18nAria;
      if (key && typeof dict[key] === 'string') {
        el.setAttribute('aria-label', dict[key]);
      }
    }
    for (const el of document.querySelectorAll('[data-i18n-alt]')) {
      const key = el.dataset.i18nAlt;
      if (key && typeof dict[key] === 'string') el.setAttribute('alt', dict[key]);
    }
    for (const el of document.querySelectorAll('[data-i18n-title]')) {
      const key = el.dataset.i18nTitle;
      if (key && typeof dict[key] === 'string') el.setAttribute('title', dict[key]);
    }
    if (langSelect) langSelect.value = targetLang;
    root.classList?.remove('translating');
    window.oneosLang = targetLang;
    window.oneosT = (key) => (typeof dict[key] === 'string' ? dict[key] : key);
    document.dispatchEvent(new CustomEvent('oneos-lang', { detail: targetLang }));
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
