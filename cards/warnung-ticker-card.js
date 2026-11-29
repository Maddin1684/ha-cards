// warnung-ticker-card v2.0 (29.11.2026, Test): Antippen klappt Details auf (DWD Beschreibung/Empfehlung, NINA Absender/Link, Feuerwehr Ort/Meldung/Navigation),
// 'Einsatz beenden' nur fuer den eingestellten Benutzer (Standard Martin, mit Bestaetigung); gedrueckt halten pausiert den Text; 'Neu'-Pille 10 min;
// Entwarnung 30 min gruen; Vorwarnung mit Countdown; Einsatzdauer; Toenung bei Stufe 3/4; Option stufe4_hell (Magenta) und gross (Echo Show).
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
  const LV = { 1: '#ffd60a', 2: '#f56300', 3: '#ff453a', 4: '#880e4f' };
  const colOf = (l) => LV[l] || '#30d158';
  const ninaCol = (sev, head) => (String(head || '').toLowerCase().includes('entwarn') ? '#30d158' : { Minor: '#ffd60a', Moderate: '#f56300', Severe: '#ff453a', Extreme: '#880e4f' }[sev] || '#ff453a');
  const esc = (s) => String(s == null ? '' : s).replace(/[<>&"]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' }[c]));
  const WD = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
  const hm = (d) => String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
  const tg = (d) => (d.toDateString() === new Date().toDateString() ? '' : WD[d.getDay()] + ' ');
  const okv = (v) => v && !['unavailable', 'unknown', ''].includes(v);

  // Testdaten (Testleiste)
  const TESTS = [
    ['fw', 'Feuerwehr'], ['nina', 'NINA'], ['sturm', 'Orkan Stufe 4'], ['glaette', 'Glätte (Vorwarnung)'], ['frost', 'Frost'], ['ent', 'Entwarnung'], ['neu', 'Neu-Pille'],
  ];
  const OPTS = [['hell4', 'Stufe 4 hell'], ['gross', 'Groß (Echo)']]; // reine Ansichts-Schalter
  const DATA = ['fw', 'nina', 'sturm', 'glaette', 'frost', 'ent', 'neu'];
  const testItems = (T) => {
    const now = new Date(), at = (h, dd = 0) => { const d = new Date(now); d.setDate(d.getDate() + dd); d.setHours(h, 0, 0, 0); return d.toISOString(); };
    const L = [];
    if (T.fw) L.push({ type: 'feuerwehr', headline: 'EINSATZ FEUERWEHR ➔ F2 · Gebäudebrand ➜ Schlüchtern, Hauptstraße', level: null, kw: 'F2 · Gebäudebrand', loc: 'Schlüchtern, Hauptstraße', msg: 'Rauchentwicklung aus Dachstuhl', since: new Date(Date.now() - 23 * 60000).toISOString() });
    if (T.nina) L.push({ type: 'nina', headline: 'Gefahreninformation: Hochwasser an der Kinzig', level: 3, severity: 'Severe', desc: 'Pegel steigt, Uferbereiche meiden.', sender: 'Main-Kinzig-Kreis' });
    if (T.sturm) L.push({ type: 'dwd', code: 41, headline: 'Amtliche UNWETTERWARNUNG vor SCHWEREM GEWITTER mit ORKANBÖEN', level: 4, end: at(22), desc: 'Schwere Gewitter mit Orkanböen bis 120 km/h und Hagel.', instr: 'Gebäude nicht verlassen, Fenster und Türen schließen.' });
    if (T.glaette) L.push({ type: 'dwd', code: 87, headline: 'Amtliche WARNUNG vor MARKANTER GLÄTTE', level: 2, start: new Date(Date.now() + 135 * 60000).toISOString(), end: at(6, 1), desc: 'Erhöhte Glättegefahr durch gefrierenden Regen.', instr: 'Nicht notwendige Fahrten vermeiden.' });
    if (T.frost) L.push({ type: 'dwd', code: 22, headline: 'Amtliche WARNUNG vor FROST', level: 1, end: at(Math.min(23, now.getHours() + 3)), desc: 'Leichter Frost um −1 °C.', instr: 'Ggf. Frostschutzmaßnahmen ergreifen.' });
    if (T.ent) L.push({ type: 'ent', headline: 'Entwarnung: Amtliche WARNUNG vor STURMBÖEN', since: new Date(Date.now() - 12 * 60000).toISOString() });
    if (T.neu && L.length) L[L.length > 1 && L[0].type === 'feuerwehr' ? 1 : 0].neu = true;
    return L;
  };

  const CSS = `
    :host { display:block; }
    :host([leer]) { display:none; }
    ha-card { position:relative; padding:0; overflow:visible; }
    ha-card.fw { animation:wt-ring 1.4s ease-in-out infinite; }
    ha-card.fw::after { content:''; position:absolute; inset:0; border-radius:inherit; box-shadow:inset 0 0 0 1px rgba(255,69,58,.85); pointer-events:none; }
    @keyframes wt-ring { 0%,100% { box-shadow:0 0 7px 1px rgba(255,69,58,.75); } 50% { box-shadow:0 0 2px 0 rgba(255,69,58,.2); } }
    .bn { position:relative; border-radius:var(--ha-card-border-radius, 12px); display:flex; align-items:center; gap:10px; height:60px; padding:0 12px 0 10px; overflow:hidden; box-sizing:border-box; }
    .bn.fw { background:rgba(255,69,58,.08); }
    .ic { position:relative; flex:0 0 40px; width:40px; height:40px; border-radius:11px; display:flex; align-items:center; justify-content:center; transition:background .3s, color .3s; }
    .ic ha-icon { --mdc-icon-size:25px; display:flex; }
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
    .dots i { width:5px; height:5px; border-radius:50%; background:rgba(255,255,255,.25); display:block; transition:background .3s; }
    .dots i.on { background:#fff; }
    .tst { display:flex; flex-wrap:wrap; gap:6px; padding:12px 2px 2px; }
    .tst button { font:inherit; font-size:12px; padding:4px 10px; border-radius:14px; border:0; cursor:pointer; background:rgba(118,118,128,.24); color:var(--primary-text-color); }
    .tst button.on { background:#f56300; color:#fff; }
    .tst span { font-size:12px; color:var(--secondary-text-color); align-self:center; margin-right:4px; }
    .leer { font-size:13px; color:var(--secondary-text-color); padding:0 4px; }
    .tst b { width:100%; height:0; }
    .bn { cursor:pointer; -webkit-tap-highlight-color:transparent; user-select:none; -webkit-user-select:none; transition:background .4s; }
    .neu { font-size:10px; font-weight:600; line-height:14px; padding:1px 6px; border-radius:7px; margin-right:7px; background:#0a84ff; color:#fff; letter-spacing:.03em; }
    .pz { position:absolute; right:12px; top:4px; font-size:10px; color:rgba(235,235,245,.5); display:none; }
    .bn.held .pz { display:block; }
    .dt { display:grid; grid-template-rows:0fr; transition:grid-template-rows .3s ease; }
    .dt.on { grid-template-rows:1fr; }
    .dt > div { overflow:hidden; min-height:0; }
    .di { display:flex; gap:10px; padding:10px 12px; border-top:0.5px solid rgba(255,255,255,.08); }
    .di .ic { flex:0 0 30px; width:30px; height:30px; border-radius:8px; }
    .di .ic ha-icon { --mdc-icon-size:18px; }
    .di .tx { flex:1; min-width:0; font-size:13px; line-height:1.45; color:rgba(235,235,245,.75); }
    .di .tx b { display:block; font-weight:500; font-size:14px; }
    .di .tx small { display:block; color:rgba(235,235,245,.5); font-size:12px; margin:1px 0 3px; }
    .di .tx p { margin:2px 0 0; }
    .act { display:flex; gap:8px; margin-top:8px; flex-wrap:wrap; }
    .act a, .act button { font:inherit; font-size:12px; padding:5px 12px; border-radius:14px; border:0; cursor:pointer; text-decoration:none; display:inline-flex; align-items:center; gap:5px; background:rgba(118,118,128,.28); color:#fff; }
    .act ha-icon { --mdc-icon-size:15px; display:flex; }
    .act .end { background:rgba(255,69,58,.22); color:#ff453a; }
    .act .end.sure { background:#ff453a; color:#fff; }
    :host([gross]) .bn { height:84px; gap:14px; }
    :host([gross]) .ic { flex-basis:56px; width:56px; height:56px; border-radius:14px; }
    :host([gross]) .ic ha-icon { --mdc-icon-size:36px; }
    :host([gross]) .ic img { width:42px; }
    :host([gross]) .rail { font-size:26px; font-weight:500; }
    :host([gross]) .lv, :host([gross]) .ab, :host([gross]) .neu { font-size:15px; line-height:20px; padding:2px 9px; border-radius:10px; }
    :host([gross]) .zt { font-size:20px; }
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
      if (DATA.some((k) => T[k])) return testItems(T);
      const raw = [];
      // Feuerwehr
      if (st('input_boolean.einsatz_feuerwehr') && st('input_boolean.einsatz_feuerwehr').state === 'on') {
        let kw = (st('input_text.apager_keyword') || {}).state; const loc = (st('input_text.apager_location') || {}).state, msg = (st('input_text.apager_message') || {}).state;
        if (!kw || !kw.trim()) kw = 'Funktionsprüfung';
        const info = KW[kwNorm(kw)]; if (info) kw = `${kw.trim()} · ${info}`;
        let t = `EINSATZ FEUERWEHR ➔ ${kw}`; if (loc && loc.trim()) t += ` ➜ ${loc}`; if (msg && msg.trim()) t += ` ➜ ${msg}`;
        raw.push({ type: 'feuerwehr', headline: t, level: null, kw, loc, msg, since: st('input_boolean.einsatz_feuerwehr').last_changed });
      }
      // DWD
      const s = (st('sensor.stadt_schluchtern_aktuelle_warnstufe') || {}).attributes || {}, sState = (st('sensor.stadt_schluchtern_aktuelle_warnstufe') || {}).state;
      [1, 2, 3, 4].forEach((n) => { const code = Number(s[`warning_${n}_type`]), head = s[`warning_${n}_headline`];
        if (code && head) raw.push({ type: 'dwd', code, headline: head, level: Number(s[`warning_${n}_level`] || (n === 1 ? sState : 0)), start: s[`warning_${n}_start`], end: s[`warning_${n}_end`], desc: s[`warning_${n}_description`], instr: s[`warning_${n}_instruction`] }); });
      // NINA
      const P = 'sensor.schluchtern_stadt_main_kinzig_kreis_hessen_';
      [1, 2, 3].forEach((n) => { const b = st('binary_sensor.warning_schluchtern_stadt_main_kinzig_kreis_hessen_' + n), head = (st(P + 'uberschrift_' + n) || {}).state, sv = (st(P + 'schweregrad_' + n) || {}).state;
        if (!b || b.state !== 'on' || !okv(head)) return; const sev = okv(sv) ? sv.charAt(0).toUpperCase() + sv.slice(1) : null;
        raw.push({ type: 'nina', headline: head, severity: sev, level: { Minor: 1, Moderate: 2, Severe: 3, Extreme: 4 }[sev] || null, desc: (b.attributes || {}).description, sender: (st(P + 'absender_' + n) || {}).state, url: (st(P + 'weitere_informationen_url_' + n) || {}).state }); });
      // Neu (10 min) und Entwarnung (30 min) aus dem Browser-Gedaechtnis
      let mem = {}; try { mem = JSON.parse(localStorage.getItem('wt_mem') || '{}') || {}; } catch (e) {}
      const now = Date.now(), seen = mem.seen || {}, gone = (mem.gone || []).filter((g) => now - g.ts < 1800000), first = !mem.seen, cur = {};
      raw.forEach((w) => { cur[w.headline] = 1; if (!(w.headline in seen)) seen[w.headline] = first ? 0 : now; if (now - seen[w.headline] < 600000 && w.type !== 'feuerwehr') w.neu = true; });
      Object.keys(seen).forEach((h) => { if (!cur[h]) { if (seen[h] !== -1 && !/^EINSATZ/.test(h)) gone.push({ h, ts: now }); delete seen[h]; } });
      const gl = gone.filter((g, i) => gone.findIndex((x) => x.h === g.h) === i && !cur[g.h]);
      const ms = JSON.stringify({ seen, gone: gl }); if (ms !== this._ms) { this._ms = ms; try { localStorage.setItem('wt_mem', ms); } catch (e) {} }
      gl.forEach((g) => raw.push({ type: 'ent', headline: 'Entwarnung: ' + g.h, since: new Date(g.ts).toISOString() }));
      return raw;
    }
    _sorted(raw) {
      const prio = { feuerwehr: 3, nina: 2, dwd: 1, ent: 0 }, acc = {};
      raw.forEach((w) => { const k = w.headline; if (!acc[k] || (w.level != null && w.level > (acc[k].level || 0))) acc[k] = w; });
      return Object.values(acc).sort((a, b) => ((prio[b.type] || 0) - (prio[a.type] || 0)) || ((b.level || 0) - (a.level || 0)));
    }
    _hell4() { return !!(this._c.stufe4_hell || this._T.hell4); }
    _col(w) { if (w.type === 'ent') return '#30d158'; const c = w.type === 'nina' ? ninaCol(w.severity, w.headline) : w.type === 'feuerwehr' ? '#ff453a' : colOf(w.level); return c === '#880e4f' && this._hell4() ? '#ff2d95' : c; }
    _html(w) {
      const c = this._col(w); let pre = w.neu ? '<span class="neu">NEU</span>' : '', zt = '';
      if (w.level != null && w.type !== 'feuerwehr' && w.type !== 'ent') pre += `<span class="lv" style="background:${c}38;color:${c}">Stufe ${w.level}</span>`;
      if (w.type === 'dwd') { const a = w.start ? new Date(w.start) : null, e = w.end ? new Date(w.end) : null, n = new Date();
        if (a && !isNaN(a) && a > n) { const m = Math.round((a - n) / 60000), cd = m < 60 ? `in ${m} Min.` : `in ${Math.floor(m / 60)} Std.${m % 60 >= 10 ? ' ' + (m % 60) + ' Min.' : ''}`;
          pre += `<span class="ab" style="border-color:${c};color:${c}">ab ${tg(a)}${hm(a)} · ${cd}</span>`; if (e && !isNaN(e)) zt = 'bis ' + tg(e) + hm(e); }
        else if (e && !isNaN(e)) zt = 'bis ' + tg(e) + hm(e); }
      if ((w.type === 'feuerwehr' || w.type === 'ent') && w.since) { const d = new Date(w.since); if (!isNaN(d)) zt = `seit ${hm(d)}` + (w.type === 'feuerwehr' ? ` · ${Math.max(0, Math.round((Date.now() - d) / 60000))} Min.` : ''); }
      return `${pre}<span style="color:${c}">${esc(w.headline)}</span>${zt ? `<span class="zt">${zt}</span>` : ''}`;
    }
    _icon(w) {
      const c = this._col(w);
      if (w.type === 'nina') return { bg: 'rgba(118,118,128,.24)', html: `<img src="${esc(this._c.nina_logo)}" width="30" alt="">` };
      if (w.type === 'feuerwehr') return { bg: c + '38', html: `<ha-icon icon="mdi:alert" style="color:${c}"></ha-icon>` };
      if (w.type === 'ent') return { bg: c + '38', html: `<ha-icon icon="mdi:check-circle-outline" style="color:${c}"></ha-icon>` };
      return { bg: c + '38', html: `<ha-icon icon="${iconOf(w.code)}" style="color:${c}"></ha-icon>` };
    }

    _render() {
      const H = this._hass; if (!H || !this._c) return;
      if (!this.shadowRoot) {
        const r = this.attachShadow({ mode: 'open' });
        r.innerHTML = `<style>${CSS}</style><ha-card><div class="bn" id="bn"><div class="ic" id="ic"></div><div class="vp" id="vp"><div class="rail" id="rl"></div></div><ha-icon class="fwi" icon="mdi:fire-truck"></ha-icon><div class="dots" id="dots"></div><span class="pz">pausiert</span></div><div class="dt" id="dt"><div id="dl"></div></div></ha-card>${this._c.test ? '<div class="tst" id="tst"></div>' : ''}`;
        const tst = r.getElementById('tst'); if (tst) tst.addEventListener('click', (e) => { const b = e.target.closest('[data-t]'); if (!b) return;
          if (b.dataset.t === 'live') DATA.forEach((k) => { this._T[k] = false; }); else this._T[b.dataset.t] = !this._T[b.dataset.t]; this._sig = null; this._render(); });
        // Antippen = Details auf/zu, gedrueckt halten = Text anhalten
        const bn = r.getElementById('bn'); let tm = 0, held = false;
        const up = () => { clearTimeout(tm); if (held) { held = false; bn.classList.remove('held'); if (this._anim) this._anim.play(); return true; } return false; };
        bn.addEventListener('pointerdown', () => { held = false; tm = setTimeout(() => { held = true; bn.classList.add('held'); if (this._anim) this._anim.pause(); }, 350); });
        bn.addEventListener('pointerup', () => { if (!up()) { this._open = !this._open; r.getElementById('dt').classList.toggle('on', this._open); if (this._open) this._details(); } });
        bn.addEventListener('pointercancel', up); bn.addEventListener('pointerleave', up);
        bn.addEventListener('contextmenu', (e) => e.preventDefault());
        r.getElementById('dl').addEventListener('click', (e) => { const b = e.target.closest('[data-end]'); if (!b) return;
          if (!b.classList.contains('sure')) { b.classList.add('sure'); b.lastChild.textContent = 'Wirklich beenden?'; clearTimeout(this._et); this._et = setTimeout(() => this._details(), 4000); return; }
          if (DATA.some((k) => this._T[k])) { this._T.fw = false; this._sig = null; this._render(); }
          else this._hass.callService('input_boolean', 'turn_off', { entity_id: this._c.einsatz_entity || 'input_boolean.einsatz_feuerwehr' });
          this._open = false; r.getElementById('dt').classList.remove('on'); });
      }
      const r = this.shadowRoot, L = this._sorted(this._items());
      this.toggleAttribute('gross', !!(this._c.gross || this._T.gross));
      if (this._c.test) { const tst = r.getElementById('tst'), any = Object.keys(this._T).some((k) => this._T[k]);
        const h = `<span>Test:</span><button data-t="live" class="${DATA.some((k) => this._T[k]) ? '' : 'on'}">Live</button>` + TESTS.map(([k, n]) => `<button data-t="${k}" class="${this._T[k] ? 'on' : ''}">${n}</button>`).join('')
          + '<b></b><span>Ansicht:</span>' + OPTS.map(([k, n]) => `<button data-t="${k}" class="${this._T[k] ? 'on' : ''}">${n}</button>`).join('');
        if (tst.innerHTML !== h) tst.innerHTML = h; }
      const now = Date.now(), sig = JSON.stringify(L.map((w) => [w.type, w.headline, w.level, w.start, w.end, !!w.neu])) + '|' + L.map((w) => (w.start && Date.parse(w.start) > now ? 1 : 0)).join('') + '|' + new Date().toDateString() + '|' + this._hell4(); // neu aufbauen nur bei neuen Daten, Beginn einer Vorwarnung oder Tageswechsel
      this._L = L; if (sig === this._sig) return; this._sig = sig; if (this._open) this._details();
      const bn = r.getElementById('bn');
      if (!L.length) { this.toggleAttribute('leer', !this._c.test); r.getElementById('rl').innerHTML = this._c.test ? '<span class="leer">Keine Warnungen</span>' : '';
        r.getElementById('ic').innerHTML = ''; r.getElementById('ic').style.background = 'transparent'; r.getElementById('dots').innerHTML = ''; bn.classList.remove('fw'); r.querySelector('ha-card').classList.remove('fw'); if (this._anim) { this._anim.onfinish = null; this._anim.cancel(); this._anim = null; } return; }
      this.removeAttribute('leer');
      const fw = L.some((w) => w.type === 'feuerwehr'), card = r.querySelector('ha-card');
      if (fw !== card.classList.contains('fw')) { bn.classList.toggle('fw', fw); card.classList.toggle('fw', fw);
        // Rand und Feuerwehrauto im selben Takt: beide Animationen auf die volle Sekunde der Seiten-Zeitleiste ausrichten
        const d = -((performance.now() % 1400) / 1000).toFixed(3) + 's'; card.style.animationDelay = d; const fi = r.querySelector('.fwi'); if (fi) fi.style.animationDelay = d; }
      r.getElementById('dots').innerHTML = L.length > 1 ? L.map(() => '<i></i>').join('') : '';
      // Toenung bei Unwetter (Stufe 3/4), Feuerwehr hat Vorrang
      const mx = Math.max(0, ...L.filter((w) => w.type === 'dwd' || w.type === 'nina').map((w) => w.level || 0));
      bn.style.background = fw ? '' : mx >= 3 ? this._col(L.find((w) => (w.level || 0) === mx)) + '1c' : '';
      // v1.1: je Warnung ein Durchlauf (4 s von rechts herein, links hinaus), dann die naechste
      if (!(this._i < L.length)) this._i = 0; this._load();
    }
    _details() {
      const r = this.shadowRoot, H = this._hass, L = this._L || []; if (!r) return;
      const me = (H.user && H.user.name) || '', darf = me === (this._c.beenden_user || 'Martin') || DATA.some((k) => this._T[k]);
      const zeit = (w) => { const a = w.start ? new Date(w.start) : null, e = w.end ? new Date(w.end) : null, f = (d) => (tg(d) || 'heute ') + hm(d);
        return [a && !isNaN(a) ? f(a) : '', e && !isNaN(e) ? f(e) : ''].filter(Boolean).join(' – '); };
      r.getElementById('dl').innerHTML = L.map((w) => { const I = this._icon(w), c = this._col(w); let t = '', sub = '';
        if (w.type === 'dwd') { sub = [zeit(w), 'DWD'].filter(Boolean).join(' · '); t = (w.desc ? `<p>${esc(w.desc)}</p>` : '') + (w.instr ? `<p>${esc(String(w.instr).replace(/\s*\n\s*/g, ' '))}</p>` : ''); }
        else if (w.type === 'nina') { sub = ['NINA', w.sender].filter(okv).join(' · '); t = (w.desc ? `<p>${esc(w.desc)}</p>` : '') + (okv(w.url) ? `<div class="act"><a href="${esc(w.url)}" target="_blank" rel="noopener"><ha-icon icon="mdi:open-in-new"></ha-icon>Weitere Infos</a></div>` : ''); }
        else if (w.type === 'feuerwehr') { const d = w.since ? new Date(w.since) : null; sub = d && !isNaN(d) ? `seit ${hm(d)} · ${Math.round((Date.now() - d) / 60000)} Min.` : '';
          t = (w.loc ? `<p>Ort: ${esc(w.loc)}</p>` : '') + (w.msg ? `<p>${esc(w.msg)}</p>` : '') + '<div class="act">'
            + (w.loc ? `<a href="https://maps.apple.com/?q=${encodeURIComponent(w.loc)}" target="_blank" rel="noopener"><ha-icon icon="mdi:navigation-variant"></ha-icon>Navigation</a>` : '')
            + (darf ? '<button class="end" data-end="1"><ha-icon icon="mdi:stop-circle-outline"></ha-icon><span>Einsatz beenden</span></button>' : '') + '</div>'; }
        else if (w.type === 'ent') { const d = new Date(w.since); sub = isNaN(d) ? '' : `aufgehoben ${hm(d)}`; }
        return `<div class="di"><div class="ic" style="background:${I.bg}">${I.html}</div><div class="tx"><b style="color:${c}">${esc(w.type === 'feuerwehr' && w.kw ? 'Feuerwehr-Einsatz · ' + w.kw : w.headline)}</b>${sub ? `<small>${sub}</small>` : ''}${t}</div></div>`; }).join('') || '<div class="di"><div class="tx">Keine Warnungen</div></div>';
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
      const ic = r.getElementById('ic'), I = this._icon(w); ic.style.background = I.bg; ic.style.boxShadow = I.bd || ''; ic.innerHTML = I.html; ic.classList.toggle('blink', !!I.blink);
      [...r.getElementById('dots').children].forEach((d, k) => d.classList.toggle('on', k === this._i));
    }
  }
  customElements.define(TAG, WarnungTickerCard);
  window.customCards = window.customCards || [];
  window.customCards.push({ type: TAG, name: 'Warnungs-Ticker', description: 'Endlos-Laufband fuer Feuerwehr-, NINA- und DWD-Warnungen' });
})();
