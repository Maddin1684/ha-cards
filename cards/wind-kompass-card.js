// wind-kompass-card v1.37 (28.12.2026): Zeitraum-Leiste unter der Windrose wie die anderen Umschalter (Glas, Rundung 18, gleitet, ziehbar)
// wind-kompass-card v1.36 (28.12.2026): Auswahl-Pille in Glas statt festem Grau (--auswahl-pille aus bewegung.js)
// wind-kompass-card v1.35 (28.12.2026): Umschalter wie beim Alarm – gewaehlter Teil gleitet (bewegung.js), auch ziehbar
// wind-kompass-card v1.34 (28.12.2026): Rundung der Kaesten 18 statt 10 (gemeinsame Variable --kasten-rundung aus bewegung.js)
// wind-kompass-card v1.33 (28.12.2026): Windgeschwindigkeit in der Mitte rollt (bewegung.js)
// wind-kompass-card v1.32 (16.12.2026): Mondphase aus sensor.mondphase_elm (Attribut index) - gleich wie ELMO/Wetterstation/Wetterkarte/Wettertext.
// wind-kompass-card v1.31 (10.12.2026): Wind-/Boeen-Segmente auf der Windrose transparenter (Deckkraft 0,6 statt 0,9).
// wind-kompass-card v1.30 (04.12.2026): Zusammenfassung abwechslungsreicher – mehrere Formulierungen je Lage (wechselt stuendlich), Verlauf (frischte auf / flaute ab) und Wind im Moment.
// wind-kompass-card v1.29 (04.12.2026): Zusammenfassung ohne doppeltes 'windstill' – 'überwiegend windstill (xx % der Zeit), zwischendurch Wind bis …'.
// wind-kompass-card v1.28 (01.12.2026): Mittelwind (Nadel, Windrose 'Wind', Legende) nach Beaufort/Kuestenwarnung – gelb ab 39, orange ab 62, rot ab 89, lila ab 118; Boeen weiter nach DWD (50/65/105/140)
// wind-kompass-card v1.27 (01.12.2026): Farben und Boeen-Woerter genau nach DWD – Windboeen ab 50 gelb, Sturmboeen ab 65 / schwere ab 90 orange, orkanartige ab 105 / Orkanboeen ab 120 rot, extreme Orkanboeen ab 140 lila
// wind-kompass-card v1.26 (01.12.2026): Orange (#f56300, wie DWD-Stufe 2) fuer 62–88 km/h, Rot ab 89 – gleiche Windfarben wie Wetterstation und Wetterkarte
// wind-kompass-card v1.25 (01.12.2026): Windfarben ohne Orange – gruen, gelb ab 50, rot ab 62, Lila (#bf5af2 wie Warnstufe 4) ab 118
// wind-kompass-card v1.24 (01.12.2026): Windfarben nach DWD-Stufen wie Wetterstation (gruen < 50, gelb Windboeen, orange Sturm ab 62, rot ab 89, lila Orkan ab 118); Windrose-Klassen angepasst; Text: Windboeen ab 50 gelb, Sturmboeen orange
// wind-kompass-card v1.23 (01.12.2026): Info-Symbol im Hinweiskasten auf Hoehe der ersten Textzeile.
// wind-kompass-card v1.22 (01.12.2026): Info-Symbol im Hinweiskasten mittig zum Text (wie die anderen Hinweiskaesten).
// wind-kompass-card (30.11.2026): Kartentitel-Groesse aus dem Theme (--ha-card-header-font-size, wie native Karten z. B. Raumklima)
// wind-kompass-card v1.20 (30.11.2026): Boeen-Text nach Zeitanteil wie die %-Balken – 'Nur vereinzelt kurze Böen', 'Zeitweise kräftige Böen', 'Es war böig' erst ab 25 % der Zeit über 28 km/h; Sturmböen mit 'Nur vereinzelt und kurz' / 'Zeitweise' / 'Immer wieder'.
// wind-kompass-card v1.19 (30.11.2026): Wind in Worten nach Beaufort ('wehte eine leichte Brise', 'ein frischer Wind', 'herrschte Sturm' …), Spitzenwert 'in Spitzen'.
// wind-kompass-card v1.18 (30.11.2026): schwache Boeen in Worten – unter 12 km/h 'Es gab kaum Böen.', bis 29 km/h 'Nur leichte Böen bis …'.
// wind-kompass-card v1.17 (30.11.2026): Zusammenfassung im Hinweis-Kaestchen mit Info-Symbol, Schrift wie Legende.
// wind-kompass-card v1.16 (30.11.2026): Zusammenfassung als Satz je Zeitraum unter der Windrose (z. B. 'In den letzten 3 Stunden war es schwachwindig, meist aus Südwest. Zeitweise kamen kräftige Böen bis 55 km/h auf.').
// wind-kompass-card v1.15 (28.11.2026: groessere Tippflaeche fuer die Wind-/Boeen-Balken; v1.14 (28.11.2026: nicht gewaehlter Balken transparenter, mit kleinem Tipp-Symbol und sanftem Puls als Hinweis; v1.13 (28.11.2026: Windrose umschaltbar Wind/Boeen per Tipp auf den Prozent-Balken (Standard Wind), gewaehlter Balken hervorgehoben; v1.12 (27.11.2026: Windrichtung im Kreis kleiner; grafischer Editor fuer Sensoren, Sonne/Mond und Darstellung; v1.11: Himmelsrichtungen wieder wie vorher; Text im Kreis kleiner und leicht transparent; Windnadel faehrt weich auf kuerzestem Weg um den Kreis; v1.10: Himmelsrichtungen kleiner (16) und leicht transparent; v1.9: Variante layout: umschalter – 'Aktuell' (nur Kompass) / 'Rueckblick' (Windrose, Wind-/Boeen-Anteile, Zeitraum); v1.8: Sonne/Mond bleiben immer innerhalb der Karte (Position begrenzt, Kompass etwas kleiner), Sonnengrafik ohne dunklen Kasten (screen); v1.7: wieder Original-Sonnengrafik sun.png, so gross dass der Kern der Mondgroesse entspricht; v1.6: Sonne als gezeichnete Scheibe in Mondgroesse mit leichtem Leuchten (statt sun.png mit grossem Schein); v1.5: Himmelsrichtung wird ausgeblendet, wenn Sonne/Mond davor steht; v1.4: Sonne groesser (18 %); v1.3: Kompass kleiner, Anteile senkrecht rechts daneben (Wind/Boeen, gleiche Klassen), Legende mit km/h, Windstille Apple-Grau; Sonne/Mond weiter aussen; Test-Umschalter Sonne/Mond; Kennzahlenzeile entfernt; v1.2: Balken zeigen Anteile der Geschwindigkeitsklassen (Wind und Boeen) im gewaehlten Zeitraum statt aktueller Werte; v1.1: Mond nur nach Sonnenuntergang (nie beide); Sonne/Mond weiter aussen; Zeitraum als eckiger Umschalter; Wind und Boeen als Balken mit Zonen und Maximum; v1.0: erste Version – Kompass mit Luftaufnahme, Windrichtung (Pfeil in Windfarben) und -geschwindigkeit,
// Sonne bzw. Mond (mit Mondphase) am Rand je nachdem was am Himmel steht; integrierte Windrose der letzten Stunden (1 h / 3 h / 24 h / 3 Tage) mit Geschwindigkeitsklassen in Windfarben)
(() => {
  const TAG = 'wind-kompass-card';
  if (customElements.get(TAG)) return;

  const C = { green: '#30d158', yellow: '#ffd60a', red: '#ff453a', purple: '#bf5af2', orange: '#f56300' };
  const DEF = {
    title: 'Wind', direction_entity: 'sensor.gw1100a_v2_2_5_wind_direction', speed_entity: 'sensor.gw1100a_v2_2_5_wind_speed', gust_entity: 'sensor.gw1100a_v2_2_5_wind_gust',
    background_image: '/local/drohnenaufnahme.jpeg', background_opacity: 0.6, sun: 'sun.sun', sun_image: '/local/moonphases/sun.png',
    moon_entity: 'sensor.moon_api', moon_phase_entity: 'sensor.mondphase_elm', /* v1.32: eine Mondphase fuer alle Karten (Attribut index) */ moon_images_path: '/local/mond2', period: '3h', rose: true,
  };
  // Windfarben wie bisher (compass-card bands)
  const wcol = (v) => (v >= 140 ? C.purple : v >= 105 ? C.red : v >= 65 ? C.orange : v >= 50 ? C.yellow : C.green); // v1.27: genau DWD-Warnstufen (1 Windboeen 50, 2 Sturmboeen 65, 3 orkanartig 105, 4 extreme Orkanboeen 140)
  // Klassen der Windrose (km/h); unter 1 km/h = Windstille
  const BINS = [
    { to: 6, c: 'rgba(48,209,88,.38)', l: '1–5' }, { to: 12, c: 'rgba(48,209,88,.58)', l: '6–11' }, { to: 20, c: 'rgba(48,209,88,.8)', l: '12–19' },
    { to: 29, c: 'rgba(48,209,88,.9)', l: '20–28' }, { to: 50, c: '#30d158', l: '29–49' }, { to: 65, c: C.yellow, l: '50–64' }, { to: 105, c: C.orange, l: '65–104' }, { to: 140, c: C.red, l: '105–139' }, { to: Infinity, c: C.purple, l: '≥ 140' },
  ];
  // v1.28: Mittelwind nach Beaufort und Kuestenwarnung (Starkwind Bft 6 ab 39, Sturm Bft 8 ab 62, schwerer Sturm Bft 10 ab 89, Orkan Bft 12 ab 118); Boeen bleiben bei den DWD-Stufen (BINS)
  const wcolW = (v) => (v >= 118 ? C.purple : v >= 89 ? C.red : v >= 62 ? C.orange : v >= 39 ? C.yellow : C.green);
  const BW = [
    { to: 6, c: 'rgba(48,209,88,.38)', l: '1–5' }, { to: 12, c: 'rgba(48,209,88,.58)', l: '6–11' }, { to: 20, c: 'rgba(48,209,88,.8)', l: '12–19' },
    { to: 29, c: 'rgba(48,209,88,.9)', l: '20–28' }, { to: 39, c: '#30d158', l: '29–38' }, { to: 62, c: C.yellow, l: '39–61' }, { to: 89, c: C.orange, l: '62–88' }, { to: 118, c: C.red, l: '89–117' }, { to: Infinity, c: C.purple, l: '≥ 118' },
  ];
  const PER = [['1h', '1 h', 1], ['3h', '3 h', 3], ['24h', '24 h', 24], ['72h', '3 Tage', 72]];
  const DIRS = ['N', 'NNO', 'NO', 'ONO', 'O', 'OSO', 'SO', 'SSO', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
  const MOON = ['new_moon', 'waxing_crescent', 'first_quarter', 'waxing_gibbous', 'full_moon', 'waning_gibbous', 'last_quarter', 'waning_crescent'];
  const num = (v, d = NaN) => { const n = parseFloat(v); return isNaN(n) ? d : n; };
  const esc = (s) => String(s == null ? '' : s).replace(/[<>&"]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' }[c]));
  const dc = (v) => String(Math.round(v * 10) / 10).replace('.', ',');

  const CSS = `
    :host { display:block; }
    ha-card { padding:4px 0 12px; overflow:hidden; }
    .hd { font-size:var(--ha-card-header-font-size, 24px); font-weight:400; letter-spacing:-.012em; line-height:48px; padding:12px 16px 0; color:var(--ha-card-header-color, var(--primary-text-color)); }
    :host { container-type:inline-size; }
    .main { display:grid; grid-template-columns:minmax(0,1fr) auto auto; grid-template-areas:'w b l'; align-items:center; gap:6px 10px; padding:4px 14px 0 6px; }
    .wrap { grid-area:w; position:relative; width:100%; max-width:250px; aspect-ratio:1; margin:0 auto; }
    .vb { grid-area:b; display:flex; gap:6px; } .vb:empty, .lg:empty { display:none; }
    .lg { grid-area:l; }
    @container (max-width: 380px) {
      .main { grid-template-columns:minmax(0,1fr) auto; grid-template-areas:'w b' 'l l'; padding:4px 12px 0 4px; }
      .lg { flex-direction:row !important; flex-wrap:wrap; justify-content:center; gap:4px 10px !important; }
      .vt { height:150px !important; width:22px !important; }
    }
    .vc { display:flex; flex-direction:column; align-items:center; gap:4px; font-size:10px; color:var(--secondary-text-color); cursor:pointer; -webkit-tap-highlight-color:transparent; transition:opacity .25s; }
    .vb .vc:not(.on) .vt { opacity:.32; animation:wkk-hint 2.8s ease-in-out infinite; } .vc.on { color:var(--primary-text-color); font-weight:500; }
    @keyframes wkk-hint { 0%, 100% { opacity:.32; } 50% { opacity:.5; } }
    .vc .tap { display:none; --mdc-icon-size:12px; width:12px; height:12px; color:var(--secondary-text-color); margin-top:-2px; }
    .vb .vc:not(.on) .tap { display:flex; }
    .vb .vc { position:relative; padding:4px 6px; margin:-4px -3px; } .vb .vc::after { content:''; position:absolute; inset:-10px -2px; }
    .vt { width:26px; height:190px; border-radius:7px; overflow:hidden; display:flex; flex-direction:column-reverse; background:rgba(118,118,128,.22); }
    .vt i { display:flex; align-items:center; justify-content:center; font-style:normal; font-size:9px; font-weight:500; color:rgba(0,0,0,.75); overflow:hidden; white-space:nowrap; }
    .vt i + i { border-bottom:1px solid rgba(28,28,30,.6); }
    .vt i.cm { color:#fff; }
    .seg { display:flex; align-items:center; justify-content:space-between; padding:0 16px 6px; } .seg:empty { display:none; }
    .seg .sh { font-size:11px; font-weight:500; letter-spacing:.05em; text-transform:uppercase; color:var(--secondary-text-color); }
    .seg .ic { position:relative; isolation:isolate; touch-action:pan-y; display:inline-flex; background:rgba(118,118,128,.2); border-radius:var(--kasten-rundung,18px); padding:2px; }
    .seg .ic span { font-size:11px; line-height:14px; padding:5px 11px; border-radius:var(--kasten-rundung,18px); color:var(--secondary-text-color); cursor:pointer; -webkit-tap-highlight-color:transparent; }
    .seg .ic span.on { background:var(--auswahl-pille,rgba(255,255,255,.2)); color:#fff; }
    .main.now { grid-template-columns:1fr; grid-template-areas:'w'; }
    .main.now .wrap { max-width:280px; }
    .tst { display:flex; gap:6px; padding:0 16px 6px; } .tst:empty { display:none; }
    .tst span { font-size:12px; padding:3px 10px; border-radius:6px; background:rgba(118,118,128,.24); color:var(--secondary-text-color); cursor:pointer; }
    .tst span.on { background:${C.orange}; color:#fff; }
    .wrap svg.k { position:absolute; inset:0; width:100%; height:100%; overflow:visible; }
    .arr { transition:transform 1.6s cubic-bezier(.4,0,.2,1); transform-origin:150px 150px; }
    .arr path { transition:fill .6s, stroke .6s; }
    .ctr { position:absolute; left:50%; top:50%; transform:translate(-50%,-50%); text-align:center; pointer-events:none; text-shadow:0 1px 6px rgba(0,0,0,.6); }
    .ctr .d { font-size:16px; font-weight:500; line-height:19px; color:rgba(255,255,255,.72); }
    .ctr .v { font-size:26px; font-weight:400; line-height:28px; color:rgba(255,255,255,.88); white-space:nowrap; }
    .ctr .v small { font-size:13px; color:rgba(255,255,255,.7); margin-left:4px; }
    .sky { position:absolute; width:11%; aspect-ratio:1; transform:translate(-50%,-50%); transition:left 1s, top 1s; pointer-events:none; filter:drop-shadow(0 0 6px rgba(255,255,255,.25)); }
    .sky img { width:100%; height:100%; object-fit:contain; display:block; }
    .sky.sun { width:26%; }
    .sky.sun img { filter:none; mix-blend-mode:screen; }
    .sky .sd { display:block; width:100%; height:100%; border-radius:50%; background:radial-gradient(circle at 40% 38%, #fffbe8 0%, #ffe38a 38%, #ffc23d 72%, #ff9f0a 100%);
      box-shadow:0 0 6px 2px rgba(255,214,10,.55), 0 0 16px 6px rgba(255,159,10,.28); animation:wkk-sun 3s ease-in-out infinite; }
    @keyframes wkk-sun { 0%, 100% { box-shadow:0 0 6px 2px rgba(255,214,10,.55), 0 0 16px 6px rgba(255,159,10,.28); } 50% { box-shadow:0 0 8px 3px rgba(255,214,10,.7), 0 0 22px 9px rgba(255,159,10,.35); } }
    .sum { display:flex; align-items:flex-start; gap:7px; margin:10px 16px 0; padding:7px 10px; border-radius:var(--kasten-rundung,18px); background:rgba(118,118,128,.16); font-size:10px; line-height:1.45; color:var(--secondary-text-color); } .sum:empty { display:none; } .sum ha-icon { --mdc-icon-size:14px; display:flex; flex:none; align-items:center; height:14.5px; color:var(--secondary-text-color); } .sum b { font-weight:500; color:var(--primary-text-color); }
    .pills { position:relative; isolation:isolate; touch-action:pan-y; -webkit-user-select:none; user-select:none; display:flex; margin:12px 16px 0; background:rgba(118,118,128,.2); border-radius:var(--kasten-rundung,18px); padding:2px; }
    .pills:empty { display:none; }
    .pills span { flex:1; text-align:center; font-size:12px; line-height:16px; padding:6px 0; border-radius:var(--kasten-rundung,18px); color:var(--secondary-text-color); cursor:pointer; -webkit-tap-highlight-color:transparent; }
    .pills span.on { background:var(--auswahl-pille,rgba(255,255,255,.2)); color:#fff; }
    .bars { margin:12px 16px 0; display:flex; flex-direction:column; gap:8px; }
    .br { display:grid; grid-template-columns:40px 1fr; align-items:center; gap:8px; font-size:12px; color:var(--secondary-text-color); }
    .br .vv { text-align:right; color:var(--primary-text-color); font-variant-numeric:tabular-nums; white-space:nowrap; }
    .br .vv small { color:var(--secondary-text-color); font-size:10px; }
    .tk { display:flex; height:16px; border-radius:5px; background:rgba(118,118,128,.22); overflow:hidden; }
    .tk i { display:flex; align-items:center; justify-content:center; font-style:normal; font-size:9px; font-weight:500; color:rgba(0,0,0,.75); white-space:nowrap; overflow:hidden; }
    .tk i + i { border-left:1px solid rgba(28,28,30,.6); }
    .tk .z { position:absolute; top:0; bottom:0; opacity:.28; }
    .tk .f { position:absolute; left:0; top:0; bottom:0; border-radius:4px; transition:width .8s ease; }
    .tk .mx { position:absolute; top:-3px; bottom:-3px; width:2px; margin-left:-1px; border-radius:1px; background:rgba(255,255,255,.55); }
    .br.sc { margin-top:-6px; font-size:9px; line-height:10px; }
    .lg { display:flex; flex-direction:column-reverse; gap:5px; font-size:10px; color:var(--secondary-text-color); font-variant-numeric:tabular-nums; }
    .lg span { display:inline-flex; align-items:center; gap:4px; white-space:nowrap; }
    .lg i { width:10px; height:10px; border-radius:3px; display:inline-block; }
    .lg b { font-weight:500; color:var(--primary-text-color); }
  `;

  class WindKompassCard extends HTMLElement {
    setConfig(c) { this._c = Object.assign({}, DEF, c || {}); this._per = this._c.period; this._hist = null; this._histAt = 0; if (this._root) this._build(); }
    getCardSize() { return 8; }
    getGridOptions() { return { columns: 12, rows: 'auto' }; }
    static getStubConfig() { return {}; }
    static getConfigElement() { return document.createElement(TAG + '-editor'); }
    connectedCallback() { if (!this._root) this._build(); this._iv = setInterval(() => { this._histAt = 0; this._load(); }, 300000); this._load(); }
    disconnectedCallback() { clearInterval(this._iv); }
    set hass(h) { this._hass = h; if (!this._root) this._build(); this._load(); this._render(); }

    _build() {
      const r = this.shadowRoot || this.attachShadow({ mode: 'open' });
      this._root = r;
      r.innerHTML = `<style>${CSS}</style><ha-card><div class="hd"></div><div class="tst" id="tst"></div><div class="seg" id="seg"></div>
        <div class="main"><div class="wrap" id="wrap"><svg class="k" id="k" viewBox="0 0 300 300"></svg><svg class="k" viewBox="0 0 300 300"><defs><linearGradient id="wka" x1="0" y1="0" x2="0" y2="1"><stop id="wka1" offset="0"/><stop id="wka2" offset="1" stop-opacity=".25"/></linearGradient></defs><g class="arr" id="arrg"><path id="arrp" d="M150,66 L139,38 L150,46 L161,38 Z" fill="url(#wka)" stroke-width="1" stroke-linejoin="round"/></g></svg><div id="sky"></div><div class="ctr" id="ctr"></div></div>
        <div class="vb" id="bars"></div><div class="lg" id="lg"></div></div><div class="sum" id="sum"></div><div class="pills sg" id="pills"></div></ha-card>`;
      r.querySelector('ha-card').addEventListener('click', (ev) => {
        const sr = ev.target.closest('[data-src]'); if (sr) { this._src = sr.dataset.src; this._last = {}; this._render(true); return; }
        const mm = ev.target.closest('[data-m]'); if (mm) { this._mode = mm.dataset.m; this._last = {}; this._render(true); return; }
        const tt = ev.target.closest('[data-sk]'); if (tt) { this._sk = tt.dataset.sk; this._render(true); return; }
        const p = ev.target.closest('[data-p]'); if (p) { this._per = p.dataset.p; this._histAt = 0; this._hist = null; this._last = {}; this._load(); this._render(true); return; }
        if (ev.target.closest('#wrap')) { const e = new Event('hass-more-info', { bubbles: true, composed: true }); e.detail = { entityId: this._c.speed_entity }; this.dispatchEvent(e); }
      });
      this._last = {};
      this._render(true);
    }
    _set(id, html) { if (this._last[id] === html) return; this._last[id] = html; const e = this._root.getElementById(id); if (e) { const rz = id === 'ctr' && window.__rolle ? window.__rolle(e) : null; e.innerHTML = html; if (rz) rz(); } }

    /* ---------- Verlauf fuer die Windrose ---------- */
    async _load() {
      if (!this._hass || !this._c.rose || this._busy || Date.now() - this._histAt < 300000) return;
      this._busy = true; this._histAt = Date.now();
      const per = this._per, hrs = (PER.find((p) => p[0] === per) || PER[1])[2];
      try {
        const now = Date.now(), from = now - hrs * 3600000, E = [this._c.direction_entity, this._c.speed_entity, this._c.gust_entity].filter(Boolean);
        const r = await this._hass.callWS({ type: 'history/history_during_period', start_time: new Date(from).toISOString(), end_time: new Date(now).toISOString(), entity_ids: E, minimal_response: true, no_attributes: true, significant_changes_only: false });
        const ser = (e) => ((r && r[e]) || []).map((x) => ({ t: (x.lu || x.lc || 0) * 1000 || Date.parse(x.last_updated || x.last_changed), v: parseFloat(x.s != null ? x.s : x.state) })).filter((x) => isFinite(x.v) && isFinite(x.t)).sort((a, b) => a.t - b.t);
        const D = ser(this._c.direction_entity), S = ser(this._c.speed_entity), G = this._c.gust_entity ? ser(this._c.gust_entity) : [];
        // gleichmaessig abtasten (je nach Zeitraum 1–5 min) und Richtung/Geschwindigkeit paaren
        const step = hrs <= 3 ? 60000 : hrs <= 24 ? 120000 : 300000;
        const cnt = Array.from({ length: 16 }, () => BW.map(() => 0)), gcnt = Array.from({ length: 16 }, () => BINS.map(() => 0)), gb = BINS.map(() => 0); let sA = 0, nA = 0, sB = 0, nB = 0, calm = 0, n = 0, i = 0, j = 0, q = 0, d = null, s = null, g = null, gn = 0, gcalm = 0, smax = 0, sum = 0;
        for (let t = from; t <= now; t += step) {
          while (i < D.length && D[i].t <= t) d = D[i++].v;
          while (j < S.length && S[j].t <= t) s = S[j++].v;
          while (q < G.length && G[q].t <= t) g = G[q++].v;
          if (g != null) { gn++; if (g < 1) gcalm++; else { const gi = BINS.findIndex((x) => g < x.to); gb[gi]++; if (d != null) gcnt[Math.round((((d % 360) + 360) % 360) / 22.5) % 16][gi]++; } }
          if (d == null || s == null) continue;
          n++; sum += s; smax = Math.max(smax, s); if (t < (from + now) / 2) { sA += s; nA++; } else { sB += s; nB++; }
          if (s < 1) { calm++; continue; }
          const sec = Math.round((((d % 360) + 360) % 360) / 22.5) % 16, b = BW.findIndex((x) => s < x.to);
          cnt[sec][b]++;
        }
        const gmax = G.filter((x) => x.t >= from).reduce((m, x) => Math.max(m, x.v), 0);
        if (per === this._per) { this._hist = { cnt, gcnt, calm, n, smax, avg: n ? sum / n : 0, gmax, gb, gn, gcalm, a1: nA ? sA / nA : null, a2: nB ? sB / nB : null }; this._last.k = null; this._render(true); }
      } catch (e) { console.warn(TAG, e); }
      this._busy = false;
    }

    /* ---------- Darstellung ---------- */
    _render(force) {
      const H = this._hass; if (!H || !this._root) return;
      const c = this._c, ds = H.states[c.direction_entity], ss = H.states[c.speed_entity];
      const dir = ds ? num(ds.state, 0) : 0, sp = ss ? num(ss.state, 0) : 0;
      const sun = H.states[c.sun], mo = c.moon_entity && H.states[c.moon_entity];
      const sk = c.test ? (this._sk || 'live') : 'live';
      const sunUp = sk === 'sun' || (sk === 'live' && sun && sun.state === 'above_horizon'), moonUp = sk === 'moon' || (sk === 'live' && !sunUp && mo && (mo.state === 'up' || num(mo.attributes.moon_altitude, -1) > 0));
      const sunAz = sun ? num(sun.attributes.azimuth, 180) : 180, moonAz = mo ? num(mo.attributes.moon_azimuth, 120) : 120;
      this._set('tst', c.test ? [['live', 'Live'], ['sun', 'Sonne'], ['moon', 'Mond']].map(([k, l]) => `<span data-sk="${k}" class="${k === sk ? 'on' : ''}">${l}</span>`).join('') : '');
      const sig = [this._mode, sk, dir, sp, sunUp, sun && Math.round(num(sun.attributes.azimuth, 0)), moonUp, mo && Math.round(num(mo.attributes.moon_azimuth, 0)), this._per, this._src, !!this._hist].join('|');
      if (!force && sig === this._sig) return; this._sig = sig;
      this._root.querySelector('.hd').textContent = c.title || ''; this._root.querySelector('.hd').style.display = c.title ? '' : 'none';
      const R = 86, cx = 150, cy = 150, col = wcolW(sp);
      // Windrose
      let rose = '';
      const sw = c.layout === 'umschalter', mode = sw ? (this._mode || 'now') : 'past', past = mode === 'past';
      this._set('seg', sw ? `<span class="sh">${past ? 'Rückblick ' + (PER.find((p) => p[0] === this._per) || PER[1])[1] : 'Aktuell'}</span><span class="ic"><span data-m="now" class="${past ? '' : 'on'}">Aktuell</span><span data-m="past" class="${past ? 'on' : ''}">Rückblick</span></span>` : '');
      this._root.querySelector('.main').classList.toggle('now', !past);
      const h = past ? this._hist : null;
      const useG = this._src === 'gust' && h && h.gn, RC = h ? (useG ? h.gcnt : h.cnt) : null;
      if (c.rose && h && h.n) {
        const tot = useG ? h.gn : h.n, mx = Math.max(...RC.map((a) => a.reduce((x, y) => x + y, 0))) / tot || 1, k = (R - 6) / Math.max(mx, 0.08);
        let rings = '';
        [0.25, 0.5, 0.75, 1].forEach((f) => { const rr = 18 + (R - 24) * f; rings += `<circle cx="150" cy="150" r="${rr.toFixed(1)}" fill="none" stroke="rgba(255,255,255,.14)" stroke-width=".8"/>`; });
        rose += rings;
        RC.forEach((a, sec) => {
          let r0 = 18;
          a.forEach((v, b) => {
            if (!v) return; const r1 = r0 + v / tot * k;
            const a0 = (sec * 22.5 - 8.5 - 90) * Math.PI / 180, a1 = (sec * 22.5 + 8.5 - 90) * Math.PI / 180;
            const p = (rr, an) => `${(cx + rr * Math.cos(an)).toFixed(1)},${(cy + rr * Math.sin(an)).toFixed(1)}`;
            rose += `<path d="M${p(r0, a0)}L${p(r1, a0)}A${r1.toFixed(1)},${r1.toFixed(1)} 0 0 1 ${p(r1, a1)}L${p(r0, a1)}A${r0},${r0} 0 0 0 ${p(r0, a0)}Z" fill="${(useG ? BINS : BW)[b].c}"/>`;
            r0 = r1;
          });
        });
      }
      // Kompass: Luftbild, Rose, Ring, Himmelsrichtungen, Pfeil (zeigt von der Windherkunft zur Mitte)
      // Himmelsrichtung ausblenden, wenn Sonne/Mond direkt davor steht (Abstand < 25°)
      const bodyAz = sunUp ? sunAz : moonUp ? moonAz : null;
      const near = (a) => bodyAz != null && Math.abs(((bodyAz - a + 540) % 360) - 180) < 25;
      const lbl = [['N', 0], ['O', 90], ['S', 180], ['W', 270]].map(([t, a]) => { const an = (a - 90) * Math.PI / 180, rr = R + 17; return `<text x="${(cx + rr * Math.cos(an)).toFixed(1)}" y="${(cy + rr * Math.sin(an)).toFixed(1)}" fill="${C.orange}" font-size="20" text-anchor="middle" dominant-baseline="central" opacity="${near(a) ? 0.15 : 1}" style="transition:opacity .6s">${t}</text>`; }).join('');
      const svg = `<defs><clipPath id="wkc"><circle cx="150" cy="150" r="${R}"/></clipPath>
        <radialGradient id="wkd"><stop offset="0" stop-color="#000" stop-opacity=".45"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
</defs>
        <g clip-path="url(#wkc)"><rect x="${cx - R}" y="${cy - R}" width="${2 * R}" height="${2 * R}" fill="#1c1c1e"/>
        ${c.background_image ? `<image href="${esc(c.background_image)}" x="${cx - R}" y="${cy - R}" width="${2 * R}" height="${2 * R}" preserveAspectRatio="xMidYMid slice" opacity="${num(c.background_opacity, 0.6)}"/>` : ''}
        <g opacity=".6">${rose}</g><circle cx="150" cy="150" r="62" fill="url(#wkd)"/></g>
        <circle cx="150" cy="150" r="${R}" fill="none" stroke="${C.orange}" stroke-width="3"/>${lbl}
`;
      this._set('k', svg);
      // Windnadel faehrt auf kuerzestem Weg um den Kreis (kein Springen)
      const ap = this._root.getElementById('arrp'), ag = this._root.getElementById('arrg');
      if (ap && ag) {
        ap.setAttribute('d', `M150,${cy - R + 2} L139,${cy - R - 26} L150,${cy - R - 18} L161,${cy - R - 26} Z`); ap.setAttribute('stroke', col);
        this._root.getElementById('wka1').setAttribute('stop-color', col); this._root.getElementById('wka2').setAttribute('stop-color', col);
        if (this._ang == null) { this._ang = dir; ag.style.transition = 'none'; ag.style.transform = `rotate(${dir}deg)`; void ag.getBoundingClientRect(); ag.style.transition = ''; }
        else { const cur = ((this._ang % 360) + 360) % 360, d = ((dir - cur + 540) % 360) - 180; if (Math.abs(d) > 0.5) { this._ang += d; ag.style.transform = `rotate(${this._ang}deg)`; } }
      }
      const dirTxt = DIRS[Math.round((((dir % 360) + 360) % 360) / 22.5) % 16];
      this._set('ctr', `<div class="d">${dirTxt}</div><div class="v">${Math.round(sp)}<small>km/h</small></div>`);
      // Sonne / Mond am Rand
      let sky = '';
      // Position am Aussenkreis; so begrenzt, dass die Grafik nie aus der Karte laeuft (half = halbe Breite in %)
      const pos = (az, half) => { const an = (az - 90) * Math.PI / 180, rr = R + 40, cl = (v) => Math.max(half, Math.min(100 - half, v)); return `left:${cl((cx + rr * Math.cos(an)) / 3).toFixed(2)}%;top:${cl((cy + rr * Math.sin(an)) / 3).toFixed(2)}%`; };
      if (sunUp) sky += `<div class="sky sun" style="${pos(sunAz, 13)}">${c.sun_image && c.sun_image !== 'css' ? `<img src="${esc(c.sun_image)}" alt="">` : '<b class="sd"></b>'}</div>`;
      if (moonUp) {
        const phS = c.moon_phase_entity && H.states[c.moon_phase_entity], ph = phS ? Math.max(0, Math.min(7, Math.round(num(phS.attributes && phS.attributes.index != null ? phS.attributes.index : phS.state, 4)))) : 4;
        sky += `<div class="sky" style="${pos(moonAz, 5.5)}"><img src="${esc(c.moon_images_path.replace(/\/$/, ''))}/${MOON[ph]}.png" alt=""></div>`;
      }
      this._set('sky', sky);
      // Wind und Boeen: Anteile der Geschwindigkeitsklassen als senkrechte Balken (unten still, nach oben staerker)
      const CALM = '#8e8e93';
      const dist = (arr, calm, tot, BB = BINS) => { if (!tot) return ''; const seg = [[CALM, calm, 1]].concat(BB.map((b, k) => [b.c, arr[k], 0]));
        return seg.filter((x) => x[1] > 0).map(([cc, v, cm]) => { const pc = v / tot * 100; return `<i class="${cm ? 'cm' : ''}" style="height:${pc.toFixed(2)}%;background:${cc}">${pc >= 8 ? Math.round(pc) + '%' : ''}</i>`; }).join(''); };
      const bars = h && h.n ? `<div class="vc${useG ? '' : ' on'}" data-src="wind"><div class="vt">${dist(h.cnt.reduce((m, a) => m.map((x, k) => x + a[k]), BW.map(() => 0)), h.calm, h.n, BW)}</div>Wind<ha-icon class="tap" icon="mdi:gesture-tap"></ha-icon></div>`
        + (h.gn ? `<div class="vc${useG ? ' on' : ''}" data-src="gust"><div class="vt">${dist(h.gb, h.gcalm, h.gn)}</div>Böen<ha-icon class="tap" icon="mdi:gesture-tap"></ha-icon></div>` : '') : '';
      this._set('bars', past ? bars : '');
      // Zeitraum und Legende
      this._set('pills', c.rose && past ? PER.map(([k, l]) => `<span data-p="${k}" class="${k === this._per ? 'on' : ''}">${l}</span>`).join('') : '');
      if (c.rose && h && h.n) {
        const LB = useG ? BINS : BW, sums = useG ? (h.gb || []) : BW.map((_, b) => h.cnt.reduce((m, a) => m + a[b], 0)); // Legende passend zur gewaehlten Anzeige (Wind / Boeen)
        this._set('lg', `<span><i style="background:${CALM}"></i>still</span>` + LB.map((b, i) => (sums[i] ? `<span><i style="background:${b.c}"></i>${b.l} km/h</span>` : '')).join(''));
      } else { this._set('lg', c.rose && past ? '<span>lädt …</span>' : ''); }
      this._set('sum', c.rose && past && h && h.n ? `<ha-icon icon="mdi:information-outline"></ha-icon><span>${this._summary(h, sp)}</span>` : '');
    }
    // v1.16: Zusammenfassung des gewaehlten Zeitraums in Worten
    // v1.30: abwechslungsreicher – mehrere Formulierungen je Lage (stuendlich wechselnd, kein Flackern), Verlauf (frischte auf / flaute ab) und Hinweis auf den Wind jetzt
    _summary(h, now) {
      const per = this._per, d0 = new Date(), seed = [...(per + d0.toDateString() + d0.getHours())].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
      let k = 0; const pick = (a) => a[(seed + 13 * k++) % a.length];
      const ZTs = { '1h': ['In der letzten Stunde', 'Während der letzten Stunde', 'Im Lauf der letzten Stunde'], '3h': ['In den letzten drei Stunden', 'Während der letzten drei Stunden', 'Im Lauf der letzten drei Stunden'],
        '24h': ['In den letzten 24 Stunden', 'Über den ganzen Tag gesehen', 'Im Lauf der letzten 24 Stunden'], '72h': ['In den letzten drei Tagen', 'Über die letzten drei Tage', 'Im Lauf der letzten drei Tage'] }[per] || ['Zuletzt'];
      const ZT = pick(ZTs), zt = ZT.charAt(0).toLowerCase() + ZT.slice(1);
      const R8 = ['Nord', 'Nordost', 'Ost', 'Südost', 'Süd', 'Südwest', 'West', 'Nordwest'];
      const f = (v) => Math.round(v), still = h.calm / h.n, avg = h.avg, gm = h.gmax || 0, pc = Math.round(still * 100);
      const sek = h.cnt.map((a) => a.reduce((x, y) => x + y, 0)), tot = sek.reduce((x, y) => x + y, 0);
      const r8 = R8.map((_, i) => sek[(2 * i + 15) % 16] / 2 + sek[2 * i] + sek[(2 * i + 1) % 16] / 2);
      const top = r8.indexOf(Math.max(...r8)), anteil = tot ? r8[top] / tot : 0, RB = `<b>${R8[top]}</b>`;
      const ri = tot && anteil >= 0.35 ? pick(anteil >= 0.6 ? [`, meist aus ${RB}`, `, fast immer aus ${RB}`, ` – klar aus ${RB}`] : [`, vorwiegend aus ${RB}`, `, überwiegend aus ${RB}`, ` – hauptsächlich aus ${RB}`])
        : tot ? pick([', aus wechselnden Richtungen', ', ohne feste Richtung', ' – die Richtung wechselte ständig']) : '';
      const sp = h.smax >= avg + 3 ? f(h.smax) : 0;
      // Wind jetzt (nur wenn er deutlich vom Zeitraum abweicht)
      const jetzt = now == null ? '' : avg >= 6 && now < 1 ? ' ' + pick(['Im Moment ist es windstill.', 'Gerade hat sich der Wind ganz gelegt.', 'Aktuell rührt sich nichts.'])
        : now >= 12 && now >= avg * 2 ? ' ' + pick([`Gerade weht es mit ${f(now)} km/h deutlich kräftiger.`, `Im Moment legt der Wind zu – ${f(now)} km/h.`, `Aktuell ${f(now)} km/h, spürbar mehr als zuvor.`]) : '';
      // Verlauf: erste gegen zweite Haelfte des Zeitraums
      const a1 = h.a1, a2 = h.a2, dv = a1 != null && a2 != null ? a2 - a1 : 0, sw = Math.max(3, (a1 || 0) * 0.4);
      const trend = avg < 2 ? '' : dv >= sw ? ' ' + pick(['Zum Ende hin frischte der Wind spürbar auf.', 'Gegen Ende legte der Wind zu.', 'In der zweiten Hälfte wurde es windiger.'])
        : dv <= -sw ? ' ' + pick(['Zuletzt ließ der Wind deutlich nach.', 'Gegen Ende flaute es ab.', 'In der zweiten Hälfte wurde es ruhiger.']) : '';
      if (still >= 0.8 && gm < 12) return pick([`${ZT} war es <b>vollkommen windstill</b>.`, `${ZT} regte sich <b>kein Lüftchen</b>.`, `<b>Flaute</b> – ${zt} bewegte sich kaum ein Blatt.`]) + jetzt;
      let t;
      if (avg < 2 && still >= 0.4) t = pick([`${ZT} war es <b>überwiegend windstill</b> (${pc} % der Zeit)`, `${ZT} herrschte meist <b>Flaute</b>, ${pc} % der Zeit ganz ohne Wind`, `Ruhige Luft: ${zt} war es zu ${pc} % <b>windstill</b>`])
        + (sp ? pick([`, zwischendurch Wind bis ${sp} km/h`, `, nur ab und zu frischte es auf bis ${sp} km/h`, `, selten mehr als ein Hauch (höchstens ${sp} km/h)`]) : '') + ri + '.';
      else {
        // Formulierung nach Beaufort (Mittelwind), je Stufe mehrere Woerter
        const W = avg < 2 ? ['kaum Wind', 'nur ein Hauch', 'fast kein Wind'] : avg < 6 ? ['ein schwacher Wind', 'ein laues Lüftchen', 'ein leichter Hauch'] : avg < 12 ? ['eine leichte Brise', 'eine sanfte Brise', 'ein leichter Wind']
          : avg < 20 ? ['ein mäßiger Wind', 'spürbarer Wind', 'eine frische Brise'] : avg < 29 ? ['ein frischer Wind', 'ein kräftiger Wind', 'ordentlich Wind'] : avg < 39 ? ['ein starker Wind', 'kräftiger, böiger Wind']
          : avg < 50 ? ['steifer Wind', 'sehr kräftiger Wind'] : avg < 62 ? ['stürmischer Wind'] : avg < 75 ? ['Sturm'] : avg < 89 ? ['schwerer Sturm'] : ['orkanartiger Sturm'];
        const w = pick(W), wc = w.charAt(0).toUpperCase() + w.slice(1), sx = sp ? pick([`, in Spitzen ${sp} km/h`, `, zeitweise ${sp} km/h`, ` bei Spitzen bis ${sp} km/h`]) : '';
        t = pick([`${ZT} wehte <b>${w}</b> (Ø ${f(avg)} km/h${sx})${ri}.`, `<b>${wc}</b> ${zt}: im Schnitt ${f(avg)} km/h${sx}${ri}.`, `${ZT} herrschte <b>${w}</b> mit durchschnittlich ${f(avg)} km/h${sx}${ri}.`]);
        if (still >= 0.4 && avg < 12) t += ' ' + pick(['Zwischendurch war es immer wieder windstill.', 'Dazwischen gab es immer wieder ruhige Phasen.', 'Mehrmals schlief der Wind ganz ein.']);
      }
      t += trend;
      // Boeen: Wortwahl nach Zeitanteil (wie die %-Balken), nicht nur nach der staerksten Boe
      const gb = h.gb || [], gn = h.gn || 0, ant = (i) => gn ? gb.slice(i).reduce((x, y) => x + y, 0) / gn : 0;
      const p29 = ant(4), p50 = ant(5), p62 = ant(6), pz = (v) => (v < 0.01 ? 'unter 1' : Math.round(v * 100)) + ' % der Zeit';
      const oft = (p) => (p >= 0.25 ? pick(['Immer wieder', 'Häufig']) : p >= 0.08 ? pick(['Zeitweise', 'Phasenweise']) : pick(['Nur vereinzelt und kurz', 'Ganz vereinzelt']));
      const art = (g) => `<b style="color:${wcol(g)}">${g >= 140 ? 'extreme Orkanböen' : g >= 120 ? 'Orkanböen' : g >= 105 ? 'orkanartige Böen' : g >= 90 ? 'schwere Sturmböen' : 'Sturmböen'}</b>`;
      const leicht = () => ' ' + pick([`Nur leichte Böen bis ${f(gm)} km/h.`, `Die Böen blieben harmlos – höchstens ${f(gm)} km/h.`, `Selbst die Böen kamen nicht über ${f(gm)} km/h.`]);
      const kaum = () => ' ' + pick(['Es gab kaum Böen.', 'Nennenswerte Böen blieben aus.', 'Böen? Fehlanzeige.']);
      if (!gn) {
        if (gm >= 65) t += ' ' + pick([`Es gab ${art(gm)} bis ${f(gm)} km/h.`, `Dabei traten ${art(gm)} bis ${f(gm)} km/h auf.`]);
        else if (gm >= 50) t += ' ' + pick([`Es gab <b style="color:${C.yellow}">Windböen</b> bis ${f(gm)} km/h.`, `Einzelne <b style="color:${C.yellow}">Windböen</b> erreichten ${f(gm)} km/h.`]);
        else if (gm >= 29) t += ' ' + pick([`Es gab Böen bis ${f(gm)} km/h.`, `Die stärkste Böe brachte es auf ${f(gm)} km/h.`]);
        else if (gm >= 12) t += leicht();
        else t += kaum();
      } else if (gm >= 65) t += ` ${oft(p62)} ${pick(['gab es', 'fegten'])} ${art(gm)} bis ${f(gm)} km/h ${pick(['', 'übers Haus '])}(${pz(p62)}).`.replace('  ', ' ');
      else if (gm >= 50) t += ` ${oft(p50)} ${pick(['gab es', 'kamen'])} <b style="color:${C.yellow}">Windböen</b> bis ${f(gm)} km/h (${pz(p50)}).`;
      else if (gm >= 29) {
        if (p29 >= 0.25) t += ' ' + pick([`Es war <b>böig</b>, Böen bis ${f(gm)} km/h (${pz(p29)} über 28 km/h).`, `Ziemlich <b>böig</b>: ${pz(p29)} über 28 km/h, in der Spitze ${f(gm)} km/h.`]);
        else if (p29 >= 0.08) t += ' ' + pick([`Zeitweise kamen <b>kräftige Böen</b> bis ${f(gm)} km/h auf (${pz(p29)}).`, `Ab und zu fuhren <b>kräftige Böen</b> bis ${f(gm)} km/h dazwischen (${pz(p29)}).`]);
        else t += ' ' + pick([`Nur vereinzelt kurze Böen bis ${f(gm)} km/h (${pz(p29)}), sonst leichte Böen.`, `Eine kurze Böe erreichte ${f(gm)} km/h – sonst blieb es bei leichten Böen.`]);
      } else if (gm >= 12) t += leicht();
      else t += kaum();
      return t + jetzt;
    }
  }
  customElements.define(TAG, WindKompassCard);

  /* ---------- Grafischer Editor ---------- */
  const SCHEMA = [
    { name: 'title', selector: { text: {} } },
    { type: 'expandable', name: '', title: 'Wind-Sensoren', expanded: true, schema: [
      { name: 'direction_entity', selector: { entity: { domain: 'sensor' } } },
      { name: 'speed_entity', selector: { entity: { domain: 'sensor' } } },
      { name: 'gust_entity', selector: { entity: { domain: 'sensor' } } },
    ] },
    { type: 'expandable', name: '', title: 'Sonne und Mond', schema: [
      { name: 'sun', selector: { entity: { domain: 'sun' } } },
      { name: 'sun_image', selector: { text: {} } },
      { name: 'moon_entity', selector: { entity: {} } },
      { name: 'moon_phase_entity', selector: { entity: { domain: 'sensor' } } },
      { name: 'moon_images_path', selector: { text: {} } },
    ] },
    { type: 'expandable', name: '', title: 'Darstellung', schema: [
      { name: 'background_image', selector: { text: {} } },
      { name: 'background_opacity', selector: { number: { min: 0, max: 1, step: 0.05, mode: 'slider' } } },
      { name: 'rose', selector: { boolean: {} } },
      { name: 'period', selector: { select: { mode: 'dropdown', options: PER.map(([v, l]) => ({ value: v, label: l })) } } },
    ] },
  ];
  const LBL = { title: 'Titel', direction_entity: 'Windrichtung (°)', speed_entity: 'Windgeschwindigkeit (km/h)', gust_entity: 'Böen (km/h)',
    sun: 'Sonne', sun_image: 'Sonnen-Grafik', moon_entity: 'Mond (mit moon_azimuth)', moon_phase_entity: 'Mondphase (Index 0–7)', moon_images_path: 'Ordner Mondbilder',
    background_image: 'Hintergrundbild', background_opacity: 'Deckkraft Hintergrund', rose: 'Windrose und Anteile anzeigen', period: 'Zeitraum (Start)' };
  class WindKompassEditor extends HTMLElement {
    setConfig(c) { this._c = Object.assign({}, c || {}); this._draw(); }
    set hass(h) { this._hass = h; if (this._f) this._f.hass = h; else this._draw(); }
    _draw() {
      if (!this._hass || !this._c) return;
      if (!this._f) {
        this._f = document.createElement('ha-form');
        this._f.computeLabel = (s) => LBL[s.name] || s.name;
        this._f.addEventListener('value-changed', (ev) => {
          const v = Object.assign({}, this._c, ev.detail.value);
          Object.keys(v).forEach((k) => { if (k !== 'type' && (v[k] === '' || v[k] == null)) delete v[k]; });
          this._c = v; this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: v }, bubbles: true, composed: true }));
        });
        this.appendChild(this._f);
      }
      this._f.hass = this._hass; this._f.schema = SCHEMA;
      const d = Object.assign({}, DEF, this._c); delete d.type; this._f.data = d;
    }
  }
  if (!customElements.get(TAG + '-editor')) customElements.define(TAG + '-editor', WindKompassEditor);
  window.customCards = window.customCards || [];
  window.customCards.push({ type: TAG, name: 'Wind-Kompass', description: 'Windrichtung und -geschwindigkeit mit Luftbild, Sonne/Mond und Windrose' });
})();
