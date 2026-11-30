// warnung-ticker-card v1.21 (01.12.2026): aktive DWD-Warnung mit Restzeit ('bis 18:00 · noch 2 Std. 15 Min.', bis 12 Std. vorher); Feuerwehr-Einsatz mit Beginn und Dauer ('seit 14:32 · 38 Min.').
// warnung-ticker-card v1.20 (29.11.2026): Warn-Symbole werden vorab geladen und wiederverwendet - erscheinen sofort im Kasten.
// warnung-ticker-card v1.19 (29.11.2026): visueller Editor (wichtigste Felder + Weitere Optionen).
// warnung-ticker-card v1.18 (29.11.2026): Punkte dezenter und transparenter (Pille 13 px, Fuellung 62 % Weiss).
// v1.17 (29.11.2026): Punkte rechts – der aktive wird zur Pille und fuellt sich waehrend der Anzeigedauer, dann Wechsel.
// v1.16 (29.11.2026): hoeher eingestufte Vorwarnung, die in den naechsten 3 Std. beginnt (Option vorwarnung_vorn), steht vor den aktuellen DWD-Warnungen.
// v1.15 (29.11.2026): Reihenfolge Feuerwehr > NINA > DWD aktiv nach Stufe > Vorwarnungen.
// v1.14 (29.11.2026): Symbol-Kachel 28 px (Symbol 18 px, NINA-Logo 21 px) wie Entitaeten-Symbole, Karte 56 px hoch.
// v1.13 (29.11.2026): wieder eigene Karte im Kartenstil, 72 px hoch (Kartenradius wirkt nicht mehr wie Pille), Symbol-Kachel 36 px.
// v1.12 (29.11.2026): Form wie die Entitaeten-Bereiche (Radius 14, Apple-Grau 12 %, keine Kartenflaeche, 56 px hoch).
// v1.11 (29.11.2026): Symbol-Kachel kleiner (34 statt 40 px, Symbol 21 px, NINA-Logo 25 px).
// v1.10 (29.11.2026): Stufe 4 / NINA Extreme in Apple Lila #bf5af2.
// v1.9 (29.11.2026): Stufe 4 / NINA Extreme in hellem Magenta #ff2d95 statt Weinrot (auf dunklem Hintergrund lesbar).
// v1.8 (29.11.2026): Doppeltipp auf den Ticker waehrend eines Feuerwehr-Einsatzes -> Frage 'Einsatz beenden?' (Ja/Nein), nur fuer den Benutzer aus beenden_user (Standard Martin).
// v1.7 (29.11.2026): Stand v1.6 + Vorwarnung mit Countdown ('ab 18:00 · in 2 Std. 15 Min.', unter 1 Std. 'in 45 Min.').
// v1.6 (29.11.2026): NINA-Kachel ohne Rand.
// v1.5 (29.11.2026): NINA-Logo auf leicht transparenter grauer Kachel mit feinem Rand; Testschalter unter der Karte; Einsatz-Rand wie Kamera-Vorschau (feine rote Linie, Glow nach aussen pulsiert), Feuerwehrauto im selben Takt.
// v1.4 (29.11.2026): Ticker wieder in normaler Karte (Kartenhintergrund wie der bisherige Ticker); Rand-Blinken und Feuerwehrauto blinken im selben Takt.
// v1.3 (29.11.2026): Wechsel erst, wenn der Text wirklich ganz links hinaus ist (Weg aus der echten Textbreite, auch wenn sie sich nach dem Laden aendert); Feuerwehr links als rotes Warndreieck ohne Blinken.
// v1.2 (29.11.2026): Lauftext ueber Web-Animation (laeuft auf der Grafikkarte, ruckelt nicht wenn HA beschaeftigt ist); bei Feuerwehr-Einsatz dauerhaft blinkendes Feuerwehr-Symbol neben den Punkten.
// v1.1 (29.11.2026): je Warnung 4 s von rechts herein und links hinaus, dann Wechsel (wie bisher); Rand rundum, nichts mehr oben abgeschnitten; Feuerwehr-Symbol mdi:fire-truck rot.
// v1.0 (29.11.2026): Warnungs-Ticker als eigene Karte (Konzept: claude/warnung-ticker-konzept.md).
// Endlos-Laufband von rechts: alle Warnungen (Feuerwehr > NINA > DWD) laufen gleichmaessig hintereinander durch,
// Symbol links passend zur vorderen Warnung, Punkte rechts zeigen welche. Feuerwehr-Einsatz: Rand und Symbol blinken.
// DWD: Stufe als Pille, Ueberschrift in Warnfarbe, Zeitraum grau; beginnt die Warnung spaeter, steht 'ab xx:xx' als umrandete Pille davor.
// NINA mit eigenem Logo ohne Hinterlegung. Icons nach der DWD-Icon-Map des bisherigen Tickers.
// Konfiguration: test: true -> Testleiste mit Schaltern; speed (px/s, Standard 55); nina_logo, fw_logo.
(() => {
  const TAG = 'warnung-ticker-card';
  if (customElements.get(TAG)) return;

  const STICHWORT_TEXT = {
    'F1': 'Kleinfeuer', 'F2': 'Gebäudebrand', 'F2 Y': 'Gebäudebrand – Menschenleben in Gefahr', 'F3': 'Ausgedehnter Brand in Sondergebäuden',
    'F3 Y': 'Ausgedehnter Brand – Menschenleben in Gefahr', 'F4': 'Großbrand mit Großschadenslage', 'F BMA': 'Brandmeldeanlage ausgelöst',
    'F RWM': 'Rauchwarnmelder ausgelöst', 'F BUS Y': 'Busbrand – Menschenleben in Gefahr', 'F FLUG 1 Y': 'Brand nach Flugunfall eines kleineren Luftfahrzeugs',
    'F FLUG 2 Y': 'Brand nach Flugunfall eines Großflugzeugs', 'F GAS 1': 'Brand einer Gasflasche oder Gasleitung', 'F GAS 2': 'Brand eines Gasbehälters oder Gastransportfahrzeugs',
    'F LKW': 'Brand eines schweren Fahrzeugs', 'F ZUG': 'Brand eines Schienenfahrzeugs', 'F ZUG Y': 'Schienenfahrzeugbrand – Menschenleben in Gefahr',
    'F SCHIFF 1': 'Brand eines Sportboots', 'F SCHIFF 2': 'Brand eines Frachtschiffs', 'F SCHIFF 2 Y': 'Schiffsbrand – Menschenleben in Gefahr',
    'F SCHIFF 2 GEFAHR': 'Schiffsbrand mit Gefahrgut', 'F WALD 1': 'Vegetationsbrand mit geringer Ausbreitungsgefahr', 'F WALD 2': 'Vegetationsbrand mit Ausbreitungsgefahr',
    'H1': 'Kleine technische Hilfeleistung', 'H1 Y': 'Hilfeleistung – Menschenleben in Gefahr', 'H2': 'Größere technische Hilfeleistung',
    'H ABST Y': 'Person in Absturzgefahr', 'H ELEK': 'Unfall in elektrischer Anlage', 'H EINST Y': 'Einsturz oder Verschüttung – Menschenleben in Gefahr',
    'H KLEMM 1 Y': 'Person eingeklemmt oder verschüttet', 'H KLEMM 2 Y': 'Mehrere Personen eingeklemmt oder verschüttet',
    'H E-CALL Y': 'Automatischer Fahrzeugnotruf – möglicher Verkehrsunfall', 'H ZUG 1 Y': 'Personenrettung nach Schienenverkehrsunfall',
    'H ZUG 2 Y': 'Schwerer Schienenverkehrsunfall – viele Menschenleben in Gefahr', 'H GAS 1': 'Gasgeruch – Verdacht auf Gasaustritt', 'H GAS 2': 'Unfall mit Gasaustritt',
    'H GEFAHR 1': 'Gefahrstoffaustritt in begrenztem Umfang', 'H GEFAHR 2': 'Gefahrstoffaustritt in großem Umfang', 'H RADIOAKTIV': 'Unfall mit radioaktiven Stoffen',
    'H ÖL FLUSS': 'Ölverschmutzung auf einem Fluss', 'H ÖL WASS': 'Ölverschmutzung auf einem Gewässer', 'H FLUSS': 'Technische Hilfeleistung auf einem Fluss',
    'H FLUSS Y': 'Menschenrettung aus einem Fluss', 'H WASS Y': 'Menschenrettung aus einem Gewässer', 'H SCHIFF': 'Schiffsunfall',
    'H SCHIFF 1 Y': 'Schiffsunfall – Menschenleben in Gefahr', 'H SCHIFF 2 Y': 'Schiffsunfall – viele Menschenleben in Gefahr',
    'H UNWETTER STURM': 'Unwetterschäden durch Wind, Schnee oder Hagel', 'H UNWETTER WASSER': 'Wasserschäden durch Unwetter',
  };
  const kwNorm = (k) => String(k || '').toUpperCase().replace(/[^A-Z0-9ÄÖÜ]/g, '');
  const KW = {}; Object.keys(STICHWORT_TEXT).forEach((k) => { KW[kwNorm(k)] = STICHWORT_TEXT[k]; });

  // Icon-Map aus dem bisherigen Ticker (DWD-Ereigniscode -> mdi)
  const ICONS = {
    11: 'mdi:weather-windy', 12: 'mdi:weather-windy', 13: 'mdi:weather-windy', 14: 'mdi:weather-windy', 15: 'mdi:weather-windy', 16: 'mdi:weather-windy',
    22: 'mdi:thermometer-chevron-down', 82: 'mdi:thermometer-chevron-down',
    31: 'mdi:weather-lightning', 33: 'mdi:weather-lightning-rainy', 34: 'mdi:weather-lightning-rainy', 36: 'mdi:weather-lightning-rainy', 38: 'mdi:weather-lightning-rainy',
    40: 'mdi:weather-lightning-rainy', 41: 'mdi:weather-lightning-rainy', 42: 'mdi:weather-lightning-rainy', 44: 'mdi:weather-lightning-rainy', 45: 'mdi:weather-lightning-rainy',
    46: 'mdi:weather-hail', 48: 'mdi:weather-hail', 49: 'mdi:weather-hail', 90: 'mdi:weather-lightning', 91: 'mdi:weather-lightning-rainy', 92: 'mdi:weather-lightning-rainy',
    93: 'mdi:weather-lightning-rainy', 95: 'mdi:weather-hail', 96: 'mdi:weather-hail',
    51: 'mdi:weather-windy', 52: 'mdi:weather-windy', 53: 'mdi:weather-windy', 54: 'mdi:weather-windy', 55: 'mdi:weather-windy', 56: 'mdi:weather-windy', 57: 'mdi:weather-windy', 58: 'mdi:weather-windy',
    59: 'mdi:weather-fog',
    61: 'mdi:weather-pouring', 62: 'mdi:weather-pouring', 63: 'mdi:weather-pouring', 64: 'mdi:weather-pouring', 65: 'mdi:weather-pouring', 66: 'mdi:weather-pouring',
    70: 'mdi:weather-snowy', 71: 'mdi:weather-snowy', 72: 'mdi:weather-snowy-heavy', 73: 'mdi:weather-snowy-heavy', 74: 'mdi:weather-snowy-heavy', 75: 'mdi:weather-snowy-heavy', 76: 'mdi:weather-snowy-heavy',
    83: 'mdi:snowflake-thermometer', 84: 'mdi:car-traction-control', 85: 'mdi:car-traction-control', 86: 'mdi:car-traction-control', 87: 'mdi:car-traction-control',
    88: 'mdi:snowflake-melt', 89: 'mdi:snowflake-melt', 98: 'mdi:alert', 99: 'mdi:alert',
    246: 'mdi:sun-wireless', 247: 'mdi:sun-thermometer', 248: 'mdi:sun-thermometer',
  };
  const iconOf = (code) => ICONS[Number(code)] || 'mdi:alert';
  const LV = { 1: '#ffd60a', 2: '#f56300', 3: '#ff453a', 4: '#bf5af2' };
  const colOf = (l) => LV[l] || '#30d158';
  const ninaCol = (sev, head) => (String(head || '').toLowerCase().includes('entwarn') ? '#30d158' : { Minor: '#ffd60a', Moderate: '#f56300', Severe: '#ff453a', Extreme: '#bf5af2' }[sev] || '#ff453a');
  const esc = (s) => String(s == null ? '' : s).replace(/[<>&"]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' }[c]));
  const WD = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
  const hm = (d) => String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
  const tg = (d) => (d.toDateString() === new Date().toDateString() ? '' : WD[d.getDay()] + ' ');
  const okv = (v) => v && !['unavailable', 'unknown', ''].includes(v);

  // Testdaten (Testleiste)
  const TESTS = [
    ['fw', 'Feuerwehr'], ['nina', 'NINA'], ['sturm', 'Orkan Stufe 4'], ['glaette', 'Glätte ab 18 Uhr'], ['frost', 'Frost'],
  ];
  const testItems = (T) => {
    const now = new Date(), at = (h, dd = 0) => { const d = new Date(now); d.setDate(d.getDate() + dd); d.setHours(h, 0, 0, 0); return d.toISOString(); };
    const L = [];
    if (T.fw) L.push({ type: 'feuerwehr', headline: 'EINSATZ FEUERWEHR ➔ F2 · Gebäudebrand ➜ Schlüchtern, Hauptstraße', level: null, since: new Date(Date.now() - 38 * 60000).toISOString() });
    if (T.nina) L.push({ type: 'nina', headline: 'Gefahreninformation: Hochwasser an der Kinzig', level: 3, severity: 'Severe' });
    if (T.sturm) L.push({ type: 'dwd', code: 41, headline: 'Amtliche UNWETTERWARNUNG vor SCHWEREM GEWITTER mit ORKANBÖEN', level: 4, end: at(22) });
    if (T.glaette) L.push({ type: 'dwd', code: 87, headline: 'Amtliche WARNUNG vor MARKANTER GLÄTTE', level: 2, start: new Date(Date.now() + 135 * 60000).toISOString(), end: at(6, 1) });
    if (T.frost) L.push({ type: 'dwd', code: 22, headline: 'Amtliche WARNUNG vor FROST', level: 1, end: at(Math.min(23, now.getHours() + 3)) });
    return L;
  };

  const CSS = `
    :host { display:block; }
    :host([leer]) { display:none; }
    ha-card { position:relative; padding:0; overflow:visible; } /* v1.13: wieder eigene Karte im Kartenstil, aber hoeher */
    ha-card.fw { animation:wt-ring 1.4s ease-in-out infinite; }
    ha-card.fw::after { content:''; position:absolute; inset:0; border-radius:inherit; box-shadow:inset 0 0 0 1px rgba(255,69,58,.85); pointer-events:none; }
    @keyframes wt-ring { 0%,100% { box-shadow:0 0 7px 1px rgba(255,69,58,.75); } 50% { box-shadow:0 0 2px 0 rgba(255,69,58,.2); } }
    .bn { position:relative; border-radius:var(--ha-card-border-radius, 12px); display:flex; align-items:center; gap:12px; height:56px; padding:0 18px 0 16px; overflow:hidden; box-sizing:border-box; }
    .bn.fw { background:rgba(255,69,58,.12); }
    .ic { position:relative; flex:0 0 28px; width:28px; height:28px; border-radius:8px; display:flex; align-items:center; justify-content:center; transition:background .3s, color .3s; }
    .ic ha-icon { --mdc-icon-size:18px; display:flex; }
    .ic img { display:block; }
    .ic.blink > * { animation:wt-bl 1s steps(1) infinite; }
    @keyframes wt-bl { 0% { opacity:1; } 50% { opacity:.22; } }
    .vp { flex:1; min-width:0; height:100%; position:relative; overflow:hidden;
      -webkit-mask:linear-gradient(90deg, transparent, #000 10px, #000 calc(100% - 16px), transparent); mask:linear-gradient(90deg, transparent, #000 10px, #000 calc(100% - 16px), transparent); }
    .rail { position:absolute; top:0; left:100%; height:100%; display:inline-flex; align-items:center; white-space:nowrap; will-change:transform; backface-visibility:hidden; font-size:15px; }
    .it { display:inline-flex; align-items:center; }
    .lv { font-size:11px; font-weight:500; line-height:14px; padding:2px 7px; border-radius:8px; margin-right:7px; }
    .ab { font-size:11px; font-weight:500; line-height:14px; padding:1px 7px; border-radius:8px; margin-right:7px; border:1px solid; }
    .zt { color:rgba(235,235,245,.55); margin-left:8px; font-size:13px; }
    .sep { display:inline-block; width:4px; height:4px; border-radius:50%; background:rgba(255,255,255,.3); margin:0 26px; }
    .dots { flex:none; display:flex; gap:4px; }
    .fwi { flex:none; display:none; --mdc-icon-size:18px; color:#ff453a; margin-right:-4px; animation:wt-fwi 1.4s ease-in-out infinite; }
    @keyframes wt-fwi { 0%,100% { opacity:1; } 50% { opacity:.3; } }
    .bn.fw .fwi { display:flex; }
    .dots i { position:relative; width:5px; height:5px; border-radius:3px; background:rgba(255,255,255,.16); display:block; overflow:hidden; transition:width .35s cubic-bezier(.3,1.2,.4,1); }
    /* v1.17: aktiver Punkt wird zur kleinen Pille und fuellt sich in der Anzeigedauer, dann geht es zum naechsten */
    .dots i.on { width:13px; }
    .dots i.on::after { content:''; position:absolute; inset:0; border-radius:inherit; background:rgba(255,255,255,.62); transform-origin:left center; transform:scaleX(0); animation:wt-fill var(--d, 4s) linear forwards; }
    @keyframes wt-fill { to { transform:scaleX(1); } }
    @media (prefers-reduced-motion: reduce) { .dots i.on::after { animation:none; transform:none; } }
    .tst { display:flex; flex-wrap:wrap; gap:6px; padding:12px 2px 2px; }
    .tst button { font:inherit; font-size:12px; padding:4px 10px; border-radius:14px; border:0; cursor:pointer; background:rgba(118,118,128,.24); color:var(--primary-text-color); }
    .tst button.on { background:#f56300; color:#fff; }
    .tst span { font-size:12px; color:var(--secondary-text-color); align-self:center; margin-right:4px; }
    .leer { font-size:13px; color:var(--secondary-text-color); padding:0 4px; }
    .bn { -webkit-tap-highlight-color:transparent; user-select:none; -webkit-user-select:none; }
    .ask { position:absolute; inset:0; display:flex; align-items:center; justify-content:flex-end; gap:8px; padding:0 12px; background:rgba(28,28,30,.92); opacity:0; pointer-events:none; transition:opacity .25s; z-index:2; }
    .ask.on { opacity:1; pointer-events:auto; }
    .ask span { flex:1; font-size:15px; color:#ff453a; padding-left:44px; }
    .ask button { font:inherit; font-size:13px; padding:6px 14px; border-radius:15px; border:0; cursor:pointer; background:rgba(118,118,128,.32); color:#fff; }
    .ask button.ja { background:#ff453a; }
  `;

  class WarnungTickerCard extends HTMLElement {
    setConfig(c) { this._c = Object.assign({ speed: 55, nina_logo: '/local/IMG_0074.png', fw_logo: '/local/code-red.svg' }, c || {}); this._T = this._T || {}; this._sig = null; }
    getCardSize() { return 1; }
    getGridOptions() { return { columns: 12, rows: 'auto' }; }
    connectedCallback() { if (this._L && this._L.length && !this._anim) this._load(); }
    disconnectedCallback() { if (this._anim) { this._anim.onfinish = null; this._anim.cancel(); this._anim = null; } }
    set hass(h) { this._hass = h; this._render(); }

    _items() {
      const H = this._hass, st = (id) => H.states[id], T = this._T;
      if (Object.keys(T).some((k) => T[k])) return testItems(T);
      const raw = [];
      // Feuerwehr
      if (st('input_boolean.einsatz_feuerwehr') && st('input_boolean.einsatz_feuerwehr').state === 'on') {
        let kw = (st('input_text.apager_keyword') || {}).state; const loc = (st('input_text.apager_location') || {}).state, msg = (st('input_text.apager_message') || {}).state;
        if (!kw || !kw.trim()) kw = 'Funktionsprüfung';
        const info = KW[kwNorm(kw)]; if (info) kw = `${kw.trim()} · ${info}`;
        let t = `EINSATZ FEUERWEHR ➔ ${kw}`; if (loc && loc.trim()) t += ` ➜ ${loc}`; if (msg && msg.trim()) t += ` ➜ ${msg}`;
        raw.push({ type: 'feuerwehr', headline: t, level: null, since: st('input_boolean.einsatz_feuerwehr').last_changed });
      }
      // DWD
      const s = (st('sensor.stadt_schluchtern_aktuelle_warnstufe') || {}).attributes || {}, sState = (st('sensor.stadt_schluchtern_aktuelle_warnstufe') || {}).state;
      [1, 2, 3, 4].forEach((n) => { const code = Number(s[`warning_${n}_type`]), head = s[`warning_${n}_headline`];
        if (code && head) raw.push({ type: 'dwd', code, headline: head, level: Number(s[`warning_${n}_level`] || (n === 1 ? sState : 0)), start: s[`warning_${n}_start`], end: s[`warning_${n}_end`] }); });
      // NINA
      const P = 'sensor.schluchtern_stadt_main_kinzig_kreis_hessen_';
      [1, 2, 3].forEach((n) => { const b = st('binary_sensor.warning_schluchtern_stadt_main_kinzig_kreis_hessen_' + n), head = (st(P + 'uberschrift_' + n) || {}).state, sv = (st(P + 'schweregrad_' + n) || {}).state;
        if (!b || b.state !== 'on' || !okv(head)) return; const sev = okv(sv) ? sv.charAt(0).toUpperCase() + sv.slice(1) : null;
        raw.push({ type: 'nina', headline: head, severity: sev, level: { Minor: 1, Moderate: 2, Severe: 3, Extreme: 4 }[sev] || null }); });
      return raw;
    }
    _sorted(raw) {
      const prio = { feuerwehr: 3, nina: 2, dwd: 1 }, acc = {};
      raw.forEach((w) => { const k = w.headline; if (!acc[k] || (w.level != null && w.level > (acc[k].level || 0))) acc[k] = w; });
      // v1.15: Reihenfolge Feuerwehr > NINA > aktive DWD-Warnungen (hoechste Stufe zuerst) > Vorwarnungen (beginnen spaeter; hoechste Stufe, dann fruehester Beginn)
      const now = Date.now(), vor = (w) => (w.type === 'dwd' && w.start && Date.parse(w.start) > now ? 1 : 0);
      // v1.16: Ausnahme – Vorwarnung mit hoeherer Stufe als alle aktuellen DWD-Warnungen, die in den naechsten 3 Std. beginnt, steht vor den aktuellen
      const L0 = Object.values(acc), maxAkt = Math.max(0, ...L0.filter((w) => w.type === 'dwd' && !vor(w)).map((w) => w.level || 0)), fenster = ((this._c && this._c.vorwarnung_vorn) || 3) * 3600e3;
      const bald = (w) => vor(w) && (w.level || 0) > maxAkt && Date.parse(w.start) - now <= fenster;
      const rank = (w) => (w.type === 'dwd' ? (bald(w) ? 1.5 : vor(w) ? 0 : 1) : prio[w.type] || 0);
      return Object.values(acc).sort((a, b) => (rank(b) - rank(a)) || ((b.level || 0) - (a.level || 0)) || ((Date.parse(a.start) || 0) - (Date.parse(b.start) || 0)));
    }
    _col(w) { return w.type === 'nina' ? ninaCol(w.severity, w.headline) : w.type === 'feuerwehr' ? '#ff453a' : colOf(w.level); }
    _html(w) {
      const dauer = (m) => (m < 60 ? `${m} Min.` : `${Math.floor(m / 60)} Std.${m % 60 ? ' ' + (m % 60) + ' Min.' : ''}`);
      const c = this._col(w); let pre = '', zt = '';
      if (w.level != null && w.type !== 'feuerwehr') pre += `<span class="lv" style="background:${c}38;color:${c}">Stufe ${w.level}</span>`;
      if (w.type === 'dwd') { const a = w.start ? new Date(w.start) : null, e = w.end ? new Date(w.end) : null, n = new Date();
        if (a && !isNaN(a) && a > n) { const m = Math.max(1, Math.round((a - n) / 60000)), cd = 'in ' + dauer(m);
          pre += `<span class="ab" style="border-color:${c};color:${c}">ab ${tg(a)}${hm(a)} · ${cd}</span>`; if (e && !isNaN(e)) zt = 'bis ' + tg(e) + hm(e); }
        else if (e && !isNaN(e)) { zt = 'bis ' + tg(e) + hm(e); const m = Math.round((e - n) / 60000); if (m > 0 && m <= 12 * 60) zt += ' · noch ' + dauer(m); } }
      // v1.21: Einsatzdauer ('seit 14:32 · 38 Min.')
      if (w.type === 'feuerwehr' && w.since) { const a = new Date(w.since); if (!isNaN(a)) zt = 'seit ' + hm(a) + ' · ' + dauer(Math.max(0, Math.round((Date.now() - a) / 60000))); }
      return `${pre}<span style="color:${c}">${esc(w.headline)}</span>${zt ? `<span class="zt">${zt}</span>` : ''}`;
    }
    _icon(w) {
      const c = this._col(w);
      if (w.type === 'nina') return { bg: 'rgba(118,118,128,.24)', key: 'nina', col: '' };
      if (w.type === 'feuerwehr') return { bg: c + '38', key: 'mdi:alert', col: c };
      return { bg: c + '38', key: iconOf(w.code), col: c };
    }
    // v1.20: Symbole einmal vorab laden und wiederverwenden (fertig gezeichnet) - kein leerer Kasten beim Wechsel der Warnung
    _icEl(k) {
      const C = this._icC || (this._icC = new Map()); let e = C.get(k);
      if (!e) { if (k === 'nina') { e = document.createElement('img'); e.src = this._c.nina_logo; e.width = 21; e.alt = ''; e.decoding = 'async'; }
        else { e = document.createElement('ha-icon'); e.setAttribute('icon', k); }
        C.set(k, e); const h = this.shadowRoot && this.shadowRoot.getElementById('icv'); if (h) h.appendChild(e); }
      return e;
    }

    _render() {
      const H = this._hass; if (!H || !this._c) return;
      if (!this.shadowRoot) {
        const r = this.attachShadow({ mode: 'open' });
        r.innerHTML = `<style>${CSS}</style><ha-card><div class="bn" id="bn"><div class="ic" id="ic"></div><div id="icv" style="position:absolute;width:0;height:0;overflow:hidden;opacity:0;pointer-events:none"></div><div class="vp" id="vp"><div class="rail" id="rl"></div></div><ha-icon class="fwi" icon="mdi:fire-truck"></ha-icon><div class="dots" id="dots"></div><div class="ask" id="ask"><span>Einsatz beenden?</span><button data-a="nein">Nein</button><button class="ja" data-a="ja">Ja</button></div></div></ha-card>${this._c.test ? '<div class="tst" id="tst"></div>' : ''}`;
        [...new Set(Object.values(ICONS).concat(['mdi:alert', 'nina']))].forEach((k) => this._icEl(k)); // alle Symbole vorab zeichnen
        const tst = r.getElementById('tst'); if (tst) tst.addEventListener('click', (e) => { const b = e.target.closest('[data-t]'); if (!b) return;
          if (b.dataset.t === 'live') this._T = {}; else this._T[b.dataset.t] = !this._T[b.dataset.t]; this._sig = null; this._render(); });
        // v1.8: Doppeltipp waehrend Feuerwehr-Einsatz -> Einsatz beenden (nur eingestellter Benutzer, mit Ja/Nein)
        const ask = r.getElementById('ask'), zu = () => { ask.classList.remove('on'); clearTimeout(this._askT); };
        let lt = 0;
        r.getElementById('bn').addEventListener('click', (e) => {
          const a = e.target.closest('[data-a]');
          if (a) { e.stopPropagation(); if (a.dataset.a === 'ja') { if (Object.keys(this._T).some((k) => this._T[k])) { this._T.fw = false; this._sig = null; this._render(); }
            else this._hass.callService('input_boolean', 'turn_off', { entity_id: this._c.einsatz_entity || 'input_boolean.einsatz_feuerwehr' }); } zu(); return; }
          const n = Date.now(); if (n - lt > 350) { lt = n; return; } lt = 0;
          const me = (this._hass.user && this._hass.user.name) || '';
          if (!(this._L || []).some((w) => w.type === 'feuerwehr') || me !== (this._c.beenden_user || 'Martin')) return;
          ask.classList.add('on'); clearTimeout(this._askT); this._askT = setTimeout(zu, 6000); });
      }
      const r = this.shadowRoot, L = this._sorted(this._items());
      if (this._c.test) { const tst = r.getElementById('tst'), any = Object.keys(this._T).some((k) => this._T[k]);
        const h = `<span>Test:</span><button data-t="live" class="${any ? '' : 'on'}">Live</button>` + TESTS.map(([k, n]) => `<button data-t="${k}" class="${this._T[k] ? 'on' : ''}">${n}</button>`).join('');
        if (tst.innerHTML !== h) tst.innerHTML = h; }
      const now = Date.now(), sig = JSON.stringify(L) + '|' + L.map((w) => (w.start && Date.parse(w.start) > now ? 1 : 0)).join('') + '|' + new Date().toDateString(); // neu aufbauen nur bei neuen Daten, Beginn einer Vorwarnung oder Tageswechsel
      if (sig === this._sig) return; this._sig = sig; this._L = L;
      const bn = r.getElementById('bn');
      if (!L.length) { this.toggleAttribute('leer', !this._c.test); r.getElementById('rl').innerHTML = this._c.test ? '<span class="leer">Keine Warnungen</span>' : '';
        [...r.getElementById('ic').children].forEach((x) => r.getElementById('icv').appendChild(x)); r.getElementById('ic').style.background = 'transparent'; r.getElementById('dots').innerHTML = ''; bn.classList.remove('fw'); r.querySelector('ha-card').classList.remove('fw'); if (this._anim) { this._anim.onfinish = null; this._anim.cancel(); this._anim = null; } return; }
      this.removeAttribute('leer');
      const fw = L.some((w) => w.type === 'feuerwehr'), card = r.querySelector('ha-card');
      if (fw !== card.classList.contains('fw')) { bn.classList.toggle('fw', fw); card.classList.toggle('fw', fw);
        // Rand und Feuerwehrauto im selben Takt: beide Animationen auf die volle Sekunde der Seiten-Zeitleiste ausrichten
        const d = -((performance.now() % 1400) / 1000).toFixed(3) + 's'; card.style.animationDelay = d; const fi = r.querySelector('.fwi'); if (fi) fi.style.animationDelay = d; }
      r.getElementById('dots').innerHTML = L.length > 1 ? L.map(() => '<i></i>').join('') : '';
      // v1.1: je Warnung ein Durchlauf (4 s von rechts herein, links hinaus), dann die naechste
      if (!(this._i < L.length)) this._i = 0; this._load();
    }
    _load() {
      const r = this.shadowRoot, w = this._L && this._L[this._i]; if (!r || !w) return;
      const rl = r.getElementById('rl'); rl.innerHTML = `<span class="it">${this._html(w)}</span>`;
      const vw = r.getElementById('vp').clientWidth, D = ((this._c && this._c.dauer) || 4) * 1000;
      if (!vw) { requestAnimationFrame(() => { if (this.isConnected) this._load(); }); return; } // noch nicht sichtbar -> naechstes Bild
      // v1.3: Text startet am rechten Rand (left:100%) und faehrt um Feldbreite + eigene Breite (-100%) nach links -> immer ganz hinaus
      // v1.2: Web-Animation statt Bild-fuer-Bild-Rechnung -> Browser bewegt den Text selbst (Compositor), auch wenn die Seite gerade rechnet
      if (this._anim) { this._anim.onfinish = null; this._anim.cancel(); }
      this._anim = rl.animate([{ transform: 'translate3d(0,0,0)' }, { transform: `translate3d(calc(-100% - ${vw}px),0,0)` }], { duration: D, easing: 'linear', fill: 'forwards' });
      const my = this._anim; this._anim.onfinish = () => { if (my !== this._anim || !this._L || !this._L.length) return; this._i = (this._i + 1) % this._L.length; this._load(); };
      const ic = r.getElementById('ic'), I = this._icon(w); ic.style.background = I.bg; ic.style.boxShadow = I.bd || ''; { const el = this._icEl(I.key), hv = r.getElementById('icv'); [...ic.children].forEach((x) => { if (x !== el) hv.appendChild(x); }); el.style.color = I.col; if (el.parentNode !== ic) ic.appendChild(el); } ic.classList.toggle('blink', !!I.blink);
      { const ds = r.getElementById('dots'); ds.style.setProperty('--d', (D / 1000) + 's'); [...ds.children].forEach((d) => d.classList.remove('on')); const cur = ds.children[this._i]; if (cur) { void cur.offsetWidth; cur.classList.add('on'); } }
    }
  }
  customElements.define(TAG, WarnungTickerCard);
  window.customCards = window.customCards || [];
  window.customCards.push({ type: TAG, name: 'Warnungs-Ticker', description: 'Endlos-Laufband fuer Feuerwehr-, NINA- und DWD-Warnungen' });
})();

// ---------- visueller Editor (29.11.2026): Felder fuer die wichtigsten Optionen, alle uebrigen unter 'Weitere Optionen' ----------
(() => {
  const TAG = "warnung-ticker-card", SCHEMA = [{"type": "grid", "name": "", "schema": [{"name": "speed", "selector": {"number": {"mode": "box", "step": "any", "unit_of_measurement": "px/s"}}}, {"name": "dauer", "selector": {"number": {"mode": "box", "step": "any", "unit_of_measurement": "s"}}}]}, {"name": "vorwarnung_vorn", "selector": {"number": {"mode": "box", "step": "any", "unit_of_measurement": "h"}}}, {"type": "grid", "name": "", "schema": [{"name": "einsatz_entity", "selector": {"entity": {"domain": "input_boolean"}}}, {"name": "beenden_user", "selector": {"text": {}}}]}, {"type": "grid", "name": "", "schema": [{"name": "nina_logo", "selector": {"text": {}}}, {"name": "fw_logo", "selector": {"text": {}}}]}, {"name": "test", "selector": {"boolean": {}}}], LBL = {"speed": "Laufgeschwindigkeit", "dauer": "Anzeigedauer je Meldung", "vorwarnung_vorn": "Vorwarnung vorziehen (innerhalb von)", "einsatz_entity": "Feuerwehr-Einsatz", "beenden_user": "Einsatz beenden durch (Benutzer)", "nina_logo": "NINA-Logo", "fw_logo": "Feuerwehr-Logo", "test": "Testmodus", "title": "Titel"};
  if (customElements.get(TAG + '-editor')) return;
  const known = new Set(), walk = (a) => a.forEach((s) => { if (s.schema) walk(s.schema); else known.add(s.name); }); walk(SCHEMA);
  const SKIP = ['type', 'uix', 'card_mod', 'visibility', 'grid_options', 'view_layout', 'layout_options', 'disabled'];
  const sel = (v) => (typeof v === 'boolean' ? { boolean: {} } : typeof v === 'number' ? { number: { mode: 'box', step: 'any' } }
    : typeof v === 'string' ? (/^[a-z_]+\.[a-z0-9_]+$/.test(v) ? { entity: {} } : { text: {} }) : { object: {} });
  class Ed extends HTMLElement {
    setConfig(c) {
      this._c = Object.assign({}, c || {});
      if (!this._x) this._x = Object.keys(this._c).filter((k) => !known.has(k) && !SKIP.includes(k)).map((k) => ({ name: k, selector: sel(this._c[k]) }));
      this._r();
    }
    set hass(h) { this._h = h; this._r(); }
    _r() {
      if (!this._h || !this._c) return;
      if (!this._f) {
        const f = this._f = document.createElement('ha-form');
        f.computeLabel = (s) => LBL[s.name] || s.name;
        f.schema = this._x.length ? SCHEMA.concat([{ type: 'expandable', name: '', flatten: true, title: 'Weitere Optionen', schema: this._x }]) : SCHEMA;
        f.addEventListener('value-changed', (ev) => {
          const v = Object.assign({}, ev.detail.value); Object.keys(v).forEach((k) => { if (v[k] === '' || v[k] == null) delete v[k]; });
          this._c = v; this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: v }, bubbles: true, composed: true }));
        });
        this.appendChild(f);
      }
      this._f.hass = this._h; this._f.data = this._c;
    }
  }
  customElements.define(TAG + '-editor', Ed);
  const C = customElements.get(TAG);
  if (C && !C.getConfigElement) C.getConfigElement = () => document.createElement(TAG + '-editor');
})();
