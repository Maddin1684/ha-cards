// kopf-leiste v4.0 (28.12.2026): auch auf iPad/Desktop genau so breit wie der Bereichsname, gleiche weiche Bewegung wie am iPhone
// kopf-leiste v3.9 (28.12.2026): iPhone – Kapsel beim Scrollen genau so breit wie der Bereichsname; Name und Breite wechseln erst, wenn es langsam laeuft oder steht (nicht mitten im Schwung), ohne Weichzeichnen und Nachfedern
// kopf-leiste v3.8 (28.12.2026): iPhone – beim Runterscrollen steht der Bereichsname statt der Seiten (ersetzt die Daumen-Kapsel der schnellwahl-card); aufgeklappt stehen oben die Seiten und darunter alle Bereiche. Mit Hinweis bleibt ein Raster-Symbol neben den Personen.
// kopf-leiste v3.7 (28.12.2026): iPad – Bereichsname steht immer da (auch „Start“), feste Breite, nichts waechst beim Scrollen; Auswahl-Kreis mit 5 px Rand rundum, im aufgeklappten Raster buendig mit den Kacheln
// kopf-leiste v3.6 (28.12.2026): iPad – Seiten wieder links im runden Ende, Bereichsauswahl zwischen Seiten und Personen; ganz oben nur Raster-Symbol, beim Scrollen waechst der Bereichsname heraus (feste Breite); Hinweis ersetzt den ganzen linken Teil
// kopf-leiste v3.5 (28.12.2026): iPad/Desktop – Bereichsauswahl der schnellwahl-card (pille_pos: kopf) links in der Kapsel, Raster waechst aus ihr heraus; Glas ueberall dunkler
// kopf-leiste v3.4 (28.12.2026): Bestaetigen als kleine Pillen linksbuendig (Symbol + Text in einer Zeile, 36 px)
// kopf-leiste v3.3 (28.12.2026): Bestaetigen mit kleinen runden Symbol-Knoepfen (36 px, Text darunter, Hauptknopf zart gruen); „Erinnern“ klappt die Zeiten auf; liste: true = Zeilen mit vollem Text (Alarm)
// kopf-leiste v3.2 (28.12.2026): iPad/Desktop wie iPhone – eine Kapsel mittig mit Seiten, Personen und Akuthinweisen (hoechstens 440 px breit); gesehene, noch offene Hinweise (leise) ohne Leuchten und Farbschein; Zeile „Erinnern in“ (erinnern: [Minuten])
// kopf-leiste v3.1 (28.12.2026): Symbole enger, Kapsel auf dem iPhone nur so breit wie ihr Inhalt (mittig); fuer einen Hinweis waechst sie auf die volle Breite
// kopf-leiste v3.0 (28.12.2026): Akuthinweise in der Kapsel statt Live-Werten. iPhone: Kapsel ueber die ganze Breite, Personen immer rechts; ganz oben leuchtet sie leise in der Farbe des Hinweises (Licht dahinter),
//   beim Runterscrollen (Dringendes sofort) steht der Hinweis links statt der Seiten, weitere schauen als Stapel darunter hervor. Antippen klappt auf (Bestaetigen, Zur Karte, Spaeter), Kamera oeffnet das Livebild. Die Hinweise liefert die akuthinweis-card.
//   Auswahl ziehen wechselt die Seite, langer Druck (oder Rechtsklick) oeffnet das Menue; HA-Knoepfe links/rechts sind dafuer weg. iPad/Desktop: nur Seiten, Hinweise zeigt dort die Pille der akuthinweis-card.
// kopf-leiste v1.1 (28.12.2026): Auswahl als echter Kreis mit gleichem Rand rundum
// kopf-leiste v1.0 (28.12.2026): Kopfzeile von HA als schwebendes Glas (Uebersicht + iPad).
// Baut nichts von HA um: liest die Reiter aus hui-root, versteckt sie und klickt sie an. Findet es sie nicht (HA-Update) oder ist der Bearbeitungsmodus an, bleibt die normale Kopfzeile.
(() => {
  if (window.__kopfLeiste) return;
  const PFADE = /^\/(lovelace|dashboard-ipad)(\/|$)/, HOCH = 46, GLAS = 'background:rgba(38,32,70,.62);-webkit-backdrop-filter:blur(18px) saturate(1.5);backdrop-filter:blur(18px) saturate(1.5);box-shadow:inset 0 .5px 0 rgba(255,255,255,.22),0 6px 20px rgba(0,0,0,.25);';
  const FEDER = 'cubic-bezier(.3,1.25,.4,1)', WEICH = 'cubic-bezier(.32,.72,0,1)', MAX = 440, MAXA = 620;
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
    .k { contain:layout style; } .k.sanft { transition:width .42s ${WEICH}, height .42s ${WEICH}, left .42s ${WEICH}, background-color .3s; }
    .k.sanft .zs { transition:width .42s ${WEICH}, left .42s ${WEICH}, opacity .25s, filter .25s, transform .4s ${WEICH}; }
    .k.start { transition:none; } .k.offen { background-color:rgba(44,37,80,.93); border-radius:28px; }
    .k.s1 { box-shadow:inset 0 .5px 0 rgba(255,255,255,.22), 0 14px 0 -8px rgba(128,117,184,.78), 0 6px 20px rgba(0,0,0,.25); } .k.s2 { box-shadow:inset 0 .5px 0 rgba(255,255,255,.22), 0 14px 0 -8px rgba(128,117,184,.78), 0 24px 0 -13px rgba(100,89,152,.72), 0 6px 20px rgba(0,0,0,.25); }
    .k::before { content:''; position:absolute; inset:0; pointer-events:none; opacity:0; transition:opacity .4s; background:radial-gradient(130% 92px at 0 0, var(--c, transparent), transparent 74%); } .k.mel::before { opacity:.36; }
    .gw { position:absolute; top:0; left:12px; height:${HOCH}px; border-radius:${HOCH / 2}px; background:var(--c, transparent); filter:blur(6px); opacity:0; transition:opacity .6s, width .5s ${FEDER}, left .5s ${FEDER}; pointer-events:none; } .gw.an { opacity:var(--st, .6); animation:kl-atem 4s ease-in-out infinite; } @keyframes kl-atem { 50% { opacity:calc(var(--st, .6) * .55); } }
    .ob { transition:left .5s ${FEDER}, opacity .25s, filter .25s, transform .4s ${WEICH} !important; }
    .x { position:absolute; top:0; left:0; height:${HOCH}px; display:flex; align-items:center; transform-origin:left center; transition:opacity .25s, filter .25s, transform .4s ${WEICH}; }
    .x.weg { opacity:0; filter:blur(6px); transform:scale(.88); pointer-events:none; visibility:hidden; transition:opacity .2s, filter .2s, transform .3s, visibility 0s .25s; }
    .sy { position:relative; display:flex; align-items:center; height:100%; box-sizing:border-box; }
    .p { position:absolute; top:50%; left:0; border-radius:50%; background:var(--auswahl-pille, rgba(255,255,255,.2)); transition:transform .5s ${FEDER}; } .p.zieht { transition:none; background:rgba(255,255,255,.3); }
    button { all:unset; position:relative; box-sizing:border-box; display:flex; align-items:center; justify-content:center; cursor:pointer; color:#fff; }
    button:focus-visible { outline:2px solid #fff; outline-offset:-3px; border-radius:20px; }
    .sy button { height:40px; opacity:.78; transition:opacity .3s; } .sy button[aria-current=page] { opacity:1; }
    ha-icon { --mdc-icon-size:22px; width:22px; height:22px; display:flex; flex:none; }
    .zs { gap:8px; padding:0 8px 0 11px; font-size:15px; font-weight:600; justify-content:center; white-space:nowrap; box-sizing:border-box; overflow:hidden; transition:width .5s ${FEDER}, left .5s ${FEDER}, opacity .25s, filter .25s, transform .4s ${WEICH}; } .zs[hidden] { display:none; } .zs.erst { justify-content:flex-start; padding-left:15px; } .zs.erst::after { display:none; } .zs.nur { padding:0; gap:0; } .zs.nur span, .zs.nur .pf { display:none; } .zs.nur ha-icon { --mdc-icon-size:21px; width:21px; height:21px; opacity:.85; } .zs ha-icon { --mdc-icon-size:19px; width:19px; height:19px; } .zs .pf { --mdc-icon-size:17px; width:17px; height:17px; opacity:.7; transition:transform .4s ${FEDER}; } .zs[aria-expanded=true] .pf { transform:rotate(180deg); } .zs::after { content:''; position:absolute; left:0; top:12px; width:1px; height:22px; background:rgba(255,255,255,.22); }
    .pe { left:auto; right:0; transform-origin:right center; } .tr { width:1px; height:22px; margin:0 8px 0 5px; background:rgba(255,255,255,.22); } .ps { display:flex; margin-right:13px; } .pe.ohne { display:none; }
    .hi { justify-content:flex-start; gap:11px; padding:0 8px 0 12px; } .hi .t { min-width:0; } .hi b, .hi small { display:block; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; line-height:1.22; } .hi b { font-size:14px; font-weight:600; } .hi small { font-size:12px; color:#d3d3d3; } .hi small:empty { display:none; }
    .hi .s { flex:none; display:grid; place-items:center; width:24px; height:36px; } .hi .s img { width:36px; height:36px; box-sizing:border-box; border-radius:50%; object-fit:cover; border:1.5px solid var(--c); margin-left:-2px; } .hi .s.bild { width:34px; margin-left:-6px; }
    .au { top:${HOCH}px; left:0; height:auto; display:block; padding:4px 4px 6px; box-sizing:border-box; max-height:calc(100vh - 190px); overflow-y:auto; overscroll-behavior:contain; touch-action:pan-y; } .au p { margin:6px 12px 12px; font-size:14px; line-height:1.4; color:#e4e0f2; } .au p:empty { display:none; }
    .bt { display:flex; flex-wrap:wrap; gap:8px 6px; padding:4px 8px 10px; } .bt button { height:36px; gap:6px; padding:0 11px 0 9px; border-radius:18px; background:rgba(118,118,128,.3); font-size:14px; white-space:nowrap; transition:background .25s; } .bt button::after { content:''; position:absolute; inset:-4px; } .bt i { display:flex; } .bt ha-icon, .ls ha-icon { --mdc-icon-size:18px; width:18px; height:18px; }
    .bt .pri { background:rgba(48,209,88,.24); color:#30d158; } .bt button:active, .bt [aria-expanded=true] { background:rgba(255,255,255,.3); }
    .ls { margin:2px 8px 8px; border-radius:18px; overflow:hidden; background:rgba(118,118,128,.2); } .ls button { width:100%; min-height:44px; padding:0 13px; justify-content:space-between; gap:12px; font-size:14px; text-align:left; } .ls button + button { border-top:.5px solid rgba(255,255,255,.14); } .ls ha-icon { opacity:.75; } .ls .pri { color:#30d158; }
    .er { display:none; align-items:center; gap:8px; padding:0 10px 10px 12px; font-size:13px; color:#d3d3d3; } .er.an { display:flex; } .er button { min-width:42px; height:34px; padding:0 8px; border-radius:17px; background:rgba(118,118,128,.3); font-size:14px; font-weight:600; } .er button::after { content:''; position:absolute; inset:-5px -4px; }
    .we { border-top:1px solid rgba(255,255,255,.14); margin:2px 8px 0; padding-top:3px; } .we button { justify-content:flex-start; gap:12px; width:100%; min-height:48px; padding:0 4px; } .we b, .we small { display:block; font-size:14px; line-height:1.25; font-weight:600; } .we small { font-size:12px; font-weight:400; color:#d3d3d3; }
    .mn { width:236px; height:auto; flex-direction:column; align-items:stretch; padding:7px; box-sizing:border-box; } .mn button { justify-content:flex-start; gap:12px; height:46px; padding:0 12px; border-radius:21px; font-size:15px; } .mn button:active { background:rgba(255,255,255,.16); } .mn u { margin-left:auto; width:10px; height:10px; border-radius:50%; background:#f56300; }
    @media (prefers-reduced-motion:reduce) { .k, .x, .p, .gw { transition-duration:.01s !important; } .gw.an { animation:none; } }`;
  const tick = (d) => dispatchEvent(new CustomEvent('haptic', { detail: d || 'selection' }));
  const el = (t, k, x) => { const e = document.createElement(t); if (k) e.className = k; if (x != null) e.textContent = x; return e; }, bildchen = (i, c) => { const q = document.createElement('ha-icon'); q.icon = i; if (c) q.style.color = c; return q; };

  // eigene Personen-Karte samt fixiertem Rahmen (liegt ueber allem und wuerde sonst Tipps schlucken) aus- bzw. wieder einblenden
  let weg = null; const versteck = (q) => { let el = q; if (q) { el = q; for (let e = q, i = 0; e && i < 10; i++) { if (e.nodeType === 1 && getComputedStyle(e).position === 'fixed') { el = e; break; } e = e.assignedSlot || e.parentNode || e.host; if (e && e.nodeType === 11) e = e.host; } }
    if (weg && weg !== el) { weg.style.removeProperty('visibility'); weg = null; } if (el && weg !== el) { weg = el; el.style.setProperty('visibility', 'hidden', 'important'); } };

  class KopfLeiste extends HTMLElement {
    constructor() { super(); this.attachShadow({ mode: 'open' }).innerHTML = `<style>${CSS}</style><div class="gw"></div><div class="k start" role="navigation" aria-label="Seiten"><button class="x zs" hidden aria-label="Bereich waehlen" aria-expanded="false"><ha-icon></ha-icon><span></span><ha-icon class="pf" icon="mdi:chevron-down"></ha-icon></button><div class="x ob"><div class="sy"><span class="p"></span></div></div><button class="x hi weg"></button><div class="x pe ohne"><span class="tr"></span><div class="ps"></div></div><div class="x au weg"></div><div class="x mn weg"></div></div>`;
      const $ = (q) => this.shadowRoot.querySelector(q); this._k = $('.k'); this._gw = $('.gw'); this._zs = $('.zs'); this._ob = $('.ob'); this._sy = $('.sy'); this._p = $('.p'); this._pk = $('.pe'); this._ps = $('.ps'); this._hi = $('.hi'); this._au = $('.au'); this._mn = $('.mn');
      Object.assign(this, { _sig: '', _n: 0, _i: 0, _w: 0, _alt: 0, _klein: false, _offen: false, _auf: false, _H: [], _hk: '', _ak: '', _fertig: '', _zw: 0 });
      this._zs.addEventListener('click', () => { if (this._weg() || !this._az) return; this._auf = false; this._az.auf(); });
      this._scroll = () => { const y = window.scrollY, a = this._alt; const jt = performance.now(), dt = jt - (this._st || 0); if (dt > 0) this._v = dt > 150 ? 0 : Math.abs(y - (this._sy0 || 0)) / dt; this._st = jt; this._sy0 = y; if (this._zt) { clearTimeout(this._zt); this._zt = setTimeout(this._zsJetzt, 120); } if (Date.now() < (this._sp || 0)) { this._alt = y; return; } let k = this._klein; if (y < 40) k = false; else if (y > a + 6) k = true; else if (y < a - 40) k = false; if (y > a + 6 || y < a - 40 || y < 40) this._alt = y; if (k !== this._klein) { this._klein = k; this._offen = false; this._zeig(); } };
      this._zsJetzt = () => { this._zt = 0; this._zsZeig(); };
      this._neu = () => { this._personen(); this._w = 0; this.platz(); };
      this._aussen = (e) => { if ((this._offen || this._auf) && !e.composedPath().includes(this._k)) { this._offen = this._auf = false; this._zeig(); } };
      this._hi.addEventListener('click', () => { if (this._weg()) return; const h = this._H[0]; if (!h || this._fertig) return; tick(); if (h.kam) { h.tu('kam'); return; } this._auf = !this._auf; this._zeig(); });
      this._ziehen(); }
    connectedCallback() { addEventListener('scroll', this._scroll, { passive: true }); addEventListener('resize', this._neu); addEventListener('personen-kapsel', this._neu); addEventListener('pointerdown', this._aussen, true); [150, 600, 2000].forEach((t) => setTimeout(() => this.isConnected && this._neu(), t)); setTimeout(() => this._k.classList.remove('start'), 700); }
    disconnectedCallback() { removeEventListener('scroll', this._scroll); removeEventListener('resize', this._neu); removeEventListener('personen-kapsel', this._neu); removeEventListener('pointerdown', this._aussen, true); clearTimeout(this._ft); this._fertig = ''; if (this._mo) { this._mo.disconnect(); this._mb = null; } }
    _weg() { const w = this._schluck; this._schluck = false; return w; } // Klick nach Ziehen/langem Druck schlucken

    // ---- Seiten ----
    reiter(T, root) { this._root = root; const sig = T.map((t) => { const i = t.querySelector('ha-icon'); return t.getAttribute('panel') + '|' + ((i && i.icon) || '') + '|' + (t.getAttribute('aria-label') || t.textContent.trim()); }).join('§'); this._T = T;
      if (sig !== this._sig) { this._sig = sig; this._n = T.length; [...this._sy.querySelectorAll('button')].forEach((b) => b.remove());
        T.forEach((t, k) => { const q = t.querySelector('ha-icon'), b = document.createElement('button'), i = document.createElement('ha-icon'); i.icon = (q && q.icon) || 'mdi:view-dashboard-outline'; b.setAttribute('aria-label', t.getAttribute('aria-label') || t.textContent.trim() || 'Seite'); b.append(i); b.addEventListener('click', () => { if (!this._weg()) this._geh(k); }); this._sy.append(b); }); this._w = 0; }
      const a = T.findIndex((t) => t.active || t.hasAttribute('active')); if (a >= 0 && a !== this._a) { if (this._a != null) { this._klein = this._offen = this._auf = false; this._alt = 0; } this._a = a; this._an(a); }
      this._meldung(); this._personen(); this.platz(); }
    _geh(k) { const z = this._T[k]; if (this._rh && this._az) this._az.zu(); if (!z || k === this._a) { this._an(this._a || 0); window.scrollTo({ top: 0, behavior: 'smooth' }); return; } tick(); this._an(k); z.click(); }
    _an(k) { this._i = k; [...this._sy.querySelectorAll('button')].forEach((b, i) => (i === k ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current'))); this._p.style.transform = `translate(${this._r0 + k * this._w}px, -50%)`; }
    _ziehen() { let st = null, lt = 0; const k = this._k;
      const nah = (x) => Math.max(0, Math.min(this._n - 1, Math.floor((x - this._sy.getBoundingClientRect().left - this._pad) / this._w)));
      const menue = () => { this._schluck = true; st = null; tick('medium'); this._menue(); };
      k.addEventListener('pointerdown', (e) => { this._schluck = false; clearTimeout(lt); st = null; if (this._offen || this._auf || e.button > 0 || e.composedPath().includes(this._ps)) { if (this._rh && this._az && e.composedPath().includes(this._ps)) this._az.zu(); return; } const s = st = { x: e.clientX, y: e.clientY, id: e.pointerId, sy: e.composedPath().includes(this._sy) }; lt = setTimeout(() => { if (st === s && !s.z) menue(); }, 450); });
      k.addEventListener('pointermove', (e) => { if (!st || e.pointerId !== st.id) return; const d = e.clientX - st.x; if (!st.z) { if (Math.abs(d) < 7 && Math.abs(e.clientY - st.y) < 10) return; clearTimeout(lt); if (!st.sy) { st = null; return; } st.z = true; st.k = this._i; try { k.setPointerCapture(st.id); } catch (x) {} this._p.classList.add('zieht'); }
        const x = Math.max(this._r0, Math.min(this._r0 + (this._n - 1) * this._w, e.clientX - this._sy.getBoundingClientRect().left - this._kr / 2)); this._p.style.transform = `translate(${x}px, -50%) scale(1.08)`; const n = nah(e.clientX); if (n !== st.k) { st.k = n; tick(); [...this._sy.querySelectorAll('button')].forEach((b, i) => (i === n ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current'))); } });
      const los = (e) => { clearTimeout(lt); const s = st; st = null; if (!s || !s.z) return; this._p.classList.remove('zieht'); this._schluck = true; setTimeout(() => (this._schluck = false), 80); if (e.type === 'pointerup' && s.k !== this._a) this._geh(s.k); else this._an(this._a || 0); };
      k.addEventListener('pointerup', los); k.addEventListener('pointercancel', los); k.addEventListener('contextmenu', (e) => { e.preventDefault(); if (e.pointerType === 'mouse' || e.button === 2) { clearTimeout(lt); if (!this._offen && !this._auf) this._menue(); } }); }

    // ---- Menue (langer Druck): ersetzt Seitenleisten-Knopf und drei Punkte ----
    _menue() { const R = this._root, h = this._hass(), L = [], ev = (n) => R.dispatchEvent(new CustomEvent(n, { bubbles: true, composed: true, detail: {} })), fn = (n) => typeof R[n] === 'function';
      L.push(['mdi:bell-outline', 'Benachrichtigungen', () => ev('hass-show-notifications'), this._neues], ['mdi:menu', 'Seitenleiste', () => ev('hass-toggle-menu')]);
      if (fn('_showQuickBar')) L.push(['mdi:magnify', 'Suche', () => R._showQuickBar()]);
      if (fn('_showVoiceCommandDialog') && h && h.config && (h.config.components || []).includes('conversation')) L.push(['mdi:comment-processing-outline', 'Assist', () => R._showVoiceCommandDialog()]);
      if (fn('_enableEditMode') && h && h.user && h.user.is_admin) L.push(['mdi:pencil', 'Bearbeiten', () => R._enableEditMode()]);
      this._mn.replaceChildren(...L.map(([i, t, f, u]) => { const b = document.createElement('button'), q = document.createElement('ha-icon'); q.icon = i; b.append(q, t); if (u) b.append(document.createElement('u')); b.addEventListener('click', () => { if (this._weg()) return; this._offen = false; this._zeig(); f(); }); return b; }));
      this._offen = true; this._zeig(); }
    _meldung() { const m = this._root.shadowRoot.querySelector('.toolbar ha-menu-button'), sr = m && m.shadowRoot, da = () => { this._neues = !!sr && !!sr.querySelector('.dot'); }; if (m !== this._mb) { if (this._mo) this._mo.disconnect(); this._mb = m; if (sr) { this._mo = new MutationObserver(da); this._mo.observe(sr, { childList: true, subtree: true }); } } da(); }

    // ---- Personen: auf dem iPhone in der Kapsel, sonst bleibt die eigene Karte stehen ----
    _personen() { const q = window.__personenKarte, hier = !!(q && q.isConnected && q._c); if (hier) this._pc = q._c; const da = !!this._pc; versteck(hier && da ? q : null); // auf Seiten ohne eigene Personen-Karte bleiben sie in der Kapsel stehen
      if (da && customElements.get('personen-leiste-card')) { if (this._pq !== this._pc || !this._pe) { this._pq = this._pc; this._pe = document.createElement('personen-leiste-card'); this._pe.setConfig({ ...this._pc, stil: 'innen', ausrichtung: 'links', abstand_rechts: 0 }); this._ps.replaceChildren(this._pe); } const ha = document.querySelector('home-assistant'), h = (ha && ha.hass) || (hier && q._h); if (h) this._pe.hass = h; }
      this._pk.classList.toggle('ohne', !da); }

    _hass() { const h = document.querySelector('home-assistant'); return this._h || (h && h.hass); }
    hass(h) { this._h = h; if (this._pe && !this._pk.classList.contains('ohne')) this._pe.hass = h; }

    // ---- Akuthinweise : {id, c, i, t, s, p, so (sofort), leise (gesehen, noch offen), erinnern: [Min.], kam, bild(), knoepfe: [[Text, Art, Nr, Symbol]], tu(Art, Nr, letzter)} nach Rang ----
    // Bereichsauswahl (schnellwahl-card): d = {name, icon, namen: [..], auf()} oder null; liefert true, wenn sie in der Kapsel steht
    auswahl(q, d) { if (!d) { if (this._azq === q) { this._az = this._azq = null; this._rh = 0; this._zsZeig(); } return false; } if (!this.nimmt() || (this._W || 0) < 320) { if (this._az) { this._az = null; this._zsZeig(); } return false; } const neu = !this._az; this._azq = q; this._az = d;
      const k = d.name + '|' + d.icon + '|' + d.namen.length; if (neu || k !== this._azk) { this._azk = k; if (!neu && this._v > 1.2) { clearTimeout(this._zt); this._zt = setTimeout(this._zsJetzt, 120); } else if (!this._zt) this._zsZeig(); } return true; }
    _zsZeig() { const d = this._az, Z = this._zs, war = this._zw; Z.hidden = !d; if (d) { const cv = this._cv || (this._cv = document.createElement('canvas').getContext('2d')); cv.font = '600 15px ' + getComputedStyle(Z).fontFamily; const b = Math.min(130, cv.measureText(d.name).width); this._zw = Math.ceil(b + 15 + 19 + 8 + 8 + 17 + 9); // genau so breit wie der Name
        this._zic = d.icon; const t = Z.querySelector('span'); if (t.textContent !== d.name) { const da = t.textContent && !Z.classList.contains('weg') && !Z.classList.contains('nur'); t.textContent = d.name; if (da && !matchMedia('(prefers-reduced-motion:reduce)').matches) [t, Z.firstElementChild].forEach((e) => e.animate([{ opacity: 0, transform: 'translateY(7px)' }, { opacity: 1, transform: 'none' }], { duration: 300, easing: 'cubic-bezier(.2,1.1,.4,1)' })); } } else this._zw = 0;
      if (!war !== !this._zw) { this._w = 0; this.platz(); } else this._zeig(); }
    sprung(unten) { this._sp = Date.now() + 1100; this._klein = unten; this._zeig(); } // nach der Auswahl eines Bereichs dessen Namen zeigen, auch wenn es nach oben geht
    raster(h, b) { this._rh = h; this._rb = b; this._zs.setAttribute('aria-expanded', !!h); if (h) this._offen = this._auf = false; this._zsZeig(); this._zeig(); const r = this.getBoundingClientRect(); return { oben: Math.round(r.top) + HOCH, mitte: Math.round(r.left + r.width / 2) }; } // Raster der Schnellwahl liegt ueber der aufgewachsenen Kapsel
    nimmt() { return !this.hidden && this.isConnected && this._n > 0 && this._w > 0; }
    hinweise(L, q) { if (this._hq && this._hq !== q && !L.length) return; this._hq = L.length ? q : null; const v = this._vor && L.findIndex((h) => h.id === this._vor); if (v > 0) L = [L[v], ...L.slice(0, v), ...L.slice(v + 1)]; if (!L.length) this._auf = false; if (!L.length && !this._H.length) return; this._H = L; this._zeig(); }
    _text(h) { const f = this._fertig, k = f ? 'f' + f : h.id, H = this._hi; if (k !== this._hk) { const war = this._hk; this._hk = k; const s = el('span', 's'), t = el('span', 't'), src = !f && h.kam && h.bild ? h.bild() : ''; if (src) { const im = el('img'); im.alt = ''; im.src = src; im.onerror = () => { s.className = 's'; s.replaceChildren(bildchen(h.i, h.c)); }; s.classList.add('bild'); s.append(im); } else s.append(bildchen(f ? 'mdi:check' : h.i, f ? '#30d158' : h.c)); t.append(el('b'), el('small')); H.replaceChildren(s, t);
        if (war && !this._hi.classList.contains('weg') && !matchMedia('(prefers-reduced-motion:reduce)').matches) [s, t].forEach((x) => x.animate([{ opacity: 0, transform: 'translateY(12px) scale(.94)', filter: 'blur(4px)' }, { opacity: 1, transform: 'none', filter: 'blur(0)' }], { duration: 420, easing: 'cubic-bezier(.2,1.2,.4,1)' })); }
      const b = H.querySelector('b'), m = H.querySelector('small'), x = f || h.t, y = f ? '' : h.s || ''; if (b.textContent !== x) b.textContent = x; if (m.textContent !== y) m.textContent = y; H.setAttribute('aria-label', f || `Hinweis: ${x}, ${y}${this._H.length > 1 ? `, ${this._H.length} Hinweise` : ''}`); H.setAttribute('aria-expanded', this._auf); }
    _auszug() { const L = this._H, k = L.map((h) => h.id + (h.leise ? '~' : '')).join('§'); if (k === this._ak) return; this._ak = k; const h = L[0], A = [el('p', '', h.p || '')], bt = el('div', h.liste ? 'ls' : 'bt'), rund = (t, sy, k) => { const b = el('button', k); if (h.liste) { b.append(el('span', '', t), bildchen(sy)); return b; } const r = el('i'); r.append(bildchen(sy)); b.append(r, el('span', '', t)); return b; };
      const knopf = (b, art, nr) => { b.addEventListener('click', () => { tick('light'); const rest = this._H.filter((x) => x !== h && x.id !== h.id), neu = rest.some((x) => !x.leise), txt = h.tu(art, nr, !neu); this._vor = null; this._H = rest; if (neu && this._auf && art !== 'karte') { this._zeig(); return; } this._auf = false; this._fertig = txt || 'Erledigt'; clearTimeout(this._ft); this._ft = setTimeout(() => { this._fertig = ''; this._zeig(); }, 1400); this._zeig(); }); return b; };
      h.knoepfe.forEach(([t, art, nr, sy], i) => bt.append(knopf(rund(t, sy || 'mdi:check', i || h.leise ? '' : 'pri'), art, nr))); A.push(bt);
      if (h.erinnern) { const e = el('div', 'er'), a = rund('Erinnern', 'mdi:bell-ring-outline', ''); a.setAttribute('aria-expanded', 'false'); a.addEventListener('click', () => { tick(); a.setAttribute('aria-expanded', String(e.classList.toggle('an'))); this._zeig(); }); bt.append(a); e.append(el('span', '', 'in')); h.erinnern.forEach((m) => { const b = knopf(el('button', '', String(m)), 'erinnern', m); b.setAttribute('aria-label', `In ${m} Minuten erinnern`); e.append(b); }); e.append(el('span', '', 'Min.')); A.push(e); }
      if (L.length > 1) { const w = el('div', 'we'); L.slice(1).forEach((x) => { const b = el('button'), t = el('span'); t.append(el('b', '', x.t), el('small', '', x.s || '')); b.append(bildchen(x.i, x.c), t); b.addEventListener('click', () => { tick(); if (x.kam) { this._auf = false; x.tu('kam'); return; } this._vor = x.id; this._H = [x, ...this._H.filter((y) => y.id !== x.id)]; this._zeig(); }); w.append(b); }); A.push(w); }
      this._au.replaceChildren(...A); this._au.scrollTop = 0; }

    // ---- Lage ----
    platz() { const hd = this.parentElement, tb = hd && hd.querySelector('.toolbar'); if (!tb || this.hidden || !this._n) return; const H = hd.getBoundingClientRect(), t = tb.getBoundingClientRect(); if (!t.width) return; this._W = H.width;
      const oben = Math.round(t.top - H.top + (t.height - HOCH) / 2) + 'px'; if (this.style.top !== oben) this.style.top = oben;
      const rest = Math.min(H.width - 24, this._zw && H.width >= 640 ? MAXA : MAX) - (H.width >= 640 ? this._zw : 0) - this._pk.offsetWidth, w = Math.max(28, Math.min(36, Math.floor((rest - 6) / this._n)));
      if (w !== this._w) { this._w = w; const kr = this._kr = H.width >= 640 ? w : Math.min(40, w + 4), rd = (HOCH - kr) / 2; this._pad = Math.max(0, rd - (w - kr) / 2); this._r0 = this._pad + (w - kr) / 2; this._sy.style.padding = `0 ${this._pad}px`; [...this._sy.querySelectorAll('button')].forEach((b) => (b.style.width = w + 'px')); this._p.style.width = this._p.style.height = kr + 'px'; this._an(this._i); }
      this._zeig(); }
    _zeig() { if (!this._n || !this._w) return; const W = this._W || innerWidth, zw = this._zw, kb = Math.min(W - 24, MAX), rh = this._rh || 0, f = !!this._fertig, h = this._H[0], ruhig = !f && !!h && !!h.leise; if (!h) this._auf = false; if (!this._auf) this._vor = null; const auf = this._auf && !this._offen, mel = !this._offen && !rh && (f || (!!h && (this._klein || auf || !!h.so))), T = (e, z) => e.classList.toggle('weg', !z), K = this._k.classList;
      const gross = W >= 640, pk = this._pk.offsetWidth, modus = !this._az || this._offen ? '' : rh ? (gross ? 'voll' : 'nur') : mel ? 'nur' : gross || this._klein ? 'voll' : '', NUR = 42, Z = this._zs; // Bereichsauswahl: Name oder nur Symbol
      if (modus) { const zi = Z.firstElementChild, zname = this._zic || this._az.icon, ic = modus === 'voll' ? zname : rh ? 'mdi:chevron-up' : 'mdi:view-grid-outline'; if (zi.icon !== ic) zi.icon = ic; Z.classList.toggle('nur', modus === 'nur'); Z.classList.toggle('erst', modus === 'voll' && !gross); }
      if (mel) this._text(h); if (auf) { this._au.style.width = kb + 'px'; this._auszug(); } else this._ak = '';
      this._hi.style.width = kb - pk - (this._az ? NUR : 0) + 'px'; this._ob.style.left = rh ? '5px' : '0'; if (modus) { Z.style.left = (modus === 'nur' ? (rh ? this._rb : kb) - pk - NUR : gross ? this._ob.offsetWidth + (rh ? 9 : 4) : 0) + 'px'; Z.style.width = (modus === 'nur' ? NUR : rh ? this._rb - this._ob.offsetWidth - 9 - pk : zw) + 'px'; } T(Z, !!modus); T(this._ob, !this._offen && !mel && (gross || modus !== 'voll')); T(this._hi, mel); T(this._pk, !this._offen); T(this._au, auf); T(this._mn, this._offen); if (!mel) this._hk = '';
      const eng = Math.min(W - 24, Math.ceil((gross && zw ? this._ob.offsetWidth + zw + 2 : (modus === 'voll' ? zw : this._ob.offsetWidth)) + (pk ? pk + 4 : 0)));
      const gr = rh ? this._rb : mel ? kb : eng, w = this._offen ? 236 : gr, x = Math.round((W - gr) / 2), hh = this._offen ? this._mn.offsetHeight : rh ? HOCH + rh : auf ? HOCH + this._au.offsetHeight : HOCH; Object.assign(this._k.style, { width: w + 'px', height: hh + 'px', left: x + 'px' });
      const c = f ? '#30d158' : h ? h.c : '', st = !f && mel && !auf && !rh ? this._H.length : 0; for (const e of [this._k, this._gw]) if (c) e.style.setProperty('--c', c); K.toggle('sanft', modus === 'voll' && !rh); K.toggle('offen', this._offen || auf || !!rh); K.toggle('mel', mel && !ruhig); K.toggle('s1', st === 2); K.toggle('s2', st > 2);
      this._gw.style.width = w + 'px'; this._gw.style.left = x + 'px'; this._gw.style.setProperty('--st', /0a84ff/i.test(c) ? '.72' : '.68'); this._gw.classList.toggle('an', !!h && !ruhig && !f && !auf && !rh && !this._offen && (!mel || !!h.so)); }
    rechts() { return this.hidden || !this._w || !this.isConnected ? 0 : Math.round(this.getBoundingClientRect().left) + 2; } // Kapsel sitzt mittig: Schnellwahl-Pille (iPad) steht links am Rand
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
  window.__kopfLeiste = { gilt: () => gilt(), nimmt: () => !!akt && akt.nimmt(), hinweise: (L, q) => { if (akt) try { akt.hinweise(L, q); } catch (x) { console.warn('kopf-leiste', x); } }, rechts: () => (akt ? akt.rechts() : 0), auswahl: (q, d) => { try { return !!akt && akt.auswahl(q, d); } catch (x) { console.warn('kopf-leiste', x); return false; } }, raster: (h, b) => (akt ? akt.raster(h, b) : null), sprung: (u) => { if (akt) akt.sprung(u); }, hass: (h) => { if (akt && akt.isConnected && !akt.hidden) try { akt.hass(h); } catch (x) { console.warn('kopf-leiste', x); } } };
  customElements.whenDefined('hui-root').then(() => {
    const P = customElements.get('hui-root').prototype, u = P.updated; P.updated = function (c) { if (u) u.call(this, c); sicher(this); };
    const q = [document.querySelector('home-assistant')]; let n = 0; while (q.length && n++ < 4000) { const e = q.shift(); if (!e) continue; if (e.localName === 'hui-root') { sicher(e); break; } if (e.shadowRoot) q.push(...e.shadowRoot.children); q.push(...e.children); } // schon da
  });
})();
