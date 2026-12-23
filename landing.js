(() => {
  const THEME_KEY = 'oneos-landing-theme';
  const VALID_THEMES = new Set(['system', 'light', 'dark']);
  const LANG_KEY = 'oneos-landing-lang';
  const VALID_LANGS = new Set(['el', 'en']);

  const TRANSLATIONS = {
    el: {
      'meta.title': 'OneOs — η επιχείρησή σας σε μία οθόνη, στον δικό σας server',
      'meta.description': 'Πίνακας ελέγχου για την επιχείρησή σας, στον δικό σας server. Δοκιμάστε τα demos. Τον στήνουμε εμείς ή παίρνετε το κιτ.',
      'nav.demos': 'Demos',
      'nav.langAria': 'Γλώσσα',
      'nav.themeAria': 'Θέμα',
      'theme.system': 'Σύστημα',
      'theme.light': 'Φωτεινό',
      'theme.dark': 'Σκοτεινό',
      'hero.h1': 'Η επιχείρησή σας σε μία οθόνη.',
      'hero.h1b': 'Στον δικό σας server.',
      'hero.desc': 'Το OneOs είναι πρόγραμμα για την καθημερινή δουλειά: ραντεβού ή παραγγελίες, χρήματα και όσα θέλουν προσοχή. Με την εγκατάσταση, το συνδέουμε με τα συστήματά σας και το στήνουμε εμείς.',
      'demos.h2': 'Βρείτε το πιο κοντινό στη δουλειά σας',
      'demos.sub': 'Παραδείγματα με φανταστικά δεδομένα. Τα demos και το πρόγραμμα είναι στα αγγλικά· με την εγκατάσταση το παραλαμβάνετε στα ελληνικά.',
      'card.cta': 'Άνοιγμα demo',
      'card.clinic.alt': 'Medora Clinic — ζωντανή οθόνη Επισκόπησης με μηνιαίες μπάρες χρέωσης και δείκτες υγείας της κλινικής',
      'card.clinic.open': 'Άνοιγμα του ζωντανού demo Medora Clinic',
      'card.clinic.badge': 'Υγεία',
      'card.clinic.desc': 'Η σημερινή σειρά αναμονής, ραντεβού και χρεώσεις.',
      'card.hospitality.alt': 'Aegean Stay Ops — ζωντανή οθόνη Επισκόπησης με μπάρες εσόδων ανά κανάλι, γράφημα μεριδίων και δείκτες ετοιμότητας',
      'card.hospitality.open': 'Άνοιγμα του ζωντανού demo Aegean Stay Ops',
      'card.hospitality.badge': 'Φιλοξενία',
      'card.hospitality.desc': 'Κρατήσεις, καθαριότητα και έσοδα για δωμάτια και βίλες.',
      'card.realEstate.alt': 'Meridian Estates — ζωντανή οθόνη Επισκόπησης με μπάρες από αιτήματα ως κλεισίματα, δακτύλιο ανά περιοχή και δείκτες pipeline',
      'card.realEstate.open': 'Άνοιγμα του ζωντανού demo Meridian Estates',
      'card.realEstate.badge': 'Ακίνητα',
      'card.realEstate.desc': 'Ακίνητα, αγοραστές και υποδείξεις.',
      'card.accounting.alt': 'Krono Advisory — οθόνη προθεσμιών με γράφημα υποβολών ανά ημέρα και μπάρες συνδρομών',
      'card.accounting.open': 'Άνοιγμα του ζωντανού demo Krono Advisory',
      'card.accounting.badge': 'Λογιστική',
      'card.accounting.desc': 'Προθεσμίες, έγγραφα πελατών και πάγιες αμοιβές.',
      'card.fieldOps.alt': 'Helios Field Ops — οθόνη αποστολών με γράφημα εργασιών ανά ημέρα και μηνιαίες μπάρες SLA',
      'card.fieldOps.open': 'Άνοιγμα του ζωντανού demo Helios Field Ops',
      'card.fieldOps.badge': 'Τεχνικά Συνεργεία',
      'card.fieldOps.desc': 'Εργασίες, συνεργεία και χάρτης εγκαταστάσεων.',
      'card.commerce.alt': 'Veloce Commerce — ζωντανή οθόνη Επισκόπησης με καμπύλη εσόδων 30 ημερών, δείκτες εκτέλεσης και μπάρες παραγγελιών ανά κανάλι',
      'card.commerce.open': 'Άνοιγμα του ζωντανού demo Veloce Commerce',
      'card.commerce.badge': 'Ηλεκτρονικό Εμπόριο',
      'card.commerce.desc': 'Παραγγελίες, απόθεμα και έσοδα.',
    },
    en: {
      'meta.title': 'OneOs — your business on one screen, on your own server',
      'meta.description': 'A control panel for your business, on your own server. Try the demos. We set it up for you, or you take the kit.',
      'nav.demos': 'Demos',
      'nav.langAria': 'Language',
      'nav.themeAria': 'Theme',
      'theme.system': 'System',
      'theme.light': 'Light',
      'theme.dark': 'Dark',
      'hero.h1': 'Your business on one screen.',
      'hero.h1b': 'On your own server.',
      'hero.desc': 'OneOs is software for your daily work: appointments or orders, money, and what needs attention. With our set-up, we connect it to your systems and install it for you.',
      'demos.h2': 'Find the one closest to your business',
      'demos.sub': 'Examples with made-up data. The demos and the program are in English; with our set-up you get it in Greek.',
      'card.cta': 'Open the demo',
      'card.clinic.alt': 'Medora Clinic — live Overview dashboard with monthly billing bars and clinic health gauges',
      'card.clinic.open': 'Open Medora Clinic live demo',
      'card.clinic.badge': 'Healthcare',
      'card.clinic.desc': 'Today\'s queue, appointments and billing.',
      'card.hospitality.alt': 'Aegean Stay Ops — live Overview dashboard with channel revenue bars, donut mix, and readiness gauges',
      'card.hospitality.open': 'Open Aegean Stay Ops live demo',
      'card.hospitality.badge': 'Hospitality',
      'card.hospitality.desc': 'Bookings, cleaning and revenue for rooms and villas.',
      'card.realEstate.alt': 'Meridian Estates — live Overview dashboard with inquiries-to-closings funnel bars, regional donut, and pipeline gauges',
      'card.realEstate.open': 'Open Meridian Estates live demo',
      'card.realEstate.badge': 'Real Estate',
      'card.realEstate.desc': 'Listings, buyers and viewings.',
      'card.accounting.alt': 'Krono Advisory — deadlines screen with filings by due date and monthly retainer bars',
      'card.accounting.open': 'Open Krono Advisory live demo',
      'card.accounting.badge': 'Accounting',
      'card.accounting.desc': 'Deadlines, client documents and retainers.',
      'card.fieldOps.alt': 'Helios Field Ops — dispatch screen with jobs by day and monthly SLA bars',
      'card.fieldOps.open': 'Open Helios Field Ops live demo',
      'card.fieldOps.badge': 'Field Service',
      'card.fieldOps.desc': 'Jobs, crews and a map of sites.',
      'card.commerce.alt': 'Veloce Commerce — live Overview dashboard with 30-day revenue curve, fulfilment gauges, and channel order bars',
      'card.commerce.open': 'Open Veloce Commerce live demo',
      'card.commerce.badge': 'E-Commerce',
      'card.commerce.desc': 'Orders, stock and revenue.',
    },
  };

  // Newer sections keep their strings in landing-more.js (el, en), laid over these.
  const MORE = window.ONEOS_MORE || {};
  for (const lang of ['el', 'en']) Object.assign(TRANSLATIONS[lang], MORE[lang] || {});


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
    const dict = { ...TRANSLATIONS.en, ...TRANSLATIONS[targetLang] };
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
