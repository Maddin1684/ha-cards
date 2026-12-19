// nachtbericht-card v0.1 (19.12.2026): erster Test – Rückblick auf die letzte Nacht: Zeitraffer Garten/Hof (Videos aus /media/zeitraffer/videos, Paket nacht_zeitraffer), Ereignismarken aus den KI-Kamera-Beschreibungen (todo.kamera_ki), bei Ereignissen langsamer, Zeitstrahl zum Antippen, Kennzahlen (Tiefstwert, Niederschlag, Böe, Wasser) aus der Recorder-Statistik.
(() => {
  const TAG = 'nachtbericht-card';
  if (customElements.get(TAG)) return;

  const ORDNER = 'media-source://media_source/local/zeitraffer/videos';
  const FPS = 15;
  const D = { ki_todo: 'todo.kamera_ki', aussen: 'sensor.wohnen_wohnen_wohnen_aussen_temperature', regen: 'sensor.gw1100a_v2_2_5_daily_rain_rate',
    boe: 'sensor.gw1100a_v2_2_5_wind_gust', wasser: 'sensor.wasseruhr_liter', schnee_beginn: 'input_datetime.schneefall_beginn', schnee_ende: 'input_datetime.schneefall_ende', titel: 'Nachtbericht' };
  const KAM = [['garten', 'Garten'], ['hof', 'Hof']];

  const z = (v, d = 1) => Number(v).toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d }).replace('-', '−');
  const hm = (t) => `${t.getHours()}:${String(t.getMinutes()).padStart(2, '0')}`;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const tagVon = (s) => new Date(+s.slice(0, 4), +s.slice(4, 6) - 1, +s.slice(6, 8));
  const bildZeit = (s) => new Date(+s.slice(0, 4), +s.slice(4, 6) - 1, +s.slice(6, 8), +s.slice(9, 11), +s.slice(11, 13));
  const art = (t) => /person|mann|frau|kind|leute|jemand|mensch/i.test(t) ? 'person' : /katze|fuchs|hund|reh|igel|tier|vogel|marder|hase|dachs|wildschwein|maus|eichhörnchen/i.test(t) ? 'tier' : 'sonst';
  const ART = { person: ['mdi:walk', '#ff453a'], tier: ['mdi:paw', '#ffd60a'], sonst: ['mdi:cctv', 'var(--secondary-text-color)'], schnee: ['mdi:snowflake', '#bf5af2'], boe: ['mdi:weather-windy', '#f56300'], frost: ['mdi:thermometer-low', '#0a84ff'] };

  const CSS = `
    :host { display:block; } * { box-sizing:border-box; }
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
    .pop { position:absolute; left:50%; bottom:8px; transform:translateX(-50%); max-width:calc(100% - 16px); background:rgba(0,0,0,.55); -webkit-backdrop-filter:blur(10px); backdrop-filter:blur(10px);
      border-radius:14px; padding:5px 10px; font-size:12px; color:#fff; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; opacity:0; transition:opacity .25s; pointer-events:none; display:flex; align-items:center; gap:6px; }
    .pop.on { opacity:1; } .pop ha-icon { --mdc-icon-size:15px; flex:none; }
    .leer { position:absolute; inset:0; display:flex; align-items:center; justify-content:center; text-align:center; padding:16px; font-size:13px; color:rgba(255,255,255,.7); }
    .ctl { display:flex; align-items:center; gap:10px; margin-top:8px; }
    .pl { flex:none; width:36px; height:36px; border-radius:50%; border:0; background:rgba(118,118,128,.32); color:var(--primary-text-color); display:grid; place-items:center; cursor:pointer; }
    .pl ha-icon { --mdc-icon-size:20px; }
    .trk { position:relative; flex:1; height:40px; touch-action:none; cursor:pointer; }
    .rail, .fill { position:absolute; left:0; top:24px; height:4px; border-radius:2px; }
    .rail { right:0; background:rgba(118,118,128,.35); } .fill { background:var(--primary-text-color); opacity:.85; }
    .knob { position:absolute; top:19px; width:14px; height:14px; margin-left:-7px; border-radius:50%; background:#fff; box-shadow:0 1px 3px rgba(0,0,0,.5); }
    .mk { position:absolute; top:4px; width:10px; height:10px; margin-left:-5px; border-radius:50%; border:0; padding:0; cursor:pointer; }
    .std { position:relative; height:14px; font-size:11px; color:var(--secondary-text-color); margin:-4px 0 0 46px; }
    .std span { position:absolute; transform:translateX(-50%); }
    .tg { display:flex; align-items:center; gap:8px; margin-top:6px; font-size:12px; color:var(--secondary-text-color); cursor:pointer; user-select:none; -webkit-user-select:none; }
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
        <div class="vid"><video id="v" muted playsinline preload="auto"></video><div class="osd" id="osd"></div><div class="pop" id="pop"></div><div class="leer" id="leer" hidden></div></div>
        <div class="ctl"><button class="pl" id="pl" aria-label="Abspielen"><ha-icon icon="mdi:play"></ha-icon></button>
          <div class="trk" id="trk"><div class="rail"></div><div class="fill" id="fill"></div><div id="mks"></div><div class="knob" id="knob"></div></div></div>
        <div class="std" id="std"></div>
        <div class="tg" id="tg"><span class="sw"></span>Bei Ereignissen langsamer</div>
        <div class="ab">Zeitstrahl</div><div class="rows" id="ev"></div>
        <div class="ab">Die Nacht in Zahlen</div><div class="kp" id="kp"></div>
      </ha-card>`;
      const $ = (i) => r.getElementById(i); this.$ = $; this._v = $('v');
      $('seg').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) this._setKam(b.dataset.k); });
      $('pl').addEventListener('click', () => { const v = this._v; if (!v.src) return; if (v.paused) { if (v.ended) v.currentTime = 0; v.play().catch(() => {}); } else v.pause(); });
      $('tg').addEventListener('click', () => { this._langsam = !this._langsam; this._tg(); });
      this._v.addEventListener('play', () => { this._pl(); this._loop(); });
      this._v.addEventListener('pause', () => this._pl());
      this._v.addEventListener('loadedmetadata', () => { if (this._seekNach != null) { this._v.currentTime = this._seekNach; this._seekNach = null; if (this._autoPlay) this._v.play().catch(() => {}); } this._zeichne(); });
      this._v.addEventListener('seeked', () => this._zeichne());
      const trk = $('trk'), seek = (e) => { const v = this._v; if (!v.duration) return; const b = trk.getBoundingClientRect(); v.currentTime = Math.max(0, Math.min(1, (e.clientX - b.left) / b.width)) * v.duration; this._zeichne(); };
      trk.addEventListener('pointerdown', (e) => { if (e.target.classList.contains('mk')) return; trk.setPointerCapture(e.pointerId); seek(e); trk.onpointermove = seek; });
      trk.addEventListener('pointerup', () => { trk.onpointermove = null; });
      r.addEventListener('click', (e) => { const b = e.target.closest('[data-i]'); if (!b || !this._d) return; this._spring(this._d.ev[+b.dataset.i]); });
      this._tg(); this._segOn();
    }

    _tg() { this.$('tg').classList.toggle('on', this._langsam); if (this._v && !this._langsam) this._v.playbackRate = 1; }
    _segOn() { this.shadowRoot.querySelectorAll('#seg button').forEach((b) => b.classList.toggle('on', b.dataset.k === this._kam)); }
    _pl() { const p = this._v.paused; this.$('pl').innerHTML = `<ha-icon icon="mdi:${p ? 'play' : 'pause'}"></ha-icon>`; this.$('pl').setAttribute('aria-label', p ? 'Abspielen' : 'Pause'); }

    async _ws(m) { try { return await this._hass.callWS(m); } catch (e) { return null; } }
    async _stat(ids, a, b, types) { return (await this._ws({ type: 'recorder/statistics_during_period', start_time: a.toISOString(), end_time: b.toISOString(), statistic_ids: ids, period: 'hour', types })) || {}; }

    async _laden() {
      const H = this._hass; if (!H) return;
      // 1. neueste Nacht mit Video
      const br = await this._ws({ type: 'media_source/browse_media', media_content_id: ORDNER });
      const namen = ((br && br.children) || []).map((c) => c.title || '').filter((n) => /^\d{8}_(garten|hof)\.(mp4|json)$/.test(n));
      const naechte = [...new Set(namen.map((n) => n.slice(0, 8)))].sort();
      const N = naechte[naechte.length - 1] || null;
      const jetzt = new Date(), heuteN = new Date(jetzt.getTime() - 12 * 3600e3);
      const nacht = N ? tagVon(N) : new Date(heuteN.getFullYear(), heuteN.getMonth(), heuteN.getDate() - (jetzt.getHours() >= 12 ? 0 : 1));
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
      ev.sort((x, y) => x.t - y.t);
      this._d = { N, nacht, a, bis, vid, ev, tief, boe, regen, wasser, schnee: ev.some((e) => e.art === 'schnee') || (SB && SE && SB < bis && SE > a) };
      this._render();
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
      // Zeitstrahl
      $('ev').innerHTML = d.ev.length ? d.ev.map((e, i) => { const [ic, f] = ART[e.art]; return `<button class="row" data-i="${i}"><span class="ic"><ha-icon icon="${ic}" style="color:${f}"></ha-icon></span><span class="tx">${esc(e.text)}${e.wo ? `<small>${esc(e.wo)}</small>` : ''}</span><span class="zt">${e.ca ? 'gegen ' + e.t.getHours() : hm(e.t)} Uhr</span></button>`; }).join('')
        : `<div class="row still"><span class="ic"><ha-icon icon="mdi:weather-night" style="color:var(--secondary-text-color)"></ha-icon></span><span class="tx">Keine Ereignisse</span></div>`;
      // Kennzahlen
      const K = [
        ['mdi:thermometer-low', d.tief && d.tief.min <= 0 ? '#0a84ff' : 'var(--secondary-text-color)', 'Tiefstwert', d.tief ? `${z(d.tief.min)} °C` : '–', d.tief ? `gegen ${new Date(d.tief.start).getHours()} Uhr` : ''],
        [d.schnee ? 'mdi:snowflake' : 'mdi:weather-rainy', d.schnee ? '#bf5af2' : d.regen >= 0.3 ? '#0a84ff' : 'var(--secondary-text-color)', 'Niederschlag', d.schnee ? 'Schnee' : d.regen >= 0.3 ? `${z(d.regen)} mm` : 'trocken', d.schnee && d.regen >= 0.3 ? `${z(d.regen)} mm` : ''],
        ['mdi:weather-windy', d.boe && d.boe.max >= 105 ? '#ff453a' : d.boe && d.boe.max >= 65 ? '#f56300' : 'var(--secondary-text-color)', 'Stärkste Böe', d.boe ? `${z(d.boe.max, 0)} km/h` : '–', d.boe ? `gegen ${new Date(d.boe.start).getHours()} Uhr` : ''],
        ['mdi:water', 'var(--secondary-text-color)', 'Wasser', `${z(d.wasser, 0)} L`, '22–8 Uhr']];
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
      $('mks').innerHTML = L.length ? this._evHier().map((e) => { const i = this._idx(e.t); return `<button class="mk" data-i="${d.ev.indexOf(e)}" style="left:${(i + .5) / L.length * 100}%;background:${ART[e.art][1]}" aria-label="${esc(hm(e.t) + ' ' + e.text)}"></button>`; }).join('') : '';
      // Stunden-Skala aus der Bildliste
      if (L.length > 1) { const st = []; for (let h = 0; h < 11; h += 2) { const t = new Date(d.a.getTime() + h * 3600e3); if (t >= L[0] && t <= L[L.length - 1]) st.push(`<span style="left:${(this._idxIn(L, t) + .5) / L.length * 100}%">${t.getHours()}</span>`); } $('std').innerHTML = st.join(''); } else $('std').innerHTML = '';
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
      $('osd').textContent = x ? `${this._kam === 'hof' ? 'HOF' : 'GARTEN'}${t ? ' · ' + hm(t) : ''}` : '';
      // Ereignis in der Nähe? -> Hinweis + langsamer
      let nah = null; if (t) for (const e of this._evHier()) { const j = this._idx(e.t); if (Math.abs(j - i) <= 6) { nah = e; break; } }
      const pop = $('pop'); if (nah) { pop.innerHTML = `<ha-icon icon="${ART[nah.art][0]}" style="color:${ART[nah.art][1]}"></ha-icon>${esc((nah.ca ? 'gegen ' + nah.t.getHours() + ' Uhr' : hm(nah.t)) + ' · ' + nah.text)}`; pop.classList.add('on'); } else pop.classList.remove('on');
      const rate = nah && this._langsam ? 0.3 : 1; if (v.playbackRate !== rate) v.playbackRate = rate;
    }
  }

  customElements.define(TAG, NachtberichtCard);
  window.customCards = window.customCards || [];
  window.customCards.push({ type: TAG, name: 'Nachtbericht', description: 'Rückblick auf die letzte Nacht mit Zeitraffer der Kameras' });
})();
