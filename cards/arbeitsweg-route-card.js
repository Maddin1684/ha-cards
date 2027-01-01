// arbeitsweg-route-card v18 (01.01.2027): Zwischenorte dicht neben einer Nadel werden angezeigt, sobald der Punkt frei liegt.
// arbeitsweg-route-card v17 (01.01.2027): Ansicht „Relief“ (Option relief: {bild, grenzen, orte, zuhause}) – festes Reliefbild, Route leuchtend darueber, Zeit im Bild, Umschalter darunter; liegt die Route ausserhalb des Bildes, erscheint die bisherige Leaflet-Karte.
// arbeitsweg-route-card (30.11.2026): Groessen/Rundungen vereinheitlicht – Status-Pille Rundung 9.
// arbeitsweg-route-card v15 (29.11.2026): visueller Editor (wichtigste Felder + Weitere Optionen).
// arbeitsweg-route-card v14 – Option theme: auto|dark|light (Grundkarte erzwungen dunkel/hell)
const LJS = 'https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet-src.esm.js';
const LCSS = 'https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.css';
let _lp = null, _cp = null;
const LOCAL = '/local/leaflet/';
const txt = u => fetch(u).then(r => r.ok ? r.text() : Promise.reject(new Error('HTTP ' + r.status)));
const loadL = () => _lp || (_lp = import(LOCAL + 'leaflet-src.esm.js').catch(() => import(LJS)).catch(e => { _lp = null; throw e; }));
const loadCss = () => _cp || (_cp = txt(LOCAL + 'leaflet.css').catch(() => txt(LCSS)).catch(e => { _cp = null; throw e; }));
const CACHE = {}, LAUF = {};
const GREEN = '#30d158', YELLOW = '#ffd60a', ORANGE = '#ff9f0a', RED = '#ff453a', BLUE = '#0a84ff';
const delayColor = s => s < 120 ? GREEN : s < 480 ? YELLOW : RED;
const secColor = m => ['#8e8e93', YELLOW, ORANGE, RED, '#b00020'][m] || ORANGE;
const CAT = { JAM: 'Stau', ROAD_WORK: 'Baustelle', ROAD_CLOSURE: 'Sperrung', OTHER: 'Störung' };
const PFAD = { haus: 'M10,20V14H14V20H19V12H22L12,3L2,12H5V20H10Z',
  arbeit: 'M10,2H14A2,2 0 0,1 16,4V6H20A2,2 0 0,1 22,8V19A2,2 0 0,1 20,21H4C2.89,21 2,20.1 2,19V8C2,6.89 2.89,6 4,6H8V4C8,2.89 8.89,2 10,2M14,6V4H10V6H14Z',
  auto: 'M5,11L6.5,6.5H17.5L19,11M17.5,16A1.5,1.5 0 0,1 16,14.5A1.5,1.5 0 0,1 17.5,13A1.5,1.5 0 0,1 19,14.5A1.5,1.5 0 0,1 17.5,16M6.5,16A1.5,1.5 0 0,1 5,14.5A1.5,1.5 0 0,1 6.5,13A1.5,1.5 0 0,1 8,14.5A1.5,1.5 0 0,1 6.5,16M18.92,6C18.72,5.42 18.16,5 17.5,5H6.5C5.84,5 5.28,5.42 5.08,6L3,12V20A1,1 0 0,0 4,21H5A1,1 0 0,0 6,20V19H18V20A1,1 0 0,0 19,21H20A1,1 0 0,0 21,20V12L18.92,6Z' };
const today = () => new Date().toDateString();
const hhmm = d => d.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' });
const distM = (a, b) => { const dx = (a[1] - b[1]) * 71500, dy = (a[0] - b[0]) * 111320; return Math.sqrt(dx * dx + dy * dy); };
const ls = {
  get(k) { try { return JSON.parse(localStorage.getItem('awrc_' + k)); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem('awrc_' + k, JSON.stringify(v)); } catch (e) {} }
};

class ArbeitswegRouteCard extends HTMLElement {
  setConfig(c) {
    if (!c || !c.api_key) throw new Error('api_key fehlt');
    this._c = Object.assign({ home: 'zone.home', car: null, start_from_car: true, direction: 'auto',
      switch_hour: 12, refresh: 600, height: 480, map_type: 'map', theme: 'auto' }, c);
    if (!this._c.relief) { loadL().catch(() => {}); loadCss().catch(() => {}); }   // sofort vorladen, nicht erst beim ersten Kartenaufbau
    this._works = c.works || [{ zone: c.work || 'zone.arbeit', name: 'Arbeit', days: [1, 2, 3, 4, 5] }];
  }
  getCardSize() { return 8; }
  getGridOptions() { return { columns: 12, rows: 8, min_rows: 6 }; }
  _isDark(h) {
    const t = this._c.theme;
    if (t === 'dark') return true;
    if (t === 'light') return false;
    return !!(h && h.themes && h.themes.darkMode);
  }
  set hass(h) {
    this._hass = h;
    if (this._c.relief) { this._rHass(); return; }
    if (!this._built) { this._build(); return; }
    const dark = this._isDark(h);
    if (this._map && dark !== this._dark) { this._dark = dark; this._setBase(); }
    this._markers();
    // Fahrzeug hat sich deutlich bewegt -> Route neu (max. alle 2 min)
    const car = this._carPos();
    if (car && this._lastOrigin && this._c.start_from_car && distM(car, this._lastOrigin) > 400 &&
        Date.now() - (this._lastFetch || 0) > 120000) this._load(true);
  }
  _waitSize() {
    return new Promise(res => {
      const chk = () => (this.offsetWidth > 0 && this.offsetHeight > 0) ? res() : requestAnimationFrame(chk);
      chk();
    });
  }
  // Watchdog: laden die Grundkarten-Kacheln nicht, Größe neu messen und Kacheln neu anfordern
  _kick() {
    clearTimeout(this._kickT);
    this._tilesOk = false;
    this._kickT = setTimeout(() => {
      if (this._tilesOk || !this._map || !this.offsetWidth) return;
      this._map.invalidateSize();
      (this._baseLayers || []).forEach(l => l.redraw());
      this._kickN = (this._kickN || 0) + 1;
      if (this._kickN < 4) this._kick();
    }, 2500);
  }
  connectedCallback() {
    if (this._c && this._c.relief) {
      if (!this._vis) document.addEventListener('visibilitychange', this._vis = () => { if (!document.hidden && this._built) this._rLoad(false); });
      if (!this._timer) this._timer = setInterval(() => { if (!document.hidden) this._rLoad(true); }, this._c.refresh * 1000);
      if (this._built) this._rLoad(false);
      return;
    }
    if (this._map) requestAnimationFrame(() => requestAnimationFrame(() => {
      if (!this._map) return;
      this._map.invalidateSize(); this._kickN = 0; this._kick();
      if (this._routeFit) this._fit(this._routeFit[0], this._routeFit[1]);
    }));
    if (!this._timer && this._c) this._timer = setInterval(() => this._load(true), this._c.refresh * 1000);
  }
  disconnectedCallback() {
    clearInterval(this._timer); this._timer = null;
    if (this._vis) { document.removeEventListener('visibilitychange', this._vis); this._vis = null; }
  }

  _pos(id) {
    const s = id && this._hass && this._hass.states[id];
    if (!s || s.attributes.latitude == null) return null;
    return [s.attributes.latitude, s.attributes.longitude];
  }
  _carPos() {
    const p = this._pos(this._c.car);
    if (p) { const l = ls.get('carpos'); if (!l || l.p[0] !== p[0] || l.p[1] !== p[1]) ls.set('carpos', { p, t: Date.now() }); }
    return p;
  }
  // Kein Standort bekannt und nichts gespeichert -> letzte Position aus der HA-Historie (72 h) holen
  async _seedCarPos() {
    if (!this._c.car || this._carPos() || this._carLast()) return;
    try {
      const res = await this._hass.callWS({ type: 'history/history_during_period', entity_ids: [this._c.car],
        start_time: new Date(Date.now() - 72 * 3600e3).toISOString(), minimal_response: false, no_attributes: false });
      const list = (res && res[this._c.car]) || [];
      for (let i = list.length - 1; i >= 0; i--) {
        const a = list[i].a || list[i].attributes || {};
        if (a.latitude != null) {
          const t = list[i].lu ? list[i].lu * 1000 : Date.parse(list[i].last_updated || '') || Date.now();
          ls.set('carpos', { p: [a.latitude, a.longitude], t }); if (this._c.relief) this._rDraw(); else this._markers(true); return;
        }
      }
    } catch (e) {}
  }
  _carLast() { const l = ls.get('carpos'); return l && l.p ? l : null; }
  _carZones() { const s = this._c.car && this._hass && this._hass.states[this._c.car]; return (s && s.attributes.in_zones) || []; }
  _dirNow() {
    const m = ls.get('dir');
    if (m && m.day === today()) return m.v;
    const d = this._c.direction;
    if (d === 'hin' || d === 'zurueck') return d;
    const z = this._carZones();
    if (z.includes(this._c.home)) return 'hin';
    if (this._works.some(w => z.includes(w.zone))) return 'zurueck';
    return new Date().getHours() < this._c.switch_hour ? 'hin' : 'zurueck';
  }
  _workIdx() {
    const m = ls.get('work');
    if (m && m.day === today() && this._works[m.v]) return m.v;
    const z = this._carZones(), iz = this._works.findIndex(w => z.includes(w.zone));
    if (iz >= 0) return iz;
    const wd = new Date().getDay() || 7;
    const i = this._works.findIndex(w => (w.days || []).includes(wd));
    return i >= 0 ? i : 0;
  }
  _mapType() { return ls.get('maptype4') || this._c.map_type; }

  async _build() {
    this._built = true;
    const r = this.attachShadow({ mode: 'open' });
    const chips = this._works.map((w, i) => `<button class="chip" data-w="${i}">${w.name}</button>`).join('');
    r.innerHTML = `<style id="lcss"></style>
<style>
ha-card{overflow:hidden;position:relative;height:${this._c.height}px;font-family:var(--ha-font-family-body,system-ui)}
#map{position:absolute;inset:0;background:#1c1c1e;z-index:0}
.ui{position:absolute;z-index:2000;pointer-events:auto;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.glass{background:rgba(28,28,30,.84);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);box-shadow:0 2px 12px rgba(0,0,0,.35);color:#fff}
button{border:0;background:transparent;color:#fff;font-size:13px;padding:7px 12px;border-radius:15px;cursor:pointer;white-space:nowrap;
 font-family:inherit;touch-action:manipulation;-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none}
button.on{background:#fff;color:#000;font-weight:600}
.seg{display:flex;border-radius:18px;padding:3px;gap:2px}
.topbar{top:10px;left:10px;right:10px;display:flex;justify-content:space-between;align-items:flex-start;pointer-events:none}
.topbar>*{pointer-events:auto}
.layer{width:38px;height:38px;border-radius:50%;padding:0;display:flex;align-items:center;justify-content:center;--mdc-icon-size:20px}
.panel{left:10px;right:10px;bottom:22px;border-radius:16px;padding:10px 12px;display:flex;align-items:center;gap:10px}
.inf{flex:1;min-width:0}
.t{font-size:12px;opacity:.75;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.row{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.m{font-size:26px;font-weight:600;line-height:1.15}
.d{padding:2px 8px;border-radius:9px;font-size:12px;font-weight:600;color:#000}
.s{font-size:11px;opacity:.7;margin-top:3px}
.ev{font-size:11px;margin-top:3px;color:${YELLOW};white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.dirs{flex-direction:column;background:rgba(255,255,255,.12)}
.pin{width:30px;height:30px;border-radius:50%;display:flex;align-items:center;justify-content:center;
 border:2px solid #fff;box-shadow:0 1px 5px rgba(0,0,0,.5);color:#fff;--mdc-icon-size:18px}
.pin.off{opacity:.55;transform:scale(.8)}
.car{width:42px;height:42px;border-radius:50%;background:#15101f;border:2px solid ${BLUE};box-shadow:0 1px 6px rgba(0,0,0,.55);
 display:flex;align-items:center;justify-content:center;overflow:hidden;box-sizing:border-box}
.car{color:#fff;--mdc-icon-size:20px}
.car.stale{opacity:.6;filter:grayscale(1);border-style:dashed}
.dk .leaflet-control-attribution{background:rgba(28,28,30,.7)!important;color:#8e8e93}
.dk .leaflet-control-attribution a{color:#aeaeb2}
.dk .leaflet-tooltip{background:#1c1c1e;color:#fff;border-color:#1c1c1e}
.dk .leaflet-tooltip-top:before{border-top-color:#1c1c1e}
</style>
<ha-card><div id="map"></div>
<div class="ui topbar">
 ${this._works.length > 1 ? `<div class="seg glass">${chips}</div>` : '<span></span>'}
 <button class="layer glass"><ha-icon></ha-icon></button>
</div>
<div class="ui panel glass">
 <div class="inf"><div class="t">Lade Route…</div></div>
 <div class="seg dirs"><button class="dir" data-d="hin">Zur Arbeit</button><button class="dir" data-d="zurueck">Nach Hause</button></div>
</div>
</ha-card>`;
    this._info = r.querySelector('.inf');
    const tap = (el, fn) => {
      el.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); fn(); });
      ['pointerdown', 'touchstart', 'mousedown', 'dblclick', 'wheel'].forEach(t => el.addEventListener(t, e => e.stopPropagation(), { passive: true }));
    };
    r.querySelectorAll('.dir').forEach(b => tap(b, () => { ls.set('dir', { day: today(), v: b.dataset.d }); this._fitted = null; this._load(false); }));
    r.querySelectorAll('.chip').forEach(b => tap(b, () => { ls.set('work', { day: today(), v: +b.dataset.w }); this._fitted = null; this._markers(true); this._load(false); }));
    tap(r.querySelector('.layer'), () => { ls.set('maptype4', this._mapType() === 'satellite' ? 'map' : 'satellite'); this._setBase(); });
    let L, css;
    for (let i = 0; i < 3 && !L; i++) {
      try { [L, css] = await Promise.all([loadL(), loadCss()]); }
      catch (e) { if (i === 2) { this._err('Kartenbibliothek nicht ladbar – bitte neu laden'); return; } await new Promise(z => setTimeout(z, 1500)); }
    }
    r.getElementById('lcss').textContent = css;
    this._L = L;
    await this._waitSize();
    this._map = L.map(r.getElementById('map'), { zoomControl: false, attributionControl: false, fadeAnimation: false })
      .setView(this._carPos() || this._pos(this._c.home) || [50.3, 9.4], 11);
    L.control.attribution({ prefix: false, position: 'bottomright' }).addTo(this._map);
    this._dark = this._isDark(this._hass);
    const k = this._c.api_key;
    L.tileLayer(`https://api.tomtom.com/traffic/map/4/tile/flow/relative0/{z}/{x}/{y}.png?key=${k}`, { opacity: 0.55, maxZoom: 20, zIndex: 3 }).addTo(this._map);
    L.tileLayer(`https://api.tomtom.com/traffic/map/4/tile/incidents/s3/{z}/{x}/{y}.png?key=${k}`, { maxZoom: 20, zIndex: 4 }).addTo(this._map);
    this._setBase();
    this._routeLayer = L.layerGroup().addTo(this._map);
    this._pinLayer = L.layerGroup().addTo(this._map);
    new ResizeObserver(() => { if (this._map && this.offsetWidth) { this._map.invalidateSize(); this._kick(); } }).observe(r.querySelector('ha-card'));
    this._markers(true);
    this._load(false);
    this.connectedCallback();
    this._seedCarPos();
  }
  _setBase() {
    const L = this._L; if (!L) return;
    (this._baseLayers || []).forEach(l => this._map.removeLayer(l));
    const k = this._c.api_key, sat = this._mapType() === 'satellite';
    this._baseLayers = sat ? [
      L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
        { maxZoom: 20, maxNativeZoom: 19, zIndex: 1, attribution: 'Bilder &copy; Esri' }),
      L.tileLayer(`https://api.tomtom.com/map/1/tile/hybrid/main/{z}/{x}/{y}.png?key=${k}`, { maxZoom: 20, zIndex: 2, attribution: '&copy; TomTom' })
    ] : [L.tileLayer(`https://api.tomtom.com/map/1/tile/basic/${this._dark ? 'night' : 'main'}/{z}/{x}/{y}.png?key=${k}`,
      { maxZoom: 20, zIndex: 1, attribution: '&copy; TomTom' })];
    this._baseLayers.forEach(l => { l.on('load tileload', () => { this._tilesOk = true; }); l.addTo(this._map); });
    this._kickN = 0; this._kick();
    const card = this.shadowRoot.querySelector('ha-card'); if (card) card.classList.toggle('dk', !!this._dark);
    this.shadowRoot.querySelector('.layer ha-icon').setAttribute('icon', sat ? 'mdi:map-outline' : 'mdi:satellite-variant');
  }
  _pin(pos, icon, color, off) {
    const L = this._L;
    return L.marker(pos, { icon: L.divIcon({ className: '', iconSize: [30, 30], iconAnchor: [15, 15],
      html: `<div class="pin${off ? ' off' : ''}" style="background:${color}"><ha-icon icon="${icon}"></ha-icon></div>` }) });
  }
  _carMarker(pos, stale) {
    const L = this._L, s = this._hass.states[this._c.car];
    const pic = s && s.attributes.entity_picture;
    // Bild einmalig testen; schlägt es fehl, Auto-Icon statt Foto
    if (pic && this._picSrc !== pic) {
      this._picSrc = pic; this._picFail = false;
      const probe = new Image();
      probe.onerror = () => { this._picFail = true; this._markers(true); };
      probe.src = pic;
    }
    const html = pic && !this._picFail
      ? `<div class="car${stale ? ' stale' : ''}" style="background:#15101f url('${pic}') center / 88% auto no-repeat"></div>`
      : `<div class="car${stale ? ' stale' : ''}"><ha-icon icon="mdi:car-electric"></ha-icon></div>`;
    const m = L.marker(pos, { zIndexOffset: 1000, icon: L.divIcon({ className: '', iconSize: [42, 42], iconAnchor: [21, 21], html }) });
    if (stale) { const l = this._carLast(); m.bindTooltip('Letzte bekannte Position' + (l ? ' · ' + new Date(l.t).toLocaleString('de-DE', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }) : ''), { direction: 'top', offset: [0, -20] }); }
    return m;
  }
  _markers(force) {
    if (!this._pinLayer) return;
    const wi = this._workIdx();
    const ids = [this._c.home, this._c.car, ...this._works.map(w => w.zone)];
    const cl = this._carLast();
    const sig = wi + '|' + ids.map(id => (this._pos(id) || []).join(',')).join('|') + '|' + (cl ? cl.p.join(',') : '');
    if (!force && sig === this._pinSig) return;
    this._pinSig = sig;
    this._pinLayer.clearLayers();
    const h = this._pos(this._c.home), c = this._carPos();
    if (h) this._pin(h, 'mdi:home', GREEN).addTo(this._pinLayer);
    this._works.forEach((w, i) => { const p = this._pos(w.zone);
      if (p) this._pin(p, w.icon || 'mdi:briefcase', i === wi ? BLUE : '#8e8e93', i !== wi).addTo(this._pinLayer); });
    if (c) this._carMarker(c).addTo(this._pinLayer);
    else if (cl) this._carMarker(cl.p, true).addTo(this._pinLayer);
  }
  async _fetchRoute(a, b) {
    const url = `https://api.tomtom.com/routing/1/calculateRoute/${a[0]},${a[1]}:${b[0]},${b[1]}/json` +
      `?key=${this._c.api_key}&traffic=true&travelMode=car&routeType=fastest&sectionType=traffic`;
    const ctl = new AbortController(), to = setTimeout(() => ctl.abort(), 15000);
    let res;
    try { res = await fetch(url, { signal: ctl.signal, cache: 'no-store' }); }
    catch (e) { throw new Error(e.name === 'AbortError' ? 'Zeitüberschreitung' : 'Netzwerk: ' + e.message); }
    finally { clearTimeout(to); }
    if (!res.ok) { let m = ''; try { m = (await res.json()).detailedError?.message || ''; } catch (e) {} throw new Error('HTTP ' + res.status + (m ? ' – ' + m : '')); }
    return res.json();
  }
  async _load(force) {
    if (!this._map) return;
    const seq = this._seq = (this._seq || 0) + 1;
    const dir = this._dirNow(), wi = this._workIdx(), work = this._works[wi];
    const sr = this.shadowRoot;
    sr.querySelectorAll('.dir').forEach(b => b.classList.toggle('on', b.dataset.d === dir));
    sr.querySelectorAll('.chip').forEach(b => b.classList.toggle('on', +b.dataset.w === wi));
    const h = this._pos(this._c.home), w = this._pos(work.zone), car = this._carPos();
    if (!h || !w) { this._err('Zone Zuhause/Arbeit fehlt'); return; }
    const fromCar = !!(car && this._c.start_from_car);
    const a = fromCar ? car : (dir === 'hin' ? h : w), b = dir === 'hin' ? w : h;
    if (distM(a, b) < 300) { this._routeLayer.clearLayers(); this._info.innerHTML =
      `<div class="t">${dir === 'hin' ? work.name : 'Zuhause'}</div><div class="m">Am Ziel</div><div class="s">Der Enyaq steht bereits dort</div>`; return; }
    const key = `${wi}_${dir}_${a[0].toFixed(3)},${a[1].toFixed(3)}`, c = CACHE[key];
    let data;
    try {
      if (!force && c && Date.now() - c.t < this._c.refresh * 1000) data = c.data;
      else {
        const t = this._info.querySelector('.t'); if (t) t.textContent = 'Aktualisiere…';
        data = await this._fetchRoute(a, b);
        CACHE[key] = { t: Date.now(), data };
        this._lastFetch = Date.now();
      }
      this._lastOrigin = a;
      if (seq !== this._seq) return;
      this._draw(data, dir, work, key, fromCar);
    } catch (e) {
      if (seq === this._seq) this._err(e.message || String(e));
    }
  }
  _err(m) { this._info.innerHTML = `<div class="t">Route nicht verfügbar</div><div class="s" style="opacity:.9">${m}</div>`; }
  _fit(pts, key) {
    if (!this._map.getSize().x) this._map.invalidateSize();
    const s = this._map.getSize();
    if (!s.x || !s.y) { setTimeout(() => this._fit(pts, key), 300); return; }
    const panel = this.shadowRoot.querySelector('.panel');
    const pb = (panel ? panel.offsetHeight : 110) + 40;
    this._map.fitBounds(this._L.latLngBounds(pts), { paddingTopLeft: [30, 64], paddingBottomRight: [30, pb] });
    this._fitted = key;
  }
  _draw(data, dir, work, key, fromCar) {
    const L = this._L, route = data.routes && data.routes[0];
    if (!route) { this._err('Keine Route gefunden'); return; }
    const pts = route.legs.flatMap(l => l.points.map(p => [p.latitude, p.longitude]));
    const sm = route.summary, delay = sm.trafficDelayInSeconds || 0, col = delayColor(delay);
    this._routeLayer.clearLayers();
    L.polyline(pts, { color: '#ffffff', weight: 9, opacity: 0.9 }).addTo(this._routeLayer);
    L.polyline(pts, { color: col, weight: 5, opacity: 1 }).addTo(this._routeLayer);
    const evs = [];
    (route.sections || []).filter(s => s.sectionType === 'TRAFFIC').forEach(s => {
      const seg = pts.slice(s.startPointIndex, s.endPointIndex + 1);
      if (seg.length > 1) L.polyline(seg, { color: secColor(s.magnitudeOfDelay), weight: 6,
        dashArray: s.simpleCategory === 'ROAD_CLOSURE' ? '6 6' : null }).addTo(this._routeLayer);
      evs.push(`${CAT[s.simpleCategory] || 'Störung'}${s.delayInSeconds ? ' +' + Math.round(s.delayInSeconds / 60) + ' min' : ''}`);
    });
    const fk = dir + '_' + work.zone;
    this._routeFit = [pts, fk];
    if (this._fitted !== fk) this._fit(pts, fk);
    const min = Math.round(sm.travelTimeInSeconds / 60), km = (sm.lengthInMeters / 1000).toFixed(1).replace('.', ',');
    const dm = Math.round(delay / 60);
    const ziel = dir === 'hin' ? 'Nach ' + work.name : 'Nach Hause';
    const ab = fromCar ? 'ab Standort Enyaq' : (dir === 'hin' ? 'ab Zuhause' : 'ab ' + work.name) + (this._c.car && this._c.start_from_car ? ' (Enyaq-Standort unbekannt)' : '');
    this._info.innerHTML = `<div class="t">${ziel} · ${ab}</div>
<div class="row"><span class="m">${min} min</span><span class="d" style="background:${col}">${dm > 0 ? '+' + dm + ' min' : 'frei'}</span></div>
<div class="s">${km} km · an ${hhmm(new Date(Date.now() + sm.travelTimeInSeconds * 1000))} · Stand ${hhmm(new Date())}</div>
${evs.length ? `<div class="ev">${evs.slice(0, 3).join(' · ')}</div>` : ''}`;
  }
  // ---------- Ansicht „Relief“ (seit 01.01.2027) ----------
  // relief: { bild, grenzen: [x0, y0, x1, y1] in EPSG:3857, zuhause: Name, orte: [{ name, lat, lon }] }
  _rHass() {
    if (!this._built) { this._rBuild(); return; }
    if (this._alt) this._alt.hass = this._hass;
    const car = this._carPos(), sig = [this._c.home, this._c.car, ...this._works.map(w => w.zone)].map(id => (this._pos(id) || []).join()).join('|') +
      '|' + this._dirNow() + this._workIdx();
    if (sig === this._rSig) return;
    const alt = this._rSig; this._rSig = sig;
    if (alt == null) return;
    const o = this._lastOrigin;
    // neue Richtung/Ziel oder Standort neu bekannt: gleich neu; faehrt das Auto, hoechstens alle 2 Minuten
    const ziel = this._rR && (this._rR.dir !== this._dirNow() || this._rR.wi !== this._workIdx());
    if (ziel || (car && o && distM(car, o) > 400 && Date.now() - (this._lastFetch || 0) > 120000)) this._rLoad(!ziel);
    else this._rDraw();
  }
  _rBuild() {
    this._built = true;
    const r = this.attachShadow({ mode: 'open' }), esc = this._esc;
    r.innerHTML = `<style>
:host{display:block}
ha-card{overflow:hidden;position:relative;height:${this._c.height}px;display:flex;flex-direction:column;box-sizing:border-box;color:var(--primary-text-color,#fff)}
.k{position:relative;flex:1;min-height:0;overflow:hidden}
.k svg{display:block;position:absolute;inset:0;width:100%;height:100%}
.bild{-webkit-mask-image:linear-gradient(#000 62%,transparent 98%);mask-image:linear-gradient(#000 62%,transparent 98%)}
text{font-size:11.5px;fill:#e4e0ff;paint-order:stroke;stroke:#231e40;stroke-width:3px;stroke-linejoin:round}
.in{position:absolute;left:16px;right:16px;bottom:8px}
.z{display:flex;justify-content:space-between;align-items:flex-end;gap:10px}
.z>*{min-width:0}.re{text-align:right;flex:0 0 auto;font-size:14px}
.g{font-size:12px;color:var(--secondary-text-color,rgba(255,255,255,.65));white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mi{font-size:34px;font-weight:600;line-height:1.1;letter-spacing:-.02em;white-space:nowrap}
.mi small{font-size:16px;font-weight:500;letter-spacing:0}
.tg{display:inline-block;padding:3px 9px;border-radius:10px;font-size:12px;font-weight:600;white-space:nowrap;margin-bottom:5px}
.zl{margin-top:4px}.q{flex:0 0 auto;font-size:10px;opacity:.6}
.us{display:grid;gap:8px;padding:4px 14px 14px}
.seg{display:flex;position:relative;isolation:isolate;touch-action:pan-y;background:rgba(118,118,128,.2);border-radius:var(--kasten-rundung,18px)}
.seg button{flex:1;min-width:0;border:0;background:none;color:var(--secondary-text-color,rgba(255,255,255,.65));font:inherit;font-size:13px;line-height:18px;padding:9px 6px;
 border-radius:var(--kasten-rundung,18px);cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;-webkit-tap-highlight-color:transparent}
.seg button.on{background:var(--auswahl-pille,rgba(255,255,255,.2));color:var(--primary-text-color,#fff)}
</style>
<ha-card><div class="k"><svg class="bild" aria-hidden="true"></svg><svg class="rt" aria-hidden="true"></svg>
<div class="in"><div class="z"><div><div class="g t">Lade Route…</div><div class="mi"><span class="mn">–</span> <small>Min.</small></div></div><div class="re"></div></div>
<div class="z zl"><span class="g li">&nbsp;</span><span class="q">© Esri, TomTom</span></div></div></div>
<div class="us">${this._works.length > 1 ? `<div class="seg">${this._works.map((w, i) => `<button class="w" data-w="${i}">${esc(w.name)}</button>`).join('')}</div>` : ''}
<div class="seg"><button class="d" data-d="hin">Zur Arbeit</button><button class="d" data-d="zurueck">Nach Hause</button></div></div></ha-card>`;
    r.querySelectorAll('.w').forEach(b => b.addEventListener('click', () => { ls.set('work', { day: today(), v: +b.dataset.w }); this._rLoad(false); }));
    r.querySelectorAll('.d').forEach(b => b.addEventListener('click', () => { ls.set('dir', { day: today(), v: b.dataset.d }); this._rLoad(false); }));
    new ResizeObserver(() => { const k = r.querySelector('.k'), s = k.offsetWidth + 'x' + k.offsetHeight; if (k.offsetWidth && s !== this._rSize) { this._rSize = s; this._rDraw(); } }).observe(r.querySelector('.k'));
    this._rHass();
    this._rLoad(false);
    this.connectedCallback();
    this._seedCarPos();
  }
  _esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
  async _rLoad(force) {
    const seq = this._seq = (this._seq || 0) + 1, sr = this.shadowRoot;
    const dir = this._dirNow(), wi = this._workIdx(), work = this._works[wi];
    sr.querySelectorAll('.d').forEach(b => b.classList.toggle('on', b.dataset.d === dir));
    sr.querySelectorAll('.w').forEach(b => b.classList.toggle('on', +b.dataset.w === wi));
    const h = this._pos(this._c.home), w = this._pos(work.zone), car = this._carPos();
    if (!h || !w) { this._rErr('Zone Zuhause/Arbeit fehlt'); return; }
    const b = dir === 'hin' ? w : h, von = dir === 'hin' ? h : w;
    // steht das Auto schon am Ziel, zaehlt der ganze Weg vom anderen Ende
    const fromCar = !!(car && this._c.start_from_car && distM(car, b) >= 300), a = fromCar ? car : von;
    const unterwegs = fromCar && distM(car, von) >= 300;
    const key = `${wi}_${dir}_${a[0].toFixed(3)},${a[1].toFixed(3)}`, c = CACHE[key];
    try {
      let e = c;
      if (force || !c || Date.now() - c.t >= this._c.refresh * 1000) {
        if (!c && this._rR && (this._rR.dir !== dir || this._rR.wi !== wi)) sr.querySelector('.t').textContent = 'Lade Route…';
        this._lastFetch = Date.now();
        const lz = LAUF[key] || (LAUF[key] = this._fetchRoute(a, b).finally(() => { delete LAUF[key]; }));   // nie doppelt abfragen
        e = CACHE[key] = { data: await lz, t: Date.now() };
      }
      if (seq !== this._seq) return;
      const route = e.data.routes && e.data.routes[0];
      if (!route) throw new Error('Keine Route gefunden');
      this._lastOrigin = a;
      const pts = route.legs.flatMap(l => l.points.map(p => [p.latitude, p.longitude]));
      this._rR = { dir, wi, work, a, b, fromCar, unterwegs, route, pts, t: e.t, err: '' };
        this._rDraw();
      // ganzer Weg (grau) fuer den schon gefahrenen Teil, einmal je Sitzung und Arbeitsort
      if (unterwegs) {
        const gk = 'ganz_' + wi;
        if (!CACHE[gk]) {
          CACHE[gk] = { pts: null };
          const g = await this._fetchRoute(h, w).catch(() => null), gr = g && g.routes && g.routes[0];
          if (gr) { CACHE[gk].pts = gr.legs.flatMap(l => l.points.map(p => [p.latitude, p.longitude])); this._rDraw(); } else delete CACHE[gk];
        }
      }
    } catch (e) {
      if (seq === this._seq) this._rErr(e.message || String(e));
    }
  }
  _rErr(m) {
    const R = this._rR;
    if (R && R.dir === this._dirNow() && R.wi === this._workIdx()) { R.err = m; this._rDraw(); return; }   // letzte Route stehen lassen
    this._rR = null; this._rDraw();
    const q = s => this.shadowRoot.querySelector(s);
    q('.t').textContent = 'Route nicht verfügbar'; q('.mn').textContent = '–'; q('.re').innerHTML = ''; q('.li').textContent = m;
  }
  _rXY(p) { return [p[1] * 111319.49079, 6378137 * Math.log(Math.tan(Math.PI / 4 + p[0] * Math.PI / 360))]; }
  // Auto ausserhalb des Bildes: bisherige Karte statt Relief
  _rAlt(an) {
    const card = this.shadowRoot.querySelector('ha-card');
    if (an && !this._alt) {
      this._alt = document.createElement('arbeitsweg-route-card');
      this._alt.setConfig(Object.assign({}, this._c, { relief: null }));
      this._alt.hass = this._hass;
      this.shadowRoot.appendChild(this._alt);
    } else if (!an && this._alt) { this._alt.remove(); this._alt = null; }
    card.style.display = an ? 'none' : '';
  }
  _rDraw() {
    const sr = this.shadowRoot; if (!sr) return;
    const esc = this._esc, k = sr.querySelector('.k'), R = this._rR, o = this._c.relief, g = o.grenzen;
    const H = this._pos(this._c.home), work = R ? R.work : this._works[this._workIdx()], wp = this._pos(work.zone);
    if (!H || !wp) return;
    const car = this._carPos(), cl = !car && this._carLast(), ganz = (R && R.unterwegs && CACHE['ganz_' + R.wi] && CACHE['ganz_' + R.wi].pts) || [];
    const pts = R ? R.pts : [], alle = [H, wp, ...pts, ...ganz].map(p => this._rXY(p));
    const xs = alle.map(p => p[0]), ys = alle.map(p => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    const raus = x0 < g[0] || x1 > g[2] || y0 < g[1] || y1 > g[3];
    this._rAlt(raus); if (raus) return;
    const W = k.offsetWidth, Ho = k.offsetHeight; if (!W || !Ho) return;
    // Route einpassen: oben Platz fuer Namen, unten fuer die Zeit; Bild muss die Flaeche immer fuellen
    const P = [62, 48, 116, 48], bw = g[2] - g[0], bh = g[3] - g[1], fx = W - P[1] - P[3], fy = Ho - P[0] - P[2];
    const s = Math.max(Math.min(fx / (x1 - x0 || 1), fy / (y1 - y0 || 1), 1.6 * 980 / bw), W / bw, Ho / bh);
    let ox = P[3] + fx / 2 - ((x0 + x1) / 2 - g[0]) * s, oy = P[0] + fy / 2 - (g[3] - (y0 + y1) / 2) * s;
    ox = Math.min(0, Math.max(W - bw * s, ox)); oy = Math.min(0, Math.max(Ho - bh * s, oy));
    const X = p => { const q = this._rXY(p); return [ox + (q[0] - g[0]) * s, oy + (g[3] - q[1]) * s]; };
    const weg = a => { let l = null; const d = []; a.forEach((q, i) => { if (!l || i === a.length - 1 || Math.hypot(q[0] - l[0], q[1] - l[1]) > 1.2) { d.push(q[0].toFixed(1) + ' ' + q[1].toFixed(1)); l = q; } }); return 'M' + d.join('L'); };
    const ln = (d, c, w, x = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
    const px = pts.map(X), teile = [];
    let linie = '', glanz = '';
    if (ganz.length) linie += ln(weg(ganz.map(X)), '#fff', 4.5, 'opacity=".28"');
    if (R) {
      const d = weg(px); glanz += ln(d, GREEN, 8.5, 'opacity=".55"'); linie += ln(d, GREEN, 4.5);
      (R.route.sections || []).filter(x => x.sectionType === 'TRAFFIC').forEach(x => {
        const seg = px.slice(x.startPointIndex, x.endPointIndex + 1); if (seg.length < 2) return;
        const zu = x.simpleCategory === 'ROAD_CLOSURE', c = zu || x.magnitudeOfDelay >= 2 ? RED : YELLOW, e = weg(seg);
        glanz += ln(e, c, 10.5, 'opacity=".8"'); linie += ln(e, c, 5.5, zu ? 'stroke-dasharray="1 9"' : '');
        teile.push({ n: CAT[x.simpleCategory] || 'Störung', s: x.delayInSeconds || 0, p: pts[Math.round((x.startPointIndex + x.endPointIndex) / 2)] });
      });
    }
    // Nadeln: steht das Auto an einem Ende, ersetzt es dort das Symbol
    const nd = (p, icon, bg, r = 14, x = '') => `<g ${x}><circle cx="${p[0]}" cy="${p[1]}" r="${r}" fill="${bg}" stroke="#fff" stroke-width="1.5"/><path fill="#fff" d="${icon}" transform="translate(${p[0] - r * .62} ${p[1] - r * .62}) scale(${r * 1.24 / 24})"/></g>`;
    const CY = '#178a9e', hx = X(H), wx = X(wp), cp = car || (cl && cl.p), cx = cp && X(cp);
    const anH = car && distM(car, H) < 300, anW = car && distM(car, wp) < 300, frei = cx && !anH && !anW && cx[0] > 0 && cx[0] < W && cx[1] > 0 && cx[1] < Ho - 90;
    const pins = nd(hx, anH ? PFAD.auto : PFAD.haus, anH ? CY : '#249c43') + nd(wx, anW ? PFAD.auto : PFAD.arbeit, anW ? CY : '#5c5680')
      + (frei ? nd(cx, PFAD.auto, CY, 16, car ? '' : 'opacity=".6"') : '');
    // Ortsnamen: freie Seite suchen
    const belegt = [[hx[0] - 17, hx[1] - 17, 34, 34], [wx[0] - 17, wx[1] - 17, 34, 34]]; if (frei) belegt.push([cx[0] - 19, cx[1] - 19, 38, 38]);
    const trifft = (a, b) => a[0] < b[0] + b[2] && b[0] < a[0] + a[2] && a[1] < b[1] + b[3] && b[1] < a[1] + a[3];
    const alleX = px.concat(ganz.map(X));
    let namen = '';
    const setze = (n, p, lagen) => {
      const w = n.length * 6.1 + 4; let best = null;
      lagen.forEach(([dx, dy, an], i) => {
        const bx = p[0] + dx - (an === 'end' ? w : an === 'middle' ? w / 2 : 0), box = [bx, p[1] + dy - 10, w, 14];
        if (bx < 4 || bx + w > W - 4 || box[1] < 4 || box[1] > Ho - 100 || belegt.some(b => trifft(box, b))) return;
        const k = i + alleX.reduce((z, q) => z + (trifft([q[0] - 1, q[1] - 1, 2, 2], box) ? 3 : 0), 0);
        if (!best || k < best.k) best = { k, box, x: p[0] + dx, y: p[1] + dy, an };
      });
      if (!best) return false;
      belegt.push(best.box); namen += `<text x="${best.x.toFixed(1)}" y="${best.y.toFixed(1)}" text-anchor="${best.an}">${esc(n)}</text>`; return true;
    };
    const ENDE = [[0, -21, 'middle'], [0, 31, 'middle'], [21, 4, 'start'], [-21, 4, 'end']], ORT = [[9, 15, 'start'], [-8, -7, 'end'], [9, -7, 'start'], [-8, 15, 'end']];
    setze(o.zuhause || 'Zuhause', hx, ENDE); setze(work.name, wx, ENDE);
    const geo = ganz.length ? ganz : pts;
    (o.orte || []).forEach(t => {
      const p = [t.lat, t.lon]; let m = 1e9, n = null;
      geo.forEach(q => { const d = distM(p, q); if (d < m) { m = d; n = q; } });
      if (!n || m > (t.naehe || 2000)) return;
      const q = X(n); if ([hx, wx, ...(frei ? [cx] : [])].some(z => Math.hypot(z[0] - q[0], z[1] - q[1]) < 19) || belegt.slice(frei ? 3 : 2).some(b => trifft([q[0] - 3, q[1] - 3, 6, 6], b))) return;
      if (setze(t.name, q, ORT)) namen += `<circle cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" r="3" fill="#fff"/>`;
    });
    const svg = sr.querySelector('.rt'), bild = sr.querySelector('.bild');
    bild.setAttribute('viewBox', `0 0 ${W} ${Ho}`);
    const bs = `<image href="${esc(o.bild)}" x="${ox.toFixed(1)}" y="${oy.toFixed(1)}" width="${(bw * s).toFixed(1)}" height="${(bh * s).toFixed(1)}" preserveAspectRatio="none"/>`;
    if (this._bs !== bs) { this._bs = bs; bild.innerHTML = bs; }   // Bild nur bei neuem Ausschnitt neu setzen
    svg.setAttribute('viewBox', `0 0 ${W} ${Ho}`);
    svg.innerHTML = `<defs><filter id="gl" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="5"/></filter></defs>`
      + `<g filter="url(#gl)">${glanz}</g>${linie}${namen}${pins}`;
    if (!R) return;
    // Texte
    const q = x => sr.querySelector(x), sm = R.route.summary, dm = Math.round((sm.trafficDelayInSeconds || 0) / 60);
    const sek = sm.travelTimeInSeconds, farbe = delayColor(dm < 1 ? 0 : sm.trafficDelayInSeconds), hell = farbe === RED ? '#ff8a82' : farbe;
    const von = R.unterwegs ? 'ab Enyaq' : R.dir === 'hin' ? 'ab Zuhause' : 'ab Arbeit';
    q('.t').textContent = `${R.dir === 'hin' ? 'Nach ' + work.name : 'Nach Hause'} · ${von}`;
    const mn = q('.mn'), neu = String(Math.round(sek / 60));
    if (mn.textContent !== neu) { const rl = window.__rolle && window.__rolle(mn); mn.textContent = neu; if (rl) rl(); }
    q('.re').innerHTML = `<span class="tg" style="background:${farbe}33;color:${hell}">${dm > 0 ? '+' + dm + ' Min.' : 'frei'}</span><div>an ${hhmm(new Date(R.t + sek * 1000))} Uhr</div>`;
    let lage = 'Keine Störungen';
    if (teile.length) {
      const t = teile.sort((a, b) => b.s - a.s)[0];
      const nah = [...(o.orte || []).map(x => ({ n: x.name, d: distM([x.lat, x.lon], t.p) })), { n: o.zuhause || 'Zuhause', d: distM(H, t.p) }, { n: work.name, d: distM(wp, t.p) }].sort((a, b) => a.d - b.d)[0];
      lage = t.n + (nah.d < 6000 ? ' bei ' + nah.n : '') + (teile.length > 1 ? ` (+${teile.length - 1})` : '');
    }
    if (R.err) lage = `Stand ${hhmm(new Date(R.t))} Uhr, gerade nicht abrufbar`;
    else if (!car && this._c.car && !teile.length) lage = 'Enyaq-Standort unbekannt';
    q('.li').textContent = `${(sm.lengthInMeters / 1000).toFixed(1).replace('.', ',')} km · ${lage}`;
  }
}
if (!customElements.get('arbeitsweg-route-card')) customElements.define('arbeitsweg-route-card', ArbeitswegRouteCard);
window.customCards = window.customCards || [];
window.customCards.push({ type: 'arbeitsweg-route-card', name: 'Arbeitsweg Route', description: 'TomTom-Route mit Verkehr' });

// ---------- visueller Editor (29.11.2026): Felder fuer die wichtigsten Optionen, alle uebrigen unter 'Weitere Optionen' ----------
(() => {
  const TAG = "arbeitsweg-route-card", SCHEMA = [], LBL = {"title": "Titel"};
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
