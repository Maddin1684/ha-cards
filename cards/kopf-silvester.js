// kopf-silvester v1.11 (01.01.2027): am 1.1. laeuft das Feuerwerk durchgehend bis Mitternacht, im Wechsel staerker und schwaecher (vorher nur 20 s alle 5 Min.)
// kopf-silvester v1.10 (31.12.2026): goldener Punkt fuellt sich, solange der Countdown zu sehen ist, danach der Punkt der Seiten bis zum naechsten Mal
// kopf-silvester v1.9 (31.12.2026): letzte Minute und Neujahrsgruss bleiben stehen (bleibt), waehrend anderes Laufendes nach 8 s zum Punkt wird
// kopf-silvester v1.8 (31.12.2026): Sterne kommen nach Sonnenuntergang einzeln dazu und werden bis gegen 21 Uhr mehr und heller, Milchstrasse erst bei richtiger Dunkelheit (nach Sonnenhoehe)
// kopf-silvester v1.7 (31.12.2026): mehr Abstand zu den Wischpunkten – sind sie da, rueckt der Inhalt 4 px hoch
// kopf-silvester v1.6 (31.12.2026): erscheint gleich beim Oeffnen und dann im Wechsel (8 s da, 10 s weg); weggewischt = 2 Min. Ruhe; Wunderkerze steht auf dem Trennstrich zu den Personen; Huegel und Windraeder in den Farben der Sonnenbahn
// kopf-silvester v1.5 (31.12.2026): Wunderkerze brennt von 10 Uhr bis Mitternacht durchgehend ganz herunter (vorher bei jedem Erscheinen neu)
// kopf-silvester v1.4 (31.12.2026): Std./Min./Sek. klein unter den Zahlen; zwei kleine Windraeder auf durchsichtigem Huegel zwischen Jahreszahl und Wunderkerze
// kopf-silvester v1.3 (31.12.2026): leichtes Feuerwerk tagsueber, nachts Sterne mit feiner Milchstrasse, ab 23:30 grosses Finale (jede Minute 15 s), ab 0:00 Fontaenen und Raketen; Goldverlauf der Jahreszahl kraeftiger, mit Glanz
// kopf-silvester v1.2 (31.12.2026): ohne Gluecksbringer
// kopf-silvester v1.1 (31.12.2026): Countdown auch selbst waehlbar – am 31.12. den ganzen Tag per Wischen, bleibt dann stehen (Wunderkerze brennt ueber den Tag herunter); automatisch erscheint er weiter
// kopf-silvester v1.0 (31.12.2026): Countdown bis Neujahr in der Kopf-Kapsel: rollende Uhr, Wunderkerze, Glücksbringer (Klee, Hufeisen, Marienkäfer, Glückspilz, Schwein), Jahreszahl im Verlauf der Bericht-Zahlen.
// 31.12.: beim Öffnen und dann im Wechsel 8 s da, 10 s weg (ab 23:30 15 s da), letzte Minute bleibt stehen, letzte 10 s groß mit Ring. 1.1. ganztags „Frohes neues Jahr!“ mit Feuerwerk (kopf-inhalte.js reicht es als Laufendes weiter).
// Kommt jedes Jahr von selbst wieder. Testen: window.__silvesterVersatz = Millisekunden, um die die Uhr vorgeht.
(() => {
  if (window.kopfSilvester) return;
  const jetzt = () => Date.now() + (window.__silvesterVersatz || 0), GOLD = '#ffd60a';
  const ruhig = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
  // phase: lauf (31.12.), minute (letzte 60 s), neu (1.1.), '' sonst
  const lage = () => { const j = jetzt(), d = new Date(j), y = d.getFullYear(); if (d.getMonth() === 11 && d.getDate() === 31) { const rest = new Date(y + 1, 0, 1) - j; return { ph: rest <= 6e4 ? 'minute' : 'lauf', rest, jahr: y + 1 }; }
    if (d.getMonth() === 0 && d.getDate() === 1) return { ph: 'neu', rest: 0, jahr: y, seit: j - new Date(y, 0, 1) }; return { ph: '', rest: 0, jahr: y }; };
  const zz = (n) => String(n).padStart(2, '0'), WEICH = 'cubic-bezier(.32,.72,0,1)';

  // ---- Inhalt links in der Kapsel ----
  const CSS = `:host { display:block; flex:none; width:206px; max-width:100%; height:46px; color:#fff; } .z { display:flex; align-items:center; gap:10px; height:46px; padding-left:9px; white-space:nowrap; text-shadow:0 1px 3px rgba(0,0,0,.55); transition:transform .3s; } .z.pkt { transform:translateY(-4px); } .z.pkt .r, .z.pkt .j { transform:translateY(1px); }
    .u { display:flex; font-size:21px; font-weight:500; line-height:21px; font-variant-numeric:tabular-nums; } .u > div { text-align:center; } .u em { display:block; font-style:normal; font-size:10px; font-weight:400; line-height:10px; color:#d3d3d3; } .u s { text-decoration:none; opacity:.7; padding:0 1px; } .n { display:inline-flex; vertical-align:top; } .n span { position:relative; overflow:hidden; width:.62em; height:21px; text-align:center; } .n i { position:absolute; inset:0; font-style:normal; }
    small { display:block; font-size:11px; line-height:13px; color:#d3d3d3; } b { font-size:14px; font-weight:500; }
    /* Goldverlauf sitzt auf den Ziffern (nicht auf der Zeile), alle 5 s laeuft ein Glanz darueber */
    .v { font-weight:600; letter-spacing:-.01em; font-variant-numeric:tabular-nums; text-shadow:none; color:transparent; -webkit-text-fill-color:transparent; -webkit-background-clip:text; background-clip:text; background-repeat:no-repeat; background-size:300% 100%, 100% 100%; background-position:110% 0, 0 0; background-image:linear-gradient(105deg, rgba(255,255,255,0) 44%, #fff 50%, rgba(255,255,255,0) 56%), linear-gradient(180deg, #fffbe6 20%, ${GOLD} 48%, #f08a00 80%); animation:glanz 5s ease-in-out infinite; }
    @keyframes glanz { 0%, 62% { background-position:110% 0, 0 0; } 88%, 100% { background-position:-10% 0, 0 0; } } @media (prefers-reduced-motion:reduce) { .v { animation:none; } }
    .k small { line-height:12px; } .k .v { display:block; font-size:19px; line-height:21px; } .j { position:relative; height:30px; overflow:hidden; } .j .v { display:block; font-size:24px; line-height:30px; } .j .alt { position:absolute; inset:0; }
    .r { position:relative; display:grid; place-items:center; width:38px; height:38px; margin-left:-7px; font-size:22px; font-weight:500; font-variant-numeric:tabular-nums; } .r svg { position:absolute; inset:0; transform:rotate(-90deg); } .r circle { fill:none; stroke-width:2.5; stroke:rgba(255,255,255,.18); } .r circle + circle { stroke:${GOLD}; stroke-linecap:round; stroke-dasharray:106.8; }`;
  class Silvester extends HTMLElement {
    connectedCallback() { if (!this.shadowRoot) this.attachShadow({ mode: 'open' }).innerHTML = `<style>${CSS}</style><div class="z"></div>`; clearInterval(this._t); this._t = setInterval(() => { if (!document.hidden) this._mal(); }, 100); this._mal(); }
    disconnectedCallback() { clearInterval(this._t); }
    _roll(U, s) { if (U.children.length !== s.length) U.innerHTML = [...s].map((q) => `<span><i>${q}</i></span>`).join('');
      [...s].forEach((q, n) => { const w = U.children[n], a = w.lastElementChild; if (a.textContent === q) return; const e = document.createElement('i'); e.textContent = q; if (ruhig()) { w.replaceChildren(e); return; } [...w.children].slice(0, -1).forEach((x) => x.remove()); w.append(e);
        const o = { duration: 420, easing: WEICH, fill: 'both' }; e.animate([{ transform: 'translateY(100%)' }, { transform: 'none' }], o); a.animate([{ transform: 'none', opacity: 1 }, { transform: 'translateY(-100%)', opacity: 0 }], o).onfinish = () => a.remove(); }); }
    _mal() { const L = lage(), Z = this.shadowRoot.querySelector('.z'), s = Math.floor(L.rest / 1000), h = Math.floor(s / 3600), art = L.ph === 'neu' ? 'neu' : L.rest < 11e3 ? 'zehn' : h ? 'uhr3' : 'uhr2'; if (!L.ph) return; Z.classList.toggle('pkt', !!this.getRootNode().querySelector('.dt.an')); // Wischpunkte unten: Inhalt rueckt hoch
      if (this._a !== art) { this._a = art;
        Z.innerHTML = art.startsWith('uhr') ? `<div class="u">${(h ? ['Std.', 'Min.', 'Sek.'] : ['Min.', 'Sek.']).map((e) => `<div><div class="n"></div><em>${e}</em></div>`).join('<s>:</s>')}</div><div class="k"><small>bis</small><span class="v">${L.jahr}</span></div>`
          : art === 'zehn' ? `<div class="r"><svg viewBox="0 0 38 38" aria-hidden="true"><circle cx="19" cy="19" r="17"/><circle cx="19" cy="19" r="17"/></svg><span></span></div><div class="k"><small>gleich ist</small><span class="v">${L.jahr}</span></div>`
          : `<div class="j"><span class="v">${L.jahr}</span></div><b>Frohes neues Jahr!</b>`;
        if (art === 'neu' && L.seit < 4000 && !ruhig()) { const J = Z.querySelector('.j'), n = J.firstElementChild, a = n.cloneNode(true), o = { duration: 1300, delay: 350, easing: 'cubic-bezier(.3,1.25,.4,1)', fill: 'both' }; a.textContent = L.jahr - 1; a.classList.add('alt'); J.append(a); n.animate([{ transform: 'translateY(100%)' }, { transform: 'none' }], o); a.animate([{ transform: 'none' }, { transform: 'translateY(-110%)' }], o).onfinish = () => a.remove(); } }
      if (art.startsWith('uhr')) { const T = [Math.floor(s / 60) % 60, s % 60]; if (h) T.unshift(h); Z.querySelectorAll('.n').forEach((e, i) => this._roll(e, zz(T[i]))); }
      if (art === 'zehn') { const n = Z.querySelector('.r span'), t = String(s); Z.querySelectorAll('circle')[1].style.strokeDashoffset = 106.8 * (1 - Math.min(1, L.rest / 1e4)); if (n.textContent !== t) { n.textContent = t; if (!ruhig()) n.animate([{ transform: 'scale(1.7)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 300, easing: 'ease-out' }); } } }
  }
  customElements.define('kopf-silvester', Silvester);

  // ---- Effekt hinter dem Text; endet vor den Personen (--e) ----
  // tagsueber kleine Kugeln, Ringe, Goldregen; nachts dazu Sterne mit feiner Milchstrasse; ab 23:30 Finale; am 1.1. Fontaenen und Raketen. Vor Mitternacht immer mit Wunderkerze
  const FARBEN = [GOLD, '#ff5a50', '#3fe070', '#5aa9ff', '#cf7bff', '#ff8fc8'], Z = Math.random, farbe = () => FARBEN[Math.floor(Z() * 6)];
  const dunkel = () => { const h = document.querySelector('home-assistant'), s = h && h.hass && h.hass.states['sun.sun']; return !!s && s.state === 'below_horizon'; };
  // 0 bei Sonnenuntergang, 1 wenn die Sonne 39 Grad unter dem Horizont steht (Ende Dezember gegen 21 Uhr); morgens umgekehrt
  const tiefe = () => { const h = document.querySelector('home-assistant'), s = h && h.hass && h.hass.states['sun.sun'], e = s ? parseFloat(s.attributes.elevation) : NaN; return isNaN(e) ? (dunkel() ? 1 : 0) : Math.max(0, Math.min(1, (-.8 - e) / 38)); };
  const finale = (L) => L.ph !== 'neu' && L.rest <= 18e5;
  const FOLGE = { leicht: ['kugel', 'weide', 'ring', 'weide'], finale: ['kugel', 'doppel', 'weide', 'palme', 'kugel', 'knister'], neu: ['kugel', 'doppel', 'palme', 'weide', 'ring'] };
  const szene = () => { const cv = document.createElement('canvas'); cv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block'; const x = cv.getContext('2d'); cv._stop = () => {}; if (!x || ruhig()) return cv;
    let id = 0, vor = 0, W = 0, D = 0, E = 0, te = 0, tz = 0, kx = 0, strich = null, eT = 0, t0 = 0, P = [], Q = [], B = [], nF = 0, nK = .5, nB = 0, z = Math.floor(Z() * 4), stark = false, nacht = false, ziel = 0, hell = -1;
    const S = Array.from({ length: 74 }, (_, i) => { const p = Z(); return i < 30 ? [p, Z() * 40 + 3, Z() * 6, .4 + Z() * .6, .7 + Z() * .7, 1] : [p, 33 - p * 21 + (Z() + Z() - 1) * 9, Z() * 6, .25 + Z() * .25, .5 + Z() * .5, .6]; }); // hinten: feine Milchstrasse
    const add = (px, py, a, b, e) => P.push({ x: px, y: py, a, b, l: 1, z: .8, g: 14, r: 1, o: stark ? .95 : .62, s: .07, ...e }), rund = (n, f) => { for (let i = 0; i < n; i++) f(i, Z() * 6.283); };
    const ART = {
      kugel: (a, b, k, f, f2) => rund(30, (i, w) => { const v = (10 + Math.sqrt(Z()) * 30) * k; add(a, b, Math.cos(w) * v, Math.sin(w) * v, { f: i % 2 ? f : f2 }); }),
      ring: (a, b, k, f) => { const n = .55 + Z() * .45; rund(24, (i) => add(a, b, Math.cos(i / 3.82) * 34 * k, Math.sin(i / 3.82) * 34 * k * n, { f, g: 7 })); },
      doppel: (a, b, k, f, f2) => rund(34, (i) => { const w = i / 17 * 6.283, v = (i < 17 ? 18 : 36) * k; add(a, b, Math.cos(w) * v, Math.sin(w) * v, { f: i < 17 ? f2 : f, g: 8 }); }),
      weide: (a, b, k) => rund(30, (i, w) => { const v = (10 + Z() * 22) * k; add(a, b, Math.cos(w) * v * 1.35, Math.sin(w) * v * .7 - 4, { f: Z() < .25 ? '#fff3c4' : '#ffc53d', z: .48, g: 17, r: .75, s: .17, w: 1 }); }),
      palme: (a, b, k, f) => rund(27, (i) => { const w = (i % 9) / 9 * 6.283, j = Math.floor(i / 9), v = 36 * k * (1 - j * .1); add(a, b, Math.cos(w) * v, Math.sin(w) * v - 5, { f, g: 20, r: 1.3 - j * .2, s: .16, z: .75 }); }),
      knister: (a, b, k) => rund(26, (i, w) => { const v = (8 + Z() * 30) * k; add(a, b, Math.cos(w) * v, Math.sin(w) * v, { f: '#fff', kn: 1 }); }) };
    const zeig = () => { if (strich) strich.style.opacity = ''; }; // solange die Kerze brennt, ersetzt sie den Trennstrich
    const bild = (t) => { id = requestAnimationFrame(bild); if (cv.hasAttribute('data-ruhe') || document.hidden) { vor = 0; zeig(); return; } if (!vor) t0 = t; const dt = vor ? Math.min(.05, (t - vor) / 1000) : .016; vor = t; const w = cv.clientWidth, d = devicePixelRatio || 1, H = 46; if (!w) return;
      if (w !== W || d !== D) { W = w; D = d; cv.width = Math.round(w * d); cv.height = Math.round(H * d); } if (t - eT > 200 || !eT) { eT = t; E = Math.min(w, parseFloat(getComputedStyle(cv).getPropertyValue('--e')) || w); nacht = dunkel(); ziel = tiefe(); if (hell < 0) hell = ziel; const T = cv.getRootNode().querySelector('.la > kopf-silvester'), l = T && T.shadowRoot && T.shadowRoot.querySelector('.z > :last-child'); if (l) { const a = T.parentNode; tz = l.getBoundingClientRect().right - a.getBoundingClientRect().left + a.offsetLeft; } te = tz || te || 164; const s = cv.getRootNode().querySelector('.pe:not(.ohne) .tr'), q = s && s.getBoundingClientRect(); kx = q && q.width ? q.left + q.width / 2 - cv.getBoundingClientRect().left : E - 15; if (s !== strich) { zeig(); strich = s; } }
      const L = lage(); if (!L.ph) { x.clearRect(0, 0, W * d, H * d); return; } x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, w, H); x.lineCap = 'round';
      const neu = L.ph === 'neu', fin = finale(L), alter = t - t0; if (strich) strich.style.opacity = neu ? '' : '0'; const rand = (p, b) => Math.max(0, Math.min(1, (E + 2 - p) / (b || 16))), blass = (p) => (stark ? .6 + .4 * Math.max(0, Math.min(1, (p - te) / 14)) : 1); stark = neu || fin;
      // Neujahr: laeuft den ganzen Tag, kraft 0 (einzelne kleine Raketen) bis 1 (volles Feuerwerk) in ungleichen Wellen; beim Erscheinen und in der ersten Viertelstunde voll
      const kraft = !neu || L.seit < 9e5 ? 1 : Math.max(0, Math.min(1, .5 + .4 * Math.cos(alter / 6400) + .18 * Math.cos(alter / 2300))), font = Math.max(0, Math.min(1, (kraft - .35) / .45));
      hell += Math.max(-dt, Math.min(dt, ziel - hell)); const band = Math.max(0, (hell - .35) / .65); // Milchstrasse erst, wenn es richtig dunkel ist
      if (hell) { x.save(); x.translate(E / 2, 22); x.rotate(-.09); const q = x.createLinearGradient(0, -11, 0, 11); q.addColorStop(0, 'rgba(170,160,255,0)'); q.addColorStop(.5, `rgba(195,188,255,${.1 * band})`); q.addColorStop(1, 'rgba(170,160,255,0)'); x.fillStyle = q; x.fillRect(-E / 2, -11, E, 22); x.restore(); const m = x.createLinearGradient(0, 0, E, 0); m.addColorStop(0, 'rgba(0,0,0,.4)'); m.addColorStop(.3, '#000'); m.addColorStop(.65, '#000'); m.addColorStop(.97, 'rgba(0,0,0,0)'); x.globalCompositeOperation = 'destination-in'; x.fillStyle = m; x.fillRect(0, 0, w, H); x.globalCompositeOperation = 'source-over';
        x.fillStyle = '#fff'; for (let n = 0; n < S.length; n++) { const s = S[n], da = n < 30 ? Math.min(1, Math.max(0, hell * 30 * 1.1 + .6 - n) / 3) * (.55 + .45 * hell) : band; if (!da) continue; const q = s[0] * E; x.globalAlpha = (.15 + .6 * (.5 + .5 * Math.sin(t / 620 * s[4] + s[2]))) * s[5] * da * rand(q); x.beginPath(); x.arc(q, s[1], s[3], 0, 6.283); x.fill(); } }
      if ((nK -= dt) <= 0) { nK = fin ? .2 + Z() * .22 : neu ? (.6 + Z() * .4) * (1 + 1.7 * (1 - kraft)) : L.rest < 36e5 ? .9 + Z() * .6 : 1.3 + Z() * .8; const F = FOLGE[neu ? 'neu' : fin ? 'finale' : 'leicht']; Q.push({ x: 18 + Z() * (E - 44), y: 48, zy: 8 + Z() * (stark ? 15 : 10), art: F[z++ % F.length], f: farbe(), f2: Z() < .5 ? '#fff' : farbe(), k: stark ? (.85 + Z() * .4) * (.6 + .4 * kraft) : .5 + Z() * .25, v: stark ? 95 : 70 }); }
      Q = Q.filter((q) => { q.y -= q.v * dt; const G = x.createLinearGradient(0, q.y, 0, q.y + 11); G.addColorStop(0, 'rgba(255,225,170,.9)'); G.addColorStop(1, 'rgba(255,200,120,0)'); x.globalAlpha = rand(q.x) * (stark ? .8 : .5); x.strokeStyle = G; x.lineWidth = 1; x.beginPath(); x.moveTo(q.x, q.y); x.lineTo(q.x, q.y + 11); x.stroke();
        if (q.y > q.zy) return true; ART[q.art](q.x, q.y, q.k, q.f, q.f2); if (stark) B.push({ x: q.x, y: q.y, l: 1, f: q.f }); return false; });
      B = B.filter((b) => { b.l -= dt * 4; if (b.l <= 0) return false; const G = x.createRadialGradient(b.x, b.y, 0, b.x, b.y, 34); G.addColorStop(0, b.f); G.addColorStop(1, 'rgba(0,0,0,0)'); x.globalAlpha = b.l * .36 * rand(b.x); x.fillStyle = G; x.fillRect(b.x - 34, b.y - 34, 68, 68); return true; });
      if (neu && font && (nB -= dt) <= 0) { nB = .028 / (.35 + .65 * font); [.12, .5, .86].forEach((p, i) => { const s = .75 + .25 * Math.sin(t / 500 + i * 2); add(p * E, 47, (Z() - .5) * 22, -(44 + Z() * 26) * s * (.5 + .5 * font), { f: Z() < .4 ? '#fff' : '#ffcf5a', z: 1.15, g: 78, r: .75, s: .05, o: .9 }); }); }
      // zwei kleine Windraeder auf einem durchsichtigen Huegel in der Luecke hinter dem Text; ist sie zu schmal, bleiben sie weg
      const re = neu ? E - 2 : kx - 10, luecke = re - te; if (luecke > 17) { const mi = (te + re) / 2, ab = Math.min(5.5, luecke / 5), br = Math.max(12, Math.min(18, luecke * .45)), huegel = (i) => 46.5 - 8.5 * Math.exp(-(((i - mi) / br) ** 2)), weiss = 'rgba(255,255,255,.55)'; // Farben wie die Bergkante und Windraeder der Sonnenbahn (wetterstation-liste-card)
        const kante = (b) => { for (let i = -br * b; i <= br * b; i += 1.5) x.lineTo(mi + i, huegel(mi + i)); }; x.globalAlpha = 1; x.fillStyle = 'rgba(255,255,255,.14)'; x.beginPath(); x.moveTo(mi - br * 2.4, 47); kante(2.4); x.lineTo(mi + br * 2.4, 47); x.fill(); x.strokeStyle = 'rgba(255,255,255,.45)'; x.lineWidth = .8; x.beginPath(); kante(1.6); x.stroke();
        [[mi - ab, .5, 0], [mi + ab, .6, 1.3]].forEach(([mx, m, ph]) => { const my = huegel(mx), oy = my - 22 * m; x.strokeStyle = weiss; x.lineWidth = .8; x.beginPath(); x.moveTo(mx, my); x.lineTo(mx, oy); for (let k = 0; k < 3; k++) { const a = t / 1900 + ph + k * 2.0944, l = 8.5 * m; x.moveTo(mx, oy); x.lineTo(mx + Math.cos(a) * l, oy + Math.sin(a) * l); } x.stroke();
          if (nacht && Math.sin(t / 800) > .2) { x.fillStyle = 'rgba(255,69,58,.3)'; x.beginPath(); x.arc(mx, oy - 1.2, 1.6, 0, 6.283); x.fill(); x.fillStyle = '#ff6b5e'; x.beginPath(); x.arc(mx, oy - 1.2, .65, 0, 6.283); x.fill(); } }); }
      if (!neu) { const p = Math.max(0, 1 - L.rest / 504e5), sx = kx, sy = 9 + p * 33; // steht auf dem Trennstrich vor den Personen, brennt von 10 Uhr bis Mitternacht ganz herunter
        x.globalAlpha = 1; x.lineWidth = 1.6; x.strokeStyle = 'rgba(255,255,255,.35)'; x.beginPath(); x.moveTo(sx, 45); x.lineTo(sx, sy); x.stroke();
        const r = 15 + Math.sin(t / 45) * 2, q = x.createRadialGradient(sx, sy, 0, sx, sy, r); q.addColorStop(0, 'rgba(255,235,170,.95)'); q.addColorStop(.25, 'rgba(255,190,70,.45)'); q.addColorStop(1, 'rgba(255,160,40,0)'); x.fillStyle = q; x.fillRect(sx - r, sy - r, r * 2, r * 2);
        if ((nF -= dt) <= 0) { nF = .03; for (let i = 0; i < 3; i++) { const a = Z() * 6.283, v = 16 + Z() * 39; add(sx, sy, Math.cos(a) * v, Math.sin(a) * v, { z: 2.4 + Z() * 2, g: 30, f: Z() < .35 ? '#fff' : Z() < .5 ? '#ffe9a0' : '#ffb340', r: .7, o: .9, s: .06, q: 1 }); } } }
      P = P.filter((p) => { p.l -= dt * p.z; if (p.l <= 0 || p.y > 56) return false; const br = 1 - (p.w || p.g > 60 ? .8 : 1.6) * dt; p.a *= br; p.b = p.b * br + p.g * dt; p.x += p.a * dt; p.y += p.b * dt;
        let a = Math.min(1, p.l * 1.3) * p.o * (p.q ? 1 : rand(p.x) * blass(p.x)); if (p.w && p.l < .45 && Z() < .4) a *= .25; if (p.kn) a *= p.l > .6 ? .35 : Z() < .35 ? 1 : .05;
        x.globalAlpha = a; x.strokeStyle = p.f; x.lineWidth = p.kn && p.l <= .6 ? 1.9 : p.r; x.beginPath(); x.moveTo(p.x - p.a * p.s, p.y - p.b * p.s); x.lineTo(p.x, p.y + .01); x.stroke(); return true; }); x.globalAlpha = 1; };
    id = requestAnimationFrame(bild); cv._stop = () => { cancelAnimationFrame(id); zeig(); }; return cv; };

  // ---- Wann: Laufendes (letzte Minute, Neujahr) holt sich kopf-inhalte.js, dazwischen kurz eingeschoben ----
  const teil = (id, t, s) => ({ id, c: GOLD, t, s, bk: id, pk: id, eigen: () => document.createElement('kopf-silvester'), szene });
  const laufend = () => { const L = lage(); return L.ph === 'minute' ? { ...teil('silvester:min', `Gleich ist ${L.jahr}`, 'Countdown'), bleibt: true } : L.ph === 'neu' ? { ...teil('silvester:neu', 'Frohes neues Jahr', String(L.jahr)), bleibt: true } : L.ph === 'lauf' ? { ...teil('silvester:tag', `Countdown bis ${L.jahr}`, ''), still: true } : null; };
  // beim Oeffnen sofort, dann im Wechsel: AN sichtbar, AUS weg. Wer ihn wegwischt/antippt, hat 2 Min. Ruhe; wer die Kapsel gerade benutzt, wird nicht gestoert
  const AN = 8000, AUS = 1e4; let bis = 0, naechste = 0, auf = Date.now(), ph = null; document.addEventListener('visibilitychange', () => { if (!document.hidden) { auf = Date.now(); naechste = 0; } });
  addEventListener('pointerdown', (e) => { if (e.composedPath().some((q) => q.localName === 'kopf-leiste')) naechste = Math.max(naechste, Date.now() + AN); }, true);
  const takt = () => { const L = lage(), K = window.__kopfLeiste, I = window.__kopfInhalte; if (L.ph !== ph && I && I.neu) { ph = L.ph; I.neu(); } if (L.ph !== 'lauf' || L.rest < 62e3 || document.hidden || !K || !K.frei) return;
    const j = Date.now(), da = !!K.zeigt && K.zeigt().startsWith('silvester'); if (bis) { if (!da && j < bis - 600) { naechste = j + 12e4; bis = 0; } else if (j < bis) return; else bis = 0; }
    if (da) { naechste = j + AUS; return; } if (j - auf < 1200 || j < naechste || !K.frei()) return;
    const ms = Math.min(finale(L) ? 15e3 : AN, L.rest - 6e4); bis = j + ms; naechste = bis + AUS; K.blitz({ ...teil('silvester:kurz', `Countdown bis ${L.jahr}`, ''), schieb: true, punkt: 'silvester:tag', pause: AUS }, ms); };
  setInterval(takt, 250);
  window.kopfSilvester = { laufend, lage };
})();
