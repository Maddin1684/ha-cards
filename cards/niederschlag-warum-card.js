// niederschlag-warum-card.js v1.0 (09.12.2026): Admin-Portal "Niederschlagsart · warum?" - Ergebnis, Bedingungen der Eisregen-Lage und der Schnee-Regel mit Live-Werten,
//   Begruendung in einem Satz, Verlauf heute (Warmschicht, Wettercode, Eisregen-Lage), Hoehenprofil ueber Elm und 12-h-Streifen (beides direkt von Open-Meteo ICON, alle 30 Min.).
(() => {
  const VER = '1.0';
  const G = '#30d158', R = '#ff453a', Y = '#ff9f0a', B = '#0a84ff', L = '#5e5ce6', M = '#7f9cf5', N = '#8e8e93';
  const E = {
    art: 'sensor.niederschlagsart', artW: 'sensor.niederschlagsart_wetterdaten', eis: 'binary_sensor.eisregen_lage', schnee: 'binary_sensor.niederschlagsart_schnee',
    kam: 'binary_sensor.schneefall_kamera', T: 'sensor.wohnen_wohnen_wohnen_aussen_temperature', rh: 'sensor.gw1100a_humidity_1', W: 'sensor.hoehe_warmschicht',
    wc: 'sensor.hoehe_wettercode', warn: 'sensor.stadt_schluchtern_aktuelle_warnstufe', sb: 'input_datetime.schneefall_beginn', se: 'input_datetime.schneefall_ende',
    camR: 'input_text.sonnen_cam_letzte_runde', rate: 'sensor.gw1100a_v2_2_5_rain_rate', fus: 'sensor.weather_fusion_hourly',
  };
  const CODE = { 0: 'klar', 1: 'heiter', 2: 'wolkig', 3: 'bedeckt', 45: 'Nebel', 48: 'Reifnebel', 51: 'leichter Niesel', 53: 'Niesel', 55: 'starker Niesel', 56: 'gefrierender Niesel', 57: 'starker gefrierender Niesel',
    61: 'leichter Regen', 63: 'Regen', 65: 'starker Regen', 66: 'gefrierender Regen', 67: 'starker gefrierender Regen', 71: 'leichter Schnee', 73: 'Schnee', 75: 'starker Schnee', 77: 'Schneegriesel',
    80: 'Regenschauer', 81: 'Regenschauer', 82: 'heftige Schauer', 85: 'Schneeschauer', 86: 'starke Schneeschauer', 95: 'Gewitter', 96: 'Gewitter mit Hagel', 99: 'Gewitter mit Hagel' };
  const FR = [56, 57, 66, 67], SN = [71, 73, 75, 77, 85, 86];
  const LV = [950, 900, 850, 800, 700];
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const num = (v, d = 1) => (v == null || !isFinite(v) ? '–' : (+v).toFixed(d).replace('.', ',').replace('-', '−'));
  const hm = (t) => { const d = new Date(t); return isNaN(d) ? '–' : d.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' }); };
  const st = (h, id) => h.states[id];
  const ok = (x) => x && x.state !== 'unavailable' && x.state !== 'unknown';
  const fl = (h, id) => { const x = st(h, id); return ok(x) && isFinite(parseFloat(x.state)) ? parseFloat(x.state) : null; };
  const nameOf = (c) => CODE[c] || ('Code ' + c);
  let OM = null, OMAT = 0, OMP = null; // Open-Meteo-Cache (alle Karten teilen ihn)
  async function omHolen(lat, lon) {
    if (OM && Date.now() - OMAT < 30 * 60e3) return OM; if (OMP) return OMP;
    const hv = ['temperature_2m', 'weather_code', 'precipitation', 'snowfall', ...LV.map((p) => 'temperature_' + p + 'hPa'), ...LV.map((p) => 'geopotential_height_' + p + 'hPa')];
    const u = `https://api.open-meteo.com/v1/forecast?latitude=${lat.toFixed(3)}&longitude=${lon.toFixed(3)}&hourly=${hv.join(',')}&models=icon_seamless&forecast_hours=13&timezone=Europe%2FBerlin`;
    OMP = fetch(u).then((r) => (r.ok ? r.json() : null)).then((j) => { if (j && j.hourly) { OM = j; OMAT = Date.now(); } OMP = null; return OM; }).catch(() => { OMP = null; return OM; });
    return OMP;
  }
  // Stunde einordnen - gleiche Gedanken wie die Sensoren: Eisregen = unten frostig + oben warm (oder Eisregen-Code), Schnee-Codes, Schneeregen = Regen mit Schneeanteil
  function art(o, i) {
    const H = o.hourly, c = H.weather_code[i], t = H.temperature_2m[i], p = H.precipitation[i] || 0, s = H.snowfall[i] || 0;
    const warm = Math.max(...LV.map((l) => H['temperature_' + l + 'hPa'][i]).filter(isFinite));
    if (c < 51 && p < 0.1) return 'trocken';
    if (FR.includes(c)) return 'Eisregen';
    if (SN.includes(c)) return 'Schnee';
    if (t <= 0.5 && warm >= 1) return 'Eisregen';
    if (s > 0 && p > 0) return s * 0.7 >= p ? 'Schnee' : 'Schneeregen';
    return 'Regen';
  }
  const FARBE = { trocken: 'rgba(255,255,255,.08)', Regen: B, Schneeregen: M, Schnee: L, Eisregen: R };
  const SYM = { trocken: '–', Regen: '💧', Schneeregen: '❄💧', Schnee: '❄', Eisregen: '🧊' };
  const CSS = `:host{display:block}.w{font-family:-apple-system,BlinkMacSystemFont,system-ui,sans-serif;color:#f2f2f7;padding:4px 2px 10px}
.chips{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px}.chip{font-size:12.5px;font-weight:600;padding:5px 11px;border-radius:999px;background:rgba(255,255,255,.08)}.chip i{font-style:normal;color:#aeaeb2;font-weight:500;margin-right:5px}
.sec{font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:${N};margin:16px 2px 6px}
.row{display:grid;grid-template-columns:20px 1fr auto;align-items:center;gap:8px;padding:8px 11px;border-radius:12px;background:rgba(255,255,255,.05);margin-bottom:5px;font-size:13.5px}
.row .v{font-variant-numeric:tabular-nums;font-weight:600;text-align:right}.row .d{display:block;font-size:11.5px;color:#aeaeb2;margin-top:1px}
.why{margin-top:8px;padding:10px 12px;border-radius:12px;font-size:13.5px;line-height:1.45;background:var(--bg);border-left:3px solid var(--c)}
.tl{display:grid;grid-template-columns:repeat(13,1fr);gap:3px}.tl button{all:unset;cursor:pointer;height:30px;border-radius:6px;display:grid;place-items:center;font-size:10.5px;color:#fff;font-weight:600}
.tl button.on{outline:2px solid #fff;outline-offset:-2px}.tlx{display:grid;grid-template-columns:repeat(13,1fr);gap:3px;font-size:9.5px;color:${N};text-align:center;margin-top:3px}
.lg{display:flex;flex-wrap:wrap;gap:10px;font-size:11px;color:#aeaeb2;margin-top:6px}.lg span:before{content:'';display:inline-block;width:9px;height:9px;border-radius:3px;margin-right:4px;vertical-align:-1px;background:var(--c)}
.det{font-size:12.5px;color:#d1d1d6;margin-top:6px;padding:8px 10px;border-radius:10px;background:rgba(255,255,255,.05);line-height:1.45}
.note{font-size:11.5px;color:${N};margin-top:6px;line-height:1.4}svg text{font-family:inherit}.ver{font-size:10px;color:#636366;text-align:right;margin-top:10px}`;

  class NiederschlagWarumCard extends HTMLElement {
    setConfig(c) { this._c = c || {}; }
    getCardSize() { return 10; }
    getGridOptions() { return { columns: 'full' }; }
    set hass(h) {
      this._h = h; if (!this.shadowRoot) { this.attachShadow({ mode: 'open' }).innerHTML = `<style>${CSS}</style><div class="w" id="w"></div>`; this.shadowRoot.addEventListener('click', (e) => { const b = e.target.closest('[data-h]'); if (b) { this._sel = +b.dataset.h; this._r(true); } }); }
      const z = h.states['zone.home'], lat = +(this._c.latitude || (z && z.attributes.latitude) || h.config.latitude), lon = +(this._c.longitude || (z && z.attributes.longitude) || h.config.longitude);
      if (!this._om || Date.now() - OMAT > 30 * 60e3) omHolen(lat, lon).then((o) => { if (o && o !== this._om) { this._om = o; this._r(true); } });
      if (!this._hiAt || Date.now() - this._hiAt > 5 * 60e3) { this._hiAt = Date.now(); this._verlauf(); }
      const now = Date.now(); if (this._t && now - this._t < 5000) return; this._t = now; this._r();
    }
    async _verlauf() {
      try {
        const s = new Date(Date.now() - 6 * 3600e3).toISOString(), ids = [E.W, E.wc, E.eis].join(',');
        const r = await this._h.callApi('GET', `history/period/${s}?filter_entity_id=${ids}&minimal_response&no_attributes`);
        const by = {}; (r || []).forEach((arr) => { if (arr && arr.length) by[arr[0].entity_id] = arr; }); this._hist = by; this._r(true);
      } catch (e) { this._hist = null; }
    }
    _dwd() {
      const x = st(this._h, E.warn); if (!ok(x)) return { da: null, txt: 'Warn-Sensor nicht erreichbar' };
      const a = x.attributes || {}, n = +a.warning_count || 0, now = Date.now(); let hit = null;
      for (let i = 1; i <= n; i++) { const w = a['warning_' + i] || {}; const cause = String((w.parameters || {}).cause || '').toLowerCase(), ev = String(w.event || '').toUpperCase();
        if ((cause.includes('freezing rain') || ev.includes('GLATTEIS') || ev.includes('GEFRIERENDER')) && Date.parse(w.start_time) <= now && now <= Date.parse(w.end_time)) hit = w; }
      return { da: !!hit, txt: hit ? (hit.event || 'Glatteis') + ' bis ' + hm(hit.end_time) : n ? n + ' Warnung(en), keine zu Glatteis' : 'keine Warnung' };
    }
    _r(force) {
      const h = this._h; if (!h) return; const S = (id) => st(h, id), now = Date.now();
      const T = fl(h, E.T), rhRaw = fl(h, E.rh), rh = Math.min(100, Math.max(5, rhRaw == null ? 50 : rhRaw));
      const tw = T == null ? null : T * Math.atan(0.151977 * Math.sqrt(rh + 8.313659)) + Math.atan(T + rh) - Math.atan(rh - 1.676331) + 0.00391838 * Math.pow(rh, 1.5) * Math.atan(0.023101 * rh) - 4.686035;
      const W = fl(h, E.W), wc = fl(h, E.wc), kam = (S(E.kam) || {}).state === 'on', eis = (S(E.eis) || {}).state === 'on', sch = (S(E.schnee) || {}).state === 'on';
      const sb = Date.parse((S(E.sb) || {}).state), se = Date.parse((S(E.se) || {}).state), schneitGerade = sb > se, seit = isFinite(se) ? (now - se) / 60000 : Infinity;
      const schneeKurz = sch || schneitGerade || seit < 180, dwd = this._dwd();
      const c1 = T != null && T <= 0.5, c2 = W != null && W >= 1.0, c3 = wc != null && FR.includes(wc), c4 = dwd.da === true && (W == null || W >= -1.5) && !schneeKurz, c5 = !kam;
      const lageJetzt = c1 && c5 && (c2 || c3 || c4);
      // Schnee-Regel (binary_sensor.niederschlagsart_schnee)
      const snowTemp = rhRaw != null ? tw <= 1.0 : T != null && T <= 1.5;
      const cam = String((S(E.camR) || {}).state || '').split('|'), camFrisch = cam.length >= 7 && now - Date.parse(cam[0]) <= 1800e3;
      const camRegen = camFrisch && cam[5] === 'nein' && T > -1 && (fl(h, E.rate) || 0) > 0.05;
      let warmF = false; const fc = ((S(E.fus) || {}).attributes || {}).forecast || [];
      fc.forEach((x) => { const t = Date.parse(x.datetime); if (t >= now - 1800e3 && t <= now + 5400e3 && +x.temperature >= 3 && !['snowy', 'snowy-rainy'].includes(x.condition)) warmF = true; });
      const mix = (rhRaw != null ? tw <= 2.0 : T != null && T <= 2.5) && (W == null || W < 2.0);
      const art0 = (S(E.art) || {}).state || '–', artW = (S(E.artW) || {}).state || '–';
      // Begruendung
      let why, wc_ = Y, nach = false;
      if (art0 === 'Schnee' && kam) { why = 'Die Kamera sieht Schneeflocken. Das hat immer Vorrang.'; wc_ = L; }
      else if (eis && !lageJetzt) { nach = true; why = `Gerade ist keine Bedingung mehr erfüllt (oben ${num(W)} °C, ${wc != null ? nameOf(wc) : 'kein Code'}). Die Eisregen-Lage hat 10 Min. Nachlauf und geht gleich aus.`; }
      else if (eis) { const g = [c2 && `oben ${num(W)} °C warm`, c3 && `das Modell meldet ${nameOf(wc)}`, c4 && 'der DWD warnt vor Glatteis'].filter(Boolean); why = `Am Boden ${num(T)} °C und ${g.join(' und ')} – Regen würde am Boden gefrieren.`; wc_ = R; }
      else if (sch) { why = kam ? 'Die Kamera sieht Schnee.' : `Feuchttemperatur ${num(tw)} °C (Schnee bis 1,0 °C), keine Warmluft in Sicht – Niederschlag fällt als Schnee.`; wc_ = L; }
      else if (mix) { why = `Feuchttemperatur ${num(tw)} °C – knapp über der Schneegrenze, oben ${num(W)} °C: Schneeregen.`; wc_ = M; }
      else { why = `Feuchttemperatur ${num(tw)} °C – zu warm für Schnee${warmF ? ', Weather Fusion meldet Warmluft' : ''}${camRegen ? ', Kamera sieht Regen' : ''}.`; wc_ = B; }
      if (art0 === 'trocken' && !nach) why = 'Gerade fällt nichts. Würde es fallen: ' + why.charAt(0).toLowerCase() + why.slice(1);
      const row = (k, t, d, v) => `<div class="row"><span style="color:${k === true ? G : k === false ? N : Y}">${k === true ? '✔' : k === false ? '✕' : '?'}</span><span>${t}${d ? `<span class="d">${d}</span>` : ''}</span><span class="v">${v}</span></div>`;
      const chip = (l, v, bg) => `<span class="chip"${bg ? ` style="background:${bg}"` : ''}><i>${l}</i>${esc(v)}</span>`;
      let html = `<div class="chips">${chip('Jetzt', art0, art0 === 'Eisregen' ? 'rgba(255,69,58,.2)' : '')}${chip('Lage', eis ? 'Eisregen' : sch ? 'Schnee' : 'Regen', eis ? 'rgba(255,69,58,.2)' : sch ? 'rgba(94,92,230,.25)' : '')}${chip('nur Wetterdaten', artW)}</div>`;
      html += `<div class="why" style="--c:${wc_};--bg:${wc_}22">${esc(why)}</div>`;
      html += `<div class="sec">Eisregen-Lage – alle Bedingungen</div>` +
        row(c1, 'Boden frostig', 'Station ≤ 0,5 °C', num(T) + ' °C') +
        row(c2, 'Warme Schicht oben', 'max. 950–700 hPa ≥ 1,0 °C', num(W) + ' °C') +
        row(c3, 'Modell meldet Eisregen', 'Wettercode 56/57/66/67', wc != null ? esc(wc + ' · ' + nameOf(wc)) : '–') +
        row(dwd.da == null ? null : dwd.da ? (c4 ? true : false) : false, 'DWD-Warnung Glatteis', esc(dwd.txt + (dwd.da && schneeKurz ? ' · zählt nicht, Schnee in den letzten 3 h' : '')), '') +
        row(c5, 'Kamera sieht keinen Schnee', '', kam ? 'Schnee' : 'frei') +
        row(!schneeKurz, 'Kein Schnee kurz vorher', isFinite(sb) ? `zuletzt ${hm(sb)} – ${schneitGerade ? 'jetzt' : hm(se)} · DWD zählt erst 3 h danach` : '', schneitGerade ? 'schneit' : isFinite(seit) ? 'vor ' + (seit < 60 ? Math.round(seit) + ' min' : num(seit / 60, 1) + ' h') : '–');
      html += `<div class="sec">Schnee-Regel</div>` +
        row(snowTemp, 'Feuchttemperatur kalt genug', rhRaw != null ? `Schnee ≤ 1,0 °C · Schneeregen ≤ 2,0 °C · ${num(T)} °C bei ${Math.round(rh)} %` : 'ohne Feuchte: Temperatur ≤ 1,5 °C', num(tw) + ' °C') +
        row(!warmF, 'Keine Warmluft in Sicht', 'Weather Fusion nächste 1,5 h unter 3 °C', warmF ? 'warm' : 'nein') +
        row(!camRegen, 'Kamera sieht keinen Regen', camFrisch ? 'Himmel-Runde ' + hm(cam[0]) : 'keine frische Himmel-Runde', camRegen ? 'Regen' : '–') +
        row(!eis, 'Keine Eisregen-Lage', '', eis ? 'an' : 'aus');
      // Verlauf
      const Hh = this._hist;
      if (Hh) { const ev = []; (Hh[E.eis] || []).forEach((x, i) => { if (i) ev.push([Date.parse(x.last_changed), 'Eisregen-Lage ' + (x.state === 'on' ? 'an' : 'aus'), x.state === 'on' ? R : G]); });
        (Hh[E.W] || []).forEach((x, i) => { if (i && isFinite(parseFloat(x.state))) ev.push([Date.parse(x.last_changed), 'oben ' + num(parseFloat(x.state)) + ' °C', parseFloat(x.state) >= 1 ? R : N]); });
        (Hh[E.wc] || []).forEach((x, i) => { if (i && isFinite(+x.state)) ev.push([Date.parse(x.last_changed), 'Code ' + x.state + ' · ' + nameOf(+x.state), FR.includes(+x.state) ? R : N]); });
        ev.sort((a, b) => b[0] - a[0]);
        if (ev.length) html += `<div class="sec">Verlauf letzte 6 h</div>` + ev.slice(0, 10).map(([t, s, c]) => `<div class="row" style="padding:6px 11px"><span style="color:${c}">●</span><span>${esc(s)}</span><span class="v" style="color:#aeaeb2;font-weight:500">${hm(t)}</span></div>`).join(''); }
      // Hoehenprofil + 12 h
      const o = this._om;
      if (o && o.hourly) {
        const Hr = o.hourly, nH = Hr.time.length, sel = Math.min(nH - 1, this._sel || 0);
        const tB = sel === 0 && T != null ? T : Hr.temperature_2m[sel], el = o.elevation || 0;
        const pts = [{ p: 'Boden', z: el, t: tB, boden: true }, ...LV.map((l) => ({ p: l + ' hPa', z: Hr['geopotential_height_' + l + 'hPa'][sel], t: Hr['temperature_' + l + 'hPa'][sel] }))].filter((q) => isFinite(q.t) && isFinite(q.z));
        const tmin = Math.min(-2, ...pts.map((q) => q.t)) - 1, tmax = Math.max(2, ...pts.map((q) => q.t)) + 1, zmax = Math.max(...pts.map((q) => q.z));
        const X = (t) => 64 + (t - tmin) / (tmax - tmin) * 300, Yz = (z) => 214 - (z - el) / (zmax - el) * 196;
        const warmP = pts.filter((q) => !q.boden && q.t >= 0);
        let svg = `<svg viewBox="0 0 380 234" width="100%" style="display:block">`;
        pts.forEach((q) => { svg += `<line x1="64" x2="364" y1="${Yz(q.z)}" y2="${Yz(q.z)}" stroke="rgba(255,255,255,.07)"/><text x="58" y="${Yz(q.z) + 3}" fill="${N}" font-size="10" text-anchor="end">${q.p}</text><text x="58" y="${Yz(q.z) + (q.boden ? 13 : -8)}" fill="#636366" font-size="8.5" text-anchor="end">${Math.round(q.z)} m</text>`; });
        for (let t = Math.ceil(tmin / 2) * 2; t <= tmax; t += 2) svg += `<text x="${X(t)}" y="230" fill="${N}" font-size="9" text-anchor="middle">${t > 0 ? '+' : ''}${t}</text>`;
        svg += `<line x1="${X(0)}" x2="${X(0)}" y1="12" y2="216" stroke="#64d2ff" stroke-dasharray="4 4"/><text x="${X(0) + 3}" y="10" fill="#64d2ff" font-size="10">0 °C</text>`;
        if (warmP.length) { const zs = warmP.map((q) => q.z); svg += `<rect x="${X(0)}" y="${Yz(Math.max(...zs)) - 8}" width="${Math.max(4, X(Math.max(...warmP.map((q) => q.t))) - X(0) + 6)}" height="${Yz(Math.min(...zs)) - Yz(Math.max(...zs)) + 16}" rx="6" fill="rgba(255,69,58,.22)"/>`; }
        svg += `<polyline fill="none" stroke="#fff" stroke-width="2.2" stroke-linejoin="round" points="${pts.map((q) => X(q.t).toFixed(1) + ',' + Yz(q.z).toFixed(1)).join(' ')}"/>`;
        pts.forEach((q) => { const c = q.boden ? G : !q.boden && q.t >= 0 ? R : '#fff'; svg += `<circle cx="${X(q.t)}" cy="${Yz(q.z)}" r="${q.boden || q.t >= 0 ? 4 : 3}" fill="${c}"/><text x="${X(q.t) + 7}" y="${Yz(q.z) - 4}" fill="${c}" font-size="10.5" font-weight="600">${num(q.t)}°</text>`; });
        svg += '</svg>';
        const zeit = new Date(Hr.time[sel]).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' });
        html += `<div class="sec">Temperatur über Elm · ${sel === 0 ? 'jetzt' : zeit + ' Uhr'}</div>${svg}<div class="note">Rot = warme Schicht über 0 °C: Dort schmilzt Schnee zu Regen. Ist es am Boden frostig, gefriert der Regen → Eisregen. Boden ${sel === 0 && T != null ? 'von der Wetterstation' : 'laut Modell'}, Schichten laut Open-Meteo ICON.</div>`;
        const arts = Hr.time.map((_, i) => art(o, i));
        html += `<div class="sec">Nächste 12 Stunden laut Modell</div><div class="tl">${arts.map((a, i) => `<button data-h="${i}" class="${i === sel ? 'on' : ''}" style="background:${FARBE[a]}" title="${a}">${SYM[a]}</button>`).join('')}</div>
<div class="tlx">${Hr.time.map((t) => `<span>${new Date(t).getHours()}</span>`).join('')}</div>
<div class="lg">${['Schnee', 'Schneeregen', 'Eisregen', 'Regen', 'trocken'].map((a) => `<span style="--c:${FARBE[a]}">${a}</span>`).join('')}</div>`;
        const wm = Math.max(...LV.map((l) => Hr['temperature_' + l + 'hPa'][sel]).filter(isFinite)), c = Hr.weather_code[sel];
        html += `<div class="det"><b>${sel === 0 ? 'Jetzt' : zeit + ' Uhr'}: ${arts[sel]}</b> · Boden ${num(Hr.temperature_2m[sel])} °C (Modell) · wärmste Schicht oben ${num(wm)} °C · 850 hPa ${num(Hr.temperature_850hPa[sel])} °C · ${esc(c + ' · ' + nameOf(c))} · ${num(Hr.precipitation[sel])} mm${Hr.snowfall[sel] ? ' · davon Schnee ' + num(Hr.snowfall[sel]) + ' cm' : ''}</div><div class="note">Tippe auf eine Stunde für ihr Profil. Abfrage alle 30 Min., zuletzt ${hm(OMAT)}.</div>`;
      } else html += `<div class="sec">Höhenprofil</div><div class="note">Lädt Open-Meteo …</div>`;
      html += `<div class="ver">niederschlag-warum-card v${VER}</div>`;
      if (!force && html === this._last) return; this._last = html; this.shadowRoot.getElementById('w').innerHTML = html;
    }
  }
  if (!customElements.get('niederschlag-warum-card')) customElements.define('niederschlag-warum-card', NiederschlagWarumCard);
  window.customCards = window.customCards || []; window.customCards.push({ type: 'niederschlag-warum-card', name: 'Niederschlagsart · warum?', description: 'Admin: Begründung der Niederschlagsart, Höhenprofil, 12 h' });
})();
