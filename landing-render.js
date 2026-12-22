// The markup of the licence matrix, the spec list and the screen tour, written once: preview.js puts it in the page, and
// scripts/landing-text.mjs writes it into index.html for visitors without scripts. `t(key)` gives a string of the page's language.
(() => {
  const HEIGHT = { 1440: 900, 1024: 768, 390: 844 }; // the screenshot viewports of scripts/capture-screens.mjs
  const esc = (v) => String(v).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

  const matrixCell = (yes, t) => `<span aria-hidden="true" class="${yes ? 'mx-y' : 'mx-n'}">${yes ? '✓' : '—'}</span><span class="visually-hidden">${esc(t(yes ? 'mx.yes' : 'mx.no'))}</span>`;

  function spec(f, t, lang) {
    const nf = new Intl.NumberFormat(lang);
    const rows = [
      ['spec.version', `v${f.version}`], ['spec.node', f.node], ['spec.deps', nf.format(f.runtimeDependencies)], ['spec.modules', nf.format(f.modules)],
      ['spec.demos', nf.format(f.demos)], ['spec.releases', nf.format(f.releases)], ['spec.unit', nf.format(f.unitTestFiles)], ['spec.browser', nf.format(f.browserSpecFiles)],
    ];
    return rows.map(([key, value]) => `<div><dt>${esc(t(key))}</dt><dd>${esc(value)}</dd></div>`).join('');
  }

  /** One row for each of `pages`, with the screenshots of `screens` (screens/manifest.json) in `theme`. */
  function tour({ demo, name, pages, screens, theme, t }) {
    const find = (page, width) => screens?.find((s) => s.demo === demo && s.page === page && s.theme === theme && s.width === width);
    const shot = (entry, kind) => {
      const alt = t('tour.alt').replace('{demo}', name).replace('{page}', entry.title || entry.page).replace('{theme}', t(`theme.${entry.theme}`).toLowerCase()).replace('{width}', String(entry.width));
      return `<figure class="shot ${kind}"><img src="./screens/${esc(entry.file)}" width="${entry.width}" height="${HEIGHT[entry.width]}" alt="${esc(alt)}" loading="lazy" decoding="async"><figcaption>${esc(t(`tour.${kind}`))}</figcaption></figure>`;
    };
    return pages.map((page) => {
      const desk = find(page, 1440);
      const phone = find(page, 390);
      const label = desk?.title || phone?.title || page.replace(/^.*?-/, '').replace(/^\w/, (c) => c.toUpperCase());
      const shots = (desk ? shot(desk, 'desktop') : '') + (phone ? shot(phone, 'phone') : '');
      const title = page === 'prefs' ? `<h3>${esc(t('tp.prefsTitle'))}</h3>` : `<h3 lang="en">${esc(label)}</h3>`;
      return `<li class="tour-row"><div class="tour-text">${title}<p>${esc(t(page === 'prefs' ? 'tp.prefs' : `tp.${page}`))}</p></div>`
        + (shots ? `<div class="tour-shots">${shots}</div>` : `<p class="fine">${esc(t('tour.noimg'))}</p>`) + '</li>';
    }).join('');
  }

  window.oneosRender = { HEIGHT, matrixCell, spec, tour };
})();
