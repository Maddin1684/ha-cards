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
  async function fragMitLog(H, frage, log, opt) {
    let erg = null, grund = '';
    try { erg = await frag(H, frage, log, opt); if (!erg.antwort) grund = 'keine Antwort'; else if (erg.unsicher) grund = 'unsicher'; }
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
    .ask { display:flex; align-items:center; gap:8px; height:44px; border-radius:10px; background:rgba(118,118,128,.12); padding:0 6px 0 12px; }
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
    setConfig(c) { this._c = Object.assign({ entity: AI, vorschlaege: VORSCHLAEGE, luecken: 'todo.elmo_lucken' }, c || {}); this._log = this._log || []; this._alle = this._alle || []; }
    set hass(h) {
      this._h = h;
      if (!this._root) this._build();
      const admin = !!(h.user && h.user.is_admin); if (this._admin !== admin) { this._admin = admin; this.style.display = admin ? '' : 'none'; }
    }
    getCardSize() { return 3; }
    _build() {
      const r = this.attachShadow({ mode: 'open' }); this._root = r;
      r.innerHTML = `<style>${CSS}</style><ha-card>
        <div class="hd"><ha-icon icon="mdi:chat-question-outline"></ha-icon><span><span class="elmo">ELMO</span> fragen</span><small>Wetter-Regeln & Haus</small></div>
        <div class="ask"><input id="in" type="text" enterkeyhint="send" placeholder="Frag ELMO zu Wetter, Hausbild, Sauna, Enyaq …" autocomplete="off"><button class="go" id="go" aria-label="Fragen"><ha-icon icon="mdi:arrow-up"></ha-icon></button></div>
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
      try { erg = await fragMitLog(this._h, frage, this._log, { entity: this._c.entity }); if (!erg.antwort) fehler = 'ELMO hat nichts geantwortet. Versuch es gleich noch einmal.'; }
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
