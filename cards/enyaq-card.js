// enyaq-card v1.3 (03.12.2026): neuer Bereich 'kosten' (Ladekosten: letzte Ladung, Monat, Jahr, Durchschnittspreis).
// enyaq-card v1.2 (03.12.2026): Ladestatus kompakt – kurzer Status ('Kein Kabel', 'Bereit', 'Lädt'), Zusatzzeile 'Wallbox · Leerlauf' mit Grossschreibung, Ladetyp nur beim Laden.
// enyaq-card v1.1 (03.12.2026): Schnellwahl Temperatur/Ladegrenze als eckige Segment-Leiste (wie Waschmaschine) statt Pillen; Ladestand-Icon weiss; Klima-starten-Icon rot.
// enyaq-card v1.0 (03.12.2026): Enyaq-Bereiche im Stil der Waschmaschinen-/Sauger-Karte (Titel, Aktionspillen oben rechts, graue Zeilen, Hinweise darunter).
// Option bereich: 'zustand' | 'klima' | 'laden'. Daten aus der offiziellen Skoda-Integration und der Wallbox (Modbus).
// Pillen nur fuer Aktionen: Klima starten/stoppen, Laden starten/stoppen (nur mit Kabel). Schnellwahl Temperatur und Ladegrenze als kleine Knoepfe.
(() => {
  const TAG = 'enyaq-card';
  if (customElements.get(TAG)) return;
  const C = { green: '#30d158', yellow: '#ffd60a', red: '#ff453a', blue: '#0a84ff', gray: '#8e8e93', cyan: 'rgb(64,200,224)' };
  const DEF = {
    schloss: 'binary_sensor.enyaq_schloss', tueren: 'binary_sensor.enyaq_turen_2', fenster: 'binary_sensor.enyaq_fenster', kofferraum: 'binary_sensor.enyaq_kofferraum',
    haube: 'binary_sensor.enyaq_haube', licht: 'binary_sensor.enyaq_leuchten', kabel: 'binary_sensor.enyaq_ladekabel',
    klima: 'climate.enyaq_klimatisierung', klima_ende: 'sensor.enyaq_restlaufzeit_der_klimaanlage', temps: [18, 20, 22, 24],
    ladezustand: 'sensor.enyaq_ladezustand', ladeleistung: 'sensor.enyaq_ladeleistung', ladetyp: 'sensor.enyaq_ladetyp', soc: 'sensor.enyaq_batterieladezustand',
    reichweite: 'sensor.enyaq_elektrische_reichweite', ladegrenze: 'number.enyaq_ladegrenze', voll: 'sensor.enyaq_zeit_bis_vollladung', laden: 'switch.enyaq_wird_geladen',
    prognose: 'sensor.enyaq_voraussichtliche_ladung', wb_status: 'sensor.wallbox_modbus_ladestatus', wb_dauer: 'sensor.wallbox_modbus_dauer_ladesitzung',
    wb_modus: 'select.wallbox_ladestation_modus', grenzen: [80, 90, 100],
    k_datum: 'sensor.enyaq_datum_letzte_ladung', k_dauer: 'sensor.enyaq_dauer_letzte_ladung', k_energie: 'input_number.enyaq_letzte_ladung_energie', k_kosten: 'sensor.enyaq_ladekosten_letzte_ladung',
    m_energie: 'sensor.wallbox_enyaq_ladeenergie_monat', m_kosten: 'sensor.enyaq_ladekosten_monat', m_anzahl: 'sensor.enyaq_ladevorgange_monat', m_schnitt: 'sensor.enyaq_ladekosten_monatsdurchschnitt',
    j_kosten: 'sensor.enyaq_netzladekosten_jahr', preis: 'sensor.enyaq_ladepreis_effektiv',
  };
  const TITEL = { zustand: 'Zustand', klima: 'Klima', laden: 'Laden', kosten: 'Ladekosten' };
  const LZ = { charging: 'Lädt', connect_cable: 'Kein Kabel', ready_for_charging: 'Bereit', conserving: 'Voll', discharging: 'Entlädt', charging_interrupted: 'Unterbrochen' };
  const LT = { ac: 'AC', dc: 'DC', off: 'Aus', not_charging: '' };
  const esc = (s) => String(s == null ? '' : s).replace(/[<>&"]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' }[c]));
  const p2 = (n) => String(n).padStart(2, '0');
  const hm = (d) => p2(d.getHours()) + ':' + p2(d.getMinutes());
  const dauer = (min) => min < 60 ? `${min} Min` : `${Math.floor(min / 60)} Std ${min % 60} Min`;
  const seit = (iso) => { const m = Math.max(0, Math.round((Date.now() - Date.parse(iso)) / 6e4)); return m < 1 ? 'gerade eben' : m < 60 ? `seit ${m} Min` : m < 1440 ? `seit ${dauer(m)}` : `seit ${Math.floor(m / 1440)} Tagen`; };
  const ok = (s) => s && !['unknown', 'unavailable', ''].includes(s.state);
  const num = (s) => (ok(s) ? parseFloat(s.state) : NaN);
  const de = (x, d = 0) => Number(x).toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d });

  const CSS = `
    :host { display:block; }
    ha-card { padding:4px 16px 12px; overflow:visible; }
    .hd { display:flex; align-items:center; gap:8px; padding:12px 0 4px; }
    .ttl { flex:1; min-width:0; font-size:var(--ha-card-header-font-size, 24px); font-weight:400; letter-spacing:-.012em; line-height:48px; color:var(--ha-card-header-color, var(--primary-text-color)); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
    .pls { display:flex; gap:8px; }
    .pl { flex:0 0 auto; display:inline-flex; align-items:center; gap:6px; height:30px; box-sizing:border-box; padding:0 12px 0 10px; border:0; border-radius:15px; background:rgba(118,118,128,.24);
      color:var(--primary-text-color); font:inherit; font-size:13px; line-height:1; cursor:pointer; -webkit-tap-highlight-color:transparent; white-space:nowrap; transition:opacity .2s, background .2s; }
    .pl ha-icon { --mdc-icon-size:16px; display:flex; }
    .pl:active { opacity:.6; } .pl.busy { opacity:.5; pointer-events:none; }
    .r { display:flex; align-items:center; gap:16px; min-height:40px; padding:2px 8px; margin:0 -8px 4px; border-radius:10px; background:rgba(118,118,128,.12); cursor:pointer; -webkit-tap-highlight-color:transparent; }
    .r .bd { flex:0 0 40px; height:40px; display:flex; align-items:center; justify-content:center; align-self:flex-start; }
    .r .bd ha-icon { --mdc-icon-size:24px; color:var(--state-icon-color, #44739e); display:flex; }
    .r .nm { flex:1; min-width:0; font-size:14px; line-height:1.3; padding:11px 0 5px; align-self:flex-start; }
    .r .nm small { display:block; font-size:12px; color:var(--secondary-text-color); }
    .r .st { font-size:14px; white-space:nowrap; text-align:right; align-self:flex-start; padding-top:11px; }
    .hw { display:flex; align-items:center; gap:8px; margin:-2px -8px 6px 40px; border-radius:10px; font-size:12px; font-weight:500; line-height:1.35; padding:6px 10px; }
    .hw ha-icon { --mdc-icon-size:16px; display:flex; flex:none; }
    .hw.rot { background:rgba(255,69,58,.14); color:${C.red}; } .hw.gelb { background:rgba(255,214,10,.14); color:${C.yellow}; } .hw.gruen { background:rgba(48,209,88,.14); color:${C.green}; }
    .sg { display:flex; padding:2px; border-radius:9px; background:rgba(118,118,128,.18); margin:0 -8px 8px; }
    .sg button { flex:1; border:0; background:none; color:var(--secondary-text-color); font:inherit; font-size:13px; padding:5px 8px; border-radius:7px; cursor:pointer; -webkit-tap-highlight-color:transparent; }
    .sg button.on { background:rgba(118,118,128,.36); color:var(--primary-text-color); font-weight:500; }
    .bar { height:6px; border-radius:3px; background:rgba(128,128,128,.3); overflow:hidden; margin:6px 0 2px; }
    .bar i { display:block; height:100%; border-radius:3px; background:linear-gradient(to right, ${C.red}, ${C.yellow}, ${C.green}); }
  `;

  class EnyaqCard extends HTMLElement {
    setConfig(c) { this._c = Object.assign({}, DEF, c || {}); this._b = TITEL[this._c.bereich] ? this._c.bereich : 'zustand'; }
    getCardSize() { return this._b === 'zustand' ? 5 : 4; }
    getGridOptions() { return { columns: 12, rows: 'auto' }; }
    set hass(h) { this._hass = h; this._render(); }
    connectedCallback() { this._t = setInterval(() => this._render(true), 30000); }
    disconnectedCallback() { clearInterval(this._t); clearInterval(this._tick); this._tick = null; }
    _s(k) { return this._hass.states[this._c[k]]; }
    _v(k) { const s = this._s(k); return s ? s.state : ''; }

    _row(o) {
      return `<div class="r" data-e="${esc(o.e || '')}"><div class="bd"><ha-icon icon="${o.i}" style="${o.c ? `color:${o.c}` : ''}"></ha-icon></div>`
        + `<div class="nm">${esc(o.n)}${o.sub ? `<small>${o.sub}</small>` : ''}</div><div class="st" style="${o.sc ? `color:${o.sc}` : ''}">${o.st || ''}</div></div>`
        + (o.hw ? `<div class="hw ${o.hw[0]}"><ha-icon icon="${o.hw[1]}"></ha-icon><span>${o.hw[2]}</span></div>` : '');
    }

    _zustand() {
      const R = [], offen = [];
      const auf = (k, n, iz, ia, tz, ta) => { const s = this._s(k); if (!s) return; const on = s.state === 'on', unb = !ok(s);
        if (on) offen.push(n);
        R.push(this._row({ e: this._c[k], n, i: on ? ia : iz, c: unb ? C.gray : on ? C.red : C.green, st: unb ? '–' : on ? ta : tz, sc: on ? C.red : '',
          hw: on ? ['rot', 'mdi:alert-circle-outline', `${n} ${ta.toLowerCase()} · ${seit(s.last_changed)}`] : null })); };
      auf('schloss', 'Schloss', 'mdi:lock', 'mdi:lock-open-variant', 'Abgeschlossen', 'Offen');
      auf('tueren', 'Türen', 'mdi:car-door-lock', 'mdi:car-door', 'Zu', 'Offen');
      auf('fenster', 'Fenster', 'mdi:window-closed-variant', 'mdi:window-open-variant', 'Zu', 'Offen');
      auf('kofferraum', 'Kofferraum', 'mdi:car-back', 'mdi:car-back', 'Zu', 'Offen');
      auf('haube', 'Haube', 'mdi:car-select', 'mdi:car-select', 'Zu', 'Offen');
      const l = this._s('licht'); if (l) { const on = l.state === 'on';
        R.push(this._row({ e: this._c.licht, n: 'Licht', i: on ? 'mdi:car-light-high' : 'mdi:car-light-dimmed', c: on ? C.yellow : '', st: on ? 'An' : 'Aus', sc: on ? C.yellow : '',
          hw: on ? ['gelb', 'mdi:car-light-high', `Licht an · ${seit(l.last_changed)}`] : null })); }
      const k = this._s('kabel'); if (k) { const on = k.state === 'on';
        R.push(this._row({ e: this._c.kabel, n: 'Ladekabel', i: 'mdi:ev-plug-type2', c: on ? C.green : '', st: on ? 'Eingesteckt' : 'Nicht eingesteckt', sc: on ? C.green : '' })); }
      return { pills: '', rows: R.join('') };
    }

    _klima() {
      const s = this._s('klima'); if (!s) return { pills: '', rows: this._row({ n: 'Klimatisierung', i: 'mdi:car-defrost-front', st: 'nicht gefunden' }) };
      const an = s.state !== 'off' && ok(s), a = s.attributes || {}, ziel = parseFloat(a.temperature), act = a.hvac_action;
      const farbe = act === 'heating' ? C.red : act === 'cooling' ? C.blue : an ? C.green : '';
      const zt = isNaN(ziel) ? '' : `${de(ziel, ziel % 1 ? 1 : 0)} °C`;
      const pills = an ? `<button class="pl" data-a="klima_aus"><ha-icon icon="mdi:fan-off" style="color:${C.red}"></ha-icon>Klima stoppen</button>`
        : `<button class="pl" data-a="klima_an"><ha-icon icon="mdi:fan" style="color:${C.red}"></ha-icon>Klima starten${zt ? ' · ' + zt : ''}</button>`;
      const st = !an ? 'Aus' : act === 'heating' ? 'Heizt' : act === 'cooling' ? 'Kühlt' : 'Läuft';
      let rows = this._row({ e: this._c.klima, n: 'Klimatisierung', sub: zt ? `Ziel ${zt}` : '', i: 'mdi:car-defrost-front', c: farbe, st, sc: farbe });
      rows += `<div class="sg">${(this._c.temps || []).map((t) => `<button data-a="temp" data-t="${t}" class="${t === ziel ? 'on' : ''}">${t} °C</button>`).join('')}</div>`;
      const e = this._s('klima_ende'), ende = ok(e) ? new Date(e.state) : null;
      if (an && ende && ende > Date.now()) { const m = Math.round((ende - Date.now()) / 6e4);
        rows += this._row({ e: this._c.klima_ende, n: 'Restzeit', sub: `läuft bis ${hm(ende)} Uhr`, i: 'mdi:fan-clock', st: dauer(m) }); }
      return { pills, rows };
    }

    _laden() {
      const lz = this._v('ladezustand'), wb = this._v('wb_status'), laedt = wb === 'Laden' || lz === 'charging', kabel = this._v('kabel') === 'on' || (lz && !['connect_cable', 'unknown', 'unavailable'].includes(lz));
      const soc = num(this._s('soc')), gr = num(this._s('ladegrenze')), kw = num(this._s('ladeleistung')), rw = num(this._s('reichweite'));
      let pills = '';
      if (kabel && this._s('laden')) pills = laedt ? `<button class="pl" data-a="laden_aus"><ha-icon icon="mdi:stop-circle-outline" style="color:${C.red}"></ha-icon>Laden stoppen</button>`
        : `<button class="pl" data-a="laden_an"><ha-icon icon="mdi:ev-station" style="color:${C.green}"></ha-icon>Laden starten</button>`;
      const typ = LT[this._v('ladetyp')] || '';
      let rows = this._row({ e: this._c.ladezustand, n: 'Ladestatus', sub: [laedt && typ ? `${typ}-Laden` : '', wb && !['unknown', 'unavailable'].includes(wb) ? `Wallbox · ${esc(wb)}` : ''].filter(Boolean).join(' · '),
        i: laedt ? 'mdi:flash' : 'mdi:ev-plug-type2', c: laedt ? C.green : lz === 'charging_interrupted' ? C.red : '', st: laedt ? 'Lädt' : (LZ[lz] || '–'), sc: laedt ? C.green : lz === 'charging_interrupted' ? C.red : '' });
      if (laedt && kw > 0) rows += this._row({ e: this._c.ladeleistung, n: 'Ladeleistung', i: 'mdi:flash', c: C.green, st: `${de(kw, 1)} kW` });
      const pct = !isNaN(soc) && gr > 0 ? Math.max(0, Math.min(100, soc / gr * 100)) : 0;
      rows += `<div class="r" data-e="${esc(this._c.soc)}"><div class="bd"><ha-icon icon="mdi:battery-charging-medium" style="color:#fff"></ha-icon></div><div class="nm">Ladestand`
        + `<div class="bar"><i style="width:${pct}%;background-size:${pct > 0 ? 10000 / pct : 100}% 100%"></i></div><small>${isNaN(rw) ? '' : `${de(rw)} km Reichweite · `}Ladegrenze ${isNaN(gr) ? '–' : de(gr) + ' %'}</small></div>`
        + `<div class="st">${isNaN(soc) ? '–' : de(soc) + ' %'}</div></div>`;
      rows += `<div class="sg">${(this._c.grenzen || []).map((g) => `<button data-a="grenze" data-g="${g}" class="${g === gr ? 'on' : ''}">bis ${g} %</button>`).join('')}</div>`;
      const v = this._s('voll'), ende = ok(v) ? new Date(v.state) : null;
      if (laedt && ende && ende > Date.now()) rows += this._row({ e: this._c.voll, n: 'Restzeit', sub: `voll um ${hm(ende)} Uhr`, i: 'mdi:timer-outline', st: dauer(Math.round((ende - Date.now()) / 6e4)) });
      if (laedt) rows += this._row({ e: this._c.wb_dauer, n: 'Lädt seit', i: 'mdi:timer-play-outline', st: `<span id="el">${this._el()}</span>` });
      else { const p = this._v('prognose'); if (p && !['unknown', 'unavailable'].includes(p)) rows += this._row({ e: this._c.prognose, n: 'Nächste Ladung', i: 'mdi:calendar-clock',
        st: esc(p), sc: p === 'Jetzt laden' ? C.yellow : '', hw: p === 'Jetzt laden' && !kabel ? ['gelb', 'mdi:ev-station', 'Akku unter 20 % · Kabel einstecken'] : null }); }
      if (lz === 'charging_interrupted') rows += `<div class="hw rot"><ha-icon icon="mdi:alert-circle-outline"></ha-icon><span>Laden unterbrochen</span></div>`;
      return { pills, rows, laedt };
    }

    _kosten() {
      const n = (k) => num(this._s(k)), eur = (x) => isNaN(x) ? '–' : `${de(x, 2)} €`, kwh = (x) => isNaN(x) ? '–' : `${de(x, 1)} kWh`;
      const dt = this._v('k_datum'), du = this._v('k_dauer'), an = n('m_anzahl'), ms = n('m_schnitt'), pr = n('preis');
      let rows = this._row({ e: this._c.k_kosten, n: 'Letzte Ladung', sub: [ok(this._s('k_datum')) ? esc(dt) : '', ok(this._s('k_dauer')) ? esc(du) : '', kwh(n('k_energie'))].filter((x) => x && x !== '–').join(' · '),
        i: 'mdi:calendar-check', st: eur(n('k_kosten')) });
      rows += this._row({ e: this._c.m_kosten, n: 'Dieser Monat', sub: `${kwh(n('m_energie'))} · ${isNaN(an) ? '–' : de(an)} ${an === 1 ? 'Ladung' : 'Ladungen'}`, i: 'mdi:calendar-month', st: eur(n('m_kosten')) });
      rows += this._row({ e: this._c.j_kosten, n: 'Dieses Jahr', sub: isNaN(ms) ? '' : `Ø ${eur(ms)} pro Monat`, i: 'mdi:calendar-range', st: eur(n('j_kosten')) });
      rows += this._row({ e: this._c.preis, n: 'Ø Preis', sub: 'nur Arbeitspreis, zum Ladezeitpunkt', i: 'mdi:cash-check', st: isNaN(pr) ? '–' : `${de(pr, 1)} ct/kWh` });
      return { pills: '', rows };
    }

    _el() { const s = this._s('wb_dauer'); if (!ok(s)) return '–';
      const t = Math.max(0, Math.floor((Date.now() - (Date.parse(s.last_updated) - parseFloat(s.state) * 1000)) / 1000));
      return `${p2(Math.floor(t / 3600))}:${p2(Math.floor(t % 3600 / 60))}:${p2(t % 60)}`; }

    _render() {
      const H = this._hass; if (!H || !this._c) return;
      if (!this.shadowRoot) {
        const r = this.attachShadow({ mode: 'open' });
        r.innerHTML = `<style>${CSS}</style><ha-card><div class="hd"><div class="ttl"></div><span class="pls"></span></div><div class="rows"></div></ha-card>`;
        r.querySelector('ha-card').addEventListener('click', (e) => this._click(e));
      }
      const r = this.shadowRoot, set = (sel, html) => { const e = r.querySelector(sel); if (e && e.innerHTML !== html) e.innerHTML = html; };
      const d = this._b === 'klima' ? this._klima() : this._b === 'laden' ? this._laden() : this._b === 'kosten' ? this._kosten() : this._zustand();
      set('.ttl', esc(this._c.title || TITEL[this._b])); set('.pls', d.pills); set('.rows', d.rows);
      if (this._b === 'laden') {
        if (d.laedt && !this._tick) this._tick = setInterval(() => { const e = this.shadowRoot && this.shadowRoot.getElementById('el'); if (e) e.textContent = this._el(); }, 1000);
        if (!d.laedt && this._tick) { clearInterval(this._tick); this._tick = null; }
      }
    }

    _click(ev) {
      const H = this._hass, c = this._c, b = ev.target.closest('button'), row = ev.target.closest('.r');
      if (b) { const a = b.dataset.a; ev.stopPropagation(); b.classList.add('busy'); setTimeout(() => b.classList.remove('busy'), 4000);
        if (a === 'klima_an') H.callService('climate', 'turn_on', { entity_id: c.klima });
        else if (a === 'klima_aus') H.callService('climate', 'turn_off', { entity_id: c.klima });
        else if (a === 'temp') H.callService('climate', 'set_temperature', { entity_id: c.klima, temperature: parseFloat(b.dataset.t) });
        else if (a === 'laden_an') H.callService('switch', 'turn_on', { entity_id: c.laden });
        else if (a === 'laden_aus') H.callService('switch', 'turn_off', { entity_id: c.laden });
        else if (a === 'grenze') H.callService('number', 'set_value', { entity_id: c.ladegrenze, value: parseFloat(b.dataset.g) });
        return; }
      if (row && row.dataset.e) this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: row.dataset.e }, bubbles: true, composed: true }));
    }
  }
  customElements.define(TAG, EnyaqCard);
  window.customCards = window.customCards || [];
  window.customCards.push({ type: TAG, name: 'Enyaq', description: 'Enyaq Zustand, Klima und Laden im Stil der Waschmaschinen-Karte' });
})();
