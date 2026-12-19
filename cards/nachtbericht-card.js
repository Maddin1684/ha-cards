// nachtbericht-card v0.3 (19.12.2026): Play-Knopf Variante 2 – Leiste unten im Bild wie in Fotos (Symbol ohne Kreis, Uhrzeit rechts, Verlauf nach unten), blendet beim Abspielen nach 3 s aus, Tippen aufs Bild holt sie zurück bzw. pausiert; Ereignis-Hinweis oben rechts im Bild. Neu: nachtbericht-banner-card (stil a = Zeile, b = Mattglas) für „Aktuell“ – glänzt, springt zur Nachtbericht-Karte; Daten werden zwischen Karte und Banner geteilt (5 Min.).
// nachtbericht-card v0.2 (19.12.2026): Abschnitt „Besonderes“ (Türen/Fenster nachts mit Vergleich zu den letzten 14 Nächten – „ungewöhnlich“, Feuerwehr-Einsatz, Alarm, Rauchmelder, Wasser-Dauerlauf, Stromausfall, Zigbee-Neustart, Grundlast/Wasser deutlich über sonst); Kennzahl Grundlast (niedrigster Stromverbrauch der Nacht, sonst = Median der 14 Nächte davor); ohne Video wird die letzte vollständige Nacht gezeigt statt der kommenden.
// nachtbericht-card v0.1 (19.12.2026): erster Test – Rückblick auf die letzte Nacht: Zeitraffer Garten/Hof (Videos aus /media/zeitraffer/videos, Paket nacht_zeitraffer), Ereignismarken aus den KI-Kamera-Beschreibungen (todo.kamera_ki), bei Ereignissen langsamer, Zeitstrahl zum Antippen, Kennzahlen (Tiefstwert, Niederschlag, Böe, Wasser) aus der Recorder-Statistik.
(() => {
  const TAG = 'nachtbericht-card';
  if (customElements.get(TAG)) return;

  const ORDNER = 'media-source://media_source/local/zeitraffer/videos';
  const FPS = 15;
  const D = { ki_todo: 'todo.kamera_ki', aussen: 'sensor.wohnen_wohnen_wohnen_aussen_temperature', regen: 'sensor.gw1100a_v2_2_5_daily_rain_rate',
    boe: 'sensor.gw1100a_v2_2_5_wind_gust', wasser: 'sensor.wasseruhr_liter', strom: 'sensor.stromverbrauch', einsatz: 'input_boolean.einsatz_feuerwehr', alarm: 'alarm_control_panel.alarmo', rauch: 'binary_sensor.rauchmelder',
    wasser_lauf: 'binary_sensor.akut_wasser_dauerlauf', ups: 'sensor.ups_status', zigbee: 'automation.zigbee_watchdog_slzb_06u_zigbee2mqtt', schnee_beginn: 'input_datetime.schneefall_beginn', schnee_ende: 'input_datetime.schneefall_ende', titel: 'Nachtbericht' };
  const KAM = [['garten', 'Garten'], ['hof', 'Hof']];
  // Türen/Fenster: immer = auch ohne „ungewöhnlich“ zeigen, wenn zwischen 23 und 5 Uhr
  const OEFFNUNG = [['binary_sensor.haustur', 'Haustür', 'mdi:door-open', true], ['binary_sensor.garagentur', 'Garagentür', 'mdi:garage-open-variant', true], ['binary_sensor.kellertur', 'Kellertür', 'mdi:door-open', true],
    ['binary_sensor.contact_sensor', 'Balkontür', 'mdi:door-sliding-open', false], ['binary_sensor.contact_sensor_2', 'Badfenster', 'mdi:window-open-variant', false]];
  const median = (a) => { const b = a.filter((x) => x != null).sort((x, y) => x - y); return b.length ? b[b.length >> 1] : null; };

  const z = (v, d = 1) => Number(v).toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d }).replace('-', '−');
  const hm = (t) => `${t.getHours()}:${String(t.getMinutes()).padStart(2, '0')}`;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const tagVon = (s) => new Date(+s.slice(0, 4), +s.slice(4, 6) - 1, +s.slice(6, 8));
  const bildZeit = (s) => new Date(+s.slice(0, 4), +s.slice(4, 6) - 1, +s.slice(6, 8), +s.slice(9, 11), +s.slice(11, 13));
  const art = (t) => /person|mann|frau|kind|leute|jemand|mensch/i.test(t) ? 'person' : /katze|fuchs|hund|reh|igel|tier|vogel|marder|hase|dachs|wildschwein|maus|eichhörnchen/i.test(t) ? 'tier' : 'sonst';
  const ART = { person: ['mdi:walk', '#ff453a'], tier: ['mdi:paw', '#ffd60a'], sonst: ['mdi:cctv', 'var(--secondary-text-color)'], schnee: ['mdi:snowflake', '#bf5af2'], boe: ['mdi:weather-windy', '#f56300'], frost: ['mdi:thermometer-low', '#0a84ff'], tuer: ['mdi:door-open', '#ff453a'] };

  const CSS = `
    :host { display:block; scroll-margin-top:calc(var(--header-height, 56px) + 8px); } * { box-sizing:border-box; }
    ha-card { padding:14px 14px 12px; overflow:hidden; }
    .hd { display:flex; align-items:baseline; gap:8px; margin-bottom:10px; }
    .lbl { font-weight:500; font-size:14px; line-height:17px; text-transform:uppercase; letter-spacing:.04em; color:var(--primary-text-color); }
    .nt { font-size:12px; color:var(--secondary-text-color); }
    .sum { font-size:14px; line-height:20px; margin:0 0 12px; color:var(--primary-text-color); }
    .seg { display:flex; background:rgba(118,118,128,.24); border-radius:9px; padding:2px; margin-bottom:8px; }
    .seg button { flex:1; border:0; background:transparent; color:var(--primary-text-color); font:inherit; font-size:13px; height:28px; border-radius:7px; cursor:pointer; }
    .seg button.on { background:#636366; color:#fff; }
    .vid { position:relative; border-radius:12px; overflow:hidden; background:#000; aspect-ratio:16/9; }
    video { display:block; width:100%; height:100%; object-fit:cover; }
    .osd { position:absolute; left:8px; top:6px; font:600 12px/1.2 ui-monospace,Menlo,monospace; color:#fff; text-shadow:0 1px 2px #000; pointer-events:none; }
    .pop { position:absolute; right:8px; top:6px; max-width:62%; background:rgba(0,0,0,.55); -webkit-backdrop-filter:blur(10px); backdrop-filter:blur(10px);
      border-radius:14px; padding:5px 10px; font-size:12px; color:#fff; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; opacity:0; transition:opacity .25s; pointer-events:none; display:flex; align-items:center; gap:6px; }
    .pop.on { opacity:1; } .pop ha-icon { --mdc-icon-size:15px; flex:none; }
    .leer { position:absolute; inset:0; display:flex; align-items:center; justify-content:center; text-align:center; padding:16px; font-size:13px; color:rgba(255,255,255,.7); }
    .ctl { position:absolute; left:0; right:0; bottom:0; padding:26px 8px 4px; display:flex; align-items:center; gap:8px; background:linear-gradient(rgba(0,0,0,0),rgba(0,0,0,.65)); transition:opacity .35s; }
    .ctl.weg { opacity:0; pointer-events:none; }
    .pl { flex:none; width:32px; height:32px; border:0; padding:0; background:none; color:#fff; display:grid; place-items:center; cursor:pointer; }
    .pl ha-icon { --mdc-icon-size:22px; }
    .trk { position:relative; flex:1; height:32px; touch-action:none; cursor:pointer; }
    .rail, .fill { position:absolute; left:0; top:20px; height:4px; border-radius:2px; }
    .rail { right:0; background:rgba(255,255,255,.3); } .fill { background:#fff; }
    .knob { position:absolute; top:15px; width:14px; height:14px; margin-left:-7px; border-radius:50%; background:#fff; box-shadow:0 1px 3px rgba(0,0,0,.5); }
    .mk { position:absolute; top:3px; width:9px; height:9px; margin-left:-4.5px; border-radius:50%; border:0; padding:0; cursor:pointer; box-shadow:0 0 0 1.5px rgba(0,0,0,.35); }
    .tm { flex:none; min-width:36px; text-align:right; font-size:12px; color:#fff; font-variant-numeric:tabular-nums; }
    .tg { display:flex; align-items:center; gap:8px; margin-top:8px; font-size:12px; color:var(--secondary-text-color); cursor:pointer; user-select:none; -webkit-user-select:none; }
    .sw { width:34px; height:20px; border-radius:10px; background:rgba(118,118,128,.4); position:relative; transition:background .2s; flex:none; }
    .sw::after { content:""; position:absolute; left:2px; top:2px; width:16px; height:16px; border-radius:50%; background:#fff; transition:left .2s; }
    .tg.on .sw { background:#30d158; } .tg.on .sw::after { left:16px; }
    .ab { font-size:12px; color:var(--secondary-text-color); margin:14px 0 6px; }
    .rows { display:flex; flex-direction:column; gap:6px; }
    .row { display:flex; align-items:center; min-height:44px; border-radius:10px; background:rgba(118,118,128,.12); padding:4px 10px 4px 0; cursor:pointer; border:0; font:inherit; color:inherit; text-align:left; width:100%; }
    .row.still { cursor:default; }
    .row .ic { flex:none; width:40px; display:grid; place-items:center; } .row .ic ha-icon { --mdc-icon-size:20px; }
    .row .tx { flex:1; min-width:0; font-size:14px; line-height:18px; }
    .row .tx small { display:block; font-size:12px; line-height:15px; color:var(--secondary-text-color); }
    .row .zt { flex:none; font-size:12px; color:var(--secondary-text-color); margin-left:8px; font-variant-numeric:tabular-nums; }
    .kp { display:flex; flex-direction:column; gap:6px; }
    .kp .row { cursor:default; }
    .tag { display:inline-block; font-size:11px; line-height:1; padding:3px 6px; border-radius:7px; margin-left:6px; vertical-align:1px; }
    .row .wt { flex:none; font-size:14px; margin-left:8px; font-variant-numeric:tabular-nums; }
  `;

  class NachtberichtCard extends HTMLElement {
    setConfig(c) { this._c = Object.assign({}, D, c || {}); this._kam = this._c.kamera || 'garten'; this._langsam = this._c.langsam !== false; this._d = null; this._last = 0; }
    getCardSize() { return 8; }
    set hass(h) { this._hass = h; if (!this.shadowRoot) this._build(); if (Date.now() - this._last > 5 * 60e3) { this._last = Date.now(); this._laden(); } }
    connectedCallback() { if (this._hass && Date.now() - this._last > 5 * 60e3) { this._last = Date.now(); this._laden(); } }
    disconnectedCallback() { cancelAnimationFrame(this._raf); this._raf = 0; const v = this._v; if (v) v.pause(); }

    _build() {
      const r = this.attachShadow({ mode: 'open' });
      r.innerHTML = `<style>${CSS}</style><ha-card>
        <div class="hd"><span class="lbl">${esc(this._c.titel)}</span><span class="nt" id="nt"></span></div>
        <p class="sum" id="sum">Lade die Nacht …</p>
        <div class="seg" id="seg">${KAM.map(([k, n]) => `<button data-k="${k}">${n}</button>`).join('')}</div>
        <div class="vid"><video id="v" muted playsinline preload="auto"></video><div class="osd" id="osd"></div><div class="pop" id="pop"></div><div class="leer" id="leer" hidden></div>
          <div class="ctl" id="ctl"><button class="pl" id="pl" aria-label="Abspielen"><ha-icon icon="mdi:play"></ha-icon></button>
          <div class="trk" id="trk"><div class="rail"></div><div class="fill" id="fill"></div><div id="mks"></div><div class="knob" id="knob"></div></div><span class="tm" id="tm"></span></div></div>
        <div class="tg" id="tg"><span class="sw"></span>Bei Ereignissen langsamer</div>
        <div id="besW" hidden><div class="ab">Besonderes</div><div class="rows" id="bes"></div></div>
        <div class="ab">Zeitstrahl</div><div class="rows" id="ev"></div>
        <div class="ab">Die Nacht in Zahlen</div><div class="kp" id="kp"></div>
      </ha-card>`;
      const $ = (i) => r.getElementById(i); this.$ = $; this._v = $('v');
      $('seg').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) this._setKam(b.dataset.k); });
      $('pl').addEventListener('click', () => { const v = this._v; if (!v.src) return; if (v.paused) { if (v.ended) v.currentTime = 0; v.play().catch(() => {}); } else v.pause(); });
      $('tg').addEventListener('click', () => { this._langsam = !this._langsam; this._tg(); });
      this._v.addEventListener('play', () => { this._pl(); this._loop(); this._weg(); });
      this._v.addEventListener('pause', () => { this._pl(); this._zeig(); });
      $('v').addEventListener('click', () => { const c = $('ctl'); if (c.classList.contains('weg')) { this._zeig(); this._weg(); } else $('pl').click(); });
      $('ctl').addEventListener('pointerdown', () => { this._zeig(); this._weg(); });
      this._v.addEventListener('loadedmetadata', () => { if (this._seekNach != null) { this._v.currentTime = this._seekNach; this._seekNach = null; if (this._autoPlay) this._v.play().catch(() => {}); } this._zeichne(); });
      this._v.addEventListener('seeked', () => this._zeichne());
      const trk = $('trk'), seek = (e) => { const v = this._v; if (!v.duration) return; const b = trk.getBoundingClientRect(); v.currentTime = Math.max(0, Math.min(1, (e.clientX - b.left) / b.width)) * v.duration; this._zeichne(); };
      trk.addEventListener('pointerdown', (e) => { if (e.target.classList.contains('mk')) return; trk.setPointerCapture(e.pointerId); seek(e); trk.onpointermove = seek; });
      trk.addEventListener('pointerup', () => { trk.onpointermove = null; });
      r.addEventListener('click', (e) => { const b = e.target.closest('[data-i]'); if (!b || !this._d) return; this._spring(this._d.ev[+b.dataset.i]); });
      this._tg(); this._segOn();
    }

    _zeig() { clearTimeout(this._wt); this.$('ctl').classList.remove('weg'); }
    _weg() { clearTimeout(this._wt); this._wt = setTimeout(() => { if (this._v && !this._v.paused) this.$('ctl').classList.add('weg'); }, 3000); }
    _tg() { this.$('tg').classList.toggle('on', this._langsam); if (this._v && !this._langsam) this._v.playbackRate = 1; }
    _segOn() { this.shadowRoot.querySelectorAll('#seg button').forEach((b) => b.classList.toggle('on', b.dataset.k === this._kam)); }
    _pl() { const p = this._v.paused; this.$('pl').innerHTML = `<ha-icon icon="mdi:${p ? 'play' : 'pause'}"></ha-icon>`; this.$('pl').setAttribute('aria-label', p ? 'Abspielen' : 'Pause'); }

    async _ws(m) { try { return await this._hass.callWS(m); } catch (e) { return null; } }
    async _stat(ids, a, b, types) { return (await this._ws({ type: 'recorder/statistics_during_period', start_time: a.toISOString(), end_time: b.toISOString(), statistic_ids: ids, period: 'hour', types })) || {}; }

    async _laden() {
      const k = '__nachtbericht', c = window[k];
      if (!c || Date.now() - c.zeit > 4.5 * 60e3) window[k] = { zeit: Date.now(), p: this._ladeDaten().catch(() => null) };
      const d = await window[k].p; if (!d) return; this._d = d; this._render();
    }

    async _ladeDaten() {
      const H = this._hass; if (!H) return null;
      // 1. neueste Nacht mit Video
      const br = await this._ws({ type: 'media_source/browse_media', media_content_id: ORDNER });
      const namen = ((br && br.children) || []).map((c) => c.title || '').filter((n) => /^\d{8}_(garten|hof)\.(mp4|json)$/.test(n));
      const naechte = [...new Set(namen.map((n) => n.slice(0, 8)))].sort();
      const N = naechte[naechte.length - 1] || null;
      const jetzt = new Date();
      // ohne Video: letzte vollständige Nacht (vor 22 Uhr die von gestern auf heute)
      const ohne = new Date(jetzt.getTime() - 22 * 3600e3);
      const nacht = N ? tagVon(N) : new Date(ohne.getFullYear(), ohne.getMonth(), ohne.getDate());
      const a = new Date(nacht); a.setHours(22, 0, 0, 0); const b = new Date(nacht); b.setDate(b.getDate() + 1); b.setHours(8, 0, 0, 0); const bis = b < jetzt ? b : jetzt;
      // 2. Videos + Bildlisten je Kamera
      const vid = {};
      for (const [k] of KAM) {
        if (!N || !namen.includes(`${N}_${k}.mp4`)) continue;
        const u = await this._ws({ type: 'media_source/resolve_media', media_content_id: `${ORDNER}/${N}_${k}.mp4` });
        let bilder = [];
        if (namen.includes(`${N}_${k}.json`)) { const j = await this._ws({ type: 'media_source/resolve_media', media_content_id: `${ORDNER}/${N}_${k}.json` });
          if (j && j.url) try { bilder = (await (await fetch(this._hass.hassUrl ? this._hass.hassUrl(j.url) : j.url, { cache: 'no-store' })).json()).map(bildZeit); } catch (e) {} }
        if (u && u.url) vid[k] = { url: this._hass.hassUrl ? this._hass.hassUrl(u.url) : u.url, bilder };
      }
      // 3. Ereignisse: KI-Kamera + Wetter
      const ev = [];
      const li = await this._ws({ type: 'todo/item/list', entity_id: this._c.ki_todo });
      ((li && li.items) || []).forEach((i) => { const p = String(i.summary || '').split('|'), t = new Date((Number(p[1]) || 0) * 1000), text = String(i.description || '').replace(/^✓\s*/, '').trim();
        if (t >= a && t < bis && text && !/^fehlalarm|nichts eindeutiges/i.test(text)) ev.push({ t, kam: (p[0] || '').toLowerCase(), art: art(text), text, wo: p[0] }); });
      const sb = H.states[this._c.schnee_beginn], se = H.states[this._c.schnee_ende];
      const SB = sb ? new Date(String(sb.state).replace(' ', 'T')) : null, SE = se ? new Date(String(se.state).replace(' ', 'T')) : null;
      if (SB && !isNaN(SB) && SB >= a && SB < bis) ev.push({ t: SB, art: 'schnee', text: 'Schneefall beginnt' });
      if (SE && !isNaN(SE) && SE >= a && SE < bis && (!SB || SE > SB)) ev.push({ t: SE, art: 'schnee', text: 'Schneefall endet' });
      // 4. Kennzahlen
      const S = { ...(await this._stat([this._c.aussen, this._c.boe], a, bis, ['min', 'max'])), ...(await this._stat([this._c.regen, this._c.wasser], a, bis, ['change'])) };
      const T = (S[this._c.aussen] || []).filter((x) => x.min != null); let tief = null; T.forEach((x) => { if (!tief || x.min < tief.min) tief = x; });
      const B = (S[this._c.boe] || []).filter((x) => x.max != null); let boe = null; B.forEach((x) => { if (!boe || x.max > boe.max) boe = x; });
      const regen = (S[this._c.regen] || []).reduce((s, x) => s + Math.max(0, x.change || 0), 0);
      const wasser = (S[this._c.wasser] || []).reduce((s, x) => s + (x.change > 0 && x.change < 1000 ? x.change : 0), 0);
      if (boe && boe.max >= 50) ev.push({ t: new Date(boe.start), art: 'boe', text: `Stärkste Böe ${z(boe.max, 0)} km/h`, ca: true });
      if (tief && tief.min <= 0) ev.push({ t: new Date(tief.start), art: 'frost', text: `Tiefstwert ${z(tief.min)} °C`, ca: true });
      // 5. Besonderes: Verlauf der letzten 15 Nächte
      const bes = [], v0 = new Date(a.getTime() - 14 * 864e5);
      const hi = (await this._ws({ type: 'history/history_during_period', start_time: v0.toISOString(), end_time: bis.toISOString(), minimal_response: true, no_attributes: true, significant_changes_only: false,
        entity_ids: [...OEFFNUNG.map((o) => o[0]), this._c.einsatz, this._c.alarm, this._c.rauch, this._c.wasser_lauf, this._c.ups] })) || {};
      const an = (id, test) => (hi[id] || []).map((x) => ({ s: String(x.s), t: new Date(((x.lu || x.lc) || 0) * 1000) })).filter((x) => test(x.s));
      const inNacht = (t) => t >= a && t < bis;
      const uhr = (t) => t.getHours() * 60 + t.getMinutes();
      for (const [id, name, ic, immer] of OEFFNUNG) {
        const auf = an(id, (s) => s === 'on'); const heute = auf.filter((x) => inNacht(x.t)); if (!heute.length) continue;
        const frueher = auf.filter((x) => x.t < a && ((x.t.getHours() + 2) % 24) < 10);   // nur Nachtzeiten 22–8 Uhr
        const t = heute[0].t, n = new Set(frueher.filter((x) => Math.min(Math.abs(uhr(x.t) - uhr(t)), 1440 - Math.abs(uhr(x.t) - uhr(t))) <= 60).map((x) => x.t.toDateString())).size;
        const selten = n <= 1, spaet = t.getHours() >= 23 || t.getHours() < 5;
        if (!selten && !(immer && spaet)) continue;
        bes.push({ ic, f: selten ? '#ff453a' : 'var(--secondary-text-color)', text: `${name} geöffnet`, tag: selten ? 'ungewöhnlich' : '', sub: `${hm(t)} Uhr${heute.length > 1 ? ` · ${heute.length}× in der Nacht` : ''} · ${n ? `sonst ${n}× in 14 Nächten um diese Zeit` : 'sonst nachts nie um diese Zeit'}`, wt: hm(t), t });
        ev.push({ t, art: 'tuer', text: `${name} geöffnet`, ic });
      }
      const einmal = (id, test, ic, f, text) => { const x = an(id, test).find((y) => inNacht(y.t)); if (x) { bes.push({ ic, f, text, sub: `${hm(x.t)} Uhr`, wt: hm(x.t), t: x.t }); ev.push({ t: x.t, art: 'tuer', text, ic, f }); } };
      einmal(this._c.einsatz, (s) => s === 'on', 'mdi:fire-truck', '#ff453a', 'Feuerwehr-Einsatz');
      einmal(this._c.alarm, (s) => s === 'triggered', 'mdi:shield-alert', '#ff453a', 'Alarm ausgelöst');
      einmal(this._c.rauch, (s) => s === 'on', 'mdi:smoke-detector-alert', '#ff453a', 'Rauchmelder');
      einmal(this._c.wasser_lauf, (s) => s === 'on', 'mdi:water-alert', '#0a84ff', 'Wasser lief lange am Stück');
      einmal(this._c.ups, (s) => s && !/^(online|ol|unknown|unavailable)/i.test(s), 'mdi:power-plug-off', '#ff453a', 'Stromausfall (USV)');
      const zb = H.states[this._c.zigbee], zt = zb && zb.attributes.last_triggered ? new Date(zb.attributes.last_triggered) : null;
      if (zt && inNacht(zt)) bes.push({ ic: 'mdi:zigbee', f: '#ffd60a', text: 'Zigbee neu gestartet', sub: `Watchdog um ${hm(zt)} Uhr`, wt: hm(zt), t: zt });
      // Grundlast + Wasser gegen die 14 Nächte davor
      const S2 = await this._stat([this._c.strom, this._c.wasser], v0, bis, ['min', 'change']);
      const proNacht = (rows, f) => { const m = {}; (rows || []).forEach((x) => { const t = new Date(x.start); if (((t.getHours() + 2) % 24) >= 10) return; const k = new Date(t.getTime() - 12 * 3600e3).toDateString(); m[k] = f(m[k], x); }); return m; };
      const kHeute = new Date(a.getTime() + 3600e3 - 12 * 3600e3).toDateString();
      const gl = proNacht(S2[this._c.strom], (o, x) => x.min == null ? o : o == null ? x.min : Math.min(o, x.min));
      const wa = proNacht(S2[this._c.wasser], (o, x) => (o || 0) + (x.change > 0 && x.change < 1000 ? x.change : 0));
      const grund = gl[kHeute] != null ? gl[kHeute] : null, grundSonst = median(Object.keys(gl).filter((k) => k !== kHeute).map((k) => gl[k]));
      const wasSonst = median(Object.keys(wa).filter((k) => k !== kHeute).map((k) => wa[k]));
      if (grund != null && grundSonst != null && grund > grundSonst * 1.3 && grund - grundSonst > 40)
        bes.push({ ic: 'mdi:flash', f: '#ffd60a', text: 'Grundlast höher als sonst', kurz: 'Grundlast hoch', tag: 'ungewöhnlich', tagF: '#ffd60a', sub: `${z(grund, 0)} W statt sonst ~${z(grundSonst, 0)} W`, wt: `+${z((grund / grundSonst - 1) * 100, 0)} %` });
      if (wasSonst != null && wasser > Math.max(20, wasSonst * 3))
        bes.push({ ic: 'mdi:water', f: '#0a84ff', text: 'Mehr Wasser als sonst', kurz: 'Viel Wasser', sub: `${z(wasser, 0)} L statt sonst ~${z(wasSonst, 0)} L`, wt: `${z(wasser, 0)} L` });
      ev.sort((x, y) => x.t - y.t);
      return { bes, grund, grundSonst, wasSonst, N, nacht, a, bis, vid, ev, tief, boe, regen, wasser, schnee: ev.some((e) => e.art === 'schnee') || (SB && SE && SB < bis && SE > a) };
    }

    _render() {
      const d = this._d, $ = this.$; if (!d) return;
      const morgen = new Date(d.nacht); morgen.setDate(morgen.getDate() + 1);
      $('nt').textContent = 'Nacht auf ' + morgen.toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'numeric' });
      // Satz
      const p = d.ev.filter((e) => e.art === 'person').length, ti = d.ev.filter((e) => e.art === 'tier'), s = [];
      if (!p && !ti.length) s.push('Ruhige Nacht – die Kameras haben nichts gesehen.');
      else { const teile = []; if (ti.length) { const namen = [...new Set(ti.map((e) => (e.text.match(/katze|fuchs|hund|reh|igel|vogel|marder|hase|dachs|wildschwein|maus|eichhörnchen/i) || ['Tier'])[0]))].map((n) => n[0].toUpperCase() + n.slice(1).toLowerCase());
          teile.push(ti.length === 1 ? `ein${/^(Hund|Fuchs|Igel|Vogel|Marder|Hase|Dachs)$/.test(namen[0]) ? '' : 'e'} ${namen[0]}` : `${ti.length} Tiere (${namen.join(', ')})`); }
        if (p) teile.push(p === 1 ? 'eine Person' : `${p} Personen`); s.push(`Die Kameras haben ${teile.join(' und ')} gesehen.`); }
      if (d.tief) s.push(`Tiefstwert ${z(d.tief.min)} °C gegen ${new Date(d.tief.start).getHours()} Uhr${d.schnee ? ', dazu Schneefall' : d.regen >= 0.3 ? `, ${z(d.regen)} mm Regen` : ', trocken'}${d.boe && d.boe.max >= 50 ? `, Böen bis ${z(d.boe.max, 0)} km/h` : ''}.`);
      $('sum').textContent = s.join(' ');
      // Besonderes
      $('besW').hidden = !d.bes.length;
      $('bes').innerHTML = d.bes.map((x) => `<div class="row still"><span class="ic"><ha-icon icon="${x.ic}" style="color:${x.f}"></ha-icon></span><span class="tx">${esc(x.text)}${x.tag ? `<span class="tag" style="background:${x.tagF || '#ff453a'}33;color:${x.tagF || '#ff453a'}">${x.tag}</span>` : ''}<small>${esc(x.sub)}</small></span><span class="wt">${esc(x.wt)}</span></div>`).join('');
      // Zeitstrahl
      $('ev').innerHTML = d.ev.length ? d.ev.map((e, i) => { const ic = e.ic || ART[e.art][0], f = e.f || ART[e.art][1]; return `<button class="row" data-i="${i}"><span class="ic"><ha-icon icon="${ic}" style="color:${f}"></ha-icon></span><span class="tx">${esc(e.text)}${e.wo ? `<small>${esc(e.wo)}</small>` : ''}</span><span class="zt">${e.ca ? 'gegen ' + e.t.getHours() : hm(e.t)} Uhr</span></button>`; }).join('')
        : `<div class="row still"><span class="ic"><ha-icon icon="mdi:weather-night" style="color:var(--secondary-text-color)"></ha-icon></span><span class="tx">Keine Ereignisse</span></div>`;
      // Kennzahlen
      const K = [
        ['mdi:thermometer-low', d.tief && d.tief.min <= 0 ? '#0a84ff' : 'var(--secondary-text-color)', 'Tiefstwert', d.tief ? `${z(d.tief.min)} °C` : '–', d.tief ? `gegen ${new Date(d.tief.start).getHours()} Uhr` : ''],
        [d.schnee ? 'mdi:snowflake' : 'mdi:weather-rainy', d.schnee ? '#bf5af2' : d.regen >= 0.3 ? '#0a84ff' : 'var(--secondary-text-color)', 'Niederschlag', d.schnee ? 'Schnee' : d.regen >= 0.3 ? `${z(d.regen)} mm` : 'trocken', d.schnee && d.regen >= 0.3 ? `${z(d.regen)} mm` : ''],
        ['mdi:weather-windy', d.boe && d.boe.max >= 105 ? '#ff453a' : d.boe && d.boe.max >= 65 ? '#f56300' : 'var(--secondary-text-color)', 'Stärkste Böe', d.boe ? `${z(d.boe.max, 0)} km/h` : '–', d.boe ? `gegen ${new Date(d.boe.start).getHours()} Uhr` : ''],
        ['mdi:water', 'var(--secondary-text-color)', 'Wasser', `${z(d.wasser, 0)} L`, `22–8 Uhr${d.wasSonst != null ? ` · sonst ~${z(d.wasSonst, 0)} L` : ''}`],
        ['mdi:flash', 'var(--secondary-text-color)', 'Grundlast', d.grund != null ? `${z(d.grund, 0)} W` : '–', `niedrigster Verbrauch nachts${d.grundSonst != null ? ` · sonst ~${z(d.grundSonst, 0)} W` : ''}`]];
      $('kp').innerHTML = K.map(([ic, f, n, w, u]) => `<div class="row"><span class="ic"><ha-icon icon="${ic}" style="color:${f}"></ha-icon></span><span class="tx">${n}${u ? `<small>${u}</small>` : ''}</span><span class="wt">${w}</span></div>`).join('');
      this._ladeVideo(false);
    }

    _setKam(k) { if (k === this._kam) return; this._kam = k; this._segOn(); this._ladeVideo(!this._v.paused); }

    _ladeVideo(spielen, nach) {
      const d = this._d, v = this._v, x = d && d.vid[this._kam]; const $ = this.$;
      $('leer').hidden = !!x; $('leer').textContent = x ? '' : (d && d.N ? `Für ${this._kam === 'hof' ? 'den Hof' : 'den Garten'} gibt es diese Nacht keinen Zeitraffer.` : 'Noch kein Zeitraffer – der erste entsteht heute Nacht (Vorschau ab 5 Uhr).');
      if (!x) { v.removeAttribute('src'); v.load(); this._mk(); this._zeichne(); return; }
      this._seekNach = nach != null ? nach : null; this._autoPlay = spielen;
      if (v.dataset.u !== x.url) { v.dataset.u = x.url; v.src = x.url; v.load(); } else if (nach != null) { v.currentTime = nach; if (spielen) v.play().catch(() => {}); }
      this._mk(); this._zeichne();
    }

    // Bild-Index zu einer Uhrzeit (letztes Bild davor)
    _idx(t) { const L = (this._d.vid[this._kam] || {}).bilder || []; if (!L.length) return -1; let lo = 0, hi = L.length - 1; if (t < L[0]) return 0; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (L[m] <= t) lo = m; else hi = m - 1; } return lo; }
    _idxIn(L, t) { let lo = 0, hi = L.length - 1; if (t < L[0]) return 0; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (L[m] <= t) lo = m; else hi = m - 1; } return lo; }
    _evHier() { return this._d.ev.filter((e) => !e.kam || e.kam === this._kam); }

    _mk() {
      const d = this._d, x = d && d.vid[this._kam], L = (x && x.bilder) || [], $ = this.$;
      $('mks').innerHTML = L.length ? this._evHier().map((e) => { const i = this._idx(e.t); return `<button class="mk" data-i="${d.ev.indexOf(e)}" style="left:${(i + .5) / L.length * 100}%;background:${e.f || ART[e.art][1]}" aria-label="${esc(hm(e.t) + ' ' + e.text)}"></button>`; }).join('') : '';
    }

    _spring(e) {
      if (!e) return; const d = this._d;
      if (e.kam && e.kam !== this._kam && d.vid[e.kam]) { this._kam = e.kam; this._segOn(); }
      const i = this._idx(e.t); if (i < 0) return;
      this._ladeVideo(true, Math.max(0, i - 8) / FPS);
      this.$('v').scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    _loop() { cancelAnimationFrame(this._raf); const f = () => { this._zeichne(); if (!this._v.paused) this._raf = requestAnimationFrame(f); }; this._raf = requestAnimationFrame(f); }

    _zeichne() {
      const d = this._d, v = this._v, $ = this.$; if (!d) return;
      const x = d.vid[this._kam], L = (x && x.bilder) || [], dur = v.duration || 0, p = dur ? v.currentTime / dur : 0;
      $('fill').style.width = (p * 100) + '%'; $('knob').style.left = (p * 100) + '%';
      const i = Math.min(L.length - 1, Math.floor(v.currentTime * FPS)), t = L[i];
      $('tm').textContent = t ? hm(t) : '';
      $('osd').textContent = x ? `${this._kam === 'hof' ? 'HOF' : 'GARTEN'}${t ? ' · ' + hm(t) : ''}` : '';
      // Ereignis in der Nähe? -> Hinweis + langsamer
      let nah = null; if (t) for (const e of this._evHier()) { const j = this._idx(e.t); if (Math.abs(j - i) <= 6) { nah = e; break; } }
      const pop = $('pop'); if (nah) { pop.innerHTML = `<ha-icon icon="${nah.ic || ART[nah.art][0]}" style="color:${nah.f || ART[nah.art][1]}"></ha-icon>${esc((nah.ca ? 'gegen ' + nah.t.getHours() + ' Uhr' : hm(nah.t)) + ' · ' + nah.text)}`; pop.classList.add('on'); } else pop.classList.remove('on');
      const rate = nah && this._langsam ? 0.3 : 1; if (v.playbackRate !== rate) v.playbackRate = rate;
    }
  }

  customElements.define(TAG, NachtberichtCard);
  window.customCards = window.customCards || [];
  window.customCards.push({ type: TAG, name: 'Nachtbericht', description: 'Rückblick auf die letzte Nacht mit Zeitraffer der Kameras' });

  // ---------- Banner für „Aktuell“ (stil: a = Zeile wie Wetterstation, b = Mattglas wie Akuthinweis) ----------
  // Sichtbar 5–11 Uhr, sobald das Video der letzten Nacht da ist, bis es auf diesem Gerät angetippt wurde (immer: true = Test).
  const tiefSuche = (wurzel, tag) => { const st = [wurzel]; while (st.length) { const n = st.pop(); if (!n) continue; if (n.localName === tag) return n; if (n.shadowRoot) st.push(n.shadowRoot); for (const c of n.children || []) st.push(c); } return null; };
  const BCSS = `
    :host { display:block; } * { box-sizing:border-box; }
    :host([hidden]) { display:none; }
    .ban { position:relative; overflow:hidden; display:flex; align-items:center; width:100%; border:0; font:inherit; color:var(--primary-text-color); text-align:left; cursor:pointer; -webkit-tap-highlight-color:transparent; }
    .ban .ic { flex:none; width:40px; display:grid; place-items:center; } .ban .ic ha-icon { --mdc-icon-size:22px; }
    .ban .tx { flex:1; min-width:0; font-size:14px; line-height:18px; }
    .ban .tx small { display:block; font-size:12px; line-height:16px; color:var(--secondary-text-color); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
    .ban .ch { flex:none; color:var(--secondary-text-color); --mdc-icon-size:20px; }
    .a { min-height:52px; border-radius:10px; background:rgba(118,118,128,.12); padding:6px 8px 6px 0; }
    .b { min-height:60px; border-radius:16px; background:rgba(48,46,66,.58); -webkit-backdrop-filter:blur(18px) saturate(1.5); backdrop-filter:blur(18px) saturate(1.5); padding:8px 10px 8px 2px; box-shadow:0 6px 18px rgba(0,0,0,.25); }
    .b::before { content:""; position:absolute; inset:0; background:linear-gradient(90deg,rgba(94,92,230,.45),rgba(94,92,230,0) 55%); pointer-events:none; }
    .b > * { position:relative; }
    .ban::after { content:""; position:absolute; top:0; bottom:0; left:0; width:45%; pointer-events:none; transform:translateX(-120%) skewX(-18deg);
      background:linear-gradient(100deg,rgba(255,255,255,0) 20%,rgba(255,255,255,.26) 50%,rgba(255,255,255,0) 80%);
      animation:nbg1 2.4s .6s 2 both, nbg2 20s 6s infinite; }
    @keyframes nbg1 { 0% { transform:translateX(-120%) skewX(-18deg); } 60%, 100% { transform:translateX(330%) skewX(-18deg); } }
    @keyframes nbg2 { 0% { transform:translateX(-120%) skewX(-18deg); } 6%, 100% { transform:translateX(330%) skewX(-18deg); } }
    @media (prefers-reduced-motion:reduce) { .ban::after { animation:none; } }
  `;
  class NachtberichtBanner extends NachtberichtCard {
    setConfig(c) { super.setConfig(c); this._stil = (c && c.stil) === 'b' ? 'b' : 'a'; }
    getCardSize() { return 1; }
    _build() {
      const r = this.attachShadow({ mode: 'open' });
      r.innerHTML = `<style>${BCSS}</style><button class="ban ${this._stil}" id="b"><span class="ic"><ha-icon icon="mdi:weather-night" style="color:${this._stil === 'a' ? '#bf9bff' : '#fff'}"></ha-icon></span>
        <span class="tx"><span id="t"></span><small id="s"></small></span><ha-icon class="ch" icon="mdi:chevron-right"></ha-icon></button>`;
      this.$ = (i) => r.getElementById(i); this.hidden = true;
      this.$('b').addEventListener('click', () => this._tipp());
    }
    _sichtbar() {
      const d = this._d; if (!d) return false; if (this._c.immer) return true;
      const j = new Date(), gestern = new Date(j); gestern.setDate(j.getDate() - 1);
      let g = ''; try { g = localStorage.getItem('nb_gesehen') || ''; } catch (e) {}
      return !!d.N && tagVon(d.N).toDateString() === gestern.toDateString() && j.getHours() >= 5 && j.getHours() < 11 && g !== d.N;
    }
    _render() {
      const d = this._d; if (!d) return; this.hidden = !this._sichtbar(); if (this.hidden) return;
      const teile = [];
      d.bes.forEach((x) => teile.push(x.kurz ? x.kurz : x.t ? `${x.text.replace(/ geöffnet$/, '')} ${hm(x.t)}` : x.text));
      const tiere = [...new Set(d.ev.filter((e) => e.art === 'tier').map((e) => ((e.text.match(/katze|fuchs|hund|reh|igel|vogel|marder|hase|dachs|wildschwein|maus|eichhörnchen/i) || ['Tier'])[0])))];
      tiere.forEach((n) => teile.push(`${n[0].toUpperCase() + n.slice(1).toLowerCase()} im ${d.ev.find((e) => e.art === 'tier' && e.text.toLowerCase().includes(n.toLowerCase()))?.wo || 'Garten'}`));
      const p = d.ev.filter((e) => e.art === 'person').length; if (p) teile.push(p === 1 ? 'Person gesehen' : `${p} Personen gesehen`);
      if (d.schnee) teile.push('Schnee'); if (d.tief) teile.push(`${z(d.tief.min)} °C`);
      const kurz = teile.slice(0, 3).join(' · ') || 'Ruhige Nacht';
      this.$('t').textContent = this._stil === 'a' ? 'Wie war die Nacht?' : 'Nachtbericht ist da';
      this.$('s').textContent = this._stil === 'a' ? kurz : (d.bes.length || d.ev.some((e) => e.art === 'person' || e.art === 'tier') ? 'Unruhige Nacht – ' : 'Ruhige Nacht – ') + kurz;
    }
    _tipp() {
      if (this._d && !this._c.immer) { try { localStorage.setItem('nb_gesehen', this._d.N || ''); } catch (e) {} this.hidden = true; }
      const k = tiefSuche(document.body, 'nachtbericht-card');
      if (k) k.scrollIntoView({ behavior: 'smooth', block: 'start' });
      else if (this._c.ziel) { history.pushState(null, '', this._c.ziel); window.dispatchEvent(new CustomEvent('location-changed')); }
    }
  }
  customElements.define(TAG.replace('-card', '-banner-card'), NachtberichtBanner);
  window.customCards.push({ type: 'nachtbericht-banner-card', name: 'Nachtbericht-Banner', description: 'Glänzender Hinweis „Wie war die Nacht?“ – springt zur Nachtbericht-Karte' });
})();
