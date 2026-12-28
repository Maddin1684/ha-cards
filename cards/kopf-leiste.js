// kopf-leiste v2.0 (28.12.2026): iPhone eine Kapsel (Seiten | Personen); beim Runterscrollen Live-Werte des Bereichs + Ring fuer das Wichtigste, was laeuft (Hochscrollen/Antippen = zurueck).
//   iPad/Desktop: Seiten bleiben, Live-Werte als eigene Kapsel rechts. Auswahl ziehen wechselt die Seite, langer Druck (oder Rechtsklick) oeffnet das Menue; HA-Knoepfe links/rechts sind dafuer weg.
//   Werte stehen in der schnellwahl-card: je Bereich live: [{e, i, f, …}], dazu laeuft: [{e, an|nicht|min, wert, ring, max, i, f}] und nutzer: {id: Buchstabe} fuer zugriff (input_select.zugriff_<name>)
//   live-Felder: e Entitaet · i Symbol · f Farbe · fw {Zustand: Farbe} · map {Zustand: Text} · nur [Zustaende] · min Mindestwert · n Nachkommastellen · s Text statt Einheit · zahl (nur die Zahl) · zeit (Minuten) · tage (in N Tagen, sortiert)
// kopf-leiste v1.1 (28.12.2026): Auswahl als echter Kreis mit gleichem Rand rundum
// kopf-leiste v1.0 (28.12.2026): Kopfzeile von HA als schwebendes Glas (Uebersicht + iPad).
// Baut nichts von HA um: liest die Reiter aus hui-root, versteckt sie und klickt sie an. Findet es sie nicht (HA-Update) oder ist der Bearbeitungsmodus an, bleibt die normale Kopfzeile.
(() => {
  if (window.__kopfLeiste) return;
  const PFADE = /^\/(lovelace|dashboard-ipad)(\/|$)/, HOCH = 46, GLAS = 'background:rgba(70,60,110,.5);-webkit-backdrop-filter:blur(18px) saturate(1.5);backdrop-filter:blur(18px) saturate(1.5);box-shadow:inset 0 .5px 0 rgba(255,255,255,.35),0 6px 20px rgba(0,0,0,.25);';
  const FEDER = 'cubic-bezier(.3,1.25,.4,1)', WEICH = 'cubic-bezier(.32,.72,0,1)', BREIT = 801;
  const FARBE = { gruen: '#30d158', gelb: '#ffd60a', rot: '#ff6259', orange: '#ff9f0a', blau: '#64b5ff', cyan: '#32d7eb', lila: '#d08bff', braun: '#cfa87c', grau: '#b8b8c0', weiss: '#fff' };
  const KOPF = `
    .header.kl { background:none !important; -webkit-backdrop-filter:none !important; backdrop-filter:none !important; box-shadow:none !important; border:0 !important; pointer-events:none; }
    .header.kl .toolbar { border-bottom:0 !important; background:none !important; }
    .header.kl .toolbar > * { pointer-events:auto; }
    .header.kl .toolbar > ha-tab-group { visibility:hidden; pointer-events:none; }
    .header.kl.mk .toolbar > ha-menu-button, .header.kl.mk .toolbar > .action-items { visibility:hidden; pointer-events:none; }
    .header.kl::before { content:''; position:absolute; z-index:-1; inset:0 0 -26px; pointer-events:none; opacity:0; transition:opacity .3s; background:linear-gradient(rgba(8,5,36,.82), rgba(8,5,36,.5) 55%, transparent); }
    :host([scrolled]) .header.kl::before { opacity:1; }
    .header.kl .main-title { flex:0 1 auto; margin-inline-end:auto; padding:0 18px; height:${HOCH}px; line-height:${HOCH}px; border-radius:${HOCH / 2}px; font-size:15px; font-weight:600; ${GLAS} }`;
  const CSS = `
    :host { position:absolute; z-index:1; left:0; right:0; height:${HOCH}px; pointer-events:none; -webkit-tap-highlight-color:transparent; font-family:var(--ha-font-family-body, inherit); color:#fff; }
    :host([hidden]) { display:none; }
    .k { position:absolute; top:0; left:0; height:${HOCH}px; border-radius:${HOCH / 2}px; overflow:hidden; pointer-events:auto; touch-action:none; -webkit-user-select:none; user-select:none; -webkit-touch-callout:none; transition:width .5s ${FEDER}, height .5s ${FEDER}, left .5s ${FEDER}, background-color .3s; ${GLAS} }
    .k.start { transition:none; } .k.offen { background-color:rgba(50,42,88,.9); border-radius:28px; }
    .r { left:auto; right:12px; transition:width .5s ${FEDER}, opacity .3s, transform .4s ${WEICH}; } .r.zu { opacity:0; transform:translateY(-10px) scale(.92); pointer-events:none; }
    .x { position:absolute; top:0; left:0; height:${HOCH}px; display:flex; align-items:center; transform-origin:left center; transition:opacity .25s, filter .25s, transform .4s ${WEICH}; }
    .x.weg { opacity:0; filter:blur(6px); transform:scale(.88); pointer-events:none; visibility:hidden; transition:opacity .2s, filter .2s, transform .3s, visibility 0s .25s; }
    .sy { position:relative; display:flex; align-items:center; height:100%; box-sizing:border-box; }
    .p { position:absolute; top:50%; left:0; border-radius:50%; background:var(--auswahl-pille, rgba(255,255,255,.2)); transition:transform .5s ${FEDER}; } .p.zieht { transition:none; background:rgba(255,255,255,.3); }
    button { all:unset; position:relative; box-sizing:border-box; display:flex; align-items:center; justify-content:center; cursor:pointer; color:#fff; }
    button:focus-visible { outline:2px solid #fff; outline-offset:-3px; border-radius:20px; }
    .sy button { height:40px; opacity:.78; transition:opacity .3s; } .sy button[aria-current=page] { opacity:1; }
    ha-icon { --mdc-icon-size:22px; width:22px; height:22px; display:flex; flex:none; }
    .tr { width:1px; height:22px; margin:0 8px 0 5px; background:rgba(255,255,255,.22); } .ps { display:flex; margin-right:9px; } .ob.ohne .tr, .ob.ohne .ps { display:none; }
    .lv { gap:14px; padding:0 17px 0 14px; justify-content:space-evenly; font-size:14px; white-space:nowrap; } .lv span { display:flex; align-items:center; gap:7px; } .lv b { color:#fff; font-weight:600; } .lv ha-icon { --mdc-icon-size:19px; width:19px; height:19px; }
    .lv i { position:relative; width:32px; height:32px; display:grid; place-items:center; } .lv i > svg { position:absolute; inset:0; transform:rotate(-90deg); fill:none; stroke-width:3; } .lv i circle { stroke:rgba(255,255,255,.2); } .lv i circle + circle { stroke:currentColor; stroke-linecap:round; stroke-dashoffset:0; transition:stroke-dasharray .8s ${WEICH}; } .lv i ha-icon { --mdc-icon-size:17px; width:17px; height:17px; }
    .mn { width:236px; height:auto; flex-direction:column; align-items:stretch; padding:7px; box-sizing:border-box; } .mn button { justify-content:flex-start; gap:12px; height:46px; padding:0 12px; border-radius:21px; font-size:15px; } .mn button:active { background:rgba(255,255,255,.16); } .mn u { margin-left:auto; width:10px; height:10px; border-radius:50%; background:#f56300; }
    .pt { position:absolute; top:-1px; width:11px; height:11px; border-radius:50%; background:#f56300; box-shadow:0 0 0 2px rgba(8,5,36,.6); transition:left .5s ${FEDER}, opacity .3s; opacity:0; } .pt.da { opacity:1; }
    @media (prefers-reduced-motion:reduce) { .k, .r, .x, .p, .pt { transition-duration:.01s !important; } }`;
  const tick = (d) => dispatchEvent(new CustomEvent('haptic', { detail: d || 'selection' }));
  const zahl = (v, n) => v.toLocaleString('de-DE', { minimumFractionDigits: n, maximumFractionDigits: n });
  const LEER = ['unavailable', 'unknown', '', 'none', 'None'];

  // eigene Personen-Karte samt fixiertem Rahmen (liegt ueber allem und wuerde sonst Tipps schlucken) aus- bzw. wieder einblenden
  let weg = null; const versteck = (q) => { let el = q; if (q) { el = q; for (let e = q, i = 0; e && i < 10; i++) { if (e.nodeType === 1 && getComputedStyle(e).position === 'fixed') { el = e; break; } e = e.assignedSlot || e.parentNode || e.host; if (e && e.nodeType === 11) e = e.host; } }
    if (weg && weg !== el) { weg.style.removeProperty('visibility'); weg = null; } if (el && weg !== el) { weg = el; el.style.setProperty('visibility', 'hidden', 'important'); } };

  class KopfLeiste extends HTMLElement {
    constructor() { super(); this.attachShadow({ mode: 'open' }).innerHTML = `<style>${CSS}</style><div class="k start" role="navigation" aria-label="Seiten"><div class="x ob ohne"><div class="sy"><span class="p"></span></div><span class="tr"></span><div class="ps"></div></div><button class="x lv weg"></button><div class="x mn weg"></div></div><div class="k r zu"></div><span class="pt"></span>`;
      const $ = (q) => this.shadowRoot.querySelector(q); this._k = $('.k'); this._r = $('.r'); this._ob = $('.ob'); this._sy = $('.sy'); this._p = $('.p'); this._ps = $('.ps'); this._lv = $('.lv'); this._mn = $('.mn'); this._pt = $('.pt');
      Object.assign(this, { _sig: '', _n: 0, _i: 0, _w: 0, _alt: 0, _klein: false, _offen: false, _ber: null, _lk: '', _L: [] });
      this._scroll = () => { const y = window.scrollY, a = this._alt; let k = this._klein; if (y < 40) k = false; else if (y > a + 6) k = true; else if (y < a - 40) k = false; if (y > a + 6 || y < a - 40 || y < 40) this._alt = y; if (k !== this._klein) { this._klein = k; this._offen = false; this._zeig(); } };
      this._bereich = (e) => { this._ber = e.detail; this._werte(); this._zeig(); };
      this._neu = () => { this._personen(); this._w = 0; this.platz(); };
      this._aussen = (e) => { if (this._offen && !e.composedPath().includes(this._k)) { this._offen = false; this._zeig(); } };
      this._lv.addEventListener('click', () => { if (this._weg()) return; tick(); if (this._breit) { window.scrollTo({ top: 0, behavior: 'smooth' }); return; } this._klein = false; this._zeig(); });
      this._ziehen(); }
    connectedCallback() { addEventListener('scroll', this._scroll, { passive: true }); addEventListener('schnellwahl-bereich', this._bereich); addEventListener('resize', this._neu); addEventListener('personen-kapsel', this._neu); addEventListener('pointerdown', this._aussen, true); [150, 600, 2000].forEach((t) => setTimeout(() => this.isConnected && this._neu(), t)); setTimeout(() => this._k.classList.remove('start'), 700); }
    disconnectedCallback() { removeEventListener('scroll', this._scroll); removeEventListener('schnellwahl-bereich', this._bereich); removeEventListener('resize', this._neu); removeEventListener('personen-kapsel', this._neu); removeEventListener('pointerdown', this._aussen, true); if (this._mo) { this._mo.disconnect(); this._mb = null; } }
    get _breit() { return innerWidth >= BREIT; }
    _weg() { const w = this._schluck; this._schluck = false; return w; } // Klick nach Ziehen/langem Druck schlucken

    // ---- Seiten ----
    reiter(T, root) { this._root = root; const sig = T.map((t) => { const i = t.querySelector('ha-icon'); return t.getAttribute('panel') + '|' + ((i && i.icon) || '') + '|' + (t.getAttribute('aria-label') || t.textContent.trim()); }).join('§'); this._T = T;
      if (sig !== this._sig) { this._sig = sig; this._n = T.length; [...this._sy.querySelectorAll('button')].forEach((b) => b.remove());
        T.forEach((t, k) => { const q = t.querySelector('ha-icon'), b = document.createElement('button'), i = document.createElement('ha-icon'); i.icon = (q && q.icon) || 'mdi:view-dashboard-outline'; b.setAttribute('aria-label', t.getAttribute('aria-label') || t.textContent.trim() || 'Seite'); b.append(i); b.addEventListener('click', () => { if (!this._weg()) this._geh(k); }); this._sy.append(b); }); this._w = 0; }
      const a = T.findIndex((t) => t.active || t.hasAttribute('active')); if (a >= 0 && a !== this._a) { if (this._a != null) { this._ber = null; this._klein = false; this._offen = false; this._alt = 0; } this._a = a; this._an(a); }
      this._meldung(); this._personen(); this.platz(); }
    _geh(k) { const z = this._T[k]; if (!z || k === this._a) { this._an(this._a || 0); window.scrollTo({ top: 0, behavior: 'smooth' }); return; } tick(); this._an(k); z.click(); }
    _an(k) { this._i = k; [...this._sy.querySelectorAll('button')].forEach((b, i) => (i === k ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current'))); this._p.style.transform = `translate(${this._r0 + k * this._w}px, -50%)`; }
    _ziehen() { let st = null, lt = 0; const k = this._k;
      const nah = (x) => Math.max(0, Math.min(this._n - 1, Math.floor((x - this._sy.getBoundingClientRect().left - this._pad) / this._w)));
      const menue = () => { this._schluck = true; st = null; tick('medium'); this._menue(); };
      k.addEventListener('pointerdown', (e) => { this._schluck = false; clearTimeout(lt); st = null; if (this._offen || e.button > 0 || e.composedPath().includes(this._ps)) return; const s = st = { x: e.clientX, y: e.clientY, id: e.pointerId, sy: e.composedPath().includes(this._sy) }; lt = setTimeout(() => { if (st === s && !s.z) menue(); }, 450); });
      k.addEventListener('pointermove', (e) => { if (!st || e.pointerId !== st.id) return; const d = e.clientX - st.x; if (!st.z) { if (Math.abs(d) < 7 && Math.abs(e.clientY - st.y) < 10) return; clearTimeout(lt); if (!st.sy) { st = null; return; } st.z = true; st.k = this._i; try { k.setPointerCapture(st.id); } catch (x) {} this._p.classList.add('zieht'); }
        const x = Math.max(this._r0, Math.min(this._r0 + (this._n - 1) * this._w, e.clientX - this._sy.getBoundingClientRect().left - this._kr / 2)); this._p.style.transform = `translate(${x}px, -50%) scale(1.08)`; const n = nah(e.clientX); if (n !== st.k) { st.k = n; tick(); [...this._sy.querySelectorAll('button')].forEach((b, i) => (i === n ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current'))); } });
      const los = (e) => { clearTimeout(lt); const s = st; st = null; if (!s || !s.z) return; this._p.classList.remove('zieht'); this._schluck = true; setTimeout(() => (this._schluck = false), 80); if (e.type === 'pointerup' && s.k !== this._a) this._geh(s.k); else this._an(this._a || 0); };
      k.addEventListener('pointerup', los); k.addEventListener('pointercancel', los); k.addEventListener('contextmenu', (e) => { e.preventDefault(); if (e.pointerType === 'mouse' || e.button === 2) { clearTimeout(lt); if (!this._offen) this._menue(); } }); }

    // ---- Menue (langer Druck): ersetzt Seitenleisten-Knopf und drei Punkte ----
    _menue() { const R = this._root, h = this._hass(), L = [], ev = (n) => R.dispatchEvent(new CustomEvent(n, { bubbles: true, composed: true, detail: {} })), fn = (n) => typeof R[n] === 'function';
      L.push(['mdi:bell-outline', 'Benachrichtigungen', () => ev('hass-show-notifications'), this._pt.classList.contains('da')], ['mdi:menu', 'Seitenleiste', () => ev('hass-toggle-menu')]);
      if (fn('_showQuickBar')) L.push(['mdi:magnify', 'Suche', () => R._showQuickBar()]);
      if (fn('_showVoiceCommandDialog') && h && h.config && (h.config.components || []).includes('conversation')) L.push(['mdi:comment-processing-outline', 'Assist', () => R._showVoiceCommandDialog()]);
      if (fn('_enableEditMode') && h && h.user && h.user.is_admin) L.push(['mdi:pencil', 'Bearbeiten', () => R._enableEditMode()]);
      this._mn.replaceChildren(...L.map(([i, t, f, u]) => { const b = document.createElement('button'), q = document.createElement('ha-icon'); q.icon = i; b.append(q, t); if (u) b.append(document.createElement('u')); b.addEventListener('click', () => { if (this._weg()) return; this._offen = false; this._zeig(); f(); }); return b; }));
      this._offen = true; this._zeig(); }
    _meldung() { const m = this._root.shadowRoot.querySelector('.toolbar ha-menu-button'), sr = m && m.shadowRoot, da = () => this._pt.classList.toggle('da', !!sr && !!sr.querySelector('.dot')); if (m !== this._mb) { if (this._mo) this._mo.disconnect(); this._mb = m; if (sr) { this._mo = new MutationObserver(da); this._mo.observe(sr, { childList: true, subtree: true }); } } da(); }

    // ---- Personen: auf dem iPhone in der Kapsel, sonst bleibt die eigene Karte stehen ----
    _personen() { const q = window.__personenKarte, da = !!(q && q.isConnected && q._c && !this._breit); versteck(da ? q : null);
      if (da && customElements.get('personen-leiste-card')) { if (this._pq !== q || !this._pe) { this._pq = q; this._pe = document.createElement('personen-leiste-card'); this._pe.setConfig({ ...q._c, stil: 'innen', ausrichtung: 'links', abstand_rechts: 0 }); this._ps.replaceChildren(this._pe); } if (q._h) this._pe.hass = q._h; }
      this._ob.classList.toggle('ohne', !da); }

    // ---- Live-Werte ----
    _hass() { const h = document.querySelector('home-assistant'); return this._h || (h && h.hass); }
    hass(h) { this._h = h; if (this._pe && !this._ob.classList.contains('ohne')) this._pe.hass = h; if (this._ber && this._ber.i >= 0) { this._werte(); if (this._lvNeu) this._zeig(); } }
    _darf(it) { const h = this._hass(), N = this._ber && this._ber.nutzer; if (!it.zugriff || !N) return true; const s = h.states['input_select.zugriff_' + it.zugriff]; return !!s && s.state.split('+').includes(N[h.user && h.user.id]); }
    _text(it, e) { const h = this._hass(), s = h.states[e || it.e]; if (!s || LEER.includes(s.state)) return null; const v = s.state, z = parseFloat(v), u = s.attributes.unit_of_measurement || '';
      if (it.nur && !it.nur.includes(v)) return null; if (it.min != null && !(z >= it.min)) return null; if (it.map && it.map[v] != null) return it.map[v];
      if (it.tage) { const t = this._tage(v); return t == null ? null : t === 0 ? 'heute' : t === 1 ? 'morgen' : t + ' Tage'; }
      if (it.zahl) { const m = /\d+/.exec(v); return m ? m[0] + (it.s || '') : v; }
      if (isNaN(z) || !/^-?[\d.]+$/.test(v)) return h.formatEntityState ? h.formatEntityState(s) : v;
      if (it.zeit) return z >= 60 ? Math.floor(z / 60) + ':' + String(Math.round(z % 60)).padStart(2, '0') + ' h' : Math.round(z) + ' min';
      if (u === 'W' && Math.abs(z) >= 1000) return zahl(z / 1000, 1) + ' kW'; const n = it.n != null ? it.n : u === '°C' ? 1 : 0; return (zahl(z, n) + (it.s != null ? it.s : u ? ' ' + u : '')).replace('-', '−'); }
    _tage(v) { const t = String(v).toLowerCase(), m = /(\d+)/.exec(t); return /heute/.test(t) ? 0 : /übermorgen/.test(t) ? 2 : /morgen/.test(t) ? 1 : m ? +m[1] : null; }
    _werte() { const d = this._ber, h = this._hass(); this._lvNeu = false; if (!d || !h) { this._L = []; return; } let L = d.i >= 0 ? (d.live || []).filter((it) => this._darf(it)).map((it) => ({ it, t: this._text(it) })).filter((x) => x.t != null) : [];
      if (L.length && L.every((x) => x.it.tage)) L.sort((a, b) => this._tage(h.states[a.it.e].state) - this._tage(h.states[b.it.e].state));
      const R = (d.laeuft || []).find((it) => { const s = h.states[it.e]; if (!s || LEER.includes(s.state) || !this._darf(it)) return false; return it.an ? it.an.includes(s.state) : it.nicht ? !it.nicht.includes(s.state) : parseFloat(s.state) >= (it.min || 1); });
      L = L.slice(0, R ? 2 : 3); if (R) { const q = h.states[R.ring || R.wert], p = q ? Math.max(0, Math.min(100, (parseFloat(q.state) || 0) / (R.max || 100) * 100)) : 0; L.push({ it: R, t: this._text({ zeit: R.zeit, n: R.n }, R.wert) || '', p }); }
      this._L = L; const key = d.name + '|' + L.map((x) => x.it.e + (x.p != null ? 'o' : '')).join('|'), F = (x) => { const s = h.states[x.it.e], f = (x.it.fw && s && x.it.fw[s.state]) || x.it.f; return FARBE[f] || f || '#fff'; };
      if (key !== this._lk) { const war = !!this._lk; this._lk = key; this._lvNeu = true;
        this._lv.replaceChildren(...L.map((x) => { const s = document.createElement('span'), b = document.createElement('b'), i = document.createElement('ha-icon'); i.icon = x.it.i || 'mdi:circle-small'; if (x.p != null) { const g = document.createElement('i'); g.innerHTML = '<svg viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="16"/><circle cx="18" cy="18" r="16" pathLength="100"/></svg>'; g.append(i); s.append(g); } else s.append(i); s.append(b); return s; }));
        const ruhig = matchMedia('(prefers-reduced-motion:reduce)').matches, r = window.scrollY < (this._ly || 0) ? -1 : 1; this._ly = window.scrollY;
        if (war && !ruhig) [...this._lv.children].forEach((s, i) => s.animate([{ opacity: 0, transform: `translateY(${r * 14}px) scale(.9)`, filter: 'blur(4px)' }, { opacity: 1, transform: 'none', filter: 'blur(0)' }], { duration: 420, delay: i * 50, fill: 'backwards', easing: 'cubic-bezier(.2,1.2,.4,1)' })); }
      [...this._lv.children].forEach((s, i) => { const x = L[i], b = s.querySelector('b'), c = F(x); if (s.style.color !== c) s.style.color = c; if (b.textContent !== x.t && b.dataset.t !== x.t) { b.dataset.t = x.t; const rz = !this._lvNeu && window.__rolle ? window.__rolle(b) : null; b.textContent = x.t; if (rz) rz(); if (!this._lvNeu) this._lvNeu = true; } const q = s.querySelectorAll('circle')[1]; if (q) q.style.strokeDasharray = `${x.p} 100`; });
      this._lv.setAttribute('aria-label', d.name + ': ' + L.map((x) => x.t).join(', ') + '. Seiten zeigen'); }

    // ---- Lage ----
    platz() { const hd = this.parentElement, tb = hd && hd.querySelector('.toolbar'); if (!tb || this.hidden || !this._n) return; const H = hd.getBoundingClientRect(), t = tb.getBoundingClientRect(); if (!t.width) return; this._W = H.width;
      const oben = Math.round(t.top - H.top + (t.height - HOCH) / 2) + 'px'; if (this.style.top !== oben) this.style.top = oben;
      const rest = this._breit ? 999 : H.width - 16 - (this._ob.classList.contains('ohne') ? 0 : this._ps.offsetWidth + 23), w = Math.max(28, Math.min(this._breit ? 44 : 40, Math.floor((rest - 6) / this._n)));
      if (w !== this._w) { this._w = w; const kr = this._kr = Math.min(40, w), rd = (HOCH - kr) / 2; this._pad = Math.max(0, rd - (w - kr) / 2); this._r0 = this._pad + (w - kr) / 2; this._sy.style.padding = `0 ${this._pad}px`; [...this._sy.querySelectorAll('button')].forEach((b) => (b.style.width = w + 'px')); this._p.style.width = this._p.style.height = kr + 'px'; this._an(this._i); }
      this._zeig(); }
    _zeig() { if (!this._n || !this._w) return; const br = this._breit, W = this._W || innerWidth, live = this._klein && this._L.length > 0 && !!this._ber && this._ber.i >= 0, haus = br ? this._r : this._k; if (this._lv.parentNode !== haus) haus.append(this._lv);
      const z = this._offen ? this._mn : live && !br ? this._lv : this._ob; [this._ob, this._mn].forEach((x) => x.classList.toggle('weg', x !== z)); this._lv.classList.toggle('weg', br ? false : z !== this._lv); this._lv.style.minWidth = '';
      const ob = this._ob.offsetWidth, lb = this._lv.offsetWidth; let w = this._offen ? 236 : z === this._lv ? Math.min(W - 16, Math.max(lb, Math.min(300, W - 16))) : ob; w = Math.ceil(w); if (z === this._lv) this._lv.style.minWidth = w + 'px';
      const x = br ? 12 : Math.round((W - w) / 2), h = this._offen ? this._mn.offsetHeight : HOCH; Object.assign(this._k.style, { width: w + 'px', height: h + 'px', left: x + 'px' }); this._k.classList.toggle('offen', this._offen); this._pt.style.left = x + 3 + 'px'; this._pt.style.visibility = this._offen ? 'hidden' : '';
      if (br) { this._r.style.width = Math.ceil(lb) + 'px'; const pr = window.__personenKapsel && window.__personenKapsel(), ende = Math.max(pr && pr.width ? pr.right : 0, window.__akutPille || 0); this._r.classList.toggle('zu', !live || W - 12 - lb < ende + 8); } else this._r.classList.add('zu'); }
    rechts() { return this.hidden || !this._w || !this.isConnected ? 0 : Math.round(this.getBoundingClientRect().left + 12 + this._n * this._w + 2 * this._pad); }
  }
  customElements.define('kopf-leiste', KopfLeiste);

  let akt = null; const gilt = () => PFADE.test(location.pathname);
  const bau = (root) => {
    const sr = root.shadowRoot, hd = sr && sr.querySelector('.header'), tb = hd && hd.querySelector('.toolbar'); if (!tb) return;
    let el = hd.querySelector(':scope > kopf-leiste'); const aus = () => { hd.classList.remove('kl', 'mk'); if (el) el.hidden = true; versteck(null); };
    if (!gilt() || root.hasAttribute('embedded') || hd.closest('.edit-mode')) return aus();
    const tg = tb.querySelector('ha-tab-group'), T = tg ? [...tg.querySelectorAll('ha-tab-group-tab')].filter((t) => !t.classList.contains('hide-tab')) : [];
    if (!T.length && !tb.querySelector('.main-title')) return aus();
    if (!sr.getElementById('kl-stil')) { const s = document.createElement('style'); s.id = 'kl-stil'; s.textContent = KOPF; sr.append(s); }
    if (T.length) { if (!el) { el = document.createElement('kopf-leiste'); hd.append(el); } el.hidden = false; akt = el; el.reiter(T, root); } else if (el) el.hidden = true; // Unteransicht: Zurueck-Pfeil, Titel und Punkte von HA, nur in Glas
    hd.classList.add('kl'); hd.classList.toggle('mk', T.length > 0);
  };
  const sicher = (r) => { try { bau(r); } catch (x) { console.warn('kopf-leiste', x); const h = r.shadowRoot && r.shadowRoot.querySelector('.header'); if (h) { h.classList.remove('kl', 'mk'); const e = h.querySelector(':scope > kopf-leiste'); if (e) e.hidden = true; } versteck(null); } };
  window.__kopfLeiste = { gilt: () => gilt(), rechts: () => (akt ? akt.rechts() : 0), hass: (h) => { if (akt && akt.isConnected && !akt.hidden) try { akt.hass(h); } catch (x) { console.warn('kopf-leiste', x); } } };
  customElements.whenDefined('hui-root').then(() => {
    const P = customElements.get('hui-root').prototype, u = P.updated; P.updated = function (c) { if (u) u.call(this, c); sicher(this); };
    const q = [document.querySelector('home-assistant')]; let n = 0; while (q.length && n++ < 4000) { const e = q.shift(); if (!e) continue; if (e.localName === 'hui-root') { sicher(e); break; } if (e.shadowRoot) q.push(...e.shadowRoot.children); q.push(...e.children); } // schon da
  });
})();
