// mein-icons v1.12 (15.12.2026): + kerze-fx (fxemoji:candle), LED-Kerzen Esszimmer.
// mein-icons v1.11 (15.12.2026): + kerze (fluent-emoji-high-contrast:candle), fussspuren (game-icons:footsteps) fuer Flur.
// mein-icons v1.10 (15.12.2026): + kerzenleuchter (game-icons:unlit-candelabra), LED-Kerzen Esszimmer.
// mein-icons v1.9 (06.12.2026): Rand wie MDI auch fuer esstisch, sauna-huette, sauna-person (Pinhead).
// mein-icons v1.8 (06.12.2026): Abfall-Icons mit Rand wie MDI (waren zu gross).
// mein-icons v1.7 (06.12.2026): + Abfall (Pinhead): abfall-rest, abfall-papier, abfall-bio, abfall-gelb, abfall-kalender.
// mein-icons v1.6 (03.12.2026): alle Symbole werden im Hintergrund vorgeladen (wie MDI sofort da).
// mein-icons v1.5 (03.12.2026): + wohnen (fluent-emoji-high-contrast:couch-and-lamp).
// mein-icons v1.4 (03.12.2026): + sauna-huette (pinhead:cabin-with-chimney).
// mein-icons v1.3 (03.12.2026): + esstisch (pinhead:table-with-chairs).
// mein-icons v1.2 (03.12.2026): + loewe (emojione-monotone:lion-face).
// mein-icons v1.1 (03.12.2026): + sauna-person (pinhead:person-sitting-in-steam-sauna).
// mein-icons v1.0 (03.12.2026): eigenes Icon-Set "mein:" fuer das normale HA-Icon-Menue.
// Die SVG-Dateien liegen in /config/www/icons/ (bzw. Unterordnern) und werden beim ersten Gebrauch geladen.
// Neues Icon: SVG nach /config/www/icons/ legen und unten in ICONS eintragen (Name -> Datei ohne .svg).
(() => {
  const ICONS = {
    'tealight': 'tealight',
    'kerzenleuchter': 'kerzenleuchter', // game-icons:unlit-candelabra
    'kerze': 'kerze', // fluent-emoji-high-contrast:candle
    'kerze-fx': 'kerze-fx', // fxemoji:candle
    'fussspuren': 'fussspuren', // game-icons:footsteps
    'sauna-person': 'sauna-person',
    'loewe': 'loewe',
    'esstisch': 'esstisch',
    'sauna-huette': 'sauna-huette',
    'wohnen': 'wohnen',
    'sauna-gang': 'sauna-gang',
    'pollen-ambrosia': 'pollen/ambrosia',
    'pollen-beifuss': 'pollen/beifuss',
    'pollen-birke': 'pollen/birke',
    'pollen-erle': 'pollen/erle',
    'pollen-esche': 'pollen/esche',
    'pollen-gras': 'pollen/gras',
    'pollen-hasel': 'pollen/hasel',
    'pollen-roggen': 'pollen/roggen',
    'abfall-rest': 'abfall-rest', // pinhead:wheelie-bin-and-bag-of-trash
    'abfall-papier': 'abfall-papier', // pinhead:wheelie-bin
    'abfall-bio': 'abfall-bio', // pinhead:wheelie-bin-and-apple-core
    'abfall-gelb': 'abfall-gelb', // pinhead:wheelie-bin-and-drink-bottle-and-can
    'abfall-kalender': 'abfall-kalender', // pinhead:calendar-with-wheelie-bin
  };
  const PAD = ['kerze-fx', 'kerzenleuchter', 'fussspuren', 'esstisch', 'sauna-huette', 'sauna-person', 'abfall-rest', 'abfall-papier', 'abfall-bio', 'abfall-gelb', 'abfall-kalender'];
  const cache = {};
  const load = (name) => {
    if (cache[name]) return cache[name];
    const file = ICONS[name];
    if (!file) return Promise.resolve({ path: '' });
    cache[name] = fetch(`/local/icons/${file}.svg?v=1`)
      .then((r) => (r.ok ? r.text() : ''))
      .then((txt) => {
        const doc = new DOMParser().parseFromString(txt, 'image/svg+xml');
        const svg = doc.querySelector('svg');
        if (!svg) return { path: '' };
        const path = [...svg.querySelectorAll('path')].map((p) => p.getAttribute('d') || '').join(' ');
        let viewBox = svg.getAttribute('viewBox') || '0 0 24 24';
        // v1.8: randlose Icons (Pinhead 15x15) bekommen Rand wie MDI (2 von 24 je Seite) -> gleiche optische Groesse
        if (PAD.includes(name)) {
          const [x, y, w, h] = viewBox.split(/[ ,]+/).map(Number);
          const px = w / 10, py = h / 10;
          viewBox = `${x - px} ${y - py} ${w + 2 * px} ${h + 2 * py}`;
        }
        return { path, viewBox };
      })
      .catch(() => ({ path: '' }));
    return cache[name];
  };
  // v1.6: alle Symbole gleich nach dem Laden im Hintergrund vorladen (Speicher + Browser-Cache),
  // dazu die SVGs, die eigene Karten direkt als Maske nutzen (svg:NAME) – damit erscheinen sie ohne Verzoegerung
  const EXTRA = ['holz', 'soundbar', 'oled-tv-3', 'tv-schlafen', 'windmesser'];
  const preload = () => { Object.keys(ICONS).forEach((n) => load(n)); Object.values(ICONS).concat(EXTRA).forEach((f) => fetch(`/local/icons/${f}.svg`).catch(() => {})); };
  (window.requestIdleCallback || ((f) => setTimeout(f, 1500)))(preload);
  window.customIcons = window.customIcons || {};
  window.customIcons.mein = {
    getIcon: (name) => load(name),
    getIconList: async () => Object.keys(ICONS).map((name) => ({ name })),
  };
})();
