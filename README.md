# OneOs Live Demos

Interactive static showcases for **OneOs**.

| Demo | Industry | Theme | Live URL |
| --- | --- | --- | --- |
| Medora Clinic | Healthcare | Light · Emerald | ./clinic/ |
| Aegean Stay Ops | Hospitality | Light · Aegean Blue | ./hospitality/ |
| Meridian Estates | Real Estate | Dark · Amber Gold | ./real-estate/ |
| Krono Advisory | Accounting | Light · Royal Violet | ./accounting/ |
| Helios Field Ops | Field Service | Dark · Electric Cyan | ./field-ops/ |
| Veloce Commerce | E-Commerce | Dark · Vivid Rose | ./commerce/ |


## The sales page

`index.html` with `landing.css`, `landing.js` (Greek and English switching), `landing-more.js` (the sales strings, Greek and English; keep both in step), `landing-render.js` (the markup of the licence matrix, spec list and screen tour) and `preview.js` (live preview, screen tour, offer, spec list, changelog). No cookies, no trackers. The only third party is OpenStreetMap (map tiles), and only after a click: in the live preview Field Ops is not loaded before "Load the map", and a map page reached inside another demo stays blank until then (`preview.js`; `npm run check:landing`). A demo opened on its own, and the screenshot and PDF capture, load tiles as any copy does.

| File | Made by | Holds |
|---|---|---|
| `changelog.json` | `node scripts/build-changelog.mjs` (also run by `scripts/build-demos.mjs`) | Public release notes from `docs/notes-*.txt` (dates from `docs/releases.md`; versions above `src/version.ts` are left out), facts counted from the repository, and what the live preview writes into the demos' storage (accent presets, chart styles and ids, storage versions), read from `src/prefs.ts`, `src/demo/story.tsx` and `src/ui/styleChoice.ts` |
| `screens/` | `node scripts/capture-screens.mjs` | Screenshots and `manifest.json` for the screen tour. Without them the tour shows its lines only |
| `offer.json` | **the owner** | Everything about money and the seller (below) |
| `pdf/` | `npm run pdfs` (after `npm run screens`) | One forwardable PDF per demo from the 1440 light screens; `scripts/build-demos.mjs` copies it to `site/pdf/` and the tour links it. Each page's footer shows `siteUrl` and `contactEmail` from `offer.json` when set, so run it again after setting them |

Text is written once, in `landing.js` and `landing-more.js`. What `index.html` shows before and without its scripts (texts, labels, title, description, noscript, prices from `offer.json`, and for visitors without scripts the licence matrix, spec list and screen tour, from `screens/manifest.json` and each demo's `settings.json`) is written from those strings by `scripts/landing-text.mjs`, which `build-demos.mjs` runs: after a change to a string or to `offer.json` it rewrites the file and fails, so commit the result and build again (`tests/landing-text.test.ts` checks the same). Counts are never typed into the strings: write `{demos}`, `{lightDemos}` or `{darkDemos}`, filled from the facts in `changelog.json`.

### What the owner must fill in `offer.json`

While a value is `null` the page says so honestly and never shows a made-up one.

- `currency`: three capital letters, for example `"EUR"`. Without it no price shows.
- `tiers.kit.price` and `tiers.setup.price`: numbers in whole currency units, set to 990 and 4490 EUR on 22 December 2026 (decision D1: two offers, the kit and the set-up, which includes the kit; client projects and resale are by written agreement). A `null` shows "price set at launch" and never a number.
- `checkoutUrl`: an `https` address. The Buy buttons appear only on tiers that have a price (a tier may also set its own `checkoutUrl`). Setup has no button. While no tier has both a price and a checkout the page says sales are not open.
- `siteUrl` (optional): the https address the page is served from; the PDFs print `<siteUrl>/<demo>/` in their footer. Never guessed.
- `seller` (decision D6, 22 December 2026: the page stays brandless, so leave it `null`): the selling entity, as text or as `{ "name", "address", "registration", "vat" }`; with `contactEmail` it fills the footer block. Both `null` hides the block.

Before setting `checkoutUrl`: the page describes delivery as a signed time-limited download, a registry login and an email (decision D2), which is chunk 9 (payment and delivery, automated). Do not open sales until that works. The FAQ says what future releases cost is not set yet (`faq.2.cost` in `landing-more.js`) and gives no refund terms yet (`faq.6.a`; D4 is open): change both when you decide. The delivery steps, the licence note and the GDPR answer (`faq.7.a`) are worded as planned, not as live: reword them when chunk 9 exists. German is not offered: it was only partly translated, so add `de` to `landing.js` and to the language select together, with every key.

Page titles in the tour come from the demos' screens data (English); the release notes are English, labelled so in the Greek page.

### Preview and storage

The live preview writes `oneos-prefs:<base>` and `oneos-chart-styles:<base>` in the format of `src/prefs.ts` and `src/ui/styleChoice.ts` (never over a newer version, as `saveStored` in `src/ui/stored.ts`), where `<base>` is the demo's path, so the demos must be served from the same origin as the page, at `/oneos-demos/<slug>/` (the build's `BASE_PATH`). From another origin the controls switch themselves off.

## Before a deploy

`landing/screens/` and `landing/pdf/` are generated, not committed (they grow the repository by about 9 MB each time). Run `node scripts/build-demos.mjs`, then `npm run screens` and `npm run pdfs`, then `node scripts/build-demos.mjs` again so `site/` holds them; without them the page builds but has no tour images and no PDF links.
