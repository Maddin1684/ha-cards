// elmo-preload v1.7 (01.01.2027): kleine iPhones (unter 400 px) laden nur die Hausbilder der aktuellen Tageszeit vor – weniger Speicher, iOS startet die Seite sonst beim Scrollen neu.
// elmo-preload v1.6 (06.12.2026): Symbol-Gedaechtnis – einmal gesehene Symbole (SVG-Pfad) werden auf dem Geraet gemerkt und beim Start sofort gezeichnet, ohne Warten auf den Server (ersetzt v1.5 Vorwaermen; siehe Ende der Datei).
// elmo-preload v1.4 (01.12.2026): Ueberschriften zeigen nur so viele Abzeichen, wie in die Zeile passen (siehe Ende der Datei).
// elmo-preload v1.3 (01.12.2026): Hoehen-Gedaechtnis – nachladende Karten halten beim Neuladen ihren Platz frei (kein Springen; siehe Ende der Datei).
// elmo-preload v1.2 (01.12.2026): Hintergrundbild als WebP mit Sofort-Vorschau (siehe Ende der Datei).
// elmo-preload v1.1 (29.11.2026): Hausbilder als WebP (ca. 85 % kleiner).
// elmo-preload v1.0 (28.11.2026): laedt die Hausbilder der ELMO-Wetterkarte (und der Energie-Karte) gleich beim Start
// des Frontends vor und dekodiert sie, damit das Haus beim Oeffnen des Dashboards sofort da ist.
// Zuerst die Bilder zur aktuellen Tageszeit (Tag/Nacht nach sun.sun, sonst Uhrzeit), danach der Rest mit niedriger Prioritaet.
// Die Bild-Objekte bleiben im Speicher (window.__elmoPre), damit der Browser sie nicht wieder verwirft.
(() => {
  if (window.__elmoPre) return;
  const V = '20261103b'; // muss zu hfImgVersion in der ELMO-Karte passen
  const B = '/local/elmo/';
  const TAG = ['haus-tag', 'haus-bewoelkt-tag', 'haus-regen-tag', 'haus-sonnig-frost-tag', 'haus-bewoelkt-frost-tag', 'haus-sonnig-schnee-tag', 'haus-bewoelkt-schnee-tag'];
  const NACHT = ['haus-nacht', 'haus-regen-nacht', 'haus-frost-nacht', 'haus-schnee-nacht'];
  const EXTRA = ['hof-tag.png', 'hof-nacht.png?v=5'];
  const keep = (window.__elmoPre = []);
  const load = (url, hi) => {
    const img = new Image();
    img.decoding = 'async';
    try { img.fetchPriority = hi ? 'high' : 'low'; } catch (e) {}
    img.src = url;
    keep.push(img);
    if (img.decode) img.decode().catch(() => {});
  };
  const night = () => {
    try { const s = document.querySelector('home-assistant').hass.states['sun.sun']; if (s) return s.state === 'below_horizon'; } catch (e) {}
    const h = new Date().getHours(); return h < 7 || h >= 17;
  };
  const go = () => {
    const n = night(), first = n ? NACHT : TAG, rest = n ? TAG : NACHT;
    first.forEach((f) => load(`${B}${f}.webp?v=${V}`, true));
    load(B + (n ? EXTRA[1] : EXTRA[0]), true);
    if (Math.min(screen.width, screen.height) < 400) return;
    const later = () => { rest.forEach((f) => load(`${B}${f}.webp?v=${V}`, false)); load(B + (n ? EXTRA[0] : EXTRA[1]), false); };
    (window.requestIdleCallback || ((cb) => setTimeout(cb, 3000)))(later, { timeout: 6000 });
  };
  // kurz auf hass warten (fuer sun.sun), spaetestens nach 400 ms mit Uhrzeit starten
  let t = 0; const iv = setInterval(() => { t += 50; const ok = (() => { try { return !!document.querySelector('home-assistant').hass; } catch (e) { return false; } })(); if (ok || t >= 400) { clearInterval(iv); go(); } }, 50);
})();

// ---------- v1.2 (01.12.2026): Hintergrundbild schneller – WebP (19 KB statt ca. 2 MB PNG) plus winzige unscharfe Vorschau als Sofort-Ebene ----------
// Greift nur, solange das Theme den Hintergrund bgneu2.png nutzt (Theme bleibt unveraendert; anderes Hintergrundbild im Theme -> keine Wirkung).
(() => {
  if (window.__bgFast) return; window.__bgFast = true;
  const WEBP = '/local/bg/bgneu2.webp?v=1';
  const PH = 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAoHBwgHBgoICAgLCgoLDhgQDg0NDh0VFhEYIx8lJCIfIiEmKzcvJik0KSEiMEExNDk7Pj4+JS5ESUM8SDc9Pjv/2wBDAQoLCw4NDhwQEBw7KCIoOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozv/wAARCAAjABADASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwDyNVRuCdp9+lPMBUZPSnlY3GACDQLd8Z6CvpVRXa5m6cuheSCGMZbLN6CnMjn5iNo7etdDb6RCoG4qW9M8Cor3TZEXO0bf9npXDHOMO/dTPp/qFolSOaTP3zVyK4l243nB7UUV8tUiux002z//2Q==';
  try { const im = new Image(); im.decoding = 'async'; try { im.fetchPriority = 'high'; } catch (e) {} im.src = WEBP; (window.__elmoPre = window.__elmoPre || []).push(im); } catch (e) {}
  const css = `html { --background-image: center center / cover no-repeat fixed url('${WEBP}'), center center / cover no-repeat fixed url('${PH}') #480d67 !important; }`;
  let n = 0; const chk = () => {
    const v = getComputedStyle(document.documentElement).getPropertyValue('--background-image');
    if (/bgneu2\.png/.test(v) && !document.getElementById('bg-fast')) { const st = document.createElement('style'); st.id = 'bg-fast'; st.textContent = css; document.head.appendChild(st); return; }
    if (document.getElementById('bg-fast') || ++n > 100) return; setTimeout(chk, 100);
  };
  chk();
})();

// v1.3 (01.12.2026): Hoehen-Gedaechtnis gegen Springen beim Laden/Scrollen.
// Karten, die ihren Inhalt erst nachladen (Verlauf, Karte, Vorhersage, Bilder), waren beim Neuladen zuerst niedrig und wurden dann
// groesser – alles darunter sprang nach unten. Jetzt merkt sich jede dieser Karten ihre letzte Hoehe (je Dashboard, Konfiguration und
// Bildschirmbreite) und haelt diesen Platz beim Laden frei; nach 4 s gilt wieder die echte Hoehe.
(() => {
  if (window.__elmoHoehe) return; window.__elmoHoehe = 1;
  const TAGS = ['elmo-wetter-card', 'alarm-kompakt-card', 'kamera-live-card', 'energie-karte-card', 'multimedia-card', 'sauna-card', 'kombi-karte-card',
    'wetter-karte-card', 'elmo-radar-card', 'wind-kompass-card', 'rollo-karte-card', 'sauger-karte-card', 'abfall-karte-card', 'wetterstation-liste-card',
    'raumklima-karte-card', 'beleuchtung-card', 'luftqualitaet-card', 'zeilen-karte-card'];
  const LS = 'elmo-hoehen1', HOLD = 4000;
  let store = {}; try { store = JSON.parse(localStorage.getItem(LS) || '{}') || {}; } catch (e) { store = {}; }
  let saveT = null; const save = () => { clearTimeout(saveT); saveT = setTimeout(() => { try { localStorage.setItem(LS, JSON.stringify(store)); } catch (e) {} }, 1500); };
  const hash = (s) => { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); };
  const keyOf = (el, tag) => { let c = ''; try { c = JSON.stringify(el.__ehCfg || {}); } catch (e) {}
    return location.pathname + '|' + tag + '|' + hash(c) + '|' + Math.round(window.innerWidth / 100) + (window.innerWidth > window.innerHeight ? 'q' : 'h'); };
  const ro = typeof ResizeObserver === 'function' ? new ResizeObserver((ents) => {
    ents.forEach((en) => { const el = en.target; if (el.__ehHold || !el.__ehKey || !el.isConnected) return;
      const h = Math.round(el.getBoundingClientRect().height); if (h < 40) return;
      clearTimeout(el.__ehT); el.__ehT = setTimeout(() => { if (!el.__ehHold && el.isConnected && store[el.__ehKey] !== h) { store[el.__ehKey] = h; save(); } }, 2500); });
  }) : null;
  const patch = (tag, C) => {
    const P = C && C.prototype; if (!P || P.__ehPatched) return; P.__ehPatched = true;
    const sc = P.setConfig, cc = P.connectedCallback, dc = P.disconnectedCallback;
    if (sc) P.setConfig = function (c) { this.__ehCfg = c; return sc.apply(this, arguments); };
    P.connectedCallback = function () {
      try { const k = keyOf(this, tag), h = store[k]; this.__ehKey = k;
        if (h && !this.__ehDone) { this.__ehHold = true; this.style.minHeight = h + 'px';
          setTimeout(() => { this.__ehHold = false; this.style.minHeight = ''; }, HOLD); }
        this.__ehDone = true; if (ro) ro.observe(this); } catch (e) {}
      return cc ? cc.apply(this, arguments) : undefined;
    };
    P.disconnectedCallback = function () { try { if (ro) ro.unobserve(this); } catch (e) {} return dc ? dc.apply(this, arguments) : undefined; };
  };
  // Lebenszyklus-Funktionen werden beim Registrieren gelesen -> vor customElements.define einhaken
  const def = customElements.define.bind(customElements);
  customElements.define = function (name, C, o) { try { if (TAGS.includes(name)) patch(name, C); } catch (e) {} return def(name, C, o); };
})();

// v1.4 (01.12.2026): Ueberschriften – Abzeichen (Badges) nur so viele, wie in die Zeile passen.
// Passt es nicht (Abzeichen wuerden umbrechen, ueberstehen oder den Titel abschneiden), werden die hinteren ausgeblendet,
// bis es passt. Wird bei jeder Aenderung und bei jeder Groessenaenderung neu geprueft – wird Platz frei, kommen sie zurueck.
(() => {
  if (window.__elmoFit) return; window.__elmoFit = 1;
  const fit = (card) => {
    const sr = card.shadowRoot; if (!sr || !card.isConnected) return;
    const bs = [...sr.querySelectorAll('hui-heading-badge')]; if (!bs.length) return;
    const box = bs[0].parentElement, row = box && box.parentElement; if (!row) return;
    bs.forEach((b) => { if (b.dataset.fit) { b.style.removeProperty('display'); delete b.dataset.fit; } });
    const title = [...row.children].find((x) => x !== box && !x.contains(box));
    const vis = () => bs.filter((b) => !b.dataset.fit && b.offsetWidth > 0);
    const over = () => {
      const v = vis(); if (!v.length) return false;
      const t0 = v[0].offsetTop; if (v.some((b) => Math.abs(b.offsetTop - t0) > 4)) return true; // umgebrochen
      const rr = row.getBoundingClientRect(), L = Math.min(...v.map((b) => b.getBoundingClientRect().left)), R = Math.max(...v.map((b) => b.getBoundingClientRect().right));
      if (R > rr.right + 1 || L < rr.left - 1) return true; // steht ueber
      if (title) { if (title.scrollWidth > title.clientWidth + 1) return true; if (title.getBoundingClientRect().right > L + 1) return true; } // Titel abgeschnitten/ueberdeckt
      return false;
    };
    for (let i = 0; i < 20 && over(); i++) { const v = vis(), b = v[v.length - 1]; if (!b) break; b.style.setProperty('display', 'none', 'important'); b.dataset.fit = '1'; }
  };
  const ro = typeof ResizeObserver === 'function' ? new ResizeObserver((es) => es.forEach((e) => plan(e.target))) : null;
  const plan = (card) => { if (card.__fitP) return; card.__fitP = true;
    requestAnimationFrame(() => { card.__fitP = false; try { fit(card); } catch (e) {} });
    clearTimeout(card.__fitT); card.__fitT = setTimeout(() => { try { fit(card); } catch (e) {} }, 400); };
  const hook = () => { const C = customElements.get('hui-heading-card'); if (!C || C.prototype.__elmoFit) return; C.prototype.__elmoFit = true;
    const up = C.prototype.updated;
    C.prototype.updated = function () { const r = up ? up.apply(this, arguments) : undefined; try { if (ro && !this.__fitRo) { this.__fitRo = true; ro.observe(this); } plan(this); } catch (e) {} return r; }; };
  if (customElements.get('hui-heading-card')) hook(); else customElements.whenDefined('hui-heading-card').then(hook).catch(() => {});
})();

// v1.6 (06.12.2026): Symbol-Gedaechtnis – Symbole erscheinen sofort.
// Home Assistant holt MDI-Symbole beim Start paketweise vom Server; am iPad standen sie hinter den Kartendateien an (6-15 s leer).
// Jetzt merkt sich das Geraet die Zeichnung (SVG-Pfad) jedes Symbols, das einmal angezeigt wurde, und ha-icon zeichnet es beim
// naechsten Start sofort aus diesem Gedaechtnis – ohne auf den Server zu warten. Unbekannte Symbole laden wie bisher.
// Gesammelt wird 8 s, 40 s und alle 5 Min. nach dem Laden (bis 1500 Symbole, im Browser-Speicher des Geraets).
(() => {
  if (window.__elmoIco) return; window.__elmoIco = true;
  const LS = 'elmo-icopath-v1';
  let M = {}; try { M = JSON.parse(localStorage.getItem(LS) || '{}') || {}; } catch (e) { M = {}; }
  try { localStorage.removeItem('elmo-icons-v1'); } catch (e) {} // alte Liste (v1.5)
  const patch = () => {
    const C = customElements.get('ha-icon'); const P = C && C.prototype; if (!P || P.__elmoIco) return;
    const orig = P._loadIcon; if (typeof orig !== 'function') return; P.__elmoIco = true;
    P._loadIcon = function () {
      const m = this.icon && M[this.icon];
      if (m && m.d) { this._legacy = false; this._path = m.d; this._secondaryPath = m.s || undefined; this._viewBox = m.v || undefined; return; }
      return orig.apply(this, arguments);
    };
  };
  if (customElements.get('ha-icon')) patch(); else customElements.whenDefined('ha-icon').then(patch).catch(() => {});
  const collect = () => {
    let neu = 0; const stack = [document];
    for (let k = 0; k < 30000 && stack.length; k++) {
      const root = stack.pop(); const all = root.querySelectorAll ? root.querySelectorAll('*') : [];
      for (const el of all) {
        if (el.localName === 'ha-icon' && el.icon && !M[el.icon] && /^[a-z0-9-]+:[a-z0-9-]+$/.test(el.icon)) {
          try { const sv = el.shadowRoot && el.shadowRoot.querySelector('ha-svg-icon'); const sr = sv && sv.shadowRoot;
            const ps = sr ? [...sr.querySelectorAll('path')].map((x) => x.getAttribute('d')).filter(Boolean) : [];
            const svg = sr && sr.querySelector('svg'), vb = svg && svg.getAttribute('viewBox');
            if (ps.length && ps[0].length > 10) { M[el.icon] = { d: ps.length > 1 ? ps[1] : ps[0], s: ps.length > 1 ? ps[0] : undefined, v: vb && vb !== '0 0 24 24' ? vb : undefined }; neu++; }
          } catch (e) {}
        }
        if (el.shadowRoot) stack.push(el.shadowRoot);
      }
    }
    if (!neu) return;
    const keys = Object.keys(M); if (keys.length > 1500) keys.slice(0, keys.length - 1500).forEach((k) => delete M[k]);
    try { localStorage.setItem(LS, JSON.stringify(M)); } catch (e) {}
  };
  setTimeout(collect, 8000); setTimeout(collect, 40000); setInterval(collect, 300000);
})();
