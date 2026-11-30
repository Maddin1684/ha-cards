// alarm-kompakt-card (30.11.2026): Groessen/Rundungen vereinheitlicht – Umschalter 9/7, Bestaetigungs-Knoepfe wie Pillen (30 px, 13 px, Rundung 15).
// alarm-kompakt-card v1.5 (29.11.2026): visueller Editor (wichtigste Felder + Weitere Optionen).
// alarm-kompakt-card v1.4 (28.11.2026): Symbol Abwesend: Haus verlassen (mdi:home-export-outline) statt Schloss.
// v1.3 (28.11.2026): Schrift auf farbigen Buttons wieder weiss (Apple-Gruen #30d158 / Apple-Rot #ff453a).
// v1.2 (28.11.2026): Schrift auf farbigen Buttons schwarz.
// v1.1 (28.11.2026): aktiver Modus im Schalter vollfarbig (weisse Schrift) statt transparent.
// v1.0 (28.11.2026): kompakte Alarmsystem-Karte statt alarmo-card.
// Kopf wie Kategorie-Ueberschriften (Symbolkaestchen, Titel in Grossbuchstaben 14px, Trennlinie), Status rechts
// (Deaktiviert gruen, Aktiviert · Abwesend/Nacht rot, Ausgeloest rot blinkend), darunter Schalter Aus/Abwesend/Nacht.
// Jede Aenderung muss bestaetigt werden (Frage unter dem Schalter, verschwindet nach 6 s ohne Aktion).
// Optionen: entity (Standard alarm_control_panel.alarmo), name (Standard Alarmsystem), farbe_aus, farbe_an.
(() => {
  const TAG = 'alarm-kompakt-card';
  if (customElements.get(TAG)) return;
  const CSS = `
    :host { display:block; }
    ha-card { padding:4px 16px 14px; overflow:hidden; -webkit-tap-highlight-color:transparent; transition:background .3s, box-shadow .3s; }
    ha-card.alarm { background:rgba(255,69,58,.14); box-shadow:inset 0 0 0 1px #ff453a; }
    .hd { display:flex; align-items:center; gap:16px; height:44px; border-bottom:0.5px solid var(--divider-color, rgba(128,128,128,.3)); margin-bottom:10px; cursor:pointer; }
    .ft { flex:0 0 28px; width:28px; height:28px; border-radius:7px; background:rgba(118,118,128,.28); display:flex; align-items:center; justify-content:center; transition:background .3s; }
    .ft ha-icon { --mdc-icon-size:20px; display:flex; }
    .alarm .ft { background:#ff453a; animation:bl 1s infinite; } .alarm .ft ha-icon { color:#fff !important; }
    .lbl { flex:1; min-width:0; font-weight:500; font-size:14px; text-transform:uppercase; letter-spacing:.04em; color:var(--primary-text-color); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
    .st { flex:none; font-size:14px; white-space:nowrap; }
    .seg { display:grid; grid-template-columns:repeat(3, minmax(0,1fr)); gap:2px; background:rgba(118,118,128,.2); border-radius:9px; padding:2px; }
    .sg { display:flex; align-items:center; justify-content:center; gap:5px; font:inherit; font-size:14px; line-height:18px; padding:7px 0; border:0; border-radius:7px; background:transparent; color:var(--secondary-text-color); white-space:nowrap; cursor:pointer; transition:background .25s, color .25s; }
    .sg ha-icon { --mdc-icon-size:16px; display:flex; }
    .sg.pend { box-shadow:inset 0 0 0 1px rgba(255,255,255,.35); color:var(--primary-text-color); }
    .cf { display:grid; grid-template-rows:0fr; transition:grid-template-rows .25s; }
    .cf.on { grid-template-rows:1fr; }
    .cf > div { overflow:hidden; }
    .cfi { display:flex; align-items:center; gap:8px; padding-top:8px; font-size:14px; color:var(--primary-text-color); }
    .cfi span { flex:1; min-width:0; }
    .cb { font:inherit; font-size:13px; line-height:1; height:30px; padding:0 12px; border-radius:15px; border:0; cursor:pointer; color:var(--primary-text-color); background:rgba(118,118,128,.32); }
    @keyframes bl { 50% { opacity:.35; } }
  `;
  const MODES = [
    { k: 'aus', n: 'Aus', icon: 'mdi:lock-open-variant', svc: 'alarm_disarm' },
    { k: 'armed_away', n: 'Abwesend', icon: 'mdi:home-export-outline', svc: 'alarm_arm_away' },
    { k: 'armed_night', n: 'Nacht', icon: 'mdi:weather-night', svc: 'alarm_arm_night' },
  ];
  const ICON = { disarmed: 'mdi:shield-check', armed_away: 'mdi:shield-lock', armed_night: 'mdi:shield-moon', triggered: 'mdi:alarm-light', arming: 'mdi:shield-sync', pending: 'mdi:shield-alert' };

  class AlarmKompaktCard extends HTMLElement {
    setConfig(c) { this._c = Object.assign({ entity: 'alarm_control_panel.alarmo', name: 'Alarmsystem', farbe_aus: '#30d158', farbe_an: '#ff453a' }, c || {}); if (this._root) this._build(); }
    getCardSize() { return 2; }
    getGridOptions() { return { columns: 12, rows: 'auto' }; }
    static getStubConfig() { return { entity: 'alarm_control_panel.alarmo' }; }
    set hass(h) { this._hass = h; if (!this._root) this._build(); this._render(); }
    disconnectedCallback() { clearTimeout(this._tm); }

    _build() {
      const r = this.shadowRoot || this.attachShadow({ mode: 'open' }); this._root = r; this._sig = '';
      r.innerHTML = `<style>${CSS}</style><ha-card id="card"><div class="hd" id="hd"><span class="ft"><ha-icon id="ic"></ha-icon></span><span class="lbl">${this._c.name}</span><span class="st" id="st"></span></div>
        <div class="seg" id="seg">${MODES.map((m) => `<button class="sg" data-k="${m.k}"><ha-icon icon="${m.icon}"></ha-icon>${m.n}</button>`).join('')}</div>
        <div class="cf" id="cf"><div><div class="cfi"><span id="cft"></span><button class="cb" data-no="1">Abbrechen</button><button class="cb" id="yes" data-yes="1"></button></div></div></div></ha-card>`;
      r.getElementById('card').addEventListener('click', (ev) => {
        if (ev.target.closest('#hd')) { this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: this._c.entity }, bubbles: true, composed: true })); return; }
        if (ev.target.closest('[data-no]')) { this._ask(null); return; }
        if (ev.target.closest('[data-yes]')) { const m = this._pend; this._ask(null); if (m) this._hass.callService('alarm_control_panel', m.svc, { entity_id: this._c.entity }); return; }
        const b = ev.target.closest('[data-k]'); if (!b) return;
        const m = MODES.find((x) => x.k === b.dataset.k), cur = this._mode();
        if (m.k === cur && this._state() !== 'triggered') { this._ask(null); return; }
        this._ask(this._pend && this._pend.k === m.k ? null : m);
      });
    }
    _state() { const s = this._hass && this._hass.states[this._c.entity]; return s ? s.state : 'unavailable'; }
    // aktiver Schalter: Aus bei deaktiviert, sonst der (kommende) Modus
    _mode() { const s = this._hass.states[this._c.entity], st = s ? s.state : ''; if (st === 'armed_away' || st === 'armed_night') return st;
      if (st === 'arming' || st === 'pending' || st === 'triggered') { const a = s.attributes.arm_mode; return a === 'armed_away' || a === 'armed_night' ? a : ''; } return st === 'disarmed' ? 'aus' : ''; }
    _ask(m) {
      this._pend = m; clearTimeout(this._tm); const r = this._root;
      r.getElementById('cf').classList.toggle('on', !!m);
      r.querySelectorAll('.sg').forEach((b) => b.classList.toggle('pend', !!m && b.dataset.k === m.k));
      if (!m) return;
      const aus = m.k === 'aus', col = aus ? this._c.farbe_aus : this._c.farbe_an;
      r.getElementById('cft').textContent = aus ? 'Deaktivieren?' : `Aktivieren · ${m.n}?`;
      const y = r.getElementById('yes'); y.textContent = aus ? 'Deaktivieren' : 'Aktivieren'; y.style.background = col; y.style.color = '#fff';
      this._tm = setTimeout(() => this._ask(null), 6000);
    }
    _render() {
      if (!this._root || !this._hass) return;
      const s = this._hass.states[this._c.entity], st = s ? s.state : 'unavailable', am = s && s.attributes.arm_mode;
      const sig = st + '|' + am; if (sig === this._sig) return; this._sig = sig;
      const AN = this._c.farbe_an, AUS = this._c.farbe_aus, OR = '#f56300';
      const nm = (k) => (k === 'armed_night' ? 'Nacht' : 'Abwesend');
      let txt, col;
      if (st === 'disarmed') { txt = 'Deaktiviert'; col = AUS; }
      else if (st === 'armed_away' || st === 'armed_night') { txt = `Aktiviert · ${nm(st)}`; col = AN; }
      else if (st === 'triggered') { txt = 'Ausgelöst'; col = AN; }
      else if (st === 'arming') { txt = `Aktivierung · ${nm(am)}`; col = OR; }
      else if (st === 'pending') { txt = 'Alarm gleich'; col = OR; }
      else { txt = st === 'unavailable' ? 'Nicht erreichbar' : st; col = 'var(--secondary-text-color)'; }
      const r = this._root, trig = st === 'triggered';
      r.getElementById('card').classList.toggle('alarm', trig);
      const st$ = r.getElementById('st'); st$.textContent = txt; st$.style.color = col;
      const ic = r.getElementById('ic'); ic.setAttribute('icon', ICON[st] || 'mdi:shield-off'); ic.style.color = col;
      const mode = this._mode();
      r.querySelectorAll('.sg').forEach((b) => { const k = b.dataset.k;
        if (trig && k === 'aus') { b.style.background = AN; b.style.color = '#fff'; }
        else if (k === mode) { const c = k === 'aus' ? AUS : (st === 'arming' ? OR : AN); b.style.background = c; b.style.color = '#fff'; }
        else { b.style.background = ''; b.style.color = ''; } });
      if (this._pend) this._ask(null);
    }
  }
  customElements.define(TAG, AlarmKompaktCard);
  window.customCards = window.customCards || [];
  window.customCards.push({ type: TAG, name: 'Alarmsystem kompakt', description: 'Kompakte Alarmo-Steuerung mit Bestätigung' });
})();

// ---------- visueller Editor (29.11.2026): Felder fuer die wichtigsten Optionen, alle uebrigen unter 'Weitere Optionen' ----------
(() => {
  const TAG = "alarm-kompakt-card", SCHEMA = [{"name": "entity", "selector": {"entity": {"domain": "alarm_control_panel"}}}, {"name": "name", "selector": {"text": {}}}, {"type": "grid", "name": "", "schema": [{"name": "farbe_aus", "selector": {"text": {}}}, {"name": "farbe_an", "selector": {"text": {}}}]}], LBL = {"entity": "Alarmanlage", "name": "Name", "farbe_aus": "Farbe unscharf", "farbe_an": "Farbe scharf", "title": "Titel"};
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
