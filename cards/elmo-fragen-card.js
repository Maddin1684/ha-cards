// elmo-fragen-card v3.16 (31.12.2026): Zirkulation nennt Feiertage, 24.12. und 31.12. 'Freier Tag' statt Home Office.
// elmo-fragen-card v3.15 (28.12.2026): Rundung der Kaesten 18 statt 10 (gemeinsame Variable --kasten-rundung aus bewegung.js)
// elmo-fragen-card v3.14 (22.12.2026): Zirkulation nennt an Urlaubs-/Home-Office-Tagen den Urlaubsplan (ohne Fixzeit) statt der Arbeitstag-Zeiten.
// elmo-fragen-card v3.13 (19.12.2026): 'Wie war die Nacht?' liefert zusätzlich den Knopf 'Nachtbericht öffnen' (Feld knopf, wenn nachtbericht-card.js geladen ist).
// elmo-fragen-card v3.12 (17.12.2026): gemessener Höchst-/Tiefstwert heute/gestern bei "war"; 'Wann war der höchste Wasserverbrauch?' (kam Temperatur) – Tag mit dem meisten Wasser aus der Statistik der Wasseruhr (Jahr/Monat/Woche, heute/gestern je Stunde); Höchstwert-Satz nur noch für Temperatur.
// elmo-fragen-card v3.11 (17.12.2026): Flugzeuge nur noch, wenn sie auf dem ELMO-Radar zu sehen sind (Ausschnitt der Radar-Karte, Höhenfilter, eigener ADS-B-Empfänger wie im Radar); Entfernung ab Elm.
// elmo-fragen-card v3.10 (17.12.2026): 'Wann hat es zuletzt geregnet?' aus der Regenmesser-Statistik (letzte 30 Tage) mit Tagessumme und Trockenzeit; Regenmengen (letzte Nacht, gestern) aus der stündlichen Zunahme des Zählers – vorher lieferte die Statistik dafür nichts.
// elmo-fragen-card v3.9.1 (17.12.2026): Fehldeutungen behoben – 'Wie warm ist die Sauna?' (kam Außentemperatur), 'Wie feucht ist es draußen?' (kam Temperatur), Rückblick 'Wie kalt war es heute Nacht?'/'Wie war die Nacht?' (kam Vorhersage), 'Wird es morgen regnen?'/'Wind morgen'/'Wetter am Wochenende' (Tag + Thema aus der Vorhersage), 'Wie lange noch bis Weihnachten?', 'Wann ist Vollmond?' (kam Mondaufgang), 'Welche Tonne kommt morgen?' (sagt jetzt, wenn morgen nichts kommt), 'Wann kam … nach Hause?' (kurze GPS-Ausreißer zählen nicht), letzte Ladung, Regenmenge heute auch bei 0 mm, Schirm/kommt Regen (nur Nowcast), Glätte, Schnee am Boden/geschneit, Sonne/Wolken jetzt, 'Wie war das Wetter gestern?'; neu: Flugzeuge/Hubschrauber (FlightRadar24 wie Radar-Karte) und Planeten (gleiche Rechnung wie der Sterne-Satz im Wettertext); Sauna '2 Gangänge' -> '2 Gänge'; goldene/blaue Stunde.
// elmo-fragen-card v3.8 (17.12.2026): Rangfolge der Räume – welcher Raum am wärmsten/kältesten/feuchtesten/trockensten ist (Räume der Raumklima-Karte).
// elmo-fragen-card v3.7 (17.12.2026): Kameras – was die Kameras heute/gestern gesehen haben (KI-Beschreibungen der Kamera-Karte, je Kamera, Paket); nur für Nutzer, die die Kamera-Karte sehen dürfen.
// elmo-fragen-card v3.6 (17.12.2026): Sonnenstunden heute/gestern (eigene Station + DWD Schlüchtern-Elm); Autokorrektur im Fragefeld ausdrücklich an.
// elmo-fragen-card v3.5 (17.12.2026): Wetter für ein Datum ('am 24.12.', Heiligabend, Silvester, Wochentag) – außerhalb der Vorhersage sagt ELMO, bis wann sie reicht; 'Wie wird die Nacht?' aus der stündlichen Vorhersage (Tiefstwert mit Uhrzeit, Regen, Frost/Glätte).
// elmo-fragen-card v3.4 (17.12.2026): Satz-Pool aus den Dashboard-Karten erweitert – Sauna (letzter Aufguss, Höchsttemperatur letzte Sauna, Saunatage im Jahr), Wäsche (Restzeit/Ende Waschmaschine und Trockner), Raumklima je Raum (aus raumklima-karte-card), Rollos (rollo-karte-card), Multimedia (multimedia-card), Warmwasser/Heizung, Müll je Tonne, Saugroboter (zuletzt geputzt, Pflege).
// elmo-fragen-card v3.3 (17.12.2026): Türen/Fenster nur noch wie die Karte 'Türen und Fenster' im Dashboard (tueren-karte-card: Haustür, Garagentür, Kellertür, Kontakte); gemeinsamer Leser für Dashboard-Karten (lovelace/config, 1 h Cache) – Grundsatz: ELMO antwortet mit den Geräten der jeweiligen Dashboard-Karte.
// elmo-fragen-card v3.2 (17.12.2026): Mondauf-/untergang mit Ort (Landmarken wie im Wettertext, z. B. 'hinter dem Ebertsberg'); Personen mit 'seit' und 'wann war … weg' aus dem Verlauf; 'Wann läuft die Zirkulation wieder?' (nächster Lauf aus Lernplan + Fixzeit); Alarm: Zustand und wann er scharf/aus geht (Automationen 'Alarm Nacht'/'Alarm aus Nacht').
// elmo-fragen-card v3.1 (17.12.2026): Licht-Fragen nur noch mit den Lampen aus der Beleuchtungs-Karte im Dashboard (Räume und Namen von dort, wird aus dem Übersicht-Dashboard gelesen); Raum in der Frage ('Licht in der Küche an?') wird berücksichtigt.
// elmo-fragen-card v3.0 (17.12.2026): Lokal statt Gemini – fester Satz-Pool (rund 30 Fragearten: Wetter, Vorhersage, Wind, Regen, Sonne, Mond, ISS, Polarlicht, Warnungen, Fenster, Licht, Personen, Enyaq, Sauna, Zirkulation, Müll, Wasser, Strom, Feiertag, Einkauf) direkt aus den HA-Werten, keine Daten nach außen; nicht verstandene Fragen landen mit Grund in todo.elmo_lucken. Gemini nur noch mit Option ki: true.
// elmo-fragen-card v2.6 (17.12.2026): Bereich 'Himmel' (ISS, Polarlicht, Mond, Sterne, Planeten, Flugzeuge); zusätzlich sucht ELMO bei jeder Frage passende Entitäten über Wörter ab 3 Buchstaben im Namen (z. B. 'ISS') – Lücke 'Wann kommt die ISS wieder'.
// elmo-fragen-card v2.5 (17.12.2026): Wetter-Fragen ohne Regel-Bezug (z. B. 'Ist es windig?') ohne Doku/Verlauf, dafür die Wetterstation-Werte – schneller und kleiner; Zeitlimit 45 s je Versuch; jede unbeantwortete Frage (Fehler, leer, unsicher, Zeitlimit) landet automatisch in todo.elmo_lucken.
// elmo-fragen-card v2.4 (17.12.2026): Bereichs-Entitäten sortiert (Sensoren zuerst), Zugriffs-Helfer/Automationen/Skripte/Buttons raus, bis 120 statt 60 – vorher fielen z. B. die Enyaq-Ladekosten hinten raus.
// elmo-fragen-card v2.3 (17.12.2026): Wetter-Fragen bekommen auch vergangene Außentemperaturen aus der HA-Statistik – 48 Stunden stündlich, 35 Tage (Min/Max/Mittel), 14 Monate (Min/Max/Mittel).
// elmo-fragen-card v2.2 (17.12.2026): Wetter-Fragen bekommen die Vorhersage von Weather Fusion AI mit (weather.get_forecasts: 7 Tage mit Höchst-/Tiefstwert, 12 Stunden) – vorher fehlte z. B. die Höchsttemperatur.
// elmo-fragen-card v2.1 (17.12.2026): Gemini meldet oft 503 (überlastet) – bis zu 3 Versuche mit Pause, dabei Wechsel auf ai_task.google_ai_task_2; Fehlertext nennt Überlastung.
// elmo-fragen-card v2.0 (17.12.2026): Frage-Logik als gemeinsamer Baustein window.elmoFragen (auch fuer die ELMO-Karte, Option fragen: true). 'Frag dein Haus': Bereich wird an Stichworten erkannt (Wetter, Sauna, Enyaq, Energie/Wasser, Haus) – nur passende Werte gehen an Gemini, ohne Treffer eine kurze Haus-Uebersicht. Plan-Fragen ('wann laeuft …'): passende Geraete per Name, dazu Zeitplaene und – nur fuer Admins – die Ausloeser der Automationen, die das Geraet schalten.
// elmo-fragen-card v1.2 (17.12.2026): 'Lücke merken' unter jeder Antwort – schreibt Frage + Antwort in todo.elmo_lucken (Doku gezielt ergänzen); bei 'nicht sicher' hervorgehoben.
// elmo-fragen-card v1.1 (17.12.2026): ELMO bekommt zusaetzlich den Aenderungsverlauf (Kopfkommentare) von ELMO-Karte und Wetter-Kamera aus dem Repo – dort stehen Regeln, die nicht in der Doku sind (z. B. Frost-Hausbild); Doku hat Vorrang, im Verlauf gilt der neueste Eintrag.
// elmo-fragen-card v1.0 (17.12.2026): Fragen an ELMO im Admin-Portal – Gemini (ai_task) bekommt die Wetter-Regeln aus docs/wetter-projekt.md und die Live-Werte der dort genannten Entitäten; Antwort mit Quellen-Chips, erscheint Wort für Wort aus Unschärfe.
// Konfiguration: entity (ai_task, Standard ai_task.google_ai_task), vorschlaege: [Fragen], luecken (todo-Liste, leer = aus).
(() => {
  const TAG = 'elmo-fragen-card';
  const RAW = 'https://raw.githubusercontent.com/Maddin1684/ha-cards/main/';
  const AI = 'ai_task.google_ai_task';
  const VORSCHLAEGE = ['Warum zeigt ELMO gerade dieses Hausbild?', 'Wann läuft heute die Zirkulation?', 'Ist noch ein Fenster offen?', 'Was hat das Laden diesen Monat gekostet?'];
  const ATTR_WEG = new Set(['friendly_name', 'icon', 'entity_picture', 'supported_features', 'attribution', 'device_class', 'state_class', 'unit_of_measurement', 'forecast', 'entity_id', 'options', 'editable', 'id', 'min', 'max', 'step', 'mode', 'pattern', 'initial', 'restored', 'color_modes', 'supported_color_modes', 'effect_list', 'min_mireds', 'max_mireds', 'min_color_temp_kelvin', 'max_color_temp_kelvin', 'hs_color', 'xy_color', 'rgb_color']);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const zeit = (iso) => { try { return iso ? new Date(iso).toLocaleString('de-DE', { weekday: 'short', day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }) : '–'; } catch (e) { return ''; } };

  // ---------- Bereiche (Stichworte -> Entitaeten) ----------
  const BEREICHE = {
    wetter: { w: /gestern|letzte woche|letzten|vorjahr|letztes jahr|november|oktober|kältest|wärmst|durchschnitt|höchst|tiefst|vorhersage|morgen|wochenende|wie warm|wie kalt|wetter|elmo|hausbild|haus ?bild|radar|regen|schnee|eisregen|frost|reif|wolke|bewölk|sonne|sonnig|teilweise|nebel|wind|böe|gewitter|blitz|temperatur|grad|kalt|warm|mond|stern|polarlicht|wettertext|satz|kamera.?check|niederschlag|glätte|glatt|nowcast|fusion|kalibrier/i },
    sauna: { w: /sauna|aufguss|aufgüss|gang|gänge|saunier/i, e: /sauna|aufguss/i },
    enyaq: { w: /enyaq|auto|laden|ladung|lade|akku|reichweite|km|kilometer|leasing|wallbox|vorheiz|vorklima|skoda|škoda/i, e: /enyaq|wallbox|skoda/i },
    energie: { w: /strom|solar|energie|bezug|netz|einspeis|verbrauch|kwh|watt|solarbank|balkon|wasser|liter|dusch|wasch|trockner|kosten|€|euro/i, e: /strom|solar|solarbank|balkonkraftwerk|bezug|einspeis|wasser|flowiq|wasch|trockner|energie|verbrauch/i },
    himmel: { w: /\biss\b|raumstation|polarlicht|aurora|mond|stern|planet|sternschnuppe|flugzeug|satellit|himmel|sonnenauf|sonnenunter|dämmerung|goldene stunde/i, e: /\biss\b|_iss_|space_station|polarlicht|aurora|moon|mond|astro|planet|sun\.sun|flightradar|sonnen(auf|unter)/i },
    haus: { w: /fenster|tür|tuer|offen|licht|lampe|kerze|rollo|heim|zu hause|zuhause|unterwegs|person|ramona|sabine|martin|emilian|alarm|müll|tonne|heizung|zirkulation|warmwasser|sauger|robot/i },
  };
  const PLAN = /\bwann\b|plan|zeitplan|automati|schaltet|läuft|laeuft|startet|uhrzeit/i;
  const ENTWEDER = ['light', 'switch', 'cover', 'climate', 'fan', 'input_boolean', 'media_player', 'vacuum', 'lock', 'schedule', 'water_heater', 'humidifier', 'valve'];

  const cache = {};
  async function holen(url, min) {
    const c = cache[url]; if (c && Date.now() - c.t < (min || 30) * 60000) return c.v;
    try { const res = await fetch(url + '?t=' + Math.floor(Date.now() / 300000), { cache: 'no-store' }); if (res.ok) { cache[url] = { t: Date.now(), v: await res.text() }; } } catch (e) {}
    return (cache[url] || {}).v || '';
  }
  async function verlauf() {
    const teile = await Promise.all([['ELMO-Karte', 'cards/elmo-wetter-card.js'], ['Wetter-Kamera', 'cards/elmo-sonnen-cam-card.js']].map(async ([n, p]) => {
      const t = await holen(RAW + p); const z = [];
      for (const l of t.split('\n')) { if (!l.startsWith('//')) break; if (/elmo-wetter-ipad/.test(l)) continue; z.push(l.replace(/^\/\/\s*/, '')); }
      return z.length ? `### ${n} (neueste oben)\n${z.join('\n')}` : ''; }));
    return teile.filter(Boolean).join('\n\n');
  }

  function zeile(S, id) {
    const s = S[id]; if (!s) return '';
    const a = {}; Object.keys(s.attributes || {}).forEach((k) => { if (!ATTR_WEG.has(k)) a[k] = s.attributes[k]; });
    let at = Object.keys(a).length ? JSON.stringify(a) : ''; if (at.length > 300) at = at.slice(0, 300) + '…';
    const n = (s.attributes || {}).friendly_name, u = (s.attributes || {}).unit_of_measurement;
    return `${id}${n ? ' („' + n + '“)' : ''} = ${String(s.state).slice(0, 250)}${u ? ' ' + u : ''}${at ? ' | ' + at : ''} | seit ${zeit(s.last_changed)}`;
  }
  const RANG = { sensor: 0, binary_sensor: 1, climate: 2, device_tracker: 2, counter: 3, input_number: 4, input_datetime: 4, input_select: 5, input_boolean: 5, switch: 6, select: 7, number: 8 };
  const passt = (S, re) => Object.keys(S).filter((id) => { const d = id.split('.')[0];
    if (/^(automation|script|button|update|image|event|scene|input_button|input_text)$/.test(d) || /zugriff_|_offset$|_restzeit_start/.test(id)) return false;
    if (S[id].state === 'unavailable') return false;
    return re.test(id) || re.test(String((S[id].attributes || {}).friendly_name || '')); })
    .sort((a, b) => (RANG[a.split('.')[0]] ?? 9) - (RANG[b.split('.')[0]] ?? 9));

  function hausIds(S) {
    const ids = [];
    Object.keys(S).forEach((id) => { const s = S[id], dc = (s.attributes || {}).device_class, d = id.split('.')[0];
      if (d === 'binary_sensor' && ['door', 'window', 'opening', 'garage_door'].includes(dc)) ids.push(id);
      else if (d === 'person' || d === 'cover' || d === 'alarm_control_panel' || d === 'vacuum') ids.push(id);
      else if (d === 'light' && s.state === 'on') ids.push(id);
      else if (/zirkulation|heizung|warmwasser|puffer|abfall|muell|müll/i.test(id)) ids.push(id); });
    return ids;
  }
  function uebersicht(S) {
    const o = [], st = (id) => (S[id] || {}).state;
    const pers = Object.keys(S).filter((id) => id.startsWith('person.')).map((id) => `${(S[id].attributes || {}).friendly_name || id}: ${S[id].state}`);
    if (pers.length) o.push('Personen: ' + pers.join(', '));
    const offen = hausIds(S).filter((id) => id.startsWith('binary_sensor.') && S[id].state === 'on').map((id) => (S[id].attributes || {}).friendly_name || id);
    o.push('Offene Türen/Fenster: ' + (offen.length ? offen.join(', ') : 'keine'));
    const an = Object.keys(S).filter((id) => id.startsWith('light.') && S[id].state === 'on' && !(S[id].attributes || {}).entity_id).map((id) => (S[id].attributes || {}).friendly_name || id);
    o.push('Lichter an: ' + (an.length ? an.join(', ') : 'keine'));
    [['Außentemperatur', 'sensor.wohnen_wohnen_wohnen_aussen_temperature', '°C'], ['Niederschlagsart', 'sensor.niederschlagsart', ''], ['Enyaq Akku', 'sensor.enyaq_batterieladezustand', '%'], ['Enyaq Standort', 'device_tracker.enyaq', ''], ['Stromverbrauch', 'sensor.stromverbrauch', 'W']]
      .forEach(([n, id, u]) => { const v = st(id); if (v != null) o.push(`${n}: ${v}${u ? ' ' + u : ''}`); });
    return o.join('\n');
  }

  async function planDaten(H, frage) {
    const S = H.states, tok = (frage.toLowerCase().match(/[a-zäöüß]{4,}/g) || []).filter((t) => !/^(wann|heute|morgen|läuft|laeuft|schaltet|startet|geht|plan|zeitplan|wird|eigentlich|nach|abend|früh|automatisch|uhrzeit|mein|meine|unser|unsere|wieder|noch)$/.test(t));
    if (!tok.length) return '';
    const treffer = Object.keys(S).filter((id) => { const d = id.split('.')[0]; if (!ENTWEDER.includes(d) && d !== 'input_datetime' && d !== 'sensor') return false;
      const n = (id + ' ' + ((S[id].attributes || {}).friendly_name || '')).toLowerCase(); return tok.some((t) => n.includes(t)); });
    const geraete = treffer.filter((id) => ENTWEDER.includes(id.split('.')[0])).slice(0, 3);
    const z = treffer.slice(0, 20).map((id) => zeile(S, id));
    Object.keys(S).filter((id) => id.startsWith('schedule.') && !treffer.includes(id)).forEach((id) => { const n = (id + ' ' + ((S[id].attributes || {}).friendly_name || '')).toLowerCase(); if (tok.some((t) => n.includes(t))) z.push(zeile(S, id)); });
    if (H.user && H.user.is_admin) {
      for (const id of geraete) {
        try { const rel = await H.callWS({ type: 'search/related', item_type: 'entity', item_id: id });
          for (const a of (rel.automation || []).slice(0, 5)) {
            try { const c = await H.callWS({ type: 'automation/config', entity_id: a }); const cf = c && c.config ? c.config : c;
              let t = JSON.stringify({ alias: cf.alias, triggers: cf.triggers || cf.trigger, conditions: cf.conditions || cf.condition, actions: cf.actions || cf.action });
              if (t.length > 1800) t = t.slice(0, 1800) + '…';
              const as = S[a] || { attributes: {} };
              z.push(`AUTOMATION ${a} (${as.state === 'on' ? 'aktiv' : 'aus'}, zuletzt ausgelöst ${zeit(as.attributes.last_triggered)}) – betrifft ${id}: ${t}`); } catch (e) {} } } catch (e) {} }
    }
    return z.filter(Boolean).join('\n');
  }

  async function frag(H, frage, log, opt) {
    opt = opt || {};
    const S = H.states, bereiche = Object.keys(BEREICHE).filter((k) => BEREICHE[k].w.test(frage)), plan = PLAN.test(frage);
    const wetter = bereiche.includes('wetter') || (!bereiche.length && !plan);
    const WEG = /^(wann|wie|was|wer|wo|wieso|warum|weshalb|ist|sind|war|wird|werden|kommt|kommen|heute|morgen|gestern|noch|wieder|schon|der|die|das|den|dem|ein|eine|einen|und|oder|mit|bei|von|für|auf|aus|nach|vor|mal|gerade|jetzt|eigentlich|denn|mein|meine|unser|unsere|es|er|sie|ich|du|wir|hat|haben|gibt|geht|läuft|viel|viele|lange|letzte|letzten|diesen|dieser|monat|woche|tag|tage|uhr)$/i;
    const tok3 = (frage.toLowerCase().match(/[a-zäöüß0-9]{3,}/g) || []).filter((t) => !WEG.test(t));
    const ids = new Set(), teile = [];
    let doku = '', vl = '';
    const regel = /warum|wieso|weshalb|regel|wann (zeigt|kommt|steht|wird)|hausbild|haus ?bild|wettertext|satz|elmo|radar|kamera|kalibrier|schwelle|grenze|erkennt|einstuf|melde/i.test(frage);
    if (wetter) passt(S, /gw1100a|wetterstation|aussen|wind|böe|boe|regen|niederschlag|luftdruck|uv_|feucht|taupunkt|blitz|nowcast|sonnenklass|schneedecke|warnung|dwd/i).slice(0, 70).forEach((x) => ids.add(x));
    if (wetter && regel) {
      [doku, vl] = await Promise.all([holen(RAW + 'docs/wetter-projekt.md'), verlauf()]);
      ((doku + '\n' + vl).match(/\b(?:sensor|binary_sensor|input_[a-z]+|weather|sun|counter|switch)\.[a-z0-9_]+/g) || []).forEach((x) => ids.add(x));
    }
    if (wetter) {
      ['sensor.wetter_dashboard_text', 'sensor.niederschlagsart', 'sensor.sonnenklassifikation_heute', 'sensor.elmo_bewoelkungsgrad', 'weather.weather_fusion_ai_elm', 'sun.sun', 'sensor.wohnen_wohnen_wohnen_aussen_temperature', 'sensor.schneedecke'].forEach((x) => ids.add(x));
    }
    if (wetter) {
      try { const w = 'weather.weather_fusion_ai_elm';
        const [tg, st] = await Promise.all(['daily', 'hourly'].map((typ) => H.callWS({ type: 'call_service', domain: 'weather', service: 'get_forecasts', return_response: true, service_data: { type: typ }, target: { entity_id: w } })));
        const fc = (r) => ((r && r.response && r.response[w]) || {}).forecast || [];
        const tag = fc(tg).slice(0, 7).map((f) => `${new Date(f.datetime).toLocaleDateString('de-DE', { weekday: 'short', day: '2-digit', month: '2-digit' })}: ${f.condition}, Höchst ${f.temperature} °C, Tiefst ${f.templow != null ? f.templow + ' °C' : '–'}, Niederschlag ${f.precipitation ?? 0} mm (${f.precipitation_probability ?? '–'} %), Wind ${f.wind_speed ?? '–'} km/h`);
        const std = fc(st).slice(0, 12).map((f) => `${new Date(f.datetime).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' })}: ${f.condition}, ${f.temperature} °C, ${f.precipitation ?? 0} mm (${f.precipitation_probability ?? '–'} %)`);
        if (tag.length) teile.push('VORHERSAGE WEATHER FUSION AI – TAGE (erster Eintrag = heute):\n' + tag.join('\n'));
        if (std.length) teile.push('VORHERSAGE – NÄCHSTE STUNDEN:\n' + std.join('\n'));
      } catch (e) {}
    }
    if (wetter) {
      try { const id = 'sensor.wohnen_wohnen_wohnen_aussen_temperature', jetztMs = Date.now(), r1 = (x) => (x == null ? '–' : (Math.round(x * 10) / 10).toString().replace('.', ','));
        const stat = (period, ms, types) => H.callWS({ type: 'recorder/statistics_during_period', start_time: new Date(jetztMs - ms).toISOString(), statistic_ids: [id], period, types }).then((r) => (r && r[id]) || []);
        const [h, d, m] = await Promise.all([stat('hour', 48 * 3600e3, ['mean']), stat('day', 35 * 864e5, ['min', 'max', 'mean']), stat('month', 430 * 864e5, ['min', 'max', 'mean'])]);
        const tz = (ms, o) => new Date(ms).toLocaleString('de-DE', o);
        if (h.length) teile.push('AUSSENTEMPERATUR LETZTE 48 STUNDEN (Stundenmittel °C):\n' + h.map((x) => `${tz(x.start, { weekday: 'short', hour: '2-digit' })}h ${r1(x.mean)}`).join(' · '));
        if (d.length) teile.push('AUSSENTEMPERATUR LETZTE 35 TAGE (Tief / Hoch / Mittel °C, letzter Tag = heute bis jetzt):\n' + d.map((x) => `${tz(x.start, { weekday: 'short', day: '2-digit', month: '2-digit' })}: ${r1(x.min)} / ${r1(x.max)} / ${r1(x.mean)}`).join('\n'));
        if (m.length) teile.push('AUSSENTEMPERATUR LETZTE MONATE (Tief / Hoch / Mittel °C):\n' + m.map((x) => `${tz(x.start, { month: 'long', year: 'numeric' })}: ${r1(x.min)} / ${r1(x.max)} / ${r1(x.mean)}`).join('\n'));
      } catch (e) {}
    }
    ['sauna', 'enyaq', 'energie', 'himmel'].forEach((k) => { if (bereiche.includes(k)) passt(S, BEREICHE[k].e).slice(0, 120).forEach((x) => ids.add(x)); });
    if (tok3.length) Object.keys(S).filter((id) => { const d = id.split('.')[0]; if (/^(automation|script|button|update|image|event|scene|input_button)$/.test(d) || /zugriff_/.test(id) || S[id].state === 'unavailable') return false;
        const n = (id.replace(/[._]/g, ' ') + ' ' + ((S[id].attributes || {}).friendly_name || '')).toLowerCase(); return tok3.some((t) => new RegExp('(^|[^a-zäöüß])' + t.replace(/[^a-z0-9äöüß]/g, '')).test(n)); })
      .slice(0, 30).forEach((x) => ids.add(x));
    if (bereiche.includes('haus')) hausIds(S).slice(0, 80).forEach((x) => ids.add(x));
    if (bereiche.includes('sauna')) {
      try { const r = await H.callWS({ type: 'todo/item/list', entity_id: 'todo.sauna_tagebuch' }); const it = (r.items || []).slice(-40).map((i) => `${i.summary}: ${i.description || ''}`.slice(0, 220));
        if (it.length) teile.push('SAUNA-TAGEBUCH (Datum: Ablauf|Gänge|Aufgüsse|Saunazeit):\n' + it.join('\n')); } catch (e) {}
      try { const r = await H.callWS({ type: 'todo/item/list', entity_id: 'todo.sauna_aufgusse' }); const it = (r.items || []).map((i) => `${i.summary}: ${(i.description || '').slice(0, 120)}`);
        if (it.length) teile.push('AUFGÜSSE (Beschreibung enthält Zähler z = {Jahr: Anzahl}):\n' + it.join('\n')); } catch (e) {}
    }
    if (plan) { const p = await planDaten(H, frage); if (p) teile.push('PLÄNE UND GERÄTE ZUR FRAGE:\n' + p); }
    const werte = [...ids].map((id) => zeile(S, id)).filter(Boolean).join('\n');
    const jetzt = new Date().toLocaleString('de-DE', { weekday: 'long', day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
    const vorher = (log || []).slice(-3).map((x) => `Frage: ${x.q}\nAntwort: ${x.a}`).join('\n\n');
    const kurz = opt.kurz ? 'höchstens 2 kurze Sätze (max. 200 Zeichen)' : 'höchstens 4 Sätze';
    const prompt = `Du bist ELMO, die KI von Martins Home Assistant in Elm. ${H.user && H.user.name ? 'Es fragt: ' + H.user.name + '.' : ''} Du beantwortest Fragen zum Wetter-Projekt und zum Haus.

REGELN FÜR DEINE ANTWORT:
- Antworte auf Deutsch, per du, kurz und direkt: ${kurz}, keine Aufzählungen, kein Markdown.
- Stütze dich NUR auf die Angaben unten (Doku, Änderungsverlauf, Pläne, Live-Werte). Die Doku hat Vorrang; im Änderungsverlauf gilt bei Widersprüchen der neueste Eintrag. Erfinde nichts. Wenn es sich nicht sicher ableiten lässt, sag ehrlich: „Das kann ich nicht sicher sagen.“ und kurz, was fehlt.
- Bei „warum gerade …“ nenne Regel und die konkreten Werte, die gerade greifen. Bei Plan-Fragen nenne die Uhrzeiten von heute (Wochentag beachten) und ob die Automation aktiv ist.
- Zahlen mit Einheit, Uhrzeiten als „7:30 Uhr“. Keine Entitäts-IDs im Text, sondern sprechende Namen.
- Schreibe als allerletzte Zeile genau: QUELLEN: <1–3 kurze Stichworte, mit ; getrennt>

JETZT: ${jetzt}
${doku ? '\nDOKU (Wetter-Regeln):\n' + doku + '\n' : ''}${vl ? '\nÄNDERUNGSVERLAUF DER KARTEN:\n' + vl + '\n' : ''}${teile.length ? '\n' + teile.join('\n\n') + '\n' : ''}
${werte ? 'LIVE-WERTE (Entität („Name“) = Zustand | Attribute | seit):\n' + werte : 'HAUS-ÜBERSICHT:\n' + uebersicht(S)}
${vorher ? `\nBISHERIGES GESPRÄCH:\n${vorher}\n` : ''}
FRAGE: ${frage}`;
    const ents = [opt.entity || AI, AI + '_2'].filter((x, i, a) => a.indexOf(x) === i && H.states[x]);
    let res = null, fehler = null;
    for (let v = 0; v < 3 && !res; v++) {
      if (v) await new Promise((r) => setTimeout(r, v * 2500));
      try { res = await Promise.race([H.callWS({ type: 'call_service', domain: 'ai_task', service: 'generate_data', return_response: true,
        service_data: { task_name: 'ELMO fragen', entity_id: ents[v % ents.length] || AI, instructions: prompt } }), new Promise((_, rej) => setTimeout(() => rej(new Error('Zeitlimit 45 s')), 45000))]); }
      catch (e) { fehler = e; if (!/Zeitlimit|503|UNAVAILABLE|high demand|overload|problem getting a response|429|quota/i.test(String((e && (e.message || e.code)) || e))) throw e; }
    }
    if (!res) throw fehler;
    const d = res && res.response && res.response.data; let antwort = String(typeof d === 'string' ? d : JSON.stringify(d || '')).trim(), quellen = [];
    const m = antwort.match(/\n?\s*QUELLEN:\s*(.+)\s*$/i);
    if (m) { quellen = m[1].split(';').map((x) => x.trim()).filter(Boolean).slice(0, 3); antwort = antwort.slice(0, m.index).trim(); }
    antwort = antwort.replace(/\*\*/g, '').replace(/^#+\s*/gm, '');
    return { antwort, quellen, unsicher: /nicht sicher sagen|nicht ableiten/i.test(antwort) };
  }
  const fehlerText = (e) => { const msg = String((e && (e.message || e.code)) || e || ''); return /Zeitlimit/.test(msg) ? 'ELMO braucht gerade zu lange – bitte gleich noch einmal fragen.' : /503|UNAVAILABLE|high demand|problem getting a response/i.test(msg) ? 'Gemini ist gerade überlastet – bitte gleich noch einmal fragen.' : /quota|429|rate|resource/i.test(msg) ? 'Gemini-Limit erreicht – gleich noch einmal versuchen.' : 'ELMO ist gerade nicht erreichbar.'; };
  const woerter = (t, dly) => { let i = 0; return String(t).split(/(\s+)/).map((w) => /^\s+$/.test(w) ? w : `<span class="w" style="animation-delay:${(i++ * (dly || 0.035)).toFixed(3)}s">${esc(w)}</span>`).join(''); };
  async function merken(H, liste, x) {
    await H.callService('todo', 'add_item', { item: x.q.slice(0, 250), description: `${new Date().toLocaleString('de-DE', { dateStyle: 'short', timeStyle: 'short' })} · Antwort: ${x.a}${x.quellen && x.quellen.length ? ' · Quellen: ' + x.quellen.join('; ') : ''}` }, { entity_id: liste });
  }
  // v2.5: unbeantwortete Fragen automatisch sammeln (Fehler, leer, unsicher)
  // ---------- v3.0: lokaler Satz-Pool (ohne KI) ----------
  const L = {
    pick: (a) => a[Math.floor(Math.random() * a.length)],
    n: (H, id) => { const s = H.states[id]; const v = s ? parseFloat(s.state) : NaN; return isFinite(v) ? v : null; },
    s: (H, id) => { const s = H.states[id]; return s && !['unknown', 'unavailable'].includes(s.state) ? s.state : null; },
    a: (H, id, k) => ((H.states[id] || {}).attributes || {})[k],
    z: (v, d) => (v == null ? '–' : (Math.round(v * Math.pow(10, d || 0)) / Math.pow(10, d || 0)).toLocaleString('de-DE')),
    uhr: (iso) => { const d = new Date(iso); if (isNaN(d)) return ''; const h = new Date(), m = new Date(h); m.setDate(h.getDate() + 1);
      const t = d.toLocaleTimeString('de-DE', { hour: 'numeric', minute: '2-digit' }) + ' Uhr';
      if (d.toDateString() === h.toDateString()) return 'heute um ' + t; if (d.toDateString() === m.toDateString()) return 'morgen um ' + t;
      return 'am ' + d.toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'numeric' }) + ' um ' + t; },
    tag: (iso) => { const d = new Date(iso), h = new Date(), m = new Date(h); m.setDate(h.getDate() + 1); if (isNaN(d)) return '';
      if (d.toDateString() === h.toDateString()) return 'heute'; if (d.toDateString() === m.toDateString()) return 'morgen';
      return 'am ' + d.toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'numeric' }); },
    name: (H, id) => L.a(H, id, 'friendly_name') || id.split('.')[1].replace(/_/g, ' '),
    liste: (a) => a.length <= 1 ? (a[0] || '') : a.slice(0, -1).join(', ') + ' und ' + a[a.length - 1],
  };
  function mondOrt(grad) { const g = ((grad % 360) + 360) % 360;
    return g >= 50 && g < 80 ? 'hinter dem Ebertsberg' : g >= 80 && g < 105 ? 'über der Burg Brandenstein' : g >= 105 && g < 130 ? 'mit Blick Richtung Vollmerz' : g >= 130 && g < 170 ? 'über dem Neuberg'
      : g >= 170 && g < 190 ? 'mit Blick Richtung Herolz' : g >= 190 && g < 260 ? 'über dem Giebel' : g >= 260 && g < 280 ? 'mit Blick Richtung Schlüchtern' : g >= 280 && g < 330 ? 'über dem Weinberg'
      : g >= 330 && g < 340 ? 'mit Blick Richtung Distelrasen' : g >= 340 || g < 5 ? 'über dem Berghof' : g >= 5 && g < 25 ? 'mit Blick Richtung Breites Feld' : g >= 25 && g < 40 ? 'mit Blick Richtung Zementwerk' : 'über den Windrädern'; }
  const AUSSEN = 'sensor.wohnen_wohnen_wohnen_aussen_temperature', WETTER = 'weather.weather_fusion_ai_elm';
  const ZUSTAND = { 'clear-night': 'klar', cloudy: 'bewölkt', fog: 'neblig', hail: 'Hagel', lightning: 'Gewitter', 'lightning-rainy': 'Gewitter mit Regen', partlycloudy: 'teils bewölkt', pouring: 'Starkregen', rainy: 'Regen', snowy: 'Schnee', 'snowy-rainy': 'Schneeregen', sunny: 'sonnig', windy: 'windig', 'windy-variant': 'windig und bewölkt', exceptional: 'ungewöhnlich' };
  async function vorhersage(H, typ) {
    try { const r = await H.callWS({ type: 'call_service', domain: 'weather', service: 'get_forecasts', return_response: true, service_data: { type: typ }, target: { entity_id: WETTER } });
      return ((r && r.response && r.response[WETTER]) || {}).forecast || []; } catch (e) { return []; }
  }
  function tagIndex(q) {
    if (/übermorgen/.test(q)) return 2; if (/morgen/.test(q)) return 1;
    const wd = ['sonntag', 'montag', 'dienstag', 'mittwoch', 'donnerstag', 'freitag', 'samstag']; for (let i = 0; i < 7; i++) if (q.includes(wd[i])) { const d = (i - new Date().getDay() + 7) % 7; return d; }
    return 0;
  }
  // v3.5: Datum aus der Frage ('am 24.12.', 'Heiligabend', 'Silvester', Wochentag, morgen …) -> Mitternacht des Tages, sonst null
  function datumZiel(q) {
    const heute = new Date(); heute.setHours(0, 0, 0, 0); let d = null;
    const m = q.match(/(\d{1,2})\.\s?(\d{1,2})\.?/);
    if (m) d = new Date(heute.getFullYear(), +m[2] - 1, +m[1]);
    else if (/heiligabend|heilig abend/.test(q)) d = new Date(heute.getFullYear(), 11, 24);
    else if (/1\.? ?weihnachtstag|erste[nr]? weihnachtstag|weihnachten/.test(q)) d = new Date(heute.getFullYear(), 11, 25);
    else if (/2\.? ?weihnachtstag|zweite[nr]? weihnachtstag/.test(q)) d = new Date(heute.getFullYear(), 11, 26);
    else if (/silvester/.test(q)) d = new Date(heute.getFullYear(), 11, 31);
    else if (/neujahr/.test(q)) d = new Date(heute.getFullYear() + (heute.getMonth() === 0 && heute.getDate() === 1 ? 0 : 1), 0, 1);
    else if (/morgen|übermorgen|montag|dienstag|mittwoch|donnerstag|freitag|samstag|sonntag/.test(q)) { d = new Date(heute); d.setDate(d.getDate() + tagIndex(q)); }
    if (d && d < heute && (heute - d) > 60 * 86400000) d.setFullYear(d.getFullYear() + 1);   // z. B. im Dezember nach '3.1.' gefragt
    return d;
  }
  const tagGleich = (f, d) => { const x = new Date(f.datetime); return x.getFullYear() === d.getFullYear() && x.getMonth() === d.getMonth() && x.getDate() === d.getDate(); };
  const datumWort = (d) => { const h = new Date(); h.setHours(0, 0, 0, 0); const n = Math.round((d - h) / 86400000);
    return n === 0 ? 'Heute' : n === 1 ? 'Morgen' : n === 2 ? 'Übermorgen' : 'Am ' + d.toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'numeric' }); };
  const tagWort = (i, f) => i === 0 ? 'Heute' : i === 1 ? 'Morgen' : i === 2 ? 'Übermorgen' : 'Am ' + new Date(f.datetime).toLocaleDateString('de-DE', { weekday: 'long' });
  const PERSON = (H) => Object.keys(H.states).filter((id) => id.startsWith('person.'));
  const ORT = (s) => s === 'home' ? 'zu Hause' : s === 'not_home' ? 'unterwegs' : s;
  const LP_TAGE = ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag', 'Sonntag'];
  function spannen(arr, zeichen) { const r = []; let a = -1; for (let h = 0; h <= 24; h++) { const on = h < 24 && zeichen.includes(arr[h]); if (on && a < 0) a = h; if (!on && a >= 0) { r.push(`${a}–${h} Uhr`); a = -1; } } return r; }

  // v3.9: Statistik-Helfer und Planetenrechnung
  async function stat(H, ids, a, b, period, types) {
    try { return await H.callWS({ type: 'recorder/statistics_during_period', start_time: a.toISOString(), end_time: b.toISOString(), statistic_ids: ids, period, types }) || {}; } catch (e) { return {}; }
  }
  // letzte Nacht: 18 Uhr bis 7 Uhr (vor 7 Uhr morgens: die laufende Nacht bis jetzt)
  function letzteNacht() { const j = new Date(), b = new Date(j); if (j.getHours() < 7) b.setTime(j.getTime()); else b.setHours(7, 0, 0, 0); const a = new Date(b); a.setDate(a.getDate() - (j.getHours() < 7 && j.getHours() >= 0 ? 1 : 1)); a.setHours(18, 0, 0, 0); if (j.getHours() < 7) { a.setTime(new Date(j).setHours(0, 0, 0, 0)); a.setDate(a.getDate() - 1); a.setHours(18, 0, 0, 0); } return { a, b }; }
  // sichtbarer Ausschnitt des ELMO-Radars: von der Radar-Karte gemerkt (localStorage er_sicht), sonst aus Zoom/Höhe der Karte im Dashboard gerechnet
  async function radarSicht(H) {
    try { const v = JSON.parse(localStorage.getItem('er_sicht') || 'null'); if (v && v.n != null) return v; } catch (e) {}
    const k = await dashKarte(H, 'custom:elmo-radar-card'); if (!k || k.show_flights === false) return null;
    const lat = L.a(H, 'zone.home', 'latitude') ?? L.a(H, WETTER, 'latitude') ?? 50.358, lon = L.a(H, 'zone.home', 'longitude') ?? L.a(H, WETTER, 'longitude') ?? 9.558;
    const z = +k.zoom || 9.75, hPx = (+k.height || 420) / 2 + 40, wPx = Math.min(window.innerWidth || 400, 600) / 2 + 40, mpp = 156543.03 * Math.cos(lat * Math.PI / 180) / Math.pow(2, z);
    const dLat = hPx * mpp / 111320, dLng = wPx * mpp / (111320 * Math.cos(lat * Math.PI / 180));
    return { n: lat + dLat, s: lat - dLat, w: lon - dLng, e: lon + dLng, maxAlt: +k.flight_max_alt_m || 0, adsb: k.adsb_entity || '', pref: k.adsb_filter || '' };
  }
  // Sonnenhöhe (Näherung, ca. 0,5°) – für die goldene Stunde
  function sonnenHoehe(t, latG, lon) { const R = Math.PI / 180, d = t.getTime() / 864e5 + 2440587.5 - 2451545, g = (357.529 + 0.98560028 * d) * R, q = 280.459 + 0.98564736 * d;
    const l = (q + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g)) * R, e = (23.439 - 0.00000036 * d) * R, ra = Math.atan2(Math.cos(e) * Math.sin(l), Math.cos(l)) / R, dec = Math.asin(Math.sin(e) * Math.sin(l));
    const lst = ((280.46061837 + 360.98564736629 * d + lon) % 360 + 360) % 360, ha = (lst - ra) * R, lat = latG * R;
    return Math.asin(Math.sin(dec) * Math.sin(lat) + Math.cos(dec) * Math.cos(lat) * Math.cos(ha)) / R; }
  // wie im Wettertext (wetter_text_3_extras.jinja): JPL-Näherungsbahnelemente, Kepler, Genauigkeit ca. 1°
  const BAHN = { Erde: [1.00000261, 0.00000562, 0.01671123, -0.00004392, -0.00001531, -0.01294668, 100.46457166, 35999.37244981, 102.93768193, 0.32327364, 0, 0],
    Venus: [0.72333566, 0.0000039, 0.00677672, -0.00004107, 3.39467605, -0.0007889, 181.9790995, 58517.81538729, 131.60246718, 0.00268329, 76.67984255, -0.27769418],
    Jupiter: [5.202887, -0.00011607, 0.04838624, -0.00013253, 1.30439695, -0.00183714, 34.39644051, 3034.74612775, 14.72847983, 0.21252668, 100.47390909, 0.20469106],
    Saturn: [9.53667594, -0.0012506, 0.05386179, -0.00050991, 2.48599187, 0.00193609, 49.95424423, 1222.49362201, 92.59887831, -0.41897216, 113.66242448, -0.28867794],
    Mars: [1.52371034, 0.00001847, 0.0933941, 0.00007882, 1.84969142, -0.00813131, -4.55343205, 19140.30268499, -23.94362959, 0.44441088, 49.55953891, -0.29257343] };
  function planetenPos(t, latG, lon) {
    const R = Math.PI / 180, d = t.getTime() / 864e5 + 2440587.5 - 2451545, T = d / 36525, lst = ((280.46061837 + 360.98564736629 * d + lon) % 360 + 360) % 360, eps = 23.43928 * R, lat = latG * R;
    const pos = {}; for (const [n, e] of Object.entries(BAHN)) { const a = e[0] + e[1] * T, ex = e[2] + e[3] * T, inc = (e[4] + e[5] * T) * R, lm = e[6] + e[7] * T, peri = e[8] + e[9] * T, kn = (e[10] + e[11] * T) * R;
      const ma = (((lm - peri) % 360 + 360) % 360) * R; let E = ma; for (let i = 0; i < 8; i++) E -= (E - ex * Math.sin(E) - ma) / (1 - ex * Math.cos(E));
      const xp = a * (Math.cos(E) - ex), yp = a * Math.sqrt(1 - ex * ex) * Math.sin(E), om = peri * R - kn;
      pos[n] = [(Math.cos(om) * Math.cos(kn) - Math.sin(om) * Math.sin(kn) * Math.cos(inc)) * xp + (-Math.sin(om) * Math.cos(kn) - Math.cos(om) * Math.sin(kn) * Math.cos(inc)) * yp,
        (Math.cos(om) * Math.sin(kn) + Math.sin(om) * Math.cos(kn) * Math.cos(inc)) * xp + (-Math.sin(om) * Math.sin(kn) + Math.cos(om) * Math.cos(kn) * Math.cos(inc)) * yp,
        Math.sin(om) * Math.sin(inc) * xp + Math.cos(om) * Math.sin(inc) * yp]; }
    return ['Venus', 'Jupiter', 'Saturn', 'Mars'].map((n) => { const gx = pos[n][0] - pos.Erde[0], gy = pos[n][1] - pos.Erde[1], gz = pos[n][2] - pos.Erde[2];
      const qy = gy * Math.cos(eps) - gz * Math.sin(eps), qz = gy * Math.sin(eps) + gz * Math.cos(eps);
      const ra = ((Math.atan2(qy, gx) / R) % 360 + 360) % 360, dec = Math.atan2(qz, Math.sqrt(gx * gx + qy * qy)) / R, ha = (((lst - ra) % 360 + 360) % 360) * R, de = dec * R;
      const alt = Math.asin(Math.sin(de) * Math.sin(lat) + Math.cos(de) * Math.cos(lat) * Math.cos(ha)) / R;
      const az = ((Math.atan2(-Math.sin(ha) * Math.cos(de), Math.cos(lat) * Math.sin(de) - Math.sin(lat) * Math.cos(de) * Math.cos(ha)) / R) % 360 + 360) % 360;
      return { n, alt, az }; }); }

  const INTENTS = [
    // ---------- v3.9 (17.12.2026): Korrekturen nach den ersten echten Fragen ----------
    // Wasser-Rekord: Tag (bzw. heute die Stunde) mit dem höchsten Verbrauch – aus der Statistik der Wasseruhr (Ausreißer > 3000 L/Tag = Zählersprung, ignoriert)
    { id: 'wasser_rekord', re: /^(?=.*wasser)(?=.*(höchst|meist|größt|rekord|am meisten|spitze|max))/, f: async (H, q) => {
        const W = 'sensor.wasseruhr_liter', b = new Date(), a = new Date(b); a.setHours(0, 0, 0, 0); let wo = 'dieses Jahr', per = 'day';
        if (/heute/.test(q)) { per = 'hour'; wo = 'heute'; } else if (/woche/.test(q)) { a.setDate(a.getDate() - 6); wo = 'in den letzten 7 Tagen'; } else if (/monat/.test(q)) { a.setDate(1); wo = 'diesen Monat'; } else if (/gestern/.test(q)) { a.setDate(a.getDate() - 1); b.setTime(new Date(a).setHours(24)); per = 'hour'; wo = 'gestern'; } else a.setMonth(0, 1);
        const r = ((await stat(H, [W], a, b, per, ['change']))[W] || []).filter((x) => x.change != null && x.change >= 0 && x.change < (per === 'day' ? 3000 : 1000));
        if (!r.length) return null; const m = r.reduce((x, y) => (y.change > x.change ? y : x)), d = new Date(m.start), sum = r.reduce((x, y) => x + y.change, 0);
        if (per === 'hour') return { a: `Am meisten Wasser lief ${wo} von ${d.getHours()} bis ${d.getHours() + 1} Uhr: ${L.z(m.change, 0)} Liter (${wo} insgesamt ${L.z(sum, 0)} Liter).`, q: ['Wasseruhr', 'Statistik'] };
        return { a: `Der höchste Wasserverbrauch ${wo} war am ${d.toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'numeric' })} mit ${L.z(m.change, 0)} Litern. Im Schnitt sind es ${L.z(sum / r.length, 0)} Liter am Tag.`, q: ['Wasseruhr', 'Statistik'] }; } },
    // Wie lange noch bis …? (Weihnachten/Heiligabend/Silvester/Datum) – vorher landete das in der Wettervorhersage
    { id: 'countdown', re: /wie (lange|viele tage) (noch )?bis|tage (noch )?bis|wann ist (heilig ?abend|weihnachten|silvester|neujahr)/, f: (H, q) => {
        const d = datumZiel(q.replace(/weihnachten/, 'heiligabend')); if (!d) return null; const h = new Date(); h.setHours(0, 0, 0, 0); const n = Math.round((d - h) / 864e5);
        const wort = /heilig|weihnacht/.test(q) ? 'Heiligabend' : /silvester/.test(q) ? 'Silvester' : /neujahr/.test(q) ? 'Neujahr' : 'zum ' + d.toLocaleDateString('de-DE', { day: 'numeric', month: 'numeric' });
        const wt = d.toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'numeric' });
        if (n < 0) return null; const ziel = wort.replace(/^zum /, 'zum ');
        return { a: n === 0 ? `${wort.startsWith('zum ') ? 'Das ist heute' : 'Heute ist ' + wort}!` : n === 1 ? `Morgen ist ${wort.startsWith('zum ') ? 'es so weit' : wort} (${wt}).` : `Bis ${ziel} sind es noch ${n} Tage – ${wt}.`, q: ['Kalender'] }; } },
    // Rückblick auf die letzte Nacht ('Wie kalt war es heute Nacht?', 'Wie war die Nacht?') – vorher kam die Vorhersage für die kommende Nacht
    { id: 'nacht_rueck', re: /(war|wurde|gab es|hatte es|hat es|ging es).*\b(letzte|vergangene|heute) nacht\b|\b(letzte|vergangene) nacht\b|wie war die nacht|\bnachts? (war|wurde)\b/, f: async (H, q) => {
        if (/schnee|schneit|geschneit/.test(q)) return null;
        const { a, b } = letzteNacht(); const T = { ...(await stat(H, [AUSSEN], a, b, 'hour', ['min'])), ...(await stat(H, ['sensor.gw1100a_v2_2_5_daily_rain_rate'], a, b, 'hour', ['change'])) };
        const t = (T[AUSSEN] || []).filter((x) => x.min != null); if (!t.length) return null;
        let tief = t[0]; t.forEach((x) => { if (x.min < tief.min) tief = x; });
        const regen = (T['sensor.gw1100a_v2_2_5_daily_rain_rate'] || []).reduce((x, y) => x + Math.max(0, y.change || 0), 0);   // Regenzähler: Summe der stündlichen Zunahme
        const um = new Date(tief.start).getHours();
        let s = `Letzte Nacht ging es runter auf ${L.z(tief.min, 1)} °C (gegen ${um} Uhr).`;
        s += regen >= 0.3 ? ` Es hat ${L.z(regen, 1)} mm geregnet.` : ' Es blieb trocken.';
        if (tief.min <= 0) s += ' Es gab Frost.';
        return { a: s, q: ['Wetterstation', 'Statistik'], k: window.nachtbericht ? 'nachtbericht' : '' }; } },
    // Schnee am Boden / hat es geschneit – vorher antwortete der Regen-Satz 'Gerade ist es trocken'
    { id: 'schnee_liegt', re: /liegt (noch |da |draußen |bei uns )?schnee|schneedecke|wie (viel|hoch) (liegt )?(der )?schnee|geschneit|schnee liegt/, f: (H, q) => {
        const sd = L.s(H, 'sensor.schneedecke'), be = L.s(H, 'input_datetime.schneefall_beginn'), en = L.s(H, 'input_datetime.schneefall_ende'), art = L.s(H, 'sensor.niederschlagsart');
        const jetzt = art && /schnee/i.test(art); const liegt = sd && sd !== 'keine';
        const B = be ? new Date(be.replace(' ', 'T')) : null, E = en ? new Date(en.replace(' ', 'T')) : null;
        const zuletzt = B && E && !isNaN(E) ? (B.toDateString() === E.toDateString() ? `am ${B.toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'numeric' })} von ${B.getHours()}:${String(B.getMinutes()).padStart(2, '0')} bis ${E.getHours()}:${String(E.getMinutes()).padStart(2, '0')} Uhr` : `vom ${B.toLocaleDateString('de-DE', { day: 'numeric', month: 'numeric' })} bis ${E.toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'numeric' })}`) : '';
        if (/geschneit/.test(q)) { const { a, b } = /nacht/.test(q) ? letzteNacht() : { a: new Date(new Date().setHours(0, 0, 0, 0)), b: new Date() };
          const ja = jetzt || (B && E && E >= a && B <= b);
          return { a: ja ? `Ja, ${jetzt ? 'es schneit gerade' : 'es hat ' + zuletzt + ' geschneit'}.` + (liegt ? ` Schneedecke: ${sd}.` : '') : `Nein, ${/nacht/.test(q) ? 'letzte Nacht' : 'heute'} hat es nicht geschneit.` + (zuletzt ? ` Zuletzt geschneit hat es ${zuletzt}.` : ''), q: ['Schneefall', 'Schneedecke'] }; }
        return { a: liegt ? `Ja, draußen liegt Schnee: ${sd}.` + (jetzt ? ' Und es schneit gerade.' : '') : `Nein, gerade liegt kein Schnee.` + (jetzt ? ' Es schneit aber gerade.' : zuletzt ? ` Zuletzt geschneit hat es ${zuletzt}.` : ''), q: ['Schneedecke'] }; } },
    // Wetter an einem bestimmten Tag/Wochenende mit Thema (Regen, Wind, Sonne, Temperatur) – vorher z. B. 'Wird es morgen regnen?' nicht verstanden, 'Wind morgen' = Wind jetzt
    { id: 'tag_frage', re: /wetter|regen|regnen|regnet|schnee|schneien|schneit|wind|windig|sturm|stürm|sonne|sonnig|bewölkt|warm|kalt|temperatur|grad|frost|nass|schirm/, f: async (H, q) => {
        if (/nacht|abend|gestern|vortag|war es|war das/.test(q)) return null;
        const we = /wochenende/.test(q), d = we ? null : datumZiel(q); if (!we && !d) return null;
        const fc = await vorhersage(H, 'daily'); if (!fc.length) return null;
        let tage = [];
        if (we) { const h = new Date(); h.setHours(0, 0, 0, 0); for (let i = 0; i < 8 && tage.length < 2; i++) { const x = new Date(h); x.setDate(h.getDate() + i); if (x.getDay() === 6 || (x.getDay() === 0)) tage.push(x); } }
        else tage = [d];
        const teile = []; for (const t of tage) { const f = fc.find((x) => tagGleich(x, t));
          if (!f) { const h = new Date(); h.setHours(0, 0, 0, 0); if (t < h) return null; const last = new Date(fc[fc.length - 1].datetime);
            teile.push(`${datumWort(t)}: so weit reicht meine Vorhersage noch nicht (sie geht bis ${last.toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'numeric' })})`); continue; }
          const w = we ? t.toLocaleDateString('de-DE', { weekday: 'long' }) : datumWort(t), zu = ZUSTAND[f.condition] || f.condition, p = f.precipitation || 0, pp = f.precipitation_probability ?? 0;
          if (/regen|regnen|regnet|nass|schirm/.test(q)) teile.push(p >= 0.5 || pp >= 50 ? `${w} wird es regnen – etwa ${L.z(p, 1)} mm (${pp} %)` : p > 0 || pp >= 20 ? `${w} ist etwas Regen möglich (${L.z(p, 1)} mm, ${pp} %)` : `${w} bleibt es trocken`);
          else if (/schnee|schneien|schneit/.test(q)) teile.push(/snow/.test(f.condition) ? `${w} soll es schneien (${L.z(f.templow, 0)} bis ${L.z(f.temperature, 0)} °C)` : `${w} ist kein Schnee vorhergesagt (${L.z(f.templow, 0)} bis ${L.z(f.temperature, 0)} °C, ${zu})`);
          else if (/wind|sturm|stürm/.test(q)) { const v = f.wind_speed; teile.push(v == null ? `${w}: keine Windangabe` : `${w} ${v < 6 ? 'kaum Wind' : v < 20 ? 'leichter Wind' : v < 39 ? 'windig' : 'stürmisch'}, im Mittel ${L.z(v, 0)} km/h`); }
          else if (/sonne|sonnig|bewölkt/.test(q)) teile.push(`${w}: ${zu}`);
          else if (/warm|kalt|temperatur|grad|frost/.test(q)) teile.push(`${w} ${L.z(f.templow, 0)} bis ${L.z(f.temperature, 0)} °C, ${zu}` + (f.templow <= 0 ? ', nachts Frost' : ''));
          else teile.push(`${w}: ${zu}, ${L.z(f.templow, 0)} bis ${L.z(f.temperature, 0)} °C, Regen ${L.z(p, 1)} mm (${pp} %)`); }
        return teile.length && { a: teile.join('. ') + '.', q: ['Vorhersage Weather Fusion'] }; } },
    // Himmel jetzt: Sonne/Wolken/Sterne – gleiche Skala wie ELMO (sonnig bis 30 %, teilweise bis 84 %, bewölkt ab 85 %)
    { id: 'himmel_jetzt', re: /scheint (gerade |jetzt |denn )?(die )?sonne|ist es (gerade |jetzt |denn )?(sonnig|bewölkt|bedeckt|klar|trüb|grau)|wie ist der himmel|wie hell|bewölkung|wolkendecke|wolken|sternenhimmel|sterne (zu )?sehen|klarer himmel|himmel klar/, f: (H, q) => { if (datumZiel(q) || /wochenende|gestern/.test(q)) return null;
        const w = L.n(H, 'sensor.elmo_bewoelkungsgrad') ?? L.a(H, WETTER, 'cloud_coverage'); if (w == null) return null;
        const nacht = L.s(H, 'sun.sun') === 'below_horizon', art = L.s(H, 'sensor.niederschlagsart'), nass = art && art !== 'trocken';
        const sonneFrage = /sonne|sonnig|hell/.test(q), auf = L.a(H, 'sun.sun', 'next_rising');
        let s = (nacht && sonneFrage ? `Die Sonne ist schon untergegangen${auf ? ' – sie geht ' + L.uhr(auf) + ' wieder auf' : ''}. ` : '') + (nacht ? (w <= 30 ? 'Der Himmel ist klar – die Sterne sind zu sehen' : w < 85 ? 'Teilweise bewölkt – zwischen den Wolken sind ein paar Sterne zu sehen' : 'Es ist bewölkt, Sterne sind nicht zu sehen')
          : (w <= 30 ? 'Ja, die Sonne scheint' : w < 85 ? 'Teilweise bewölkt – die Sonne kommt ab und zu durch' : 'Es ist bewölkt, die Sonne ist gerade nicht zu sehen'));
        s += ` (${L.z(w, 0)} % Bewölkung).`; if (nass) s += ` Dazu fällt ${art}.`;
        return { a: s, q: ['ELMO Bewölkungsgrad'] }; } },
    // Goldene Stunde: Sonne zwischen etwa -4° und +6° – golden wird es aber nur bei freier Sicht auf die Sonne
    { id: 'goldene_stunde', re: /goldene stunde|goldenes licht|blaue stunde/, f: async (H, q) => {
        const lat = L.a(H, WETTER, 'latitude') ?? 50.358, lon = L.a(H, WETTER, 'longitude') ?? 9.558, blau = /blaue/.test(q), lo = blau ? -6 : -4, hi = blau ? -4 : 6;
        const F = []; let a = null; const j = new Date(); for (let t = new Date(j.getTime() - 3600000); t < j.getTime() + 2 * 864e5; t = new Date(t.getTime() + 120000)) {
          const h = sonnenHoehe(t, lat, lon), drin = h >= lo && h <= hi; if (drin && !a) a = t; if (!drin && a) { F.push({ a, b: t }); a = null; } }
        const n = F.filter((f) => f.b > j).slice(0, 2); if (!n.length) return null;
        const uhr = (d) => `${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')}`, tag = (d) => L.tag(d.toISOString());
        const z = n.map((f) => `${f.a <= j ? 'gerade, noch bis ' + uhr(f.b) : tag(f.a) + ' ' + (f.a.getHours() < 12 ? 'früh' : 'abends') + ' von ' + uhr(f.a) + ' bis ' + uhr(f.b)} Uhr`);
        let s = `Die ${blau ? 'blaue' : 'goldene'} Stunde ist ${z.join(', danach ')}.`;
        if (!blau) { const w = L.n(H, 'sensor.elmo_bewoelkungsgrad'), heute = n[0].a.toDateString() === j.toDateString();
          if (heute && w != null && w >= 85 && L.s(H, 'sun.sun') === 'above_horizon') s += ' Bei der dichten Wolkendecke wird es aber kaum golden.'; }
        return { a: s, q: ['Sonnenstand'] }; } },
    // Flugzeuge über Elm (FlightRadar24 wie in der Radar-Karte)
    // Flugzeuge über Elm – nur die, die auch auf dem ELMO-Radar zu sehen sind (Ausschnitt + Höhenfilter + eigener ADS-B-Empfänger wie im Radar)
    { id: 'flugzeuge', re: /flugzeug|flieger|flüge|überflieg|hubschrauber|helikopter|helicopter|luftrettung/, f: async (H, q) => {
        const box = await radarSicht(H); if (!box) return null; const drin = (lat, lng, altFt) => lat != null && lng != null && lat <= box.n && lat >= box.s && lng >= box.w && lng <= box.e && !(box.maxAlt > 0 && altFt != null && altFt * 0.3048 > box.maxAlt);
        const home = [L.a(H, WETTER, 'latitude') ?? 50.358, L.a(H, WETTER, 'longitude') ?? 9.558], km = (lat, lng) => Math.hypot((lat - home[0]) * 111.32, (lng - home[1]) * 111.32 * Math.cos(home[0] * Math.PI / 180));
        const FR = (L.a(H, 'sensor.flightradar24_current_in_area', 'flights') || []).filter((f) => drin(f.latitude, f.longitude, f.altitude)).map((f) => Object.assign({}, f, { distance: km(f.latitude, f.longitude) }));
        const calls = new Set(), hexes = new Set(); FR.forEach((f) => { [f.callsign, f.flight_number].forEach((k) => k && calls.add(String(k).trim().toUpperCase())); if (f.aircraft_icao_24bit) hexes.add(String(f.aircraft_icao_24bit).toLowerCase()); });
        const pref = String(box.pref || '').split(',').map((x) => x.trim().toUpperCase()).filter(Boolean);
        const AD = (box.adsb ? L.a(H, box.adsb, 'aircraft') || [] : []).filter((a) => { const cs = String(a.flight || '').trim().toUpperCase(), hex = String(a.hex || '').toLowerCase(), alt = a.alt_baro === 'ground' ? 0 : (a.alt_baro ?? a.alt_geom);
          if (pref.length && (!cs || !pref.some((p) => cs.startsWith(p)))) return false; if ((cs && calls.has(cs)) || hexes.has(hex)) return false; if (a.seen_pos != null && a.seen_pos > 60) return false;
          if (FR.some((f) => Math.hypot((f.latitude - a.lat) * 111.32, (f.longitude - a.lon) * 111.32 * 0.64) < 3 && Math.abs((f.altitude || 0) - (alt || 0)) < 1200)) return false; return drin(a.lat, a.lon, alt); })
          .map((a) => ({ flight_number: String(a.flight || '').trim() || (a.r || String(a.hex || '').toUpperCase()), airline: a.desc || '', distance: km(a.lat, a.lon), altitude: a.alt_baro === 'ground' ? 0 : (a.alt_baro ?? a.alt_geom), aircraft_category: a.category === 'A7' || /^(CHX|CHRISTOPH|IBIS)/.test(String(a.flight || '').trim()) ? 'Helicopter' : '' }));
        const F = FR.concat(AD);
        if (!F.length) return { a: 'Auf dem Radar ist gerade kein Flugzeug zu sehen.', q: ['ELMO-Radar', 'FlightRadar24'] };
        const STADT = { Copenhagen: 'Kopenhagen', Gothenburg: 'Göteborg', Nice: 'Nizza', Warsaw: 'Warschau', Prague: 'Prag', Naples: 'Neapel', Milan: 'Mailand', Munich: 'München', Vienna: 'Wien', Rome: 'Rom', Brussels: 'Brüssel', Zurich: 'Zürich', Lisbon: 'Lissabon', Athens: 'Athen', Venice: 'Venedig', Cologne: 'Köln', Nuremberg: 'Nürnberg', Moscow: 'Moskau', Bucharest: 'Bukarest', Belgrade: 'Belgrad', Florence: 'Florenz', Seville: 'Sevilla', Cairo: 'Kairo', Antalya: 'Antalya', Istanbul: 'Istanbul', Frankfurt: 'Frankfurt' };
        const st = (c) => c ? (STADT[c] || c) : '';
        const N = F.slice().sort((x, y) => (x.distance ?? 999) - (y.distance ?? 999));
        if (/hubschrauber|helikopter|helicopter|luftrettung/.test(q)) { const Hs = N.filter((f) => /heli/i.test(f.aircraft_category || ''));
          return { a: Hs.length ? `Ja, ${Hs.map((f) => `${f.flight_number || f.callsign || 'ein Hubschrauber'}${f.airline ? ' (' + f.airline + ')' : ''} in ${L.z(f.distance, 0)} km Entfernung`).join(' und ')}.` : `Auf dem Radar ist gerade kein Hubschrauber – nur ${F.length === 1 ? 'ein Flugzeug' : F.length + ' Flugzeuge'}.`, q: ['FlightRadar24'] }; }
        const heli = F.filter((f) => /heli/i.test(f.aircraft_category || '')).length;
        const satz = (f) => { const wer = f.flight_number || f.callsign || 'ein Flug', firma = f.airline_short || f.airline || '', von = st(f.airport_origin_city), nach = st(f.airport_destination_city);
          return `${wer}${firma ? ' (' + firma + ')' : ''}${von || nach ? ' ' + (von || '?') + ' → ' + (nach || '?') : ''}, ${L.z(f.distance, 0)} km entfernt in ${L.z((f.altitude || 0) * 0.3048, -2)} m Höhe`; };
        let s = `Auf dem Radar ${F.length === 1 ? 'ist gerade 1 Flugzeug' : 'sind gerade ' + F.length + ' Flugzeuge'}${heli ? ' (davon ' + (heli === 1 ? 'ein Hubschrauber' : heli + ' Hubschrauber') + ')' : ''}. Am nächsten: ${satz(N[0])}.`;
        if (N[1]) s += ` Danach ${satz(N[1])}.`;
        return { a: s, q: ['FlightRadar24'] }; } },
    // Planeten – gleiche Rechnung wie der Sterne-Satz im Wettertext (JPL-Bahnelemente, sichtbar ab 8° Höhe, nur bei Dunkelheit)
    { id: 'planeten', re: /planet|venus|jupiter|saturn|\bmars\b|abendstern|morgenstern/, f: (H, q) => {
        const lat = L.a(H, 'zone.home', 'latitude') ?? L.a(H, WETTER, 'latitude') ?? 50.358, lon = L.a(H, 'zone.home', 'longitude') ?? L.a(H, WETTER, 'longitude') ?? 9.558;
        const jetzt = new Date(); let a, b; const dusk = L.a(H, 'sun.sun', 'next_dusk'), dawn = L.a(H, 'sun.sun', 'next_dawn');
        if (!dusk || !dawn) return null; const D1 = new Date(dusk), D2 = new Date(dawn);
        if (D2 < D1) { a = jetzt; b = D2; } else { a = D1; b = D2; }   // dunkel: jetzt bis Morgendämmerung, sonst die kommende Nacht
        const P = {}; for (let t = new Date(a); t <= b; t = new Date(t.getTime() + 15 * 60000)) { for (const p of planetenPos(t, lat, lon)) { if (p.alt < 8) continue;
          const x = P[p.n] || (P[p.n] = { n: p.n, von: t, bis: t, alt: 0, az: 0, jetzt: null }); x.bis = t; if (p.alt > x.alt) { x.alt = p.alt; x.az = p.az; } if (!x.jetzt) x.jetzt = p; } }
        const nacht = D2 < D1, wolken = L.n(H, 'sensor.elmo_bewoelkungsgrad'), nur = ['venus', 'jupiter', 'saturn', 'mars'].find((n) => new RegExp('\\b' + n + '\\b').test(q));
        const sicht = Object.values(P).filter((x) => !nur || x.n.toLowerCase() === nur).sort((x, y) => x.von - y.von);
        const uhr = (d) => { const m = Math.round((d.getHours() * 60 + d.getMinutes()) / 15) * 15; return `${Math.floor(m / 60) % 24}:${String(m % 60).padStart(2, '0')}`; };
        const NAME = (x) => x.n === 'Venus' ? (x.von.getHours() < 12 ? 'die Venus als Morgenstern' : 'die Venus als Abendstern') : x.n;
        const wann = nacht ? 'Heute Nacht' : 'In der kommenden Nacht';
        if (!sicht.length) return { a: nur ? `${nur.charAt(0).toUpperCase() + nur.slice(1)} steht ${wann.toLowerCase()} nicht hoch genug über Elm.` : `${wann} steht keiner der hellen Planeten (Venus, Mars, Jupiter, Saturn) hoch genug über Elm.`, q: ['Planetenrechnung'] };
        const z = sicht.map((x) => { const jetztDa = nacht && x.von <= new Date(jetzt.getTime() + 15 * 60000), az = jetztDa && x.jetzt ? x.jetzt.az : x.az;
          const ort = mondOrt(az).replace('hinter dem', 'über dem');
          return `${NAME(x)} ${jetztDa ? 'jetzt bis ca. ' + uhr(x.bis) : 'ca. ' + uhr(x.von) + '–' + uhr(x.bis)} Uhr, ${jetztDa ? '' : 'am höchsten '}${ort}`; });
        let s = `${wann} ${sicht.length === 1 ? 'zu sehen' : 'zu sehen'}: ${z.join('; ')}.`.replace(/^(.)/, (c) => c.toUpperCase());
        if (wolken != null && wolken >= 85) s += ' Gerade verdecken allerdings Wolken den Himmel.'; else if (wolken != null && wolken > 30) s += ' Zwischen den Wolken mit etwas Glück.';
        return { a: s, q: ['Planetenrechnung', 'ELMO Bewölkungsgrad'] }; } },
    // Vollmond/Neumond – vorher kam die Mondaufgang-Zeit
    { id: 'mond_termine', re: /vollmond|neumond|halbmond/, f: (H, q) => {
        const voll = L.s(H, 'sensor.astroweather_moon_next_full_moon'), neu = L.s(H, 'sensor.astroweather_moon_next_new_moon'), ph = L.s(H, 'sensor.mondphase_elm'), bl = L.a(H, 'sensor.mondphase_elm', 'beleuchtung');
        const fmt = (iso) => { const d = new Date(iso); const h = new Date(); h.setHours(0, 0, 0, 0); const n = Math.round((new Date(d).setHours(0, 0, 0, 0) - h) / 864e5);
          return `${n === 0 ? 'heute' : n === 1 ? 'morgen' : 'am ' + d.toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'numeric' })} um ${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')} Uhr` + (n > 1 ? ` (in ${n} Tagen)` : ''); };
        const t = /neumond/.test(q) ? (neu && `Der nächste Neumond ist ${fmt(neu)}.`) : (voll && `Der nächste Vollmond ist ${fmt(voll)}.`); if (!t) return null;
        return { a: t + (ph ? ` Gerade: ${ph}${bl != null ? ', zu ' + L.z(bl, 0) + ' % beleuchtet' : ''}.` : ''), q: ['Mondphase'] }; } },
    // Letzte Ladung / Kosten pro Ladung – vorher kamen die Monatskosten bzw. keine Antwort
    { id: 'ladung_letzte', re: /letzte (ladung|laden|ladevorgang)|zuletzt (geladen|laden|an der wallbox)|wann (wurde|habe ich|hab ich|hat|haben wir)\b.*geladen|wann war .*ladung|(kostet|kostete) (eine|die|so eine) ladung|pro ladung/, f: (H, q) => {
        const k = L.n(H, 'sensor.enyaq_ladekosten_letzte_ladung'), d = L.s(H, 'sensor.enyaq_datum_letzte_ladung'), du = L.s(H, 'sensor.enyaq_dauer_letzte_ladung');
        const m = L.n(H, 'sensor.enyaq_ladekosten_monat'), n = L.n(H, 'sensor.enyaq_ladevorgange_monat'); if (k == null && !d) return null;
        let s = `Zuletzt geladen ${d ? 'am ' + d.replace(/\.\d\d$/, '.') : ''}${du ? ' (' + du.replace('Std', 'Std.').replace('Min', 'Min.') + ')' : ''}${k != null ? ', das hat ' + L.z(k, 2) + ' € gekostet' : ''}.`;
        if (/eine ladung|pro ladung|so eine/.test(q) && m != null && n) s += ` Im Schnitt diesen Monat ${L.z(m / n, 2)} € pro Ladung.`;
        return { a: s, q: ['Enyaq Ladekosten'] }; } },
    // Wann hat es zuletzt geregnet? – Regenmesser (Tagessumme, stündliche Statistik der letzten 30 Tage)
    { id: 'regen_zuletzt', re: /(wann|wie lange).*(zuletzt|letzte[nms]? mal|nicht mehr) (geregnet|regen)|wann (war|gab es) (der )?letzte[nrs]? regen|letzter regen|seit wann (ist es )?trocken|wie lange (schon )?(nicht mehr geregnet|trocken)/, f: async (H) => {
        const RG = 'sensor.gw1100a_v2_2_5_daily_rain_rate', art = L.s(H, 'sensor.niederschlagsart');
        if (art && art !== 'trocken') return { a: `Gerade fällt ${art}.`, q: ['Wetterstation'] };
        const b = new Date(), a = new Date(b.getTime() - 30 * 864e5), r = ((await stat(H, [RG], a, b, 'hour', ['change']))[RG] || []).filter((x) => x.change != null);   // Regenzähler: stündliche Zunahme
        if (!r.length) return null; let letzte = null; const tagSumme = {};
        r.forEach((x) => { const k = new Date(x.start).toDateString(); if (x.change > 0) tagSumme[k] = (tagSumme[k] || 0) + x.change; if (x.change >= 0.1) letzte = x; });
        if (!letzte) return { a: 'In den letzten 30 Tagen hat es nicht geregnet.', q: ['Wetterstation', 'Statistik'] };
        // ganzes Regenereignis: Regenstunden mit Lücken bis 3 Std. zusammenfassen
        let k = r.indexOf(letzte), anf = letzte, summe = 0, luecke = 0; for (let m = k; m >= 0; m--) { if (r[m].change > 0) { summe += r[m].change; anf = r[m]; luecke = 0; } else if (++luecke > 3) break; }
        const e = new Date(letzte.start + 3600000), A = new Date(anf.start), std = (b - e) / 3600000, uhr = (d) => `${d.getHours()} Uhr`;
        const tagw = (d, z) => { const h = new Date(); h.setHours(0, 0, 0, 0); const n = Math.round((h - new Date(d).setHours(0, 0, 0, 0)) / 864e5); return n === 0 ? 'heute' : n === 1 ? 'gestern' : n === 2 ? 'vorgestern' : (z ? '' : 'am ') + d.toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'numeric' }); };
        const zeit = A.toDateString() === e.toDateString() || (e.getHours() === 0 && e - A <= 864e5) ? `${tagw(A)} von ${uhr(A)} bis ${uhr(e)}` : `von ${tagw(A, 1)} ${uhr(A)} bis ${tagw(e, 1)} ${uhr(e)}`;
        const tage = Math.floor(std / 24);
        return { a: std < 1 ? `Gerade eben hat es noch geregnet (zusammen ${L.z(summe, 1)} mm).` : `Zuletzt geregnet hat es ${zeit} – zusammen ${L.z(summe, 1)} mm.` + (tage >= 1 ? ` Seitdem ist es ${std / 24 - tage > 0.5 ? 'fast ' + (tage + 1) + ' Tage' : tage === 1 ? 'einen Tag' : tage + ' Tage'} trocken.` : ''), q: ['Wetterstation', 'Statistik'] }; } },
    // Regenmenge heute (auch 0 mm) – vorher fehlte die Menge, wenn es trocken war
    { id: 'regen_menge', re: /wie viel (hat es )?(heute )?(geregnet|regen)|regenmenge|niederschlagsmenge|wie nass war/, f: (H, q) => {
        if (/gestern/.test(q)) return null; const t = L.n(H, 'sensor.gw1100a_v2_2_5_daily_rain_rate'), w = L.n(H, 'sensor.gw1100a_v2_2_5_weekly_rain_rate'), m = L.n(H, 'sensor.gw1100a_v2_2_5_monthly_rain_rate'); if (t == null) return null;
        return { a: (t > 0 ? `Heute sind bisher ${L.z(t, 1)} mm Regen gefallen.` : 'Heute hat es noch nicht geregnet.') + (w != null ? ` Diese Woche ${L.z(w, 1)} mm` + (m != null ? `, im Dezember ${L.z(m, 1)} mm.`.replace('Dezember', new Date().toLocaleDateString('de-DE', { month: 'long' })) : '.') : ''), q: ['Wetterstation'] }; } },
    // Kommt Regen / brauche ich einen Schirm – Uhrzeiten nur aus dem Nowcast (der Stundenvorhersage traut ELMO dafür nicht)
    { id: 'regen_bald', re: /schirm|regnet es (gleich|bald|nachher|später|heute noch|noch)|wird es (heute |gleich |bald |noch |nachher )*regnen|kommt (noch |heute )?regen|gibt es (heute |noch |gleich )*regen|wann (fängt|kommt) (es|der regen)|wann hört (der regen|es) auf|hört (der regen|es) (bald )?auf/, f: async (H, q) => {
        if (/morgen|übermorgen|wochenende|montag|dienstag|mittwoch|donnerstag|freitag|samstag|sonntag/.test(q)) return null;
        const art = L.s(H, 'sensor.niederschlagsart'), beg = L.s(H, 'sensor.niederschlag_beginn'), nass = art && art !== 'trocken', r = L.n(H, 'sensor.gw1100a_v2_2_5_rain_rate');
        const nc = beg && !/^kein/i.test(beg) ? beg.charAt(0).toUpperCase() + beg.slice(1) : '';
        if (nass) return { a: `Gerade fällt ${art}${r ? ` (${L.z(r, 1)} mm/h)` : ''}.` + (nc ? ` ${nc}.` : ' Wie lange noch, zeigt der Nowcast gerade nicht.') + (/schirm/.test(q) ? ' Also: Schirm mitnehmen!' : ''), q: ['Wetterstation', 'Nowcast'] };
        if (nc) return { a: `${nc}.` + (/schirm/.test(q) ? ' Ein Schirm ist eine gute Idee.' : ''), q: ['Nowcast'] };
        const fc = await vorhersage(H, 'daily'), f = fc.find((x) => tagGleich(x, new Date())), pp = f ? f.precipitation_probability ?? 0 : null;
        return { a: 'Gerade ist es trocken und laut Nowcast ist in nächster Zeit kein Regen in Sicht.' + (pp != null && pp >= 30 && new Date().getHours() < 18 ? ` Für heute insgesamt liegt die Regenwahrscheinlichkeit aber bei ${pp} %.` : '') + (/schirm/.test(q) ? (pp != null && pp >= 50 ? ' Ein Schirm schadet nicht.' : ' Den Schirm brauchst du nicht.') : ''), q: ['Nowcast', 'Vorhersage Weather Fusion'] }; } },
    // Glätte – Temperatur jetzt, Niederschlag, Schnee und der Tiefstwert der kommenden Nacht
    { id: 'glaette', re: /glatt|glätte|glatteis|rutschig|gefriert|überfr/, f: async (H) => {
        const t = L.n(H, AUSSEN), art = L.s(H, 'sensor.niederschlagsart'), sd = L.s(H, 'sensor.schneedecke'), nass = art && art !== 'trocken', schnee = sd && sd !== 'keine'; if (t == null) return null;
        const fc = await vorhersage(H, 'hourly'), bis = new Date(); bis.setHours(bis.getHours() < 7 ? 7 : 31, 0, 0, 0); const S = fc.filter((f) => new Date(f.datetime) <= bis); const tief = S.length ? Math.min(...S.map((f) => f.temperature)) : null;
        let s; if (/eisregen/i.test(art || '')) s = `Achtung: Es fällt Eisregen bei ${L.z(t, 1)} °C – es ist glatt!`;
        else if (t <= 1 && (nass || schnee)) s = `Ja, Glättegefahr: ${L.z(t, 1)} °C ${nass ? 'und es fällt ' + art : 'und Schnee am Boden'}.`;
        else if (t <= 1) s = `Bei ${L.z(t, 1)} °C kann es stellenweise glatt sein, vor allem auf Brücken und im Schatten.`;
        else s = `Gerade nicht: ${L.z(t, 1)} °C${nass ? ' und ' + art : ' und trocken'}.`;
        if (tief != null && t > 1) s += tief <= 0 ? ` In der Nacht geht es aber auf ${L.z(tief, 1)} °C runter – dann wird es glatt, wo es nass ist.` : tief <= 2 ? ` Nachts bis ${L.z(tief, 1)} °C – Bodenfrost ist möglich.` : ` Auch nachts bleibt es mit ${L.z(tief, 1)} °C frostfrei.`;
        return { a: s, q: ['Wetterstation', 'Vorhersage Weather Fusion'] }; } },
    { id: 'raumklima', re: /warm|kalt|temperatur|grad|feucht|raumklima|klima|wärmst|kältest|kühlst|trockenst|luft (im|in der|in)\b|raumluft/, f: async (H, q) => {
        const k = await dashKarte(H, 'custom:raumklima-karte-card'), R = (k && k.raeume) || []; if (!R.length) return null;
        // v3.8: Rangfolge – 'Welcher Raum ist am wärmsten/kältesten/feuchtesten/trockensten?' (nur mit Raum-Bezug, sonst Wetter)
        const rang = q.match(/wärmst|kältest|kühlst|feuchtest|trockenst/);
        if (rang && /raum|räum|zimmer|im haus|wo (im haus |drinnen )?ist es/.test(q)) {
          const feucht = /feucht|trocken/.test(rang[0]), hoch = /wärmst|feuchtest/.test(rang[0]);
          const W = R.map((r) => ({ n: r.name, v: L.n(H, feucht ? r.feuchte : r.temperatur) })).filter((x) => x.v != null).sort((a, b) => hoch ? b.v - a.v : a.v - b.v); if (!W.length) return null;
          const fmt = (x) => `${x.n} mit ${feucht ? L.z(x.v, 0) + ' %' : L.z(x.v, 1) + ' °C'}`, wort = { wärmst: 'Am wärmsten', kältest: 'Am kältesten', kühlst: 'Am kühlsten', feuchtest: 'Am feuchtesten', trockenst: 'Am trockensten' }[rang[0]];
          const gegen = W.length > 2 ? ` ${hoch ? (feucht ? 'Am trockensten' : 'Am kältesten') : (feucht ? 'Am feuchtesten' : 'Am wärmsten')}: ${fmt(W[W.length - 1])}.` : '';
          return { a: `${wort}: ${fmt(W[0])}` + (W[1] ? `, danach ${fmt(W[1])}.` : '.') + gegen, q: ['Raumklima'] }; }
        const syn = (n) => { const x = n.toLowerCase(); return [x, x.replace(/^wohnen$/, 'wohnzimmer'), x.replace(/^schlafen$/, 'schlafzimmer'), x.replace(/ og$| dg$| eg$/, '')]; };
        const mein = R.filter((r) => syn(r.name).some((w) => w && q.includes(w))); if (!mein.length && !/raumklima|alle räume|in den räumen|im haus/.test(q)) return null;
        const zeile = (r) => { const t = L.n(H, r.temperatur), f = L.n(H, r.feuchte); return `${r.name} ${t != null ? L.z(t, 1) + ' °C' : '–'}${f != null ? ', ' + L.z(f, 0) + ' %' : ''}`; };
        return { a: (mein.length ? mein : R).map(zeile).join(' · ') + '.', q: ['Raumklima'] }; } },
    { id: 'aufguss', re: /aufguss|aufgüss|duft/, f: async (H, q) => {
        try { const start = new Date(Date.now() - 60 * 864e5).toISOString(); const r = await H.callWS({ type: 'history/history_during_period', start_time: start, entity_ids: ['input_select.sauna_aufguss_hintergrund'], minimal_response: true, no_attributes: true });
          const z = (r['input_select.sauna_aufguss_hintergrund'] || []).map((x) => ({ s: x.s ?? x.state, t: new Date((x.lu ?? x.lc) ? (x.lu ?? x.lc) * 1000 : x.last_changed) })).filter((x) => x.s && !/^(kein aufguss|unknown|unavailable|)$/i.test(x.s));
          const l = z[z.length - 1]; if (!l) return { a: 'In den letzten 60 Tagen war kein Aufguss eingestellt.', q: ['Aufguss-Verlauf'] };
          return { a: `Der letzte Aufguss war ${l.s} (${l.t.toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'numeric' })}).`, q: ['Aufguss-Verlauf'] }; } catch (e) { return null; } } },
    { id: 'sauna_stat', re: /^(?=.*sauna)(?=.*(wie oft|wie viele|anzahl|jahr|20\d\d|höchst|max|heißest|heiss|heiß|gang))/, f: async (H, q) => {
        const id = 'sensor.saunatemp_sauna', jahr = (q.match(/20\d\d/) || [String(new Date().getFullYear())])[0];
        try { const r = await H.callWS({ type: 'recorder/statistics_during_period', start_time: new Date(`${jahr}-01-01T00:00:00`).toISOString(), end_time: new Date(`${+jahr + 1}-01-01T00:00:00`).toISOString(), statistic_ids: [id], period: 'day', types: ['max'] });
          const tage = (r[id] || []).filter((x) => x.max != null && x.max >= 60);
          if (/höchst|max|heißest|heiss|heiß|gang/.test(q)) { const l = tage[tage.length - 1]; if (!l) return { a: 'Dazu finde ich keine Sauna in der Statistik.', q: ['Sauna-Statistik'] };
            return { a: `Bei der letzten Sauna (${new Date(l.start).toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'numeric' })}) waren es höchstens ${L.z(l.max, 0)} °C.`, q: ['Sauna-Statistik'] }; }
          return { a: `${jahr} warst du an ${tage.length} Tag${tage.length === 1 ? '' : 'en'} in der Sauna.`, q: ['Sauna-Statistik (ab 60 °C)'] }; } catch (e) { return null; } } },
    { id: 'sauna', re: /sauna|aufguss|aufgüss|sauniert/, f: (H, q) => {
        const t = L.n(H, 'sensor.saunatemp_sauna'), st = L.s(H, 'sensor.sauna_aufheizzeit'), g = L.n(H, 'counter.sauna_gange_heute'), le = L.s(H, 'sensor.letzte_sauna'), au = L.s(H, 'input_select.sauna_aufguss_hintergrund');
        if (/letzt|wann war/.test(q) && le) return { a: `Die letzte Sauna war am ${le}.`, q: ['Sauna'] };
        const an = t != null && t >= 40;
        return { a: an ? `Die Sauna hat ${L.z(t, 0)} °C${st && !/aus/i.test(st) ? ` (${st})` : ''}${g ? `, heute ${g} ${g > 1 ? 'Gänge' : 'Gang'}` : ''}.` + (au && au !== 'Kein Aufguss' ? ` Aufguss: ${au}.` : '')
            : `Die Sauna ist aus (${L.z(t, 0)} °C).` + (le ? ` Zuletzt am ${le}.` : ''), q: ['Sauna'] }; } },
    { id: 'waesche', re: /waschmaschine|wäsche|waesche|trockner|wasch(gang|programm)/, f: (H, q) => {
        const geraete = /trockner/.test(q) ? [['Trockner', 'waschetrockner']] : /waschmaschine/.test(q) ? [['Waschmaschine', 'waschmaschine']] : [['Waschmaschine', 'waschmaschine'], ['Trockner', 'waschetrockner']];
        const t = geraete.map(([n, k]) => { const ph = L.s(H, `sensor.${k}_programmphase`), rest = L.n(H, `sensor.${k}_verbleibende_zeit`), ende = L.s(H, `sensor.${k}_ende`), pr = L.s(H, `sensor.${k}_programm`);
          if (!ph || ph === 'not_running' || !pr || pr === 'no_program') return `${n}: aus`;
          const PR = { cotton: 'Baumwolle', cottons: 'Baumwolle', minimum_iron: 'Pflegeleicht', delicates: 'Feinwäsche', woollens: 'Wolle', mix: 'Mix', express_20: 'Express 20', shirts: 'Hemden', jeans: 'Jeans', outerwear: 'Outdoor', eco_40_60: 'ECO 40-60', automatic_plus: 'Automatic plus', dark_garments: 'Dunkle Wäsche', sportswear: 'Sportwäsche', quick_power_wash: 'QuickPowerWash', cottons_hygiene: 'Baumwolle Hygiene', rinse: 'Spülen', drain_spin: 'Abpumpen/Schleudern', pillows: 'Kopfkissen' };
          return `${n} läuft${pr ? ' (' + (PR[pr] || pr.replace(/_/g, ' ')) + ')' : ''}` + (rest != null ? `, noch ${rest >= 60 ? Math.floor(rest / 60) + ' Std. ' : ''}${Math.round(rest % 60)} Min.` : '') + (ende && !isNaN(new Date(ende)) ? `, fertig ${L.uhr(ende)}` : ''); });
        const st = L.s(H, 'input_select.waschmaschine_waschestatus');
        return { a: t.join(' · ') + '.' + (st && st !== 'leer' && !/trockner/.test(q) ? ` Wäschestatus: ${st}.` : ''), q: ['Wäsche'] }; } },
    { id: 'rollos', re: /rollo|rolladen|rollladen|jalousie/, f: async (H) => {
        const k = await dashKarte(H, 'custom:rollo-karte-card'), E = (k && k.entities) || []; if (!E.length) return null;
        const z = E.map((e) => { const s = H.states[e.entity]; if (!s) return null; const p = (s.attributes || {}).current_position; return `${e.name || L.name(H, e.entity)} ${p != null ? (p >= 95 ? 'offen' : p <= 5 ? 'zu' : p + ' %') : s.state === 'open' ? 'offen' : 'zu'}`; }).filter(Boolean);
        return { a: z.join(' · ') + '.', q: ['Rollos'] }; } },
    { id: 'medien', re: /fernseh|\btv\b|läuft (im|auf)|musik|radio|sonos|toniebox|tonie|soundbar|lautsprecher/, f: async (H) => {
        const k = await dashKarte(H, 'custom:multimedia-card'), D = (k && k.devices) || []; if (!D.length) return null;
        const an = D.filter((d) => ['on', 'playing', 'paused', 'idle', 'buffering'].includes((H.states[d.entity] || {}).state)).map((d) => { const a = (H.states[d.entity] || {}).attributes || {}, t = a.media_title || a.source || a.app_name;
          return `${d.name || L.name(H, d.entity)}${(H.states[d.entity] || {}).state === 'playing' ? ' spielt' : ' ist an'}${t ? ' – ' + t : ''}`; });
        return { a: an.length ? an.join(' · ') + '.' : 'Gerade ist nichts an – TV, Lautsprecher und Toniebox sind aus.', q: ['Multimedia'] }; } },
    { id: 'heizung', re: /heizung|puffer|boiler|warmwasser.*(warm|temperatur|grad)|wie warm ist das wasser/, f: (H) => {
        const t = L.n(H, 'sensor.solar_wassertemperatur_2'), hb = L.s(H, 'switch.heizungbot'), z = L.s(H, 'switch.zirkulation_outlet');
        return t != null && { a: `Der Solar-Puffer hat ${L.z(t, 1)} °C.` + (hb ? ` Warmwasser-Heizung ${hb === 'on' ? 'an' : 'aus'}.` : '') + (z ? ` Zirkulationspumpe ${z === 'on' ? 'läuft' : 'aus'}.` : ''), q: ['Heizung'] }; } },
    { id: 'tonne', re: /(bio|papier|rest|gelb|gelber sack|restmüll|papiertonne|biotonne)/, f: (H, q) => {
        const T = [['Biotonne', 'sensor.abfallbiotonne', /bio/], ['Papiertonne', 'sensor.abfallpapiertonne', /papier/], ['Restmüll', 'sensor.abfallrestmuell', /rest/], ['Gelber Sack', 'sensor.abfallgelbersack', /gelb/]];
        const m = T.filter(([, , re]) => re.test(q)); if (!m.length) return null;
        return { a: m.map(([n, id]) => `${n}: ${L.s(H, id) || '–'}`).join(' · ') + '.', q: ['Abfall Elm'] }; } },
    { id: 'sauger', re: /sauger|saugroboter|staubsauger|gesaugt|geputzt|wischen|gewischt|dreame/, f: (H, q) => {
        const st = L.s(H, 'vacuum.p70_pro_ultra'), last = L.s(H, 'sensor.p70_pro_ultra_cleaning_history'), fl = L.n(H, 'sensor.p70_pro_ultra_cleaned_area');
        if (/filter|bürste|pflege|wartung|räder/.test(q)) { const P = [['Räder', 'wheel_dirty'], ['Filter', 'filter'], ['Seitenbürste', 'side_brush'], ['Hauptbürste', 'main_brush'], ['Sensoren', 'sensor_dirty']].map(([n, k]) => [n, L.n(H, `sensor.p70_pro_ultra_${k}_left`), L.n(H, `sensor.p70_pro_ultra_${k}_time_left`)]).filter((x) => x[1] != null).sort((a, b) => a[2] - b[2]);
          return P.length && { a: 'Pflege: ' + P.map(([n, p, h]) => `${n} ${L.z(p, 0)} % (${L.z(h, 0)} h)`).join(', ') + '.', q: ['Saugroboter'] }; }
        const Z = { docked: 'in der Station', cleaning: 'putzt gerade', returning: 'fährt zurück', paused: 'pausiert', idle: 'bereit', error: 'hat einen Fehler' };
        return st && { a: `Der Saugroboter ist ${Z[st] || st}.` + (last && !isNaN(new Date(last)) ? ` Zuletzt geputzt ${L.uhr(last).replace(/^am /, 'am ')}${fl ? ` (${L.z(fl, 0)} m²)` : ''}.` : ''), q: ['Saugroboter'] }; } },
    // v3.7: Kameras – KI-Beschreibungen der Kamera-Karte (kamera-live-card, todo 'ki_todo': Titel 'Kamera|Unix-Zeit', Beschreibung = was die KI gesehen hat).
    // Nur wer die Kamera-Karte im Dashboard sehen darf, bekommt eine Antwort (gleiche Sichtbarkeitsregeln wie die Karte).
    { id: 'kameras', re: /kamera|überwachung|wer war (heute |gestern )?(im|am|auf dem) (hof|garten)|was war (heute |gestern )?(im|am|auf dem) (hof|garten) los|\bpaket|päckchen|postbote|lieferung|geliefert/, f: async (H, q) => {
        const k = await dashKarte(H, 'custom:kamera-live-card'); if (!k || !k.ki_todo) return null;
        const darf = (c) => { if (!c) return true; if (c.condition === 'or') return (c.conditions || []).some(darf); if (c.condition === 'and') return (c.conditions || []).every(darf);
          if (c.condition === 'user') return (c.users || []).includes(H.user && H.user.id); if (c.condition === 'state') { const v = L.s(H, c.entity); return Array.isArray(c.state) ? c.state.includes(v) : v === c.state; } return true; };
        if (Array.isArray(k.visibility) && !k.visibility.every(darf)) return { a: 'Die Kameras darf ich dir leider nicht zeigen.', q: ['Kameras'] };
        let r; try { r = await H.callWS({ type: 'todo/item/list', entity_id: k.ki_todo }); } catch (e) { return null; }
        const tag = new Date(); tag.setHours(0, 0, 0, 0); if (/gestern/.test(q)) tag.setDate(tag.getDate() - 1); const bis = new Date(tag); bis.setDate(bis.getDate() + 1);
        const namen = (k.cameras || []).map((c) => c.name).filter(Boolean), nur = namen.find((n) => q.includes(n.toLowerCase()));
        const E = (r.items || []).map((i) => { const p = String(i.summary || '').split('|'); return { cam: p[0], t: new Date((Number(p[1]) || 0) * 1000), text: String(i.description || '').replace(/^✓\s*/, '').trim() }; })
          .filter((e) => e.t >= tag && e.t < bis && e.text && !/^fehlalarm|nichts eindeutiges/i.test(e.text) && (!nur || e.cam === nur))
          .filter((e) => !/paket|post|liefer/.test(q) || /paket|post|liefer/i.test(e.text)).sort((a, b) => b.t - a.t);
        const wann = /gestern/.test(q) ? 'Gestern' : 'Heute', wo = nur ? ` (${nur})` : '';
        if (/paket|post|liefer/.test(q)) return E.length ? { a: `${wann} kam ein Paket: um ${E[0].t.getHours()}:${String(E[0].t.getMinutes()).padStart(2, '0')} Uhr${nur ? '' : ' (' + E[0].cam + ')'} – ${E[0].text}.`, q: ['Kamera-KI'] } : { a: `${wann} habe ich keine Paketlieferung gesehen.`, q: ['Kamera-KI'] };
        if (!E.length) return { a: `${wann} haben die Kameras${wo} nichts Besonderes gesehen.`, q: ['Kamera-KI'] };
        const pers = E.filter((e) => /person|kind|mann|frau/i.test(e.text)).length, tier = E.filter((e) => /katze|hund|tier|fuchs|igel|vogel|marder|reh|hase/i.test(e.text)).length;
        const zeit = (d) => `${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')} Uhr`;
        const proKam = nur ? '' : ' – ' + namen.map((n) => [n, E.filter((e) => e.cam === n).length]).filter((x) => x[1]).map((x) => `${x[0]} ${x[1]}`).join(', ');
        let t = `${wann}${wo} ${E.length === 1 ? 'eine Meldung' : E.length + ' Meldungen'}${proKam}` + (pers || tier ? ` (${[pers ? pers + '× Person' : '', tier ? tier + '× Tier' : ''].filter(Boolean).join(', ')})` : '') + '.';
        t += ` Zuletzt ${zeit(E[0].t)}${nur ? '' : ' ' + E[0].cam}: ${E[0].text}.`;
        return { a: t, q: ['Kamera-KI'] }; } },
    { id: 'hilfe', re: /was kannst du|hilfe|welche fragen/, f: () => ({ a: 'Frag mich zum Wetter (Temperatur, Höchstwert, Wind, Regen, Sonne, Mond, ISS, Polarlicht), zu Fenstern, Licht und wer zu Hause ist, zu Enyaq (Akku, Kosten, km), Sauna, Zirkulation, Müll, Wasser und Strom.', q: ['Hilfe'] }) },
    { id: 'wettertext', re: /wie (wird|ist) (das |denn das )?wetter|wetter (heute|gerade|jetzt)|was sagt elmo|wetterbericht/, f: (H, q) => { if (datumZiel(q) || /nacht|abend|wochenende/.test(q)) return null;   // v3.5: Tag/Datum/Nacht -> Vorhersage
        const t = L.s(H, 'sensor.wetter_dashboard_text'); return t && { a: t, q: ['Wettertext'] }; } },
    // v3.5: 'Wie wird die Nacht?' – stündliche Vorhersage von heute Abend bis morgen früh (bzw. morgen Nacht)
    { id: 'nacht', re: /(wie wird|wie ist|wetter|kalt|warm|frost|glatt|regnet|regen|schnee|temperatur|grad|klar|bewölkt).*\b(nacht|nachts|heute abend)\b|\b(nacht|nachts|heute abend)\b.*(wie wird|wetter|kalt|warm|frost|glatt|regnet|regen|schnee|temperatur|grad|klar|bewölkt)/, f: async (H, q) => {
        if (/\b(war|wurde|gewesen)\b|letzte nacht|vergangene nacht/.test(q)) return null;   // v3.9: Rückblick nicht als Vorhersage
        const fc = await vorhersage(H, 'hourly'); if (!fc.length) return null;
        const jetzt = new Date(), a = new Date(jetzt), b = new Date(jetzt), morgen = /morgen nacht|morgen abend/.test(q) ? 1 : 0;
        if (jetzt.getHours() < 6 && !morgen) { b.setHours(7, 0, 0, 0); } else { a.setDate(a.getDate() + morgen); a.setHours(Math.max(morgen ? 18 : jetzt.getHours(), 18), 0, 0, 0); if (!morgen && jetzt.getHours() >= 18) a.setTime(jetzt.getTime()); b.setTime(a.getTime()); b.setDate(b.getDate() + 1); b.setHours(7, 0, 0, 0); }
        const S = fc.filter((f) => { const t = new Date(f.datetime); return t >= new Date(a.getTime() - 3600000) && t <= b; }); if (!S.length) return null;
        let tief = S[0]; S.forEach((f) => { if (f.temperature < tief.temperature) tief = f; });
        const cnt = {}; S.forEach((f) => { cnt[f.condition] = (cnt[f.condition] || 0) + 1; }); const haupt = Object.keys(cnt).sort((x, y) => cnt[y] - cnt[x])[0];
        const pmax = Math.max(...S.map((f) => f.precipitation_probability || 0)), summe = S.reduce((x, f) => x + (f.precipitation || 0), 0);
        const art = haupt === 'clear-night' || haupt === 'sunny' ? 'klar' : haupt === 'partlycloudy' ? 'teils bewölkt' : (ZUSTAND[haupt] || haupt).toLowerCase();
        const wer = morgen ? 'Morgen Nacht' : 'Die Nacht';
        let t = `${wer} wird ${art}, Tiefstwert ${L.z(tief.temperature, 1)} °C gegen ${new Date(tief.datetime).getHours()} Uhr.`;
        t += summe >= 0.3 ? ` Mit Regen ist zu rechnen, etwa ${L.z(summe, 1)} mm (bis ${pmax} %).` : pmax >= 30 ? ` Regen ist möglich (bis ${pmax} %).` : ' Trocken.';
        if (tief.temperature <= 0) t += ' Es wird frostig – Glättegefahr.'; else if (tief.temperature <= 2) t += ' Bodenfrost ist möglich.';
        return { a: t, q: ['Vorhersage Weather Fusion', 'stündlich'] }; } },
    { id: 'hoechst', re: /höchst|max(imal|imum)?\b|wärmst|wie warm wird|wird es warm|tiefst|minimum|kältest|wie kalt wird|frost(ig)? (heute|morgen|nacht)/, f: async (H, q) => { if (/wasser|strom|verbrauch|sauna|enyaq|auto|lade|solar|kosten|wind|böe|regen|luftdruck|feucht/.test(q)) return null;   // v3.12: nur Temperatur
        if (/\bwar\b|bisher|gemessen/.test(q) && !/morgen/.test(q)) { const a = new Date(); if (/gestern/.test(q)) a.setDate(a.getDate() - 1); a.setHours(0, 0, 0, 0); const b = /gestern/.test(q) ? new Date(new Date(a).setHours(24)) : new Date();   // gemessen statt Vorhersage
          const r = ((await stat(H, [AUSSEN], a, b, 'hour', ['min', 'max']))[AUSSEN] || []).filter((x) => x.max != null); if (!r.length) return null; const tief = /tiefst|minimum|kältest|kalt/.test(q);
          const m = r.reduce((x, y) => (tief ? y.min < x.min : y.max > x.max) ? y : x), h = new Date(m.start).getHours(), w = /gestern/.test(q) ? 'Gestern' : 'Heute bisher';
          return { a: `${w} ${tief ? 'am kältesten' : 'am wärmsten'}: ${L.z(tief ? m.min : m.max, 1)} °C gegen ${h} Uhr.`, q: ['Wetterstation', 'Statistik'] }; }
        const i = tagIndex(q), fc = await vorhersage(H, 'daily'), f = fc[i]; if (!f) return null; const tief = /tiefst|minimum|kältest|kalt wird|frost/.test(q), w = tagWort(i, f);
        return tief ? { a: L.pick([`${w} geht es runter auf ${L.z(f.templow, 1)} °C.`, `${w} wird es bis zu ${L.z(f.templow, 1)} °C kalt.`]), q: ['Vorhersage Weather Fusion'] }
          : { a: L.pick([`${w} werden es höchstens ${L.z(f.temperature, 1)} °C, ${ZUSTAND[f.condition] || f.condition}.`, `${w} bis ${L.z(f.temperature, 1)} °C, dazu ${ZUSTAND[f.condition] || f.condition}.`]) + (f.templow != null ? ` Tiefstwert ${L.z(f.templow, 1)} °C.` : ''), q: ['Vorhersage Weather Fusion'] }; } },
    { id: 'gestern', re: /gestern.*(warm|kalt|temperatur|grad|wetter|regen|geregnet|sonne)|(warm|kalt|temperatur|wetter|regen|geregnet|sonne).*gestern/, f: async (H, q) => {   // v3.9: auch 'Wie war das Wetter gestern?' (mit Regen und Sonne)
        const v = new Date(); v.setDate(v.getDate() - 1); v.setHours(0, 0, 0, 0); const b = new Date(v); b.setDate(v.getDate() + 1); const RG = 'sensor.gw1100a_v2_2_5_daily_rain_rate';
        const r = { ...(await stat(H, [AUSSEN], v, b, 'day', ['min', 'max', 'mean'])), ...(await stat(H, [RG], v, b, 'day', ['change'])) }; const x = (r[AUSSEN] || [])[0], rg = (r[RG] || [])[0], so = L.n(H, 'sensor.sonnenstunden_vortag_eigene_station');
        const regen = rg && rg.change != null ? Math.max(0, rg.change) : null, sonne = so != null ? (so * 60 < 1 ? 'keine Sonne' : so < 1 ? Math.round(so * 60) + ' Min. Sonne' : L.z(so, 1) + ' Std. Sonne') : '';
        if (/sonne/.test(q) && !/wetter/.test(q) && sonne) return { a: `Gestern gab es ${sonne}.`, q: ['Wetterstation'] };
        if (/regen|geregnet/.test(q) && !/wetter/.test(q) && regen != null) return { a: regen > 0 ? `Gestern sind ${L.z(regen, 1)} mm Regen gefallen.` : 'Gestern hat es nicht geregnet.', q: ['Wetterstation', 'Statistik'] };
        if (!x) return null;
        return { a: `Gestern lag die Temperatur zwischen ${L.z(x.min, 1)} und ${L.z(x.max, 1)} °C, im Mittel ${L.z(x.mean, 1)} °C.` + (/wetter/.test(q) ? (regen != null ? (regen > 0 ? ` Es fielen ${L.z(regen, 1)} mm Regen` : ' Es blieb trocken') : '') + (sonne ? `, dazu ${sonne}.` : '.') : ''), q: ['Wetterstation', 'Statistik'] }; } },
    { id: 'vorhersage', re: /regnet es (heute|morgen)|regen (heute|morgen)|wird es regnen|schnee (heute|morgen)|wird es schneien|vorhersage|wie wird es morgen|wetter morgen|wetter (am|an|für|zu)\b|\d{1,2}\.\s?\d{1,2}\.?|heilig ?abend|weihnacht|silvester|neujahr|wetter.*(montag|dienstag|mittwoch|donnerstag|freitag|samstag|sonntag|übermorgen)/, f: async (H, q) => {
        const fc = await vorhersage(H, 'daily'); if (!fc.length) return null;
        const d = datumZiel(q);   // v3.5: nach Datum suchen; außerhalb der Vorhersage ehrlich sagen, bis wann sie reicht
        if (d) { const f = fc.find((x) => tagGleich(x, d)), h = new Date(); h.setHours(0, 0, 0, 0);
          if (!f) { if (d < h) return { a: `Der ${d.toLocaleDateString('de-DE', { day: 'numeric', month: 'numeric' })} liegt schon hinter uns – vorhersagen kann ich nur die nächsten Tage.`, q: ['Vorhersage Weather Fusion'] };
            const last = new Date(fc[fc.length - 1].datetime), w = Math.round((d - last) / 86400000);
            return { a: `So weit reicht meine Vorhersage noch nicht – sie geht bis ${last.toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'numeric' })}. Frag mich in ${w === 1 ? 'einem Tag' : w + ' Tagen'} noch mal.`, q: ['Vorhersage Weather Fusion'] }; }
          return { a: `${datumWort(d)}: ${ZUSTAND[f.condition] || f.condition}, ${L.z(f.templow, 0)} bis ${L.z(f.temperature, 0)} °C, Regen ${L.z(f.precipitation || 0, 1)} mm (${f.precipitation_probability ?? '–'} %).`, q: ['Vorhersage Weather Fusion'] }; }
        const i = tagIndex(q) || (/morgen/.test(q) ? 1 : 0), f = fc[i]; if (!f) return null; const w = tagWort(i, f);
        return { a: `${w}: ${ZUSTAND[f.condition] || f.condition}, ${L.z(f.templow, 0)} bis ${L.z(f.temperature, 0)} °C, Regen ${L.z(f.precipitation || 0, 1)} mm (${f.precipitation_probability ?? '–'} %).`, q: ['Vorhersage Weather Fusion'] }; } },
    { id: 'wind', re: /wind|böe|boe|stürm|sturm/, f: (H, q) => { if (/morgen|übermorgen|wochenende|montag|dienstag|mittwoch|donnerstag|freitag|samstag|sonntag/.test(q)) return null;
        const v = L.n(H, 'sensor.gw1100a_windgeschwindigkeit_10min') ?? L.n(H, 'sensor.gw1100a_v2_2_5_wind_speed'), g = L.n(H, 'sensor.gw1100a_v2_2_5_wind_gust'), mx = L.n(H, 'sensor.gw1100a_v2_2_5_max_daily_gust'); if (v == null) return null;
        const art = v < 6 ? 'Es ist fast windstill' : v < 20 ? 'Es weht ein leichter Wind' : v < 39 ? 'Es ist windig' : v < 62 ? 'Es ist stürmisch' : 'Es stürmt kräftig';
        return { a: `${art}${v >= 1 ? ': ' + L.z(v, 0) + ' km/h im Mittel' : ''}${g >= 1 ? ', Böen bis ' + L.z(g, 0) + ' km/h' : ''}.` + (mx != null ? ` Stärkste Böe heute ${L.z(mx, 0)} km/h.` : ''), q: ['Wetterstation'] }; } },
    { id: 'regen', re: /regnet|regen|niederschlag|nass|schirm|schneit|schnee/, f: (H, q) => { if (/gestern|vortag|letzte nacht|geregnet|geschneit/.test(q)) return null;
        const art = L.s(H, 'sensor.niederschlagsart'), r = L.n(H, 'sensor.gw1100a_v2_2_5_rain_rate'), tag = L.n(H, 'sensor.gw1100a_v2_2_5_daily_rain_rate'), beg = L.s(H, 'sensor.niederschlag_beginn'), sd = L.s(H, 'sensor.schneedecke');
        let a = art && art !== 'trocken' ? `Gerade fällt ${art}${r ? ` (${L.z(r, 1)} mm/h)` : ''}.` : 'Gerade ist es trocken.';
        if (beg && !/^kein/i.test(beg) && !/es (regnet|schneit|fällt)/i.test(beg)) a += ` ${beg.charAt(0).toUpperCase() + beg.slice(1)}.`;
        if (tag) a += ` Heute bisher ${L.z(tag, 1)} mm.`; if (sd && sd !== 'keine') a += ` Schneedecke: ${sd}.`;
        return { a, q: ['Wetterstation', 'Nowcast'] }; } },
    { id: 'feuchte', re: /luftfeucht|feuchtigkeit|wie feucht|feucht (ist es )?(draußen|außen)|(draußen|außen).*feucht/, f: (H) => { const v = L.n(H, 'sensor.gw1100a_v2_2_5_humidity'); return v != null && { a: `Die Luftfeuchte draußen liegt bei ${L.z(v, 0)} %.`, q: ['Wetterstation'] }; } },
    { id: 'temp', re: /wie (warm|kalt)|temperatur|grad|draußen|aussen|außen/, f: (H, q) => { if (/gestern|vortag|letzte nacht|war es|wird es|morgen/.test(q)) return null; const t = L.n(H, AUSSEN), g = L.n(H, 'sensor.gw1100a_v2_2_5_feels_like_temperature'); if (t == null) return null;
        return { a: L.pick([`Draußen sind es ${L.z(t, 1)} °C.`, `Gerade ${L.z(t, 1)} °C draußen.`]) + (g != null && Math.abs(g - t) >= 1.5 ? ` Gefühlt ${L.z(g, 1)} °C.` : ''), q: ['Wetterstation'] }; } },
    { id: 'druck', re: /luftdruck|druck/, f: (H) => { const v = L.n(H, 'sensor.gw1100a_v2_2_5_relative_pressure'), d = L.n(H, 'sensor.gw1100a_luftdruck_anderung_12h'); return v != null && { a: `Luftdruck ${L.z(v, 0)} hPa` + (d != null ? `, in 12 Stunden ${d > 0 ? 'gestiegen' : d < 0 ? 'gefallen' : 'gleich'} (${L.z(d, 1)} hPa).` : '.'), q: ['Wetterstation'] }; } },
    // v3.6: Sonnenstunden heute/gestern – eigene Station, dazu DWD Schlüchtern-Elm zum Vergleich
    { id: 'sonnenstunden', re: /sonnenstunden|sonnenschein|sonne (geschienen|gescheint)|wie (viel|lange) (hat die )?sonne|sonnendauer/, f: (H, q) => {
        const dauer = (h) => { if (h == null) return null; const m = Math.round(h * 60); return m < 1 ? 'keine Minute' : m < 60 ? `${m} Min.` : `${Math.floor(m / 60)} Std.${m % 60 ? ' ' + (m % 60) + ' Min.' : ''}`; };
        if (/gestern|vortag/.test(q)) { const e = L.n(H, 'sensor.sonnenstunden_vortag_eigene_station'), d = L.n(H, 'sensor.dwd_sonnenscheindauer_vortag'); if (e == null && d == null) return null;
          return { a: `Gestern schien die Sonne ${dauer(e ?? d)}` + (e != null && d != null ? `, laut DWD Schlüchtern-Elm ${dauer(d)}.` : '.'), q: ['Wetterstation', 'DWD'] }; }
        const e = L.n(H, 'sensor.sonnenstunden_heute'), ds = L.n(H, 'sensor.aussen_schluchtern_elm_sonnenscheindauer_heute'), d = ds != null ? ds / 3600 : null; if (e == null && d == null) return null;
        const h = e ?? d; if (h * 60 < 1) return { a: 'Heute hat sich die Sonne noch nicht gezeigt.', q: ['Wetterstation'] };
        return { a: `Heute ${new Date().getHours() >= 17 ? 'schien' : 'scheint bisher'} die Sonne ${dauer(h)}` + (e != null && d != null ? `, laut DWD Schlüchtern-Elm ${dauer(d)}.` : '.'), q: ['Wetterstation', 'DWD'] }; } },
    { id: 'sonne', re: /sonnenaufgang|sonnenuntergang|sonne (auf|unter)|hell|dunkel/, f: (H, q) => { const auf = L.a(H, 'sun.sun', 'next_rising'), unt = L.a(H, 'sun.sun', 'next_setting');
        return (auf || unt) && { a: (/untergang|unter|dunkel/.test(q) ? `Die Sonne geht ${L.uhr(unt)} unter.` : `Die Sonne geht ${L.uhr(auf)} auf.`) + (/untergang|unter|dunkel/.test(q) ? '' : ` Untergang ${L.uhr(unt)}.`), q: ['Sonnenstand'] }; } },
    { id: 'iss', re: /\biss\b|raumstation/, f: (H) => { const s = L.s(H, 'sensor.iss_nachster_uberflug'); return s && { a: L.pick([`Die ISS kommt ${s.charAt(0).toLowerCase() + s.slice(1)} vorbei.`, `Nächster ISS-Überflug: ${s}.`]), q: ['ISS'] }; } },
    { id: 'polar', re: /polarlicht|nordlicht|aurora/, f: (H) => { const s = L.s(H, 'sensor.polarlicht_wahrscheinlichkeit'); return s && { a: `Die Polarlicht-Wahrscheinlichkeit ist gerade ${s}.`, q: ['Polarlicht'] }; } },
    { id: 'mond_zeit', re: /mond.*(auf|unter|geht|kommt|sehen|zu sehen)|(wann|wo).*mond/, f: (H, q) => {
        const unter = /unter|weg|verschwind/.test(q), id = unter ? 'sensor.sol_moonset' : 'sensor.sol_moonrise', heute = L.a(H, id, 'today'), morgen = L.a(H, id, 'tomorrow');
        const nimmHeute = heute && new Date(heute) > new Date(), nx = nimmHeute ? heute : (morgen || L.a(H, id, 'next')); if (!nx) return null;
        const az = L.a(H, id, nimmHeute ? (unter ? 'set_azimuth' : 'rise_azimuth') : (unter ? 'tomorrow_set_azimuth' : 'tomorrow_rise_azimuth'));
        let ort = az != null ? mondOrt(az) : ''; if (unter) ort = ort.replace(/^über /, 'hinter ');
        return { a: `Der Mond geht ${L.uhr(nx)} ${unter ? 'unter' : 'auf'}${ort ? ', ' + ort : ''}.`, q: ['Mondlauf'] }; } },
    { id: 'mond', re: /mond/, f: (H) => { const s = L.s(H, 'sensor.mondphase_elm'), b = L.a(H, 'sensor.mondphase_elm', 'beleuchtung'); return s && { a: `${s}` + (b != null ? `, zu ${L.z(b, 0)} % beleuchtet.` : '.'), q: ['Mondphase'] }; } },
    { id: 'alarm', re: /alarm|alarmanlage|scharf|alarmo/, f: async (H) => {
        const st = L.s(H, 'alarm_control_panel.alarmo'); if (!st) return null; const Z = { disarmed: 'aus', armed_home: 'scharf (zu Hause)', armed_away: 'scharf (abwesend)', armed_night: 'scharf (Nacht)', armed_vacation: 'scharf (Urlaub)', arming: 'wird gerade scharf geschaltet', pending: 'kurz vor Alarm', triggered: 'AUSGELÖST' };
        let an = '1:00', aus = '5:00';
        if (H.user && H.user.is_admin) { for (const [id, k] of [['automation.alarm_nacht', 'an'], ['automation.alarm_aus_nacht', 'aus']]) { try { const c = await H.callWS({ type: 'automation/config', entity_id: id }); const cf = c.config || c; const t = ((cf.triggers || cf.trigger || [])[0] || {}).at;
          if (t) { const v = String(t).slice(0, 5).replace(/^0/, ''); if (k === 'an') an = v; else aus = v; } } catch (e) {} } }
        const aktivN = (H.states['automation.alarm_nacht'] || {}).state === 'on', aktivA = (H.states['automation.alarm_aus_nacht'] || {}).state === 'on';
        return { a: `Der Alarm ist gerade ${Z[st] || st}.` + (aktivN ? ` Nachts geht er um ${an} Uhr scharf` + (aktivA ? ` und um ${aus} Uhr wieder aus.` : '.') : ' Die Nacht-Automation ist ausgeschaltet.'), q: ['Alarmo', 'Automation Alarm Nacht'] }; } },
    { id: 'warnung', re: /warnung|unwetter|dwd|nina/, f: (H) => { const n = L.n(H, 'sensor.warnungen_anzahl'); return n != null && { a: n ? `Es gibt gerade ${n} Warnung${n > 1 ? 'en' : ''} – Details im Laufband oben.` : 'Gerade gibt es keine Warnungen für Elm.', q: ['DWD/NINA'] }; } },
    { id: 'fenster', re: /fenster|tür|tuer|offen|auf\?|gekippt|garage|keller/, f: async (H, q) => {
        const T = await tuerenListe(H), nm = (e) => e.name || L.name(H, e.entity);
        const mein = T.filter((e) => { const n = nm(e).toLowerCase(); return n.split(/\s+/).some((w) => w.length > 3 && q.includes(w)); });
        if (mein.length) return { a: mein.map((e) => `${nm(e)}: ${(H.states[e.entity] || {}).state === 'on' ? 'offen' : 'zu'}`).join(', ') + '.', q: ['Türen und Fenster'] };
        const o = T.filter((e) => (H.states[e.entity] || {}).state === 'on').map(nm);
        return { a: o.length ? `Offen ${o.length === 1 ? 'ist' : 'sind'}: ${L.liste(o)}.` : L.pick(['Alle Türen und Fenster sind zu.', 'Alles zu – keine Tür und kein Fenster offen.']), q: ['Türen und Fenster'] }; } },
    { id: 'licht', re: /licht|lampe|leuchte|kerze|beleuchtung/, f: async (H, q) => {
        const R = await lampenRaeume(H), mein = R.filter((r) => q.includes(r.n.toLowerCase())), pool = mein.length ? mein : R;
        const an = pool.map((r) => ({ n: r.n, l: r.l.filter((x) => (H.states[x.e] || {}).state === 'on').map((x) => x.name || L.name(H, x.e)) })).filter((r) => r.l.length);
        const wo = mein.length === 1 ? ` in ${mein[0].n === 'Wohnen' ? 'Wohnen' : 'der/dem ' + mein[0].n}` : '';
        if (!an.length) return { a: mein.length ? `${mein.map((r) => r.n).join(' und ')}: alles aus.` : 'Alle Lampen sind aus.', q: ['Beleuchtung'] };
        return { a: mein.length === 1 ? `${mein[0].n}: an ${an[0].l.length === 1 ? 'ist' : 'sind'} ${L.liste(an[0].l)}.` : 'An: ' + an.map((r) => `${r.n} (${L.liste(r.l)})`).join(', ') + '.', q: ['Beleuchtung'] }; } },
    { id: 'weg_wann', re: /wann war (\S+) (weg|unterwegs|abwesend|nicht da|außer haus)|wann (ist|kam) (\S+) (heim|nach hause|zurück)|wann ist (\S+) (heim|nach hause|zurück)gekommen|wann (ist|ging) (\S+) (los|weg|gegangen|gefahren)/, f: async (H, q) => {
        const P = PERSON(H), id = P.find((x) => q.includes(String(L.name(H, x)).toLowerCase().split(' ')[0])); if (!id) return null;
        try { const start = new Date(Date.now() - 3 * 864e5).toISOString(); const r = await H.callWS({ type: 'history/history_during_period', start_time: start, entity_ids: [id], minimal_response: true, no_attributes: true });
          const z = (r[id] || []).map((x) => ({ s: x.s ?? x.state, t: new Date(((x.lu ?? x.lc) ? (x.lu ?? x.lc) * 1000 : x.last_changed)) })).filter((x) => !isNaN(x.t));
          const n = L.name(H, id), fmt = (d) => d.toDateString() === new Date().toDateString() ? 'heute um ' + d.toLocaleTimeString('de-DE', { hour: 'numeric', minute: '2-digit' }) + ' Uhr' : d.toLocaleDateString('de-DE', { weekday: 'long' }) + ' um ' + d.toLocaleTimeString('de-DE', { hour: 'numeric', minute: '2-digit' }) + ' Uhr';
          // v3.9: Abschnitte bilden, kurze Abwesenheiten (< 15 Min., z. B. GPS-Sprung oder kurz am Auto) zählen nicht als weg
          const istWeg = (x) => x.s !== 'home' && x.s !== 'unknown' && x.s !== 'unavailable'; let A = [];
          z.forEach((x) => { const w = istWeg(x); if (!A.length || A[A.length - 1].w !== w) A.push({ w, t: x.t }); });
          for (let k = 1; k < A.length - 1; k++) { if (A[k].w && A[k + 1].t - A[k].t < 15 * 60000) { A.splice(k, 1); A = A.filter((x, m) => m === 0 || x.w !== A[m - 1].w); k = 0; } }
          const jetzt = (H.states[id] || {}).state, wegs = A.map((x, k) => x.w ? { von: x.t, bis: A[k + 1] ? A[k + 1].t : null } : null).filter(Boolean), l = wegs[wegs.length - 1];
          if (!l) return { a: `${n} war in den letzten 3 Tagen nicht weg.`, q: ['Personen-Verlauf'] };
          if (!l.bis) return { a: `${n} ist seit ${fmt(l.von)} weg (${ORT(jetzt)}).`, q: ['Personen-Verlauf'] };
          if (/heim|nach hause|zurück|gekommen|kam/.test(q)) return { a: `${n} ist ${fmt(l.bis)} nach Hause gekommen (weg seit ${fmt(l.von)}).`, q: ['Personen-Verlauf'] };
          return { a: `${n} war zuletzt von ${fmt(l.von)} bis ${fmt(l.bis)} weg.`, q: ['Personen-Verlauf'] }; } catch (e) { return null; } } },
    { id: 'personen', re: /wer ist (da|zu ?hause|daheim|weg)|ist (\S+) (da|zu ?hause|daheim|weg|unterwegs)|zu hause\?|daheim\?|anwesend/, f: (H, q) => {
        const P = PERSON(H), m = P.filter((id) => q.includes(String(L.name(H, id)).toLowerCase().split(' ')[0]));
        const seit = (id) => { const d = new Date(H.states[id].last_changed), h = new Date(); return d.toDateString() === h.toDateString() ? ` seit ${d.toLocaleTimeString('de-DE', { hour: 'numeric', minute: '2-digit' })} Uhr` : ` seit ${d.toLocaleDateString('de-DE', { weekday: 'long' })}`; };
        if (m.length) return { a: m.map((id) => `${L.name(H, id)} ist ${ORT(H.states[id].state)}${seit(id)}`).join(', ') + '.', q: ['Personen'] };
        const da = P.filter((id) => H.states[id].state === 'home').map((id) => L.name(H, id));
        return { a: da.length ? `Zu Hause ${da.length === 1 ? 'ist' : 'sind'}: ${L.liste(da)}.` : 'Gerade ist niemand zu Hause.', q: ['Personen'] }; } },
    { id: 'ladekosten', re: /(lade|laden|ladung|strom).*(kost|€|euro|preis)|(kost|€|euro).*(lade|laden|ladung|enyaq|auto)/, f: (H, q) => {
        if (/jahr/.test(q)) { const v = L.n(H, 'sensor.enyaq_ladekosten_gesamt'); return v != null && { a: `Laden hat dieses Jahr bisher ${L.z(v, 2)} € gekostet.`, q: ['Enyaq Ladekosten'] }; }
        if (/letzt/.test(q)) { const v = L.n(H, 'sensor.enyaq_ladekosten_letzte_ladung'), d = L.s(H, 'sensor.enyaq_datum_letzte_ladung'); return v != null && { a: `Die letzte Ladung${d ? ' (' + d + ')' : ''} hat ${L.z(v, 2)} € gekostet.`, q: ['Enyaq Ladekosten'] }; }
        const v = L.n(H, 'sensor.enyaq_ladekosten_monat'), n = L.n(H, 'sensor.enyaq_ladevorgange_monat'), s = L.n(H, 'sensor.enyaq_ladekosten_monatsdurchschnitt');
        return v != null && { a: `Diesen Monat bisher ${L.z(v, 2)} €${n != null ? ` für ${n} Ladung${n === 1 ? '' : 'en'}` : ''}.` + (s != null ? ` Monatsschnitt ${L.z(s, 2)} €.` : ''), q: ['Enyaq Ladekosten'] }; } },
    { id: 'enyaq_wo', re: /wo ist (der |das )?(enyaq|auto|wagen|skoda)/, f: (H) => { const s = L.s(H, 'device_tracker.enyaq'); return s && { a: `Der Enyaq ist ${s === 'home' ? 'zu Hause' : s === 'not_home' ? 'unterwegs' : 'bei „' + s + '“'}.`, q: ['Enyaq Standort'] }; } },
    { id: 'enyaq_laedt', re: /lädt|laedt|wallbox|lade(vorgang|status)|am kabel/, f: (H) => { const s = L.s(H, 'sensor.enyaq_ladeanzeige'), p = L.n(H, 'sensor.enyaq_batterieladezustand'), v = L.s(H, 'sensor.enyaq_voraussichtliche_ladung');
        return s && { a: `${s}${p != null ? `, Akku ${L.z(p, 0)} %` : ''}.` + (v && /nicht/.test(s) ? ` Nächste Ladung voraussichtlich ${v}.` : ''), q: ['Enyaq Laden'] }; } },
    { id: 'km', re: /kilometer|\bkm\b|gefahren|fahrleistung|leasing/, f: (H, q) => {
        if (/leasing/.test(q)) { const v = L.n(H, 'sensor.enyaq_leasing_abweichung_plan'); return v != null && { a: v <= 0 ? `Du liegst ${L.z(-v, 0)} km unter dem Leasing-Plan.` : `Du liegst ${L.z(v, 0)} km über dem Leasing-Plan.`, q: ['Leasing'] }; }
        const h = L.n(H, 'sensor.skoda_enyaq_enyaq_kilometer_heute'), w = L.n(H, 'sensor.skoda_enyaq_enyaq_kilometer_woche'), g = L.n(H, 'sensor.enyaq_kilometerstand');
        return (h != null || w != null) && { a: `Heute ${L.z(h, 0)} km, diese Woche ${L.z(w, 0)} km.` + (g != null ? ` Kilometerstand ${L.z(g, 0)}.` : ''), q: ['Enyaq Kilometer'] }; } },
    { id: 'enyaq_akku', re: /akku|reichweite|ladestand|batterie|enyaq|auto/, f: (H) => { const p = L.n(H, 'sensor.enyaq_batterieladezustand'), r = L.n(H, 'sensor.enyaq_elektrische_reichweite');
        return p != null && { a: L.pick([`Der Enyaq hat ${L.z(p, 0)} % Akku, das reicht für etwa ${L.z(r, 0)} km.`, `Akku ${L.z(p, 0)} %, Reichweite rund ${L.z(r, 0)} km.`]), q: ['Enyaq'] }; } },
    { id: 'zirk_wieder', re: /(zirkulation|pumpe|warmwasser).*(wieder|nächst|naechst|als nächstes)|(wann|wieder).*(zirkulation|pumpe) (wieder|läuft|an)/, f: (H) => {
        const lp = L.s(H, 'input_text.zirkulation_lernplan'); if (!lp || lp.length < 168) return null; const jetzt = new Date();
        for (let k = 0; k < 24 * 8; k++) { const d = new Date(jetzt.getTime() + k * 3600e3); d.setMinutes(0, 0, 0); if (d <= jetzt && k > 0) continue; const md = (d.getDay() + 6) % 7, h = d.getHours();
          const fixHier = md < 5 && h === 7, c = lp[md * 24 + h];
          if (k === 0 && (c === 'a' || c === 't' || fixHier)) { if (jetzt.getMinutes() < 55) return { a: c === 'a' ? 'Die Zirkulation läuft laut Lernplan gerade.' : fixHier && jetzt.getMinutes() < 30 ? 'Gerade läuft die feste Morgenzeit (bis 7:30 Uhr).' : 'Gerade läuft sie ab und zu (alle 30 Min. kurz).', q: ['Zirkulation Lernplan'] }; continue; }
          if (k > 0 && (c === 'a' || c === 't' || fixHier)) return { a: `Die Zirkulation läuft wieder ${L.uhr(d.toISOString())}` + (fixHier && c !== 'a' && c !== 't' ? ' (feste Morgenzeit).' : c === 'a' ? ' (laut Lernplan an).' : ' (ab und zu, alle 30 Min. kurz).'), q: ['Zirkulation Lernplan'] }; }
        return null; } },
    { id: 'zirkulation', re: /zirkulation|warmwasser|warmes wasser|pumpe/, f: (H) => {
        const lp = L.s(H, 'input_text.zirkulation_lernplan'), d = new Date(), md = (d.getDay() + 6) % 7, teile = [];
        // Urlaub/Home Office: gleiche Regel wie automation.zirkulation_nach_lernplan (zu Hause = Sa + So zusammen, weg = an wird ab und zu, keine Fixzeit)
        const z2 = (x) => String(x).padStart(2, '0'), heute = `${d.getFullYear()}-${z2(d.getMonth() + 1)}-${z2(d.getDate())}`, hk = heute.slice(2).replace(/-/g, '');
        const u = L.s(H, 'input_select.zirkulation_urlaub'), uv = L.s(H, 'input_datetime.zirkulation_urlaub_von'), ub = L.s(H, 'input_datetime.zirkulation_urlaub_bis');
        let urlaub = ['weg', 'zu Hause'].includes(u) && uv && ub && uv <= heute && heute <= ub ? u : '';
        if (!urlaub && String(L.s(H, 'input_text.zirkulation_urlaubstage') || '').split(',').some((x) => { const q = x.split('-'); return q.length === 2 && q[0] <= hk && hk <= q[1]; })) urlaub = 'zu Hause';
        if (!urlaub && md < 5 && L.s(H, 'schedule.zirkulation_fixzeiten') != null) teile.push('fest 7–7:30 Uhr');
        if (lp && lp.length >= 168) { const arr = lp.slice(md * 24, md * 24 + 24).split('').map((c, h) => { if (urlaub === 'weg') return c === 'a' ? 't' : c; if (!urlaub) return c; const w = lp[120 + h] + lp[144 + h]; return w.includes('a') ? 'a' : w.includes('t') ? 't' : '0'; });
          const an = spannen(arr, 'a'), ab = spannen(arr, 't');
          if (an.length) teile.push((urlaub ? 'an ' : 'laut Lernplan an ') + L.liste(an)); if (ab.length) teile.push('ab und zu ' + L.liste(ab)); }
        const url = urlaub === 'weg' ? ' Urlaub: läuft sparsamer.' : urlaub ? (L.s(H, 'binary_sensor.workday_sensor_de_he') === 'off' ? ' Freier Tag: wie am Wochenende.' : ' Urlaub zu Hause bzw. Home Office: wie am Wochenende.') : '';
        return teile.length && { a: `Zirkulation heute (${LP_TAGE[md]}): ${teile.join(', ')}.${url}`, q: ['Zirkulation Lernplan'] }; } },
    { id: 'muell', re: /müll|muell|tonne|abfall|abholung|gelber sack/, f: (H, q) => { const m = L.a(H, 'calendar.abfall_elm', 'message'), t = L.a(H, 'calendar.abfall_elm', 'start_time');
        { const w = /übermorgen/.test(q) ? 2 : /morgen/.test(q) ? 1 : /heute/.test(q) ? 0 : null;   // v3.9: 'Welche Tonne kommt morgen?' – ehrlich sagen, wenn morgen nichts kommt
          if (m && w != null && L.tag(t) !== ['heute', 'morgen', ''][w] && !(w === 2 && Math.round((new Date(t).setHours(0, 0, 0, 0) - new Date().setHours(0, 0, 0, 0)) / 864e5) === 2)) return { a: `${['Heute', 'Morgen', 'Übermorgen'][w]} wird nichts abgeholt. Als Nächstes kommt ${m}, ${L.tag(t)}.`, q: ['Abfall Elm'] }; }
        return m && { a: L.pick([`Als Nächstes kommt ${m}, ${L.tag(t)}.`, `${L.tag(t).charAt(0).toUpperCase() + L.tag(t).slice(1)}: ${m}.`]), q: ['Abfall Elm'] }; } },
    { id: 'wasser', re: /wasser/, f: (H, q) => { const h = L.n(H, 'sensor.wasser_tagesverbrauch'), g = L.n(H, 'sensor.wasserzahler_gestern');
        return (h != null || g != null) && { a: /gestern/.test(q) && g != null ? `Gestern waren es ${L.z(g, 0)} Liter Wasser.` : `Heute bisher ${L.z(h, 0)} Liter Wasser` + (g != null ? `, gestern ${L.z(g, 0)} Liter.` : '.'), q: ['flowIQ'] }; } },
    { id: 'solar', re: /solar|sonnenstrom|\bpv\b|balkonkraftwerk/, f: (H) => { const v = L.n(H, 'sensor.balkonkraftwerk_summe'); return v != null && { a: `Die Solarmodule liefern gerade ${L.z(v, 0)} W.`, q: ['Balkonkraftwerk'] }; } },
    { id: 'strom', re: /strom|verbrauch|watt/, f: (H) => { const v = L.n(H, 'sensor.stromverbrauch'); return v != null && { a: `Das Haus braucht gerade ${L.z(v, 0)} W.`, q: ['Stromverbrauch'] }; } },
    { id: 'feiertag', re: /feiertag/, f: (H) => { const m = L.a(H, 'calendar.deutschland_he', 'message'), t = L.a(H, 'calendar.deutschland_he', 'start_time'); return m && { a: `Nächster Feiertag: ${m}, ${L.tag(t)}.`, q: ['Feiertage HE'] }; } },
    { id: 'einkauf', re: /einkauf/, f: async (H) => { const id = Object.keys(H.states).find((x) => /shopping_list/.test(x)); if (!id) return null;
        try { const r = await H.callWS({ type: 'todo/item/list', entity_id: id }); const o = (r.items || []).filter((i) => i.status === 'needs_action').map((i) => i.summary);
          return { a: o.length ? `Auf der Einkaufsliste: ${L.liste(o.slice(0, 10))}${o.length > 10 ? ' …' : ''}.` : 'Die Einkaufsliste ist leer.', q: ['Einkaufsliste'] }; } catch (e) { return null; } } },
  ];
  // Lampen nur aus der Beleuchtungs-Karte (Übersicht-Dashboard); Rückfall: feste Liste vom 17.12.2026
  const LAMPEN_FEST = [['Flur', ['light.led_kerzen_flur:LED Kerzen']], ['Spielzimmer', ['light.hue_go:Hue Go']], ['Esszimmer', ['light.esstisch', 'light.h619a_113e', 'light.go_table_lamp_1', 'light.cob_strip_saunaalt', 'light.led_kerzen_essen:LED Kerzen']],
    ['Küche', ['light.kuche', 'light.holzbalken', 'light.signe_gradient']], ['Wohnen', ['light.stehlampe_wohnbereich', 'light.wohnwand', 'light.rgb_lampen', 'light.led_kerzen']], ['Emilian', ['light.hangelampe_emilian']],
    ['Sauna', ['light.sauna', 'light.cob_strip_sauna']], ['Weihnachten', ['light.koogeek_p1_b4e2a0_outlet:Weihnachtsstern', 'light.mss210_9791_outlet1:Pyramide', 'light.ledvance_matter_outdoor_plug_eu:Gartenhaus']]]
    .map(([n, l]) => ({ n, l: l.map((x) => { const [e, name] = x.split(':'); return { e, name }; }) }));
  // Dashboard-Karten lesen (Übersicht), 1 h Cache – ELMO nutzt die Geräte der jeweiligen Karte
  let cfgCache = null;
  async function dashKarte(H, typ) {
    if (!cfgCache || !cfgCache.c || Date.now() - cfgCache.t > 3600000) { let c = null; try { c = await H.callWS({ type: 'lovelace/config', url_path: null }); } catch (e) {} if (c && c.views) cfgCache = { t: Date.now(), c }; else if (!cfgCache) return null; }
    const finde = (o) => { if (!o || typeof o !== 'object') return null; if (o.type === typ) return o; for (const k of Object.keys(o)) { const r = finde(o[k]); if (r) return r; } return null; };
    return cfgCache && cfgCache.c ? finde(cfgCache.c) : null;
  }
  const TUEREN_FEST = ['binary_sensor.haustur', 'binary_sensor.garagentur', 'binary_sensor.kellertur', 'binary_sensor.contact_sensor', 'binary_sensor.contact_sensor_2'];
  async function tuerenListe(H) { const k = await dashKarte(H, 'custom:tueren-karte-card'); const l = k && Array.isArray(k.entities) ? k.entities.map((e) => (typeof e === 'string' ? { entity: e } : e)).filter((e) => e.entity) : null;
    return l && l.length ? l : TUEREN_FEST.map((e) => ({ entity: e })); }
  let lampenCache = null;
  async function lampenRaeume(H) {
    if (lampenCache && Date.now() - lampenCache.t < 3600000) return lampenCache.v;
    let v = null;
    try { const k = await dashKarte(H, 'custom:beleuchtung-card'); if (k && Array.isArray(k.rooms)) v = k.rooms.map((r) => ({ n: r.name, l: (r.cards || []).filter((c) => c.entity).map((c) => ({ e: c.entity, name: c.name })) })).filter((r) => r.l.length); } catch (e) {}
    lampenCache = { t: v && v.length ? Date.now() : 0, v: v && v.length ? v : LAMPEN_FEST }; return lampenCache.v;
  }
  async function lokal(H, frage) {
    const q = String(frage).toLowerCase().replace(/[?!,]|\.(?!\d)/g, ' ')   /* v3.5: Punkt in Daten wie 24.12 behalten */.replace(/\s+/g, ' ').trim() + '?';
    for (const it of INTENTS) { if (!it.re.test(q)) continue;
      try { const r = await it.f(H, q); if (r && r.a) return { antwort: r.a.replace(/\.\.(?=\s|$)/g, '.'), quellen: r.q || [], unsicher: false, lokal: it.id, knopf: r.k || '' }; } catch (e) { console.warn('ELMO lokal', it.id, e); } }
    return null;
  }
  async function fragMitLog(H, frage, log, opt) {
    let erg = null, grund = '';
    try { erg = await lokal(H, frage); if (!erg && opt && opt.ki) erg = await frag(H, frage, log, opt);
      if (!erg) { erg = { antwort: L.pick(['Das kann ich noch nicht beantworten – ich hab mir die Frage gemerkt.', 'Dazu habe ich noch keinen Satz. Ist notiert!']), quellen: [], unsicher: true }; grund = 'nicht verstanden'; }
      else if (!erg.antwort) grund = 'keine Antwort'; else if (erg.unsicher) grund = 'unsicher'; }
    catch (e) { grund = 'Fehler: ' + String((e && (e.message || e.code)) || e || '').slice(0, 160); erg = { fehler: e }; }
    if (grund) { try { await H.callService('todo', 'add_item', { item: frage.slice(0, 250), description: `${new Date().toLocaleString('de-DE', { dateStyle: 'short', timeStyle: 'short' })} · ${H.user && H.user.name ? H.user.name + ' · ' : ''}${opt && opt.kurz ? 'ELMO-Karte' : 'Admin-Portal'} · ${grund}${erg && erg.antwort ? ' · Antwort: ' + erg.antwort : ''}` }, { entity_id: 'todo.elmo_lucken' }); erg.gemerkt = true; } catch (e) {} }
    if (erg && erg.fehler) throw erg.fehler;
    return erg;
  }
  window.elmoFragen = { frag: fragMitLog, fehlerText, woerter, merken, esc, VORSCHLAEGE };

  // ---------- Admin-Portal-Karte ----------
  if (customElements.get(TAG)) return;
  const CSS = `
    :host { display:block; }
    ha-card { padding:14px 16px 16px; }
    .hd { display:flex; align-items:center; gap:8px; font-size:14px; font-weight:600; margin-bottom:10px; color:var(--primary-text-color); }
    .hd ha-icon { --mdc-icon-size:18px; color:var(--secondary-text-color); display:flex; }
    .elmo { font-weight:600; background:linear-gradient(90deg,#2196f3 0%,#2f7dff 30%,#30d158 62%,#00e5ff 100%); -webkit-background-clip:text; background-clip:text; color:transparent; }
    .hd small { margin-left:auto; font-size:11px; font-weight:400; color:var(--secondary-text-color); }
    .ask { display:flex; align-items:center; gap:8px; height:44px; border-radius:var(--kasten-rundung,18px); background:rgba(118,118,128,.12); padding:0 6px 0 12px; }
    .ask input { flex:1; min-width:0; border:0; outline:none; background:none; color:var(--primary-text-color); font:14px -apple-system,BlinkMacSystemFont,system-ui,sans-serif; }
    .ask input::placeholder { color:var(--secondary-text-color); }
    .go { flex:0 0 auto; width:32px; height:32px; border:0; border-radius:16px; background:rgba(118,118,128,.3); color:var(--primary-text-color); display:grid; place-items:center; cursor:pointer; padding:0; }
    .go ha-icon { --mdc-icon-size:18px; display:flex; }
    .go[disabled] { opacity:.4; cursor:default; }
    .chips { display:flex; gap:6px; overflow-x:auto; scrollbar-width:none; margin-top:8px; padding-bottom:1px; }
    .chips::-webkit-scrollbar { display:none; }
    .chip { flex:0 0 auto; font-size:12px; line-height:1; padding:8px 10px; border-radius:15px; background:rgba(118,118,128,.24); color:var(--primary-text-color); cursor:pointer; white-space:nowrap; }
    .verlauf { display:flex; flex-direction:column; gap:8px; margin-top:12px; }
    .verlauf:empty { display:none; }
    .q { align-self:flex-end; max-width:85%; font-size:14px; line-height:1.4; padding:8px 12px; border-radius:16px 16px 4px 16px; background:rgba(118,118,128,.3); color:var(--primary-text-color); }
    .a { align-self:flex-start; max-width:100%; font-size:14px; line-height:1.5; padding:10px 12px; border-radius:16px 16px 16px 4px; background:rgba(118,118,128,.12); color:var(--primary-text-color); }
    .a.fehl { color:var(--secondary-text-color); font-size:12px; }
    .w { display:inline; opacity:0; filter:blur(.12em); animation:wein .55s ease forwards; }
    @keyframes wein { from { opacity:0; filter:blur(.12em); } to { opacity:1; filter:blur(0); } }
    .src { display:flex; flex-wrap:wrap; gap:4px; margin-top:8px; }
    .src span { font-size:11px; line-height:1; padding:5px 7px; border-radius:8px; background:rgba(118,118,128,.24); color:var(--secondary-text-color); }
    .lk { display:flex; justify-content:flex-end; margin-top:6px; }
    .lk span { font-size:11px; line-height:1; padding:6px 9px; border-radius:15px; background:rgba(118,118,128,.24); color:var(--secondary-text-color); cursor:pointer; }
    .lk span.hv { background:rgba(255,214,10,.2); color:#ffd60a; }
    .lk span.ok { background:rgba(48,209,88,.18); color:#30d158; cursor:default; }
    .dots { align-self:flex-start; display:flex; gap:4px; padding:12px 14px; border-radius:16px 16px 16px 4px; background:rgba(118,118,128,.12); }
    .dots i { width:6px; height:6px; border-radius:3px; background:var(--secondary-text-color); animation:pkt 1s infinite; }
    .dots i:nth-child(2) { animation-delay:.15s; } .dots i:nth-child(3) { animation-delay:.3s; }
    @keyframes pkt { 0%,100% { opacity:.25; } 50% { opacity:1; } }
    .neu { font-size:11px; color:var(--secondary-text-color); text-align:right; cursor:pointer; margin-top:6px; }
  `;

  class ElmoFragenCard extends HTMLElement {
    setConfig(c) { this._c = Object.assign({ entity: AI, vorschlaege: VORSCHLAEGE, luecken: 'todo.elmo_lucken', ki: false }, c || {}); this._log = this._log || []; this._alle = this._alle || []; }
    set hass(h) {
      this._h = h;
      if (!this._root) this._build();
      const admin = !!(h.user && h.user.is_admin); if (this._admin !== admin) { this._admin = admin; this.style.display = admin ? '' : 'none'; }
    }
    getCardSize() { return 3; }
    _build() {
      const r = this.attachShadow({ mode: 'open' }); this._root = r;
      r.innerHTML = `<style>${CSS}</style><ha-card>
        <div class="hd"><ha-icon icon="mdi:chat-question-outline"></ha-icon><span><span class="elmo">ELMO</span> fragen</span><small>lokal · ohne KI</small></div>
        <div class="ask"><input id="in" type="text" enterkeyhint="send" placeholder="Frag ELMO zu Wetter, Hausbild, Sauna, Enyaq …" autocomplete="off" autocorrect="on" autocapitalize="sentences" spellcheck="true"><button class="go" id="go" aria-label="Fragen"><ha-icon icon="mdi:arrow-up"></ha-icon></button></div>
        <div class="chips" id="ch">${this._c.vorschlaege.map((v) => `<span class="chip" data-v="${esc(v)}">${esc(v)}</span>`).join('')}</div>
        <div class="verlauf" id="vl"></div>
      </ha-card>`;
      const inp = r.getElementById('in');
      r.getElementById('go').addEventListener('click', () => this._frag(inp.value));
      inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); this._frag(inp.value); } });
      r.addEventListener('click', (e) => {
        const c = e.target.closest('[data-v]'); if (c) { inp.value = c.dataset.v; this._frag(c.dataset.v); return; }
        const lk = e.target.closest('[data-lk]'); if (lk && !lk.classList.contains('ok')) { const x = this._alle[+lk.dataset.lk]; lk.textContent = '…';
          merken(this._h, this._c.luecken, x).then(() => { lk.textContent = '✓ gemerkt'; lk.className = 'ok'; }, () => { lk.textContent = 'Merken ging nicht'; }); return; }
        if (e.target.closest('[data-neu]')) { this._log = []; r.getElementById('vl').innerHTML = ''; inp.focus(); }
      });
    }
    async _frag(text) {
      const frage = String(text || '').trim(); if (!frage || this._busy || !this._h) return;
      this._busy = true; const r = this._root, vl = r.getElementById('vl'), inp = r.getElementById('in'), go = r.getElementById('go');
      inp.value = ''; go.disabled = true;
      if (this._log.length === 0) vl.innerHTML = '';
      vl.insertAdjacentHTML('beforeend', `<div class="q">${esc(frage)}</div><div class="dots" id="dt"><i></i><i></i><i></i></div>`);
      let erg = null, fehler = '';
      try { erg = await fragMitLog(this._h, frage, this._log, { entity: this._c.entity, ki: !!this._c.ki }); if (!erg.antwort) fehler = 'ELMO hat nichts geantwortet. Versuch es gleich noch einmal.'; }
      catch (e) { fehler = fehlerText(e); }
      const dt = r.getElementById('dt'); if (dt) dt.remove();
      if (fehler) vl.insertAdjacentHTML('beforeend', `<div class="a fehl">${esc(fehler)}</div>`);
      else {
        const x = { q: frage, a: erg.antwort, quellen: erg.quellen }; this._log.push(x); if (this._log.length > 6) this._log.shift(); this._alle.push(x); const nr = this._alle.length - 1;
        vl.insertAdjacentHTML('beforeend', `<div class="a">${woerter(erg.antwort)}${erg.quellen.length ? `<div class="src">${erg.quellen.map((q) => `<span>${esc(q)}</span>`).join('')}</div>` : ''}${this._c.luecken ? `<div class="lk"><span data-lk="${nr}" class="${erg.gemerkt ? 'ok' : erg.unsicher ? 'hv' : ''}">${erg.gemerkt ? '✓ automatisch gemerkt' : 'Lücke merken'}</span></div>` : ''}</div>`);
        if (!r.querySelector('[data-neu]')) r.querySelector('ha-card').insertAdjacentHTML('beforeend', '<div class="neu" data-neu="1">Neues Gespräch</div>');
      }
      this._busy = false; go.disabled = false;
    }
  }
  customElements.define(TAG, ElmoFragenCard);
  window.customCards = window.customCards || [];
  window.customCards.push({ type: TAG, name: 'ELMO fragen', description: 'Fragen zu Wetter-Regeln und Haus an Gemini (ai_task)' });
})();
