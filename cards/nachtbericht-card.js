// nachtbericht-card v0.62 (01.01.2027): Pegel Elmbach – Höchststand und Anstieg bei den Kennzahlen; im Zeitstrahl bei schnellem Anstieg (ab 3 cm/h) und beim Überschreiten von 30/50/70 cm
// nachtbericht-card v0.61 (31.12.2026): gesehener Nachtbericht kommt beim Aufwachen der App nicht mehr kurz wieder
// nachtbericht-card v0.60 (29.12.2026): Mond, Sternenhimmel und gesehen() auch fuer die Kopf-Kapsel (ersetzt dort das Banner)
// nachtbericht-card v0.59 (29.12.2026): Neue Zeile „Nachtlänge“ (Sonnenuntergang bis -aufgang, am Standort berechnet), darunter wie viel kürzer/länger als gestern
// nachtbericht-card v0.58 (28.12.2026): Auswahl-Pille in Glas statt festem Grau (--auswahl-pille aus bewegung.js)
// nachtbericht-card v0.57 (28.12.2026): Umschalter wie beim Alarm – gewaehlter Teil gleitet (bewegung.js), auch ziehbar
// nachtbericht-card v0.56 (28.12.2026): Rundung der Kaesten 18 statt 10 (gemeinsame Variable --kasten-rundung aus bewegung.js)
// nachtbericht-card v0.55 (27.12.2026): Fenster wieder als Popup
// nachtbericht-card v0.54 (27.12.2026): Fenster vollflächig wie die Berichte
// nachtbericht-card v0.53 (27.12.2026): Hochzählen langsamer (1,8 s)
// nachtbericht-card v0.52 (27.12.2026): Zahlen im Fenster zählen beim Erscheinen kurz hoch
// nachtbericht-card v0.51 (27.12.2026): feste Fensterhöhe, Wechsel zu den Berichten ohne Hüpfen
// nachtbericht-card v0.50 (27.12.2026): letzter Stand wird auf dem Gerät gemerkt
// nachtbericht-card v0.49 (27.12.2026): Überzeile „Berichte“ im Fenster
// nachtbericht-card v0.48 (27.12.2026): Reiter Nacht/Woche/Monat/Jahr im Fenster
// nachtbericht-card v0.47 (23.12.2026): „Nachts brannte Licht“ lässt die Flur-Kerzen aus (brennen gewollt von Sonnenuntergang bis Sonnenaufgang).
// nachtbericht-card v0.46 (23.12.2026): Zeile „Mond“ – Auf-/Untergang nur noch, wenn er in diese Nacht fällt; sonst der Verlauf („die ganze Nacht am Himmel, am höchsten um 23:07 Uhr mit Blick Richtung Herolz“ bzw. „die ganze Nacht unter dem Horizont“, Höhe aus sol_moon_elevation).
// nachtbericht-card v0.45 (22.12.2026): Banner erscheint sofort – Merker vom letzten Öffnen (localStorage) bzw. der schnelle Status (nur Video-Ordner + gesehen) statt auf den ganzen Bericht (Kameras, Verlauf, Statistiken) zu warten; der volle Bericht ersetzt danach nur den Untertext bei Wichtigem.
// nachtbericht-card v0.44 (22.12.2026): „Auto fertig geladen“ aus dem Modbus-Ladestatus (Laden → Leerlauf, Pausen/Aussetzer ignoriert) statt der Cloud-Leistung (blieb auf dem letzten Wert hängen, Aussetzer um 0:02 wurde als Ladeende gelesen); kWh aus der Modbus-Sitzungsenergie.
// nachtbericht-card v0.43 (21.12.2026): Banner-Stile d und e als echte ha-card (Glas, Kante, Radius, Schatten vom Theme wie alle Karten), eigener Hintergrund entfällt; Schrift 15/13 px wie die Karten-Zeilen. d = feiner Sternenhimmel + flackernde Punktsterne, e = stärker funkelnde Sterne.
// nachtbericht-card v0.42 (21.12.2026): Banner-Stil d Glas neutral grau (ohne Blauton); neuer Stil e = Stil a deckender (Grau .72 + Blur), ohne Glanz, Sterne funkeln stärker – beides Test.
// nachtbericht-card v0.41 (21.12.2026): Banner-Stil d als eigene Mattglas-Karte (dunkelblaues Glas, Blur 24, feine Kante, Schatten) statt Theme-Hintergrund; Sterne realistisch: feiner fester Sternenhimmel + sechs Punktsterne, die unregelmäßig flackern (Szintillation) statt Kreuz-Strahlen.
// nachtbericht-card v0.40 (21.12.2026): Banner-Stil d – Funkelsterne etwas gedämpfter (max. 80 % Deckkraft, schwächerer Schein), weiterhin ohne Glanz.
// nachtbericht-card v0.39 (21.12.2026): Banner-Stile c (deckend wie Entitätszeilen: Kartenhintergrund, Radius, 56 px, mit Glanz) und d (deckend, ohne Glanz, sechs helle Funkelsterne mit Strahlen) – Test im test-bereich.
// nachtbericht-card v0.38 (21.12.2026): Zeitstrahl – Temperatursturz/schneller Anstieg (ab 2,5 °C in 2 Std.), Nebel möglich (DWD-Nebelwahrscheinlichkeit ≥ 40 % im Stundenmittel, Luftfeuchte ≥ 96 %, Böen < 10 km/h, ab 2 Std.), Waschmaschine/Trockner fertig (mit Laufzeit, zugriff_wasche_*), Auto fertig geladen (Wallbox-Leistung, kWh, zugriff_energie), letzte Zeile Sonnenaufgang mit Tageslänge statt „Morgen“.
// nachtbericht-card v0.37 (21.12.2026): Niederschlag aus Gesamt-Regen (kein Mitternachts-Reset, gerundet – 0,3 mm wurden als „trocken“ verworfen); Regen im Zeitstrahl („Regen bis ~4 Uhr · 0,3 mm“); ruhige Phasen ab 2 Std. ohne Eintrag als graue Zeile „Ruhige Phase · 0:49 bis 5:12 Uhr nichts los“ (ab 4 Std. „Lange ruhig“), ganz ohne Ereignisse „Ruhige Nacht“.
// nachtbericht-card v0.26 (20.12.2026): Gemeinsame Uhrzeit beider Videos bei der Überschrift „Zeitraffer“ und Uhrzeit im Einzelbild mit „Uhr“ (z. B. 3:42 Uhr); Ereignis-Pille wieder ohne.
// nachtbericht-card v0.25 (20.12.2026): Mondbild = echtes Mondfoto aus sensor.mondphase_elm (entity_picture /local/mond2/<phase>.png, wie Wetterstation und Entitäten); gezeichnete Phase nur noch als Ersatz.
// nachtbericht-card v0.24 (20.12.2026): Mond – Auf- und Untergang mit Ort („geht hinter dem Ebertsberg auf“, Landmarken wie im Wettertext mond_richtung) im Zeitstrahl und als Zeile „Mond“ mit Bild in aktueller Phase (Beleuchtung astroweather_moon_phase, zu-/abnehmend aus mondphase_elm).
// nachtbericht-card v0.36 (20.12.2026): Doppel-Video in Dauerschleife; im Nachtbericht-Fenster bleibt der Zeitraffer oben stehen, nur der Bereich darunter scrollt.
// nachtbericht-card v0.35 (20.12.2026): Doppel-Video (Garten + Hof nebeneinander) ist jetzt Standard, auch im Nachtbericht-Fenster.
// nachtbericht-card v0.34 (20.12.2026): Nacht wird schon beim Laden der Ressource im Hintergrund ausgewertet (und alle 10 Min. aufgefrischt, Standbilder vorgeladen) – die Karte zeigt sofort den letzten Stand und frischt danach still auf (kein „Lade die Nacht …“ mehr).
// nachtbericht-card v0.33 (20.12.2026): zusammen – keine Ereignisse mehr im Video (Punkte/Hinweise/Langsamer raus, Zeitstrahl bleibt); Videos + Standbilder werden zuerst geladen und sofort gezeigt, der Rest (Ereignisse, Statistik) danach – vorher blieben die Bilder schwarz, bis alles geladen war.
// nachtbericht-card v0.32 (20.12.2026): Punkte, Hinweise und Langsamer im Video nur noch für Kamera-Ereignisse (Person/Tier); Zeitstrahl unverändert.
// nachtbericht-card v0.31 (20.12.2026): zusammen – Gleichlauf neu: zweites Video im gleichen Tempo, nur bei > 0,4 s Abstand nachgesetzt (das ständige Tempo-Nachregeln ließ iOS das Video anhalten); in Lücken (kein Bild ±4 Min.) wartet es auf dem letzten Bild. Ereignis-Punkte kleiner (4 px), Text im Kamerabild kleiner.
// nachtbericht-card v0.30 (20.12.2026): Ereignisse fehlten – die Bildzeiten (.json) liefert der Medien-Server nicht aus, jetzt aus /local/zeitraffer/ (Paket nacht_zeitraffer kopiert sie dorthin); Standbild (.jpg neben dem Video) als Vorschaubild, bis das Video lädt (statt schwarz).
// nachtbericht-card v0.29 (20.12.2026): zusammen – Hof gibt die Uhrzeit vor (Garten hat Lücken während der Patrouille und bleibt dann auf dem letzten Bild stehen).
// nachtbericht-card v0.28 (20.12.2026): zusammen – Uhrzeit als Pille neben der Überschrift „Zeitraffer“, Leiste ohne Uhrzeiten (8:00 rechts weg).
// nachtbericht-card v0.27 (20.12.2026): zusammen – Uhrzeit in der Leiste (links vom Regler, Ende rechts) statt als Pille im Bild (verdeckte HOF und die Kamera-Zeit); spielt beim Öffnen automatisch ab (autoplay: false schaltet ab).
// nachtbericht-card v0.26 (20.12.2026): zusammen – Uhrzeit einmal zentral oben über beiden Bildern statt in jedem Bild; in den Bildern nur noch GARTEN/HOF.
// nachtbericht-card v0.25 (20.12.2026): zusammen – Hof lief nicht mit: Bildzeiten-.json wird immer geholt (der Medien-Browser listet .json nicht), ohne Bildzeiten läuft das zweite Video anteilig mit; Play startet beide direkt (iOS lädt das zweite Video sonst nicht).
// nachtbericht-card v0.24 (20.12.2026): Option zusammen: true (Test) – Garten und Hof nebeneinander, laufen synchron nach Uhrzeit mit einer gemeinsamen Leiste darunter; Antippen eines Bildes zeigt es groß, nochmal antippen = wieder beide (gewählt Variante B).
// nachtbericht-card v0.23 (19.12.2026): Banner – Lavendel-Glanz (statt weiß) und Mond mit aufsteigenden „z“ wie im Nachtbericht, dazu funkeln rechts leise Sterne (gewählt B + C).
// nachtbericht-card v0.22 (19.12.2026): status() liefert zusätzlich letzte (Video der letzten Nacht vorhanden) für den ELMO-Hinweis.
// nachtbericht-card v0.21 (19.12.2026): Abschnitte laden immer aufgeklappt (Zuklappen gilt nur, solange das Fenster offen ist).
// nachtbericht-card v0.20 (19.12.2026): wie Kamera-Karte v3.65 – Tier-Clip mit KI-Text „Person“ wird als Person gezeigt statt zu verschwinden.
// nachtbericht-card v0.19 (19.12.2026): Banner-Untertext allgemein und täglich wechselnd (10 Sätze, z. B. „Schau, was heute Nacht los war“); nur bei Einsatz, Alarm, Rauchmelder oder Stromausfall der konkrete Satz.
// nachtbericht-card v0.18 (19.12.2026): Kamera-Ereignisse genau wie in der Kamera-Karte – echte Aufnahmen (Reolink-Clips mit Person/Tier) mit passender KI-Beschreibung, Fehlalarme raus (vorher alle KI-Einträge, auch ohne sichtbare Aufnahme). Fenster-Kopf ohne grauen Streifen.
// nachtbericht-card v0.17 (19.12.2026): Licht die ganze Nacht an (Lampen der Beleuchtungs-Karte, ≥ 3 Std. zwischen 0 und 5 Uhr, zugriff_lampen), Türen/Fenster lange offen (≥ 2 Std. nachts, zugriff_sicherheit_turen), Himmel (Std. sternklar aus astroweather_cloud_cover, Mondphase, ISS-Überflug im Zeitstrahl).
// nachtbericht-card v0.16 (19.12.2026): An- und Abwesenheiten der Personen nachts im Zeitstrahl (kam nach Hause / ging los, nur mit zugriff_personen); Banner meldet Ein-/Ausblenden an HA (card-visibility-changed), damit im Abschnitt keine leere Lücke bleibt.
// nachtbericht-card v0.15 (19.12.2026): Mond neben „Nachtbericht“ jetzt Variante C – helle Sichel, drei „z“ steigen auf.
// nachtbericht-card v0.14 (19.12.2026): Ohne Video die letzte abgeschlossene Nacht (ab 22 Uhr zeigte er die gerade begonnene, leere Nacht).
// nachtbericht-card v0.13 (19.12.2026): Animiertes goldenes Mond-Symbol neben „Nachtbericht“ (Fenster-Kopf und Kartentitel; wiegt leicht, Stern funkelt, nur transform/opacity); im Fenster ohne ha-card (Theme-Rundung/Glas schnitt den Textanfang ab).
// nachtbericht-card v0.12 (19.12.2026): Fenster bleibt unter der Dynamic Island (safe-area oben); Text vorne nicht mehr von der runden Kartenecke abgeschnitten (im Fenster ohne Rundung/Clipping).
// nachtbericht-card v0.11 (19.12.2026): Fenster: Kopfzeile fest über einem eigenen Scrollbereich (Text kann nicht mehr darunter rutschen). Zugriffe wie im Dashboard (input_select.zugriff_*, Buchstabe = erster Buchstabe des HA-Benutzernamens): Strom/Wasser nur mit zugriff_energie, Türen mit zugriff_sicherheit_turen, Alarm mit zugriff_sicherheit_alarm, Kamera-Ereignisse mit zugriff_sicherheit_kamera.
// nachtbericht-card v0.10 (19.12.2026): window.nachtbericht.status(hass) für den Chip „Nacht“ der Kamera-Karte (neueste Nacht mit Video, ungesehen?); Fenster: Text oben nicht mehr unter der Kopfzeile (Abstand, Fenster startet ganz oben).
// nachtbericht-card v0.9 (19.12.2026): Gewitter (Blitze der Wetterstation je Stunde, nächster Einschlag; Farbe nach Entfernung wie Wetter-Überschrift) und Polarlicht (Kp ab 6 nachts, ab 7 stark) im Zeitstrahl, unter Besonderes und im Banner.
// nachtbericht-card v0.8 (19.12.2026): Nachtbericht als Fenster von unten (wie Sauna-Aufgüsse) statt fester Karte – window.nachtbericht.oeffnen(hass) bzw. tap_action { action: fire-dom-event, nachtbericht: true }; das Banner öffnet das Fenster. ± wie Wetterstation (13 px, gleiche Regeln); Banner-Symbol weiß.
// nachtbericht-card v0.7 (19.12.2026): „gesehen“ pro HA-Benutzer (frontend user data `nachtbericht_gesehen`, gilt auf allen Geräten) – Banner verschwindet nach Antippen oder sobald die Nachtbericht-Karte 3 s im Bild war; Ereignis `nachtbericht-gesehen` blendet offene Banner sofort aus.
// nachtbericht-card v0.6 (19.12.2026): Überschriften wie Wetterstation-Liste – Kartentitel aus dem Theme, Abschnitte als aufklappbare Kopfzeilen (Symbol im grauen Kästchen, Großbuchstaben, ±, Trennlinie; Zustand pro Gerät gemerkt); Schalter „Bei Ereignissen langsamer“ entfernt (immer an).
// nachtbericht-card v0.5 (19.12.2026): Symbole aus Martins Karten (Türen/Fenster wie Türen-Karte, Person/Tier wie Kamera-Karte, Wetter wie Wetterstation, Grundlast/Wasser wie Energie-Karte); Zeitstrahl als senkrechte Zeitlinie (Uhrzeit links, Linie mit Symbol, Text rechts); Banner nennt konkret, was war („Die Haustür ging nachts auf“, „Mehr Strom verbraucht als sonst“) statt „Etwas war anders als sonst“.
// nachtbericht-card v0.4 (19.12.2026): Player-Leiste wie in der Kamera-Karte (graues Glas unten im Bild, Pause/Play, Uhrzeit links, Schieberegler mit Orange, End-Uhrzeit, Vollbild), bleibt stehen; Ereignis-Punkte über dem Regler. Banner-Untertext ohne Zahlen, allgemeine Sätze („Heute Nacht war es ruhig“, „Tierischer Besuch · Frost“, „Ruhige Nacht mit Schneefall“ …).
// nachtbericht-card v0.3 (19.12.2026): Play-Knopf Variante 2 – Leiste unten im Bild wie in Fotos (Symbol ohne Kreis, Uhrzeit rechts, Verlauf nach unten), blendet beim Abspielen nach 3 s aus, Tippen aufs Bild holt sie zurück bzw. pausiert; Ereignis-Hinweis oben rechts im Bild. Neu: nachtbericht-banner-card (stil a = Zeile, b = Mattglas) für „Aktuell“ – glänzt, springt zur Nachtbericht-Karte; Daten werden zwischen Karte und Banner geteilt (5 Min.).
// nachtbericht-card v0.2 (19.12.2026): Abschnitt „Besonderes“ (Türen/Fenster nachts mit Vergleich zu den letzten 14 Nächten – „ungewöhnlich“, Feuerwehr-Einsatz, Alarm, Rauchmelder, Wasser-Dauerlauf, Stromausfall, Zigbee-Neustart, Grundlast/Wasser deutlich über sonst); Kennzahl Grundlast (niedrigster Stromverbrauch der Nacht, sonst = Median der 14 Nächte davor); ohne Video wird die letzte vollständige Nacht gezeigt statt der kommenden.
// nachtbericht-card v0.1 (19.12.2026): erster Test – Rückblick auf die letzte Nacht: Zeitraffer Garten/Hof (Videos aus /media/zeitraffer/videos, Paket nacht_zeitraffer), Ereignismarken aus den KI-Kamera-Beschreibungen (todo.kamera_ki), bei Ereignissen langsamer, Zeitstrahl zum Antippen, Kennzahlen (Tiefstwert, Niederschlag, Böe, Wasser) aus der Recorder-Statistik.
(() => {
  const TAG = 'nachtbericht-card';
  if (customElements.get(TAG)) return;

  const ORDNER = 'media-source://media_source/local/zeitraffer/videos';
  const FPS = 15;
  const D = { ki_todo: 'todo.kamera_ki', aussen: 'sensor.wohnen_wohnen_wohnen_aussen_temperature', regen: 'sensor.gw1100a_v2_2_5_total_rain',
    boe: 'sensor.gw1100a_v2_2_5_wind_gust', pegel: 'sensor.elm_elmbach_pegelstand', wasser: 'sensor.wasseruhr_liter', strom: 'sensor.stromverbrauch', einsatz: 'input_boolean.einsatz_feuerwehr', alarm: 'alarm_control_panel.alarmo', rauch: 'binary_sensor.rauchmelder',
    mond_auf: 'sensor.sol_moonrise', mond_unter: 'sensor.sol_moonset', mond_az: 'sensor.sol_moon_azimuth', mond_hoehe: 'sensor.sol_moon_elevation', mond_licht: 'sensor.astroweather_moon_phase',
    wolken: 'sensor.astroweather_cloud_cover', mond: 'sensor.mondphase_elm', iss: 'binary_sensor.international_space_station_iss_10_minute_pass_warning',
    blitze: 'sensor.gw1100a_v2_2_5_lightning_strikes', blitz_km: 'sensor.gw1100a_v2_2_5_lightning_strike_distance', kp: 'sensor.polarlicht_kp_aktuell',
    wasser_lauf: 'binary_sensor.akut_wasser_dauerlauf', ups: 'sensor.ups_status', zigbee: 'automation.zigbee_watchdog_slzb_06u_zigbee2mqtt', schnee_beginn: 'input_datetime.schneefall_beginn', feuchte: 'sensor.wohnen_aussen_luftfeuchtigkeit', nebel: 'sensor.schluchtern_elm_nebelwahrscheinlichkeit', waschmaschine: 'sensor.waschmaschine', trockner: 'sensor.waschetrockner', wallbox: 'sensor.wallbox_modbus_ladestatus', wallbox_wh: 'sensor.wallbox_modbus_energie_ladesitzung', schnee_ende: 'input_datetime.schneefall_ende', titel: 'Nachtbericht' };
  const KAM = [['garten', 'Garten'], ['hof', 'Hof']];
  // Türen/Fenster: immer = auch ohne „ungewöhnlich“ zeigen, wenn zwischen 23 und 5 Uhr
  const OEFFNUNG = [['binary_sensor.haustur', 'Haustür', 'phu:panel-glass-door3-open', true, 'Die Haustür ging nachts auf'], ['binary_sensor.garagentur', 'Garagentür', 'mdi:garage-open-variant', true, 'Das Garagentor ging nachts auf'],
    ['binary_sensor.kellertur', 'Kellertür', 'phu:panel-door-open', true, 'Die Kellertür ging nachts auf'], ['binary_sensor.contact_sensor', 'Balkontür', 'phu:panel-glass-door-open', false, 'Die Balkontür ging nachts auf'],
    ['binary_sensor.contact_sensor_2', 'Badfenster', 'phu:doube-window-r-open', false, 'Das Badfenster ging nachts auf']];
  // „gesehen“ je HA-Benutzer (alle Geräte)
  const nbLokal = (H) => { try { return localStorage.getItem('nb_gesehen_' + H.user.id) || ''; } catch (e) { return ''; } };
  const gesehenLesen = async (H) => { try { const r = await H.connection.sendMessagePromise({ type: 'frontend/get_user_data', key: 'nachtbericht_gesehen' }), v = (r && r.value) || '', l = nbLokal(H); if (l > v) return l; try { localStorage.setItem('nb_gesehen_' + H.user.id, v); } catch (x) {} return v; } catch (e) { return nbLokal(H) || '99999999'; } };   // v0.61: Lesefehler (App wacht auf) zaehlt nicht als ungesehen
  const gesehenSetzen = (H, N) => { if (!N || window.__nbGesehen === N) return; window.__nbGesehen = N; window.__nbStatus = null; try { localStorage.setItem('nb_gesehen_' + H.user.id, N); } catch (e) {} try { H.connection.sendMessagePromise({ type: 'frontend/set_user_data', key: 'nachtbericht_gesehen', value: N }); } catch (e) {} window.dispatchEvent(new CustomEvent('nachtbericht-gesehen', { detail: N })); };
  // Zugriffe wie im Dashboard: input_select.zugriff_<bereich> enthält die Anfangsbuchstaben der erlaubten Benutzer (z. B. 'M+R')
  const darf = (H, bereich) => { const st = H && H.states['input_select.zugriff_' + bereich]; if (!st) return true; const b = String((H.user && H.user.name) || '').trim().charAt(0).toUpperCase();
    return !b || String(st.state).split('+').includes(b); };
  // Mond-Symbol für Titel (gewählt Variante C): helle Sichel, drei „z“ steigen nacheinander auf – nur transform/opacity
  const MOND_CSS = `
    .mond { display:inline-block; width:1em; height:1em; vertical-align:-0.1em; margin-left:.35em; overflow:visible; }
    .mond .z1 { animation:nbZ 3.5s ease-in-out infinite; } .mond .z2 { animation:nbZ 3.5s ease-in-out 1.2s infinite; } .mond .z3 { animation:nbZ 3.5s ease-in-out 2.4s infinite; }
    @keyframes nbZ { 0%, 100% { opacity:0; transform:translateY(2px); } 40%, 60% { opacity:1; transform:translateY(0); } }
    @media (prefers-reduced-motion:reduce) { .mond * { animation:none !important; } }
  `;
  const MOND = `<svg class="mond" viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4A8.5 8.5 0 1 0 20 16 6.6 6.6 0 0 1 14 4z" fill="#c9d2ff"/><text class="z1" x="16" y="8" font-size="6" fill="#fff" font-weight="700">z</text><text class="z2" x="19" y="5" font-size="5" fill="#fff" font-weight="700">z</text><text class="z3" x="21.5" y="2.5" font-size="4" fill="#fff" font-weight="700">z</text></svg>`;
  // Lampen der Beleuchtungs-Karte aus dem Übersicht-Dashboard (wie akuthinweis-card), 1 Std. gemerkt
  const lampen = async (H) => (await dash(H)).l;
  const kameras = async (H) => (await dash(H)).k;
  const dash = async (H) => { const c = window.__nbLampen; if (c && Date.now() - c.z < 3600e3) return c;
    const set = new Set(), kam = []; const sam = (o) => { if (!o || typeof o !== 'object') return; if (Array.isArray(o)) return o.forEach(sam);
      if (o.type === 'custom:kamera-live-card' && !kam.length) { (o.cameras || []).forEach((m) => m && m.media && kam.push({ name: m.name, media: m.media, gap: o.merge_gap_s, gapT: o.merge_gap_tier_s, res: o.clip_resolution || 'sub', todo: o.ki_todo })); }
      if (o.type === 'custom:beleuchtung-card') { (o.rooms || []).forEach((r) => { (r.lights || []).forEach((e) => e && set.add(e)); (r.cards || []).forEach((k) => k && k.entity && set.add(k.entity)); }); return; }
      Object.keys(o).forEach((k) => sam(o[k])); };
    try { sam(await H.callWS({ type: 'lovelace/config', url_path: null })); } catch (e) {}
    const l = [...set].filter((e) => (e.startsWith('light.') || e.startsWith('switch.')) && e !== 'light.led_kerzen_flur');   // v0.47: Flur-Kerzen brennen gewollt die ganze Nacht
    window.__nbLampen = { z: Date.now(), l, k: kam }; return window.__nbLampen; };
  // An-Zeiten (Intervalle) eines Verlaufs innerhalb [A, B]
  const anZeiten = (rows, A, B, istAn) => { const out = []; let an = null;
    (rows || []).forEach((x) => { const t = new Date(((x.lu || x.lc) || 0) * 1000), on = istAn(String(x.s)); if (on && !an) an = t; else if (!on && an) { out.push([an, t]); an = null; } });
    if (an) out.push([an, B]); return out.map(([x, y]) => [x < A ? A : x, y > B ? B : y]).filter(([x, y]) => y > x); };
  // Landmarken nach Azimut – wie mond_richtung() im Wettertext (templates/wetter_text.jinja)
  const richtung = (g) => { g = ((g % 360) + 360) % 360;
    return g >= 50 && g < 80 ? 'hinter dem Ebertsberg' : g < 105 && g >= 80 ? 'über der Burg Brandenstein' : g >= 105 && g < 130 ? 'mit Blick Richtung Vollmerz' : g >= 130 && g < 170 ? 'über dem Neuberg'
      : g >= 170 && g < 190 ? 'mit Blick Richtung Herolz' : g >= 190 && g < 260 ? 'über dem Giebel' : g >= 260 && g < 280 ? 'mit Blick Richtung Schlüchtern' : g >= 280 && g < 330 ? 'über dem Weinberg'
      : g >= 330 && g < 340 ? 'mit Blick Richtung Distelrasen' : g >= 340 || g < 5 ? 'über dem Berghof' : g >= 5 && g < 25 ? 'mit Blick Richtung Breites Feld' : g >= 25 && g < 40 ? 'mit Blick Richtung Zementwerk' : 'über den Windrädern'; };
  // Nachtlänge in Minuten: Sonnenuntergang am Tag von t bis Sonnenaufgang am Folgetag (NOAA-Formel, Standort und Höhe aus HA – Höhe/Lichtbrechung wie sun.sun, damit es zur Tageslänge passt)
  const nachtLaenge = (t, { latitude: lat, longitude: lon, elevation: hoehe }) => { const R = Math.PI / 180;
    const unter = 16 / 60 + (hoehe > 0 ? Math.acos(6356900 / (6356900 + hoehe)) / R : 0), brech = unter < .575 ? (1735 + 518.2 * unter + 103.4 * unter ** 2 + 12.79 * unter ** 3 + .711 * unter ** 4) / 3600 : 20.774 / Math.tan(unter * R) / 3600, zenit = 90 + unter + brech;
    const sonne = (tag, auf) => { const mittag = Date.UTC(t.getFullYear(), t.getMonth(), t.getDate() + tag, 12); let ms = mittag;
      for (let i = 0; i < 3; i++) { const T = (ms / 864e5 + 2440587.5 - 2451545) / 36525, L = 280.46646 + 36000.76983 * T, M = (357.52911 + 35999.05029 * T) * R, e = 0.016708634 - 0.000042037 * T;
        const lam = (L + 1.914602 * Math.sin(M) + 0.019993 * Math.sin(2 * M) - 0.00569) * R, eps = (23.43929 - 0.0130042 * T) * R, dek = Math.asin(Math.sin(eps) * Math.sin(lam));
        const y = Math.tan(eps / 2) ** 2, l = L * R, zg = 4 / R * (y * Math.sin(2 * l) - 2 * e * Math.sin(M) + 4 * e * y * Math.sin(M) * Math.cos(2 * l) - y * y / 2 * Math.sin(4 * l) - 1.25 * e * e * Math.sin(2 * M));
        const c = Math.cos(zenit * R) / (Math.cos(lat * R) * Math.cos(dek)) - Math.tan(lat * R) * Math.tan(dek); if (Math.abs(c) > 1) return NaN;
        ms = mittag - (4 * lon + zg) * 60e3 + (auf ? -1 : 1) * 4 * Math.acos(c) / R * 60e3; }
      return ms; };
    return (sonne(1, true) - sonne(0, false)) / 60e3; };
  // Mondbild in Phase: p = beleuchteter Anteil 0..1, zu = zunehmend (rechts hell)
  const mondBild = (p, zu, px) => { const r = 10, rx = Math.abs(1 - 2 * p) * r, aussen = p > .5 ? 1 : 0;
    const d = `M12 2 A10 10 0 0 1 12 22 A${rx.toFixed(2)} 10 0 0 ${aussen} 12 2 Z`;
    return `<svg viewBox="0 0 24 24" width="${px || 22}" height="${px || 22}" aria-hidden="true" style="display:block"><circle cx="12" cy="12" r="10" fill="rgba(255,255,255,.14)"/>${p > .02 ? `<path d="${d}" fill="#f3e9c9"${zu ? '' : ' transform="matrix(-1 0 0 1 24 0)"'}/>` : ''}<circle cx="12" cy="12" r="10" fill="none" stroke="rgba(255,255,255,.25)" stroke-width=".6"/></svg>`; };
  const median = (a) => { const b = a.filter((x) => x != null).sort((x, y) => x - y); return b.length ? b[b.length >> 1] : null; };

  const z = (v, d = 1) => Number(v).toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d }).replace('-', '−');
  const hm = (t) => `${t.getHours()}:${String(t.getMinutes()).padStart(2, '0')}`;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const tagVon = (s) => new Date(+s.slice(0, 4), +s.slice(4, 6) - 1, +s.slice(6, 8));
  const bildZeit = (s) => new Date(+s.slice(0, 4), +s.slice(4, 6) - 1, +s.slice(6, 8), +s.slice(9, 11), +s.slice(11, 13));
  const art = (t) => /person|mann|frau|kind|leute|jemand|mensch/i.test(t) ? 'person' : /katze|fuchs|hund|reh|igel|tier|vogel|marder|hase|dachs|wildschwein|maus|eichhörnchen/i.test(t) ? 'tier' : 'sonst';
  const pegF = (v) => (v >= 70 ? '#ff453a' : v >= 50 ? '#ffd60a' : v >= 30 ? '#0a84ff' : '');   // Pegel-Grenzen wie Wetterstation
  const ART = { person: ['phu:camera-person', '#ff453a'], tier: ['phu:camera-pet', '#ffd60a'], sonst: ['mdi:cctv', 'var(--secondary-text-color)'], schnee: ['mdi:weather-snowy', '#bf5af2'], boe: ['mdi:weather-windy', '#f56300'], frost: ['mdi:snowflake-thermometer', '#0a84ff'], tuer: ['phu:panel-glass-door3-open', '#ff453a'], da: ['mdi:home-import-outline', '#30d158'], mond: ['mdi:moon-waxing-crescent', '#f3e9c9'] };

  const CSS = `
    ${MOND_CSS}
    :host { display:block; scroll-margin-top:calc(var(--header-height, 56px) + 8px); } * { box-sizing:border-box; }
    ha-card, .karte { display:block; padding:0 0 10px; overflow:hidden; }
    .hd { display:flex; align-items:baseline; gap:10px; font-size:var(--ha-card-header-font-size, 24px); font-weight:400; letter-spacing:-.012em; line-height:48px; padding:12px 16px 0; color:var(--ha-card-header-color, var(--primary-text-color)); }
    .nt { font-size:12px; letter-spacing:0; color:var(--secondary-text-color); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
    .sum { font-size:14px; line-height:20px; margin:0; padding:0 16px 4px; color:var(--primary-text-color); }
    .fold { padding:0 16px; }
    .fh { display:flex; align-items:center; gap:16px; height:44px; margin-top:8px; cursor:pointer; user-select:none; -webkit-user-select:none; -webkit-tap-highlight-color:transparent; border-bottom:0.5px solid var(--divider-color, rgba(128,128,128,.3)); margin-bottom:8px; }
    .fold.closed .fh { border-bottom-color:transparent; margin-bottom:0; }
    .ft { flex:0 0 28px; width:28px; height:28px; border-radius:7px; background:rgba(118,118,128,.28); display:flex; align-items:center; justify-content:center; }
    .ft ha-icon { --mdc-icon-size:20px; color:#fff; display:flex; }
    .lbl { flex:1; font-weight:500; font-size:14px; text-transform:uppercase; letter-spacing:.04em; color:var(--primary-text-color); }
    .fh .fx { display:flex; color:var(--secondary-text-color); opacity:.7; }
    .fh .fx ha-icon { --mdc-icon-size:13px; display:flex; }
    .fh .fx .fp, .fold.closed .fh .fx .fm { display:none; }
    .fold.closed .fh .fx .fp { display:flex; }
    :host([fenster]) ha-card { background:none; box-shadow:none; border:0; -webkit-backdrop-filter:none; backdrop-filter:none; }
    :host([fenster]) .karte { padding-top:0; border-radius:0; overflow:visible; background:none; }
    :host([fenster]) .hd { display:none; } :host([fenster]) .fold, :host([fenster]) .sum { padding-left:0; padding-right:0; }
    .fb { display:grid; grid-template-rows:1fr; transition:grid-template-rows .3s ease; }
    .fold.closed .fb { grid-template-rows:0fr; }
    .fi { overflow:hidden; min-height:0; padding-bottom:4px; }
    .seg { position:relative; isolation:isolate; touch-action:pan-y; display:flex; background:rgba(118,118,128,.24); border-radius:var(--kasten-rundung,18px); padding:2px; margin-bottom:8px; }
    .seg button { flex:1; border:0; background:transparent; color:var(--primary-text-color); font:inherit; font-size:13px; height:28px; border-radius:var(--kasten-rundung,18px); cursor:pointer; }
    .seg button.on { background:var(--auswahl-pille,rgba(255,255,255,.2)); color:#fff; }
    .vid { position:relative; border-radius:12px; overflow:hidden; background:#000; aspect-ratio:16/9; }
    video { display:block; width:100%; height:100%; object-fit:cover; }
    .osd { position:absolute; left:8px; top:6px; font:600 12px/1.2 ui-monospace,Menlo,monospace; color:#fff; text-shadow:0 1px 2px #000; pointer-events:none; }
    .pop { position:absolute; right:8px; top:6px; max-width:62%; background:rgba(0,0,0,.55); -webkit-backdrop-filter:blur(10px); backdrop-filter:blur(10px);
      border-radius:14px; padding:5px 10px; font-size:12px; color:#fff; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; opacity:0; transition:opacity .25s; pointer-events:none; display:flex; align-items:center; gap:6px; }
    .pop.on { opacity:1; } .pop ha-icon { --mdc-icon-size:15px; flex:none; }
    .leer { position:absolute; inset:0; display:flex; align-items:center; justify-content:center; text-align:center; padding:16px; font-size:13px; color:rgba(255,255,255,.7); }
    .pc { position:absolute; left:0; right:0; bottom:0; height:13%; min-height:38px; display:flex; align-items:center; gap:6px; padding:0 8px;
      background:rgba(60,60,60,.45); -webkit-backdrop-filter:blur(4px); backdrop-filter:blur(4px); }
    .pc button { all:unset; cursor:pointer; padding:6px; display:inline-flex; -webkit-tap-highlight-color:transparent; }
    .pc ha-icon { --mdc-icon-size:20px; color:#fff; }
    .pc .tm { font-size:11px; color:rgba(255,255,255,.85); font-variant-numeric:tabular-nums; min-width:28px; text-align:center; }
    .pc.pcu .tm { display:none; }
    .uhr { display:inline-block; margin-left:10px; padding:2px 9px; border-radius:10px; background:rgba(118,118,128,.28); font-size:13px; line-height:18px; font-weight:600; letter-spacing:0; text-transform:none; font-variant-numeric:tabular-nums; color:#fff; vertical-align:1px; } .uhr:empty { display:none; }
    .skw { position:relative; flex:1; min-width:0; margin:0 4px; display:flex; align-items:center; }
    .sk { width:100%; margin:0; accent-color:#f56300; height:4px; }
    #mks { position:absolute; left:8px; right:8px; top:-9px; height:6px; pointer-events:none; }
    .mk { position:absolute; top:0; width:6px; height:6px; margin-left:-3px; border-radius:50%; }
    .pcu .mk { width:4px; height:4px; margin-left:-2px; top:1px; }
    :host([fenster]) .fold[data-id="zr"] { position:sticky; top:0; z-index:3; margin:0 -16px; padding:0 16px 6px; background:rgba(30,30,34,.94); -webkit-backdrop-filter:blur(30px); backdrop-filter:blur(30px); box-shadow:0 8px 12px -10px rgba(0,0,0,.6); }
    .duo { position:relative; display:grid; grid-template-columns:minmax(0,1fr) minmax(0,1fr); gap:6px; }
    .duo .vid { background:#1c1c1e; aspect-ratio:4/3; cursor:pointer; -webkit-tap-highlight-color:transparent; }
    .duo.g { grid-template-columns:minmax(0,1fr); } .duo.g .vid { aspect-ratio:16/9; } .duo.g .vid:not(.sel) { display:none; }
    .duo .osd { font-size:9px; left:6px; top:4px; opacity:.85; } .duo .pop { right:5px; top:auto; bottom:5px; max-width:calc(100% - 10px); font-size:9.5px; padding:2px 6px; border-radius:9px; gap:4px; }
    .duo .pop ha-icon { --mdc-icon-size:11px; }
    .duo .uhr { position:absolute; left:50%; top:6px; transform:translateX(-50%); z-index:2; pointer-events:none; padding:3px 10px; border-radius:11px; background:rgba(0,0,0,.55); -webkit-backdrop-filter:blur(8px); backdrop-filter:blur(8px);
      font:600 13px/1.2 ui-monospace,Menlo,monospace; color:#fff; font-variant-numeric:tabular-nums; } .duo .uhr:empty { display:none; }
    .duo .leer { font-size:12px; padding:10px; }
    .pcu { position:static; height:auto; min-height:40px; margin-top:6px; padding:0 2px; border-radius:10px; background:rgba(118,118,128,.16); -webkit-backdrop-filter:none; backdrop-filter:none; }
    .rows { display:flex; flex-direction:column; gap:6px; }
    .zl { display:flex; flex-direction:column; }
    .tl { display:grid; grid-template-columns:42px 32px minmax(0,1fr); align-items:start; width:100%; border:0; background:none; padding:0; font:inherit; color:inherit; text-align:left; cursor:pointer; -webkit-tap-highlight-color:transparent; }
    .tl.still { cursor:default; }
    .tz { font-size:12px; line-height:18px; padding-top:8px; color:var(--secondary-text-color); font-variant-numeric:tabular-nums; text-align:right; padding-right:6px; }
    .tn { position:relative; align-self:stretch; display:flex; justify-content:center; padding-top:7px; min-height:44px; }
    .tn::before, .tn::after { content:""; position:absolute; left:50%; width:2px; margin-left:-1px; background:rgba(255,255,255,.16); border-radius:1px; }
    .tn::before { top:0; height:4px; } .tn::after { top:30px; bottom:0; }
    .tl:first-child .tn::before, .tl:last-child .tn::after { display:none; }
    .tn ha-icon { --mdc-icon-size:20px; position:relative; }
    .tn .mb { position:relative; display:block; width:20px; height:20px; }
    .tl.ruhe .tt { color:var(--secondary-text-color); }
    .tl.rand .tn ha-icon { --mdc-icon-size:16px; color:var(--secondary-text-color); margin-top:1px; }
    .tt { font-size:14px; line-height:18px; padding:8px 0 10px 4px; }
    .tl.rand .tt { font-size:12px; color:var(--secondary-text-color); }
    .tt small { display:block; font-size:12px; line-height:15px; color:var(--secondary-text-color); }
    .tl:not(.still):active .tt { opacity:.6; }
    .row { display:flex; align-items:center; min-height:44px; border-radius:var(--kasten-rundung,18px); background:rgba(118,118,128,.12); padding:4px 10px 4px 0; cursor:pointer; border:0; font:inherit; color:inherit; text-align:left; width:100%; }
    .row.still { cursor:default; }
    .row .ic { flex:none; width:40px; display:grid; place-items:center; } .row .ic ha-icon { --mdc-icon-size:20px; }
    .row .tx { flex:1; min-width:0; font-size:14px; line-height:18px; }
    .row .tx small { display:block; font-size:12px; line-height:15px; color:var(--secondary-text-color); }
    .row .zt { flex:none; font-size:12px; color:var(--secondary-text-color); margin-left:8px; font-variant-numeric:tabular-nums; }
    .kp { display:flex; flex-direction:column; gap:6px; }
    .kp .row { cursor:default; }
    .tag { display:inline-block; font-size:11px; line-height:1; padding:3px 6px; border-radius:7px; margin-left:6px; vertical-align:1px; }
    .row .wt { flex:none; font-size:14px; margin-left:8px; font-variant-numeric:tabular-nums; }
  `;

  // v0.33: Videos/Standbilder/Bildzeiten zuerst und getrennt (für sofortige Anzeige), 4,5 Min. gemerkt
  const vidHolen = (H) => { const c = window.__nbVid; if (c && Date.now() - c.z < 4.5 * 60e3) return c.p;
    const ws = async (m) => { try { return await H.callWS(m); } catch (e) { return null; } }, url = (u) => (H.hassUrl ? H.hassUrl(u) : u);
    const p = (async () => {
      const br = await ws({ type: 'media_source/browse_media', media_content_id: ORDNER });
      const namen = ((br && br.children) || []).map((c) => c.title || '').filter((n) => /^\d{8}_(garten|hof)\.(mp4|json|jpg)$/.test(n));
      const naechte = [...new Set(namen.filter((n) => n.endsWith('.mp4')).map((n) => n.slice(0, 8)))].sort();
      const N = naechte[naechte.length - 1] || null, vid = {};
      await Promise.all(KAM.map(async ([k]) => { if (!N || !namen.includes(`${N}_${k}.mp4`)) return;
        const [u, pj, bilder] = await Promise.all([ws({ type: 'media_source/resolve_media', media_content_id: `${ORDNER}/${N}_${k}.mp4` }),
          namen.includes(`${N}_${k}.jpg`) ? ws({ type: 'media_source/resolve_media', media_content_id: `${ORDNER}/${N}_${k}.jpg` }) : null,
          fetch(`/local/zeitraffer/${N}_${k}.json?t=${Date.now()}`, { cache: 'no-store' }).then((rr) => (rr.ok ? rr.json() : [])).then((a) => a.map(bildZeit)).catch(() => [])]);
        if (u && u.url) vid[k] = { url: url(u.url), poster: pj && pj.url ? url(pj.url) : '', bilder }; }));
      return { namen, N, vid }; })();
    window.__nbVid = { z: Date.now(), p }; return p; };

  // v0.34: Daten der Nacht im Hintergrund (Stand bleibt in window.__nachtbericht.d, bis der neue fertig ist)
  // v0.50: letzten Stand auf dem Gerät merken (je Benutzer), damit er nach einem App-Neustart sofort da ist
  const nbAblage = (art, fn) => new Promise((ok) => { try {
    const o = indexedDB.open('nachtbericht-card', 1);
    o.onupgradeneeded = () => o.result.createObjectStore('s'); o.onerror = () => ok(null);
    o.onsuccess = () => { const db = o.result; try { const t = db.transaction('s', art), a = fn(t.objectStore('s'));
      t.oncomplete = () => { db.close(); ok(a.result); }; t.onerror = t.onabort = () => { db.close(); ok(null); }; } catch (e) { db.close(); ok(null); } };
  } catch (e) { ok(null); } });
  const nbWer = (H) => (H && H.user && H.user.id) || 'alle';
  let nbGemerkt = null;
  const nbErinnern = (H) => nbGemerkt || (nbGemerkt = nbAblage('readonly', (st) => st.get(nbWer(H))).then((d) => {
    if (!d || !d.nacht || Date.now() - new Date(d.nacht) > 56 * 3600e3) return;   // nur die letzte Nacht (Datum = Abend, also bis zum übernächsten Morgen)
    const c = window.__nachtbericht;
    if (!c) window.__nachtbericht = { zeit: 0, p: Promise.resolve(d), d }; else if (!c.d) c.d = d;
  }));

  const nbLaden = (H, k) => { const alt = window.__nachtbericht; if (!k) { k = document.createElement(TAG); k.setConfig({}); k._hass = H; }
    const p = k._ladeDaten().catch(() => null); const e = { zeit: Date.now(), p, d: alt && alt.d }; window.__nachtbericht = e;
    p.then((d) => { if (d) { e.d = d; nbAblage('readwrite', (st) => st.put(d, nbWer(H))); } }); return p; };

  class NachtberichtCard extends HTMLElement {
    setConfig(c) { this._c = Object.assign({}, D, c || {}); if (this._c.fenster) this.setAttribute('fenster', ''); this._kam = this._c.kamera || 'garten'; this._langsam = this._c.langsam !== false; this._beide = this._c.zusammen !== false; /* v0.35: Standard (zusammen: false = alte Einzelansicht) */ this._d = null; this._last = 0; }
    getCardSize() { return 8; }
    set hass(h) { this._hass = h; if (!this.shadowRoot) this._build(); if (Date.now() - this._last > 5 * 60e3) { this._last = Date.now(); this._laden(); } }
    connectedCallback() { if (this._hass && Date.now() - this._last > 5 * 60e3) { this._last = Date.now(); this._laden(); } }
    disconnectedCallback() { cancelAnimationFrame(this._raf); this._raf = 0; (this._vs || []).forEach((v) => v.pause()); if (this._io) { this._io.disconnect(); this._io = null; } if (this._zio) this._zio.disconnect(); clearTimeout(this._sicht); }
    // 3 s im Bild = gesehen (nur die echte Karte, nicht das Banner)
    _beobachten() {
      if (this._io || this.localName !== TAG || !('IntersectionObserver' in window)) return;
      this._io = new IntersectionObserver((es) => { const an = es.some((e) => e.isIntersecting && e.intersectionRatio >= .3); clearTimeout(this._sicht);
        if (an) this._sicht = setTimeout(() => { if (this._d && this._d.N && this._hass) gesehenSetzen(this._hass, this._d.N); }, 3000); }, { threshold: [0, .3] });
      this._io.observe(this);
    }

    _build() {
      const r = this.attachShadow({ mode: 'open' });
      const T = this._c.fenster ? 'div' : 'ha-card';
      r.innerHTML = `<style>${CSS}</style><${T} class="karte">
        <div class="hd">${esc(this._c.titel)}${MOND}<span class="nt" id="nt"></span></div>
        <p class="sum" id="sum">Lade die Nacht …</p>
        ${this._fold('zr', 'mdi:motion-play-outline', 'Zeitraffer', this._beide ? this._duoHtml() : this._einzelHtml())}
        <div id="besW" hidden>${this._fold('bes', 'mdi:alert-circle-outline', 'Besonderes', '<div class="rows" id="bes"></div>')}</div>
        ${this._fold('zl', 'mdi:calendar-clock', 'Zeitstrahl', '<div class="zl" id="ev"></div>')}
        ${this._fold('kp', 'mdi:chart-bar', 'Die Nacht in Zahlen', '<div class="kp" id="kp"></div>')}
      </${T}>`;
      const $ = (i) => r.getElementById(i); this.$ = $;
      this._vs = this._beide ? KAM.map(([k]) => $('v_' + k)) : [$('v')]; this._v = this._vs[0];
      if (!this._beide) $('seg').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) this._setKam(b.dataset.k); });
      $('pl').addEventListener('click', () => { const v = this._v; if (!v.src) return; if (v.paused) { if (v.ended) v.currentTime = 0; v.play().catch(() => {}); if (this._v2 && this._v2.paused) this._v2.play().catch(() => {}); } else v.pause(); });
      r.addEventListener('click', (e) => { const fh = e.target.closest('.fh'); if (!fh) return; const f = fh.parentElement; f.classList.toggle('closed');
        this._zu[f.dataset.id] = f.classList.contains('closed'); });
      const mv = (f) => (e) => { if (e.target === this._v) f(e); };
      this._vs.forEach((el) => { el.addEventListener('play', mv(() => { this._pl(); this._loop(); }));
        el.addEventListener('pause', mv(() => { this._pl(); if (this._v2 && !this._v2.paused) this._v2.pause(); }));
        el.addEventListener('loadedmetadata', mv(() => { if (this._seekNach != null) { this._v.currentTime = this._seekNach; this._seekNach = null; if (this._autoPlay) this._v.play().catch(() => {}); } this._zeichne(); }));
        el.addEventListener('seeked', mv(() => this._zeichne())); });
      if (this._beide) $('duo').addEventListener('click', (e) => { const t = e.target.closest('.vid'); if (!t) return; const duo = $('duo'), an = !duo.classList.contains('g');
        duo.classList.toggle('g', an); duo.querySelectorAll('.vid').forEach((x) => x.classList.toggle('sel', an && x === t)); });
      else $('v').addEventListener('click', () => $('pl').click());
      $('sk').addEventListener('input', () => { const v = this._v; this._zieht = true; if (v.duration) { v.currentTime = $('sk').value / 1000 * v.duration; this._zeichne(); } });
      $('sk').addEventListener('change', () => { this._zieht = false; });
      $('fs').addEventListener('click', () => { const sel = this._beide && this.shadowRoot.querySelector('.duo.g .sel video'), v = sel || this._v; try { if (v.webkitEnterFullscreen) v.webkitEnterFullscreen(); else if (v.requestFullscreen) v.requestFullscreen(); } catch (e) {} });
      r.addEventListener('click', (e) => { const b = e.target.closest('[data-i]'); if (!b || !this._d) return; this._spring(this._d.ev[+b.dataset.i]); });
      if (!this._beide) this._segOn(); else r.querySelector('.fold[data-id="zr"] .lbl').insertAdjacentHTML('beforeend', '<span class="uhr" id="uhr"></span>');
    }

    _leiste(extra) { return `<div class="pc${extra || ''}" id="ctl"><button id="pl" aria-label="Wiedergabe/Pause"><ha-icon icon="mdi:play"></ha-icon></button><span class="tm" id="t1"></span>
          <div class="skw"><input class="sk" id="sk" type="range" min="0" max="1000" value="0" aria-label="Position"><div id="mks"></div></div><span class="tm" id="t2"></span><button id="fs" aria-label="Vollbild"><ha-icon icon="mdi:fullscreen"></ha-icon></button></div>`; }
    _einzelHtml() { return `<div class="seg" id="seg">${KAM.map(([k, n]) => `<button data-k="${k}">${n}</button>`).join('')}</div>
        <div class="vid"><video id="v" muted playsinline preload="auto"></video><div class="osd" id="osd"></div><div class="pop" id="pop"></div><div class="leer" id="leer" hidden></div>${this._leiste()}</div>`; }
    // v0.24: beide Kameras nebeneinander, Leiste darunter
    _duoHtml() { return `<div class="duo" id="duo">${KAM.map(([k]) => `<div class="vid" data-k="${k}"><video id="v_${k}" muted playsinline loop preload="auto"></video><div class="osd" id="osd_${k}"></div><div class="pop" id="pop_${k}"></div><div class="leer" id="leer_${k}" hidden></div></div>`).join('')}</div>${this._leiste(' pcu')}`; }

    _fold(id, ic, name, inhalt) {
      if (!this._zu) this._zu = {};   // v0.21: immer aufgeklappt laden
      return `<div class="fold${this._zu[id] ? ' closed' : ''}" data-id="${id}"><div class="fh"><span class="ft"><ha-icon icon="${ic}"></ha-icon></span><span class="lbl">${name}</span><span class="fx"><ha-icon class="fp" icon="mdi:plus-circle-outline"></ha-icon><ha-icon class="fm" icon="mdi:minus-circle-outline"></ha-icon></span></div><div class="fb"><div class="fi">${inhalt}</div></div></div>`;
    }
    _segOn() { this.shadowRoot.querySelectorAll('#seg button').forEach((b) => b.classList.toggle('on', b.dataset.k === this._kam)); }
    _pl() { const p = this._v.paused; this.$('pl').innerHTML = `<ha-icon icon="mdi:${p ? 'play' : 'pause'}"></ha-icon>`; }

    async _ws(m) { try { return await this._hass.callWS(m); } catch (e) { return null; } }
    async _stat(ids, a, b, types) { return (await this._ws({ type: 'recorder/statistics_during_period', start_time: a.toISOString(), end_time: b.toISOString(), statistic_ids: ids, period: 'hour', types })) || {}; }

    async _laden() {
      if (this._beide) vidHolen(this._hass).then((v) => this._vorab(v));   // v0.33: Videos sofort zeigen
      const k = '__nachtbericht';
      if (!window[k] || !window[k].d) await nbErinnern(this._hass);
      const c = window[k];
      if (c && c.d && c.d !== this._d) await this._zeigen(c.d);   // v0.34: sofort mit dem vorgeladenen Stand
      if (!c || Date.now() - c.zeit > 4.5 * 60e3) nbLaden(this._hass, this);
      const d = await window[k].p; if (d && d !== this._d) await this._zeigen(d);
    }
    async _zeigen(d) { this._d = d; if (this.localName !== TAG) this._gesehen = await gesehenLesen(this._hass); this._render(); this._beobachten();
    }

    async _ladeDaten() {
      const H = this._hass; if (!H) return null;
      // 1. neueste Nacht mit Video
      const { N, vid } = await vidHolen(H);
      const jetzt = new Date();
      // ohne Video: letzte vollständige Nacht (vor 22 Uhr die von gestern auf heute)
      const ohne = new Date(jetzt.getTime() - (jetzt.getHours() < 8 ? 12 : 32) * 3600e3);   // v0.14: immer die letzte abgeschlossene Nacht (vorher ab 22 Uhr die gerade begonnene, leere)
      const nacht = N ? tagVon(N) : new Date(ohne.getFullYear(), ohne.getMonth(), ohne.getDate());
      const a = new Date(nacht); a.setHours(22, 0, 0, 0); const b = new Date(nacht); b.setDate(b.getDate() + 1); b.setHours(8, 0, 0, 0); const bis = b < jetzt ? b : jetzt;
      // 3. Ereignisse: KI-Kamera + Wetter
      const ev = [];
      // Kamera wie in der Kamera-Karte: Reolink-Aufnahmen mit Person/Tier, KI-Text zugeordnet, Fehlalarme raus
      if (darf(H, 'sicherheit_kamera')) {
        const KAMS = await kameras(H), li = await this._ws({ type: 'todo/item/list', entity_id: (KAMS[0] && KAMS[0].todo) || this._c.ki_todo });
        const ki = ((li && li.items) || []).map((i) => { const p = String(i.summary || '').split('|'); return { cam: p[0], ts: Number(p[1]) || 0, text: String(i.description || '') }; }).filter((k) => k.ts && k.text);
        const tage = [new Date(a.getFullYear(), a.getMonth(), a.getDate()), new Date(bis.getFullYear(), bis.getMonth(), bis.getDate())].filter((d, n, A) => n === 0 || +d !== +A[0]);
        for (const m of KAMS) { const clips = [];
          for (const d of tage) { const r = await this._ws({ type: 'media_source/browse_media', media_content_id: `media-source://reolink/DAY|${m.media.entry}|${m.media.channel || 0}|${m.res}|${d.getFullYear()}|${d.getMonth() + 1}|${d.getDate()}` });
            ((r && r.children) || []).forEach((ch) => { const mt = /^(\d\d):(\d\d):(\d\d)\s+(\d+):(\d\d):(\d\d)\s*(.*)$/.exec(ch.title || ''); if (!mt) return;
              clips.push({ t0: d.getTime() / 1000 + (+mt[1]) * 3600 + (+mt[2]) * 60 + (+mt[3]), dur: (+mt[4]) * 3600 + (+mt[5]) * 60 + (+mt[6]), types: (mt[7] || '').split(/\s+/).filter(Boolean) }); }); }
          clips.sort((x, y) => x.t0 - y.t0);
          const tierNur = (x) => x.types.includes('Animal') && !x.types.includes('Person') && !x.types.includes('Vehicle'), M = [];
          clips.forEach((c) => { const p = M[M.length - 1], gap = p ? c.t0 - (p.t0 + p.dur) : 0;
            if (p && (gap <= (m.gap != null ? +m.gap : 30) || (tierNur(p) && tierNur(c) && gap <= (m.gapT != null ? +m.gapT : 300)))) { p.dur = Math.max(p.dur, c.t0 + c.dur - p.t0); c.types.forEach((x) => { if (!p.types.includes(x)) p.types.push(x); }); }
            else M.push({ ...c, types: c.types.slice() }); });
          M.forEach((c) => { const t = new Date(c.t0 * 1000); if (t < a || t >= bis) return;
            let best = null, bd = 1e9; ki.forEach((k) => { if (k.cam !== m.name) return; const dd = k.ts - c.t0; if ((dd < -20 || dd > c.dur + 60) && (dd < -75 || dd > 20)) return; const ad = Math.abs(dd); if (ad < bd) { bd = ad; best = k; } });
            const text = best ? best.text.replace(/^✓\s*/, '').trim() : ''; if (/^fehlalarm/i.test(text)) return;
            // wie Kamera-Karte v3.34: nennt die KI eine Person, aber kein Tier, war 'Animal' eine Fehlerkennung
            if (best && c.types.includes('Animal') && /Person|Kind/i.test(text) && !/Katze|Hund|Tier|Fuchs|Igel|Vogel|Vögel|Marder|Waschbär|Reh|Hase|Maus|Eichhörnchen/i.test(text)) { c.types = c.types.filter((x) => x !== 'Animal'); if (!c.types.includes('Person')) c.types.push('Person'); }
            if (!c.types.some((x) => x === 'Person' || x === 'Animal')) return;
            const typ = c.types.includes('Person') && !(best && c.types.includes('Animal') && !/person|kind/i.test(text) && /katze|hund|tier|fuchs|igel|vogel|marder|reh|hase|maus/i.test(text)) ? 'person' : 'tier';
            ev.push({ t, kam: m.name.toLowerCase(), art: text ? art(text) === 'sonst' ? typ : art(text) : typ, text: text || (typ === 'person' ? 'Person erkannt' : 'Tier erkannt'), wo: m.name }); }); }
      }
      const sb = H.states[this._c.schnee_beginn], se = H.states[this._c.schnee_ende];
      const SB = sb ? new Date(String(sb.state).replace(' ', 'T')) : null, SE = se ? new Date(String(se.state).replace(' ', 'T')) : null;
      if (SB && !isNaN(SB) && SB >= a && SB < bis) ev.push({ t: SB, art: 'schnee', text: 'Schneefall beginnt' });
      if (SE && !isNaN(SE) && SE >= a && SE < bis && (!SB || SE > SB)) ev.push({ t: SE, art: 'schnee', text: 'Schneefall endet' });
      // 4. Kennzahlen
      const S = { ...(await this._stat([this._c.aussen, this._c.boe, this._c.pegel, this._c.blitz_km, this._c.kp, this._c.feuchte, this._c.nebel], a, bis, ['min', 'max', 'mean'])), ...(await this._stat([this._c.regen, this._c.wasser, this._c.blitze], a, bis, ['change'])) };
      const T = (S[this._c.aussen] || []).filter((x) => x.min != null); let tief = null; T.forEach((x) => { if (!tief || x.min < tief.min) tief = x; });
      const B = (S[this._c.boe] || []).filter((x) => x.max != null); let boe = null; B.forEach((x) => { if (!boe || x.max > boe.max) boe = x; });
      const RG = (S[this._c.regen] || []).map((x) => ({ t: new Date(x.start), mm: Math.max(0, x.change || 0) }));
      const regen = Math.round(RG.reduce((s, x) => s + x.mm, 0) * 10) / 10;
      // Regen im Zeitstrahl: zusammenhängende Stunden mit Niederschlag
      if (!(SB && SB >= a && SB < bis)) { let blk = null; const fertig = () => { if (blk) ev.push({ t: blk.t, art: 'boe', ic: 'mdi:weather-pouring', f: '#0a84ff', ca: true, text: `Regen${blk.n > 1 ? ` bis ~${new Date(blk.t.getTime() + blk.n * 3600e3).getHours()} Uhr` : ''} · ${z(Math.round(blk.mm * 10) / 10)} mm` }); blk = null; };
        RG.forEach((x) => { if (x.mm > 0.05) { if (blk) { blk.n++; blk.mm += x.mm; } else blk = { t: x.t, n: 1, mm: x.mm }; } else fertig(); }); fertig(); }
      const wasser = (S[this._c.wasser] || []).reduce((s, x) => s + (x.change > 0 && x.change < 1000 ? x.change : 0), 0);
      // Gewitter: Stunden mit neuen Blitzen, nächster Einschlag aus diesen Stunden
      const BZ = (S[this._c.blitze] || []).filter((x) => x.change > 0), KM = {}; (S[this._c.blitz_km] || []).forEach((x) => { KM[x.start] = x.min; });
      let gewitter = null;
      if (BZ.length) { const n = BZ.reduce((x, y) => x + y.change, 0), km = Math.min(...BZ.map((x) => KM[x.start] != null ? KM[x.start] : 99)), t0 = new Date(BZ[0].start), t1 = new Date(BZ[BZ.length - 1].start + 3600e3);
        const f = km < 10 ? '#ff453a' : km < 20 ? '#f56300' : '#ffd60a';
        gewitter = { n, km, t0, t1, f };
        ev.push({ t: t0, art: 'boe', ic: 'mdi:weather-lightning', f, text: `Gewitter${km < 99 ? ` · nächster Blitz ${z(km, 0)} km` : ''}`, ca: true }); }
      // Polarlicht: Kp ab 6 (sichtbar), ab 7 stark
      const KPx = (S[this._c.kp] || []).filter((x) => x.max != null); let kp = null; KPx.forEach((x) => { if (!kp || x.max > kp.max) kp = x; });
      const polar = kp && kp.max >= 6 ? { kp: kp.max, t: new Date(kp.start), f: kp.max >= 7 ? '#bf5af2' : '#30d158' } : null;
      if (polar) ev.push({ t: polar.t, art: 'boe', ic: 'mdi:aurora', f: polar.f, text: `Polarlicht möglich · Kp ${z(polar.kp, 1)}`, ca: true });
      if (boe && boe.max >= 50) ev.push({ t: new Date(boe.start), art: 'boe', text: `Stärkste Böe ${z(boe.max, 0)} km/h`, ca: true });
      // Pegel Elmbach: Höchststand, stärkster Anstieg (Stundenhöchstwert zur Stunde davor), neu überschrittene Grenze (30/50/70 cm wie Wetterstation)
      const PG = (S[this._c.pegel] || []).filter((x) => x.max != null); let pegel = null;
      if (PG.length) { const hoch = PG.reduce((x, y) => (y.max > x.max ? y : x)); let an = null;
        for (let i = 1; i < PG.length; i++) { const dP = PG[i].max - PG[i - 1].max; if (dP > 0 && new Date(PG[i].start) - new Date(PG[i - 1].start) === 3600e3 && (!an || dP > an.d)) an = { d: dP, t: new Date(PG[i].start), von: PG[i - 1].max, auf: PG[i].max }; }
        pegel = { max: hoch.max, t: new Date(hoch.start), diff: PG[PG.length - 1].max - PG[0].max, an, f: pegF(hoch.max) };
        if (an && an.d >= 3) ev.push({ t: an.t, art: 'boe', ic: 'mdi:waves-arrow-up', f: pegF(an.auf) || '#0a84ff', ca: true, text: `Elmbach steigt schnell · +${z(an.d, 0)} cm in 1 Std. (${z(an.von, 0)} → ${z(an.auf, 0)} cm)` });
        const g = [70, 50, 30].find((v) => hoch.max >= v && PG[0].max < v), ue = g && PG.find((x) => x.max >= g);
        if (ue && !(an && an.d >= 3 && +new Date(ue.start) === +an.t)) ev.push({ t: new Date(ue.start), art: 'boe', ic: 'mdi:waves', f: pegF(g), ca: true, text: `Pegel Elmbach erreicht ${g} cm` }); }
      if (tief && tief.min <= 0) ev.push({ t: new Date(tief.start), art: 'frost', text: `Tiefstwert ${z(tief.min)} °C`, ca: true });
      // Temperatursturz / schneller Anstieg: stärkste Änderung der Stundenmittel über 2 Std. (ab 2,5 °C)
      const TM = (S[this._c.aussen] || []).filter((x) => x.mean != null); let ab = null, auf = null;
      for (let i = 0; i + 2 < TM.length; i++) { const dT = TM[i + 2].mean - TM[i].mean; if (dT <= -2.5 && (!ab || dT < ab.d)) ab = { d: dT, i }; if (dT >= 2.5 && (!auf || dT > auf.d)) auf = { d: dT, i }; }
      if (ab) ev.push({ t: new Date(TM[ab.i].start), art: 'frost', ic: 'mdi:thermometer-chevron-down', f: '#0a84ff', ca: true, text: `Es kühlt schnell ab · ${z(ab.d)} °C in 2 Std. (${z(TM[ab.i].mean)} → ${z(TM[ab.i + 2].mean)} °C)` });
      if (auf) ev.push({ t: new Date(TM[auf.i].start), art: 'boe', ic: 'mdi:thermometer-chevron-up', f: '#f56300', ca: true, text: `Es wird schnell wärmer · +${z(auf.d)} °C in 2 Std.` });
      // Nebel möglich: Nebelwahrscheinlichkeit (DWD) im Stundenmittel ab 40 %, Luftfeuchte ab 96 % (Netatmo misst max. 97 %) und Böen unter 10 km/h, mind. 2 Std. am Stück
      { const BX = {}, FX = {}; (S[this._c.boe] || []).forEach((x) => { BX[x.start] = x.max; }); (S[this._c.feuchte] || []).forEach((x) => { FX[x.start] = x.mean; }); let nb = null;
        const zu = () => { if (nb && nb.n >= 2) ev.push({ t: nb.t, art: 'boe', ic: 'mdi:weather-fog', f: '#aeaeb2', ca: true, text: `Nebel möglich bis ~${new Date(nb.t.getTime() + nb.n * 3600e3).getHours()} Uhr`, wo: `Nebelwahrscheinlichkeit bis ${z(nb.p, 0)} %` }); nb = null; };
        (S[this._c.nebel] || []).forEach((x) => { if (x.mean != null && x.mean >= 40 && (FX[x.start] == null || FX[x.start] >= 96) && (BX[x.start] == null || BX[x.start] < 10)) { if (nb) { nb.n++; nb.p = Math.max(nb.p, x.max || x.mean); } else nb = { t: new Date(x.start), n: 1, p: x.max || x.mean }; } else zu(); }); zu(); }
      // Geräte in der Nacht: Waschmaschine/Trockner fertig, Auto geladen
      { const GE = [[this._c.waschmaschine, 'wasche_waschmaschine', 'mdi:washing-machine', 'Waschmaschine fertig'], [this._c.trockner, 'wasche_trockner', 'mdi:tumble-dryer', 'Trockner fertig']].filter((g) => darf(H, g[1]));
        const wb = darf(H, 'energie') ? this._c.wallbox : null;
        const hg = (await this._ws({ type: 'history/history_during_period', start_time: new Date(a.getTime() - 12 * 3600e3).toISOString(), end_time: bis.toISOString(), minimal_response: true, no_attributes: true, significant_changes_only: false, entity_ids: [...GE.map((g) => g[0]), ...(wb ? [wb] : [])] })) || {};
        const pkt = (id) => (hg[id] || []).map((x) => ({ s: String(x.s), t: new Date(((x.lu || x.lc) || 0) * 1000) }));
        GE.forEach(([id, , ic, text]) => { let st = null; pkt(id).forEach((x) => { if (x.s === 'in_use') { if (!st) st = x.t; } else if (st && !['pause', 'rinse_hold', 'unavailable', 'unknown'].includes(x.s)) { if (x.t >= a && x.t < bis && x.t - st > 10 * 60e3) { const m = Math.round((x.t - st) / 60e3); ev.push({ t: x.t, art: 'da', ic, f: '#30d158', text, wo: `lief ${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')} Std. seit ${hm(st)} Uhr` }); } st = null; } }); });
        if (wb) { let st = null; const fertig = [];
          pkt(wb).forEach((x) => { if (x.s === 'Laden') { if (!st) st = x.t; } else if (x.s === 'Leerlauf' && st) { if (x.t >= a && x.t < bis && x.t - st > 10 * 60e3) fertig.push({ st, t: x.t }); st = null; } });
          for (const f of fertig) { const W = await this._stat([this._c.wallbox_wh], new Date(f.st.getTime() - 3600e3), new Date(f.t.getTime() + 3600e3), ['max']); const wh = Math.max(0, ...((W[this._c.wallbox_wh] || []).map((x) => x.max || 0)));
            ev.push({ t: f.t, art: 'da', ic: 'mdi:ev-station', f: '#30d158', text: 'Auto fertig geladen', wo: `${wh ? z(wh / 1000, 1) + ' kWh · ' : ''}seit ${hm(f.st)} Uhr` }); } } }
      // 5. Besonderes: Verlauf der letzten 15 Nächte
      const bes = [], v0 = new Date(a.getTime() - 14 * 864e5);
      const LAMP = darf(H, 'lampen') ? await lampen(H) : [];
      const hi = (await this._ws({ type: 'history/history_during_period', start_time: v0.toISOString(), end_time: bis.toISOString(), minimal_response: true, no_attributes: true, significant_changes_only: false,
        entity_ids: [...OEFFNUNG.map((o) => o[0]), ...Object.keys(H.states).filter((x) => x.startsWith('person.')), this._c.einsatz, this._c.alarm, this._c.rauch, this._c.wasser_lauf, this._c.ups, this._c.iss, ...LAMP] })) || {};
      const an = (id, test) => (hi[id] || []).map((x) => ({ s: String(x.s), t: new Date(((x.lu || x.lc) || 0) * 1000) })).filter((x) => test(x.s));
      const inNacht = (t) => t >= a && t < bis;
      const uhr = (t) => t.getHours() * 60 + t.getMinutes();
      for (const [id, name, ic, immer, satz] of OEFFNUNG) {
        if (!darf(H, 'sicherheit_turen')) break;
        const auf = an(id, (s) => s === 'on'); const heute = auf.filter((x) => inNacht(x.t)); if (!heute.length) continue;
        const frueher = auf.filter((x) => x.t < a && ((x.t.getHours() + 2) % 24) < 10);   // nur Nachtzeiten 22–8 Uhr
        const t = heute[0].t, n = new Set(frueher.filter((x) => Math.min(Math.abs(uhr(x.t) - uhr(t)), 1440 - Math.abs(uhr(x.t) - uhr(t))) <= 60).map((x) => x.t.toDateString())).size;
        const selten = n <= 1, spaet = t.getHours() >= 23 || t.getHours() < 5;
        if (!selten && !(immer && spaet)) continue;
        bes.push({ ic, satz, rang: 5, f: selten ? '#ff453a' : 'var(--secondary-text-color)', text: `${name} geöffnet`, tag: selten ? 'ungewöhnlich' : '', sub: `${hm(t)} Uhr${heute.length > 1 ? ` · ${heute.length}× in der Nacht` : ''} · ${n ? `sonst ${n}× in 14 Nächten um diese Zeit` : 'sonst nachts nie um diese Zeit'}`, wt: hm(t), t });
        ev.push({ t, art: 'tuer', text: `${name} geöffnet`, ic });
      }
      // An-/Abwesenheit: Wechsel von/zu home in der Nacht
      if (darf(H, 'personen')) Object.keys(hi).filter((id) => id.startsWith('person.')).forEach((id) => {
        const st = H.states[id], name = (st && st.attributes.friendly_name) || id.slice(7); let vor = null;
        (hi[id] || []).forEach((x) => { const s1 = String(x.s), t = new Date(((x.lu || x.lc) || 0) * 1000);
          if (vor != null && s1 !== vor && inNacht(t) && (s1 === 'home' || vor === 'home') && !/unknown|unavailable/.test(s1 + vor))
            ev.push({ t, art: 'da', ic: s1 === 'home' ? 'mdi:home-import-outline' : 'mdi:home-export-outline', f: s1 === 'home' ? '#30d158' : 'var(--secondary-text-color)', text: s1 === 'home' ? `${name} kam nach Hause` : `${name} ist losgefahren` });
          vor = s1; }); });
      const einmal = (id, test, ic, f, text, satz, rang) => { const x = an(id, test).find((y) => inNacht(y.t)); if (x) { bes.push({ ic, f, text, satz, rang, sub: `${hm(x.t)} Uhr`, wt: hm(x.t), t: x.t }); ev.push({ t: x.t, art: 'tuer', text, ic, f }); } };
      einmal(this._c.einsatz, (s) => s === 'on', 'mdi:fire-truck', '#ff453a', 'Feuerwehr-Einsatz', 'Es gab einen Einsatz', 1);
      if (darf(H, 'sicherheit_alarm')) einmal(this._c.alarm, (s) => s === 'triggered', 'mdi:shield-alert', '#ff453a', 'Alarm ausgelöst', 'Der Alarm hat ausgelöst', 2);
      einmal(this._c.rauch, (s) => s === 'on', 'phu:smoke-detector', '#ff453a', 'Rauchmelder', 'Ein Rauchmelder hat angeschlagen', 2);
      if (darf(H, 'energie')) einmal(this._c.wasser_lauf, (s) => s === 'on', 'mdi:water-alert', '#0a84ff', 'Wasser lief lange am Stück', 'Wasser lief lange am Stück', 6);
      if (darf(H, 'energie')) einmal(this._c.ups, (s) => s && !/^(online|ol|unknown|unavailable)/i.test(s), 'mdi:transmission-tower', '#ff453a', 'Stromausfall (USV)', 'Der Strom war kurz weg', 3);
      const zb = H.states[this._c.zigbee], zt = zb && zb.attributes.last_triggered ? new Date(zb.attributes.last_triggered) : null;
      if (zt && inNacht(zt)) bes.push({ ic: 'mdi:zigbee', f: '#ffd60a', text: 'Zigbee neu gestartet', sub: `Watchdog um ${hm(zt)} Uhr`, wt: hm(zt), t: zt });
      // Grundlast + Wasser gegen die 14 Nächte davor
      const S2 = await this._stat([this._c.strom, this._c.wasser], v0, bis, ['min', 'change']);
      const proNacht = (rows, f) => { const m = {}; (rows || []).forEach((x) => { const t = new Date(x.start); if (((t.getHours() + 2) % 24) >= 10) return; const k = new Date(t.getTime() - 12 * 3600e3).toDateString(); m[k] = f(m[k], x); }); return m; };
      const kHeute = new Date(a.getTime() + 3600e3 - 12 * 3600e3).toDateString();
      const gl = proNacht(S2[this._c.strom], (o, x) => x.min == null ? o : o == null ? x.min : Math.min(o, x.min));
      const wa = proNacht(S2[this._c.wasser], (o, x) => (o || 0) + (x.change > 0 && x.change < 1000 ? x.change : 0));
      const grund = gl[kHeute] != null ? gl[kHeute] : null, grundSonst = median(Object.keys(gl).filter((k) => k !== kHeute).map((k) => gl[k]));
      const wasSonst = median(Object.keys(wa).filter((k) => k !== kHeute).map((k) => wa[k]));
      const strom = darf(H, 'energie');
      if (strom && grund != null && grundSonst != null && grund > grundSonst * 1.3 && grund - grundSonst > 40)
        bes.push({ ic: 'mdi:home-lightning-bolt-outline', satz: 'Mehr Strom verbraucht als sonst', rang: 7, f: '#ffd60a', text: 'Grundlast höher als sonst', kurz: 'Grundlast hoch', tag: 'ungewöhnlich', tagF: '#ffd60a', sub: `${z(grund, 0)} W statt sonst ~${z(grundSonst, 0)} W`, wt: `+${z((grund / grundSonst - 1) * 100, 0)} %` });
      if (strom && wasSonst != null && wasser > Math.max(20, wasSonst * 3))
        bes.push({ ic: 'mdi:water', satz: 'Mehr Wasser verbraucht als sonst', rang: 7, f: '#0a84ff', text: 'Mehr Wasser als sonst', kurz: 'Viel Wasser', sub: `${z(wasser, 0)} L statt sonst ~${z(wasSonst, 0)} L`, wt: `${z(wasser, 0)} L` });
      // Licht die ganze Nacht: ≥ 3 Std. an zwischen 0 und 5 Uhr
      const n0 = new Date(a.getTime() + 2 * 3600e3), n5 = new Date(a.getTime() + 7 * 3600e3), dauer = (iv) => iv.reduce((x, [p, q]) => x + (q - p), 0);
      const lichtAn = LAMP.map((id) => { const iv = anZeiten(hi[id], n0, n5, (v) => v === 'on'); return { id, iv, h: dauer(iv) / 3600e3 }; }).filter((x) => x.h >= 3);
      if (lichtAn.length) { const nm = (id) => { const st = H.states[id]; return (st && st.attributes.friendly_name) || id.split('.')[1]; };
        const ganz = lichtAn.every((x) => x.h >= 4.9), bisT = new Date(Math.max(...lichtAn.map((x) => +anZeiten(hi[x.id], a, bis, (v) => v === 'on').slice(-1)[0][1]))), noch = bisT >= bis;
        bes.push({ ic: 'mdi:lightbulb-on-outline', f: '#ffd60a', satz: 'Nachts brannte Licht', rang: 6, text: lichtAn.length === 1 ? `${nm(lichtAn[0].id)} brannte nachts` : `${lichtAn.length} Lampen brannten nachts`,
          sub: `${lichtAn.length > 1 ? lichtAn.map((x) => nm(x.id)).join(', ') + ' · ' : ''}${ganz ? 'die ganze Nacht' : 'mehrere Stunden'}${noch ? ' · noch an' : ` · bis ${hm(bisT)} Uhr`}`, wt: noch ? 'an' : hm(bisT) }); }
      // Türen/Fenster lange offen: ≥ 2 Std. in der Nacht
      if (darf(H, 'sicherheit_turen')) OEFFNUNG.forEach(([id, name, ic]) => { const iv = anZeiten(hi[id], a, bis, (v) => v === 'on'), h = dauer(iv) / 3600e3; if (h < 2) return;
        const kalt = tief && tief.min <= 3 ? ` · draußen bis ${z(tief.min)} °C` : '';
        bes.push({ ic, f: '#0a84ff', satz: `${/fenster/i.test(name) ? 'Das' : 'Die'} ${name} war nachts lange offen`, rang: 5, text: `${name} war lange offen`, sub: `${Math.floor(h)} Std. ${Math.round((h % 1) * 60)} Min.${kalt}`, wt: `${Math.round(h)} Std.` }); });
      // Mond: Auf-/Untergang (aus den Verläufen von sol_moonrise/-set), Ort aus dem Azimut zu dem Zeitpunkt
      const mv = new Date(a.getTime() - 12 * 3600e3);
      const MH = (await this._ws({ type: 'history/history_during_period', start_time: mv.toISOString(), end_time: bis.toISOString(), minimal_response: true, no_attributes: true, significant_changes_only: false,
        entity_ids: [this._c.mond_auf, this._c.mond_unter, this._c.mond_az, this._c.mond_hoehe] })) || {};
      const zeiten = (id) => [...new Set((MH[id] || []).map((x) => String(x.s)))].map((v) => new Date(v)).filter((t) => !isNaN(t) && t >= mv && t < bis);
      const azBei = (t) => { let best = null, bd = 30 * 60e3; (MH[this._c.mond_az] || []).forEach((x) => { const tt = ((x.lu || x.lc) || 0) * 1000, dd = Math.abs(tt - t); if (dd < bd && !isNaN(Number(x.s))) { bd = dd; best = Number(x.s); } }); return best; };
      const mondEv = [...zeiten(this._c.mond_auf).map((t) => ({ t, auf: true })), ...zeiten(this._c.mond_unter).map((t) => ({ t, auf: false }))].sort((x, y) => x.t - y.t)
        .map((m) => { const az = azBei(m.t); return { ...m, wo: az != null ? richtung(az) : '' }; });
      // Zeile „Mond“: Auf-/Untergang nur aus dieser Nacht, sonst der Verlauf (Höhe über dem Horizont)
      const mondNacht = mondEv.filter((m) => inNacht(m.t));
      const mondText = mondNacht.length ? mondNacht.map((m) => `${m.auf ? 'Aufgang' : 'Untergang'} ${hm(m.t)} Uhr${m.wo ? ' ' + m.wo : ''}`).join(' · ') : (() => {
        const HP = (MH[this._c.mond_hoehe] || []).map((x) => ({ t: new Date(((x.lu || x.lc) || 0) * 1000), h: Number(x.s) })).filter((x) => inNacht(x.t) && !isNaN(x.h));
        const vor = mondEv.filter((m) => m.t < a).pop(), top = HP.reduce((b, x) => (!b || x.h > b.h ? x : b), null);
        if (!top && !vor) return '';
        if (top ? top.h <= 0 : !vor.auf) return 'die ganze Nacht unter dem Horizont';
        const rand = !top || top.t - a < 20 * 60e3 || bis - top.t < 20 * 60e3, az = rand ? null : azBei(+top.t);
        return `die ganze Nacht am Himmel${rand ? '' : `, am höchsten um ${hm(top.t)} Uhr${az != null ? ' ' + richtung(az) : ''}`}`; })();
      const lichtSt = H.states[this._c.mond_licht], licht = lichtSt ? Math.max(0, Math.min(1, parseFloat(lichtSt.state) / 100)) : null;
      const mondZu = !/abnehmend/i.test((H.states[this._c.mond] || {}).state || '');
      const pic = ((H.states[this._c.mond] || {}).attributes || {}).entity_picture;
      const foto = (px) => pic ? `<img src="${esc(this._hass.hassUrl ? this._hass.hassUrl(pic) : pic)}" width="${px}" height="${px}" alt="" style="display:block;width:${px}px;height:${px}px;border-radius:50%;object-fit:cover">` : (licht != null ? mondBild(licht, mondZu, px) : '');
      mondEv.filter((m) => inNacht(m.t)).forEach((m) => ev.push({ t: m.t, art: 'mond', bild: foto(20), ic: 'mdi:moon-waxing-crescent', f: '#f3e9c9', text: `Der Mond geht${m.wo ? ' ' + m.wo : ''} ${m.auf ? 'auf' : 'unter'}` }));
      // Himmel: Stunden mit < 30 % Bewölkung, ISS-Überflüge
      const WK = await this._stat([this._c.wolken], a, bis, ['mean']); const klar = ((WK[this._c.wolken]) || []).filter((x) => x.mean != null && x.mean < 30).length;
      const mondSt = H.states[this._c.mond]; const mond = mondSt ? mondSt.state : '';
      an(this._c.iss, (v) => v === 'on').filter((x) => inNacht(x.t)).forEach((x) => ev.push({ t: new Date(x.t.getTime() + 10 * 60e3), art: 'boe', ic: 'mdi:space-station', f: '#fff', text: 'ISS-Überflug' }));
      if (gewitter) bes.push({ ic: 'mdi:weather-lightning', f: gewitter.f, satz: 'Nachts gab es ein Gewitter', rang: 4, text: 'Gewitter', sub: `${gewitter.t0.getHours()}–${gewitter.t1.getHours()} Uhr · ${gewitter.n} Blitze${gewitter.km < 99 ? ` · nächster ${z(gewitter.km, 0)} km` : ''}`, wt: `${gewitter.n} ↯`, t: gewitter.t0 });
      if (polar) bes.push({ ic: 'mdi:aurora', f: polar.f, satz: 'Nachts war Polarlicht möglich', rang: 4, text: polar.kp >= 7 ? 'Starkes Polarlicht möglich' : 'Polarlicht möglich', sub: `gegen ${polar.t.getHours()} Uhr · Kp ${z(polar.kp, 1)}`, wt: `Kp ${z(polar.kp, 1)}` });
      ev.sort((x, y) => x.t - y.t);
      return { pegel, mondFoto: foto(24), mondText, licht, mondZu, klar, mond, strom, gewitter, polar, bes, grund, grundSonst, wasSonst, N, nacht, a, bis, vid, ev, tief, boe, regen, wasser, schnee: ev.some((e) => e.art === 'schnee') || (SB && SE && SB < bis && SE > a) };
    }

    _render() {
      const d = this._d, $ = this.$; if (!d) return;
      const morgen = new Date(d.nacht); morgen.setDate(morgen.getDate() + 1);
      $('nt').textContent = 'Nacht auf ' + morgen.toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'numeric' });
      // Satz
      const p = d.ev.filter((e) => e.art === 'person').length, ti = d.ev.filter((e) => e.art === 'tier'), s = [];
      if (!p && !ti.length) s.push('Ruhige Nacht – die Kameras haben nichts gesehen.');
      else { const teile = []; if (ti.length) { const namen = [...new Set(ti.map((e) => (e.text.match(/katze|fuchs|hund|reh|igel|vogel|marder|hase|dachs|wildschwein|maus|eichhörnchen/i) || ['Tier'])[0]))].map((n) => n[0].toUpperCase() + n.slice(1).toLowerCase());
          teile.push(ti.length === 1 ? `ein${/^(Hund|Fuchs|Igel|Vogel|Marder|Hase|Dachs)$/.test(namen[0]) ? '' : 'e'} ${namen[0]}` : `${ti.length} Tiere (${namen.join(', ')})`); }
        if (p) teile.push(p === 1 ? 'eine Person' : `${p} Personen`); s.push(`Die Kameras haben ${teile.join(' und ')} gesehen.`); }
      if (d.tief) s.push(`Tiefstwert ${z(d.tief.min)} °C gegen ${new Date(d.tief.start).getHours()} Uhr${d.schnee ? ', dazu Schneefall' : d.regen >= 0.1 ? `, ${z(d.regen)} mm Regen` : ', trocken'}${d.boe && d.boe.max >= 50 ? `, Böen bis ${z(d.boe.max, 0)} km/h` : ''}.`);
      $('sum').textContent = s.join(' ');
      // Besonderes
      $('besW').hidden = !d.bes.length;
      $('bes').innerHTML = d.bes.map((x) => `<div class="row still"><span class="ic"><ha-icon icon="${x.ic}" style="color:${x.f}"></ha-icon></span><span class="tx">${esc(x.text)}${x.tag ? `<span class="tag" style="background:${x.tagF || '#ff453a'}33;color:${x.tagF || '#ff453a'}">${x.tag}</span>` : ''}<small>${esc(x.sub)}</small></span><span class="wt">${esc(x.wt)}</span></div>`).join('');
      // Zeitstrahl
      const ende = (t, ic, text) => `<div class="tl still rand"><span class="tz">${t}</span><span class="tn"><ha-icon icon="${ic}"></ha-icon></span><span class="tt">${text}</span></div>`;
      const nEnde = d.bis < new Date(d.a.getTime() + 10 * 3600e3) ? d.bis : new Date(d.a.getTime() + 10 * 3600e3);
      const ruhig = (v, b) => { const h = (b - v) / 3600e3; return h >= 2 ? `<div class="tl still rand ruhe"><span class="tz"></span><span class="tn"><ha-icon icon="mdi:sleep"></ha-icon></span><span class="tt">${h >= 4 ? 'Lange ruhig' : 'Ruhige Phase'}<small>${hm(v)} bis ${hm(b)} Uhr nichts los</small></span></div>` : ''; };
      $('ev').innerHTML = ende('22:00', 'mdi:weather-night', 'Nacht beginnt') + d.ev.map((e, i) => { const ic = e.ic || ART[e.art][0], f = e.f || ART[e.art][1];
          return ruhig(i ? d.ev[i - 1].t : d.a, e.t) + `<button class="tl" data-i="${i}"><span class="tz">${e.ca ? '~' + e.t.getHours() + ':00' : hm(e.t)}</span><span class="tn">${e.bild ? `<span class="mb">${e.bild}</span>` : `<ha-icon icon="${ic}" style="color:${f}"></ha-icon>`}</span><span class="tt">${esc(e.text)}${e.wo ? `<small>${esc(e.wo)}</small>` : ''}</span></button>`; }).join('')
        + (d.ev.length ? ruhig(d.ev[d.ev.length - 1].t, nEnde) : `<div class="tl still rand ruhe"><span class="tz"></span><span class="tn"><ha-icon icon="mdi:sleep"></ha-icon></span><span class="tt">Ruhige Nacht<small>keine Vorkommnisse</small></span></div>`)
        + (d.bis < new Date(d.a.getTime() + 10 * 3600e3) ? ende(hm(d.bis), 'mdi:weather-sunset-up', 'bis jetzt') : (() => { const su = (this._hass.states['sun.sun'] || {}).attributes || {}; let r = su.next_rising ? new Date(su.next_rising) : null; if (r) while (r - d.a > 20 * 3600e3) r = new Date(r.getTime() - 864e5);
            let L = su.next_setting && su.next_rising ? (new Date(su.next_setting) - new Date(su.next_rising)) % 864e5 : null; if (L != null && L < 0) L += 864e5;
            return r ? `<div class="tl still rand"><span class="tz">${hm(r)}</span><span class="tn"><ha-icon icon="mdi:weather-sunset-up" style="color:#ffd60a"></ha-icon></span><span class="tt">Sonnenaufgang${L != null ? `<small>Tageslänge ${Math.floor(L / 3600e3)}:${String(Math.round(L % 3600e3 / 60e3)).padStart(2, '0')} Std.</small>` : ''}</span></div>` : ende('8:00', 'mdi:weather-sunset-up', 'Morgen'); })());
      // Kennzahlen
      const K = [
        ['mdi:thermometer', d.tief && d.tief.min <= 0 ? '#0a84ff' : 'var(--secondary-text-color)', 'Tiefstwert', d.tief ? `${z(d.tief.min)} °C` : '–', d.tief ? `gegen ${new Date(d.tief.start).getHours()} Uhr` : ''],
        [d.schnee ? 'mdi:weather-snowy' : 'mdi:weather-pouring', d.schnee ? '#bf5af2' : d.regen >= 0.1 ? '#0a84ff' : 'var(--secondary-text-color)', 'Niederschlag', d.schnee ? 'Schnee' : d.regen >= 0.1 ? `${z(d.regen)} mm` : 'trocken', d.schnee && d.regen >= 0.1 ? `${z(d.regen)} mm` : ''],
        ['mdi:weather-windy', d.boe && d.boe.max >= 105 ? '#ff453a' : d.boe && d.boe.max >= 65 ? '#f56300' : 'var(--secondary-text-color)', 'Stärkste Böe', d.boe ? `${z(d.boe.max, 0)} km/h` : '–', d.boe ? `gegen ${new Date(d.boe.start).getHours()} Uhr` : ''],
        ['mdi:water', 'var(--secondary-text-color)', 'Wasser', `${z(d.wasser, 0)} L`, `22–8 Uhr${d.wasSonst != null ? ` · sonst ~${z(d.wasSonst, 0)} L` : ''}`],
        ['mdi:home-lightning-bolt-outline', 'var(--secondary-text-color)', 'Grundlast', d.grund != null ? `${z(d.grund, 0)} W` : '–', `niedrigster Verbrauch nachts${d.grundSonst != null ? ` · sonst ~${z(d.grundSonst, 0)} W` : ''}`]].filter((k, i) => d.strom !== false || i < 3);
      K.splice(3, 0, ['mdi:weather-night', d.klar >= 2 ? '#c9d2ff' : 'var(--secondary-text-color)', 'Himmel', d.klar ? `${d.klar} Std. sternklar` : 'bewölkt', '']);
      if (d.licht != null || d.mondText) K.splice(4, 0, [{ bild: d.mondFoto }, '', 'Mond', d.licht != null ? `${z(d.licht * 100, 0)} %` : '', [d.mond, d.mondText].filter(Boolean).join(' · ')]);
      const ort = this._hass.config || {}, nl = nachtLaenge(d.a, ort), nlDiff = Math.round(nl - nachtLaenge(new Date(d.a.getTime() - 864e5), ort)), nlMin = Math.round(nl);
      if (!isNaN(nl)) K.splice(3, 0, ['mdi:weather-sunset-down', 'var(--secondary-text-color)', 'Nachtlänge', `${Math.floor(nlMin / 60)}:${String(nlMin % 60).padStart(2, '0')} Std.`, nlDiff ? `${Math.abs(nlDiff)} Min. ${nlDiff < 0 ? 'kürzer' : 'länger'} als gestern` : 'so lang wie gestern']);
      if (d.pegel) K.splice(2, 0, ['mdi:waves', d.pegel.f || 'var(--secondary-text-color)', 'Pegel Elmbach', `${z(d.pegel.max, 0)} cm`,
        [d.pegel.diff ? `${d.pegel.diff > 0 ? '+' : '−'}${z(Math.abs(d.pegel.diff), 0)} cm über Nacht` : 'über Nacht gleich', d.pegel.an && d.pegel.an.d >= 2 ? `schnellster Anstieg ${z(d.pegel.an.d, 0)} cm/h gegen ${d.pegel.an.t.getHours()} Uhr` : ''].filter(Boolean).join(' · ')]);
      $('kp').innerHTML = K.map(([ic, f, n, w, u]) => `<div class="row"><span class="ic">${typeof ic === 'object' ? ic.bild : `<ha-icon icon="${ic}" style="color:${f}"></ha-icon>`}</span><span class="tx">${n}${u ? `<small>${esc(u)}</small>` : ''}</span><span class="wt">${w}</span></div>`).join('');
      const auto = this._beide && this._c.autoplay !== false && !this._autoDa; if (auto) this._autoDa = true; this._ladeVideo(auto, auto ? 0 : undefined);
      this._zaehle();
    }

    // Im Fenster zählen die Zahlen kurz hoch, sobald sie ins Bild kommen; neue Daten setzen den Lauf nicht zurück.
    _zaehle() {
      if (!this._c.fenster || !window.IntersectionObserver || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
      const t0 = this._t0 || (this._t0 = {}), DAUER = 1800;
      if (this._zio) this._zio.disconnect();
      const lauf = (el) => {
        const key = el.dataset.z, text = el.dataset.soll, m = text.match(/\d+(,\d+)?/); if (!m) return;
        const ziel = parseFloat(m[0].replace(',', '.')), n = m[1] ? m[1].length - 1 : 0;
        if (!t0[key]) t0[key] = performance.now();
        const schritt = () => { if (!el.isConnected) return; const p = Math.min(1, (performance.now() - t0[key]) / DAUER);
          el.textContent = p < 1 ? text.replace(m[0], (ziel * (1 - Math.pow(1 - p, 3))).toFixed(n).replace('.', ',')) : text;
          if (p < 1) requestAnimationFrame(schritt); };
        schritt();
      };
      this._zio = new IntersectionObserver((l) => l.forEach((e) => { if (e.isIntersecting) { this._zio.unobserve(e.target); lauf(e.target); } }), { threshold: .6 });
      this.shadowRoot.querySelectorAll('#kp .row, #bes .row').forEach((row) => {
        const el = row.querySelector('.wt'); if (!el || el.querySelector('*') || !/\d/.test(el.textContent)) return;
        el.dataset.soll = el.textContent; el.dataset.z = row.querySelector('.tx').firstChild.textContent;
        if (t0[el.dataset.z]) lauf(el); else this._zio.observe(el);
      });
    }

    _vorab(v) { if (this._d || !v || !this.$) return; KAM.forEach(([k], i) => { const el = this._vs[i], x = v.vid[k]; if (!x || el.dataset.u === x.url) return;
      el.dataset.u = x.url; if (x.poster) el.poster = x.poster; el.src = x.url; el.load(); }); }
    _setKam(k) { if (k === this._kam) return; this._kam = k; this._segOn(); this._ladeVideo(!this._v.paused); }

    _ladeVideo(spielen, nach) {
      if (this._beide) return this._ladeDuo(spielen, nach);
      const d = this._d, v = this._v, x = d && d.vid[this._kam]; const $ = this.$;
      $('leer').hidden = !!x; $('leer').textContent = x ? '' : (d && d.N ? `Für ${this._kam === 'hof' ? 'den Hof' : 'den Garten'} gibt es diese Nacht keinen Zeitraffer.` : 'Noch kein Zeitraffer – der erste entsteht heute Nacht (Vorschau ab 5 Uhr).');
      if (!x) { v.removeAttribute('src'); v.load(); this._mk(); this._zeichne(); return; }
      this._seekNach = nach != null ? nach : null; this._autoPlay = spielen;
      if (v.dataset.u !== x.url) { v.dataset.u = x.url; if (x.poster) v.poster = x.poster; else v.removeAttribute('poster'); v.src = x.url; v.load(); } else if (nach != null) { v.currentTime = nach; if (spielen) v.play().catch(() => {}); }
      this._mk(); this._zeichne();
    }

    // v0.24: beide laden; Hauptvideo = Garten (sonst Hof), das andere läuft nach Uhrzeit mit
    _ladeDuo(spielen, nach) {
      const d = this._d, $ = this.$, ks = KAM.map(([k]) => k), m = (d && d.vid.hof ? 'hof' : ks.find((k) => d && d.vid[k])) || ks[0];   // v0.29: Hof gibt die Zeit vor (durchgehend; Garten hat Lücken, solange er Patrouille fährt)
      ks.forEach((k, i) => { const el = this._vs[i], x = d && d.vid[k], l = $('leer_' + k);
        l.hidden = !!x; l.textContent = x ? '' : (d && d.N ? `${k === 'hof' ? 'Hof' : 'Garten'}: diese Nacht kein Zeitraffer` : 'Noch kein Zeitraffer – Vorschau ab 5 Uhr');
        if (!x) { if (el.getAttribute('src')) { el.removeAttribute('src'); el.load(); } delete el.dataset.u; } else if (el.dataset.u !== x.url) { el.dataset.u = x.url; if (x.poster) el.poster = x.poster; el.src = x.url; el.load(); } });
      const alt = this._v; this._kam = m; this._v = this._vs[ks.indexOf(m)];
      const o = ks.find((k) => k !== m && d && d.vid[k]); this._k2 = o || null; this._v2 = o ? this._vs[ks.indexOf(o)] : null;
      if (alt && alt !== this._v) alt.pause();
      if (!d || !d.vid[m]) { this._mk(); this._zeichne(); return; }
      this._seekNach = nach != null ? nach : null; this._autoPlay = spielen;
      if (nach != null && this._v.readyState >= 1) { this._v.currentTime = nach; this._seekNach = null; if (spielen) this._v.play().catch(() => {}); }
      this._mk(); this._zeichne();
    }

    // Bild-Index zu einer Uhrzeit (letztes Bild davor)
    _idx(t) { const L = (this._d.vid[this._kam] || {}).bilder || []; if (!L.length) return -1; let lo = 0, hi = L.length - 1; if (t < L[0]) return 0; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (L[m] <= t) lo = m; else hi = m - 1; } return lo; }
    _idxIn(L, t) { let lo = 0, hi = L.length - 1; if (t < L[0]) return 0; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (L[m] <= t) lo = m; else hi = m - 1; } return lo; }
    _evHier() { if (this._beide) return [];   // v0.33: im Doppel-Video keine Ereignisse
      const kam = this._d.ev.filter((e) => e.kam && (e.art === 'person' || e.art === 'tier'));   // v0.32: im Video nur Kamera-Ereignisse
      return this._beide ? kam : kam.filter((e) => e.kam === this._kam); }

    _mk() {
      const d = this._d, x = d && d.vid[this._kam], L = (x && x.bilder) || [], $ = this.$;
      $('mks').innerHTML = L.length ? this._evHier().map((e) => { const i = this._idx(e.t); return `<span class="mk" data-i="${d.ev.indexOf(e)}" style="left:${(i + .5) / L.length * 100}%;background:${e.f || ART[e.art][1]}" ></span>`; }).join('') : '';
    }

    _spring(e) {
      if (!e) return; const d = this._d;
      if (!this._beide && e.kam && e.kam !== this._kam && d.vid[e.kam]) { this._kam = e.kam; this._segOn(); }
      const i = this._idx(e.t); if (i < 0) return;
      this._ladeVideo(true, Math.max(0, i - 8) / FPS);
      (this._beide ? this.$('duo') : this.$('v')).scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    _loop() { cancelAnimationFrame(this._raf); const f = () => { this._zeichne(); if (!this._v.paused) this._raf = requestAnimationFrame(f); }; this._raf = requestAnimationFrame(f); }

    _zeichne() {
      const d = this._d, v = this._v, $ = this.$; if (!d) return;
      const x = d.vid[this._kam], L = (x && x.bilder) || [], dur = v.duration || 0, p = dur ? v.currentTime / dur : 0;
      if (!this._zieht) $('sk').value = Math.round(p * 1000);
      const i = Math.min(L.length - 1, Math.floor(v.currentTime * FPS)), t = L[i];
      $('t1').textContent = t ? hm(t) : ''; $('t2').textContent = L.length ? hm(L[L.length - 1]) : '';
      if (this._beide) this._sync(t, x, v); else $('osd').textContent = x ? `${this._kam === 'hof' ? 'HOF' : 'GARTEN'}${t ? ' · ' + hm(t) + ' Uhr' : ''}` : '';
      // Ereignis in der Nähe? -> Hinweis + langsamer
      let nah = null; if (t) for (const e of this._evHier()) { const j = this._idx(e.t); if (Math.abs(j - i) <= 6) { nah = e; break; } }
      const pop = this._beide ? $('pop_' + (nah && nah.kam && d.vid[nah.kam] ? nah.kam : this._kam)) : $('pop');
      if (this._beide) KAM.forEach(([k]) => { const q = $('pop_' + k); if (q !== pop) q.classList.remove('on'); });
      if (nah) { pop.innerHTML = `<ha-icon icon="${nah.ic || ART[nah.art][0]}" style="color:${nah.f || ART[nah.art][1]}"></ha-icon>${esc((nah.ca ? 'gegen ' + nah.t.getHours() + ' Uhr' : hm(nah.t)) + ' · ' + nah.text)}`; pop.classList.add('on'); } else pop.classList.remove('on');
      const rate = nah && this._langsam ? 0.3 : 1; if (v.playbackRate !== rate) v.playbackRate = rate;
    }

    // v0.24: zweites Video an die Uhrzeit des Hauptvideos koppeln (Tempo nachregeln, bei großem Abstand springen)
    _sync(t, x, v) {
      const d = this._d, $ = this.$, nm = (k) => (k === 'hof' ? 'HOF' : 'GARTEN');
      $('osd_' + this._kam).textContent = x ? nm(this._kam) : ''; const tu = t || (x && v.duration ? new Date(d.a.getTime() + v.currentTime / v.duration * (d.bis - d.a)) : null); $('uhr').textContent = tu ? hm(tu) + ' Uhr' : '';   // ohne Bildzeiten: ungefähr aus der Position
      KAM.forEach(([k]) => { if (k !== this._kam && k !== this._k2) $('osd_' + k).textContent = ''; });
      const s = this._v2, k2 = this._k2; if (!s || !k2) return;
      const L2 = d.vid[k2].bilder || [];
      if (!s.duration || !v.duration) { $('osd_' + k2).textContent = nm(k2); if (!v.paused && s.paused) s.play().catch(() => {}); return; }
      let ziel, luecke = false;
      if (t && L2.length) { const j = this._idxIn(L2, t); luecke = t - L2[j] > 4 * 60e3 || t < L2[0]; ziel = (j + 0.5) / FPS; $('osd_' + k2).textContent = nm(k2); }
      else { ziel = v.currentTime / v.duration * s.duration; $('osd_' + k2).textContent = nm(k2); }   // ohne Bildzeiten: anteilig
      ziel = Math.min(s.duration - 0.05, ziel); const ab = ziel - s.currentTime;
      if (v.paused || v.ended) { if (!s.paused) s.pause(); if (Math.abs(ab) > 0.04 && !s.seeking) s.currentTime = ziel; return; }
      if (s.playbackRate !== v.playbackRate) s.playbackRate = v.playbackRate;
      if (luecke) { if (!s.paused) s.pause(); if (Math.abs(ab) > 0.1 && !s.seeking) s.currentTime = ziel; return; }   // Garten-Lücke: auf dem letzten Bild warten
      if (Math.abs(ab) > 0.4 && !s.seeking) s.currentTime = ziel;
      if (s.paused && !s.ended) s.play().catch(() => {});
    }
  }

  customElements.define(TAG, NachtberichtCard);
  // v0.34: gleich nach dem Laden der Ressource vorladen, dann alle 10 Min. (nur wenn die App sichtbar ist)
  const vorladen = (n) => { const ha = document.querySelector('home-assistant'), H = ha && ha.hass;
    if (!H || !H.connection) { if ((n || 0) < 40) setTimeout(() => vorladen((n || 0) + 1), 1500); return; }
    nbErinnern(H).then(() => { const c = window.__nachtbericht; if (!c || Date.now() - c.zeit > 4.5 * 60e3) nbLaden(H); });
    vidHolen(H).then((v) => Object.values(v.vid).forEach((x) => { if (x.poster) { const i = new Image(); i.src = x.poster; } })).catch(() => {}); };
  setTimeout(vorladen, 500);
  setInterval(() => { if (!document.hidden) vorladen(); }, 10 * 60e3);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) { const c = window.__nachtbericht; if (!c || Date.now() - c.zeit > 10 * 60e3) vorladen(); } });
  window.customCards = window.customCards || [];
  window.customCards.push({ type: TAG, name: 'Nachtbericht', description: 'Rückblick auf die letzte Nacht mit Zeitraffer der Kameras' });

  // ---------- Banner für „Aktuell“ (stil: a = Zeile wie Wetterstation, b = Mattglas wie Akuthinweis) ----------
  // Sichtbar 5–11 Uhr, sobald das Video der letzten Nacht da ist, bis es auf diesem Gerät angetippt wurde (immer: true = Test).
  const BCSS = `${MOND_CSS}
    :host { display:block; } * { box-sizing:border-box; }
    :host([hidden]) { display:none; }
    .ban { position:relative; overflow:hidden; display:flex; align-items:center; width:100%; border:0; font:inherit; color:var(--primary-text-color); text-align:left; cursor:pointer; -webkit-tap-highlight-color:transparent; }
    .ban .ic { flex:none; width:40px; display:grid; place-items:center; } .ban .ic ha-icon { --mdc-icon-size:22px; }
    .ban .tx { flex:1; min-width:0; font-size:14px; line-height:18px; }
    .ban .tx small { display:block; font-size:12px; line-height:16px; color:var(--secondary-text-color); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
    .ban .ch { flex:none; color:var(--secondary-text-color); --mdc-icon-size:20px; }
    .a { min-height:52px; border-radius:var(--kasten-rundung,18px); background:rgba(118,118,128,.12); padding:6px 8px 6px 0; }
    .b { min-height:60px; border-radius:16px; background:rgba(48,46,66,.58); -webkit-backdrop-filter:blur(18px) saturate(1.5); backdrop-filter:blur(18px) saturate(1.5); padding:8px 10px 8px 2px; box-shadow:0 6px 18px rgba(0,0,0,.25); }
    .b::before { content:""; position:absolute; inset:0; background:linear-gradient(90deg,rgba(94,92,230,.45),rgba(94,92,230,0) 55%); pointer-events:none; }
    .b > * { position:relative; }
    .ban::after { content:""; position:absolute; top:0; bottom:0; left:0; width:45%; pointer-events:none; transform:translateX(-120%) skewX(-18deg);
      background:linear-gradient(100deg,rgba(150,140,255,0) 15%,rgba(170,150,255,.35) 45%,rgba(220,200,255,.45) 52%,rgba(150,140,255,0) 85%);
      animation:nbg1 2.4s .6s 2 both, nbg2 20s 6s infinite; }
    @keyframes nbg1 { 0% { transform:translateX(-120%) skewX(-18deg); } 60%, 100% { transform:translateX(330%) skewX(-18deg); } }
    @keyframes nbg2 { 0% { transform:translateX(-120%) skewX(-18deg); } 6%, 100% { transform:translateX(330%) skewX(-18deg); } }
    .ban { isolation:isolate; } .ban .ic, .ban .tx, .ban .ch { position:relative; z-index:2; }
    .bm { width:24px; height:24px; margin:0; vertical-align:0; }
    .st { position:absolute; width:2px; height:2px; border-radius:50%; background:#fff; box-shadow:0 0 4px #fff; opacity:0; z-index:1; pointer-events:none; }
    .st:nth-of-type(1) { right:44px; top:9px; width:3px; height:3px; animation:nbTw 2.8s ease-in-out infinite; }
    .st:nth-of-type(2) { right:78px; top:30px; animation:nbTw 3.4s ease-in-out .9s infinite; }
    .st:nth-of-type(3) { right:118px; top:12px; animation:nbTw 3s ease-in-out 1.7s infinite; }
    .st:nth-of-type(4) { right:30px; top:34px; animation:nbTw 2.6s ease-in-out 2.2s infinite; }
    .st:nth-of-type(5) { right:150px; top:36px; animation:nbTw 3.6s ease-in-out .4s infinite; }
    @keyframes nbTw { 0%, 100% { opacity:0; transform:scale(.4); } 50% { opacity:.95; transform:scale(1); } }
    /* v0.41: c = deckend wie Entitätszeilen mit Glanz; d = eigene Karte aus Mattglas, ohne Glanz, Sternenhimmel */
    .c { min-height:56px; border-radius:var(--ha-card-border-radius, 12px); background:var(--ha-card-background, var(--card-background-color, #1c1c1e)); padding:6px 10px 6px 4px; }
    /* v0.43: d und e liegen in einer echten ha-card – Glas, Kante, Radius und Schatten kommen vom Theme wie bei allen Karten */
    ha-card.hk { display:block; overflow:hidden; }
    .d, .e { min-height:64px; background:none; padding:10px 12px 10px 6px; border-radius:inherit; }
    .d .ic, .e .ic { width:44px; } .d .bm, .e .bm { width:26px; height:26px; }
    .d .tx, .e .tx { font-size:15px; line-height:20px; } .d .tx small, .e .tx small { font-size:13px; line-height:17px; }
    .d::after, .e::after { content:none; animation:none; }
    /* v0.42: e = wie a (graue Zeile), aber deckender, ohne Glanz, Sterne funkelnder */
    .e .st { box-shadow:0 0 5px 1px rgba(220,228,255,.8); animation-name:nbTwE; animation-duration:2.2s; }
    .e .st:nth-of-type(1) { animation-duration:1.9s; } .e .st:nth-of-type(3) { animation-duration:2.5s; } .e .st:nth-of-type(5) { animation-duration:2.1s; }
    @keyframes nbTwE { 0%, 100% { opacity:.15; transform:scale(.5); } 35% { opacity:1; transform:scale(1.25); } 45% { opacity:.55; transform:scale(.9); } 55% { opacity:.95; transform:scale(1.1); } 75% { opacity:.3; transform:scale(.7); } }
    .d .st { display:none; }
    .d .him { position:absolute; inset:0; z-index:1; pointer-events:none;
      background-image:radial-gradient(1px 1px at 62% 22%, rgba(255,255,255,.55), transparent 70%), radial-gradient(1px 1px at 71% 70%, rgba(255,255,255,.4), transparent 70%), radial-gradient(1px 1px at 79% 38%, rgba(255,255,255,.35), transparent 70%),
        radial-gradient(1px 1px at 86% 80%, rgba(255,255,255,.45), transparent 70%), radial-gradient(1px 1px at 55% 78%, rgba(255,255,255,.3), transparent 70%), radial-gradient(1px 1px at 92% 18%, rgba(255,255,255,.35), transparent 70%),
        radial-gradient(1px 1px at 48% 35%, rgba(255,255,255,.25), transparent 70%), radial-gradient(1px 1px at 67% 52%, rgba(255,255,255,.3), transparent 70%); }
    .sh { position:absolute; z-index:1; pointer-events:none; width:2px; height:2px; border-radius:50%; background:#fff; box-shadow:0 0 3px 1px rgba(205,215,255,.55); opacity:.35; animation:nbSz 4s ease-in-out infinite; }
    .sh.g { width:2.5px; height:2.5px; box-shadow:0 0 4px 1px rgba(205,215,255,.6), 0 0 9px 2px rgba(170,185,255,.18); }
    .sh:nth-of-type(1) { right:46px; top:12px; } .sh:nth-of-type(2) { right:88px; top:36px; animation-delay:1.3s; animation-duration:5.2s; }
    .sh:nth-of-type(3) { right:128px; top:15px; animation-delay:2.4s; animation-duration:3.6s; } .sh:nth-of-type(4) { right:30px; top:40px; animation-delay:.6s; animation-duration:4.6s; }
    .sh:nth-of-type(5) { right:168px; top:40px; animation-delay:3.1s; animation-duration:5.8s; } .sh:nth-of-type(6) { right:206px; top:11px; animation-delay:1.9s; animation-duration:4.2s; }
    @keyframes nbSz { 0%, 100% { opacity:.3; transform:scale(.85); } 20% { opacity:.75; transform:scale(1); } 28% { opacity:.45; } 36% { opacity:.85; transform:scale(1.1); } 50% { opacity:.4; transform:scale(.9); } 70% { opacity:.65; } }
    @media (prefers-reduced-motion:reduce) { .ban::after, .st, .sh, .bm * { animation:none; } }
  `;
  class NachtberichtBanner extends NachtberichtCard {
    setConfig(c) { super.setConfig(c); this._stil = ['b', 'c', 'd', 'e'].includes(c && c.stil) ? c.stil : 'a'; }
    getCardSize() { return 1; }
    getGridOptions() { return { columns: 'full', rows: 'auto' }; }
    _zeig(an) { const weg = !an; if (this.hidden === weg) return; this.hidden = weg; this.dispatchEvent(new Event('card-visibility-changed', { bubbles: true, composed: true })); }
    _build() {
      const r = this.attachShadow({ mode: 'open' });
      const hk = ['d', 'e'].includes(this._stil);
      r.innerHTML = `<style>${BCSS}</style>${hk ? '<ha-card class="hk">' : ''}<button class="ban ${this._stil}" id="b"><i class="st"></i><i class="st"></i><i class="st"></i><i class="st"></i><i class="st"></i>${this._stil === 'd' ? '<span class="him"></span><b class="sh g"></b><b class="sh"></b><b class="sh g"></b><b class="sh"></b><b class="sh"></b><b class="sh"></b>' : ''}<span class="ic">${MOND.replace('class="mond"', 'class="mond bm"')}</span>
        <span class="tx"><span id="t"></span><small id="s"></small></span><ha-icon class="ch" icon="mdi:chevron-right"></ha-icon></button>${hk ? '</ha-card>' : ''}`;
      this.$ = (i) => r.getElementById(i); this.hidden = true;
      this.$('b').addEventListener('click', () => this._tipp());
      this._ev = (e) => { if (!this._c.immer && e.detail && e.detail === ((this._d && this._d.N) || this._fN)) { try { localStorage.removeItem('nb_banner'); } catch (x) {} this._zeig(false); } }; window.addEventListener('nachtbericht-gesehen', this._ev);
    }
    // v0.45: sofort zeigen – erst Merker vom letzten Mal (localStorage), dann der schnelle status() (nur Ordner + gesehen); der volle Bericht verfeinert nur noch den Untertext
    set hass(h) { const erst = !this.shadowRoot; super.hass = h; if (erst) this._schnell(h); }
    get hass() { return this._hass; }
    _fenster() { const h = new Date().getHours(); return h >= 5 && h < 11; }
    _frueh(N) { if (this._d) return; this._fN = N; this._zeig(true); this.$('t').textContent = 'Wie war die Nacht?'; this.$('s').textContent = this._pool(N); }
    _schnell(h) {
      let m = null; try { m = JSON.parse(localStorage.getItem('nb_banner') || 'null'); } catch (e) {}
      const heute = new Date().toDateString();
      if (this._c.immer) this._frueh(m && m.N);
      else if (m && m.tag === heute && this._fenster() && (window.__nbGesehen || '') !== m.N) this._frueh(m.N);
      window.nachtbericht.status(h).then((st) => { if (this._d) return;
        if (st.neu && this._fenster()) { try { localStorage.setItem('nb_banner', JSON.stringify({ N: st.N, tag: heute })); } catch (e) {} this._frueh(st.N); }
        else if (!this._c.immer) { try { localStorage.removeItem('nb_banner'); } catch (e) {} this._zeig(false); } }).catch(() => {});
    }
    _pool(N) {
      const POOL = ['Schau, was heute Nacht los war', 'Hier ist dein Rückblick auf die Nacht', 'Was ist passiert, während du geschlafen hast?', 'Der Zeitraffer der Nacht ist fertig',
        'Kurz reinschauen – die Nacht im Überblick', 'Die Nacht in 20 Sekunden', 'Dein Nachtbericht ist bereit', 'Was hat sich nachts rund ums Haus getan?', 'Einmal kurz zurückspulen?', 'Alles, was nachts los war, auf einen Blick'];
      const tag = Math.floor((tagVon(N || '20000101').getTime() - new Date(2026, 0, 1).getTime()) / 864e5);
      return POOL[((tag % POOL.length) + POOL.length) % POOL.length];
    }
    _sichtbar() {
      const d = this._d; if (!d) return false; if (this._c.immer) return true;
      const j = new Date(), gestern = new Date(j); gestern.setDate(j.getDate() - 1);
      const g = window.__nbGesehen || this._gesehen || '';
      return !!d.N && tagVon(d.N).toDateString() === gestern.toDateString() && j.getHours() >= 5 && j.getHours() < 11 && g < d.N;
    }
    _render() {
      const d = this._d; if (!d) return; this._zeig(this._sichtbar()); if (this.hidden) return;
      this.$('t').textContent = 'Wie war die Nacht?';
      // v0.19: allgemeine Sätze, täglich wechselnd; nur bei Wichtigem (Einsatz, Alarm, Rauchmelder, Strom weg) der konkrete Satz
      const wichtig = d.bes.filter((x) => x.satz && (x.rang || 9) <= 3).sort((x, y) => x.rang - y.rang)[0];
      this.$('s').textContent = wichtig ? wichtig.satz : this._pool(d.N);
    }
    // allgemeiner Satz ohne Zahlen
    _kurz(d) {
      const nachts = (e) => { const h = e.t.getHours(); return h >= 23 || h < 5; };
      const tiere = d.ev.filter((e) => e.art === 'tier').length, leute = d.ev.filter((e) => e.art === 'person' && nachts(e)).length;
      const ereig = d.ev.filter((e) => e.art === 'person' || e.art === 'tier' || e.art === 'tuer').length;
      const top = d.bes.filter((x) => x.satz).sort((x, y) => (x.rang || 9) - (y.rang || 9))[0];
      let was = top ? top.satz : '';
      if (was) {}
      else if (leute) was = 'Nachts war jemand am Haus';
      else if (ereig >= 4) was = 'Es war einiges los';
      else if (tiere) was = 'Tierischer Besuch';
      let wetter = '';
      if (d.gewitter && !/Gewitter/.test(was)) wetter = 'Gewitter';
      else if (d.schnee) wetter = 'Schneefall';
      else if (d.boe && d.boe.max >= 65) wetter = 'Sturm';
      else if (d.regen >= 1) wetter = 'Regen';
      else if (d.tief && d.tief.min <= 0) wetter = 'Frost';
      else if (d.klar >= 4) wetter = 'Sternenhimmel';
      if (was && wetter) return `${was} · ${wetter}`;
      if (was) return was;
      if (wetter) return `Ruhige Nacht mit ${wetter}`;
      return 'Heute Nacht war es ruhig';
    }
    _tipp() {
      const N = (this._d && this._d.N) || (() => { try { return (JSON.parse(localStorage.getItem('nb_banner') || 'null') || {}).N; } catch (e) { return null; } })();
      if (N && !this._c.immer) { gesehenSetzen(this._hass, N); try { localStorage.removeItem('nb_banner'); } catch (e) {} this._zeig(false); }
      window.nachtbericht.oeffnen(this._hass);
    }
  }
  customElements.define(TAG.replace('-card', '-banner-card'), NachtberichtBanner);
  window.customCards.push({ type: 'nachtbericht-banner-card', name: 'Nachtbericht-Banner', description: 'Glänzender Hinweis „Wie war die Nacht?“ – springt zur Nachtbericht-Karte' });

  // ---------- Fenster (wie Sauna-Aufgüsse): window.nachtbericht.oeffnen(hass) / tap_action fire-dom-event nachtbericht: true ----------
  const WCSS = `${MOND_CSS}
    :host { position:fixed; inset:0; z-index:999; font-family:var(--paper-font-body1_-_font-family, -apple-system, system-ui, sans-serif); color:#fff; -webkit-font-smoothing:antialiased; }
    .w { position:absolute; inset:0; }
    .dim { position:absolute; inset:0; background:rgba(0,0,0,.35); opacity:0; transition:opacity .3s; }
    .sh { position:absolute; left:8px; right:8px; bottom:calc(8px + env(safe-area-inset-bottom)); max-height:calc(100% - 64px - env(safe-area-inset-top)); display:flex; flex-direction:column; overflow:hidden;
      border-radius:34px; padding:0; box-sizing:border-box; background:rgba(30,30,34,.72); -webkit-backdrop-filter:blur(40px) saturate(1.6); backdrop-filter:blur(40px) saturate(1.6);
      box-shadow:inset 0 .5px 0 rgba(255,255,255,.28), inset 0 0 0 .5px rgba(255,255,255,.1), 0 20px 60px rgba(0,0,0,.5); transform:translateY(calc(100% + 20px)); transition:transform .45s cubic-bezier(.2,.9,.25,1); }
    .bd { flex:1 1 auto; min-height:0; overflow-y:auto; overscroll-behavior:contain; scrollbar-width:none; padding:4px 16px 24px; -webkit-overflow-scrolling:touch; }
    .bd::-webkit-scrollbar { display:none; }
    .on .dim { opacity:1; } .on .sh { transform:none; }
    @media (min-width:700px) { .sh { left:50%; right:auto; width:520px; bottom:auto; top:50%; max-height:calc(100% - 80px); transform:translate(-50%,-46%); opacity:0; transition:transform .35s cubic-bezier(.2,.9,.25,1), opacity .25s; }
      .on .sh { transform:translate(-50%,-50%); opacity:1; } .gr { visibility:hidden; } }
    .gr { width:36px; height:5px; border-radius:3px; background:rgba(235,235,245,.28); margin:7px auto 0; }
    .seg { position:relative; isolation:isolate; touch-action:pan-y; flex:none; display:flex; margin:11px 16px 8px; padding:2px; border-radius:var(--kasten-rundung,18px); background:rgba(118,118,128,.24); }
    .seg button { flex:1; height:28px; border:0; border-radius:var(--kasten-rundung,18px); background:none; color:#fff; font:inherit; font-size:13px; cursor:pointer; } .seg button.on { background:var(--auswahl-pille,rgba(255,255,255,.2)); font-weight:600; }
    @media (min-width:700px) { .sh .seg { margin-top:9px; } }
    .sh { height:calc(100% - 64px - env(safe-area-inset-top)); } @media (min-width:700px) { .sh { height:calc(100% - 80px); } }
    .sofort .sh, .sofort .dim { transition:none !important; }
    .top h2 #nt { display:block; min-height:1.25em; }
    .top h2 small.ob { display:block; margin:0 0 1px; font-size:12px; font-weight:600; letter-spacing:.08em; text-transform:uppercase; color:rgba(235,235,245,.55); }
    .top { flex:none; display:flex; align-items:center; gap:10px; padding:10px 16px 8px; }
    .top h2 { flex:1; margin:0; font-size:22px; font-weight:700; letter-spacing:-.02em; line-height:1.2; }
    .top h2 small { display:block; font-size:12px; font-weight:400; letter-spacing:0; color:rgba(235,235,245,.6); }
    .x { flex:none; width:32px; height:32px; border-radius:50%; border:0; padding:0; background:rgba(120,120,128,.32); color:rgba(235,235,245,.75); display:flex; align-items:center; justify-content:center; cursor:pointer; box-shadow:inset 0 .5px 0 rgba(255,255,255,.25); }
    .x ha-icon { --mdc-icon-size:18px; display:flex; }
  `;
  function oeffnen(h, wechsel) {
    const ha = document.querySelector('home-assistant'); h = (ha && ha.hass) || h; if (!h) return;
    const host = document.createElement('div'), r = host.attachShadow({ mode: 'open' });
    r.innerHTML = `<style>${WCSS}</style><div class="w"><div class="dim"></div><div class="sh" role="dialog" aria-label="Nachtbericht"><div class="gr"></div>
      <div class="top"><h2><small class="ob">Berichte</small>Nachtbericht${MOND}<small id="nt"></small></h2><button class="x" aria-label="Schließen"><ha-icon icon="mdi:close"></ha-icon></button></div>${window.bericht ? '<div class="seg"><button class="on">Nacht</button><button data-art="woche">Woche</button><button data-art="monat">Monat</button><button data-art="jahr">Jahr</button></div>' : ''}<div class="bd"></div></div></div>`;
    const wrap = r.querySelector('.w'), sh = r.querySelector('.bd');
    const k = document.createElement(TAG); k.setConfig({ fenster: true }); sh.appendChild(k); k.hass = h;
    const datum = () => { const d = k._d; if (!d) return setTimeout(datum, 300); const m = new Date(d.nacht); m.setDate(m.getDate() + 1); r.getElementById('nt').textContent = 'Nacht auf ' + m.toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'numeric' }); }; datum();
    const weg = () => { document.removeEventListener('keydown', taste); window.dispatchEvent(new CustomEvent('warnkarte-fenster', { detail: { offen: false } })); host.remove(); };
    const zu = () => { wrap.classList.remove('on'); document.removeEventListener('keydown', taste); window.dispatchEvent(new CustomEvent('warnkarte-fenster', { detail: { offen: false } })); setTimeout(() => { try { if (host.hidePopover) host.hidePopover(); } catch (e) {} host.remove(); }, 450); };
    const taste = (e) => { if (e.key === 'Escape') zu(); };
    r.querySelector('.x').addEventListener('click', zu); r.querySelector('.dim').addEventListener('click', zu); document.addEventListener('keydown', taste);
    r.querySelectorAll('.seg [data-art]').forEach((b) => b.addEventListener('click', () => { weg(); window.bericht.oeffnen(h, b.dataset.art, false, true); }));
    window.dispatchEvent(new CustomEvent('warnkarte-fenster', { detail: { offen: true } }));
    host.style.cssText = 'position:fixed;inset:0;width:auto;height:auto;max-width:none;max-height:none;margin:0;padding:0;border:0;background:transparent;overflow:visible;z-index:2147483000;color:#fff';
    document.body.appendChild(host); if (host.showPopover) { try { host.setAttribute('popover', 'manual'); host.showPopover(); } catch (e) {} }
    if (wechsel) { wrap.classList.add('sofort', 'on'); requestAnimationFrame(() => requestAnimationFrame(() => wrap.classList.remove('sofort'))); }
    else requestAnimationFrame(() => requestAnimationFrame(() => { sh.scrollTop = 0; wrap.classList.add('on'); }));
    setTimeout(() => { sh.scrollTop = 0; }, 600);
  }
  const status = (h) => { const c = window.__nbStatus; if (c && Date.now() - c.z < 5 * 60e3) return c.p;
    const p = (async () => { let br = null; try { br = await h.callWS({ type: 'media_source/browse_media', media_content_id: ORDNER }); } catch (e) {}
      const N = ((br && br.children) || []).map((x) => x.title || '').filter((n) => /^\d{8}_(garten|hof)\.mp4$/.test(n)).map((n) => n.slice(0, 8)).sort().pop() || null;
      const g = window.__nbGesehen || await gesehenLesen(h), j = new Date(), gestern = new Date(j); gestern.setDate(j.getDate() - 1); if (g === '99999999') window.__nbStatus = null;
      const letzte = !!N && tagVon(N).toDateString() === gestern.toDateString(); return { N, letzte, neu: letzte && g < N }; })();
    window.__nbStatus = { z: Date.now(), p }; return p; };
  // Bausteine des Banners fuer die Kopf-Kapsel (kopf-inhalte.js)
  const teil = (css, html) => { const e = document.createElement('span'); e.style.cssText = 'position:absolute;inset:0;display:block'; e.attachShadow({ mode: 'open' }).innerHTML = `<style>${BCSS}${css} :host([data-ruhe]) * { animation-play-state:paused !important; }</style>${html}`; return e; };
  const himmel = () => teil('.d { position:absolute; inset:0 96px 0 0; min-height:0; padding:0; }', '<div class="d"><span class="him"></span><b class="sh g"></b><b class="sh"></b><b class="sh g"></b><b class="sh"></b><b class="sh"></b><b class="sh"></b></div>');
  const mond = () => teil('.m { position:absolute; inset:0; display:grid; place-items:center; } .bm { width:21px; height:21px; }', `<span class="m">${MOND.replace('class="mond"', 'class="mond bm"')}</span>`);
  window.nachtbericht = { oeffnen, status, himmel, mond, gesehen: gesehenSetzen };
  window.addEventListener('ll-custom', (e) => { const d = e.detail || {}; if (!d.nachtbericht) return; const ha = document.querySelector('home-assistant'); if (ha && ha.hass) oeffnen(ha.hass); });
})();
