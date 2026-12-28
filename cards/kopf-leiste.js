// kopf-leiste v1.1 (28.12.2026): Auswahl als echter Kreis mit gleichem Rand rundum; kein Bereichsname mehr beim Scrollen (zeigt schon die Daumen-Kapsel)
// kopf-leiste v1.0 (28.12.2026): Kopfzeile von HA als schwebendes Glas (Uebersicht + iPad): kein Balken mehr, Seiten als Symbol-Kapsel mit gleitender Pille;
// Baut nichts von HA um: liest die Reiter aus hui-root, versteckt sie und klickt sie an. Findet es sie nicht (HA-Update) oder ist der Bearbeitungsmodus an, bleibt die normale Kopfzeile.
(() => {
  if (window.__kopfLeiste) return;
  const PFADE = /^\/(lovelace|dashboard-ipad)(\/|$)/, HOCH = 46, GLAS = 'background:rgba(70,60,110,.5);-webkit-backdrop-filter:blur(18px) saturate(1.5);backdrop-filter:blur(18px) saturate(1.5);box-shadow:inset 0 .5px 0 rgba(255,255,255,.35),0 6px 20px rgba(0,0,0,.25);';
  const FEDER = 'cubic-bezier(.3,1.25,.4,1)';
  const KOPF = `
    .header.kl { background:none !important; -webkit-backdrop-filter:none !important; backdrop-filter:none !important; box-shadow:none !important; border:0 !important; pointer-events:none; }
    .header.kl .toolbar { border-bottom:0 !important; background:none !important; }
    .header.kl .toolbar > * { pointer-events:auto; }
    .header.kl .toolbar > ha-tab-group { visibility:hidden; pointer-events:none; }
    .header.kl::before { content:''; position:absolute; z-index:-1; inset:0 0 -26px; pointer-events:none; opacity:0; transition:opacity .3s; background:linear-gradient(rgba(8,5,36,.82), rgba(8,5,36,.5) 55%, transparent); }
    :host([scrolled]) .header.kl::before { opacity:1; }
    .header.kl .main-title { flex:0 1 auto; margin-inline-end:auto; padding:0 18px; height:${HOCH}px; line-height:${HOCH}px; border-radius:${HOCH / 2}px; font-size:15px; font-weight:600; ${GLAS} }`;
  const CSS = `
    :host { position:absolute; z-index:1; pointer-events:auto; height:${HOCH}px; -webkit-tap-highlight-color:transparent; }
    :host([hidden]) { display:none; }
    .k { position:relative; height:100%; border-radius:${HOCH / 2}px; overflow:hidden; transition:width .5s ${FEDER}; ${GLAS} }
    .s { position:absolute; top:0; left:0; height:100%; display:flex; align-items:center; box-sizing:border-box; }
    .p { position:absolute; top:50%; left:0; border-radius:50%; background:var(--auswahl-pille, rgba(255,255,255,.2)); transition:transform .5s ${FEDER}; }
    button { all:unset; position:relative; box-sizing:border-box; display:flex; align-items:center; justify-content:center; cursor:pointer; color:#fff; touch-action:manipulation; -webkit-user-select:none; user-select:none; }
    button:focus-visible { outline:2px solid #fff; outline-offset:-3px; border-radius:20px; }
    .s button { height:40px; opacity:.78; transition:opacity .3s; } .s button[aria-current=page] { opacity:1; }
    ha-icon { --mdc-icon-size:22px; width:22px; height:22px; display:flex; }
    @media (prefers-reduced-motion:reduce) { .k, .p { transition-duration:.01s !important; } }`;
  const tick = () => dispatchEvent(new CustomEvent('haptic', { detail: 'selection' }));

  class KopfLeiste extends HTMLElement {
    constructor() { super(); this.attachShadow({ mode: 'open' }).innerHTML = `<style>${CSS}</style><div class="k" role="navigation" aria-label="Seiten"><div class="s"><span class="p"></span></div></div>`;
      const $ = (q) => this.shadowRoot.querySelector(q); this._k = $('.k'); this._s = $('.s'); this._p = $('.p'); this._sig = ''; this._n = 0; this._i = 0; this._w = 0;
      this._neu = () => this.platz(); }
    connectedCallback() { addEventListener('resize', this._neu); addEventListener('personen-kapsel', this._neu); [150, 600, 2000].forEach((t) => setTimeout(this._neu, t)); }
    disconnectedCallback() { removeEventListener('resize', this._neu); removeEventListener('personen-kapsel', this._neu); }
    reiter(T) { // T: sichtbare Reiter von HA
      const sig = T.map((t) => { const i = t.querySelector('ha-icon'); return t.getAttribute('panel') + '|' + ((i && i.icon) || '') + '|' + (t.getAttribute('aria-label') || t.textContent.trim()); }).join('§'); this._T = T;
      if (sig !== this._sig) { this._sig = sig; this._n = T.length; [...this._s.querySelectorAll('button')].forEach((b) => b.remove());
        T.forEach((t, k) => { const q = t.querySelector('ha-icon'), b = document.createElement('button'), i = document.createElement('ha-icon'); i.icon = (q && q.icon) || 'mdi:view-dashboard-outline'; b.setAttribute('aria-label', t.getAttribute('aria-label') || t.textContent.trim() || 'Seite');
          b.append(i); b.addEventListener('click', () => { const z = this._T[k]; if (!z || k === this._i) { window.scrollTo({ top: 0, behavior: 'smooth' }); return; } tick(); this._an(k); z.click(); }); this._s.append(b); }); this._w = 0; }
      const a = T.findIndex((t) => t.active || t.hasAttribute('active')); if (a >= 0 && a !== this._a) { this._a = a; this._an(a); }
      this.platz(); }
    _an(k) { this._i = k; [...this._s.querySelectorAll('button')].forEach((b, i) => (i === k ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current'))); this._p.style.transform = `translate(${this._r + k * this._w}px, -50%)`; }
    platz() { // zwischen Menue-Knopf links und Personen/Knoepfen rechts einpassen
      const hd = this.parentElement, tb = hd && hd.querySelector('.toolbar'); if (!tb || this.hidden || !this._n) return; const H = hd.getBoundingClientRect(), t = tb.getBoundingClientRect(); if (!t.width) return;
      const m = tb.querySelector('ha-menu-button, ha-icon-button-arrow-prev'), mr = m && m.getBoundingClientRect(), links = Math.round((mr && mr.width > 8 ? mr.right - 6 : t.left + 12) - H.left);
      let rechts = t.right - H.left - 12; const ai = tb.querySelector('.action-items'), ar = ai && ai.getBoundingClientRect(); if (ar && ar.width) rechts = Math.min(rechts, ar.left - H.left);
      const pr = window.__personenKapsel && window.__personenKapsel(); if (pr && pr.width && pr.top < H.bottom) rechts = Math.min(rechts, pr.left - H.left - 8);
      const w = Math.max(30, Math.min(44, Math.floor((rechts - links - 8) / this._n))), kr = Math.min(40, w), oben = Math.round(t.top - H.top + (t.height - HOCH) / 2) + 'px';
      if (this.style.left !== links + 'px') this.style.left = links + 'px'; if (this.style.top !== oben) this.style.top = oben;
      if (w !== this._w) { this._w = w; const rd = (HOCH - kr) / 2; this._pad = Math.max(0, rd - (w - kr) / 2); this._r = this._pad + (w - kr) / 2; this._s.style.padding = `0 ${this._pad}px`; // Kreis sitzt am Rand rundum gleich weit innen
        [...this._s.querySelectorAll('button')].forEach((b) => (b.style.width = w + 'px')); this._p.style.width = this._p.style.height = kr + 'px'; this._k.style.width = this._n * w + 2 * this._pad + 'px'; this._an(this._i); } }
    rechts() { return this.hidden || !this._w || !this.isConnected ? 0 : Math.round(this.getBoundingClientRect().left + this._n * this._w + 2 * this._pad); }
  }
  customElements.define('kopf-leiste', KopfLeiste);

  let akt = null; const gilt = () => PFADE.test(location.pathname);
  const bau = (root) => {
    const sr = root.shadowRoot, hd = sr && sr.querySelector('.header'), tb = hd && hd.querySelector('.toolbar'); if (!tb) return;
    let el = hd.querySelector(':scope > kopf-leiste'); const aus = () => { hd.classList.remove('kl'); if (el) el.hidden = true; };
    if (!gilt() || root.hasAttribute('embedded') || hd.closest('.edit-mode')) return aus();
    const tg = tb.querySelector('ha-tab-group'), T = tg ? [...tg.querySelectorAll('ha-tab-group-tab')].filter((t) => !t.classList.contains('hide-tab')) : [];
    if (!T.length && !tb.querySelector('.main-title')) return aus();
    if (!sr.getElementById('kl-stil')) { const s = document.createElement('style'); s.id = 'kl-stil'; s.textContent = KOPF; sr.append(s); }
    if (T.length) { if (!el) { el = document.createElement('kopf-leiste'); hd.append(el); } el.hidden = false; akt = el; el.reiter(T); } else if (el) el.hidden = true; // Unteransicht: Zurueck-Pfeil und Titel von HA, nur in Glas
    hd.classList.add('kl');
  };
  const sicher = (r) => { try { bau(r); } catch (x) { console.warn('kopf-leiste', x); const h = r.shadowRoot && r.shadowRoot.querySelector('.header'); if (h) { h.classList.remove('kl'); const e = h.querySelector(':scope > kopf-leiste'); if (e) e.hidden = true; } } };
  window.__kopfLeiste = { gilt: () => gilt(), rechts: () => (akt ? akt.rechts() : 0) };
  customElements.whenDefined('hui-root').then(() => {
    const P = customElements.get('hui-root').prototype, u = P.updated; P.updated = function (c) { if (u) u.call(this, c); sicher(this); };
    const q = [document.querySelector('home-assistant')]; let n = 0; while (q.length && n++ < 4000) { const e = q.shift(); if (!e) continue; if (e.localName === 'hui-root') { sicher(e); break; } if (e.shadowRoot) q.push(...e.shadowRoot.children); q.push(...e.children); } // schon da
  });
})();
