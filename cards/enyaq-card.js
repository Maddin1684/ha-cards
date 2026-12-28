// enyaq-card v1.18 (28.12.2026): Auswahl-Pille in Glas statt festem Grau (--auswahl-pille aus bewegung.js)
// enyaq-card v1.17 (28.12.2026): Umschalter wie beim Alarm – gewaehlter Teil gleitet (bewegung.js), auch ziehbar
// enyaq-card v1.16 (28.12.2026): Rundung der Kaesten 18 statt 10 (gemeinsame Variable --kasten-rundung aus bewegung.js)
// enyaq-card v1.15 (28.12.2026): geaenderte Werte rollen Ziffer fuer Ziffer (bewegung.js)
// enyaq-card v1.14 (09.12.2026): Ladekabel als normale Statuszeile – eingesteckt = rot mit Hinweis (wie offene Türen), sonst grün 'Nicht eingesteckt'; kompakt: eingesteckt als eigene rote Zeile über der Zusammenfassung.
// enyaq-card v1.13 (09.12.2026): Ladekabel-Zeile wieder grün (Cyan gilt nur fürs Kabel am Enyaq-Bild); 'Kabel eingesteckt' in der Zusammenfassung bleibt rot.
// enyaq-card v1.12 (09.12.2026): in der kompakten Zusammenfassung 'Kabel eingesteckt' rot.
// enyaq-card v1.11 (07.12.2026): Klimatisierung nur rot, wenn sie heizt – sonst (Aus, Läuft, Kühlt) weiß.
// enyaq-card v1.10 (06.12.2026): Klimatisierung abgeschaltet = rot 'Aus' (auch wenn das Auto nach Ablauf noch heat_cool meldet, hvac_action aber off ist).
// enyaq-card v1.9 (06.12.2026): Frost-Hinweis zeitabhängig – Warnung für den nächsten Morgen erst ab 18 Uhr (bis 5 Uhr); 5–10 Uhr 'Frost auf den Scheiben' mit aktueller Außentemperatur; tagsüber kein Hinweis.
// enyaq-card v1.8 (03.12.2026): Hinweise sitzen jetzt in der Zeile (wie Wetterstation: farbiger Kasten unter dem Text, fett farbiger Titel · grauer Zusatz).
// enyaq-card v1.7 (03.12.2026): Vorlauf = Klima-Laufzeit laut Auto (input_number.enyaq_klima_laufzeit, gelernt) statt fester 20 Min; Abfahrt-Fenster wird bei Updates nicht mehr neu gezeichnet (Zeitwahl bleibt offen).
// enyaq-card v1.6 (03.12.2026): Abfahrt-Pille entfernt (Titel wurde auf dem iPad abgeschnitten) – Abfahrt ist jetzt immer eine Zeile (grün mit Uhrzeit oder grau 'Aus'), Tipp öffnet das Fenster; Titel wird nicht mehr zusammengedrückt.
// enyaq-card v1.5 (03.12.2026): Zustand kompakt (Option kompakt: true – alles zu = eine Zeile, Offenes klappt auf); Klima: Abfahrt planen (Pille, Fenster wie Waschmaschine, abschaltbar) und blauer Frost-Hinweis aus der Stunden-Vorhersage.
// enyaq-card v1.4 (03.12.2026): Ladegrenzen-Wahl entfernt (Ladegrenze nur noch als Info unter dem Ladestand).
// enyaq-card v1.3 (03.12.2026): neuer Bereich 'kosten' (Ladekosten: letzte Ladung, Monat, Jahr, Durchschnittspreis).
// enyaq-card v1.2 (03.12.2026): Ladestatus kompakt – kurzer Status ('Kein Kabel', 'Bereit', 'Lädt'), Zusatzzeile 'Wallbox · Leerlauf' mit Grossschreibung, Ladetyp nur beim Laden.
// enyaq-card v1.1 (03.12.2026): Schnellwahl Temperatur/Ladegrenze als eckige Segment-Leiste (wie Waschmaschine) statt Pillen; Ladestand-Icon weiss; Klima-starten-Icon rot.
// enyaq-card v1.0 (03.12.2026): Enyaq-Bereiche im Stil der Waschmaschinen-/Sauger-Karte (Titel, Aktionspillen oben rechts, graue Zeilen, Hinweise darunter).
// Option bereich: 'zustand' | 'klima' | 'laden'. Daten aus der offiziellen Skoda-Integration und der Wallbox (Modbus).
// Pillen nur fuer Aktionen: Klima starten/stoppen, Laden starten/stoppen (nur mit Kabel). Schnellwahl Temperatur und Ladegrenze als kleine Knoepfe.
(() => {
  const TAG = 'enyaq-card';
  if (customElements.get(TAG)) return;
  const C = { green: '#30d158', yellow: '#ffd60a', red: '#ff453a', blue: '#0a84ff', gray: '#8e8e93', cyan: 'rgb(64,200,224)' };
  const DEF = {
    schloss: 'binary_sensor.enyaq_schloss', tueren: 'binary_sensor.enyaq_turen_2', fenster: 'binary_sensor.enyaq_fenster', kofferraum: 'binary_sensor.enyaq_kofferraum',
    haube: 'binary_sensor.enyaq_haube', licht: 'binary_sensor.enyaq_leuchten', kabel: 'binary_sensor.enyaq_ladekabel',
    klima: 'climate.enyaq_klimatisierung', klima_ende: 'sensor.enyaq_restlaufzeit_der_klimaanlage', temps: [18, 20, 22, 24],
    ladezustand: 'sensor.enyaq_ladezustand', ladeleistung: 'sensor.enyaq_ladeleistung', ladetyp: 'sensor.enyaq_ladetyp', soc: 'sensor.enyaq_batterieladezustand',
    reichweite: 'sensor.enyaq_elektrische_reichweite', ladegrenze: 'number.enyaq_ladegrenze', voll: 'sensor.enyaq_zeit_bis_vollladung', laden: 'switch.enyaq_wird_geladen',
    prognose: 'sensor.enyaq_voraussichtliche_ladung', wb_status: 'sensor.wallbox_modbus_ladestatus', wb_dauer: 'sensor.wallbox_modbus_dauer_ladesitzung',
    wb_modus: 'select.wallbox_ladestation_modus', grenzen: [80, 90, 100],
    k_datum: 'sensor.enyaq_datum_letzte_ladung', k_dauer: 'sensor.enyaq_dauer_letzte_ladung', k_energie: 'input_number.enyaq_letzte_ladung_energie', k_kosten: 'sensor.enyaq_ladekosten_letzte_ladung',
    m_energie: 'sensor.wallbox_enyaq_ladeenergie_monat', m_kosten: 'sensor.enyaq_ladekosten_monat', m_anzahl: 'sensor.enyaq_ladevorgange_monat', m_schnitt: 'sensor.enyaq_ladekosten_monatsdurchschnitt',
    ab_aktiv: 'input_boolean.enyaq_vorklimatisierung_aktiv', ab_zeit: 'input_datetime.enyaq_abfahrt', ab_datum: 'input_datetime.enyaq_abfahrt_datum', ab_tage: 'input_select.enyaq_abfahrt_tage',
    ab_bed: 'input_select.enyaq_abfahrt_bedingung', laufzeit: 'input_number.enyaq_klima_laufzeit', wetter: 'weather.weather_fusion_ai_elm', aussen: 'sensor.wohnen_wohnen_wohnen_aussen_temperature',
    j_kosten: 'sensor.enyaq_netzladekosten_jahr', preis: 'sensor.enyaq_ladepreis_effektiv',
  };
  const TITEL = { zustand: 'Zustand', klima: 'Klima', laden: 'Laden', kosten: 'Ladekosten' };
  const LZ = { charging: 'Lädt', connect_cable: 'Kein Kabel', ready_for_charging: 'Bereit', conserving: 'Voll', discharging: 'Entlädt', charging_interrupted: 'Unterbrochen' };
  const LT = { ac: 'AC', dc: 'DC', off: 'Aus', not_charging: '' };
  const esc = (s) => String(s == null ? '' : s).replace(/[<>&"]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' }[c]));
  const p2 = (n) => String(n).padStart(2, '0');
  const hm = (d) => p2(d.getHours()) + ':' + p2(d.getMinutes());
  const dauer = (min) => min < 60 ? `${min} Min` : `${Math.floor(min / 60)} Std ${min % 60} Min`;
  const seit = (iso) => { const m = Math.max(0, Math.round((Date.now() - Date.parse(iso)) / 6e4)); return m < 1 ? 'gerade eben' : m < 60 ? `seit ${m} Min` : m < 1440 ? `seit ${dauer(m)}` : `seit ${Math.floor(m / 1440)} Tagen`; };
  const ok = (s) => s && !['unknown', 'unavailable', ''].includes(s.state);
  const num = (s) => (ok(s) ? parseFloat(s.state) : NaN);
  const de = (x, d = 0) => Number(x).toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d });

  const CSS = `
    :host { display:block; }
    ha-card { padding:4px 16px 12px; overflow:visible; }
    .hd { display:flex; align-items:center; gap:8px; padding:12px 0 4px; }
    .ttl { flex:1 0 auto; min-width:0; font-size:var(--ha-card-header-font-size, 24px); font-weight:400; letter-spacing:-.012em; line-height:48px; color:var(--ha-card-header-color, var(--primary-text-color)); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
    .pls { display:flex; gap:8px; }
    .pl { flex:0 0 auto; display:inline-flex; align-items:center; gap:6px; height:30px; box-sizing:border-box; padding:0 12px 0 10px; border:0; border-radius:15px; background:rgba(118,118,128,.24);
      color:var(--primary-text-color); font:inherit; font-size:13px; line-height:1; cursor:pointer; -webkit-tap-highlight-color:transparent; white-space:nowrap; transition:opacity .2s, background .2s; }
    .pl ha-icon { --mdc-icon-size:16px; display:flex; }
    .pl:active { opacity:.6; } .pl.busy { opacity:.5; pointer-events:none; }
    .r .wn { flex:0 0 calc(100% - 56px); box-sizing:border-box; margin:-3px 0 8px 56px; border-radius:10px; padding:6px 10px; font-size:12px; line-height:1.35; display:flex; gap:8px; align-items:center; color:var(--secondary-text-color); }
    .r .wn ha-icon { --mdc-icon-size:16px; flex:0 0 16px; display:flex; color:var(--c); } .r .wn b { font-weight:500; color:var(--c); }
    .r { display:flex; flex-wrap:wrap; align-items:center; column-gap:16px; min-height:40px; padding:2px 8px; margin:0 -8px 4px; border-radius:var(--kasten-rundung,18px); background:rgba(118,118,128,.12); cursor:pointer; -webkit-tap-highlight-color:transparent; }
    .r .bd { flex:0 0 40px; height:40px; display:flex; align-items:center; justify-content:center; align-self:flex-start; }
    .r .bd ha-icon { --mdc-icon-size:24px; color:var(--state-icon-color, #44739e); display:flex; }
    .r .nm { flex:1; min-width:0; font-size:14px; line-height:1.3; padding:11px 0 5px; align-self:flex-start; }
    .r .nm small { display:block; font-size:12px; color:var(--secondary-text-color); }
    .r .st { font-size:14px; white-space:nowrap; text-align:right; align-self:flex-start; padding-top:11px; }
    .sg { position:relative; isolation:isolate; touch-action:pan-y; display:flex; padding:2px; border-radius:var(--kasten-rundung,18px); background:rgba(118,118,128,.2); margin:0 -8px 8px; }
    .sg button { flex:1; border:0; background:none; color:var(--secondary-text-color); font:inherit; font-size:13px; line-height:18px; padding:7px 6px; border-radius:var(--kasten-rundung,18px); cursor:pointer; -webkit-tap-highlight-color:transparent; }
    .sg button.on { background:var(--auswahl-pille,rgba(255,255,255,.2)); color:#fff; }
    .pn { display:grid; grid-template-rows:0fr; transition:grid-template-rows .3s ease; } .pn.on { grid-template-rows:1fr; } .pn > div { overflow:hidden; min-height:0; }
    .box { background:rgba(118,118,128,.12); border-radius:var(--kasten-rundung,18px); padding:10px 10px 12px; margin:4px -8px 8px; } .box .sg { margin:0 0 8px; }
    .tm { display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-bottom:10px; }
    .tm label, .cv { display:block; border-radius:10px; padding:6px 10px; } .tm label { background:rgba(118,118,128,.18); } .cv { background:rgba(118,118,128,.1); }
    .tm span { display:block; font-size:11px; color:var(--secondary-text-color); }
    .tm input { width:100%; box-sizing:border-box; border:0; background:none; color:var(--primary-text-color); font:inherit; font-size:20px; padding:2px 0; color-scheme:dark; }
    .cv b { display:block; font-size:20px; font-weight:400; padding:2px 0; } .tm i { display:block; font-style:normal; font-size:11px; color:var(--secondary-text-color); min-height:13px; }
    .ac { display:flex; gap:8px; justify-content:flex-end; align-items:center; }
    .bt { border:0; border-radius:15px; height:30px; padding:0 14px; font:inherit; font-size:13px; cursor:pointer; display:inline-flex; align-items:center; gap:6px; -webkit-tap-highlight-color:transparent; }
    .bt.ok { background:${C.green}; color:#000; } .bt.del { background:rgba(255,69,58,.2); color:${C.red}; }
    .r .chev { --mdc-icon-size:18px; color:var(--secondary-text-color); display:flex; }
    .bar { height:6px; border-radius:3px; background:rgba(128,128,128,.3); overflow:hidden; margin:6px 0 2px; }
    .bar i { display:block; height:100%; border-radius:3px; background:linear-gradient(to right, ${C.red}, ${C.yellow}, ${C.green}); }
  `;

  class EnyaqCard extends HTMLElement {
    setConfig(c) { this._c = Object.assign({}, DEF, c || {}); this._b = TITEL[this._c.bereich] ? this._c.bereich : 'zustand'; }
    getCardSize() { return this._b === 'zustand' ? 5 : 4; }
    getGridOptions() { return { columns: 12, rows: 'auto' }; }
    set hass(h) { this._hass = h; if (this._b === 'klima' && !this._unsub && !this._subBusy) this._sub(); this._render(); }
    async _sub() { this._subBusy = true;
      try { this._unsub = await this._hass.connection.subscribeMessage((m) => { this._fc = (m && m.forecast) || []; this._render(); },
        { type: 'weather/subscribe_forecast', forecast_type: 'hourly', entity_id: this._c.wetter }); } catch (e) {}
      this._subBusy = false; }
    connectedCallback() { this._t = setInterval(() => this._render(true), 30000); }
    disconnectedCallback() { clearInterval(this._t); clearInterval(this._tick); this._tick = null; if (this._unsub) { try { this._unsub(); } catch (e) {} this._unsub = null; } }
    _s(k) { return this._hass.states[this._c[k]]; }
    _v(k) { const s = this._s(k); return s ? s.state : ''; }

    _row(o) {
      return `<div class="r" data-e="${esc(o.e || '')}"><div class="bd"><ha-icon icon="${o.i}" style="${o.c ? `color:${o.c}` : ''}"></ha-icon></div>`
        + `<div class="nm">${esc(o.n)}${o.sub ? `<small>${o.sub}</small>` : ''}</div><div class="st" style="${o.sc ? `color:${o.sc}` : ''}">${o.st || ''}</div>`
        + (o.hw ? `<div class="wn" style="--c:${o.hw[0]};background:${o.hw[0]}24"><ha-icon icon="${o.hw[1]}"></ha-icon><span><b>${o.hw[2]}</b>${o.hw[3] ? ' · ' + o.hw[3] : ''}</span></div>` : '') + `</div>`;
    }

    _zustand() {
      const L = [];
      const auf = (k, n, iz, ia, tz, ta) => { const s = this._s(k); if (!s) return; const on = s.state === 'on', unb = !ok(s);
        L.push({ n, on, html: this._row({ e: this._c[k], n, i: on ? ia : iz, c: unb ? C.gray : on ? C.red : C.green, st: unb ? '–' : on ? ta : tz, sc: on ? C.red : '',
          hw: on ? [C.red, 'mdi:alert-circle-outline', `${n} ${ta.toLowerCase()}`, seit(s.last_changed)] : null }) }); };
      auf('schloss', 'Schloss', 'mdi:lock', 'mdi:lock-open-variant', 'Abgeschlossen', 'Offen');
      auf('tueren', 'Türen', 'mdi:car-door-lock', 'mdi:car-door', 'Zu', 'Offen');
      auf('fenster', 'Fenster', 'mdi:window-closed-variant', 'mdi:window-open-variant', 'Zu', 'Offen');
      auf('kofferraum', 'Kofferraum', 'mdi:car-back', 'mdi:car-back', 'Zu', 'Offen');
      auf('haube', 'Haube', 'mdi:car-select', 'mdi:car-select', 'Zu', 'Offen');
      const l = this._s('licht'); if (l) { const on = l.state === 'on';
        L.push({ n: 'Licht', on, licht: true, html: this._row({ e: this._c.licht, n: 'Licht', i: on ? 'mdi:car-light-high' : 'mdi:car-light-dimmed', c: on ? C.yellow : '', st: on ? 'An' : 'Aus', sc: on ? C.yellow : '',
          hw: on ? [C.yellow, 'mdi:car-light-high', 'Licht an', seit(l.last_changed)] : null }) }); }
      const k = this._s('kabel'), kab = k && k.state === 'on';
      auf('kabel', 'Ladekabel', 'mdi:ev-plug-type2', 'mdi:ev-plug-type2', 'Nicht eingesteckt', 'Eingesteckt');
      if (k) L[L.length - 1].kabel = true;
      if (!this._c.kompakt || this._auf) {
        const zu = this._c.kompakt ? `<div class="r" data-a="zu"><div class="bd"><ha-icon icon="mdi:chevron-up" style="color:var(--secondary-text-color)"></ha-icon></div><div class="nm" style="color:var(--secondary-text-color)">Weniger anzeigen</div><div class="st"></div></div>` : '';
        return { pills: '', rows: L.map((x) => x.html).join('') + zu };
      }
      const offen = L.filter((x) => x.on), rest = L.filter((x) => !x.on && !x.licht && !x.kabel).map((x) => x.n), lichtAus = L.some((x) => x.licht && !x.on);
      const sub = [rest.length ? esc(rest.join(', ')) : '', lichtAus ? 'Licht aus' : '', k && !kab ? 'Kabel nicht eingesteckt' : ''].filter(Boolean).join(' · ');
      const sum = (t) => `<div class="r" data-a="auf"><div class="bd"><ha-icon icon="mdi:shield-check" style="color:${C.green}"></ha-icon></div><div class="nm">${t}<small>${sub}</small></div><div class="st"><ha-icon class="chev" icon="mdi:chevron-down"></ha-icon></div></div>`;
      return { pills: '', rows: offen.length ? offen.map((x) => x.html).join('') + sum(offen.every((x) => x.kabel) ? 'Alles zu und abgeschlossen' : 'Rest zu') : sum('Alles zu und abgeschlossen') };
    }

    _frost() {
      // 18–5 Uhr: Vorhersage für den kommenden Morgen · 5–10 Uhr: aktueller Frost auf den Scheiben · 10–18 Uhr: nichts
      const jetzt = new Date(), h = jetzt.getHours(), F = this._fc || [];
      const grad = (v) => `${v < 0 ? '−' : ''}${de(Math.abs(v), 0)} °C`;
      if (h >= 5 && h < 10) {
        const nah = F.filter((f) => Math.abs(new Date(f.datetime) - jetzt) <= 36e5);
        let a = num(this._s('aussen'));
        if (isNaN(a) && nah.length) a = Number(nah[0].temperature);
        if (isNaN(a)) return null;
        const feucht = nah.length ? (nah[0].humidity || 0) : 0;
        if (a <= 0) return ['Frost auf den Scheiben', grad(a)];
        if (a <= 2 && feucht >= 90) return ['Scheiben evtl. vereist', grad(a)];
        return null;
      }
      if (h >= 10 && h < 18) return null;
      if (!F.length) return null;
      const tag = new Date(jetzt); if (h >= 18) tag.setDate(tag.getDate() + 1);
      const W = F.filter((f) => { const d = new Date(f.datetime); return d.toDateString() === tag.toDateString() && d.getHours() >= 5 && d.getHours() <= 9; });
      const min = Math.min(...W.map((f) => f.temperature)), feucht = Math.max(...W.map((f) => f.humidity || 0));
      if (!isFinite(min)) return null;
      const wann = h >= 18 ? 'morgen früh' : 'heute früh';
      if (min <= 0) return [`Frost ${wann}`, `${grad(min)} · Scheiben vereist`];
      if (min <= 2 && feucht >= 90) return [`Glätte möglich ${wann}`, `${grad(min)} · Scheiben können vereisen`];
      return null;
    }
    _vl() { const v = num(this._s('laufzeit')); return isNaN(v) ? 30 : Math.round(v); }
    _abInfo() {
      const z = this._v('ab_zeit').slice(0, 5), tg = this._v('ab_tage'), bd = this._v('ab_bed');
      const [h, m] = (z || '06:45').split(':').map(Number), st = new Date(); st.setHours(h, m - this._vl(), 0, 0);
      let wann = tg === 'Arbeitstage' ? 'Mo–Fr' : tg === 'Jeden Tag' ? 'täglich' : '';
      if (tg === 'Nur morgen') { const d = this._v('ab_datum'); const dd = d ? new Date(d + 'T00:00') : null, t0 = new Date(); t0.setHours(0, 0, 0, 0);
        const k = dd ? Math.round((dd - t0) / 864e5) : 1; wann = k === 0 ? 'heute' : k === 1 ? 'morgen' : dd ? `${dd.getDate()}.${dd.getMonth() + 1}.` : 'einmal'; }
      return { z, tg, bd, start: hm(st), wann };
    }
    _klima() {
      const s = this._s('klima'); if (!s) return { pills: '', rows: this._row({ n: 'Klimatisierung', i: 'mdi:car-defrost-front', st: 'nicht gefunden' }) };
      const a = s.attributes || {}, ziel = parseFloat(a.temperature), act = a.hvac_action;
      const an = ok(s) && s.state !== 'off' && act !== 'off'; // Auto meldet nach Ablauf weiter heat_cool, aber hvac_action off
      const farbe = an && act === 'heating' ? C.red : ''; // v1.11: nur rot beim Heizen, sonst weiss
      const zt = isNaN(ziel) ? '' : `${de(ziel, ziel % 1 ? 1 : 0)} °C`;
      const abAn = this._v('ab_aktiv') === 'on', hatAb = !!this._s('ab_zeit');
      let pills = '';
      pills += an ? `<button class="pl" data-a="klima_aus"><ha-icon icon="mdi:fan-off" style="color:${C.red}"></ha-icon>Klima stoppen</button>`
        : `<button class="pl" data-a="klima_an"><ha-icon icon="mdi:fan" style="color:${C.red}"></ha-icon>Klima starten${zt ? ' · ' + zt : ''}</button>`;
      const st = !an ? 'Aus' : act === 'heating' ? 'Heizt' : act === 'cooling' ? 'Kühlt' : 'Läuft';
      const fr = this._frost();
      let rows = this._row({ e: this._c.klima, n: 'Klimatisierung', sub: zt ? `Ziel ${zt}` : '', i: 'mdi:car-defrost-front', c: farbe, st, sc: farbe, hw: fr ? [C.blue, 'mdi:snowflake', fr[0], fr[1]] : null });
      rows += `<div class="sg">${(this._c.temps || []).map((t) => `<button data-a="temp" data-t="${t}" class="${t === ziel ? 'on' : ''}">${t} °C</button>`).join('')}</div>`;
      const e = this._s('klima_ende'), ende = ok(e) ? new Date(e.state) : null;
      if (an && ende && ende > Date.now()) { const m = Math.round((ende - Date.now()) / 6e4);
        rows += this._row({ e: this._c.klima_ende, n: 'Restzeit', sub: `läuft bis ${hm(ende)} Uhr`, i: 'mdi:fan-clock', st: dauer(m) }); }
      if (hatAb) { const I = this._abInfo();
        rows += abAn ? `<div class="r" data-a="ab_panel"><div class="bd"><ha-icon icon="mdi:car-clock" style="color:${C.green}"></ha-icon></div><div class="nm">Abfahrt<small>${esc(I.wann)} · Klima ab ${I.start}${I.bd && I.bd !== 'immer' ? ' · ' + esc(I.bd) : ''}</small></div><div class="st" style="color:${C.green}">${esc(I.z)} Uhr</div></div>`
          : `<div class="r" data-a="ab_panel"><div class="bd"><ha-icon icon="mdi:car-clock"></ha-icon></div><div class="nm">Abfahrt<small>Vorklimatisierung aus · tippen zum Planen</small></div><div class="st">Aus</div></div>`; }
      return { pills, rows, panel: this._panel(abAn), pkey: [this._open, this._f && this._f.tage, this._f && this._f.bed, abAn, this._vl()].join('|') };
    }
    _panel(abAn) {
      if (!this._open) return '<div class="pn"><div></div></div>';
      const f = this._f, [h, m] = f.zeit.split(':').map(Number), st = new Date(); st.setHours(h, m - this._vl(), 0, 0);
      const seg = (k, opts) => `<div class="sg">${opts.map((o) => `<button data-a="f" data-k="${k}" data-v="${esc(o[0])}" class="${f[k] === o[0] ? 'on' : ''}">${esc(o[1])}</button>`).join('')}</div>`;
      return `<div class="pn on"><div><div class="box">${seg('tage', [['Arbeitstage', 'Arbeitstage'], ['Jeden Tag', 'Jeden Tag'], ['Nur morgen', 'Nur morgen']])}`
        + `<div class="tm"><label><span>Abfahrt</span><input type="time" data-t="zeit" value="${esc(f.zeit)}"><i></i></label><div class="cv"><span>Klima ab</span><b id="kab">${hm(st)}</b><i>${this._vl()} Min vorher · Laufzeit laut Auto</i></div></div>`
        + seg('bed', [['immer', 'immer'], ['unter 5 °C', 'unter 5 °C'], ['bei Frost', 'bei Frost']])
        + `<div class="ac">${abAn ? `<button class="bt del" data-a="ab_aus"><ha-icon icon="mdi:close"></ha-icon>Deaktivieren</button>` : ''}<button class="bt ok" data-a="ab_save"><ha-icon icon="mdi:check"></ha-icon>${abAn ? 'Speichern' : 'Aktivieren'}</button></div>`
        + `</div></div></div>`;
    }

    _laden() {
      const lz = this._v('ladezustand'), wb = this._v('wb_status'), laedt = wb === 'Laden' || lz === 'charging', kabel = this._v('kabel') === 'on' || (lz && !['connect_cable', 'unknown', 'unavailable'].includes(lz));
      const soc = num(this._s('soc')), gr = num(this._s('ladegrenze')), kw = num(this._s('ladeleistung')), rw = num(this._s('reichweite'));
      let pills = '';
      if (kabel && this._s('laden')) pills = laedt ? `<button class="pl" data-a="laden_aus"><ha-icon icon="mdi:stop-circle-outline" style="color:${C.red}"></ha-icon>Laden stoppen</button>`
        : `<button class="pl" data-a="laden_an"><ha-icon icon="mdi:ev-station" style="color:${C.green}"></ha-icon>Laden starten</button>`;
      const typ = LT[this._v('ladetyp')] || '';
      let rows = this._row({ e: this._c.ladezustand, n: 'Ladestatus', sub: [laedt && typ ? `${typ}-Laden` : '', wb && !['unknown', 'unavailable'].includes(wb) ? `Wallbox · ${esc(wb)}` : ''].filter(Boolean).join(' · '),
        i: laedt ? 'mdi:flash' : 'mdi:ev-plug-type2', c: laedt ? C.green : lz === 'charging_interrupted' ? C.red : '', st: laedt ? 'Lädt' : (LZ[lz] || '–'), sc: laedt ? C.green : lz === 'charging_interrupted' ? C.red : '',
        hw: lz === 'charging_interrupted' ? [C.red, 'mdi:alert-circle-outline', 'Laden unterbrochen', 'Kabel und Wallbox prüfen'] : null });
      if (laedt && kw > 0) rows += this._row({ e: this._c.ladeleistung, n: 'Ladeleistung', i: 'mdi:flash', c: C.green, st: `${de(kw, 1)} kW` });
      const pct = !isNaN(soc) && gr > 0 ? Math.max(0, Math.min(100, soc / gr * 100)) : 0;
      rows += `<div class="r" data-e="${esc(this._c.soc)}"><div class="bd"><ha-icon icon="mdi:battery-charging-medium" style="color:#fff"></ha-icon></div><div class="nm">Ladestand`
        + `<div class="bar"><i style="width:${pct}%;background-size:${pct > 0 ? 10000 / pct : 100}% 100%"></i></div><small>${isNaN(rw) ? '' : `${de(rw)} km Reichweite · `}Ladegrenze ${isNaN(gr) ? '–' : de(gr) + ' %'}</small></div>`
        + `<div class="st">${isNaN(soc) ? '–' : de(soc) + ' %'}</div></div>`;
      const v = this._s('voll'), ende = ok(v) ? new Date(v.state) : null;
      if (laedt && ende && ende > Date.now()) rows += this._row({ e: this._c.voll, n: 'Restzeit', sub: `voll um ${hm(ende)} Uhr`, i: 'mdi:timer-outline', st: dauer(Math.round((ende - Date.now()) / 6e4)) });
      if (laedt) rows += this._row({ e: this._c.wb_dauer, n: 'Lädt seit', i: 'mdi:timer-play-outline', st: `<span id="el">${this._el()}</span>` });
      else { const p = this._v('prognose'); if (p && !['unknown', 'unavailable'].includes(p)) rows += this._row({ e: this._c.prognose, n: 'Nächste Ladung', i: 'mdi:calendar-clock',
        st: esc(p), sc: p === 'Jetzt laden' ? C.yellow : '', hw: p === 'Jetzt laden' && !kabel ? [C.yellow, 'mdi:ev-station', 'Akku unter 20 %', 'Kabel einstecken'] : null }); }
      return { pills, rows, laedt };
    }

    _kosten() {
      const n = (k) => num(this._s(k)), eur = (x) => isNaN(x) ? '–' : `${de(x, 2)} €`, kwh = (x) => isNaN(x) ? '–' : `${de(x, 1)} kWh`;
      const dt = this._v('k_datum'), du = this._v('k_dauer'), an = n('m_anzahl'), ms = n('m_schnitt'), pr = n('preis');
      let rows = this._row({ e: this._c.k_kosten, n: 'Letzte Ladung', sub: [ok(this._s('k_datum')) ? esc(dt) : '', ok(this._s('k_dauer')) ? esc(du) : '', kwh(n('k_energie'))].filter((x) => x && x !== '–').join(' · '),
        i: 'mdi:calendar-check', st: eur(n('k_kosten')) });
      rows += this._row({ e: this._c.m_kosten, n: 'Dieser Monat', sub: `${kwh(n('m_energie'))} · ${isNaN(an) ? '–' : de(an)} ${an === 1 ? 'Ladung' : 'Ladungen'}`, i: 'mdi:calendar-month', st: eur(n('m_kosten')) });
      rows += this._row({ e: this._c.j_kosten, n: 'Dieses Jahr', sub: isNaN(ms) ? '' : `Ø ${eur(ms)} pro Monat`, i: 'mdi:calendar-range', st: eur(n('j_kosten')) });
      rows += this._row({ e: this._c.preis, n: 'Ø Preis', sub: 'nur Arbeitspreis, zum Ladezeitpunkt', i: 'mdi:cash-check', st: isNaN(pr) ? '–' : `${de(pr, 1)} ct/kWh` });
      return { pills: '', rows };
    }

    _el() { const s = this._s('wb_dauer'); if (!ok(s)) return '–';
      const t = Math.max(0, Math.floor((Date.now() - (Date.parse(s.last_updated) - parseFloat(s.state) * 1000)) / 1000));
      return `${p2(Math.floor(t / 3600))}:${p2(Math.floor(t % 3600 / 60))}:${p2(t % 60)}`; }

    _render() {
      const H = this._hass; if (!H || !this._c) return;
      if (!this.shadowRoot) {
        const r = this.attachShadow({ mode: 'open' });
        r.innerHTML = `<style>${CSS}</style><ha-card><div class="hd"><div class="ttl"></div><span class="pls"></span></div><div class="rows"></div><div class="pnx"></div></ha-card>`;
        r.querySelector('ha-card').addEventListener('click', (e) => this._click(e));
        const tz = (e) => { if (e.target.dataset.t === 'zeit' && e.target.value && this._f) { this._f.zeit = e.target.value;
          const [h, m] = this._f.zeit.split(':').map(Number), st = new Date(); st.setHours(h, m - this._vl(), 0, 0); const k = this.shadowRoot.getElementById('kab'); if (k) k.textContent = hm(st); } };
        r.querySelector('ha-card').addEventListener('input', tz); r.querySelector('ha-card').addEventListener('change', tz);
      }
      const r = this.shadowRoot, set = (sel, html) => { const e = r.querySelector(sel); if (e && e._h !== html) { const rz = window.__rolle ? window.__rolle(e) : null; e.innerHTML = html; e._h = html; if (rz) rz(); } };
      const d = this._b === 'klima' ? this._klima() : this._b === 'laden' ? this._laden() : this._b === 'kosten' ? this._kosten() : this._zustand();
      set('.ttl', esc(this._c.title || TITEL[this._b])); set('.pls', d.pills); set('.rows', d.rows);
      if (d.pkey !== undefined) { if (this._pk !== d.pkey) { this._pk = d.pkey; const x = r.querySelector('.pnx'); if (x) x.innerHTML = d.panel; } }
      if (this._b === 'laden') {
        if (d.laedt && !this._tick) this._tick = setInterval(() => { const e = this.shadowRoot && this.shadowRoot.getElementById('el'); if (e) e.textContent = this._el(); }, 1000);
        if (!d.laedt && this._tick) { clearInterval(this._tick); this._tick = null; }
      }
    }

    _click(ev) {
      const H = this._hass, c = this._c, b = ev.target.closest('button'), row = ev.target.closest('.r');
      if (ev.target.closest('input')) return;
      const a = (b && b.dataset.a) || (row && row.dataset.a);
      if (a === 'auf' || a === 'zu') { this._auf = a === 'auf'; this._render(); return; }
      if (a === 'ab_panel') { this._open = !this._open;
        if (this._open) this._f = { zeit: (this._v('ab_zeit') || '06:45').slice(0, 5), tage: this._v('ab_tage') || 'Arbeitstage', bed: this._v('ab_bed') || 'unter 5 °C' };
        this._render(); return; }
      if (a === 'f') { this._f[b.dataset.k] = b.dataset.v; this._render(); return; }
      if (a === 'ab_aus') { H.callService('input_boolean', 'turn_off', { entity_id: c.ab_aktiv }); this._open = false; this._render(); return; }
      if (a === 'ab_save') { const f = this._f, [h, m] = f.zeit.split(':').map(Number), now = new Date(), d = new Date(); d.setHours(h, m - this._vl(), 0, 0);
        if (d <= now) d.setDate(d.getDate() + 1);
        const p2d = `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`;
        Promise.all([H.callService('input_datetime', 'set_datetime', { entity_id: c.ab_zeit, time: f.zeit + ':00' }),
          H.callService('input_select', 'select_option', { entity_id: c.ab_tage, option: f.tage }),
          H.callService('input_select', 'select_option', { entity_id: c.ab_bed, option: f.bed }),
          H.callService('input_datetime', 'set_datetime', { entity_id: c.ab_datum, date: p2d })])
          .then(() => H.callService('input_boolean', 'turn_on', { entity_id: c.ab_aktiv }));
        this._open = false; this._render(); return; }
      if (b) { ev.stopPropagation(); b.classList.add('busy'); setTimeout(() => b.classList.remove('busy'), 4000);
        if (a === 'klima_an') H.callService('climate', 'turn_on', { entity_id: c.klima });
        else if (a === 'klima_aus') H.callService('climate', 'turn_off', { entity_id: c.klima });
        else if (a === 'temp') H.callService('climate', 'set_temperature', { entity_id: c.klima, temperature: parseFloat(b.dataset.t) });
        else if (a === 'laden_an') H.callService('switch', 'turn_on', { entity_id: c.laden });
        else if (a === 'laden_aus') H.callService('switch', 'turn_off', { entity_id: c.laden });
        return; }
      if (row && row.dataset.e) this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: row.dataset.e }, bubbles: true, composed: true }));
    }
  }
  customElements.define(TAG, EnyaqCard);
  window.customCards = window.customCards || [];
  window.customCards.push({ type: TAG, name: 'Enyaq', description: 'Enyaq Zustand, Klima und Laden im Stil der Waschmaschinen-Karte' });
})();
