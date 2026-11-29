// schnellwahl-card v1.4 (29.11.2026): Pille grauer (Apple-Grau 62 %), blendet nach 3 s ohne Scrollen aus (Option ausblenden: Sekunden).
// v1.3 (29.11.2026): Leiste nimmt oben keinen Platz mehr ein; erscheint erst, wenn beim Scrollen die Szenen-Chips weg sind,
//   als schwebende Pille mittig unter der Kopfzeile (blendet sanft ein/aus).
// v1.2 (29.11.2026): angedockt direkt am oberen Rand (nur Sicherheitsabstand iPhone/iPad), nicht mehr unter der Kopfzeile.
// v1.1 (29.11.2026): angedockt transparenter (42 % statt 72 % Hintergrund, weniger Unschaerfe).
// v1.0 (29.11.2026): Schnellwahl als Textreiter (Konzept: Mockup "Schnellwahl", Variante B).
// Home-Symbol links springt ganz nach oben, Reiter springen zur jeweiligen Ueberschrift; der aktuelle Bereich
// bekommt eine orange Linie. Die Leiste dockt beim Scrollen unter der Kopfzeile an und bleibt immer sichtbar.
// Gedacht fuer den Kopfbereich der Ansicht (view header card), funktioniert aber auch als normale Karte.
// Konfiguration:
//   bereiche: [{ name: 'Energie', heading: 'Energie' | icon: 'mdi:home-lightning-bolt' }, ...]
//             ohne Angabe: alle Ueberschriften der Ansicht mit Text
//   abstand:  zusaetzlicher Abstand in px unter der Leiste beim Springen (Standard 8)
(() => {
  const TAG = 'schnellwahl-card';
  if (customElements.get(TAG)) return;

  const CSS = `
    :host { display:block; }
    .ph { height:0; position:relative; } /* v1.3: kein Platz im Kopfbereich, Leiste erscheint erst beim Scrollen */
    .bar { position:fixed; top:0; left:50%; height:36px; display:flex; align-items:center; gap:4px; box-sizing:border-box; padding:0 6px 0 3px; z-index:9;
      border-radius:18px; background:rgba(58,58,62,.62);
      -webkit-backdrop-filter:blur(14px) saturate(1.3); backdrop-filter:blur(14px) saturate(1.3); box-shadow:0 0 0 .5px rgba(255,255,255,.08), 0 6px 20px rgba(0,0,0,.25);
      opacity:0; pointer-events:none; transform:translate(-50%,-8px); transition:opacity .25s ease, transform .25s ease; will-change:opacity, transform; }
    .bar.show:not(.idle) { opacity:1; pointer-events:auto; transform:translate(-50%,0); }
    @media (prefers-reduced-motion: reduce) { .bar { transition:opacity .2s; } }
    .home { flex:none; width:30px; height:30px; border:0; border-radius:15px; background:rgba(118,118,128,.12); color:var(--secondary-text-color); display:flex; align-items:center; justify-content:center; cursor:pointer; padding:0; transition:color .25s, background .25s; }
    .home ha-icon { --mdc-icon-size:18px; display:flex; }
    .home.on { color:#f56300; background:rgba(245,99,0,.18); }
    .row { flex:0 1 auto; min-width:0; display:flex; gap:18px; overflow-x:auto; scrollbar-width:none; padding:0 8px 0 10px; height:100%; align-items:stretch;
      -webkit-mask:linear-gradient(90deg, transparent, #000 8px, #000 calc(100% - 14px), transparent); mask:linear-gradient(90deg, transparent, #000 8px, #000 calc(100% - 14px), transparent); }
    .row::-webkit-scrollbar { display:none; }
    .row button { flex:none; font:inherit; font-size:13px; font-weight:500; border:0; background:none; padding:0; cursor:pointer; color:var(--secondary-text-color);
      border-bottom:2px solid transparent; border-top:2px solid transparent; transition:color .25s, border-color .25s; white-space:nowrap; }
    .row button.on { color:#f56300; border-bottom-color:#f56300; }
    button { -webkit-tap-highlight-color:transparent; }
  `;

  // Elemente auch durch Shadow-DOMs hindurch finden
  const deepAll = (root, tag, out = []) => {
    const walk = (n) => {
      if (!n) return;
      if (n.nodeType === 1 && n.tagName === tag) out.push(n);
      if (n.shadowRoot) walk(n.shadowRoot);
      for (const c of n.children || []) walk(c);
    };
    walk(root); return out;
  };
  const up = (n) => n.parentNode || (n.getRootNode && n.getRootNode().host) || null;
  const ancestor = (n, tags) => { for (let p = up(n); p; p = up(p)) if (p.tagName && tags.includes(p.tagName)) return p; return null; };

  class SchnellwahlCard extends HTMLElement {
    setConfig(c) { this._c = Object.assign({ abstand: 8 }, c || {}); this._built = false; if (this.shadowRoot) this._build(); }
    getCardSize() { return 1; }
    getGridOptions() { return { columns: 'full', rows: 'auto' }; }
    set hass(h) { this._hass = h; if (!this._built) this._build(); }

    connectedCallback() {
      this._onScroll = this._onScroll || (() => { if (this._raf) return; this._raf = requestAnimationFrame(() => { this._raf = 0; this._update(); }); });
      window.addEventListener('scroll', this._onScroll, { passive: true, capture: true });
      window.addEventListener('resize', this._onScroll, { passive: true });
      this._tg = null; setTimeout(() => this._update(), 300); setTimeout(() => this._update(), 1500);
    }
    disconnectedCallback() {
      window.removeEventListener('scroll', this._onScroll, { capture: true });
      window.removeEventListener('resize', this._onScroll);
    }

    _items() {
      const B = this._c.bereiche;
      if (Array.isArray(B) && B.length) return B.map((b) => ({ name: b.name || b.heading || '', heading: b.heading, icon: b.icon }));
      return null; // automatisch aus den Ueberschriften
    }
    _build() {
      if (!this._c) return;
      const r = this.shadowRoot || this.attachShadow({ mode: 'open' });
      r.innerHTML = `<style>${CSS}</style><div class="ph" id="ph"><div class="bar" id="bar"><button class="home on" id="home" aria-label="Nach oben"><ha-icon icon="mdi:home"></ha-icon></button><div class="row" id="row"></div></div></div>`;
      r.getElementById('home').addEventListener('click', () => this._go(-1));
      const bar = r.getElementById('bar');
      bar.addEventListener('pointerenter', () => { this._hov = true; bar.classList.remove('idle'); });
      bar.addEventListener('pointerleave', () => { this._hov = false; this._update(); });
      r.getElementById('row').addEventListener('click', (e) => { const b = e.target.closest('[data-i]'); if (b) this._go(+b.dataset.i); });
      this._built = true; this._tg = null; this._act = -2; this._renderRow();
    }
    _renderRow() {
      const r = this.shadowRoot; if (!r) return;
      const I = this._items() || (this._findTargets() || []).map((t) => ({ name: t.name }));
      const h = I.map((x, i) => `<button data-i="${i}">${String(x.name).replace(/[<>&"]/g, '')}</button>`).join('');
      const row = r.getElementById('row'); if (row.innerHTML !== h) row.innerHTML = h;
    }
    // Ueberschriften in der Ansicht suchen und den Bereichen zuordnen
    _findTargets() {
      const view = ancestor(this, ['HUI-SECTIONS-VIEW', 'HUI-MASONRY-VIEW', 'HUI-VIEW']) || ancestor(this, ['HUI-ROOT']);
      if (!view) return null;
      const hs = deepAll(view, 'HUI-HEADING-CARD').filter((e) => e.isConnected && e.getClientRects().length).map((e) => {
        const c = e._config || e.config || {}; return { el: e, heading: String(c.heading || '').trim(), icon: c.icon || '' };
      });
      const I = this._items();
      if (!I) return hs.filter((h) => h.heading).map((h) => ({ el: h.el, name: h.heading }));
      return I.map((x) => {
        const m = hs.find((h) => (x.heading && h.heading.toLowerCase() === String(x.heading).toLowerCase()) || (x.icon && h.icon === x.icon))
          || hs.find((h) => x.name && h.heading.toLowerCase() === String(x.name).toLowerCase());
        return { el: m ? m.el : null, name: x.name };
      });
    }
    _targets() { if (!this._tg || this._tg.some((t) => t.el && !t.el.isConnected)) { this._tg = this._findTargets(); if (!this._items()) this._renderRow(); } return this._tg || []; }
    _headerBottom() {
      const root = ancestor(this, ['HUI-ROOT']); const hd = root && root.shadowRoot && (root.shadowRoot.querySelector('.header') || root.shadowRoot.querySelector('.toolbar'));
      if (!hd) return 0; const b = hd.getBoundingClientRect(); return b.height && b.bottom > 0 ? b.bottom : 0;
    }
    _scroller(el) {
      for (let p = up(el); p && p !== document; p = up(p)) {
        if (p.nodeType !== 1) continue; const s = getComputedStyle(p);
        if (/(auto|scroll)/.test(s.overflowY) && p.scrollHeight > p.clientHeight + 2) return p;
      }
      return null; // Fenster
    }
    _safe() { if (this._sa == null) { const d = document.createElement('div'); d.style.cssText = 'position:fixed;top:0;height:env(safe-area-inset-top,0px);visibility:hidden'; document.body.appendChild(d); this._sa = d.getBoundingClientRect().height || 0; d.remove(); } return this._sa; }
    _off() { return this._headerBottom() + 6 + 36 + (Number(this._c.abstand) || 0); }
    _go(i) {
      const T = this._targets(), t = T[i];
      const sc = this._scroller(t && t.el ? t.el : this);
      let y = 0;
      if (i >= 0) { if (!t || !t.el) return; const top = t.el.getBoundingClientRect().top; y = (sc ? sc.scrollTop - sc.getBoundingClientRect().top : window.scrollY) + top - this._off(); }
      y = Math.max(0, Math.round(y));
      if (sc) sc.scrollTo({ top: y, behavior: 'smooth' }); else window.scrollTo({ top: y, behavior: 'smooth' });
      this._mark(i, true);
    }
    _update() {
      const r = this.shadowRoot; if (!r) return;
      const ph = r.getElementById('ph'), bar = r.getElementById('bar'); if (!ph || !bar) return;
      const hb = this._headerBottom(), p = ph.getBoundingClientRect();
      // v1.3: einblenden, sobald die Szenen-Chips unter der Kopfzeile verschwunden sind; mittig unter der Kopfzeile
      const show = p.top < hb + 2 && p.width > 0 && !!(this._tg || this._targets()).length;
      if (p.width > 0) { const s = `top:${hb + 6}px;left:${Math.round(p.left + p.width / 2)}px;max-width:${Math.max(120, Math.round(p.width - 24))}px;`; if (bar.getAttribute('style') !== s) bar.setAttribute('style', s); }
      bar.classList.toggle('show', show);
      // v1.4: nach ein paar Sekunden ohne Scrollen ausblenden (nicht solange Finger/Maus auf der Leiste)
      if (show) { bar.classList.remove('idle'); clearTimeout(this._it); this._it = setTimeout(() => { if (!this._hov) bar.classList.add('idle'); }, (Number(this._c.ausblenden) || 3) * 1000); }
      // aktuellen Bereich bestimmen
      const lim = this._off() + 6; let a = -1;
      this._targets().forEach((t, k) => { if (t.el && t.el.getBoundingClientRect().top <= lim) a = k; });
      const sc = this._scroller(this); const atEnd = sc ? sc.scrollTop + sc.clientHeight >= sc.scrollHeight - 4 : window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atEnd && this._tg && this._tg.length && (window.scrollY > 0 || (sc && sc.scrollTop > 0))) { for (let k = this._tg.length - 1; k >= 0; k--) if (this._tg[k].el) { a = Math.max(a, k); break; } }
      if (a !== this._act && !this._lock) this._mark(a);
    }
    _mark(i, lock) {
      const r = this.shadowRoot; if (!r) return; this._act = i;
      r.getElementById('home').classList.toggle('on', i < 0);
      const row = r.getElementById('row'); [...row.children].forEach((b, k) => b.classList.toggle('on', k === i));
      const b = row.children[i];
      if (b) { const l = b.offsetLeft - row.clientWidth / 2 + b.offsetWidth / 2; row.scrollTo({ left: Math.max(0, l), behavior: 'smooth' }); }
      else if (i < 0) row.scrollTo({ left: 0, behavior: 'smooth' });
      // beim Springen kurz sperren, damit die Markierung nicht ueber die Zwischen-Bereiche flackert
      if (!lock) return; clearTimeout(this._lt); this._lock = true; this._lt = setTimeout(() => { this._lock = false; this._update(); }, 700);
    }
  }
  customElements.define(TAG, SchnellwahlCard);
  window.customCards = window.customCards || [];
  window.customCards.push({ type: TAG, name: 'Schnellwahl', description: 'Textreiter mit Home-Knopf zum Springen zwischen den Bereichen' });
})();
