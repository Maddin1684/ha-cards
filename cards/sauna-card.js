// sauna-card v2.85 (28.12.2026): Ambiente-Pille nur farbig, wenn Bankbeleuchtung oder Lampe an ist, sonst Glas
// sauna-card v2.84 (28.12.2026): Ambiente-Pille in der Farbe der Auswahl (Afrika orange, Wald gruen, Curacao blau, Berge eisblau, Oman magenta)
// sauna-card v2.83 (28.12.2026): Umschalter wie beim Alarm – gewaehlter Teil gleitet (bewegung.js), auch ziehbar (Ambiente)
// sauna-card v2.82 (28.12.2026): Rundung der Kaesten 18 statt 10 (gemeinsame Variable --kasten-rundung aus bewegung.js)
// sauna-card v2.81 (28.12.2026): geaenderte Messwerte rollen Ziffer fuer Ziffer (bewegung.js)
// sauna-card v2.80 (22.12.2026): Temperaturkurve (Jetzt und Rueckblick) mit dem Finger abfahren wie die Aussentemperatur – Uhrzeit, Temperatur, Abschnitt mit Minute (Aufheizen/Gang/Pause) und Anstieg pro Minute.
// sauna-card v2.79 (22.12.2026): Rueckblick-Kurve beginnt erst 5 min vor dem echten Aufheizen – langsames Erwaermen ueber den Tag zaehlt nicht mehr als Beginn (auch 'aufgeheizt in' und Ablauf).
// sauna-card v2.78 (21.12.2026): v2.77 zurueckgenommen – Verlauf wieder nur 8 h (auf Wunsch).
// sauna-card v2.77 (20.12.2026): Verlauf mindestens ab Mitternacht laden – abends fehlten im Rueckblick (heute) Aufheizen und erste Gaenge (nur 8 h geladen).
// sauna-card v2.76 (20.12.2026): Aufheizzeit oben (Kurve) und unten (Ablauf) gleich – beide ab dem echten Anstieg statt 'Tiefstwert + 5 °C' bzw. pauschal 10 min frueher.
// sauna-card v2.75 (20.12.2026): Rueckblick-Kurve vom Aufheizbeginn bis 10 min nach dem letzten Gang (vorher 20 min davor bis 30 min unter 40 °C).
// sauna-card v2.74 (20.12.2026): Rueckblick-Kacheln einzeilig und gleich hoch – 'max.' raus (steht schon unter der Kurve), Saunazeit kurz als 'x h y min'.
// sauna-card v2.73 (20.12.2026): Hoechstwert-Punkte der Gaenge auf der Kurve kleiner (r 1,6 statt 2,6).
// sauna-card v2.72 (20.12.2026): Temperatur-Text (steigt/faellt/haelt) nutzt dieselbe Aufheizrate wie der Tendenz-Pfeil – vorher 20-min-Vergleich, dadurch 'steigt' bei fallendem Pfeil.
// sauna-card v2.71 (16.12.2026): Tendenz-Pfeile wieder exakt Thermometer-Kurven (Ein-/Ausblenden), nur Takt 2,4 s statt 3 s.
// sauna-card v2.70 (16.12.2026): Tendenz-Pfeile kuerzere Pause zwischen Aus- und Einblenden (2,6 s, schneller sichtbar, laenger sichtbar).
// sauna-card v2.69 (16.12.2026): animation thermo – Winkel duenner (2,1) und mehr Abstand (5,5).
// sauna-card v2.68 (16.12.2026): Option animation: thermo – kleine Tendenz-Winkel mit der Thermometer-Animation.
// sauna-card v2.67 (16.12.2026): Option animation: aufbau – Tendenz-Winkel bauen sich 1 → 3 weich auf und verblassen gemeinsam.
// sauna-card v2.66 (16.12.2026): Tendenz-Pfeile Strich 2,5 statt 2 (besser erkennbar).
// sauna-card v2.65 (16.12.2026): Tendenz-Pfeile wieder wie v2.63.
// sauna-card v2.64 (16.12.2026): Tendenz-Pfeile 14x18 und 2 px tiefer.
// sauna-card v2.63 (16.12.2026): grosser Pfeil bei tendenz pfeile 3 px hoeher.
// sauna-card v2.62 (16.12.2026): Konstant-Winkel gleiche Form wie steigend/fallend (10 x 5, nur gedreht).
// sauna-card v2.61 (16.12.2026): Option animation: fluss – Tendenz-Pfeile als weiches Laufband.
// sauna-card v2.60 (16.12.2026): kleine Pfeile enger, grosser Pfeil (stark steigend) auf Hoehe der kleinen.
// sauna-card v2.59 (16.12.2026): tendenz pfeile – stark steigend wieder mit grossem Pfeil; Option tendenz: thermo_pfeile (Thermometer + 3 kleine Pfeile).
// sauna-card v2.58 (16.12.2026): Option tendenz: pfeile – Tendenz als 3 kleine animierte Winkel statt Thermometer.
// sauna-card v2.57 (15.12.2026): Abstand Zahl/Thermometer wie Wetterkarte (+5,5 px).
// sauna-card v2.56 (15.12.2026): Zahl 3 px weiter links (mehr Luft zum Thermometer), auf schmaler Karte 15 px wie Wetterkarte.
// sauna-card v2.55 (15.12.2026): Tendenz-Thermometer sitzt exakt wie in der Wetter-Vorhersage (dicht an der Zahl, gleiche Hoehe).
// sauna-card v2.54 (15.12.2026): Temperaturzahl immer weiss (wie Wetterkarte) – Farbe nur noch ueber Thermometer, Kurve und Hinweise.
// sauna-card v2.53 (15.12.2026): grosse Temperatur + Tendenz-Icon gelten, solange die Sauna laeuft (wie das automatische Aufklappen: heizt, Session, Gang oder ab 50 °C), nicht nur beim Heizen.
// sauna-card v2.52 (15.12.2026): Temperatur-Wert genau wie die anderen Werte (z. B. Rueckblick '97 °C'): gleiche Schrift, Plus darunter statt daneben.
// sauna-card v2.51 (15.12.2026): zugeklappte Temperatur wie die anderen Statuswerte (14 px, '°C' gleich gross statt klein/grau).
// sauna-card v2.50 (15.12.2026): grosse Temperatur (17 px wie Wetterkarte) nur bei aufgeklapptem Diagramm und laufender Sauna, sonst normale Zeilengroesse.
// sauna-card v2.49 (15.12.2026): Temperatur + Tendenz-Icon im Stil der Wetterkarte (17 px halbfett, Thermometer zugeschnitten 19 x 23 px, grosser Pfeil 38 px).
// sauna-card v2.48 (15.12.2026): Tendenz-Icon groesser (42 px), Pfeile gut erkennbar.
// sauna-card v2.47 (15.12.2026): Heiz-Symbol am Titel ersetzt durch Tendenz-Icon neben der Temperatur (nur beim Heizen): Thermometer in Sauna-Farbe, Pfeile nach Rate (ab 1 °C/min grosser roter Pfeil).
// sauna-card v2.46 (14.12.2026): iPad – Aufguss-Liste reagiert wieder: das unsichtbare Bearbeiten-Fenster lag auf breiten Bildschirmen über der Liste und fing Tippen und Wischen ab.
// sauna-card v2.45 (14.12.2026): Aufguss-Fenster liegt jetzt sicher ganz vorne (Top-Layer bzw. im offenen Dialog) – am iPad lag es hinter der Oberfläche und reagierte nicht.
// sauna-card v2.44 (14.12.2026): Aufguss-Fenster – Auswahl schaltet immer über die aktuelle HA-Verbindung (vorher die beim Öffnen; nach einem Verbindungsabbruch reagierte das Fenster nicht mehr); Schalten passiert vor dem Neuzeichnen.
// sauna-card v2.43 (14.12.2026): Aufguss-Fenster – ohne Aufguss zeigt der Kopf ein Foto der Sauna (/local/sauna/kein-aufguss.webp); in der Karte bleibt das Symbol.
// sauna-card v2.42 (14.12.2026): Vorschaubilder im Aufguss-Fenster – Ausschnitt so verschoben, dass der Name auf dem Schild mittig sitzt und lange Namen nicht abgeschnitten werden.
// sauna-card v2.41 (14.12.2026): Aufguss-Fenster – Foto oben ohne darübergelegten Text (Name steht im Bild), Angaben als Zeile darunter; Vorschaubilder in der Liste 3:2 mit Ausschnitt aufs Schild, damit der Name mittig steht.
// sauna-card v2.40 (13.12.2026): Rückblick-Kachel zeigt Ø-Temperatur während der Gänge (klein darunter der Tageshöchstwert); ohne Gangzeiten weiter den Höchstwert.
// sauna-card v2.39 (13.12.2026): Rückblick-Zeile mit Sauna-Eimer (phu:sauna-bucket) statt Hütte – Hütte bleibt bei Saunatage.
// sauna-card v2.38 (13.12.2026): an Tagen ohne Sauna steht 'Rückblick' unten direkt über 'Saison' (am Saunatag weiter unter 'Jetzt').
// sauna-card v2.37 (13.12.2026): Aufguss-Bilder im Rückblick als Kacheln (96 px breit, Name darunter) statt kleiner Pillen.
// sauna-card v2.36 (13.12.2026): Rückblick zeigt alle Aufgüsse des Abends (Text + kleine Bild-Chips); Monatsinfo nennt den Aufguss je Tag; Demo hat ein erfundenes Tagebuch für alle Saunatage.
// sauna-card v2.35 (13.12.2026): Sauna-Tagebuch (todo.sauna_tagebuch) – Rückblick zeigt auch an späteren Tagen Gänge, Aufguss, Saunazeit und die feine Kurve (Karte sichert die 5-Minuten-Kurve dauerhaft); Saunatage in der Monatsinfo antippen öffnet den Rückblick dieses Tages.
// sauna-card v2.34 (13.12.2026): Rückblick zeigt dieselbe Kurve wie 'Jetzt' (Gang-Felder mit Nummer, Höchstwert-Pillen, Ziellinie, Zeitachse, 'aufgeheizt in …').
// sauna-card v2.33 (13.12.2026): Bereich heisst an allen Tagen 'Rückblick' (darunter der Tag: 'Heute' bzw. z. B. 'Samstag, 28.11.').
// sauna-card v2.32 (13.12.2026): nach dem Saunieren keine doppelten Angaben – 'Saunagänge' und 'Saunazeit' unter 'Heute' entfallen (stehen im Rückblick), der Ablauf bleibt.
// sauna-card v2.31 (13.12.2026): Temperaturkurve – Farben gehen fliessend ineinander ueber (rot ~90 °C, orange ~72, gelb ~52, grau ~32) statt Stufen.
// sauna-card v2.30 (13.12.2026): Temperaturkurve (aktuell und Rückblick) wie die Aussentemperatur – weiche Linie und Flaeche mit Farbverlauf nach Temperatur: ab 80 °C rot, 60–80 orange, 40–60 gelb, darunter grau; Gaenge als zarte Felder.
// sauna-card v2.29 (13.12.2026): nach dem Saunieren erscheint 'Rückblick' auf heute (aufgeklappt: Kurve mit Gaengen, Hoechstwert, Gangzeit, Saunazeit).
// sauna-card v2.28 (13.12.2026): Ablauf-Abschnitte antippbar (Zeit, Dauer, max. Temperatur je Gang); 'bald nachlegen' nicht waehrend eines Gangs und 8 min danach (Tuer offen); Saunatage-Zahl aus der Statistik (gleich wie die Monatsbalken).
// sauna-card v2.27 (13.12.2026): Glas in der Abkuehlpause fuellt sich ruhiger (4 s statt 2,4 s).
// sauna-card v2.26 (13.12.2026): Abkuehlpause – Ring voll und ruhig (kein Pulsieren/Glow mehr), stattdessen fuellt sich das Glas-Symbol.
// sauna-card v2.25 (13.12.2026): waehrend des Gangs glueht die Sauna-Person im Ring leicht rot.
// sauna-card v2.24 (13.12.2026): Monatsbalken – alle Zahlen einheitlich ueber dem Balken.
// sauna-card v2.23 (13.12.2026): Saunatage-Monatsbalken mit Anzahl im Balken (bei kleinen Balken darueber).
// sauna-card v2.22 (13.12.2026): Gang-Ring Untertext kuerzer: 'noch 7 min', ab 15 min 'Zeit zum Abkühlen' (danach '· 2 min drüber').
// sauna-card v2.21 (13.12.2026): Temperatur-Zeile – statt dauerhaft 'Temperatur erreicht': vor dem ersten Gang 'bereit seit HH:MM' (gruen), danach Verlauf der letzten 20 min ('hält die Temperatur' gruen, 'steigt', 'fällt leicht', 'fällt – bald nachlegen' orange).
// sauna-card v2.20 (13.12.2026): Abkuehlpause – Ring bekommt beim Pulsieren einen leichten blauen Glow.
// sauna-card v2.19 (13.12.2026): Abkuehlpause als Stoppuhr – voller blauer Ring, der leicht pulsiert (fuellt sich nicht), Zeit zaehlt sekundengenau hoch, 'seit HH:MM · nach dem n. Gang'.
// sauna-card v2.18 (13.12.2026): Saison-Monatsbalken antippbar (Monatsinfo mit Saunatagen, Datum und Hoechstwert); Rekord mit Datum.
// sauna-card v2.17 (13.12.2026): Demo-Modus (Option demo: true) zum Ansehen aller Zustaende (Aufheizen, Gang, Pause, Fertig, Rueckblick) mit erfundenen Werten; schaltet nichts.
// sauna-card v2.16 (13.12.2026): Gang-Timer als Ring (immer 15 min; Gang rot mit Sauna-Person, Abkuehlpause blau mit Glas; Balken je Gang, laufender fuellt sich sekundengenau); 'Letzte Sauna' als aufklappbarer Rueckblick (wenn heute keine Sauna; Kurve aus der Statistik, Gaenge/Aufguss aus input_text.sauna_letzte_session); Saunatage aufklappbar mit Monatsbalken (Saunatag = Tageshoechstwert ab 60 °C) und Kennzahlen.
// sauna-card v2.15 (13.12.2026): Aufguss-Fenster – Auswahl wird sofort angezeigt (vorher erst nach Neu-Oeffnen); Foto oben in voller Groesse statt beschnitten.
// sauna-card v2.14 (13.12.2026): Aufguss-Zaehler je Jahr (Automation zaehlt, Daten in todo.sauna_aufgusse als z/zl); Karte zeigt '2026: 7× · insgesamt 23 Aufgüsse'; Aufguss-Fenster: Zahl und Balken je Aufguss, Filter 'Häufig' (nach Anzahl), Kopf mit Jahreszahl, oben 'Kein Aufguss'.
// sauna-card v2.13 (13.12.2026): Aufguss-Zeile mit Vorschaubild wieder im eigenen Bereich 'Aufguss' (nicht unter 'Jetzt').
// sauna-card v2.12 (13.12.2026): Temperaturkurve kompakt (Variante E: Gaenge rot, Hoechstwert je Gang als Pille auf der Kurve, Aufheizen orange, Ziellinie gestrichelt, Foto nicht mehr dahinter); Aufguss als Zeile unter 'Jetzt' mit Vorschaubild (volles Foto), Antippen oeffnet das Aufguss-Fenster; eigener Bereich 'Aufguss' entfaellt.
// sauna-card v2.11 (03.12.2026): Aktueller Gang mit Sauna-Person, Duftfamilie Frucht mit Zitrusfrucht, Saunatage mit Sauna-Huette.
// sauna-card v2.10 (03.12.2026): bei 'Holz nachlegen!' zeigt die Temperatur-Zeile Holzscheite (svg:holz, orange) statt des Thermometers.
// sauna-card v2.9 (03.12.2026): Saunagaenge wieder mit dem Original-Symbol (Person mit Pfeil) aus /local/icons/sauna-gang.svg – ohne hass-fontawesome.
// sauna-card v2.8 (03.12.2026): Saunagaenge-Symbol mdi:walk statt Font Awesome (hass-fontawesome entfaellt).
// sauna-card v2.7 (03.12.2026): Vollbild-Seite zeigt wieder die Liste.
// sauna-card v2.6 (03.12.2026): Aufguss-Fenster aus dem Admin-Portal als Vollbild-Seite mit Zurueck-Knopf.
// sauna-card v2.5 (03.12.2026): Fenster schliesst nur noch ueber das X (kein Wischen, kein Tippen daneben).
// sauna-card v2.4 (03.12.2026): Kopfzeile mit Schliessen-Knopf bleibt beim Scrollen oben stehen.
// sauna-card v2.3 (03.12.2026): NEU-Markierung mit schwarzer Schrift.
// sauna-card v2.2 (03.12.2026): Bearbeiten, Fertig und Sichern im Aufguss-Fenster in Martins Orange.
// sauna-card v2.1 (03.12.2026): NEU-Markierung in Martins Orange; Personen-Leiste blendet sich aus, solange das Aufguss-Fenster offen ist.
// sauna-card v2.0 (03.12.2026): neues Aufguss-Fenster (Glas-Sheet wie Unwetter) mit Auswahl, Duft-Familien und Bearbeiten-Modus (nur Admin) – Daten in todo.sauna_aufgusse, Fotos ueber HA-Bildablage, input_select wird mitgefuehrt.
// sauna-card (01.12.2026): Hinweiszeile im einheitlichen Stil – Titel rot (500), Details grau, Abstand 6/10
// sauna-card (30.11.2026): Bereiche auf-/zuklappen mit Plus/Minus im Kreis statt 'Anzeigen'/'Einklappen'.
// sauna-card (30.11.2026): Kartentitel-Groesse aus dem Theme (--ha-card-header-font-size, wie native Karten z. B. Raumklima)
// sauna-card v1.19 (29.11.2026): visueller Editor (wichtigste Felder + Weitere Optionen).
// sauna-card v1.18 (28.11.2026): Ablauf: Start- und Endzeit unter dem Balken (unter den Abschnittsdauern) mit kleinem Start-/Ende-Symbol statt 'seit' in der Kopfzeile.
// v1.17 (28.11.2026): In der Aufheizphase 'Holz nachlegen!' (orange) unter Temperatur, sobald die Temperatur kaum noch steigt.
// v1.16 (28.11.2026): Saunazeit ausgeschrieben ('1 Stunde 56 Minuten' statt '1 h 56 min').
// v1.15 (28.11.2026): Ablauf mit Aufheizphase (orange) und Dauer unter jedem Abschnitt (Aufheizen, Gang, Pause); Aufheizzeit erscheint nicht mehr, wenn heute schon 80 °C erreicht waren (Nachheizen heisst 'heizt nach').
// v1.14 (28.11.2026): Gaenge in Apple-Rot statt Orange (Kurve, Ablauf-Balken, aktueller Gang).
// v1.13 (28.11.2026): 'heizt' auch, wenn die Temperatur steigt (Aufheizrate >= 0,3 °C/min, z. B. nach Holz nachlegen), nicht nur ueber binary_sensor.sauna_heizt.
// v1.12 (28.11.2026): Licht-Zeilen hoeher, Plus/Minus mit Abstand zum unteren Rand.
// v1.11 (28.11.2026): Licht-Symbole in der tatsaechlichen Lichtfarbe; Zeilen aufklappbar: Lampe mit Farbe und Helligkeit, LED-Band mit Helligkeit; Tipp aufs Symbol schaltet ein/aus.
// v1.10 (28.11.2026): Temperatur- und Aufheiz-Symbol beim Heizen in Apple-Rot; Heiz-Pfeil naeher am Titel.
// v1.9 (26.11.2026): Duftrichtung Fichtenessenz ergaenzt; Zeilen wie Wetterstation (oben buendig, 40 px, Werte auf Hoehe der ersten Namenszeile).
// v1.8 (26.11.2026): Sauna-Kuebel als Symbol bei 'Heute', Aufguss wieder mit Wassertropfen.
// v1.7 (26.11.2026): bei 'Kein Aufguss' wieder das durchgestrichene Tropfen-Symbol statt Kuebel.
// v1.6 (26.11.2026): Sauna-Kuebel (phu:sauna-bucket) als Symbol des Bereichs Aufguss.
// v1.5 (26.11.2026): Orange ueberall Martins #f56300 (Gaenge, Heizen, Aufheiz-Symbol, gewaehlter Aufguss).
// v1.4 (26.11.2026): Apple-Orange fuer Gaenge; beim Aufheizen eigene Zeile mit animiertem Pfeil-Symbol, Restzeit und Fortschrittsbalken; Zielmarke entfernt, Hoechstwert direkt in der Kurve; Abkuehlpause mit sich fuellendem Glas, laufender Gang pulsiert; Symbole wie in der Originalkarte.
// v1.3 (26.11.2026): Aufguss mit Duftrichtung statt Hinweistext; Kurve bei kalter Sauna eng skaliert (Verlauf sichtbar statt flacher Linie bei 0), ohne Zielmarke.
// v1.2 (26.11.2026): Ziel 80 °C; Kurve hoeher, Aufguss-Bild dahinter weniger beschnitten (Text oben sichtbar); Aufguss-Kacheln ohne grauen Rand; Hinweis auch, wenn der Praesenzmelder nicht verfuegbar ist.
// v1.1 (26.11.2026): Aufguss-Kacheln im Format der Originalkarte (100 x 66, Bild oben buendig, nicht mehr abgeschnitten); Heiz-Symbol (pressure-high) neben dem Titel, solange die Sauna heizt.
// v1.0 (26.11.2026): Sauna als aufklappbare Liste im Stil der Wetterstation – Jetzt (Temperatur mit Kurve, Gaenge als orange Felder, Zielmarke;
// klappt beim Heizen/Saunieren selbst auf), aktueller Gang, Heute (Ablauf Gang/Pause, Gaenge, Saunazeit), Aufguss (gewaehlter Aufguss, aufgeklappt alle als Bildkacheln),
// Licht und Ambiente, Saison (Saunatage, letzte Sauna). Hinweis, wenn der Praesenzmelder ausfaellt.
// Konfiguration (alles optional): title, ziel (Zieltemperatur, Standard 80), entities: { ... } zum Ueberschreiben der Standard-Entitaeten.
(() => {
  // Ambiente-Pille je Auswahl: [Flaeche getoent, Schrift] – unbekannte Namen bleiben Glas
  const AMB = { Afrika: ['#f563003d', '#ff9a57'], Wald: ['#30d1583d', '#30d158'], Curacao: ['#0a84ff3d', '#6db5ff'], Berge: ['#a5d8ff3d', '#c4e6ff'], Oman: ['#ff2d953d', '#ff6bb5'] };
  const TAG = 'sauna-card';
  if (customElements.get(TAG)) return;
  const C = { green: '#30d158', yellow: '#ffd60a', orange: '#f56300', red: '#ff453a', blue: '#0a84ff', gang: '#ff453a' }; // Gaenge Apple-Rot (v1.14), Orange = Martins Orange #f56300
  const DEF = {
    temp: 'sensor.saunatemp_sauna', heizt: 'binary_sensor.sauna_heizt', rate: 'sensor.sauna_aufheizrate', aufheiz: 'sensor.sauna_aufheizzeit', test: 'input_boolean.sauna_prognose_test',
    gang_aktiv: 'input_boolean.sauna_gang_aktiv', gang_start: 'input_text.sauna_aktueller_gang_start', gang_dauer: 'sensor.sauna_gang_dauer',
    session: 'input_boolean.saunazeit', ablauf: 'input_text.sauna_ablauf_heute', gaenge: 'counter.sauna_gange_heute', zeit: 'sensor.saunazeit_heute',
    aufguss: 'input_select.sauna_aufguss_hintergrund', bank: 'light.cob_strip_sauna', lampe: 'light.sauna', ambiente: 'input_select.ambiente',
    tage: 'counter.uber20', letzte: 'sensor.letzte_sauna', letzte_session: 'input_text.sauna_letzte_session', melder_offline: 'binary_sensor.prasenzmelder_sauna_offline', melder: 'binary_sensor.prasenzmelder_sauna_presence',
  };
  const BILD = { 'Johannisbeere': 'johannisbeere', 'Sanibel': 'sanibel', 'Süße Wüstenbrise': 'wuestenbrise', '1001 Nacht': '1001nacht', 'Ruhequelle': 'ruhequelle', 'Wohlfühlzauber': 'wohlfuehlzauber',
    'Quartett der Sinne': 'quartettdersinne', 'Alpenkräuter Symphonie': 'alpenkraeuter', 'Frischekick': 'frischekick', 'Tropenmelodie': 'tropenmelodie', 'Sommerwald': 'sommerwald',
    'Fichtenessenz': 'fichtenessenz', 'Russische Banja': 'banja', 'Lappland': 'lappland', 'Waldsauna': 'waldsauna', 'Wellness': 'wellness', 'Waldbeere': 'waldbeere',
    'Frostiger Beerenzauber': 'frostigerbeerenzauber', 'Eisminze': 'eisminze', 'Herbal Setri': 'herbalsetri', 'Höllenfeuer': 'hoellenfeuer', 'Maracuja': 'maracuja', 'Blutorange': 'blutorange', 'Zitrone-Orange': 'zitroneorange' };
  // Duftrichtung der Aufguesse (aus dem Popup 'Sauna Aufguesse')
  const DUFT = { 'Russische Banja': 'Zedernholz, Menthol, Latschenkiefer, Eukalyptus', 'Lappland': 'Pinie, Tannenöl, Menthol', 'Waldsauna': 'Fichtennadel, Latschenkiefer', 'Wellness': 'Melisse, Lemongrass',
    'Waldbeere': 'Waldfrüchte, Menthol', 'Frostiger Beerenzauber': 'Menthol, Brombeere, Erdbeere, Heidelbeere', 'Eisminze': 'Gletschereis, Menthol, Pfefferminze', 'Herbal Setri': 'Alpenkräuter, Zitrone, Zedernholz',
    'Höllenfeuer': 'Eukalyptus, Japanische Pfefferminze, Birke, Wacholder, Myrte, Zedernholz, Zitrone', 'Maracuja': 'Maracuja', 'Blutorange': 'Blutorange', 'Zitrone-Orange': 'Zitrone, Orange', 'Johannisbeere': 'Johannisbeere',
    'Sanibel': 'Zitrone, Limette, Menthol', 'Süße Wüstenbrise': 'Pfirsichblüten, Waldhonig', '1001 Nacht': 'Zeder, Patschuli, Zitrone, Eukalyptus', 'Ruhequelle': 'Lavendel, Mandarine, Zeder', 'Wohlfühlzauber': 'Lavendel, Orange',
    'Quartett der Sinne': 'Lavendel, Eukalyptus, Johannisbeere, Zeder', 'Alpenkräuter Symphonie': 'Alpenkräuter-Mix', 'Frischekick': 'Zitrone, Limette, Minze, Menthol', 'Tropenmelodie': 'Kiwi, Passionsfrucht', 'Sommerwald': 'Zitrone, Brombeere', 'Fichtenessenz': 'Fichtennadel' };
  // v2.0: Bild/Duft zuerst aus der Aufguss-Liste (todo.sauna_aufgusse), sonst wie bisher
  const img = (o) => { const a = window.__aufg && window.__aufg.map[o]; if (a && a.bild) return a.bild; return BILD[o] ? `/local/sauna/${BILD[o]}.png` : ''; };
  const duft = (o) => { const a = window.__aufg && window.__aufg.map[o]; return (a && a.duft) || DUFT[o] || ''; };

  const CSS = `
    :host { display:block; container-type:inline-size; }
    ha-card { padding:4px 0 8px; overflow:hidden; }
    .hd .hz { height:44px; width:44px; vertical-align:middle; margin:-6px 0 0 -4px; }
    .hd { font-size:var(--ha-card-header-font-size, 24px); font-weight:400; letter-spacing:-.012em; line-height:48px; padding:12px 16px 4px; color:var(--ha-card-header-color, var(--primary-text-color)); }
    .fold { padding:0 16px; }
    .fh { display:flex; align-items:center; gap:16px; height:44px; cursor:pointer; user-select:none; -webkit-tap-highlight-color:transparent; border-bottom:0.5px solid var(--divider-color, rgba(128,128,128,.3)); margin-bottom:4px; }
    .fold + .fold .fh { margin-top:8px; }
    .fh .ft { flex:0 0 28px; width:28px; height:28px; border-radius:7px; background:rgba(118,118,128,.28); display:flex; align-items:center; justify-content:center; }
    .fh .ft ha-icon { --mdc-icon-size:20px; color:#fff; display:flex; }
    .fh .lbl { flex:1; font-weight:500; font-size:14px; text-transform:uppercase; letter-spacing:.04em; color:var(--primary-text-color); }
    .fh .fx { display:flex; color:var(--secondary-text-color); opacity:.7; } .fh .fx ha-icon { --mdc-icon-size:13px; display:flex; } .fh .fx .fp, .fold.closed .fh .fx .fm { display:none; } .fold.closed .fh .fx .fp { display:flex; }
    .fb { display:grid; grid-template-rows:1fr; transition:grid-template-rows .3s ease; }
    .fold.closed .fb { grid-template-rows:0fr; }
    .fi { overflow:hidden; min-height:0; margin:0 -8px; }
    .r { display:flex; flex-wrap:wrap; align-items:flex-start; min-height:40px; column-gap:16px; padding:0 8px; margin-bottom:4px; border-radius:var(--kasten-rundung,18px); background:rgba(118,118,128,.12); cursor:pointer; -webkit-tap-highlight-color:transparent; }
    .fi > .r:last-child, .fi > .wn:last-child { margin-bottom:8px; }
    .bd { flex:0 0 28px; width:28px; height:40px; display:flex; align-items:center; justify-content:center; }
    .bd ha-icon { --mdc-icon-size:24px; color:var(--state-icon-color, var(--paper-item-icon-color, #44739e)); display:inline-flex; }
    .bd .th { width:28px; height:28px; border-radius:7px; background:rgba(118,118,128,.3) center/cover no-repeat; }
    .nm { flex:1; min-width:0; font-size:14px; line-height:1.3; padding:10px 0; color:var(--primary-text-color); }
    .nm .sec { display:block; font-size:12px; color:var(--secondary-text-color); line-height:1.35; }
    .r > .st { padding-top:10px; }
    .st { font-size:14px; line-height:1.3; color:var(--primary-text-color); text-align:right; white-space:nowrap; font-variant-numeric:tabular-nums; }
    .st small { font-size:12px; color:var(--secondary-text-color); margin-left:2px; }
    .st .ti { display:inline-block; width:38px; height:38px; vertical-align:middle; margin:-8px -6px -8px -3px; } .st .ti svg { width:100%; height:100%; display:block; }
    .st .tpf { display:inline-block; width:12px; height:16px; vertical-align:middle; margin:-3px 0 0 4px; } .st .tpf.tp2 { margin-left:1px; } .st .ti.sp { position:relative; top:0; margin-left:-8px; }
    .st .tv0 { font-size:17px; font-weight:500; line-height:22px; vertical-align:middle; } .st .ti.th { width:19px; height:23px; margin:-5px 1px 0 7.5px; } @container (max-width: 380px) { .st .tv0 { font-size:15px; } } /* schmal (iPhone) 15 px wie Wetterkarte */ /* wie Wetterkarte */
    .st.sm .ti.th { width:15px; height:18px; margin:-3px 1px 0 6px; } .st.sm .ti:not(.th) { width:30px; height:30px; margin:-6px -5px -6px -2px; } /* zugeklappt: Groesse wie die anderen Zeilen */
    .pw { display:block; text-align:right; margin:3px -1px -2px 0; line-height:0; }
    .pc { display:inline-flex; color:var(--secondary-text-color); opacity:.7; }
    .pc ha-icon { --mdc-icon-size:13px; display:flex; }
    .pc .m, .r.open .pc .p { display:none !important; }
    .r.open .pc .m { display:flex !important; }
    .ex { flex:0 0 100%; display:grid; grid-template-rows:0fr; transition:grid-template-rows .3s ease; }
    .r.open .ex { grid-template-rows:1fr; }
    .ex > div { overflow:hidden; min-height:0; }
    .ch { position:relative; margin:2px 0 4px; border-radius:8px; overflow:hidden; }
    .ch .bg { position:absolute; inset:0; background:25% 18%/cover no-repeat; opacity:.42; }
    .ch { touch-action:pan-y; cursor:pointer; -webkit-user-select:none; user-select:none; }
    .ch .scl { position:absolute; top:0; bottom:17%; width:1px; margin-left:-.5px; background:rgba(255,255,255,.65); opacity:0; pointer-events:none; transition:opacity .15s; }
    .ch .scd { position:absolute; width:9px; height:9px; margin:-4.5px 0 0 -4.5px; border-radius:50%; border:2px solid #fff; box-sizing:border-box; opacity:0; pointer-events:none; transition:opacity .15s; }
    .ch .sct { position:absolute; top:0; background:rgba(28,28,40,.95); border:.5px solid rgba(255,255,255,.15); border-radius:8px; padding:3px 7px; font-size:11px; line-height:14px; color:#fff; white-space:nowrap; pointer-events:none; opacity:0; transition:opacity .15s; z-index:3; font-variant-numeric:tabular-nums; }
    .ch .sct b { font-weight:500; } .ch .sct .tr { display:flex; justify-content:space-between; gap:12px; } .ch .sct .td { color:var(--secondary-text-color); font-size:10px; }
    .ch svg { position:relative; display:block; width:100%; height:auto; }
    .rg { flex:0 0 100%; display:flex; align-items:center; gap:14px; padding:8px 0 10px; }
    .rg .rc { position:relative; flex:none; width:64px; height:64px; } .rg svg { display:block; width:64px; height:64px; } .rg .rk { transition:stroke-dashoffset .9s linear; } .rg .rk.rp { animation:sacring 3.2s ease-in-out infinite; } @keyframes sacring { 0%,100% { opacity:.45; } 50% { opacity:1; } }
    .rg svg.rpg { overflow:visible; animation:sacglow 3.2s ease-in-out infinite; } @keyframes sacglow { 0%,100% { filter:drop-shadow(0 0 0 rgba(10,132,255,0)); } 50% { filter:drop-shadow(0 0 6px rgba(10,132,255,.75)); } } /* v2.20: leichter Glow im Takt */
    .rg .ri.rig { animation:sacicog 3.2s ease-in-out infinite; } @keyframes sacicog { 0%,100% { filter:drop-shadow(0 0 0 rgba(255,69,58,0)); } 50% { filter:drop-shadow(0 0 5px rgba(255,69,58,.8)); } } /* v2.25: Icon glueht waehrend des Gangs */
    .rg .ri { position:absolute; inset:0; display:flex; align-items:center; justify-content:center; --mdc-icon-size:26px; }
    .rg .rt { flex:1; min-width:0; } .rg .rt b { display:block; font-size:18px; font-weight:600; line-height:1.25; font-variant-numeric:tabular-nums; } .rg .rs { display:block; font-size:12px; color:var(--secondary-text-color); margin-top:1px; }
    .stp { display:flex; gap:3px; margin-top:7px; } .stp i { flex:1; height:4px; border-radius:2px; background:rgba(118,118,128,.3); overflow:hidden; } .stp i b { display:block; height:100%; background:${C.gang}; border-radius:2px; transition:width .9s linear; }
    .mb { display:flex; align-items:flex-end; gap:4px; height:60px; margin:14px 0 3px; } .mb i b { position:absolute; left:0; right:0; bottom:calc(100% + 2px); text-align:center; font-style:normal; font-size:10px; font-weight:600; color:var(--secondary-text-color); line-height:1; pointer-events:none; } .mb i.sel b, .mb i.cm b { color:var(--primary-text-color); } .mb i { position:relative; flex:1; border-radius:3px 3px 1px 1px; background:linear-gradient(180deg,${C.gang},rgba(255,69,58,.35)); } .mb i.z { height:3px; background:rgba(118,118,128,.25); } .mb i { cursor:pointer; } .mb i.cm:not(.z) { box-shadow:0 0 0 1px rgba(255,255,255,.35); } .mb i.sel { box-shadow:0 0 0 2px #fff; } .mb i.z.sel { background:rgba(255,255,255,.6); } .mx span { cursor:pointer; } .mx .sel { color:var(--primary-text-color); font-weight:700; }
    .moi { margin:8px 0 0; padding:8px 10px; border-radius:9px; background:rgba(255,69,58,.1); font-size:12px; color:var(--secondary-text-color); } .moi b { color:var(--primary-text-color); font-weight:600; font-size:13px; }
    .mot { display:flex; flex-wrap:wrap; gap:4px 10px; margin-top:5px; } .mot span { white-space:nowrap; color:var(--primary-text-color); cursor:pointer; padding:1px 6px; margin:-1px -6px; border-radius:8px; } .mot span.on { background:rgba(255,255,255,.14); } .mot small { font-size:11px; color:var(--secondary-text-color); }
    .auc { display:flex; gap:8px; overflow-x:auto; scrollbar-width:none; margin:4px 0 6px; } .auc span { flex:0 0 96px; font-size:11px; line-height:1.25; color:var(--primary-text-color); text-align:center; } .auc i { display:block; width:96px; aspect-ratio:3/2; border-radius:10px; margin-bottom:4px; background:rgba(118,118,128,.3) center/cover no-repeat; } .auc i.no { background:rgba(118,118,128,.24); } .mot em { font-style:normal; color:${C.gang}; margin-left:2px; } .mos { margin-top:4px; } .moh { margin-top:6px; font-size:11px; color:var(--secondary-text-color); text-align:center; opacity:.7; }
    .mx { display:flex; gap:4px; font-size:9px; color:var(--secondary-text-color); } .mx span { flex:1; text-align:center; } .mx .cm { color:var(--primary-text-color); font-weight:600; }
    .kp { display:flex; gap:6px; margin:8px 0 10px; } .kp div { flex:1; min-width:0; background:rgba(118,118,128,.16); border-radius:9px; padding:6px 8px; font-size:11px; color:var(--secondary-text-color); } .kp b { display:block; font-size:15px; font-weight:600; color:var(--primary-text-color); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; } .kp div { white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
    svg.mk { display:block; width:100%; height:auto; margin:4px 0 0; }
    .demo { display:flex; align-items:center; gap:6px; flex-wrap:wrap; padding:10px 16px 0; font-size:12px; color:var(--secondary-text-color); } .demo span { color:#ffd60a; font-weight:600; margin-right:4px; }
    .demo button { border:0; font:inherit; font-size:12px; height:26px; padding:0 10px; border-radius:13px; background:rgba(118,118,128,.24); color:var(--primary-text-color); cursor:pointer; } .demo button.on { background:#636366; }
    .bar.ab-t { height:12px; border-radius:5px; } .bar.ab-t i { cursor:pointer; }
    .abi { margin-top:6px; padding:6px 9px; border-left:3px solid; border-radius:4px 8px 8px 4px; background:rgba(118,118,128,.16); font-size:12px; color:var(--secondary-text-color); } .abi b { font-weight:600; }
    .r.big { min-height:56px; } .r.big .bd { flex-basis:60px; width:60px; height:56px; } .r.big .nm { padding:9px 0; } .r.big > .st { padding-top:16px; }
    .pv { display:block; width:60px; aspect-ratio:3/2; border-radius:6px; background:rgba(118,118,128,.3) center/contain no-repeat; box-shadow:0 0 0 .5px rgba(255,255,255,.15); }
    .chev { --mdc-icon-size:18px; color:var(--secondary-text-color); opacity:.7; display:flex; }
    .ci { display:flex; justify-content:space-between; gap:8px; font-size:11px; color:var(--secondary-text-color); padding:0 0 10px; }
    .bar { display:flex; gap:2px; height:8px; border-radius:4px; overflow:hidden; margin-top:2px; }
    .bar i { display:block; height:100%; }
    .ab { flex:0 0 100%; padding:6px 0 4px; }
    .bl { display:flex; gap:2px; margin-top:3px; font-size:10px; line-height:12px; color:var(--secondary-text-color); font-variant-numeric:tabular-nums; }
    .bl span { display:block; min-width:0; overflow:hidden; white-space:nowrap; text-align:center; }
    .tt { display:flex; justify-content:space-between; margin-top:3px; font-size:11px; line-height:14px; color:var(--secondary-text-color); font-variant-numeric:tabular-nums; }
    .tt > span { display:inline-flex; align-items:center; gap:3px; }
    .tt ha-icon { --mdc-icon-size:12px; display:flex; }
    .ab .lg { display:flex; justify-content:space-between; font-size:11px; color:var(--secondary-text-color); margin-top:5px; }
    .tl { display:flex; gap:8px; overflow-x:auto; scrollbar-width:none; -webkit-overflow-scrolling:touch; padding:4px 0 10px; }
    .tl::-webkit-scrollbar { display:none; }
    .tl button { flex:0 0 100px; border:0; padding:0; background:none; font:inherit; font-size:11px; line-height:1.2; color:var(--secondary-text-color); text-align:center; cursor:pointer; -webkit-tap-highlight-color:transparent; }
    .tl button i { display:block; width:100px; height:66px; border-radius:12px; margin-bottom:4px; background:center top/cover no-repeat; background-clip:padding-box; box-sizing:border-box; border:2px solid transparent; }
    .tl button i.no { background-color:rgba(118,118,128,.24); }
    .tl button.on i { border-color:${C.orange}; }
    .tl button.on { color:var(--primary-text-color); }
    .tl button i ha-icon { --mdc-icon-size:22px; display:flex; height:100%; align-items:center; justify-content:center; color:var(--secondary-text-color); }
    .r > .seg, .r > .pg, .r > .ab, .r > .ex { align-self:stretch; }
    .seg { position:relative; isolation:isolate; touch-action:pan-y; flex:0 0 100%; box-sizing:border-box; display:flex; padding:2px; border-radius:var(--kasten-rundung,18px); background:rgba(118,118,128,.2); margin:0 0 10px; }
    .seg button { flex:1; border:0; background:none; color:var(--secondary-text-color); font:inherit; font-size:12px; line-height:16px; padding:7px 2px; border-radius:var(--kasten-rundung,18px); cursor:pointer; -webkit-tap-highlight-color:transparent; }
    .seg button.on { background:var(--pb,var(--auswahl-pille,rgba(255,255,255,.2))); color:var(--pt,#fff); }
    .wn { --c:${C.red}; border-radius:var(--kasten-rundung,18px); padding:6px 10px; margin-bottom:4px; font-size:12px; line-height:1.35; display:flex; gap:8px; align-items:center; color:var(--secondary-text-color); background:rgba(255,69,58,.14); } .wn b { font-weight:500; color:var(--c); }
    @keyframes sacup { 0% { transform:translateY(5px); opacity:0; } 50% { opacity:1; } 100% { transform:translateY(0); opacity:1; } }
    .a-up { animation:sacup 1.4s ease-in-out infinite; }
    @keyframes sacfill { 0% { clip-path:inset(100% 0 0 0); } 60%, 100% { clip-path:inset(0 0 0 0); } }
    .a-fill { animation:sacfill 4s ease-in-out infinite; } /* v2.27: ruhiger */
    @keyframes sacpulse { 0%, 100% { opacity:1; } 50% { opacity:.45; } }
    .a-pulse { animation:sacpulse 2s ease-in-out infinite; }
    .pg { flex:0 0 100%; height:6px; border-radius:3px; background:rgba(118,118,128,.3); overflow:hidden; margin:-4px 0 10px; }
    .pg i { display:block; height:100%; border-radius:3px; transition:width .6s; }
    .r[data-lx] { min-height:52px; } .r[data-lx] .bd { height:52px; } .r[data-lx] .nm { padding:15px 0; } .r[data-lx] > .st { padding-top:15px; padding-bottom:10px; }
    .lsl { display:flex; align-items:center; gap:10px; padding:2px 0 10px; font-size:12px; color:var(--secondary-text-color); }
    .lsl ha-icon { --mdc-icon-size:18px; display:flex; }
    .lsl span { min-width:36px; text-align:right; font-variant-numeric:tabular-nums; }
    .lsl input { flex:1; -webkit-appearance:none; appearance:none; height:28px; margin:0; background:transparent; cursor:pointer; touch-action:none; }
    .lsl input::-webkit-slider-runnable-track { height:6px; border-radius:3px; background:linear-gradient(90deg, var(--lc) var(--p), rgba(118,118,128,.3) var(--p)); }
    .lsl input::-moz-range-track { height:6px; border-radius:3px; background:linear-gradient(90deg, var(--lc) var(--p), rgba(118,118,128,.3) var(--p)); }
    .lsl input::-webkit-slider-thumb { -webkit-appearance:none; width:20px; height:20px; margin-top:-7px; border-radius:50%; background:#fff; box-shadow:0 1px 4px rgba(0,0,0,.4); }
    .lsl input::-moz-range-thumb { width:20px; height:20px; border:0; border-radius:50%; background:#fff; box-shadow:0 1px 4px rgba(0,0,0,.4); }
    .lsw { display:flex; flex-wrap:wrap; gap:10px; padding:0 0 12px 28px; }
    .lsw button { width:28px; height:28px; border-radius:50%; border:0; padding:0; cursor:pointer; box-shadow:inset 0 0 0 1px rgba(255,255,255,.15); -webkit-tap-highlight-color:transparent; }
    .lsw button.on { box-shadow:0 0 0 2px var(--ha-card-background, #1c1c1e), 0 0 0 4px #fff; }
    .wn ha-icon { --mdc-icon-size:16px; flex:0 0 16px; display:flex; color:var(--c); }
  `;

  const morph = (a, b) => {
    const an = Array.from(a.childNodes), bn = Array.from(b.childNodes);
    bn.forEach((y, i) => {
      const x = an[i];
      if (!x) { a.appendChild(y); return; }
      if (x.nodeType !== y.nodeType || x.nodeName !== y.nodeName) { a.replaceChild(y, x); return; }
      if (x.nodeType !== 1) { if (x.nodeValue !== y.nodeValue) x.nodeValue = y.nodeValue; return; }
      if (x.localName === 'ha-icon' && (x.getAttribute('style') !== y.getAttribute('style') || x.getAttribute('class') !== y.getAttribute('class'))) { a.replaceChild(y, x); return; }
      if (x.localName === 'input' && x !== (x.getRootNode().activeElement) && !x._drag && x.value !== y.getAttribute('value')) x.value = y.getAttribute('value');
      if (!x.localName.includes('-')) Array.from(x.attributes).forEach((at) => { if (!y.hasAttribute(at.name)) x.removeAttribute(at.name); });
      Array.from(y.attributes).forEach((at) => { if (x.getAttribute(at.name) !== at.value) x.setAttribute(at.name, at.value); });
      morph(x, y);
    });
    for (let i = an.length - 1; i >= bn.length; i--) a.removeChild(an[i]);
  };
  const esc = (s) => String(s == null ? '' : s).replace(/[<>&"]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' }[c]));
  const num = (v, d = 0) => { const n = parseFloat(v); return isNaN(n) ? d : n; };
  const fmt = (v, d = 1) => num(v).toFixed(d).replace('.', ',');
  // v2.30/2.31: Sauna-Temperaturfarben, fliessend: rot (ab ~90) -> orange (~72) -> gelb (~52) -> grau (~32)
  const TB = 'todo.sauna_tagebuch';
  const TSTUF = [[90, [255, 69, 58]], [72, [245, 99, 0]], [52, [255, 214, 10]], [32, [142, 142, 147]]]; // v2.31: fliessender Verlauf statt Stufen
  const tCol = (v) => { const T = TSTUF; if (v >= T[0][0]) return T[0][1]; if (v <= T[T.length - 1][0]) return T[T.length - 1][1];
    for (let i = 0; i < T.length - 1; i++) if (v <= T[i][0] && v >= T[i + 1][0]) { const k = (v - T[i + 1][0]) / (T[i][0] - T[i + 1][0]); return T[i + 1][1].map((c, j) => Math.round(c + (T[i][1][j] - c) * k)); } return T[0][1]; };
  const tGrad = (id, Y, vTop, vBot) => `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="${Y(vTop).toFixed(1)}" x2="0" y2="${Y(vBot).toFixed(1)}">${Array.from({ length: 13 }, (_, i) => { const k = i / 12; return `<stop offset="${k.toFixed(3)}" stop-color="rgb(${tCol(vTop - (vTop - vBot) * k).join(',')})"/>`; }).join('')}</linearGradient>`;
  // weiche Kurve (monoton, keine Ueberschwinger) wie bei der Aussentemperatur; vorher auf hoechstens ~160 Punkte ausduennen
  const glatt = (A, X, Y) => { if (!A.length) return ''; const step = Math.max(1, Math.ceil(A.length / 160)), Q = A.filter((p, i) => i % step === 0 || i === A.length - 1).map(([t, v]) => [X(t), Y(v)]), n = Q.length, f = (v) => v.toFixed(1);
    if (n < 3) return Q.map((q, i) => (i ? 'L' : 'M') + f(q[0]) + ',' + f(q[1])).join('');
    const dx = [], m = []; for (let i = 0; i < n - 1; i++) { dx.push(Math.max(1e-6, Q[i + 1][0] - Q[i][0])); m.push((Q[i + 1][1] - Q[i][1]) / dx[i]); }
    const tg = [m[0]]; for (let i = 1; i < n - 1; i++) tg.push(m[i - 1] * m[i] <= 0 ? 0 : (m[i - 1] + m[i]) / 2); tg.push(m[n - 2]);
    for (let i = 0; i < n - 1; i++) { if (m[i] === 0) { tg[i] = 0; tg[i + 1] = 0; continue; } const a = tg[i] / m[i], b = tg[i + 1] / m[i], h = a * a + b * b; if (h > 9) { const t = 3 / Math.sqrt(h); tg[i] = t * a * m[i]; tg[i + 1] = t * b * m[i]; } }
    let d = `M${f(Q[0][0])},${f(Q[0][1])}`; for (let i = 0; i < n - 1; i++) { const h = dx[i] / 3; d += `C${f(Q[i][0] + h)},${f(Q[i][1] + tg[i] * h)} ${f(Q[i + 1][0] - h)},${f(Q[i + 1][1] - tg[i + 1] * h)} ${f(Q[i + 1][0])},${f(Q[i + 1][1])}`; } return d; };
  const kurve = (id, A, X, Y, H, vTop, vBot) => { const d = glatt(A, X, Y); if (!d) return ''; const x0 = X(A[0][0]).toFixed(1), x1 = X(A[A.length - 1][0]).toFixed(1);
    return `<defs>${tGrad(id + 'g', Y, vTop, vBot)}<linearGradient id="${id}a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".32"/><stop offset=".8" stop-color="#fff" stop-opacity="0"/></linearGradient><mask id="${id}m"><rect x="-10" y="${(Y(vTop) - 2).toFixed(1)}" width="400" height="${(H - Y(vTop) + 4).toFixed(1)}" fill="url(#${id}a)"/></mask></defs>`
      + `<path d="${d}L${x1},${H}L${x0},${H}Z" fill="url(#${id}g)" mask="url(#${id}m)"/><path d="${d}" fill="none" stroke="url(#${id}g)" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>`; };
  // v2.79: echter Aufheizbeginn = letzter Messwert vor dem schnellen Anstieg (ab 5 °C in 15 min); langsames Erwaermen ueber den Tag zaehlt nicht. Gleich fuer Kurve und Ablauf
  const heizStart = (P) => { if (!P || P.length < 3) return null; const W = 15 * 60000; let r = -1, base = 0;
    for (let k = 1; k < P.length && r < 0; k++) { let m = P[k][1]; for (let q = k - 1; q >= 0; q--) { m = Math.min(m, P[q][1]); if (P[q][0] <= P[k][0] - W) break; } if (P[k][1] - m >= 5) { r = k; base = m; } }
    if (r < 0) { base = Math.min(...P.map((p) => p[1])); r = P.findIndex((p) => p[1] > base + 5); if (r < 0) return null; }
    let i = r; while (i > 0 && P[i - 1][1] > base + 1) i--; return i > 0 ? Math.max(P[i - 1][0], P[i][0] - 5 * 60000) : P[r][0]; };
  const hhmm = (dt) => String(dt.getHours()).padStart(2, '0') + ':' + String(dt.getMinutes()).padStart(2, '0');
  const ok = (v) => v != null && !['', 'unknown', 'unavailable'].includes(v);
  // v2.9: svg:NAME = eigenes Symbol aus /local/icons/NAME.svg (als Maske, folgt der Textfarbe) – ohne hass-fontawesome
  const ico = (icon, col = '', cls = '') => { if (String(icon).startsWith('svg:')) { const u = `url(/local/icons/${String(icon).slice(4)}.svg) center/contain no-repeat`;
    return `<ha-icon${cls ? ` class="${cls}"` : ''} style="display:inline-block;flex:none;width:var(--mdc-icon-size,24px);height:var(--mdc-icon-size,24px);background:currentColor;-webkit-mask:${u};mask:${u};${col ? `color:${col};` : ''}"></ha-icon>`; }
    return `<ha-icon icon="${icon}"${cls ? ` class="${cls}"` : ''}${col ? ` style="color:${col}"` : ''}></ha-icon>`; };
  // Lichtfarben: aktuelle Farbe fuer das Symbol, Auswahl fuer die Lampe
  const k2rgb = (k) => { const t = k / 100; const r = t <= 66 ? 255 : 329.7 * Math.pow(t - 60, -0.1332); const g = t <= 66 ? 99.47 * Math.log(t) - 161.1 : 288.1 * Math.pow(t - 60, -0.0755); const b = t >= 66 ? 255 : t <= 19 ? 0 : 138.5 * Math.log(t - 10) - 305;
    return [r, g, b].map((x) => Math.max(0, Math.min(255, Math.round(x)))); };
  const lightCol = (a) => { const c = a.color_mode === 'color_temp' && a.color_temp_kelvin ? k2rgb(a.color_temp_kelvin) : a.rgb_color; return c ? `rgb(${c.join(',')})` : C.yellow; };
  const LCOL = [['Warmweiß', { k: 2700 }], ['Neutral', { k: 4000 }], ['Orange', { rgb: [255, 116, 0] }], ['Rot', { rgb: [255, 0, 0] }], ['Pink', { rgb: [255, 45, 120] }], ['Lila', { rgb: [175, 82, 222] }], ['Blau', { rgb: [10, 132, 255] }], ['Türkis', { rgb: [100, 210, 255] }], ['Grün', { rgb: [48, 209, 88] }]]
    .map(([n, v]) => [n, Object.assign(v, { css: v.k ? `rgb(${k2rgb(v.k).join(',')})` : `rgb(${v.rgb.join(',')})` })]);
  const sameCol = (a, v) => v.k ? a.color_mode === 'color_temp' && Math.abs((a.color_temp_kelvin || 0) - v.k) < 250 : a.color_mode !== 'color_temp' && a.rgb_color && a.rgb_color.every((x, i) => Math.abs(x - v.rgb[i]) < 30);
  // Tendenz-Thermometer (15.12.2026): Saeule in der Farbe/Hoehe des Werts, Pfeile = Tendenz (hoch rot, runter blau, konstant weiss zur Seite)
  let thN = 0;

  // v2.61 (16.12.2026): Option animation: fluss – Tendenz-Winkel als gleichmaessiges Laufband, grosser Pfeil weich und durchgehend
  let FL = false;
  const FLG = { s: [4.5, 2.5, (d, k) => d === 'up' ? (y => `3 ${y + 5} 8 ${y} 13 ${y + 5}`)(16 - k * 4.5) : d === 'down' ? (y => `3 ${y} 8 ${y + 5} 13 ${y}`)(7 + k * 4.5) : (x => `${x} 9 ${x + 5} 14 ${x} 19`)(1 + k * 4.5)],
    t: [27, 9, (d, k) => d === 'up' ? (y => `326 ${y + 22} 350 ${y} 374 ${y + 22}`)(281 - k * 27) : d === 'down' ? (y => `326 ${y} 350 ${y + 22} 374 ${y}`)(237 + k * 27) : (x => `${x} 235 ${x + 22} 259 ${x} 283`)(340 + k * 27)] };
  const flMv = (d, a) => d === 'up' ? `0 ${-a}` : d === 'down' ? `0 ${a}` : `${a} 0`;
  const flussCh = (dir, g) => { const [st, w, P] = FLG[g], c = dir === 'up' ? '#ff453a' : dir === 'down' ? '#0a84ff' : '#ffffff', o = [0, .55, 1, .55, 0]; let s = '';
    for (let k = 0; k < 4; k++) s += `<polyline points="${P(dir, k - 0.5)}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity="${o[k]}"><animateTransform attributeName="transform" type="translate" values="0 0;${flMv(dir, st)}" dur="1.6s" repeatCount="indefinite"/><animate attributeName="opacity" values="${o[k]};${o[k + 1]}" dur="1.6s" repeatCount="indefinite"/></polyline>`;
    return s; };
  const bigFluss = (dir) => { const c = dir === 'up' ? '#ff453a' : '#0a84ff', p = dir === 'up' ? '32 44 32 20 26.21 26.89 32 20 37.78 26.89' : '32 20 32 44 26.21 37.11 32 44 37.78 37.11'; let s = '';
    for (let j = 0; j < 2; j++) s += `<polyline points="${p}" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" opacity="0"><animateTransform attributeName="transform" type="translate" values="${flMv(dir, -5)};${flMv(dir, 5)}" calcMode="spline" keySplines="0.3 0 0.7 1" dur="1.2s" begin="${-j * 0.6}s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;1;0" keyTimes="0;.45;1" dur="1.2s" begin="${-j * 0.6}s" repeatCount="indefinite"/></polyline>`;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">${s}</svg>`; };
  // v2.67 (16.12.2026): Option animation: aufbau – Winkel erscheinen 1 → 2 → 3 weich, wandern leicht, verblassen gemeinsam
  let AB = false;
  const aufbauPf = (dir) => { const P = FLG.s[2], c = dir === 'up' ? '#ff453a' : dir === 'down' ? '#0a84ff' : '#ffffff', sp = 'calcMode="spline" keySplines="0 0 1 1;0.4 0 0.6 1;0 0 1 1;0.4 0 0.6 1;0 0 1 1"'; let s = '';
    for (let i = 0; i < 3; i++) { const a = (i * 0.13).toFixed(2), b = (i * 0.13 + 0.22).toFixed(2), kt = `0;${a};${b};.6;.86;1`;
      s += `<polyline points="${P(dir, i)}" fill="none" stroke="${c}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" opacity="0"><animateTransform attributeName="transform" type="translate" values="${flMv(dir, -2)};${flMv(dir, -2)};0 0;${flMv(dir, 1)};${flMv(dir, 3)};${flMv(dir, 3)}" keyTimes="${kt}" ${sp} dur="2.8s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;0;.95;.95;0;0" keyTimes="${kt}" ${sp} dur="2.8s" repeatCount="indefinite"/></polyline>`; }
    return `<svg viewBox="0 0 16 28" xmlns="http://www.w3.org/2000/svg" style="display:block;width:100%;height:100%;overflow:visible">${s}</svg>`; };
  // v2.68 (16.12.2026): Option animation: thermo – kleine Winkel mit derselben Animation wie die Winkel im Tendenz-Thermometer (3 s, fast gleichzeitig, weich rein/raus)
  let TA = false;
  const thermoPf = (dir) => { const P = (d, k) => d === 'up' ? (y => `3 ${y + 5} 8 ${y} 13 ${y + 5}`)(17 - k * 5.5) : d === 'down' ? (y => `3 ${y} 8 ${y + 5} 13 ${y}`)(6 + k * 5.5) : (x => `${x} 9 ${x + 5} 14 ${x} 19`)(k * 5.5), c = dir === 'up' ? '#ff453a' : dir === 'down' ? '#0a84ff' : '#ffffff', ks = '.55, 0, .1, 1; .55, 0, .1, 1'; let s = '';
    ['-1s', '-1.1s', '-1.2s'].forEach((b, n) => { s += `<polyline points="${P(dir, n)}" fill="none" stroke="${c}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" opacity="0"><animateTransform attributeName="transform" type="translate" values="${flMv(dir, -5)}; 0 0; ${flMv(dir, 5)}" begin="${b}" dur="2.4s" calcMode="spline" keySplines="${ks}" repeatCount="indefinite"/><animate attributeName="opacity" values="0; 1; 0" begin="${b}" dur="2.4s" calcMode="spline" keySplines="${ks}" repeatCount="indefinite"/></polyline>`; });
    return `<svg viewBox="0 0 16 28" xmlns="http://www.w3.org/2000/svg" style="display:block;width:100%;height:100%;overflow:visible">${s}</svg>`; };
  const thermoSvg = (dir, col, fill) => {
    const id = 'th' + (++thN), y = (300 - Math.min(1, Math.max(0, fill)) * 150).toFixed(1), B = ['-1s', '-1.1s', '-1.2s'], ks = '.55, 0, .1, 1; .55, 0, .1, 1';
    const pc = dir === 'up' ? '#ff453a' : dir === 'down' ? '#0a84ff' : '#ffffff';
    const ch = FL ? flussCh(dir, 't') : B.map((b, n) => {
      const pts = dir === 'up' ? `326 ${281 - n * 27 + 22} 350 ${281 - n * 27} 374 ${281 - n * 27 + 22}` : dir === 'down' ? `326 ${237 + n * 27} 350 ${259 + n * 27} 374 ${237 + n * 27}` : `${340 + n * 27} 235 ${362 + n * 27} 259 ${340 + n * 27} 283`;
      const tv = dir === 'up' ? '0 30; 0 0; 0 -30' : dir === 'down' ? '0 -30; 0 0; 0 30' : '-20 0; 0 0; 20 0';
      return `<polyline points="${pts}" fill="none" stroke="${pc}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" opacity="0"><animateTransform attributeName="transform" type="translate" values="${tv}" begin="${b}" dur="3s" calcMode="spline" keySplines="${ks}" repeatCount="indefinite"/><animate attributeName="opacity" values="0; 1; 0" begin="${b}" dur="3s" calcMode="spline" keySplines="${ks}" repeatCount="indefinite"/></polyline>`;
    }).join('');
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><defs><linearGradient id="${id}a" x1="-7.17" y1="36.31" x2="116.44" y2="250.4" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#515a69" stop-opacity=".05"/><stop offset=".45" stop-color="#6b7280" stop-opacity=".05"/><stop offset="1" stop-color="#384354" stop-opacity=".1"/></linearGradient><linearGradient id="${id}b" x1="-8.67" y1="33.71" x2="117.94" y2="253" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#d4d7dd"/><stop offset=".45" stop-color="#d4d7dd"/><stop offset="1" stop-color="#bec1c6"/></linearGradient></defs>` +
      `<circle cx="256" cy="336" r="36" fill="${col}"/><path d="M256,${y}V336" fill="none" stroke="${col}" stroke-linecap="round" stroke-width="24"><animateTransform attributeName="transform" type="translate" values="0 0; 0 4; 0 0" dur="2s" calcMode="spline" keySplines=".42, 0, .58, 1; .42, 0, .58, 1" repeatCount="indefinite"/></path>` +
      `<path transform="translate(197 117)" d="M115,218.16C115,249.55,89.93,275,59,275S3,249.55,3,218.16a57,57,0,0,1,24-46.6V35.48a32,32,0,1,1,64,0V171.56A57,57,0,0,1,115,218.16ZM63,83H91M63,51H91M63,115H91" stroke-linecap="round" stroke-linejoin="round" stroke-width="6" fill="url(#${id}a)" stroke="url(#${id}b)"/>${ch}</svg>`;
  };
  const THDIR = { 'Steigend': 'up', 'Fallend': 'down', 'Konstant': 'flat' };
  const PHI = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><polyline points="32 44 32 20 26.21 26.89 32 20 37.78 26.89" fill="none" stroke="#ff453a" stroke-linecap="round" stroke-linejoin="round" stroke-width="3"><animateTransform attributeName="transform" type="translate" values="0 0; 0 0; 0 -9; 0 -9" dur="1.5s" keyTimes="0;0.5;0.9;1" repeatCount="indefinite"/><animate attributeName="opacity" values="0;1;1;0;0" dur="1.5s" keyTimes="0;0.3;0.8;0.9;1" repeatCount="indefinite"/></polyline></svg>';
  // v2.45 (16.12.2026): Option tendenz: pfeile – statt Thermometer nur 3 kleine animierte Winkel (rot steigend, weiss konstant, blau fallend; stark = schneller)
  const tendPfeile = (dir, fast) => { if (AB) return aufbauPf(dir); if (TA) return thermoPf(dir); if (FL) return `<svg viewBox="0 0 16 28" xmlns="http://www.w3.org/2000/svg" style="display:block;width:100%;height:100%;overflow:visible">${flussCh(dir, 's')}</svg>`; const d = fast ? 1.4 : 2.4, c = dir === 'up' ? '#ff453a' : dir === 'down' ? '#0a84ff' : '#ffffff'; let s = '';
    for (let i = 0; i < 3; i++) { const b = (-i * d / 3).toFixed(2); let pts, mv;
      if (dir === 'up') { const y = 16 - i * 4.5; pts = `3 ${y + 5} 8 ${y} 13 ${y + 5}`; mv = '0 4;0 -4'; }
      else if (dir === 'down') { const y = 7 + i * 4.5; pts = `3 ${y} 8 ${y + 5} 13 ${y}`; mv = '0 -4;0 4'; }
      else { const x = 1 + i * 4.5; pts = `${x} 9 ${x + 5} 14 ${x} 19`; mv = '-2 0;2 0'; }
      s += `<polyline points="${pts}" fill="none" stroke="${c}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" opacity="0"><animateTransform attributeName="transform" type="translate" values="${mv}" dur="${d}s" begin="${b}s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;.95;0" dur="${d}s" begin="${b}s" repeatCount="indefinite"/></polyline>`; }
    return `<svg viewBox="0 0 16 28" xmlns="http://www.w3.org/2000/svg" style="display:block;width:100%;height:100%;overflow:visible">${s}</svg>`; };
  const TPF = { 'Stark Steigend': ['up', 1], 'Steigend': ['up', 0], 'Konstant': ['flat', 0], 'Fallend': ['down', 0], 'Stark Fallend': ['down', 1] };
  const PM = '<span class="pw"><span class="pc"><ha-icon class="p" icon="mdi:plus-circle-outline"></ha-icon><ha-icon class="m" icon="mdi:minus-circle-outline"></ha-icon></span></span>';

  class SaunaCard extends HTMLElement {
    setConfig(c) {
      this._c = c || {}; this._e = Object.assign({}, DEF, this._c.entities || {}); this._sig = '';
      try { this._open = JSON.parse(localStorage.getItem('sac-open') || 'null') || {}; } catch (e) { this._open = {}; }
    }
    getCardSize() { return 10; }
    getGridOptions() { return { columns: 12, rows: 'auto' }; }
    connectedCallback() { this._iv = setInterval(() => { this._sig = ''; if (this._c && this._c.demo && this._hassReal) this.hass = this._hassReal; else this._render(); }, 60000); }
    disconnectedCallback() { clearInterval(this._iv); clearInterval(this._tk); this._tk = null; clearTimeout(this._scrT); this._scrOn = null; this._scrAkt = false; }
    // v2.17: Demo (Option demo: true) – spielt Aufheizen, Gang, Pause, Fertig und Rueckblick mit erfundenen Werten durch; schaltet nichts (Dienste werden nicht ausgefuehrt)
    _demoHass(h) {
      const sz = this._dz || (this._dz = { s: 'gang', at: Date.now() }), now = Date.now(), mn = 60000, E = this._e;
      const hm = (t) => hhmm(new Date(t)), A = (a, b) => `${hm(now - a * mn)}-${hm(now - b * mn)}`;
      const o = {}, set = (k, v) => { o[E[k]] = { entity_id: E[k], state: String(v), attributes: (h.states[E[k]] || {}).attributes || {}, last_changed: new Date(sz.at).toISOString() }; };
      const S = sz.s; let el = (now - sz.at) / mn;
      set('session', ['gang', 'pause'].includes(S) ? 'on' : 'off'); set('gang_aktiv', S === 'gang' ? 'on' : 'off'); set('heizt', S === 'heizen' ? 'on' : 'off'); set('test', 'off');
      set('melder', 'on'); set('melder_offline', 'off');
      if (S === 'heizen') { set('temp', Math.min(79, 55 + el * 1.2).toFixed(1)); set('rate', '1.2'); set('aufheiz', `${Math.max(1, Math.round(20 - el))} Minuten (${hm(now + (20 - el) * mn)})`); set('ablauf', ''); set('gaenge', 0); set('gang_dauer', 'unknown'); set('zeit', 'nicht gestartet'); }
      if (S === 'gang') { set('temp', '87.5'); set('rate', '0'); set('aufheiz', 'erreicht'); set('ablauf', `${A(100, 87)};${A(65, 51)}`); set('gaenge', 2); set('gang_start', new Date(sz.at - 8.2 * mn).toISOString()); set('gang_dauer', `3. Gang ${Math.floor(8.2 + el)} min`); set('zeit', '1 h 52 min'); }
      if (S === 'pause') { set('temp', '84.0'); set('rate', '0'); set('aufheiz', 'erreicht'); set('ablauf', `${A(100, 87)};${A(65, 51)};${A(28, 6)}`); set('gaenge', 3); set('gang_dauer', `Abkühlpause ${Math.floor(6 + el)} min`); set('zeit', '1 h 58 min'); }
      if (S === 'fertig') { set('temp', '61.0'); set('rate', '-0.4'); set('aufheiz', 'erreicht'); set('ablauf', `${A(170, 157)};${A(135, 121)};${A(98, 86)};${A(65, 53)}`); set('gaenge', 4); set('gang_dauer', 'unknown'); set('zeit', '2 h 50 min'); }
      if (S === 'rueck') { set('temp', '9.0'); set('rate', '0'); set('aufheiz', 'unknown'); set('ablauf', ''); set('gaenge', 0); set('gang_dauer', 'unknown'); set('zeit', 'nicht gestartet'); }
      const pts = () => { const P = [], G = String(o[E.ablauf].state).split(';').filter((x) => x.includes('-')); const end = S === 'fertig' ? 50 : 0, start = S === 'heizen' ? 40 : S === 'fertig' ? 240 : 170;
        for (let k = start; k >= end - (S === 'fertig' ? 50 : 0); k--) { const t = now - k * mn; let v;
          if (S === 'heizen') v = 19 + Math.max(0, 40 - k) * 0.9; else if (S === 'rueck') v = 9; else { const hz = start - 10; v = k > hz ? 19 : k > hz - 52 ? 19 + 63 * (1 - Math.exp(-(hz - k) / 24)) / (1 - Math.exp(-52 / 24)) : 85;
            G.forEach((g) => { const [a, b] = g.split('-'), d0 = new Date(t), at = (x) => { const [hh, mm] = x.split(':').map(Number); const d = new Date(t); d.setHours(hh, mm, 0, 0); return +d; }; const ta = at(a), tb = at(b);
              if (t >= ta && t <= tb) { const q = (t - ta) / Math.max(1, tb - ta); v = q < 0.15 ? 85 - 6 * q / 0.15 : 79 + 11 * (q - 0.15) / 0.85; } });
            if (S === 'fertig' && k < 53) v = Math.max(61, 85 - (53 - k) * 0.5); }
          P.push({ lu: t / 1000, s: v.toFixed(1) }); } return P; };
      return Object.assign({}, h, { states: Object.assign({}, h.states, o), callService: () => Promise.resolve(),
        callWS: (m) => (m && m.type === 'history/history_during_period' ? Promise.resolve({ [E.temp]: pts() }) : h.callWS(m)) });
    }
    set hass(h) { this._hassReal = h; if (this._c && this._c.demo) h = this._demoHass(h); this._hass = h; if (window.saunaAufguesse) window.saunaAufguesse.laden(h, () => this._render()); this._render(); }
    _s(k) { const id = this._e[k]; return id ? this._hass.states[id] : undefined; }
    _v(k) { const s = this._s(k); return s ? s.state : ''; }
    _on(k) { return this._v(k) === 'on'; }

    _render() {
      const H = this._hass; if (!H || !this._c || this._scrAkt) return; // v2.80: beim Abfahren der Kurve nicht neu zeichnen
      const sig = Object.values(this._e).map((id) => { const s = H.states[id]; return s ? s.state + '|' + (s.last_changed || '') + '|' + ((s.attributes || {}).brightness || '') : '-'; }).join(';') + '|' + new Date().getMinutes() + '|' + (this._histAt || 0) + '|' + (window.__aufg ? window.__aufg.list.map((a) => a.n + ':' + JSON.stringify(a.z || {})).join(',') : '');
      if (sig === this._sig) return; this._sig = sig;
      try {
        const root = this.shadowRoot || this.attachShadow({ mode: 'open' });
        if (!root.querySelector('ha-card')) { root.innerHTML = `<style>${CSS}</style><ha-card></ha-card>`; root.querySelector('ha-card').addEventListener('click', (ev) => this._click(ev));
          const card = root.querySelector('ha-card');
          card.addEventListener('pointerdown', (ev) => { const i = ev.target.closest && ev.target.closest('[data-lbr]'); if (i) i._drag = true; });
          // v2.80: Temperaturkurve abfahren (Finger/Maus)
          card.addEventListener('pointerdown', (ev) => { const c = ev.target.closest('.ch[data-sc]'); if (!c) return; if (this._scrOn && this._scrOn !== c) this._scrOn.querySelectorAll('.scl,.scd,.sct').forEach((e) => { e.style.opacity = 0; }); this._scrOn = c; this._scrX0 = ev.clientX; this._scrub(ev); });
          card.addEventListener('pointermove', (ev) => { const c = ev.target.closest('.ch[data-sc]');
            if (this._scrOn && (ev.buttons || ev.pointerType !== 'mouse')) { if (Math.abs(ev.clientX - this._scrX0) > 6) { try { this._scrOn.setPointerCapture(ev.pointerId); } catch (e) {} } this._scrub(ev); }
            else if (ev.pointerType === 'mouse') { if (this._scrOn && this._scrOn !== c) this._scrEnd(true); if (c) { this._scrOn = c; this._scrX0 = ev.clientX; this._scrub(ev); } } });
          ['pointerup', 'pointercancel'].forEach((n) => card.addEventListener(n, () => this._scrEnd()));
          card.addEventListener('pointerleave', (ev) => { if (ev.pointerType === 'mouse') this._scrEnd(true); });
          card.addEventListener('input', (ev) => { const i = ev.target; if (!i.dataset || !i.dataset.lbr) return; i.style.setProperty('--p', i.value + '%'); const sp = i.nextElementSibling; if (sp) sp.textContent = i.value + ' %'; });
          card.addEventListener('change', (ev) => { const i = ev.target; if (!i.dataset || !i.dataset.lbr) return; i._drag = false; this._hass.callService('light', 'turn_on', { entity_id: this._e[i.dataset.lbr], brightness_pct: +i.value }); }); }
        if (this._chartOpen() || ok(this._v('ablauf')) || this._on('session')) this._hist();
        this._stats(); this._tbLaden();
        const html = this._html();
        if (html !== this._last) { const t = document.createElement('template'); t.innerHTML = html; const hc = root.querySelector('ha-card'), rz = window.__rolle ? window.__rolle(hc) : null; morph(hc, t.content); this._last = html; if (rz) rz(); }
        if (root.querySelector('.rg .tm') && !this._tk) this._tk = setInterval(() => this._tick(), 1000); // v2.16
      } catch (e) { console.error(TAG, e); (this.shadowRoot || this.attachShadow({ mode: 'open' })).innerHTML = `<ha-card style="padding:12px;color:#ff453a">${TAG} Fehler: ${esc(e && e.message || e)}</ha-card>`; }
    }

    // Kurve: Verlauf holen (alle 2 Minuten, solange die Kurve offen ist)
    async _hist() {
      if (this._hBusy || Date.now() - (this._hTry || 0) < 120000) return;
      this._hBusy = true; this._hTry = Date.now();
      try {
        const id = this._e.temp, r = await this._hass.callWS({ type: 'history/history_during_period', start_time: new Date(Date.now() - 8 * 3600000).toISOString(), entity_ids: [id], minimal_response: true, no_attributes: true, significant_changes_only: false });
        this._pts = ((r && r[id]) || []).map((x) => [(x.lu || x.lc) * 1000, parseFloat(x.s)]).filter((x) => !isNaN(x[1]));
        this._histAt = Date.now(); this._sig = ''; this._render();
      } catch (e) { /* kein Verlauf */ }
      this._hBusy = false;
    }
    _active() { return this._on('heizt') || num(this._v('rate')) >= 0.3 || this._on('test') || this._on('session') || this._on('gang_aktiv') || num(this._v('temp')) >= 50; }
    _chartOpen() { return this._chartMan != null ? this._chartMan : this._active(); }

    // Gaenge heute aus 'HH:MM-HH:MM;...' plus laufender Gang -> [[start, ende, live], ...] als Zeitstempel
    _gangs() {
      const raw = String(this._v('ablauf')).trim(), now = new Date(), d0 = new Date(now); d0.setHours(0, 0, 0, 0);
      const at = (s) => { const [h, m] = s.split(':').map(Number); return +d0 + (h * 60 + m) * 60000; };
      const g = ok(raw) ? raw.split(';').filter((x) => x.includes('-')).map((x) => { const [a, b] = x.split('-'); let s = at(a), e = at(b); if (e < s) e += 86400000; return [s, e, false]; }) : [];
      const cs = this._v('gang_start');
      if (this._on('gang_aktiv') && ok(cs) && !isNaN(Date.parse(cs))) g.push([Date.parse(cs), Date.now(), true]);
      return g;
    }

    // v2.12: kompakte Kurve (Variante E) – Gaenge rot auf der Linie und zart hinterlegt, Hoechstwert je Gang als rote Pille auf der Kurve, Aufheizen orange, gestrichelte Ziellinie
    // v2.34: gleiche Kurve fuer 'Jetzt' und den Rueckblick (opt = { P, G, id } -> vergangener Tag, ohne 'jetzt')
    _chart(opt) {
      const R = !!opt, allG = R ? opt.G : this._gangs(), pts = R ? opt.P.slice() : (this._pts || []).slice(), ziel = num(this._c.ziel, 80);
      if (!R) pts.push([Date.now(), num(this._v('temp'))]);
      if (R && pts.length) { let e = pts.length - 1; while (e > 0 && pts[e][1] < 40) e--; const gE = allG && allG.length ? Math.max(...allG.map((g) => g[1])) : 0; const tE = Math.min(pts[pts.length - 1][0], gE ? gE + 10 * 60000 : pts[e][0] + 30 * 60000); /* v2.75: Rueckblick bis 10 min nach dem letzten Gang */ while (pts.length > 2 && pts[pts.length - 1][0] > tE) pts.pop(); }
      const now = pts.length ? pts[pts.length - 1][0] : Date.now(), cur = pts.length ? pts[pts.length - 1][1] : 0;
      if (pts.length < 3) return `<div class="ci"><span>${R ? 'kein Verlauf gespeichert' : 'Verlauf wird geladen …'}</span></div>`;
      // Zeitfenster: ab etwa 20 min vor dem Aufheizen (erster Wert deutlich ueber dem Tiefststand), mindestens 90 min, hoechstens 8 h
      const lo = Math.min(...pts.map((p) => p[1])), rise = pts.find((p) => p[1] > lo + 5);
      let t0 = rise ? rise[0] - 20 * 60000 : now - 3 * 3600000; t0 = R ? Math.max(pts[0][0], rise ? (heizStart(pts) || rise[0]) - 5 * 60000 : t0) : Math.max(now - 8 * 3600000, Math.min(t0, now - 90 * 60000));
      const P = pts.filter((p) => p[0] >= t0); const pre = pts.filter((p) => p[0] < t0).pop(); if (pre) P.unshift([t0, pre[1]]);
      const vmin = Math.min(...P.map((p) => p[1])), vmax = Math.max(...P.map((p) => p[1])), kalt = vmax < 40;
      // kalt (Sauna aus): Achse eng um die Werte; sonst 10 bis 100 (bzw. Hoechstwert)
      const ymin = kalt ? Math.floor(vmin) - 1 : Math.min(10, Math.floor(vmin / 10) * 10), ymax = kalt ? Math.ceil(vmax) + 1 : Math.max(100, Math.ceil(vmax / 10) * 10 + 5);
      const W = 300, H = 50, X = (t) => (t - t0) / (now - t0) * W, Y = (v) => H - (v - ymin) / (ymax - ymin) * (H - 2), f = (v) => v.toFixed(1);
      const path = (A) => A.map(([t, v], i) => (i ? 'L' : 'M') + f(X(t)) + ',' + f(Y(v))).join(''), d = path(P);
      const lc = 'rgba(235,235,245,.85)';
      let s = `<svg viewBox="0 -20 ${W} ${H + 34}">`;
      const G = allG.filter(([a, b]) => b >= t0);
      G.forEach(([a, b, live], i) => { const x1 = X(Math.max(a, t0)), x2 = X(Math.min(b, now));
        s += `<rect x="${f(x1)}" y="-20" width="${f(Math.max(1.5, x2 - x1))}" height="${H + 20}" fill="${C.gang}" opacity="${live ? 0.07 : 0.1}"/>`;
        if (x2 - x1 >= 6) s += `<text x="${f((x1 + x2) / 2)}" y="${H - 4}" text-anchor="middle" font-size="9" fill="${C.gang}">${allG.length - G.length + i + 1}</text>`; });
      if (kalt) s += `<text x="2" y="9" font-size="8" fill="rgba(235,235,245,.5)">${fmt(vmax)}°</text><text x="2" y="${H - 2}" font-size="8" fill="rgba(235,235,245,.5)">${fmt(vmin)}°</text>`;
      else s += `<line x1="0" x2="${W}" y1="${f(Y(ziel))}" y2="${f(Y(ziel))}" stroke="rgba(235,235,245,.16)" stroke-dasharray="2 3" stroke-width=".6"/><text x="2" y="${f(Y(ziel) + 9)}" font-size="8" fill="rgba(235,235,245,.5)">${Math.round(ziel)}°</text>`;
      s += kurve(R ? opt.id || 'sar' : 'sak', P, X, Y, H, ymax, ymin); // v2.30: Farbverlauf nach Temperatur, weiche Kurve
      // Aufheizen orange: vom Anstieg bis zum ersten Erreichen der Zieltemperatur (bzw. bis jetzt)
      const hit = !kalt && rise && P.find((p) => p[0] >= rise[0] && p[1] >= ziel);
      // Gaenge rot auf der Linie, Hoechstwert je fertigem Gang als Pille (bei Platzmangel abwechselnd unter den Punkt)
      let lastX = -99, lastUp = false, gmax = null;
      G.forEach(([a, b, live]) => { const seg = P.filter((p) => p[0] >= a && p[0] <= b); if (seg.length < 2) return;
        const pk = seg.reduce((q, p) => (p[1] > q[1] ? p : q), seg[0]); if (!gmax || pk[1] > gmax[1]) gmax = pk;
        if (live) return;
        const px = Math.max(15, Math.min(W - 15, X(pk[0]))), up = px - lastX < 32 && !lastUp, py = Y(pk[1]) + (up ? 24 : 0); lastX = px; lastUp = up;
        s += `<circle cx="${f(X(pk[0]))}" cy="${f(Y(pk[1]))}" r="1.6" fill="#fff" stroke="${C.gang}" stroke-width="0.9"/><rect x="${f(px - 15)}" y="${f(py - 19)}" width="30" height="14" rx="7" fill="${C.gang}"/><text x="${f(px)}" y="${f(py - 8.5)}" text-anchor="middle" font-size="10" font-weight="600" fill="#fff">${Math.round(pk[1])}°</text>`; });
      if (!R) s += `<circle cx="${f(X(now))}" cy="${f(Y(cur))}" r="2.6" fill="rgb(${tCol(cur).join(',')})"/>`;
      const span = now - t0, step = span > 4 * 3600000 ? 7200000 : span > 2 * 3600000 ? 3600000 : 1800000;
      for (let t = Math.ceil(t0 / step) * step; t < now - span * 0.12; t += step) if (X(t) > 14) s += `<text x="${f(X(t))}" y="${H + 12}" text-anchor="middle" font-size="9" fill="rgba(235,235,245,.5)">${hhmm(new Date(t))}</text>`;
      s += `<text x="${W}" y="${H + 12}" text-anchor="end" font-size="9" fill="rgba(235,235,245,.5)">${R ? hhmm(new Date(now)) : 'jetzt'}</text></svg>`;
      const mx = P.reduce((m, p) => (p[1] > m[1] ? p : m), P[0]), n = allG.length;
      const info = `<div class="ci"><span>${hit ? `aufgeheizt in ${Math.round((hit[0] - (heizStart(pts.filter((p) => p[0] <= hit[0])) || rise[0])) / 60000)} min` : kalt ? 'Sauna aus' : `max. um ${hhmm(new Date(mx[0]))}`}</span><span>${n ? `${n} ${n === 1 ? 'Gang' : 'Gänge'} · ` : ''}max. ${Math.round(gmax ? gmax[1] : mx[1])}°</span></div>`;
      // v2.80: Daten fuer die ziehbare Linie (wie Aussentemperatur in der Wetterkarte)
      const sid = R ? opt.id || 'sar' : 'sak'; (this._sk = this._sk || {})[sid] = { t0, now, P, G: allG, hit: hit ? hit[0] : null, hs: kalt ? null : heizStart(hit ? pts.filter((p) => p[0] <= hit[0]) : pts) };
      return `<div class="ch" data-sc="${sid}">${s}<i class="scl"></i><i class="scd"></i><span class="sct"></span></div>${info}`;
    }
    // v2.80: Kurve mit dem Finger abfahren -> Uhrzeit, Temperatur, Abschnitt (Aufheizen/Gang/Pause mit Minute) und Tendenz
    _scrub(ev) {
      const el = this._scrOn, K = el && (this._sk || {})[el.dataset.sc]; if (!K || K.P.length < 2) return; clearTimeout(this._scrT); this._scrAkt = true;
      const r = el.getBoundingClientRect(), x = Math.max(0, Math.min(1, (ev.clientX - r.left) / r.width)), tm = K.t0 + x * (K.now - K.t0), P = K.P;
      const at = (t) => { if (t <= P[0][0]) return P[0][1]; const i = P.findIndex((p) => p[0] >= t); if (i < 0) return P[P.length - 1][1]; const a = P[i - 1], b = P[i]; return a[1] + (b[1] - a[1]) * (t - a[0]) / Math.max(1, b[0] - a[0]); };
      const v = at(tm), col = `rgb(${tCol(v).join(',')})`, path = el.querySelector('path[stroke-width="1.8"]');
      if (path) { let a = 0, b = path.getTotalLength(), q = null; for (let i = 0; i < 14; i++) { const m = (a + b) / 2; q = path.getPointAtLength(m); if (q.x < x * 300) a = m; else b = m; } el.querySelector('.scd').style.top = (q.y + 20) / 84 * 100 + '%'; }
      const mi = (a, b) => Math.max(0, Math.round((b - a) / 60000)), G = K.G || [], gi = G.findIndex(([a, b]) => tm >= a && tm <= b); let ph = '', pc = '';
      if (gi >= 0) { const [a, b, live] = G[gi]; ph = `${gi + 1}. Gang · Minute ${Math.max(1, Math.ceil((tm - a) / 60000))}${live ? '' : ` von ${mi(a, b)}`}`; pc = C.gang; }
      else { const vor = G.filter((g) => g[1] < tm).pop(), nach = G.find((g) => g[0] > tm);
        if (vor && nach) { ph = `Abkühlpause · Minute ${Math.max(1, Math.ceil((tm - vor[1]) / 60000))} von ${mi(vor[1], nach[0])}`; pc = C.blue; }
        else if (vor) ph = `${mi(vor[1], tm)} min nach dem ${G.length}. Gang`;
        else if (K.hs && tm < K.hs) ph = 'vor dem Aufheizen';
        else if (K.hs && (!K.hit || tm <= K.hit)) { ph = `Aufheizen · seit ${mi(K.hs, tm)} min`; pc = C.orange; }
        else if (K.hit && nach) ph = `noch ${mi(tm, nach[0])} min bis zum 1. Gang`; }
      const t1 = Math.max(P[0][0], tm - 150000), t2 = Math.min(P[P.length - 1][0], tm + 150000), rt = t2 > t1 ? (at(t2) - at(t1)) / ((t2 - t1) / 60000) : 0;
      const td = Math.abs(rt) < 0.15 ? 'hält die Temperatur' : `${rt > 0 ? 'steigt' : 'fällt'} ${Math.abs(rt).toFixed(1).replace('.', ',')}° pro min`;
      const L = el.querySelector('.scl'), D = el.querySelector('.scd'), T = el.querySelector('.sct');
      L.style.left = D.style.left = x * 100 + '%'; D.style.background = col; L.style.opacity = D.style.opacity = T.style.opacity = 1;
      T.innerHTML = `<div class="tr"><b>${hhmm(new Date(tm))}</b><b style="color:${col}">${Math.round(v)} °C</b></div>${ph ? `<div${pc ? ` style="color:${pc}"` : ''}>${ph}</div>` : ''}<div class="td">${td}</div>`;
      // Kaestchen neben der Linie (nicht unter dem Finger), auf der Seite mit mehr Platz
      const w = T.offsetWidth, px = x * r.width; T.style.left = Math.max(0, Math.min(r.width - w, x < 0.5 ? px + 12 : px - w - 12)) + 'px';
    }
    _scrEnd(sofort) {
      const el = this._scrOn; this._scrOn = null; if (!el) return; clearTimeout(this._scrT);
      this._scrT = setTimeout(() => { el.querySelectorAll('.scl,.scd,.sct').forEach((e) => { e.style.opacity = 0; }); this._scrAkt = false; this._sig = ''; this._render(); }, sofort ? 0 : 1800);
    }

    // v2.16: Ring fuer aktuellen Gang / Abkuehlpause (Ziel immer 15 min)
    _ringData(gm, pm) {
      const G = this._gangs(), live = G.length && G[G.length - 1][2], cs = this._v('gang_start');
      const t0 = live ? G[G.length - 1][0] : (ok(cs) && !isNaN(Date.parse(cs)) ? Date.parse(cs) : null);
      if (pm) { const pe = G.length && !G[G.length - 1][2] ? G[G.length - 1][1] : null, sek = pe && Date.now() - pe >= 0 && Date.now() - pe < 3 * 3600000 ? (Date.now() - pe) / 1000 : num(pm[1]) * 60; return { pause: true, n: G.length, sek, G, pe }; }
      const sek = t0 ? Math.max(0, (Date.now() - t0) / 1000) : num(gm && gm[2]) * 60;
      return { pause: false, n: gm ? num(gm[1]) : Math.max(1, G.length), sek, G, live };
    }
    _ring(gm, pm) {
      const d = this._ringData(gm, pm), Z = 900, col = d.pause ? C.blue : C.gang, f = d.pause ? 1 : Math.min(1, d.sek / Z), U = 2 * Math.PI * 27; // v2.19: Pause = voller blauer Ring, pulsiert leicht, zaehlt nur hoch
      const mm = Math.floor(d.sek / 60), ss = String(Math.floor(d.sek % 60)).padStart(2, '0');
      const titel = d.pause ? `Abkühlpause · <span class="tm">${mm}:${ss}</span>` : `${d.n}. Gang · <span class="tm">${mm}:${ss}</span>`;
      const sub = d.pause ? [d.pe ? `seit ${hhmm(new Date(d.pe))}` : '', d.n ? `nach dem ${d.n}. Gang` : ''].filter(Boolean).join(' · ') || 'Pause' : this._ringSub(d.sek);
      const nG = Math.max(d.G.length, d.pause ? 0 : d.n);
      const st = Array.from({ length: nG }, (_, i) => { const lv = !d.pause && i === nG - 1 && (d.live || i >= d.G.length); return `<i><b${lv ? ' class="lv"' : ''} style="width:${lv ? (f * 100).toFixed(1) : 100}%"></b></i>`; }).join('');
      return `<div class="r" data-more="${esc(this._e.gang_dauer)}"><div class="rg"><div class="rc"><svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="27" fill="none" stroke="rgba(118,118,128,.3)" stroke-width="6"/><circle class="rk" cx="32" cy="32" r="27" fill="none" stroke="${col}" stroke-width="6" stroke-linecap="round" stroke-dasharray="${U.toFixed(1)}" stroke-dashoffset="${(U * (1 - f)).toFixed(1)}" transform="rotate(-90 32 32)"/></svg><div class="ri${d.pause ? '' : ' rig'}">${ico(d.pause ? 'mdi:cup-water' : 'svg:sauna-person', col, d.pause ? 'a-fill' : '')}</div></div>`
        + `<div class="rt"><b style="color:${col}">${titel}</b><span class="rs${d.pause ? ' rsp' : ''}">${sub}</span>${st ? `<div class="stp">${st}</div>` : ''}</div></div></div>`;
    }
    _ringSub(sek) { const m = Math.floor(sek / 60); return m >= 15 ? (m > 15 ? `Zeit zum Abkühlen · ${m - 15} min drüber` : 'Zeit zum Abkühlen') : `noch ${15 - m} min`; } // v2.22: kuerzer
    // laeuft ein Gang, zaehlen Ring, Zeit und Balken jede Sekunde mit (ohne die ganze Karte neu zu zeichnen)
    _tick() {
      const root = this.shadowRoot, tm = root && root.querySelector('.rg .tm'); if (!tm) { clearInterval(this._tk); this._tk = null; return; }
      const gd = this._v('gang_dauer'), pm = /^Abkühlpause\D*(\d+)/.exec(gd), d = this._ringData(pm ? null : /^(\d+)\.\s*Gang\D*(\d+)/.exec(gd), pm), f = d.pause ? 1 : Math.min(1, d.sek / 900), U = 2 * Math.PI * 27;
      tm.textContent = `${Math.floor(d.sek / 60)}:${String(Math.floor(d.sek % 60)).padStart(2, '0')}`;
      const rk = root.querySelector('.rg .rk'); if (rk) rk.setAttribute('stroke-dashoffset', (U * (1 - f)).toFixed(1));
      const lv = root.querySelector('.rg .lv'); if (lv) lv.style.width = (f * 100).toFixed(1) + '%';
      const rs = root.querySelector('.rg .rs'); if (rs && !d.pause) rs.textContent = this._ringSub(d.sek);
    }

    // v2.16: Tages-Hoechstwerte des Jahres aus der Langzeitstatistik (Saunatag = Hoechstwert ab 60 °C) fuer Saison und Rueckblick
    async _stats() {
      if (this._stBusy || Date.now() - (this._stAt || 0) < 3600000) return;
      this._stBusy = true; this._stAt = Date.now();
      try { const id = this._e.temp, j0 = new Date(new Date().getFullYear(), 0, 1);
        const r = await this._hass.callWS({ type: 'recorder/statistics_during_period', start_time: j0.toISOString(), statistic_ids: [id], period: 'day', types: ['max'] });
        this._days = ((r && r[id]) || []).map((x) => [typeof x.start === 'number' ? x.start : Date.parse(x.start), x.max]).filter((x) => x[1] != null);
        this._sig = ''; this._render();
      } catch (e) { /* keine Statistik */ }
      this._stBusy = false;
    }
    // v2.35: Sauna-Tagebuch (todo.sauna_tagebuch, Titel = Datum, Beschreibung = 'Ablauf|Gaenge|Aufguss|Saunazeit' oder JSON mit Kurve k)
    _tbLaden() {
      if (this._c && this._c.demo) { this._tbDemo(); return; }
      if (this._tbSub || this._tbBusy || !this._hass || !this._hass.states[TB] || !this._hass.connection) return; this._tbBusy = true;
      const setze = (items) => { const M = {}; (items || []).forEach((it) => { const d = String(it.description || ''); let e = null;
          if (d.startsWith('{')) { try { e = JSON.parse(d); } catch (x) { e = null; } }
          if (!e) { const sp = d.split('|'); e = { ab: sp[0] || '', g: num(sp[1]), au: sp[2] || '', z: sp[3] || '' }; }
          e.uid = it.uid; M[it.summary] = e; });
        this._tb = M; this._sig = ''; this._render(); };
      this._hass.connection.subscribeMessage((m) => setze(m.items), { type: 'todo/item/subscribe', entity_id: TB })
        .then((u) => { this._tbSub = u; }).catch(() => {}).finally(() => { this._tbBusy = false; });
    }
    // Kurve dauerhaft im Tagebuch ablegen (5-Minuten-Werte), damit der Rueckblick auch nach Wochen gleich aussieht
    _tbSchreiben(iso, J, P) {
      if (!this._tb || (this._c && this._c.demo) || (this._tbW = this._tbW || {})[iso]) return; const e = this._tb[iso];
      if (e && e.k) return; if (!P || P.length < 6) return;
      const t0 = Math.floor(P[0][0] / 300000) * 300000, v = []; for (let t = t0; t <= P[P.length - 1][0]; t += 300000) { const q = P.filter((p) => p[0] >= t && p[0] < t + 300000); if (q.length) v.push(Math.round(q.reduce((a, p) => a + p[1], 0) / q.length)); else v.push(v.length ? v[v.length - 1] : Math.round(P[0][1])); }
      const d = JSON.stringify({ ab: J.ab || '', g: J.g || 0, au: J.au || '', z: J.z || '', k: { t0, v } }); this._tbW[iso] = true;
      const H = this._hassReal || this._hass;
      (e ? H.callService('todo', 'update_item', { entity_id: TB, item: e.uid, description: d }) : H.callService('todo', 'add_item', { entity_id: TB, item: iso, description: d })).catch(() => { this._tbW[iso] = false; });
    }
    // v2.36: alle Aufguesse eines Tages (heute: gezaehlte mit zl = heute, sonst der gewaehlte)
    _aufHeute(iso) {
      const L = (window.__aufg && window.__aufg.list) || [];
      if (this._c && this._c.demo) return L.slice(0, 2).map((a) => a.n).join(', ') || 'Waldsauna, Lappland';
      const l = L.filter((a) => a.zl === iso).map((a) => a.n), cur = this._v('aufguss');
      return (l.length ? l : ok(cur) && !/^kein/i.test(cur) ? [cur] : []).join(', ');
    }
    _aufChips(au) {
      const A = String(au || '').split(/\s*,\s*/).filter(Boolean); if (!A.length) return '';
      return `<div class="auc">${A.map((n) => { const b = img(n); return `<span><i${b ? ` style="background-image:url('${esc(b)}')"` : ' class="no"'}></i>${esc(n)}</span>`; }).join('')}</div>`; // v2.37: groessere Kacheln
    }
    // Demo: erfundenes Tagebuch fuer alle echten Saunatage
    _tbDemo() {
      const T = this._saunaTage(); if (!T.length || this._tbDemoN === T.length) return; this._tbDemoN = T.length;
      const L = (window.__aufg && window.__aufg.list.length) ? window.__aufg.list.map((a) => a.n) : ['Waldsauna', 'Lappland', 'Sanibel', 'Johannisbeere', 'Eisminze', '1001 Nacht'];
      const hm = (m) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`, M = {};
      T.forEach(([t, mx], i) => { const d = new Date(t), iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
        const g = 3 + (i % 2), st = 16 * 60 + 30 + (i * 7) % 40, GG = []; let m = st + 55;
        for (let k = 0; k < g; k++) { const dur = 11 + (k + i) % 5; GG.push([m, m + dur]); m += dur + 17 + (k * 5 + i) % 9; }
        const v = [], t0 = t + (st - 20) * 60000, top = Math.min(mx, 98);
        for (let x = st - 20; x <= m + 40; x += 5) { let tv = 14; if (x >= st) tv = 14 + (top - 4 - 14) * (1 - Math.exp(-(x - st) / 18));
          GG.forEach(([a, b]) => { if (x >= a && x <= b) tv = top - 6 + 6 * (x - a) / Math.max(1, b - a); }); if (x > m) tv = Math.max(14, (top - 6) - (x - m) * 0.6); v.push(Math.round(tv)); }
        M[iso] = { ab: GG.map(([a, b]) => `${hm(a)}-${hm(b)}`).join(';'), g, au: [L[i % L.length]].concat(i % 3 === 0 ? [L[(i + 3) % L.length]] : []).join(', '), z: `${Math.floor((m - st) / 60)} h ${String((m - st) % 60).padStart(2, '0')} min`, k: { t0, v } }; });
      this._tb = M; this._sig = ''; this._render();
    }
    _saunaTage() { return (this._days || []).filter((x) => x[1] >= 60); }
    async _rueck(day) {
      if (this._rkBusy || (this._rk && this._rk.day === day)) return; this._rkBusy = true;
      try { const id = this._e.temp, s = new Date(day + 12 * 3600000).toISOString(), e = new Date(day + 29 * 3600000).toISOString();
        const q = (period, ty) => this._hass.callWS({ type: 'recorder/statistics_during_period', start_time: s, end_time: e, statistic_ids: [id], period, types: [ty] });
        let r = await q('5minute', 'mean'), P = ((r && r[id]) || []).map((x) => [typeof x.start === 'number' ? x.start : Date.parse(x.start), x.mean]).filter((x) => x[1] != null), fein = P.length >= 12;
        if (P.length < 12) { r = await q('hour', 'max'); P = ((r && r[id]) || []).map((x) => [typeof x.start === 'number' ? x.start : Date.parse(x.start), x.max]).filter((x) => x[1] != null); }
        this._rk = { day, P, fein }; this._sig = ''; this._render();
      } catch (e) { this._rk = { day, P: [] }; }
      this._rkBusy = false;
    }
    _rueckHtml(heute) {
      const T = this._saunaTage(), d0 = new Date(); d0.setHours(0, 0, 0, 0);
      // v2.29: nach dem Saunieren Rueckblick auf heute (aufgeklappt, bis man ihn zuklappt)
      const hp = heute ? (this._pts || []).filter((p) => p[0] >= +d0) : null;
      const sel = !heute && this._rkSel != null ? T.find((x) => x[0] === this._rkSel) : null; // v2.35: Tag aus der Monatsinfo
      const last = heute ? [+d0, hp.length ? Math.max(...hp.map((p) => p[1])) : num(this._v('temp'))] : sel || T.filter((x) => x[0] < +d0).pop(); if (!last) return '';
      const day = last[0], dt = new Date(day), iso = `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
      const tb = (this._tb || {})[iso], tbk = tb && tb.k && tb.k.v && tb.k.v.length > 2 ? tb.k.v.map((v, i) => [tb.k.t0 + i * 300000, v]) : null;
      const open = heute ? this._rkOpenH !== false : !!this._rkOpen; if (open && !heute && !tbk) this._rueck(day);
      // gemerkte Session (Automation 'Sauna letzte Session merken'): Datum|Ablauf|Gaenge|Aufguss|Saunazeit
      const sp = String(this._v('letzte_session') || '').split('|'), J = !heute && tb ? tb : heute ? { ab: String(this._v('ablauf') || ''), g: num(this._v('gaenge')), au: this._aufHeute(iso), z: ok(this._v('zeit')) && this._v('zeit') !== 'nicht gestartet' ? this._v('zeit') : '' } : sp[0] === iso ? { ab: sp[1] || '', g: num(sp[2]), au: sp[3] || '', z: sp[4] || '' } : null;
      const at = (hm) => { const [h, m] = hm.split(':').map(Number); return day + (h * 60 + m) * 60000; };
      const GG = J && J.ab ? J.ab.split(';').filter((x) => x.includes('-')).map((x) => { const [a, b] = x.split('-'); let s1 = at(a), e1 = at(b); if (e1 < s1) e1 += 86400000; return [s1, e1]; }) : [];
      const P = heute ? hp : tbk || (this._rk && this._rk.day === day ? this._rk.P : []) || [];
      // Kurve sichern: heute, sobald die Sauna unter 45 °C ist; fruehere Tage, solange es noch 5-Minuten-Werte gibt (10 Tage)
      if (J && J.ab && !tbk) { if (heute ? num(this._v('temp')) < 45 : (Date.now() - day < 9 * 86400000 && this._rk && this._rk.day === day && this._rk.fein)) this._tbSchreiben(iso, J, P); }
      const hot = P.filter((p) => p[1] >= 60), von = GG.length ? GG[0][0] : hot.length ? hot[0][0] : 0, bis = GG.length ? GG[GG.length - 1][1] : hot.length ? hot[hot.length - 1][0] : 0;
      const wt = heute ? 'Heute' : dt.toLocaleDateString('de-DE', { weekday: 'long', day: '2-digit', month: '2-digit' });
      const sub = [von && bis ? `${hhmm(new Date(von))}–${hhmm(new Date(bis))}` : '', J && J.au ? `${J.au.includes(',') ? 'Aufgüsse' : 'Aufguss'} ${esc(J.au)}` : ''].filter(Boolean).join(' · ') || 'aufklappen für den Verlauf';
      const right = J && J.g ? `${J.g} <small>${J.g === 1 ? 'Gang' : 'Gänge'}</small>` : `${Math.round(last[1])} <small>°C</small>`;
      let ex = '';
      if (open) {
        ex += (J && J.au ? this._aufChips(J.au) : '') + this._chart({ P, G: GG.map(([x, y]) => [x, y, false]), id: heute ? 'sah' : 'sar' }); // v2.34: gleiche Kurve wie unter 'Jetzt'
        const gmin = GG.reduce((a, [x, y]) => a + Math.round((y - x) / 60000), 0);
        const inG = P.filter((p) => GG.some(([x, y]) => p[0] >= x && p[0] <= y)), avgG = inG.length ? Math.round(inG.reduce((a, p) => a + p[1], 0) / inG.length) : null; // v2.40: Ø in den Gaengen
        ex += `<div class="kp">${avgG != null ? `<div><b>Ø ${avgG}°</b>in den Gängen</div>` : `<div><b>${Math.round(last[1])}°</b>Höchstwert</div>`}${GG.length ? `<div><b>${gmin} min</b>${GG.length} ${GG.length === 1 ? 'Gang' : 'Gänge'}</div>` : ''}${J && J.z ? `<div><b>${esc(J.z.replace(/,\s*/g, ' ').replace(/\s*Stunden?/g, ' h').replace(/\s*Minuten?/g, ' min').replace(/\s+/g, ' ').trim())}</b>Saunazeit</div>` : von && bis ? `<div><b>${Math.floor((bis - von) / 3600000)} h ${String(Math.round((bis - von) / 60000) % 60).padStart(2, '0')}</b>heiß</div>` : ''}</div>`;
      }
      return this._fold('letzte', 'Rückblick', 'mdi:history',
        `<div class="r${open ? ' open' : ''}" data-rk="${heute ? 'h' : '1'}"><div class="bd">${ico('phu:sauna-bucket')}</div><div class="nm">${esc(wt)}<span class="sec">${sub}</span></div><div class="st">${right}${PM}</div><div class="ex"><div>${ex}</div></div></div>`);
    }
    _saisonEx() {
      const T = this._saunaTage(); if (!this._days) return '<div class="ci"><span>Statistik wird geladen …</span></div>';
      const mon = Array(12).fill(0); T.forEach(([t]) => { mon[new Date(t).getMonth()]++; }); const mx = Math.max(1, ...mon), cm = new Date().getMonth(), sel = this._mo;
      // v2.18: Balken antippen -> Monatsinfo (Saunatage mit Datum und Hoechstwert)
      const bars = mon.map((n, i) => { const h = n / mx * 100; return `<i data-mo="${i}" class="${n ? '' : 'z'}${i === cm ? ' cm' : ''}${i === sel ? ' sel' : ''}" style="${n ? `height:${h.toFixed(0)}%` : ''}">${n ? `<b>${n}</b>` : ''}</i>`; }).join(''); // v2.24: Anzahl einheitlich ueber dem Balken
      const ax = 'JFMAMJJASOND'.split('').map((m, i) => `<span data-mo="${i}" class="${i === cm ? 'cm' : ''}${i === sel ? ' sel' : ''}">${m}</span>`).join('');
      const MN = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'], dd = (t) => { const d = new Date(t); return `${d.getDate()}.${d.getMonth() + 1}.`; };
      let info = '';
      if (sel != null) { const M = T.filter(([t]) => new Date(t).getMonth() === sel);
        info = `<div class="moi"><b>${MN[sel]}</b> · ${M.length ? `${M.length} ${M.length === 1 ? 'Saunatag' : 'Saunatage'}` : 'keine Sauna'}${M.length ? `<div class="mot">${M.map(([t, v]) => `<span data-tag="${t}"${this._rkSel === t ? ' class="on"' : ''}>${new Date(t).toLocaleDateString('de-DE', { weekday: 'short' })} ${dd(t)} <em>${Math.round(v)}°</em>${(() => { const d = new Date(t), e = (this._tb || {})[`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`], A = e ? String(e.au || '').split(/\s*,\s*/).filter(Boolean) : []; return A.length ? ` <small>${esc(A[0])}${A.length > 1 ? ` +${A.length - 1}` : ''}</small>` : ''; })()}</span>`).join('')}</div><div class="mos">Ø Höchstwert ${Math.round(M.reduce((a, x) => a + x[1], 0) / M.length)}°</div>` : ''}</div>`; }
      const avg = T.length ? Math.round(T.reduce((a, x) => a + x[1], 0) / T.length) : 0, rk = T.length ? T.reduce((a, x) => (x[1] > a[1] ? x : a), T[0]) : null;
      const abst = T.length > 1 ? Math.round((T[T.length - 1][0] - T[0][0]) / 86400000 / (T.length - 1)) : 0;
      return `<div class="mb">${bars}</div><div class="mx">${ax}</div>${info || '<div class="moh">Balken antippen für Details</div>'}<div class="kp"><div><b>${avg ? avg + '°' : '–'}</b>Ø Höchstwert</div><div><b>${rk ? Math.round(rk[1]) + '°' : '–'}</b>Rekord${rk ? ` am ${dd(rk[0])}` : ''}</div><div><b>${abst ? abst + ' Tage' : '–'}</b>Ø Abstand</div></div>`;
    }

    _row(ent, badge, name, right, extra = '', attrs = '') {
      return `<div class="r${extra}" ${attrs || `data-more="${esc(ent)}"`}><div class="bd">${badge}</div><div class="nm">${name}</div>${right}</div>`;
    }
    _fold(id, label, icon, rows) {
      if (!rows) return '';
      return `<div class="fold${this._open[id] === 'zu' ? ' closed' : ''}" data-id="${id}"><div class="fh"><span class="ft">${ico(icon)}</span><span class="lbl">${label}</span><span class="fx"><ha-icon class="fp" icon="mdi:plus-circle-outline"></ha-icon><ha-icon class="fm" icon="mdi:minus-circle-outline"></ha-icon></span></div><div class="fb"><div class="fi">${rows}</div></div></div>`;
    }

    _html() {
      const E = this._e, out = [];
      const t = num(this._v('temp')), heizt = this._on('heizt') || this._on('test') || (t >= 30 && num(this._v('rate')) >= 0.3), active = this._active();
      if (this._c.demo) out.push(`<div class="demo"><span>Demo</span>${[['heizen', 'Aufheizen'], ['gang', 'Gang'], ['pause', 'Pause'], ['fertig', 'Fertig'], ['rueck', 'Rückblick']].map(([k, n]) => `<button class="${(this._dz || {}).s === k ? 'on' : ''}" data-demo="${k}">${n}</button>`).join('')}</div>`);
      if (this._c.title !== false) out.push(`<div class="hd">${esc(this._c.title || 'Sauna')}</div>`);

      /* ---------- Jetzt ---------- */
      let jetzt = '';
      const mv = this._v('melder'), mo = this._on('melder_offline') || (this._s('melder') && ['unavailable', 'unknown'].includes(mv));
      if (mo) jetzt += `<div class="wn">${ico('mdi:access-point-network-off')}<span><b>Präsenzmelder offline</b> · Gänge werden nicht erkannt</span></div>`;
      const az = this._v('aufheiz'), m = /^(\d+)\s*Minuten?\s*\((\d{1,2}:\d{2})\)/.exec(az);
      const reached = /erreicht/i.test(az) || (heizt && t >= num(this._c.ziel, 80));
      // heute schon einmal Zieltemperatur erreicht -> kein erneutes 'Aufheizen' (Holz nachlegen = nachheizen)
      const d0 = new Date(); d0.setHours(0, 0, 0, 0);
      const done = this._on('session') || num(this._v('gaenge')) > 0 || ok(this._v('ablauf')) || (this._pts || []).some((p) => p[0] >= +d0 && p[1] >= num(this._c.ziel, 80));
      // v1.17: Aufheizphase stockt (Rate unter 0,3 °C/min zwischen 35 und 80 °C, heute noch nicht auf 80 °C) -> 'Holz nachlegen!' (wie Automation 'Sauna Holz nachlegen')
      const holz = !reached && !done && !this._on('session') && t > 35 && t < num(this._c.ziel, 80) && ok(this._v('rate')) && num(this._v('rate')) < 0.3;
      // v2.21: statt dauerhaft 'Temperatur erreicht' – vor dem ersten Gang 'bereit seit HH:MM', danach der Verlauf der letzten 20 min
      let subC = '';
      const bereit = (() => { if (holz || !(reached && (heizt || t >= 40))) return null; const ziel = num(this._c.ziel, 80), P = (this._pts || []).filter((p) => p[0] >= +d0);
        const hit = P.find((p) => p[1] >= ziel), Gs = this._gangs();
        if (!Gs.length && !this._on('gang_aktiv')) { subC = C.green; return hit ? `bereit seit ${hhmm(new Date(hit[0]))}` : 'bereit'; }
        if (!this._on('session') && !this._on('gang_aktiv') && !heizt) return 'kühlt ab'; // Sauna vorbei
        const alt = P.filter((p) => p[0] <= Date.now() - 20 * 60000).pop(); if (!alt) { subC = C.green; return 'hält die Temperatur'; }
        // v2.72: gleiche Quelle wie der Tendenz-Pfeil (aktuelle Aufheizrate), 20-min-Verlauf nur als Rueckfall
        const sl = ok(this._v('rate')) ? num(this._v('rate')) : (t - alt[1]) / Math.max(1, (Date.now() - alt[0]) / 60000);
        if (sl >= 0.15) return 'steigt';
        const tuer = this._on('gang_aktiv') || (Gs.length && !Gs[Gs.length - 1][2] && Date.now() - Gs[Gs.length - 1][1] < 8 * 60000); // v2.28: Tuer war offen
        if (sl <= -0.15) { if (t < ziel + 3 && !tuer) { subC = C.orange; return 'fällt – bald nachlegen'; } return 'fällt leicht'; }
        subC = C.green; return 'hält die Temperatur'; })();
      const sub = holz ? 'Holz nachlegen!' : bereit ? bereit : reached && (heizt || t >= 40) ? 'Temperatur erreicht' : heizt ? (done ? 'heizt nach' : 'heizt') : t >= 40 ? 'kühlt ab' : 'aus';
      const tc = t >= 80 || heizt ? C.red : t >= 40 ? C.orange : '';
      const open = this._chartOpen();
      // v2.47: Tendenz-Icon neben der Temperatur, solange geheizt wird (Rate in °C/min)
      FL = this._c.animation === 'fluss'; AB = this._c.animation === 'aufbau'; TA = this._c.animation === 'thermo';
      const rt = num(this._v('rate')), tri = !active || !ok(this._v('rate')) ? '' : rt >= 1 ? `<span class="ti${/^(pfeile|thermo_pfeile)$/.test(this._c.tendenz || '') ? ' sp' : ''}">${FL ? bigFluss('up') : PHI}</span>` : this._c.tendenz === 'pfeile' ? `<span class="tpf">${tendPfeile(rt >= 0.15 ? 'up' : rt <= -0.15 ? 'down' : 'flat', 0)}</span>` : `<span class="ti th">${thermoSvg(rt >= 0.15 ? 'up' : rt <= -0.15 ? 'down' : 'flat', `rgb(${tCol(t).join(',')})`, (t - 20) / 75).replace('viewBox="0 0 512 512"', 'viewBox="190 105 250 300"')}</span>${this._c.tendenz === 'thermo_pfeile' ? `<span class="tpf tp2">${tendPfeile(rt >= 0.15 ? 'up' : rt <= -0.15 ? 'down' : 'flat', 0)}</span>` : ''}`;
      jetzt += this._row(E.temp, holz ? ico('svg:holz', C.orange) : ico('mdi:thermometer', tc), `Temperatur<span class="sec"${subC ? ` style="color:${subC}"` : sub === 'Temperatur erreicht' ? ` style="color:${C.green}"` : holz ? ` style="color:${C.orange}"` : ''}>${esc(sub)}</span>`,
        `${open && active ? `<div class="st"><span class="tv0">${fmt(t)} °C</span>${tri}${PM}</div>` : `<div class="st sm"><span>${fmt(t)}</span> <small>°C</small>${tri}${PM}</div>`}<div class="ex"><div>${open || this._chartHad ? this._chart() : ''}</div></div>`,
        open ? ' open' : '', 'data-chart="1"');
      if (open) this._chartHad = true;
      // Aufheizen: Restzeit mit animiertem Pfeil-Symbol und Fortschrittsbalken (Farbverlauf gruen - gelb - rot wie bisher)
      if (heizt && !reached && !done) {
        const ziel = num(this._c.ziel, 80), pts = this._pts || [], lo = pts.length ? Math.min(...pts.filter((p) => p[0] > Date.now() - 4 * 3600000).map((p) => p[1]).concat([t])) : Math.min(t, 0);
        const pr = Math.max(0, Math.min(100, (t - lo) / Math.max(1, ziel - lo) * 100)), w = Math.max(1, pr);
        jetzt += this._row(E.aufheiz, ico('mdi:sort-clock-descending', C.red, 'a-up'), `Aufheizzeit${m ? `<span class="sec">bereit um ${m[2]}</span>` : ''}`,
          `<div class="st">${m ? `${m[1]} <small>min</small>` : esc(az)}</div><div class="pg"><i style="width:${w.toFixed(1)}%;background:linear-gradient(90deg,${C.green} 0%,${C.yellow} 50%,${C.red} 100%);background-size:${(10000 / w).toFixed(1)}% 100%"></i></div>`);
      }
      const gd = this._v('gang_dauer'), gm = /^(\d+)\.\s*Gang\D*(\d+)/.exec(gd), pm = /^Abkühlpause\D*(\d+)/.exec(gd);
      // v2.16: Gang-Timer als Ring – fuellt sich bis 15 min (Gang rot, Abkuehlpause blau mit Glas), darunter ein Balken je Gang (laufender fuellt sich mit)
      if (gm || pm || this._on('gang_aktiv')) jetzt += this._ring(gm, pm);
      out.push(this._fold('jetzt', 'Jetzt', 'mdi:fire', jetzt));

      /* ---------- Heute ---------- */
      const G = this._gangs(), gn = num(this._v('gaenge')), zt = this._v('zeit');
      const rueckSpaet = !(G.length || gn > 0 || this._on('session') || active) ? this._rueckHtml() : ''; // v2.38: an Tagen ohne Sauna steht der Rueckblick unten bei 'Saison'
      const vorbei = (G.length || gn > 0) && !this._on('session') && !this._on('gang_aktiv') && !this._on('heizt');
      if (vorbei && !(!(G.length || gn > 0 || this._on('session') || active))) out.push(this._rueckHtml(true)); // v2.29: Sauna heute beendet
      if (G.length || gn > 0 || this._on('session')) {
        let heute = '';
        if (G.length) {
          const blocks = [];
          // Aufheizphase aus dem Temperaturverlauf: ab Anstieg bis zum ersten Erreichen der Zieltemperatur, danach ggf. Wartezeit bis zum ersten Gang
          { const ziel = num(this._c.ziel, 80), d0 = new Date(); d0.setHours(0, 0, 0, 0); const P = (this._pts || []).filter((p) => p[0] >= +d0 && p[0] <= G[0][0]);
            if (P.length > 2) { const lo = Math.min(...P.map((p) => p[1])), rs = P.find((p) => p[1] > lo + 5), rc = rs && P.find((p) => p[0] >= rs[0] && p[1] >= ziel);
              if (rs && rc) { const a = Math.max(+d0, heizStart(P.filter((p) => p[0] <= rc[0])) || rs[0]); blocks.push(['h', a, rc[0], false]); if (G[0][0] - rc[0] > 60000) blocks.push(['w', rc[0], G[0][0], false]); } } }
          G.forEach((g, i) => { if (i > 0 && g[0] > G[i - 1][1]) blocks.push(['p', G[i - 1][1], g[0], false]); blocks.push(['g', g[0], g[1], g[2]]); });
          const last = G[G.length - 1]; if (!last[2] && this._on('session')) blocks.push(['p', last[1], Date.now(), true]);
          let gs = 0, ps = 0, hs = 0; const tot = blocks.reduce((a, b) => a + Math.max(b[2] - b[1], 60000), 0), KC = { g: C.gang, p: C.blue, h: C.orange, w: 'rgba(118,118,128,.45)' };
          const fl = (a, b) => (Math.max(b - a, 60000) / tot * 100).toFixed(2);
          const sel = this._abSel != null && this._abSel < blocks.length ? this._abSel : null; // v2.28: Abschnitt antippen -> Details
          const bar = blocks.map(([k, a, b, live], i) => { const d = Math.max(0, Math.round((b - a) / 60000)); if (k === 'g') gs += d; else if (k === 'p') ps += d; else if (k === 'h') hs += d;
            return `<i data-ab="${i}" style="flex:${fl(a, b)};background:${KC[k]};opacity:${live ? 0.55 : sel != null && sel !== i ? 0.4 : 1}"></i>`; }).join('');
          let abInfo = '';
          if (sel != null) { const [k, a, b, live] = blocks[sel], d = Math.max(0, Math.round((b - a) / 60000)), gi = blocks.slice(0, sel + 1).filter((x) => x[0] === 'g').length;
            const nm = { g: `${gi}. Gang`, p: 'Abkühlpause', h: 'Aufheizen', w: 'Warten bis zum 1. Gang' }[k], seg = (this._pts || []).filter((p) => p[0] >= a && p[0] <= b);
            const mxv = seg.length ? Math.max(...seg.map((p) => p[1])) : null, mnv = seg.length ? Math.min(...seg.map((p) => p[1])) : null;
            const ex = k === 'g' && mxv != null ? ` · max. ${Math.round(mxv)} °C` : k === 'h' && mnv != null ? ` · ${Math.round(mnv)} → ${Math.round(mxv)} °C` : '';
            abInfo = `<div class="abi" style="border-left-color:${KC[k]}"><b style="color:${k === 'w' ? 'var(--primary-text-color)' : KC[k]}">${nm}</b> · ${hhmm(new Date(a))}–${live ? 'jetzt' : hhmm(new Date(b))} · ${d} min${ex}</div>`; }
          // Dauer unter jedem Abschnitt (nur wenn genug Platz, ca. 7 % der Breite)
          const bl = blocks.map(([k, a, b]) => { const d = Math.max(0, Math.round((b - a) / 60000)), f = +fl(a, b);
            return `<span style="flex:${fl(a, b)};color:${k === 'w' ? 'var(--secondary-text-color)' : KC[k]}">${f >= 12 ? d + ' min' : f >= 6 ? d + "'" : ''}</span>`; }).join('');
          heute += `<div class="r" data-more="${esc(E.ablauf)}"><div class="ab"><div style="font-size:14px;margin-bottom:6px">Ablauf</div>
            <div class="bar ab-t">${bar}</div><div class="bl">${bl}</div>${abInfo}<div class="tt"><span>${ico('mdi:play-circle-outline')}${hhmm(new Date(blocks[0][1]))}</span><span>${this._on('session') || last[2] ? 'jetzt' : hhmm(new Date(blocks[blocks.length - 1][2]))}${ico(this._on('session') || last[2] ? 'mdi:clock-outline' : 'mdi:stop-circle-outline')}</span></div><div class="lg"><span>${hs ? `<span style="color:${C.orange}">●</span> ${hs} min Aufheizen · ` : ''}<span style="color:${C.gang}">●</span> ${gs} min Gang · <span style="color:${C.blue}">●</span> ${ps} min Pause</span></div></div></div>`;
        }
        if (!vorbei) heute += this._row(E.gaenge, ico('svg:sauna-gang'), 'Saunagänge', `<div class="st">${gn}</div>`); // v2.32: nach der Sauna stehen Gaenge/Saunazeit im Rueckblick
        if (!vorbei && ok(zt) && zt !== 'nicht gestartet') heute += this._row(E.zeit, ico('mdi:timer-sand'), 'Saunazeit', `<div class="st">${esc(zt.replace(/,\s*/g, ' '))}</div>`);
        out.push(this._fold('heute', 'Heute', 'phu:sauna-bucket', heute));
      }

      /* ---------- Aufguss ---------- */
      // v2.13: Aufguss im eigenen Bereich 'Aufguss' mit Vorschaubild (volles Foto 3:2, nichts abgeschnitten); Antippen oeffnet das Aufguss-Fenster
      const as = this._s('aufguss');
      if (as) { const cu = ok(as.state) && !/^kein/i.test(as.state) ? as.state : '', b = cu ? img(cu) : '', SA = window.saunaAufguesse, jn = new Date().getFullYear();
        const za = SA && SA.anz ? SA.anz(cu) : 0, zs = SA && SA.summe ? SA.summe() : 0; // v2.14: Jahreszaehler
        const zt = zs ? `<span class="sec">${cu && za ? `${jn}: ${za}× · insgesamt ${zs} ${zs === 1 ? 'Aufguss' : 'Aufgüsse'}` : `${jn}: ${zs} ${zs === 1 ? 'Aufguss' : 'Aufgüsse'}`}</span>` : '';
        out.push(this._fold('aufguss', 'Aufguss', 'mdi:water-outline', `<div class="r big" data-aufopen="1"><div class="bd">${b ? `<span class="pv" style="background-image:url('${esc(b)}')"></span>` : ico('mdi:water-off-outline')}</div><div class="nm">${esc(cu || 'Kein Aufguss')}<span class="sec">${cu ? esc(duft(cu)) : 'antippen zum Auswählen'}</span>${zt}</div><div class="st"><ha-icon class="chev" icon="mdi:chevron-right"></ha-icon></div></div>`)); }
      /* ---------- Licht und Ambiente ---------- */
      let licht = '';
      this._lopen = this._lopen || {};
      [['bank', 'LED Bankbeleuchtung', 'phu:light-strip', false], ['lampe', 'Lampe', 'mdi:bulkhead-light', true]].forEach(([k, n, ic, farbe]) => {
        const s = this._s(k); if (!s) return; const a = s.attributes, on = s.state === 'on', pc = on && a.brightness != null ? Math.round(a.brightness / 2.55) : 0;
        const br = on && a.brightness != null ? pc + ' %' : on ? 'an' : 'aus', lc = on ? lightCol(a) : '';
        const sw = farbe ? `<div class="lsw">${LCOL.map(([nm, v]) => `<button data-lcol="${k}|${nm}" title="${nm}" style="background:${v.css}"${on && sameCol(a, v) ? ' class="on"' : ''}></button>`).join('')}</div>` : '';
        const ex = `<div class="ex"><div><div class="lsl"><ha-icon icon="mdi:brightness-6"></ha-icon><input type="range" min="1" max="100" step="1" value="${pc || 1}" data-lbr="${k}" style="--p:${pc || 0}%;--lc:${lc || '#8e8e93'}"><span>${on ? pc + ' %' : 'aus'}</span></div>${sw}</div></div>`;
        licht += `<div class="r${this._lopen[k] ? ' open' : ''}" data-lx="${k}"><div class="bd" data-toggle="${esc(E[k])}">${ico(ic, lc)}</div><div class="nm">${n}</div><div class="st"${on ? '' : ' style="color:var(--secondary-text-color)"'}>${br}${PM}</div>${ex}</div>`;
      });
      const am = this._s('ambiente');
      const lan = ['bank', 'lampe'].some((k) => (this._s(k) || {}).state === 'on'); // v2.85: Farbe nur bei Licht an, sonst Glas
      if (am) licht += `<div class="r" data-more="${esc(E.ambiente)}"><div class="bd">${ico('phu:twinkly-spritzer')}</div><div class="nm">Ambiente</div><div class="seg">${(am.attributes.options || []).map((o) => `<button class="${o === am.state ? 'on' : ''}" data-amb="${esc(o)}"${lan && AMB[o] ? ` style="--pb:${AMB[o][0]};--pt:${AMB[o][1]}"` : ''}>${esc(o)}</button>`).join('')}</div></div>`;
      out.push(this._fold('licht', 'Licht und Ambiente', 'mdi:lightbulb-outline', licht));

      /* ---------- Saison ---------- */
      if (rueckSpaet) out.push(rueckSpaet);
      const ts = this._s('tage'), le = this._v('letzte');
      if (ts) out.push(this._fold('saison', 'Saison ' + new Date().getFullYear(), 'mdi:chart-bar',
        this._row(E.tage, ico('svg:sauna-huette'), `Saunatage${ok(le) ? `<span class="sec">letzte Sauna ${esc(le)}</span>` : ''}`, `<div class="st">${this._days ? this._saunaTage().length : esc(ts.state)}${PM}</div><div class="ex"><div>${this._sxOpen ? this._saisonEx() : ''}</div></div>`, this._sxOpen ? ' open' : '', 'data-sx="1"')));
      return out.join('');
    }

    _click(ev) {
      const H = this._hass, fh = ev.target.closest('.fh');
      if (fh) { const f = fh.parentElement; f.classList.toggle('closed'); this._open[f.dataset.id] = f.classList.contains('closed') ? 'zu' : 'auf'; try { localStorage.setItem('sac-open', JSON.stringify(this._open)); } catch (e) {} return; }
      const au = ev.target.closest('[data-aufguss]'); if (au) { H.callService('input_select', 'select_option', { entity_id: this._e.aufguss, option: au.dataset.aufguss }); return; }
      const lc = ev.target.closest('[data-lcol]'); if (lc) { const [k, nm] = lc.dataset.lcol.split('|'), v = (LCOL.find((x) => x[0] === nm) || [])[1]; if (v) H.callService('light', 'turn_on', Object.assign({ entity_id: this._e[k] }, v.k ? { color_temp_kelvin: v.k } : { rgb_color: v.rgb })); return; }
      if (ev.target.closest('[data-lbr]')) return;
      const tgl = ev.target.closest('.bd[data-toggle]'); if (tgl) { H.callService('light', 'toggle', { entity_id: tgl.dataset.toggle }); return; }
      const lx = ev.target.closest('[data-lx]'); if (lx && !ev.target.closest('.ex')) { const k = lx.dataset.lx; this._lopen[k] = !this._lopen[k]; this._sig = ''; this._render(); return; }
      const amb = ev.target.closest('[data-amb]'); if (amb) { H.callService('input_select', 'select_option', { entity_id: this._e.ambiente, option: amb.dataset.amb }); return; }
      const tgx = ev.target.closest('[data-tag]'); if (tgx) { const t = +tgx.dataset.tag; this._rkSel = this._rkSel === t ? null : t; this._rkOpen = true; this._sig = ''; this._render(); const f = this.shadowRoot.querySelector('.fold[data-id="letzte"]'); if (f && this._rkSel != null) f.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
      const abx = ev.target.closest('[data-ab]'); if (abx) { const i = +abx.dataset.ab; this._abSel = this._abSel === i ? null : i; this._sig = ''; this._render(); return; }
      const mo = ev.target.closest('[data-mo]'); if (mo) { const i = +mo.dataset.mo; this._mo = this._mo === i ? null : i; this._sig = ''; this._render(); return; }
      if (ev.target.closest('.ex')) return;
      const dm = ev.target.closest('[data-demo]'); if (dm) { this._dz = { s: dm.dataset.demo, at: Date.now() }; this._pts = null; this._hTry = 0; this._chartMan = null; this._chartHad = false; clearInterval(this._tk); this._tk = null; this.hass = this._hassReal; return; }
      const rk = ev.target.closest('[data-rk]'); if (rk) { if (rk.dataset.rk === 'h') this._rkOpenH = this._rkOpenH === false; else this._rkOpen = !this._rkOpen; this._sig = ''; this._render(); return; }
      const sx = ev.target.closest('[data-sx]'); if (sx) { this._sxOpen = !this._sxOpen; this._sig = ''; this._render(); return; }
      const ch = ev.target.closest('[data-chart]'); if (ch) { this._chartMan = !this._chartOpen(); this._hTry = 0; this._sig = ''; this._render(); return; }
      const ao = ev.target.closest('[data-aufopen]'); if (ao) { if (window.saunaAufguesse) window.saunaAufguesse.oeffnen(H, {}); else this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: this._e.aufguss }, bubbles: true, composed: true })); return; }
      const af = ev.target.closest('[data-auf]'); if (af) { this._aufMan = !af.classList.contains('open'); this._sig = ''; this._render(); return; }
      const tg = ev.target.closest('[data-toggle]'); if (tg) { H.callService('light', 'toggle', { entity_id: tg.dataset.toggle }); return; }
      const t = ev.target.closest('[data-more]'); if (t) this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: t.dataset.more }, bubbles: true, composed: true }));
    }
  }
  customElements.define(TAG, SaunaCard);
  window.customCards = window.customCards || [];
  window.customCards.push({ type: TAG, name: 'Sauna', description: 'Sauna als aufklappbare Liste mit Temperaturkurve, Ablauf, Aufguss und Licht' });
})();

// ---------- visueller Editor (29.11.2026): Felder fuer die wichtigsten Optionen, alle uebrigen unter 'Weitere Optionen' ----------
(() => {
  const TAG = "sauna-card", SCHEMA = [{"name": "title", "selector": {"text": {}}}, {"name": "ziel", "selector": {"number": {"mode": "box", "step": "any", "unit_of_measurement": "°C"}}}, {"name": "heiz_icon", "selector": {"text": {}}}, {"name": "entities", "selector": {"object": {}}}], LBL = {"title": "Titel", "ziel": "Zieltemperatur", "heiz_icon": "Heiz-Symbol", "entities": "Sensoren"};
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

// ---------- v2.0 (03.12.2026): Aufguss-Fenster ----------
// Daten: todo.sauna_aufgusse – je Eintrag Name (summary) und JSON in der Beschreibung {duft, familie, icon, bild, neu}.
// Auswahl: input_select.sauna_aufguss_hintergrund (Optionen werden beim Bearbeiten mitgefuehrt).
// Oeffnen: tap_action { action: fire-dom-event, sauna_aufguesse: true } (optional bearbeiten: true) oder window.saunaAufguesse.oeffnen(hass, {bearbeiten})
(() => {
  if (window.saunaAufguesse) return;
  const LISTE = 'todo.sauna_aufgusse', AUSWAHL = 'input_select.sauna_aufguss_hintergrund';
  const FAM = { frisch: ['Frisch', 'mdi:snowflake', '#5ac8fa', '#0a84ff'], wald: ['Wald', 'mdi:pine-tree', '#30d158', '#1a5e38'], frucht: ['Frucht', 'mdi:fruit-citrus', '#ff9f0a', '#ff375f'],
    blumig: ['Blumig', 'mdi:flower', '#bf5af2', '#5e5ce6'], kraeftig: ['Kräftig', 'mdi:fire', '#ff453a', '#7a1f00'], orient: ['Orient', 'mdi:weather-night', '#ffd60a', '#a05a00'] };
  const ICONS = ['mdi:water', 'mdi:leaf', 'mdi:pine-tree', 'mdi:food-apple', 'mdi:fruit-citrus', 'mdi:fruit-cherries', 'mdi:flower', 'mdi:flower-tulip', 'mdi:snowflake', 'mdi:fire', 'mdi:weather-night', 'mdi:spa'];
  const esc = (x) => String(x == null ? '' : x).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const verlauf = (f) => { const F = FAM[f] || FAM.frisch; return `linear-gradient(135deg,${F[2]},${F[3]})`; };
  const S = window.__aufg = { list: [], map: {}, geladen: false, hoerer: new Set(), unsub: null };
  const parse = (it) => { let d = {}; try { d = JSON.parse(it.description || '{}') || {}; } catch (e) { d = { duft: it.description || '' }; }
    return { uid: it.uid, n: it.summary, duft: d.duft || '', familie: FAM[d.familie] ? d.familie : 'frisch', icon: d.icon || '', bild: d.bild || '', neu: !!d.neu, z: (d.z && typeof d.z === 'object') ? d.z : {}, zl: d.zl || '' }; };
  const setze = (items) => { S.list = (items || []).filter((i) => i.status !== 'completed').map(parse); S.map = {}; S.list.forEach((a) => { S.map[a.n] = a; }); S.geladen = true; S.hoerer.forEach((f) => { try { f(); } catch (e) {} }); };
  const holen = async (h) => { const r = await h.callWS({ type: 'todo/item/list', entity_id: LISTE }); setze(r.items); };
  const laden = (h, cb) => {
    if (cb) S.hoerer.add(cb);
    if (S.unsub || S.laeuft || !h || !h.states[LISTE]) return; S.laeuft = true;
    h.connection.subscribeMessage((m) => setze(m.items), { type: 'todo/item/subscribe', entity_id: LISTE })
      .then((u) => { S.unsub = u; }).catch(() => holen(h).catch(() => {})).finally(() => { S.laeuft = false; });
  };
  const json = (a) => JSON.stringify(Object.assign({ duft: a.duft || '', familie: a.familie, icon: a.icon || '', bild: a.bild || '', neu: !!a.neu }, a.z && Object.keys(a.z).length ? { z: a.z } : {}, a.zl ? { zl: a.zl } : {}));
  // v2.14: Aufguss-Zaehler je Jahr (zaehlt die Automation 'Sauna Aufguss zaehlen')
  const JAHR = () => String(new Date().getFullYear());
  const anz = (a) => (a && a.z && +a.z[JAHR()]) || 0;
  const summe = () => S.list.reduce((x, a) => x + anz(a), 0);
  // input_select mitfuehren (nur Admin)
  const auswahlSync = async (h, namen) => {
    const L = await h.callWS({ type: 'input_select/list' }); const e = (L || []).find((x) => 'input_select.' + x.id === AUSWAHL) || (L || []).find((x) => x.name === 'Aufguss');
    if (!e) return; await h.callWS({ type: 'input_select/update', input_select_id: e.id, name: e.name, icon: e.icon, options: ['', ...namen] });
  };
  // Foto verkleinern (max. 1280 px, JPEG) und in die HA-Bildablage laden
  const hochladen = (h, file) => new Promise((ok, no) => {
    const im = new Image(), u = URL.createObjectURL(file);
    im.onload = () => { const k = Math.min(1, 1280 / Math.max(im.width, im.height)), c = document.createElement('canvas'); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k);
      c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(u);
      c.toBlob(async (b) => { try { const fd = new FormData(); fd.append('file', b, 'aufguss.jpg');
        const r = h.fetchWithAuth ? await h.fetchWithAuth('/api/image/upload', { method: 'POST', body: fd })
          : await fetch('/api/image/upload', { method: 'POST', body: fd, headers: { Authorization: 'Bearer ' + h.auth.data.access_token } });
        if (!r.ok) throw new Error('Upload ' + r.status); const j = await r.json(); ok(`/api/image/serve/${j.id}/512x512`); } catch (e) { no(e); } }, 'image/jpeg', 0.86); };
    im.onerror = () => { URL.revokeObjectURL(u); no(new Error('Bild nicht lesbar')); }; im.src = u;
  });

  const CSS = `
    :host { position:fixed; inset:0; z-index:999; font-family:var(--paper-font-body1_-_font-family, -apple-system, system-ui, sans-serif); color:#fff; -webkit-font-smoothing:antialiased; }
    .w { position:absolute; inset:0; }
    .dim { position:absolute; inset:0; background:rgba(0,0,0,.35); opacity:0; transition:opacity .3s; }
    .sh, .fo { position:absolute; left:8px; right:8px; bottom:calc(8px + env(safe-area-inset-bottom)); max-height:calc(100% - 64px); overflow-y:auto; overscroll-behavior:contain; scrollbar-width:none;
      border-radius:34px; padding:0 16px 24px; box-sizing:border-box; background:rgba(30,30,34,.72); -webkit-backdrop-filter:blur(40px) saturate(1.6); backdrop-filter:blur(40px) saturate(1.6);
      box-shadow:inset 0 .5px 0 rgba(255,255,255,.28), inset 0 0 0 .5px rgba(255,255,255,.1), 0 20px 60px rgba(0,0,0,.5); transform:translateY(calc(100% + 20px)); transition:transform .45s cubic-bezier(.2,.9,.25,1); }
    .fo { background:rgba(36,36,40,.94); transform:translateX(110%); transition:transform .38s cubic-bezier(.2,.9,.25,1); z-index:2; height:calc(100% - 64px); }
    .sh::-webkit-scrollbar, .fo::-webkit-scrollbar { display:none; }
    .on .dim { opacity:1; } .on .sh { transform:none; } .fo.auf { transform:none; }
    .drag .sh { transition:none; }
    .fo:not(.auf) { pointer-events:none; } /* v2.46: unsichtbares Bearbeiten-Fenster lag am iPad (breit) ueber der Liste und schluckte alle Tipps */
    @media (min-width:700px) { .sh, .fo { left:50%; right:auto; width:460px; bottom:auto; top:50%; max-height:calc(100% - 80px); transform:translate(-50%,-46%); opacity:0; transition:transform .35s cubic-bezier(.2,.9,.25,1), opacity .25s; }
      .fo { height:min(760px, calc(100% - 80px)); } .on .sh { transform:translate(-50%,-50%); opacity:1; } .fo.auf { transform:translate(-50%,-50%); opacity:1; } .gr { visibility:hidden; } }
    .gr { width:36px; height:5px; border-radius:3px; background:rgba(235,235,245,.28); margin:7px auto 0; }
    .top { display:flex; align-items:center; gap:10px; padding:10px 0 6px; }
    .sh > .top, .fo > .top { position:sticky; top:0; z-index:5; margin:0 -16px; padding:10px 16px 8px; background:rgba(30,30,34,.82); -webkit-backdrop-filter:blur(24px); backdrop-filter:blur(24px); } /* Schliessen-Knopf bleibt beim Scrollen sichtbar */
    .top h2 { flex:1; margin:0; font-size:22px; font-weight:700; letter-spacing:-.02em; line-height:1.2; }
    .fo .top h2 { text-align:center; font-size:17px; font-weight:600; }
    .tb { flex:none; height:32px; border-radius:16px; border:0; padding:0 12px; background:rgba(120,120,128,.32); color:#fff; font:inherit; font-size:14px; font-weight:600; cursor:pointer; box-shadow:inset 0 .5px 0 rgba(255,255,255,.25); -webkit-tap-highlight-color:transparent; }
    .tb.y { color:#f56300; } .tb:disabled { opacity:.4; } /* v2.2: Bearbeiten/Fertig/Sichern in Martins Orange */
    .x { flex:none; width:32px; height:32px; border-radius:50%; border:0; padding:0; background:rgba(120,120,128,.32); color:rgba(235,235,245,.75); display:flex; align-items:center; justify-content:center; cursor:pointer; box-shadow:inset 0 .5px 0 rgba(255,255,255,.25); -webkit-tap-highlight-color:transparent; }
    .x ha-icon { --mdc-icon-size:18px; display:flex; }
    .hero { position:relative; height:160px; border-radius:20px; overflow:hidden; margin:6px 0 0; display:flex; align-items:flex-end; padding:14px; background-size:cover; background-position:center; }
    .hero::after { content:''; position:absolute; inset:0; background:linear-gradient(180deg, transparent 30%, rgba(0,0,0,.7)); }
    .hero div { position:relative; z-index:1; } .hero small { display:block; font-size:11px; text-transform:uppercase; letter-spacing:.04em; color:rgba(255,255,255,.75); }
    .hero strong { display:block; font-size:22px; line-height:1.15; font-weight:700; } .hero span { font-size:13px; color:rgba(255,255,255,.85); }
    .chips { display:flex; gap:6px; flex-wrap:wrap; margin:12px 0 0; }
    .chips button { border:0; font:inherit; font-size:12.5px; color:rgba(235,235,245,.75); padding:5px 11px; border-radius:14px; background:rgba(118,118,128,.18); cursor:pointer; -webkit-tap-highlight-color:transparent; }
    .chips button.on { background:#fff; color:#111; }
    .sec { font-size:12px; color:rgba(235,235,245,.6); text-transform:uppercase; letter-spacing:.02em; margin:20px 16px 6px; }
    .list { border-radius:14px; background:rgba(118,118,128,.16); overflow:hidden; }
    .row { position:relative; display:flex; align-items:center; gap:12px; min-height:56px; padding:6px 12px 6px 10px; cursor:pointer; -webkit-tap-highlight-color:transparent; }
    .row + .row::before { content:''; position:absolute; top:0; left:62px; right:0; height:.5px; background:rgba(84,84,88,.6); }
    .th.foto { flex-basis:60px; width:60px; background-size:115% auto; background-position:8% 60%; } /* v2.42: Schild-Mitte (~44 % der Bildbreite) mittig, lange Namen passen; v2.41: 3:2, Ausschnitt aufs Schild -> Name mittig */
    .th { flex:0 0 40px; height:40px; border-radius:10px; display:flex; align-items:center; justify-content:center; background-size:cover; background-position:center; color:rgba(255,255,255,.9); }
    .th ha-icon { --mdc-icon-size:20px; display:flex; }
    .nm { flex:1; min-width:0; font-size:15px; line-height:1.25; } .nm small { display:block; font-size:12px; color:rgba(235,235,245,.6); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
    /* v2.41: Foto ohne Text darueber (Name steht im Bild); Angaben als Zeile darunter */
    .hero.foto { height:auto; padding:0; display:flex; flex-wrap:wrap; align-items:center; background:rgba(118,118,128,.16); } .hero.foto::after { display:none; } .hero.foto img { display:block; width:100%; height:auto; flex:0 0 100%; }
    .hero.foto > div { flex:1; min-width:0; padding:10px 14px 12px; } .hero.foto strong { font-size:17px; } .hero.foto span { color:var(--secondary-text-color, rgba(235,235,245,.6)); } .hero.foto small { color:var(--secondary-text-color, rgba(235,235,245,.6)); }
    .hero.foto .cnt { flex:none; padding:10px 14px 12px; align-self:center; } .hero.foto .cnt b { font-size:20px; } .hero.foto .cnt { color:rgba(235,235,245,.6); }
    .hero .cnt { position:relative; z-index:1; margin-left:auto; text-align:right; font-size:11px; color:rgba(255,255,255,.8); align-self:flex-end; } .hero .cnt b { display:block; font-size:22px; font-weight:700; color:#fff; }
    .th.kein { background:rgba(118,118,128,.28); color:rgba(235,235,245,.7); }
    .zb { display:block; height:4px; border-radius:2px; background:rgba(118,118,128,.22); margin-top:5px; overflow:hidden; } .zb i { display:block; height:100%; border-radius:2px; }
    .zn { flex:none; min-width:28px; text-align:right; font-size:15px; font-weight:600; font-variant-numeric:tabular-nums; } .zn.z { color:rgba(235,235,245,.4); font-weight:400; }
    .neu { display:inline-block; font-size:10px; font-weight:700; color:#000; background:#f56300; border-radius:6px; padding:1px 5px; margin-left:6px; vertical-align:2px; }
    .ok { color:#30d158; display:flex; } .ok ha-icon { --mdc-icon-size:20px; }
    .mv { display:none; flex:none; width:30px; height:30px; border-radius:50%; border:0; padding:0; background:rgba(118,118,128,.24); color:rgba(235,235,245,.8); align-items:center; justify-content:center; cursor:pointer; }
    .mv ha-icon { --mdc-icon-size:18px; display:flex; } .mv:disabled { opacity:.25; }
    .ed .mv { display:flex; } .ed .ok { display:none; }
    .add { color:#30d158; font-weight:600; } .add .th { background:rgba(48,209,88,.18); color:#30d158; }
    .hint { font-size:12px; color:rgba(235,235,245,.6); margin:8px 16px 0; }
    .pic { position:relative; height:170px; border-radius:20px; margin:6px 0 0; display:flex; align-items:center; justify-content:center; cursor:pointer; overflow:hidden; background-size:cover; background-position:center; }
    .pic span { display:flex; align-items:center; gap:6px; font-size:14px; font-weight:600; background:rgba(0,0,0,.38); padding:6px 12px; border-radius:14px; -webkit-backdrop-filter:blur(10px); backdrop-filter:blur(10px); }
    .pic span ha-icon { --mdc-icon-size:18px; display:flex; } .pic input { display:none; }
    .fl { border-radius:14px; background:rgba(118,118,128,.16); overflow:hidden; }
    .fr { position:relative; display:flex; align-items:center; gap:12px; min-height:46px; padding:0 14px; }
    .fr + .fr::before { content:''; position:absolute; top:0; left:14px; right:0; height:.5px; background:rgba(84,84,88,.6); }
    .fr label { flex:0 0 72px; font-size:15px; } .fr label.l { flex:1; }
    .fr input { flex:1; min-width:0; background:none; border:0; color:#fff; font:inherit; font-size:16px; padding:12px 0; outline:none; }
    .fr input::placeholder { color:rgba(235,235,245,.3); }
    .sw { flex:none; width:51px; height:31px; border-radius:16px; background:rgba(120,120,128,.32); position:relative; border:0; cursor:pointer; transition:background .2s; padding:0; }
    .sw::after { content:''; position:absolute; top:2px; left:2px; width:27px; height:27px; border-radius:50%; background:#fff; transition:transform .2s; box-shadow:0 2px 6px rgba(0,0,0,.3); }
    .sw.on { background:#30d158; } .sw.on::after { transform:translateX(20px); }
    .icons { display:grid; grid-template-columns:repeat(6, minmax(0,1fr)); gap:8px; padding:12px; }
    .icons button { height:44px; border-radius:12px; border:0; background:rgba(118,118,128,.2); color:#fff; display:flex; align-items:center; justify-content:center; cursor:pointer; }
    .icons button.on { background:#fff; color:#111; } .icons ha-icon { --mdc-icon-size:22px; display:flex; }
    .dbtn { width:100%; height:46px; margin-top:20px; border:0; border-radius:14px; background:rgba(118,118,128,.16); color:#ff453a; font:inherit; font-size:16px; font-weight:600; cursor:pointer; }
    .err { color:#ff453a; font-size:13px; margin:10px 16px 0; min-height:16px; }
    button:focus-visible, .row:focus-visible { outline:2px solid #fff; outline-offset:2px; }
  `;

  // v2.6: Vollbild-Seite (aus dem Admin-Portal), gleiche Optik wie die Portal-Seiten
  const VOLL = `
    :host([voll]) { --px: max(16px, calc((100vw - 760px) / 2)); }
    :host([voll]) .dim { display:none; }
    :host([voll]) .sh, :host([voll]) .fo { left:0 !important; right:0 !important; top:0 !important; bottom:0 !important; width:auto !important; height:100% !important; max-height:none !important;
      border-radius:0 !important; padding:0 var(--px) calc(28px + env(safe-area-inset-bottom)) !important; opacity:1 !important;
      background:linear-gradient(170deg,#0a1140 0%,#130e4a 45%,#1c0e3e 100%) !important; box-shadow:none !important;
      transform:translateX(100%) !important; transition:transform .38s cubic-bezier(.2,.9,.25,1) !important; }
    :host([voll]) .on .sh, :host([voll]) .fo.auf { transform:none !important; }
    :host([voll]) .gr { display:none !important; }
    :host([voll]) .sh > .top, :host([voll]) .fo > .top { margin:0 calc(-1 * var(--px)) !important; padding:calc(env(safe-area-inset-top) + 8px) var(--px) 8px !important; background:rgba(10,16,56,.9) !important; box-shadow:0 .5px 0 rgba(64,156,255,.25); }
    :host([voll]) .sh .top h2 { font-size:17px; font-weight:600; text-align:center; }
    .zur { flex:none; display:flex; align-items:center; border:0; background:none; color:#22d3ee; font:inherit; font-size:16px; padding:6px 8px 6px 0; cursor:pointer; min-width:84px; -webkit-tap-highlight-color:transparent; }
    .zur ha-icon { --mdc-icon-size:26px; display:flex; margin-left:-6px; }
    .platz { flex:none; min-width:84px; display:flex; justify-content:flex-end; }
    :host([voll]) .list, :host([voll]) .fl { background:rgba(20,36,100,.42); box-shadow:inset 0 0 0 1px rgba(64,156,255,.18); }
  `;
  function oeffnen(h, opt) {
    opt = opt || {}; if (!h) return;
    const admin = !!(h.user && h.user.is_admin);
    let edit = !!opt.bearbeiten && admin, filt = 'alle', cur = null, busy = false;
    laden(h);
    const host = document.createElement('div'), r = host.attachShadow({ mode: 'open' }); if (opt.vollbild) host.setAttribute('voll', '');
    r.innerHTML = `<style>${CSS}${VOLL}</style><div class="w"><div class="dim"></div><div class="sh" role="dialog" aria-label="Sauna-Aufgüsse"></div><div class="fo" role="dialog" aria-label="Aufguss bearbeiten"></div></div>`;
    const wrap = r.querySelector('.w'), sh = r.querySelector('.sh'), fo = r.querySelector('.fo');
    // v2.15: Auswahl sofort zeigen (lokal), danach aus dem aktuellen hass – das beim Oeffnen uebergebene hass-Objekt veraltet
    let lokal = null, lokalAt = 0;
    const liveH = () => { const ha = document.querySelector('home-assistant'); return (ha && ha.hass) || h; };
    const gewaehlt = () => { if (lokal !== null && Date.now() - lokalAt < 8000) { const st0 = liveH().states[AUSWAHL]; if (st0 && st0.state === lokal) lokal = null; else return lokal; } const st = liveH().states[AUSWAHL]; return st ? st.state : ''; };
    const waehle = (neu) => { lokal = neu; lokalAt = Date.now(); Promise.resolve(liveH().callService('input_select', 'select_option', { entity_id: AUSWAHL, option: neu })).catch(() => { lokal = null; zeichnen(); }); try { zeichnen(); } catch (e) { /* Anzeige folgt beim naechsten Zeichnen */ } window.dispatchEvent(new CustomEvent('haptic', { detail: 'selection' })); setTimeout(zeichnen, 600); setTimeout(zeichnen, 2000); };
    const thumb = (a) => a.bild ? `<span class="th foto" style="background-image:url('${esc(a.bild)}')"></span>` : `<span class="th" style="background:${verlauf(a.familie)}"><ha-icon icon="${esc(a.icon || FAM[a.familie][1])}"></ha-icon></span>`;
    const zeichnen = () => {
      const g = gewaehlt(), ga = S.map[g], L = S.list, n = L.length;
      const LL = edit || filt === 'alle' ? L : filt === 'oft' ? L.slice().sort((x, y) => anz(y) - anz(x)) : L.filter((a) => a.familie === filt), mxz = Math.max(1, ...L.map(anz));
      // v2.43: ohne Aufguss zeigt der Kopf das Foto der Sauna (/local/sauna/kein-aufguss.webp; fehlt die Datei, bleibt die graue Flaeche)
      const hb = ga ? ga.bild : (!g ? '/local/sauna/kein-aufguss.webp' : '');
      const hero = edit ? '' : `<div class="hero${hb ? ' foto' : ''}" style="${ga && !ga.bild ? `background:${verlauf(ga.familie)}` : !ga ? 'background:rgba(118,118,128,.2)' : ''}">${hb ? `<img src="${esc(hb)}" alt="" onerror="this.remove()">` : ''}<div><small>Heute in der Sauna</small><strong>${esc(ga ? ga.n : (g || 'Kein Aufguss'))}</strong><span>${esc(ga ? ga.duft : (g ? '' : 'unten einen auswählen'))}</span></div>${ga && anz(ga) ? `<div class="cnt"><b>${anz(ga)}×</b>in ${JAHR()}</div>` : ''}</div>`;
      const chips = edit ? '' : `<div class="chips">${[['alle', 'Alle'], ['oft', 'Häufig'], ...Object.entries(FAM).filter(([k]) => L.some((a) => a.familie === k)).map(([k, v]) => [k, v[0]])].map(([k, t]) => `<button class="${filt === k ? 'on' : ''}" data-f="${k}">${t}</button>`).join('')}</div>`;
      const rows = (edit ? `<div class="row add" data-neu="1" tabindex="0">${'<span class="th"><ha-icon icon="mdi:plus"></ha-icon></span>'}<span class="nm">Neuer Aufguss</span></div>` : `<div class="row" data-kein="1" tabindex="0"><span class="th kein"><ha-icon icon="mdi:water-off-outline"></ha-icon></span><span class="nm">Kein Aufguss<small>ohne Aufguss saunieren</small></span>${!g ? '<span class="ok"><ha-icon icon="mdi:check"></ha-icon></span>' : ''}</div>`) +
        LL.map((a) => { const i = L.indexOf(a); return `<div class="row" data-n="${esc(a.n)}" tabindex="0">${thumb(a)}<span class="nm">${esc(a.n)}${a.neu ? '<span class="neu">NEU</span>' : ''}<small>${esc(a.duft)}</small>${!edit && anz(a) ? `<span class="zb"><i style="width:${(anz(a) / mxz * 100).toFixed(1)}%;background:linear-gradient(90deg,${(FAM[a.familie] || FAM.frisch)[2]}55,${(FAM[a.familie] || FAM.frisch)[2]})"></i></span>` : ''}</span>${edit ? '' : `<span class="zn${anz(a) ? '' : ' z'}">${anz(a) ? anz(a) + '×' : '–'}</span>`}${a.n === g ? '<span class="ok"><ha-icon icon="mdi:check"></ha-icon></span>' : ''}<button class="mv" data-hoch="${i}" ${i === 0 ? 'disabled' : ''} aria-label="nach oben"><ha-icon icon="mdi:chevron-up"></ha-icon></button><button class="mv" data-runter="${i}" ${i === n - 1 ? 'disabled' : ''} aria-label="nach unten"><ha-icon icon="mdi:chevron-down"></ha-icon></button></div>`; }).join('');
      const keine = !S.geladen ? '<div class="row"><span class="nm">wird geladen …</span></div>' : (!LL.length && !edit ? '<div class="row"><span class="nm">Keine Aufgüsse in dieser Familie</span></div>' : '');
      sh.innerHTML = `${opt.vollbild ? `<div class="top"><button class="zur" data-zu="1" aria-label="Zurück"><ha-icon icon="mdi:chevron-left"></ha-icon>Zurück</button><h2>Aufgüsse</h2><span class="platz">${admin && opt.bearbeiten ? `<button class="tb y" data-ed="1">${edit ? 'Fertig' : 'Bearbeiten'}</button>` : ''}</span></div>` : `<div class="gr"></div><div class="top"><h2>Aufgüsse</h2>${admin && opt.bearbeiten ? `<button class="tb y" data-ed="1">${edit ? 'Fertig' : 'Bearbeiten'}</button>` : ''}<button class="x" data-zu="1" aria-label="Schließen"><ha-icon icon="mdi:close"></ha-icon></button></div>`}
        ${hero}${chips}<div class="sec">${edit ? 'Aufgüsse bearbeiten' : (filt === 'alle' ? 'Alle Aufgüsse' : filt === 'oft' ? `${JAHR()} · ${summe()} Aufgüsse · ${L.filter(anz).length} verschiedene` : FAM[filt][0]) + (filt === 'oft' ? '' : ' · ' + LL.length)}</div>
        <div class="list${edit ? ' ed' : ''}">${rows}${keine}</div>
        <p class="hint">${edit ? 'Antippen zum Ändern · Pfeile zum Sortieren' : 'Antippen wählt den Aufguss für heute.'}</p><p class="err" id="err"></p>`;
    };
    const fehler = (e) => { const x = r.getElementById('err') || r.getElementById('ferr'); if (x) x.textContent = 'Fehler: ' + (e && e.message ? e.message : e); busy = false; };
    const formular = (a) => {
      cur = a ? Object.assign({}, a) : { n: '', duft: '', familie: 'frisch', icon: '', bild: '', neu: true };
      const vor = cur.bild ? `background-image:url('${esc(cur.bild)}')` : `background:${verlauf(cur.familie)}`;
      fo.innerHTML = `<div class="gr"></div><div class="top"><button class="tb" data-fx="1">Abbrechen</button><h2>${a ? 'Aufguss ändern' : 'Neuer Aufguss'}</h2><button class="tb y" data-fs="1">Sichern</button></div>
        <label class="pic" id="pic" style="${vor}"><span><ha-icon icon="mdi:camera"></ha-icon>${cur.bild ? 'Foto ändern' : 'Foto wählen'}</span><input type="file" accept="image/*" id="datei"></label>
        <div class="sec">Angaben</div>
        <div class="fl"><div class="fr"><label for="fn">Name</label><input id="fn" value="${esc(cur.n)}" placeholder="z. B. Zirbe Alpenglühen" autocomplete="off"></div>
        <div class="fr"><label for="fd">Duft</label><input id="fd" value="${esc(cur.duft)}" placeholder="z. B. Zirbe, Honig" autocomplete="off"></div>
        <div class="fr"><label class="l">Als neu zeigen</label><button class="sw${cur.neu ? ' on' : ''}" data-sw="1" aria-label="Als neu zeigen"></button></div></div>
        <div class="sec">Familie</div><div class="chips" style="margin:0" id="ff">${Object.entries(FAM).map(([k, v]) => `<button class="${cur.familie === k ? 'on' : ''}" data-ff="${k}">${v[0]}</button>`).join('')}</div>
        <div class="sec">Symbol (wenn kein Foto)</div><div class="fl"><div class="icons" id="fi">${ICONS.map((i) => `<button class="${(cur.icon || FAM[cur.familie][1]) === i ? 'on' : ''}" data-ic="${i}" aria-label="${i}"><ha-icon icon="${i}"></ha-icon></button>`).join('')}</div></div>
        ${a ? '<button class="dbtn" data-del="1">Aufguss löschen</button>' : ''}<p class="err" id="ferr"></p>`;
      fo.scrollTop = 0; fo.classList.add('auf');
      r.getElementById('datei').addEventListener('change', async (e) => { const f = e.target.files && e.target.files[0]; if (!f) return; const p = r.getElementById('pic'); p.querySelector('span').innerHTML = '<ha-icon icon="mdi:progress-upload"></ha-icon>wird geladen …';
        try { cur.bild = await hochladen(h, f); p.style.background = ''; p.style.backgroundImage = `url('${cur.bild}')`; p.querySelector('span').innerHTML = '<ha-icon icon="mdi:camera"></ha-icon>Foto ändern'; }
        catch (er) { p.querySelector('span').innerHTML = '<ha-icon icon="mdi:camera"></ha-icon>Foto wählen'; fehler(er); } });
    };
    const zu = () => { window.dispatchEvent(new CustomEvent('warnkarte-fenster', { detail: { offen: false } })); host.style.pointerEvents = 'none'; wrap.classList.remove('drag'); sh.style.transform = ''; fo.classList.remove('auf'); wrap.classList.remove('on'); S.hoerer.delete(zeichnen); document.removeEventListener('keydown', esc1); setTimeout(() => host.remove(), 480); };
    const esc1 = (e) => { if (e.key === 'Escape') { if (fo.classList.contains('auf')) fo.classList.remove('auf'); else zu(); } };
    const sichern = async () => {
      if (busy) return; const name = r.getElementById('fn').value.trim(); cur.duft = r.getElementById('fd').value.trim();
      if (!name) { r.getElementById('fn').focus(); return; }
      if (S.list.some((x) => x.n.toLowerCase() === name.toLowerCase() && x.uid !== cur.uid)) { fehler('Den Namen gibt es schon'); return; }
      busy = true; const alt = cur.uid ? cur.n : null;
      try {
        if (cur.uid) await liveH().callService('todo', 'update_item', { entity_id: LISTE, item: cur.uid, rename: name, description: json(cur) });
        else { await liveH().callService('todo', 'add_item', { entity_id: LISTE, item: name, description: json(cur) }); await holen(h);
          const neu = S.list.find((x) => x.n === name); if (neu && S.list[0] && S.list[0].uid !== neu.uid) await h.callWS({ type: 'todo/item/move', entity_id: LISTE, uid: neu.uid }); }
        await holen(h); const namen = S.list.map((x) => x.n); await auswahlSync(h, namen);
        if (alt && alt !== name && gewaehlt() === alt) await liveH().callService('input_select', 'select_option', { entity_id: AUSWAHL, option: name });
        busy = false; fo.classList.remove('auf'); zeichnen();
      } catch (e) { fehler(e); }
    };
    const loeschen = async () => {
      if (busy || !cur || !cur.uid) return; if (!fo.querySelector('[data-del]').dataset.sicher) { const b = fo.querySelector('[data-del]'); b.dataset.sicher = '1'; b.textContent = 'Wirklich löschen?'; return; }
      busy = true; try { const war = gewaehlt() === cur.n; await liveH().callService('todo', 'remove_item', { entity_id: LISTE, item: [cur.uid] }); await holen(h);
        if (war) await liveH().callService('input_select', 'select_option', { entity_id: AUSWAHL, option: '' }); await auswahlSync(h, S.list.map((x) => x.n)); busy = false; fo.classList.remove('auf'); zeichnen(); } catch (e) { fehler(e); }
    };
    const verschieben = async (i, d) => {
      if (busy) return; const L = S.list, j = i + d; if (j < 0 || j >= L.length) return; busy = true;
      try { const a = L[i], vor = d < 0 ? (j > 0 ? L[j - 1].uid : null) : L[j].uid; const m = { type: 'todo/item/move', entity_id: LISTE, uid: a.uid }; if (vor) m.previous_uid = vor;
        await h.callWS(m); await holen(h); await auswahlSync(h, S.list.map((x) => x.n)); busy = false; zeichnen(); } catch (e) { fehler(e); }
    };
    r.addEventListener('click', (e) => {
      const t = e.target;
      if (t.closest('[data-zu]')) { zu(); return; }
      const f = t.closest('[data-f]'); if (f) { filt = f.dataset.f; zeichnen(); return; }
      if (t.closest('[data-ed]')) { edit = !edit; zeichnen(); return; }
      const hb = t.closest('[data-hoch]'); if (hb) { verschieben(+hb.dataset.hoch, -1); return; }
      const rb = t.closest('[data-runter]'); if (rb) { verschieben(+rb.dataset.runter, 1); return; }
      if (t.closest('[data-neu]')) { formular(null); return; }
      if (t.closest('[data-fx]')) { fo.classList.remove('auf'); return; }
      if (t.closest('[data-fs]')) { sichern(); return; }
      if (t.closest('[data-del]')) { loeschen(); return; }
      if (t.closest('[data-sw]')) { cur.neu = !cur.neu; t.closest('[data-sw]').classList.toggle('on', cur.neu); return; }
      const ff = t.closest('[data-ff]'); if (ff) { cur.familie = ff.dataset.ff; [...r.getElementById('ff').children].forEach((b) => b.classList.toggle('on', b === ff)); if (!cur.bild) r.getElementById('pic').style.background = verlauf(cur.familie); return; }
      const ic = t.closest('[data-ic]'); if (ic) { cur.icon = ic.dataset.ic; [...r.getElementById('fi').children].forEach((b) => b.classList.toggle('on', b === ic)); return; }
      if (t.closest('[data-kein]') && sh.contains(t.closest('[data-kein]'))) { waehle(''); return; }
      const row = t.closest('[data-n]'); if (row && sh.contains(row)) { const a = S.map[row.dataset.n]; if (!a) return;
        if (edit) { formular(a); return; }
        waehle(gewaehlt() === a.n ? '' : a.n); }
    });
    // nach unten wischen schliesst (nur ganz oben, nicht im Formular)
    let y0 = null, dy = 0;
    sh.addEventListener('touchstart', (e) => { if (true) { y0 = null; return; } /* Wischen schliesst nicht mehr */ y0 = e.touches[0].clientY; dy = 0; }, { passive: true });
    sh.addEventListener('touchmove', (e) => { if (y0 == null) return; dy = Math.max(0, e.touches[0].clientY - y0); if (dy > 4) { wrap.classList.add('drag'); sh.style.transform = `translateY(${dy}px)`; } }, { passive: true });
    sh.addEventListener('touchend', () => { if (y0 == null) return; y0 = null; wrap.classList.remove('drag'); if (dy > 110) zu(); else sh.style.transform = ''; });
    document.addEventListener('keydown', esc1);
    S.hoerer.add(zeichnen); zeichnen();
    if (!S.geladen) holen(h).catch(fehler);
    window.dispatchEvent(new CustomEvent('warnkarte-fenster', { detail: { offen: true } })); // Personen-Leiste ausblenden, solange das Fenster offen ist
    // v2.45: ganz nach vorn – offenes modales Dialogfenster als Elternteil (sonst ist alles daneben gesperrt), sonst Top-Layer per popover
    const modal = (() => { const such = (root) => { for (const d of root.querySelectorAll('*')) { if (d.tagName === 'DIALOG' && d.open) { try { if (d.matches(':modal')) return d; } catch (e) { return d; } } if (d.shadowRoot) { const x = such(d.shadowRoot); if (x) return x; } } return null; }; try { return such(document); } catch (e) { return null; } })();
    host.style.cssText = 'position:fixed;inset:0;width:auto;height:auto;max-width:none;max-height:none;margin:0;padding:0;border:0;background:transparent;overflow:visible;z-index:2147483000;color:#fff';
    if (modal) modal.appendChild(host);
    else { document.body.appendChild(host); if (host.showPopover) { try { host.setAttribute('popover', 'manual'); host.showPopover(); } catch (e) { /* Browser ohne popover: z-index reicht */ } } }
    requestAnimationFrame(() => requestAnimationFrame(() => wrap.classList.add('on')));
  }
  window.saunaAufguesse = { laden, oeffnen, anz: (n) => anz(S.map[n]), summe };
  // Tipp-Aktion aus dem Dashboard: tap_action { action: fire-dom-event, sauna_aufguesse: true, bearbeiten: true|false }
  window.addEventListener('ll-custom', (e) => { const d = e.detail || {}; if (!d.sauna_aufguesse) return;
    const ha = document.querySelector('home-assistant'); const h = ha && ha.hass; if (h) oeffnen(h, { bearbeiten: !!d.bearbeiten }); });

  // Admin-Karte: Aufguesse verwalten (fuer das Zugriffe-Dashboard)
  const TAG = 'sauna-aufguss-verwaltung';
  if (!customElements.get(TAG)) customElements.define(TAG, class extends HTMLElement {
    setConfig(c) { this._c = c || {}; }
    getCardSize() { return 2; }
    set hass(h) { this._h = h; laden(h, () => this._r()); this._r(); }
    _r() {
      if (!this._h) return; if (!this.shadowRoot) { this.attachShadow({ mode: 'open' }).innerHTML = `<style>
        ha-card { padding:16px; display:flex; align-items:center; gap:14px; cursor:pointer; }
        .t { flex:0 0 44px; height:44px; border-radius:12px; background:rgba(245,99,0,.18); display:flex; align-items:center; justify-content:center; color:#f56300; } .t ha-icon { --mdc-icon-size:26px; display:flex; }
        .n { flex:1; font-size:16px; font-weight:500; } .n small { display:block; font-size:13px; color:var(--secondary-text-color); font-weight:400; }
        .c { color:var(--secondary-text-color); display:flex; } </style>
        <ha-card tabindex="0" role="button"><span class="t"><ha-icon icon="phu:sauna-bucket"></ha-icon></span><span class="n">Sauna-Aufgüsse<small id="z"></small></span><span class="c"><ha-icon icon="mdi:chevron-right"></ha-icon></span></ha-card>`;
        this.shadowRoot.querySelector('ha-card').addEventListener('click', () => oeffnen(this._h, { bearbeiten: true })); }
      const z = this.shadowRoot.getElementById('z'), t = S.geladen ? `${S.list.length} Aufgüsse · antippen zum Bearbeiten` : 'wird geladen …'; if (z.textContent !== t) z.textContent = t;
    }
  });
})();
