(() => {
  const THEME_KEY = 'oneos-landing-theme';
  const VALID_THEMES = new Set(['system', 'light', 'dark']);
  const LANG_KEY = 'oneos-landing-lang';
  const VALID_LANGS = new Set(['de', 'en']);

  const TRANSLATIONS = {
    de: {
      'meta.title': 'OneOs — Ihr Unternehmen auf einem Bildschirm, auf Ihrem eigenen Server',
      'meta.description': 'Eine Steuerzentrale für Ihr Unternehmen, auf Ihrem eigenen Server. Testen Sie die Demos. Wir richten sie für Sie ein und kümmern uns darum.',
      'nav.demos': 'Demos',
      'nav.langAria': 'Sprache',
      'nav.themeAria': 'Design',
      'theme.system': 'System',
      'theme.light': 'Hell',
      'theme.dark': 'Dunkel',
      'hero.h1': 'Ihr Unternehmen auf einem Bildschirm.',
      'hero.h1b': 'Auf Ihrem eigenen Server.',
      'hero.desc': 'OneOs bringt die Zahlen aus den Programmen, die Sie schon nutzen, auf einen Bildschirm: Zahlungen, Buchungen, Bestellungen. Wählen und kombinieren Sie, was Ihr Betrieb braucht. Wir installieren es, binden es an und kümmern uns darum.',
      'demos.h2': 'Beispiele für Seiten, die wir für Sie bauen können',
      'demos.sub': 'Erfundene Daten. Diese Seiten gehören nicht zum Standardprogramm: Jede wird eigens gebaut und angeboten. Die Demos sind auf Englisch; das Programm gibt es auf Deutsch und Englisch, wählbar bei der Installation.',
      'card.cta': 'Demo öffnen',
      'card.clinic.alt': 'Medora Clinic — Ansicht „Today“ mit Kennzahlen, Terminbalken je Tag und monatlichen Abrechnungsbalken',
      'card.clinic.open': 'Live-Demo Medora Clinic öffnen',
      'card.clinic.badge': 'Gesundheit',
      'card.clinic.desc': 'Die heutige Warteschlange, Termine und Abrechnung.',
      'card.hospitality.alt': 'Aegean Stay Ops — Übersicht mit Kennzahlen, Ankunftsbalken je Tag, Umsatzbalken je Kanal und Ringdiagramm',
      'card.hospitality.open': 'Live-Demo Aegean Stay Ops öffnen',
      'card.hospitality.badge': 'Gastgewerbe',
      'card.hospitality.desc': 'Buchungen, Reinigung und Umsatz für Zimmer und Villen.',
      'card.realEstate.alt': 'Meridian Estates — Übersicht mit Kennzahlen, Besichtigungsbalken je Tag, Balken von der Anfrage bis zum Abschluss und Ringdiagramm nach Region',
      'card.realEstate.open': 'Live-Demo Meridian Estates öffnen',
      'card.realEstate.badge': 'Immobilien',
      'card.realEstate.desc': 'Objekte, Kaufinteressenten und Besichtigungen.',
      'card.accounting.alt': 'Krono Advisory — Fristenansicht mit Einreichungen nach Fälligkeit und monatlichen Honorarbalken',
      'card.accounting.open': 'Live-Demo Krono Advisory öffnen',
      'card.accounting.badge': 'Buchhaltung',
      'card.accounting.desc': 'Fristen, Mandantenunterlagen und Pauschalhonorare.',
      'card.fieldOps.alt': 'Helios Field Ops — Einsatzplanung mit Aufträgen je Tag und monatlichen SLA-Balken',
      'card.fieldOps.open': 'Live-Demo Helios Field Ops öffnen',
      'card.fieldOps.badge': 'Außendienst',
      'card.fieldOps.desc': 'Aufträge, Teams und eine Karte der Standorte.',
      'card.commerce.alt': 'Veloce Commerce — Übersicht mit Kennzahlen, Bestellbalken je Tag und 30-Tage-Umsatzkurve',
      'card.commerce.open': 'Live-Demo Veloce Commerce öffnen',
      'card.commerce.badge': 'Onlinehandel',
      'card.commerce.desc': 'Bestellungen, Lager und Umsatz.',
    },
    en: {
      'meta.title': 'OneOs — your business on one screen, on your own server',
      'meta.description': 'A control panel for your business, on your own server. Try the demos. We set it up and look after it.',
      'nav.demos': 'Demos',
      'nav.langAria': 'Language',
      'nav.themeAria': 'Theme',
      'theme.system': 'System',
      'theme.light': 'Light',
      'theme.dark': 'Dark',
      'hero.h1': 'Your business on one screen.',
      'hero.h1b': 'On your own server.',
      'hero.desc': 'OneOs puts the numbers from the tools you already use on one screen: payments, bookings, orders. Mix and match what your business needs. We install it, connect it and look after it.',
      'demos.h2': 'Examples of pages we can build for you',
      'demos.sub': 'Made-up data. These pages are not in the standard program: each is built and quoted separately. The demos are in English; the program comes in English and German, chosen when it is installed.',
      'card.cta': 'Open the demo',
      'card.clinic.alt': 'Medora Clinic — live Today dashboard with key figures, appointments-by-day bars, and monthly billing bars',
      'card.clinic.open': 'Open Medora Clinic live demo',
      'card.clinic.badge': 'Healthcare',
      'card.clinic.desc': 'Today\'s queue, appointments and billing.',
      'card.hospitality.alt': 'Aegean Stay Ops — live Overview dashboard with key figures, arrivals-by-day bars, channel revenue bars, and donut mix',
      'card.hospitality.open': 'Open Aegean Stay Ops live demo',
      'card.hospitality.badge': 'Hospitality',
      'card.hospitality.desc': 'Bookings, cleaning and revenue for rooms and villas.',
      'card.realEstate.alt': 'Meridian Estates — live Overview dashboard with key figures, viewings-by-day bars, inquiries-to-closings bars, and regional donut',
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
      'card.commerce.alt': 'Veloce Commerce — live Overview dashboard with key figures, orders-by-day bars, and 30-day revenue curve',
      'card.commerce.open': 'Open Veloce Commerce live demo',
      'card.commerce.badge': 'E-Commerce',
      'card.commerce.desc': 'Orders, stock and revenue.',
    },
  };

  // Newer sections keep their strings in landing-more.js (de, en), laid over these.
  const MORE = window.ONEOS_MORE || {};
  for (const lang of ['de', 'en']) Object.assign(TRANSLATIONS[lang], MORE[lang] || {});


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
      return saved && VALID_LANGS.has(saved) ? saved : 'en';
    } catch {
      return 'en';
    }
  }

  function applyLanguage(lang) {
    const targetLang = VALID_LANGS.has(lang) ? lang : 'en';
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

  // Section links scroll without adding #section to the address; their href still serves visitors without scripts. CSS decides
  // how the page scrolls (smooth, or not under reduced motion) and keeps the target clear of the header.
  for (const link of document.querySelectorAll('a[href^="#"]')) {
    link.addEventListener('click', (e) => {
      const target = document.getElementById(link.getAttribute('href').slice(1));
      if (!target || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      // keyboard users carry on from the section, as after following a # link
      if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
      target.scrollIntoView();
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
