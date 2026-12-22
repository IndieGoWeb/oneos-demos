// The sales sections: live preview, screen tour, offer (prices, seller), spec list and changelog.
// Everything it shows comes from files beside the page: changelog.json (scripts/build-changelog.mjs), offer.json (the owner's),
// screens/manifest.json (scripts/capture-screens.mjs) and each built demo's settings.json. It sets no cookies and sends nothing anywhere.
(() => {
  // each demo's name and pages, read from the settings.json its build serves (which demos there are is the page's own tabs)
  const DEMOS = {};
  const PAGES = {};
  const { HEIGHT, matrixCell, spec, tour } = window.oneosRender;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const t = (key) => (window.oneosT ? window.oneosT(key) : key);
  const el = (tag, attrs = {}, ...kids) => {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) if (v != null) node.setAttribute(k, v);
    node.append(...kids);
    return node;
  };
  const lang = () => window.oneosLang || 'el';
  const theme = () => document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
  const getJson = (url) => fetch(url, { cache: 'no-cache' }).then((r) => (r.ok ? r.json() : null)).catch(() => null);

  let data = null; // changelog.json
  let offer = null;
  let screens = null; // screens/manifest.json
  const renderers = []; // run again when the language changes

  // ---- spec list and changelog ----
  function renderSpec() {
    const list = $('#spec');
    if (!list || !data) return;
    const f = data.facts;
    const nf = new Intl.NumberFormat(lang());
    for (const node of $$('[data-fact]')) if (f[node.dataset.fact] != null) node.textContent = nf.format(f[node.dataset.fact]);
    list.innerHTML = spec(f, t, lang());
  }
  renderers.push(renderSpec);

  function renderChangelog() {
    const main = $('#changelog-list');
    const old = $('#changelog-old-list');
    if (!main || !old) return;
    if (!data) { main.replaceChildren(el('li', {}, t('chg.error'))); return; }
    const fmt = new Intl.DateTimeFormat(lang(), { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
    const item = (r) => el('li', {}, el('h3', {}, el('span', { class: 'ver' }, `v${r.version}`), ' ',
      r.date ? el('time', { datetime: r.date }, fmt.format(new Date(`${r.date}T00:00:00Z`))) : el('span', {}, t('chg.nodate'))), el('p', { lang: 'en' }, r.notes));
    main.replaceChildren(...data.releases.slice(0, 5).map(item));
    old.replaceChildren(...data.releases.slice(5).map(item));
    $('#changelog-older').hidden = data.releases.length <= 5;
  }
  renderers.push(renderChangelog);

  // ---- offer: prices, buy buttons, seller; never a price the owner has not set ----
  const httpsUrl = (u) => { try { return new URL(u).protocol === 'https:' ? u : null; } catch { return null; } };
  const currencyOk = (c) => typeof c === 'string' && /^[A-Z]{3}$/.test(c);
  function renderOffer() {
    const tiers = offer?.tiers ?? {};
    const money = (tier) => {
      const p = tiers[tier]?.price;
      if (typeof p !== 'number' || !Number.isFinite(p) || p < 0 || !currencyOk(offer?.currency)) return null;
      try { return new Intl.NumberFormat(lang(), { style: 'currency', currency: offer.currency, maximumFractionDigits: 0 }).format(p); } catch { return null; }
    };
    let anyPrice = false;
    for (const node of $$('[data-price]')) {
      const shown = money(node.dataset.price);
      anyPrice ||= shown != null;
      node.textContent = shown ?? t('price.later');
      node.classList.toggle('later', shown == null);
    }
    for (const buy of $$('[data-checkout]')) {
      const tier = buy.closest('.tier')?.querySelector('[data-price]')?.dataset.price;
      const url = httpsUrl(tiers[tier]?.checkoutUrl) ?? httpsUrl(offer?.checkoutUrl);
      const show = Boolean(url && money(tier));
      buy.hidden = !show;
      if (show) buy.href = url;
    }
    const status = $('#sales-status');
    const open = anyPrice && Boolean(httpsUrl(offer?.checkoutUrl) || Object.values(tiers).some((x) => httpsUrl(x?.checkoutUrl)));
    status.hidden = open;
    status.textContent = open ? '' : t('sales.closed');
    // seller block: only what the owner filled in
    const s = offer?.seller;
    const lines = typeof s === 'string' ? [s] : s && typeof s === 'object' ? [s.name, s.address, s.registration, s.vat].filter((x) => typeof x === 'string' && x) : [];
    const mail = typeof offer?.contactEmail === 'string' && /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(offer.contactEmail) ? offer.contactEmail : null;
    $('#seller').hidden = !lines.length && !mail;
    $('#seller-text').textContent = lines.join(' · ');
    const a = $('#seller-mail');
    a.hidden = !mail;
    if (mail) { a.href = `mailto:${mail}`; a.textContent = mail; }
  }
  renderers.push(renderOffer);

  function renderMatrix() {
    for (const cell of $$('td[data-mx]')) cell.innerHTML = matrixCell(cell.dataset.mx === 'y', t);
  }
  renderers.push(renderMatrix);

  // ---- screen tour ----
  let tourDemo = 'clinic';
  function renderTour() {
    const list = $('#tour-list');
    if (!list) return;
    const pdf = $('#tour-pdf');
    if (pdf) { pdf.href = `./pdf/${tourDemo}.pdf`; pdf.textContent = `${t('tour.pdf')}: ${DEMOS[tourDemo]}`; }
    for (const b of $$('#tour-tabs [data-demo]')) b.setAttribute('aria-pressed', String(b.dataset.demo === tourDemo));
    list.innerHTML = tour({ demo: tourDemo, name: DEMOS[tourDemo], pages: PAGES[tourDemo] ?? [], screens, theme: theme(), t });
  }
  renderers.push(renderTour);
  for (const b of $$('#tour-tabs [data-demo]')) b.addEventListener('click', () => { tourDemo = b.dataset.demo; renderTour(); });
  new MutationObserver(renderTour).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

  // ---- live preview: write the demo's own browser storage, then reload its frame ----
  // Map tiles come from OpenStreetMap, which then sees the visitor's IP address, so none is asked for before "Load the map".
  // Field Ops opens on a map, so it is not loaded until then; a map page reached inside another demo stays blank. Not stored.
  const MAP_FIRST = 'field-ops';
  let maps = false;
  const pv = {
    demo: 'clinic', size: 1440, theme: null, accent: null, style: null,
    frame: $('#pv-frame'), stage: $('#pv-stage'), box: $('#pv-frame-box'), map: $('#pv-map'), note: $('#pv-note'), usable: true, foreign: false,
  };
  const baseOf = (demo) => new URL(`./${demo}/`, location.href).pathname; // the demo's build base path, which it adds to its storage keys
  const keyOf = (name, demo) => `${name}:${baseOf(demo)}`;
  const parse = (raw) => { try { return JSON.parse(raw); } catch { return undefined; } };

  /** The same rule as saveStored in src/ui/stored.ts: never write over data of a newer version; keep a copy of an old one. */
  function save(key, make, version) {
    const had = localStorage.getItem(key);
    let current = {};
    if (had !== null) {
      const rec = parse(had);
      const v = rec && typeof rec === 'object' && !Array.isArray(rec) ? rec.v : null;
      const isCurrent = v === version;
      const isOld = v === undefined || (typeof v === 'number' && v > 0 && v < version);
      if (rec === null || typeof rec !== 'object' || Array.isArray(rec) || (!isCurrent && !isOld)) return false;
      if (isOld) {
        const copy = `${key}.v${v ?? 0}`;
        if (localStorage.getItem(copy) === null) localStorage.setItem(copy, had);
      }
      current = rec;
    }
    localStorage.setItem(key, JSON.stringify(make(current)));
    return true;
  }

  function writeChoices({ clear = false } = {}) {
    const cfg = data.preview;
    const demo = pv.demo;
    let ok = true;
    const wantsPrefs = clear || pv.theme || pv.accent;
    if (wantsPrefs) {
      ok = save(keyOf(cfg.prefsKey, demo), (rec) => {
        const next = { ...rec, v: cfg.prefsVersion };
        if (clear) { delete next.theme; delete next.accent; }
        if (pv.theme) next.theme = pv.theme;
        if (pv.accent) next.accent = pv.accent;
        return next;
      }, cfg.prefsVersion) && ok;
    }
    const chart = cfg.charts[demo];
    if ((clear || pv.style) && chart) {
      ok = save(keyOf(cfg.chartKey, demo), (rec) => {
        const styles = { ...(rec.styles && typeof rec.styles === 'object' ? rec.styles : {}) };
        if (clear) delete styles[chart];
        if (pv.style) styles[chart] = pv.style;
        return { ...rec, v: cfg.chartVersion, styles };
      }, cfg.chartVersion) && ok;
    }
    return ok;
  }

  function say(key) { pv.note.textContent = key ? t(key) : ''; }

  const mapOn = () => { try { return Boolean(pv.frame.contentDocument.querySelector('.leaflet-container')); } catch { return false; } };
  function mapNotice() { pv.map.hidden = maps || !(pv.demo === MAP_FIRST || mapOn()); }

  function holdMaps() {
    let doc = null;
    try { doc = pv.frame.contentDocument; } catch { return; }
    if (maps || !doc?.body || doc.location.protocol === 'about:') return;
    const csp = doc.createElement('meta'); // applies to what the page loads from now on
    csp.httpEquiv = 'Content-Security-Policy';
    csp.content = "img-src 'self' data: blob:";
    doc.head.append(csp);
    new MutationObserver(mapNotice).observe(doc.body, { childList: true, subtree: true });
    mapNotice();
  }

  function load({ reload }) {
    $('#pv-open').href = `./${pv.demo}/`;
    const held = !maps && pv.demo === MAP_FIRST;
    pv.box.hidden = held;
    mapNotice();
    if (held) { pv.frame.src = 'about:blank'; return; }
    // a reload keeps the demo's page, except a map page whose tiles would load before they can be held back
    if (!maps && mapOn()) reload = false;
    const url = `./${pv.demo}/`;
    if (reload && pv.frame.src.endsWith(`/${pv.demo}/`)) {
      try { pv.frame.contentWindow.location.reload(); return; } catch { /* cross-origin: set the address instead */ }
    }
    pv.frame.src = url;
  }

  function sync() {
    for (const b of $$('.pv [data-demo]')) b.setAttribute('aria-pressed', String(b.dataset.demo === pv.demo));
    for (const b of $$('.pv [data-theme-pick]')) b.setAttribute('aria-pressed', String(b.dataset.themePick === pv.theme));
    for (const b of $$('.pv [data-size]')) b.setAttribute('aria-pressed', String(Number(b.dataset.size) === pv.size));
    for (const b of $$('.pv [data-accent]')) b.setAttribute('aria-pressed', String(b.dataset.accent === pv.accent));
    for (const b of $$('.pv [data-style]')) b.setAttribute('aria-pressed', String(b.dataset.style === pv.style));
    for (const b of $$('.pv .chip, .pv .swatch-btn')) if (!b.matches('[data-demo], [data-size], #pv-open, #pv-map-load')) b.disabled = !pv.usable;
  }

  function changed() {
    if (!pv.usable) return;
    let ok = false;
    try { ok = writeChoices(); } catch { pv.usable = false; }
    pv.foreign = !ok && pv.usable;
    say(pv.usable ? (pv.foreign ? 'preview.foreign' : '') : 'preview.noStorage');
    load({ reload: true });
    sync();
  }

  function fit() {
    const w = pv.size;
    const h = HEIGHT[w];
    const scale = Math.min(1, pv.stage.clientWidth / w);
    pv.frame.style.width = `${w}px`;
    pv.frame.style.height = `${h}px`;
    pv.frame.style.transform = `scale(${scale})`;
    pv.box.style.width = `${Math.round(w * scale)}px`;
    pv.box.style.height = `${Math.round(h * scale)}px`;
  }

  function renderPreviewChips() {
    const cfg = data.preview;
    $('#pv-accents').replaceChildren(...cfg.accents.map((hex, i) => {
      const name = t(`accent.${i}`);
      const b = el('button', { type: 'button', class: 'swatch-btn', 'data-accent': hex, 'aria-pressed': String(pv.accent === hex), 'aria-label': `${name} ${hex}`, title: `${name} ${hex}` }, el('i', { style: `background:${hex}`, 'aria-hidden': 'true' }));
      b.disabled = !pv.usable;
      return b;
    }));
    $('#pv-styles').replaceChildren(...cfg.styles.map((s) => {
      const b = el('button', { type: 'button', class: 'chip', 'data-style': s.id, 'aria-pressed': String(pv.style === s.id) }, t(`style.${s.id}`));
      b.disabled = !pv.usable;
      return b;
    }));
  }
  renderers.push(() => { if (data) renderPreviewChips(); });

  function initPreview() {
    if (!pv.frame || !data) return;
    try { localStorage.getItem('oneos-landing-lang'); } catch { pv.usable = false; say('preview.noStorage'); }
    renderPreviewChips();
    $('.pv').addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (!b || b.disabled) return;
      if (b.id === 'pv-map-load') { maps = true; load({ reload: true }); return; }
      if (b.dataset.demo) { pv.demo = b.dataset.demo; changedDemo(); return; }
      if (b.dataset.size) { pv.size = Number(b.dataset.size); fit(); sync(); return; }
      if (b.dataset.themePick) pv.theme = b.dataset.themePick;
      else if (b.dataset.accent) pv.accent = b.dataset.accent;
      else if (b.dataset.style) pv.style = b.dataset.style;
      else if (b.id === 'pv-reset') {
        pv.theme = pv.accent = pv.style = null;
        try { writeChoices({ clear: true }); } catch { pv.usable = false; }
        say(pv.usable ? '' : 'preview.noStorage');
        load({ reload: true });
        sync();
        return;
      } else return;
      changed();
    });
    function changedDemo() {
      // choices stay on while you move between demos; each demo keeps its own saved copy
      let ok = true;
      if (pv.usable) { try { ok = writeChoices(); } catch { pv.usable = false; } }
      say(pv.usable ? (ok ? '' : 'preview.foreign') : 'preview.noStorage');
      load({ reload: false });
      sync();
    }
    new ResizeObserver(fit).observe(pv.stage);
    pv.frame.addEventListener('load', holdMaps);
    // a frame from another origin cannot be reached: the controls could not change it
    pv.frame.addEventListener('load', () => {
      try { void pv.frame.contentWindow.localStorage; } catch { pv.usable = false; say('preview.noStorage'); sync(); }
    });
    if (pv.usable) { try { writeChoices(); } catch { pv.usable = false; say('preview.noStorage'); } }
    fit();
    sync();
    load({ reload: false });
  }

  function renderAll() { for (const r of renderers) r(); }
  document.addEventListener('oneos-lang', renderAll);

  const readDemos = Promise.all($$('#tour-tabs [data-demo]').map(async ({ dataset: { demo } }) => {
    const settings = await getJson(`./${demo}/settings.json`);
    DEMOS[demo] = settings?.name ?? demo;
    PAGES[demo] = (settings?.nav ?? []).flatMap(([, ids]) => ids);
  }));

  Promise.all([getJson('./changelog.json'), getJson('./offer.json'), getJson('./screens/manifest.json'), readDemos]).then(([d, o, s]) => {
    data = d;
    offer = o;
    screens = Array.isArray(s) ? s : null;
    if (data) window.oneosFacts(data.facts); // fills the counts in the strings, then renders (oneos-lang)
    if (data) initPreview();
    else { const pvEl = $('.pv'); if (pvEl) pvEl.hidden = true; renderAll(); }
  });
})();
