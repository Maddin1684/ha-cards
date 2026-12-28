// bewegung.js v2.0 (28.12.2026): Zahlenwechsel mit den Kennwerten von iOS 26 (SwiftUI numericText): Federn, Unschaerfe, Verkleinern, Versatz je Zeichen; Rest gleitet an seinen Platz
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
  if (window.__bewegung) return; window.__bewegung = '2.0';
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
  const ende = (l) => { if (!LAUF.delete(l)) return; clearTimeout(l.t); l.auf.forEach((f) => f()); if (l.w.parentNode) l.w.replaceWith(l.n); };
  const texte = (el) => { const L = [], W = document.createTreeWalker(el, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, { acceptNode: (n) => (n.nodeType === 1 ? (/^(svg|style|script|ha-icon|input)$/.test(n.localName) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_SKIP) : NodeFilter.FILTER_ACCEPT) });
    while (W.nextNode()) L.push(W.currentNode); return L; };
  // v2.0: Ablauf und Werte wie SwiftUI numericText in iOS 26 (Kennwerte aus github.com/jeroen-meijer/cupertino_numeric_text, MIT):
  // gleicher Anfang und gleiches Ende bleiben stehen (und gleiten an ihren neuen Platz), alles dazwischen wechselt, Zeichen fuer Zeichen versetzt
  const NT = { dauer: 800, gross: 51 / 128, blur: 0.25, weg: 19 / 32, versatz: 119, spanne: 160 };
  const federn = (m, k, c) => { const w = Math.sqrt(k / m), d = c / (2 * Math.sqrt(k * m)); // Ausschlag 0 -> 1 zur Zeit t (s)
    if (d > 0.99) return (t) => 1 - (1 + w * t) * Math.exp(-w * t); const wd = w * Math.sqrt(1 - d * d); return (t) => 1 - Math.exp(-d * w * t) * (Math.cos(wd * t) + d * w / wd * Math.sin(wd * t)); };
  const BLENDE = federn(1, 344, 37), WEG = federn(2, 470, 34), PLATZ = federn(1, 157.91, 25.13), BILDER = Array.from({ length: 33 }, (_, i) => i / 32);
  const messer = document.createElement('canvas').getContext('2d'), tinte = new Map();
  const tinteVon = (el) => { const c = getComputedStyle(el), h = el.offsetHeight, f = `${c.fontWeight} ${c.fontSize} ${c.fontFamily}`, k = f + h; let t = tinte.get(k); if (t) return t; // Hoehe und Mitte der Ziffern
    const fs = parseFloat(c.fontSize) || 14; let a = fs * 0.71, mitte = h / 2; try { messer.font = f; const m = messer.measureText('0'); if (m.actualBoundingBoxAscent) { a = m.actualBoundingBoxAscent; mitte = (h - m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 2 + m.fontBoundingBoxAscent - a / 2; } } catch (x) {}
    t = { h: a, mitte }; if (tinte.size > 60) tinte.clear(); tinte.set(k, t); return t; };
  const zeichen = (el, kommt, auf, ti, delay) => { const r = auf ? 1 : -1, W = NT.weg * ti.h * r; el.style.transformOrigin = `50% ${ti.mitte}px`; el.style.willChange = 'transform, opacity, filter';
    el.animate(BILDER.map((u) => { const t = u * NT.dauer / 1000, f = u === 1 ? 1 : Math.min(1, BLENDE(t)), g = u === 1 ? 1 : WEG(t), da = kommt ? f : 1 - f, y = kommt ? W * (1 - g) : -W * g;
      return { opacity: da, transform: `translateY(${y.toFixed(2)}px) scale(${(NT.gross + (1 - NT.gross) * da).toFixed(4)})`, filter: `blur(${(NT.blur * ti.h * (1 - da)).toFixed(2)}px)` }; }), { duration: NT.dauer, delay, fill: 'both', easing: 'linear' }); };
  const gleit = (el, dx, art) => { if (Math.abs(dx) < 0.3) return null; return el.animate(BILDER.map((u) => { const v = u === 1 ? 0 : dx * (1 - PLATZ(u * 0.8)); return art === 'left' ? { left: v.toFixed(2) + 'px' } : { transform: `translateX(${v.toFixed(2)}px)` }; }), { duration: 800, easing: 'linear' }); };
  const neuesEl = (n, css, t) => { const e = document.createElement(n); e.style.cssText = css; if (t != null) e.textContent = t; return e; };
  const wertW = (t) => wert(t) * (/\dk?[\s\u00a0\u202f]*k[WV]/.test(t) ? 1000 : 1); // 950 W -> 1,2 kW steigt
  const roll = (n, a, b) => {
    const p = n.parentElement; if (!p || !sichtbar(p)) return; const IB = 'display:inline-block;white-space:pre', A = [...a], B = [...b], auf = wertW(b) >= wertW(a);
    let v = 0; const kurz = Math.min(A.length, B.length); while (v < kurz && A[v] === B[v]) v++; let e = 0; while (e < kurz - v && A[A.length - 1 - e] === B[B.length - 1 - e]) e++;
    const w = neuesEl('rz-w', 'white-space:pre'), l = { w, n, t: 0, auf: [] }, nachbarn = [...p.children].filter((x) => x.localName !== 'style').slice(0, 5);
    const baue = (Z) => { const V = v ? neuesEl('rz-g', IB, Z.slice(0, v).join('')) : null, M = Z.slice(v, Z.length - e).map((c) => neuesEl('rz-g', IB, c)), E = e ? neuesEl('rz-g', IB, Z.slice(Z.length - e).join('')) : null; w.replaceChildren(...[V, ...M, E].filter(Boolean)); return { V, M, E }; };
    const x = (el) => el.getBoundingClientRect().left;
    const alt = baue(A); n.replaceWith(w); LAUF.add(l); // kurz der alte Wert, um die alten Plaetze zu messen (wird nie gezeigt)
    const xV = alt.V && x(alt.V), xE = alt.E && x(alt.E), xM = alt.M.map(x), xN = nachbarn.map(x);
    const jetzt = baue(B), anker = neuesEl('rz-n', `${IB};position:relative;width:0`, '\u200b'); anker.setAttribute('aria-hidden', 'true'); w.prepend(anker);
    const x0 = x(anker), ti = tinteVon(anker), versatz = (k) => (k < 2 ? 0 : Math.min(NT.versatz, NT.spanne / (k - 1)));
    const dV = jetzt.V ? xV - x(jetzt.V) : 0, dE = jetzt.E ? xE - x(jetzt.E) : 0, dN = nachbarn.map((k, i) => xN[i] - x(k));
    const sG = versatz(alt.M.length), sK = versatz(jetzt.M.length);
    alt.M.forEach((g, i) => { g.style.cssText = `position:absolute;top:0;left:${(xM[i] - x0).toFixed(2)}px;white-space:pre`; anker.append(g); zeichen(g, false, auf, ti, i * sG); });
    jetzt.M.forEach((g, i) => zeichen(g, true, auf, ti, i * sK));
    if (jetzt.V) gleit(jetzt.V, dV); if (jetzt.E) gleit(jetzt.E, dE);
    nachbarn.forEach((k, i) => { if (Math.abs(dN[i]) < 0.3 || getComputedStyle(k).position !== 'static') return; k.style.position = 'relative'; const an = gleit(k, dN[i], 'left'); l.auf.push(() => { if (an) an.cancel(); k.style.position = ''; }); }); // Einheit daneben rutscht mit statt zu springen
    l.t = setTimeout(() => ende(l), NT.dauer + NT.spanne + 30);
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
