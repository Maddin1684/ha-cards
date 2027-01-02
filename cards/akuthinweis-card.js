// akuthinweis-card v1.61 (02.01.2027): neu „DG ohne Strom“ (binary_sensor.akut_dachgeschoss_ohne_strom: Rollos und Zigbee im Dachgeschoss gleichzeitig weg, vermutlich FI); „Zigbee-Geräte ohne Empfang“ entfällt solange
// akuthinweis-card v1.60 (02.01.2027): Rauchalarm – „Haustür von Hand aufschließen“ statt „noch abgeschlossen“ (wird nicht mehr automatisch aufgeschlossen)
// akuthinweis-card v1.59 (01.01.2027): Hinweise, bei denen etwas zu tun ist (tun: true), zeigen sich in der Kapsel bei jedem Stehenbleiben wieder, bis sie bestaetigt sind
// akuthinweis-card v1.58 (31.12.2026): nach dem Aufwachen der App keine alten Hinweise mehr; Netzbezug zaehlt nach einer Pause neu (20 s)
// akuthinweis-card v1.57 (31.12.2026): „Hoher Netzbezug“ zeigt sich 8 s und wird dann zum roten Punkt, bis der Verbrauch wieder unten ist – ohne Bestaetigen; erst ab 20 s, taktende Geraete loesen nicht jedes Mal neu aus
// akuthinweis-card v1.56 (31.12.2026): „Anzeigen“ springt immer direkt zur passenden Karte – Bitte lüften → Luftqualität Wohnen, Wind/Böen → Windrose, Wäsche → Waschmaschine, Enyaq → Fahrzeug-Seite (Laden bzw. Klima; lief vorher ins Leere)
// akuthinweis-card v1.55 (31.12.2026): Knopf „Zur Karte“ heisst jetzt „Anzeigen“ (klang nach Landkarte)
// akuthinweis-card v1.54 (31.12.2026): bestaetigt, aber noch nicht erledigt (Fenster/Tuer offen, Wasser, CO₂, Bad, Sauger, Waesche, Tonne, Enyaq, Laden, Strom) = Punkt in der Hinweisfarbe, bis es erledigt ist; per Wischen nachsehen
// akuthinweis-card v1.53 (31.12.2026): „Ok“/„Gesehen“ blendet den Hinweis gleich ganz aus – kein zweiter Schritt „Ausblenden“ mehr. „Erinnern“ steht direkt daneben; Fenster, Tuer und Wasser melden sich ohne Auswahl nach 30 Min. wieder
// akuthinweis-card v1.52 (30.12.2026): saugerPflege – „not_working“ gilt als Stoerung
// akuthinweis-card v1.51 (30.12.2026): Sauger-Pflege (Wischpad reinigen, Wasser, Staub) gelb mit klarem Text; Rot nur noch bei echter Stoerung
// akuthinweis-card v1.50 (29.12.2026): Foto-Ausschnitt nimmt bei Tieren keine fahrenden Autos mehr (Groesse und Lage der Bewegung zaehlen, sonst ganzes Bild); beim Erscheinen steht sofort das zuletzt gemerkte Kamerabild (leicht abgedunkelt), dann Livebild, dann Erkennungsfoto
// akuthinweis-card v1.49 (29.12.2026): alle Hinweise beachten die Zugriffe des Dashboards (RECHT je Meldung, samt Oberbereich); Einsatz, Rauch, Stromausfall und Wasser-Dauerlauf sehen alle. Ohne Türen-Zugriff zählen offene Fenster nicht mit (Gewitter-Hinweis bleibt), ohne Licht-Zugriff kommt „Alle weg“ ohne Lampen
// akuthinweis-card v1.48 (29.12.2026): neu CO₂ hoch und Bad lüften (Schwellen wie die Push-Nachrichten, mit Zugriff „Raumdaten“); „Strom wieder da“ ist jetzt ein kurzer Hinweis (kopf-inhalte.js); „Licht aus“ meldet dorthin (Rückgängig)
// akuthinweis-card v1.47 (29.12.2026): „Alle weg“ nennt aufgeklappt die Lampen je Raum; zweiter Tipp auf die Ueberschrift springt zum Bereich, ohne den Hinweis zu bestaetigen
// akuthinweis-card v1.46 (29.12.2026): Person/Tier – im Kreis der Kopf-Kapsel steht das Foto vom Moment der Erkennung, auf die Stelle mit der Bewegung herangezoomt (statt Livebild)
// akuthinweis-card v1.45 (29.12.2026): Texte in der Kopf-Kapsel neu – Titel und Zeile passen ohne „…“, nichts steht doppelt (z. B. „Kamera Garten“); aufgeklappt nur noch, was oben nicht schon steht
// akuthinweis-card v1.44 (28.12.2026): Knöpfe in der Kopf-Kapsel als Symbole mit kurzem Text (SYMBOL); „Alarm nicht scharf“ behält Zeilen mit vollem Text
// akuthinweis-card v1.43 (28.12.2026): iPad/Desktop wie iPhone in der Kopf-Kapsel (Banner/Pille nur noch als Rückfall, z. B. im Bearbeitungsmodus). „Gesehen“ bei Dingen, die jemand erledigen muss (ZU_TUN): leuchtet nicht mehr, bleibt aber
//   beim Scrollen ruhig stehen, bis es wirklich erledigt ist; noch einmal antippen → „Ausblenden“. Fenster, Tür, Wasser leuchten nach 30 Min. wieder; eigene Zeit wählbar (ERINNERN). Wetter kommt wieder, wenn die Stufe steigt.
// akuthinweis-card v1.42 (28.12.2026): iPhone – alle Hinweise gehen an die Kopf-Kapsel (kopf-leiste.js), kein Banner mehr; Dringendes (dringend()) sofort als Text, sonst leuchtet die Kapsel. iPad: Personen-Kapsel leuchtet, Unwichtiges kommt gleich als Pille,
//   weitere Hinweise als Stapel darunter; hochwischen verkleinert nur noch. Gewitter gelb/orange/rot nach Entfernung (bis 30/15/5 km), UV ab 11 lila. „Später“ kommt jetzt wirklich beim nächsten Öffnen der App wieder (war nur nach Neuladen so).
// akuthinweis-card v1.41 (28.12.2026): meldet der Kopfleiste, wo die Pille steht (iPad: Live-Werte weichen aus)
// akuthinweis-card v1.40 (28.12.2026): richtet sich an der Glas-Kapsel der Personen aus
// akuthinweis-card v1.39 (28.12.2026): „Enyaq vorklimatisieren?“ morgens nur noch bei höchstens 2 °C draußen (Wetterstation).
// akuthinweis-card v1.38 (27.12.2026): Rauchalarm über das ganze Dashboard (alle Ansichten, alle Nutzer) mit „Verkleinern“ → Banner; neuer Melder = wieder volle Fläche; verschwindet erst, wenn alle Melder aus sind. Simulation im test-bereich.
// akuthinweis-card v1.37 (25.12.2026): Tür offen, Badfenster, Sauger und Wäsche neustartfest – „seit“ und Gesehen-Merker aus dem Verlauf statt aus last_changed.
// akuthinweis-card v1.36 (25.12.2026): Person/Tier nach HA-Neustart nicht mehr fälschlich – letzte Erkennung kommt aus input_datetime.kamera_*_zuletzt statt aus last_changed (springt beim Neustart auf „jetzt“).
// akuthinweis-card v1.35 (25.12.2026): „Enyaq fertig geladen“/„Laden abgebrochen“ nach HA-Neustart nicht mehr fälschlich (zählt ab echtem Ladeende statt ab Neustart).
// akuthinweis-card v1.34 (23.12.2026): „Alle weg – Licht an“ lässt die Flur-Kerzen aus (brennen gewollt von Sonnenuntergang bis Sonnenaufgang).
// akuthinweis-card v1.31 (21.12.2026): Haustür-Regler (auch im Kamera-Vollbild) mit Text „Wischen: Haustür öffnen“ wie im Kamera-Menü.
// akuthinweis-card v1.33 (21.12.2026): Pille wie Variante G – Kamerabild ganz links (26 px, 4 px Rand), Text mit 6 px direkt dahinter, Breite exakt nach Inhalt.
// akuthinweis-card v1.32 (21.12.2026): Breite nach Inhalt gilt auch ohne Personenleiste (Test-Ansicht).
// akuthinweis-card v1.31 (21.12.2026): Pille auf dem iPad linksbündig und nur so breit wie Bild/Icon + Kurzwort (vorher fest 118 px, Inhalt mittig).
// akuthinweis-card v1.30 (21.12.2026): Testmeldung „Test · Person im Hof“ (input_boolean.akut_test) entfernt.
// akuthinweis-card v1.29 (21.12.2026): Person/Tier öffnet das HA-Kamerafenster in HD; darin sitzt wie im Vollbild der Kamerakarte das PTZ-Steuerkreuz und bei Hof die Haustür (über window.kameraPtz der kamera-live-card).
// akuthinweis-card v1.28 (20.12.2026): Person/Tier im Hof/Garten bleiben 3 Min. nach der letzten Erkennung stehen (vorher nur, solange sensor.smart_feed_state auf person_… stand – nach Sekunden „door“/„ok“, Banner weg); mehrere Erkennungen kurz hintereinander = ein Anlass, Untertext „vor x Min.“.
// akuthinweis-card v1.27 (19.12.2026): „Alle weg – Licht an“ zählt nur noch die Lampen der Beleuchtungs-Karte (aus der Konfiguration von „Übersicht“ gelesen, alle 10 Min. aufgefrischt); ohne geladene Liste kein Licht-Hinweis.
// akuthinweis-card v1.26 (19.12.2026): Person/Tier kommen sofort – „sofort“ und Ruhezeit 0 griffen nie (Meldung heißt person_hof/person_garten/animal_…), dadurch ~2–3,5 s Wartezeit und nach „gesehen“ 3 Std. Sperre; neuer Kamera-Status umgeht die Update-Drossel.
// akuthinweis-card v1.25 (18.12.2026): Haustür-Knopf im Kamerafenster auf iPad/Desktop sichtbar – liegt dort (Bild ohne schwarzen Rand) unten im Bild auf dunklem Glas; baut HA das Kamerabild neu auf, hängt er sich an das neue Bild statt zu verschwinden.
// akuthinweis-card v1.24 (18.12.2026): Kamerafenster geht wieder auf – Haustür-Knopf wird beim Schließen sauber aus dem HA-Fenster entfernt (blieb hängen und blockierte das nächste Öffnen), Fenster wird nach 1 s notfalls erneut geöffnet; Antippen der Pille öffnet bei Person/Tier direkt den Stream.
// akuthinweis-card v1.23 (18.12.2026): Haustür-Knopf per Verschiebung an die Bild-Unterkante (absolute Lage griff auf dem iPhone nicht).
// akuthinweis-card v1.22 (18.12.2026): Haustür-Knopf sitzt genau an der Unterkante des sichtbaren Kamerabilds (iPhone: Bild mittig mit schwarzen Rändern).
// akuthinweis-card v1.21 (18.12.2026): Fix Absturz bei Person/Tier/Test (Klammerfehler in v1.19).
// akuthinweis-card v1.20 (18.12.2026): Haustür-Knopf im Kamerafenster direkt unter dem Bild (statt unten angehängt).
// akuthinweis-card v1.19 (18.12.2026): Person/Tier – jede neue Erkennung sofort (keine Ruhezeit, keine 2 s Wartezeit).
// akuthinweis-card v1.18 (18.12.2026): Haustür-Regler im Kamerafenster klebt unten (sticky) – auf dem iPhone sofort sichtbar, ohne Scrollen.
// akuthinweis-card v1.17 (18.12.2026): kein kurzes Ein-/Ausblenden beim Öffnen der App – wartet auf die Gesehen-Liste, 3 s Ruhe nach Start/Zurückkehren, neue Meldung erst nach 2 s Anstehen.
// akuthinweis-card v1.16 (18.12.2026): Sauger-Fehler auf Deutsch wie in den Kacheln (HA-Übersetzung statt Rohwert, z. B. „forward suffocate“).
// akuthinweis-card v1.15 (18.12.2026): Fix – geschlossenes Fenster lugte unten als roter Streifen heraus (war es niedrig, reichten 115 % Verschiebung nicht); jetzt ganz raus und unsichtbar.
// akuthinweis-card v1.14 (17.12.2026): Antippen öffnet das echte HA-Kamerafenster (Vollbild mit „Sprechen beginnen“); Haustür-Regler sitzt darin unter dem Bild (Knopf → roter Schieberegler, größer, Text nicht mehr unter dem Knopf, Lauflicht wie „Slide to unlock“).
// akuthinweis-card v1.13 (17.12.2026): Stream wie „Vollbild“ der Kamerakarte (HA-Kamerafenster more-info-camera auf fliessendes Objektiv bzw. Garten Standard, mit Gegensprechen); Haustür: erst „Haustür öffnen“ tippen, dann roter Schieberegler (nach 8 s ohne Wischen zurück).
// akuthinweis-card v1.12 (17.12.2026): Live-Fenster mit HA-eigenem Stream (ha-camera-stream auf camera.kamera_hof_live/_garten_live) mit Ton (Lautsprecher-Knopf, falls iOS Ton blockiert); Haustür öffnen per Schieberegler wie Alarm beenden.
// akuthinweis-card v1.11 (17.12.2026): Testmeldung (input_boolean.akut_test) ist jetzt „Person im Hof“ mit Live-Stream – jedes Einschalten = neuer Anlass.
// akuthinweis-card v1.10 (17.12.2026): Live-Stream im Fenster über WebRTC Camera (live_entity wie kamera-live-card) statt schwarzem ha-camera-stream; bei Hof Knopf „Haustür öffnen“ mit Bestätigung (zweiter Tipp innerhalb 4 s).
// akuthinweis-card v1.9 (17.12.2026): Verschieben – seitlich wischen oder „Später“ im Fenster blendet die Meldung bis zum nächsten Öffnen der App aus (App mind. 20 s im Hintergrund oder neu geladen); hochwischen bleibt „gesehen“.
// akuthinweis-card v1.8 (17.12.2026): Sprung setzt die Oberkante der Karte direkt unter die Kopfleiste (scroll-margin = Unterkante Header).
// akuthinweis-card v1.7 (17.12.2026): iPhone ohne Pille – das Banner bleibt groß unter der Kopfleiste stehen, Personenbilder bleiben sichtbar (Pille nur auf iPad/Desktop ab 700 px).
// akuthinweis-card v1.6 (17.12.2026): iPhone – Pille setzt sich an die Stelle der Personenbilder, die solange ausgeblendet werden (kommen zurück, sobald die Meldung weg ist oder das Banner wieder groß ist).
// akuthinweis-card v1.5 (17.12.2026): Banner liegt in der obersten Ebene (Popover/Top Layer) – nichts mehr darüber; Lage richtet sich nach den Personenbildern (personen-leiste-card): Banner unter der Kopfleiste, Pille auf dem iPad rechts neben den Personen, auf dem iPhone als rundes Icon links daneben.
// akuthinweis-card v1.4 (17.12.2026): Testmeldung ohne Ruhezeit (kommt bei jedem Einschalten neu).
// akuthinweis-card v1.3 (17.12.2026): Testmeldung über input_boolean.akut_test (Paket), um das Banner live anzusehen.
// akuthinweis-card v1.2 (17.12.2026): Breite Bildschirme (iPad/Desktop ab 700 px, Option breit: true/false): Banner mittig unter der Kopfleiste, nach 8 s gleitet es als Pille rechts neben die Personenbilder in der Kopfleiste (Personen bleiben frei).
// akuthinweis-card v1.1 (17.12.2026): + Strom wieder da, Alarm 1–5 Uhr nicht scharf bei offener Tür (Trotzdem scharf / Warten bis zu → Paket-Automation), Wasser 45 Min. am Stück, Fenster offen bei Regen (Nowcast/Regenmesser) oder Böen ab 65 km/h, Gewitter zieht auf, Laden fertig/abgebrochen, Glätte, Zigbee-Geräte weg / Watchdog-Neustart, Alle weg + Licht/Fenster (Licht aus), Frost heute Nacht (erster seit 3 Tagen), Regenbogen. Hilfs-Sensoren in packages/akuthinweis.yaml. Meldungen mit Dauer gelten danach als gesehen.
// akuthinweis-card v1.0 (17.12.2026): LIVE-Modus (Standard, demo: false) – ersetzt die alte Akuthinweis-Kachel (state-switch im Footer). Bisherige Meldungen über sensor.smart_feed_state (Stromausfall, Person/Tier mit Kamerabild + Stream, Tür, Blitz, Böen, Wind); neu: Einsatz (Gesehen), Badfenster 10 Min. unter 8 °C, Fenster offen bei Gewitter, Warmwasser unter 40 °C (zuschalten), Enyaq morgens vorklimatisieren (Arbeitstag 6:15–7:15), Enyaq abends < 30 % nicht eingesteckt, Sauger-Fehler, Pegel ab 50 cm, Netzbezug > 3 kW, Wäsche fertig / liegt 1 Std., Tonne (morgen ab 15 Uhr, heute bis 9 Uhr), Sauna bereit, ISS, Polarlicht (Kp ≥ 6, nachts), UV ≥ 6, Nebel (Sicht < 200 m), PV-Überschuss > 1,5 kW. Gesehen pro Benutzer in den HA-Benutzerdaten (akuthinweis_gesehen): gleicher Anlass nie wieder, neuer Anlass erst nach Ruhezeit. Sprung scrollt zur Karte bzw. öffnet den Abfallkalender.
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
const V = '1.44';
const KLEIN_NACH = 8000;   // ms bis das Banner zur Pille schrumpft
// Ruhezeit nach „gesehen“ (Std.): die Meldung kommt frühestens danach wieder – und nur, wenn der Anlass neu entsteht
const RUHE = { test: 0, co2: 2, badfeucht: 2, alarm: 4, wasser: 2, regen: 1, sturmfenster: 3, ladenab: 6, ladenfertig: 1, zigbeeweg: 1, dgstrom: 1, glaette: 6, weg: 6, strom: 0.5, blitz: 1, boe: 3, badfenster: 1, waesche: 1, saunabereit: 12, sauger: 1, einsatz: 1, gewitterfenster: 1, gewitterkommt: 1, uv: 24, iss: 12, polar: 6, frostnacht: 24, nebel: 12, regenbogen: 6, tonne: 12, wind: 3, pv: 24, netz: 3, waescheliegt: 2, person: 0, tier: 0, person_hof: 0, person_garten: 0, animal_hof: 0, animal_garten: 0, tuer: 1 };
const RUHE_STD = 3;
const C = { rot: '#ff453a', wetter: '#f56300', blau: '#0a84ff', gruen: '#30d158', gelb: '#ffd60a', lila: '#bf5af2', info: '#aeaeb2', enyaq: 'rgb(64,200,224)' };

// Simulierte Meldungen (nur Test). g = Gruppe im Test-Panel, kurz = Text in der Pille,
// sheet = Entscheidung per Knopf, sprung = Antippen springt zur Karte (gilt als gesehen), dauer = s bis weg
const SZ = [
  { g: 'Alarm', k: 'rauch', n: 'Rauchalarm', kurz: 'Rauch', c: C.rot, i: 'phu:smoke-detector', t: 'Rauchmelder ausgelöst!', s: '' },
  // bisherige Akuthinweise (Zustand)
  { g: 'Alarm', k: 'dgstrom', n: 'DG ohne Strom', kurz: 'DG', c: C.rot, i: 'mdi:flash-off', t: 'Dachgeschoss ohne Strom', s: 'FI prüfen · seit 11:43 Uhr' },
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


// ---------- Live-Regeln (demo: false) ----------
const E = {
  co2: 'sensor.wohnen_co2', badFeuchte: 'sensor.temperature_sensor_humidity_sensor',
  feed: 'sensor.smart_feed_state', einsatz: 'input_boolean.einsatz_feuerwehr',
  ups: 'sensor.ups_status', upsAkku: 'sensor.ups_batterie_ladung',
  persG: 'binary_sensor.garten_person_2', persH: 'binary_sensor.reolink_trackmix_poe_person',
  tierG: 'binary_sensor.garten_tier_2', tierH: 'binary_sensor.reolink_trackmix_poe_haustier',
  kamG: 'camera.garten_hochauflosung', kamH: 'camera.reolink_trackmix_poe_klares_objektiv_0',
  haus: 'binary_sensor.haustur', garage: 'binary_sensor.garagentur', keller: 'binary_sensor.kellertur',
  bad: 'binary_sensor.contact_sensor_2', balkon: 'binary_sensor.contact_sensor',
  aussen: 'sensor.wohnen_wohnen_wohnen_aussen_temperature',
  blitzKm: 'sensor.gw1100a_v2_2_5_lightning_strike_distance', boe: 'sensor.gw1100a_v2_2_5_wind_gust', wind: 'sensor.gw1100a_v2_2_5_wind_speed',
  ww: 'switch.heizungbot', puffer: 'sensor.solar_wassertemperatur_2',
  enyaqKlima: 'climate.enyaq_klimatisierung', enyaqAkku: 'sensor.enyaq_batterieladezustand', enyaqKabel: 'binary_sensor.enyaq_ladekabel', enyaqOrt: 'device_tracker.enyaq',
  arbeitstag: 'binary_sensor.workday_sensor_de_he',
  sauger: 'sensor.p70_pro_ultra_error', pegel: 'sensor.elm_elmbach_pegelstand',
  bezug: 'sensor.smart_meter_netzbezug', einsp: 'sensor.smart_meter_netzeinspeisung',
  wasch: 'sensor.waschmaschine', waschProg: 'sensor.waschmaschine_programm',
  iss: 'binary_sensor.international_space_station_iss_10_minute_pass_warning', issTxt: 'sensor.iss_nachster_uberflug',
  kp: 'sensor.polarlicht_kp_aktuell', sonne: 'sun.sun', uv: 'sensor.gw1100a_uv_index_mittel_15min',
  sicht: 'sensor.schluchtern_elm_sichtweite', alarm: 'alarm_control_panel.alarmo', alarmWarten: 'input_boolean.akut_alarm_warten',
  wasser: 'binary_sensor.akut_wasser_dauerlauf', flow: 'sensor.flowiq_2200_flow', regenRate: 'sensor.gw1100a_v2_2_5_rain_rate', nowcast: 'sensor.dwd_nowcast_minuten_forecast',
  ladenEnde: 'sensor.akut_laden_ende', laedt: 'switch.enyaq_wird_geladen', stromZurueck: 'sensor.akut_strom_zuruck', gewTrend: 'sensor.akut_gewitter_trend',
  letzterFrost: 'sensor.akut_letzter_frost', tiefNacht: 'sensor.akut_tiefstwert_nacht', nArt: 'sensor.niederschlagsart', strahlung: 'sensor.gw1100a_v2_2_5_solar_radiation',
  tuerAuf: 'script.haustur_offnen_2',
  dgStrom: 'binary_sensor.akut_dachgeschoss_ohne_strom', dgSeit: 'cover.shellyswitch25_483fda824538',
  zbWatchdog: 'automation.zigbee_watchdog_slzb_06u_zigbee2mqtt', saunaT: 'sensor.saunatemp_sauna', saunaGaenge: 'counter.sauna_gange_heute',
};
// v1.13: Vollbild-Kameras (wie Option „Vollbild“ der kamera-live-card)
// v1.29: Kamerafenster jetzt in HD (wie Vollbild der Kamerakarte) – keine Umleitung mehr auf die Standardauflösung
const VOLL = {};
// v1.50: Standardaufloesung statt HD fuer den kleinen Kreis (laedt viel schneller)
const KLEIN = { 'camera.reolink_trackmix_poe_klares_objektiv_0': 'camera.reolink_trackmix_poe_fliessendes_objektiv_0', 'camera.garten_hochauflosung': 'camera.garten_standardauflosung' };
// v1.10: Live-Kameras (Generic-Kamera auf den go2rtc-Restream), wie live_entity in der kamera-live-card
const LIVE = { 'camera.reolink_trackmix_poe_klares_objektiv_0': 'camera.kamera_hof_live', 'camera.garten_hochauflosung': 'camera.kamera_garten_live' };
const ZB_ROUTER = ['light.hangelampe_emilian', 'light.beleuchtung_schrank_schlafen', 'select.0xa4c1380e1d4fffff_power_on_behavior', 'number.wandmodul_emilian_delayed_power_on_time'];
const DAUERLICHT = new Set(['light.led_kerzen_flur']);   // v1.34: brennen gewollt die ganze Nacht – kein Licht-Hinweis
let BEL_LICHTER = null;   // v1.27: Lampen der Beleuchtungs-Karte (rooms[].cards[].entity / rooms[].lights)
function belSammeln(o, set) { if (!o || typeof o !== 'object') return; if (Array.isArray(o)) { o.forEach(x => belSammeln(x, set)); return; }
  if (o.type === 'custom:beleuchtung-card') { for (const r of o.rooms || []) { (r.lights || []).forEach(e => e && set.set(e, [r.name || '', ''])); (r.cards || []).forEach(k => k && k.entity && set.set(k.entity, [r.name || '', k.name || ''])); } return; }
  for (const k of Object.keys(o)) if (o[k] && typeof o[k] === 'object') belSammeln(o[k], set); }
const PERSONEN = ['person.martin_alt', 'person.ramona', 'person.sabine'];
const TONNEN = [
  ['sensor.abfallrestmuell', 'Restmüll', 'mein:abfall-rest', '#aeaeb2'], ['sensor.abfallbiotonne', 'Biotonne', 'mein:abfall-bio', '#a2845e'],
  ['sensor.abfallpapiertonne', 'Papiertonne', 'mein:abfall-papier', '#0a84ff'], ['sensor.abfallgelbersack', 'Gelber Sack', 'mein:abfall-gelb', '#ffd60a'],
];
// Karte je Sprungziel (Tag-Name im Dashboard); 'abfall' öffnet das Admin-Fenster
// v1.16: Zustandstext wie in den HA-Kacheln (übersetzt), sonst Rohwert lesbar gemacht
const deutsch = (h, id, roh) => { try { const so = h.states[id]; if (so && h.formatEntityState) { const t = h.formatEntityState(so); if (t && t !== roh) return t; } } catch (e) { /* egal */ } return String(roh).replace(/_/g, ' '); };
// v1.56: [Karten-Tag, Titel oder Bereich der Karte (falls es den Tag mehrfach gibt), Bereich im Dashboard als Rueckfall, eigene Seite]
const KARTEN = { Energie: ['energie-karte-card', '', 'Energie'], Wasser: ['energie-karte-card', '', 'Energie'], Enyaq: ['enyaq-card', 'laden', '', 'fahrzeug'], 'Enyaq Klima': ['enyaq-card', 'klima', '', 'fahrzeug'], Raumklima: ['raumklima-karte-card', '', 'Raumklima'], 'Luftqualität Wohnen': ['luftqualitaet-card', '', 'Raumluft'],
  Heizung: ['warmwasser-row', '', 'Heizung'], 'Wäsche': ['zeilen-karte-card', 'Waschmaschine', 'Wäsche'], Waschmaschine: ['zeilen-karte-card', 'Waschmaschine', 'Wäsche'], Trockner: ['zeilen-karte-card', 'Trockner', 'Wäsche'], Saugroboter: ['sauger-karte-card', '', 'Rollos & Sauger'],
  Sauna: ['sauna-card', '', 'Sauna'], Wetterstation: ['wetterstation-liste-card', '', 'Wetter'], Wind: ['wind-kompass-card', '', 'Wetter'], Wetter: ['wetter-karte-card', '', 'Wetter'], ELMO: ['elmo-wetter-card', '', 'Aktuell'], 'Türen und Fenster': ['tueren-karte-card', '', 'Sicherheit'], Alarmanlage: ['alarm-kompakt-card', '', 'Sicherheit'], Licht: ['beleuchtung-card', '', 'Licht'] };

const st = (h, e) => h.states[e];
const v = (h, e) => (h.states[e] || {}).state;
const n = (h, e) => { const x = parseFloat(v(h, e)); return isNaN(x) ? NaN : x; };
const an = (h, e) => v(h, e) === 'on';
const seit = (h, e) => { const s = st(h, e); return s ? Date.now() - new Date(s.last_changed).getTime() : 0; };
const lc = (h, e) => (st(h, e) || {}).last_changed || '';
// v1.37: echter Beginn eines Zustands aus dem Verlauf (last_changed springt bei HA-Neustart auf „jetzt“; nicht verfügbar/unbekannt zählen nicht).
// null = Abfrage läuft noch (Meldung wartet kurz); klappt sie nach 3 Versuchen (ca. 20 s) nicht, gilt last_changed. Auf Sekunden gerundet, damit der Gesehen-Merker gleich bleibt.
const ECHT = {}; let ECHT_NEU = null;
function echtMs(h, e) {
  const s = st(h, e); if (!s) return null; const l = Date.parse(s.last_changed), k = s.state + '|' + s.last_changed, sek = (x) => Math.floor(x / 1000) * 1000;
  let c = ECHT[e]; if (c && c.k === k) return c.t; c = ECHT[e] = { k, t: null };
  const fertig = (t) => { c.t = sek(t); if (ECHT[e] === c && ECHT_NEU) ECHT_NEU(); };
  const frage = (nr) => Promise.resolve().then(() => h.callWS({ type: 'history/history_during_period', start_time: new Date(l - 14 * 864e5).toISOString(), end_time: new Date(l + 1000).toISOString(), entity_ids: [e], minimal_response: true, no_attributes: true, significant_changes_only: false }))
    .then((r) => { const L = (r && r[e]) || []; if (!L.length) throw new Error('leer'); let t = l;
      for (let i = L.length - 1; i >= 0; i--) { const x = L[i]; if (x.s === s.state) t = (x.lc || x.lu) * 1000; else if (x.s !== 'unavailable' && x.s !== 'unknown') break; } fertig(Math.min(t, l)); })
    .catch(() => { if (nr >= 3) fertig(l); else setTimeout(() => frage(nr + 1), 10000); });
  frage(1); return null;
}
const uhr = (d) => new Date(d).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' });
const dauer = (ms) => { const m = Math.floor(ms / 60e3); return m < 1 ? 'gerade eben' : m < 60 ? `seit ${m} Min.` : `seit ${Math.floor(m / 60)} Std. ${m % 60} Min.`; };
const dk = (ms) => { const m = Math.floor(ms / 60e3); return m < 60 ? dauer(ms) : `seit ${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')} Std.`; };   // v1.45: kurz fuer die Kapsel
const g1 = (x) => (isNaN(x) ? '–' : x.toLocaleString('de-DE', { maximumFractionDigits: 1 })), offenKurz = (L) => (L.length > 2 ? `${L.length} Türen offen` : `${L.length > 1 ? L.map(x => x[1].replace(/(fenster|tür)$/, '')).join(' + ') : L[0][1]} offen`), offenLang = (L) => (L.length > 1 ? `${L.map(x => x[1]).join(', ').replace(/, ([^,]+)$/, ' und $1')} sind offen.` : '');
const heute = () => { const d = new Date(); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
const f0 = (x) => Math.round(x).toLocaleString('de-DE');
const kw = (w) => (w / 1000).toLocaleString('de-DE', { maximumFractionDigits: 1 });

// v1.28: Kamera-Besuch – mehrere Erkennungen kurz hintereinander = ein Anlass; steht bis HALTE nach der letzten Erkennung
const HALTE = 3 * 60e3, BESUCH = {};
// v1.36: echter Zeitpunkt der letzten Erkennung (automation.kamera_erkennung_zeitstempel_speichern) – übersteht HA-Neustarts
const ZULETZT = { [E.persH]: 'input_datetime.kamera_hof_person_zuletzt', [E.tierH]: 'input_datetime.kamera_hof_tier_zuletzt', [E.persG]: 'input_datetime.kamera_garten_person_zuletzt', [E.tierG]: 'input_datetime.kamera_garten_tier_zuletzt' };
// v1.46: Wo bewegt sich etwas? Beide Fotos klein vergleichen (Raster 32 x 18, oben die Kamera-Schrift auslassen), groesster zusammenhaengender Fleck = Ausschnitt.
// Bewegt sich nichts oder fast alles (Licht, Umschalten auf Infrarot), kommt das ganze Bild. Ergebnis: quadratisches Bild fuer den Kreis.
// v1.50: tier/person – Autos sind gross und breit und fahren oft gleichzeitig vorbei. Tier: hoechstens 5 x 6 Felder, weiter unten im Bild (naeher) zaehlt mehr, direkt neben etwas Grossem weniger.
function WAHL(L, tier) { const br = (f) => f.x1 - f.x0 + 1, ho = (f) => f.y1 - f.y0 + 1, gross = (f) => (tier ? br(f) > 5 || ho(f) > 6 : br(f) >= 7 && br(f) > 1.3 * ho(f)), G = L.filter(gross);
  const neben = (f) => G.some((g) => f.x1 >= g.x0 - 2 && f.x0 <= g.x1 + 2 && f.y1 >= g.y0 - 2 && f.y0 <= g.y1 + 2), punkte = (f) => f.m * (tier ? .3 + (f.y0 + f.y1 + 1) / 36 : 1) * (G.length && neben(f) ? .3 : 1);
  return L.filter((f) => !gross(f) && f.m >= 8).sort((a, b) => punkte(b) - punkte(a))[0] || null; }
function AUSSCHNITT(a, b, tier) {
  const GW = 32, GH = 18, F = 6, w = GW * F, h = GH * F, malen = (i) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(i, 0, 0, w, h); return x.getImageData(0, 0, w, h).data; };
  const W = a.naturalWidth, H = a.naturalHeight, A = malen(a), B = malen(b), Z = new Float32Array(GW * GH);
  for (let y = Math.ceil(h * 0.09); y < h; y++) for (let x = 0; x < w; x++) { const i = (y * w + x) * 4, d = (Math.abs(A[i] - B[i]) + Math.abs(A[i + 1] - B[i + 1]) + Math.abs(A[i + 2] - B[i + 2])) / 3; if (d > 24) Z[Math.floor(y / F) * GW + Math.floor(x / F)] += 1; }
  const an = [...Z].map((z) => z >= 5), n = an.filter(Boolean).length; let cx = W / 2, cy = H / 2, k = H, best = null; const alle = [];
  if (n && n < GW * GH * 0.3) { const war = new Set(); an.forEach((ja, s0) => { if (!ja || war.has(s0)) return; const Q = [s0], f = { m: 0, x0: 99, x1: 0, y0: 99, y1: 0 }; war.add(s0);
      while (Q.length) { const s = Q.pop(), x = s % GW, y = (s - x) / GW; f.m += Z[s]; f.x0 = Math.min(f.x0, x); f.x1 = Math.max(f.x1, x); f.y0 = Math.min(f.y0, y); f.y1 = Math.max(f.y1, y);
        for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) { const X = x + dx, Y = y + dy, t = Y * GW + X; if (X >= 0 && X < GW && Y >= 0 && Y < GH && an[t] && !war.has(t)) { war.add(t); Q.push(t); } } }
      alle.push(f); }); best = WAHL(alle, tier); }
  if (best && best.m >= 8) { const sx = W / GW, sy = H / GH; cx = ((best.x0 + best.x1 + 1) / 2) * sx; cy = ((best.y0 + best.y1 + 1) / 2) * sy; k = Math.min(H, Math.max(H * 0.3, 1.35 * Math.max((best.x1 - best.x0 + 1) * sx, (best.y1 - best.y0 + 1) * sy))); }
  const x = Math.max(0, Math.min(W - k, cx - k / 2)), y = Math.max(0, Math.min(H - k, cy - k / 2)), c = document.createElement('canvas'); c.width = c.height = 144; c.getContext('2d').drawImage(a, x, y, k, k, 0, 0, 144, 144);
  return c.toDataURL('image/jpeg', 0.85);
}
function besuch(h, e, feedAn) {
  const s = st(h, e); if (!s) return null; const on = s.state === 'on' || feedAn, jetzt = Date.now();
  const z = (((st(h, ZULETZT[e]) || {}).attributes || {}).timestamp || 0) * 1000;
  let b = BESUCH[e];
  if (on) { if (!b || jetzt - b.last > HALTE) b = BESUCH[e] = { start: s.last_changed, last: jetzt }; b.last = jetzt; b.on = true; return b; }
  if (s.state !== 'off') return null;
  if (!b || z - b.last > HALTE) { if (jetzt - z > HALTE) return null; b = BESUCH[e] = { start: new Date(z).toISOString(), last: z }; }
  b.on = false; b.last = Math.max(b.last, z); return jetzt - b.last <= HALTE ? b : null;
}
const blitzFarbe = (km) => (isNaN(km) ? C.wetter : km <= 5 ? C.rot : km <= 15 ? C.wetter : C.gelb);   // v1.42: Gewitter nach Entfernung
// v1.42: Dringendes steht sofort als Text in der Kapsel (iPad: zuerst als Banner) – dazu alles vom Wetter ab Rot
const SOFORT = /^(einsatz|tuer|alarm|strom|dgstrom|regen|gewitterfenster|sturmfenster|wasser)$|^(person|animal)_/, WETTER = /^(boe|wind|uv|blitz|gewitterkommt|pegel)$/;
// Sauger: Pflege (gelb, kurzer Text, was zu tun ist) statt Stoerung (rot); alles Unbekannte bleibt Stoerung
const saugerPflege = (c, name) => { if (/pump|block|leak|fault|fail|motor|stuck|not_working/.test(c)) return ''; const L = [[/^clean_mop_pad$/, 'Wischpad reinigen'], [/^box_full$/, 'Staubbehälter leeren'], [/^dust_bag_full$/, 'Staubbeutel wechseln'], [/^dirty_(water_)?tank/, 'Schmutzwasser leeren'], [/^(waterbox_empty|water_tank|clean_(water_)?tank)/, 'Frischwasser füllen'], [/^washboard/, 'Waschbrett reinigen']]; const x = L.find(([r]) => r.test(c)); return x ? x[1] : ''; };
const dringend = (m) => SOFORT.test(m.k) || (WETTER.test(m.k) && (m.c === C.rot || m.c === C.lila));
// v1.42: zwei kurze Zeilen fuer die Kapsel (Platz fuer etwa 20 Zeichen)
// Dinge, die jemand erledigen muss: nach dem Bestaetigen bleibt ein Punkt in der Kapsel, bis der Zustand weg ist (v1.54)
const ZU_TUN = new Set(['waesche', 'waescheliegt', 'badfenster', 'gewitterfenster', 'regen', 'sturmfenster', 'tuer', 'enyaq', 'sauger', 'wasser', 'tonne', 'ladenab', 'strom', 'dgstrom', 'co2', 'badfeucht']);
const TUN = (k) => ZU_TUN.has(k) || ['warmwasser', 'weg', 'enyaqmorgen'].includes(k);
const NETZ = { ab: 0, zu: 0, z: 0 };
const KURZ = new Set(['netz']);   // v1.57: braucht kein Bestaetigen – 8 s zeigen, dann Punkt, bis der Zustand vorbei ist
const NOCHMAL = new Set(['badfenster', 'gewitterfenster', 'regen', 'sturmfenster', 'tuer', 'wasser']);   // leuchten nach 30 Min. wieder
const ERINNERN = { badfenster: [10, 20, 30, 60], gewitterfenster: [10, 20, 30, 60], regen: [10, 20, 30, 60], sturmfenster: [10, 20, 30, 60], tuer: [10, 20, 30, 60], wasser: [15, 30, 60], waesche: [30, 60, 120], waescheliegt: [30, 60, 120], co2: [10, 20, 30, 60], badfeucht: [10, 20, 30, 60] };
// v1.44: Knopf-Text → [kurzer Text, Symbol] fuer die Kapsel
const SYMBOL = { 'Gesehen': ['Gesehen', 'mdi:check'], 'Ok': ['Ok', 'mdi:check'], 'Ok, mache ich zu': ['Mache ich zu', 'mdi:check'], 'Ok, stecke ich ein': ['Stecke ich ein', 'mdi:ev-plug-type2'], 'Ist gewollt': ['Ist gewollt', 'mdi:check'], 'Prüfe ich': ['Prüfe ich', 'mdi:magnify'],
  'Klima an': ['Klima an', 'mdi:car-defrost-front'], 'Heute nicht': ['Heute nicht', 'mdi:close'], 'Warmwasser zuschalten': ['Zuschalten', 'mdi:water-boiler'], 'Nicht nötig': ['Nicht nötig', 'mdi:close'], 'Licht aus': ['Licht aus', 'mdi:lightbulb-off-outline'], 'Passt so': ['Passt so', 'mdi:check'],
  'Trotzdem scharf schalten': [null, 'mdi:shield-lock'], 'Warten, bis die Tür zu ist': [null, 'mdi:door-closed'], 'Zur Karte': ['Anzeigen', 'mdi:arrow-top-right'], 'Zum Kalender': ['Kalender', 'mdi:calendar-month'], 'Später': ['Später', 'mdi:clock-outline'], 'Ausblenden': ['Ausblenden', 'mdi:eye-off-outline'] };
const schluessel = (m) => m.sk || m.k;
const stufe = (m) => (WETTER.test(m.k) || m.k === 'sturmfenster' || m.k === 'gewitterfenster' ? [C.gelb, C.wetter, C.rot, C.lila].indexOf(m.c) + 1 : 0);
function zweizeilig(m) { return m.z || [m.t, m.s, '']; }   // v1.45: z = [Titel, Zeile, Zusatz] direkt an der Meldung
// v1.48: Zugriffe wie im Dashboard (input_select.zugriff_<bereich>, Anfangsbuchstabe des HA-Benutzers)
const darf = (h, b) => { const s = v(h, 'input_select.zugriff_' + b); if (s == null) return true; const u = String((h.user && h.user.name) || '').trim().charAt(0).toUpperCase(); return !u || String(s).split('+').includes(u); };
// v1.49: welcher Bereich gehoert zu welcher Meldung (wie die Karte im Dashboard sichtbar ist). Nicht aufgefuehrt = alle sehen es: einsatz, strom, dgstrom, wasser, rauch
const TUER = ['sicherheit', 'sicherheit_turen'], HIMMEL = ['wetterdaten', 'wetter_elm'], STATION = ['wetterdaten', 'wetter_station'], KAMERA = ['sicherheit', 'sicherheit_kamera'], ENYAQ = ['enyaq'];
const RECHT = { person_hof: KAMERA, person_garten: KAMERA, animal_hof: KAMERA, animal_garten: KAMERA, tuer: TUER, badfenster: TUER, gewitterfenster: TUER, regen: TUER, sturmfenster: TUER, alarm: ['sicherheit', 'sicherheit_alarm'],
  blitz: HIMMEL, gewitterkommt: HIMMEL, glaette: HIMMEL, nebel: HIMMEL, frostnacht: HIMMEL, regenbogen: HIMMEL, boe: STATION, wind: STATION, uv: STATION, iss: STATION, polar: STATION, pegel: STATION,
  co2: ['raumdaten'], badfeucht: ['raumdaten'], warmwasser: ['haustechnik'], zigbee: ['haustechnik'], zigbeeweg: ['haustechnik'], enyaq: ENYAQ, enyaqmorgen: ENYAQ, ladenab: ENYAQ, ladenfertig: ENYAQ, sauger: ['haussteuerung', 'haussteuerung_sauger'],
  netz: ['energie'], pv: ['energie'], waesche: ['wasche', 'wasche_waschmaschine'], waescheliegt: ['wasche', 'wasche_waschmaschine'], tonne: ['abfall'], saunabereit: ['smart_spa'] };
const duerfen = (h, L) => (L || []).every(b => darf(h, b));
function liveMeldungen(h) {
  const L = [], add = (m) => { if (duerfen(h, RECHT[m.k])) L.push(m); }, tuerOk = duerfen(h, TUER), std = new Date().getHours() + new Date().getMinutes() / 60;
  const feed = v(h, E.feed);
  // v1.30: Testmeldung (input_boolean.akut_test) entfernt – erschien als „Test“ statt der echten Person-Meldung
  // 0 Einsatz
  if (an(h, E.einsatz)) add({ p: 0, k: 'einsatz', z: ['Einsatz', `Alarm ${uhr(lc(h, E.einsatz))} Uhr`, 'Details stehen im Ticker.'], a: lc(h, E.einsatz), c: C.rot, i: 'mdi:fire-truck', kurz: 'Einsatz', t: 'Einsatz', s: `Alarm ${uhr(lc(h, E.einsatz))} Uhr`,
    sheet: { t: 'Einsatz', p: `Alarmierung um ${uhr(lc(h, E.einsatz))} Uhr. Details stehen im Ticker.`, m: 'apager', b: [['Gesehen']], ok: 'Gesehen' } });
  // 1 Stromausfall (bisherige Logik: sensor.smart_feed_state)
  if (feed === 'stromausfall') add({ p: 1, k: 'strom', z: ['Stromausfall', `USV-Akku ${f0(n(h, E.upsAkku))} %`, `Seit ${uhr(lc(h, E.ups))} Uhr.`], a: lc(h, E.ups), c: C.rot, i: 'mdi:flash-off', kurz: 'Strom', t: 'Stromausfall', s: `USV-Akku ${f0(n(h, E.upsAkku))} % · seit ${uhr(lc(h, E.ups))} Uhr` });
  // v1.61: 1 Dachgeschoss ohne Strom (Shelly-Rollos und Zigbee dort gleichzeitig weg) – Beginn = Ausfall des Rollos Bad DG
  if (an(h, E.dgStrom)) { const db = echtMs(h, v(h, E.dgSeit) === 'unavailable' ? E.dgSeit : E.dgStrom);
    if (db !== null) add({ p: 1, k: 'dgstrom', z: ['DG ohne Strom', `FI prüfen · ${uhr(db)}`, 'Rollos, Zigbee und WLAN im Dachgeschoss sind gleichzeitig ausgefallen – vermutlich ist der FI-Schalter raus.'], a: new Date(db).toISOString(), c: C.rot, i: 'mdi:flash-off', kurz: 'DG', t: 'Dachgeschoss ohne Strom', s: `FI prüfen · seit ${uhr(db)} Uhr` }); }
  // 2/3 Person, Tier
  // v1.28: Person/Tier bleiben nach der Erkennung HALTE Min. stehen – unabhängig vom Feed (der sprang nach Sekunden auf „door“/„ok“, das Banner war sofort wieder weg)
  const kams = [['person_hof', E.persH, 'Person im Hof', 'phu:camera-person', C.rot, E.kamH, 'Hof', 2], ['person_garten', E.persG, 'Person im Garten', 'phu:camera-person', C.rot, E.kamG, 'Garten', 2],
    ['animal_hof', E.tierH, 'Tier im Hof', 'phu:camera-pet', C.gelb, E.kamH, 'Hof', 3], ['animal_garten', E.tierG, 'Tier im Garten', 'phu:camera-pet', C.gelb, E.kamG, 'Garten', 3]];
  for (const [k, e, t, i, c, cam, kurz, p] of kams) {
    const ep = besuch(h, e, k === feed); if (!ep) continue;
    const vor = Date.now() - ep.last, txt = ep.on ? 'gerade eben' : vor < 60e3 ? 'gerade eben' : `vor ${Math.floor(vor / 60e3)} Min.`;
    add({ p: p + (ep.on ? 0 : 0.5), k, a: ep.start, c, i, kurz, t, s: txt, z: [t, txt, ''], kam: cam });
  }
  // 4 Tür offen
  if (feed === 'door') { const d = an(h, E.haus) ? [E.haus, 'Haustür offen', 'phu:panel-glass-door3-open', 'Tür'] : an(h, E.garage) ? [E.garage, 'Garage offen', 'mdi:garage-open-variant', 'Garage'] : [E.keller, 'Keller offen', 'phu:panel-door-open', 'Keller'];
    const tb = echtMs(h, d[0]), ts = Date.now() - tb;
    if (tb !== null) add({ p: 4, k: 'tuer', z: [d[1], ts < 60e3 ? 'gerade geöffnet' : dk(ts), ''], a: new Date(tb).toISOString(), c: C.rot, i: d[2], kurz: d[3], t: d[1], s: ts < 60e3 ? 'gerade geöffnet' : dauer(ts), sprung: 'Türen und Fenster' }); }
  // 5 Fenster: Badfenster 10 Min. bei unter 8 °C (wie Automation) / Fenster offen bei Gewitter
  const tA = n(h, E.aussen);
  const bb = an(h, E.bad) ? echtMs(h, E.bad) : null, bs = Date.now() - bb;
  if (bb !== null && bs >= 10 * 60e3 && tA < 8) add({ p: 5, k: 'badfenster', z: ['Badfenster offen', `${dk(bs)} · ${f0(tA)} °C`, ''], a: new Date(bb).toISOString(), c: C.blau, i: 'mdi:window-open-variant', kurz: 'Bad', t: 'Badfenster schließen', s: `${dauer(bs)} offen · draußen ${tA.toLocaleString('de-DE', { maximumFractionDigits: 1 })} °C`,
    sheet: { t: 'Badfenster schließen', p: `Das Badfenster ist ${dauer(bs)} offen, draußen sind es ${tA.toLocaleString('de-DE', { maximumFractionDigits: 1 })} °C.`, m: 'Badfenster · unter 8 °C', b: [['Ok, mache ich zu']], ok: 'Ok' }, karte: 'Türen und Fenster' });
  const offen = [[E.bad, 'Badfenster'], [E.balkon, 'Balkontür']].filter(x => tuerOk && an(h, x[0]));
  if (feed === 'lightning' && offen.length) add({ p: 5, k: 'gewitterfenster', z: ['Gewitter', offenKurz(offen), [isNaN(n(h, E.blitzKm)) ? '' : `Blitz etwa ${f0(n(h, E.blitzKm))} km entfernt.`, offenLang(offen)].filter(Boolean).join(' ')], a: heute() + Math.floor(std), c: blitzFarbe(n(h, E.blitzKm)), i: 'mdi:weather-lightning', kurz: 'Fenster', t: `Gewitter – ${offen.map(x => x[1]).join(' und ')} offen`, s: `Blitz${isNaN(n(h, E.blitzKm)) ? '' : ' · ca. ' + f0(n(h, E.blitzKm)) + ' km'}`,
    sheet: { t: 'Gewitter in der Nähe', p: `${offen.map(x => x[1]).join(' und ')} ${offen.length > 1 ? 'sind' : 'ist'} offen.`, m: 'Blitzsensor · Fenster', b: [['Ok, mache ich zu']], ok: 'Ok' }, karte: 'Türen und Fenster' });
  // 6/7 Blitz, Böen, Wind (bisherige Logik)
  if (feed === 'lightning' && !offen.length) add({ p: 6, k: 'blitz', z: ['Blitze erkannt', isNaN(n(h, E.blitzKm)) ? 'gerade eben' : `${f0(n(h, E.blitzKm))} km entfernt`, ''], a: heute() + Math.floor(std), c: blitzFarbe(n(h, E.blitzKm)), i: 'mdi:weather-lightning', kurz: 'Blitz', t: 'Blitze erkannt', s: `gerade eben${isNaN(n(h, E.blitzKm)) ? '' : ' · ' + f0(n(h, E.blitzKm)) + ' km entfernt'}`, sprung: 'ELMO' });
  if (feed === 'gust') { const g = n(h, E.boe); add({ p: 7, k: 'boe', z: [g >= 140 ? 'Extreme Böen' : g >= 120 ? 'Orkanböen' : g >= 105 ? 'Orkanartige Böen' : g >= 90 ? 'Schwere Böen' : 'Sturmböen', `${f0(g)} km/h`, ''], a: heute() + Math.floor(std / 3), c: g >= 140 ? C.lila : g >= 105 ? C.rot : C.wetter, i: 'mdi:weather-dust', kurz: f0(g), t: `${g >= 140 ? 'Extreme Orkanböen' : g >= 120 ? 'Orkanböen' : g >= 105 ? 'Orkanartige Böen' : g >= 90 ? 'Schwere Sturmböen' : 'Sturmböen'} ${f0(g)} km/h`, s: 'Wetterstation', sprung: 'Wind' }); }
  if (feed === 'wind') { const w = n(h, E.wind); add({ p: 7, k: 'wind', z: [w >= 118 ? 'Orkan' : w >= 103 ? 'Orkanartig' : w >= 89 ? 'Schwerer Sturm' : 'Sturm', `${f0(w)} km/h`, ''], a: heute() + Math.floor(std / 3), c: w >= 118 ? C.lila : w >= 89 ? C.rot : C.wetter, i: 'mdi:windsock', kurz: f0(w), t: `${w >= 118 ? 'Orkan' : w >= 103 ? 'Orkanartiger Sturm' : w >= 89 ? 'Schwerer Sturm' : 'Sturm'} ${f0(w)} km/h`, s: 'Wetterstation', sprung: 'Wind' }); }
  // v1.48: 9 Lüften – CO₂ ab 1.100 ppm, Bad ab 75 % Feuchte (nicht, wenn das Fenster schon offen ist)
  const co2 = n(h, E.co2), bf = n(h, E.badFeuchte);
  if (co2 > 1100) add({ p: 9, k: 'co2', z: ['Bitte lüften', `CO₂ ${f0(co2)} ppm`, 'Wohnzimmer'], a: heute() + Math.floor(std / 3), c: co2 > 2000 ? C.rot : C.gelb, i: 'mdi:molecule-co2', kurz: 'CO₂', t: 'Bitte lüften', s: `CO₂ ${f0(co2)} ppm`,
    sheet: { t: 'Bitte lüften', p: `Im Wohnzimmer sind es ${f0(co2)} ppm CO₂.`, m: 'Netatmo · ab 1.100 ppm', b: [['Ok']], ok: 'Ok' }, karte: 'Luftqualität Wohnen' });
  if (bf > 75 && !an(h, E.bad)) add({ p: 9, k: 'badfeucht', z: ['Bad lüften', `Feuchte ${f0(bf)} %`, ''], a: heute() + Math.floor(std / 3), c: C.blau, i: 'mdi:water-percent', kurz: 'Bad', t: 'Bad lüften', s: `Luftfeuchte ${f0(bf)} %`,
    sheet: { t: 'Bad lüften', p: `Die Luftfeuchte im Bad liegt bei ${f0(bf)} %.`, m: 'Bad · ab 75 %', b: [['Ok']], ok: 'Ok' }, karte: 'Raumklima' });
  // 8 Warmwasser unter 40 °C bei Warmwasser aus
  const pu = n(h, E.puffer);
  if (v(h, E.ww) === 'off' && pu < 40) add({ p: 8, k: 'warmwasser', z: ['Warmwasser aus', `Puffer nur ${f0(pu)} °C`, ''], a: heute(), c: C.gelb, i: 'mdi:water-boiler', kurz: `${f0(pu)}°`, t: 'Warmwasser unter 40 °C', s: `Solar-Puffer ${f0(pu)} °C · Warmwasser aus`,
    sheet: { t: 'Warmwasser unter 40 °C', p: `Der Solar-Puffer hat nur noch ${f0(pu)} °C und das Warmwasser ist aus.`, m: 'Solar-Puffer · Heizung', b: [['Warmwasser zuschalten', hh => hh.callService('switch', 'turn_on', { entity_id: E.ww })], ['Nicht nötig']], ok: 'Warmwasser an' }, karte: 'Heizung' });
  // 8 Enyaq morgens vorklimatisieren (Arbeitstag 6:15–7:15, draußen höchstens 2 °C, Enyaq zu Hause, Klima aus)
  if (an(h, E.arbeitstag) && std >= 6.25 && std < 7.25 && tA <= 2 && v(h, E.enyaqOrt) === 'home' && v(h, E.enyaqKlima) === 'off') add({ p: 8, k: 'enyaqmorgen', z: ['Enyaq vorheizen?', `${isNaN(tA) ? '–' : f0(tA)} °C · Akku ${f0(n(h, E.enyaqAkku))} %`, ''], a: heute(), c: C.enyaq, i: 'mdi:car-defrost-front', kurz: 'Klima?', t: 'Enyaq vorklimatisieren?', s: `draußen ${isNaN(tA) ? '–' : tA.toLocaleString('de-DE', { maximumFractionDigits: 1 })} °C · Akku ${f0(n(h, E.enyaqAkku))} %`,
    sheet: { t: 'Enyaq vorklimatisieren', p: `Draußen ${isNaN(tA) ? '–' : tA.toLocaleString('de-DE', { maximumFractionDigits: 1 })} °C, Akku ${f0(n(h, E.enyaqAkku))} %.`, m: 'Arbeitstag · Enyaq zu Hause · bis 2 °C', b: [['Klima an', hh => hh.callService('climate', 'turn_on', { entity_id: E.enyaqKlima })], ['Heute nicht']], ok: 'Klima läuft' }, karte: 'Enyaq Klima' });
  // 8 Enyaq abends unter 30 % nicht eingesteckt
  if (std >= 20 && v(h, E.enyaqOrt) === 'home' && n(h, E.enyaqAkku) < 30 && v(h, E.enyaqKabel) === 'off') add({ p: 8, k: 'enyaq', z: [`Enyaq ${f0(n(h, E.enyaqAkku))} %`, 'nicht eingesteckt', ''], a: heute(), c: C.enyaq, i: 'mdi:ev-plug-type2', kurz: `${f0(n(h, E.enyaqAkku))} %`, t: `Enyaq ${f0(n(h, E.enyaqAkku))} % – nicht eingesteckt`, s: 'Ladekabel',
    sheet: { t: 'Enyaq nicht eingesteckt', p: `Akku bei ${f0(n(h, E.enyaqAkku))} %, das Ladekabel steckt nicht.`, m: 'Škoda', b: [['Ok, stecke ich ein']], ok: 'Ok', later: true }, karte: 'Enyaq' });
  // 9 Sauger, Pegel
  const se = v(h, E.sauger); if (se && !['no_error', 'unknown', 'unavailable', 'none', ''].includes(se) && echtMs(h, E.sauger) !== null) { const pf = saugerPflege(se, deutsch(h, E.sauger, se)); if (pf) add({ p: 9, k: 'sauger', z: [pf, 'Saugroboter', ''], a: new Date(echtMs(h, E.sauger)).toISOString(), c: C.gelb, i: 'mdi:robot-vacuum', kurz: 'Sauger', t: pf, s: 'Saugroboter', sprung: 'Saugroboter' }); else add({ p: 9, k: 'sauger', z: ['Sauger-Störung', deutsch(h, E.sauger, se), deutsch(h, E.sauger, se).length > 18 ? deutsch(h, E.sauger, se) : ''], a: new Date(echtMs(h, E.sauger)).toISOString(), c: C.rot, i: 'mdi:robot-vacuum', kurz: 'Sauger', t: 'Saugroboter braucht Hilfe', s: deutsch(h, E.sauger, se), sprung: 'Saugroboter' }); }
  const pg = n(h, E.pegel); if (pg >= 50) add({ p: 9, k: 'pegel', z: [`Elmbach ${f0(pg)} cm`, pg >= 70 ? 'hoher Pegel' : 'erhöhter Pegel', ''], a: heute(), c: pg >= 70 ? C.rot : C.gelb, i: 'mdi:waves-arrow-up', kurz: `${f0(pg)} cm`, t: `Elmbach ${f0(pg)} cm`, s: pg >= 70 ? 'Hoher Pegel' : 'Erhöhter Pegel', sprung: 'Wetterstation' });
  // 10 Netzbezug, Wäsche
  const bz = n(h, E.bezug), jz = Date.now(); if (jz - NETZ.z > 9e4) NETZ.ab = 0; NETZ.z = jz; if (bz > 3000) { if (!NETZ.ab) NETZ.ab = jz; NETZ.zu = jz; } else if (jz - NETZ.zu > 3 * 60e3) NETZ.ab = 0;   // v1.57: erst ab 20 s, kurze Pausen (Herd, Ofen takten) bis 3 Min. ueberbruecken
  if (NETZ.ab && jz - NETZ.ab >= 20e3) add({ p: 10, k: 'netz', z: ['Hoher Netzbezug', `${kw(bz)} kW`, ''], a: heute() + Math.floor(std / 3), c: C.rot, i: 'mdi:transmission-tower-import', kurz: `${kw(bz)} kW`, t: `Hoher Netzbezug · ${kw(bz)} kW`, s: 'Smart Meter', sprung: 'Energie' });
  const ws = String(v(h, E.wasch) || ''); if (/end|ende|finish|fertig/i.test(ws)) { const wb = echtMs(h, E.wasch), m = Date.now() - wb, wa = wb === null ? '' : new Date(wb).toISOString();
    if (wb !== null) add(m >= 60 * 60e3 ? { p: 10, k: 'waescheliegt', z: ['Wäsche liegt', `seit ${Math.floor(m / 36e5)} Std. fertig`, ''], sk: 'waesche', a: wa, c: C.gelb, i: 'mdi:washing-machine', kurz: 'Wäsche', t: `Wäsche liegt ${dauer(m).replace('seit', 'seit')} in der Maschine`, s: 'Waschmaschine fertig', sprung: 'Wäsche' }
      : { p: 10, k: 'waesche', z: ['Wäsche fertig', dauer(m), ''], a: wa, c: C.gruen, i: 'mdi:washing-machine', kurz: 'Wäsche', t: 'Waschmaschine fertig', s: dauer(m), sprung: 'Wäsche' }); }
  // 11 Tonne (morgen ab 15 Uhr, heute bis 9 Uhr), Sauna bereit
  for (const [e, name, ic, col] of TONNEN) { const t = String(v(h, e) || '').toLowerCase();
    if ((t === 'morgen' && std >= 15) || (t === 'heute' && std < 9)) add({ p: 11, k: 'tonne', z: [name, t === 'morgen' ? 'morgen · rausstellen' : 'heute · schon raus?', ''], sk: 'tonne_' + e, a: heute() + e, c: col, i: ic, kurz: name.split(' ')[0], t: `${t === 'morgen' ? 'Morgen' : 'Heute'} ${name}`, s: t === 'morgen' ? 'heute Abend rausstellen' : 'noch rausstellen?', sprung: 'abfall' }); }
  const sT = n(h, E.saunaT); if (sT >= 78 && !(n(h, E.saunaGaenge) > 0)) add({ p: 11, k: 'saunabereit', z: ['Sauna bereit', `${f0(sT)} °C`, 'Aufguss wählen?'], a: heute(), c: C.rot, i: 'mein:sauna-huette', kurz: `${f0(sT)}°`, t: `Sauna bereit · ${f0(sT)} °C`, s: 'Aufguss wählen?', sprung: 'Sauna' });
  // 12 Himmel & Wetter
  if (an(h, E.iss)) add({ p: 12, k: 'iss', z: ['ISS sichtbar', String(v(h, E.issTxt) || 'gleich'), String(v(h, E.issTxt) || '').length > 18 ? String(v(h, E.issTxt)) : ''], a: v(h, E.issTxt) + heute(), c: C.gelb, i: 'mdi:space-station', kurz: 'ISS', t: 'ISS gleich sichtbar', s: String(v(h, E.issTxt) || ''), sprung: 'Wetterstation' });
  const kp = n(h, E.kp); if (kp >= 6 && v(h, E.sonne) === 'below_horizon') add({ p: 12, k: 'polar', z: ['Polarlicht', `Kp ${g1(kp)} · nach Norden`, 'Möglich bei klarem Himmel.'], a: heute(), c: C.lila, i: 'mdi:creation', kurz: `Kp ${f0(kp)}`, t: 'Polarlicht möglich', s: `Kp ${kp.toLocaleString('de-DE', { maximumFractionDigits: 1 })} · Blick nach Norden`, sprung: 'Wetterstation' });
  const uv = n(h, E.uv); if (uv >= 6) add({ p: 12, k: 'uv', z: [`UV-Index ${f0(uv)}`, uv >= 8 ? 'jetzt sehr hoch' : 'jetzt hoch', ''], a: heute(), c: uv >= 11 ? C.lila : uv >= 8 ? C.rot : C.wetter, i: 'mdi:weather-sunny-alert', kurz: `UV ${f0(uv)}`, t: `UV-Index ${f0(uv)} · jetzt ${uv >= 8 ? 'sehr hoch' : 'hoch'}`, s: 'Wetterstation · Mittel 15 Min.', sprung: 'Wetterstation' });
  const si = n(h, E.sicht); if (si < 0.2) add({ p: 12, k: 'nebel', z: ['Dichter Nebel', `Sicht ca. ${f0(si * 1000)} m`, ''], a: heute() + (std < 12 ? 'v' : 'n'), c: C.info, i: 'mdi:weather-fog', kurz: 'Nebel', t: 'Dichter Nebel', s: `Sicht ca. ${f0(si * 1000)} m`, sprung: 'Wetter' });
  // 13 PV-Überschuss
  const es = n(h, E.einsp); if (es > 1500) add({ p: 13, k: 'pv', z: ['PV-Überschuss', `${kw(es)} kW übrig`, ''], a: heute(), c: C.gelb, i: 'mdi:solar-power-variant', kurz: `${kw(es)} kW`, t: `PV-Überschuss ${kw(es)} kW`, s: 'Solar liefert mehr, als das Haus braucht', sprung: 'Energie' });

  // ---- v1.1 ----
  const tueren = [[E.haus, 'Haustür'], [E.garage, 'Garage'], [E.keller, 'Keller'], [E.balkon, 'Balkontür']].filter(x => an(h, x[0]));
  // 1 Alarm 1–5 Uhr nicht scharf, Tür offen
  if (std >= 1 && std < 5 && v(h, E.alarm) === 'disarmed' && tueren.length && !an(h, E.alarmWarten)) add({ p: 1, k: 'alarm', z: ['Alarm ist aus', offenKurz(tueren), `Um 1:00 Uhr sollte die Alarmanlage scharf schalten. ${offenLang(tueren)}`.trim()], a: heute(), c: C.rot, i: 'mdi:shield-lock-open-outline', kurz: 'Alarm', t: `Alarm nicht scharf – ${tueren.map(x => x[1]).join(', ')} offen`, s: 'Alarmanlage wartet',
    sheet: { t: 'Alarmanlage nicht scharf', p: `Um 1:00 Uhr sollte die Alarmanlage scharf schalten, aber ${tueren.map(x => x[1]).join(', ')} ${tueren.length > 1 ? 'sind' : 'ist'} offen.`, m: 'Alarm Nacht · Tür-Sensoren',
      b: [['Trotzdem scharf schalten', hh => hh.callService('alarmo', 'arm', { entity_id: E.alarm, mode: 'night', force: true }).catch(() => hh.callService('alarm_control_panel', 'alarm_arm_night', { entity_id: E.alarm }))],
          ['Warten, bis die Tür zu ist', hh => hh.callService('input_boolean', 'turn_on', { entity_id: E.alarmWarten })]], ok: 'Alarmanlage scharf' }, karte: 'Alarmanlage' });
  // 5 Wasser 45 Min. am Stück
  if (an(h, E.wasser)) add({ p: 5, k: 'wasser', z: ['Wasser läuft', dk(seit(h, E.wasser) + 45 * 60e3), `Gerade ${g1(n(h, E.flow))} L/min, ohne Pause.`], a: lc(h, E.wasser), c: C.blau, i: 'mdi:water-alert', kurz: 'Wasser', t: `Wasser läuft ${dauer(seit(h, E.wasser) + 45 * 60e3).replace('seit ', 'seit ')}`, s: `${n(h, E.flow).toLocaleString('de-DE', { maximumFractionDigits: 1 })} L/min am Stück`,
    sheet: { t: 'Wasser läuft am Stück', p: `Seit über 45 Min. läuft durchgehend Wasser (gerade ${n(h, E.flow).toLocaleString('de-DE', { maximumFractionDigits: 1 })} L/min).`, m: 'flowIQ · Hinweis über 10 L/min bleibt wie gehabt', b: [['Ist gewollt'], ['Prüfe ich']], ok: 'Vermerkt', later: true }, karte: 'Wasser' });
  // 5 Fenster offen bei Regen (Nowcast/Regenmesser) oder Sturmböen (eigene Messung ab 65 km/h)
  if (offen.length) {
    const fc = (st(h, E.nowcast) || { attributes: {} }).attributes.forecast || []; const jetztMs = Date.now();
    const reg = fc.find(f => f.precipitation > 0.05 && new Date(f.datetime).getTime() >= jetztMs - 60e3 && new Date(f.datetime).getTime() <= jetztMs + 15 * 60e3);
    const regnet = n(h, E.regenRate) > 0;
    const wer = offen.map(x => x[1]).join(' und '), sind = offen.length > 1 ? 'sind' : 'ist';
    if (regnet || reg) { const min = reg ? Math.max(0, Math.round((new Date(reg.datetime).getTime() - jetztMs) / 60e3)) : 0;
      add({ p: 5, k: 'regen', z: [regnet || min < 2 ? 'Es regnet' : `Regen in ${min} Min.`, offenKurz(offen), offenLang(offen)], a: heute() + Math.floor(std), c: C.blau, i: 'mdi:window-open-variant', kurz: 'Fenster', t: `${regnet || min < 2 ? 'Es regnet' : `Regen in ${min} Min.`} – ${wer} offen`, s: regnet ? 'Regenmesser' : 'Nowcast',
        sheet: { t: regnet || min < 2 ? 'Es regnet' : `Regen in ${min} Min.`, p: `${wer} ${sind} offen.`, m: 'Nowcast · Fenster', b: [['Ok, mache ich zu']], ok: 'Ok' }, karte: 'Türen und Fenster' }); }
    const bo = n(h, E.boe); if (bo >= 65) add({ p: 5, k: 'sturmfenster', z: [`Böen ${f0(bo)} km/h`, offenKurz(offen), offenLang(offen)], a: heute() + Math.floor(std / 3), c: bo >= 140 ? C.lila : bo >= 105 ? C.rot : C.wetter, i: 'mdi:weather-windy', kurz: 'Fenster', t: `Böen ${f0(bo)} km/h – ${wer} offen`, s: 'Wetterstation',
      sheet: { t: `Böen ${f0(bo)} km/h`, p: `${wer} ${sind} offen.`, m: 'Wetterstation · Fenster', b: [['Ok, mache ich zu']], ok: 'Ok' }, karte: 'Türen und Fenster' });
  }
  // 6 Gewitter zieht auf (Blitz kommt näher, bis 30 km)
  const gt = st(h, E.gewTrend); if (gt && gt.state === 'naeher' && seit(h, E.gewTrend) < 15 * 60e3 && parseFloat(gt.attributes.km) <= 30 && feed !== 'lightning') add({ p: 6, k: 'gewitterkommt', z: ['Gewitter naht', `noch ${f0(parseFloat(gt.attributes.km))} km entfernt`, ''], a: heute() + Math.floor(std), c: blitzFarbe(parseFloat(gt.attributes.km)), i: 'mdi:weather-lightning-rainy', kurz: `${f0(parseFloat(gt.attributes.km))} km`, t: 'Gewitter zieht auf', s: `Blitz in ${f0(parseFloat(gt.attributes.km))} km · kommt näher`, sprung: 'ELMO' });
  // 6 Laden abgebrochen / 12 Laden fertig
  // v1.35: echter Zeitpunkt aus dem Attribut „zeit“ – last_changed springt bei jedem HA-Neustart auf „jetzt“
  const le = st(h, E.ladenEnde), leZ = (le && le.attributes.zeit) || 0, leVor = Date.now() - new Date(leZ).getTime();
  if (le && le.state === 'abgebrochen' && leVor < 6 * 3600e3 && an(h, E.enyaqKabel) && !an(h, E.laedt)) add({ p: 6, k: 'ladenab', z: ['Laden gestoppt', `${le.attributes.akku} % · seit ${uhr(leZ)}`, 'Das Ladekabel steckt noch.'], a: leZ, c: C.rot, i: 'mdi:battery-alert-variant-outline', kurz: 'Laden', t: `Laden abgebrochen · ${le.attributes.akku} %`, s: `seit ${uhr(leZ)} Uhr`, sprung: 'Enyaq' });
  if (le && le.state === 'fertig' && leVor < 60 * 60e3) add({ p: 12, k: 'ladenfertig', z: ['Enyaq geladen', `${le.attributes.akku} % · ${g1(parseFloat(le.attributes.kwh || 0))} kWh`, `Fertig um ${uhr(leZ)} Uhr.`], a: leZ, c: C.gruen, i: 'mdi:ev-station', kurz: `${le.attributes.akku} %`, t: `Enyaq fertig geladen · ${le.attributes.akku} %`, s: `${parseFloat(le.attributes.kwh || 0).toLocaleString('de-DE', { maximumFractionDigits: 1 })} kWh · ${uhr(leZ)} Uhr`, sprung: 'Enyaq', dauer: 60 });
  // 7 Glätte (bis 1 °C und Niederschlag)
  const na = String(v(h, E.nArt) || '').toLowerCase();
  if (tA <= 1 && (/regen|eis/.test(na) || n(h, E.regenRate) > 0)) add({ p: 7, k: 'glaette', z: ['Glätte möglich', `${g1(tA)} °C · ${/gefrier|eis/.test(na) ? 'gefriert' : na && na !== 'trocken' && na.length < 11 ? na : 'nass'}`, 'Treppe vorsichtig.'], a: heute() + (std < 12 ? 'v' : 'n'), c: C.blau, i: 'mdi:car-traction-control', kurz: 'Glatt', t: 'Glätte möglich', s: `${tA.toLocaleString('de-DE', { maximumFractionDigits: 1 })} °C · ${na && na !== 'trocken' ? na : 'nass'} · Treppe vorsichtig`, sprung: 'Wetter' });
  // 9 Zigbee: mindestens 2 Router ohne Empfang / 13 Watchdog hat neu gestartet
  const zbWeg = ZB_ROUTER.filter(e => v(h, e) === 'unavailable').length;
  if (zbWeg >= 2 && !an(h, E.dgStrom)) add({ p: 9, k: 'zigbeeweg', z: [`${zbWeg} Zigbee-Geräte`, 'ohne Empfang', 'Der Watchdog startet nach 5 Min. neu.'], a: heute() + Math.floor(std), c: C.rot, i: 'mdi:access-point-network-off', kurz: `${zbWeg} weg`, t: `${zbWeg} Zigbee-Geräte ohne Empfang`, s: 'Watchdog startet nach 5 Min. neu' });
  const zw = st(h, E.zbWatchdog), zwT = zw && zw.attributes.last_triggered; if (zwT && Date.now() - new Date(zwT).getTime() < 30 * 60e3 && zbWeg < 2) add({ p: 13, k: 'zigbee', z: ['Zigbee-Neustart', `um ${uhr(zwT)} Uhr`, 'Der Watchdog hat Zigbee2MQTT neu gestartet.'], a: zwT, c: C.info, i: 'mdi:zigbee', kurz: 'Zigbee', t: 'Zigbee2MQTT neu gestartet', s: `Watchdog · ${uhr(zwT)} Uhr`, dauer: 60 });
  // 9 Alle weg, aber Licht an / Fenster offen
  const pers = PERSONEN.map(e => st(h, e)).filter(Boolean);
  if (pers.length && pers.every(p => p.state !== 'home') && Math.min(...pers.map(p => Date.now() - new Date(p.last_changed).getTime())) >= 10 * 60e3) {
    const lichter = !darf(h, 'lampen') ? [] : Object.entries(h.states).filter(([id, x]) => BEL_LICHTER && BEL_LICHTER.has(id) && !DAUERLICHT.has(id) && x.state === 'on').map(([id, x]) => Object.assign({ entity_id: id }, x));
    if (lichter.length || offen.length) { const was = [lichter.length ? `${lichter.length === 1 ? (lichter[0].attributes.friendly_name || 'Licht') + ' an' : lichter.length + ' Lichter an'}` : '', offen.length ? `${offen.map(x => x[1]).join(', ')} offen` : ''].filter(Boolean).join(' · ');
      // v1.47: welche Lampen? je Raum eine Zeile (Raum und Name wie in der Beleuchtungs-Karte)
      const raum = new Map(); lichter.forEach(x => { const [r, nm] = (BEL_LICHTER.get && BEL_LICHTER.get(x.entity_id)) || ['', '']; raum.set(r, [...(raum.get(r) || []), nm || x.attributes.friendly_name || 'Licht']); });
      const wo = [...[...raum].map(([r, L]) => (r ? r + ': ' : '') + L.join(', ')), offen.length && (lichter.length || offen.length > 1) ? `Offen: ${offen.map(x => x[1]).join(', ')}` : ''].filter(Boolean).join('\n');
      add({ p: 9, k: 'weg', z: ['Alle weg', lichter.length ? `${lichter.length} ${lichter.length > 1 ? 'Lichter' : 'Licht'}` + (offen.length ? ' + Fenster' : ' an') : offenKurz(offen), wo], a: heute() + Math.min(...pers.map(p => p.last_changed)).toString(), c: C.gelb, i: 'mdi:home-export-outline', kurz: lichter.length ? 'Licht' : 'Fenster', t: `Alle weg – ${was}`, s: 'niemand zu Hause',
        sheet: { t: 'Niemand zu Hause', p: `${was}.`, m: 'Personen · Beleuchtung · Fenster', b: lichter.length ? [['Licht aus', hh => { const ids = lichter.map(x => x.entity_id); if (window.__kopfInhalte && window.__kopfInhalte.lichtAus) window.__kopfInhalte.lichtAus(ids); return hh.callService('light', 'turn_off', { entity_id: ids }); }], ['Passt so']] : [['Ok']], ok: lichter.length ? 'Licht aus' : 'Ok' }, karte: lichter.length ? 'Licht' : 'Türen und Fenster' }); }
  }
  // 12 Frost heute Nacht (16–22 Uhr, erster Frost seit 3 Tagen)
  const tn = n(h, E.tiefNacht), lf = st(h, E.letzterFrost), lfAlt = !lf || isNaN(new Date(lf.state).getTime()) || Date.now() - new Date(lf.state).getTime() > 3 * 86400e3;
  if (std >= 16 && std < 22 && tn < 0 && lfAlt) add({ p: 12, k: 'frostnacht', z: ['Frost heute Nacht', `bis ${g1(tn)} °C`, 'Erster Frost seit Tagen.'], a: heute(), c: C.blau, i: 'mdi:snowflake-thermometer', kurz: `${f0(tn)}°`, t: `Frost heute Nacht · bis ${tn.toLocaleString('de-DE', { maximumFractionDigits: 1 })} °C`, s: 'erster Frost seit Tagen', sprung: 'Wetter' });
  // 12 Regenbogen (Sonne tief im Westen + Regen)
  const sun = st(h, E.sonne) || { attributes: {} }, el = sun.attributes.elevation, az = sun.attributes.azimuth;
  if (el > 3 && el < 40 && az > 180 && az < 300 && n(h, E.strahlung) > 250 && n(h, E.regenRate) > 0) add({ p: 12, k: 'regenbogen', z: ['Regenbogen?', 'Blick nach Osten', 'Sonne im Westen und Regen.'], a: heute() + Math.floor(std), c: C.wetter, i: 'mdi:weather-partly-rainy', kurz: 'Bogen', t: 'Regenbogen möglich', s: 'Sonne im Westen und Regen · Blick nach Osten', sprung: 'Wetter', dauer: 600 });
  return L.sort((a, b) => a.p - b.p);
}

const CSS_BANNER = `
:host{all:initial}
.b,.sh,.sp{pointer-events:auto}
.b.weg,.sp{pointer-events:none}
*{box-sizing:border-box}
.b{position:fixed;left:0;right:0;margin:0 auto;width:min(520px,calc(100vw - 20px));height:56px;z-index:9000;
 display:flex;align-items:center;gap:11px;padding:0 14px;border-radius:16px;cursor:pointer;overflow:hidden;touch-action:none;overscroll-behavior:contain;-webkit-user-select:none;user-select:none;
 font-family:-apple-system,BlinkMacSystemFont,system-ui,sans-serif;color:#fff;-webkit-tap-highlight-color:transparent;
 background:linear-gradient(90deg,color-mix(in srgb,var(--c) 26%,transparent) 0%,color-mix(in srgb,var(--c) 6%,transparent) 45%,transparent 75%),rgba(48,46,66,.58);
 -webkit-backdrop-filter:blur(18px) saturate(1.5);backdrop-filter:blur(18px) saturate(1.5);
 transition:left .5s cubic-bezier(.2,.9,.25,1),top .5s cubic-bezier(.2,.9,.25,1),width .45s cubic-bezier(.2,.9,.25,1),height .45s cubic-bezier(.2,.9,.25,1),border-radius .45s,padding .45s,transform .45s cubic-bezier(.2,.9,.25,1),opacity .3s}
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
.b.klein{width:118px;height:34px;border-radius:17px;padding:0 12px 0 10px;gap:6px;justify-content:flex-start}
.b.klein.mitbild{padding:0 13px 0 4px}
.b.klein .tx,.b.klein .go,.b.klein .f{display:none}
.b.klein .k{display:block}
.b.klein ha-icon.ic{--mdc-icon-size:17px}
.pic{width:44px;height:33px;border-radius:7px;object-fit:cover;flex:none;background:#222}
.b.klein .pic{width:26px;height:26px;border-radius:50%;order:-1}
.b.klein.mitbild ha-icon.ic{display:none}
.b.klein.rund{padding:0;gap:0}
.b.klein.rund .k{display:none}
.b.klein.oben{box-shadow:0 6px 16px rgba(0,0,0,.3)}
.b.klein.oben.st1{box-shadow:0 8px 0 -4px rgba(128,117,184,.78),0 6px 16px rgba(0,0,0,.3)}.b.klein.oben.st2{box-shadow:0 8px 0 -4px rgba(128,117,184,.78),0 15px 0 -8px rgba(100,89,152,.72),0 6px 16px rgba(0,0,0,.3)}
/* Breite Bildschirme (iPad, Desktop, ab 700 px): keine Dynamic Island, Personenbilder oben mittig –
   Banner mittig unter der Kopfleiste, Pille rechts neben den Personenbildern in der Kopfleiste */
.b.breit.oben{left:calc(50% - 260px);right:auto;margin:0;width:520px;top:calc(env(safe-area-inset-top,0px) + var(--header-height,56px) + 8px);
 transition:left .5s cubic-bezier(.2,.9,.25,1),top .5s cubic-bezier(.2,.9,.25,1),width .5s cubic-bezier(.2,.9,.25,1),height .5s cubic-bezier(.2,.9,.25,1),border-radius .45s,padding .45s,transform .45s cubic-bezier(.2,.9,.25,1),opacity .3s}
.b.breit.oben.klein{left:calc(50% + 78px);width:118px;top:calc(env(safe-area-inset-top,0px) + (var(--header-height,56px) - 34px) / 2)}
.b.breit.neu.oben{animation:breitRein .5s cubic-bezier(.2,.9,.25,1),glimmT .6s ease-out .2s}
@keyframes breitRein{0%{transform:translateY(-24px);opacity:0}100%{transform:none;opacity:1}}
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
 transform:translateY(calc(100% + 80px));visibility:hidden;transition:transform .38s cubic-bezier(.2,.9,.25,1),visibility 0s linear .38s}
.sh.on{transform:none;visibility:visible;transition:transform .38s cubic-bezier(.2,.9,.25,1)}
.grab{width:38px;height:5px;border-radius:3px;background:rgba(255,255,255,.3);margin:-6px auto 14px}
.kopf{display:flex;gap:12px;align-items:flex-start}
.kopf ha-icon{--mdc-icon-size:26px;color:var(--c);flex:none;margin-top:2px}
.kopf .t{font-size:17px}
.kopf p{margin:4px 0 0;font-size:14px;color:rgba(235,235,245,.8);line-height:1.4}
.kopf .s{margin-top:8px;white-space:normal}
.vid{margin-top:12px;border-radius:14px;overflow:hidden;aspect-ratio:16/9;background:#000}
.vid ha-camera-stream{display:block;width:100%;height:100%}
.vid{position:relative;aspect-ratio:auto!important;min-height:180px;background:#000}
.vid more-info-camera,.vid ha-camera-stream{display:block;width:100%}
.tb{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;background:rgba(255,69,58,.18);color:#ff453a;font-weight:600}
.tb ha-icon{--mdc-icon-size:20px;display:flex}
.tsl{position:relative;height:46px;border-radius:23px;background:rgba(255,69,58,.22);display:flex;align-items:center;justify-content:center;color:#ff453a;font-size:15px;font-weight:600;user-select:none;-webkit-user-select:none;touch-action:none;overflow:hidden}
.tsl .fl{position:absolute;left:0;top:0;bottom:0;border-radius:23px;background:rgba(255,69,58,.28);width:46px}
.tsl .tx{position:relative;padding-left:34px;transition:opacity .15s}
.tsl .kn{position:absolute;left:4px;top:4px;width:38px;height:38px;border-radius:50%;background:#ff453a;color:#fff;display:flex;align-items:center;justify-content:center;cursor:grab;z-index:1;touch-action:none}
.tsl .kn ha-icon{--mdc-icon-size:20px;display:flex}
.tsl.zur .kn,.tsl.zur .fl{transition:transform .25s,width .25s}
.tsl.ok{background:rgba(48,209,88,.2);color:#30d158}.tsl.ok .kn{background:#30d158}.tsl.ok .fl{background:rgba(48,209,88,.28)}
.btns{display:grid;gap:8px;margin-top:14px}
button{font:inherit;font-size:16px;border:0;border-radius:14px;min-height:46px;cursor:pointer;color:#fff;background:rgba(118,118,128,.3)}
button.pri{background:#30d158;color:#000;font-weight:600}
button.lnk{background:none;color:rgba(235,235,245,.6);min-height:38px;font-size:15px}
button:focus-visible{outline:2px solid #fff;outline-offset:2px}
@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
`;

class AkuthinweisCard extends HTMLElement {
  setConfig(c) { this._c = Object.assign({ position: 'oben', demo: false }, c || {}); this._pos = this._pos || this._c.position; this._render(); }
  set hass(h) {
    this._hass = h;
    if (this._c.demo) return;
    ECHT_NEU = () => this._pruefe();
    if (!this._seenGeladen) this._ladeSeen();
    if (Date.now() - (this._belT || 0) > 600e3) this._ladeLichter();
    const fd = h.states[E.feed] && h.states[E.feed].state, neu = fd !== this._fd; this._fd = fd;   // v1.26: neuer Kamera-Status sofort prüfen
    const jetzt = Date.now(); if (!neu && jetzt - (this._lp || 0) < 1500) { clearTimeout(this._tp); this._tp = setTimeout(() => this._pruefe(), 1600); return; }
    this._lp = jetzt; this._pruefe();
  }
  async _ladeLichter() { this._belT = Date.now();
    try { const cfg = await this._hass.connection.sendMessagePromise({ type: 'lovelace/config', url_path: 'lovelace' }); const set = new Map(); belSammeln(cfg, set); if (set.size) BEL_LICHTER = set; } catch (e) { this._belT = Date.now() - 540e3; } }
  // gesehen je Benutzer in den HA-Benutzerdaten (gilt auf allen Geräten dieses Benutzers)
  async _ladeSeen() { this._seenGeladen = true;
    try { const r = await this._hass.connection.sendMessagePromise({ type: 'frontend/get_user_data', key: 'akuthinweis_gesehen' }); const S = this._seen || {}, F = (r && r.value) || {}; for (const k of Object.keys(S)) if (!F[k] || (S[k].t || 0) >= (F[k].t || 0)) F[k] = S[k]; this._seen = F; } catch (e) { this._seen = this._seen || {}; }
    this._seenOk = true; this._pruefe(); }
  _speichereSeen() { const alt = Date.now() - 3 * 86400e3; for (const k of Object.keys(this._seen || {})) if ((this._seen[k].t || 0) < alt) delete this._seen[k];
    try { this._hass.connection.sendMessagePromise({ type: 'frontend/set_user_data', key: 'akuthinweis_gesehen', value: this._seen }); } catch (e) {} }
  _merke(m, mehr) { if (!m || !m.k) return; this._seen = this._seen || {}; this._seen[schluessel(m)] = { t: Date.now(), a: m.a, s: stufe(m) || undefined, ...(mehr || {}) }; if (!this._c.demo) this._speichereSeen(); }
  // v1.43: neu = zeigen und leuchten · leise = gesehen, aber noch offen · weg
  _status(m) {
    const st = stufe(m), sp = this._spaeter && this._spaeter.get(m.k + '|' + m.a); if (sp != null && !(st > sp)) return 'weg';
    const g = this._seen && this._seen[schluessel(m)]; if (!g) return 'neu';
    if (st && g.s && st > g.s) return 'neu';
    const gleich = g.a === m.a, ruhe = RUHE[m.k] ?? RUHE_STD, ruht = Date.now() - g.t <= (g.x ? Math.max(ruhe, 4) : ruhe) * 3600e3;
    if (!gleich && (!ruht || (m.k === 'tonne' && g.l))) return 'neu';
    if (g.l && ZU_TUN.has(m.k)) return g.e && Date.now() >= g.e ? 'neu' : 'leise';   // v1.54: bestaetigt, aber noch offen = Punkt in der Kapsel
    return 'weg';
  }
  _pruefe() {
    if (!this._hass || !this._b || this._c.demo || this._sh.classList.contains('on') || this._sperre) return;
    // v1.17: erst wenn die Gesehen-Liste geladen ist und die App ein paar Sekunden steht – sonst blitzten beim Öffnen schon gesehene/kurzzeitige Meldungen auf
    if (!this._seenOk) return;
    { const K = window.__kopfLeiste; if (K && K.frisch && !K.frisch()) { if (!this._frW) { this._frW = true; addEventListener('kopf-frisch', () => { this._frW = false; this._pruefe(); }, { once: true }); } return; } }   // v1.58: App wacht auf – alte Werte nicht auswerten
    const ruhe = (this._t0 || 0) + 3000 - Date.now(); if (ruhe > 0) { clearTimeout(this._tw); this._tw = setTimeout(() => this._pruefe(), ruhe + 50); return; }
    const K0 = window.__kopfLeiste, kapsel = !!(K0 && K0.nimmt && K0.nimmt() && K0.offen), Z = [];
    let A = [], B = []; try { liveMeldungen(this._hass).forEach(x => { if (kapsel && KURZ.has(x.k)) { Z.push(x); return; } const z = this._status(x); if (z === 'neu') A.push(x); else if (z === 'leise') B.push(x); }); } catch (e) { console.warn('akuthinweis', e); }
    // v1.42: iPhone – alles in die Kopf-Kapsel (kopf-leiste.js); jede Meldung muss 2 s anstehen, Person/Tier sofort
    const K = window.__kopfLeiste, inK = !!(K && K.nimmt && K.nimmt());
    if (inK) { if (this._akt) this._weg(); this._kand = null; const D = this._da || {}, jetzt = Date.now(), N = {}; let warten = false;
      A.forEach(x => { const q = x.k + '|' + x.a; N[q] = D[q] || jetzt; }); this._da = N;
      const L = A.filter(x => { const ok = x.kam || jetzt - N[x.k + '|' + x.a] >= 2000; if (!ok) warten = true; return ok; });
      if (warten) { clearTimeout(this._tw); this._tw = setTimeout(() => this._pruefe(), 2100); }
      K.hinweise(L.map(x => this._fuerKapsel(x)), this); if (K.offen) K.offen([...B.map(x => this._punkt(x)), ...Z.map(x => ({ ...this._punkt(x), still: false }))], this); return; }
    if (K && K.gilt && K.gilt() && Date.now() - (this._t0 || 0) < 8000) { clearTimeout(this._tw); this._tw = setTimeout(() => this._pruefe(), 1000); return; }   // Kopf-Kapsel baut sich noch auf
    if (K && K.hinweise) K.hinweise([], this); if (K && K.offen) K.offen([], this);
    const m = A[0] || null; this._mehr = A.length - 1; if (this._b) { this._b.classList.toggle('st1', this._mehr === 1); this._b.classList.toggle('st2', this._mehr > 1); }
    if (!m) { this._kand = null; if (this._akt) this._weg(); return; }
    const sig = m.k + '|' + m.t + '|' + m.s;
    if (this._akt && this._akt.k === m.k) { if (sig !== this._sig) { this._sig = sig; this._aktualisiere(m); } return; }
    // neue Meldung erst zeigen, wenn sie 2 s lang ansteht (kurze Ausreißer beim Verbinden blenden sonst ein und gleich wieder aus)
    const kk = m.k + '|' + m.a, sofort = /^(person|animal|tier|test)/.test(m.k);   // v1.19: Personen/Tiere ohne Wartezeit
    if (!sofort && (!this._kand || this._kand.k !== kk)) { this._kand = { k: kk, t: Date.now() }; clearTimeout(this._tw); this._tw = setTimeout(() => this._pruefe(), 2100); return; }
    if (!sofort && this._kand && Date.now() - this._kand.t < 2000) { clearTimeout(this._tw); this._tw = setTimeout(() => this._pruefe(), 2100 - (Date.now() - this._kand.t)); return; }
    this._sig = sig; this._zeig(m, true);
  }
  _fuerKapsel(m, leise) { const [t, s, rest] = zweizeilig(m), x = m.sheet, ziel = m.sprung || m.karte, er = ERINNERN[m.k], kn = leise ? [['Ausblenden', 'aus']] : x ? x.b.map((q, j) => [q[0], 'knopf', j]) : [['Gesehen', 'gesehen']];
    if (ziel && (leise || !x)) kn.push([ziel === 'abfall' ? 'Zum Kalender' : 'Zur Karte', 'karte']); if (!leise && !er) kn.push(['Später', 'spaeter']);
    return { id: m.k + '|' + m.a, c: m.c, i: m.i, t, s, p: rest, so: !leise && dringend(m), tun: TUN(m.k), leise: !!leise, liste: m.k === 'alarm', ziel: !!ziel, erinnern: er, kam: !!m.kam, bild: m.kam ? (spaeter) => this._erkannt(m, spaeter) : null, knoepfe: kn.map(([q, art, j]) => { const y = SYMBOL[q] || []; return [y[0] || q, art, j, y[1]]; }), tu: (art, j, letzter) => this._tuKapsel(m, art, j, letzter) }; }
  // v1.54: bestaetigt, aber noch nicht erledigt – kleiner Punkt, per Wischen nachsehen; aufgeklappt nur „Erinnern in“ und „Zur Karte“
  _punkt(m) { const [t, s, rest] = zweizeilig(m), er = ERINNERN[m.k], ziel = m.sprung || m.karte, el = (n, k, x) => { const e = document.createElement(n); if (k) e.className = k; if (x != null) e.textContent = x; return e; }, ic = (i) => { const e = document.createElement('ha-icon'); e.icon = i; return e; };
    return { id: 'offen:' + m.k, still: true, c: m.c, t, s, bk: m.i + m.c, kreis: true, tn: true, pk: [t, s, rest].join('|'), bild: () => ic(m.i), panel: er || ziel || rest ? (P, zu) => { if (rest) P.append(el('p', '', rest));
      if (er) { const z = el('div', 'er an'); z.append(el('span', '', 'Erinnern in')); er.forEach((q) => { const b = el('button', '', String(q)); b.setAttribute('aria-label', `In ${q} Minuten erinnern`); b.addEventListener('click', () => { this._tuKapsel(m, 'erinnern', q); zu(); }); z.append(b); }); z.append(el('span', '', 'Min.')); P.append(z); }
      if (ziel) { const z = el('div', 'bt'), b = el('button'), i = el('i'), y = SYMBOL[ziel === 'abfall' ? 'Zum Kalender' : 'Zur Karte']; i.append(ic(y[1])); b.append(i, el('span', '', y[0])); b.addEventListener('click', () => { zu(); this._tuKapsel(m, 'zeigen'); }); z.append(b); P.append(z); } } : undefined }; }
  _tuKapsel(m, art, j, letzter) {
    const danach = () => setTimeout(() => this._pruefe(), 60), gesehen = ZU_TUN.has(m.k) ? { l: 1, e: NOCHMAL.has(m.k) ? Date.now() + 30 * 60e3 : undefined } : {};
    if (art === 'zeigen') { this._springeLive({ sprung: m.sprung || m.karte }); return ''; }   // v1.47: nur hinspringen, Hinweis bleibt stehen
    if (art === 'kam') { this._stream(m); danach(); return ''; }
    if (art === 'spaeter') { (this._spaeter = this._spaeter || new Map()).set(m.k + '|' + m.a, stufe(m)); danach(); return 'Kommt später wieder'; }
    if (art === 'aus') { this._merke(m, { x: 1 }); danach(); return 'Ausgeblendet'; }
    if (art === 'erinnern') { this._merke(m, { l: 1, e: Date.now() + j * 60e3 }); danach(); return `Erinnert in ${j} Min.`; }
    const fest = art === 'knopf' && m.k === 'wasser' && j === 0;   // „Ist gewollt“ = ganz weg
    this._merke(m, fest ? { x: 1 } : gesehen); danach();
    if (art === 'karte') { this._springeLive({ sprung: m.sprung || m.karte }); return 'Gesehen'; }
    if (art !== 'knopf') return 'Gesehen';
    const f = m.sheet.b[j][1]; if (typeof f === 'function') { try { f(this._hass); } catch (e) { console.warn('akuthinweis', e); } }
    if (m.karte && letzter && !fest) this._springeLive({ sprung: m.karte });   // wie bisher nach dem Bestätigen zur Karte – nur wenn kein neuer Hinweis wartet
    return j === 0 && !fest && gesehen.e && typeof f !== 'function' ? 'Erinnert in 30 Min.' : j === 0 ? m.sheet.ok : 'Erledigt';
  }
  _aktualisiere(m) { this._akt = m; const b = this._b, t = b.querySelector('.t'), s = b.querySelector('.s'), k = b.querySelector('.k');
    b.style.setProperty('--c', m.c); if (t) t.textContent = m.t; if (s) s.textContent = m.s; if (k) k.textContent = m.kurz || ''; if (b.classList.contains('klein')) this._lage(true); }
  getCardSize() { return 6; }

  connectedCallback() {
    clearInterval(this._vpT); this._vpT = setInterval(() => this._vorratPflege(), 60e3); setTimeout(() => this._vorratPflege(), 6000);
    this._t0 = Date.now();
    if (!this._sicht) { this._sicht = () => { if (document.visibilityState !== 'visible') { this._wegSeit = Date.now(); return; } this._t0 = Date.now(); this._kand = null; if (this._wegSeit && Date.now() - this._wegSeit > 20e3 && this._spaeter) this._spaeter.clear(); this._wegSeit = 0; if (this._seenOk) this._ladeSeen(); }; document.addEventListener('visibilitychange', this._sicht); }
    if (!this._host) {
      this._host = document.createElement('div');
      this._host.setAttribute('data-akuthinweis', V);
      // oberste Ebene (Top Layer), damit nichts (z. B. Personen-Leiste) darüber liegt
      this._host.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;max-width:none;max-height:none;margin:0;padding:0;border:0;background:transparent;overflow:visible;pointer-events:none;z-index:2147483000';
      if ('popover' in HTMLElement.prototype) this._host.setAttribute('popover', 'manual');
      const r = this._host.attachShadow({ mode: 'open' });
      r.innerHTML = `<style>${CSS_BANNER}</style><div class="b weg"></div><div class="dim"></div><div class="sh"></div><div class="sp"></div>`;
      this._b = r.querySelector('.b'); this._dim = r.querySelector('.dim'); this._sh = r.querySelector('.sh'); this._sp = r.querySelector('.sp');
      this._b.addEventListener('click', () => { if (this._wisch) { this._wisch = false; return; } this._tap(); });
      // Wegwischen (oben nach oben, unten nach unten) = gesehen
      let y0 = null, x0 = null;
      this._b.addEventListener('touchmove', e => e.preventDefault(), { passive: false });
      this._b.addEventListener('pointerdown', e => { this._wisch = false; y0 = e.clientY; x0 = e.clientX; try { this._b.setPointerCapture(e.pointerId); } catch (_) {} this._b.style.transition = 'none'; });
      this._b.addEventListener('pointermove', e => { if (y0 === null) return; const dy = e.clientY - y0, dx = e.clientX - x0;
        if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 4) { this._b.style.transform = `translateX(${dx}px)`; this._b.style.opacity = String(Math.max(.3, 1 - Math.abs(dx) / 300)); return; }
        const r = this._pos === 'oben' ? Math.min(dy, 0) : Math.max(dy, 0); if (Math.abs(r) > 4) this._b.style.transform = `translateY(${r}px)`; });
      const los = e => { if (y0 === null) return; const dy = e.clientY - y0, dx = e.clientX - x0; y0 = null; this._b.style.transition = ''; this._b.style.transform = ''; this._b.style.opacity = '';
        if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy)) { this._wisch = true; this._verschiebe(dx > 0 ? 1 : -1); return; }   // seitlich = verschieben
        if ((this._pos === 'oben' && dy < -28) || (this._pos === 'unten' && dy > 28)) { this._wisch = true; if (this._pos === 'oben' && window.innerWidth >= 700) { clearTimeout(this._tk); this._klein(true); } else this._gesehenWeg(); } };
      this._b.addEventListener('pointerup', los); this._b.addEventListener('pointercancel', los);
      this._dim.addEventListener('click', () => { this._zu(); setTimeout(() => this._pruefe(), 500); });
    }
    document.body.appendChild(this._host);
    try { if (this._host.showPopover && !this._host.matches(':popover-open')) this._host.showPopover(); } catch (e) {}
    this._b.classList.remove('oben', 'unten'); this._b.classList.add(this._pos);
    this._breit();
    if (!this._resize) { this._resize = () => { this._breit(); this._pr = null; this._lage(this._b.classList.contains('klein')); }; window.addEventListener('resize', this._resize); }
    if (!this._c.demo && this._hass) setTimeout(() => this._pruefe(), 300);
  }
  _klein(on) { if (!this._b) return; if (on && this._pos === 'oben' && window.innerWidth < 700) on = false;   // iPhone: keine Pille, Banner bleibt groß
    this._b.classList.toggle('klein', on); this._lage(on); }
  // Lage oben: an den Personenbildern ausrichten (Banner unter der Kopfleiste; Pille iPad rechts, iPhone links daneben als rundes Icon)
  _personen() {
    const now = Date.now(); if (this._pr && now - this._prT < 2000) return this._pr;
    let el = this._prEl; if (!el || !el.isConnected) el = this._prEl = this._finde('personen-leiste-card');
    let r = null;
    if (el && el.shadowRoot) { const gk = el.shadowRoot.querySelector('.gk'), av = (gk ? [gk] : [...el.shadowRoot.querySelectorAll('.av')]).map(a => a.getBoundingClientRect()).filter(q => q.width);
      if (av.length) r = { left: Math.min(...av.map(q => q.left)), right: Math.max(...av.map(q => q.right)), top: Math.min(...av.map(q => q.top)), bottom: Math.max(...av.map(q => q.bottom)) }; }
    if (r && (r.bottom < 0 || r.top > 200)) r = null;   // Leiste nicht oben sichtbar
    this._pr = r; this._prT = now; return r;
  }
  _lage(klein) {
    const b = this._b; if (!b) return;
    const clear = () => { window.__akutPille = 0; for (const k of ['left', 'right', 'top', 'width', 'height', 'margin']) b.style[k] = ''; this._personenAus(false); };
    if (this._pos !== 'oben') { clear(); return; }
    const r = this._personen(); if (!r) { clear(); if (klein && b.classList.contains('breit')) b.style.width = this._pillW() + 'px'; return; }
    const vw = window.innerWidth, mitte = (r.top + r.bottom) / 2, breit = vw >= 700;
    let L, T, W, H;
    if (!klein) { W = Math.min(520, vw - 20); H = 56; L = (vw - W) / 2; T = r.bottom + 14; }
    else if (breit) { W = this._pillW(); H = 34; L = r.right + 10; T = mitte - 17; }
    else { W = Math.min(520, vw - 20); H = 56; L = (vw - W) / 2; T = r.bottom + 14; }   // iPhone: bleibt Banner
    window.__akutPille = klein && breit ? L + W : 0; window.dispatchEvent(new CustomEvent('personen-kapsel'));
    Object.assign(b.style, { left: L + 'px', right: 'auto', margin: '0', top: T + 'px', width: W + 'px', height: H + 'px' });
  }
  _pillW() {   // v1.31: Pille so breit wie Bild/Icon + Kurzwort (statt fest 118 px)
    const b = this._b, k = b.querySelector('.k'), txt = k ? k.textContent.trim() : '';
    const bild = b.classList.contains('mitbild'), links = bild ? 4 + 26 : 10 + 17, rechts = bild ? 13 : 12;   // v1.33: wie Variante G – Bild ganz links, Text direkt dahinter
    if (!txt) return links + rechts;
    const cv = this._cv || (this._cv = document.createElement('canvas').getContext('2d'));
    cv.font = '600 13px -apple-system,BlinkMacSystemFont,system-ui,sans-serif';
    return Math.ceil(links + 6 + cv.measureText(txt).width + rechts);
  }
  _personenAus(aus) {   // iPhone: Personenbilder ausblenden, solange die Pille an ihrer Stelle steht
    const el = this._prEl; if (!el) return;
    el.style.transition = 'opacity .35s ease'; el.style.opacity = aus ? '0' : ''; el.style.pointerEvents = aus ? 'none' : '';
  }
  _breit() { if (this._b) this._b.classList.toggle('breit', this._c.breit ?? window.innerWidth >= 700); }
  disconnectedCallback() { clearInterval(this._vpT); window.__akutPille = 0; if (window.__kopfLeiste && window.__kopfLeiste.hinweise) window.__kopfLeiste.hinweise([], this); if (window.__kopfLeiste && window.__kopfLeiste.offen) window.__kopfLeiste.offen([], this); if (this._sicht) { document.removeEventListener('visibilitychange', this._sicht); this._sicht = null; } this._personenAus(false); if (this._resize) { window.removeEventListener('resize', this._resize); this._resize = null; }
    this._uhren(); this._host && this._host.remove(); this._akt = null; this._sig = ''; if (this._b) this._b.classList.add('weg'); }
  _uhren() { clearTimeout(this._tt); clearTimeout(this._tk); clearTimeout(this._td); clearTimeout(this._ts); }

  _render() {
    if (!this.shadowRoot) this.attachShadow({ mode: 'open' });
    if (!this._c.demo) { this.shadowRoot.innerHTML = '<style>:host{display:block;height:0;overflow:hidden}</style>'; return; }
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
      if (b.dataset.k === 'rauch') { this._weg(); if (window.rauchWaechter) window.rauchWaechter.demo(); }
      else if (b.dataset.k) { const m = SZ.find(s => s.k === b.dataset.k), r = this._ruhe(m);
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
  // v1.46: Foto vom Moment der Erkennung (Automation „Kamera Erkennung Foto“, zwei Fotos im Abstand von 2 s); bis es da ist, das Livebild
  _erkannt(m, spaeter) {
    const M = this._fotos = this._fotos || new Map(), id = m.k + '|' + m.a, f = M.get(id); if (f && f.url) return f.url;
    if (f) f.cb = spaeter; else { const n = { cb: spaeter }; M.set(id, n); this._holFoto(m).then((u) => { if (u) { n.url = u; if (n.cb) n.cb(u); } else M.delete(id); }).catch(() => M.delete(id)); this._vorrat(m.kam).then((u) => { if (u && !n.url && n.cb) n.cb(u); }); if (M.size > 6) M.delete(M.keys().next().value); }
    const v = this._vorratAlt(m.kam); return v ? v + '#vor' : this._bildId(m.kam);
  }
  // v1.50: kleines Kamerabild auf Vorrat (Speicher + localStorage), damit der Kreis nie leer ist; aufgefrischt beim Start und alle 10 Min., solange die App sichtbar ist
  _vorratAlt(kam) { const V = window.__akutVorrat = window.__akutVorrat || {}; if (!V[kam]) try { V[kam] = JSON.parse(localStorage.getItem('akut:kam:' + kam) || 'null'); } catch (e) {} return V[kam] ? V[kam].u : ''; }
  async _vorrat(kam) { const V = window.__akutVorrat = window.__akutVorrat || {}, u = this._bildId(KLEIN[kam] || kam) || this._bildId(kam); if (!u) return '';
    try { const i = new Image(); i.src = u; await i.decode(); const c = document.createElement('canvas'), W = i.naturalWidth, H = i.naturalHeight, k = Math.min(W, H); c.width = c.height = 144; c.getContext('2d').drawImage(i, (W - k) / 2, (H - k) / 2, k, k, 0, 0, 144, 144); V[kam] = { u: c.toDataURL('image/jpeg', .8), t: Date.now() }; try { localStorage.setItem('akut:kam:' + kam, JSON.stringify(V[kam])); } catch (e) {} return V[kam].u; } catch (e) { return ''; } }
  _vorratPflege() { if (document.hidden || !this._hass || !this.isConnected) return; for (const kam of Object.keys(KLEIN)) { this._vorratAlt(kam); const v = (window.__akutVorrat || {})[kam]; if (duerfen(this._hass, KAMERA) && (!v || Date.now() - v.t > 10 * 60e3)) this._vorrat(kam); } }
  async _holFoto(m) {
    const [art, ort] = m.k.split('_'), basis = `media-source://media_source/local/kamera_ki/erkannt_${ort}_${art === 'person' ? 'person' : 'tier'}_`, ab = new Date(m.a).getTime() - 3000;
    const hol = async (nr) => { const r = await this._hass.callWS({ type: 'media_source/resolve_media', media_content_id: basis + nr + '.jpg', expires: 60 }), a = await fetch(r.url, { cache: 'no-store' }); if (!a.ok) return null;
      const t = Date.parse(a.headers.get('Last-Modified') || ''); if (!(t >= ab)) return null; const u = URL.createObjectURL(await a.blob()); try { const i = new Image(); i.src = u; await i.decode(); return i; } finally { URL.revokeObjectURL(u); } };
    for (let i = 0; i < 10; i++) { let b = null; try { b = await hol(2); } catch (e) {} if (b) { let a = null; try { a = await hol(1); } catch (e) {} return AUSSCHNITT(a || b, b, art !== 'person'); } if (Date.now() - ab > 60e3 && i > 1) break; await new Promise((r) => setTimeout(r, 1300)); }
    return null;
  }
  _bildId(id) { const so = this._hass && this._hass.states[id]; const u = so && so.attributes.entity_picture; return u ? u + (u.includes('?') ? '&' : '?') + 't=' + Date.now() : ''; }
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
    const pfeil = s.sheet || s.sprung || s.bild || s.kam;
    const bild = s.kam ? this._bildId(s.kam) : s.bild ? this._bild(s.bild) : '';
    b.style.setProperty('--c', s.c);
    b.classList.toggle('mitbild', !!bild);
    b.innerHTML = `<ha-icon class="ic" icon="${s.i}"></ha-icon><span class="k">${s.kurz || ''}</span><div class="tx"><div class="t">${s.t}</div><div class="s">${s.s}</div></div>${bild ? `<img class="pic" src="${bild}" alt="">` : ''}${pfeil ? `<ha-icon class="go" icon="${s.bild || s.kam ? 'mdi:play-circle-outline' : s.sprung ? 'mdi:arrow-top-right' : 'mdi:chevron-right'}"></ha-icon>` : ''}${s.frist ? `<span class="f" style="width:${s.frist}%"></span>` : ''}`;
    const x = b.querySelector('.x'); if (x) x.addEventListener('click', ev => { ev.stopPropagation(); this._gesehenWeg(); });
    b.classList.remove('weg', 'neu', 'klein'); void b.offsetWidth;
    if (neu) b.classList.add('neu');
    if (s.k && neu && !this._c.demo && window.innerWidth >= 700 && !dringend(s)) this._klein(true);   // v1.42: Unwichtiges gleich als Pille
    else { if (s.k) this._tk = setTimeout(() => this._klein(true), KLEIN_NACH); this._lage(false); }
    if (s.dauer) this._td = setTimeout(() => { if (!this._c.demo) this._merke(s); this._weg(); }, s.dauer * 1000);
  }
  _verschiebe(rich) {   // ausblenden bis zum nächsten Öffnen der App (nicht „gesehen“)
    const m = this._akt; if (!m || !m.k) { this._weg(); return; }
    (this._spaeter = this._spaeter || new Map()).set(m.k + '|' + m.a, stufe(m));
    const b = this._b; b.style.transition = 'transform .3s ease, opacity .3s ease'; b.style.transform = `translateX(${(rich || 1) * 120}%)`; b.style.opacity = '0';
    setTimeout(() => { b.style.transition = ''; b.style.transform = ''; b.style.opacity = ''; this._weg(); this._hinweis('Verschoben – kommt beim nächsten Öffnen wieder'); setTimeout(() => this._pruefe(), 400); }, 300);
  }
  _gesehenWeg() { if (this._c.demo) { if (this._akt) (this._seen = this._seen || {})[this._akt.k] = Date.now(); } else this._merke(this._akt); this._weg(); }
  _ruhe(s) { let t = this._seen && this._seen[s.k]; if (t && typeof t === 'object') t = t.t; if (!t) return 0; const h = RUHE[s.k] ?? RUHE_STD; const rest = t + h * 3600e3 - Date.now(); return rest > 0 ? rest : 0; }
  _hinweis(txt) { this._sp.innerHTML = `<ha-icon icon="mdi:bell-sleep-outline" style="color:#aeaeb2"></ha-icon>${txt}`; this._sp.classList.add('on'); clearTimeout(this._ts); this._ts = setTimeout(() => this._sp.classList.remove('on'), 2200); }
  _weg() { window.__akutPille = 0; this._personenAus(false); this._uhren(); this._akt = null; this._b && this._b.classList.add('weg'); this._zu(); }
  _tap() {
    const s = this._akt; if (!s) return;
    if (this._b.classList.contains('klein') && !(s.bild || s.kam)) {   // Pille → wieder groß (v1.24: bei Person/Tier öffnet auch die Pille direkt den Stream)
      this._klein(false); clearTimeout(this._tk);
      this._tk = setTimeout(() => this._klein(true), KLEIN_NACH);
      return;
    }
    if (s.bild || s.kam) { this._stream(s); return; }
    if (s.sprung) { this._springe(s); return; }
    if (!s.sheet) return;
    const x = s.sheet;
    this._sh.style.setProperty('--c', s.c);
    this._sh.innerHTML = `<div class="grab"></div><div class="kopf"><ha-icon icon="${s.i}"></ha-icon><div style="flex:1"><div class="t">${x.t}</div><p>${x.p}</p><div class="s">${x.m}</div></div></div>
      <div class="btns">${x.b.map((t, j) => `<button class="${j ? '' : 'pri'}" data-j="${j}">${Array.isArray(t) ? t[0] : t}</button>`).join('')}<button class="lnk" data-l="1">Später</button></div>`;
    this._sh.querySelectorAll('button').forEach(btn => btn.onclick = () => {
      if (btn.dataset.l) { this._zu(); this._verschiebe(1); return; }
      if (this._c.demo) (this._seen = this._seen || {})[s.k] = Date.now(); else this._merke(s);
      const knopf = x.b[+btn.dataset.j]; if (Array.isArray(knopf) && typeof knopf[1] === 'function') { try { knopf[1](this._hass); } catch (e) { console.warn('akuthinweis', e); } }
      const txt = +btn.dataset.j === 0 ? x.ok : 'Erledigt';
      if (s.karte) { this._zu(); this._springe({ k: s.k, sprung: s.karte, ok: txt }); return; }   // nach Bestätigen/Schalten automatisch zur Karte
      this._erledigt(txt);
    });
    this._dim.classList.add('on'); this._sh.classList.add('on');
    clearTimeout(this._tk);
  }
  _stream(s) {   // Person/Tier: Antippen öffnet das HA-Kamerafenster (wie „Vollbild“ der Kamerakarte, mit Gegensprechen) – gilt als gesehen
    if (this._c.demo) (this._seen = this._seen || {})[s.k] = Date.now(); else this._merke(s);
    const id = s.kam || this._kam(s.bild), hof = id === E.kamH;
    const vid = (VOLL[id] && this._hass.states[VOLL[id]]) ? VOLL[id] : id;
    this._weg();
    if (!vid || !this._hass.states[vid]) return;
    const ha = document.querySelector('home-assistant');
    // v1.24: Reste des Haustür-Knopfs aus einem früheren Fenster entfernen – sie blieben im HA-Kamerafenster hängen und das Fenster ging danach nicht mehr auf
    AkutTuer.aufraeumen();
    const auf = () => { const ev = new Event('hass-more-info', { bubbles: true, composed: true }); ev.detail = { entityId: vid }; (ha || document.body).dispatchEvent(ev); };
    auf();
    // v1.24: Fenster nach 1 s nicht offen → noch einmal öffnen
    clearTimeout(this._aufT); this._aufT = setTimeout(() => { const d = ha && ha.shadowRoot && ha.shadowRoot.querySelector('ha-more-info-dialog'); const id = d && (d.entityId ?? d._entityId); if (!d || (id !== undefined && id !== vid)) auf(); }, 1000);
    // v1.29: PTZ-Steuerkreuz (+ bei Hof Haustür) wie im Vollbild der Kamerakarte (window.kameraPtz); ohne Kamerakarte wie bisher nur die Haustür
    if (window.kameraPtz && window.kameraPtz.ins(this._hass, vid)) return;
    if (hof && this._hass.states[E.tuerAuf]) this._tuerInsFenster(vid);
  }
  // v1.14: Haustür-Regler direkt ins HA-Kamerafenster unter das Bild setzen (innerhalb des Dialogs, sonst wäre er nicht bedienbar)
  _tuerInsFenster(vid) {
    const ha = document.querySelector('home-assistant'); let n = 0;
    clearInterval(this._tfT);
    this._tfT = setInterval(() => {
      if (++n > 50) { clearInterval(this._tfT); return; }
      const d = ha && ha.shadowRoot && ha.shadowRoot.querySelector('ha-more-info-dialog'), sr = d && d.shadowRoot; if (!sr) return;
      // v1.20: direkt unter das Kamerabild (ha-camera-stream, tief in den Shadow-Roots des Fensters)
      const such = (r, tief) => { if (!r || tief > 8) return null; const f = r.querySelector && r.querySelector('ha-camera-stream'); if (f) return f; for (const e of r.querySelectorAll('*')) if (e.shadowRoot) { const x = such(e.shadowRoot, tief + 1); if (x) return x; } return null; };
      const alle = (r, tief, out) => { if (!r || tief > 8) return out; r.querySelectorAll('akut-tuer').forEach((x) => out.push(x)); for (const e of r.querySelectorAll('*')) if (e.shadowRoot) alle(e.shadowRoot, tief + 1, out); return out; };
      const cam = such(sr, 0);
      if (!cam) { if (n < 30) return; }   // bis 3 s auf das Bild warten, dann unten anhängen
      const info = sr.querySelector('ha-more-info-info');
      const ziel = cam ? cam.parentNode : (sr.querySelector('.content') || (info && info.parentElement)); if (!ziel || !ziel.isConnected) return;
      clearInterval(this._tfT);
      alle(sr, 0, []).forEach((x) => x.remove());
      const w = document.createElement('akut-tuer'); w.hass = this._hass; w.skript = E.tuerAuf; w.dialog = d; w.entity = vid;
      w.cam = cam; if (cam) cam.after(w); else ziel.appendChild(w);
      const weg = () => { w.remove(); window.removeEventListener('dialog-closed', weg); }; window.addEventListener('dialog-closed', weg);
    }, 100);
  }
  _springe(s) {
    if (this._c.demo) (this._seen = this._seen || {})[s.k] = Date.now(); else if (!s.ok) this._merke(this._akt && this._akt.k === s.k ? this._akt : s);
    this._weg();
    if (!this._c.demo) { this._springeLive(s); return; }
    this._sp.innerHTML = `<ha-icon icon="${s.ok ? 'mdi:check-circle' : 'mdi:arrow-top-right'}"></ha-icon>${s.ok ? s.ok + ' · ' : 'Gesehen · '}Sprung zu „${s.sprung}“`;
    this._sp.classList.add('on');
    this._ts = setTimeout(() => this._sp.classList.remove('on'), 2000);
  }
  _springeLive(s) {
    if (s.sprung === 'abfall') { if (window.adminFenster && window.adminFenster.oeffnen) window.adminFenster.oeffnen(this._hass, 'abfall'); }
    else this._zuKarte(s.sprung);
    if (s.ok) { this._sp.innerHTML = `<ha-icon icon="mdi:check-circle"></ha-icon>${s.ok}`; this._sp.classList.add('on'); clearTimeout(this._ts); this._ts = setTimeout(() => this._sp.classList.remove('on'), 1500); }
    setTimeout(() => this._pruefe(), 800);
  }
  // v1.56: direkt zur Karte; steht sie auf einer eigenen Seite (Enyaq), erst dorthin wechseln. Ist sie gerade ausgeblendet: zum Bereich
  _zuKarte(name) {
    const z = KARTEN[name]; if (!z) return false; const [tag, welche, bereich, seite] = z;
    const such = () => this._finde(tag, (e) => e.getClientRects().length > 0 && (!welche || e._b === welche || (e._c && (e._c.title === welche || e._c.bereich === welche))));
    const hin = (el) => { const ziel = (el.closest && this._karteVon(el)) || el; ziel.style.scrollMarginTop = (this._kopfUnten() + 8) + 'px'; ziel.scrollIntoView({ behavior: 'smooth', block: 'start' }); };   // Oberkante der Karte direkt unter der Kopfleiste
    const el = such(); if (el) { hin(el); return true; }
    if (seite) { const pfad = '/' + location.pathname.split('/')[1] + '/' + seite; if (location.pathname !== pfad) { history.pushState(null, '', pfad); window.dispatchEvent(new CustomEvent('location-changed', { detail: { replace: false } })); }
      let n = 0; const t = setInterval(() => { const e = such(); if (e) { clearInterval(t); setTimeout(() => { const x = such(); if (x) hin(x); }, 500); } else if (++n > 30) clearInterval(t); }, 200); return true; }
    const K = window.__kopfLeiste; return !!(bereich && K && K.geh && K.geh(bereich));
  }
  _kopfUnten() {   // Unterkante der Kopfleiste (HA-Header), sonst über die Personenbilder geschätzt
    const root = this._finde('hui-root'); const sr = root && root.shadowRoot;
    const kopf = sr && (sr.querySelector('.header') || sr.querySelector('app-header') || sr.querySelector('ha-top-app-bar-fixed') || sr.querySelector('.toolbar'));
    const r = kopf && kopf.getBoundingClientRect(); if (r && r.height > 20 && r.bottom < 260) return Math.round(r.bottom);
    const p = this._personen(); return p ? Math.round(p.bottom + 12) : 64;
  }
  _karteVon(el) {   // äußerer Karten-Rahmen (hui-card), damit auch der obere Rand sichtbar ist
    let x = el; for (let i = 0; i < 6 && x; i++) { if (x.localName === 'hui-card' || x.localName === 'hui-section') return x; x = x.parentNode && x.parentNode.host ? x.parentNode.host : x.parentElement || (x.getRootNode && x.getRootNode().host); }
    return null;
  }
  _finde(tag, passt) {   // Karte im Dashboard suchen (auch in Shadow-DOMs)
    if (!tag) return null; const start = document.querySelector('home-assistant'); if (!start) return null;
    const q = [start]; let i = 0;
    while (q.length && i++ < 6000) { const el = q.shift(); if (el.localName === tag && (!passt || passt(el))) return el;
      if (el.shadowRoot) q.push(...el.shadowRoot.children); q.push(...el.children); }
    return null;
  }
  _zu() { this._dim && this._dim.classList.remove('on'); if (this._sh) { this._sh.classList.remove('on'); const v = this._sh.querySelector('.vid'); if (v) setTimeout(() => { if (!this._sh.classList.contains('on')) v.remove(); }, 400); } }
  _erledigt(txt) {
    this._zu();
    this._zeig({ c: C.gruen, i: 'mdi:check-circle', t: 'Erledigt', s: txt }, false);
    this._akt = null;
    this._sperre = !this._c.demo;
    this._tt = setTimeout(() => { if (this._c.demo) this._zeig(SZ.find(s => s.k === 'wind'), true); else { this._sperre = false; this._weg(); this._pruefe(); } }, 1800);
  }
}
// ---------- v1.38: Rauchalarm über das ganze Dashboard (A2) ----------
// Eigenständig: liest hass direkt aus <home-assistant>, läuft deshalb auf jeder Ansicht und jedem Dashboard, unabhängig davon, ob dort eine akuthinweis-card steckt.
// Volle Fläche; „Verkleinern“ → Banner über den Karten. Jeder weitere Melder holt die volle Fläche zurück. Weg erst, wenn alle Melder wieder „off“ melden
// (fällt ein ausgelöster Melder aus – nicht verfügbar –, bleibt der Alarm stehen).
// Melder und Raumnamen kommen aus HA (Gruppe, sonst alle Sensoren der Klasse „smoke“) – keine Namen hier im öffentlichen Repo
const RAUCH_GRUPPE = 'binary_sensor.rauchmelder';
let RAUCH_L = [];
function rauchMelder(h) {
  const g = ((st(h, RAUCH_GRUPPE) || {}).attributes || {}).entity_id;
  const L = Array.isArray(g) && g.length ? g : Object.keys(h.states).filter((e) => e.startsWith('binary_sensor.') && (h.states[e].attributes || {}).device_class === 'smoke');
  if (L.length) RAUCH_L = L; return RAUCH_L;
}
const rauchName = (h, e) => (String(((st(h, e) || {}).attributes || {}).friendly_name || '').replace(/^Rauchmelder\s+|\s+(Smoke|Alarm)[ -]?Status$/gi, '').trim() || 'Rauchmelder').replace(/[<>&"]/g, '');
const CSS_RAUCH = `
:host{all:initial}
*{box-sizing:border-box}
.a{position:fixed;pointer-events:auto;overflow:hidden;color:#fff;font-family:-apple-system,BlinkMacSystemFont,system-ui,sans-serif;-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none;touch-action:none;overscroll-behavior:contain}
.a::before{content:'';position:absolute;inset:0;background:#ff453a;opacity:0;animation:puls 1.4s ease-in-out infinite;pointer-events:none}
@keyframes puls{50%{opacity:.24}}
.in{position:relative}
.i{display:grid;place-items:center;background:#ff453a;color:#000;flex:none}
.i ha-icon{display:flex}
.t{font-weight:600;color:#ff7b73;line-height:1.25}
.s{color:#ffd0cc;line-height:1.4;font-variant-numeric:tabular-nums}
.r{display:flex;flex-wrap:wrap;gap:6px}
.r span{background:rgba(255,69,58,.38);font-weight:600}
button{font:inherit;color:#fff;border:0;cursor:pointer;background:rgba(118,118,128,.55)}
button:focus-visible,.klein:focus-visible{outline:2px solid #fff;outline-offset:2px}
.gross{inset:0;background:rgba(50,20,24,.96);display:flex;overflow:auto;padding:calc(env(safe-area-inset-top,0px) + 20px) 20px calc(env(safe-area-inset-bottom,0px) + 20px)}
.gross .in{margin:auto;max-width:620px;display:flex;flex-direction:column;align-items:center;text-align:center}
.gross .i{width:112px;height:112px;border-radius:30px;margin-bottom:26px}
.gross .i ha-icon{--mdc-icon-size:66px}
.gross .t{font-size:30px}
.gross .s{font-size:17px;margin-top:8px}
.gross .r{justify-content:center;margin-top:20px;gap:8px}
.gross .r span{font-size:20px;padding:7px 16px;border-radius:18px}
.gross button{margin-top:40px;font-size:17px;min-height:50px;padding:0 30px;border-radius:25px}
.klein{border-radius:18px;border:1px solid rgba(255,69,58,.8);background:rgba(58,28,33,.96);box-shadow:0 10px 28px rgba(0,0,0,.4);padding:11px 14px;cursor:pointer}
.klein .in{display:flex;gap:12px;align-items:center}
.klein .i{width:44px;height:44px;border-radius:12px}
.klein .i ha-icon{--mdc-icon-size:27px}
.klein .t{font-size:16px}
.klein .s{font-size:12px;margin-top:1px}
.klein .r{margin-top:6px}
.klein .r span{font-size:12px;padding:2px 9px;border-radius:10px}
.klein button{display:none}
@media (max-height:480px){.gross .i{width:64px;height:64px;border-radius:18px;margin-bottom:10px}.gross .i ha-icon{--mdc-icon-size:38px}.gross .t{font-size:24px}.gross .r{margin-top:10px}.gross button{margin-top:14px}}
@media (prefers-reduced-motion:reduce){.a::before{animation:none;opacity:.12}}
`;
class RauchWaechter {
  constructor() { this.an = new Set(); this.klein = false; this.sig = ''; this.hilf = Object.create(AkuthinweisCard.prototype);
    this.tick = this.tick.bind(this); setInterval(this.tick, 1000);
    document.addEventListener('visibilitychange', this.tick); window.addEventListener('resize', () => this.lage()); this.tick(); }
  hass() { const ha = document.querySelector('home-assistant'); return ha && ha.hass; }
  tick() { try { this.pruefe(); } catch (e) { console.warn('rauchalarm', e); } }
  pruefe() {
    const h = this.hass(); if (!h || !h.states) return;
    let neu = false;
    for (const e of rauchMelder(h)) { const z = v(h, e); if (z === 'on') { if (!this.an.has(e)) { this.an.add(e); neu = true; } } else if (z === 'off') this.an.delete(e); }
    if (this.an.size) this.sim = null;
    if (this.sim && Date.now() > this.sim.bis) this.sim = null;
    if (!this.an.size && !this.sim) { if (this.host) this.weg(); return; }
    if (neu) this.klein = false;
    const liste = this.an.size ? [...this.an] : [];
    const raeume = this.sim ? this.sim.raeume : liste.map((e) => rauchName(h, e));
    let ab = this.sim ? this.sim.t : Infinity;
    for (const e of liste) { if (v(h, e) !== 'on') continue; const t = echtMs(h, e); ab = Math.min(ab, t === null ? Date.parse(lc(h, e)) : t); }
    if (isFinite(ab)) this.ab = ab;
    const tz = v(h, Object.keys(h.states).find((e) => e.startsWith('lock.'))), tuer = this.sim ? '' : ['unlocked', 'open'].includes(tz) ? 'Haustür aufgeschlossen' : tz === 'unlocking' ? 'Haustür wird aufgeschlossen' : ['locked', 'locking', 'jammed'].includes(tz) ? 'Haustür von Hand aufschließen' : '';
    // Offenes HA-Fenster (modal) sperrt alles dahinter – dann nur Banner, volle Fläche kommt nach dem Schließen
    this.zeig({ raeume, text: [this.sim ? 'Simulation' : '', this.ab ? `seit ${uhr(this.ab)} Uhr` : '', tuer].filter(Boolean).join(' · '), klein: this.klein || this.modal(), neu });
  }
  modal() {
    const ha = document.querySelector('home-assistant'), sr = ha && ha.shadowRoot; if (!sr) return false;
    const q = [...sr.children].filter((x) => x.localName !== 'home-assistant-main'); let i = 0;
    while (q.length && i++ < 1500) { const el = q.shift(); if (el.localName === 'dialog' && el.matches(':modal')) return true; if (el.shadowRoot) q.push(...el.shadowRoot.children); q.push(...el.children); }
    return false;
  }
  zeig(m) {
    if (!this.host) { const d = this.host = document.createElement('div'); d.setAttribute('data-rauchalarm', V);
      d.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;max-width:none;max-height:none;margin:0;padding:0;border:0;background:transparent;overflow:visible;pointer-events:none;z-index:2147483600';
      if ('popover' in HTMLElement.prototype) d.setAttribute('popover', 'manual');
      d.attachShadow({ mode: 'open' }).innerHTML = `<style>${CSS_RAUCH}</style><div class="a" role="alert"></div>`;
      this.el = d.shadowRoot.querySelector('.a'); document.body.appendChild(d); this.sig = ''; this.war = null;
      this.el.addEventListener('click', (e) => { if (e.target.closest('button')) { this.klein = true; this.tick(); } else if (this.el.classList.contains('klein')) this.tipp(); });
      this.el.addEventListener('keydown', (e) => { if ((e.key === 'Enter' || e.key === ' ') && e.target === this.el) { e.preventDefault(); this.tipp(); } }); }
    document.querySelectorAll('[data-akuthinweis]').forEach((x) => { x.style.visibility = 'hidden'; });   // andere Meldungen warten
    const sig = m.raeume.join() + '|' + m.text;
    if (sig !== this.sig) { this.sig = sig;
      this.el.innerHTML = `<div class="in"><div class="i"><ha-icon icon="phu:smoke-detector"></ha-icon></div><div><div class="t">Rauchmelder ausgelöst!</div><div class="s">${m.text}</div><div class="r">${m.raeume.map((x) => `<span>${x}</span>`).join('')}</div></div><button type="button">Verkleinern</button></div>`; }
    if (m.klein !== this.war || m.neu) { this.war = m.klein; this.el.className = 'a ' + (m.klein ? 'klein' : 'gross'); this.el.tabIndex = m.klein ? 0 : -1;
      try { if (this.host.matches(':popover-open')) this.host.hidePopover(); this.host.showPopover(); } catch (e) { /* ohne Popover reicht z-index */ } }
    this.lage();
  }
  lage() {
    if (!this.el) return; const s = this.el.style;
    if (!this.war) { s.left = s.top = s.width = ''; return; }
    const w = Math.min(560, window.innerWidth - 20), p = this.hilf._personen();
    Object.assign(s, { width: w + 'px', left: (window.innerWidth - w) / 2 + 'px', top: (p ? p.bottom + 14 : this.hilf._kopfUnten() + 8) + 'px' });
  }
  tipp() {   // Banner antippen: zum roten Kasten unter „Sicherheit“; gibt es ihn hier nicht, wieder volle Fläche
    if (this.sim) { this.sim = null; this.tick(); return; }
    const el = this.hilf._finde('rauchmelder-alarm-card');
    if (el && el.getBoundingClientRect().height > 0) { const z = this.hilf._karteVon(el) || el; z.style.scrollMarginTop = (this.el.getBoundingClientRect().bottom + 10) + 'px'; z.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
    this.klein = false; this.tick();
  }
  demo() { this.klein = false; this.sim = { raeume: ['Raum 1', 'Raum 2'], t: Date.now(), bis: Date.now() + 60e3 }; this.tick(); }
  weg() { this.host.remove(); this.host = this.el = null; this.ab = 0; this.klein = false; document.querySelectorAll('[data-akuthinweis]').forEach((x) => { x.style.visibility = ''; }); }
}
// v1.14: Haustür-Regler fürs HA-Kamerafenster – erst „Haustür öffnen“ tippen, dann roter Schieberegler (ganz nach rechts = öffnen)
class AkutTuer extends HTMLElement {
  static alle = new Set();
  connectedCallback() {
    if (this._r) return; const r = this._r = this.attachShadow({ mode: 'open' });
    r.innerHTML = `<style>
:host{display:block;padding:12px 16px}
button{font:inherit;width:100%;height:52px;border:0;border-radius:26px;background:rgba(255,69,58,.18);color:#ff453a;font-size:16px;font-weight:600;display:flex;align-items:center;justify-content:center;gap:8px;cursor:pointer}
button ha-icon{--mdc-icon-size:22px;display:flex}
.sl{position:relative;height:56px;border-radius:28px;background:rgba(255,69,58,.2);overflow:hidden;user-select:none;-webkit-user-select:none;touch-action:none}
.fl{position:absolute;left:0;top:0;bottom:0;width:56px;border-radius:28px;background:rgba(255,69,58,.32)}
.tx{position:absolute;top:0;bottom:0;left:60px;right:16px;display:flex;align-items:center;justify-content:center;font-size:16px;font-weight:600;white-space:nowrap;
  background:linear-gradient(90deg,rgba(255,69,58,.55) 0%,rgba(255,69,58,.55) 40%,#ffc2bd 50%,rgba(255,69,58,.55) 60%,rgba(255,69,58,.55) 100%);background-size:250% 100%;-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;color:#ff453a;animation:gl 2.4s linear infinite;transition:opacity .15s}
@keyframes gl{from{background-position:100% 0}to{background-position:-50% 0}}
.kn{position:absolute;left:4px;top:4px;width:48px;height:48px;border-radius:50%;background:#ff453a;color:#fff;display:flex;align-items:center;justify-content:center;cursor:grab;z-index:1;box-shadow:0 2px 8px rgba(0,0,0,.35);touch-action:none}
.kn ha-icon{--mdc-icon-size:22px;display:flex}
.zur .kn,.zur .fl{transition:transform .3s cubic-bezier(.3,1.4,.5,1),width .3s}
.ok{background:rgba(48,209,88,.2)} .ok .kn{background:#30d158} .ok .fl{background:rgba(48,209,88,.3)} .ok .tx{animation:none;background:none;-webkit-text-fill-color:#30d158;color:#30d158}
/* v1.25: über dem Bild – dunkles Glas, damit es auf hellem Kamerabild lesbar bleibt */
:host(.ueber) button,:host(.ueber) .sl{background:rgba(28,28,30,.62);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px)}
:host(.ueber) .sl.ok{background:rgba(28,48,34,.7)}
@media (prefers-reduced-motion:reduce){.tx{animation:none}}
</style><div id="w"></div>`;
    this._knopf();
    AkutTuer.alle.add(this);
    // v1.24: weg, sobald das Fenster zu ist (entityId leer) oder eine andere Entität zeigt – nicht im HA-Fenster hängen bleiben
    this._chk = setInterval(() => { const d = this.dialog, id = d && (d.entityId ?? d._entityId);
      // v1.25: HA baut das Kamerabild manchmal neu auf (z. B. Wechsel auf Live-Stream) – dann an das neue Bild hängen statt zu verschwinden
      if (d && d.isConnected && this.cam && !this.cam.isConnected && (!id || id === this.entity)) { const nc = AkutTuer.findeCam(d.shadowRoot, 0); if (nc && nc !== this.cam) { this.cam = nc; this._sig = null; this._dx = 0; this._dy = 0; this.style.transform = ''; nc.after(this); return; } }
      if (!d || !d.isConnected || (this.cam && !this.cam.isConnected) || id === null || id === '' || (id && this.entity && id !== this.entity)) { this.remove(); return; } this._lage(); }, 300);
    this._lage();
  }
  disconnectedCallback() { clearInterval(this._chk); clearTimeout(this._t); AkutTuer.alle.delete(this); }
  static findeCam(r, t) { if (!r || t > 8) return null; const f = r.querySelector && r.querySelector('ha-camera-stream'); if (f) return f; for (const e of r.querySelectorAll('*')) if (e.shadowRoot) { const x = AkutTuer.findeCam(e.shadowRoot, t + 1); if (x) return x; } return null; }
  static aufraeumen() { AkutTuer.alle.forEach((x) => { try { x.remove(); } catch (e) {} }); AkutTuer.alle.clear(); }
  // v1.22: Das HA-Kamerabild füllt auf dem iPhone die ganze Höhe (Video mittig mit schwarzen Rändern) – Knopf genau an die Unterkante des sichtbaren Bildes setzen
  _lage() {
    const cam = this.cam; if (!cam || !cam.isConnected) return;
    const such = (r, t) => { if (!r || t > 6) return null; const v = r.querySelector && r.querySelector('video, img'); if (v) return v; for (const e of r.querySelectorAll('*')) if (e.shadowRoot) { const x = such(e.shadowRoot, t + 1); if (x) return x; } return null; };
    const v = such(cam.shadowRoot, 0) || such(cam, 0);
    const vw = v && (v.videoWidth || v.naturalWidth), vh = v && (v.videoHeight || v.naturalHeight);
    const r = (v && vw ? v : cam).getBoundingClientRect(); if (!r.height) return;
    const ar = vw && vh ? vw / vh : 16 / 9;   // ohne Videogröße: 16:9 annehmen
    const sk = Math.min(r.width / ar, r.height), h = sk, b = sk * ar;
    // v1.25: Kein schwarzer Rand unter dem Bild (iPad/Desktop: Fenster so hoch wie das Bild) → Knopf liegt unten IM Bild (sonst war er abgeschnitten bzw. unsichtbar)
    const rand = (r.height - h) / 2, ueber = rand < 80;
    const unten = r.top + rand + h - (ueber ? (this.getBoundingClientRect().height || 80) : 0), links = r.left + (r.width - b) / 2;
    this.classList.toggle('ueber', ueber);
    // v1.23: per Verschiebung (transform) statt absolut – unabhängig davon, wie HA das Fenster aufbaut
    const me = this.getBoundingClientRect(), dy0 = this._dy || 0, basis = me.top - dy0, basisL = me.left - (this._dx || 0);
    let dy = Math.round(unten - basis), dx = Math.round(links - basisL), wid = Math.round(b);
    if (Math.abs(dy) < 4 && Math.abs(dx) < 4) { dy = 0; dx = 0; }
    const sig = dy + '|' + dx + '|' + wid + '|' + ueber; if (sig === this._sig) return; this._sig = sig; this._dy = dy; this._dx = dx;
    this.style.transform = dy || dx ? `translate(${dx}px,${dy}px)` : ''; this.style.position = 'relative'; this.style.zIndex = '5';
    this.style.width = (dy || dx) ? wid + 'px' : ''; this.style.boxSizing = 'border-box';
  }
  _knopf() { const w = this._r.getElementById('w'); w.innerHTML = '<button><ha-icon icon="phu:panel-glass-door-4-locked"></ha-icon>Haustür öffnen</button>'; w.firstChild.onclick = () => this._regler(); }
  _regler() {
    const w = this._r.getElementById('w');
    w.innerHTML = '<div class="sl"><i class="fl"></i><span class="kn"><ha-icon icon="mdi:chevron-double-right"></ha-icon></span><span class="tx">Wischen: Haustür öffnen</span></div>';
    window.dispatchEvent(new CustomEvent('haptic', { detail: 'light' }));
    const sl = w.firstChild, kn = sl.querySelector('.kn'), fl = sl.querySelector('.fl'), tx = sl.querySelector('.tx'); let x0 = null, dx = 0, max = 0;
    const set = (v) => { kn.style.transform = `translateX(${v}px)`; fl.style.width = (56 + v) + 'px'; tx.style.opacity = String(Math.max(0, 1 - v / (max * 0.5 || 1))); };
    const zurueck = (ms) => { clearTimeout(this._t); this._t = setTimeout(() => { if (this.isConnected && !sl.classList.contains('ok')) this._knopf(); }, ms); };
    zurueck(8000);
    kn.addEventListener('pointerdown', (e) => { if (sl.classList.contains('ok')) return; x0 = e.clientX; max = sl.clientWidth - 56; sl.classList.remove('zur'); kn.setPointerCapture(e.pointerId); clearTimeout(this._t); e.stopPropagation(); });
    kn.addEventListener('pointermove', (e) => { if (x0 == null) return; e.stopPropagation(); dx = Math.max(0, Math.min(max, e.clientX - x0)); set(dx); });
    const end = (e) => { if (x0 == null) return; x0 = null; if (e) e.stopPropagation();
      if (dx >= max * 0.9) { set(max); sl.classList.add('ok'); kn.innerHTML = '<ha-icon icon="mdi:check"></ha-icon>'; tx.style.left = '16px'; tx.style.right = '60px'; tx.textContent = 'Haustür geöffnet'; tx.style.opacity = '1';
        this.hass.callService('script', 'turn_on', { entity_id: this.skript }); window.dispatchEvent(new CustomEvent('haptic', { detail: 'success' }));
        clearTimeout(this._t); this._t = setTimeout(() => { if (this.isConnected) this._knopf(); }, 5000); }
      else { sl.classList.add('zur'); set(0); zurueck(8000); } dx = 0; };
    kn.addEventListener('pointerup', end); kn.addEventListener('pointercancel', end);
    ['click', 'touchstart', 'touchmove'].forEach((t) => kn.addEventListener(t, (e) => e.stopPropagation(), { passive: true }));
  }
}
if (!customElements.get('akut-tuer')) customElements.define('akut-tuer', AkutTuer);
if (!customElements.get('akuthinweis-card')) customElements.define('akuthinweis-card', AkuthinweisCard);
window.kartenSprung = (name) => { try { return Object.create(AkuthinweisCard.prototype)._zuKarte(name); } catch (e) { console.warn('akuthinweis', e); return false; } };   // auch fuer kopf-inhalte.js
if (!window.rauchWaechter) window.rauchWaechter = new RauchWaechter();
window.customCards = window.customCards || [];
window.customCards.push({ type: 'akuthinweis-card', name: 'Akuthinweis', description: 'Akuthinweis-Banner oben/unten mit Entscheidungs-Sheet' });
})();
