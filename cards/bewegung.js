// bewegung.js v1.4 (28.12.2026): Werte rollen weicher (Ziffern laufen als Walze durch, laenger, sanfter An-/Auslauf); Rundung der Kaesten zentral als --kasten-rundung
// bewegung.js v1.3 (28.12.2026): Aufklapper in allen Karten gleiten weich auf, Zeilen kommen kurz nacheinander (G); Plus/Minus bleiben
// bewegung.js v1.2 (28.12.2026): formen-test-card wieder raus (Rundung der Kaesten bleibt 10)
// bewegung.js v1.1 (28.12.2026): formen-test-card mit drei Stufen 10 / 14 / 18 zum Vergleichen
// bewegung.js v1.0 (28.12.2026): gemeinsame Apple-Bewegungen fuer alle Karten – Druckgefuehl + Haptik (B), Symbolwechsel (E), rollende Ziffern (F).
// Eine Datei fuer alle Karten: Die Karten rufen window.__rolle / window.__wechsel nur auf, wenn es sie gibt – ohne diese Ressource laeuft alles wie vorher.
// Bewegt wird nur beim Tippen oder wenn sich ein Wert aendert, nur transform/opacity, nie ausserhalb des Bildschirms; 'Bewegung reduzieren' schaltet alles ab.
(() => {
  if (window.__bewegung) return; window.__bewegung = '1.4';
  // Rundung aller Kaesten in den Karten – nur hier aendern (Karten nutzen var(--kasten-rundung, 18px))
  document.documentElement.style.setProperty('--kasten-rundung', '18px');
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

  // ---------- G: Aufklapper gleiten, Zeilen kommen kurz nacheinander ----------
  // Greift nach jedem Tipp von aussen: laeuft in der Karte ein Aufklapper (grid-template-rows) an, bekommt er die weiche Kurve;
  // zeichnet die Karte sich dabei neu (Beleuchtung, Abfallkalender) und springt, wird die Hoehe nachgeholt. Plus/Minus der Karten bleiben.
  const KLAPP = '.fb,.ex,.og,.pn,.ds,.pm,.sm,.am,.im,.det', NEU = '.kal,.lp';
  const gestaffelt = (el) => {
    let k = el, n = 0; while (k.children.length === 1 && n++ < 4) k = k.firstElementChild;
    [...k.children].filter((c) => c.localName !== 'style' && c.offsetHeight > 0).forEach((c, i) => {
      try { c.animate([{ transform: 'translateY(-10px)', opacity: 0 }, { transform: 'translateY(0)', opacity: 1 }], { duration: 460, delay: 50 + Math.min(i, 9) * 38, easing: WEICH, fill: 'backwards' }); } catch (x) {} });
  };
  const hoehe = (el, von, bis) => { try { const cl = { overflow: 'hidden', minHeight: '0px' }; el.animate([{ ...cl, height: von + 'px' }, { ...cl, height: bis + 'px' }], { duration: bis > von ? 460 : 320, easing: WEICH }); } catch (x) {} };
  addEventListener('click', (ev) => {
    if (ruhe.matches || !Element.prototype.animate) return;
    const W = [...new Set(ev.composedPath().filter((n) => n.nodeType === 11 && n.host && n.getAnimations && /-(card|row)$/.test(n.host.localName)))].slice(0, 2);
    const V = W.map((r) => ({ r, L: [...r.querySelectorAll(KLAPP)].map((e) => e.offsetHeight), n: r.querySelectorAll(NEU).length })); if (!V.length) return;
    const fertig = new WeakSet();
    const pruef = (letzte) => V.forEach(({ r, L, n }) => {
      const E = [...r.querySelectorAll(KLAPP)], gleich = E.length === L.length;
      r.getAnimations().forEach((a) => { const el = a.transitionProperty === 'grid-template-rows' && a.effect && a.effect.target; if (!el || fertig.has(el)) return; fertig.add(el);
        const i = E.indexOf(el), auf = gleich && i >= 0 ? L[i] < 4 : el.offsetHeight < 4; if (!auf && gleich && i >= 0 && el.offsetHeight < 4 && L[i] > 8) { if (sichtbar(el.parentElement)) hoehe(el, L[i], 0); return; } // Inhalt schon weg (Beleuchtung): Hoehe nachholen
        try { a.effect.updateTiming({ duration: auf ? 460 : 340, easing: WEICH }); } catch (x) {} if (auf && sichtbar(el.parentElement)) gestaffelt(el); });
      if (letzte) return;
      if (gleich) E.forEach((el, i) => { const h = el.offsetHeight; if (fertig.has(el) || Math.abs(h - L[i]) < 8 || (h > 4 && L[i] > 4) || !sichtbar(el.parentElement)) return; fertig.add(el); hoehe(el, L[i], h); if (h > L[i]) gestaffelt(el); });
      const N = r.querySelectorAll(NEU); if (N.length > n) N.forEach((el) => { if (fertig.has(el)) return; fertig.add(el); hoehe(el, 0, el.offsetHeight); gestaffelt(el); });
    });
    requestAnimationFrame(() => { pruef(false); requestAnimationFrame(() => pruef(true)); });
  }, { capture: true, passive: true });

  // ---------- F: rollende Ziffern ----------
  // const r = window.__rolle && window.__rolle(el); … neuen Inhalt setzen … r && r();
  // Es rollen nur reine Werte (Zahl + Einheit, keine Uhrzeiten/Dauern) und nur die geaenderten Ziffern; danach steht wieder normaler Text da.
  const WERT = /^\s*[−-]?\d[\d.,]*(?:[\s\u00a0\u202f]*(?!Uhr|Min|Sek|Std|min|s\b|h\b)[^\d\s:][^\d:]{0,7})?\s*$/, ZAHL = /[−-]?\d[\d.,]*/;
  const wert = (t) => parseFloat(ZAHL.exec(t)[0].replace('−', '-').replace(/\.(?=\d{3}(\D|$))/g, '').replace(',', '.')) || 0;
  const LAUF = new Set();
  const ende = (l) => { if (!LAUF.delete(l)) return; clearTimeout(l.t); if (l.w.parentNode) l.w.replaceWith(l.n); };
  const texte = (el) => { const L = [], W = document.createTreeWalker(el, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, { acceptNode: (n) => (n.nodeType === 1 ? (/^(svg|style|script|ha-icon|input)$/.test(n.localName) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_SKIP) : NodeFilter.FILTER_ACCEPT) });
    while (W.nextNode()) L.push(W.currentNode); return L; };
  const ROLL = 'cubic-bezier(.4,.05,.12,1)', MASKE = 'linear-gradient(transparent, #000 24%, #000 76%, transparent)', IST = /\d/;
  // v1.4: jede geaenderte Ziffer laeuft als Walze ueber die Zwischenziffern (steigend nach oben, fallend nach unten), oben/unten weich ausgeblendet
  const walze = (z, o, c, auf, i) => {
    const F = [o]; if (IST.test(o) && IST.test(c)) { let d = +o; while (d !== +c) { d = (d + (auf ? 1 : 9)) % 10; F.push(String(d)); } } else F.push(c);
    const h = z.offsetHeight; if (!h) return 0; const p = Math.round(h * 0.18), D = auf ? F : F.slice().reverse(), n = D.length - 1;
    const f = document.createElement('rz-f'), s = document.createElement('rz-s');
    f.style.cssText = `position:absolute;left:-.12em;right:-.12em;top:${-p}px;height:${h + 2 * p}px;overflow:hidden;-webkit-mask-image:${MASKE};mask-image:${MASKE}`;
    s.style.cssText = `position:absolute;left:0;right:0;top:${p}px;display:block`; f.setAttribute('aria-hidden', 'true');
    D.forEach((x) => { const e = document.createElement('rz-d'); e.style.cssText = `display:block;height:${h}px;text-align:center`; e.textContent = x || '\u00a0'; s.append(e); });
    f.append(s); z.append(f);
    const t = 760 + Math.min(n, 9) * 45, von = auf ? 0 : -n * h, bis = auf ? -n * h : 0;
    s.animate([{ transform: `translateY(${von}px)` }, { transform: `translateY(${bis}px)` }], { duration: t, delay: i * 45, easing: ROLL, fill: 'both' });
    return t + i * 45;
  };
  const roll = (n, a, b) => {
    const p = n.parentElement; if (!p || !sichtbar(p)) return;
    const w = document.createElement('rz-w'), l = { w, n, t: 0 }; w.style.cssText = 'white-space:pre';
    const nk = (x) => (x.match(/,\d+/) || [''])[0].length;
    if (nk(a) !== nk(b) || a.replace(ZAHL, '').trim() !== b.replace(ZAHL, '').trim()) { // andere Einheit (W -> kW): ganzer Wert blendet weich ueber
      w.style.display = 'inline-block'; w.textContent = b; n.replaceWith(w); LAUF.add(l);
      w.animate([{ opacity: 0, transform: 'translateY(30%)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 480, easing: WEICH }); l.t = setTimeout(() => ende(l), 500); return; }
    const auf = wert(b) >= wert(a), A = a.trimEnd(), B = b.trimEnd(), off = A.length - B.length, st = [];
    [...B].forEach((c, i) => { const o = A[i + off] === undefined ? '' : A[i + off]; if (o === c) { w.append(c); return; }
      const z = document.createElement('rz-z'), g = document.createElement('rz-g'); z.style.cssText = 'display:inline-block;position:relative;white-space:pre'; g.style.opacity = '0'; g.textContent = c; z.append(g); w.append(z); st.push([z, o, c]); });
    if (!st.length) return;
    n.replaceWith(w); LAUF.add(l); let m = 0; st.forEach(([z, o, c], i) => { m = Math.max(m, walze(z, o, c, auf, i)); });
    l.t = setTimeout(() => ende(l), m + 30);
  };
  window.__rolle = (el) => {
    if (!el) return null; [...LAUF].forEach((l) => { if (!l.w.isConnected || el.contains(l.w)) ende(l); });
    if (ruhe.matches || !Element.prototype.animate || !sichtbar(el)) return null;
    const K = texte(el), V = K.map((n) => n.nodeValue), M = new Map(K.map((n, i) => [n, V[i]]));
    return () => { try { const N = texte(el); let z = 0; // gleicher Textknoten (abgeglichene Karten), sonst gleiche Stelle
      N.forEach((n, i) => { const a = M.has(n) ? M.get(n) : N.length === V.length ? V[i] : null, b = n.nodeValue; if (z > 11 || a == null || a === b || !WERT.test(a) || !WERT.test(b)) return; z++; roll(n, a, b); }); } catch (x) { console.warn('bewegung', x); } };
  };

  // ---------- E: Symbolwechsel ----------
  // __wechsel(el): altes Symbol zieht sich zusammen, neues federt auf (dazwischen tauscht HA das Symbol). art 'neu': Inhalt ist schon getauscht, nur aufblenden. art 'text': weich einblenden.
  window.__wechsel = (el, art) => {
    if (!el || ruhe.matches || !el.animate || !sichtbar(el)) return; const zu = { transform: 'scale(.4)', opacity: 0 }, an = { transform: 'scale(1)', opacity: 1 };
    if (art === 'text') el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 420, easing: 'ease-out' });
    else if (art === 'neu') el.animate([{ ...zu, easing: FEDER }, an], { duration: 560 });
    else el.animate([{ ...an, easing: 'ease-in' }, { ...zu, offset: 0.17 }, { ...zu, offset: 0.34, easing: FEDER }, an], { duration: 820 });
  };
})();
