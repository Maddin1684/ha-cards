// beleuchtung-card v2.11 (28.12.2026): Rundung der Kaesten 18 statt 10 (gemeinsame Variable --kasten-rundung aus bewegung.js)
// beleuchtung-card v2.10 (26.12.2026): Raum-Status heisst 'Kerzen an' statt 'LED-Kerzen an'.
// beleuchtung-card v2.9 (26.12.2026): Raum-Status 'LED-Kerzen an', wenn im Raum nur die LED-Kerzen brennen (light.led_kerzen*).
// beleuchtung-card v2.8 (11.12.2026): Lampen-Option menu: [{name, service, data, stil}] – Tippen auf den Lampennamen klappt darunter Pillen auf (z. B. An/Aus/Flackern fuer IR-Kerzen) statt das HA-Fenster zu oeffnen; stil gruen/gelb/rot/grau.
// beleuchtung-card v2.7 (11.12.2026): Lampen-Option farbe_auswahl (input_select) zeigt eingeschaltet eine Farbauswahl-Leiste statt Helligkeit (Farben aus Option farben oder Standardliste); show_brightness_control: false blendet den Helligkeitsbalken aus; kein Balken mehr bei Lampen ohne Helligkeitswert.
// beleuchtung-card v2.6 (04.12.2026): Kategorie-Symbole koennen svg:NAME sein (eigene Datei aus /local/icons, z. B. svg:loewe-tw).
// beleuchtung-card v2.5 (30.11.2026): Raeume starten nach dem Neuladen immer zugeklappt.
// beleuchtung-card v2.4 (30.11.2026): Lampen reagieren sofort beim Antippen (Zustand wird gleich angezeigt, bis HA ihn bestaetigt).
// beleuchtung-card (30.11.2026): Kartentitel-Groesse aus dem Theme (--ha-card-header-font-size, wie native Karten z. B. Raumklima)
// beleuchtung-card v2.3 (30.11.2026): Raum-Status 'alle aus'.
// beleuchtung-card v2.2 (30.11.2026): Raum-Status 'aus' (grau) statt 'alle ausgeschaltet' – kein Zeilenumbruch mehr; Status bleibt einzeilig.
// beleuchtung-card v2.1 (30.11.2026): Schalter hinten entfernt – Tippen aufs Lampen-Symbol schaltet; Helligkeitsbalken in Lampenfarbe, Deckkraft steigt mit der Helligkeit (100 % = volle Farbe).
// beleuchtung-card v2.0 (30.11.2026): Lampen ohne Mushroom – Zeilen selbst gezeichnet (Symbol in Lichtfarbe, Prozent, Schalter, Helligkeitsbalken zum Wischen, Farbpunkt). Tippen auf Lampe = HA-Fenster. Optionen je Lampe: farbe (feste Farbe wenn an), farbe_sensor (Sensor mit 'rgba(r,g,b,').
// beleuchtung-card v1.7 (30.11.2026): aufgeklappte Lampen ohne eigene Karte/Rahmen/Glas – nur noch als Liste im Raum-Kaestchen.
// beleuchtung-card v1.6 (27.11.2026: statt Stift in der Karte ein grafischer Karten-Editor (Karte bearbeiten) – Kategorien und Lampen hinzufuegen, entfernen, umbenennen, sortieren; YAML bleibt ueber den Code-Editor; v1.5: Stift-Bearbeiten in der Karte; v1.4 (26.11.2026: Knopf heisst jetzt 'Alle ausschalten'; v1.3 (25.11.2026: Knopf 'Alle aus' nur sichtbar, wenn mindestens ein Licht an ist; v1.2: Knopf 'Alle aus' neben dem Titel – schaltet alle eingeschalteten Lampen der Karte aus, blass wenn keine an ist; v1.1: Raum-Icons immer weiss, Status bricht um statt den Raumnamen zu kuerzen, Lampen-Karten ohne eigenen Rahmen/Hintergrund; v1.0: Beleuchtung als Liste im Stil der wetterstation-liste-card – jeder Raum ein Kaestchen im Apple-Grau,
// Status rechts ('alle ausgeschaltet' / 'x Lichter an' gelb), dezentes Plus/Minus im Kreis zum Aufklappen, aufgeklappt die bisherigen
// Lampen-Karten (mushroom-light-card) des Raums; ersetzt die Entitaetenkarte mit fold-entity-row).
// Konfiguration: title, rooms: [{ name, icon, cards: [Karten-Konfigurationen] }] – die Lampen werden aus cards[].entity gelesen.
(() => {
  const TAG = 'beleuchtung-card';
  if (customElements.get(TAG)) return;

  const C = { yellow: '#ffd60a' };
  const FARBEN = { 'Rot': '#ff3b30', 'Orange': '#ff9f0a', 'Gelb': '#ffd60a', 'Grün': '#30d158', 'Polar': '#7fe0d6', 'Türkis': '#40c8e0', 'Hellblau': '#64d2ff', 'Blau': '#0a84ff', 'Lila': '#8e44ff', 'Lila 2': '#bf5af2', 'Magenta': '#ff2d92', 'Warm': '#ffb35c', 'Weiß': '#ffffff' };
  const CSS = `
    :host { display:block; container-type:inline-size; }
    ha-card { padding:4px 0 8px; overflow:hidden; }
    .hd { font-size:var(--ha-card-header-font-size, 24px); font-weight:400; letter-spacing:-.012em; line-height:48px; padding:12px 16px 4px; color:var(--ha-card-header-color, var(--primary-text-color)); }
    .hd { display:flex; align-items:center; justify-content:space-between; gap:12px; min-height:48px; }
    .off { flex:0 0 auto; display:flex; align-items:center; gap:6px; height:30px; padding:0 12px 0 10px; border:0; border-radius:15px; background:rgba(118,118,128,.24); color:var(--primary-text-color); font:inherit; font-size:13px; line-height:1; cursor:pointer; -webkit-tap-highlight-color:transparent; transition:opacity .2s; }
    .off ha-icon { --mdc-icon-size:16px; display:flex; color:${C.yellow}; }
    .off.none { opacity:.4; cursor:default; }
    .off.none ha-icon { color:var(--secondary-text-color); }
    .body { padding:0 16px 4px; }
    .room { padding:0 8px 2px; margin:0 -8px 4px; border-radius:var(--kasten-rundung,18px); background:rgba(118,118,128,.12); }
    .room:last-child { margin-bottom:4px; }
    .r { display:flex; align-items:flex-start; min-height:40px; column-gap:16px; cursor:pointer; -webkit-tap-highlight-color:transparent; user-select:none; }
    .bd { flex:0 0 40px; width:40px; height:40px; display:flex; align-items:center; justify-content:center; }
    .bd ha-icon { --mdc-icon-size:24px; color:#fff; display:inline-flex; }
    .nm { flex:0 0 auto; max-width:60%; font-size:14px; line-height:1.3; padding:10px 0 4px; color:var(--primary-text-color); }
    .st { flex:1 1 auto; min-width:0; padding:10px 0 4px; font-size:14px; line-height:1.3; text-align:right; color:var(--primary-text-color); white-space:nowrap; }
    .pc { flex:0 0 14px; padding-top:13px; color:var(--secondary-text-color); opacity:.7; display:flex; justify-content:flex-end; }
    .pc ha-icon { --mdc-icon-size:13px; display:flex; }
    .pc .m, .room.open .pc .p { display:none !important; }
    .room.open .pc .m { display:flex !important; }
    .fb { display:grid; grid-template-rows:0fr; transition:grid-template-rows .3s ease; }
    .room.open .fb { grid-template-rows:1fr; }
    .fi { overflow:hidden; min-height:0; }
    .hb { display:flex; gap:8px; }
    .ls { padding:0 0 6px; }
    .lr { display:flex; align-items:center; gap:12px; min-height:44px; }
    .li { flex:0 0 36px; width:36px; height:36px; border-radius:50%; display:flex; align-items:center; justify-content:center; background:rgba(118,118,128,.24); cursor:pointer; margin-left:2px; }
    .li { -webkit-tap-highlight-color:transparent; transition:background .2s; } .li:active { transform:scale(.92); }
    .li ha-icon { --mdc-icon-size:20px; display:flex; color:#fff; }
    .ln { flex:1; min-width:0; font-size:13px; line-height:1.3; cursor:pointer; color:var(--primary-text-color); }
    .ln small { display:block; font-size:12px; color:var(--secondary-text-color); }
    .cdot { flex:none; width:22px; height:22px; border-radius:50%; border:2px solid rgba(255,255,255,.55); box-sizing:border-box; cursor:pointer; }
    .tg { flex:none; width:42px; height:24px; border-radius:12px; background:rgba(120,120,128,.36); position:relative; cursor:pointer; transition:background .2s; -webkit-tap-highlight-color:transparent; }
    .tg::after { content:''; position:absolute; top:2px; left:2px; width:20px; height:20px; border-radius:50%; background:#fff; transition:left .2s; box-shadow:0 1px 3px rgba(0,0,0,.3); }
    .tg.on { background:#30d158; } .tg.on::after { left:20px; } .tg.na { opacity:.35; cursor:default; }
    .fs { display:flex; align-items:center; justify-content:space-between; gap:6px; height:32px; margin:0 0 6px 50px; padding:0 8px; border-radius:9px; background:rgba(118,118,128,.24); }
    .fd { flex:none; width:20px; height:20px; border-radius:50%; cursor:pointer; box-sizing:border-box; border:2px solid transparent; -webkit-tap-highlight-color:transparent; transition:transform .15s; }
    .fd.sel { border-color:#fff; transform:scale(1.15); box-shadow:0 0 6px rgba(255,255,255,.45); }
    .fd:active { transform:scale(.9); }
    .mn { display:flex; flex-wrap:wrap; gap:8px; margin:0 0 8px 50px; }
    .mp { height:30px; padding:0 14px; border:0; border-radius:15px; font:inherit; font-size:13px; line-height:30px; cursor:pointer; background:rgba(118,118,128,.3); color:var(--primary-text-color); -webkit-tap-highlight-color:transparent; }
    .mp.gruen { background:rgba(48,209,88,.2); color:#30d158; } .mp.gelb { background:rgba(255,214,10,.2); color:#ffd60a; } .mp.rot { background:rgba(255,69,58,.2); color:#ff453a; }
    .mp:active { transform:scale(.95); } .mp.ok { opacity:.5; }
    .bs { position:relative; height:28px; margin:0 0 6px 50px; border-radius:9px; background:rgba(118,118,128,.24); overflow:hidden; touch-action:pan-y; cursor:pointer; -webkit-tap-highlight-color:transparent; }
    .bs i { position:absolute; left:0; top:0; bottom:0; border-radius:9px 0 0 9px; pointer-events:none; }
    .bs span { text-shadow:0 0 3px rgba(0,0,0,.55); position:relative; z-index:1; display:flex; align-items:center; height:100%; padding-left:10px; font-size:12px; pointer-events:none; color:var(--primary-text-color); }
    .fi > * { display:block; margin:0; --ha-card-background:transparent; --card-background-color:transparent; --ha-card-box-shadow:none; --ha-card-border-width:0; --ha-card-border-color:transparent; --ha-card-backdrop-filter:none; }
  `;

  const FLAT = (el, d = 0) => { if (!el || d > 8) return false; const sr = el.shadowRoot; const hc = sr && sr.querySelector('ha-card');
    if (hc) { [['background', 'transparent'], ['box-shadow', 'none'], ['border', 'none'], ['border-radius', '0'], ['backdrop-filter', 'none'], ['-webkit-backdrop-filter', 'none']].forEach(([k, v]) => hc.style.setProperty(k, v, 'important'));
      if (!sr.querySelector('style[data-flach]')) { const st = document.createElement('style'); st.dataset.flach = '1'; st.textContent = 'ha-card::before,ha-card::after{content:none!important}'; sr.appendChild(st); } return true; }
    let ok = false; [...(sr ? sr.children : []), ...el.children].forEach((x) => { if (x.nodeType === 1 && x.localName !== 'style') ok = FLAT(x, d + 1) || ok; }); return ok; };
  const morph = (a, b) => {
    const an = Array.from(a.childNodes), bn = Array.from(b.childNodes);
    bn.forEach((y, i) => {
      const x = an[i];
      if (!x) { a.appendChild(y); return; }
      if (x.nodeType !== y.nodeType || x.nodeName !== y.nodeName) { a.replaceChild(y, x); return; }
      if (x.nodeType !== 1) { if (x.nodeValue !== y.nodeValue) x.nodeValue = y.nodeValue; return; }
      if (!x.localName.includes('-')) Array.from(x.attributes).forEach((at) => { if (!y.hasAttribute(at.name)) x.removeAttribute(at.name); });
      Array.from(y.attributes).forEach((at) => { if (x.getAttribute(at.name) !== at.value) x.setAttribute(at.name, at.value); });
      if (!x.hasAttribute('data-keep')) morph(x, y);
    });
    for (let i = an.length - 1; i >= bn.length; i--) a.removeChild(an[i]);
  };
  const esc = (s) => String(s == null ? '' : s).replace(/[<>&"]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' }[c]));
  // v2.6: svg:NAME = eigenes Symbol aus /local/icons/NAME.svg (Maske, folgt der Textfarbe)
  const svgIc = (ic, px) => String(ic).startsWith('svg:') ? `<span style="display:inline-block;flex:none;width:${px}px;height:${px}px;background:currentColor;-webkit-mask:url(/local/icons/${String(ic).slice(4).replace(/[^\w.-]/g, '')}.svg) center/contain no-repeat;mask:url(/local/icons/${String(ic).slice(4).replace(/[^\w.-]/g, '')}.svg) center/contain no-repeat"></span>` : `<ha-icon icon="${esc(ic)}"></ha-icon>`;

  class BeleuchtungCard extends HTMLElement {
    setConfig(c) {
      if (!c || !Array.isArray(c.rooms)) throw new Error('rooms fehlt');
      Object.values(this._cards || {}).forEach((l) => (l || []).forEach((el) => el && el.remove()));
      this._c = c; this._cards = {}; this._last = ''; this._opt = this._opt || {};
      this._open = this._open || {}; // v2.5: startet nach Neuladen immer zugeklappt (nicht mehr gemerkt)
    }
    static getConfigElement() { return document.createElement(TAG + '-editor'); }
    static getStubConfig() { return { title: 'Beleuchtung', rooms: [{ name: 'Wohnen', icon: 'mdi:sofa', cards: [] }] }; }
    getCardSize() { return 2 + this._c.rooms.length; }
    getGridOptions() { return { columns: 12, rows: 'auto' }; }
    set hass(h) {
      this._hass = h; this._render();
    }
    // v2.4: sofortige Rueckmeldung – geschalteter Zustand wird angezeigt, bis HA ihn bestaetigt (hoechstens 5 s)
    _st(id) { const s = this._hass.states[id], o = this._opt && this._opt[id]; if (!s || !o) return s;
      if (Date.now() - o.t > 5000 || (s.state === 'on') === o.on) { delete this._opt[id]; return s; }
      return Object.assign({}, s, { state: o.on ? 'on' : 'off', attributes: o.on ? s.attributes : Object.assign({}, s.attributes, { brightness: null }) }); }
    _kfg(id) { for (const r of this._c.rooms) { const k = (r.cards || []).find((x) => x && x.entity === id); if (k) return k; } return null; }
    _lights(r) { return (r.lights || (r.cards || []).map((k) => k.entity)).filter(Boolean); }
    _render() {
      const H = this._hass; if (!H || !this._c) return;
      const root = this.shadowRoot || this.attachShadow({ mode: 'open' });
      if (!root.querySelector('ha-card')) {
        root.innerHTML = `<style>${CSS}</style><ha-card></ha-card>`;
        root.querySelector('ha-card').addEventListener('click', (ev) => this._click(ev));
      }
      this._bind(root);
      const html = this._html();
      if (html !== this._last) { const t = document.createElement('template'); t.innerHTML = html; morph(root.querySelector('ha-card'), t.content); this._last = html; }
    }
    _click(ev) {
      const L = ev.target.closest('[data-l]');
      if (L) { const id = L.dataset.l, a = L.dataset.a, st = this._hass.states[id];
        if (a === 'tg') { if (st && !['unavailable', 'unknown'].includes(st.state)) { const want = this._st(id).state !== 'on'; this._opt[id] = { on: want, t: Date.now() }; this._last = ''; this._render(); this._hass.callService('light', want ? 'turn_on' : 'turn_off', { entity_id: id }); } }
        else if (a === 'sel') { this._fsel = { id, o: L.dataset.o, t: Date.now() }; this._last = ''; this._render(); this._hass.callService('input_select', 'select_option', { entity_id: id, option: L.dataset.o }); }
        else if (a === 'menu') { this._menu = this._menu || {}; this._menu[id] = !this._menu[id]; this._last = ''; this._render(); }
        else if (a === 'mp') { const k = this._kfg(id), it = k && (k.menu || [])[+L.dataset.i]; if (it && it.service) { const [d, sv] = String(it.service).split('.'); this._hass.callService(d, sv, Object.assign({}, it.data || {})); this._mok = { id, i: +L.dataset.i, t: Date.now() }; this._last = ''; this._render(); setTimeout(() => { this._last = ''; this._render(); }, 1600); } }
        else if (a === 'more') this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: id }, bubbles: true, composed: true }));
        return; }
      if (ev.target.closest('.bs')) return;
      const off = ev.target.closest('[data-alloff]');
      if (off) { const ids = this._c.rooms.flatMap((r) => this._lights(r)).filter((id) => { const x = this._st(id); return x && x.state === 'on'; });
        if (ids.length) { ids.forEach((i) => { this._opt[i] = { on: false, t: Date.now() }; }); this._last = ''; this._render(); this._hass.callService('light', 'turn_off', { entity_id: ids }); } return; }
      const row = ev.target.closest('.r'); if (!row) return;
      const i = +row.dataset.i;
      this._open[i] = !this._open[i];
      
      row.parentElement.classList.toggle('open', !!this._open[i]);
      this._last = ''; this._render();
    }
    _col(k, st) { // Lichtfarbe [r,g,b] oder null
      const H = this._hass;
      if (k.farbe_sensor && H.states[k.farbe_sensor]) { const m = String(H.states[k.farbe_sensor].state).match(/(\d+)\D+(\d+)\D+(\d+)/); if (m) return [+m[1], +m[2], +m[3]]; }
      if (k.farbe) { const h = String(k.farbe).replace('#', ''); if (/^[0-9a-f]{6}$/i.test(h)) return [0, 2, 4].map((j) => parseInt(h.substr(j, 2), 16)); }
      const a = st.attributes || {}; if (k.use_light_color !== false && Array.isArray(a.rgb_color)) return a.rgb_color;
      return [255, 190, 90];
    }
    _lamps(r) {
      const H = this._hass, D = this._drag;
      return '<div class="ls">' + (r.cards || []).filter((k) => k && k.entity).map((k) => {
        const st = this._st(k.entity); if (!st) return '';
        const a = st.attributes || {}, on = st.state === 'on', na = ['unavailable', 'unknown'].includes(st.state);
        const modes = a.supported_color_modes || [], dim = modes.some((m) => m !== 'onoff'), farbig = modes.some((m) => ['hs', 'rgb', 'rgbw', 'rgbww', 'xy'].includes(m));
        const c = on ? this._col(k, st) : null, rgb = c ? c.join(',') : '';
        let pct = on && a.brightness != null ? Math.max(1, Math.round(a.brightness / 2.55)) : null;
        if (D && D.id === k.entity) pct = D.pct;
        else if (this._hold && this._hold.id === k.entity && Date.now() - this._hold.t < 4000 && on && Math.abs((pct || 0) - this._hold.pct) > 2) pct = this._hold.pct;
        const nm = k.name || a.friendly_name || k.entity;
        const fa = k.farbe_auswahl && H.states[k.farbe_auswahl];
        let fw = fa ? fa.state : null; if (fa && this._fsel && this._fsel.id === k.farbe_auswahl && Date.now() - this._fsel.t < 5000 && fw !== this._fsel.o) fw = this._fsel.o;
        const sub = na ? '<span style="color:#ff453a">nicht erreichbar</span>' : on ? (fa ? 'an · ' + esc(fw) : pct != null && dim ? pct + ' %' : 'an') : 'aus';
        const ic = k.icon || a.icon || (on ? 'mdi:lightbulb' : 'mdi:lightbulb-outline');
        const e = esc(k.entity);
        return `<div class="lr"><span class="li" data-l="${e}" data-a="tg"${on ? ` style="background:rgba(${rgb},.2)"` : ''}><ha-icon icon="${esc(ic)}"${on ? ` style="color:rgb(${rgb})"` : ''}></ha-icon></span>` +
          `<span class="ln" data-l="${e}" data-a="${k.menu ? 'menu' : 'more'}">${esc(nm)}<small>${sub}</small></span>` +
          (on && farbig && !fa && k.show_color_control !== false ? `<span class="cdot" data-l="${e}" data-a="more" style="background:rgb(${rgb})" title="Farbe"></span>` : '') +
          '</div>' +
          (k.menu && this._menu && this._menu[k.entity] ? '<div class="mn">' + k.menu.map((it, j) => { const ok = this._mok && this._mok.id === k.entity && this._mok.i === j && Date.now() - this._mok.t < 1500;
            return `<button class="mp ${esc(it.stil || 'grau')}${ok ? ' ok' : ''}" data-l="${e}" data-a="mp" data-i="${j}">${esc(it.name || '')}</button>`; }).join('') + '</div>' : '') +
          (on && fa ? '<div class="fs">' + ((fa.attributes || {}).options || []).map((o) => { const fc = (k.farben || {})[o] || FARBEN[o] || '#8e8e93';
            return `<span class="fd${o === fw ? ' sel' : ''}" data-l="${esc(k.farbe_auswahl)}" data-a="sel" data-o="${esc(o)}" title="${esc(o)}" style="background:${esc(fc)}"></span>`; }).join('') + '</div>' : '') +
          (on && dim && pct != null && !fa && k.show_brightness_control !== false ? `<div class="bs" data-b="${e}"><i style="width:${pct}%;background:rgba(${rgb},${(0.3 + 0.7 * pct / 100).toFixed(2)})"></i><span>Helligkeit ${pct} %</span></div>` : '');
      }).join('') + '</div>';
    }
    _bind(root) { // Helligkeit wischen (Finger/Maus), Wert erst beim Loslassen senden
      if (this._bound) return; this._bound = true;
      const pos = (e, el) => { const rc = el.getBoundingClientRect(); return Math.max(1, Math.min(100, Math.round((e.clientX - rc.left) / rc.width * 100))); };
      root.addEventListener('pointerdown', (e) => { const b = e.target.closest('.bs'); if (!b) return; this._drag = { id: b.dataset.b, el: b, pct: pos(e, b), x: e.clientX, mv: false }; try { b.setPointerCapture(e.pointerId); } catch (er) {} this._last = ''; this._render(); });
      root.addEventListener('pointermove', (e) => { const D = this._drag; if (!D) return; if (Math.abs(e.clientX - D.x) > 3) D.mv = true; D.pct = pos(e, D.el); this._last = ''; this._render(); });
      const end = (e) => { const D = this._drag; if (!D) return; this._drag = null; if (e.type !== 'pointercancel') this._hass.callService('light', 'turn_on', { entity_id: D.id, brightness_pct: D.pct }); this._hold = { id: D.id, pct: D.pct, t: Date.now() }; };
      root.addEventListener('pointerup', end); root.addEventListener('pointercancel', end);
    }
    _html() {
      const H = this._hass, out = [];
      const anyOn = this._c.rooms.some((r) => this._lights(r).some((id) => { const x = this._st(id); return x && x.state === 'on'; }));
      if (this._c.title !== false) out.push(`<div class="hd"><span>${esc(this._c.title || 'Beleuchtung')}</span><span class="hb">${anyOn ? '<button class="off" data-alloff="1" aria-label="Alle Lichter ausschalten"><ha-icon icon="mdi:lightbulb-group-off-outline"></ha-icon>Alle ausschalten</button>' : ''}</span></div>`);
      const rows = this._c.rooms.map((r, i) => {
        const an = this._lights(r).filter((id) => { const x = this._st(id); return x && x.state === 'on'; }), on = an.length;
        const txt = on === 0 ? 'alle aus' : an.every((id) => id.startsWith('light.led_kerzen')) ? 'Kerzen an' : on === 1 ? '1 Licht an' : `${on} Lichter an`;
        return `<div class="room${this._open[i] ? ' open' : ''}"><div class="r" data-i="${i}"><div class="bd">${svgIc(r.icon || 'mdi:lightbulb-group', 24)}</div>
          <div class="nm">${esc(r.name)}</div><div class="st" style="color:${on ? C.yellow : 'var(--secondary-text-color)'}">${txt}</div>
          <div class="pc"><ha-icon class="p" icon="mdi:plus-circle-outline"></ha-icon><ha-icon class="m" icon="mdi:minus-circle-outline"></ha-icon></div></div>
          <div class="fb"><div class="fi">${this._open[i] ? this._lamps(r) : ''}</div></div></div>`;
      });
      out.push(`<div class="body">${rows.join('')}</div>`);
      return out.join('');
    }
  }

  customElements.define(TAG, BeleuchtungCard);
  /* ---------- Grafischer Editor: Kategorien und Lampen hinzufuegen, entfernen, umbenennen, sortieren ---------- */
  const ECSS = `
    :host { display:block; }
    .row { display:flex; align-items:center; gap:8px; margin-bottom:12px; }
    .row label { font-size:13px; color:var(--secondary-text-color); flex:0 0 auto; }
    .ed { flex:0 0 auto; display:flex; align-items:center; gap:6px; height:30px; padding:0 12px 0 10px; border:0; border-radius:15px; background:rgba(118,118,128,.24); color:var(--primary-text-color); font:inherit; font-size:13px; line-height:1; cursor:pointer; -webkit-tap-highlight-color:transparent; }
    .ed ha-icon { --mdc-icon-size:16px; display:flex; }
    .ed.sv { background:#30d158; color:#000; } .ed.sv[disabled] { opacity:.5; }
    .eroom { padding:6px 8px 8px; margin:0 -8px 6px; border-radius:10px; background:rgba(118,118,128,.12); }
    .eh { display:flex; align-items:center; gap:6px; }
    .eh input { min-width:0; height:32px; box-sizing:border-box; border:0; border-radius:8px; background:rgba(118,118,128,.24); color:var(--primary-text-color); font:inherit; font-size:14px; padding:0 8px; }
    .eh input.n { flex:1; } .eh input.i { flex:0 0 34%; font-size:12px; }
    .eh .ic { flex:0 0 32px; display:flex; justify-content:center; } .eh .ic ha-icon { --mdc-icon-size:22px; color:#fff; }
    .ib { flex:0 0 30px; width:30px; height:30px; border:0; border-radius:15px; background:rgba(118,118,128,.24); color:var(--primary-text-color); display:flex; align-items:center; justify-content:center; cursor:pointer; padding:0; -webkit-tap-highlight-color:transparent; }
    .ib ha-icon { --mdc-icon-size:16px; display:flex; } .ib.del { background:rgba(255,69,58,.2); color:#ff453a; } .ib[disabled] { opacity:.25; cursor:default; }
    .el { display:flex; align-items:center; gap:8px; padding:6px 0 0 38px; font-size:13px; }
    .el span { flex:1; min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; } .el small { color:var(--secondary-text-color); margin-left:6px; }
    .el .ib { flex-basis:26px; width:26px; height:26px; }
    .add { display:flex; padding:8px 0 0 38px; }
    .add select { flex:1; min-width:0; height:32px; border:0; border-radius:8px; background:rgba(118,118,128,.24); color:var(--primary-text-color); font:inherit; font-size:13px; padding:0 8px; color-scheme:dark; }
    .nk { display:flex; justify-content:center; padding:4px 0; }
    .msg { font-size:12px; color:#ff453a; padding:0 16px 6px; }
    .eroom { margin:0 0 8px; background:var(--secondary-background-color, rgba(118,118,128,.12)); }
    input.t { flex:1; height:36px; box-sizing:border-box; border:1px solid var(--divider-color); border-radius:8px; background:var(--card-background-color); color:var(--primary-text-color); font:inherit; font-size:14px; padding:0 10px; }
    .eh input { background:var(--card-background-color); border:1px solid var(--divider-color); }
    .eh .ic ha-icon { color:var(--primary-text-color); }
    .add select { background:var(--card-background-color); border:1px solid var(--divider-color); }
    .ed { background:var(--secondary-background-color, rgba(118,118,128,.24)); }
  `;
  class BeleuchtungCardEditor extends HTMLElement {
    setConfig(c) { const j = JSON.stringify(c); if (j === this._sent) return; this._c = JSON.parse(j); if (!Array.isArray(this._c.rooms)) this._c.rooms = []; this._draw(); }
    set hass(h) { const first = !this._hass; this._hass = h; if (first) this._draw(); }
    _emit(redraw) { this._sent = JSON.stringify(this._c); this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: JSON.parse(this._sent) }, bubbles: true, composed: true })); if (redraw) this._draw(); }
    _tpl() { const all = this._c.rooms.flatMap((r) => r.cards || []), t = all.find((k) => k.type) || {}; const o = JSON.parse(JSON.stringify(t)); delete o.entity; delete o.name; delete o.icon; return o; }
    _draw() {
      if (!this._c || !this._hass) return;
      const r = this.shadowRoot || this.attachShadow({ mode: 'open' });
      if (!r.querySelector('.wrap')) {
        r.innerHTML = `<style>${ECSS}</style><div class="wrap"></div>`;
        r.addEventListener('click', (ev) => this._click(ev));
        r.addEventListener('input', (ev) => { const t = ev.target;
          if (t.dataset.title !== undefined) { this._c.title = t.value; return this._emit(); }
          if (!t.dataset.f) return; this._c.rooms[+t.dataset.r][t.dataset.f] = t.value;
          if (t.dataset.f === 'icon') { const ic = t.closest('.eh').querySelector('.ic ha-icon'); if (ic) ic.setAttribute('icon', t.value || 'mdi:lightbulb-group'); else { const w = t.closest('.eh').querySelector('.ic'); if (w) w.innerHTML = svgIc(t.value || 'mdi:lightbulb-group', 22); } }
          this._emit(); });
        r.addEventListener('change', (ev) => { const t = ev.target; if (t.dataset.add === undefined || !t.value) return;
          const rm = this._c.rooms[+t.dataset.add]; rm.cards = rm.cards || []; rm.cards.push(Object.assign(this._tpl(), { entity: t.value })); this._emit(true); });
      }
      const H = this._hass, D = this._c.rooms, fn = (id) => (H.states[id] && H.states[id].attributes.friendly_name) || id;
      const lights = Object.keys(H.states).filter((id) => id.startsWith('light.')).sort((a, b) => fn(a).localeCompare(fn(b), 'de'));
      r.querySelector('.wrap').innerHTML = `<div class="row"><label>Titel</label><input class="t" data-title value="${esc(this._c.title || '')}" placeholder="Beleuchtung"></div>`
        + D.map((rm, i) => { const used = (rm.cards || []).map((k) => k.entity);
          return `<div class="eroom"><div class="eh"><div class="ic">${svgIc(rm.icon || 'mdi:lightbulb-group', 22)}</div>
            <input class="n" data-f="name" data-r="${i}" value="${esc(rm.name || '')}" placeholder="Name"><input class="i" data-f="icon" data-r="${i}" value="${esc(rm.icon || '')}" placeholder="mdi:…">
            <button class="ib" data-e="up" data-r="${i}"${i ? '' : ' disabled'} title="nach oben"><ha-icon icon="mdi:chevron-up"></ha-icon></button>
            <button class="ib" data-e="down" data-r="${i}"${i < D.length - 1 ? '' : ' disabled'} title="nach unten"><ha-icon icon="mdi:chevron-down"></ha-icon></button>
            <button class="ib del" data-e="delroom" data-r="${i}" title="Kategorie entfernen"><ha-icon icon="mdi:trash-can-outline"></ha-icon></button></div>
            ${(rm.cards || []).map((k, l) => `<div class="el"><span>${esc(k.name || fn(k.entity))}<small>${esc(k.entity || '')}</small></span><button class="ib del" data-e="dellamp" data-r="${i}" data-l="${l}" title="Lampe entfernen"><ha-icon icon="mdi:close"></ha-icon></button></div>`).join('')}
            <div class="add"><select data-add="${i}"><option value="">+ Lampe hinzufügen …</option>${lights.filter((id) => !used.includes(id)).map((id) => `<option value="${esc(id)}">${esc(fn(id))}</option>`).join('')}</select></div></div>`; }).join('')
        + `<div class="nk"><button class="ed" data-e="addroom"><ha-icon icon="mdi:plus"></ha-icon>Kategorie hinzufügen</button></div>`;
    }
    _click(ev) {
      const b = ev.target.closest('[data-e]'); if (!b || b.disabled) return; const D = this._c.rooms, i = +b.dataset.r, a = b.dataset.e;
      if (a === 'up' && i > 0) [D[i - 1], D[i]] = [D[i], D[i - 1]];
      else if (a === 'down' && i < D.length - 1) [D[i + 1], D[i]] = [D[i], D[i + 1]];
      else if (a === 'delroom') { if (!confirm(`Kategorie „${D[i].name}" entfernen?`)) return; D.splice(i, 1); }
      else if (a === 'dellamp') D[i].cards.splice(+b.dataset.l, 1);
      else if (a === 'addroom') D.push({ name: 'Neue Kategorie', icon: 'mdi:lightbulb-group', cards: [] });
      else return;
      this._emit(true);
    }
  }
  if (!customElements.get(TAG + '-editor')) customElements.define(TAG + '-editor', BeleuchtungCardEditor);

  window.customCards = window.customCards || [];
  window.customCards.push({ type: TAG, name: 'Beleuchtung', description: 'Raeume mit Lichtstatus, aufklappbar mit den Lampen-Karten' });
})();
