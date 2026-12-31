// kopf-silvester v1.1 (31.12.2026): Countdown auch selbst waehlbar – am 31.12. den ganzen Tag per Wischen, bleibt dann stehen (Wunderkerze brennt ueber den Tag herunter); automatisch erscheint er weiter
// kopf-silvester v1.0 (31.12.2026): Countdown bis Neujahr in der Kopf-Kapsel: rollende Uhr, Wunderkerze, Glücksbringer (Klee, Hufeisen, Marienkäfer, Glückspilz, Schwein), Jahreszahl im Verlauf der Bericht-Zahlen.
// 31.12.: beim Öffnen und alle 10 Min. für 7 s, letzte Stunde alle 2 Min. (mit kleinen Raketen), letzte Minute bleibt stehen, letzte 10 s groß mit Ring. 1.1. ganztags „Frohes neues Jahr!“ mit Feuerwerk (kopf-inhalte.js reicht es als Laufendes weiter).
// Kommt jedes Jahr von selbst wieder. Testen: window.__silvesterVersatz = Millisekunden, um die die Uhr vorgeht.
(() => {
  if (window.kopfSilvester) return;
  const jetzt = () => Date.now() + (window.__silvesterVersatz || 0), GOLD = '#ffd60a', DAUER = 7000;
  const ruhig = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
  // phase: lauf (31.12.), minute (letzte 60 s), neu (1.1.), '' sonst
  const lage = () => { const j = jetzt(), d = new Date(j), y = d.getFullYear(); if (d.getMonth() === 11 && d.getDate() === 31) { const rest = new Date(y + 1, 0, 1) - j; return { ph: rest <= 6e4 ? 'minute' : 'lauf', rest, jahr: y + 1 }; }
    if (d.getMonth() === 0 && d.getDate() === 1) return { ph: 'neu', rest: 0, jahr: y, seit: j - new Date(y, 0, 1) }; return { ph: '', rest: 0, jahr: y }; };
  const zz = (n) => String(n).padStart(2, '0'), WEICH = 'cubic-bezier(.32,.72,0,1)';

  // ---- Inhalt links in der Kapsel ----
  const CSS = `:host { display:block; flex:none; width:206px; max-width:100%; height:46px; color:#fff; } .z { display:flex; align-items:center; gap:10px; height:46px; padding-left:9px; white-space:nowrap; text-shadow:0 1px 3px rgba(0,0,0,.55); }
    .u { display:inline-flex; font-size:22px; font-weight:500; line-height:28px; font-variant-numeric:tabular-nums; } .u span { position:relative; overflow:hidden; width:.62em; height:28px; text-align:center; } .u .p { width:.32em; } .u i { position:absolute; inset:0; font-style:normal; }
    small { display:block; font-size:11px; line-height:13px; color:#d3d3d3; } b { font-size:14px; font-weight:500; }
    .v { font-weight:600; letter-spacing:-.02em; font-variant-numeric:tabular-nums; text-shadow:none; color:transparent; -webkit-text-fill-color:transparent; -webkit-background-clip:text; background-clip:text; background-image:linear-gradient(180deg, color-mix(in srgb, ${GOLD} 35%, #fff) 0%, ${GOLD} 52%, color-mix(in srgb, ${GOLD} 62%, #000) 100%); }
    .k .v { display:block; font-size:16px; line-height:18px; } .j { position:relative; height:30px; overflow:hidden; } .j .v { display:block; font-size:24px; line-height:30px; } .j .alt { position:absolute; inset:0; }
    .r { position:relative; display:grid; place-items:center; width:38px; height:38px; margin-left:-7px; font-size:22px; font-weight:500; font-variant-numeric:tabular-nums; } .r svg { position:absolute; inset:0; transform:rotate(-90deg); } .r circle { fill:none; stroke-width:2.5; stroke:rgba(255,255,255,.18); } .r circle + circle { stroke:${GOLD}; stroke-linecap:round; stroke-dasharray:106.8; }`;
  class Silvester extends HTMLElement {
    connectedCallback() { if (!this.shadowRoot) this.attachShadow({ mode: 'open' }).innerHTML = `<style>${CSS}</style><div class="z"></div>`; clearInterval(this._t); this._t = setInterval(() => { if (!document.hidden) this._mal(); }, 100); this._mal(); }
    disconnectedCallback() { clearInterval(this._t); }
    _roll(U, s) { if (U.children.length !== s.length) U.innerHTML = [...s].map((q) => `<span class="${q === ':' ? 'p' : ''}"><i>${q}</i></span>`).join('');
      [...s].forEach((q, n) => { const w = U.children[n], a = w.lastElementChild; if (a.textContent === q) return; const e = document.createElement('i'); e.textContent = q; if (ruhig()) { w.replaceChildren(e); return; } [...w.children].slice(0, -1).forEach((x) => x.remove()); w.append(e);
        const o = { duration: 420, easing: WEICH, fill: 'both' }; e.animate([{ transform: 'translateY(100%)' }, { transform: 'none' }], o); a.animate([{ transform: 'none', opacity: 1 }, { transform: 'translateY(-100%)', opacity: 0 }], o).onfinish = () => a.remove(); }); }
    _mal() { const L = lage(), Z = this.shadowRoot.querySelector('.z'), s = Math.floor(L.rest / 1000), art = L.ph === 'neu' ? 'neu' : L.rest < 11e3 ? 'zehn' : 'uhr'; if (!L.ph) return;
      if (this._a !== art) { this._a = art;
        Z.innerHTML = art === 'uhr' ? `<div class="u"></div><div class="k"><small>bis</small><span class="v">${L.jahr}</span></div>`
          : art === 'zehn' ? `<div class="r"><svg viewBox="0 0 38 38" aria-hidden="true"><circle cx="19" cy="19" r="17"/><circle cx="19" cy="19" r="17"/></svg><span></span></div><div class="k"><small>gleich ist</small><span class="v">${L.jahr}</span></div>`
          : `<div class="j"><span class="v">${L.jahr}</span></div><b>Frohes neues Jahr!</b>`;
        if (art === 'neu' && L.seit < 4000 && !ruhig()) { const J = Z.querySelector('.j'), n = J.firstElementChild, a = n.cloneNode(true), o = { duration: 1300, delay: 350, easing: 'cubic-bezier(.3,1.25,.4,1)', fill: 'both' }; a.textContent = L.jahr - 1; a.classList.add('alt'); J.append(a); n.animate([{ transform: 'translateY(100%)' }, { transform: 'none' }], o); a.animate([{ transform: 'none' }, { transform: 'translateY(-110%)' }], o).onfinish = () => a.remove(); } }
      if (art === 'uhr') { const h = Math.floor(s / 3600); this._roll(Z.querySelector('.u'), (h ? zz(h) + ':' : '') + zz(Math.floor(s / 60) % 60) + ':' + zz(s % 60)); }
      if (art === 'zehn') { const n = Z.querySelector('.r span'), t = String(s); Z.querySelectorAll('circle')[1].style.strokeDashoffset = 106.8 * (1 - Math.min(1, L.rest / 1e4)); if (n.textContent !== t) { n.textContent = t; if (!ruhig()) n.animate([{ transform: 'scale(1.7)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 300, easing: 'ease-out' }); } } }
  }
  customElements.define('kopf-silvester', Silvester);

  // ---- Glücksbringer (eigene kleine Zeichnungen) ----
  const herz = 'M12 12C8.5 9.6 5.6 7.6 5.6 5A2.9 2.9 0 0 1 8.6 2C10.200 2 11.300 2.900 12 4.200 12.700 2.900 13.800 2 15.400 2A2.900 2.900 0 0 1 18.400 5C18.400 7.600 15.500 9.600 12 12Z';
  const BILD = [
    `<path d="M12.500 12c.5 4 2 7 5 9.500" fill="none" stroke="#1f9d43" stroke-width="1.800" stroke-linecap="round"/><g fill="#30d158" stroke="#1f9d43" stroke-width=".6">${[45, 135, 225, 315].map((w) => `<path d="${herz}" transform="rotate(${w} 12 12)"/>`).join('')}</g>`,
    '<path d="M6.500 20.500C2.500 13 4 3.500 12 3.500S21.500 13 17.500 20.500" fill="none" stroke="#ffd60a" stroke-width="4.200" stroke-linecap="round"/><g fill="#8a6a00"><circle cx="5" cy="13" r=".9"/><circle cx="6.500" cy="7.500" r=".9"/><circle cx="12" cy="4" r=".9"/><circle cx="17.500" cy="7.500" r=".9"/><circle cx="19" cy="13" r=".9"/></g>',
    '<circle cx="12" cy="6" r="4" fill="#26262b"/><circle cx="12" cy="14" r="8" fill="#ff453a"/><path d="M12 6v16" stroke="#26262b" stroke-width="1.300"/><g fill="#26262b"><circle cx="8" cy="11.500" r="1.600"/><circle cx="16" cy="11.500" r="1.600"/><circle cx="8.500" cy="17" r="1.500"/><circle cx="15.500" cy="17" r="1.500"/></g><g fill="#fff"><circle cx="10.300" cy="5" r=".8"/><circle cx="13.700" cy="5" r=".8"/></g>',
    '<path d="M9 12h6l1 8.500a1.500 1.500 0 0 1-1.500 1.500h-5A1.500 1.500 0 0 1 8 20.500Z" fill="#f5ecd8"/><path d="M2 13C2 6.500 6.500 2 12 2s10 4.500 10 11c0 1-6 1.500-10 1.500S2 14 2 13Z" fill="#ff453a"/><g fill="#fff"><circle cx="12" cy="6" r="1.800"/><circle cx="6.700" cy="9.800" r="1.500"/><circle cx="17.300" cy="9.800" r="1.500"/><circle cx="12" cy="11.500" r="1.100"/></g>',
    '<path d="M4 3l6 3-5 5ZM20 3l-6 3 5 5Z" fill="#f07ba0"/><circle cx="12" cy="13" r="9" fill="#ff9dbb"/><ellipse cx="12" cy="15.500" rx="4.200" ry="3" fill="#f07ba0"/><g fill="#8c3354"><circle cx="10.500" cy="15.500" r=".9"/><circle cx="13.500" cy="15.500" r=".9"/><circle cx="8.500" cy="10.500" r="1.100"/><circle cx="15.500" cy="10.500" r="1.100"/></g>',
  ].map((s) => { const i = new Image(); i.src = 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="72" height="72" viewBox="0 0 24 24">${s}</svg>`); return i; });

  // ---- Effekt hinter dem Text: Wunderkerze bzw. Feuerwerk, dazwischen fallen Glücksbringer; endet vor den Personen (--e) ----
  const FARBEN = [GOLD, '#ff453a', '#30d158', '#0a84ff', '#bf5af2', '#ffffff'], Z = Math.random;
  const szene = (dauer) => { const cv = document.createElement('canvas'); cv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block'; const x = cv.getContext('2d'); cv._stop = () => {}; if (!x || ruhig()) return cv;
    let id = 0, vor = 0, W = 0, D = 0, E = 0, eT = 0, t0 = 0, P = [], G = [], nF = 0, nK = 1, nG = .2, gi = Math.floor(Z() * 5);
    const knall = (cx, cy, n, k) => { const f = FARBEN[Math.floor(Z() * FARBEN.length)]; for (let i = 0; i < n; i++) { const a = i / n * 6.283, v = (22 + Z() * 16) * k; P.push({ x: cx, y: cy, a: Math.cos(a) * v, b: Math.sin(a) * v, l: 1, z: .85, g: 16, f: Z() < .2 ? '#fff' : f, r: 1.1 }); } };
    const bild = (t) => { id = requestAnimationFrame(bild); if (cv.hasAttribute('data-ruhe') || document.hidden) { vor = 0; return; } if (!vor) t0 = t; const dt = vor ? Math.min(.05, (t - vor) / 1000) : .016; vor = t; const w = cv.clientWidth, d = devicePixelRatio || 1, H = 46; if (!w) return;
      if (w !== W || d !== D) { W = w; D = d; cv.width = Math.round(w * d); cv.height = Math.round(H * d); } if (t - eT > 200 || !eT) { eT = t; E = Math.min(w, parseFloat(getComputedStyle(cv).getPropertyValue('--e')) || w); }
      x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, w, H); const L = lage(), alter = t - t0, rand = (p, b) => Math.max(0, Math.min(1, (E + 2 - p) / b));
      // Neujahr: in der ersten Viertelstunde dauernd, danach 20 s nach dem Erscheinen und dann alle 5 Min.
      const an = L.ph !== 'neu' || L.seit < 9e5 || alter % 3e5 < 2e4;
      if (an && (nG -= dt) <= 0) { nG = L.ph === 'neu' ? 1.7 : 1.1; gi = (gi + 1 + Math.floor(Z() * 2)) % 5; G.push({ i: gi, x: 14 + Z() * (E - 52), y: -9, v: 11 + Z() * 5, r: Z() * .8 - .4, d: (Z() - .5) * .9, s: 12 + Z() * 3, p: Z() * 6 }); }
      G = G.filter((g) => { g.y += g.v * dt; g.r += g.d * dt; if (g.y > H + 10) return false; const im = BILD[g.i], q = g.x + Math.sin(t / 700 + g.p) * 3; if (im.complete && im.naturalWidth) { x.save(); const tx = L.ph === 'neu' ? E : L.rest < 36e5 ? 128 : 166; x.globalAlpha = (.38 + .47 * Math.max(0, Math.min(1, (q - tx) / 14))) * rand(q, 16); x.translate(q, g.y); x.rotate(g.r); x.drawImage(im, -g.s / 2, -g.s / 2, g.s, g.s); x.restore(); } return true; });
      if (L.ph === 'neu') { if (an && (nK -= dt) <= 0) { nK = L.seit < 9e5 ? .32 : .9; knall(18 + Z() * (E - 40), 9 + Z() * 22, 26, 1); } }
      else if (L.ph) { const p = Math.min(1, dauer ? alter / dauer : 1 - L.rest / (L.ph === 'minute' ? 6e4 : 864e5)), sx = E - 15, sy = 9 + p * 17; x.globalAlpha = 1; x.lineCap = 'round'; x.lineWidth = 1.6; x.strokeStyle = 'rgba(255,255,255,.35)'; x.beginPath(); x.moveTo(sx, 45); x.lineTo(sx, sy); x.stroke();
        const r = 15 + Math.sin(t / 45) * 2, q = x.createRadialGradient(sx, sy, 0, sx, sy, r); q.addColorStop(0, 'rgba(255,235,170,.95)'); q.addColorStop(.25, 'rgba(255,190,70,.45)'); q.addColorStop(1, 'rgba(255,160,40,0)'); x.fillStyle = q; x.fillRect(sx - r, sy - r, r * 2, r * 2);
        if ((nF -= dt) <= 0) { nF = .03; for (let i = 0; i < 3; i++) { const a = Z() * 6.283, v = 16 + Z() * 39; P.push({ x: sx, y: sy, a: Math.cos(a) * v, b: Math.sin(a) * v, l: 1, z: 2.4 + Z() * 2, g: 30, f: Z() < .35 ? '#fff' : Z() < .5 ? '#ffe9a0' : '#ffb340', r: .7, q: 1 }); } }
        if (L.rest < 36e5 && (nK -= dt) <= 0) { nK = 2; knall(E * .55 + Z() * E * .25, 10 + Z() * 14, 18, .7); } }
      P = P.filter((p) => { p.l -= dt * p.z; if (p.l <= 0) return false; p.b += p.g * dt; const q = 1 - 1.6 * dt; p.a *= q; p.b *= q; p.x += p.a * dt; p.y += p.b * dt; x.globalAlpha = p.l * .9 * rand(p.x, p.q ? 8 : 16);
        if (p.q) { x.strokeStyle = p.f; x.lineWidth = p.r; x.beginPath(); x.moveTo(p.x - p.a * .06, p.y - p.b * .06); x.lineTo(p.x, p.y); x.stroke(); } else { x.fillStyle = p.f; x.beginPath(); x.arc(p.x, p.y, p.r, 0, 6.283); x.fill(); } return true; }); x.globalAlpha = 1; };
    id = requestAnimationFrame(bild); cv._stop = () => cancelAnimationFrame(id); return cv; };

  // ---- Wann: Laufendes (letzte Minute, Neujahr) holt sich kopf-inhalte.js, dazwischen kurz eingeschoben ----
  const teil = (id, t, s, dauer) => ({ id, c: GOLD, t, s, bk: id, pk: id, eigen: () => document.createElement('kopf-silvester'), szene: () => szene(dauer) });
  const laufend = () => { const L = lage(); return L.ph === 'minute' ? teil('silvester:min', `Gleich ist ${L.jahr}`, 'Countdown', 0) : L.ph === 'neu' ? teil('silvester:neu', 'Frohes neues Jahr', String(L.jahr), 0) : L.ph === 'lauf' ? { ...teil('silvester:tag', `Countdown bis ${L.jahr}`, '', 0), still: true } : null; };
  let zuletzt = 0, auf = Date.now(), ph = null; document.addEventListener('visibilitychange', () => { if (!document.hidden) { auf = Date.now(); if (auf - zuletzt > 6e4) zuletzt = 0; } });
  const takt = () => { const L = lage(), K = window.__kopfLeiste, I = window.__kopfInhalte; if (L.ph !== ph && I && I.neu) { ph = L.ph; I.neu(); } if (L.ph !== 'lauf' || L.rest < 7e4 || document.hidden || !K || !K.frei) return;
    const j = Date.now(); if (j - auf < 5000 || j - zuletzt < (L.rest < 36e5 ? 12e4 : 6e5) || !K.frei()) return; if (K.zeigt && K.zeigt().startsWith('silvester')) { zuletzt = j; return; } zuletzt = j; K.blitz({ ...teil('silvester:kurz', `Countdown bis ${L.jahr}`, '', DAUER), schieb: true }, DAUER); };
  setInterval(takt, 250);
  window.kopfSilvester = { laufend, lage };
})();
