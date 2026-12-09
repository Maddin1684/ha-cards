// niederschlag-warum-card.js v3.7 (09.12.2026): window.wetterWarum.verschoben(h) fuer den Live-Untertitel der Admin-Kachel 'Radar-Angleichung'.
// niederschlag-warum-card.js v3.6 (09.12.2026): Zeile 'Stand' mit den Aktualisierungszeiten der Quellen (Station, Hoehenwerte, Nowcast, Kamera, DWD, Modell), gelb wenn ueberfaellig.
// niederschlag-warum-card.js v3.5 (09.12.2026): Stunden-Kasten kennzeichnet die Modellwerte (Wetterlage des Modells kann von der Einordnung abweichen).
// niederschlag-warum-card.js v3.4 (09.12.2026): 12-h-Streifen mit denselben Regeln und Grenzwerten wie die Sensoren (Feuchttemperatur aus Modell), jetzt = Einordnung oben.
// niederschlag-warum-card.js v3.3 (09.12.2026): Regeln als Gruppen Eisregen/Schnee/Schneeregen/Regen mit Urteil (trifft zu / trifft nicht zu), 'muss stimmen' vs. 'eins davon reicht'; nicht zutreffende Gruppen ausgegraut.
// niederschlag-warum-card.js v3.2 (09.12.2026): Melde-Knoepfe gesperrt, solange nichts faellt (sensor.niederschlagsart = trocken).
// niederschlag-warum-card.js v3.1 (09.12.2026): Melden mit Rueckfrage (Melden gruen / Abbrechen grau, verfaellt nach 15 s).
// niederschlag-warum-card.js v3.0 (09.12.2026): Melden (Schnee/Schneeregen/Regen/Eisregen) setzt input_select.niederschlag_meldung sofort und stellt die Grenzwerte (input_number.grenze_*, radar_schneeregen_band) nach; Liste der gelernten Werte, Zuruecksetzen.
// niederschlag-warum-card.js v2.5 (09.12.2026): Radar-Angleichung zeichnet das Schneeregen-Band (Uebergang) unter der Grenze ein.
// niederschlag-warum-card.js v2.4 (09.12.2026): Radar-Angleichung - faellt nichts, zaehlt die Art, die fallen wuerde (niederschlagsart_wetterdaten), z. B. Schneeregen statt Regen.
// niederschlag-warum-card.js v2.3 (09.12.2026): Schnee-Regel mit Tauschicht oben ab +0,5 Grad (wie binary_sensor.niederschlagsart_schnee).
// niederschlag-warum-card.js v2.2 (09.12.2026): Radar-Angleichung erklaert eine warme Hoehenschicht (Schneefallgrenze dann wenig aussagekraeftig).
// niederschlag-warum-card.js v2.1 (09.12.2026): Schneefallgrenze unter 0 m als 'Schnee bis ganz unten' statt Minus-Meter (Open-Meteo liefert bei Schnee bis in Tal negative Werte).
// niederschlag-warum-card.js v2.0 (09.12.2026): Admin "Wetter · warum?" im Designkonzept (Zeilen wie Wetterstation, Hinweise, Pillen, Farben Schnee lila / Regen blau / Eisregen rot,
//   Wetter-Orange fuer die warme Schicht, kein Hellblau). Drei Karten in einer Datei: niederschlag-warum-card (Niederschlagsart), hausbild-warum-card (Schnee-Hausbild),
//   radar-angleich-card (Radar-Schneefallgrenze an Elm angeglichen, mit 24-h-Verlauf). Erklaerungen in einfachen Worten, Details als Aufklapper.
// niederschlag-warum-card.js v1.0 (09.12.2026): erste Fassung (Bedingungen, Verlauf 6 h, Hoehenprofil, 12 h).
(() => {
  const VER = '3.7';
  const C = { green: '#30d158', yellow: '#ffd60a', orange: '#f56300', red: '#ff453a', purple: '#bf5af2', blue: '#0a84ff', gray: '#8e8e93' };
  const E = {
    art: 'sensor.niederschlagsart', artW: 'sensor.niederschlagsart_wetterdaten', eis: 'binary_sensor.eisregen_lage', schnee: 'binary_sensor.niederschlagsart_schnee',
    kam: 'binary_sensor.schneefall_kamera', T: 'sensor.wohnen_wohnen_wohnen_aussen_temperature', rh: 'sensor.gw1100a_humidity_1', W: 'sensor.hoehe_warmschicht',
    wc: 'sensor.hoehe_wettercode', warn: 'sensor.stadt_schluchtern_aktuelle_warnstufe', sb: 'input_datetime.schneefall_beginn', se: 'input_datetime.schneefall_ende',
    camR: 'input_text.sonnen_cam_letzte_runde', nk: 'input_text.niederschlag_kamera', rate: 'sensor.gw1100a_v2_2_5_rain_rate', fus: 'sensor.weather_fusion_hourly',
    hb: 'input_boolean.schnee_hausbild', decke: 'sensor.schneedecke', nc: 'binary_sensor.schneefall_nowcast', sun: 'sun.sun',
    ov: 'input_select.niederschlag_meldung', ovT: 'input_datetime.niederschlag_meldung_zeit',
    gS: 'input_number.grenze_schnee_feuchttemperatur', gM: 'input_number.grenze_schneeregen_feuchttemperatur', gT: 'input_number.grenze_tauschicht_oben', gE: 'input_number.grenze_eisregen_warmschicht', gB: 'input_number.radar_schneeregen_band',
  };
  const CODE = { 0: 'klar', 1: 'heiter', 2: 'wolkig', 3: 'bedeckt', 45: 'Nebel', 48: 'Reifnebel', 51: 'leichter Niesel', 53: 'Niesel', 55: 'starker Niesel', 56: 'gefrierender Niesel', 57: 'starker gefrierender Niesel',
    61: 'leichter Regen', 63: 'Regen', 65: 'starker Regen', 66: 'gefrierender Regen', 67: 'starker gefrierender Regen', 71: 'leichter Schnee', 73: 'Schnee', 75: 'starker Schnee', 77: 'Schneegriesel',
    80: 'Regenschauer', 81: 'Regenschauer', 82: 'heftige Schauer', 85: 'Schneeschauer', 86: 'starke Schneeschauer', 95: 'Gewitter', 96: 'Gewitter mit Hagel', 99: 'Gewitter mit Hagel' };
  const FR = [56, 57, 66, 67], SN = [71, 73, 75, 77, 85, 86], LV = [950, 900, 850, 800, 700];
  // Art -> Farbe/Symbol wie Wetter-Kamera und Radar (Schnee lila, Regen blau, Eisregen rot)
  const ART = {
    trocken: { c: C.gray, i: 'mdi:weather-cloudy' }, Regen: { c: C.blue, i: 'mdi:weather-rainy' }, Schneeregen: { c: C.blue, c2: C.purple, i: 'mdi:weather-snowy-rainy' },
    Schnee: { c: C.purple, i: 'mdi:weather-snowy' }, Eisregen: { c: C.red, i: 'mdi:snowflake-alert' },
  };
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const num = (v, d = 1) => (v == null || !isFinite(v) ? '–' : (+v).toFixed(d).replace('.', ',').replace('-', '−'));
  const vz = (v, d = 0) => (v == null || !isFinite(v) ? '–' : (v > 0 ? '+' : '') + num(v, d));
  const tag0 = (d) => { const x = new Date(d); x.setHours(0, 0, 0, 0); return +x; };
  const hm = (t) => { const d = new Date(t); if (isNaN(d)) return '–'; const s = d.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' }), n = Math.round((tag0(new Date()) - tag0(d)) / 864e5);
    return n === 0 ? s : n === 1 ? 'gestern ' + s : d.toLocaleDateString('de-DE', { weekday: 'long' }) + ' ' + s; };
  const dauer = (min) => (!isFinite(min) ? '–' : min < 60 ? Math.round(min) + ' min' : min < 1440 ? num(min / 60, 1) + ' h' : Math.round(min / 1440) + ' Tg.');
  const ok = (x) => x && x.state !== 'unavailable' && x.state !== 'unknown';
  const fl = (h, id) => { const x = h.states[id]; return ok(x) && isFinite(parseFloat(x.state)) ? parseFloat(x.state) : null; };
  const nameOf = (c) => CODE[c] || ('Code ' + c);
  // 3.0: gelernte Grenzwerte (Start, Bereich, Schritt) und aktive Meldung
  const GR = { gS: [1.0, -1, 3, 0.1], gM: [2.0, 0, 4, 0.1], gT: [0.5, -0.5, 2, 0.1], gE: [1.0, 0, 3, 0.1], gB: [200, 100, 500, 10] };
  const gw = (h, k) => { const v = fl(h, E[k]); return v == null ? GR[k][0] : v; };
  const meldung = (h) => { const o = h.states[E.ov], t = h.states[E.ovT]; if (!o || !['Schnee', 'Schneeregen', 'Regen', 'Eisregen'].includes(o.state) || !t) return null;
    const ts = Date.parse(String(t.state).replace(' ', 'T')); return isFinite(ts) && Date.now() - ts < 3 * 3600e3 ? { art: o.state, t: ts } : null; };
  const feucht = (T, rh) => T * Math.atan(0.151977 * Math.sqrt(rh + 8.313659)) + Math.atan(T + rh) - Math.atan(rh - 1.676331) + 0.00391838 * Math.pow(rh, 1.5) * Math.atan(0.023101 * rh) - 4.686035;

  // ---------- gemeinsame Bausteine (Designkonzept) ----------
  const CSS = `:host{display:block}
.w{font-family:-apple-system,BlinkMacSystemFont,system-ui,sans-serif;color:var(--primary-text-color,#fff);padding:2px 0 8px}
.intro{font-size:12px;line-height:1.4;color:var(--secondary-text-color,#aeaeb2);margin:0 0 10px}
.pl{display:flex;flex-wrap:wrap;margin-bottom:4px}.p{display:inline-flex;align-items:center;gap:4px;font-size:11px;font-weight:500;line-height:18px;padding:0 8px;border-radius:9px;margin:0 6px 6px 0}.p ha-icon{--mdc-icon-size:13px;display:flex}
.k{font-size:11px;font-weight:500;letter-spacing:.05em;text-transform:uppercase;color:var(--secondary-text-color,#8e8e93);margin:16px 0 6px}
.h{display:flex;align-items:flex-start;gap:8px;border-radius:10px;padding:8px 10px;font-size:12px;line-height:1.4;color:var(--secondary-text-color,#aeaeb2);margin-bottom:6px}
.h ha-icon{--mdc-icon-size:16px;flex:0 0 16px;display:flex;color:var(--c);margin-top:1px}.h span{flex:1;min-width:0}.h b{font-weight:500;color:var(--c);display:block;font-size:14px;margin-bottom:2px}
.in{margin:-2px 0 6px 40px}
.r{display:flex;flex-wrap:wrap;align-items:flex-start;background:rgba(118,118,128,.12);border-radius:10px;min-height:44px;margin-bottom:6px;padding-right:12px}
.r .ic{flex:0 0 40px;height:44px;display:flex;align-items:center;justify-content:center}.r .ic ha-icon{--mdc-icon-size:20px;display:flex}
.r .nm{flex:1;min-width:0;font-size:14px;line-height:1.3;padding:12px 0 0}.r .st{font-size:14px;line-height:1.3;padding:12px 0 0 10px;text-align:right;white-space:nowrap;font-variant-numeric:tabular-nums}
.r .sub{flex:0 0 100%;box-sizing:border-box;padding:2px 0 10px 40px;font-size:12px;line-height:1.35;color:var(--secondary-text-color,#8e8e93)}.r .sub:empty{padding-bottom:4px}
.r.ev{min-height:36px}.r.ev .ic{height:36px}.r.ev .nm,.r.ev .st{padding-top:8px}.r.ev .sub{padding-bottom:8px}
details.ex{margin-top:12px;border-radius:10px;background:rgba(118,118,128,.12);padding:0 12px}details.ex summary{list-style:none;cursor:pointer;font-size:14px;padding:11px 0;display:flex;align-items:center;gap:8px}
details.ex summary::-webkit-details-marker{display:none}details.ex summary ha-icon{--mdc-icon-size:18px;color:var(--secondary-text-color,#8e8e93);display:flex}details.ex summary .cv{margin-left:auto;transition:transform .2s}details.ex[open] summary .cv{transform:rotate(90deg)}
details.ex ol{margin:0 0 12px;padding-left:20px;font-size:12px;line-height:1.5;color:var(--secondary-text-color,#aeaeb2)}details.ex li{margin-bottom:4px}details.ex b{color:var(--primary-text-color,#fff);font-weight:500}
.tl{display:grid;grid-template-columns:repeat(13,1fr);gap:3px}.tl button{all:unset;cursor:pointer;height:28px;border-radius:7px;display:flex;align-items:center;justify-content:center}.tl button ha-icon{--mdc-icon-size:15px;color:#fff;display:flex}
.tl button.on{box-shadow:inset 0 0 0 2px #fff}.tlx{display:grid;grid-template-columns:repeat(13,1fr);gap:3px;font-size:10px;color:var(--secondary-text-color,#8e8e93);text-align:center;margin-top:3px}
.lgd{display:flex;flex-wrap:wrap;gap:10px;font-size:11px;color:var(--secondary-text-color,#8e8e93);margin-top:6px}.lgd span{display:inline-flex;align-items:center;gap:4px}.lgd i{width:9px;height:9px;border-radius:3px;display:inline-block}
.bars{display:flex;align-items:flex-end;gap:2px;height:64px;padding:0 2px}.bars i{flex:1;border-radius:3px 3px 0 0;min-height:2px}
.bx{display:flex;justify-content:space-between;font-size:10px;color:var(--secondary-text-color,#8e8e93);margin-top:3px}
.mb{display:grid;grid-template-columns:1fr 1fr;gap:6px}.mb button{all:unset;cursor:pointer;display:flex;align-items:center;gap:10px;height:44px;padding:0 12px;border-radius:10px;background:rgba(118,118,128,.12);font-size:14px;-webkit-tap-highlight-color:transparent}.mb button ha-icon{--mdc-icon-size:20px;display:flex}.mb button.on{background:color-mix(in srgb,var(--c) 22%,transparent);box-shadow:inset 0 0 0 1.5px var(--c)}.mb button:active{opacity:.6}.mb.zu button{opacity:.35;cursor:default;pointer-events:none}
.gbtn{all:unset;cursor:pointer;height:30px;padding:0 14px;border-radius:15px;font-size:13px;background:rgba(118,118,128,.3);display:inline-flex;align-items:center}.gbtn.ok{background:#30d158;color:#000;font-weight:600}
.k.gk{display:flex;align-items:center;justify-content:space-between;margin-bottom:4px}.k.gk .p{margin:0;text-transform:none;letter-spacing:0}
.grp{transition:opacity .2s}.grp.aus{opacity:.45}.grp .intro{margin-bottom:6px}.grp .intro b{color:var(--primary-text-color,#fff);font-weight:500}.ut{font-size:11px;color:var(--secondary-text-color,#8e8e93);margin:8px 0 4px 2px}
.std{display:flex;gap:6px;align-items:flex-start;font-size:11px;line-height:1.45;color:var(--secondary-text-color,#8e8e93);margin:2px 0 8px}.std ha-icon{--mdc-icon-size:13px;display:flex;margin-top:1px}.std b{font-weight:500;color:var(--primary-text-color,#fff)}
svg text{font-family:inherit}.ver{font-size:10px;color:#636366;text-align:right;margin-top:10px}`;
  const pill = (txt, c, icon) => `<span class="p" style="color:${c};background:${c}24">${icon ? `<ha-icon icon="${icon}"></ha-icon>` : ''}${txt}</span>`;
  const hint = (icon, c, titel, text) => `<div class="h" style="--c:${c};background:${c}24"><ha-icon icon="${icon}"></ha-icon><span><b>${titel}</b>${text}</span></div>`;
  // Bedingungs-Zeile: erfuellt = gruener Haken, nicht erfuellt = grauer Kreis, unbekannt = gelbes Fragezeichen
  const bed = (k, name, wert, sub) => { const [i, c] = k === true ? ['mdi:check-circle', C.green] : k === false ? ['mdi:circle-outline', C.gray] : ['mdi:help-circle', C.yellow];
    return `<div class="r"><span class="ic"><ha-icon icon="${i}" style="color:${c}"></ha-icon></span><span class="nm">${name}</span><span class="st">${wert}</span><span class="sub">${sub || ''}</span></div>`; };
  const ev = (icon, c, name, zeit, sub) => `<div class="r ev"><span class="ic"><ha-icon icon="${icon}" style="color:${c}"></ha-icon></span><span class="nm">${name}</span><span class="st" style="color:var(--secondary-text-color,#8e8e93)">${zeit}</span>${sub ? `<span class="sub">${sub}</span>` : ''}</div>`;
  const aufklapper = (titel, punkte) => `<details class="ex"><summary><ha-icon icon="mdi:information-outline"></ha-icon>${titel}<ha-icon class="cv" icon="mdi:chevron-right"></ha-icon></summary><ol>${punkte.map((p) => `<li>${p}</li>`).join('')}</ol></details>`;
  const GN = { gS: 'Schnee bis Feuchttemperatur', gM: 'Schneeregen bis Feuchttemperatur', gT: 'Tauschicht oben ab', gE: 'Eisregen ab Wärme oben', gB: 'Schneeregen-Band im Radar' };
  const GI = { gS: 'mdi:weather-snowy', gM: 'mdi:weather-snowy-rainy', gT: 'mdi:thermometer-chevron-up', gE: 'mdi:snowflake-alert', gB: 'mdi:arrow-expand-vertical' };
  const GC = { gS: C.purple, gM: C.blue, gT: C.orange, gE: C.red, gB: C.purple };
  const GS = { gS: 'Darunter fällt Schnee · Start 1,0 °C', gM: 'Darunter Schneeregen, darüber Regen · Start 2,0 °C', gT: 'Ab dieser Wärme in 1–3 km Höhe tauen die Flocken an · Start 0,5 °C',
    gE: 'Ab dieser Wärme oben und Frost unten: Eisregen · Start 1,0 °C', gB: 'Breite des Übergangs unter der Schneefallgrenze · Start 200 m' };
  // 3.6: Datenstand - wann kamen die Werte zuletzt (Zeit der letzten Aktualisierung bzw. Aenderung)
  const zt = (x) => (x && (x.last_reported || x.last_updated) ? Date.parse(x.last_reported || x.last_updated) : NaN);
  const stand = (teile) => `<div class="std"><ha-icon icon="mdi:update"></ha-icon><span>${teile.filter((t) => t && isFinite(t[1])).map(([n, t, hinweis]) => {
    const alt = (Date.now() - t) / 60000, c = hinweis && alt > hinweis ? ` style="color:${C.yellow}"` : ''; return `${n} <b${c}>${hm(t)}</b>`; }).join(' · ')}</span></div>`;
  const artPill = (a, prefix) => { const x = ART[a] || ART.trocken; return pill((prefix ? prefix + ' ' : '') + esc(a), x.c, x.i); };

  // ---------- Open-Meteo (geteilt, alle 30 Min.) ----------
  let OM = null, OMAT = 0, OMP = null;
  async function omHolen(lat, lon) {
    if (OM && Date.now() - OMAT < 30 * 60e3) return OM; if (OMP) return OMP;
    const hv = ['temperature_2m', 'relative_humidity_2m', 'weather_code', 'precipitation', 'snowfall', 'snowfall_height', ...LV.map((p) => 'temperature_' + p + 'hPa'), ...LV.map((p) => 'geopotential_height_' + p + 'hPa')];
    const u = `https://api.open-meteo.com/v1/forecast?latitude=${lat.toFixed(3)}&longitude=${lon.toFixed(3)}&hourly=${hv.join(',')}&models=icon_seamless&past_hours=24&forecast_hours=13&timezone=Europe%2FBerlin`;
    OMP = fetch(u).then((r) => (r.ok ? r.json() : null)).then((j) => { if (j && j.hourly) { OM = j; OMAT = Date.now(); } OMP = null; return OM; }).catch(() => { OMP = null; return OM; });
    return OMP;
  }
  const omJetzt = (o) => { const T = o.hourly.time, now = Date.now(); let i = 0; while (i < T.length - 1 && Date.parse(T[i + 1]) <= now) i++; return i; };
  // 3.4: Stunde mit denselben Regeln und gelernten Grenzwerten einordnen wie die Sensoren (Feuchttemperatur aus Modell-Temperatur und -Feuchte)
  function artStunde(o, i, g) {
    const H = o.hourly, c = H.weather_code[i], t = H.temperature_2m[i], p = H.precipitation[i] || 0, rh = (H.relative_humidity_2m || [])[i];
    const warm = Math.max(...LV.map((l) => H['temperature_' + l + 'hPa'][i]).filter(isFinite)), tw = isFinite(rh) ? feucht(t, Math.min(100, Math.max(5, rh))) : t - 0.5;
    if (c < 51 && p < 0.1) return 'trocken';
    if (FR.includes(c) || (t <= 0.5 && warm >= g.gE)) return 'Eisregen';
    if (tw <= g.gS && warm < g.gT) return 'Schnee';
    if (tw <= g.gM && warm < 2) return 'Schneeregen';
    return 'Regen';
  }
  // Verlauf aus dem Recorder
  async function verlauf(h, ids, stunden) {
    const s = new Date(Date.now() - stunden * 3600e3).toISOString();
    const r = await h.callApi('GET', `history/period/${s}?filter_entity_id=${ids.join(',')}&minimal_response&no_attributes`);
    const by = {}; (r || []).forEach((a) => { if (a && a.length) by[a[0].entity_id] = a; }); return by;
  }
  const zustandBei = (arr, t) => { if (!arr) return null; let s = null; for (const x of arr) { if (Date.parse(x.last_changed) <= t) s = x.state; else break; } return s; };

  class Basis extends HTMLElement {
    setConfig(c) { this._c = c || {}; }
    getCardSize() { return 10; }
    getGridOptions() { return { columns: 'full' }; }
    set hass(h) {
      this._h = h;
      if (!this.shadowRoot) { this.attachShadow({ mode: 'open' }).innerHTML = `<style>${CSS}</style><div class="w" id="w"></div>`; this.shadowRoot.addEventListener('click', (e) => this._klick && this._klick(e)); }
      const z = h.states['zone.home'], lat = +(this._c.latitude || (z && z.attributes.latitude) || h.config.latitude), lon = +(this._c.longitude || (z && z.attributes.longitude) || h.config.longitude);
      if (this._om !== undefined && (!this._om || Date.now() - OMAT > 30 * 60e3)) omHolen(lat, lon).then((o) => { if (o && o !== this._om) { this._om = o; this._zeig(true); } });
      if (this._hIds && (!this._hiAt || Date.now() - this._hiAt > 5 * 60e3)) { this._hiAt = Date.now(); verlauf(h, this._hIds, this._hStd || 6).then((b) => { this._hist = b; this._zeig(true); }).catch(() => {}); }
      const now = Date.now(); if (this._t && now - this._t < 5000) return; this._t = now; this._zeig();
    }
    _zeig(force) { if (!this._h) return; const html = this._html() + `<div class="ver">${this.localName} v${VER}</div>`; if (!force && html === this._last) return; this._last = html; this.shadowRoot.getElementById('w').innerHTML = html; }
  }

  // ---------- 1) Niederschlagsart · warum? ----------
  class NiederschlagWarum extends Basis {
    constructor() { super(); this._om = null; this._hIds = [E.W, E.wc, E.eis, E.art, E.ov]; this._hStd = 72; }
    _klick(e) { const b = e.target.closest('[data-h]'); if (b) { this._sel = +b.dataset.h; this._zeig(true); return; }
      // 3.1: erst nachfragen, dann melden (kein versehentlicher Tipp)
      const m = e.target.closest('[data-melde]'); if (m && (this._h.states[E.art] || {}).state === 'trocken') return; /* 3.2: gesperrt, solange nichts faellt */
      if (m) { this._frage = { art: m.dataset.melde, t: Date.now() }; clearTimeout(this._frT); this._frT = setTimeout(() => { this._frage = null; this._zeig(true); }, 15000); this._zeig(true); return; }
      if (e.target.closest('[data-ja]') && this._frage) { const a = this._frage.art; this._frage = null; clearTimeout(this._frT); this._melden(a); return; }
      if (e.target.closest('[data-nein]')) { this._frage = null; clearTimeout(this._frT); this._zeig(true); return; }
      if (e.target.closest('[data-reset]')) this._reset(); }
    // Meldung setzen und Grenzwerte sofort nachstellen (je Meldung hoechstens 0,3 °C bzw. 50 m)
    async _melden(art) {
      const h = this._h; if (!h || this._busy) return; this._busy = true;
      const T = fl(h, E.T), rhRaw = fl(h, E.rh), rh = Math.min(100, Math.max(5, rhRaw == null ? 50 : rhRaw)), tw = T == null ? null : rhRaw == null ? T - 0.5 : feucht(T, rh), W = fl(h, E.W);
      const g = {}; Object.keys(GR).forEach((k) => (g[k] = gw(h, k))); const g0 = { ...g };
      const rauf = (k, ziel) => { g[k] = Math.min(g[k] + (k === 'gB' ? 50 : 0.3), Math.max(g[k], ziel)); }, runter = (k, ziel) => { g[k] = Math.max(g[k] - (k === 'gB' ? 50 : 0.3), Math.min(g[k], ziel)); };
      const eisRegel = T != null && T <= 0.5 && W != null && W >= g.gE;
      if (tw != null) {
        if (art === 'Schnee') { if (tw > g.gS) rauf('gS', tw + 0.1); if (W != null && W >= g.gT) rauf('gT', W + 0.1); if (eisRegel) rauf('gE', W + 0.1); }
        if (art === 'Schneeregen') { if (tw <= g.gS && (W == null || W < g.gT)) { if (W != null && W > 0) runter('gT', W - 0.1); else runter('gS', tw - 0.1); }
          if (tw > g.gM) rauf('gM', tw + 0.1); if (eisRegel) rauf('gE', W + 0.1); }
        if (art === 'Regen') { if (tw <= g.gM) runter('gM', tw - 0.1); if (eisRegel) rauf('gE', W + 0.1); }
        if (art === 'Eisregen') { if (T != null && T <= 0.5 && W != null && W < g.gE) runter('gE', W - 0.1); }
      }
      // Radar-Band aus der Lage von Elm zur Modell-Schneefallgrenze
      const om = OM; if (om && om.hourly && om.hourly.snowfall_height) { const sh = om.hourly.snowfall_height[omJetzt(om)], d = sh - om.elevation;
        if (isFinite(d)) { if (art === 'Schneeregen' && d > g.gB - 20) rauf('gB', d + 40); if (art === 'Regen' && d > 0 && d < g.gB + 60) runter('gB', d - 40); } }
      g.gS = Math.min(g.gS, g.gM - 0.3);
      const neu = []; for (const k of Object.keys(GR)) { const [, lo, hi, st] = GR[k]; g[k] = Math.round(Math.max(lo, Math.min(hi, g[k])) / st) * st; if (Math.abs(g[k] - g0[k]) > st / 2) neu.push(k); }
      try {
        await h.callService('input_datetime', 'set_datetime', { entity_id: E.ovT, timestamp: Math.floor(Date.now() / 1000) });
        await h.callService('input_select', 'select_option', { entity_id: E.ov, option: art });
        for (const k of neu) await h.callService('input_number', 'set_value', { entity_id: E[k], value: +g[k].toFixed(1) });
        this._gemeldet = { art, t: Date.now(), neu: neu.map((k) => [k, g0[k], g[k]]) };
      } catch (err) { this._gemeldet = { fehler: String(err && err.message || err) }; }
      this._busy = false; this._t = 0; setTimeout(() => this._zeig(true), 400);
    }
    async _reset() { const h = this._h; for (const k of Object.keys(GR)) await h.callService('input_number', 'set_value', { entity_id: E[k], value: GR[k][0] }); this._gemeldet = { reset: true, t: Date.now() }; setTimeout(() => this._zeig(true), 400); }
    _dwd() {
      const x = this._h.states[E.warn]; if (!ok(x)) return { da: null, txt: 'Der DWD-Warn-Sensor ist gerade nicht erreichbar' };
      const a = x.attributes || {}, n = +a.warning_count || 0, now = Date.now(); let hit = null;
      for (let i = 1; i <= n; i++) { const w = a['warning_' + i] || {}; const cause = String((w.parameters || {}).cause || '').toLowerCase(), evn = String(w.event || '').toUpperCase();
        if ((cause.includes('freezing rain') || evn.includes('GLATTEIS') || evn.includes('GEFRIERENDER')) && Date.parse(w.start_time) <= now && now <= Date.parse(w.end_time)) hit = w; }
      return { da: !!hit, txt: hit ? esc(hit.event || 'Glatteis') + ' bis ' + hm(hit.end_time) : n ? n + ' Warnung' + (n > 1 ? 'en' : '') + ', keine zu Glatteis' : 'keine Warnung aktiv' };
    }
    _html() {
      const h = this._h, S = (id) => h.states[id] || {}, now = Date.now();
      const T = fl(h, E.T), rhRaw = fl(h, E.rh), rh = Math.min(100, Math.max(5, rhRaw == null ? 50 : rhRaw)), tw = T == null ? null : feucht(T, rh);
      const W = fl(h, E.W), wc = fl(h, E.wc), kam = S(E.kam).state === 'on', eis = S(E.eis).state === 'on', sch = S(E.schnee).state === 'on';
      const sb = Date.parse(S(E.sb).state), se = Date.parse(S(E.se).state), schneit = sb > se, seit = isFinite(se) ? (now - se) / 60000 : Infinity, schneeKurz = sch || schneit || seit < 180, dwd = this._dwd();
      const gS = gw(h, 'gS'), gM = gw(h, 'gM'), gT = gw(h, 'gT'), gE = gw(h, 'gE'), ovr = meldung(h);
      const c1 = T != null && T <= 0.5, c2 = W != null && W >= gE, c3 = wc != null && FR.includes(wc), c4 = dwd.da === true && (W == null || W >= -1.5) && !schneeKurz, c5 = !kam, lage = c1 && c5 && (c2 || c3 || c4);
      const snowT = rhRaw != null ? tw <= gS : T != null && T <= gS + 0.5, mixT = rhRaw != null ? tw <= gM : T != null && T <= gM + 0.5;
      const cam = String(S(E.camR).state || '').split('|'), camFrisch = cam.length >= 7 && now - Date.parse(cam[0]) <= 1800e3;
      const camRegen = camFrisch && cam[5] === 'nein' && T > -1 && (fl(h, E.rate) || 0) > 0.05;
      let warmF = false; ((S(E.fus).attributes || {}).forecast || []).forEach((x) => { const t = Date.parse(x.datetime); if (t >= now - 1800e3 && t <= now + 5400e3 && +x.temperature >= 3 && !['snowy', 'snowy-rainy'].includes(x.condition)) warmF = true; });
      const art = S(E.art).state || '–', artW = S(E.artW).state || '–', lageArt = eis ? 'Eisregen' : sch ? 'Schnee' : mixT && (W == null || W < 2) ? 'Schneeregen' : 'Regen', taut = W != null && W >= gT;
      // Begruendung in einem Satz
      let ti, tx, c, ic, nach = false;
      if (ovr) { const a = ART[ovr.art]; ti = 'Deine Meldung: ' + ovr.art; tx = `Gemeldet um ${hm(ovr.t)}. Sie gilt für Radar, ELMO und Wettertext, bis es 30 Minuten trocken ist, längstens bis ${hm(ovr.t + 3 * 3600e3)}.`; c = a.c; ic = a.i; }
      else if (kam && (art === 'Schnee' || sch)) { ti = 'Schnee – die Kamera sieht Flocken'; tx = 'Was die Kamera sieht, hat immer Vorrang vor Wetterdaten.'; c = C.purple; ic = ART.Schnee.i; }
      else if (eis && !lage) { nach = true; ti = 'Eisregen-Lage läuft gerade aus'; tx = `Keine Bedingung ist mehr erfüllt: oben nur ${num(W)} °C, das Modell meldet ${wc != null ? nameOf(wc) : 'nichts'}. Die Lage bleibt noch bis zu 10 Minuten an, damit sie nicht hin- und herspringt.`; c = C.yellow; ic = 'mdi:timer-sand'; }
      else if (eis) { const g = [c2 && `in 1–3 km Höhe ist es ${num(W)} °C warm`, c3 && `das Wettermodell meldet ${nameOf(wc)}`, c4 && 'der DWD warnt vor Glatteis'].filter(Boolean);
        ti = 'Eisregen möglich'; tx = `Am Boden hat es ${num(T)} °C, und ${g.join(' und ')}. Schnee schmilzt oben zu Regen und gefriert am kalten Boden.`; c = C.red; ic = ART.Eisregen.i; }
      else if (sch) { ti = 'Es würde schneien'; tx = `Feuchttemperatur ${num(tw)} °C – kalt genug, dass Flocken bis zum Boden nicht schmelzen (Grenze 1,0 °C). Keine Warmluft in Sicht.`; c = C.purple; ic = ART.Schnee.i; }
      else if (lageArt === 'Schneeregen') { ti = 'Schneeregen'; tx = snowT && taut ? `Am Boden wäre es kalt genug für Schnee (Feuchttemperatur ${num(tw)} °C), aber oben liegt eine Schicht mit ${num(W)} °C – die Flocken tauen dort an und kommen nass oder als Graupel an.` : `Feuchttemperatur ${num(tw)} °C – knapp zu warm für reinen Schnee, aber kalt genug für nasse Flocken im Regen.`; c = C.blue; ic = ART.Schneeregen.i; }
      else { ti = 'Es würde regnen'; tx = `Feuchttemperatur ${num(tw)} °C – zu warm für Schnee${warmF ? ', außerdem kommt laut Weather Fusion Warmluft' : ''}${camRegen ? ', und die Kamera sieht Regen' : ''}.`; c = C.blue; ic = ART.Regen.i; }
      if (art === 'trocken' && !nach) tx = 'Gerade fällt nichts. ' + tx;
      let o = `<div class="intro">Hier steht, warum Home Assistant Niederschlag in Elm gerade als Regen, Schneeregen, Schnee oder Eisregen einstuft – mit den Werten, auf die es ankommt.</div>`;
      o += `<div class="pl">${artPill(art, 'Jetzt')}${artPill(lageArt, 'Würde fallen als')}${pill('nur Wetterdaten ' + esc(artW), C.gray)}</div>`;
      o += hint(ic, c, ti, tx);
      o += stand([['Station', zt(S(E.T)), 30], ['Höhenwerte', zt(S(E.W)), 90], ['Nowcast', zt(S('sensor.dwd_nowcast_minuten_forecast')), 30], ['Kamera', cam.length >= 7 ? Date.parse(cam[0]) : NaN], ['DWD-Warnungen', ok(S(E.warn)) ? zt(S(E.warn)) : NaN], ['Profil', OMAT || NaN, 60]]);
      // Melden
      const zu = art === 'trocken', gm = this._gemeldet, fr = !zu && this._frage && Date.now() - this._frage.t < 15000 ? this._frage : null;
      o += `<div class="k">Was fällt gerade in Elm?</div><div class="mb${zu ? ' zu' : ''}">${['Schnee', 'Schneeregen', 'Regen', 'Eisregen'].map((a) => { const x = ART[a], on = ovr && ovr.art === a;
        return `<button data-melde="${a}" class="${on || (fr && fr.art === a) ? 'on' : ''}" style="--c:${x.c}${x.c2 ? ';--c2:' + x.c2 : ''}"><ha-icon icon="${x.i}" style="color:${x.c2 ? x.c2 : x.c}"></ha-icon>${a}</button>`; }).join('')}</div>`;
      if (fr) { const x = ART[fr.art]; o += `<div class="h" style="--c:${x.c};background:${x.c}24;align-items:center"><ha-icon icon="${x.i}"></ha-icon><span><b>${fr.art} melden?</b>Gilt sofort für Radar, ELMO und Wettertext und stellt die Grenzwerte nach.</span>` +
        `<span style="flex:none;display:flex;gap:6px"><button class="gbtn" data-nein="1">Abbrechen</button><button class="gbtn ok" data-ja="1">Melden</button></span></div>`; }
      else if (gm && Date.now() - gm.t < 120e3) o += gm.fehler ? hint('mdi:alert-circle', C.red, 'Meldung nicht gespeichert', esc(gm.fehler))
        : gm.reset ? hint('mdi:restore', C.green, 'Grenzwerte zurückgesetzt', 'Alle Werte stehen wieder auf dem Start.')
        : hint('mdi:check-circle', C.green, 'Gemeldet: ' + gm.art, (gm.neu.length ? 'Nachgestellt: ' + gm.neu.map(([k, a, b]) => `${GN[k]} ${num(a, k === 'gB' ? 0 : 1)} → ${num(b, k === 'gB' ? 0 : 1)}`).join(' · ') + '. ' : 'Die Grenzwerte passten schon. ') + 'Radar, ELMO und Wettertext übernehmen es sofort.');
      else if (zu) o += `<div class="intro" style="margin-top:2px">Gerade fällt nichts – melden geht, sobald Nowcast oder Regenwippe Niederschlag sehen.</div>`;
      else o += `<div class="intro" style="margin-top:2px">Ein Tipp genügt: Das gilt sofort für Radar, ELMO und Wettertext – bis es 30 Minuten trocken ist, längstens 3 Stunden. Liegen die Grenzwerte daneben, werden sie dabei gleich nachgestellt.</div>`;
      // 3.3: Regeln als Gruppen mit klarem Urteil - "muss alles stimmen" / "eins davon reicht"; Gruppe ausgegraut, wenn sie gerade nicht zutrifft
      const schneeR = kam || (snowT && !taut && !warmF && !camRegen && !lage), mixR = !schneeR && !lage && mixT && (W == null || W < 2);
      const urteil = (ja, a) => { const x = ART[a]; return ja ? pill('trifft zu', x.c, x.i) : pill('trifft nicht zu', C.gray); };
      const gruppe = (titel, ja, a, erkl, inhalt) => `<div class="k gk"><span>${titel}</span>${urteil(ja, a)}</div><div class="grp${ja ? '' : ' aus'}"><div class="intro">${erkl}</div>${inhalt}</div>`;
      const ut = (t) => `<div class="ut">${t}</div>`;
      if (ovr) o += hint('mdi:account-voice', C.gray, 'Deine Meldung hat gerade Vorrang', 'Die Regeln unten zeigen, was ohne Meldung gelten würde. Sie greifen wieder, sobald die Meldung endet.');
      o += gruppe('Eisregen', lage, 'Eisregen', 'Eisregen gibt es nur, wenn beide Pflichtpunkte stimmen <b>und</b> mindestens einer der Auslöser.',
        ut('Muss beides stimmen') +
        bed(c1, 'Boden frostig', num(T) + ' °C', 'Wetterstation höchstens 0,5 °C – Regen kann am Boden gefrieren') +
        bed(c5, 'Kamera sieht keine Flocken', kam ? 'Flocken' : 'frei', 'Sieht die Kamera Schnee, ist es Schnee') +
        ut('Dazu eins davon') +
        bed(c2, 'Warme Schicht oben', num(W) + ' °C', `In 1–3 km Höhe mindestens ${num(gE)} °C – dort schmilzt Schnee zu Regen`) +
        bed(c3, 'Modell meldet Eisregen', wc != null ? String(wc) : '–', wc != null ? 'Wettercode ' + esc(nameOf(wc)) + ' · zählt bei gefrierendem Niesel oder Regen' : 'kein Wettercode') +
        bed(dwd.da == null ? null : c4, 'DWD warnt vor Glatteis', dwd.da ? 'ja' : dwd.da === false ? 'nein' : '–', dwd.txt + (dwd.da && schneeKurz ? ` · zählt nicht: Schnee bis vor ${dauer(seit)}, die Warnung gilt erst 3 h danach` : '')));
      o += gruppe('Schnee', schneeR, 'Schnee', kam ? 'Die Kamera sieht Flocken – damit ist es Schnee, die Punkte unten spielen keine Rolle.' : 'Schnee gibt es nur, wenn <b>alle</b> Punkte stimmen (oder die Kamera Flocken sieht).',
        bed(snowT, 'Kalt genug für Schnee', num(tw) + ' °C', rhRaw != null ? `Feuchttemperatur aus ${num(T)} °C und ${Math.round(rh)} % Feuchte · Schnee bis ${num(gS)} °C` : `Ohne Feuchte zählt die Temperatur: Schnee bis ${num(gS + 0.5)} °C`) +
        bed(!taut, 'Oben keine Tauschicht', num(W) + ' °C', `Ab ${vz(gT, 1)} °C in 1–3 km Höhe tauen die Flocken an – dann Schneeregen`) +
        bed(!warmF, 'Keine Warmluft im Anmarsch', warmF ? 'Warmluft' : 'nein', 'Weather Fusion zeigt für die nächsten 1,5 h keine 3 °C ohne Schnee') +
        bed(!camRegen, 'Kamera sieht keinen Regen', camRegen ? 'Regen' : camFrisch ? 'nein' : '–', camFrisch ? 'Himmel-Runde ' + hm(cam[0]) : 'Keine Himmel-Runde in den letzten 30 min') +
        bed(!lage, 'Keine Eisregen-Lage', lage ? 'Eisregen' : 'nein', 'Eisregen geht vor'));
      o += gruppe('Schneeregen', mixR, 'Schneeregen', 'Schneeregen gibt es, wenn es kein Schnee und kein Eisregen ist, aber <b>beide</b> Punkte stimmen.',
        bed(mixT, 'Kalt genug für nasse Flocken', num(tw) + ' °C', `Feuchttemperatur bis ${num(gM)} °C`) +
        bed(W == null || W < 2, 'Oben nicht zu warm', num(W) + ' °C', 'Wärmste Schicht in 1–3 km Höhe unter +2 °C – sonst schmilzt alles'));
      o += gruppe('Regen', !schneeR && !lage && !mixR, 'Regen', 'Trifft nichts von oben zu, ist es Regen.', '');
      // Verlauf
      const Hh = this._hist;
      if (Hh) { const L = [];
        (Hh[E.art] || []).forEach((x, i) => { if (i) { const a = ART[x.state] || ART.trocken; L.push([Date.parse(x.last_changed), a.i, a.c, 'Niederschlagsart: ' + esc(x.state)]); } });
        (Hh[E.eis] || []).forEach((x, i) => { if (i) L.push([Date.parse(x.last_changed), x.state === 'on' ? ART.Eisregen.i : 'mdi:snowflake-off', x.state === 'on' ? C.red : C.gray, 'Eisregen-Lage ' + (x.state === 'on' ? 'an' : 'aus')]); });
        (Hh[E.W] || []).forEach((x, i) => { const v = parseFloat(x.state); if (i && isFinite(v)) L.push([Date.parse(x.last_changed), 'mdi:thermometer-chevron-up', v >= 1 ? C.orange : C.gray, 'Warme Schicht ' + num(v) + ' °C']); });
        (Hh[E.wc] || []).forEach((x, i) => { const v = +x.state; if (i && isFinite(v)) L.push([Date.parse(x.last_changed), 'mdi:weather-partly-snowy-rainy', FR.includes(v) ? C.red : C.gray, 'Modell: ' + esc(nameOf(v))]); });
        L.sort((a, b) => b[0] - a[0]);
        const L6 = L.filter((x) => now - x[0] < 6 * 3600e3);
        if (L6.length) o += `<div class="k">Was sich geändert hat · letzte 6 h</div>` + L6.slice(0, 8).map(([t, i, c2_, n]) => ev(i, c2_, n, hm(t))).join(''); }
      // Gelernte Grenzwerte
      o += `<div class="k">Grenzwerte · aus deinen Meldungen gelernt</div>` + Object.keys(GR).map((k) => { const v = gw(h, k), st = GR[k][0], ab = Math.abs(v - st) > GR[k][3] / 2, d = k === 'gB' ? 0 : 1, u = k === 'gB' ? ' m' : ' °C';
        return `<div class="r"><span class="ic"><ha-icon icon="${GI[k]}" style="color:${GC[k]}"></ha-icon></span><span class="nm">${GN[k]}</span><span class="st">${ab ? `<span style="color:var(--secondary-text-color,#8e8e93);text-decoration:line-through;margin-right:6px">${num(st, d)}${u}</span><span style="color:${C.green}">${num(v, d)}${u}</span>` : num(v, d) + u}</span><span class="sub">${GS[k]}</span></div>`; }).join('');
      if (Hh && Hh[E.ov]) { const M = Hh[E.ov].slice(1).filter((x) => x.state !== 'keine').reverse().slice(0, 6);
        if (M.length) o += `<div class="k">Deine Meldungen · letzte 3 Tage</div>` + M.map((x) => { const a = ART[x.state] || ART.trocken; return ev(a.i, a.c, x.state, hm(x.last_changed)); }).join(''); }
      o += `<div style="margin-top:8px"><button class="gbtn" data-reset="1">Grenzwerte zurücksetzen</button></div>`;
      // Hoehenprofil + 12 h
      const om = this._om;
      if (om && om.hourly) {
        const Hr = om.hourly, i0 = omJetzt(om), nH = Math.min(13, Hr.time.length - i0), sel = Math.min(nH - 1, this._sel || 0), ix = i0 + sel, el = om.elevation || 0;
        const tB = sel === 0 && T != null ? T : Hr.temperature_2m[ix];
        const pts = [{ p: 'Boden', z: el, t: tB, b: true }, ...LV.map((l) => ({ p: l + ' hPa', z: Hr['geopotential_height_' + l + 'hPa'][ix], t: Hr['temperature_' + l + 'hPa'][ix] }))].filter((q) => isFinite(q.t) && isFinite(q.z));
        const tmin = Math.min(-2, ...pts.map((q) => q.t)) - 1, tmax = Math.max(2, ...pts.map((q) => q.t)) + 1, zmax = Math.max(...pts.map((q) => q.z));
        const X = (t) => 70 + (t - tmin) / (tmax - tmin) * 290, Yz = (z) => 212 - (z - el) / (zmax - el) * 192;
        let svg = `<svg viewBox="0 0 380 232" width="100%" style="display:block">`;
        pts.forEach((q) => { svg += `<line x1="70" x2="360" y1="${Yz(q.z)}" y2="${Yz(q.z)}" stroke="rgba(118,118,128,.25)"/><text x="62" y="${Yz(q.z) + (q.b ? 4 : 0)}" fill="#8e8e93" font-size="11" text-anchor="end">${q.b ? 'Boden' : num(q.z / 1000, 1) + ' km'}</text>`; });
        for (let t = Math.ceil(tmin / 2) * 2; t <= tmax; t += 2) svg += `<text x="${X(t)}" y="229" fill="#8e8e93" font-size="10" text-anchor="middle">${t > 0 ? '+' : ''}${t}°</text>`;
        const warm = pts.filter((q) => !q.b && q.t >= 0);
        if (warm.length) { const zs = warm.map((q) => q.z); svg += `<rect x="${X(0)}" y="${Yz(Math.max(...zs)) - 9}" width="${Math.max(6, X(Math.max(...warm.map((q) => q.t))) - X(0) + 8)}" height="${Yz(Math.min(...zs)) - Yz(Math.max(...zs)) + 18}" rx="7" fill="${C.orange}" fill-opacity=".22"/>`; }
        svg += `<line x1="${X(0)}" x2="${X(0)}" y1="14" y2="214" stroke="${C.blue}" stroke-dasharray="4 4"/><text x="${X(0) + 4}" y="11" fill="${C.blue}" font-size="10.5">0 °C</text>`;
        svg += `<polyline fill="none" stroke="var(--primary-text-color,#fff)" stroke-opacity=".85" stroke-width="2" stroke-linejoin="round" points="${pts.map((q) => X(q.t).toFixed(1) + ',' + Yz(q.z).toFixed(1)).join(' ')}"/>`;
        pts.forEach((q) => { const cc = q.t >= 0 ? (q.b ? C.green : C.orange) : C.blue; svg += `<circle cx="${X(q.t)}" cy="${Yz(q.z)}" r="${q.b ? 4.5 : 3.5}" fill="${cc}"/><text x="${X(q.t) + 8}" y="${Yz(q.z) - 5}" fill="${cc}" font-size="11" font-weight="500">${num(q.t)}°</text>`; });
        svg += '</svg>';
        const zeit = sel === 0 ? 'jetzt' : new Date(Hr.time[ix]).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' }) + ' Uhr';
        o += `<div class="k">Temperatur über Elm · ${zeit}</div>${svg}` +
          hint('mdi:information-outline', C.gray, 'So liest du das', 'Die Linie zeigt die Temperatur vom Boden bis 3 km Höhe. Orange markiert eine Schicht über 0 °C: Dort schmilzt Schnee. Ist es darunter am Boden frostig, gefriert der Regen beim Auftreffen – Eisregen. Blau = unter 0 °C.');
        const gg = { gS, gM, gT, gE }, arts = []; for (let j = 0; j < nH; j++) arts.push(artStunde(om, i0 + j, gg));
        if (art !== 'trocken' || arts[0] !== 'trocken') arts[0] = ovr ? ovr.art : art !== 'trocken' ? art : lageArt; /* jetzt = wie oben (Station, Kamera, Meldung) */
        const bg = (a) => { const x = ART[a]; return a === 'trocken' ? 'rgba(118,118,128,.24)' : x.c2 ? `linear-gradient(135deg,${x.c},${x.c2})` : x.c; };
        o += `<div class="k">Nächste 12 Stunden · Modell mit deinen Grenzwerten</div><div class="tl" style="grid-template-columns:repeat(${nH},1fr)">${arts.map((a, j) => `<button data-h="${j}" class="${j === sel ? 'on' : ''}" style="background:${bg(a)}" title="${a}">${a === 'trocken' ? '' : `<ha-icon icon="${ART[a].i}"></ha-icon>`}</button>`).join('')}</div>` +
          `<div class="tlx" style="grid-template-columns:repeat(${nH},1fr)">${arts.map((_, j) => `<span>${new Date(Hr.time[i0 + j]).getHours()}</span>`).join('')}</div>` +
          `<div class="lgd">${['Schnee', 'Schneeregen', 'Eisregen', 'Regen', 'trocken'].map((a) => `<span><i style="background:${bg(a)}"></i>${a}</span>`).join('')}</div>`;
        const wm = Math.max(...LV.map((l) => Hr['temperature_' + l + 'hPa'][ix]).filter(isFinite)), cd = Hr.weather_code[ix];
        o += `<div class="r" style="margin-top:8px"><span class="ic"><ha-icon icon="${ART[arts[sel]].i}" style="color:${ART[arts[sel]].c}"></ha-icon></span><span class="nm">${sel === 0 ? 'Jetzt' : zeit}: ${arts[sel]}</span><span class="st">${num(Hr.precipitation[ix])} mm</span>` +
          `<span class="sub">${sel === 0 ? `Einordnung wie oben (Station, Kamera${ovr ? ', deine Meldung' : ''}) · ` : ''}Wettermodell: Boden ${num(Hr.temperature_2m[ix])} °C, wärmste Schicht oben ${num(wm)} °C, Wetterlage „${esc(nameOf(cd))}“${Hr.snowfall[ix] ? ', ' + num(Hr.snowfall[ix]) + ' cm Schnee' : ''} – das Modell unterscheidet Schnee und Regen gröber, deshalb kann sein Wort abweichen · tippe auf eine Stunde</span></div>`;
      } else o += `<div class="k">Temperatur über Elm</div><div class="intro">Lädt Wettermodell …</div>`;
      o += aufklapper('So entscheidet Home Assistant', [
        '<b>Deine Meldung zuerst:</b> Was du oben antippst, gilt sofort – bis es 30 Minuten trocken ist, längstens 3 Stunden. Passen die Grenzwerte nicht dazu, werden sie je Meldung um höchstens 0,3 °C bzw. 50 m nachgestellt.',
        '<b>Dann die Kamera:</b> Sieht die Wetter-Kamera Schneeflocken, ist es Schnee.',
        '<b>Eisregen:</b> Am Boden höchstens 0,5 °C <b>und</b> oben eine warme Schicht ab 1 °C – oder das Modell meldet gefrierenden Regen. Die DWD-Glatteiswarnung zählt nur, wenn es in den 3 h davor nicht geschneit hat.',
        '<b>Schnee:</b> Feuchttemperatur höchstens 1,0 °C (sie berücksichtigt, dass Flocken beim Fallen durch Verdunstung kühlen), oben keine Schicht ab +0,5 °C und keine Warmluft in Sicht.',
        '<b>Schneeregen:</b> Feuchttemperatur bis 2,0 °C und oben unter 2 °C – auch wenn es unten kalt genug für Schnee wäre, oben aber eine Schicht ab +0,5 °C die Flocken antaut.',
        '<b>Sonst Regen.</b> Ob überhaupt etwas fällt, sagen Nowcast und Regenwippe.',
        'Höhenwerte kommen alle 30 Min. vom Wettermodell ICON (Open-Meteo, HA-Abfrage), Profil und 12 h holt diese Seite selbst (höchstens alle 30 Min.). Die Zeile „Stand“ zeigt, wann jede Quelle zuletzt kam – gelb, wenn sie überfällig ist.']);
      return o;
    }
  }

  // ---------- 2) Schnee-Hausbild · warum? ----------
  class HausbildWarum extends Basis {
    constructor() { super(); this._hIds = [E.hb, E.T]; this._hStd = 24; }
    _html() {
      const h = this._h, S = (id) => h.states[id] || {}, now = Date.now();
      const decke = S(E.decke).state || '–', dOk = ['angezuckert', 'geschlossen'].includes(decke), fall = S(E.kam).state === 'on', hb = S(E.hb).state === 'on', nc = S(E.nc).state === 'on';
      const tag = S(E.sun).state === 'above_horizon', T = fl(h, E.T), an = dOk || fall || hb;
      const cam = String(S(E.camR).state || '').split('|'), nk = String(S(E.nk).state || '').split('|');
      const ncSeit = (now - Date.parse(S(E.nc).last_changed)) / 60000, hbSeit = Date.parse(S(E.hb).last_changed);
      // Minuten ueber +2 °C in der letzten Stunde aus dem Verlauf
      let warmMin = 0; const th = this._hist && this._hist[E.T];
      if (th) { const st = now - 3600e3; for (let i = 0; i < th.length; i++) { const t0 = Math.max(st, Date.parse(th[i].last_changed)), t1 = i + 1 < th.length ? Date.parse(th[i + 1].last_changed) : now; if (t1 <= st) continue; if (parseFloat(th[i].state) > 2) warmMin += (t1 - t0) / 60000; } }
      let o = `<div class="intro">ELMO und die Energie-Karte zeigen das Haus mit Schnee, sobald eine der drei Bedingungen unten stimmt. Hier siehst du, welche es gerade ist und wann das Schneebild wieder verschwindet.</div>`;
      o += `<div class="pl">${pill(an ? 'Hausbild Schnee' : 'kein Schneebild', an ? C.purple : C.gray, 'mdi:home-variant')}${pill('Schneedecke ' + esc(decke), dOk ? C.purple : C.gray, 'mdi:snowflake')}${pill(nc ? 'schneit laut Nowcast' : 'Nowcast kein Schnee', nc ? C.purple : C.gray, 'mdi:weather-snowy')}</div>`;
      const grund = dOk ? `die Kamera eine Schneedecke sieht (${esc(decke)})` : fall ? 'die Kamera gerade Schneeflocken sieht' : hb ? `der Helfer an ist – er schaltete ${hm(hbSeit)}, weil es laut Nowcast 20 Minuten lang geschneit hat` : '';
      const st_ = stand([['Kamera', cam.length >= 7 ? Date.parse(cam[0]) : NaN], ['Check', nk.length >= 4 ? Date.parse(nk[0]) : NaN], ['Nowcast', zt(S('sensor.dwd_nowcast_minuten_forecast')), 30], ['Station', zt(S(E.T)), 30]]);
      o += an ? hint('mdi:home-variant', C.purple, 'Schneebild aktiv', `Weil ${grund}.${hb && (dOk || fall) ? ' Der Helfer ist zusätzlich an.' : ''}`)
        : hint('mdi:home-variant-outline', C.gray, 'Kein Schneebild', 'Keine der drei Bedingungen stimmt gerade.');
      o += st_;
      o += `<div class="k">Schneebild an, wenn eins davon stimmt</div>` +
        bed(dOk, 'Kamera sieht Schneedecke', esc(decke), cam.length >= 7 ? 'Letzte Himmel-Runde ' + hm(cam[0]) + ' · zählt bei angezuckert oder geschlossen' : 'Noch keine Himmel-Runde') +
        bed(fall, 'Kamera sieht Schneeflocken', fall ? 'ja' : 'nein', nk.length >= 4 ? `Letzter Niederschlag-Check ${hm(nk[0])} · ${esc(nk[1])}${nk[2] ? ' · ' + esc(nk[2]) + ' % sicher' : ''}` : '') +
        bed(hb, 'Helfer „Schnee-Hausbild“', hb ? 'an' : 'aus', hb ? `Seit ${hm(hbSeit)} · geht an, wenn der Nowcast 20 min am Stück Schnee meldet – wichtig nachts, wenn die Kamera nichts sieht` : 'Geht an, wenn der Nowcast 20 min am Stück Schnee meldet');
      if (nc && !hb) o += `<div class="in">${hint('mdi:timer-sand', C.yellow, 'Helfer kommt bald', `Der Nowcast meldet seit ${dauer(ncSeit)} Schnee – nach 20 min schaltet der Helfer an.`)}</div>`;
      o += `<div class="k">Helfer geht aus, wenn …</div>` +
        bed(warmMin >= 59, 'eine Stunde lang über +2 °C', th ? Math.round(warmMin) + ' von 60 min' : '–', `Dann taut es · jetzt ${num(T)} °C an der Wetterstation`) +
        bed(tag && decke === 'keine' && !fall && !nc, 'die Kamera bei Tag keinen Schnee mehr sieht', tag ? (decke === 'keine' ? 'kein Schnee' : esc(decke)) : 'Nacht', 'Prüft nach jeder Kamera-Runde bei Tageslicht: keine Schneedecke, keine Flocken, Nowcast ohne Schnee');
      const hh = this._hist && this._hist[E.hb];
      if (hh && hh.length > 1) o += `<div class="k">Wechsel · letzte 24 h</div>` + hh.slice(1).reverse().slice(0, 6).map((x) => ev(x.state === 'on' ? 'mdi:home-variant' : 'mdi:home-variant-outline', x.state === 'on' ? C.purple : C.gray, 'Helfer ' + (x.state === 'on' ? 'an' : 'aus'), hm(x.last_changed))).join('');
      o += aufklapper('So funktioniert das Schneebild', [
        '<b>Kamera:</b> Die Wetter-Kamera prüft bei Tag alle 20 min den Himmel und die Schneedecke, bei Niederschlag zusätzlich mit Hof- und Garten-Kamera.',
        '<b>Nachts</b> sieht die Kamera Schnee schlecht. Darum schaltet zusätzlich der Nowcast des DWD den Helfer, wenn er 20 min am Stück Schnee meldet.',
        '<b>Wieder aus</b> geht der Helfer, wenn es eine Stunde über +2 °C hat oder die Kamera bei Tageslicht keinen Schnee mehr sieht und es nicht schneit.',
        '<b>Weather Fusion „snowy“</b> allein schaltet kein Schneebild – dann zeigt ELMO nur Flocken.']);
      return o;
    }
  }

  // ---------- 3) Radar · Angleichung an Elm ----------
  // Gleiche Regel wie elmo-radar-card (_shFix): Schnee in Elm -> Grenze 250 m unter Elm, Schneeregen -> 140 m ueber, Regen -> 300 m ueber (nur wenn Elm sonst nicht klar darunter liegt)
  // 2.1: Grenze unter 0 m (Open-Meteo liefert dann negative Werte) heisst: Schnee bis ganz unten - keine Minus-Meter anzeigen
  const gz = (z) => (!isFinite(z) ? '–' : z <= 0 ? 'bis ganz unten' : 'ab ' + Math.round(z) + ' m');
  const verschiebung = (sh, eH, schnee, schneeregen, B = 200) => { if (!isFinite(sh) || !isFinite(eH)) return null; const mod = eH > sh;
    if (schnee && !mod) return (eH - 250) - sh; if (!schnee && schneeregen) return (eH + B / 2 + 40) - sh; if (!schnee && eH > sh - B - 60) return (eH + B + 100) - sh; return 0; };
  class RadarAngleich extends Basis {
    constructor() { super(); this._om = null; this._hIds = [E.schnee, E.art, E.artW]; this._hStd = 24; }
    _html() {
      const h = this._h, S = (id) => h.states[id] || {}, om = this._om;
      // 2.4: faellt gerade nichts, zaehlt was fallen WUERDE (sensor.niederschlagsart_wetterdaten) - wie das Radar
      const sch = S(E.schnee).state === 'on', art = S(E.art).state || '–', artW = S(E.artW).state || '', wie = art === 'trocken' ? artW : art, sleet = wie === 'Schneeregen';
      const ovr = meldung(h), B = gw(h, 'gB'), elmArt = ovr ? ovr.art : sch ? 'Schnee' : sleet ? 'Schneeregen' : wie === 'Eisregen' ? 'Eisregen' : 'Regen';
      let o = `<div class="intro">Das Radar färbt Schnee lila und Regen blau. Wo die Grenze liegt, sagt das Wettermodell. Weil das Modell in Elm manchmal danebenliegt, schiebt das Radar die Grenze so, dass Elm zu den eigenen Messungen passt.</div>`;
      o += stand([['Station', zt(S(E.T)), 30], ['Schnee-Regel', zt(S(E.schnee))], ['Modell', OMAT || NaN, 60]]);
      if (!om || !om.hourly) return o + '<div class="intro">Lädt Wettermodell …</div>';
      const Hr = om.hourly, i0 = omJetzt(om), SHa = Hr.snowfall_height || [], sh = SHa[i0], eH = om.elevation, d = verschiebung(sh, eH, ovr ? ovr.art === 'Schnee' : sch, ovr ? ovr.art === 'Schneeregen' : sleet, B), modArt = eH > sh ? 'Schnee' : 'Regen';
      const gross = d != null && Math.abs(d) >= 400, cD = d == null ? C.gray : d === 0 ? C.green : gross ? C.yellow : C.green;
      o += `<div class="pl">${pill('Modell: Schnee ' + gz(sh), C.gray, 'mdi:chart-line')}${artPill(elmArt, 'Elm ' + Math.round(eH) + ' m ·')}${pill(d ? 'verschoben ' + vz(Math.round(d)) + ' m' : 'nicht verschoben', cD, 'mdi:arrow-expand-vertical')}</div>`;
      if (!isFinite(sh) || d == null) return o + hint('mdi:help-circle', C.yellow, 'Keine Schneefallgrenze', 'Das Wettermodell liefert gerade keine Schneefallgrenze für Elm.');
      const shR = sh + d;
      if (d === 0) o += hint('mdi:check-circle', C.green, 'Modell und Elm passen zusammen', `Das Modell sieht Schnee ${gz(sh)}${sh <= 0 ? ' (die Grenze liegt rechnerisch unter Meereshöhe)' : ''}, Elm liegt auf ${Math.round(eH)} m – das ergibt ${modArt}, und genau das sagen auch die Messungen in Elm.`);
      else o += hint('mdi:arrow-expand-vertical', gross ? C.yellow : C.green, d > 0 ? 'Grenze angehoben' : 'Grenze abgesenkt',
        `Das Modell sähe in Elm ${modArt}, die Messungen in Elm sagen ${elmArt}. Darum zeigt das Radar Schnee ${gz(shR)} statt ${gz(sh)} – überall im Bild gleich verschoben.${gross ? ' Über 400 m heißt: Modell und Station liegen weit auseinander.' : ''}`);
      // 2.2: warme Schicht oben + frostiger Boden -> Schneefallgrenze wenig aussagekraeftig (Grenze = Oberkante der Schmelzschicht, darunter friert es wieder)
      { let wl = null; LV.forEach((l) => { const t = Hr['temperature_' + l + 'hPa'][i0], z = Hr['geopotential_height_' + l + 'hPa'][i0]; if (isFinite(t) && t > 0 && (!wl || t > wl.t)) wl = { t, z }; });
        const Tb = fl(h, E.T); if (wl && Tb != null && Tb <= 1.5 && sh > eH + 300)
          o += hint('mdi:thermometer-chevron-up', C.orange, `Warme Schicht in ${num(wl.z / 1000, 1)} km`, `Dort hat es ${vz(wl.t, 1)} °C, am Boden ${num(Tb)} °C. Das Modell legt die Schneefallgrenze an die Oberkante dieser warmen Schicht – darunter wird es aber wieder kalt. Was oben schmilzt, kommt unten als Schneeregen, Graupel oder Eisregen an. Die Grenze von ${Math.round(sh)} m ist in so einer Lage wenig aussagekräftig – die Einordnung steht unter „Niederschlagsart“.`); }
      // Grafik: Gelaende-Silhouette, Elm, Modell-Grenze, Radar-Grenze
      const lo = Math.min(eH, sh, shR) - 250, hi = Math.max(eH, sh, shR) + 250, Y = (z) => 180 - (z - lo) / (hi - lo) * 160, up = shR > sh;
      let svg = `<svg viewBox="0 0 380 196" width="100%" style="display:block;margin:4px 0 2px"><path d="M0 ${Y(eH - 120)} L50 ${Y(eH - 40)} L95 ${Y(eH - 90)} L140 ${Y(eH + 60)} L190 ${Y(eH)} L240 ${Y(eH + 150)} L290 ${Y(eH + 260)} L340 ${Y(eH + 200)} L380 ${Y(eH + 300)} L380 196 L0 196 Z" fill="rgba(118,118,128,.28)"/>`;
      // 2.5: Schneeregen-Band (Uebergang) unter der Grenze, die das Radar zeigt: voll von ca. 180 bis 100 m darunter, auslaufend bis 260 m
      { const g0 = Y(shR), g1 = Y(shR - B - 20); svg += `<defs><linearGradient id="sb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.purple}" stop-opacity=".30"/><stop offset="1" stop-color="${C.blue}" stop-opacity=".22"/></linearGradient></defs><rect x="0" y="${g0}" width="380" height="${Math.max(0, g1 - g0)}" fill="url(#sb)"/><text x="374" y="${g1 - 5}" fill="${C.blue}" font-size="10.5" text-anchor="end">Schneeregen</text><text x="374" y="${g0 - 5}" fill="${C.purple}" font-size="10.5" text-anchor="end">Schnee</text><text x="374" y="${g1 + 13}" fill="${C.blue}" font-size="10.5" text-anchor="end">Regen</text>`; }
      svg += `<line x1="0" x2="380" y1="${Y(sh)}" y2="${Y(sh)}" stroke="#8e8e93" stroke-dasharray="5 4"/><text x="6" y="${Y(sh) + (up ? 14 : -5)}" fill="#8e8e93" font-size="11">Modell: Schnee ${gz(sh)}</text>`;
      if (d) svg += `<line x1="0" x2="380" y1="${Y(shR)}" y2="${Y(shR)}" stroke="${C.purple}" stroke-width="2"/><text x="6" y="${Y(shR) + (up ? -5 : 14)}" fill="${C.purple}" font-size="11" font-weight="500">Radar: Schnee ${gz(shR)}</text>` +
        `<line x1="300" x2="300" y1="${Y(sh)}" y2="${Y(shR) + (up ? 2 : -2)}" stroke="${cD}" stroke-width="1.5"/><path d="M296 ${Y(shR) + (up ? 7 : -7)} L300 ${Y(shR) + (up ? 1 : -1)} L304 ${Y(shR) + (up ? 7 : -7)}" fill="none" stroke="${cD}" stroke-width="1.5"/><text x="308" y="${(Y(sh) + Y(shR)) / 2 + 4}" fill="${cD}" font-size="11">${vz(Math.round(d))} m</text>`;
      svg += `<circle cx="190" cy="${Y(eH)}" r="5" fill="${C.green}"/><text x="168" y="${Y(eH) + 18}" fill="var(--primary-text-color,#fff)" font-size="11.5" font-weight="500">Elm ${Math.round(eH)} m</text></svg>`;
      o += svg;
      o += `<div class="k">Regel</div>` +
        bed(true, 'Elm laut Messung', esc(elmArt), ovr ? 'Deine Meldung von ' + hm(ovr.t) : art === 'trocken' ? 'Gerade fällt nichts – so würde es fallen (Wetterstation, Höhenwerte)' : 'Aus der Niederschlagsart in Elm (Station, Kamera, Höhenwerte)') +
        bed(d === 0, 'Modell passt zu Elm', d === 0 ? 'ja' : 'nein', `Nach dem Modell läge Elm im ${modArt === 'Schnee' ? 'Schnee' : 'Regen'}`) +
        bed(!gross, 'Verschiebung klein', vz(Math.round(d)) + ' m', `Schnee: Grenze 250 m unter Elm · Schneeregen: ${Math.round(B / 2 + 40)} m über Elm · Regen: ${Math.round(B + 100)} m über Elm · ab 400 m gelb`);
      // 24 h: wie oft das Modell danebenlag
      const Hh = this._hist;
      if (Hh) { const ws = []; for (let i = Math.max(0, i0 - 24); i <= i0; i++) { const t = Date.parse(Hr.time[i]) + 1800e3, s1 = zustandBei(Hh[E.schnee], t), a0 = zustandBei(Hh[E.art], t), a1 = a0 === 'trocken' ? zustandBei(Hh[E.artW], t) : a0;
          ws.push({ t, d: s1 == null ? null : verschiebung(SHa[i], eH, s1 === 'on', a1 === 'Schneeregen', B) }); }
        const mx = Math.max(400, ...ws.map((w) => Math.abs(w.d || 0))), n = ws.filter((w) => w.d).length;
        o += `<div class="k">Verschiebung · letzte 24 h</div><div class="bars">${ws.map((w) => `<i title="${hm(w.t)} · ${w.d == null ? '–' : vz(Math.round(w.d)) + ' m'}" style="height:${w.d == null ? 2 : Math.max(3, Math.abs(w.d) / mx * 60)}px;background:${w.d == null ? 'rgba(118,118,128,.24)' : !w.d ? 'rgba(48,209,88,.45)' : Math.abs(w.d) >= 400 ? C.yellow : C.green}"></i>`).join('')}</div>` +
          `<div class="bx"><span>vor 24 h</span><span>jetzt</span></div><div class="lgd"><span><i style="background:rgba(48,209,88,.45)"></i>passt</span><span><i style="background:${C.green}"></i>verschoben</span><span><i style="background:${C.yellow}"></i>ab 400 m</span></div>` +
          `<div style="margin-top:8px">${hint('mdi:information-outline', C.gray, n ? `In ${n} von ${ws.length} Stunden verschoben` : 'In den letzten 24 h passte das Modell immer', 'Je höher der Balken, desto weiter lag das Modell in Elm daneben.')}</div>`; }
      o += aufklapper('So gleicht das Radar an', [
        '<b>Modell:</b> Die Schneefallgrenze kommt vom Wettermodell ICON – oberhalb ist Schnee, darunter Regen, knapp darunter Schneeregen.',
        '<b>Elm entscheidet:</b> Sagen die Messungen in Elm etwas anderes als das Modell, wird die Grenze überall im Bild um denselben Betrag verschoben, bis Elm passt.',
        '<b>Übergang:</b> Unter der Grenze liegt ein Band (gerade ' + Math.round(gw(this._h, 'gB')) + ' m, aus deinen Meldungen gelernt), in dem die Flocken beim Fallen erst teilweise tauen – dort zeigt das Radar Schneeregen (Regenfarbe mit Flocken). Darunter Regen.',
        '<b>Wie weit:</b> bei Schnee in Elm auf 250 m unter Elm, bei Schneeregen mitten ins Band (halbe Bandbreite + 40 m über Elm), bei Regen und Eisregen knapp unter das Band (Bandbreite + 100 m über Elm). Fällt gerade nichts, zählt, was fallen würde. Deine Meldung hat Vorrang.',
        '<b>Wie lange:</b> über die ganze Radar-Schleife (2 h) voll, danach bis +5 h auslaufend.',
        'Diese Seite holt die Grenze direkt beim Wettermodell; das Radar nutzt dafür ICON-D2 und ein feineres Höhenmodell – die Meter können daher leicht abweichen.']);
      return o;
    }
  }

  // 3.7: fuer den Admin-Untertitel der Radar-Kachel - Verschiebung ohne geoeffnete Seite (holt das Modell bei Bedarf, alle 30 Min.)
  window.wetterWarum = { verschoben(h) {
    const z = h.states['zone.home'], lat = +((z && z.attributes.latitude) || h.config.latitude), lon = +((z && z.attributes.longitude) || h.config.longitude);
    if (!OM || Date.now() - OMAT > 30 * 60e3) omHolen(lat, lon);
    if (!OM || !OM.hourly || !OM.hourly.snowfall_height) return null;
    const S = (id) => h.states[id] || {}, ovr = meldung(h), art = S(E.art).state, wie = art === 'trocken' ? S(E.artW).state : art;
    return verschiebung(OM.hourly.snowfall_height[omJetzt(OM)], OM.elevation, ovr ? ovr.art === 'Schnee' : S(E.schnee).state === 'on', ovr ? ovr.art === 'Schneeregen' : wie === 'Schneeregen', gw(h, 'gB'));
  } };
  [['niederschlag-warum-card', NiederschlagWarum, 'Niederschlagsart · warum?'], ['hausbild-warum-card', HausbildWarum, 'Schnee-Hausbild · warum?'], ['radar-angleich-card', RadarAngleich, 'Radar · Angleichung an Elm']]
    .forEach(([tag, K, n]) => { if (!customElements.get(tag)) customElements.define(tag, K); window.customCards = window.customCards || []; window.customCards.push({ type: tag, name: n, description: 'Admin-Portal · Wetter' }); });
})();
