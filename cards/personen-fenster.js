// personen-fenster v1.9 (29.12.2026): Satellit-Knopf wieder da – Luftbild als Ebene auch in der neuen HA-Karte (MapLibre), mit Strassennamen darueber
// personen-fenster v1.8 (29.12.2026): Karte tagsueber hell, nach Sonnenuntergang dunkel; steht nach dem Schliessen 10 Min. bereit und wird fuer andere Personen nur umgestellt, Karten-Programm wird vorgeladen
// personen-fenster v1.7 (28.12.2026): Jetzt-Markierung wie in der Wetterstation (gestrichelte Linie mit „jetzt“ darueber)
// personen-fenster v1.6 (28.12.2026): Hintergrund wie bei den anderen Fenstern (dunkles Mattglas rgba(30,30,34,.72), Weichzeichner 40, Seite dahinter gleichmaessig 35 % abgedunkelt); die Kopf-Kapsel bleibt hell und antippbar
// personen-fenster v1.5 (28.12.2026): Jetzt-Markierung auf der Tagesleiste (feiner weisser Strich)
// personen-fenster v1.4 (28.12.2026): Verlauf schmaler und ruhiger – flache Leiste (10 px) ohne Symbole und Strich, darunter je Abschnitt eine Zeile (Uhrzeit, Symbol, Zuhause/Arbeit/Unterwegs, Dauer rechts)
// personen-fenster v1.3 (28.12.2026): Verlauf schoener – Tagesleiste aus einzelnen Kapseln mit Symbol, Jetzt-Strich und Stunden an der richtigen Stelle; Liste als senkrechte Zeitlinie wie im Nachtbericht (Uhrzeit links, Dauer darunter)
// personen-fenster v1.2 (28.12.2026): Person bleibt in der Kapsel stehen (heller Ring = offen), das Fenster waechst unter ihr heraus; Karte umschaltbar auf Satellit (Esri-Luftbild als Ebene in der HA-Karte, Auswahl je Geraet gemerkt)
// personen-fenster v1.1 (28.12.2026): Karte ohne Weg-Linien (HA verbindet nur einzelne GPS-Punkte gerade, das passte nicht zur Strasse)
// personen-fenster v1.0 (28.12.2026): Tipp auf ein Personenbild (personen-leiste-card, in der Kopf-Kapsel) schiebt ein Glas-Fenster aus der Person auf: Status, HA-Karte mit heutigem Weg, heutiger Verlauf.
// Faengt nur den Tipp auf das Bild ab; langes Druecken oeffnet weiter die HA-Details. Datei entfernt = alles wie vorher.
// Daten: person.* (Zustand, Lage), zone.*, Verlauf aus dem Recorder. Karte: eingebaute HA-Karte (type: map) ueber loadCardHelpers.
(() => {
  if (window.__personenFenster) return;
  const GRUEN = '#30d158', ROT = '#ff453a', HELL = '#d5d2e4', WEICH = 'cubic-bezier(.32,.72,0,1)', FEDER = 'cubic-bezier(.3,1.25,.4,1)', MIN = 60000, TAG = 864e5;
  const CSS = `
    :host { position:fixed; inset:0; z-index:20; pointer-events:none; color:#fff; font:14px/1.3 var(--ha-font-family-body, -apple-system, BlinkMacSystemFont, sans-serif); -webkit-tap-highlight-color:transparent; }
    :host([hidden]) { display:none; } * { box-sizing:border-box; min-width:0; }
    .dim { position:absolute; left:0; right:0; bottom:0; touch-action:none; } .dim.an { pointer-events:auto; } /* faengt Tipps unter der Kapsel */
    .loch { position:absolute; border-radius:23px; box-shadow:0 0 0 200vmax rgba(0,0,0,.35); opacity:0; transition:opacity .3s; } .loch.an { opacity:1; } /* dunkelt alles ab, nur die Kapsel nicht */
    .fe { position:absolute; display:flex; flex-direction:column; border-radius:28px; outline:none; pointer-events:auto; background:rgba(30,30,34,.72); -webkit-backdrop-filter:blur(40px) saturate(1.6); backdrop-filter:blur(40px) saturate(1.6); transition:box-shadow .3s; -webkit-user-select:none; user-select:none; }
    .fe::after { content:''; position:absolute; inset:0; border-radius:inherit; pointer-events:none; box-shadow:inset 0 .5px 0 rgba(255,255,255,.28), inset 0 0 0 .5px rgba(255,255,255,.1); } .fe.da { box-shadow:0 20px 60px rgba(0,0,0,.5); }
    button { all:unset; box-sizing:border-box; cursor:pointer; transition:scale .25s ${FEDER}; } button:active { scale:.92; } button:focus-visible { outline:2px solid #fff; outline-offset:2px; }
    ha-icon { display:flex; flex:none; }
    .ko { display:flex; align-items:center; gap:14px; padding:14px 14px 12px; flex:none; }
    .av { position:relative; width:58px; height:58px; flex:none; transform-origin:0 0; } .av .r { width:100%; height:100%; border-radius:50%; border:2px solid var(--c); overflow:hidden; display:grid; place-items:center; --mdc-icon-size:34px; } .av img { display:block; width:100%; height:100%; object-fit:cover; border-radius:50%; }
    .av .b { position:absolute; top:-2px; right:-5px; width:22px; height:22px; border-radius:50%; display:grid; place-items:center; background:var(--c); color:#000; --mdc-icon-size:16px; }
    .n { flex:1; } .n b { display:block; font:600 19px/1.2 'Space Grotesk Variable', -apple-system, sans-serif; } .n span { display:block; color:var(--c); font-weight:600; } .n small { display:block; min-height:16px; margin-top:1px; font-size:12px; color:#c9c6d8; }
    .zu { position:relative; width:34px; height:34px; border-radius:50%; background:rgba(118,118,128,.36); display:grid; place-items:center; flex:none; --mdc-icon-size:20px; } .zu::before { content:''; position:absolute; inset:-6px; }
    .in { padding:0 12px; overflow-y:auto; overscroll-behavior:contain; scrollbar-width:none; } .in::-webkit-scrollbar { display:none; }
    .ma { position:relative; height:200px; margin-bottom:10px; border-radius:var(--kasten-rundung,18px); overflow:hidden; isolation:isolate; background:#262626; transition:height .46s ${WEICH}; } .ma.tag { background:#dfe3e6; } .ma.gr { height:min(56vh, 420px); }
    .kt { position:absolute; inset:0; opacity:0; transition:opacity .35s; --ha-card-border-radius:0; --ha-card-border-width:0; --ha-card-box-shadow:none; --ha-card-background:transparent; --ha-card-backdrop-filter:none; } .kt.da { opacity:1; } .kt > * { display:block; height:100%; }
    .or { position:absolute; z-index:2; left:10px; bottom:10px; padding:6px 11px; border-radius:15px; background:rgba(20,18,38,.78); font-size:12px; font-weight:600; pointer-events:none; } .or:empty { display:none; }
    .gx { position:absolute; z-index:2; right:8px; top:8px; width:34px; height:34px; border-radius:50%; background:rgba(20,18,38,.78); display:grid; place-items:center; --mdc-icon-size:18px; }
    .gx.sat { top:50px; } .gx[hidden] { display:none; }
    .ve { min-height:66px; padding:12px 13px; border-radius:var(--kasten-rundung,18px); background:rgba(118,118,128,.2); }
    .ba { position:relative; height:10px; border-radius:5px; overflow:hidden; background:rgba(255,255,255,.1); } .ba i { position:absolute; top:0; bottom:0; border-radius:2px; background:var(--f); transform-origin:0 50%; } .neu .ba i { animation:pf-auf .6s ${WEICH} backwards; } @keyframes pf-auf { from { transform:scaleX(0); } }
    .lb { position:relative; margin-top:14px; } .lb u { position:absolute; top:-5px; bottom:-5px; width:0; border-left:1px dashed rgba(255,255,255,.85); text-decoration:none; } .lb b { position:absolute; bottom:100%; left:0; font-size:10px; line-height:12px; font-weight:400; color:#fff; white-space:nowrap; }
    .sk { position:relative; height:14px; margin:5px 0 7px; font-size:11px; line-height:14px; color:#a9a5bd; font-variant-numeric:tabular-nums; } .sk span { position:absolute; transform:translateX(-50%); }
    .er { display:grid; grid-template-columns:38px 18px minmax(0,1fr) auto; gap:10px; align-items:center; height:32px; --mdc-icon-size:18px; font-variant-numeric:tabular-nums; } .er time, .er small { font-size:13px; color:#c9c6d8; white-space:nowrap; } .er .tt { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; } .er:last-child { margin-bottom:-4px; } .leer { margin-top:4px; color:#c9c6d8; }
    .gf { flex:none; height:26px; display:grid; place-items:center; cursor:grab; touch-action:none; } .gf::before { content:''; width:38px; height:5px; border-radius:3px; background:rgba(255,255,255,.35); }
    @media (prefers-reduced-motion:reduce) { *, *::before { animation:none !important; transition:none !important; } }`;
  const ruhig = matchMedia('(prefers-reduced-motion:reduce)');
  const ha = () => document.querySelector('home-assistant'), hass = () => { const h = ha(); return h && h.hass; };
  const el = (t, k, x) => { const e = document.createElement(t); if (k) e.className = k; if (x != null) e.textContent = x; return e; }, sym = (i, c) => { const q = el('ha-icon'); q.icon = i; if (c) q.style.color = c; return q; };
  const uhr = (t) => new Date(t).toLocaleTimeString('de-DE', { hour: 'numeric', minute: '2-digit' }) + ' Uhr', mitternacht = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return +d; };
  const dauer = (ms) => { const m = Math.max(0, Math.floor(ms / MIN)), h = Math.floor(m / 60), d = Math.floor(h / 24); return d ? `${d} ${d === 1 ? 'Tag' : 'Tage'}${h % 24 ? ` ${h % 24} Std.` : ''}` : h ? `${h} Std.${m % 60 ? ` ${m % 60} Min.` : ''}` : m ? `${m} Min.` : 'gerade eben'; };
  const seit = (t) => { const m = mitternacht(); return 'seit ' + (t >= m ? '' : t >= m - TAG ? 'gestern ' : new Date(t).toLocaleDateString('de-DE', { weekday: 'long' }) + ' ') + uhr(t); };
  const meter = (a, b) => { const r = Math.PI / 180, x = (b[1] - a[1]) * r * Math.cos(((a[0] + b[0]) / 2) * r), y = (b[0] - a[0]) * r; return Math.sqrt(x * x + y * y) * 6371000; };
  const lage = (s) => (s && s.attributes.latitude != null ? [s.attributes.latitude, s.attributes.longitude] : null);

  // Zustand -> Art: h Zuhause, a Arbeit (nur die Arbeits-Zonen der Person, wie beim Abzeichen), u unterwegs
  const art = (st, arbeit) => (st === 'home' ? 'h' : arbeit.includes(st) ? 'a' : 'u');
  // Verlauf [{t, k, z}] glaetten: Aussetzer (unbekannt) und Spruenge unter 2 Min. zaehlen nicht
  const abschnitte = (roh, arbeit, jetzt) => {
    const zus = (L) => L.filter((x, i) => !i || x.k !== L[i - 1].k || x.z !== L[i - 1].z);
    let L = zus(roh.filter((x) => x.s && x.s !== 'unknown' && x.s !== 'unavailable').map((x) => { const k = art(x.s, arbeit); return { t: x.t, k, z: k === 'a' ? x.s : '' }; }));
    for (let i = 1; i < L.length - 1; i++) if (L[i + 1].t - L[i].t < 2 * MIN) { L.splice(i, 1); L = zus(L); i = Math.max(0, i - 2); }
    return L.map((x, i) => ({ ...x, e: i < L.length - 1 ? L[i + 1].t : jetzt }));
  };

  class PersonenFenster extends HTMLElement {
    constructor() { super(); this.attachShadow({ mode: 'open' }).innerHTML = `<style>${CSS}</style><div class="loch"></div><div class="dim"></div><section class="fe" role="dialog" tabindex="-1"><div class="ko"><div class="av"><div class="r"></div><div class="b"></div></div><div class="n"><b></b><span></span><small></small></div><button class="zu" aria-label="Schließen"><ha-icon icon="mdi:close"></ha-icon></button></div><div class="in"><div class="ma"><div class="kt"></div><div class="or"></div><button class="gx" aria-label="Karte vergrößern"><ha-icon icon="mdi:arrow-expand"></ha-icon></button><button class="gx sat" hidden><ha-icon icon="mdi:satellite-variant"></ha-icon></button></div><div class="ve"></div></div><div class="gf"></div></section>`;
      const $ = (q) => this.shadowRoot.querySelector(q); Object.assign(this, { _dim: $('.dim'), _lo: $('.loch'), _fe: $('.fe'), _av: $('.av'), _bild: $('.av .r'), _abz: $('.av .b'), _n: $('.n'), _zuK: $('.zu'), _in: $('.in'), _ma: $('.ma'), _kt: $('.kt'), _or: $('.or'), _gx: $('.gx'), _sat: $('.sat'), _ve: $('.ve'), _gf: $('.gf'), _an: [], _lauf: 0, _roh: {}, id_: null });
      this._zuK.addEventListener('click', () => this.zu()); this._gx.addEventListener('click', () => this._gross()); this._sat.addEventListener('click', () => { const an = !this._satAn(); try { localStorage.setItem('pf-sat', an ? '1' : ''); } catch (e) {} this._satZeig(); }); this._dim.addEventListener('click', () => this.zu()); this._dim.addEventListener('wheel', (e) => e.preventDefault(), { passive: false });
      this.addEventListener('hass-more-info', () => this.weg()); // Tipp auf ein Bild in der Karte: HA-Details, Fenster weg
      this._taste = (e) => { if (e.key === 'Escape') { e.stopPropagation(); this.zu(); } }; this._seite = () => this.weg(); this._groesse = () => { if (this.id_) this._platz(); };
      this._griff(); }

    // ---- Bausteine ----
    _bd(id) { const r = this._karte && this._karte.shadowRoot; return r && r.querySelector(`[data-e="${id || this.id_}"] .av`); }
    _merk(id) { const r = this._karte && this._karte.shadowRoot; if (!r) return; let s = r.getElementById('pf-offen'); if (!s) { s = el('style'); s.id = 'pf-offen'; r.append(s); } s.textContent = id ? `[data-e="${id}"] .av { border-radius:50%; box-shadow:0 0 0 3.5px rgba(255,255,255,.34); }` : ''; }
    _bewege(e, f, o) { const a = e.animate(f, { duration: 500, easing: WEICH, fill: 'both', ...o, ...(ruhig.matches ? { duration: 1, delay: 0 } : {}) }); this._an.push(a); return a; }
    _halt() { this._an.forEach((a) => a.cancel()); this._an = []; }
    _teile() { return [this._av, this._n, this._zuK, this._ma, this._ve]; }
    _platz() { const wirt = this._karte.getRootNode().host, k = wirt && wirt.localName === 'kopf-leiste' && wirt.shadowRoot.querySelector('.k'), r = (k || this._bd() || this._karte).getBoundingClientRect(), b = (this._bd() || this._karte).getBoundingClientRect(), u = Math.min(r.bottom, b.bottom + 7), w = Math.min(innerWidth - 24, 440), o = Math.round(Math.max(u, 40) + 8); // u: Unterkante der Kapsel, auch wenn sie gerade aufgeklappt ist
      const l = Math.round(Math.max(12, Math.min(innerWidth - w - 12, r.left + r.width / 2 - w / 2))); Object.assign(this._fe.style, { left: l + 'px', top: o + 'px', width: w + 'px', maxHeight: `calc(100% - ${o + 12}px - env(safe-area-inset-bottom, 0px))` }); this._dim.style.top = Math.round(u) + 'px'; this._loch(); }
    _loch() { const w = this._karte.getRootNode().host, k = w && w.localName === 'kopf-leiste' && w.shadowRoot.querySelector('.k'), b = this._bd(); if (!b) return; const q = b.getBoundingClientRect(), r = (k || this._karte).getBoundingClientRect(); Object.assign(this._lo.style, { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: Math.max(0, Math.min(r.bottom, q.bottom + 7) - r.top) + 'px' }); }
    _dunkel(an) { this._dim.classList.toggle('an', an); this._lo.classList.toggle('an', an); if (!an) this._fe.classList.remove('da'); }
    _von() { const b = this._bd(); if (!b) return null; const q = b.getBoundingClientRect(), f = this._fe.getBoundingClientRect(); if (!q.width) return null; // Start: kleiner Tropfen direkt unter dem Bild
      return `inset(0px ${Math.max(0, f.right - q.right)}px ${f.height - 14}px ${Math.max(0, q.left - f.left)}px round 14px)`; }

    // ---- oeffnen, wechseln, schliessen ----
    auf(id, karte) { const wirt = ha(); if (!wirt || !wirt.shadowRoot || !hass() || !hass().states[id]) return false; if (this.parentNode !== wirt.shadowRoot) wirt.shadowRoot.append(this); // im HA-Baum, damit die Karte Sprache, Theme usw. bekommt
      if (this.id_ && this._karte === karte) { if (id === this.id_ && !this._schliesst) { this.zu(); return true; } if (id !== this.id_) { this._wechsel(id); return true; } }
      this._halt(); this._merk(null); const n = ++this._lauf; this._schliesst = false; this._karte = karte; this.id_ = id; this.hidden = false; this._ma.classList.remove('gr'); this._gxZeichen(); this._fe.style.transform = ''; this._fe.style.visibility = ''; this._fuell(true); this._platz(); this._in.scrollTop = 0; this._merk(id);
      const v = this._von(); this._dunkel(true);
      const ende = () => { if (n !== this._lauf) return; this._halt(); this._fe.classList.add('da'); };
      if (v) { this._bewege(this._fe, [{ clipPath: v, transform: 'translateY(-10px)', opacity: 0 }, { opacity: 1, offset: 0.12 }, { clipPath: 'inset(0px 0px 0px 0px round 28px)', transform: 'none', opacity: 1 }], { duration: 520 }).onfinish = ende; }
      else this._bewege(this._fe, [{ opacity: 0 }, { opacity: 1 }], { duration: 250 }).onfinish = ende;
      setTimeout(() => { if (n === this._lauf) this._kartenbau(); }, v && !ruhig.matches ? 340 : 60); // die letzten Bilder der Bewegung sind fast still
      this._teile().forEach((e, i) => this._bewege(e, [{ opacity: 0, transform: 'translateY(-14px) scale(.97)' }, { opacity: 1, transform: 'none' }], { duration: 380, delay: 90 + i * 45 }));
      this._fe.focus({ preventScroll: true }); addEventListener('keydown', this._taste, true); addEventListener('location-changed', this._seite); addEventListener('popstate', this._seite); addEventListener('resize', this._groesse); clearInterval(this._uhr); this._uhr = setInterval(() => this._takt(), 2000); return true; }
    _wechsel(id) { const L = [...this._karte.shadowRoot.querySelectorAll('[data-e]')].map((e) => e.dataset.e), r = L.indexOf(id) > L.indexOf(this.id_) ? 1 : -1, n = ++this._lauf; this._halt(); this._schliesst = false; this._fe.style.transform = ''; this._dunkel(true); this.id_ = id; this._fuell(true); this._merk(id);
      [this._av, this._n, this._ma, this._ve].forEach((e, i) => { const a = this._bewege(e, [{ opacity: 0, transform: `translateX(${r * 36}px)` }, { opacity: 1, transform: 'none' }], { duration: 380, delay: i * 25 }); if (i === 3) a.onfinish = () => { if (n === this._lauf) { this._fe.classList.add('da'); this._kartenbau(); } }; }); }
    zu() { if (!this.id_ || this._schliesst) return; this._halt(); this._schliesst = true; const n = ++this._lauf, y = this._fe.style.transform; this._fe.style.transform = ''; this._dunkel(false); const v = this._von(), ende = () => { if (n === this._lauf) this.weg(); };
      if (!v) { this._bewege(this._fe, [{ opacity: 1 }, { opacity: 0 }], { duration: 220 }).onfinish = ende; return; }
      this._teile().forEach((e) => this._bewege(e, [{ opacity: 1 }, { opacity: 0 }], { duration: 180 }));
      this._bewege(this._fe, [{ clipPath: 'inset(0px 0px 0px 0px round 28px)', transform: y || 'none', opacity: 1 }, { opacity: 1, offset: 0.85 }, { clipPath: v, transform: 'translateY(-10px)', opacity: 0 }], { duration: 360 }).onfinish = ende; }
    weg() { if (!this.id_) return; this._lauf++; clearInterval(this._uhr); removeEventListener('keydown', this._taste, true); removeEventListener('location-changed', this._seite); removeEventListener('popstate', this._seite); removeEventListener('resize', this._groesse); this._merk(null); this.hidden = true; this._halt(); this._dunkel(false); clearTimeout(this._kz); this._kz = setTimeout(() => this._karteWeg(), 10 * MIN); this.id_ = null; this._schliesst = false; }
    // Karte bleibt nach dem Schliessen 10 Min. fertig stehen (naechstes Oeffnen ohne Warten); verlaesst man die App, wird sie freigegeben
    _karteWeg() { if (this.id_) return; clearTimeout(this._kz); this._kt.replaceChildren(); this._kt.classList.remove('da'); this._hk = this._lm = this._sl = this._hm = null; this._ks = ''; }
    _griff() { const g = this._gf; let y = null, d = 0; g.addEventListener('pointerdown', (e) => { if (this._schliesst) return; y = e.clientY; d = 0; try { g.setPointerCapture(e.pointerId); } catch (x) {} }); g.addEventListener('pointermove', (e) => { if (y === null) return; d = e.clientY - y; this._fe.style.transform = `translateY(${d < 0 ? d * 0.6 : d * 0.12}px)`; });
      const los = () => { if (y === null) return; y = null; if (d < -50) { this.zu(); return; } const t = this._fe.style.transform; this._fe.style.transform = ''; if (d) this._bewege(this._fe, [{ transform: t }, { transform: 'none' }], { duration: 300, fill: 'none' }); }; g.addEventListener('pointerup', los); g.addEventListener('pointercancel', los); }

    // ---- Inhalt ----
    _fuell(neu) { const h = hass(), id = this.id_, s = h && h.states[id]; if (!s) return; const A = ((this._karte._c || {}).arbeit || {})[id] || [], st = s.state, k = art(st, A), weiss = st && st !== 'unknown' && st !== 'unavailable', c = !weiss ? '#8e8e93' : k === 'h' ? GRUEN : ROT; this._person = s; this._A = A;
      const zone = Object.values(h.states).find((z) => z.entity_id.startsWith('zone.') && z.attributes.friendly_name === st), icon = k === 'h' ? 'mdi:home' : k === 'a' ? (zone && zone.attributes.icon) || 'mdi:briefcase' : 'mdi:home-export-outline', name = s.attributes.friendly_name || id;
      this._zIcon = k === 'a' ? icon : 'mdi:briefcase-outline'; this._fe.style.setProperty('--c', c); this._fe.setAttribute('aria-label', name);
      const q = this._bd(), im = q && q.querySelector('img'), src = (im && im.src) || s.attributes.entity_picture || ''; if (this._src !== src || !this._bild.firstChild) { this._src = src; if (src) { const b = el('img'); b.alt = ''; b.decoding = 'sync'; b.src = src; this._bild.replaceChildren(b); } else this._bild.replaceChildren(sym('mdi:account')); }
      this._abz.replaceChildren(sym(icon)); this._abz.hidden = !weiss; this._n.children[0].textContent = name; this._n.children[1].textContent = !weiss ? 'Unbekannt' : k === 'h' ? 'Zuhause' : k === 'a' ? 'Arbeit' : 'Unterwegs';
      const p = lage(s), zh = lage(h.states['zone.home']), g = Math.round(s.attributes.gps_accuracy || 0); let o = ''; if (p && zh && weiss) { const m = meter(p, zh), w = m < 1000 ? Math.max(50, Math.round(m / 50) * 50) + ' m' : (m < 10000 ? (m / 1000).toFixed(1).replace('.', ',') : Math.round(m / 1000)) + ' km'; o = k === 'h' ? (g ? `Zuhause · auf ${g} m genau` : 'Zuhause') : `${k === 'a' ? st + ' · ' : ''}${w} von zu Hause`; } this._or.textContent = o;
      if (neu) { clearTimeout(this._kz); const da = this._hk && this._hk.isConnected && this._ks === this._schl(h, s); if (!da) { this._sat.hidden = true; this._kt.classList.remove('da'); } this._ma.classList.toggle('tag', this._tag(h)); }
      this._verlauf(neu); this._hole(id); }
    async _hole(id) { const h = hass(); try { const start = mitternacht() - 3 * TAG, r = await h.callWS({ type: 'history/history_during_period', start_time: new Date(start).toISOString(), entity_ids: [id], minimal_response: true, no_attributes: true, significant_changes_only: true });
        this._roh[id] = ((r && r[id]) || []).map((x) => ({ s: x.s, t: Math.max(start, (x.lc || x.lu) * 1000) })); this._ab = start; if (this.id_ === id) this._verlauf(true); }
      catch (e) { console.warn('personen-fenster: Verlauf', e); if (this.id_ === id && !this._roh[id]) this._ve.replaceChildren(el('div', 'leer', 'Verlauf gerade nicht verfügbar')); } }
    _verlauf(neu) { const roh = this._roh[this.id_], sm = this._n.children[2]; if (!roh) { sm.textContent = ''; this._ve.replaceChildren(); return; }
      const jetzt = Date.now(), m = mitternacht(), nt = new Date(m); nt.setDate(nt.getDate() + 1); const lang = nt - m, L = abschnitte(roh, this._A, jetzt), l = L[L.length - 1]; const st = this._person.state; if (!l) { sm.textContent = ''; this._ve.replaceChildren(el('div', 'leer', 'Heute noch kein Verlauf')); return; }
      sm.textContent = art(st, this._A) !== l.k ? '' : l.t <= this._ab + MIN ? 'seit über 3 Tagen' : `${seit(l.t)} · ${dauer(jetzt - l.t)}`;
      const H = L.filter((x) => x.e > m), F = { h: GRUEN, a: HELL, u: ROT }, I = { h: 'mdi:home', a: this._zIcon, u: 'mdi:home-export-outline' }, T = { h: 'Zuhause', a: 'Arbeit', u: 'Unterwegs' }, ba = el('div', 'ba');
      H.forEach((x, i) => { const a = Math.max(x.t, m), e = el('i'); e.style.cssText = `left:${((a - m) / lang) * 100}%;width:max(2px, calc(${((x.e - a) / lang) * 100}% - 1.5px));--f:${F[x.k]};animation-delay:${i * 50}ms`; ba.append(e); });
      const lb = el('div', 'lb'), nu = el('u'), np = ((jetzt - m) / lang) * 100, nb = el('b', '', 'jetzt'); nu.style.left = np + '%'; nb.style.transform = np < 6 ? 'translateX(-2px)' : np > 94 ? 'translateX(calc(-100% + 2px))' : 'translateX(-50%)'; nu.append(nb); lb.append(ba, nu);
      const sk = el('div', 'sk'); [6, 12, 18].forEach((t) => { const e = el('span', '', t + ':00'); e.style.left = t / 0.24 + '%'; sk.append(e); }); const Z = [];
      L.forEach((x, i) => { if (!i || x.t < m) return; const z = el('div', 'er'); z.append(el('time', '', uhr(x.t).replace(' Uhr', '')), sym(I[x.k], F[x.k]), el('span', 'tt', T[x.k]), el('small', '', dauer(x.e - x.t))); Z.unshift(z); });
      if (!Z.length) Z.push(el('div', 'leer', { h: 'Heute durchgehend zu Hause', a: 'Heute durchgehend auf der Arbeit', u: 'Heute durchgehend unterwegs' }[l.k]));
      this._ve.classList.toggle('neu', !!neu); this._ve.replaceChildren(lb, sk, ...Z); }
    _takt() { const h = hass(); if (!h || !this.id_ || this._schliesst) return; if (!this._karte.isConnected) { this.weg(); return; } this._loch(); const s = h.states[this.id_]; if (s && s !== this._person) this._fuell(false); else if (Date.now() - (this._vt || 0) > 30000) { this._vt = Date.now(); this._verlauf(false); } if (this._hk) { this._hk.hass = h; if (this._ks && this._ma.classList.contains('tag') !== this._tag(h)) this._kartenbau(); } }

    // ---- Karte: die eingebaute von HA ----
    // hell, solange die Sonne ueber dem Horizont steht, sonst dunkel
    _tag(h) { const q = h && h.states['sun.sun']; return !!q && q.state === 'above_horizon'; }
    _conf(h, s) { const heim = s.state === 'home', zonen = heim ? ['zone.home'] : ['zone.home', ...Object.keys(h.states).filter((z) => z.startsWith('zone.') && z !== 'zone.home' && h.states[z].attributes.friendly_name === s.state)];
      return { type: 'map', entities: [{ entity: s.entity_id }, ...zonen.map((entity) => ({ entity }))], theme_mode: this._tag(h) ? 'light' : 'dark', default_zoom: heim ? 16 : 14 }; }
    _schl(h, s) { return JSON.stringify([this._conf(h, s), lage(s)]); }
    async _kartenbau() { const n = this._lauf, h = hass(), s = h && h.states[this.id_]; if (!s || !window.loadCardHelpers) return; if (!lage(s)) { this._or.textContent = 'Kein Standort gemeldet'; return; }
      const zeig = () => requestAnimationFrame(() => { if (n === this._lauf) this._kt.classList.add('da'); }), ks = this._schl(h, s), k0 = this._hk; this._ma.classList.toggle('tag', this._tag(h));
      if (k0 && k0.isConnected) { if (ks === this._ks) { zeig(); this._satSuche(k0, n); return; } // steht noch richtig da
        try { k0.setConfig(this._conf(h, s)); k0.hass = h; await k0.updateComplete; const m = k0.shadowRoot.querySelector('ha-map'); await m.updateComplete; if (n !== this._lauf) return; if (!this._kt.classList.contains('da')) m._hasFitted = false; m.fitMap({ unpause_autofit: true }); this._ks = ks; setTimeout(zeig, 60); this._satSuche(k0, n); return; }
        catch (e) { this._kt.replaceChildren(); this._hk = this._lm = this._sl = null; } }
      try { const H = await window.loadCardHelpers(); if (n !== this._lauf) return; const k = H.createCardElement(this._conf(h, s)); k.layout = 'grid'; k.hass = h; this._hk = k; this._lm = this._sl = null; this._ks = ks; this._kt.replaceChildren(k); zeig(); this._satSuche(k, n); }
      catch (e) { console.warn('personen-fenster: Karte', e); } }
    // Satellit: Luftbild als eigene Ebene in der Leaflet-Karte von HA (ueber der Grundkarte, unter Zonen und Bildern). Findet sich die Karte nicht, bleibt der Knopf weg.
    async _satSuche(k, n) { for (let i = 0; i < 40 && n === this._lauf; i++) { const m = k.shadowRoot && k.shadowRoot.querySelector('ha-map'), lm = m && (m.leafletMap || (m._engine && (m._engine._map || m._engine.leafletMap))); if (lm && (lm.createPane || (lm.addSource && lm.getStyle && lm.getStyle()))) { this._lm = lm; this._hm = m; this._sat.hidden = false; this._satZeig(); return; } await new Promise((r) => setTimeout(r, 200)); } }
    _satAn() { try { return !!localStorage.getItem('pf-sat'); } catch (e) { return false; } }
    async _satZeig() { const an = this._satAn(), lm = this._lm; this._sat.firstChild.icon = an ? 'mdi:map-outline' : 'mdi:satellite-variant'; this._sat.setAttribute('aria-label', an ? 'Normale Karte' : 'Satellit'); if (!lm) return;
      if (lm.addSource) { this._satVektor(lm); return; }
      if (!an) { if (this._sl) { this._sl.remove(); this._sl = null; } return; } if (this._sl) return;
      try { const L = this._hm.Leaflet || (await import('/local/leaflet/leaflet-src.esm.js')); if (lm !== this._lm || this._sl || !this._satAn()) return;
        if (!lm.getPane('pf-sat')) { const p = lm.createPane('pf-sat'); p.style.zIndex = 250; p.style.pointerEvents = 'none'; p.style.setProperty('filter', 'none', 'important'); }
        this._sl = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', { pane: 'pf-sat', maxZoom: 20, maxNativeZoom: 19, attribution: 'Bilder &copy; Esri' }).addTo(lm); }
      catch (e) { console.warn('personen-fenster: Satellit', e); this._sat.hidden = true; } }
    // neue HA-Karte (MapLibre, ab 2026.12): Luftbild als Raster-Ebene unter Zonen und Strassennamen; nach einem Wechsel hell/dunkel kommt sie von selbst zurueck
    _satVektor(lm) { const ID = 'pf-sat'; if (this._sbau) return; this._sbau = true; try { if (!lm.__pfSat) { lm.__pfSat = true; lm.on('styledata', () => { if (this._lm === lm) this._satVektor(lm); }); }
        const st = lm.getStyle(); if (!st) return; const da = !!lm.getLayer(ID);
        if (!this._satAn()) { if (da) lm.removeLayer(ID); if (lm.getSource(ID)) lm.removeSource(ID); return; } if (da) return;
        const eigen = (this._hm && this._hm._engine && this._hm._engine._customLayers) || new Map(), vor = st.layers.find((l) => l.type === 'symbol' || eigen.has(l.id));
        if (!lm.getSource(ID)) lm.addSource(ID, { type: 'raster', tiles: ['https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'], tileSize: 256, maxzoom: 19, attribution: 'Bilder &copy; Esri' });
        lm.addLayer({ id: ID, type: 'raster', source: ID, paint: { 'raster-fade-duration': 200 } }, vor && vor.id); }
      catch (e) { console.warn('personen-fenster: Satellit', e); this._sat.hidden = true; } finally { this._sbau = false; } }
    _gross() { const g = this._ma.classList.toggle('gr'); this._gxZeichen(); setTimeout(() => this._lm && this._lm.invalidateSize && this._lm.invalidateSize(), 480); if (g) this._in.scrollTo({ top: 0, behavior: 'smooth' }); }
    _gxZeichen() { const g = this._ma.classList.contains('gr'); this._gx.firstChild.icon = g ? 'mdi:arrow-collapse' : 'mdi:arrow-expand'; this._gx.setAttribute('aria-label', g ? 'Karte verkleinern' : 'Karte vergrößern'); }
  }
  customElements.define('personen-fenster', PersonenFenster);
  let F = null; const fenster = () => { if (!F) { F = document.createElement('personen-fenster'); F.hidden = true; } return F; };
  window.__personenFenster = { auf: (id, karte) => fenster().auf(id, karte), zu: () => F && F.zu() };

  // Tipp auf ein Personenbild abfangen (vor der Karte selbst); lange gedrueckt = weiter HA-Details
  let t0 = 0; addEventListener('pointerdown', () => { t0 = performance.now(); }, true);
  addEventListener('click', (e) => { const P = e.composedPath(), b = P.find((n) => n.dataset && n.dataset.e && n.dataset.e.startsWith('person.')), k = b && P.find((n) => n.localName === 'personen-leiste-card');
    if (k) { if (performance.now() - t0 > 480) return; try { if (fenster().auf(b.dataset.e, k)) { e.stopImmediatePropagation(); e.preventDefault(); dispatchEvent(new CustomEvent('haptic', { detail: 'selection' })); } } catch (x) { console.warn('personen-fenster', x); if (F) F.weg(); } return; }
    if (F && F.id_ && !P.includes(F)) F.zu(); }, true);
  document.addEventListener('visibilitychange', () => { if (document.hidden && F && !F.id_) F._karteWeg(); });
  // Karten-Baustein und Zeichen-Programm von HA in Ruhe vorladen (nur Dateien, es wird nichts gezeichnet), damit das erste Oeffnen kuerzer wartet
  setTimeout(() => (window.requestIdleCallback || setTimeout)(async () => { try { if (!window.loadCardHelpers) return; (await window.loadCardHelpers()).createCardElement({ type: 'map', entities: ['zone.home'] }); await customElements.whenDefined('ha-map'); const m = document.createElement('ha-map'); if (m._createEngine) await m._createEngine(); } catch (e) {} }), 4000);
})();
