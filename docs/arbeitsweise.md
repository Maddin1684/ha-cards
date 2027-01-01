# Arbeitsweise

## Kommunikation

- Kurze Signale: „Los“ = starten, „Weiter“ = weitermachen, „ja“ = ausführen, „abbruch“ = abbrechen.
- Zügig arbeiten, keine unnötigen Rückfragen zwischendurch.
- Neue Designs zuerst als HTML-Mockup; live erst auf ausdrücklichen Auftrag.
- Neue dauerhafte Entscheidungen trägt Claude selbstständig in `docs/` ein, sobald etwas live ist („Abschluss“ ist nur noch optional), und nennt das in einer Zeile.
- Bei langen Chats von sich aus einen neuen Chat fürs nächste Thema vorschlagen.
- Keine Projektdateien mehr anlegen: Code ins Repo, vor riskanten Änderungen ein HA-Backup.

## Dashboards

| Name | url_path | Nutzung |
|---|---|---|
| Übersicht | `lovelace` | Desktop und iPhone, alle Nutzer |
| iPad | `dashboard-ipad` | nur Martin |
| Test | `test-bereich` | neue Karten erst hier ausprobieren |
| Wetter-Doku / Admin-Portal | `wetter-doku` | Doku, Versionsverlauf, Admin-Werkzeuge (nur Martin) |

- Änderungen immer in `lovelace` **und** `dashboard-ipad`. Reihenfolge: Desktop testen, dann aufs iPad spiegeln.
- iPad hat eigene, kleinere Effektgrößen (Kommentarblock in der iPad-Karte) – beim Spiegeln nie mit Desktop-Werten überschreiben.
- Sichtbarkeit pro Nutzer über das Admin-Dashboard „Zugriffe“; Helfer dafür in der Kategorie „Dashboard-Zugriffe“.

## Karten-Workflow (seit 24.11.2026)

1. Datei hier in `cards/` (bzw. `leaflet/`) ändern, Versionszeile oben ergänzen: `// <name> vX.Y (TT.MM.JJJJ): was geändert`.
2. Syntax prüfen: `node --check cards/<datei>.js`.
3. Commit + Push auf `main`.
4. In HA: `downloader.download_file` mit URL `https://raw.githubusercontent.com/Maddin1684/ha-cards/<commit-hash>/cards/<datei>` (Commit-Hash statt `main` – `main` wird von GitHub bis zu 5 Min. zwischengespeichert, sonst landet die alte Datei in HA), `filename` = Dateiname, Unterordner `cards` (bzw. `leaflet`), überschreiben.
5. Dashboard-Ressource `/local/cards/<datei>?v=<neu>` hochzählen.
6. Nicht inline in Dashboards bauen, Martin keine Dateien zum Hochladen schicken.
- `python_scripts/` nicht per Downloader (landet sonst öffentlich in `www`) – von Hand kopieren, dann `python_script.reload`.

## Schreiben nach HA (MCP)

- Vor jeder Schreib-Session `ha_get_skill_guide` frisch holen (BestPracticeKey rotiert).
- `config_hash` direkt vor jedem Schreiben frisch mit `ha_config_get_dashboard(force_reload=True)` holen – alte Hashes führen zu stillen No-Ops.
- Gezielte Änderungen mit `python_transform`; Pfade per Schlüssel-Prüfung suchen statt fest indexieren.
- Nach dem Schreiben gegenlesen (alte/neue Ankertexte vorhanden?), Debug-Felder wieder entfernen.
- Große Dashboards nicht komplett in den Chat laden – gezielt den Abschnitt abrufen.
- Template-Helfer: `helper_id` ist die Integrations-Entry-ID, nicht die Entity-ID.
- Pakete (seit 14.12.2026): Datei in `packages/` committen/pushen, dann in HA `shell_command.paket_holen` (data `name: <datei ohne .yaml>`, `commit: <Hash>`) → Konfig prüfen → passenden Reload (z. B. `template`). Den Holer selbst (`packages/repo_holen.yaml`) kopiert Martin einmalig von Hand.
- Wettertext-Template (seit 10.12.2026): Dateien in `templates/` ändern, mit jinja2 parsen, committen/pushen, dann in HA `shell_command.wettertext_holen` (data `commit: <Hash>`) → `homeassistant.reload_custom_templates` → Event `wettertext_neu` feuern und `sensor.wetter_dashboard_text` gegenlesen. Martin muss nichts mehr einfügen. Nur `packages/wetter_text.yaml` kopiert er bei Änderungen selbst nach `/config/packages/`.

## Prüfen vor Auslieferung

- Jinja: `python3 -c "import jinja2,sys; jinja2.Environment().parse(open(sys.argv[1]).read())" datei.jinja`.
- button-card-JS: `[[[`/`]]]` entfernen, in `function testfn(states){…}` packen, `node --check`.
- Einzelne Template-Blöcke mit `ha_eval_template` gegen Live-Werte testen statt das ganze Template zu schicken.

## Verlauf abfragen (`ha_get_history`)

- Stundenwerte: `source: statistics`, `statistic_types: ['mean','max']`.
- An/Aus-Wechsel mit Zeitstempel: Rohverlauf ohne `source`.
- Kurze `unavailable`-Phasen: `significant_changes_only: False` mit engem Zeitfenster.

## Grundsätze

- ELMO-fragen-Lücken: Stehen Einträge in `todo.elmo_lucken`, die fehlende Regel aus Template/Karte heraussuchen, kurz in `docs/wetter-projekt.md` ergänzen und den Eintrag abhaken.

- Erst vorhandene Helfer/Sensoren suchen, dann neue bauen.
- Karten mit Endlos-Animationen bekommen die Ruhe-Pause (`ruheAn(this, weck)` in connectedCallback, `_ruhe.aus()` in disconnectedCallback): außerhalb des Bildschirms oder bei Safari im Hintergrund halten alle CSS-Animationen an, Minuten-Neuzeichnen wird beim Zurückkommen nachgeholt. Drin: Energie-Karte, ELMO-Wetter, Wetter-Karte; Radar hat eine eigene Pause. Kamera und Ticker bewusst ohne.
- Ticker-Ruckeln beim Scrollen auf dem iPad kommt vom doppelten Glas-Weichzeichner des Themes (`ha-card` + `::before`, beide über `--ha-card-backdrop-filter`); ohne Glas läuft er flüssig (Test 12.12.2026). Martin will das Theme nicht ändern und das Glas behalten – Stand bleibt. Testoption am Ticker: `glas_aus: true` (alles aus) bzw. `zweit` (bräuchte Theme-Variable `--ha-card-backdrop-filter-2`).
- Kleine iPhones (Bildschirm unter 400 px, `Math.min(screen.width, screen.height) < 400`) haben weniger Speicher: Dauer-Effekte dort sparsamer und beim Scrollen anhalten, nur das Nötigste vorladen – sonst kann iOS die Seite beenden und neu laden. Neue Inhalte der Kopf-Kapsel auch mit 320 px Breite prüfen.
- Kalibrierung lieber automatisch als manuelles Nachjustieren.
- Admin-Karten kompakt, Erklärungen als Aufklapper.
- Nur Martin darf Admin-Funktionen (Sauna-Aufgüsse bearbeiten, Kamera-Aufnahme schalten); andere sehen nur den Status.
- Admin-Portal: „KI · Ereignisse“ (Kamera-KI, Clips) und „KI · Zustände“ (Sonnen-Kamera, Stellplatz) getrennt; neue Zustands-Prüfungen gehören zu „KI · Zustände“.
- Nacht-Zeitraffer (Test seit 19.12.2026): `automation.zeitraffer_bild_aufnehmen` (alle 2 Min, 22–8 Uhr, Sub-Stream, Garten nur an der Position „Wiese“ (Schwenk 1558 ±3/Neigung 199 ±4 = Startposition und Patrouillen-Halt) und nur 6,5–9 s nach der Ankunft oder ab 30 s Stillstand – früher ist das Bild noch unscharf, ab ca. 10 s fährt die Patrouille schon weiter und der Sensor meldet es verspätet; sonst bis 114 s warten bzw. Bild auslassen) → `/media/zeitraffer/bilder/<nacht>/<kamera>/`; `automation.zeitraffer_vorschau_bauen` baut ab 5 Uhr alle 10 Min Video + Bildliste (Bilder bleiben, damit es fertig ist, sobald Martin wach ist), `automation.zeitraffer_video_bauen` um 8:05 endgültig (Paket `nacht_zeitraffer`): MP4 15 Bilder/s + `.json` mit Bildzeiten + `.jpg` Standbild (erstes Bild, Vorschaubild der Karte) nach `/media/zeitraffer/videos/`; die `.json` zusätzlich nach `/config/www/zeitraffer/` (der Medien-Server liefert nur Bild/Ton/Video aus), nachholen mit `shell_command.zeitraffer_www`, Einzelbilder danach weg, Videos 3 Tage, Bilder-Ordner älter als 2 Tage als Sicherheitsnetz weg. Prüfen mit `shell_command.zeitraffer_status`. Einzelbilder ansehen: `shell_command.zeitraffer_kontrolle` (`video`, `ab`) legt einen Kachelbogen nach `/media/zeitraffer/check/kontrolle.jpg`. Karte: `nachtbericht-card`.
- Kamera-Standbilder unter `/media/sonnen_cam/` nur als 2-Tage-Ringspeicher (Namen mit `Tga`/`Tgb`), nie mit Datum im Namen – sonst wächst der Ordner endlos.
- Echtes „seit“ (`window.__echtSeit`, in luftqualitaet-, sauger-karte-, tuer-kopf- und alarm-kompakt-card identisch): Änderungen immer in allen vier Dateien und `window.__echtSeitV` hochzählen – sonst gewinnt die zuerst geladene alte Fassung. Misslingt die Verlaufsabfrage (z. B. nach HA-Neustart), wird nach 30 s erneut gefragt, nie die Neustart-Zeit gemerkt.
- IR-Sender (seit 15.12.2026 getrennt): `script.ir_senden` hat das Feld `raum` (`wohnen` = IR Wohnen, `essen` = IR Essen, `flur` = IR Flur, `beide` = Wohnen + Essen), Standard `wohnen`. Esszimmer-Kerzen = `light.led_kerzen_essen`, Flur-Kerzen = `light.led_kerzen_flur` (gleiche Codes, nur über den Sender des Raums; im Flur zusätzlich `Flur Kerze An`/`Flur Kerze Aus`. Achtung (getestet 26.12.2026): die Kerzen beachten die IR-Adresse nicht, `Flur Kerze Aus` und `Block Kerze An` haben dieselbe Befehlsnummer – `Flur Kerze Aus` schaltet Block Kerzen EIN. Reihenfolge deshalb: beim Ausschalten Flur Kerze zuerst, beim Einschalten zuletzt; nie abwechselnd in einer Liste); Wohn-/Esszimmer-Kerzen schalten in Automationen/Szenen gemeinsam. Flur-Kerzen sind Dauerlicht von Sonnenuntergang bis Sonnenaufgang (`automation.flur_kerzen_nacht`), nicht in „Gute Nacht“; weil der Esszimmer-Sender in den Flur streut, schaltet `automation.flur_kerzen_wieder_an` sie danach neu ein (erst wenn `script.ir_senden` und der Nachlauf fertig sind; Auslöser auch `scene.gute_nacht`, weil Alexa die Szene direkt aufruft). Jeder Raum hat eine eigene Warteschlange (`script.ir_sender_wohnen/_essen/_flur`, nur über `ir_senden` aufrufen); der Nachlauf prüft den Status je Raum, statt abgebrochen zu werden. Aus Licht-Hinweisen ausgenommen: Schnellwahl „Licht“, `akuthinweis-card` (`DAUERLICHT`), `nachtbericht-card`.
- Restart-Falle: `last_changed` wiederhergestellter Trigger-Template-Sensoren springt bei HA-Neustart auf „jetzt“. Für „vor kurzem passiert“ den Zeitpunkt im Zustand oder als Attribut (`zeit`) speichern und den auswerten (z. B. `sensor.akut_laden_ende` in `akuthinweis-card`). Gilt auch für Kamera-Sensoren (Person/Tier): letzte Erkennung aus `input_datetime.kamera_<hof|garten>_<person|tier>_zuletzt` nehmen. Für „seit“ und Gesehen-Merker in der `akuthinweis-card` `echtMs()` (Verlauf) statt `lc()`/`seit()` verwenden (Tür, Badfenster, Sauger, Wäsche).
