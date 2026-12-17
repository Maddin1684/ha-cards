// akuthinweis-card v0.2 (17.12.2026): Martins Auswahl – Einsatz (nur Gesehen), Alarm 1:00 + Tür offen, Wasser 45 Min., Fenster offen bei Regen/Gewitter/Sturm, Enyaq < 30 % nicht eingesteckt, alle weg + Licht/Fenster; bisherige Hinweise ohne Pfeil.
// akuthinweis-card v0.1 (17.12.2026): Test – Akuthinweis als Banner oben (aus der Dynamic Island) oder unten, Antippen öffnet Entscheidungs-Sheet von unten, Fristlinie für geparkte Entscheidungen, „Erledigt“ grün → nächste Meldung. Nur Simulation (demo: true), schaltet nichts.
(() => {
const V = '0.2';
const C = { rot: '#ff453a', wetter: '#f56300', blau: '#0a84ff', gruen: '#30d158', gelb: '#ffd60a', info: '#aeaeb2', enyaq: 'rgb(64,200,224)' };

// Simulierte Meldungen (nur Test)
const SZ = [
  // bisherige Akuthinweise (Zustand, nichts zu bestätigen)
  { k: 'tuer', n: 'Tür offen', c: C.rot, i: 'mdi:door-open', t: 'Haustür offen', s: 'seit 22:01 Uhr' },
  { k: 'person', n: 'Person', c: C.rot, i: 'mdi:walk', t: 'Person im Hof', s: 'Hof-Kamera · gerade eben' },
  { k: 'wind', n: 'Wind', c: C.wetter, i: 'mdi:weather-windy', t: 'Böen 72 km/h', s: 'Wetterstation · Dachgiebel' },
  { k: 'zigbee', n: 'Info', c: C.info, i: 'mdi:zigbee', t: 'Zigbee2MQTT neu gestartet', s: 'Watchdog · 4 Geräte wieder da' },
  // neue Bestätigungen (Martins Auswahl 17.12.2026)
  { k: 'einsatz', n: 'Einsatz', c: C.rot, i: 'mdi:fire-truck', t: 'Einsatz', s: 'Antippen · Alarm 22:04 Uhr',
    sheet: { t: 'Einsatz', p: 'Alarmierung über apager um 22:04 Uhr.', m: 'apager', b: ['Gesehen'], ok: 'Gesehen – auf allen Geräten weg' } },
  { k: 'alarm', n: 'Alarm + Tür', c: C.rot, i: 'mdi:shield-lock-open-outline', t: 'Alarm 1:00 Uhr – Haustür offen', s: 'Antippen · Alarmanlage wartet',
    sheet: { t: 'Alarmanlage nicht scharf', p: 'Um 1:00 Uhr sollte die Alarmanlage scharf schalten, die Haustür ist aber noch offen.', m: 'Alarm Nacht · Tür-Sensor', b: ['Trotzdem scharf schalten', 'Warten, bis die Tür zu ist'], ok: 'Alarmanlage scharf' } },
  { k: 'wasser', n: 'Wasser', c: C.blau, i: 'mdi:water-alert', t: 'Wasser läuft seit 45 Min.', s: 'Antippen · 6 L/min am Stück',
    sheet: { t: 'Wasser läuft seit 45 Min.', p: 'Durchgehend etwa 6 L/min – länger als jede Dusche bisher.', m: 'flowIQ · Hinweis über 10 L/min bleibt wie gehabt', b: ['Ist gewollt', 'Prüfe ich'], ok: 'Vermerkt – kein Hinweis bis es stoppt', later: true } },
  { k: 'regen', n: 'Fenster + Regen', c: C.blau, i: 'mdi:window-open-variant', t: 'Regen in 10 Min. – Badfenster offen', s: 'Antippen · Nowcast',
    sheet: { t: 'Regen in 10 Min.', p: 'Das Badfenster ist noch gekippt.', m: 'Nowcast · Fenster-Sensor', b: ['Ok, mache ich zu'], ok: 'Erledigt – Hinweis bleibt, bis das Fenster zu ist' } },
  { k: 'gewitterfenster', n: 'Fenster + Gewitter', c: C.wetter, i: 'mdi:weather-lightning', t: 'Gewitter – 2 Fenster offen', s: 'Antippen · Blitz vor 2 Min. · ca. 8 km',
    sheet: { t: 'Gewitter in der Nähe', p: 'Badfenster und Schlafzimmerfenster sind offen.', m: 'Blitzsensor · Fenster-Sensoren', b: ['Ok, mache ich zu'], ok: 'Erledigt – Hinweis bleibt, bis die Fenster zu sind' } },
  { k: 'sturmfenster', n: 'Fenster + Sturm', c: C.wetter, i: 'mdi:weather-windy-variant', t: 'Sturmböen ab 23 Uhr – Fenster offen', s: 'Antippen · DWD-Warnung',
    sheet: { t: 'Sturmböen bis 85 km/h', p: 'DWD-Warnung ab 23 Uhr. Das Schlafzimmerfenster ist offen.', m: 'DWD · Fenster-Sensor', b: ['Ok, mache ich zu'], ok: 'Erledigt – Hinweis bleibt, bis das Fenster zu ist' } },
  { k: 'enyaq', n: 'Enyaq', c: C.enyaq, i: 'mdi:car-electric', t: 'Enyaq 24 % – nicht eingesteckt', s: 'Antippen · Ladekabel',
    sheet: { t: 'Enyaq nicht eingesteckt', p: 'Akku bei 24 %, das Ladekabel steckt nicht.', m: 'Škoda · Wallbox', b: ['Ok, stecke ich ein'], ok: 'Erinnerung bestätigt', later: true } },
  { k: 'weg', n: 'Alle weg', c: C.gelb, i: 'mdi:home-export-outline', t: 'Alle weg – Licht im Wohnzimmer an', s: 'Antippen · seit 10 Min. niemand zu Hause',
    sheet: { t: 'Niemand zu Hause', p: 'Im Wohnzimmer brennt noch Licht, das Badfenster ist gekippt.', m: 'Personen · Beleuchtung · Fenster', b: ['Licht aus', 'Passt so'], ok: 'Licht aus – Fenster bitte selbst prüfen' } },
];

const CSS_BANNER = `
:host{all:initial}
*{box-sizing:border-box}
.b{position:fixed;left:0;right:0;margin:0 auto;width:min(520px,calc(100vw - 20px));z-index:9000;
 display:flex;align-items:center;gap:11px;padding:11px 14px;border-radius:16px;cursor:pointer;overflow:hidden;
 font-family:-apple-system,BlinkMacSystemFont,system-ui,sans-serif;color:#fff;-webkit-tap-highlight-color:transparent;
 background:linear-gradient(90deg,color-mix(in srgb,var(--c) 26%,transparent) 0%,color-mix(in srgb,var(--c) 6%,transparent) 45%,transparent 75%),rgba(48,46,66,.58);
 -webkit-backdrop-filter:blur(18px) saturate(1.5);backdrop-filter:blur(18px) saturate(1.5);
 transition:transform .45s cubic-bezier(.2,.9,.25,1),opacity .3s}
.b.oben{top:calc(env(safe-area-inset-top,0px) + 8px);box-shadow:0 10px 28px rgba(0,0,0,.35)}
.b.unten{bottom:calc(env(safe-area-inset-bottom,0px) + 12px)}
.b.weg.oben{transform:translateY(-150%) scale(.4,.5);opacity:0}
.b.weg.unten{transform:translateY(150%);opacity:0}
.b.neu.oben{animation:inselT 1.6s cubic-bezier(.2,.9,.25,1)}
.b.neu.unten{animation:inselU 1.4s ease-out}
@keyframes inselT{0%{transform:translateY(-46px) scale(.3,.42);opacity:0;border-radius:22px}35%{transform:none;opacity:1;box-shadow:0 0 0 0 var(--c)}100%{box-shadow:0 10px 28px rgba(0,0,0,.35),0 0 0 14px transparent}}
@keyframes inselU{0%{transform:translateY(30px);opacity:0}30%{transform:none;opacity:1;box-shadow:0 0 0 0 var(--c)}100%{box-shadow:0 0 0 14px transparent}}
.b ha-icon{--mdc-icon-size:22px;color:var(--c);flex:none}
.tx{flex:1;min-width:0}
.t{font-size:14px;font-weight:600;line-height:1.3}
.s{font-size:12px;color:rgba(235,235,245,.6);line-height:1.3}
.go{--mdc-icon-size:20px!important;color:rgba(235,235,245,.45)!important}
.f{position:absolute;left:0;bottom:0;height:2px;background:var(--c);opacity:.8}
.dim{position:fixed;inset:0;z-index:9001;background:rgba(0,0,0,.35);opacity:0;pointer-events:none;transition:opacity .3s}
.dim.on{opacity:1;pointer-events:auto}
.sh{position:fixed;left:0;right:0;margin:0 auto;bottom:calc(env(safe-area-inset-bottom,0px) + 8px);width:min(520px,calc(100vw - 16px));z-index:9002;
 border-radius:28px;padding:18px 16px 14px;color:#fff;font-family:-apple-system,BlinkMacSystemFont,system-ui,sans-serif;
 background:linear-gradient(100deg,color-mix(in srgb,var(--c) 33%,transparent) -30%,transparent 55%),rgba(30,30,40,.86);
 -webkit-backdrop-filter:blur(26px) saturate(1.5);backdrop-filter:blur(26px) saturate(1.5);
 transform:translateY(115%);transition:transform .38s cubic-bezier(.2,.9,.25,1)}
.sh.on{transform:none}
.grab{width:38px;height:5px;border-radius:3px;background:rgba(255,255,255,.3);margin:-6px auto 14px}
.kopf{display:flex;gap:12px;align-items:flex-start}
.kopf ha-icon{--mdc-icon-size:26px;color:var(--c);flex:none;margin-top:2px}
.kopf .t{font-size:17px}
.kopf p{margin:4px 0 0;font-size:14px;color:rgba(235,235,245,.8);line-height:1.4}
.kopf .s{margin-top:8px}
.btns{display:grid;gap:8px;margin-top:14px}
button{font:inherit;font-size:16px;border:0;border-radius:14px;min-height:46px;cursor:pointer;color:#fff;background:rgba(118,118,128,.3)}
button.pri{background:#30d158;color:#000;font-weight:600}
button.lnk{background:none;color:rgba(235,235,245,.6);min-height:38px;font-size:15px}
button:focus-visible{outline:2px solid #fff;outline-offset:2px}
@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
`;

class AkuthinweisCard extends HTMLElement {
  setConfig(c) { this._c = Object.assign({ position: 'oben', demo: true }, c || {}); this._pos = this._c.position; this._render(); }
  set hass(h) { this._hass = h; }
  getCardSize() { return 3; }

  connectedCallback() {
    if (!this._host) {
      this._host = document.createElement('div');
      this._host.setAttribute('data-akuthinweis', V);
      const r = this._host.attachShadow({ mode: 'open' });
      r.innerHTML = `<style>${CSS_BANNER}</style><div class="b weg"></div><div class="dim"></div><div class="sh"></div>`;
      this._b = r.querySelector('.b'); this._dim = r.querySelector('.dim'); this._sh = r.querySelector('.sh');
      this._b.addEventListener('click', () => this._tap());
      this._dim.addEventListener('click', () => this._zu());
    }
    document.body.appendChild(this._host);
    this._b.classList.remove('oben', 'unten'); this._b.classList.add(this._pos);
  }
  disconnectedCallback() { clearTimeout(this._tt); this._host && this._host.remove(); }

  _render() {
    if (!this.shadowRoot) this.attachShadow({ mode: 'open' });
    const seg = (v, l) => `<button data-p="${v}" class="${this._pos === v ? 'an' : ''}">${l}</button>`;
    this.shadowRoot.innerHTML = `<style>
      ha-card{padding:14px 16px 16px}
      .h{font-size:14px;font-weight:600;color:var(--primary-text-color)}
      .u{font-size:12px;color:var(--secondary-text-color);margin:2px 0 12px}
      .seg{display:flex;background:rgba(118,118,128,.24);border-radius:9px;padding:2px;margin-bottom:12px}
      .seg button{flex:1;border:0;background:none;color:var(--primary-text-color);font:inherit;font-size:13px;height:28px;border-radius:7px;cursor:pointer}
      .seg button.an{background:#636366;color:#fff}
      .p{display:flex;flex-wrap:wrap;gap:8px}
      .p button{display:flex;align-items:center;gap:6px;height:30px;padding:0 12px;border-radius:15px;border:0;cursor:pointer;font:inherit;font-size:13px;color:var(--primary-text-color);background:rgba(118,118,128,.3)}
      .p ha-icon{--mdc-icon-size:16px}
      .p button.an{outline:1.5px solid var(--c);outline-offset:-1.5px}
    </style><ha-card>
      <div class="h">Akuthinweis · Simulation</div>
      <div class="u">Schaltet nichts. Meldung wählen, dann aufs Banner tippen.</div>
      <div class="seg">${seg('oben', 'Oben')}${seg('unten', 'Unten')}</div>
      <div class="p">${SZ.map((s, i) => `<button data-i="${i}" style="--c:${s.c}"><ha-icon icon="${s.i}" style="color:${s.c}"></ha-icon>${s.n}</button>`).join('')}
        <button data-a="ok" style="--c:${C.gruen}"><ha-icon icon="mdi:check-circle" style="color:${C.gruen}"></ha-icon>Erledigt → nächste</button>
        <button data-a="aus" style="--c:#888"><ha-icon icon="mdi:close-circle-outline"></ha-icon>Keine Meldung</button>
      </div></ha-card>`;
    this.shadowRoot.querySelectorAll('.seg button').forEach(b => b.onclick = () => { this._pos = b.dataset.p; this._render(); this.connectedCallback(); if (this._akt) this._zeig(this._akt, true); });
    this.shadowRoot.querySelectorAll('.p button').forEach(b => b.onclick = () => {
      if (b.dataset.i) this._zeig(SZ[+b.dataset.i], true);
      else if (b.dataset.a === 'ok') this._erledigt(this._akt?.sheet?.ok || 'Erledigt');
      else this._weg();
      this.shadowRoot.querySelectorAll('.p button').forEach(x => x.classList.toggle('an', x === b && !!b.dataset.i));
    });
  }

  _zeig(s, neu) {
    if (!this._b) return;
    this._akt = s;
    const b = this._b;
    b.style.setProperty('--c', s.c);
    b.innerHTML = `<ha-icon icon="${s.i}"></ha-icon><div class="tx"><div class="t">${s.t}</div><div class="s">${s.s}</div></div>${s.sheet ? '<ha-icon class="go" icon="mdi:chevron-right"></ha-icon>' : ''}${s.frist ? `<span class="f" style="width:${s.frist}%"></span>` : ''}`;
    b.classList.remove('weg', 'neu'); void b.offsetWidth;
    if (neu) b.classList.add('neu');
  }
  _weg() { this._akt = null; this._b && this._b.classList.add('weg'); this._zu(); }
  _tap() {
    const s = this._akt; if (!s || !s.sheet) return;
    const x = s.sheet;
    this._sh.style.setProperty('--c', s.c);
    this._sh.innerHTML = `<div class="grab"></div><div class="kopf"><ha-icon icon="${s.i}"></ha-icon><div><div class="t">${x.t}</div><p>${x.p}</p><div class="s">${x.m}</div></div></div>
      <div class="btns">${x.b.map((t, j) => `<button class="${j ? '' : 'pri'}" data-j="${j}">${t}</button>`).join('')}${x.later ? '<button class="lnk" data-l="1">Später</button>' : ''}</div>`;
    this._sh.querySelectorAll('button').forEach(btn => btn.onclick = () => {
      if (btn.dataset.l) { this._zu(); return; }
      this._erledigt(+btn.dataset.j === 0 ? x.ok : 'Erledigt');
    });
    this._dim.classList.add('on'); this._sh.classList.add('on');
  }
  _zu() { this._dim && this._dim.classList.remove('on'); this._sh && this._sh.classList.remove('on'); }
  _erledigt(txt) {
    this._zu();
    this._zeig({ c: C.gruen, i: 'mdi:check-circle', t: 'Erledigt', s: txt }, false);
    this._akt = null;
    clearTimeout(this._tt);
    this._tt = setTimeout(() => this._zeig(SZ.find(s => s.k === 'wind'), true), 1800);
  }
}
if (!customElements.get('akuthinweis-card')) customElements.define('akuthinweis-card', AkuthinweisCard);
window.customCards = window.customCards || [];
window.customCards.push({ type: 'akuthinweis-card', name: 'Akuthinweis (Test)', description: 'Akuthinweis-Banner oben/unten mit Entscheidungs-Sheet' });
})();
