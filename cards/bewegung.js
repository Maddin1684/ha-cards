// bewegung.js v1.9 (28.12.2026): Zahlenwechsel fliessender – alte und neue Ziffer als eine weiche Bewegung (0,85 s), ohne Nachfedern
// bewegung.js v1.8 (28.12.2026): Werte wechseln wie bei Apple – nur die geaenderten Ziffern, alte rutscht unscharf weg, neue federt nach (statt Walze ueber alle Zwischenziffern)
// bewegung.js v1.7 (28.12.2026): Umschalter in Glas (--auswahl-pille), Pille wechselt beim Gleiten die Farbe, wenn der Knopf eine eigene hat (--pb/--pt)
// bewegung.js v1.6 (28.12.2026): Zeilen geben beim Antippen ohne Verschieben nach (kurz blasser), aufgeklappte Zeilen blenden nur ein – Symbole bleiben ruhig
// bewegung.js v1.5 (28.12.2026): kein seitliches Wackeln mehr beim Aufklappen; Umschalter in allen Karten gleiten wie beim Alarm (auch ziehbar)
// bewegung.js v1.4 (28.12.2026): Werte rollen weicher (Ziffern laufen als Walze durch, laenger, sanfter An-/Auslauf); Rundung der Kaesten zentral als --kasten-rundung
// bewegung.js v1.3 (28.12.2026): Aufklapper in allen Karten gleiten weich auf, Zeilen kommen kurz nacheinander (G); Plus/Minus bleiben
// bewegung.js v1.2 (28.12.2026): formen-test-card wieder raus (Rundung der Kaesten bleibt 10)
// bewegung.js v1.1 (28.12.2026): formen-test-card mit drei Stufen 10 / 14 / 18 zum Vergleichen
// bewegung.js v1.0 (28.12.2026): gemeinsame Apple-Bewegungen fuer alle Karten – Druckgefuehl + Haptik (B), Symbolwechsel (E), rollende Ziffern (F).
// Eine Datei fuer alle Karten: Die Karten rufen window.__rolle / window.__wechsel nur auf, wenn es sie gibt – ohne diese Ressource laeuft alles wie vorher.
// Bewegt wird nur beim Tippen oder wenn sich ein Wert aendert, nur transform/opacity, nie ausserhalb des Bildschirms; 'Bewegung reduzieren' schaltet alles ab.
(() => {
  if (window.__bewegung) return; window.__bewegung = '1.9';
  // Rundung aller Kaesten in den Karten – nur hier aendern (Karten nutzen var(--kasten-rundung, 18px))
  document.documentElement.style.setProperty('--kasten-rundung', '18px');
  document.documentElement.style.setProperty('--auswahl-pille', 'rgba(255,255,255,.2)'); // gewaehlter Teil aller Umschalter (Glas)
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
  let dr = null, frei = null; // frei: laufende Loslass-Bewegung
  const los = (mitFeder) => {
    const d = dr; if (!d) return; dr = null; clearTimeout(d.t); if (!d.an && !mitFeder) return;
    if (d.an) d.an.cancel(); if (!d.e.isConnected) return;
    // Karten mit eigenem :active-Zoom: der sitzt schon auf dem Element – dann nur die Feder beim Loslassen
    // v1.6: breite Zeilen werden nur kurz blasser, nicht kleiner – sonst rutschen Symbole und Text seitlich
    if (d.breit) { if (d.an || mitFeder) try { d.e.animate([{ opacity: 0.62 }, { opacity: 1 }], { duration: 260, easing: 'ease-out' }); } catch (x) {} return; }
    const f = mitFeder;
    try { frei = { e: d.e, an: d.e.animate([{ transform: `scale(${d.s})` }, { transform: 'scale(1)' }], { duration: f ? 480 : 220, easing: f ? FEDER : WEICH, composite: 'add' }) }; } catch (x) {}
  };
  addEventListener('pointerdown', (ev) => {
    los(false); if (ruhe.matches || !ev.isPrimary || ev.button) return;
    if (segVon(ev)) return; const e = ziel(ev), s = e && mass(e.getBoundingClientRect()); if (!s) return;
    const d = dr = { e, s, an: null, t: 0, breit: e.offsetWidth > 160 };
    d.t = setTimeout(() => { if (dr !== d || !e.isConnected) return;
      if (d.breit) { try { d.an = e.animate([{ opacity: 1 }, { opacity: 0.62 }], { duration: 110, easing: 'ease-out', fill: 'forwards' }); } catch (x) {} return; }
      let m = null; try { m = new DOMMatrix(getComputedStyle(e).transform); } catch (x) {}
      if (m && m.a < 0.995 && m.a > 0.7 && !m.b) return; // eigener :active-Zoom
      try { d.an = e.animate([{ transform: 'scale(1)' }, { transform: `scale(${s})` }], { duration: 130, easing: 'ease-out', fill: 'forwards', composite: 'add' }); } catch (x) {} }, 45); // kurz warten: beim Scrollen soll nichts zucken
  }, { capture: true, passive: true });
  addEventListener('pointerup', () => los(true), { capture: true, passive: true });
  addEventListener('pointercancel', () => los(false), { capture: true, passive: true });
  // Haptik: ein kurzer Tick je Tipp – nur, wenn die Karte (oder HA) nicht selbst schon einen ausloest
  let hz = 0; addEventListener('haptic', () => { hz = Date.now(); });
  addEventListener('click', (ev) => { if (!ev.isTrusted || !(segVon(ev) || ziel(ev))) return; const t = Date.now();
    setTimeout(() => { if (hz < t) dispatchEvent(new CustomEvent('haptic', { detail: 'light' })); }, 40); }, { capture: true, passive: true });

  // ---------- G: Aufklapper gleiten, Zeilen kommen kurz nacheinander ----------
  // Greift nach jedem Tipp von aussen: laeuft in der Karte ein Aufklapper (grid-template-rows) an, bekommt er die weiche Kurve;
  // zeichnet die Karte sich dabei neu (Beleuchtung, Abfallkalender) und springt, wird die Hoehe nachgeholt. Plus/Minus der Karten bleiben.
  const KLAPP = '.fb,.ex,.og,.pn,.ds,.pm,.sm,.am,.im,.det', NEU = '.kal,.lp';
  const gestaffelt = (el) => {
    if (frei && frei.e.contains(el)) { frei.an.cancel(); frei = null; } // Zeile nicht mehr skalieren, wenn ihr Innenbereich aufgeht
    let k = el, n = 0; while (k.children.length === 1 && n++ < 4) k = k.firstElementChild;
    [...k.children].filter((c) => c.localName !== 'style' && c.offsetHeight > 0).forEach((c, i) => {
      try { c.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 460, delay: 50 + Math.min(i, 9) * 38, easing: WEICH, fill: 'backwards' }); } catch (x) {} });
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

  // ---------- D: Umschalter – gewaehlter Teil gleitet zur neuen Stelle, auch ziehbar ----------
  // Gilt fuer .seg/.sg/.pm/.fl/.ic mit position:relative und einem Kind mit Klasse on (oder a). Die Karten brauchen keinen Code dafuer:
  // Ablegen/Tippen loest den normalen Klick aus; bis HA den neuen Zustand meldet, bleibt die Pille schon an der neuen Stelle (hoechstens 6 s).
  const SEG = '.seg,.sg,.pm,.fl,.ic', GLEIT = 'cubic-bezier(.3,1.2,.5,1)';
  const segInfo = (C) => { if (!C || C.classList.contains('kap')) return null; const K = [...C.children].filter((k) => /^(button|span)$/.test(k.localName)), S = K.findIndex((k) => k.classList.contains('on') || k.classList.contains('a'));
    return K.length > 1 && S >= 0 && getComputedStyle(C).position === 'relative' ? { C, K, S } : null; };
  function segVon(ev) { for (const n of ev.composedPath()) { if (n.nodeType !== 1) { if (n.nodeType === 11) return null; continue; } if (n.matches(SEG)) { const f = segInfo(n); if (f) return f; } } return null; }
  const lageVon = (k) => ({ x: k.offsetLeft, w: k.offsetWidth });
  const pille = (f) => { const S = f.K[f.S], cs = getComputedStyle(S), p = document.createElement('rz-p');
    p.style.cssText = `position:absolute;left:0;top:${S.offsetTop}px;height:${S.offsetHeight}px;width:${S.offsetWidth}px;border-radius:${cs.borderTopLeftRadius};background:${f.bg || cs.backgroundColor};z-index:-1;pointer-events:none;transform:translateX(${S.offsetLeft}px)`; f.C.append(p); return p; };
  let lauf = null;
  const stumm = (m, el, kf) => { if (!m.has(el)) m.set(el, el.animate([kf, kf], { duration: 1e6 })); };
  const stopp = () => { if (!lauf) return; const l = lauf; lauf = null; cancelAnimationFrame(l.r); if (l.p) l.p.remove(); l.m.forEach((a) => a.cancel()); };
  const GLAS = 'rgba(255,255,255,.2)', eigen = (el, n) => getComputedStyle(el).getPropertyValue(n).trim(); // --pb/--pt am Knopf: eigene Flaeche/Schrift (z. B. Sauna-Ambiente)
  const gleite = (root, idx, ti, von, bg) => {
    stopp(); const l = lauf = { r: 0, p: null, m: new Map(), t: performance.now(), bg };
    const bild = () => { if (lauf !== l) return; const f = segInfo(root.querySelectorAll(SEG)[idx]), dt = performance.now() - l.t; if (!f || !f.K[ti]) return stopp();
      const da = f.S === ti; if ((da && dt > 460) || dt > 6000) return stopp();
      if (!l.p || l.p.parentNode !== f.C) { const zb = eigen(f.K[ti], '--pb') || (eigen(f.K[f.S], '--pb') ? GLAS : bg); f.bg = l.bg = zb; if (l.p) l.p.remove(); l.p = pille(f); const z = lageVon(f.K[ti]); l.p.style.transform = `translateX(${z.x}px)`; l.p.style.width = z.w + 'px';
        const a = l.p.animate([{ transform: `translateX(${von.x}px)`, width: von.w + 'px', backgroundColor: bg }, { transform: `translateX(${z.x}px)`, width: z.w + 'px', backgroundColor: zb }], { duration: 440, easing: GLEIT }); a.currentTime = Math.min(440, dt); }
      stumm(l.m, f.K[ti], { backgroundColor: 'transparent', color: eigen(f.K[ti], '--pt') || '#fff' }); if (!da) stumm(l.m, f.K[f.S], { backgroundColor: 'transparent', color: getComputedStyle(f.K.find((k, i) => i !== f.S && i !== ti) || f.K[ti]).color });
      l.r = requestAnimationFrame(bild); };
    bild();
  };
  const segStart = (f, ti, von) => { const root = f.C.getRootNode(), idx = [...root.querySelectorAll(SEG)].indexOf(f.C), bg = lauf ? lauf.bg : getComputedStyle(f.K[f.S]).backgroundColor; requestAnimationFrame(() => gleite(root, idx, ti, von, bg)); };
  let zieh = null, sperre = 0;
  addEventListener('click', (ev) => {
    if (ev.isTrusted && Date.now() < sperre) { sperre = 0; ev.stopImmediatePropagation(); ev.preventDefault(); return; } // Klick nach dem Ziehen gehoert keinem Element
    if (!ev.isTrusted || ruhe.matches) return; const f = segVon(ev); if (!f) return; const P = ev.composedPath(), ti = f.K.findIndex((k) => P.includes(k)); if (ti < 0 || ti === f.S) return;
    if (!lauf) segStart(f, ti, lageVon(f.K[f.S])); else { const p = lauf.p && lauf.p.isConnected ? lauf.p : null, m = p && new DOMMatrix(getComputedStyle(p).transform), von = p ? { x: m.e, w: p.offsetWidth } : lageVon(f.K[f.S]); segStart(f, ti, von); }
  }, true);
  addEventListener('pointerdown', (ev) => { zieh = null; if (!ev.isPrimary || ev.button || ruhe.matches) return; const f = segVon(ev); if (f && !lauf) zieh = { f, x: ev.clientX, y: ev.clientY, id: ev.pointerId, p: null, L: f.K.map(lageVon), m: new Map() }; }, { capture: true, passive: true });
  addEventListener('pointermove', (ev) => { const z = zieh; if (!z || ev.pointerId !== z.id) return; const d = ev.clientX - z.x, f = z.f;
    if (!z.p) { if (Math.abs(ev.clientY - z.y) > 10) { zieh = null; return; } if (Math.abs(d) < 8) return; if (!f.C.isConnected) { zieh = null; return; } z.p = pille(f); stumm(z.m, f.K[f.S], { backgroundColor: 'transparent' }); try { f.C.setPointerCapture(ev.pointerId); } catch (x) {} }
    const A = z.L, n = A.length - 1, x = Math.max(A[0].x, Math.min(A[n].x, A[f.S].x + d)); let j = 0; while (j < n - 1 && x > A[j + 1].x) j++; const t = Math.min(1, (x - A[j].x) / ((A[j + 1].x - A[j].x) || 1)), w = A[j].w + (A[j + 1].w - A[j].w) * t;
    z.i = Math.round(j + t); z.l = { x, w }; z.p.style.transform = `translateX(${x}px)`; z.p.style.width = w + 'px'; }, { capture: true, passive: true });
  const ablegen = (ev) => { const z = zieh; zieh = null; if (!z || !z.p) return; const f = z.f, weg = ev.type === 'pointercancel', ti = weg ? f.S : z.i; if (!weg) sperre = Date.now() + 350;
    z.p.remove(); z.m.forEach((a) => a.cancel()); if (!f.C.isConnected) return; segStart(f, ti, z.l);
    if (ti !== f.S) { dispatchEvent(new CustomEvent('haptic', { detail: 'light' })); f.K[ti].click(); } };
  addEventListener('pointerup', ablegen, { capture: true, passive: true }); addEventListener('pointercancel', ablegen, { capture: true, passive: true });

  // ---------- F: rollende Ziffern ----------
  // const r = window.__rolle && window.__rolle(el); … neuen Inhalt setzen … r && r();
  // Es rollen nur reine Werte (Zahl + Einheit, keine Uhrzeiten/Dauern) und nur die geaenderten Ziffern; danach steht wieder normaler Text da.
  const WERT = /^\s*[−-]?\d[\d.,]*(?:[\s\u00a0\u202f]*(?!Uhr|Min|Sek|Std|min|s\b|h\b)[^\d\s:][^\d:]{0,7})?\s*$/, ZAHL = /[−-]?\d[\d.,]*/;
  const wert = (t) => parseFloat(ZAHL.exec(t)[0].replace('−', '-').replace(/\.(?=\d{3}(\D|$))/g, '').replace(',', '.')) || 0;
  const LAUF = new Set();
  const ende = (l) => { if (!LAUF.delete(l)) return; clearTimeout(l.t); if (l.w.parentNode) l.w.replaceWith(l.n); };
  const texte = (el) => { const L = [], W = document.createTreeWalker(el, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, { acceptNode: (n) => (n.nodeType === 1 ? (/^(svg|style|script|ha-icon|input)$/.test(n.localName) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_SKIP) : NodeFilter.FILTER_ACCEPT) });
    while (W.nextNode()) L.push(W.currentNode); return L; };
  // v1.8: wie Apple (numericText) – nur die geaenderte Ziffer wechselt, steigend nach oben, fallend nach unten
  // v1.9: alte und neue Ziffer laufen als eine Bewegung (gleiche Zeit, gleiche Kurve, sanfter An- und Auslauf, kein Nachfedern), weich ineinander geblendet
  const FLUSS = 'cubic-bezier(.45,.05,.15,1)';
  const tausch = (z, g, o, auf, i) => {
    const h = auf ? 1 : -1, zeit = { duration: 850, delay: i * 50, fill: 'both' }; if (!z.offsetHeight) return 0;
    const lauf1 = (el, K, bl) => { el.style.willChange = 'transform, opacity, filter'; el.animate(K, { ...zeit, easing: FLUSS }); el.animate(bl, { ...zeit, easing: 'linear' }); };
    if (o) { const a = document.createElement('rz-a'); a.setAttribute('aria-hidden', 'true'); a.style.cssText = 'position:absolute;left:0;top:0;display:block'; a.textContent = o; z.append(a);
      lauf1(a, [{ transform: 'translateY(0) scale(1)' }, { transform: `translateY(${-h * 62}%) scale(.88)` }], [{ opacity: 1, filter: 'blur(0px)' }, { opacity: 0.5, filter: 'blur(1.2px)', offset: 0.27 }, { opacity: 0, filter: 'blur(3px)', offset: 0.48 }, { opacity: 0, filter: 'blur(3px)' }]); }
    g.style.display = 'inline-block';
    lauf1(g, [{ transform: `translateY(${h * 62}%) scale(.88)` }, { transform: 'translateY(0) scale(1)' }], [{ opacity: 0, filter: 'blur(3px)' }, { opacity: 0, filter: 'blur(3px)', offset: 0.12 }, { opacity: 0.6, filter: 'blur(1.2px)', offset: 0.36 }, { opacity: 1, filter: 'blur(0px)', offset: 0.62 }, { opacity: 1, filter: 'blur(0px)' }]);
    return 850 + i * 50;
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
      const z = document.createElement('rz-z'), g = document.createElement('rz-g'); z.style.cssText = 'display:inline-block;position:relative;white-space:pre'; g.textContent = c; z.append(g); w.append(z); st.push([z, g, o]); });
    if (!st.length) return;
    n.replaceWith(w); LAUF.add(l); let m = 0; st.forEach(([z, g, o], i) => { m = Math.max(m, tausch(z, g, o, auf, i)); });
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
