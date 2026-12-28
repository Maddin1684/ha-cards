// rollo-kopf-card v2.14 (28.12.2026): Rundung der Kaesten 18 statt 10 (gemeinsame Variable --kasten-rundung aus bewegung.js)
// rollo-kopf-card v2.13 (04.12.2026): Pfeil waehrend der Fahrt gleitet weich in Fahrtrichtung (Variante B) statt sich aufzubauen.
// rollo-kopf-card v2.12 (04.12.2026): Pfeil-Animation laeuft wieder sauber – Zeilen werden waehrend der Fahrt nicht mehr jede Sekunde neu gezeichnet, sondern nur gezielt geaendert.
// rollo-kopf-card v2.11 (02.12.2026): Pfeil am Anschlag ausgegraut (25 %, nicht antippbar) statt ausgeblendet – beide Pfeile stehen immer an derselben Stelle.
// rollo-kopf-card v2.10 (02.12.2026): Stopp links neben den Pfeilen (nur waehrend der Fahrt, rot) – Pfeile bleiben eng zusammen am rechten Rand.
// rollo-kopf-card v2.9 (02.12.2026): Stopp-Knopf nur waehrend das Rollo faehrt (oeffnet/schliesst), sonst ausgeblendet – Platz bleibt, Pfeile springen nicht.
// rollo-kopf-card v2.8 (02.12.2026): Symbol und Text wieder mittig (Wunsch Martin).
// rollo-kopf-card v2.7 (02.12.2026): Symbol auf Hoehe der ersten Zeile, Text oben buendig (wie Wetterstation).
// rollo-kopf-card v2.6 (02.12.2026): an heissen Sonnentagen (ueber 25 °C, Strahlung ueber 400 W/m², alle Rollos offen) heisst die Pille 'Sonnenschutz · Alle schließen'
// rollo-kopf-card (30.11.2026): Kartentitel-Groesse aus dem Theme (--ha-card-header-font-size, wie native Karten z. B. Raumklima)
// rollo-kopf-card v2.4 (30.11.2026): Zeile als Raster (Symbol | Name | 3 Knoepfe) – Knoepfe bleiben sicher in der Karte.
// rollo-kopf-card v2.3 (30.11.2026): Knopfgruppe laeuft nicht mehr aus der Karte.
// rollo-kopf-card v2.2 (30.11.2026): Auf/Stopp/Ab enger zusammen (eigene Gruppe, 34 px je Knopf) – mehr Platz fuer den Namen.
// rollo-kopf-card v2.1 (30.11.2026): Kopf-Knoepfe nach Platz – 'Alle schliessen'/'Alle oeffnen' solange es passt, sonst 'Schliessen'/'Oeffnen', ganz eng nur Symbole (gemessen statt fester Breite).
// rollo-kopf-card v2.0 (30.11.2026): rollo-karte-card zeichnet die Rollo-Zeilen selbst (ohne multiple-entity-row und Jinja): Symbol nach Position (weiss offen, rot teils/zu), 'xx % offen', Auf/Stopp/Ab (Pfeil blendet am Anschlag aus, faehrt animiert).
// rollo-kopf-card v1.7 (29.11.2026): Rollo-Karte laedt alle Symbole vorab.
// rollo-kopf-card v1.6 (29.11.2026): innere Karten ohne Theme-Glas/Lichtkante.
// rollo-kopf-card v1.5 (29.11.2026): innere Karten auch verschachtelt gefunden.
// rollo-kopf-card v1.4 (29.11.2026): Kopf und Zeilen ohne eigenen Hintergrund/Rahmen per Inline-Stil - wirkt als eine Karte.
// rollo-kopf-card v1.3 (29.11.2026): zusaetzlich rollo-karte-card (Kopf + Zeilen in einer Karte, mit visuellem Editor) - ersetzt die Stack-in-Card.
// rollo-kopf-card v1.2 (27.11.2026: schmale Karte (iPad) – kurze Beschriftung 'Öffnen'/'Schließen', ganz schmal nur Symbole, Pillen laufen nicht mehr aus der Karte); v1.1 (26.11.2026: Icons wie in den Rollo-Zeilen - phu:blind-tilt-open / phu:blind-tilt-closed); v1.0 (26.11.2026, Wunsch Martin: Kopf der Rollo-Karte wie die Beleuchtung-Karte – Titel links, rechts Knoepfe
// 'Alle oeffnen' (weisses offenes Rollo, sichtbar wenn mindestens ein Rollo nicht ganz offen ist) und 'Alle schliessen' (Apple-rotes
// geschlossenes Rollo, sichtbar wenn mindestens ein Rollo nicht ganz zu ist). Faehrt ein Rollo, heissen beide Knoepfe 'Anhalten'.
// Der Knopf ruft nur script.rollos_alle (richtung auf/zu) auf – das Skript haelt an, wenn etwas faehrt, sonst faehrt es alle Rollos.
// Konfiguration: title, covers: [cover.*], script (Standard script.rollos_alle).
(() => {
  const TAG = 'rollo-kopf-card';
  if (customElements.get(TAG)) return;
  const CSS = `
    :host { display:block; container-type:inline-size; }
    ha-card { background:none; box-shadow:none; border:none; }
    .hd { font-size:var(--ha-card-header-font-size, 24px); font-weight:400; letter-spacing:-.012em; line-height:48px; padding:12px 16px 4px; color:var(--ha-card-header-color, var(--primary-text-color));
      display:flex; align-items:center; justify-content:space-between; gap:12px; min-height:48px; }
    .bt { display:flex; gap:8px; flex:0 0 auto; }
    .off { flex:0 0 auto; display:flex; align-items:center; gap:6px; height:30px; padding:0 12px 0 10px; border:0; border-radius:15px; background:rgba(118,118,128,.24);
      color:var(--primary-text-color); font:inherit; font-size:13px; line-height:1; cursor:pointer; -webkit-tap-highlight-color:transparent; transition:opacity .2s; }
    .off ha-icon { --mdc-icon-size:16px; display:flex; }
    .off:active { opacity:.6; }
    .off .k { display:none; }
    /* schmale Karte (iPad): kurze Beschriftung, ganz schmal nur Symbole */
    .hd.kurz .off .l { display:none; } .hd.kurz .off .k { display:inline; } .hd.kurz { gap:8px; } .hd.kurz .bt { gap:6px; } .hd.kurz .off { padding:0 10px 0 8px; }
    .hd.mini .off .k { display:none; } .hd.mini .off { padding:0 8px; }
    .hd > span { min-width:0; white-space:nowrap; }
  `;
  const esc = (s) => String(s == null ? '' : s).replace(/[<>&"]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' }[c]));
  class RolloKopfCard extends HTMLElement {
    setConfig(c) { if (!c || !Array.isArray(c.covers) || !c.covers.length) throw new Error('covers fehlt'); this._c = c; this._last = ''; }
    getCardSize() { return 1; }
    getGridOptions() { return { columns: 12, rows: 'auto' }; }
    set hass(h) { this._hass = h; this._render(); }
    _render() {
      const H = this._hass; if (!H || !this._c) return;
      const root = this.shadowRoot || this.attachShadow({ mode: 'open' });
      if (!root.querySelector('ha-card')) {
        root.innerHTML = `<style>${CSS}</style><ha-card></ha-card>`;
        root.querySelector('ha-card').addEventListener('click', (ev) => this._click(ev));
      }
      const st = this._c.covers.map((id) => H.states[id]).filter(Boolean);
      const pos = (s) => { const p = s.attributes.current_position; return p == null ? (s.state === 'closed' ? 0 : 100) : Number(p); };
      const fahrt = st.some((s) => s.state === 'opening' || s.state === 'closing');
      const zeigAuf = fahrt || st.some((s) => pos(s) < 100);
      const zeigZu = fahrt || st.some((s) => pos(s) > 0);
      // v2.6: Sonnenschutz – heiss und kraeftige Sonne, alle Rollos noch ganz offen -> 'Alle schließen' bekommt den Zusatz 'Sonnenschutz'
      const C = this._c, nv = (e) => { const x = e && H.states[e]; return x ? parseFloat(x.state) : NaN; };
      const sonne = C.sonnenschutz !== false && !fahrt && st.length && st.every((s) => pos(s) >= 100) && (H.states['sun.sun'] || {}).state === 'above_horizon'
        && nv(C.sonne_temperatur || 'sensor.gw1100a_v2_2_5_outdoor_temperature') > +(C.sonne_ab_grad || 25) && nv(C.sonne_strahlung || 'sensor.gw1100a_solar_radiation_mittel_10min') > +(C.sonne_ab_wm2 || 400);
      const knopf = (r, txt, icon, col, kurz) => `<button class="off" data-r="${r}" aria-label="${txt}"><ha-icon icon="${icon}" style="color:${col}"></ha-icon><span class="l">${txt}</span><span class="k">${kurz || txt}</span></button>`;
      const html = `<div class="hd"><span>${esc(this._c.title || 'Rollos')}</span><div class="bt">`
        + (fahrt ? knopf('zu', 'Anhalten', 'mdi:stop', '#ff453a')
          : (zeigAuf ? knopf('auf', 'Alle öffnen', 'phu:blind-tilt-open', '#ffffff', 'Öffnen') : '') + (zeigZu ? (sonne ? knopf('zu', 'Sonnenschutz · Alle schließen', 'phu:blind-tilt-closed', '#ff453a', 'Sonnenschutz') : knopf('zu', 'Alle schließen', 'phu:blind-tilt-closed', '#ff453a', 'Schließen')) : ''))
        + '</div></div>';
      if (html !== this._last) { root.querySelector('ha-card').innerHTML = html; this._last = html; this._fit(); }
      if (!this._ro && window.ResizeObserver) { this._ro = new ResizeObserver(() => this._fit()); this._ro.observe(this); }
    }
    _fit() { // lange Beschriftung, wenn sie passt – sonst kurz, sonst nur Symbole
      const hd = this.shadowRoot && this.shadowRoot.querySelector('.hd'); if (!hd || !hd.clientWidth) return;
      const t = hd.firstElementChild, bt = hd.querySelector('.bt'); if (!t || !bt) return;
      const passt = () => t.scrollWidth + bt.scrollWidth + 12 <= hd.clientWidth - 32;
      hd.classList.remove('kurz', 'mini'); if (passt()) return;
      hd.classList.add('kurz'); if (passt()) return;
      hd.classList.add('mini');
    }
    _click(ev) {
      const b = ev.target.closest('[data-r]'); if (!b || !this._hass) return;
      const [d, s] = (this._c.script || 'script.rollos_alle').split('.');
      this._hass.callService(d, s, { richtung: b.dataset.r });
    }
  }
  customElements.define(TAG, RolloKopfCard);
  window.customCards = window.customCards || [];
  window.customCards.push({ type: TAG, name: 'Rollo-Kopf', description: 'Titel mit Knoepfen Alle oeffnen / Alle schliessen / Anhalten' });
})();

// ===== rollo-karte-card v1.0 (29.11.2026): Rollos als EINE Karte (Kopf + Zeilen) statt Stack-in-Card, mit visuellem Editor.
// Optik unveraendert: innen dieselbe Kopf-Karte (rollo-kopf-card) und dieselbe Entitaeten-Liste (Zeilen-Kaestchen) wie bisher.
// Konfiguration: title, script (alle Rollos), entities: [Zeilen wie in der Entitaeten-Karte; eigene uix-Styles bleiben erhalten].
// Zeilen ohne eigenen Style bekommen automatisch den passenden Standard-Style (Zeile mit Auf/Stopp/Ab und Rollo-Symbol nach Position).
(() => {
  const TAG = 'rollo-karte-card';
  const FLAT = (el, d = 0) => { if (!el || d > 10) return false; const sr = el.shadowRoot; const hc = sr && sr.querySelector('ha-card'); if (hc) { [['background', 'transparent'], ['box-shadow', 'none'], ['border', 'none'], ['border-radius', '0'], ['backdrop-filter', 'none'], ['-webkit-backdrop-filter', 'none']].forEach(([p, v]) => hc.style.setProperty(p, v, 'important')); if (!sr.querySelector('style[data-flach]')) { const st = document.createElement('style'); st.dataset.flach = '1'; st.textContent = 'ha-card::before,ha-card::after{content:none!important}'; sr.appendChild(st); } return true; } let ok = false; [...(sr ? sr.children : []), ...el.children].forEach((x) => { if (x.nodeType === 1 && x.localName !== 'style') ok = FLAT(x, d + 1) || ok; }); return ok; };
  if (customElements.get(TAG)) return;
  const ZK = '\n#states { gap: 0 !important; row-gap: 0 !important; }\n#states > div { background: rgba(118,118,128,.12); border-radius: var(--kasten-rundung,18px); margin: 0 -8px !important; padding: 2px 8px; }\n#states > div + div { margin-top: 4px !important; }\n#states > div:has(> [hidden]) { display: none !important; }\n#states { padding-top: 0 !important; }\nha-card { background: none !important; border: none !important; box-shadow: none !important; -webkit-backdrop-filter: none !important; backdrop-filter: none !important; }\n';
  const STD = (o) => { if (o.type) return o; const e = o.entity, b = (s, ic) => ({ icon: ic, color: 'none', tap_action: { action: 'call-service', service: 'cover.' + s, service_data: { entity_id: e } } });
    return Object.assign({ color: 'none', show_state: false, type: 'custom:multiple-entity-row', icon: 'phu:shutter-0', entities: [b('open_cover', 'mdi:arrow-up'), b('stop_cover', 'mdi:stop'), b('close_cover', 'mdi:arrow-down')], secondary_info: { attribute: 'current_position', unit: '% offen' },
      uix: { style: { 'hui-generic-entity-row': { $: "state-badge {\n  {% set pos = state_attr(config.entity, 'current_position') %}\n  {% if pos == 100 %}\n    --state-icon-color: white;\n    --card-mod-icon: phu:blind-tilt-open\n  {% elif pos == 0 %}\n    --state-icon-color: #ff453a;\n    --card-mod-icon: phu:blind-tilt-closed\n  {% elif pos is none %}\n    --state-icon-color: #ff453a;\n    --card-mod-icon: phu:shutter-50\n  {% else %}\n    --state-icon-color: #ff453a;\n    {% set closed = 100 - pos %}\n    {% if closed <= 5 %}\n      --card-mod-icon: phu:shutter-0\n    {% elif closed <= 15 %}\n      --card-mod-icon: phu:shutter-10\n    {% elif closed <= 25 %}\n      --card-mod-icon: phu:shutter-20\n    {% elif closed <= 35 %}\n      --card-mod-icon: phu:shutter-30\n    {% elif closed <= 45 %}\n      --card-mod-icon: phu:shutter-40\n    {% elif closed <= 55 %}\n      --card-mod-icon: phu:shutter-50\n    {% elif closed <= 65 %}\n      --card-mod-icon: phu:shutter-60\n    {% elif closed <= 75 %}\n      --card-mod-icon: phu:shutter-70\n    {% elif closed <= 85 %}\n      --card-mod-icon: phu:shutter-80\n    {% elif closed <= 95 %}\n      --card-mod-icon: phu:shutter-90\n    {% else %}\n      --card-mod-icon: phu:shutter-100\n    {% endif %}\n  {% endif %}\n  ;\n}\n", '.': "@keyframes clip {\n0% {clip-path: inset(0 0 100% 0); }\n100% { clip-path: inset(0 0 0 0); }\n}\n@keyframes clip2 {\n100% {clip-path: inset(0 0 0 0); }\n0% { clip-path: inset(100% 0 0 0); }\n}\ndiv.entity:nth-child(1) state-badge {\n{% if is_state_attr(config.entity, 'current_position', 100) %}\n  color: transparent;\n{% elif is_state(config.entity, 'opening',) %}\n  animation: clip2 1.2s ease-out infinite;\n{% endif %}\n}\ndiv.entity:nth-child(3) state-badge {\n{% if is_state_attr(config.entity, 'current_position', 0) %}\n  color: transparent;\n{% elif is_state(config.entity, 'closing',) %}\n  animation: clip 1.2s ease-out infinite;\n{% endif %}\n}\n" } } } }, o); };
  const esc = (x) => String(x == null ? '' : x).replace(/[<>&"]/g, (ch) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' }[ch]));
  const RCSS = `.rl{display:flex;flex-direction:column;gap:4px;padding:0 16px 8px;overflow:hidden}
    .rw{display:grid;grid-template-columns:40px minmax(0,1fr) auto;align-items:center;column-gap:12px;box-sizing:border-box;min-height:40px;margin:0 -8px;padding:2px 8px;border-radius:var(--kasten-rundung,18px);background:rgba(118,118,128,.12)}
    .ri{width:40px;height:40px;display:flex;align-items:center;justify-content:center;cursor:pointer}.ri ha-icon{--mdc-icon-size:24px;display:flex}
    .rn{flex:1;min-width:0;font-size:14px;line-height:1.3;cursor:pointer;color:var(--primary-text-color)}.rn small{display:block;font-size:12px;color:var(--secondary-text-color)}
    .rbs{display:grid;grid-template-columns:repeat(3,32px);justify-self:end}.rb{width:32px;height:40px;display:flex;align-items:center;justify-content:center;cursor:pointer;color:var(--primary-text-color);-webkit-tap-highlight-color:transparent}.rb ha-icon{--mdc-icon-size:24px;display:flex}
    .rb:active{opacity:.5}.rb.aus{opacity:0;pointer-events:none}.rb.st{color:#ff453a}.rb.grau{opacity:.25;pointer-events:none}
    .rb{overflow:hidden}.rb.auf ha-icon{animation:rauf 1.4s cubic-bezier(.4,0,.2,1) infinite}.rb.zu ha-icon{animation:rzu 1.4s cubic-bezier(.4,0,.2,1) infinite}
    @keyframes rauf{0%{transform:translateY(8px);opacity:0}30%{opacity:1}70%{opacity:1}100%{transform:translateY(-8px);opacity:0}}@keyframes rzu{0%{transform:translateY(-8px);opacity:0}30%{opacity:1}70%{opacity:1}100%{transform:translateY(8px);opacity:0}}`;
  const KOPF = (c) => ({ title: c.title, script: c.script, covers: c.entities.map((x) => (typeof x === 'string' ? x : x.entity)).filter(Boolean) });
  const DEF = { title: 'Rollos', script: 'script.rollos_alle' };
  class K extends HTMLElement {
    setConfig(c) { this._c = Object.assign({}, DEF, c || {}); if (!Array.isArray(this._c.entities)) this._c.entities = []; this._sig = null; if (this.isConnected || this._hass) this._build(); }
    static getConfigElement() { return document.createElement(TAG + '-editor'); }
    static getStubConfig() { return Object.assign({}, DEF, { entities: [] }); }
    getCardSize() { return 2 + (this._c ? this._c.entities.length : 0); }
    getGridOptions() { return { columns: 12, rows: 'auto' }; }
    connectedCallback() { if (this._c && !this._built) this._build(); }
    set hass(h) { this._hass = h; if (!this._built && this._c) this._build(); if (this._k) this._k.hass = h; this._rows(); }
    async _build() {
      const c = this._c, sig = JSON.stringify(c); if (sig === this._sig) return; this._sig = sig; this._built = true;
      const r = this.shadowRoot || this.attachShadow({ mode: 'open' });
      if (!r.querySelector('ha-card')) r.innerHTML = '<style>:host{display:block} ha-card{padding:0;overflow:hidden} #e:empty{display:none}</style><ha-card><div id="k"></div><div id="e"></div></ha-card>';
      { const ic = [...new Set((JSON.stringify(c.entities).match(/\b(?:phu|mdi|hue|fapro):[a-z0-9-]+/g) || []))]; let hv = r.getElementById('icw'); if (!hv) { hv = document.createElement('div'); hv.id = 'icw'; hv.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden;opacity:0;pointer-events:none'; r.appendChild(hv); } hv.replaceChildren(...ic.map((n) => { const e = document.createElement('ha-icon'); e.setAttribute('icon', n); return e; })); } const k = document.createElement('rollo-kopf-card'); try { k.setConfig(KOPF(c)); } catch (er) {}
      if (sig !== this._sig) return;
      const kd = r.getElementById('k'); kd.replaceChildren(k);
      if (!r.getElementById('rst')) { const st = document.createElement('style'); st.id = 'rst'; st.textContent = RCSS; r.appendChild(st); r.getElementById('e').addEventListener('click', (ev) => this._click(ev)); }
      this._k = k; this._rsig = ''; { let n = 0; clearTimeout(this._ft); const go = () => { FLAT(k); if (++n < 12) this._ft = setTimeout(go, n < 4 ? 60 : 400); }; go(); } if (this._hass) { k.hass = this._hass; this._rows(); }
    }
    _rows() { // v2.0: Zeilen selbst zeichnen
      const H = this._hass, ed = this.shadowRoot && this.shadowRoot.getElementById('e'); if (!H || !ed || !this._c) return;
      const L = this._c.entities.map((x) => (typeof x === 'string' ? { entity: x } : x)).filter((o) => o && o.entity);
      const sig = JSON.stringify(L.map((o) => { const s = H.states[o.entity]; return s ? [s.state, s.attributes.current_position] : 0; }));
      if (sig === this._rsig) return; this._rsig = sig;
      // v2.12: Zeilen nur beim ersten Mal aufbauen, danach gezielt aendern – vorher wurde bei jeder Positionsmeldung (waehrend der Fahrt jede Sekunde)
      // alles neu gezeichnet, die Pfeil-Animation startete dadurch staendig von vorn und ruckelte
      const D = L.map((o) => {
        const s = H.states[o.entity]; if (!s) return null;
        const p = s.attributes.current_position, na = ['unavailable', 'unknown'].includes(s.state);
        let ic, col = '#ff453a';
        if (p === 100) { ic = 'phu:blind-tilt-open'; col = '#fff'; } else if (p === 0) ic = 'phu:blind-tilt-closed'; else if (p == null) ic = 'phu:shutter-50';
        else { const z = 100 - p; ic = 'phu:shutter-' + (z <= 5 ? 0 : z > 95 ? 100 : Math.round(z / 10) * 10); }
        const sub = na ? '<span style="color:#ff453a">nicht erreichbar</span>' : s.state === 'opening' ? 'öffnet …' : s.state === 'closing' ? 'schließt …' : p == null ? esc(s.state) : p + ' % offen';
        return { o, e: esc(o.entity), nm: esc(o.name || s.attributes.friendly_name || o.entity), ic: o.icon && o.icon !== 'phu:shutter-0' ? esc(o.icon) : ic, col, sub,
          cls: [['opening', 'closing'].includes(s.state) ? ' st' : ' aus', p === 100 ? ' grau' : s.state === 'opening' ? ' auf' : '', p === 0 ? ' grau' : s.state === 'closing' ? ' zu' : ''] };
      }).filter(Boolean);
      const key = D.map((d) => d.e + '|' + d.nm).join(';'), rl = ed.querySelector('.rl');
      if (rl && this._rkey === key) {
        D.forEach((d, n) => { const rw = rl.children[n]; if (!rw) return;
          const hi = rw.querySelector('.ri ha-icon'); if (hi.getAttribute('icon') !== d.ic) hi.setAttribute('icon', d.ic); if (hi.style.color !== d.col) hi.style.color = d.col;
          const sm = rw.querySelector('.rn small'); if (sm.innerHTML !== d.sub) sm.innerHTML = d.sub;
          rw.querySelectorAll('.rb').forEach((b, m) => { const c = 'rb' + d.cls[m]; if (b.className !== c) b.className = c; }); });
        return;
      }
      this._rkey = key;
      const ACT = [['stop_cover', 'mdi:stop'], ['open_cover', 'mdi:arrow-up'], ['close_cover', 'mdi:arrow-down']];
      ed.innerHTML = '<div class="rl">' + D.map((d) => `<div class="rw"><span class="ri" data-m="${d.e}"><ha-icon icon="${d.ic}" style="color:${d.col}"></ha-icon></span><span class="rn" data-m="${d.e}">${d.nm}<small>${d.sub}</small></span>` +
        '<span class="rbs">' + ACT.map(([a, i], m) => `<span class="rb${d.cls[m]}" data-c="${d.e}" data-a="${a}" role="button" aria-label="${a}"><ha-icon icon="${i}"></ha-icon></span>`).join('') + '</span></div>').join('') + '</div>';
    }
    _click(ev) {
      const b = ev.target.closest('[data-a]'); if (b) { this._hass.callService('cover', b.dataset.a, { entity_id: b.dataset.c }); return; }
      const m = ev.target.closest('[data-m]'); if (m) this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: m.dataset.m }, bubbles: true, composed: true }));
    }
  }
  customElements.define(TAG, K);

  // ---------- visueller Editor: Felder oben, Zeilen als Liste (hinzufuegen, entfernen, verschieben) ----------
  const TOP = [{ name: 'title', selector: { text: {} } }, { name: 'script', selector: { entity: { domain: 'script' } } }];
  const LBL = {"title": "Titel", "script": "Skript für alle Rollos", "liste": "Rollos", "hint": "Reihenfolge mit ▲▼ ändern. Eigene Zeilen-Styles bleiben erhalten.", "neu": "Rollo hinzufügen", "domain": "cover"};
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
  window.customCards.push({ type: TAG, name: 'Rollos', description: 'Kopf mit Alle auf/zu und die Rollo-Zeilen in einer Karte', preview: false });
})();
