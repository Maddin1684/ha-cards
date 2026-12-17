// akuthinweis-card v0.20 (17.12.2026): Wischen am Banner scrollt das Dashboard nicht mehr mit (touch-action: none, touchmove abgefangen, Pointer-Capture).
// akuthinweis-card v0.19 (17.12.2026): „Zur Karte“ raus – nach Bestätigen/Schalten springt es automatisch zur Karte; × bei Person/Tier raus, Ausblenden per Hochwischen.
// akuthinweis-card v0.18 (17.12.2026): Gesehen = weg mit Ruhezeit je Meldung (z. B. Gewitter 1 Std., UV 24 Std., Standard 3 Std.) – kommt erst danach und nur bei neuem Anlass wieder; Banner wegwischen = gesehen; Person/Tier mit ×, damit nicht zwangsläufig der Stream aufgeht; Bestätigungs-Fenster mit „Zur Karte ↗“ (außer Einsatz).
// akuthinweis-card v0.17 (17.12.2026): UV aus dem aktuellen Messwert der Wetterstation (sensor.gw1100a_uv_index_mittel_15min) statt Vorhersage – ab 6 orange, ab 8 rot.
// akuthinweis-card v0.16 (17.12.2026): + Badfenster schließen (wie Automation „Badfenster 10 Minuten“, unter 8 °C), Laden fertig/abgebrochen, Wäsche liegt seit 1 Std., Zigbee-Geräte ohne Empfang, Strom wieder da.
// akuthinweis-card v0.15 (17.12.2026): Aufleuchten mit minimaler Pause (0,2 s nach Start des Aufploppens).
// akuthinweis-card v0.14 (17.12.2026): Aufleuchten startet direkt beim Aufploppen (keine Pause mehr).
// akuthinweis-card v0.13 (17.12.2026): Erscheinen schneller (0,55 s), danach kurzes helles Aufleuchten nach außen (0,5 s).
// akuthinweis-card v0.12 (17.12.2026): Beim Erscheinen kein harter Ring mehr, sondern kurzes weiches Glimmen nach außen in der Meldungsfarbe.
// akuthinweis-card v0.11 (17.12.2026): „Mit Sonne laden“ raus, stattdessen reine Meldung PV-Überschuss (Sprung Energie); neu Warmwasser unter 40 °C bei Warmwasser aus (Solar-Puffer) mit „Warmwasser zuschalten“.
// akuthinweis-card v0.10 (17.12.2026): Goldenes Licht, Pollen und Schnee raus.
// akuthinweis-card v0.9 (17.12.2026): Wetter ohne „Regen kommt“ und ohne DWD-Meldungen (Hagel raus) – DWD bleibt im Ticker.
// akuthinweis-card v0.8 (17.12.2026): Einsatz wieder mit „Gesehen“-Knopf statt Sprung (Details stehen ohnehin im Ticker).
// akuthinweis-card v0.7 (17.12.2026): eigene Gruppe Wetter – Regen kommt (Nowcast), Gewitter zieht auf, Hagel, Frost heute Nacht, goldenes Licht, Regenbogen, Nebel, UV, Pollen; ISS, Polarlicht, Glätte, Schnee dorthin verschoben.
// akuthinweis-card v0.6 (17.12.2026): + hoher Netzbezug, PV-Überschuss → mit Sonne laden (Knopf), Saugroboter steckt fest, Schnee beginnt.
// akuthinweis-card v0.5 (17.12.2026): Person/Tier – Antippen öffnet direkt den Live-Stream der Kamera im Sheet (ha-camera-stream, Rückfall HA-Kamerafenster), gilt als gesehen.
// akuthinweis-card v0.4 (17.12.2026): Person/Tier mit Kamera-Standbild (rechts im Banner, in der Pille rund statt Icon); Abkühlpause und Admin-Meldung raus; Icons wie in Martins Karten (mein:abfall-gelb, mein:sauna-huette, mdi:creation für Polarlicht, mdi:car-traction-control für Glätte); Tier ergänzt.
// akuthinweis-card v0.3 (17.12.2026): Banner schrumpft nach 8 s zur Pille (Icon + Kurzwort) unter der Dynamic Island, Tippen klappt auf; neue Meldung kommt groß. Neu: Enyaq morgens vorklimatisieren (Knopf), Tonnen, ISS, Polarlicht, Sauna bereit/Abkühlpause, Wäsche fertig, Pegel Elmbach, Glätte, Admin „Anstehend“. Antippen = gesehen + Sprung zur Karte (statt „Gesehen“-Knopf), auch beim Einsatz. Info-Meldungen verschwinden nach 30 s.
// akuthinweis-card v0.2 (17.12.2026): Martins Auswahl – Einsatz, Alarm 1:00 + Tür offen, Wasser 45 Min., Fenster offen bei Regen/Gewitter/Sturm, Enyaq < 30 % nicht eingesteckt, alle weg + Licht/Fenster; bisherige Hinweise ohne Pfeil.
// akuthinweis-card v0.1 (17.12.2026): Test – Akuthinweis als Banner oben (aus der Dynamic Island) oder unten, Antippen öffnet Entscheidungs-Sheet von unten, Fristlinie für geparkte Entscheidungen. Nur Simulation (demo: true), schaltet nichts.
(() => {
const V = '0.20';
const KLEIN_NACH = 8000;   // ms bis das Banner zur Pille schrumpft
// Ruhezeit nach „gesehen“ (Std.): die Meldung kommt frühestens danach wieder – und nur, wenn der Anlass neu entsteht
const RUHE = { gewitterfenster: 1, gewitterkommt: 1, uv: 24, iss: 12, polar: 6, frostnacht: 24, nebel: 12, regenbogen: 6, tonne: 12, wind: 3, pv: 24, netz: 3, waescheliegt: 2, person: 0.25, tier: 0.25, tuer: 1 };
const RUHE_STD = 3;
const C = { rot: '#ff453a', wetter: '#f56300', blau: '#0a84ff', gruen: '#30d158', gelb: '#ffd60a', lila: '#bf5af2', info: '#aeaeb2', enyaq: 'rgb(64,200,224)' };

// Simulierte Meldungen (nur Test). g = Gruppe im Test-Panel, kurz = Text in der Pille,
// sheet = Entscheidung per Knopf, sprung = Antippen springt zur Karte (gilt als gesehen), dauer = s bis weg
const SZ = [
  // bisherige Akuthinweise (Zustand)
  { g: 'Bisher', k: 'tuer', n: 'Tür offen', kurz: 'Tür', c: C.rot, i: 'mdi:door-open', t: 'Haustür offen', s: 'seit 22:01 Uhr', sprung: 'Türen und Fenster' },
  { g: 'Bisher', k: 'person', n: 'Person', kurz: 'Hof', c: C.rot, i: 'mdi:walk', t: 'Person im Hof', s: 'Hof-Kamera · gerade eben', bild: 'hof' },
  { g: 'Bisher', k: 'tier', n: 'Tier', kurz: 'Garten', c: C.gelb, i: 'mdi:paw', t: 'Tier im Garten', s: 'Garten-Kamera · Katze', bild: 'garten' },
  { g: 'Bisher', k: 'wind', n: 'Wind', kurz: '72', c: C.wetter, i: 'mdi:weather-windy', t: 'Böen 72 km/h', s: 'Wetterstation · Dachgiebel', sprung: 'Wetterstation' },
  // Bestätigen per Knopf
  { g: 'Bestätigen', k: 'einsatz', n: 'Einsatz', kurz: 'Einsatz', c: C.rot, i: 'mdi:fire-truck', t: 'Einsatz', s: 'Alarm 22:04 Uhr',
    sheet: { t: 'Einsatz', p: 'Alarmierung über apager um 22:04 Uhr. Details stehen im Ticker.', m: 'apager', b: ['Gesehen'], ok: 'Gesehen – auf allen Geräten weg' } },
  { g: 'Bestätigen', k: 'enyaqmorgen', karte: 'Enyaq', n: 'Enyaq morgens', kurz: 'Klima?', c: C.enyaq, i: 'mdi:car-defrost-front', t: 'Enyaq vorklimatisieren?', s: '−2 °C · Scheiben vereist', frist: 70,
    sheet: { t: 'Enyaq vorklimatisieren', p: 'Draußen −2 °C, die Scheiben sind vereist. Akku 64 %, Reichweite reicht.', m: 'Werktags ab 6:15 Uhr · nicht im Home Office', b: ['Klima an', 'Heute nicht'], ok: 'Klima läuft · Ziel 22 °C' } },
  { g: 'Bestätigen', k: 'alarm', karte: 'Alarmanlage', n: 'Alarm + Tür', kurz: 'Alarm', c: C.rot, i: 'mdi:shield-lock-open-outline', t: 'Alarm 1:00 Uhr – Haustür offen', s: 'Alarmanlage wartet',
    sheet: { t: 'Alarmanlage nicht scharf', p: 'Um 1:00 Uhr sollte die Alarmanlage scharf schalten, die Haustür ist aber noch offen.', m: 'Alarm Nacht · Tür-Sensor', b: ['Trotzdem scharf schalten', 'Warten, bis die Tür zu ist'], ok: 'Alarmanlage scharf' } },
  { g: 'Bestätigen', k: 'wasser', karte: 'Wasser', n: 'Wasser', kurz: '45 Min.', c: C.blau, i: 'mdi:water-alert', t: 'Wasser läuft seit 45 Min.', s: '6 L/min am Stück',
    sheet: { t: 'Wasser läuft seit 45 Min.', p: 'Durchgehend etwa 6 L/min – länger als jede Dusche bisher.', m: 'flowIQ · Hinweis über 10 L/min bleibt wie gehabt', b: ['Ist gewollt', 'Prüfe ich'], ok: 'Vermerkt – kein Hinweis, bis es stoppt', later: true } },
  { g: 'Bestätigen', k: 'regen', karte: 'Türen und Fenster', n: 'Fenster + Regen', kurz: 'Fenster', c: C.blau, i: 'mdi:window-open-variant', t: 'Regen in 10 Min. – Badfenster offen', s: 'Nowcast',
    sheet: { t: 'Regen in 10 Min.', p: 'Das Badfenster ist noch gekippt.', m: 'Nowcast · Fenster-Sensor', b: ['Ok, mache ich zu'], ok: 'Hinweis bleibt, bis das Fenster zu ist' } },
  { g: 'Bestätigen', k: 'gewitterfenster', karte: 'Türen und Fenster', n: 'Fenster + Gewitter', kurz: 'Fenster', c: C.wetter, i: 'mdi:weather-lightning', t: 'Gewitter – 2 Fenster offen', s: 'Blitz vor 2 Min. · ca. 8 km',
    sheet: { t: 'Gewitter in der Nähe', p: 'Badfenster und Schlafzimmerfenster sind offen.', m: 'Blitzsensor · Fenster-Sensoren', b: ['Ok, mache ich zu'], ok: 'Hinweis bleibt, bis die Fenster zu sind' } },
  { g: 'Bestätigen', k: 'sturmfenster', karte: 'Türen und Fenster', n: 'Fenster + Sturm', kurz: 'Fenster', c: C.wetter, i: 'mdi:weather-windy', t: 'Sturmböen ab 23 Uhr – Fenster offen', s: 'DWD-Warnung',
    sheet: { t: 'Sturmböen bis 85 km/h', p: 'DWD-Warnung ab 23 Uhr. Das Schlafzimmerfenster ist offen.', m: 'DWD · Fenster-Sensor', b: ['Ok, mache ich zu'], ok: 'Hinweis bleibt, bis das Fenster zu ist' } },
  { g: 'Bestätigen', k: 'enyaq', karte: 'Enyaq', n: 'Enyaq abends', kurz: '24 %', c: C.enyaq, i: 'mdi:ev-plug-type2', t: 'Enyaq 24 % – nicht eingesteckt', s: 'Ladekabel',
    sheet: { t: 'Enyaq nicht eingesteckt', p: 'Akku bei 24 %, das Ladekabel steckt nicht.', m: 'Škoda · Wallbox · ab 20 Uhr', b: ['Ok, stecke ich ein'], ok: 'Erinnerung bestätigt', later: true } },
  { g: 'Bestätigen', k: 'weg', karte: 'Licht', n: 'Alle weg', kurz: 'Licht', c: C.gelb, i: 'mdi:home-export-outline', t: 'Alle weg – Licht im Wohnzimmer an', s: 'seit 10 Min. niemand zu Hause',
    sheet: { t: 'Niemand zu Hause', p: 'Im Wohnzimmer brennt noch Licht, das Badfenster ist gekippt.', m: 'Personen · Beleuchtung · Fenster', b: ['Licht aus', 'Passt so'], ok: 'Licht aus – Fenster bitte selbst prüfen' } },
  { g: 'Bestätigen', k: 'warmwasser', karte: 'Heizung', n: 'Warmwasser', kurz: '38°', c: C.gelb, i: 'mdi:water-boiler', t: 'Warmwasser unter 40 °C', s: 'Solar-Puffer 38 °C · Warmwasser aus',
    sheet: { t: 'Warmwasser unter 40 °C', p: 'Der Solar-Puffer hat nur noch 38 °C und das Warmwasser ist aus.', m: 'Solar-Puffer · Heizung', b: ['Warmwasser zuschalten', 'Nicht nötig'], ok: 'Warmwasser an' } },
  { g: 'Bestätigen', k: 'badfenster', karte: 'Türen und Fenster', n: 'Badfenster', kurz: 'Bad', c: C.blau, i: 'mdi:window-open-variant', t: 'Badfenster schließen', s: 'seit 10 Min. offen · draußen 3 °C',
    sheet: { t: 'Badfenster schließen', p: 'Das Badfenster ist seit 10 Min. offen, draußen sind es 3 °C.', m: 'Badfenster 10 Minuten · unter 8 °C', b: ['Ok, mache ich zu'], ok: 'Hinweis bleibt, bis das Fenster zu ist' } },
  // Antippen = gesehen + Sprung
  { g: 'Antippen = Sprung', k: 'tonne', n: 'Tonne', kurz: 'Gelb', c: C.gelb, i: 'mein:abfall-gelb', t: 'Morgen Gelbe Tonne', s: 'heute Abend rausstellen', sprung: 'Abfallkalender' },
  { g: 'Wetter', k: 'gewitterkommt', n: 'Gewitter zieht auf', kurz: '25 km', c: C.wetter, i: 'mdi:weather-lightning-rainy', t: 'Gewitter zieht auf', s: 'Blitze in 25 km · kommt näher', sprung: 'ELMO-Radar' },
  { g: 'Wetter', k: 'frostnacht', n: 'Frost heute Nacht', kurz: '−4°', c: C.blau, i: 'mdi:snowflake-thermometer', t: 'Frost heute Nacht · bis −4 °C', s: 'erster Frost seit 9 Tagen', sprung: 'Wetter' },
  { g: 'Wetter', k: 'regenbogen', n: 'Regenbogen', kurz: 'Bogen', c: C.wetter, i: 'mdi:weather-partly-rainy', t: 'Regenbogen möglich', s: 'Sonne im Westen, Regen im Osten · Blick nach Osten', sprung: 'Wetter-Kamera', dauer: 600 },
  { g: 'Wetter', k: 'nebel', n: 'Nebel', kurz: 'Nebel', c: C.info, i: 'mdi:weather-fog', t: 'Dichter Nebel', s: 'Sicht unter 150 m · Arbeitsweg langsamer', sprung: 'Wetter' },
  { g: 'Wetter', k: 'uv', n: 'UV hoch', kurz: 'UV 7', c: C.wetter, i: 'mdi:weather-sunny-alert', t: 'UV-Index 7 · jetzt hoch', s: 'Wetterstation · Mittel 15 Min. · Sonnenschutz', sprung: 'Wetterstation' },
  { g: 'Wetter', k: 'iss', n: 'ISS', kurz: '18:42', c: C.gelb, i: 'mdi:space-station', t: 'ISS um 18:42 Uhr sichtbar', s: '5 Min. · von West nach Ost · hell', sprung: 'Wetter · ISS', dauer: 30 },
  { g: 'Wetter', k: 'polar', n: 'Polarlicht', kurz: 'Kp 6', c: C.lila, i: 'mdi:creation', t: 'Polarlicht möglich', s: 'Kp 6 · klarer Himmel · Blick nach Norden', sprung: 'Wetter · Polarlicht' },
  { g: 'Antippen = Sprung', k: 'saunabereit', n: 'Sauna bereit', kurz: '80°', c: C.rot, i: 'mein:sauna-huette', t: 'Sauna bereit · 80 °C', s: 'aufgeheizt in 38 Min. · Aufguss wählen?', sprung: 'Sauna' },
  { g: 'Antippen = Sprung', k: 'waesche', n: 'Wäsche fertig', kurz: 'Wäsche', c: C.gruen, i: 'mdi:washing-machine', t: 'Waschmaschine fertig', s: 'Baumwolle 40° · seit 5 Min.', sprung: 'Wäsche' },
  { g: 'Antippen = Sprung', k: 'pegel', n: 'Pegel Elmbach', kurz: '52 cm', c: C.gelb, i: 'mdi:waves-arrow-up', t: 'Elmbach 52 cm', s: 'steigt · +8 cm in 1 Std.', sprung: 'Wetterstation · Pegel' },
  { g: 'Wetter', k: 'glaette', n: 'Glätte', kurz: 'Glatt', c: C.blau, i: 'mdi:car-traction-control', t: 'Glätte möglich', s: 'Boden 0 °C · nass · Treppe vorsichtig', sprung: 'Wetter' },
  { g: 'Antippen = Sprung', k: 'netz', n: 'Netzbezug', kurz: '6,4 kW', c: C.rot, i: 'mdi:transmission-tower-import', t: 'Hoher Netzbezug · 6,4 kW', s: 'seit 5 Min. · Sauna + Herd', sprung: 'Energie' },
  { g: 'Antippen = Sprung', k: 'pv', n: 'PV-Überschuss', kurz: '3,1 kW', c: C.gelb, i: 'mdi:solar-power-variant', t: 'PV-Überschuss 3,1 kW', s: 'Solar liefert mehr, als das Haus braucht', sprung: 'Energie' },
  { g: 'Antippen = Sprung', k: 'sauger', n: 'Sauger', kurz: 'Sauger', c: C.rot, i: 'mdi:robot-vacuum', t: 'Saugroboter steckt fest', s: 'Wohnzimmer · unter dem Sofa', sprung: 'Saugroboter' },
  { g: 'Antippen = Sprung', k: 'ladenfertig', n: 'Laden fertig', kurz: '80 %', c: C.gruen, i: 'mdi:ev-station', t: 'Enyaq fertig geladen · 80 %', s: '24,6 kWh · 3 Std. 12 Min.', sprung: 'Enyaq', dauer: 30 },
  { g: 'Antippen = Sprung', k: 'ladenab', n: 'Laden abgebrochen', kurz: 'Laden', c: C.rot, i: 'mdi:battery-alert-variant-outline', t: 'Laden abgebrochen · 46 %', s: 'Wallbox meldet Fehler · seit 21:12 Uhr', sprung: 'Enyaq' },
  { g: 'Antippen = Sprung', k: 'waescheliegt', n: 'Wäsche liegt', kurz: '1 Std.', c: C.gelb, i: 'mdi:washing-machine', t: 'Wäsche liegt seit 1 Std. in der Maschine', s: 'Baumwolle 40° · fertig um 20:15 Uhr', sprung: 'Wäsche' },
  { g: 'Antippen = Sprung', k: 'zigbeeweg', n: 'Zigbee weg', kurz: '5 weg', c: C.rot, i: 'mdi:access-point-network-off', t: '5 Zigbee-Geräte ohne Empfang', s: 'seit 4 Min. · Watchdog startet gleich neu', sprung: 'Zigbee' },
  { g: 'Antippen = Sprung', k: 'stromda', n: 'Strom wieder da', kurz: 'Strom', c: C.gruen, i: 'mdi:transmission-tower', t: 'Strom wieder da', s: 'Ausfall 12 Min. · USV hat überbrückt', dauer: 30 },
  { g: 'Antippen = Sprung', k: 'zigbee', n: 'Info', kurz: 'Zigbee', c: C.info, i: 'mdi:zigbee', t: 'Zigbee2MQTT neu gestartet', s: 'Watchdog · 4 Geräte wieder da', dauer: 30 },
];

const CSS_BANNER = `
:host{all:initial}
*{box-sizing:border-box}
.b{position:fixed;left:0;right:0;margin:0 auto;width:min(520px,calc(100vw - 20px));height:56px;z-index:9000;
 display:flex;align-items:center;gap:11px;padding:0 14px;border-radius:16px;cursor:pointer;overflow:hidden;touch-action:none;overscroll-behavior:contain;-webkit-user-select:none;user-select:none;
 font-family:-apple-system,BlinkMacSystemFont,system-ui,sans-serif;color:#fff;-webkit-tap-highlight-color:transparent;
 background:linear-gradient(90deg,color-mix(in srgb,var(--c) 26%,transparent) 0%,color-mix(in srgb,var(--c) 6%,transparent) 45%,transparent 75%),rgba(48,46,66,.58);
 -webkit-backdrop-filter:blur(18px) saturate(1.5);backdrop-filter:blur(18px) saturate(1.5);
 transition:width .45s cubic-bezier(.2,.9,.25,1),height .45s cubic-bezier(.2,.9,.25,1),border-radius .45s,padding .45s,transform .45s cubic-bezier(.2,.9,.25,1),opacity .3s}
.b.oben{top:calc(env(safe-area-inset-top,0px) + 8px);box-shadow:0 10px 28px rgba(0,0,0,.35)}
.b.unten{bottom:calc(env(safe-area-inset-bottom,0px) + 12px)}
.b.weg.oben{transform:translateY(-150%) scale(.4,.5);opacity:0;pointer-events:none}
.b.weg.unten{transform:translateY(150%);opacity:0;pointer-events:none}
.b.neu.oben{animation:inselT .55s cubic-bezier(.2,.9,.25,1),glimmT .6s ease-out .2s}
.b.neu.unten{animation:inselU .45s ease-out,glimmU .6s ease-out .15s}
@keyframes inselT{0%{transform:translateY(-46px) scale(.3,.42);opacity:0;border-radius:22px}100%{transform:none;opacity:1}}
@keyframes glimmT{0%{box-shadow:0 10px 28px rgba(0,0,0,.35),0 0 0 0 transparent}25%{box-shadow:0 10px 28px rgba(0,0,0,.35),0 0 22px 5px color-mix(in srgb,var(--c) 75%,transparent)}100%{box-shadow:0 10px 28px rgba(0,0,0,.35),0 0 36px 12px transparent}}
@keyframes inselU{0%{transform:translateY(30px);opacity:0}100%{transform:none;opacity:1}}
@keyframes glimmU{0%{box-shadow:0 0 0 0 transparent}25%{box-shadow:0 0 22px 5px color-mix(in srgb,var(--c) 75%,transparent)}100%{box-shadow:0 0 36px 12px transparent}}
.b ha-icon.ic{--mdc-icon-size:22px;color:var(--c);flex:none}
.tx{flex:1;min-width:0;white-space:nowrap}
.t{font-size:14px;font-weight:600;line-height:1.3;overflow:hidden;text-overflow:ellipsis}
.s{font-size:12px;color:rgba(235,235,245,.6);line-height:1.3;overflow:hidden;text-overflow:ellipsis}
.go{--mdc-icon-size:20px;color:rgba(235,235,245,.45);flex:none}
.x{flex:none;width:30px;height:30px;margin-right:-6px;border:0;border-radius:15px;background:rgba(118,118,128,.3);color:rgba(235,235,245,.7);display:grid;place-items:center;cursor:pointer;min-height:0;padding:0}
.x ha-icon{--mdc-icon-size:16px}
.b.klein .x{display:none}
.zk{margin-left:auto;flex:none;height:30px;min-height:0;padding:0 12px;border-radius:15px;font-size:13px;display:flex;gap:4px;align-items:center;background:rgba(118,118,128,.3);color:#fff}
.zk ha-icon{--mdc-icon-size:15px}
.k{display:none;font-size:13px;font-weight:600;white-space:nowrap}
.f{position:absolute;left:0;bottom:0;height:2px;background:var(--c);opacity:.8}
/* Pille */
.b.klein{width:118px;height:34px;border-radius:17px;padding:0 12px;gap:7px;justify-content:center}
.b.klein .tx,.b.klein .go,.b.klein .f{display:none}
.b.klein .k{display:block}
.b.klein ha-icon.ic{--mdc-icon-size:17px}
.pic{width:44px;height:33px;border-radius:7px;object-fit:cover;flex:none;background:#222}
.b.klein .pic{width:24px;height:24px;border-radius:50%;order:-1}
.b.klein.mitbild ha-icon.ic{display:none}
.b.klein.oben{box-shadow:0 6px 16px rgba(0,0,0,.3)}
.sp{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%) scale(.9);z-index:9003;opacity:0;pointer-events:none;transition:opacity .25s,transform .25s;
 font-family:-apple-system,BlinkMacSystemFont,system-ui,sans-serif;font-size:14px;color:#fff;background:rgba(30,30,40,.9);
 -webkit-backdrop-filter:blur(20px);backdrop-filter:blur(20px);border-radius:14px;padding:12px 16px;display:flex;gap:8px;align-items:center}
.sp.on{opacity:1;transform:translate(-50%,-50%) scale(1)}
.sp ha-icon{--mdc-icon-size:18px;color:#30d158}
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
.kopf .s{margin-top:8px;white-space:normal}
.vid{margin-top:12px;border-radius:14px;overflow:hidden;aspect-ratio:16/9;background:#000}
.vid ha-camera-stream{display:block;width:100%;height:100%}
.btns{display:grid;gap:8px;margin-top:14px}
button{font:inherit;font-size:16px;border:0;border-radius:14px;min-height:46px;cursor:pointer;color:#fff;background:rgba(118,118,128,.3)}
button.pri{background:#30d158;color:#000;font-weight:600}
button.lnk{background:none;color:rgba(235,235,245,.6);min-height:38px;font-size:15px}
button:focus-visible{outline:2px solid #fff;outline-offset:2px}
@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
`;

class AkuthinweisCard extends HTMLElement {
  setConfig(c) { this._c = Object.assign({ position: 'oben', demo: true }, c || {}); this._pos = this._pos || this._c.position; this._render(); }
  set hass(h) { this._hass = h; }
  getCardSize() { return 6; }

  connectedCallback() {
    if (!this._host) {
      this._host = document.createElement('div');
      this._host.setAttribute('data-akuthinweis', V);
      const r = this._host.attachShadow({ mode: 'open' });
      r.innerHTML = `<style>${CSS_BANNER}</style><div class="b weg"></div><div class="dim"></div><div class="sh"></div><div class="sp"></div>`;
      this._b = r.querySelector('.b'); this._dim = r.querySelector('.dim'); this._sh = r.querySelector('.sh'); this._sp = r.querySelector('.sp');
      this._b.addEventListener('click', () => { if (this._wisch) { this._wisch = false; return; } this._tap(); });
      // Wegwischen (oben nach oben, unten nach unten) = gesehen
      let y0 = null;
      this._b.addEventListener('touchmove', e => e.preventDefault(), { passive: false });
      this._b.addEventListener('pointerdown', e => { this._wisch = false; y0 = e.clientY; try { this._b.setPointerCapture(e.pointerId); } catch (_) {} this._b.style.transition = 'none'; });
      this._b.addEventListener('pointermove', e => { if (y0 === null) return; const dy = e.clientY - y0; const r = this._pos === 'oben' ? Math.min(dy, 0) : Math.max(dy, 0); if (Math.abs(r) > 4) this._b.style.transform = `translateY(${r}px)`; });
      const los = e => { if (y0 === null) return; const dy = e.clientY - y0; y0 = null; this._b.style.transition = ''; this._b.style.transform = '';
        if ((this._pos === 'oben' && dy < -28) || (this._pos === 'unten' && dy > 28)) { this._wisch = true; this._gesehenWeg(); } };
      this._b.addEventListener('pointerup', los); this._b.addEventListener('pointercancel', los);
      this._dim.addEventListener('click', () => this._zu());
    }
    document.body.appendChild(this._host);
    this._b.classList.remove('oben', 'unten'); this._b.classList.add(this._pos);
  }
  disconnectedCallback() { this._uhren(); this._host && this._host.remove(); }
  _uhren() { clearTimeout(this._tt); clearTimeout(this._tk); clearTimeout(this._td); clearTimeout(this._ts); }

  _render() {
    if (!this.shadowRoot) this.attachShadow({ mode: 'open' });
    const seg = (v, l) => `<button data-p="${v}" class="${this._pos === v ? 'an' : ''}">${l}</button>`;
    const gruppen = [...new Set(SZ.map(s => s.g))];
    const pill = (s) => `<button data-k="${s.k}" style="--c:${s.c}"><ha-icon icon="${s.i}" style="color:${s.c}"></ha-icon>${s.n}</button>`;
    this.shadowRoot.innerHTML = `<style>
      ha-card{padding:14px 16px 16px}
      .h{font-size:14px;font-weight:600;color:var(--primary-text-color)}
      .u{font-size:12px;color:var(--secondary-text-color);margin:2px 0 12px}
      .seg{display:flex;background:rgba(118,118,128,.24);border-radius:9px;padding:2px;margin-bottom:6px}
      .seg button{flex:1;border:0;background:none;color:var(--primary-text-color);font:inherit;font-size:13px;height:28px;border-radius:7px;cursor:pointer}
      .seg button.an{background:#636366;color:#fff}
      .l{font-size:11px;color:var(--secondary-text-color);margin:12px 0 6px}
      .p{display:flex;flex-wrap:wrap;gap:8px}
      .p button{display:flex;align-items:center;gap:6px;height:30px;padding:0 12px;border-radius:15px;border:0;cursor:pointer;font:inherit;font-size:13px;color:var(--primary-text-color);background:rgba(118,118,128,.3)}
      .p ha-icon{--mdc-icon-size:16px}
      .p button.an{outline:1.5px solid var(--c);outline-offset:-1.5px}
    </style><ha-card>
      <div class="h">Akuthinweis · Simulation v${V}</div>
      <div class="u">Schaltet nichts. Nach 8 s wird das Banner zur Pille – antippen klappt es auf, nochmal antippen löst aus. Wegwischen oder Antippen = gesehen: dieselbe Meldung kommt erst nach ihrer Ruhezeit wieder.</div>
      <div class="seg">${seg('oben', 'Oben')}${seg('unten', 'Unten')}</div>
      ${gruppen.map(g => `<div class="l">${g}</div><div class="p">${SZ.filter(s => s.g === g).map(pill).join('')}</div>`).join('')}
      <div class="l">Steuern</div><div class="p">
        <button data-a="ok" style="--c:${C.gruen}"><ha-icon icon="mdi:check-circle" style="color:${C.gruen}"></ha-icon>Erledigt → nächste</button>
        <button data-a="aus" style="--c:#888"><ha-icon icon="mdi:close-circle-outline"></ha-icon>Keine Meldung</button>
        <button data-a="reset" style="--c:#888"><ha-icon icon="mdi:bell-ring-outline"></ha-icon>Gesehen zurücksetzen</button>
      </div></ha-card>`;
    this.shadowRoot.querySelectorAll('.seg button').forEach(b => b.onclick = () => { this._pos = b.dataset.p; this._render(); this.connectedCallback(); if (this._akt) this._zeig(this._akt, true); });
    this.shadowRoot.querySelectorAll('.p button').forEach(b => b.onclick = () => {
      if (b.dataset.k) { const m = SZ.find(s => s.k === b.dataset.k), r = this._ruhe(m);
        if (r) { const h = RUHE[m.k] ?? RUHE_STD; this._hinweis(`Schon gesehen – kommt frühestens in ${r > 3600e3 ? Math.ceil(r / 3600e3) + ' Std.' : Math.ceil(r / 60e3) + ' Min.'} wieder (Ruhe ${h < 1 ? h * 60 + ' Min.' : h + ' Std.'})`); }
        else this._zeig(m, true); }
      else if (b.dataset.a === 'reset') { this._seen = {}; this._hinweis('Gesehen-Liste geleert'); }
      else if (b.dataset.a === 'ok') this._erledigt(this._akt?.sheet?.ok || 'Erledigt');
      else this._weg();
      this.shadowRoot.querySelectorAll('.p button').forEach(x => x.classList.toggle('an', x === b && !!b.dataset.k));
    });
  }

  _kam(wo) {
    const st = this._hass && this._hass.states; if (!st) return '';
    return (this._c.kameras && this._c.kameras[wo]) || Object.keys(st).find(e => e.startsWith('camera.') && e.includes(wo) && st[e].attributes.entity_picture) || '';
  }
  _bild(wo) {   // Live-Standbild der Kamera (entity_picture mit Token), Kamera per Name gesucht
    const st = this._hass && this._hass.states; if (!st) return '';
    const id = this._kam(wo);
    const u = id && st[id].attributes.entity_picture;
    return u ? u + (u.includes('?') ? '&' : '?') + 't=' + Date.now() : '';
  }
  _zeig(s, neu) {
    if (!this._b) return;
    this._uhren();
    this._akt = s.k ? s : null;
    const b = this._b;
    const pfeil = s.sheet || s.sprung || s.bild;
    const bild = s.bild ? this._bild(s.bild) : '';
    b.style.setProperty('--c', s.c);
    b.classList.toggle('mitbild', !!bild);
    b.innerHTML = `<ha-icon class="ic" icon="${s.i}"></ha-icon><span class="k">${s.kurz || ''}</span><div class="tx"><div class="t">${s.t}</div><div class="s">${s.s}</div></div>${bild ? `<img class="pic" src="${bild}" alt="">` : ''}${pfeil ? `<ha-icon class="go" icon="${s.bild ? 'mdi:play-circle-outline' : s.sprung ? 'mdi:arrow-top-right' : 'mdi:chevron-right'}"></ha-icon>` : ''}${s.frist ? `<span class="f" style="width:${s.frist}%"></span>` : ''}`;
    const x = b.querySelector('.x'); if (x) x.addEventListener('click', ev => { ev.stopPropagation(); this._gesehenWeg(); });
    b.classList.remove('weg', 'neu', 'klein'); void b.offsetWidth;
    if (neu) b.classList.add('neu');
    if (s.k) this._tk = setTimeout(() => b.classList.add('klein'), KLEIN_NACH);
    if (s.dauer) this._td = setTimeout(() => this._weg(), s.dauer * 1000);
  }
  _gesehenWeg() { if (this._akt) (this._seen = this._seen || {})[this._akt.k] = Date.now(); this._weg(); }
  _ruhe(s) { const t = this._seen && this._seen[s.k]; if (!t) return 0; const h = RUHE[s.k] ?? RUHE_STD; const rest = t + h * 3600e3 - Date.now(); return rest > 0 ? rest : 0; }
  _hinweis(txt) { this._sp.innerHTML = `<ha-icon icon="mdi:bell-sleep-outline" style="color:#aeaeb2"></ha-icon>${txt}`; this._sp.classList.add('on'); clearTimeout(this._ts); this._ts = setTimeout(() => this._sp.classList.remove('on'), 2200); }
  _weg() { this._uhren(); this._akt = null; this._b && this._b.classList.add('weg'); this._zu(); }
  _tap() {
    const s = this._akt; if (!s) return;
    if (this._b.classList.contains('klein')) {   // Pille → wieder groß
      this._b.classList.remove('klein'); clearTimeout(this._tk);
      this._tk = setTimeout(() => this._b.classList.add('klein'), KLEIN_NACH);
      return;
    }
    if (s.bild) { this._stream(s); return; }
    if (s.sprung) { this._springe(s); return; }
    if (!s.sheet) return;
    const x = s.sheet;
    this._sh.style.setProperty('--c', s.c);
    this._sh.innerHTML = `<div class="grab"></div><div class="kopf"><ha-icon icon="${s.i}"></ha-icon><div style="flex:1"><div class="t">${x.t}</div><p>${x.p}</p><div class="s">${x.m}</div></div></div>
      <div class="btns">${x.b.map((t, j) => `<button class="${j ? '' : 'pri'}" data-j="${j}">${t}</button>`).join('')}${x.later ? '<button class="lnk" data-l="1">Später</button>' : ''}</div>`;
    this._sh.querySelectorAll('button').forEach(btn => btn.onclick = () => {
      if (btn.dataset.l) { this._zu(); this._b.classList.add('klein'); return; }
      (this._seen = this._seen || {})[s.k] = Date.now();
      const txt = +btn.dataset.j === 0 ? x.ok : 'Erledigt';
      if (s.karte) { this._zu(); this._springe({ k: s.k, sprung: s.karte, ok: txt }); return; }   // nach Bestätigen/Schalten automatisch zur Karte
      this._erledigt(txt);
    });
    this._dim.classList.add('on'); this._sh.classList.add('on');
    clearTimeout(this._tk);
  }
  _stream(s) {   // Person/Tier: Antippen öffnet direkt den Live-Stream (gilt als gesehen)
    (this._seen = this._seen || {})[s.k] = Date.now();
    const id = this._kam(s.bild), so = id && this._hass.states[id];
    this._weg();
    if (!so) return;
    if (!customElements.get('ha-camera-stream')) {   // Rückfall: HA-Kamera-Fenster
      const ev = new Event('hass-more-info', { bubbles: true, composed: true }); ev.detail = { entityId: id };
      (document.querySelector('home-assistant') || document.body).dispatchEvent(ev); return;
    }
    this._sh.style.setProperty('--c', s.c);
    this._sh.innerHTML = `<div class="grab"></div><div class="kopf"><ha-icon icon="${s.i}"></ha-icon><div style="flex:1"><div class="t">${s.t}</div><div class="s">${s.s} · live</div></div></div><div class="vid"></div><div class="btns"><button class="pri" data-z="1">Schließen</button></div>`;
    const cs = document.createElement('ha-camera-stream');
    cs.hass = this._hass; cs.stateObj = so; cs.muted = true; cs.controls = false; cs.allowExoPlayer = true;
    this._sh.querySelector('.vid').appendChild(cs);
    this._sh.querySelector('[data-z]').onclick = () => this._zu();
    this._dim.classList.add('on'); this._sh.classList.add('on');
  }
  _springe(s) {
    (this._seen = this._seen || {})[s.k] = Date.now();
    // Simulation: echte Version scrollt zur Karte bzw. öffnet das Fenster (z. B. Abfallkalender im Admin-Fenster)
    this._weg();
    this._sp.innerHTML = `<ha-icon icon="${s.ok ? 'mdi:check-circle' : 'mdi:arrow-top-right'}"></ha-icon>${s.ok ? s.ok + ' · ' : 'Gesehen · '}Sprung zu „${s.sprung}“`;
    this._sp.classList.add('on');
    this._ts = setTimeout(() => this._sp.classList.remove('on'), 2000);
  }
  _zu() { this._dim && this._dim.classList.remove('on'); if (this._sh) { this._sh.classList.remove('on'); const v = this._sh.querySelector('.vid'); if (v) setTimeout(() => { if (!this._sh.classList.contains('on')) v.remove(); }, 400); } }
  _erledigt(txt) {
    this._zu();
    this._zeig({ c: C.gruen, i: 'mdi:check-circle', t: 'Erledigt', s: txt }, false);
    this._akt = null;
    this._tt = setTimeout(() => this._zeig(SZ.find(s => s.k === 'wind'), true), 1800);
  }
}
if (!customElements.get('akuthinweis-card')) customElements.define('akuthinweis-card', AkuthinweisCard);
window.customCards = window.customCards || [];
window.customCards.push({ type: 'akuthinweis-card', name: 'Akuthinweis (Test)', description: 'Akuthinweis-Banner oben/unten mit Entscheidungs-Sheet' });
})();
