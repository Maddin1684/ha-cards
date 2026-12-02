// schnellwahl-card v3.1 (02.12.2026): voruebergehende Diagnose – Beruehrungen nahe der Leiste ins HA-Log.
// schnellwahl-card v3.0 (02.12.2026): reagiert sofort, auch waehrend das Dashboard noch nachlaeuft – Tippen/Wischen werden selbst ausgewertet; Wischflaeche oben wieder 40 px.
// schnellwahl-card v2.9 (02.12.2026): Wischflaeche oben bis ganz an den Bildschirmrand (ueber die ganze Kopfzeile), solange die Leiste sichtbar ist.
// schnellwahl-card v2.8 (02.12.2026): Wischflaeche oben weiter vergroessert – 64 px ueber der Pille (reicht bis in die Kopfzeile).
// schnellwahl-card v2.7 (02.12.2026): Wischflaeche nach oben vergroessert – bei sichtbarer Leiste reagiert sie 40 px ueber der Pille (vorher 14 px).
// schnellwahl-card v2.6 (30.11.2026): Wischen klappt beim ersten Mal – Wischflaeche unten 30 px unter die Pille, Leiste bleibt nach dem Ausfaden noch 4 s greifbar (vorher nach 1,7 s nicht mehr beruehrbar).
// schnellwahl-card v2.5 (30.11.2026): groessere Wisch- und Tippflaeche – Reiterleiste reagiert 14 px ueber und unter der Pille.
// schnellwahl-card v2.4 (30.11.2026): Wischen links/rechts zuverlaessig – Leiste bleibt offen solange/3 s nachdem der Finger darauf ist, ist waehrend des Ausfadens noch tippbar, Reiter-Leiste springt nicht mehr gegen den Finger zurueck.
// schnellwahl-card v2.3 (29.11.2026): visueller Editor (wichtigste Felder + Weitere Optionen).
// schnellwahl-card v2.2 (29.11.2026): Pille im Stil der Theme-Karten (Kartenhintergrund, Rand, Milchglas) mit feiner Lichtkante oben; Linse dezent grau statt Glas.
// v2.1 (29.11.2026): Liquid Glass wie iOS 26 – klares Glas mit Lichtkante und Glanz, aktiver Reiter mit gleitender Glas-Linse (weisser Text), Home orange wenn oben.
// v2.0 (29.11.2026): Tipp auf Home blendet die Leiste sofort aus (bleibt weg, bis oben erreicht ist).
// v1.9 (29.11.2026): nur fuer den Benutzer sichtbare Bereiche als Reiter; Sichtbarkeit wird bei jedem Einblenden neu geprueft.
// v1.8 (29.11.2026): Option kopf_abstand (Abstand Szenen-Chips -> erste Ueberschrift).
// v1.7 (29.11.2026): blendet schon nach 1 s ohne Scrollen aus, dafuer weich ausgefadet (0,7 s, ohne Bewegung).
// v1.6 (29.11.2026): groessere Tippflaechen (Reiter 34 px hoch mit Rueckmeldung), Pille rund, 42 px; nach 1,5 s weg, schneller ausgeblendet.
// v1.5 (29.11.2026): Leiste im eigenen Element (kein Abstand mehr zwischen Szenen-Chips und Aktuell), Ein-/Ausblenden wie Kamera-Menue, nach 2 s ohne Scrollen weg.
// v1.4 (29.11.2026): Pille grauer (Apple-Grau 62 %), blendet nach 3 s ohne Scrollen aus (Option ausblenden: Sekunden).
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
//   kopf_abstand: Abstand unter den Szenen-Chips in px (z. B. -28 holt die erste Ueberschrift naeher heran)
//   abstand:  zusaetzlicher Abstand in px unter der Leiste beim Springen (Standard 8)
(() => {
  const TAG = 'schnellwahl-card';
  if (customElements.get(TAG)) return;

  const CSS = `
    :host { display:block; }
    /* v2.2: Stil wie die Karten im Theme (Kartenhintergrund, Rand, Milchglas) plus feine Lichtkante oben */
    .bar { position:fixed; top:0; left:50%; height:44px; display:flex; align-items:center; gap:2px; box-sizing:border-box; padding:0 5px; z-index:9; touch-action:none;
      border-radius:999px; background:var(--ha-card-background, var(--card-background-color, rgba(28,28,40,.72)));
      border:var(--ha-card-border-width, 1px) solid var(--ha-card-border-color, rgba(255,255,255,.12));
      -webkit-backdrop-filter:var(--ha-card-backdrop-filter, blur(20px) saturate(1.3)); backdrop-filter:var(--ha-card-backdrop-filter, blur(20px) saturate(1.3));
      box-shadow:inset 0 1px 0 rgba(255,255,255,.26), 0 8px 24px rgba(0,0,0,.28);
      opacity:0; pointer-events:none; transform:translate(-50%,-6px); transition:opacity .3s, transform .3s; will-change:opacity, transform; }
    .bar.show.idle.weg { transition:opacity .15s, visibility 0s linear .15s; }
    .bar.show.idle { transform:translate(-50%,0); transition:opacity .7s ease-out, visibility 0s linear 4.7s; /* v2.6: nach dem Ausfaden noch 4 s greifbar (Wischen holt sie zurueck) */ visibility:hidden; pointer-events:auto; } /* v2.4: waehrend des Ausfadens noch tippbar */ /* v1.7: nach kurzer Pause sanft ausfaden, ohne Bewegung */
    .bar.show:not(.idle) { opacity:1; pointer-events:auto; transform:translate(-50%,0); visibility:visible; }
    @media (prefers-reduced-motion: reduce) { .bar { transition:opacity .2s; } .lens { transition:none !important; } }
    .home { flex:none; position:relative; z-index:2; width:34px; height:34px; border:0; border-radius:50%; background:none; color:rgba(255,255,255,.75); display:flex; align-items:center; justify-content:center; cursor:pointer; padding:0; transition:color .3s, transform .15s; }
    .home ha-icon { --mdc-icon-size:19px; display:flex; }
    .home.on { color:#f56300; }
    .row { position:relative; flex:0 1 auto; touch-action:none; /* v3.0: Wischen/Tippen selbst ausgewertet */ overscroll-behavior-x:contain; -webkit-overflow-scrolling:touch; min-width:0; display:flex; gap:0; overflow-x:auto; overflow-y:hidden; scrollbar-width:none; align-items:center;
      --pt:14px; padding:var(--pt) 2px 30px; margin:calc(-1 * var(--pt)) 0 -30px; height:calc(100% + var(--pt) + 30px); box-sizing:border-box; /* v2.7: obere Wischflaeche ueber --pt */ /* v2.6: unten 30 px statt 14 px */ /* v2.5: Wisch-/Tippflaeche 14 px ueber und unter die Pille hinaus */
      -webkit-mask:linear-gradient(90deg, transparent, #000 8px, #000 calc(100% - 12px), transparent); mask:linear-gradient(90deg, transparent, #000 8px, #000 calc(100% - 12px), transparent); }
    .bar.show:not(.idle) .row { --pt:40px; } /* v3.0: wieder 40 px */ /* v2.7: sichtbar -> Wischflaeche 40 px nach oben (Daumen landet oft ueber der Pille); unsichtbar bleibt 14 px, damit die Kopfzeile bedienbar bleibt */
    .row::-webkit-scrollbar { display:none; }
    .lens { position:absolute; z-index:1; top:calc(var(--pt) + 5px); left:0; width:0; height:34px; border-radius:17px; opacity:0; pointer-events:none;
      transition:left .45s cubic-bezier(.3,1.25,.4,1), width .45s cubic-bezier(.3,1.25,.4,1), opacity .25s;
      background:rgba(118,118,128,.28); box-shadow:inset 0 1px 0 rgba(255,255,255,.18); }
    .row button { position:relative; z-index:2; flex:none; height:34px; font:inherit; font-size:13.5px; font-weight:500; border:0; background:none; padding:0 13px; border-radius:17px; cursor:pointer; color:rgba(255,255,255,.78);
      transition:color .3s, transform .15s; white-space:nowrap; }
    .row button:active, .home:active { transform:scale(.94); }
    .row button[hidden] { display:none; }
    .row button.on { color:#fff; }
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
    setConfig(c) { this._c = Object.assign({ abstand: 8 }, c || {}); this._built = false; if (this._P) this._build(); }
    getCardSize() { return 1; }
    getGridOptions() { return { columns: 'full', rows: 'auto' }; }
    set hass(h) { this._hass = h; if (!this._built) this._build(); }

    connectedCallback() {
      this._onScroll = this._onScroll || (() => { if (this._raf) return; this._raf = requestAnimationFrame(() => { this._raf = 0; this._update(); }); });
      window.addEventListener('scroll', this._onScroll, { passive: true, capture: true });
      window.addEventListener('resize', this._onScroll, { passive: true });
      if (this._P && !this._P.isConnected) document.body.appendChild(this._P);
      this._tg = null; setTimeout(() => { this._hide(); this._update(); }, 300); setTimeout(() => { this._hide(); this._update(); }, 1500);
    }
    disconnectedCallback() {
      if (this._P) this._P.remove();
      window.removeEventListener('scroll', this._onScroll, { capture: true });
      window.removeEventListener('resize', this._onScroll);
    }

    // v1.5: eigene Huelle im Kopfbereich ausblenden (nur Elemente, die ausschliesslich diese Karte enthalten) -> kein Abstand zwischen Chips und Aktuell
    _hide() {
      let n = this;
      for (let k = 0; k < 6; k++) {
        let p = n.parentNode; if (!p) break;
        if (p.nodeType === 11) p = p.host; if (!p || p.nodeType !== 1 || p.tagName === 'HUI-VIEW-HEADER' || p.tagName === 'HUI-ROOT') break;
        const kids = [...(p.shadowRoot ? p.shadowRoot.children : p.children)].filter((c) => !['STYLE', 'SLOT', 'TEMPLATE'].includes(c.tagName));
        if (kids.length !== 1 && !(p.shadowRoot && [...p.children].length === 1 && p.children[0] === n)) break;
        n = p;
      }
      if (n.style.display !== 'none') n.style.display = 'none';
      // v1.8: Abstand unter dem Kopfbereich (Szenen-Chips) anpassen, Option kopf_abstand in px (negativ = naeher)
      const vh = ancestor(this, ['HUI-VIEW-HEADER']), ka = Number(this._c.kopf_abstand);
      if (vh && !isNaN(ka) && this._c.kopf_abstand != null) { const m = ka + 'px'; if (vh.style.marginBottom !== m) vh.style.marginBottom = m; }
    }
    _items() {
      const B = this._c.bereiche;
      if (Array.isArray(B) && B.length) return B.map((b) => ({ name: b.name || b.heading || '', heading: b.heading, icon: b.icon }));
      return null; // automatisch aus den Ueberschriften
    }
    _build() {
      if (!this._c) return;
      // v1.5: Leiste liegt in einem eigenen Element direkt im Body (kein Platz und kein Abstand im Kopfbereich)
      if (!this._P) { this._P = document.createElement('div'); this._P.className = 'schnellwahl-portal'; this._P.attachShadow({ mode: 'open' }); }
      if (this.isConnected && !this._P.isConnected) document.body.appendChild(this._P);
      const r = this._P.shadowRoot;
      r.innerHTML = `<style>${CSS}</style><div class="bar" id="bar"><button class="home on" id="home" aria-label="Nach oben"><ha-icon icon="mdi:home"></ha-icon></button><div class="row" id="row"><span class="lens" id="lens"></span></div></div>`;
      // v2.0: Home -> Leiste sofort weg und bis oben (Szenen-Chips sichtbar) nicht wieder einblenden
      const homeGo = () => { this._homeAus = true; this._hov = false; r.getElementById('bar').classList.add('idle', 'weg'); this._go(-1); };
      r.getElementById('home').addEventListener('click', homeGo);
      const bar = r.getElementById('bar');
      bar.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') { this._hov = true; bar.classList.remove('idle'); } });
      bar.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') { this._hov = false; this._update(); } });
      // v2.4: Finger auf der Leiste / waagrecht wischen haelt sie offen (vorher blendete sie beim Wischen nach 1 s aus und Tipps gingen ins Leere)
      const halt = () => { this._ut = Date.now(); this._hov = true; bar.classList.remove('idle'); clearTimeout(this._ht); this._ht = setTimeout(() => { this._hov = false; this._update(); }, 3000); };
      bar.addEventListener('touchstart', halt, { passive: true }); bar.addEventListener('touchmove', halt, { passive: true }); bar.addEventListener('touchend', halt, { passive: true });
      r.getElementById('row').addEventListener('scroll', () => { if (Date.now() - (this._ut || 0) < 1500 || this._hov) halt(); }, { passive: true });
      r.getElementById('row').addEventListener('click', (e) => { const b = e.target.closest('[data-i]'); if (b) this._go(+b.dataset.i); });
      // v3.0: Tippen und Wischen selbst auswerten -> reagiert sofort, auch waehrend das Dashboard noch nachlaeuft
      // (iOS verschluckt sonst den ersten Tipp/Wisch, solange die Seite noch scrollt)
      const row = r.getElementById('row'); let T = null;
      const tap = (x) => { const b = [...row.querySelectorAll('button[data-i]')].filter((n) => !n.hidden).find((n) => { const q = n.getBoundingClientRect(); return x >= q.left - 2 && x <= q.right + 2; }); if (b) this._go(+b.dataset.i); };
      row.addEventListener('touchstart', (e) => { const t = e.touches[0]; cancelAnimationFrame(this._ir); T = { x: t.clientX, y: t.clientY, sl: row.scrollLeft, mv: false, lx: t.clientX, lt: performance.now(), v: 0 }; }, { passive: true });
      row.addEventListener('touchmove', (e) => {
        if (!T) return; const t = e.touches[0], dx = t.clientX - T.x, now = performance.now();
        if (!T.mv && Math.hypot(dx, t.clientY - T.y) > 8) T.mv = true;
        if (T.mv) { row.scrollLeft = T.sl - dx; const dt = now - T.lt; if (dt > 0) T.v = (t.clientX - T.lx) / dt; T.lx = t.clientX; T.lt = now; }
        if (e.cancelable) e.preventDefault();
      }, { passive: false });
      row.addEventListener('touchend', (e) => {
        if (!T) return; const S = T; T = null; if (e.cancelable) e.preventDefault();
        if (!S.mv) { tap(e.changedTouches[0].clientX); return; }
        // Schwung nach dem Wischen
        let v = performance.now() - S.lt > 80 ? 0 : S.v * 16; const step = () => { if (Math.abs(v) < 0.5) return; row.scrollLeft -= v; v *= 0.93; this._ir = requestAnimationFrame(step); }; step();
      }, { passive: false });
      row.addEventListener('touchcancel', () => { T = null; }, { passive: true });
      // v3.1 DIAGNOSE (voruebergehend): Beruehrungen nahe der Leiste ins HA-Log schreiben
      if (!window.__swDiag) { window.__swDiag = true; let n = 0;
        const lg = (m) => { if (n++ > 60) return; try { this._hass && this._hass.callService('system_log', 'write', { logger: 'schnellwahl', level: 'warning', message: m }); } catch (x) {} };
        document.addEventListener('touchstart', (e) => { const t = e.touches[0], q = bar.getBoundingClientRect(); if (t.clientY > q.bottom + 120) return;
          const sc = this._scroller(this);
          lg(`touchstart y=${Math.round(t.clientY)} x=${Math.round(t.clientX)} leiste=${Math.round(q.top)}-${Math.round(q.bottom)} klassen=${bar.className} seitScroll=${Date.now() - (this._lsc || 0)}ms ziel=${(e.composedPath()[0] || {}).className || (e.composedPath()[0] || {}).tagName} scroller=${sc ? sc.tagName : 'window'}`); }, { capture: true, passive: true });
        document.addEventListener('touchend', (e) => { const t = e.changedTouches[0], q = bar.getBoundingClientRect(); if (t.clientY > q.bottom + 120) return; lg(`touchend y=${Math.round(t.clientY)} seitScroll=${Date.now() - (this._lsc || 0)}ms`); }, { capture: true, passive: true });
        window.addEventListener('scroll', () => { this._lsc = Date.now(); }, { capture: true, passive: true });
      }
      const hm = r.getElementById('home'); let H = null;
      hm.addEventListener('touchstart', (e) => { const t = e.touches[0]; H = { x: t.clientX, y: t.clientY }; }, { passive: true });
      hm.addEventListener('touchend', (e) => { if (!H) return; const t = e.changedTouches[0], ok = Math.hypot(t.clientX - H.x, t.clientY - H.y) < 12; H = null; if (e.cancelable) e.preventDefault(); if (ok) homeGo(); }, { passive: false });
      this._built = true; this._tg = null; this._act = -2; this._renderRow();
    }
    _renderRow() {
      const r = this._P && this._P.shadowRoot; if (!r) return;
      const I = this._items() || (this._findTargets() || []).map((t) => ({ name: t.name }));
      const h = '<span class="lens" id="lens"></span>' + I.map((x, i) => `<button data-i="${i}">${String(x.name).replace(/[<>&"]/g, '')}</button>`).join('');
      const row = r.getElementById('row'); if (row.innerHTML !== h) { row.innerHTML = h; this._act = -2; }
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
    _targets() {
      if (!this._tg || this._tg.some((t) => t.el && !t.el.isConnected)) {
        this._tg = this._findTargets(); if (!this._items()) this._renderRow();
        // v1.9: nur Bereiche zeigen, die fuer den angemeldeten Benutzer sichtbar sind (ausgeblendete Abschnitte haben keine Ueberschrift auf der Seite)
        const r = this._P && this._P.shadowRoot, row = r && r.getElementById('row');
        if (row && this._tg) [...row.querySelectorAll('button')].forEach((b, k) => { const v = !!(this._tg[k] && this._tg[k].el); if (b.hidden === v) b.hidden = !v; });
      }
      return this._tg || [];
    }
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
    _off() { return this._headerBottom() + 6 + 44 + (Number(this._c.abstand) || 0); }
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
      const r = this._P && this._P.shadowRoot; if (!r) return;
      const bar = r.getElementById('bar'); if (!bar) return;
      const hb = this._headerBottom(), vh = ancestor(this, ['HUI-VIEW-HEADER']), vw = ancestor(this, ['HUI-SECTIONS-VIEW', 'HUI-MASONRY-VIEW', 'HUI-VIEW']);
      const p = (vh || vw || document.body).getBoundingClientRect();
      // v1.3: einblenden, sobald die Szenen-Chips (Kopfbereich der Ansicht) unter der Kopfzeile verschwunden sind; mittig unter der Kopfzeile
      const show = (vh ? p.bottom < hb + 2 : window.scrollY > 80) && p.width > 0 && !!(this._tg || this._targets()).length && this.isConnected;
      if (p.width > 0) { const s = `top:${hb + 6}px;left:${Math.round(p.left + p.width / 2)}px;max-width:${Math.max(120, Math.round(p.width - 24))}px;`; if (bar.getAttribute('style') !== s) bar.setAttribute('style', s); }
      if (show && !bar.classList.contains('show')) this._tg = null; // beim Einblenden Sichtbarkeit der Bereiche neu pruefen
      bar.classList.toggle('show', show);
      // v1.4: nach ein paar Sekunden ohne Scrollen ausblenden (nicht solange Finger/Maus auf der Leiste)
      if (this._homeAus) { if (!show) { this._homeAus = false; bar.classList.remove('weg'); } else { bar.classList.add('idle'); return; } }
      if (show) { bar.classList.remove('idle'); clearTimeout(this._it); this._it = setTimeout(() => { if (!this._hov) bar.classList.add('idle'); }, (Number(this._c.ausblenden) || 1) * 1000); }
      // aktuellen Bereich bestimmen
      const lim = this._off() + 6; let a = -1;
      this._targets().forEach((t, k) => { if (t.el && t.el.getBoundingClientRect().top <= lim) a = k; });
      const sc = this._scroller(this); const atEnd = sc ? sc.scrollTop + sc.clientHeight >= sc.scrollHeight - 4 : window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atEnd && this._tg && this._tg.length && (window.scrollY > 0 || (sc && sc.scrollTop > 0))) { for (let k = this._tg.length - 1; k >= 0; k--) if (this._tg[k].el) { a = Math.max(a, k); break; } }
      if (a !== this._act && !this._lock) this._mark(a);
    }
    _mark(i, lock) {
      const r = this._P && this._P.shadowRoot; if (!r) return; this._act = i;
      r.getElementById('home').classList.toggle('on', i < 0);
      const row = r.getElementById('row'), bs = [...row.querySelectorAll('button')]; bs.forEach((b, k) => b.classList.toggle('on', k === i));
      const b = bs[i], ln = r.getElementById('lens');
      // v2.1: Glas-Linse gleitet unter den aktiven Reiter
      if (ln) { if (b && !b.hidden) { ln.style.left = b.offsetLeft + 'px'; ln.style.width = b.offsetWidth + 'px'; ln.style.opacity = '1'; } else ln.style.opacity = '0'; }
      const fing = !lock && Date.now() - (this._ut || 0) < 3000; // v2.4: nicht wegscrollen, waehrend/kurz nachdem der Finger die Leiste bewegt
      if (fing) {} else if (b) { const l = b.offsetLeft - row.clientWidth / 2 + b.offsetWidth / 2; row.scrollTo({ left: Math.max(0, l), behavior: 'smooth' }); }
      else if (i < 0) row.scrollTo({ left: 0, behavior: 'smooth' });
      // beim Springen kurz sperren, damit die Markierung nicht ueber die Zwischen-Bereiche flackert
      if (!lock) return; clearTimeout(this._lt); this._lock = true; this._lt = setTimeout(() => { this._lock = false; this._update(); }, 700);
    }
  }
  customElements.define(TAG, SchnellwahlCard);
  window.customCards = window.customCards || [];
  window.customCards.push({ type: TAG, name: 'Schnellwahl', description: 'Textreiter mit Home-Knopf zum Springen zwischen den Bereichen' });
})();

// ---------- visueller Editor (29.11.2026): Felder fuer die wichtigsten Optionen, alle uebrigen unter 'Weitere Optionen' ----------
(() => {
  const TAG = "schnellwahl-card", SCHEMA = [{"type": "grid", "name": "", "schema": [{"name": "ausblenden", "selector": {"number": {"mode": "box", "step": "any", "unit_of_measurement": "s"}}}, {"name": "kopf_abstand", "selector": {"number": {"mode": "box", "step": "any", "unit_of_measurement": "px"}}}]}, {"name": "abstand", "selector": {"number": {"mode": "box", "step": "any", "unit_of_measurement": "px"}}}, {"name": "bereiche", "selector": {"object": {}}}], LBL = {"ausblenden": "Ausblenden nach", "kopf_abstand": "Abstand zum Kopf", "abstand": "Abstand", "bereiche": "Bereiche", "title": "Titel"};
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
