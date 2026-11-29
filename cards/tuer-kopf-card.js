// tuer-kopf-card v1.9 (29.11.2026): Tueren-Karte laedt alle Symbole (auch offen/Warnung) vorab - erscheinen sofort.
// tuer-kopf-card v1.8 (29.11.2026): innere Karten ohne Theme-Glas/Lichtkante (::before/::after aus) - nur die aeussere Karte hat Glas und Lichtkante.
// tuer-kopf-card v1.7 (29.11.2026): Kombi-Karte mit fester Position (Personen) wird erst sichtbar, wenn sie oben sitzt.
// tuer-kopf-card v1.6 (29.11.2026): Kombi-Karte schneidet nichts mehr ab (kein overflow:hidden - Personen-Avatare oben).
// tuer-kopf-card v1.5 (29.11.2026): innere Karten auch in horizontal-stack/div gefunden (wie Stack-in-Card).
// tuer-kopf-card v1.4 (29.11.2026): innere Karten (Kopf, Zeilen, Kombi-Inhalt) ohne eigenen Hintergrund/Rahmen per Inline-Stil - Theme kann sie nicht mehr als eigene Karte zeichnen.
// tuer-kopf-card v1.3 (29.11.2026): zusaetzlich kombi-karte-card (ersetzt stack-in-card, mit HA-Stapel-Editor).
// tuer-kopf-card v1.2 (29.11.2026): zusaetzlich tueren-karte-card (Kopf + Zeilen in einer Karte, mit visuellem Editor) - ersetzt die Stack-in-Card.
// tuer-kopf-card v1.1 (26.11.2026, Wunsch Martin): 'Abbrechen' steht rechts an der Stelle der Pille, 'Wirklich öffnen?' links – ein versehentlicher Doppeltipp bricht ab statt zu oeffnen.
// v1.0 (26.11.2026, Wunsch Martin): Kopf der Karte 'Tueren und Fenster' wie Beleuchtung/Rollos/Sauger – Titel links,
// rechts Pille 'Haustür öffnen' mit gruenem Schluessel-Symbol. Schutz vor versehentlichem Druecken: erster Tipp zeigt
// 'Wirklich öffnen?' + 'Abbrechen' (geht nach 5 s von selbst zurueck), erst der zweite Tipp drueckt input_button.turoffner.
// Ein Dienstaufruf passiert nur beim Tippen, nie beim Anzeigen.
// Konfiguration: title, button (Standard input_button.turoffner), name, icon, color.
(() => {
  const TAG = 'tuer-kopf-card';
  if (customElements.get(TAG)) return;
  const CSS = `
    :host { display:block; }
    ha-card { background:none; box-shadow:none; border:none; }
    .hd { font-size:24px; font-weight:400; letter-spacing:-.012em; line-height:48px; padding:12px 16px 4px; color:var(--ha-card-header-color, var(--primary-text-color));
      display:flex; align-items:center; justify-content:space-between; gap:12px; min-height:48px; }
    .hd > span { min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
    .bt { display:flex; gap:8px; flex:0 0 auto; }
    .off { flex:0 0 auto; display:flex; align-items:center; gap:6px; height:30px; padding:0 12px 0 10px; border:0; border-radius:15px; background:rgba(118,118,128,.24);
      color:var(--primary-text-color); font:inherit; font-size:13px; line-height:1; cursor:pointer; -webkit-tap-highlight-color:transparent; transition:opacity .2s, background .2s; white-space:nowrap; }
    .off ha-icon { --mdc-icon-size:16px; display:flex; }
    .off:active { opacity:.6; }
    .off.ask { background:rgba(48,209,88,.28); }
  `;
  const esc = (s) => String(s == null ? '' : s).replace(/[<>&"]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' }[c]));
  class TuerKopfCard extends HTMLElement {
    setConfig(c) { this._c = Object.assign({ title: 'Türen und Fenster', button: 'input_button.turoffner', name: 'Haustür öffnen', icon: 'mdi:key-wireless', color: '#30d158' }, c || {}); this._mode = ''; this._last = ''; }
    getCardSize() { return 1; }
    getGridOptions() { return { columns: 12, rows: 'auto' }; }
    set hass(h) { this._hass = h; this._render(); }
    _render() {
      if (!this._c) return;
      const root = this.shadowRoot || this.attachShadow({ mode: 'open' });
      if (!root.querySelector('ha-card')) {
        root.innerHTML = `<style>${CSS}</style><ha-card></ha-card>`;
        root.querySelector('ha-card').addEventListener('click', (ev) => this._click(ev));
      }
      const C = this._c, ic = (i, col) => `<ha-icon icon="${i}" style="color:${col}"></ha-icon>`;
      let bt;
      if (this._mode === 'ask') bt = `<button class="off ask" data-a="yes" aria-label="Wirklich öffnen">${ic(C.icon, C.color)}Wirklich öffnen?</button><button class="off" data-a="no" aria-label="Abbrechen">${ic('mdi:close', '#ff453a')}Abbrechen</button>`; // Abbrechen rechts = wo die Pille war (Doppeltipp bricht ab)
      else if (this._mode === 'done') bt = `<button class="off" data-a="" aria-label="Geöffnet">${ic('mdi:check', C.color)}Geöffnet</button>`;
      else bt = `<button class="off" data-a="ask" aria-label="${esc(C.name)}">${ic(C.icon, C.color)}${esc(C.name)}</button>`;
      const html = `<div class="hd"><span>${esc(C.title)}</span><div class="bt">${bt}</div></div>`;
      if (html !== this._last) { root.querySelector('ha-card').innerHTML = html; this._last = html; }
    }
    _set(m, ms) { clearTimeout(this._t); this._mode = m; this._render(); if (ms) this._t = setTimeout(() => { this._mode = ''; this._render(); }, ms); }
    _click(ev) {
      const b = ev.target.closest('[data-a]'); if (!b || !this._hass) return;
      const a = b.dataset.a;
      if (a === 'ask') this._set('ask', 5000);
      else if (a === 'no') this._set('', 0);
      else if (a === 'yes') { const [d] = this._c.button.split('.'); this._hass.callService(d === 'lock' ? 'lock' : d, d === 'lock' ? 'open' : 'press', { entity_id: this._c.button }); this._set('done', 2500); }
    }
  }
  customElements.define(TAG, TuerKopfCard);
  window.customCards = window.customCards || [];
  window.customCards.push({ type: TAG, name: 'Tür-Kopf', description: 'Titel mit Pille Haustür öffnen (mit Bestätigung)' });
})();

// ===== tueren-karte-card v1.0 (29.11.2026): Türen und Fenster als EINE Karte (Kopf + Zeilen) statt Stack-in-Card, mit visuellem Editor.
// Optik unveraendert: innen dieselbe Kopf-Karte (tuer-kopf-card) und dieselbe Entitaeten-Liste (Zeilen-Kaestchen) wie bisher.
// Konfiguration: title, button (Haustür-Taste), button_name, entities: [Zeilen wie in der Entitaeten-Karte; eigene uix-Styles bleiben erhalten].
// Zeilen ohne eigenen Style bekommen automatisch den passenden Standard-Style (weiss zu / rot offen, zuletzt geaendert).
(() => {
  const TAG = 'tueren-karte-card';
  const FLAT = (el, d = 0) => { if (!el || d > 10) return false; const sr = el.shadowRoot; const hc = sr && sr.querySelector('ha-card'); if (hc) { [['background', 'transparent'], ['box-shadow', 'none'], ['border', 'none'], ['border-radius', '0'], ['backdrop-filter', 'none'], ['-webkit-backdrop-filter', 'none']].forEach(([p, v]) => hc.style.setProperty(p, v, 'important')); if (!sr.querySelector('style[data-flach]')) { const st = document.createElement('style'); st.dataset.flach = '1'; st.textContent = 'ha-card::before,ha-card::after{content:none!important}'; sr.appendChild(st); } return true; } let ok = false; [...(sr ? sr.children : []), ...el.children].forEach((x) => { if (x.nodeType === 1 && x.localName !== 'style') ok = FLAT(x, d + 1) || ok; }); return ok; };
  if (customElements.get(TAG)) return;
  const ZK = '\n#states { gap: 0 !important; row-gap: 0 !important; }\n#states > div { background: rgba(118,118,128,.12); border-radius: 10px; margin: 0 -8px !important; padding: 2px 8px; }\n#states > div + div { margin-top: 4px !important; }\n#states > div:has(> [hidden]) { display: none !important; }\n#states { padding-top: 0 !important; }\nha-card { background: none !important; border: none !important; box-shadow: none !important; -webkit-backdrop-filter: none !important; backdrop-filter: none !important; }\n';
  const STD = (o) => Object.assign({ color: 'none', secondary_info: 'last-changed' }, o, o.uix ? {} : { uix: { style: { 'hui-generic-entity-row': { $: ".text-content:not(.info) {\n  color: {% if is_state(config.entity, 'off') %} white {% else %} #FF453A {% endif %};\n}\n:host {\n  {% if is_state(config.entity, 'off') %} --state-icon-color: white; {% else %} --state-icon-color: #FF453A; {% endif %}\n}\n", '.': ".state.entity {\n  color: {% if is_state(config.entity, 'off') %} white {% else %} #FF453A {% endif %};\n}\n" } } } });
  const KOPF = (c) => (Object.assign({ title: c.title, button: c.button }, c.button_name ? { name: c.button_name } : {}));
  const DEF = { title: 'Türen und Fenster', button: 'input_button.turoffner' };
  class K extends HTMLElement {
    setConfig(c) { this._c = Object.assign({}, DEF, c || {}); if (!Array.isArray(this._c.entities)) this._c.entities = []; this._sig = null; if (this.isConnected || this._hass) this._build(); }
    static getConfigElement() { return document.createElement(TAG + '-editor'); }
    static getStubConfig() { return Object.assign({}, DEF, { entities: [] }); }
    getCardSize() { return 2 + (this._c ? this._c.entities.length : 0); }
    getGridOptions() { return { columns: 12, rows: 'auto' }; }
    connectedCallback() { if (this._c && !this._built) this._build(); }
    set hass(h) { this._hass = h; if (!this._built && this._c) this._build(); if (this._k) this._k.hass = h; if (this._e) this._e.hass = h; }
    async _build() {
      const c = this._c, sig = JSON.stringify(c); if (sig === this._sig) return; this._sig = sig; this._built = true;
      const r = this.shadowRoot || this.attachShadow({ mode: 'open' });
      if (!r.querySelector('ha-card')) r.innerHTML = '<style>:host{display:block} ha-card{padding:0;overflow:hidden} #e:empty{display:none}</style><ha-card><div id="k"></div><div id="e"></div></ha-card>';
      { const ic = [...new Set((JSON.stringify(c.entities).match(/\b(?:phu|mdi|hue|fapro):[a-z0-9-]+/g) || []))]; let hv = r.getElementById('icw'); if (!hv) { hv = document.createElement('div'); hv.id = 'icw'; hv.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden;opacity:0;pointer-events:none'; r.appendChild(hv); } hv.replaceChildren(...ic.map((n) => { const e = document.createElement('ha-icon'); e.setAttribute('icon', n); return e; })); } const k = document.createElement('tuer-kopf-card'); try { k.setConfig(KOPF(c)); } catch (er) {}
      const rows = c.entities.map((x) => (typeof x === 'string' ? { entity: x } : Object.assign({}, x))).filter((o) => o.entity).map(STD);
      let e = null;
      if (rows.length) { const H = await (window.loadCardHelpers ? window.loadCardHelpers() : null);
        const ec = { type: 'entities', state_color: false, entities: rows, uix: { style: ZK + (c.zeilen_style || '') } };
        e = H ? H.createCardElement(ec) : null; }
      if (sig !== this._sig) return;
      const kd = r.getElementById('k'), ed = r.getElementById('e'); kd.replaceChildren(k); ed.replaceChildren(...(e ? [e] : []));
      this._k = k; this._e = e; { let n = 0; clearTimeout(this._ft); const go = () => { FLAT(k); if (e) FLAT(e); if (++n < 12) this._ft = setTimeout(go, n < 4 ? 60 : 400); }; go(); } if (this._hass) { k.hass = this._hass; if (e) e.hass = this._hass; }
    }
  }
  customElements.define(TAG, K);

  // ---------- visueller Editor: Felder oben, Zeilen als Liste (hinzufuegen, entfernen, verschieben) ----------
  const TOP = [{ name: 'title', selector: { text: {} } }, { type: 'grid', name: '', schema: [{ name: 'button', selector: { entity: { domain: ['input_button', 'button', 'lock'] } } }, { name: 'button_name', selector: { text: {} } }] }];
  const LBL = {"title": "Titel", "button": "Taste „Haustür öffnen“", "button_name": "Beschriftung der Taste", "liste": "Türen und Fenster", "hint": "Reihenfolge mit ▲▼ ändern. Eigene Zeilen-Styles bleiben erhalten.", "neu": "Tür oder Fenster hinzufügen", "domain": "binary_sensor"};
  class E extends HTMLElement {
    setConfig(c) { this._c = JSON.parse(JSON.stringify(c || {})); if (!Array.isArray(this._c.entities)) this._c.entities = []; this._draw(); }
    set hass(h) { this._hass = h; if (!this._root) this._draw(); else this._root.querySelectorAll('ha-form').forEach((f) => { f.hass = h; }); }
    _fire() { this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: this._c }, bubbles: true, composed: true })); }
    _draw() {
      if (!this._hass || !this._c) return;
      if (!this._root) { this._root = this.attachShadow({ mode: 'open' }); }
      const R = this._root;
      R.innerHTML = `<style>.ro{display:flex;align-items:flex-start;gap:6px;margin:6px 0;padding:8px;border-radius:10px;background:var(--secondary-background-color)} .ro ha-form{flex:1} .bt{display:flex;flex-direction:column;gap:2px} .bt button,.add{border:0;border-radius:8px;background:var(--primary-color);color:var(--text-primary-color,#fff);cursor:pointer;font:inherit} .bt button{width:30px;height:28px;background:rgba(127,127,127,.25);color:var(--primary-text-color)} h4{margin:14px 0 4px;font-weight:500} .hint{font-size:12px;color:var(--secondary-text-color);margin:2px 0 6px} .add{padding:8px 14px;margin-top:6px}</style>
        <div id="top"></div><h4>${LBL.liste}</h4><div class="hint">${LBL.hint}</div><div id="rows"></div><button class="add" id="add">+ ${LBL.neu}</button>`;
      const top = document.createElement('ha-form'); top.hass = this._hass; top.schema = TOP; top.data = this._c; top.computeLabel = (s) => LBL[s.name] || s.name;
      top.addEventListener('value-changed', (ev) => { const v = ev.detail.value; Object.keys(v).forEach((k) => { if (k !== 'entities') this._c[k] = v[k]; }); this._fire(); });
      R.getElementById('top').appendChild(top);
      const rows = R.getElementById('rows');
      this._c.entities.forEach((x, i) => {
        const o = typeof x === 'string' ? { entity: x } : x, d = document.createElement('div'); d.className = 'ro';
        const f = document.createElement('ha-form'); f.hass = this._hass; f.schema = [{ name: 'entity', selector: { entity: { domain: LBL.domain } } }, { type: 'grid', name: '', schema: [{ name: 'name', selector: { text: {} } }, { name: 'icon', selector: { icon: {} } }] }];
        f.data = o; f.computeLabel = (s) => ({ entity: 'Entität', name: 'Name (optional)', icon: 'Symbol (optional)' }[s.name] || s.name);
        f.addEventListener('value-changed', (ev) => { const v = Object.assign({}, typeof this._c.entities[i] === 'string' ? {} : this._c.entities[i], ev.detail.value);
          Object.keys(v).forEach((k) => { if (v[k] === '' || v[k] == null) delete v[k]; }); this._c.entities[i] = v; this._fire(); });
        const b = document.createElement('div'); b.className = 'bt';
        b.innerHTML = `<button title="nach oben" data-a="up">▲</button><button title="nach unten" data-a="dn">▼</button><button title="entfernen" data-a="rm">✕</button>`;
        b.addEventListener('click', (ev) => { const a = ev.target.closest('[data-a]'); if (!a) return; const L = this._c.entities;
          if (a.dataset.a === 'rm') L.splice(i, 1); else if (a.dataset.a === 'up' && i > 0) [L[i - 1], L[i]] = [L[i], L[i - 1]]; else if (a.dataset.a === 'dn' && i < L.length - 1) [L[i + 1], L[i]] = [L[i], L[i + 1]]; else return;
          this._fire(); this._draw(); });
        d.append(f, b); rows.appendChild(d);
      });
      R.getElementById('add').addEventListener('click', () => { this._c.entities.push({ entity: '' }); this._fire(); this._draw(); });
    }
  }
  customElements.define(TAG + '-editor', E);
  window.customCards = window.customCards || [];
  window.customCards.push({ type: TAG, name: 'Türen und Fenster', description: 'Kopf mit Haustür-Taste und die Tür-/Fenster-Zeilen in einer Karte', preview: false });
})();

// ---------- kombi-karte-card v1.0 (29.11.2026): ersetzt stack-in-card / vertical-stack-in-card ----------
// Mehrere Karten untereinander in EINER Karte (eigener Rahmen, innere Karten ohne Rahmen). Visueller Editor = HA-Stapel-Editor.
// Konfiguration: cards: [...]   (uix, visibility, grid_options wie bei jeder Karte)
(() => {
  const TAG = 'kombi-karte-card';
  if (customElements.get(TAG)) return;
  const OHNE = 'ha-card{background:transparent!important;box-shadow:none!important;border:none!important;border-radius:0!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}';
  // innere Karte(n) finden und Rahmen entfernen (auch in conditional / Stapeln verschachtelt)
  const strip = (el, d = 0) => {
    if (!el || d > 10) return false;
    const sr = el.shadowRoot;
    if (sr) {
      const hc = sr.querySelector(':scope > ha-card, ha-card');
      if (hc) { [['background', 'transparent'], ['box-shadow', 'none'], ['border', 'none'], ['border-radius', '0'], ['backdrop-filter', 'none'], ['-webkit-backdrop-filter', 'none']].forEach(([p, v]) => hc.style.setProperty(p, v, 'important')); if (!sr.querySelector('style[data-flach]')) { const st = document.createElement('style'); st.dataset.flach = '1'; st.textContent = 'ha-card::before,ha-card::after{content:none!important}'; sr.appendChild(st); } return true; }
    }
    let ok = false;
    const kids = [...(sr ? sr.children : []), ...el.children];
    for (const k of kids) if (k.nodeType === 1 && k.localName !== 'style') ok = strip(k, d + 1) || ok;
    return ok;
  };
  class K extends HTMLElement {
    setConfig(c) {
      if (!c || !Array.isArray(c.cards)) throw new Error('cards: [...] fehlt');
      this._c = c; this._sig = null; if (this.isConnected || this._hass) this._build();
    }
    static getStubConfig() { return { cards: [] }; }
    static getConfigElement() { return document.createElement(TAG + '-editor'); }
    getCardSize() { return (this._els || []).reduce((s, e) => s + (e.getCardSize ? (Number(e.getCardSize()) || 1) : 1), 0) || 1; }
    getGridOptions() { return { columns: 12, rows: 'auto' }; }
    connectedCallback() { if (this._c && !this._built) this._build(); this._polish(); }
    set hass(h) { this._hass = h; if (!this._built && this._c) this._build(); (this._els || []).forEach((e) => { e.hass = h; }); }
    _polish() { // innere Rahmen entfernen, sobald die Karten gerendert sind
      clearTimeout(this._pt); let n = 0;
      const go = () => { (this._els || []).forEach((e) => strip(e)); if (++n < 12) this._pt = setTimeout(go, n < 4 ? 60 : 400); };
      go();
    }
    async _build() {
      const c = this._c, sig = JSON.stringify(c.cards); if (sig === this._sig) return; this._sig = sig; this._built = true;
      const r = this.shadowRoot || this.attachShadow({ mode: 'open' });
      if (!r.querySelector('ha-card')) r.innerHTML = '<style>:host{display:block} ha-card{display:flex;flex-direction:column} #w{display:flex;flex-direction:column}</style><ha-card><div id="w"></div></ha-card>';
      const H = window.loadCardHelpers ? await window.loadCardHelpers() : null;
      if (!H || sig !== this._sig) return;
      const els = c.cards.map((cc, i) => {
        const e = H.createCardElement(cc);
        e.addEventListener('ll-rebuild', (ev) => { ev.stopPropagation(); const n = H.createCardElement(cc); if (this._hass) n.hass = this._hass; e.replaceWith(n); this._els[i] = n; this._polish(); }, { once: true });
        if (this._hass) e.hass = this._hass;
        return e;
      });
      this._els = els; r.getElementById('w').replaceChildren(...els); this._polish();
      // fest positionierte Kombi (z. B. Personen oben im Kopf): erst zeigen, wenn der uix-Stil greift - kein Aufblitzen links im Abschnitt
      const hc = r.querySelector('ha-card');
      if (/position:\s*fixed/.test(JSON.stringify(c.uix || ''))) {
        if (!this._shown) { hc.style.opacity = '0'; const t0 = Date.now();
          const chk = () => { if (getComputedStyle(hc).position === 'fixed' || Date.now() - t0 > 3000) { hc.style.transition = 'opacity .2s'; hc.style.opacity = ''; this._shown = true; } else requestAnimationFrame(chk); };
          requestAnimationFrame(chk); }
      }
    }
  }
  customElements.define(TAG, K);

  // Editor: HA-eigener Stapel-Editor (Karten hinzufuegen, verschieben, bearbeiten); Zusatz-Schluessel (uix, visibility ...) bleiben erhalten
  class E extends HTMLElement {
    setConfig(c) { this._c = c; this._go(); }
    set hass(h) { this._h = h; if (this._ed) this._ed.hass = h; }
    set lovelace(l) { this._l = l; if (this._ed) this._ed.lovelace = l; }
    async _go() {
      if (!this._ed) {
        if (!this._p) this._p = (async () => {
          let C = customElements.get('hui-vertical-stack-card');
          if (!C) { const H = await window.loadCardHelpers(); H.createCardElement({ type: 'vertical-stack', cards: [] }); await customElements.whenDefined('hui-vertical-stack-card'); C = customElements.get('hui-vertical-stack-card'); }
          const ed = await C.getConfigElement();
          ed.addEventListener('config-changed', (ev) => {
            ev.stopPropagation();
            const n = Object.assign({}, this._c, { cards: (ev.detail.config || {}).cards || [] });
            this._c = n; this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: n }, bubbles: true, composed: true }));
          });
          this._ed = ed; this.replaceChildren(ed);
        })();
        await this._p;
      }
      if (this._h) this._ed.hass = this._h; if (this._l) this._ed.lovelace = this._l;
      this._ed.setConfig({ type: 'vertical-stack', cards: this._c.cards || [] });
    }
  }
  customElements.define(TAG + '-editor', E);
  window.customCards = window.customCards || [];
  window.customCards.push({ type: TAG, name: 'Kombi-Karte', description: 'Mehrere Karten untereinander in einer Karte (ersetzt Stack-in-Card)', preview: false });
})();
