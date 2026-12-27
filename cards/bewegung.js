// bewegung.js v1.1 (28.12.2026): formen-test-card mit drei Stufen 10 / 14 / 18 zum Vergleichen
// bewegung.js v1.0 (28.12.2026): gemeinsame Apple-Bewegungen fuer alle Karten – Druckgefuehl + Haptik (B), Symbolwechsel (E), rollende Ziffern (F); formen-test-card (C, nur Test-Bereich).
// Eine Datei fuer alle Karten: Die Karten rufen window.__rolle / window.__wechsel nur auf, wenn es sie gibt – ohne diese Ressource laeuft alles wie vorher.
// Bewegt wird nur beim Tippen oder wenn sich ein Wert aendert, nur transform/opacity, nie ausserhalb des Bildschirms; 'Bewegung reduzieren' schaltet alles ab.
(() => {
  if (window.__bewegung) return; window.__bewegung = '1.1';
  const ruhe = window.matchMedia ? matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  const WEICH = 'cubic-bezier(.32,.72,0,1)';
  const FEDER = window.CSS && CSS.supports && CSS.supports('transition-timing-function', 'linear(0,1)')
    ? 'linear(0,.041,.139,.267,.404,.536,.656,.757,.84,.904,.952,.986,1.009,1.023,1.031,1.034,1.034,1.031,1.027,1.023,1.018,1.014,1.01,1.007,1)' : 'cubic-bezier(.3,1.4,.5,1)';
  const sichtbar = (e) => { if (document.visibilityState === 'hidden' || !e.isConnected) return false; const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && r.bottom > 0 && r.top < innerHeight; };

  // ---------- B: Druckgefuehl + Haptik ----------
  const IN = /^(hui-card|hui-badge|hui-view|hui-root)$/, NICHT = /^(input|textarea|select|video|ha-slider|ha-control-slider|ha-md-slider|ha-dialog|ha-md-dialog|hui-card-edit-mode|hui-dialog-edit-card|elmo-radar-card)$/;
  const ziel = (ev) => {
    const P = ev.composedPath().filter((n) => n.nodeType === 1); if (!P.some((n) => IN.test(n.localName)) || P.some((n) => NICHT.test(n.localName))) return null;
    let c = null;
    for (const n of P) {
      if (n.disabled) return null;
      if (n.localName === 'button' || n.getAttribute('role') === 'button') { c = n; break; }
      const cs = getComputedStyle(n); if (cs.cursor !== 'pointer') break;
      if (!/^(inline|contents|none)$/.test(cs.display) && !(n instanceof SVGElement)) c = n;
    }
    return c && /^(auto|manipulation)$/.test(getComputedStyle(c).touchAction) ? c : null; // Regler und Wisch-Knoepfe (touch-action none/pan-y) bleiben unberuehrt
  };
  const mass = (r) => (r.height > 170 || !r.width ? 0 : r.width <= 56 ? 0.88 : Math.max(0.93, 1 - 9 / r.width));
  let dr = null;
  const los = (mitFeder) => {
    const d = dr; if (!d) return; dr = null; clearTimeout(d.t); if (!d.an && !mitFeder) return;
    if (d.an) d.an.cancel(); if (!d.e.isConnected) return;
    // Karten mit eigenem :active-Zoom: der sitzt schon auf dem Element – dann nur die Feder beim Loslassen
    try { d.e.animate([{ transform: `scale(${d.s})` }, { transform: 'scale(1)' }], { duration: mitFeder ? 480 : 220, easing: mitFeder ? FEDER : WEICH, composite: 'add' }); } catch (x) {}
  };
  addEventListener('pointerdown', (ev) => {
    los(false); if (ruhe.matches || !ev.isPrimary || ev.button) return;
    const e = ziel(ev), s = e && mass(e.getBoundingClientRect()); if (!s) return;
    const d = dr = { e, s, an: null, t: 0 };
    d.t = setTimeout(() => { if (dr !== d || !e.isConnected) return; let m = null; try { m = new DOMMatrix(getComputedStyle(e).transform); } catch (x) {}
      if (m && m.a < 0.995 && m.a > 0.7 && !m.b) return; // eigener :active-Zoom
      try { d.an = e.animate([{ transform: 'scale(1)' }, { transform: `scale(${s})` }], { duration: 130, easing: 'ease-out', fill: 'forwards', composite: 'add' }); } catch (x) {} }, 45); // kurz warten: beim Scrollen soll nichts zucken
  }, { capture: true, passive: true });
  addEventListener('pointerup', () => los(true), { capture: true, passive: true });
  addEventListener('pointercancel', () => los(false), { capture: true, passive: true });
  // Haptik: ein kurzer Tick je Tipp – nur, wenn die Karte (oder HA) nicht selbst schon einen ausloest
  let hz = 0; addEventListener('haptic', () => { hz = Date.now(); });
  addEventListener('click', (ev) => { if (!ev.isTrusted || !ziel(ev)) return; const t = Date.now();
    setTimeout(() => { if (hz < t) dispatchEvent(new CustomEvent('haptic', { detail: 'light' })); }, 40); }, { capture: true, passive: true });

  // ---------- F: rollende Ziffern ----------
  // const r = window.__rolle && window.__rolle(el); … neuen Inhalt setzen … r && r();
  // Es rollen nur reine Werte (Zahl + Einheit, keine Uhrzeiten/Dauern) und nur die geaenderten Ziffern; danach steht wieder normaler Text da.
  const WERT = /^\s*[−-]?\d[\d.,]*(?:[\s\u00a0\u202f]*(?!Uhr|Min|Sek|Std|min|s\b|h\b)[^\d\s:][^\d:]{0,7})?\s*$/, ZAHL = /[−-]?\d[\d.,]*/;
  const wert = (t) => parseFloat(ZAHL.exec(t)[0].replace('−', '-').replace(/\.(?=\d{3}(\D|$))/g, '').replace(',', '.')) || 0;
  const LAUF = new Set();
  const ende = (l) => { if (!LAUF.delete(l)) return; clearTimeout(l.t); if (l.w.parentNode) l.w.replaceWith(l.n); };
  const texte = (el) => { const L = [], W = document.createTreeWalker(el, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, { acceptNode: (n) => (n.nodeType === 1 ? (/^(svg|style|script|ha-icon|input)$/.test(n.localName) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_SKIP) : NodeFilter.FILTER_ACCEPT) });
    while (W.nextNode()) L.push(W.currentNode); return L; };
  const roll = (n, a, b) => {
    const p = n.parentElement; if (!p || !sichtbar(p)) return;
    const auf = wert(b) >= wert(a), w = document.createElement('rz-w'); w.style.cssText = 'white-space:pre'; let k = 0;
    const kd = (a.match(/,\d+/) || [''])[0].length !== (b.match(/,\d+/) || [''])[0].length; if (kd) return; // andere Nachkommastellen: nicht vergleichbar
    const A = a.trimEnd(), B = b.trimEnd(), off = A.length - B.length, st = [];
    [...B].forEach((c, i) => { const o = A[i + off] === undefined ? '' : A[i + off];
      if (o === c) { w.append(c); return; }
      const z = document.createElement('rz-z'), neu = document.createElement('rz-n'); z.style.cssText = 'display:inline-block;position:relative;white-space:pre'; neu.style.cssText = 'display:inline-block'; neu.textContent = c; z.append(neu);
      const alt = document.createElement('rz-a'); alt.style.cssText = 'position:absolute;right:0;top:0;opacity:0'; alt.setAttribute('aria-hidden', 'true'); alt.textContent = o; z.append(alt); w.append(z); st.push([neu, alt, k++]); });
    if (!st.length) return;
    n.replaceWith(w); const y = auf ? 55 : -55, l = { w, n, t: 0 }; LAUF.add(l);
    st.forEach(([neu, alt, i]) => { const o = { duration: 460, delay: i * 35, easing: WEICH, fill: 'both' };
      neu.animate([{ transform: `translateY(${y}%)`, opacity: 0 }, { transform: 'none', opacity: 1 }], o); alt.animate([{ transform: 'none', opacity: 1 }, { transform: `translateY(${-y}%)`, opacity: 0 }], o); });
    l.t = setTimeout(() => ende(l), 480 + st.length * 35);
  };
  window.__rolle = (el) => {
    if (!el) return null; [...LAUF].forEach((l) => { if (!l.w.isConnected || el.contains(l.w)) ende(l); });
    if (ruhe.matches || !Element.prototype.animate || !sichtbar(el)) return null;
    const K = texte(el), V = K.map((n) => n.nodeValue), M = new Map(K.map((n, i) => [n, V[i]]));
    return () => { try { const N = texte(el); let z = 0; // gleicher Textknoten (abgeglichene Karten), sonst gleiche Stelle
      N.forEach((n, i) => { const a = M.has(n) ? M.get(n) : N.length === V.length ? V[i] : null, b = n.nodeValue; if (z > 11 || a == null || a === b || !WERT.test(a) || !WERT.test(b) || a.replace(ZAHL, '').trim() !== b.replace(ZAHL, '').trim()) return; z++; roll(n, a, b); }); } catch (x) { console.warn('bewegung', x); } };
  };

  // ---------- E: Symbolwechsel ----------
  // __wechsel(el): altes Symbol zieht sich zusammen, neues federt auf (dazwischen tauscht HA das Symbol). art 'neu': Inhalt ist schon getauscht, nur aufblenden. art 'text': weich einblenden.
  window.__wechsel = (el, art) => {
    if (!el || ruhe.matches || !el.animate || !sichtbar(el)) return; const zu = { transform: 'scale(.4)', opacity: 0 }, an = { transform: 'scale(1)', opacity: 1 };
    if (art === 'text') el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 420, easing: 'ease-out' });
    else if (art === 'neu') el.animate([{ ...zu, easing: FEDER }, an], { duration: 560 });
    else el.animate([{ ...an, easing: 'ease-in' }, { ...zu, offset: 0.17 }, { ...zu, offset: 0.34, easing: FEDER }, an], { duration: 820 });
  };

  // ---------- C (nur Test-Bereich): dieselbe Karte mit runderen Innenkaesten, umschaltbar ----------
  // type: custom:formen-test-card · card: { … beliebige eigene Karte … }
  const TAG = 'formen-test-card'; if (customElements.get(TAG)) return;
  class F extends HTMLElement {
    setConfig(c) { if (!c || !c.card) throw new Error('card fehlt'); this._c = c; this._w = [10, 14, 18]; this._neu = 14; this._k = null; this._bau(); }
    set hass(h) { this._h = h; if (this._k) this._k.hass = h; }
    getCardSize() { return 6; } getGridOptions() { return { columns: 12, rows: 'auto' }; }
    connectedCallback() { clearInterval(this._iv); this._iv = setInterval(() => this._rund(), 1200); } disconnectedCallback() { clearInterval(this._iv); }
    async _bau() {
      const c = this._c, r = this.shadowRoot || this.attachShadow({ mode: 'open' });
      r.innerHTML = `<style>:host{display:block}.s{position:relative;display:grid;grid-template-columns:repeat(3,1fr);height:32px;margin:0 0 8px;padding:2px;border-radius:9px;background:rgba(118,118,128,.24)}.s i{position:absolute;top:2px;bottom:2px;left:2px;width:calc((100% - 4px) / 3);border-radius:7px;background:#636366;transition:transform .4s ${WEICH}}.s button{position:relative;border:0;background:none;color:#fff;font:inherit;font-size:13px;cursor:pointer;-webkit-tap-highlight-color:transparent}</style><div class="s"><i style="transform:translateX(100%)"></i>${this._w.map((x) => `<button>${x === 10 ? 'Bisher 10' : x}</button>`).join('')}</div><div id="k"></div>`;
      r.querySelectorAll('button').forEach((b, i) => b.addEventListener('click', () => { this._neu = i ? this._w[i] : 0; r.querySelector('.s i').style.transform = `translateX(${i * 100}%)`; this._rund(); }));
      const H = window.loadCardHelpers ? await window.loadCardHelpers() : null; if (!H || this._c !== c) return;
      const k = H.createCardElement(c.card); this._k = k; if (this._h) k.hass = this._h; r.getElementById('k').replaceChildren(k); [80, 400].forEach((t) => setTimeout(() => this._rund(), t));
    }
    // Kaesten mit Rundung 10 suchen und je Klasse eine Regel setzen (Karten zeichnen sich neu – die Regel bleibt)
    _rund() {
      const sr = this._k && this._k.shadowRoot; if (!sr) return; let st = sr.querySelector('style[data-form]'); if (!st) { st = document.createElement('style'); st.dataset.form = '1'; sr.appendChild(st); this._kl = new Set(); }
      if (this._neu) sr.querySelectorAll('ha-card div[class]').forEach((e) => { const n = e.classList[0]; if (!this._kl.has(n) && e.offsetWidth > 180 && getComputedStyle(e).borderTopLeftRadius === '10px') this._kl.add(n); });
      const css = this._neu && this._kl.size ? [...this._kl].map((n) => `ha-card .${CSS.escape(n)}`).join(',') + `{border-radius:${this._neu}px!important}` : ''; if (st.textContent !== css) st.textContent = css;
    }
  }
  customElements.define(TAG, F);
})();
