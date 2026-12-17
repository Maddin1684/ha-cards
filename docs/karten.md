# Eigene Karten

Ressource in HA jeweils `/local/cards/<datei>?v=<version>` (Radar: `/local/leaflet/…`). Aktuelle Version steht oben in jeder Datei.

## Wetter

| Datei | Inhalt |
|---|---|
| `elmo-wetter-card.js` | ELMO-Wetterkarte Desktop (Haus mit Wetter-Effekten, Studio); Option `gross: 1.35` vergrößert das Haus, Begrüßung dann 14 px, Wettertext 12 px wie in den Karten, Kopfzeile (ELMO, Uhr) wächst mit (ELMO über zwei Spalten) |
| `elmo-wetter-ipad.js` | ELMO-Wetterkarte iPad (kleinere Effektgrößen) |
| `elmo-frost-fx.js` | Eisblumen/Frost-Effekte über dem Frost-Hausbild |
| `elmo-sonne-visuell.js` | Sonnen-Visualisierung, Jetzt-, Feedback- und Klapp-Karte |
| `elmo-sonnen-cam-card.js` | Wetter-Kamera (früher Sonnen-Kamera): Himmel-Runden (Giebel, Schlüchtern, Kohlewald, Hof) und Niederschlag-Checks (nachts/bei Niederschlag) |
| `elmo-kalibrierung-card.js` | Kalibrierung Sonnenklassifikation (Admin) |
| `elmo-preload.js` | Vorladen, Höhen- und Symbol-Gedächtnis gegen Springen |
| `../leaflet/elmo-radar-card.js` | eigene Radarkarte (Leaflet 1.9.4) |
| `wetter-karte-card.js` | Wetter-Vorhersage (Weather Fusion AI), Ausblick, Hinweise |
| `wetterstation-card.js` | stillgelegt 10.12.2026 (nicht mehr als Ressource geladen) – abgelöst durch `wetterstation-liste-card.js` |
| `wetterstation-liste-card.js` | Wetterstation als Liste (Regen je Stunde u. a.); „Sonne“ aufgeklappt = Sonnenbahn auf dem Gelände (Blick Süd, gleiche Bergkante/Orte wie „Himmel“ unter „Mond“), Himmel leuchtet je Phase, darunter Zeitstrahl Morgens/Abends |
| `wind-kompass-card.js` | Windrose, Böen, Zusammenfassung |
| `luftqualitaet-card.js` | Raumluft (CO₂, Luftentfeuchter-Tank) |
| `warnung-ticker-card.js` | Warnungs-Laufband (DWD inkl. Vorabinformationen, NINA, Feuerwehr-Einsatz); alle Meldungen auf einem durchgehenden Band (CSS-Animation, einmal gezeichnet), gleiches Tempo 150 px/s (Option `speed`), Texte höchstens alle 5 Min. neu; Symbol wechselt weich (aus-/einblenden mit leichtem Zoom); ab Stufe 3 glimmt hinter der Symbol-Kachel einmal ein weicher Schein in Stufenfarbe nach außen (1,8 s) |

## Haus

| Datei | Inhalt |
|---|---|
| `tuer-kopf-card.js` | Kopfbereich: Türen, Akuthinweise, Abfall; enthält auch `zeitplan-row` (Zirkulation mit Lernplan, Aufklapper inkl. „Zuletzt gelernt“ = Vergleich mit dem vorherigen Plan aus dem Verlauf; Urlaub weg/zu Hause mit von–bis, nur Admin bearbeitet; Home-Office-Tag = von HA um 9 Uhr für heute eingetragenes „zu Hause“, angezeigt als „Home Office · Tag zu Hause“) |
| `schnellwahl-card.js` | Daumen-Kapsel mit Bereichs-Raster (Übersicht) |
| `alarm-kompakt-card.js` | Alarmanlage kompakt |
| `beleuchtung-card.js` | Licht nach Räumen. Lampen-Optionen: `farbe_auswahl` (input_select, z. B. IR-Wohnwand) zeigt eingeschaltet eine Farbpunkt-Leiste statt Helligkeit (`farben` überschreibt Punktfarben); `show_brightness_control: false` blendet Helligkeit aus; `menu: [{name, service, data, stil}]` – Tippen auf den Namen klappt Pillen darunter auf (LED Kerzen: An/Aus/Flackern, sendet auch bei falschem Status erneut). IR-Geräte (Kerzen, Wohnwand) laufen über `script.ir_senden` (beide Zigbee-IR-Sender, Codes im Skript) |
| `rollo-kopf-card.js` | Rollläden |
| `sauger-karte-card.js` | Saugroboter mit Karte, Fahrspur, Hindernisfotos; gesicherte Hindernisse in `sensor.sauger_hindernisse_liste_<etage>` (Paket `sauger_hindernisse`, unbegrenzt), Rückfall `input_text.sauger_hindernisse_<etage>` + `_2`/`_3`/`_4` (Automation „Sauger Karte – Reinigung sichern“) |
| `waschmaschine-plan-card.js` | Waschmaschine planen (Miele MobileStart) |
| `sauna-card.js` | Sauna: Gänge, Aufgüsse, Temperatur. Temperaturkurve kompakt (seit 13.12.2026, Variante E): Gänge rot auf der Linie + zart hinterlegt, Höchstwert je fertigem Gang als rote Pille auf der Kurve, Aufheizen orange, Ziellinie gestrichelt. Aktueller Aufguss im eigenen Bereich „Aufguss“ als Zeile mit Vorschaubild 3:2 (volles Foto, nicht beschnitten), Antippen öffnet das Aufguss-Fenster. Aufguss-Zähler je Jahr (seit 13.12.2026): Automation „Sauna Aufguss zählen“ zählt den gewählten Aufguss einmal pro Saunatag, wenn die Sauna ≥ 80 °C hatte und der Aufguss danach 10 min gewählt blieb; gespeichert in der Beschreibung des Eintrags in `todo.sauna_aufgusse` (`z` = {Jahr: Anzahl}, `zl` = zuletzt gezählt). Karte: „2026: 7× · insgesamt 23 Aufgüsse“; Fenster: Zahl + Balken je Aufguss, Filter „Häufig“, oben „Kein Aufguss“. Seit 13.12.2026 außerdem: Gang-Timer als Ring (Ziel immer 15 min; Gang rot mit Sauna-Person, Abkühlpause als Stoppuhr: voller blauer Ring (ruhig), Glas-Symbol füllt sich, Zeit zählt hoch; im Gang glüht die Sauna-Person leicht; Balken je Gang, laufender füllt sich sekundengenau); Saison-Monatsbalken antippbar (Saunatage mit Datum/Höchstwert), Rekord mit Datum; Ablauf-Abschnitte antippbar (Zeit, Dauer, max. °C je Gang); „bald nachlegen“ nicht während eines Gangs und 8 min danach; Saunatage-Zahl aus der Statistik (Tageshöchstwert ≥ 60 °C), nicht aus `counter.uber20`; nach dem Saunieren (Gänge heute, Session aus) erscheint „Rückblick“ auf heute, aufgeklappt; Sauna-Tagebuch `todo.sauna_tagebuch` (local_todo; Titel = Datum JJJJ-MM-TT, Beschreibung `Ablauf|Gänge|Aufgüsse (alle gezählten des Tages, Komma)|Saunazeit` von Automation „Sauna Tagebuch schreiben“ – 5 min nach Session-Ende und 23:50; die Karte ergänzt JSON mit Kurve `k` = 5-Minuten-Werte, sobald die Sauna < 45 °C ist bzw. für frühere Tage innerhalb von 10 Tagen) – Rückblick liest daraus, Saunatage in der Monatsinfo antippen öffnet den Rückblick dieses Tages (Monatsinfo nennt den Aufguss je Tag, Rückblick zeigt alle Aufgüsse als Bild-Chips); Demo erfindet ein Tagebuch für alle echten Saunatage; Option `demo: true` (Test-Ansicht) spielt alle Zustände mit erfundenen Werten durch; „Rückblick“ (an allen Tagen so benannt) auf die letzte Sauna, wenn heute keine war – dann unten direkt über „Saison“; am Saunatag nach dem Saunieren unter „Jetzt“ (Kurve aus der Langzeitstatistik, Ablauf/Gänge/Aufguss/Saunazeit aus `input_text.sauna_letzte_session` = Datum|Ablauf|Gänge|Aufguss|Saunazeit, geschrieben von Automation „Sauna letzte Session merken“); Saunatage aufklappbar mit Monatsbalken (Saunatag = Tageshöchstwert ≥ 60 °C aus der Statistik) und Kennzahlen |
| `multimedia-card.js` | TV, Soundbar, Toniebox, Live-TV-EPG; Sendungsbilder: XMLTV-Bild-Entitäten bleiben aus (Verbindungsabbrüche). `tools/tv-epg.py` (per Downloader nach `www/tools`, `shell_command.tv_epg_index`/`tv_bild`, Automation „TV Sendungsbild“) holt eigene XMLTV-Quellen alle 12 h und legt nur `/local/tv/jetzt.jpg`, `danach.jpg`, `aktuell.json` (448×288) ab, 10 s nach dem letzten Umschalten. Mit Bild: „Läuft“ als kleine Pille unten links auf dem Bild, Titel oben bündig; Danach-Titel bricht um. Bild kommt ohne Neuladen: fehlt es, prüft die Karte `aktuell.json` alle 4 s (max. 6 Min.), sonst alle 30 s; bei neuer Sendung zuerst das bisherige Danach-Bild |
| `mein-icons.js` | eigenes Icon-Set `mein:` |
| `admin-fenster.js` | Admin-Portal / Verwaltungsfenster, Abfallkalender (Termine aus Integration „Abfall Elm“ = Waste Collection Schedule Main-Kinzig-Kreis, `calendar.abfall_elm`; Sensoren `sensor.abfall*` gehören zur Integration, alte ICS-Sensoren heißen `*_ics_alt`), Abfallkalender-Bild. Startseite oben „Anstehend“ (seit 11.12.2026): Durchsehen (Wetter-Kamera-Check nur bei Niederschlag/Schneedecke, KI-Clips seit 15.12.2026 einzeln untereinander mit Bild und nur, wenn die KI nichts erkannt hat (z. B. „Nichts Eindeutiges zu sehen“, leer, unklar) – „Passt“ blendet den Clip aus, „Korrigieren“ öffnet die Karte), Bestätigen (Enyaq-Stellplatz über `window.kiStellplatz`, neuer Zirkulations-Lernplan ab 3 geänderten Stunden), Schalten (aktive Niederschlag-Meldung). Seit 12.12.2026 unter Durchsehen auch kleine Regenmesser-Kippungen (Passt / War Regen / War Tauwasser, lernt Tauwasser-Grenzen nach). Vorschaubild rechts (76×57, Antippen groß) bei Stellplatz (`sonnen_cam/<d>.jpg`), Wetter-Kamera-Check (`sonnen_cam/<id>_hof.jpg`) und KI-Clips (je Clip, Standbild `kamera_ki/bild_<hof|garten>_<Tag%2>_<HHMM>.jpg` aus `script.kamera_ki_auswerten`). Stellplatz-Bestätigung nur noch bei KI unter 90 % oder Nachkontrolle (sonst fast immer richtig). Keine Batterien/Müll/Updates/Sonnen-Feedback. Gesehen/Später/erledigt in den HA-Benutzerdaten (`admin_anstehend`), kein Helfer. Herkunftszeile › öffnet die Originalkarte. Abgleich: Stellplatz-Bewertung und Wetter-Kamera-Korrektur (Logbuch bzw. „von Martin korrigiert“) verschwinden nach dem Schließen des Fensters, KI-Training öffnen = Clips durchgesehen; Niederschlag-Meldung nur, wenn die Kamera seitdem etwas anderes sieht. Zigbee-Watchdog (12 h) steht im Status. Darstellung per `morph()` statt innerHTML (kein Springen). Winter-Kacheln (Niederschlag · melden, Schnee-Hausbild, Radar-Angleichung) ruhen grau mit Pille „nur bei Frost“, solange über 5 °C und kein Schnee/Eisregen/Schneedecke/Schneebild/Meldung (30 min Nachlauf), bleiben antippbar. Werkzeug-Kacheln in fester Reihenfolge: KI · Zustände, KI · Ereignisse, Kalibrierung, Sauna-Aufgüsse, ELMO-Studio, Abfallkalender Tippen auf eine Tonne (abfall-karte-card) oder die Müll-Überschrift öffnet dieses Fenster (`fire-dom-event`, `admin_fenster: abfall`) – keine popup-cards je Tonne mehr. |
| `elmo-fragen-card.js` | Admin-Portal oben: „ELMO fragen“ – Suchfeld + Vorschlags-Chips; schickt die Frage mit `docs/wetter-projekt.md` (live von GitHub `main`) und den Live-Werten aller dort genannten Entitäten an Gemini (`ai_task.generate_data`, `ai_task.google_ai_task`, kostenlos); Antwort max. 4 Sätze, nur aus Regeln + Werten, sonst „kann ich nicht sicher sagen“, letzte Zeile `QUELLEN:` → Chips; merkt die letzten 3 Fragen für Rückfragen; nur für Admins sichtbar. Seit v1.1 zusätzlich die Kopfkommentare (Änderungsverlauf) von `elmo-wetter-card.js` und `elmo-sonnen-cam-card.js` (iPad-Zeilen ausgefiltert) – Regeln, die nur dort stehen, kennt ELMO damit auch. Neue Regeln wirken sofort, sobald sie in Doku oder Versionszeile stehen. Seit v1.2 unter jeder Antwort „Lücke merken“ (gelb, wenn ELMO unsicher ist) → `todo.elmo_lucken` (Frage, Antwort, Quellen). |
| `niederschlag-warum-card.js` | Admin „Wetter · warum?“ – drei Karten in einer Datei: `niederschlag-warum-card` (warum Regen/Schnee/Schneeregen/Eisregen, Höhenprofil, 12 h), `hausbild-warum-card` (Schnee-Hausbild: Bedingungen an/aus, Wechsel 24 h), `radar-angleich-card` (Radar-Schneefallgrenze an Elm angeglichen, 24-h-Balken). Open-Meteo holt die Karte selbst (Browser, alle 30 Min.) |

## Energie, Auto, Kamera

| Datei | Inhalt |
|---|---|
| `energie-karte-card.js` | Energie-Karte (Solar, Batterie, Netz, Wallbox, Enyaq) |
| `enyaq-card.js` | Enyaq: Akku, Laden, Klimatisierung, Hinweise |
| `arbeitsweg-route-card.js` | Arbeitsweg-Route (TomTom; Schlüssel nur in der Kartenkonfiguration) |
| `kamera-live-card.js` | Kamera-Livebilder, Aufnahmen, Dynamic Island. Live-Quelle: Admins `restream` (go2rtc-Name), alle anderen `live_entity` (Generic-Kamera auf denselben Restream) – WebRTC Camera ab 3.7 erlaubt Stream-Namen nur Admins; `admin_restream: false` schickt auch Admins über `live_entity` |
| `kamera-ki-training-card.js` | KI-Kamera-Auswertung trainieren, KI-Stellplatz-Karte (Admin „KI · Zustände“; „Heute“ immer vorausgewählt; Nachkontrolle beim Heimkommen schaltet sich über Bewertungen selbst ein/aus) |

## Weitere Ordner

| Ordner | Inhalt |
|---|---|
| `icons/` | eigene SVG-Symbole (`svg:NAME`) |
| `images/` | Hintergrund- und Energie-Hofbilder (Nachtbilder: nur indirektes, warmes Fensterlicht, keine Möbel/Vorhänge/Deko sichtbar) |
| `bilder/` | weitere Bilder |
| `python_scripts/` | `set_state.py` – nicht per Downloader, von Hand kopieren |
| `tools/` | `bundle-elmo.py` |
