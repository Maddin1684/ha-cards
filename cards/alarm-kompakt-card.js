// alarm-kompakt-card v1.24 (28.12.2026): Farbkonzept wie im Mockup – Auswahl zart getoent, Schrift und Symbol in Rot/Gruen statt voller Flaeche
// alarm-kompakt-card v1.23 (28.12.2026): Auswahlpille wieder flach wie frueher (ohne Glanzkante und Schatten, alte Hoehe)
// alarm-kompakt-card v1.22 (28.12.2026): Rundung der Kaesten 18 statt 10 (gemeinsame Variable --kasten-rundung aus bewegung.js)
// alarm-kompakt-card v1.21 (28.12.2026): Auswahlpille mit Rundung 10 wie die Kaesten; live in beiden Dashboards (kapsel: true)
// alarm-kompakt-card v1.20 (28.12.2026): Kapsel gleitet beim Antippen sofort mit (grau bis bestaetigt), Rueckfrage als zwei gleich breite Knoepfe, 'Abwesend' mit mehr Luft auf schmalen Karten
// alarm-kompakt-card v1.19 (28.12.2026): Option kapsel: true – gewaehlter Modus als gleitende Kapsel in voller Farbe (auch ziehbar), Option demo: true schaltet nichts
// alarm-kompakt-card v1.18 (22.12.2026): 'Uhr' in der seit-Zeile faellt weg, wenn es nicht mehr in die Zeile passt (iPad), statt allein umzubrechen; sehr schmal: Wochentag kurz (Do), dann ohne 'seit'.
// alarm-kompakt-card v1.17 (17.12.2026): Dauer hinter der Uhrzeit wieder raus (Stand v1.15: nur "seit 11:58 Uhr").
// alarm-kompakt-card v1.15 (17.12.2026): 'seit …' wieder mit 'Uhr' wie die anderen Karten; Ausgeloest-Dauer ab 60 Min. als 'x Std. y Min.'.
// alarm-kompakt-card v1.14 (15.12.2026): Trennlinie noch naeher an der seit-Zeile (Abstand unten 0, seit-Zeile 14 px hoch).
// alarm-kompakt-card v1.13 (15.12.2026): Trennlinie unter dem Kopf naeher an der seit-Zeile (Abstand unten 9 -> 3 px).
// alarm-kompakt-card v1.12 (15.12.2026): Status (z. B. 'Aktiviert · Nacht') auf gleicher Hoehe wie der Titel, 'seit' darunter.
// alarm-kompakt-card v1.11 (15.12.2026): Test 5a wieder raus – Symbolkaestchen bei scharf grau wie vorher.
// alarm-kompakt-card v1.10 (15.12.2026): Test 5a – scharf (Abwesend/Nacht): Symbolkaestchen im Kopf rot getoent.
// alarm-kompakt-card v1.9 (15.12.2026): iPad (schmale Karte) – Titel wird nicht mehr abgeschnitten: 'seit' ohne 'Uhr', Abstand im Kopf kleiner, 'seit' darf notfalls umbrechen.
// alarm-kompakt-card v1.8 (15.12.2026): Status rechts zweizeilig – darunter grau 'seit …' (echtes seit aus dem Verlauf, __echtSeit v2) bei deaktiviert/scharf.
// alarm-kompakt-card v1.7 (01.12.2026): ausgeloest – Schalter ausgeblendet, Ausloeser als Pillen, Dauer, Regler 'Zum Beenden schieben'; roter Rand statt roter Flaeche/Blinken
// alarm-kompakt-card (30.11.2026): Groessen/Rundungen vereinheitlicht – Umschalter 9/7, Bestaetigungs-Knoepfe wie Pillen (30 px, 13 px, Rundung 15).
// alarm-kompakt-card v1.5 (29.11.2026): visueller Editor (wichtigste Felder + Weitere Optionen).
// alarm-kompakt-card v1.4 (28.11.2026): Symbol Abwesend: Haus verlassen (mdi:home-export-outline) statt Schloss.
// v1.3 (28.11.2026): Schrift auf farbigen Buttons wieder weiss (Apple-Gruen #30d158 / Apple-Rot #ff453a).
// v1.2 (28.11.2026): Schrift auf farbigen Buttons schwarz.
// v1.1 (28.11.2026): aktiver Modus im Schalter vollfarbig (weisse Schrift) statt transparent.
// v1.0 (28.11.2026): kompakte Alarmsystem-Karte statt alarmo-card.
// Kopf wie Kategorie-Ueberschriften (Symbolkaestchen, Titel in Grossbuchstaben 14px, Trennlinie), Status rechts
// (Deaktiviert gruen, Aktiviert · Abwesend/Nacht rot, Ausgeloest rot blinkend), darunter Schalter Aus/Abwesend/Nacht.
// Jede Aenderung muss bestaetigt werden (Frage unter dem Schalter, verschwindet nach 6 s ohne Aktion).
// Optionen: entity (Standard alarm_control_panel.alarmo), name (Standard Alarmsystem), farbe_aus, farbe_an.
// Echtes 'seit': last_changed wird bei einem HA-Neustart neu gesetzt -> letzte echte Aenderung aus dem Verlauf (nicht verfuegbar/unbekannt zaehlen nicht), bis 14 Tage zurueck; geteilt von allen Karten
if ((window.__echtSeitV || 0) < 2) { window.__echtSeitV = 2; const M = {}, W = {}, R = {}; window.__echtSeit = (hass, eid, cb) => { const s = hass && hass.states[eid]; if (!s) return NaN; const lc = Date.parse(s.last_changed), k = eid + '|' + s.state + '|' + lc;
  if (k in M) return M[k]; if (W[k]) { if (cb) W[k].push(cb); return lc; } const r0 = R[k]; if (r0 && Date.now() < r0.t) { if (cb && !r0.cb.includes(cb)) r0.cb.push(cb); return lc; } W[k] = cb ? [cb] : [];
  // v2 (14.12.2026): schlaegt die Abfrage fehl oder kommt leer zurueck (z. B. kurz nach einem HA-Neustart, Recorder noch nicht bereit), wird NICHT mehr die Neustart-Zeit gemerkt, sondern nach 30 s erneut gefragt (max. 20x)
  hass.callWS({ type: 'history/history_during_period', start_time: new Date(lc - 14 * 864e5).toISOString(), end_time: new Date(lc + 1000).toISOString(), entity_ids: [eid], minimal_response: true, no_attributes: true, significant_changes_only: false })
    .then((r) => { const L = (r && r[eid]) || []; if (!L.length) throw new Error('leer'); let t = lc; for (let i = L.length - 1; i >= 0; i--) { const x = L[i]; if (x.s === s.state) t = (x.lc || x.lu) * 1000; else if (x.s !== 'unavailable' && x.s !== 'unknown') break; } M[k] = Math.min(t, lc); delete R[k]; })
    .catch(() => { const n = ((R[k] && R[k].n) || 0) + 1; if (n > 20) { M[k] = lc; delete R[k]; return; } const cbs = (W[k] || []).slice(); R[k] = { n, t: Date.now() + 30000, cb: cbs }; setTimeout(() => { const o = R[k]; (o ? o.cb : cbs).forEach((f) => { try { f(); } catch (e) {} }); }, 31000); })
    .finally(() => { (W[k] || []).forEach((f) => { try { f(); } catch (e) {} }); delete W[k]; });
  return lc; }; }
(() => {
  const TAG = 'alarm-kompakt-card';
  if (customElements.get(TAG)) return;
  const CSS = `
    :host { display:block; }
    ha-card { container-type:inline-size; padding:4px 16px 14px; overflow:hidden; -webkit-tap-highlight-color:transparent; transition:background .3s, box-shadow .3s; }
    ha-card.alarm { box-shadow:inset 0 0 0 1px rgba(255,69,58,.6); }
    .hd { display:flex; align-items:flex-start; gap:16px; min-height:44px; padding:13.5px 0 0; border-bottom:0.5px solid var(--divider-color, rgba(128,128,128,.3)); margin-bottom:10px; cursor:pointer; }
    .ft { flex:0 0 28px; width:28px; height:28px; margin:-5.5px 0; border-radius:7px; background:rgba(118,118,128,.28); display:flex; align-items:center; justify-content:center; transition:background .3s; }
    .ft ha-icon { --mdc-icon-size:20px; display:flex; }
    .alarm .ft { background:rgba(255,69,58,.25); }
    #al { display:none; } .alarm #al { display:block; } .alarm #seg, .alarm #cf { display:none; }
    .pl { display:flex; flex-wrap:wrap; gap:6px; margin-bottom:10px; }
    .pl span { font-size:12px; line-height:1; padding:5px 9px; border-radius:11px; background:rgba(255,69,58,.2); color:#ff453a; }
    .pl span.n { background:rgba(118,118,128,.3); color:var(--primary-text-color); }
    .sl { position:relative; height:44px; border-radius:22px; background:rgba(255,69,58,.22); display:flex; align-items:center; justify-content:center; color:#ff453a; font-size:14px; user-select:none; -webkit-user-select:none; touch-action:none; overflow:hidden; }
    .sl .fl { position:absolute; left:0; top:0; bottom:0; border-radius:22px; background:rgba(255,69,58,.28); width:44px; }
    .sl .tx { position:relative; padding-left:30px; transition:opacity .15s; }
    .sl .kn { position:absolute; left:4px; top:4px; width:36px; height:36px; border-radius:50%; background:#ff453a; color:#fff; display:flex; align-items:center; justify-content:center; cursor:grab; z-index:1; }
    .sl .kn ha-icon { --mdc-icon-size:20px; display:flex; }
    .sl.zur .kn, .sl.zur .fl { transition:transform .25s, width .25s; }
    .sl.ok { background:rgba(48,209,88,.22); color:#30d158; } .sl.ok .kn { background:#30d158; } .sl.ok .fl { background:rgba(48,209,88,.28); }
    .lbl { flex:1 0 auto; min-width:0; line-height:17px; font-weight:500; font-size:14px; text-transform:uppercase; letter-spacing:.04em; color:var(--primary-text-color); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
    .st { flex:0 1 auto; min-width:0; font-size:14px; line-height:17px; white-space:nowrap; text-align:right; }
    /* einzeilig: passt 'Uhr' nicht mehr dahinter, rutscht es in die ausgeblendete zweite Zeile */
    .st small { white-space:normal; max-height:14px; overflow:hidden; }
    .st small b { font-weight:inherit; white-space:nowrap; }
    @container (max-width: 305px) { .st small .l { display:none; } }
    @container (max-width: 265px) { .st small .s { display:none; } }
    @container (max-width: 300px) { .hd { gap:10px; } .lbl { letter-spacing:.02em; } }
    .st small { display:block; font-size:12px; line-height:14px; color:var(--secondary-text-color); }
    .st small:empty { display:none; }
    .seg { display:grid; grid-template-columns:repeat(3, minmax(0,1fr)); gap:2px; background:rgba(118,118,128,.2); border-radius:9px; padding:2px; }
    .sg { display:flex; align-items:center; justify-content:center; gap:5px; font:inherit; font-size:14px; line-height:18px; padding:7px 0; border:0; border-radius:7px; background:transparent; color:var(--secondary-text-color); white-space:nowrap; cursor:pointer; transition:background .25s, color .25s; }
    .sg ha-icon { --mdc-icon-size:16px; display:flex; }
    .sg.pend { box-shadow:inset 0 0 0 1px rgba(255,255,255,.35); color:var(--primary-text-color); }
    /* v1.19: Option kapsel – volle Farbe wie bisher, aber als gleitende Kapsel */
    .seg.kap { grid-template-columns:minmax(0,1fr) minmax(0,1.62fr) minmax(0,1.24fr); position:relative; border-radius:calc(var(--kasten-rundung,18px) + 2px); touch-action:pan-y; } .seg.kap .sg { position:relative; border-radius:var(--kasten-rundung,18px); background:none !important; }
    .kp { position:absolute; top:2px; bottom:2px; left:0; width:0; border-radius:var(--kasten-rundung,18px); transition:transform .45s cubic-bezier(.3,1.25,.5,1), width .45s cubic-bezier(.3,1.25,.5,1), background-color .35s, opacity .2s; }
    .seg.kap .sg.pend { box-shadow:none; } .seg.kap .sg.vor { color:#fff; } .seg.kap .sg.war { color:var(--secondary-text-color) !important; }
    .seg.kap + #al + .cf .cfi { gap:8px; } .seg.kap + #al + .cf #cft { display:none; } .seg.kap + #al + .cf .cb { flex:1 1 0; min-width:0; height:34px; border-radius:17px; font-size:14px; }
    @container (max-width: 330px) { .seg.kap .sg { font-size:13px; gap:4px; } .seg.kap .sg ha-icon { --mdc-icon-size:14px; } }
    @media (prefers-reduced-motion: reduce) { .kp { transition:none; } }
    .cf { display:grid; grid-template-rows:0fr; transition:grid-template-rows .25s; }
    .cf.on { grid-template-rows:1fr; }
    .cf > div { overflow:hidden; }
    .cfi { display:flex; align-items:center; gap:8px; padding-top:8px; font-size:14px; color:var(--primary-text-color); }
    .cfi span { flex:1; min-width:0; }
    .cb { font:inherit; font-size:13px; line-height:1; height:30px; padding:0 12px; border-radius:15px; border:0; cursor:pointer; color:var(--primary-text-color); background:rgba(118,118,128,.32); }
    @keyframes bl { 50% { opacity:.35; } }
  `;
  const MODES = [
    { k: 'aus', n: 'Aus', icon: 'mdi:lock-open-variant', svc: 'alarm_disarm' },
    { k: 'armed_away', n: 'Abwesend', icon: 'mdi:home-export-outline', svc: 'alarm_arm_away' },
    { k: 'armed_night', n: 'Nacht', icon: 'mdi:weather-night', svc: 'alarm_arm_night' },
  ];
  const SEIT_TXT = (t) => { const d = new Date(t); if (isNaN(d)) return ''; const n = new Date(), dd = Math.round((new Date(n.toDateString()) - new Date(d.toDateString())) / 864e5);
    const tag = dd <= 0 ? '' : dd === 1 ? 'gestern ' : dd < 7 ? ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'][d.getDay()] + ' ' : d.getDate() + '.' + (d.getMonth() + 1) + '. ';
    return 'seit ' + tag + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0') + ' Uhr'; };
  const DAUER = (m) => m < 60 ? m + ' Min.' : Math.floor(m / 60) + ' Std.' + (m % 60 ? ' ' + (m % 60) + ' Min.' : '');
  const ICON = { disarmed: 'mdi:shield-check', armed_away: 'mdi:shield-lock', armed_night: 'mdi:shield-moon', triggered: 'mdi:shield-alert-outline', arming: 'mdi:shield-sync', pending: 'mdi:shield-alert' };

  class AlarmKompaktCard extends HTMLElement {
    setConfig(c) { this._c = Object.assign({ entity: 'alarm_control_panel.alarmo', name: 'Alarmsystem', farbe_aus: '#30d158', farbe_an: '#ff453a' }, c || {}); if (this._root) this._build(); }
    getCardSize() { return 2; }
    getGridOptions() { return { columns: 12, rows: 'auto' }; }
    static getStubConfig() { return { entity: 'alarm_control_panel.alarmo' }; }
    set hass(h) { this._hass = this._c.demo ? this._demoHass() : h; if (!this._root) this._build(); this._render(); }
    // v1.19: demo: true – schaltet nichts, nur zum Ausprobieren
    _demoHass() { if (this._dh) return this._dh; const e = this._c.entity, setz = (s) => { this._dh.states = { [e]: { state: s, last_changed: new Date().toISOString(), attributes: {} } }; };
      this._dh = { callService: (d, svc) => { setz({ alarm_disarm: 'disarmed', alarm_arm_away: 'armed_away', alarm_arm_night: 'armed_night' }[svc]); this._render(); } }; setz('armed_night'); return this._dh; }
    disconnectedCallback() { clearTimeout(this._tm); clearTimeout(this._wt); this._wart = null; clearInterval(this._iv); }
    connectedCallback() { if (this._root && this._hass) { this._sig = ''; this._render(); } }

    _build() {
      const r = this.shadowRoot || this.attachShadow({ mode: 'open' }); this._root = r; this._sig = '';
      r.innerHTML = `<style>${CSS}</style><ha-card id="card"><div class="hd" id="hd"><span class="ft"><ha-icon id="ic"></ha-icon></span><span class="lbl">${this._c.name}</span><span class="st"><span id="st"></span><small id="se"></small></span></div>
        <div class="seg${this._c.kapsel ? ' kap' : ''}" id="seg">${this._c.kapsel ? '<i class="kp" id="kp"></i>' : ''}${MODES.map((m) => `<button class="sg" data-k="${m.k}"><ha-icon icon="${m.icon}"></ha-icon>${m.n}</button>`).join('')}</div>
        <div id="al"><div class="pl" id="pl"></div><div class="sl" id="sl"><i class="fl"></i><span class="kn"><ha-icon icon="mdi:chevron-double-right"></ha-icon></span><span class="tx">Zum Beenden schieben</span></div></div>
        <div class="cf" id="cf"><div><div class="cfi"><span id="cft"></span><button class="cb" data-no="1">Abbrechen</button><button class="cb" id="yes" data-yes="1"></button></div></div></div></ha-card>`;
      this._slide(r.getElementById('sl')); if (this._c.kapsel) this._ziehen(r.getElementById('seg'), r.getElementById('kp'));
      r.getElementById('card').addEventListener('click', (ev) => {
        if (this._zog) { this._zog = false; return; }
        if (ev.target.closest('#hd')) { if (this._c.demo) return; this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: this._c.entity }, bubbles: true, composed: true })); return; }
        if (ev.target.closest('[data-no]')) { this._ask(null); return; }
        if (ev.target.closest('[data-yes]')) { const m = this._pend; if (m && this._c.kapsel) { this._wart = m.k; clearTimeout(this._wt); this._wt = setTimeout(() => { this._wart = null; this._kap(); }, 6000); } this._ask(null); if (m) this._hass.callService('alarm_control_panel', m.svc, { entity_id: this._c.entity }); return; }
        const b = ev.target.closest('[data-k]'); if (!b) return;
        const m = MODES.find((x) => x.k === b.dataset.k), cur = this._mode();
        if (m.k === cur && this._state() !== 'triggered') { this._ask(null); return; }
        this._ask(this._pend && this._pend.k === m.k ? null : m);
      });
    }
    // v1.7: ausgeloest – Regler zum Beenden (ganz nach rechts schieben = Alarm aus), kein Fehltipp moeglich
    _slide(sl) {
      const kn = sl.querySelector('.kn'), fl = sl.querySelector('.fl'), tx = sl.querySelector('.tx'); let x0 = null, dx = 0, max = 0;
      const set = (v) => { kn.style.transform = `translateX(${v}px)`; fl.style.width = (44 + v) + 'px'; tx.style.opacity = String(Math.max(0, 1 - v / (max * 0.6 || 1))); };
      kn.addEventListener('pointerdown', (e) => { if (sl.classList.contains('ok')) return; x0 = e.clientX; max = sl.clientWidth - 44; sl.classList.remove('zur'); kn.setPointerCapture(e.pointerId); e.stopPropagation(); });
      kn.addEventListener('pointermove', (e) => { if (x0 == null) return; dx = Math.max(0, Math.min(max, e.clientX - x0)); set(dx); });
      const end = () => { if (x0 == null) return; x0 = null;
        if (dx >= max * 0.9) { set(max); sl.classList.add('ok'); tx.textContent = 'Wird beendet …'; tx.style.opacity = '1'; this._hass.callService('alarm_control_panel', 'alarm_disarm', { entity_id: this._c.entity }); }
        else { sl.classList.add('zur'); set(0); } dx = 0; };
      kn.addEventListener('pointerup', end); kn.addEventListener('pointercancel', end);
      kn.addEventListener('click', (e) => e.stopPropagation());
    }
    // v1.19: Kapsel mit dem Finger ziehen – Loslassen fragt wie beim Tippen erst nach, die Kapsel gleitet erst nach der Bestaetigung
    _ziehen(seg, kp) {
      let x0 = null, i0 = 0, p = 0, zog = false, L = [], W = [];
      const lage = (d) => { const x = Math.max(L[0], Math.min(L[2], L[i0] + d)), j = x < L[1] ? 0 : 1, t = (x - L[j]) / ((L[j + 1] - L[j]) || 1); p = j + t; kp.style.transform = `translateX(${x}px)`; kp.style.width = W[j] + (W[j + 1] - W[j]) * t + 'px'; };
      seg.addEventListener('pointerdown', (e) => { i0 = this._kapIdx(); this._zog = false; if (i0 < 0) return; const B = [...seg.querySelectorAll('.sg')]; L = B.map((b) => b.offsetLeft); W = B.map((b) => b.offsetWidth); x0 = e.clientX; zog = false; });
      seg.addEventListener('pointermove', (e) => { if (x0 == null) return; const d = e.clientX - x0; if (!zog) { if (Math.abs(d) < 8) return; zog = true; kp.style.transition = 'none'; try { seg.setPointerCapture(e.pointerId); } catch (er) {} } lage(d); });
      // Breite geaendert (erste Anzeige, Drehen): Kapsel ohne Bewegung setzen
      if (window.ResizeObserver) new ResizeObserver(() => { if (zog && x0 != null) return; kp.style.transition = 'none'; this._kap(); void kp.offsetWidth; kp.style.transition = ''; }).observe(seg);
      const end = (ev) => { if (x0 == null) return; x0 = null; if (!zog) return; kp.style.transition = ''; void kp.offsetWidth; this._kap(); if (ev.type === 'pointercancel') return; this._zog = true; setTimeout(() => { this._zog = false; }, 80); const z = Math.round(p); if (z !== i0) this._ask(MODES[z].k === this._mode() ? null : MODES[z]); };
      seg.addEventListener('pointerup', end); seg.addEventListener('pointercancel', end);
    }
    _resetSlide() { const sl = this._root.getElementById('sl'); if (!sl) return; sl.classList.remove('ok', 'zur'); sl.querySelector('.kn').style.transform = ''; sl.querySelector('.fl').style.width = ''; const t = sl.querySelector('.tx'); t.textContent = 'Zum Beenden schieben'; t.style.opacity = ''; }
    _state() { const s = this._hass && this._hass.states[this._c.entity]; return s ? s.state : 'unavailable'; }
    // aktiver Schalter: Aus bei deaktiviert, sonst der (kommende) Modus
    _mode() { const s = this._hass.states[this._c.entity], st = s ? s.state : ''; if (st === 'armed_away' || st === 'armed_night') return st;
      if (st === 'arming' || st === 'pending' || st === 'triggered') { const a = s.attributes.arm_mode; return a === 'armed_away' || a === 'armed_night' ? a : ''; } return st === 'disarmed' ? 'aus' : ''; }
    // v1.20: Kapsel gleitet schon beim Antippen zum gewaehlten Modus (grau = noch nicht bestaetigt), Farbe erst mit dem echten Zustand; Abbrechen = zurueck
    _kapIdx() { const k = (this._pend && this._pend.k) || this._wart || this._mode(); return MODES.findIndex((m) => m.k === k); }
    _ton(c) { return /^#[0-9a-f]{6}$/i.test(c) ? c + '3d' : c; } // v1.24: getoente Flaeche (24 %), Schrift und Symbol tragen die Farbe
    _kap() {
      const r = this._root, kp = r && r.getElementById('kp'); if (!kp) return; const i = this._kapIdx(), mode = this._mode(), offen = !!(this._pend || this._wart), st = this._state();
      kp.style.opacity = i < 0 ? '0' : '1'; const b0 = r.querySelectorAll('.sg')[i]; if (b0 && b0.offsetWidth) { kp.style.transform = `translateX(${b0.offsetLeft}px)`; kp.style.width = b0.offsetWidth + 'px'; }
      kp.style.backgroundColor = offen ? 'rgba(118,118,128,.4)' : this._ton(mode === 'aus' ? this._c.farbe_aus : st === 'arming' || st === 'pending' ? '#f56300' : this._c.farbe_an);
      r.querySelectorAll('.sg').forEach((b, j) => { b.classList.toggle('vor', offen && j === i); b.classList.toggle('war', offen && j !== i); });
    }
    _ask(m) {
      this._pend = m; clearTimeout(this._tm); const r = this._root;
      r.getElementById('cf').classList.toggle('on', !!m);
      r.querySelectorAll('.sg').forEach((b) => b.classList.toggle('pend', !!m && b.dataset.k === m.k));
      this._kap(); if (!m) return;
      const aus = m.k === 'aus', col = aus ? this._c.farbe_aus : this._c.farbe_an;
      r.getElementById('cft').textContent = aus ? 'Deaktivieren?' : `Aktivieren · ${m.n}?`;
      const y = r.getElementById('yes'); y.textContent = aus ? 'Deaktivieren' : 'Aktivieren'; y.style.background = this._c.kapsel ? this._ton(col) : col; y.style.color = this._c.kapsel ? col : '#fff';
      this._tm = setTimeout(() => this._ask(null), 6000);
    }
    _render() {
      if (!this._root || !this._hass) return;
      const s = this._hass.states[this._c.entity], st = s ? s.state : 'unavailable', am = s && s.attributes.arm_mode;
      const os = s && s.attributes.open_sensors, sig = st + '|' + am + '|' + JSON.stringify(os || '') + '|' + (st === 'triggered' ? Math.floor(Date.now() / 60000) : new Date().toDateString()) + '|' + (s ? s.last_changed : ''); if (sig === this._sig) return; const war = (this._sig || '').split('|')[0]; this._sig = sig;
      const AN = this._c.farbe_an, AUS = this._c.farbe_aus, OR = '#f56300';
      const nm = (k) => (k === 'armed_night' ? 'Nacht' : 'Abwesend');
      let txt, col;
      if (st === 'disarmed') { txt = 'Deaktiviert'; col = AUS; }
      else if (st === 'armed_away' || st === 'armed_night') { txt = `Aktiviert · ${nm(st)}`; col = AN; }
      else if (st === 'triggered') { const d = new Date(s.last_changed); txt = 'Ausgelöst ' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); col = AN; }
      else if (st === 'arming') { txt = `Aktivierung · ${nm(am)}`; col = OR; }
      else if (st === 'pending') { txt = 'Alarm gleich'; col = OR; }
      else { txt = st === 'unavailable' ? 'Nicht erreichbar' : st; col = 'var(--secondary-text-color)'; }
      const r = this._root, trig = st === 'triggered';
      r.getElementById('card').classList.toggle('alarm', trig);
      // Ausloeser (Alarmo: open_sensors) als Pillen + Dauer; Minute laufend aktualisieren
      clearInterval(this._iv); if (trig) { this._iv = setInterval(() => { this._sig = ''; this._render(); }, 30000);
        const H = this._hass, ids = os && typeof os === 'object' ? Object.keys(os) : [], min = Math.max(0, Math.round((Date.now() - Date.parse(s.last_changed)) / 60000));
        const esc = (t) => String(t).replace(/[<>&"]/g, '');
        r.getElementById('pl').innerHTML = ids.map((e) => `<span>${esc((H.states[e] && H.states[e].attributes.friendly_name) || e)}</span>`).join('') + `<span class="n">${min < 1 ? 'gerade eben' : 'seit ' + DAUER(min)}</span>`; }
      if (war !== st) this._resetSlide();
      const st$ = r.getElementById('st'); st$.textContent = txt; st$.style.color = col;
      // v1.8: 'seit …' grau darunter (nur deaktiviert / scharf); Zeit aus dem Verlauf, damit ein HA-Neustart sie nicht zuruecksetzt
      const ruhig = st === 'disarmed' || st === 'armed_away' || st === 'armed_night';
      const sz = ruhig && this._c.demo ? 'seit 22:30 Uhr' : ruhig ? SEIT_TXT(window.__echtSeit(this._hass, this._c.entity, () => { this._sig = ''; this._render(); })) : '';
      r.getElementById('se').innerHTML = sz ? `<b>${sz.replace(/ Uhr$/, '').replace(/^seit /, '<span class="s">seit </span>').replace(/([A-Z][a-z])([a-z]+) /, '$1<span class="l">$2</span> ')}</b> Uhr` : '';
      const ic = r.getElementById('ic'); ic.setAttribute('icon', ICON[st] || 'mdi:shield-off'); ic.style.color = col;
      const mode = this._mode(); if (this._wart === mode) this._wart = null;
      r.querySelectorAll('.sg').forEach((b) => { const k = b.dataset.k;
        if (trig && k === 'aus') { b.style.background = AN; b.style.color = '#fff'; }
        else if (k === mode) { const c = k === 'aus' ? AUS : (st === 'arming' ? OR : AN); b.style.background = this._c.kapsel ? '' : c; b.style.color = this._c.kapsel ? c : '#fff'; }
        else { b.style.background = ''; b.style.color = ''; } });
      if (this._pend) this._ask(null); else this._kap();
    }
  }
  customElements.define(TAG, AlarmKompaktCard);
  window.customCards = window.customCards || [];
  window.customCards.push({ type: TAG, name: 'Alarmsystem kompakt', description: 'Kompakte Alarmo-Steuerung mit Bestätigung' });
})();

// ---------- visueller Editor (29.11.2026): Felder fuer die wichtigsten Optionen, alle uebrigen unter 'Weitere Optionen' ----------
(() => {
  const TAG = "alarm-kompakt-card", SCHEMA = [{"name": "entity", "selector": {"entity": {"domain": "alarm_control_panel"}}}, {"name": "name", "selector": {"text": {}}}, {"type": "grid", "name": "", "schema": [{"name": "farbe_aus", "selector": {"text": {}}}, {"name": "farbe_an", "selector": {"text": {}}}]}], LBL = {"entity": "Alarmanlage", "name": "Name", "farbe_aus": "Farbe unscharf", "farbe_an": "Farbe scharf", "title": "Titel"};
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
