// tuer-kopf-card v4.39 (31.12.2026): zeitplan-row Lernplan – Feiertage, 24.12. und 31.12. heissen 'Freier Tag' (Sofa) statt 'Home Office'.
// tuer-kopf-card v4.38 (30.12.2026): Haustür – Countdown auch, wenn das Schloss das Öffnen nicht gemeldet hat (nachts wird dann trotzdem neu abgeschlossen); gelbe Meldung erst, wenn das nicht klappt.
// tuer-kopf-card v4.37 (29.12.2026): personen-leiste-card – dunkler Hof um Ring und Status-Symbol wieder raus
// tuer-kopf-card v4.36 (29.12.2026): personen-leiste-card – dunkler Hof um Personenring und Status-Symbol in der Kopf-Kapsel (hebt sich auf Rot ab)
// tuer-kopf-card v4.35 (29.12.2026): Haustür – Countdown 'Schließt in … ab' auch, wenn das Schloss nach dem Durchdrehen 'open' statt 'unlocked' meldet.
// tuer-kopf-card v4.34 (29.12.2026): personen-leiste-card bleibt beim Oeffnen unsichtbar, bis die Kopf-Kapsel sie uebernimmt (kein kurzes Aufblitzen); ohne Kapsel erscheint sie nach 4 s
// tuer-kopf-card v4.33 (28.12.2026): Haustür – gelber Hinweis, wenn die Tuer geoeffnet wurde, obwohl das Schloss 'abgeschlossen' meldet (Knauf nicht bis zum Anschlag gedreht); Tasten bieten dann Abschliessen an.
// tuer-kopf-card v4.32 (28.12.2026): personen-leiste-card – Leuchten wieder raus (macht jetzt auf allen Geraeten die Kopf-Kapsel)
// tuer-kopf-card v4.31 (28.12.2026): personen-leiste-card – Status-Symbole ragen nicht mehr aus der Glas-Kapsel
// tuer-kopf-card v4.30 (28.12.2026): personen-leiste-card – Glas-Kapsel leuchtet auf dem iPad leise in der Farbe des Akuthinweises (Ereignis akut-licht)
// tuer-kopf-card v4.29 (28.12.2026): personen-leiste-card – stil 'innen' fuer die Kopfleiste (iPhone: Personen in derselben Kapsel wie die Seiten)
// tuer-kopf-card v4.28 (28.12.2026): personen-leiste-card – Bilder mit Abstand in einer Glas-Kapsel, Status-Symbole wie bisher (stil: alt = frueher)
// tuer-kopf-card v4.27 (28.12.2026): Auswahl-Pille in Glas statt festem Grau (--auswahl-pille aus bewegung.js)
// tuer-kopf-card v4.26 (28.12.2026): Umschalter wie beim Alarm – gewaehlter Teil gleitet (bewegung.js), auch ziehbar
// tuer-kopf-card v4.25 (28.12.2026): Rundung der Kaesten 18 statt 10 (gemeinsame Variable --kasten-rundung aus bewegung.js)
// tuer-kopf-card v4.24 (28.12.2026): Tueren/Fenster und Schloss – Symbole wechseln weich, Zeile faerbt sich weich; Raumklima-Werte rollen (bewegung.js)
// tuer-kopf-card v4.23 (27.12.2026): Haustür – Countdown 'Schließt in 45 Sek. ab' statt 'Wird abgeschlossen', solange die Automation noch wartet.
// tuer-kopf-card v4.22 (27.12.2026): Haustür – auch Tür-/Schloss-Symbol öffnet die Tasten, Aufschließen mit Rückfrage, Hinweis 'Aufgeschlossen: Rauchmelder / Feuerwehreinsatz' (Option schloss.grund).
// tuer-kopf-card v4.21 (26.12.2026): Türschloss aufgeschlossen wieder zart grau statt grün (Normalzustand soll nicht auffallen).
// tuer-kopf-card v4.20 (26.12.2026): Türschloss klein ohne Kreis – aufgeschlossen grün, abgeschlossen rot, nachts Tür offen gelb; Kreis nur noch bei Problemen.
// tuer-kopf-card v4.19 (26.12.2026): Türschloss-Farben wie der Alarm – abgeschlossen rot (Hinweis grau), nachts offen gelb (Zeile bleibt rot), Tasten Abschließen rot / Aufschließen grün.
// tuer-kopf-card v4.18 (26.12.2026): Tippen auf 'Geschlossen' der Haustür zeigt Abschließen/Aufschließen (öffnet die Tür nicht); offenes Schloss tagsüber nur noch zart ohne Kreis.
// tuer-kopf-card v4.17 (26.12.2026): Türschloss als kleines Abzeichen am Tür-Symbol, 'Geschlossen' wieder überall bündig, Hinweis ohne zweites Schloss.
// tuer-kopf-card v4.16 (26.12.2026): Türschloss-Symbol liegt nicht mehr über 'Geschlossen', Haustür-Zeile wieder normal hoch.
// tuer-kopf-card v4.15 (26.12.2026): tueren-karte-card – Option schloss: Schloss-Symbol und Hinweis in der Haustür-Zeile (abgeschlossen grün, Problem gelb, offen rot, tagsüber weiß).
// tuer-kopf-card v4.14 (22.12.2026): abfall-karte-card – Hinweis 'heute Abend rausstellen' rot hinter dem Datum statt Kasten, danach gruen 'steht draußen'; Fix: 'Rausgestellt' speichert wieder in HA (_hass fehlte), Tippen auf Tonne oeffnet den Abfallkalender.
// tuer-kopf-card v4.13 (22.12.2026): Wisch-Pille 'Haustür öffnen' zeigt auch auf schmaler Karte 'Wischen zum Öffnen' (11 px, 156 px breit) statt nur 'Öffnen'.
// tuer-kopf-card v4.12 (22.12.2026): zeitplan-row Lernplan – Flieger/Laptop bei allen Tagen gleich eingerueckt.
// tuer-kopf-card v4.11 (22.12.2026): zeitplan-row Lernplan – Urlaubstage mit gruenem Flieger statt Punkt (Home Office: Laptop).
// tuer-kopf-card v4.10 (22.12.2026): zeitplan-row Lernplan – Urlaub zu Hause / Home Office: jeder Tag gleich = Wochenend-Muster (Sa + So zusammen), nicht mehr zusaetzlich zum Wochentag (Automation gleich angepasst).
// tuer-kopf-card v4.09 (22.12.2026): zeitplan-row Lernplan – Wochenbalken zeigen, was wirklich laeuft: Urlaubs-/Home-Office-Tage mit Urlaubsplan (Datum im Hinweis, Tag mit Punkt), danach wieder normal mit Fixzeit.
// tuer-kopf-card v4.08 (22.12.2026): zeitplan-row Lernplan kompakt – ganze Woche als 7 Balken, Antippen erklaert den Abschnitt in einem Satz (statt langer Liste je Tag); 'Zuletzt gelernt' und 'So funktioniert's' eingeklappt, Ersparnis nur noch einmal.
// tuer-kopf-card v4.07 (22.12.2026): zeitplan-row Lernplan – echte Wochenzahl erscheint wieder: Tage, die der Verlauf nicht mehr hat (Recorder haelt nur ca. 5 Tage), kommen aus der Langzeitstatistik der Pumpenleistung.
// tuer-kopf-card v4.06 (21.12.2026): Wisch-Pille – Schluessel-Knopf stupst minimal nach rechts an (4 px, alle 2,6 s), bis man ihn anfasst.
// tuer-kopf-card v4.05 (21.12.2026): Wisch-Pille erscheint gleich in der passenden Breite (kein kurzes 'Wischen zum Öffnen' mit anschliessendem Verkleinern), nur weich eingeblendet.
// tuer-kopf-card v4.04 (21.12.2026): 'Haustür öffnen' bestaetigt per Wischen – Antippen macht aus der Pille eine kleine Wisch-Pille (roter Knopf mit Schluessel, Glanz-Text), bis zum Ende wischen oeffnet, nach 6 s zurueck; schmale Karte: 'Öffnen'.
// tuer-kopf-card v4.03 (18.12.2026): Pille 'Haustür öffnen' nur noch als Symbol, wenn der Titel sonst abgeschnitten würde (gemessen statt fester 400-px-Grenze) – am Desktop wieder mit Text.
// tuer-kopf-card v4.02 (17.12.2026): Bad-Hinweis – Icon links in der Symbolspalte (mittig unter dem Fenster-Symbol), Texte buendig unter dem Namen.
// tuer-kopf-card v4.01 (17.12.2026): Bad-Hinweis zweizeilig (Titel + Zusatzzeile, kein Umbruch mitten in '5,3 °C'); Kopf-Pille 'Haustür öffnen' auf schmaler Karte (iPad) nur als Symbol, damit der Titel nicht abgeschnitten wird.
// tuer-kopf-card v4.00 (16.12.2026): Tendenz-Pfeile wieder exakt Thermometer-Kurven (Ein-/Ausblenden), nur Takt 2,4 s statt 3 s.
// tuer-kopf-card v3.99 (16.12.2026): Tendenz-Pfeile kuerzere Pause zwischen Aus- und Einblenden (2,6 s, schneller sichtbar, laenger sichtbar).
// tuer-kopf-card v3.98 (16.12.2026): Solar-Puffer Tendenz-Pfeile mit Thermometer-Animation (Strich 2,1, Abstand 5,5) wie Wetterkarte/Sauna.
// tuer-kopf-card v3.97 (16.12.2026): Solar-Puffer – Option tendenz: pfeile (3 kleine Winkel wie Wetterkarte, stark = grosser Pfeil).
// tuer-kopf-card v3.96 (15.12.2026): Solar-Puffer – Abstand Zahl/Thermometer nach iPhone-Screenshot an die Wetterkarte angeglichen (+5,5 px), 15 px schon ab Zeilenbreite 370 px (iPhone).
// tuer-kopf-card v3.95 (15.12.2026): Solar-Puffer – Zahl 3 px weiter links (mehr Luft zum Thermometer), auf schmaler Karte 15 px wie Wetterkarte.
// tuer-kopf-card v3.94 (15.12.2026): Solar-Puffer-Thermometer sitzt exakt wie in der Wetter-Vorhersage (dicht an der Zahl, gleiche Hoehe).
// tuer-kopf-card v3.93 (15.12.2026): Solar-Puffer-Temperatur immer weiss (wie Wetterkarte) – Farbe nur ueber Thermometer, Kurve und Hinweise.
// tuer-kopf-card v3.92 (15.12.2026): Solar-Puffer-Verlauf mit Farbverlauf nach Temperatur (bis 40 blau, 50 gelb, 60 Orange, ab 70 rot), Flaeche zart ausblendend wie Sauna/Aussen; Thermometer-Saeule im selben Verlauf.
// tuer-kopf-card v3.91 (15.12.2026): Solar-Puffer Tendenz-Thermometer im Stil der Wetterkarte (zugeschnitten, 19 x 23 px, dicht an der Zahl).
// tuer-kopf-card v3.90 (15.12.2026): warmwasser-row – Solar-Puffer zeigt auch bei 'Konstant' wieder ein Tendenz-Bild (Thermometer mit weissen Pfeilen).
// tuer-kopf-card v3.89 (15.12.2026): warmwasser-row – Tendenz-Thermometer eingebettet, Saeule in Solar-Farbe (unter 40 blau, bis 70 Orange, ab 70 rot) und Hoehe nach Puffer-Temperatur; stark steigend/fallend weiter pressure-high/-low.
// tuer-kopf-card v3.88 (15.12.2026): warmwasser-row – Solar-Puffer ohne Tendenz-Bild bei 'Konstant' (nur noch steigend/fallend).
// tuer-kopf-card v3.87 (14.12.2026): echtes 'seit' (__echtSeit v2) fragt nach einem HA-Neustart erneut nach, statt die Neustart-Zeit zu merken.
// tuer-kopf-card v3.86 (10.12.2026): abfall-karte-card – 'Rausgestellt' gleicht sich zwischen Geraeten ab: neuerer Stand im Browser wird nach HA nachgezogen.
// tuer-kopf-card v3.85 (10.12.2026): abfall-karte-card – Tippen auf eine Tonne oeffnet das Abfallkalender-Fenster (admin-fenster) statt der 4 popup-cards je Tonne.
// tuer-kopf-card v3.84 (09.12.2026): zeitplan-row Lernplan – Home-Office-Tag (von HA um 9 Uhr als Urlaub zu Hause fuer heute eingetragen) wird als 'Home Office · Tag zu Hause' angezeigt statt als Urlaub.
// tuer-kopf-card v3.83 (07.12.2026): zeitplan-row Lernplan – Apple-Farben: Tags kraeftiger getoent, Schaltflaechen iOS-Stil (eintragen/aendern gelb getoent, Speichern gruen gefuellt, Loeschen rot getoent, Abbrechen grau), weg/zu Hause als graues iOS-Segment.
// tuer-kopf-card v3.82 (07.12.2026): zeitplan-row Lernplan – Urlaub (weg / zu Hause, von–bis) im Aufklapper, nur Admin bearbeitet; Strahl/Untertitel zeigen den Urlaubsplan (weg: an -> ab und zu, auch ohne Anwesenheit; zu Hause: werktags plus Wochenend-Muster; Fixzeit aus).
// tuer-kopf-card v3.81 (07.12.2026): zeitplan-row Lernplan – neuer Abschnitt 'Zuletzt gelernt': was sich beim letzten Lernen geaendert hat (Vergleich mit dem vorherigen Plan aus dem Verlauf), Eintrag antippen = Tag auswaehlen.
// tuer-kopf-card v3.80 (07.12.2026): Abfall – nur noch Erinnerung am Vorabend; Hinweis 'Heute Abholung · steht die Tonne draußen?' entfernt.
// tuer-kopf-card v3.79 (06.12.2026): Abfall-Symbole aus dem eigenen Icon-Set (mein:abfall-*, Pinhead-SVGs in /local/icons).
// tuer-kopf-card v3.78 (06.12.2026): Abfall – Pinhead-Symbole: Restmüll Tonne mit Müllbeutel, Papier Tonne, Bio Tonne mit Apfelrest, Gelber Sack Tonne mit Flasche und Dose, Kalender mit Tonne.
// tuer-kopf-card v3.77 (06.12.2026): Abfall – Symbole und Namen in der Liste weiss (Tonnenfarben nur noch im Kalender), Restmüll als Sack, Papier als offener Karton.
// tuer-kopf-card v3.76 (06.12.2026): Heizung/Haustechnik ohne Dauerbewegung – Zirkulation zittert nicht mehr, Warmwasser ohne Herzschlag, Schalter-Zeilen ohne Puls (Farben bleiben).
// tuer-kopf-card v3.75 (06.12.2026): Abfall – 'Rausgestellt' wird in HA gespeichert (input_text.abfall_rausgestellt) und gilt damit auf Desktop, iPad und Handy gleichzeitig.
// tuer-kopf-card v3.74 (06.12.2026): zeitplan-row Lernplan – Fixzeiten (schedule.zirkulation_fixzeiten) laufen immer und erscheinen im Strahl, Untertitel und aufgeklappten Bereich ('fest').
// tuer-kopf-card v3.73 (06.12.2026): zeitplan-row Lernplan – Texte 'läuft bis …' / 'läuft ab …' statt an/aus/nächster Start.
// tuer-kopf-card v3.72 (06.12.2026): zeitplan-row Lernplan – kuerzer: 'ab und zu · wieder 17:00 Uhr · in 2 Min.' (passt in eine Zeile).
// tuer-kopf-card v3.71 (06.12.2026): zeitplan-row Lernplan – 'nächster Lauf' bei ab und zu mit Restzeit (in X Min.).
// tuer-kopf-card v3.70 (06.12.2026): zeitplan-row Lernplan – zusaetzlich echte Laufzeit der letzten 7 Tage (bzw. seit Lernplan-Start, hochgerechnet) statt nur geplanter Ersparnis.
// tuer-kopf-card v3.69 (06.12.2026): zeitplan-row – Lernplan (lernplan: input_text.zirkulation_lernplan): Strahl zeigt gelernten Plan (an / ab und zu), Untertitel mit Grund, aufklappbarer Bereich 'Lernplan' mit Tagen, Begruendungen und Unterschied zum festen Zeitplan.
// tuer-kopf-card v3.68 (06.12.2026): Abfall-Hinweis wieder mit gehender Person (mdi:walk).
// tuer-kopf-card v3.67 (06.12.2026): Abfall-Hinweis mit Symbol Person mit Pfeil (mdi:account-arrow-right).
// tuer-kopf-card v3.66 (06.12.2026): Abfall – Hinweis eingerueckt unter der Tonne statt ueber der ganzen Karte, kurzer Text.
// tuer-kopf-card v3.65 (06.12.2026): Abfall – 'Rausgestellt' als Pille oben rechts (wie Waschmaschine/Sauger), Hinweis ohne Knopf.
// tuer-kopf-card v3.64 (05.12.2026): 'seit' in Hinweisen und Rauchmelder aus dem Verlauf – ein HA-Neustart setzt die Zeit nicht mehr zurueck.
// tuer-kopf-card v3.63 (05.12.2026): Hinweis 'Badfenster schließen' mit Symbol Schneeflocke mit Ausrufezeichen (mdi:snowflake-alert) statt offenem Fenster.
// tuer-kopf-card v3.62 (04.12.2026): zeitplan-row – bei Pause (niemand zu Hause) nur kuenftige Zeitplan-Stuecke schraffiert, Vergangenes bleibt gruen (gedaempft).
// tuer-kopf-card v3.61 (04.12.2026): Hinweise mit Tag – 'seit gestern 22:30 Uhr', 'seit Montag 22:30 Uhr' statt nur 'seit 22:30' (Zeilen-Karte, Rauchmelder).
// tuer-kopf-card v3.60 (04.12.2026): raumklima-karte – Raum-Symbole koennen svg:NAME sein (eigene Datei aus /local/icons).
// tuer-kopf-card v3.59 (03.12.2026): zeitplan-row – Hinweis 'aus, niemand zu Hause' direkt unter der Zeitleiste, darunter 'heute gelaufen'.
// tuer-kopf-card v3.58 (03.12.2026): zeitplan-row – Hinweis zur Schraffur in eigener Zeile mit kleinem schraffiertem Muster: 'aus, niemand zu Hause'.
// tuer-kopf-card v3.57 (03.12.2026): zeitplan-row – rueckwirkend grau schraffiert, wo im Zeitplan niemand zu Hause und die Pumpe aus war (Verlauf von Schalter + Anwesenheit); darunter 'heute gelaufen: …' (Laufzeit des Schalters heute).
// tuer-kopf-card v3.56 (03.12.2026): Log-Hinweis hass-fontawesome – wird nicht mehr gebraucht, kann deinstalliert werden.
// tuer-kopf-card v3.55 (03.12.2026): zeitplan-row – Symbol zittert wieder, solange die Zirkulation laeuft (wie Mischer).
// tuer-kopf-card v3.54 (03.12.2026): 'Uhr' hinter Uhrzeiten – zeitplan-row (naechster Start, Zeitplan bis, Achse) und warmwasser-row (40 °C ca., Verlauf-Anzeige, Achse).
// tuer-kopf-card v3.53 (03.12.2026): zeitplan-row – Tagesleiste ohne Verlauf: Zeitfenster einfarbig gruen, bereits vergangene gedaempft (35 %); pausiert weiter grau schraffiert.
// tuer-kopf-card v3.52 (03.12.2026): neue Zeile zeitplan-row (Zirkulation) – naechster Start / laeuft bis, Tagesleiste 0–24 Uhr, pausiert (niemand zu Hause) grau schraffiert mit Pause-Zeichen.
// tuer-kopf-card v3.51 (02.12.2026): kombi-karte-card mit Option css – Theme-Rahmen/Glas hinter der Personen-Leiste sicher aus (Inline-Stil).
// tuer-kopf-card v3.50 (02.12.2026): kombi-karte-card Option css – Stil direkt in der Karte statt per uix; Personen-Leiste erscheint sofort (kein Warten auf uix).
// tuer-kopf-card v3.49 (02.12.2026): Abfall – erstes Symbol steht in jeder Zeile an derselben Stelle (Standard), weitere Tonnen daneben nach rechts; Namen aller Zeilen ruecken gemeinsam nach rechts.
// tuer-kopf-card v3.48 (02.12.2026): Abfall – Symbolspalte passt sich an: bei 2 (oder 3) Tonnen an einem Tag fuer alle Zeilen breiter, sonst Standard 40 px; Namen immer in einer Flucht; bis 3 Symbole.
// tuer-kopf-card v3.47 (02.12.2026): Abfall – Symbolspalte bleibt bei zwei Tonnen 40 px breit (Symbole ragen mittig etwas ueber), Name rueckt nicht mehr nach rechts.
// tuer-kopf-card v3.46 (02.12.2026): Abfall – zweites Tonnen-Symbol weiter rechts, keine Ueberlappung mehr.
// tuer-kopf-card v3.45 (02.12.2026): Abfall – zwei Tonnen am selben Tag: beide Symbole in voller Groesse (24 px) nebeneinander, leicht uebereinander mit feinem Rand; Name bleibt in der Flucht.
// tuer-kopf-card v3.44 (02.12.2026): Personen-Leiste blendet sich aus, solange die Warnkarte des Tickers offen ist.
// tuer-kopf-card v3.43 (02.12.2026): Abfall-Karte – Symbol und Text wieder mittig (Wunsch Martin); Zeilen-Karte bleibt oben buendig.
// tuer-kopf-card v3.42 (02.12.2026): Zeilen-Karte und Abfall-Karte – Symbol auf Hoehe der ersten Zeile, Text oben buendig (wie Wetterstation).
// tuer-kopf-card v3.41 (02.12.2026): zeilen-karte – Zeilenhoehe einheitlich 44 px (wie Rollos, Sauger, Wetterstation)
// tuer-kopf-card v3.40 (02.12.2026): zeilen-karte – Wert rechts (Restzeit, Uhrzeit, Zustand) immer in der ersten Zeile statt mittig
// tuer-kopf-card v3.39 (02.12.2026): neue aktion-kopf-card (Titel + dynamische Aktions-Pillen); warmwasser-row Option solar_hinweis: false (Hinweis wird dann zur Pille im Kopf)
// tuer-kopf-card v3.38 (02.12.2026): Geraete-Karten ohne Status-Pille 'laeuft/geplant' – Pillen nur fuer Aktionen (z. B. Geleert)
// tuer-kopf-card v3.37 (02.12.2026): Geraete-Symbol ohne Kreis und ohne Puls (wie die anderen Zeilen-Symbole), Fortschritt von Rot nach Gruen (gruen rechts = fertig)
// tuer-kopf-card v3.36 (02.12.2026): zeilen-karte-card Geraete (Waschmaschine/Trockner) als Zeilen wie Wetterstation/Rollos – jeder Wert eigene Zeile, Status-Pille laeuft/geplant, geplanter Start und fertig erkannt, Ende nur Uhrzeit
// tuer-kopf-card v3.35 (02.12.2026): Dashboard laesst sich nicht mehr seitlich verschieben (html/body schneiden waagerechten Ueberstand ab)
// tuer-kopf-card v3.34 (01.12.2026): Hinweiszeilen einheitlich (Warmwasser, Abfall, Zeilen-Karte, Karten-Check) – 12 px, Icon 16, Titel in Warnfarbe, Details grau, Hintergrund 14 %, Abstand 6/10; offene Tuer-Zeile 16 %
// tuer-kopf-card v3.33 (01.12.2026): wartung-card – Aufgaben nach einem Ereignis (Sauna-Ofen) nehmen das echte Ende aus dem Verlauf (letzter Wechsel an->aus) statt last_changed – ein HA-Neustart galt sonst als 'Sauna beendet'
// tuer-kopf-card v3.32 (01.12.2026): wartung-card – alle Tasten gleich hoch (28 px) und auf einer Linie (gruene Tasten erbten den Abstand der Bereiche), Zahl-Pillen 22 px
// tuer-kopf-card v3.31 (01.12.2026): wartung-card – Formular fuer eigene Wartungsaufgaben (+ Aufgabe, Stift zum Bearbeiten/Loeschen, in HA gespeichert)
// tuer-kopf-card v3.30 (01.12.2026): wartung-card – Aufgaben 'Luftbefeuchter Wohnen/Schlafen entkalken' (vierteljaehrlich); nach dem Laden alle Bereiche zugeklappt
// tuer-kopf-card v3.29 (01.12.2026): wartung-card – Log: Einheiten-Meldung harmlos, wenn der Sensor wieder eine Einheit hat; fontawesome als Prüfen (wird noch gebraucht); langsamer Start/Watchman harmlos
// tuer-kopf-card v3.28 (01.12.2026): wartung-card – Log-Meldungen eingestuft (Handeln / Prüfen / Harmlos) mit Erklärung; harmlose zusammengefasst.
// tuer-kopf-card v3.27 (01.12.2026): wartung-card sucht beim Oeffnen der Ansicht neu (wenn letzte Suche > 2 Min.).
// tuer-kopf-card v3.26 (01.12.2026): wartung-card – Geraete: 'Integration öffnen' statt Loeschen; Tasten rutschen bei wenig Platz unter den Text; Fehler als Fenster.
// tuer-kopf-card v3.25 (01.12.2026): wartung-card – Bereiche ohne Aufgaben mit gruenem Haken.
// tuer-kopf-card v3.24 (01.12.2026): wartung-card – Geraet: 'Gerät öffnen'; Fehler beim Loeschen direkt unter dem Eintrag statt unten in der Fusszeile.
// tuer-kopf-card v3.23 (01.12.2026): wartung-card – Log: 'Ursache' nur bei echten Integrationen, sonst 'Im Log' (Meldungen aus Browser/Karten).
// tuer-kopf-card v3.22 (01.12.2026): wartung-card – nicht erreichbare Geraete loeschen.
// tuer-kopf-card v3.21 (01.12.2026): wartung-card – Akkus ohne Wechsel (Solarbank, Enyaq, Handys, iPad, Uhren, USV, Sauger, Toniebox, Sonos) nicht bei Batterien.
// tuer-kopf-card v3.20 (01.12.2026): wartung-card – Aufgabe 'Sauna-Ofen reinigen und vorbereiten' nach jeder Sauna (2 Std. nach Heizende).
// tuer-kopf-card v3.19 (01.12.2026): neue Karte wartung-card (Wartung & Aufraeumen mit Tasten zum Erledigen).
// tuer-kopf-card v3.18 (01.12.2026): Personen-Leiste – Bilder aus Geraete-Speicher sofort da (keine leeren Rahmen beim Neuladen).
// tuer-kopf-card v3.17 (30.11.2026): neue Karte karten-check-card (Selbsttest nach HA-Updates).
// tuer-kopf-card (30.11.2026): Kartentitel-Groesse aus dem Theme (--ha-card-header-font-size, wie native Karten z. B. Raumklima)
// tuer-kopf-card v3.15 (30.11.2026): warmwasser-row wieder mit Schalter und rotem Herzschlag (Rueckbau v3.12); zeilen-karte-card blendet sich ohne Inhalt aus (nur Hinweise).
// tuer-kopf-card v3.14 (30.11.2026): personen-leiste-card – Bilder eng zusammen, rechtsbuendig mit Platz fuers Menue (Option).
// tuer-kopf-card v3.13 (30.11.2026): neue Karte personen-leiste-card (Personen-Leiste ohne button-card, Aussehen wie bisher).
// tuer-kopf-card v3.12 (30.11.2026): neue Karten zeilen-karte-card (einheitliche Zeilen, Symbol antippen schaltet) und rauchmelder-alarm-card; warmwasser-row schaltet am Symbol (kein Schalter mehr), aktiv gruen mit leisem Puls statt rotem Herzschlag.
// tuer-kopf-card v3.11 (30.11.2026): Raumklima – Werte auf Hoehe des Raumnamens, Skalen direkt darunter (kompakt).
// tuer-kopf-card v3.10 (30.11.2026): Raumklima – Werte direkt unter dem Raumnamen (leere Textzeile entfernt).
// tuer-kopf-card v3.9 (30.11.2026): raumklima-karte-card Variante A – Raumname mit Symbol oben in eigener Zeile (nie mehr abgekuerzt), Werte darunter ueber ihren Skalen, ohne Woerter Temperatur/Luftfeuchte.
// tuer-kopf-card v3.8 (30.11.2026): Farbkonzept ohne Orange – Warmwasser-Hinweis 'Solar schafft heute keine 40 °C' gelb, Abfall-Kalender heute weiss umrandet.
// tuer-kopf-card v3.7 (30.11.2026): warmwasser-row – Schalter ist jetzt ha-entity-toggle (exakt wie in den anderen Zeilen).
// tuer-kopf-card v3.6 (30.11.2026): warmwasser-row – Batterie-Hinweis nur noch, wenn der Schalter nicht erreichbar ist; Schalter ist jetzt der HA-Schalter (gleich gross wie in den anderen Zeilen).
// tuer-kopf-card v3.5 (30.11.2026): neue Karte custom:raumklima-karte-card (Raumklima ohne multiple-entity-row/Jinja, gleiche Skalen, Farben und Trendpfeile).
// tuer-kopf-card v3.4 (30.11.2026): Performance – auf Touch-Geraeten (iPad) global leichterer Glas-Blur (--ha-card-backdrop-filter blur(4px) statt 8px, wirkt auch auf die zweite ::before-Unschaerfe).
// tuer-kopf-card v3.3 (30.11.2026): tueren-karte-card – Bad-Hinweis direkt in der Badfenster-Zeile (im selben Kaestchen), Kaestchen rot bei offen/schliessen, gelb bei hoher Feuchte und Fenster zu.
// tuer-kopf-card v3.2 (30.11.2026): tueren-karte-card – Bad-Hinweise (Option bad): 'Badfenster schliessen' rot, hohe Luftfeuchte gelb (bitte lueften / wird gelueftet), Stil wie Abfall-Hinweis.
// tuer-kopf-card v3.1 (30.11.2026): tueren-karte-card – offene Tueren/Fenster: ganze Zeile rot hinterlegt wie bei der Abfall-Karte (Option offen_hervorheben: false schaltet ab).
// tuer-kopf-card v3.0 (30.11.2026): neue Karte custom:abfall-karte-card (Abfalltermine nach Datum, Vorabend-Hinweis mit Erledigt, zuklappbarer 4-Wochen-Kalender).
// tuer-kopf-card v2.9 (30.11.2026): warmwasser-row – ab 70 °C (Option heiss) Temperatur rot + Tag 'Verbruehungsgefahr' (Hand mit Flamme) unter der Temperatur; 40-69 °C weiss, darunter blau.
// tuer-kopf-card v2.8 (30.11.2026): warmwasser-row – Puffer-Temperatur blau unter 40 °C, darueber weiss.
// tuer-kopf-card v2.7 (30.11.2026): warmwasser-row Variante C – oben nur Warmwasser + Schalter (zugeschaltet/aus), darunter eigene Zeile 'Solar-Puffer' mit Temperatur wie Wetterkarte (17 px) + Tendenz-Bild, °C/h, max. heute, 40 °C ca.; keine Zuschalt-Flaechen mehr im Verlauf.
// tuer-kopf-card v2.6 (30.11.2026): warmwasser-row – Hinweis 'zugeschaltet' ohne 'seit' (im Winter wochenlang an).
// tuer-kopf-card v2.5 (30.11.2026): warmwasser-row – Zeiten 'Warmwasser zugeschaltet' als gruene Flaechen im Puffer-Verlauf (+ beim Abfahren), Hinweis 'zugeschaltet' statt 'heizt' (Warmwasser heizt nicht den Puffer).
// tuer-kopf-card v2.4 (30.11.2026): warmwasser-row – Tendenz-Bild (Steigend / Stark Steigend / Fallend / Stark Fallend / Konstant wie Temperaturtendenz) an der Puffer-Temperatur, Aenderung °C/h, '40 °C ca. hh:mm' bei steigender Temperatur.
// tuer-kopf-card v2.3 (30.11.2026): warmwasser-row – Verlauf per Finger/Maus abfahren (Uhrzeit + °C), Temperatur-Achse links mit Hilfslinien, Symbol oben buendig mit 'Warmwasser'.
// tuer-kopf-card v2.2 (30.11.2026): warmwasser-row – Puffer-Temperatur gross neben dem Schalter, Ziellinie Apple-Rot, Hinweis Fuehler-Batterie entfernt.
// tuer-kopf-card v2.1 (30.11.2026): warmwasser-row ohne eigenes Kaestchen (die Karte rahmt jede Zeile schon). v2.0 (30.11.2026): neue Zeile custom:warmwasser-row (Warmwasser-Schalter mit Solar-Puffer-Verlauf 24 h, 40-°C-Ziel, Hinweise Solar reicht nicht / heizt / Batterie Schalter leer / Fuehler-Batterie schwach).
// tuer-kopf-card v1.9 (29.11.2026): Tueren-Karte laedt alle Symbole (auch offen/Warnung) vorab - erscheinen sofort.
// tuer-kopf-card v1.8 (29.11.2026): innere Karten ohne Theme-Glas/Lichtkante (::before/::after aus) - nur die aeussere Karte hat Glas und Lichtkante.
// tuer-kopf-card v1.7 (29.11.2026): Kombi-Karte mit fester Position (Personen) wird erst sichtbar, wenn sie oben sitzt.
// tuer-kopf-card v1.6 (29.11.2026): Kombi-Karte schneidet nichts mehr ab (kein overflow:hidden - Personen-Avatare oben).
// tuer-kopf-card v1.5 (29.11.2026): innere Karten auch in horizontal-stack/div gefunden (wie Stack-in-Card).
// tuer-kopf-card v1.4 (29.11.2026): innere Karten (Kopf, Zeilen, Kombi-Inhalt) ohne eigenen Hintergrund/Rahmen per Inline-Stil - Theme kann sie nicht mehr als eigene Karte zeichnen.
// tuer-kopf-card v1.3 (29.11.2026): zusaetzlich kombi-karte-card (ersetzt stack-in-card, mit HA-Stapel-Editor).
// tuer-kopf-card v1.2 (29.11.2026): zusaetzlich tueren-karte-card (Kopf + Zeilen in einer Karte, mit visuellem Editor) - ersetzt die Stack-in-Card.
// tuer-kopf-card v1.1 (26.11.2026, Wunsch Martin): 'Abbrechen' steht rechts an der Stelle der Pille, 'Wirklich öffnen?' links – ein versehentlicher Doppeltipp bricht ab statt zu oeffnen.
// v1.0 (26.11.2026, Wunsch Martin): Kopf der Karte 'Tueren und Fenster' wie Beleuchtung/Rollos/Sauger – Titel links,
// rechts Pille 'Haustür öffnen' mit gruenem Schluessel-Symbol. Schutz vor versehentlichem Druecken: erster Tipp zeigt
// 'Wirklich öffnen?' + 'Abbrechen' (geht nach 5 s von selbst zurueck), erst der zweite Tipp drueckt input_button.turoffner.
// Ein Dienstaufruf passiert nur beim Tippen, nie beim Anzeigen.
// Konfiguration: title, button (Standard input_button.turoffner), name, icon, color.
// Zeitangabe fuer Hinweise: heute 'seit 22:30 Uhr', sonst 'seit gestern 22:30 Uhr', 'seit Montag 22:30 Uhr', aelter 'seit 28.11. 22:30 Uhr'
const SEIT_TXT = (t) => { const d = new Date(t); if (isNaN(d)) return ''; const n = new Date(), dd = Math.round((new Date(n.toDateString()) - new Date(d.toDateString())) / 864e5);
  const tag = dd <= 0 ? '' : dd === 1 ? 'gestern ' : dd < 7 ? ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'][d.getDay()] + ' ' : d.getDate() + '.' + (d.getMonth() + 1) + '. ';
  return 'seit ' + tag + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0') + ' Uhr'; };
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
  const TAG = 'tuer-kopf-card';
  if (customElements.get(TAG)) return;
  const CSS = `
    :host { display:block; }
    ha-card { background:none; box-shadow:none; border:none; }
    .hd { font-size:var(--ha-card-header-font-size, 24px); font-weight:400; letter-spacing:-.012em; line-height:48px; padding:12px 16px 4px; color:var(--ha-card-header-color, var(--primary-text-color));
      display:flex; align-items:center; justify-content:space-between; gap:12px; min-height:48px; }
    .hd > span { min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
    .bt { display:flex; gap:8px; flex:0 0 auto; }
    .off { flex:0 0 auto; display:flex; align-items:center; gap:6px; height:30px; padding:0 12px 0 10px; border:0; border-radius:15px; background:rgba(118,118,128,.24);
      color:var(--primary-text-color); font:inherit; font-size:13px; line-height:1; cursor:pointer; -webkit-tap-highlight-color:transparent; transition:opacity .2s, background .2s; white-space:nowrap; }
    .off ha-icon { --mdc-icon-size:16px; display:flex; }
    .off:active { opacity:.6; }
    .off.ask { background:rgba(48,209,88,.28); }
    .ks { display:none; }
    /* v4.03: nur Symbol erst, wenn der Titel sonst wirklich abgeschnitten wuerde (gemessen, nicht nach fester Breite) */
    .eng .off[data-a="ask"], .eng .off[data-a="no"] { padding:0; width:30px; justify-content:center; }
    .eng .off[data-a="ask"] .tx, .eng .off[data-a="no"] .tx, .eng .off.ask .tl { display:none; }
    .eng .off.ask .ks { display:inline; }
    /* v4.04: Bestaetigung per Wischen – kleine Wisch-Pille (roter Knopf mit Schluessel), Glanz auf dem Text */
    .wp { position:relative; flex:0 0 auto; width:200px; height:30px; border-radius:15px; background:rgba(118,118,128,.28); overflow:hidden; touch-action:none; -webkit-user-select:none; user-select:none; animation:tkAuf .25s ease; }
    .kurz .wp { width:156px; }
    @keyframes tkAuf { from { opacity:0; } }
    .wp .fl { position:absolute; left:0; top:0; bottom:0; width:30px; border-radius:15px; background:rgba(255,69,58,.3); }
    .wp .wt { position:absolute; left:32px; right:10px; top:0; bottom:0; display:flex; align-items:center; justify-content:center; font-size:12px; font-weight:600; white-space:nowrap; pointer-events:none;
      background:linear-gradient(100deg, rgba(255,255,255,.45) 0%, rgba(255,255,255,.45) 32%, #fff 46%, #fff 54%, rgba(255,255,255,.45) 68%, rgba(255,255,255,.45) 100%); background-size:250% 100%;
      -webkit-background-clip:text; background-clip:text; -webkit-text-fill-color:transparent; animation:tkGlanz 2.4s linear infinite; }
    .kurz .wp .wt { left:31px; right:6px; font-size:11px; }
    @keyframes tkGlanz { from { background-position:100% 0; } to { background-position:-150% 0; } }
    .wp .wk { position:absolute; left:2px; top:2px; width:26px; height:26px; border-radius:50%; background:#ff453a; color:#fff; display:flex; align-items:center; justify-content:center; cursor:grab; box-shadow:0 1px 4px rgba(0,0,0,.35); touch-action:none; }
    .wp .wk ha-icon { --mdc-icon-size:15px; display:flex; color:#fff !important; }
    /* v4.06: Knopf stupst minimal nach rechts an (zeigt die Wischrichtung), stoppt beim Anfassen */
    .wp:not(.ok):not(.dran) .wk { animation:tkStups 2.6s ease-in-out .5s infinite; }
    @keyframes tkStups { 0%,70%,100% { translate:0 0; } 78% { translate:4px 0; } 86% { translate:0 0; } 92% { translate:2px 0; } }
    .wp.zur .wk, .wp.zur .fl { transition:transform .3s cubic-bezier(.3,1.4,.5,1), width .3s; }
    .wp.ok .fl { background:rgba(48,209,88,.35); } .wp.ok .wk { background:#30d158; } .wp.ok .wt { animation:none; -webkit-text-fill-color:#30d158; left:10px; right:32px; }
    @media (prefers-reduced-motion: reduce) { .wp .wt, .wp .wk { animation:none; } }
  `;
  const esc = (s) => String(s == null ? '' : s).replace(/[<>&"]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' }[c]));
  class TuerKopfCard extends HTMLElement {
    setConfig(c) { this._c = Object.assign({ title: 'Türen und Fenster', button: 'input_button.turoffner', name: 'Haustür öffnen', icon: 'mdi:key-wireless', color: '#30d158' }, c || {}); this._mode = ''; this._last = ''; }
    getCardSize() { return 1; }
    getGridOptions() { return { columns: 12, rows: 'auto' }; }
    set hass(h) { this._hass = h; this._render(); }
    _render() {
      if (!this._c) return;
      const root = this.shadowRoot || this.attachShadow({ mode: 'open' });
      if (!root.querySelector('ha-card')) {
        root.innerHTML = `<style>${CSS}</style><ha-card></ha-card>`;
        root.querySelector('ha-card').addEventListener('click', (ev) => this._click(ev));
      }
      const C = this._c, ic = (i, col) => `<ha-icon icon="${i}" style="color:${col}"></ha-icon>`;
      let bt;
      if (this._mode === 'ask') bt = `<div class="wp"><i class="fl"></i><span class="wt">Wischen zum Öffnen</span><span class="wk">${ic(C.icon, '#fff')}</span></div>`;
      else if (this._mode === 'done') bt = `<button class="off" data-a="" aria-label="Geöffnet">${ic('mdi:check', C.color)}Geöffnet</button>`;
      else bt = `<button class="off" data-a="ask" aria-label="${esc(C.name)}">${ic(C.icon, C.color)}<span class="tx">${esc(C.name)}</span></button>`;
      // v4.05: Breite der Wisch-Pille VOR dem Anzeigen festlegen (passt der Titel neben 200 px? sonst gleich die kurze Pille) – kein Umspringen mehr
      if (this._mode === 'ask' && this._kurz == null) { const hd0 = root.querySelector('.hd'), t0 = hd0 && hd0.querySelector(':scope > span');
        this._kurz = !!(hd0 && t0 && hd0.clientWidth && hd0.clientWidth < t0.scrollWidth + 200 + 12 + 32 + 4); }
      if (this._mode !== 'ask') this._kurz = null;
      const html = `<div class="hd${this._mode === 'ask' && this._kurz ? ' kurz' : ''}"><span>${esc(C.title)}</span><div class="bt">${bt}</div></div>`;
      if (html !== this._last) { root.querySelector('ha-card').innerHTML = html; this._last = html; this._fit(); if (this._mode === 'ask') this._wisch(); }
      if (!this._ro && window.ResizeObserver) { this._ro = new ResizeObserver(() => this._fit()); this._ro.observe(root.querySelector('ha-card')); }
    }
    _fit() { // Titel passt mit voller Pille? sonst Pille nur als Symbol
      const hc = this.shadowRoot && this.shadowRoot.querySelector('ha-card'), t = hc && hc.querySelector('.hd > span'); if (!t) return;
      hc.classList.remove('eng'); if (t.scrollWidth > t.clientWidth + 1) hc.classList.add('eng');
    }
    _set(m, ms) { clearTimeout(this._t); this._mode = m; this._render(); if (ms) this._t = setTimeout(() => { this._mode = ''; this._render(); }, ms); }
    // v4.04: Wisch-Pille – Knopf bis zum Ende ziehen oeffnet, sonst nach 6 s zurueck zur normalen Pille
    _wisch() {
      const hc = this.shadowRoot.querySelector('ha-card'), wp = hc && hc.querySelector('.wp'); if (!wp) return;
      const k = wp.querySelector('.wk'), fl = wp.querySelector('.fl'), tx = wp.querySelector('.wt'); let x0 = null, dx = 0;
      const max = () => wp.clientWidth - 30;
      const set = (v) => { k.style.transform = `translateX(${v}px)`; fl.style.width = (30 + v) + 'px'; tx.style.opacity = String(Math.max(0, 1 - v / ((max() || 1) * 0.6))); };
      k.addEventListener('pointerdown', (e) => { if (wp.classList.contains('ok')) return; x0 = e.clientX; wp.classList.remove('zur'); wp.classList.add('dran'); try { k.setPointerCapture(e.pointerId); } catch (er) {} clearTimeout(this._t); e.stopPropagation(); });
      k.addEventListener('pointermove', (e) => { if (x0 == null) return; e.stopPropagation(); dx = Math.max(0, Math.min(max(), e.clientX - x0)); set(dx); });
      const end = () => { if (x0 == null) return; x0 = null;
        if (dx >= max() * 0.9) { set(max()); wp.classList.add('ok'); k.innerHTML = '<ha-icon icon="mdi:check"></ha-icon>'; tx.textContent = 'Geöffnet'; tx.style.opacity = '1';
          const [d] = this._c.button.split('.'); this._hass.callService(d === 'lock' ? 'lock' : d, d === 'lock' ? 'open' : 'press', { entity_id: this._c.button });
          try { window.dispatchEvent(new CustomEvent('haptic', { detail: 'success' })); } catch (er) {}
          clearTimeout(this._t); this._t = setTimeout(() => { this._mode = ''; this._render(); }, 2500);
        } else { wp.classList.add('zur'); set(0); clearTimeout(this._t); this._t = setTimeout(() => { this._mode = ''; this._render(); }, 6000); }
        dx = 0; };
      k.addEventListener('pointerup', end); k.addEventListener('pointercancel', end);
      ['click', 'touchstart', 'touchmove'].forEach((t) => k.addEventListener(t, (e) => e.stopPropagation(), { passive: true }));
    }
    _click(ev) {
      const b = ev.target.closest('[data-a]'); if (!b || !this._hass) return;
      const a = b.dataset.a;
      if (a === 'ask') { this._set('ask', 6000); try { window.dispatchEvent(new CustomEvent('haptic', { detail: 'light' })); } catch (e) {} }
      else if (a === 'no') this._set('', 0);
      else if (a === 'yes') { const [d] = this._c.button.split('.'); this._hass.callService(d === 'lock' ? 'lock' : d, d === 'lock' ? 'open' : 'press', { entity_id: this._c.button }); this._set('done', 2500); }
    }
  }
  customElements.define(TAG, TuerKopfCard);
  window.customCards = window.customCards || [];
  window.customCards.push({ type: TAG, name: 'Tür-Kopf', description: 'Titel mit Pille Haustür öffnen (mit Bestätigung)' });
})();

// ===== tueren-karte-card v1.0 (29.11.2026): Türen und Fenster als EINE Karte (Kopf + Zeilen) statt Stack-in-Card, mit visuellem Editor.
// Optik unveraendert: innen dieselbe Kopf-Karte (tuer-kopf-card) und dieselbe Entitaeten-Liste (Zeilen-Kaestchen) wie bisher.
// Konfiguration: title, button (Haustür-Taste), button_name, entities: [Zeilen wie in der Entitaeten-Karte; eigene uix-Styles bleiben erhalten].
// Zeilen ohne eigenen Style bekommen automatisch den passenden Standard-Style (weiss zu / rot offen, zuletzt geaendert).
(() => {
  const TAG = 'tueren-karte-card';
  const FLAT = (el, d = 0) => { if (!el || d > 10) return false; const sr = el.shadowRoot; const hc = sr && sr.querySelector('ha-card'); if (hc) { [['background', 'transparent'], ['box-shadow', 'none'], ['border', 'none'], ['border-radius', '0'], ['backdrop-filter', 'none'], ['-webkit-backdrop-filter', 'none']].forEach(([p, v]) => hc.style.setProperty(p, v, 'important')); if (!sr.querySelector('style[data-flach]')) { const st = document.createElement('style'); st.dataset.flach = '1'; st.textContent = 'ha-card::before,ha-card::after{content:none!important}'; sr.appendChild(st); } return true; } let ok = false; [...(sr ? sr.children : []), ...el.children].forEach((x) => { if (x.nodeType === 1 && x.localName !== 'style') ok = FLAT(x, d + 1) || ok; }); return ok; };
  if (customElements.get(TAG)) return;
  const ZK = '\n#states { gap: 0 !important; row-gap: 0 !important; }\n#states > div { background: rgba(118,118,128,.12); border-radius: var(--kasten-rundung,18px); margin: 0 -8px !important; padding: 2px 8px; }\n#states > div + div { margin-top: 4px !important; }\n#states > div:has(> [hidden]) { display: none !important; }\n#states { padding-top: 0 !important; }\nha-card { background: none !important; border: none !important; box-shadow: none !important; -webkit-backdrop-filter: none !important; backdrop-filter: none !important; }\n';
  const STD = (o) => Object.assign({ color: 'none', secondary_info: 'last-changed' }, o, o.uix ? {} : { uix: { style: { 'hui-generic-entity-row': { $: ".text-content:not(.info) {\n  color: {% if is_state(config.entity, 'off') %} white {% else %} #FF453A {% endif %};\n}\n:host {\n  {% if is_state(config.entity, 'off') %} --state-icon-color: white; {% else %} --state-icon-color: #FF453A; {% endif %}\n}\n", '.': ".state.entity {\n  color: {% if is_state(config.entity, 'off') %} white {% else %} #FF453A {% endif %};\n}\n" } } } });
  // v1.1 (30.11.2026): offene Tuer/Fenster -> ganze Zeile rot hinterlegt (wie Hinweis in der Abfall-Karte), auch bei Zeilen mit eigenem Stil
  const ROT = "\n:host {\n transition: background-color .45s ease; border-radius: var(--kasten-rundung,18px); margin: -2px -8px; padding: 2px 8px;\n{% if not is_state(config.entity, 'off') %} background-color: rgba(255,69,58,.16); {% endif %}\n}\n";
  const HELL = (o) => { const u = JSON.parse(JSON.stringify(o.uix || {})); u.style = u.style && typeof u.style === 'object' ? u.style : (u.style ? { '.': u.style } : {});
    const g = u.style['hui-generic-entity-row']; if (g && typeof g === 'object') g.$ = (g.$ || '') + ROT; else if (typeof g === 'string') u.style['hui-generic-entity-row'] = g + ROT; else u.style['hui-generic-entity-row'] = { $: ROT };
    return Object.assign({}, o, { uix: u }); };
  const KOPF = (c) => (Object.assign({ title: c.title, button: c.button }, c.button_name ? { name: c.button_name } : {}));
  const DEF = { title: 'Türen und Fenster', button: 'input_button.turoffner' };
  class K extends HTMLElement {
    setConfig(c) { this._c = Object.assign({}, DEF, c || {}); if (!Array.isArray(this._c.entities)) this._c.entities = []; this._sig = null; if (this.isConnected || this._hass) this._build(); }
    static getConfigElement() { return document.createElement(TAG + '-editor'); }
    static getStubConfig() { return Object.assign({}, DEF, { entities: [] }); }
    getCardSize() { return 2 + (this._c ? this._c.entities.length : 0); }
    getGridOptions() { return { columns: 12, rows: 'auto' }; }
    connectedCallback() { if (this._c && !this._built) this._build(); }
    set hass(h) { this._wechsel(h); this._hass = h; if (!this._built && this._c) this._build(); if (this._k) this._k.hass = h; if (this._e) this._e.hass = h; this._bad(); this._schloss(); }
    // v4.24: Tuer/Fenster auf oder zu -> Symbol wechselt weich, Text blendet ein, Kaestchen faerbt sich weich (bewegung.js)
    _wechsel(h) {
      const alt = this._hass, sr = this._e && this._e.shadowRoot; if (!alt || !sr || !h || !this._c) return;
      const AZ = ['on', 'off'], divs = [...sr.querySelectorAll('#states > div')];
      this._c.entities.map((x) => (typeof x === 'string' ? x : x && x.entity)).filter(Boolean).forEach((id, i) => {
        const a = alt.states[id], b = h.states[id], div = divs[i]; if (!a || !b || !div || a.state === b.state || !AZ.includes(a.state) || !AZ.includes(b.state)) return;
        div.style.transition = 'background-color .45s ease'; if (!window.__wechsel) return;
        const row = div.firstElementChild, g = row && row.shadowRoot && row.shadowRoot.querySelector('hui-generic-entity-row'), gs = g && g.shadowRoot; if (!gs) return;
        window.__wechsel(gs.querySelector('state-badge')); window.__wechsel(gs.querySelector('.text-content:not(.info)') || g.firstElementChild, 'text');
      });
    }
    // v1.2 (30.11.2026): Bad-Hinweise wie in der Abfall-Karte – 'Badfenster schliessen' (rot, wenn die Benachrichtigung ansteht) und hohe Luftfeuchte (gelb: bitte lueften / wird gelueftet)
    _bad() {
      const B = this._c && this._c.bad, H = this._hass, r = this.shadowRoot, el = r && r.getElementById('h'); if (!B || !H || !el) return;
      const st = (e) => (e && H.states[e] ? H.states[e].state : ''), num = (e) => parseFloat(st(e));
      const hm = (t) => { const d = new Date(t); return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); };
      const f1 = (v) => (Math.round(v * 10) / 10).toString().replace('.', ',');
      const auf = st(B.fenster) === 'on', seit = auf && H.states[B.fenster] ? hm(H.states[B.fenster].last_changed) : '';
      const rf = num(B.feuchte), grenze = +(B.grenze || 75), feucht = st(B.feuchte_flag) === 'on' || (!isNaN(rf) && rf >= grenze);
      const zu = st(B.schliessen_flag) === 'on' && auf, ta = num(B.aussen);
      // v1.3: Hinweis direkt in der Badfenster-Zeile (unter Name/Zeit, im selben Kaestchen), Kaestchen rot (offen / schliessen) bzw. gelb (feucht, Fenster zu)
      let col = '', rgb = '', icon = '', t = '';
      if (zu) { col = '#ff453a'; rgb = '255,69,58'; icon = 'mdi:snowflake-alert'; t = `<b style="font-weight:500;display:block">Badfenster schließen</b><small style="display:block;opacity:.85">draußen ${isNaN(ta) ? '–' : f1(ta) + '&nbsp;°C'}${feucht && !isNaN(rf) ? ' · Feuchte ' + f1(rf) + '&nbsp;%' : ''}</small>`; }
      else if (feucht) { col = '#ffd60a'; rgb = auf ? '255,69,58' : '255,214,10'; icon = 'mdi:water-percent-alert'; t = `<b style="font-weight:500;display:block">Hohe Luftfeuchte${isNaN(rf) ? '' : ' ' + f1(rf) + '&nbsp;%'}</b><small style="display:block;opacity:.85">${auf ? 'wird gelüftet' : 'bitte lüften'}</small>`; }
      else if (auf) { rgb = '255,69,58'; }
      const idx = (this._c.entities || []).findIndex((x) => (typeof x === 'string' ? x : x && x.entity) === B.fenster);
      const sr = this._e && this._e.shadowRoot, divs = sr ? [...sr.querySelectorAll('#states > div')] : [], div = divs[idx];
      if (!div) { clearTimeout(this._bt); this._bt = setTimeout(() => this._bad(), 500); return; }
      div.style.background = rgb ? `rgba(${rgb},.18)` : '';
      let ln = div.querySelector('.bl');
      if (!t) { if (ln) ln.remove(); return; }
      if (!ln) { ln = document.createElement('div'); ln.className = 'bl'; ln.style.cssText = 'display:grid;grid-template-columns:40px minmax(0,1fr);column-gap:16px;align-items:center;padding:0 4px 8px 0;margin-top:-2px;font-size:12px;line-height:1.35'; div.appendChild(ln); }
      const hh = `<ha-icon icon="${icon}" style="--mdc-icon-size:18px;display:flex;justify-self:center"></ha-icon><span style="min-width:0">${t}</span>`;
      ln.style.color = col; if (ln.dataset.h !== hh) { ln.innerHTML = hh; ln.dataset.h = hh; } // kein Flackern
    }
    // v4.15 (26.12.2026): Türschloss in der Zeile der Haustür – schloss: { entity, tuer, aktiv (Nachtverriegelung), personen: [...], bis: '11:00' }
    _schloss() {
      const S = this._c && this._c.schloss, H = this._hass; if (!S || !H || !S.entity) return;
      const so = H.states[S.entity], to = H.states[S.tuer], ao = H.states[S.aktiv], v = so ? so.state : 'unavailable';
      const offen = !!to && to.state === 'on', aktiv = !!ao && ao.state === 'on', da = !(S.personen || []).length || S.personen.some((p) => H.states[p] && H.states[p].state === 'home');
      const seit = Math.max(...[to, ao, v === 'unlocked' ? so : null, ...(S.personen || []).map((p) => H.states[p])].map((o) => (o ? Date.parse(o.last_changed) || 0 : 0))), frisch = Date.now() - seit < 6 * 60000; // so lange darf das Abschliessen dauern
      const Y = '#ffd60a', R = '#ff453a', W = '#ffffff', zu = v === 'locked', weg = v === 'unavailable' || v === 'unknown', auf = v === 'unlocked' || v === 'open'; // open = Knauf bis zum Anschlag gedreht (bleibt so stehen)
      // v4.23: Wartezeit bis zum Abschliessen wie in der Automation 'Haustür abschließen (Nacht)': Tuer zu 1 Min., aufgeschlossen 2 Min., heimgekommen 5 Min. – der naechste Zeitpunkt zaehlt
      const faellig = [[to, 60], [v === 'unlocked' ? so : null, 120], ...(S.personen || []).map((p) => [H.states[p] && H.states[p].state === 'home' ? H.states[p] : null, 300])].map(([o, sek]) => (o ? (Date.parse(o.last_changed) || 0) + sek * 1000 - Date.now() : 0)).filter((ms) => ms > 0);
      const rest = faellig.length ? Math.ceil(Math.min(...faellig) / 1000) : 0;
      clearTimeout(this._cd); if (aktiv && da && !offen && auf && rest > 0 && this.isConnected) this._cd = setTimeout(() => this._schloss(), 1000);
      let ic = zu ? 'mdi:lock' : 'mdi:lock-open-variant', col = zu ? R : W, t = '', u = ''; // v4.19: abgeschlossen rot wie der scharfe Alarm
      if (offen) { col = zu ? R : W; if (aktiv && da) { if (!zu) col = Y; t = 'Schließt ab, sobald die Tür zu ist'; } } // Zeile selbst bleibt rot
      else if (zu) t = aktiv ? `Abgeschlossen bis ${S.bis || '11:00'}&nbsp;Uhr` : 'Abgeschlossen';
      else if (v === 'jammed') { col = Y; ic = 'mdi:lock-alert'; t = 'Schloss klemmt'; u = 'bitte von Hand prüfen'; }
      else if (aktiv && da && auf && rest > 0) t = 'Schließt in ' + (rest > 60 ? `${Math.floor(rest / 60)}:${String(rest % 60).padStart(2, '0')}&nbsp;Min.` : `${rest}&nbsp;Sek.`) + ' ab';
      else if (aktiv && da && (v === 'locking' || frisch)) t = 'Wird abgeschlossen …';
      else if (aktiv && da) { col = Y; ic = 'mdi:lock-alert'; t = 'Nicht abgeschlossen'; u = weg ? 'Schloss nicht erreichbar' : 'bitte von Hand abschließen'; }
      // v4.33: Tuer war offen, Schloss meldet trotzdem 'abgeschlossen' -> Anzeige kann nicht stimmen. Bleibt, bis das Schloss einen neuen Zustand meldet.
      // Zeiten aus dem Verlauf (__echtSeit), damit ein HA-Neustart nichts ausloest; 5 s Luft, weil das Schloss sich oft erst nach der Tuer meldet
      let falsch = false;
      if (zu && to && (offen || to.state === 'off')) {
        const neu = () => this._schloss(), tz = window.__echtSeit(H, S.tuer, neu), sz = window.__echtSeit(H, S.entity, neu);
        const k = sz + '|' + tz, F = this._ff && (this._ff.k === k || (this._ff.an && this._ff.sz === sz)) ? this._ff : (this._ff = { k, sz, ab: aktiv && da && !offen ? Date.now() + 1500 : Math.max(tz + 5000, Date.now() + 1500) });
        if (offen || tz > sz) { const w = F.ab - Date.now(); clearTimeout(this._ft2); if (w > 0) this._ft2 = setTimeout(neu, w + 50); else falsch = F.an = true; }
      }
      if (falsch) { col = Y; ic = 'mdi:lock-alert'; t = 'Schloss meldet falsch „Abgeschlossen“'; u = offen ? 'Tür ist offen – bitte Schloss prüfen' : 'Tür wurde geöffnet – bitte Schloss prüfen';
        // nachts schliesst die Automation 1 Min. nach dem Schliessen der Tuer trotzdem neu ab -> Countdown, danach 20 s Zeit fuer die Rueckmeldung
        const ms = (Date.parse(to.last_changed) || 0) + 60000 - Date.now(), rs = Math.ceil(ms / 1000);
        if (aktiv && da && !offen && ms > -20000) { ic = 'mdi:lock-open-variant'; col = W; t = rs > 0 ? `Schließt in ${rs}&nbsp;Sek. ab` : 'Wird abgeschlossen …'; u = ''; clearTimeout(this._cd); if (this.isConnected) this._cd = setTimeout(() => this._schloss(), 1000); } }
      // v4.22: automatisch aufgeschlossen (Rauchmelder / Feuerwehreinsatz) – Helfer grund: 'Rauchmelder|02:13' bzw. 'Einsatz|02:13'
      const gr = S.grund && H.states[S.grund] ? String(H.states[S.grund].state).split('|') : [];
      if (gr.length === 2) { const ein = gr[0] === 'Einsatz', w = ein ? 'Feuerwehreinsatz' : 'Rauchmelder'; col = Y;
        if (zu || weg || v === 'jammed') { t = weg ? 'Schloss nicht erreichbar' : v === 'jammed' ? 'Schloss klemmt' : 'Wird aufgeschlossen …'; u = `${w} – bitte von Hand aufschließen, falls nötig`; if (!zu) ic = 'mdi:lock-alert'; }
        else { ic = 'mdi:lock-open-variant'; t = `Aufgeschlossen: ${w}`; u = `seit ${gr[1].replace(/[^0-9:]/g, '')}&nbsp;Uhr${ein ? '' : ' · wird nicht automatisch abgeschlossen'}`; } }
      // v4.18: von Hand auf-/abschliessen – laufender Befehl und Ergebnis
      const L = this._sl || (this._sl = {});
      if (L.ziel) { if (v === L.ziel) L.ziel = null; else if (Date.now() > L.bis) { L.ziel = null; L.fehler = Date.now() + 10000; setTimeout(() => this._schloss(), 10100); } else { t = L.ziel === 'locked' ? 'Wird abgeschlossen …' : 'Wird aufgeschlossen …'; u = ''; if (!offen) { col = W; ic = zu ? 'mdi:lock' : 'mdi:lock-open-variant'; } } }
      if (L.fehler && !L.ziel) { if (Date.now() < L.fehler) { col = Y; ic = 'mdi:lock-alert'; t = 'Hat nicht geklappt'; u = weg ? 'Schloss nicht erreichbar' : 'bitte noch einmal versuchen'; } else L.fehler = 0; }
      const idx = (this._c.entities || []).findIndex((x) => (typeof x === 'string' ? x : x && x.entity) === S.tuer);
      const sr = this._e && this._e.shadowRoot, div = sr ? [...sr.querySelectorAll('#states > div')][idx] : null;
      if (!div) { clearTimeout(this._sct); this._sct = setTimeout(() => this._schloss(), 500); return; }
      const bg = offen ? 'rgba(255,69,58,.18)' : ''; if (div.dataset.bg !== bg) { div.style.background = bg; div.dataset.bg = bg; }
      // v4.17: Schloss als kleines Abzeichen unten rechts am Tuer-Symbol (wie das Haus an den Personenbildern); Texte bleiben buendig
      div.style.position = 'relative'; const row = div.firstElementChild; if (!row) return; row.style.display = 'block';
      let sy = div.querySelector('.ss');
      if (!sy) { sy = document.createElement('span'); sy.className = 'ss'; sy.style.cssText = 'position:absolute;left:31px;width:16px;height:16px;border-radius:50%;display:flex;align-items:center;justify-content:center;pointer-events:none;visibility:hidden'; sy.innerHTML = '<ha-icon style="--mdc-icon-size:11px;display:flex"></ha-icon>'; div.appendChild(sy); }
      const si = sy.firstElementChild; if (si.getAttribute('icon') !== ic) { const war = si.getAttribute('icon'); si.setAttribute('icon', ic); si.icon = ic; if (war && window.__wechsel) window.__wechsel(si, 'neu'); }
      const kreis = ic === 'mdi:lock-alert'; sy.style.background = kreis ? col : 'none'; sy.style.left = kreis ? '31px' : '36px'; si.style.setProperty('--mdc-icon-size', kreis ? '11px' : '13px'); si.style.color = kreis ? '#412402' : col === W ? 'rgba(235,235,245,.6)' : col; // v4.21: ohne Kreis – aufgeschlossen zart grau, abgeschlossen rot, nachts offen gelb; Kreis nur bei Problem
      const lage = (n) => { const hr = row.offsetHeight; if (hr > 20) { const tp = Math.round(row.offsetTop + hr / 2 + 2) + 'px'; if (sy.style.top !== tp) sy.style.top = tp; sy.style.visibility = ''; div.querySelectorAll('.st').forEach((tb) => { tb.style.height = row.offsetTop + hr + 'px'; }); } else if (n) setTimeout(() => lage(n - 1), 250); };
      requestAnimationFrame(() => lage(12));
      // unsichtbare Tippflaeche ueber 'Geschlossen' (eigenes Element, damit das Info-Fenster der Zeile nicht mit aufgeht)
      // v4.22: zweite Tippflaeche ueber Tuer- und Schloss-Symbol
      if (!div.querySelector('.st')) ['right:0;width:112px', 'left:0;width:54px'].forEach((lageCss) => { const b = document.createElement('button'); b.className = 'st'; b.type = 'button'; b.setAttribute('aria-label', 'Haustür auf- oder abschließen');
        b.style.cssText = lageCss + ';position:absolute;top:0;height:44px;margin:0;padding:0;border:0;background:none;box-shadow:none;outline:none;cursor:pointer;z-index:1;-webkit-tap-highlight-color:transparent;-webkit-appearance:none;appearance:none';
        b.addEventListener('click', (ev) => { ev.stopPropagation(); if (L.ziel) return; L.auf = !L.auf; L.sicher = 0; this._schloss(); }); div.appendChild(b); });
      this._schlossTasten(div, S, L, { offen, zu: zu && !falsch, weg });
      let ln = div.querySelector('.sl'); if (!t) { if (ln) ln.remove(); return; }
      if (!ln) { ln = document.createElement('div'); ln.className = 'sl'; ln.style.cssText = 'padding:0 4px 8px 56px;margin-top:-2px;font-size:12px;line-height:1.35;font-variant-numeric:tabular-nums'; div.insertBefore(ln, div.querySelector('.sa')); }
      const hh = `<b style="font-weight:500;display:block">${t}</b>${u ? `<small style="display:block;opacity:.85">${u}</small>` : ''}`;
      ln.style.color = col === Y ? Y : 'var(--secondary-text-color)'; if (ln.dataset.h !== hh) { ln.innerHTML = hh; ln.dataset.h = hh; }
    }
    // v4.18: Tasten unter der Haustür-Zeile – erst der zweite Tipp schaltet, nach 6 s wieder zu; oeffnet die Tuer nie (nur lock/unlock)
    _schlossTasten(div, S, L, z) {
      let el = div.querySelector('.sa'); const zuMachen = () => { clearTimeout(L.tm); L.auf = false; L.sicher = 0; this._schloss(); };
      if (!L.auf) { clearTimeout(L.tm); if (el) el.remove(); return; }
      const art = z.weg ? 'weg' : z.zu ? 'unlock' : z.offen ? 'offen' : 'lock', key = art + (art === 'unlock' && L.sicher ? '2' : '');
      if (el && el.dataset.a === key) return;
      if (!el) { el = document.createElement('div'); el.className = 'sa'; el.style.cssText = 'display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding:2px 4px 8px 56px;font-size:12px;line-height:1.35;color:var(--secondary-text-color)'; div.appendChild(el); }
      el.dataset.a = key; el.replaceChildren(); clearTimeout(L.tm); L.tm = setTimeout(zuMachen, 6000);
      if (art === 'weg' || art === 'offen') { el.textContent = art === 'weg' ? 'Schloss gerade nicht erreichbar' : 'Zum Abschließen erst die Tür schließen'; return; }
      const taste = (txt, bg, fg, fn) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = txt; b.style.cssText = `height:30px;border:0;border-radius:15px;margin:0;padding:0 14px;font:500 13px/1 inherit;font-family:inherit;background:${bg};color:${fg};cursor:pointer;-webkit-tap-highlight-color:transparent;-webkit-appearance:none;appearance:none`; b.addEventListener('click', (ev) => { ev.stopPropagation(); fn(); }); el.appendChild(b); };
      const los = () => { L.ziel = art === 'lock' ? 'locked' : 'unlocked'; L.bis = Date.now() + 25000; L.fehler = 0; setTimeout(() => this._schloss(), 25200);
        Promise.resolve(this._hass.callService('lock', art, { entity_id: S.entity })).catch(() => { L.bis = 0; this._schloss(); }); zuMachen(); };
      if (art === 'lock') taste('Abschließen', '#ff453a', '#ffffff', los); else if (!L.sicher) taste('Aufschließen', '#30d158', '#1c1c1e', () => { L.sicher = Date.now(); this._schloss(); });
      else { const f = document.createElement('b'); f.textContent = 'Wirklich aufschließen?'; f.style.cssText = 'flex:1 0 100%;font-weight:500;color:var(--primary-text-color)'; el.appendChild(f);
        taste('Ja, aufschließen', '#30d158', '#1c1c1e', () => { if (Date.now() - L.sicher > 500) los(); }); } // v4.22: Rueckfrage, Doppeltipp zaehlt nicht
      taste('Abbrechen', 'rgba(118,118,128,.3)', '#ffffff', zuMachen);
    }
    async _build() {
      const c = this._c, sig = JSON.stringify(c); if (sig === this._sig) return; this._sig = sig; this._built = true;
      const r = this.shadowRoot || this.attachShadow({ mode: 'open' });
      if (!r.querySelector('ha-card')) r.innerHTML = '<style>:host{display:block} ha-card{padding:0;overflow:hidden} #e:empty{display:none} #h{display:flex;flex-direction:column;gap:4px;padding:0 8px 4px} #h:empty{display:none} .bh{display:flex;align-items:center;gap:10px;border-radius:10px;padding:8px 10px;font-size:14px;line-height:1.3} .bh ha-icon{--mdc-icon-size:22px;display:flex;flex:none} .bh span{flex:1;min-width:0} .bh b{font-weight:500} .bh small{display:block;font-size:12px;opacity:.85}</style><ha-card><div id="k"></div><div id="h"></div><div id="e"></div></ha-card>';
      { const ic = [...new Set((JSON.stringify(c.entities).match(/\b(?:phu|mdi|hue|fapro):[a-z0-9-]+/g) || []))]; let hv = r.getElementById('icw'); if (!hv) { hv = document.createElement('div'); hv.id = 'icw'; hv.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden;opacity:0;pointer-events:none'; r.appendChild(hv); } hv.replaceChildren(...ic.map((n) => { const e = document.createElement('ha-icon'); e.setAttribute('icon', n); return e; })); } const k = document.createElement('tuer-kopf-card'); try { k.setConfig(KOPF(c)); } catch (er) {}
      const rows = c.entities.map((x) => (typeof x === 'string' ? { entity: x } : Object.assign({}, x))).filter((o) => o.entity).map(STD).map((o) => (c.offen_hervorheben === false || (c.bad && o.entity === c.bad.fenster) || (c.schloss && o.entity === c.schloss.tuer) ? o : HELL(o)));
      let e = null;
      if (rows.length) { const H = await (window.loadCardHelpers ? window.loadCardHelpers() : null);
        const ec = { type: 'entities', state_color: false, entities: rows, uix: { style: ZK + (c.zeilen_style || '') } };
        e = H ? H.createCardElement(ec) : null; }
      if (sig !== this._sig) return;
      const kd = r.getElementById('k'), ed = r.getElementById('e'); kd.replaceChildren(k); ed.replaceChildren(...(e ? [e] : []));
      this._k = k; this._e = e; { let n = 0; clearTimeout(this._ft); const go = () => { FLAT(k); if (e) FLAT(e); if (++n < 12) this._ft = setTimeout(go, n < 4 ? 60 : 400); }; go(); } if (this._hass) { k.hass = this._hass; if (e) e.hass = this._hass; }
    }
  }
  customElements.define(TAG, K);

  // ---------- visueller Editor: Felder oben, Zeilen als Liste (hinzufuegen, entfernen, verschieben) ----------
  const TOP = [{ name: 'title', selector: { text: {} } }, { type: 'grid', name: '', schema: [{ name: 'button', selector: { entity: { domain: ['input_button', 'button', 'lock'] } } }, { name: 'button_name', selector: { text: {} } }] }];
  const LBL = {"title": "Titel", "button": "Taste „Haustür öffnen“", "button_name": "Beschriftung der Taste", "liste": "Türen und Fenster", "hint": "Reihenfolge mit ▲▼ ändern. Eigene Zeilen-Styles bleiben erhalten.", "neu": "Tür oder Fenster hinzufügen", "domain": "binary_sensor"};
  class E extends HTMLElement {
    setConfig(c) { this._c = JSON.parse(JSON.stringify(c || {})); if (!Array.isArray(this._c.entities)) this._c.entities = []; this._draw(); }
    set hass(h) { this._hass = h; if (!this._root) this._draw(); else this._root.querySelectorAll('ha-form').forEach((f) => { f.hass = h; }); }
    _fire() { this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: this._c }, bubbles: true, composed: true })); }
    _draw() {
      if (!this._hass || !this._c) return;
      if (!this._root) { this._root = this.attachShadow({ mode: 'open' }); }
      const R = this._root;
      R.innerHTML = `<style>.ro{display:flex;align-items:flex-start;gap:6px;margin:6px 0;padding:8px;border-radius:10px;background:var(--secondary-background-color)} .ro ha-form{flex:1} .bt{display:flex;flex-direction:column;gap:2px} .bt button,.add{border:0;border-radius:8px;background:var(--primary-color);color:var(--text-primary-color,#fff);cursor:pointer;font:inherit} .bt button{width:30px;height:28px;background:rgba(127,127,127,.25);color:var(--primary-text-color)} h4{margin:14px 0 4px;font-weight:500} .hint{font-size:12px;color:var(--secondary-text-color);margin:2px 0 6px} .add{padding:8px 14px;margin-top:6px}</style>
        <div id="top"></div><h4>${LBL.liste}</h4><div class="hint">${LBL.hint}</div><div id="rows"></div><button class="add" id="add">+ ${LBL.neu}</button>`;
      const top = document.createElement('ha-form'); top.hass = this._hass; top.schema = TOP; top.data = this._c; top.computeLabel = (s) => LBL[s.name] || s.name;
      top.addEventListener('value-changed', (ev) => { const v = ev.detail.value; Object.keys(v).forEach((k) => { if (k !== 'entities') this._c[k] = v[k]; }); this._fire(); });
      R.getElementById('top').appendChild(top);
      const rows = R.getElementById('rows');
      this._c.entities.forEach((x, i) => {
        const o = typeof x === 'string' ? { entity: x } : x, d = document.createElement('div'); d.className = 'ro';
        const f = document.createElement('ha-form'); f.hass = this._hass; f.schema = [{ name: 'entity', selector: { entity: { domain: LBL.domain } } }, { type: 'grid', name: '', schema: [{ name: 'name', selector: { text: {} } }, { name: 'icon', selector: { icon: {} } }] }];
        f.data = o; f.computeLabel = (s) => ({ entity: 'Entität', name: 'Name (optional)', icon: 'Symbol (optional)' }[s.name] || s.name);
        f.addEventListener('value-changed', (ev) => { const v = Object.assign({}, typeof this._c.entities[i] === 'string' ? {} : this._c.entities[i], ev.detail.value);
          Object.keys(v).forEach((k) => { if (v[k] === '' || v[k] == null) delete v[k]; }); this._c.entities[i] = v; this._fire(); });
        const b = document.createElement('div'); b.className = 'bt';
        b.innerHTML = `<button title="nach oben" data-a="up">▲</button><button title="nach unten" data-a="dn">▼</button><button title="entfernen" data-a="rm">✕</button>`;
        b.addEventListener('click', (ev) => { const a = ev.target.closest('[data-a]'); if (!a) return; const L = this._c.entities;
          if (a.dataset.a === 'rm') L.splice(i, 1); else if (a.dataset.a === 'up' && i > 0) [L[i - 1], L[i]] = [L[i], L[i - 1]]; else if (a.dataset.a === 'dn' && i < L.length - 1) [L[i + 1], L[i]] = [L[i], L[i + 1]]; else return;
          this._fire(); this._draw(); });
        d.append(f, b); rows.appendChild(d);
      });
      R.getElementById('add').addEventListener('click', () => { this._c.entities.push({ entity: '' }); this._fire(); this._draw(); });
    }
  }
  customElements.define(TAG + '-editor', E);
  window.customCards = window.customCards || [];
  window.customCards.push({ type: TAG, name: 'Türen und Fenster', description: 'Kopf mit Haustür-Taste und die Tür-/Fenster-Zeilen in einer Karte', preview: false });
})();

// ---------- kombi-karte-card v1.0 (29.11.2026): ersetzt stack-in-card / vertical-stack-in-card ----------
// Mehrere Karten untereinander in EINER Karte (eigener Rahmen, innere Karten ohne Rahmen). Visueller Editor = HA-Stapel-Editor.
// Konfiguration: cards: [...]   (uix, visibility, grid_options wie bei jeder Karte)
(() => {
  const TAG = 'kombi-karte-card';
  if (customElements.get(TAG)) return;
  const OHNE = 'ha-card{background:transparent!important;box-shadow:none!important;border:none!important;border-radius:0!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}';
  // innere Karte(n) finden und Rahmen entfernen (auch in conditional / Stapeln verschachtelt)
  const strip = (el, d = 0) => {
    if (!el || d > 10) return false;
    const sr = el.shadowRoot;
    if (sr) {
      const hc = sr.querySelector(':scope > ha-card, ha-card');
      if (hc) { [['background', 'transparent'], ['box-shadow', 'none'], ['border', 'none'], ['border-radius', '0'], ['backdrop-filter', 'none'], ['-webkit-backdrop-filter', 'none']].forEach(([p, v]) => hc.style.setProperty(p, v, 'important')); if (!sr.querySelector('style[data-flach]')) { const st = document.createElement('style'); st.dataset.flach = '1'; st.textContent = 'ha-card::before,ha-card::after{content:none!important}'; sr.appendChild(st); } return true; }
    }
    let ok = false;
    const kids = [...(sr ? sr.children : []), ...el.children];
    for (const k of kids) if (k.nodeType === 1 && k.localName !== 'style') ok = strip(k, d + 1) || ok;
    return ok;
  };
  class K extends HTMLElement {
    setConfig(c) {
      if (!c || !Array.isArray(c.cards)) throw new Error('cards: [...] fehlt');
      this._c = c; this._sig = null; if (this.isConnected || this._hass) this._build();
    }
    static getStubConfig() { return { cards: [] }; }
    static getConfigElement() { return document.createElement(TAG + '-editor'); }
    getCardSize() { return (this._els || []).reduce((s, e) => s + (e.getCardSize ? (Number(e.getCardSize()) || 1) : 1), 0) || 1; }
    getGridOptions() { return { columns: 12, rows: 'auto' }; }
    connectedCallback() { if (this._c && !this._built) this._build(); this._polish(); }
    set hass(h) { this._hass = h; if (!this._built && this._c) this._build(); (this._els || []).forEach((e) => { e.hass = h; }); }
    _polish() { // innere Rahmen entfernen, sobald die Karten gerendert sind
      clearTimeout(this._pt); let n = 0;
      const go = () => { (this._els || []).forEach((e) => strip(e)); if (++n < 12) this._pt = setTimeout(go, n < 4 ? 60 : 400); };
      go();
    }
    async _build() {
      const c = this._c, sig = JSON.stringify(c.cards); if (sig === this._sig) return; this._sig = sig; this._built = true;
      const r = this.shadowRoot || this.attachShadow({ mode: 'open' });
      if (!r.querySelector('ha-card')) { r.innerHTML = '<style>:host{display:block} ha-card{display:flex;flex-direction:column} #w{display:flex;flex-direction:column}</style><style id="eig"></style><ha-card><div id="w"></div></ha-card>'; }
      // v3.50: Option css – eigener Stil direkt in der Karte (wirkt sofort beim ersten Zeichnen, ohne auf uix zu warten)
      { const st = r.getElementById('eig'), css = c.css ? c.css + '\nha-card:not(#zz)::before, ha-card:not(#zz)::after { content:none !important; }' : ''; if (st && st.textContent !== css) st.textContent = css;
        // v3.51: Theme-Glas (Rahmen, Hintergrund) sicher entfernen – Inline-Stil schlaegt auch Theme-Stile mit !important
        if (c.css) { const hc0 = r.querySelector('ha-card'); [['background', 'none'], ['box-shadow', 'none'], ['border', 'none'], ['border-radius', '0'], ['backdrop-filter', 'none'], ['-webkit-backdrop-filter', 'none']].forEach(([p, v]) => hc0.style.setProperty(p, v, 'important')); } }
      const H = window.loadCardHelpers ? await window.loadCardHelpers() : null;
      if (!H || sig !== this._sig) return;
      const els = c.cards.map((cc, i) => {
        const e = H.createCardElement(cc);
        e.addEventListener('ll-rebuild', (ev) => { ev.stopPropagation(); const n = H.createCardElement(cc); if (this._hass) n.hass = this._hass; e.replaceWith(n); this._els[i] = n; this._polish(); }, { once: true });
        if (this._hass) e.hass = this._hass;
        return e;
      });
      this._els = els; r.getElementById('w').replaceChildren(...els); this._polish();
      // fest positionierte Kombi (z. B. Personen oben im Kopf): erst zeigen, wenn der uix-Stil greift - kein Aufblitzen links im Abschnitt
      const hc = r.querySelector('ha-card');
      if (!c.css && /position:\s*fixed/.test(JSON.stringify(c.uix || ''))) {
        if (!this._shown) { hc.style.opacity = '0'; const t0 = Date.now();
          const chk = () => { if (getComputedStyle(hc).position === 'fixed' || Date.now() - t0 > 3000) { hc.style.transition = 'opacity .2s'; hc.style.opacity = ''; this._shown = true; } else requestAnimationFrame(chk); };
          requestAnimationFrame(chk); }
      }
    }
  }
  customElements.define(TAG, K);

  // Editor: HA-eigener Stapel-Editor (Karten hinzufuegen, verschieben, bearbeiten); Zusatz-Schluessel (uix, visibility ...) bleiben erhalten
  class E extends HTMLElement {
    setConfig(c) { this._c = c; this._go(); }
    set hass(h) { this._h = h; if (this._ed) this._ed.hass = h; }
    set lovelace(l) { this._l = l; if (this._ed) this._ed.lovelace = l; }
    async _go() {
      if (!this._ed) {
        if (!this._p) this._p = (async () => {
          let C = customElements.get('hui-vertical-stack-card');
          if (!C) { const H = await window.loadCardHelpers(); H.createCardElement({ type: 'vertical-stack', cards: [] }); await customElements.whenDefined('hui-vertical-stack-card'); C = customElements.get('hui-vertical-stack-card'); }
          const ed = await C.getConfigElement();
          ed.addEventListener('config-changed', (ev) => {
            ev.stopPropagation();
            const n = Object.assign({}, this._c, { cards: (ev.detail.config || {}).cards || [] });
            this._c = n; this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: n }, bubbles: true, composed: true }));
          });
          this._ed = ed; this.replaceChildren(ed);
        })();
        await this._p;
      }
      if (this._h) this._ed.hass = this._h; if (this._l) this._ed.lovelace = this._l;
      this._ed.setConfig({ type: 'vertical-stack', cards: this._c.cards || [] });
    }
  }
  customElements.define(TAG + '-editor', E);
  window.customCards = window.customCards || [];
  window.customCards.push({ type: TAG, name: 'Kombi-Karte', description: 'Mehrere Karten untereinander in einer Karte (ersetzt Stack-in-Card)', preview: false });
})();

// ---------- warmwasser-row (30.11.2026): Zeile fuer Entitaeten-Karten – Warmwasser-Schalter mit Solar-Puffer-Verlauf (24 h), 40-°C-Ziellinie und Hinweisen ----------
// Konfiguration: type: custom:warmwasser-row, entity (switch), temperatur (sensor), batterie (Sensor Batterie des Schalters, optional), ziel (Standard 40), name
(() => {
  const TAG = 'warmwasser-row';
  if (customElements.get(TAG)) return;
  const C = { green: '#30d158', red: '#ff453a', orange: '#f56300', blue: '#0a84ff', yellow: '#ffd60a' };
  // Tendenz-Thermometer (15.12.2026): Saeule in der Farbe/Hoehe des Werts, Pfeile = Tendenz (hoch rot, runter blau, konstant weiss zur Seite)
  let thN = 0;
  // v3.97 (16.12.2026): Option tendenz: pfeile – 3 kleine Winkel statt Thermometer, stark = grosser Pfeil in Apple-Farben (wie Wetterkarte)
  const tendPfeile = (dir) => { const P = (d, k) => d === 'up' ? (y => `3 ${y + 5} 8 ${y} 13 ${y + 5}`)(17 - k * 5.5) : d === 'down' ? (y => `3 ${y} 8 ${y + 5} 13 ${y}`)(6 + k * 5.5) : (x => `${x} 9 ${x + 5} 14 ${x} 19`)(k * 5.5), c = dir === 'up' ? '#ff453a' : dir === 'down' ? '#0a84ff' : '#ffffff', mv = (a) => dir === 'up' ? `0 ${-a}` : dir === 'down' ? `0 ${a}` : `${a} 0`, ks = '.55, 0, .1, 1; .55, 0, .1, 1'; let s = '';
    ['-1s', '-1.1s', '-1.2s'].forEach((b, n) => { s += `<polyline points="${P(dir, n)}" fill="none" stroke="${c}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" opacity="0"><animateTransform attributeName="transform" type="translate" values="${mv(-5)}; 0 0; ${mv(5)}" begin="${b}" dur="2.4s" calcMode="spline" keySplines="${ks}" repeatCount="indefinite"/><animate attributeName="opacity" values="0; 1; 0" begin="${b}" dur="2.4s" calcMode="spline" keySplines="${ks}" repeatCount="indefinite"/></polyline>`; });
    return `<svg viewBox="0 0 16 28" xmlns="http://www.w3.org/2000/svg" style="display:block;width:100%;height:100%;overflow:visible">${s}</svg>`; };
  const bigPf = (dir) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><polyline points="${dir === 'up' ? '32 44 32 20 26.21 26.89 32 20 37.78 26.89' : '32 20 32 44 26.21 37.11 32 44 37.78 37.11'}" fill="none" stroke="${dir === 'up' ? '#ff453a' : '#0a84ff'}" stroke-linecap="round" stroke-linejoin="round" stroke-width="3"><animateTransform attributeName="transform" type="translate" values="${dir === 'up' ? '0 -5; 0 -5; 0 -14; 0 -14' : '0 0; 0 0; 0 9; 0 9'}" dur="1.5s" keyTimes="0;0.5;0.9;1" repeatCount="indefinite"/><animate attributeName="opacity" values="0; 1; 1; 0; 0" dur="1.5s" keyTimes="0;0.3;0.8;0.9;1" repeatCount="indefinite"/></polyline></svg>`;
  const thermoSvg = (dir, col, fill) => {
    const id = 'th' + (++thN), y = (300 - Math.min(1, Math.max(0, fill)) * 150).toFixed(1), B = ['-1s', '-1.1s', '-1.2s'], ks = '.55, 0, .1, 1; .55, 0, .1, 1';
    const pc = dir === 'up' ? '#ff453a' : dir === 'down' ? '#0a84ff' : '#ffffff';
    const ch = B.map((b, n) => {
      const pts = dir === 'up' ? `326 ${281 - n * 27 + 22} 350 ${281 - n * 27} 374 ${281 - n * 27 + 22}` : dir === 'down' ? `326 ${237 + n * 27} 350 ${259 + n * 27} 374 ${237 + n * 27}` : `${340 + n * 27} 235 ${362 + n * 27} 259 ${340 + n * 27} 283`;
      const tv = dir === 'up' ? '0 30; 0 0; 0 -30' : dir === 'down' ? '0 -30; 0 0; 0 30' : '-20 0; 0 0; 20 0';
      return `<polyline points="${pts}" fill="none" stroke="${pc}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" opacity="0"><animateTransform attributeName="transform" type="translate" values="${tv}" begin="${b}" dur="3s" calcMode="spline" keySplines="${ks}" repeatCount="indefinite"/><animate attributeName="opacity" values="0; 1; 0" begin="${b}" dur="3s" calcMode="spline" keySplines="${ks}" repeatCount="indefinite"/></polyline>`;
    }).join('');
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><defs><linearGradient id="${id}a" x1="-7.17" y1="36.31" x2="116.44" y2="250.4" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#515a69" stop-opacity=".05"/><stop offset=".45" stop-color="#6b7280" stop-opacity=".05"/><stop offset="1" stop-color="#384354" stop-opacity=".1"/></linearGradient><linearGradient id="${id}b" x1="-8.67" y1="33.71" x2="117.94" y2="253" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#d4d7dd"/><stop offset=".45" stop-color="#d4d7dd"/><stop offset="1" stop-color="#bec1c6"/></linearGradient></defs>` +
      `<circle cx="256" cy="336" r="36" fill="${col}"/><path d="M256,${y}V336" fill="none" stroke="${col}" stroke-linecap="round" stroke-width="24"><animateTransform attributeName="transform" type="translate" values="0 0; 0 4; 0 0" dur="2s" calcMode="spline" keySplines=".42, 0, .58, 1; .42, 0, .58, 1" repeatCount="indefinite"/></path>` +
      `<path transform="translate(197 117)" d="M115,218.16C115,249.55,89.93,275,59,275S3,249.55,3,218.16a57,57,0,0,1,24-46.6V35.48a32,32,0,1,1,64,0V171.56A57,57,0,0,1,115,218.16ZM63,83H91M63,51H91M63,115H91" stroke-linecap="round" stroke-linejoin="round" stroke-width="6" fill="url(#${id}a)" stroke="url(#${id}b)"/>${ch}</svg>`;
  };
  const THDIR = { 'Steigend': 'up', 'Fallend': 'down', 'Konstant': 'flat' };
  // Solar-Puffer-Farben (fliessend): bis 40 blau, 50 gelb, 60 Martins Orange, ab 70 rot
  const SOL = [[40, [10, 132, 255]], [50, [255, 214, 10]], [60, [245, 99, 0]], [70, [255, 69, 58]]];
  const solarRgb = (v) => { if (v <= SOL[0][0]) return SOL[0][1]; for (let i = 1; i < SOL.length; i++) if (v <= SOL[i][0]) { const a = SOL[i - 1], b = SOL[i], f = (v - a[0]) / (b[0] - a[0]); return a[1].map((x, k) => Math.round(x + (b[1][k] - x) * f)); } return SOL[SOL.length - 1][1]; };
  const solarFarbe = (v) => `rgb(${solarRgb(v).join(',')})`;
  const CSS = `
    :host { display:block; container-type:inline-size; }
    .w { padding:4px 0 6px; } /* Kaestchen kommt von der Heizungs-Karte (jede Zeile im Apple-Grau) */
    .t { display:flex; align-items:center; gap:16px; min-height:40px; }
    .t { align-items:flex-start !important; }
    .ic { flex:0 0 40px; display:flex; justify-content:center; padding-top:1px; } /* Oberkante Symbol = Oberkante 'Warmwasser' */
    .sw, .tv { align-self:center; }
    .ic ha-icon { --mdc-icon-size:24px; color:var(--state-icon-color, #fff); display:flex; }
    .ic.on ha-icon { color:${C.red}; } /* v3.76: kein Herzschlag mehr (Gesamtkonzept: keine Dauerbewegung) */
    @keyframes wwb { 0% { transform:scale(1); } 10% { transform:scale(1.1); } 17% { transform:scale(1.05); } 33% { transform:scale(1.25); } 60% { transform:scale(1); } }
    .nm { flex:1; min-width:0; font-size:14px; line-height:1.3; color:var(--primary-text-color); cursor:pointer; }
    .nm small { display:block; font-size:12px; color:var(--secondary-text-color); }
    .nm b { font-weight:500; }
    .tv { flex:none; display:flex; flex-direction:column; align-items:flex-end; gap:2px; font-size:26px; font-weight:600; letter-spacing:-.02em; line-height:1; font-variant-numeric:tabular-nums; cursor:pointer; }
    .tv .tn { display:flex; align-items:center; }
    .tv img { width:34px; height:34px; margin:-8px -4px -8px -8px; }
    .tv small { font-size:11px; font-weight:500; letter-spacing:0; }
    .nw { white-space:nowrap; }
    .pf { display:flex; align-items:center; justify-content:space-between; gap:10px; margin:10px 0 0 56px; padding-top:8px; border-top:.5px solid rgba(255,255,255,.12); cursor:pointer; }
    .pn { min-width:0; font-size:13px; line-height:1.3; color:var(--primary-text-color); }
    .pn small { display:block; font-size:12px; color:var(--secondary-text-color); }
    .pn small b { font-weight:500; }
    .tr0 { display:flex; align-items:center; gap:1px; height:22px; flex:none; margin-right:-4px; }
    .tv0 { font-size:17px; font-weight:500; line-height:22px; color:var(--primary-text-color); font-variant-numeric:tabular-nums; white-space:nowrap; } /* wie Wetterkarte */
    .pf { align-items:flex-start; }
    .pr { display:flex; flex-direction:column; align-items:flex-end; gap:5px; flex:none; }
    .vb { display:inline-flex; align-items:center; gap:4px; border-radius:9px; padding:2px 8px 2px 5px; font-size:12px; font-weight:500; line-height:16px; background:rgba(255,69,58,.18); color:${C.red}; white-space:nowrap; }
    .hb { position:relative; width:16px; height:16px; display:inline-block; }
    .hb ha-icon { --mdc-icon-size:15px; position:absolute; left:0; top:1px; display:flex; }
    .hb .fl { --mdc-icon-size:10px; left:auto; right:-3px; top:-3px; animation:wwfl 1.2s ease-in-out infinite alternate; }
    @keyframes wwfl { from { transform:scale(.85); opacity:.75; } to { transform:scale(1.1); opacity:1; } }
    .tr0 img { width:38px; height:38px; display:block; margin:-8px -6px -8px -7px; } .tr0 .ti, .tr0 .ti svg { width:19px; height:23px; display:block; } .tr0 .ti { margin:0 2px 5px 6.5px; } .tr0 .tpf { display:block; width:12px; height:16px; margin:0 4px 2px 4px; flex:none; } .tr0 .tbp, .tr0 .tbp svg { width:38px; height:38px; display:block; } .tr0 .tbp { margin:-8px -6px -8px -9px; position:relative; flex:none; } .tr0 .tbp.u { top:2px; } .tr0 .tbp.d { top:1px; } @container (max-width: 370px) { .pf .tv0 { font-size:15px; } } /* schmal (iPhone) 15 px wie Wetterkarte */ /* wie Wetterkarte */
    .lg { grid-column:2; display:flex; align-items:center; gap:5px; justify-content:flex-end; font-size:10px; color:var(--secondary-text-color); margin-top:3px; }
    .lg i { width:10px; height:8px; border-radius:2px; background:rgba(48,209,88,.3); border-left:1px solid #30d158; }
    .tv i { font-style:normal; font-size:14px; font-weight:500; margin-left:2px; opacity:.85; }
    .hs { flex:none; align-self:center; }
    .sw { flex:none; width:42px; height:24px; border-radius:12px; background:rgba(120,120,128,.36); position:relative; cursor:pointer; transition:background .2s; -webkit-tap-highlight-color:transparent; }
    .sw::after { content:''; position:absolute; top:2px; left:2px; width:20px; height:20px; border-radius:50%; background:#fff; transition:left .2s; box-shadow:0 1px 3px rgba(0,0,0,.3); }
    .sw.on { background:${C.green}; } .sw.on::after { left:20px; }
    .sw.na { opacity:.35; cursor:default; }
    .g { margin:8px 0 0 56px; display:grid; grid-template-columns:26px 1fr; column-gap:4px; }
    .ya { position:relative; height:60px; font-size:10px; color:var(--secondary-text-color); font-variant-numeric:tabular-nums; }
    .ya span { position:absolute; right:0; transform:translateY(-50%); }
    .pl { position:relative; height:60px; touch-action:pan-y; cursor:crosshair; -webkit-tap-highlight-color:transparent; }
    .pl svg { display:block; width:100%; height:60px; }
    .sl, .sd, .st { position:absolute; pointer-events:none; opacity:0; transition:opacity .15s; }
    .pl.k .sl, .pl.k .sd, .pl.k .st { opacity:1; }
    .sl { top:0; bottom:0; width:1px; background:rgba(255,255,255,.55); }
    .sd { width:9px; height:9px; margin:-4.5px 0 0 -4.5px; border-radius:50%; background:#0a84ff; box-shadow:0 0 0 2px #fff; }
    .st { top:-30px; transform:translateX(-50%); white-space:nowrap; font-size:11px; line-height:1; padding:5px 8px; border-radius:8px; background:rgba(28,28,40,.85); color:#fff; -webkit-backdrop-filter:blur(10px); backdrop-filter:blur(10px); }
    .st b { font-weight:600; }
    .ax { grid-column:2; position:relative; height:12px; font-size:10px; color:var(--secondary-text-color); margin-top:2px; }
    .ax span { position:absolute; top:0; white-space:nowrap; }
    .h { display:flex; align-items:center; gap:8px; border-radius:10px; padding:6px 10px; font-size:12px; line-height:1.35; margin:8px 0 0 56px; color:var(--secondary-text-color); }
    .h ha-icon { --mdc-icon-size:16px; flex:0 0 16px; display:flex; color:var(--c); }
    .h b { font-weight:500; color:var(--c); }
    .h span { flex:1; min-width:0; }
    .h small { display:block; color:var(--secondary-text-color); font-size:12px; }
    .h button { flex:none; border:0; border-radius:14px; padding:5px 11px; font:inherit; font-size:12px; font-weight:500; color:#1c1c1e; background:${C.yellow}; cursor:pointer; }
  `;
  const f1 = (v) => (Math.round(v * 10) / 10).toString().replace('.', ',');
  const hm = (d) => String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
  class R extends HTMLElement {
    setConfig(c) { if (!c || !c.entity) throw new Error('entity fehlt'); this._c = Object.assign({ temperatur: 'sensor.solar_wassertemperatur_2', ziel: 40, name: 'Warmwasser' }, c); }
    set hass(h) { this._h = h; this._load(); this._render(); this._tg(); }
    _tg() { const t = this.shadowRoot && this.shadowRoot.querySelector('ha-entity-toggle'); if (t && this._h) { t.hass = this._h; t.stateObj = this._h.states[this._c.entity]; } }
    connectedCallback() { this._iv = setInterval(() => { this._at = 0; this._load(); }, 600000); }
    disconnectedCallback() { clearInterval(this._iv); }
    async _load() {
      if (!this._h || this._busy || Date.now() - (this._at || 0) < 600000) return; this._busy = true; this._at = Date.now();
      const id = this._c.temperatur, sw = this._c.entity;
      try { const r = await this._h.callWS({ type: 'history/history_during_period', start_time: new Date(Date.now() - 24 * 3600000).toISOString(), entity_ids: [id, sw], minimal_response: true, no_attributes: true, significant_changes_only: false });
        this._swh = ((r && r[sw]) || []).map((x) => [((x.lu || x.lc || 0) * 1000) || Date.parse(x.last_updated || x.last_changed), x.s != null ? x.s : x.state]);
        this._pts = ((r && r[id]) || []).map((x) => [((x.lu || x.lc || 0) * 1000) || Date.parse(x.last_updated || x.last_changed), parseFloat(x.s != null ? x.s : x.state)]).filter((x) => !isNaN(x[1]));
        this._sig = ''; this._render(); } catch (e) {}
      this._busy = false;
    }
    _render() {
      const H = this._h; if (!H || !this._c) return;
      const s = H.states[this._c.entity], t = H.states[this._c.temperatur], b = this._c.batterie && H.states[this._c.batterie];
      const sig = [s && s.state, s && s.last_changed, t && t.state, Math.floor(Date.now() / 300000), b && b.state, (this._pts || []).length, new Date().getHours()].join('|');
      if (sig === this._sig) return; this._sig = sig;
      if (!this.shadowRoot) { const sr = this.attachShadow({ mode: 'open' }); sr.addEventListener('click', (e) => this._click(e));
        sr.addEventListener('pointerdown', (e) => { const pl = e.target.closest('.pl'); if (!pl) return; this._sc = pl; this._scrub(e); });
        sr.addEventListener('pointermove', (e) => { if (this._sc || (e.pointerType === 'mouse' && e.target.closest('.pl'))) this._scrub(e); });
        const end = () => { if (this._sc || this.shadowRoot.querySelector('.pl.k')) { clearTimeout(this._se); const pl = this.shadowRoot.querySelector('.pl'); this._sc = null; this._se = setTimeout(() => pl && pl.classList.remove('k'), 1500); } };
        ['pointerup', 'pointercancel', 'pointerleave'].forEach((n) => sr.addEventListener(n, end)); }
      const on = s && s.state === 'on', na = !s || ['unavailable', 'unknown'].includes(s.state), Z = +this._c.ziel;
      const tv = t ? parseFloat(t.state) : NaN, low = t && t.attributes && (t.attributes.lowbattery === true || (t.attributes.measurement && t.attributes.measurement.lb === true));
      const P = (this._pts || []).slice(); if (!isNaN(tv)) P.push([Date.now(), tv]);
      const m0 = new Date(); m0.setHours(0, 0, 0, 0); const today = P.filter((p) => p[0] >= +m0).map((p) => p[1]); const mx = today.length ? Math.max(...today) : NaN;
      // Verlauf
      const W = 300, Hh = 60, t0 = Date.now() - 24 * 3600000, vals = P.map((p) => p[1]).concat([Z]);
      const lo = Math.max(0, Math.floor((Math.min(...vals) - 3) / 5) * 5), hi = Math.ceil((Math.max(...vals) + 3) / 5) * 5;
      const X = (tm) => ((tm - t0) / (24 * 3600000) * W), Y = (v) => 3 + (hi - v) / (hi - lo || 1) * (Hh - 6);
      let svg = '', ya = '';
      const stp = hi - lo <= 20 ? 5 : 10;
      for (let v = Math.ceil(lo / stp) * stp; v <= hi; v += stp) { const y = Y(v); ya += `<span style="top:${(y / Hh * 100).toFixed(1)}%">${v}°</span>`; svg += `<line x1="0" x2="${W}" y1="${y.toFixed(1)}" y2="${y.toFixed(1)}" stroke="rgba(255,255,255,.08)" stroke-width="1"/>`; }
      // Zeiten 'Warmwasser zugeschaltet' (heizt nicht den Puffer – nur als Markierung im Verlauf)
      const SH = (this._swh || []).slice(); if (s) SH.push([Date.now(), s.state]); const ON = []; let st0 = null;
      SH.forEach(([tm, v]) => { if (v === 'on' && st0 == null) st0 = Math.max(tm, t0); else if (v !== 'on' && st0 != null) { ON.push([st0, tm]); st0 = null; } });
      if (st0 != null) ON.push([st0, Date.now()]);
      this._G = { P, t0, Y, Hh, ON: [] }; // Zuschaltzeiten nicht mehr markiert (im Winter wochenlang an)
      if (P.length > 1) { const d = P.map((p, i) => (i ? 'L' : 'M') + Math.max(0, X(p[0])).toFixed(1) + ',' + Y(p[1]).toFixed(1)).join(''), last = P[P.length - 1];
        const gst = Array.from({ length: 13 }, (_, i) => { const k = i / 12; return `<stop offset="${k.toFixed(3)}" stop-color="${solarFarbe(hi - (hi - lo) * k)}"/>`; }).join('');
        svg += `<defs><linearGradient id="wwl" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="${Y(hi).toFixed(1)}" y2="${Y(lo).toFixed(1)}">${gst}</linearGradient><linearGradient id="wwa" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".4"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><mask id="wwm"><rect x="0" y="0" width="${W}" height="${Hh}" fill="url(#wwa)"/></mask></defs>` +
          `<line x1="0" x2="${W}" y1="${Y(Z).toFixed(1)}" y2="${Y(Z).toFixed(1)}" stroke="${C.red}" stroke-width="1" stroke-dasharray="4 3"/><text x="${W - 2}" y="${(Y(Z) - 3).toFixed(1)}" fill="${C.red}" font-size="9" text-anchor="end">${Z} °C Ziel</text>` +
          `<path d="${d}L${X(last[0]).toFixed(1)},${Hh}L${Math.max(0, X(P[0][0])).toFixed(1)},${Hh}Z" fill="url(#wwl)" mask="url(#wwm)"/><path d="${d}" fill="none" stroke="url(#wwl)" stroke-width="1.6" stroke-linejoin="round"/>` +
          `<circle cx="${X(last[0]).toFixed(1)}" cy="${Y(last[1]).toFixed(1)}" r="3" fill="${solarFarbe(last[1])}" stroke="#fff" stroke-width="1"/>`; }
      const ax = [0, 6, 12, 18].map((k) => { const d = new Date(t0 + k * 3600000); return `<span style="left:${(k / 24 * 100).toFixed(1)}%;${k ? 'transform:translateX(-50%)' : ''}">${d.getHours()} Uhr</span>`; }).join('') + '<span style="right:0">jetzt</span>';
      // Hinweis (Vorrang: Schalter nicht erreichbar/Batterie, heizt, Solar reicht nicht, Fuehler-Batterie)
      const bv = b ? parseFloat(b.state) : NaN, hour = new Date().getHours();
      const vor1h = P.filter((p) => p[0] <= Date.now() - 3600000).pop(), steigt = vor1h && !isNaN(tv) && tv - vor1h[1] > 1;
      const box = (col, icon, html, btn) => `<div class="h" style="--c:${col};background:${col}24"><ha-icon icon="${icon}"></ha-icon><span>${html}</span>${btn || ''}</div>`;
      let hint = '';
      if (na) hint = box(C.red, 'mdi:battery-alert-variant-outline', `<b>${na ? 'Warmwasser-Schalter nicht erreichbar' : 'Batterie Warmwasser-Schalter fast leer'}</b><small>Batterie ${isNaN(bv) ? '–' : bv + ' %'}${na && s ? ' · seit ' + new Date(s.last_changed).toLocaleDateString('de-DE', { day: 'numeric', month: 'numeric' }) : ''} – bitte wechseln</small>`);
      else if (on) hint = '';
      else if (this._c.solar_hinweis !== false && !isNaN(tv) && tv < Z && hour >= 9 && !steigt) hint = box(C.yellow, 'mdi:weather-sunny-off', `<b>Solar schafft heute keine ${Z} °C</b><small>Puffer ${f1(tv)} °C – Warmwasser zuschalten?</small>`, '<button data-on="1">Einschalten</button>');

      // Tendenz wie Temperatur-/Luftdrucktendenz (gleiche Bilder): Aenderung je Stunde aus dem Verlauf
      let rate = NaN; if (!isNaN(tv) && P.length > 1) { const ref = vor1h || P[0], dt = (Date.now() - ref[0]) / 3600000; if (dt >= 0.25) rate = (tv - ref[1]) / dt; }
      const tn = isNaN(rate) ? '' : rate >= 3 ? 'Stark Steigend' : rate >= 0.5 ? 'Steigend' : rate <= -3 ? 'Stark Fallend' : rate <= -0.5 ? 'Fallend' : 'Konstant';
      const TRI = { 'Fallend': 'Fallend.svg', 'Steigend': 'Steigend.svg', 'Stark Steigend': 'pressure-high.svg', 'Stark Fallend': 'pressure-low.svg', 'Konstant': 'Gleichbleibend.svg' };
      const rc = rate > 0.05 ? C.red : rate < -0.05 ? C.blue : 'var(--secondary-text-color)';
      const eta = rate >= 0.5 && tv < Z ? new Date(Date.now() + (Z - tv) / rate * 3600000) : null;
      const pz = [isNaN(rate) ? '' : `<b style="color:${rc}">${rate > 0.05 ? '+' : rate < -0.05 ? '−' : '±'}${f1(Math.abs(rate))} °C/h</b>`, isNaN(mx) ? '' : 'max. heute ' + f1(mx) + ' °C',
        eta && eta.getDate() === new Date().getDate() ? `<b style="color:${C.red}">${Z} °C</b> ca. ${hm(eta)} Uhr` : ''].filter(Boolean).map((x) => `<span class="nw">${x}</span>`).join(' · ');
      const HEISS = +(this._c.heiss || 70); // ab hier Tag 'Verbruehungsgefahr' + Temperatur rot
      const ip = (this._c.trend_icons_path || '/local/icons2').replace(/\/$/, '');
      const pf = isNaN(tv) ? '' : `<div class="pf" data-more="t"><span class="pn">Solar-Puffer<small>${pz}</small></span><span class="pr"><span class="tr0"><span class="tv0">${f1(tv)} °C</span>${tn ? this._c.tendenz === 'pfeile' && /^(Stark )?(Steigend|Fallend)$|^Konstant$/.test(tn) ? (/^Stark /.test(tn) ? `<span class="tbp ${/Steigend/.test(tn) ? 'u' : 'd'}" title="${tn}">${bigPf(/Steigend/.test(tn) ? 'up' : 'down')}</span>` : `<span class="tpf" title="${tn}">${tendPfeile(THDIR[tn], 0)}</span>`) : (THDIR[tn] ? `<span class="ti" title="${tn}">${thermoSvg(THDIR[tn], solarFarbe(tv), tv / 85).replace('viewBox="0 0 512 512"', 'viewBox="190 105 250 300"')}</span>` : `<img src="${ip}/${TRI[tn]}" alt="${tn}" title="${tn}">`) : ''}</span>` +
        (tv >= HEISS ? `<span class="vb"><span class="hb"><ha-icon icon="mdi:hand-back-right-outline"></ha-icon><ha-icon class="fl" icon="mdi:fire"></ha-icon></span>Verbrühungsgefahr</span>` : '') + '</span></div>';
      const st1 = na ? `<span style="color:${C.red}">nicht erreichbar</span>` : on ? `<span style="color:${C.green}">zugeschaltet</span>` : 'aus';
      this.shadowRoot.innerHTML = `<style>${CSS}</style><div class="w"><div class="t"><span class="ic${on ? ' on' : ''}"><ha-icon icon="${this._c.icon || 'mdi:water-boiler'}"></ha-icon></span>` +
        `<span class="nm" data-more="1">${this._c.name}<small>${st1}</small></span><ha-entity-toggle class="hs"></ha-entity-toggle></div>` + pf +
        (P.length > 1 ? `<div class="g"><div class="ya">${ya}</div><div class="pl"><svg viewBox="0 0 ${W} ${Hh}" preserveAspectRatio="none">${svg}</svg><i class="sl"></i><i class="sd"></i><span class="st"></span></div><div class="ax">${ax}</div></div>` : '') + hint + '</div>';
      this._tg();
    }
    _scrub(e) {
      const pl = this.shadowRoot.querySelector('.pl'), G = this._G; if (!pl || !G || G.P.length < 2) return;
      clearTimeout(this._se); const rc = pl.getBoundingClientRect(), fx = Math.min(1, Math.max(0, (e.clientX - rc.left) / rc.width));
      const tm = G.t0 + fx * 24 * 3600000; let q = G.P[0]; for (const p of G.P) { if (p[0] <= tm) q = p; else break; }
      const x = fx * rc.width, y = G.Y(q[1]) / G.Hh * rc.height, d = new Date(tm);
      pl.querySelector('.sl').style.left = x + 'px'; const sd = pl.querySelector('.sd'); sd.style.left = x + 'px'; sd.style.top = y + 'px';
      const wa = (G.ON || []).some(([a, e]) => tm >= a && tm <= e);
      const st = pl.querySelector('.st'); st.innerHTML = `${hm(d)} Uhr · <b>${f1(q[1])} °C</b>${wa ? ` · <b style="color:${C.green}">Warmwasser an</b>` : ''}`; const w = st.offsetWidth || 90; st.style.left = Math.min(rc.width - w / 2, Math.max(w / 2, x)) + 'px';
      pl.classList.add('k');
    }
    _click(e) {
      if (e.target.closest('.pl')) return;
      const H = this._h, s = H && H.states[this._c.entity], na = !s || ['unavailable', 'unknown'].includes(s.state);
      if (e.target.closest('[data-sw]')) { if (!na) H.callService('switch', 'toggle', { entity_id: this._c.entity }); return; }
      if (e.target.closest('[data-on]')) { if (!na) H.callService('switch', 'turn_on', { entity_id: this._c.entity }); return; }
      const m = e.target.closest('[data-more]'); if (m) this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: m.dataset.more === 't' ? this._c.temperatur : this._c.entity }, bubbles: true, composed: true }));
    }
  }
  customElements.define(TAG, R);
})();

// ---------- abfall-karte-card v1.0 (30.11.2026): Abfalltermine als Liste nach Datum (gleiche Tage zusammen, zwei Tonnen = ueberlappende Symbole),
// Hinweis 'Heute Abend rausstellen' am Vorabend (mit Erledigt), zuklappbarer 4-Wochen-Kalender (Raster, Tonnenfarben, zwei Tonnen diagonal geteilt).
// Konfiguration: title, tonnen: [{ entity, name, icon, color }] (Termine aus den Attributen JJJJ-MM-TT der Sensoren), wochen (Standard 4)
(() => {
  const TAG = 'abfall-karte-card';
  if (customElements.get(TAG)) return;
  const RED = '#ff453a', ORANGE = '#f56300';
  const DEF = [
    { entity: 'sensor.abfallrestmuell', name: 'Restmüll', icon: 'mein:abfall-rest', color: '#8e8e93' },
    { entity: 'sensor.abfallpapiertonne', name: 'Papier', icon: 'mein:abfall-papier', color: '#0a84ff' },
    { entity: 'sensor.abfallbiotonne', name: 'Bio', icon: 'mein:abfall-bio', color: '#a2845e' },
    { entity: 'sensor.abfallgelbersack', name: 'Gelber Sack', icon: 'mein:abfall-gelb', color: '#ffd60a' },
  ];
  const WT = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
  const CSS = `
    :host { display:block; }
    ha-card { padding:0 0 12px; }
    .hd { font-size:var(--ha-card-header-font-size, 24px); font-weight:400; letter-spacing:-.012em; line-height:48px; padding:12px 16px 4px; color:var(--ha-card-header-color, var(--primary-text-color)); }
    .wrap { padding:0 8px; display:flex; flex-direction:column; gap:4px; }
    .hdp { display:flex; align-items:center; justify-content:space-between; gap:12px; } .hdp > span { min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
    .kb { flex:none; display:flex; align-items:center; gap:6px; height:30px; padding:0 12px 0 10px; border:0; border-radius:15px; background:rgba(118,118,128,.24); color:var(--primary-text-color); font:inherit; font-size:13px; line-height:1; letter-spacing:0; cursor:pointer; -webkit-tap-highlight-color:transparent; white-space:nowrap; }
    .kb ha-icon { --mdc-icon-size:16px; display:flex; } .kb:active { opacity:.6; }
    .nm small b { font-weight:500; color:${RED}; } .nm small i { font-style:normal; color:#30d158; } /* v4.14: Hinweis in der Datumszeile */
    .r { display:flex; align-items:center; gap:16px; min-height:44px; padding:2px 8px; border-radius:var(--kasten-rundung,18px); background:rgba(118,118,128,.12); cursor:pointer; -webkit-tap-highlight-color:transparent; }
    .ic { flex:0 0 var(--icw, 40px); height:40px; position:relative; display:flex; align-items:center; justify-content:flex-start; padding-left:8px; box-sizing:border-box; } /* v3.48: Spaltenbreite je Karte – bei 2 oder 3 Tonnen an einem Tag fuer alle Zeilen breiter */
    .ic ha-icon { --mdc-icon-size:24px; display:flex; }
    .ic.zwei ha-icon { --mdc-icon-size:24px; flex:none; } /* v3.45: zwei Tonnen gleich gross (24 px) nebeneinander, leicht uebereinander */
    .ic.zwei { gap:1px; } .ic.zwei ha-icon + ha-icon { margin-left:0; } /* v3.46: ohne Ueberlappung direkt nebeneinander */
    .nm { flex:1; min-width:0; font-size:14px; line-height:1.3; color:var(--primary-text-color); }
    .nm small { display:block; font-size:12px; color:var(--secondary-text-color); }
    .pl { flex:none; font-size:12px; font-weight:500; border-radius:9px; padding:3px 9px; background:rgba(118,118,128,.28); color:var(--primary-text-color); white-space:nowrap; }
    .pl.rot { background:rgba(255,69,58,.25); color:${RED}; }
    .kz { display:flex; align-items:center; gap:16px; margin:6px 8px 0; padding:8px 8px 2px; border-top:.5px solid rgba(255,255,255,.12); cursor:pointer; -webkit-tap-highlight-color:transparent; }
    .kz > ha-icon { --mdc-icon-size:22px; flex:0 0 var(--icw, 40px); display:flex; justify-content:flex-start; padding-left:9px; box-sizing:border-box; color:var(--secondary-text-color); }
    .kz .pm { --mdc-icon-size:18px; color:var(--secondary-text-color); display:flex; }
    .kal { margin:8px 16px 0; }
    .g { display:grid; grid-template-columns:repeat(7, minmax(0,1fr)); gap:3px; }
    .g .wt { font-size:11px; text-align:center; color:var(--secondary-text-color); padding-bottom:2px; }
    .c { height:28px; border-radius:7px; background:rgba(118,118,128,.14); font-size:12px; display:flex; align-items:center; justify-content:center; color:rgba(235,235,245,.6); font-variant-numeric:tabular-nums; }
    .c.v { opacity:.35; } .c.f { color:#fff; font-weight:500; } .c.hy { color:#3a2f00; }
    .c.t { box-shadow:inset 0 0 0 1.5px #fff; color:#fff; font-weight:500; }
    .lg { display:flex; flex-wrap:wrap; gap:4px 12px; justify-content:center; margin-top:8px; font-size:11px; color:var(--secondary-text-color); }
    .lg i { display:inline-block; width:8px; height:8px; border-radius:50%; margin-right:4px; vertical-align:0; }
  `;
  const esc = (s) => String(s == null ? '' : s).replace(/[<>&"]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' }[c]));
  const day0 = (d) => { const x = new Date(d); x.setHours(0, 0, 0, 0); return x; };
  const key = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const ls = { get: (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} } };
  class A extends HTMLElement {
    setConfig(c) { this._c = Object.assign({ title: 'Abfalltermine', wochen: 4 }, c || {}); this._T = (Array.isArray(this._c.tonnen) && this._c.tonnen.length ? this._c.tonnen : DEF).map((t, i) => Object.assign({}, DEF[i] || {}, t)); this._sig = ''; }
    getCardSize() { return 5; }
    getGridOptions() { return { columns: 12, rows: 'auto' }; }
    set hass(h) { this._h = this._hass = h; this._render(); }
    connectedCallback() { this._iv = setInterval(() => { this._sig = ''; this._render(); }, 600000); }
    disconnectedCallback() { clearInterval(this._iv); }
    // v3.75: 'Rausgestellt' in HA gespeichert (input_text.abfall_rausgestellt) – gilt auf allen Geraeten; ohne Helfer wie bisher nur im Browser
    _erl() { const ee = (this._c && this._c.erledigt_entity) || 'input_text.abfall_rausgestellt', st = this._hass && this._hass.states[ee];
      const ha = st && st.state && !['unknown', 'unavailable'].includes(st.state) ? st.state : '', lo = ls.get('abfall_erledigt') || '';
      // v3.86: hat dieses Geraet einen neueren Stand als HA (z. B. Speichern ging nicht durch), HA einmal nachziehen -> alle Geraete gleich
      if (st && /^\d{4}-\d{2}-\d{2}$/.test(lo) && lo > ha && this._push !== lo) { this._push = lo; this._hass.callService('input_text', 'set_value', { entity_id: ee, value: lo }).catch(() => { this._push = ''; }); }
      return lo > ha ? lo : (ha || lo); }
    _render() {
      const H = this._h; if (!H || !this._c) return;
      const now = new Date(), heute = day0(now), T = this._T;
      // alle Termine aus den Attributen
      const ev = {}; T.forEach((t, i) => { const s = H.states[t.entity]; if (!s) return; Object.keys(s.attributes || {}).forEach((k) => { if (/^\d{4}-\d{2}-\d{2}$/.test(k)) (ev[k] = ev[k] || []).includes(i) || ev[k].push(i); }); });
      const sig = JSON.stringify([ev, key(heute), now.getHours() < 12, this._open, this._erl()]);
      if (sig === this._sig) return; this._sig = sig;
      if (!this.shadowRoot) { const r = this.attachShadow({ mode: 'open' }); r.innerHTML = `<style>${CSS}</style><ha-card></ha-card>`; r.querySelector('ha-card').addEventListener('click', (e) => this._click(e)); }
      const dd = (k) => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d); };
      const diff = (k) => Math.round((dd(k) - heute) / 86400000);
      // naechster Termin je Tonne, gleiche Tage zusammen
      const nx = {}; T.forEach((t, i) => { const k = Object.keys(ev).filter((x) => ev[x].includes(i) && diff(x) >= 0).sort()[0]; if (k) (nx[k] = nx[k] || []).push(i); });
      const ks = Object.keys(nx).sort();
      { const mx = Math.min(3, Math.max(1, ...ks.map((k) => nx[k].length))); this.style.setProperty('--icw', (16 + mx * 24 + (mx - 1)) + 'px'); } // v3.48: alle Namen in einer Flucht
      const pill = (n) => n === 0 ? '<span class="pl rot">heute</span>' : n === 1 ? '<span class="pl rot">morgen</span>' : `<span class="pl">in ${n} Tagen</span>`;
      const nm = (ii) => ii.map((i) => esc(T[i].name)).join(' + '); // v3.77: Namen ohne Tonnenfarbe (Farbe nur im Kalender)
      const ic = (ii) => `<span class="ic${ii.length > 1 ? ' zwei' : ''}">${ii.slice(0, 3).map((i) => `<ha-icon icon="${T[i].icon}" style="color:${this._c.icon_farbe ? T[i].color : 'var(--primary-text-color)'}"></ha-icon>`).join('')}</span>`; // v3.77: Symbole weiss wie in den anderen Karten
      // v4.14: Hinweis rot hinter dem Datum, nach 'Rausgestellt' (Pille oben rechts) gruen 'steht draußen'; Pille heute/morgen bleibt immer rot
      let ek = ''; const erl = this._erl();
      const km = key(new Date(heute.getTime() + 86400000)), kh = key(heute);
      if (nx[km] && erl !== km) ek = km;
      const hin = (k) => k === ek ? ' · <b>heute Abend rausstellen</b>' : erl === k && (k === km || k === kh) ? ' · <i>steht draußen</i>' : '';
      const rows = ks.map((k) => { const d = dd(k), ii = nx[k]; return `<div class="r" data-e="${T[ii[0]].entity}">${ic(ii)}<span class="nm">${nm(ii)}<small>${WT[d.getDay()]} ${d.getDate()}.${d.getMonth() + 1}.${hin(k)}</small></span>${pill(diff(k))}</div>`; }).join('');
      // Kalender (Montag dieser Woche, N Wochen)
      const W = Math.max(1, Math.min(8, +this._c.wochen || 4)), st = new Date(heute); st.setDate(st.getDate() - ((st.getDay() + 6) % 7));
      let cells = '', anz = 0;
      for (let n = 0; n < W * 7; n++) { const d = new Date(st); d.setDate(st.getDate() + n); const k = key(d), ii = ev[k] || [], past = d < heute;
        if (ii.length && !past) anz += ii.length;
        const cols = ii.map((i) => T[i].color), bg = cols.length === 1 ? cols[0] : cols.length === 2 ? `linear-gradient(135deg,${cols[0]} 50%,${cols[1]} 50%)` : cols.length ? `linear-gradient(135deg,${cols.map((c, j) => `${c} ${j / cols.length * 100}% ${(j + 1) / cols.length * 100}%`).join(',')})` : '';
        const cls = ['c', ii.length ? 'f' : '', ii.length === 1 && /ffd60a/i.test(cols[0]) ? 'hy' : '', k === kh ? 't' : '', past && k !== kh ? 'v' : ''].filter(Boolean).join(' ');
        cells += `<div class="${cls}"${bg ? ` style="background:${bg}"` : ''} title="${esc(ii.map((i) => T[i].name).join(' + '))}">${d.getDate()}</div>`; }
      const kal = this._open ? `<div class="kal"><div class="g">${['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'].map((w) => `<div class="wt">${w}</div>`).join('')}${cells}</div><div class="lg">${T.map((t) => `<span><i style="background:${t.color}"></i>${esc(t.name)}</span>`).join('')}</div></div>` : '';
      const kz = `<div class="kz" data-k="1"><ha-icon icon="mein:abfall-kalender"></ha-icon><span class="nm">${this._open ? 'Kalender ausblenden' : 'Kalender zeigen'}<small>${W} Wochen · ${anz} Abholung${anz === 1 ? '' : 'en'}</small></span><ha-icon class="pm" icon="${this._open ? 'mdi:minus-circle-outline' : 'mdi:plus-circle-outline'}"></ha-icon></div>`;
      const rpl = ek ? `<button class="kb" data-erl="${ek}"><ha-icon icon="mdi:check" style="color:#30d158"></ha-icon>Rausgestellt</button>` : '';
      this.shadowRoot.querySelector('ha-card').innerHTML = (this._c.title || rpl ? `<div class="hd hdp"><span>${esc(this._c.title || '')}</span>${rpl}</div>` : '') + `<div class="wrap">${rows || '<div class="r"><span class="nm">Keine Termine</span></div>'}</div>` + kz + kal;
    }
    _click(e) {
      const b = e.target.closest('[data-erl]'); if (b) { e.stopPropagation(); ls.set('abfall_erledigt', b.dataset.erl); const ee = this._c.erledigt_entity || 'input_text.abfall_rausgestellt'; if (this._hass.states[ee]) this._hass.callService('input_text', 'set_value', { entity_id: ee, value: b.dataset.erl }); this._sig = ''; this._render(); return; }
      if (e.target.closest('[data-k]')) { this._open = !this._open; this._render(); return; }
      const r = e.target.closest('[data-e]'); if (!r) return;
      // v3.85: ein Abfallkalender-Fenster (admin-fenster) statt 4 popup-cards je Tonne; Rueckfall more-info
      if (window.adminFenster && this._hass) { window.adminFenster.oeffnen(this._hass, 'abfall'); return; }
      this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: r.dataset.e }, bubbles: true, composed: true }));
    }
  }
  customElements.define(TAG, A);
  window.customCards = window.customCards || [];
  window.customCards.push({ type: TAG, name: 'Abfalltermine', description: 'Abfalltermine nach Datum mit Hinweis zum Rausstellen und 4-Wochen-Kalender' });
})();

// Performance: leichterer Glas-Blur auf Touch-Geraeten (iPad)
(() => {
  try {
    if (document.head.querySelector('style[data-glas-leicht]')) return;
    const st = document.createElement('style');
    st.setAttribute('data-glas-leicht', '');
    // v3.35: Seite nie seitlich verschiebbar (iPhone/iPad) – waagerechter Ueberstand wird abgeschnitten; Leisten mit eigenem Wischen (Szenen, Tabs) bleiben wischbar
    st.textContent = '@media (hover:none){html{--ha-card-backdrop-filter:blur(4px) !important}} html,body{overflow-x:hidden !important;overscroll-behavior-x:none} @supports (overflow:clip){html,body{overflow-x:clip !important}}';
    document.head.appendChild(st);
  } catch (e) {}
})();

// ---------- raumklima-karte-card v1.0 (30.11.2026): Raumklima ohne multiple-entity-row und Jinja – Temperatur (links, Skala 10–30 °C mit Komfortbereich)
// und Luftfeuchte (rechts, Skala 20–90 %) je Raum, Trendpfeile und Farben wie bisher, alles im Browser gerechnet.
// Konfiguration: title, raeume: [{ name, icon, temperatur, feuchte, trend_temperatur, trend_feuchte, komfort: [min, max],
//   pfeil_temp: [blau_unter, gruen_bis, gelb_bis], temp_farbe (Standard true), feuchte_farbe (Standard true), skala_ab (Temperatur-Skala erst ab diesem Wert) }]
(() => {
  const TAG = 'raumklima-karte-card';
  const svgIc = (ic, px) => String(ic).startsWith('svg:') ? `<span style="display:inline-block;flex:none;width:${px}px;height:${px}px;background:currentColor;-webkit-mask:url(/local/icons/${String(ic).slice(4).replace(/[^\w.-]/g, '')}.svg) center/contain no-repeat;mask:url(/local/icons/${String(ic).slice(4).replace(/[^\w.-]/g, '')}.svg) center/contain no-repeat"></span>` : `<ha-icon icon="${esc(ic)}"></ha-icon>`;
  if (customElements.get(TAG)) return;
  const B = '#1481ee', G = '#30d158', Y = '#ffd60a', R = '#ff453a';
  const CSS = `
    :host { display:block; }
    ha-card { padding:0 0 12px; }
    .hd { font-size:var(--ha-card-header-font-size, 24px); font-weight:400; letter-spacing:-.012em; line-height:48px; padding:12px 16px 4px; color:var(--ha-card-header-color, var(--primary-text-color)); }
    .w { padding:0 16px; display:flex; flex-direction:column; gap:4px; }
    .rw { position:relative; margin:0 -8px; padding:4px 8px 18px; border-radius:var(--kasten-rundung,18px); background:rgba(118,118,128,.12); cursor:pointer; -webkit-tap-highlight-color:transparent; }
    .tp { display:flex; align-items:center; gap:10px; min-height:26px; }
    .ic { flex:0 0 28px; height:26px; display:flex; align-items:center; justify-content:center; }
    .ic ha-icon { --mdc-icon-size:20px; display:flex; color:var(--state-icon-color, #fff); }
    .nm { font-size:14px; line-height:1.3; color:var(--primary-text-color); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; min-width:0; max-width:calc((100% - 32px) * .62 - 62px); }
    .v { position:absolute; top:8px; display:flex; flex-direction:column; font-size:14px; line-height:1.3; font-variant-numeric:tabular-nums; white-space:nowrap; }
    .v small { font-size:12px; color:var(--secondary-text-color); }
    .vt { right:calc(12px + (100% - 32px) * .38); align-items:flex-end; text-align:right; }
    .vh { left:calc(20px + (100% - 32px) * .66); align-items:flex-start; }
    .ar { font-size:11px; font-weight:600; vertical-align:1px; }
    .sk { position:absolute; bottom:8px; height:6px; border-radius:3px; }
    .st { left:20px; right:calc(12px + (100% - 32px) * .38); }
    .sh { left:calc(20px + (100% - 32px) * .66); right:12px; background:linear-gradient(to right, ${R} 0%, ${R} 10%, ${Y} 35.7%, ${G} 57.1%, ${B} 88%, ${B} 100%); }
    .dy { display:block; height:0; }
    .mk { position:absolute; bottom:0; width:0; height:0; border-left:4px solid transparent; border-right:4px solid transparent; border-bottom:6px solid #fff; transform:translateX(-50%); filter:drop-shadow(0 1px 1.5px rgba(0,0,0,.45)); transition:left .4s; }
  `;
  const esc = (s) => String(s == null ? '' : s).replace(/[<>&"]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' }[c]));
  const num = (H, e) => { const s = e && H.states[e]; const v = s ? parseFloat(s.state) : NaN; return v; };
  const fmt = (v, d) => v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d });
  class K extends HTMLElement {
    setConfig(c) { if (!c || !Array.isArray(c.raeume)) throw new Error('raeume fehlt'); this._c = Object.assign({ title: 'Raumklima' }, c); this._sig = ''; }
    getCardSize() { return 1 + (this._c ? this._c.raeume.length * 1.5 : 0); }
    getGridOptions() { return { columns: 12, rows: 'auto' }; }
    set hass(h) { this._h = h; this._render(); }
    _render() {
      const H = this._h, C = this._c; if (!H || !C) return;
      const ids = C.raeume.flatMap((r) => [r.temperatur, r.feuchte, r.trend_temperatur, r.trend_feuchte]).filter(Boolean);
      const sig = ids.map((e) => (H.states[e] ? H.states[e].state : '')).join('|'); if (sig === this._sig) return; this._sig = sig;
      if (!this.shadowRoot) { const sr = this.attachShadow({ mode: 'open' }); sr.innerHTML = `<style>${CSS}</style><ha-card></ha-card>`;
        sr.querySelector('ha-card').addEventListener('click', (ev) => { const r = ev.target.closest('[data-e]'); if (r) this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: r.dataset.e }, bubbles: true, composed: true })); }); }
      const rows = C.raeume.map((r) => {
        const t = num(H, r.temperatur), h = num(H, r.feuchte), dt = num(H, r.trend_temperatur), dh = num(H, r.trend_feuchte);
        const [kmin, kmax] = r.komfort || [20, 22], [pb, pg, py] = r.pfeil_temp || [15, 23, 27];
        // Temperatur
        let tc = 'var(--primary-text-color)'; if (r.temp_farbe !== false && !isNaN(t)) { const ti = Math.trunc(t); tc = ti < 20 ? B : ti >= 28 ? R : 'var(--primary-text-color)'; }
        let ta = ''; if (!isNaN(dt) && !isNaN(t) && Math.abs(dt) > 0.3) { const te = t + (dt > 0 ? 0.3 : -0.3); ta = `<span class="ar" style="color:${te < pb ? B : te <= pg ? G : te <= py ? Y : R}">${dt > 0 ? '↑' : '↓'}</span> `; }
        // Luftfeuchte
        const hr = Math.round(h); let hc = 'var(--primary-text-color)'; if (r.feuchte_farbe !== false && !isNaN(h)) hc = hr <= 40 ? R : hr <= 49 ? Y : hr <= 69 ? 'var(--primary-text-color)' : B;
        let ha = ''; if (!isNaN(dh) && !isNaN(h) && Math.abs(dh) > 3) { const he = h + (dh > 0 ? 1 : -1); ha = ` <span class="ar" style="color:${he <= 40 ? R : he <= 49 ? Y : he <= 69 ? G : B}">${dh > 0 ? '↑' : '↓'}</span>`; }
        // Skalen (Temperatur 10–30 °C, Feuchte 20–90 %)
        const pS = (v) => ((v - 10) / 20 * 100), zeigT = !isNaN(t) && !(r.skala_ab != null && t < r.skala_ab);
        const tg = `linear-gradient(to right, ${B} 0%, ${G} ${pS(kmin)}%, ${G} ${pS(kmax)}%, ${Y} ${pS(kmax + 2)}%, ${R} 100%)`;
        const tp = Math.min(30, Math.max(10, t)), hq = (Math.min(90, Math.max(20, h)) - 20) / 70;
        return (isNaN(t) ? '' : `<span class="v vt"><span>${ta}<span style="color:${tc}">${fmt(t, 1)} °C</span></span></span>`) +
          (isNaN(h) ? '' : `<span class="v vh"><span><span style="color:${hc}">${fmt(h, 0)} %</span>${ha}</span></span>`) +
          (zeigT ? `<i class="sk st" style="background:${tg}"></i><i class="mk" style="left:calc(20px + (100% - 32px) * ${((tp - 10) / 20 * 0.62).toFixed(4)})"></i>` : '') +
          (isNaN(h) ? '' : `<i class="sk sh"></i><i class="mk" style="left:calc(20px + (100% - 32px) * ${(0.66 + 0.34 * hq).toFixed(4)})"></i>`);
      });
      // Geruest (Symbol, Name) nur einmal bauen – danach nur die Werte tauschen (kein Flackern der Symbole)
      const card = this.shadowRoot.querySelector('ha-card'), gs = JSON.stringify([C.title, C.raeume.map((r) => [r.name, r.icon, r.temperatur, r.feuchte])]);
      if (this._gs !== gs) { this._gs = gs; card.innerHTML = (C.title ? `<div class="hd">${esc(C.title)}</div>` : '') + '<div class="w">' + C.raeume.map((r) => `<div class="rw" data-e="${esc(r.temperatur || r.feuchte)}"><div class="tp"><span class="ic">${svgIc(r.icon || 'mdi:home-thermometer', 20)}</span><span class="nm">${esc(r.name || '')}</span></div><span class="dy"></span></div>`).join('') + '</div>'; this._dy = []; }
      card.querySelectorAll('.dy').forEach((d, i) => { if (this._dy[i] !== rows[i]) { const rz = window.__rolle ? window.__rolle(d.parentElement) : null; d.innerHTML = rows[i]; this._dy[i] = rows[i]; if (rz) rz(); } });
    }
  }
  customElements.define(TAG, K);
  window.customCards = window.customCards || [];
  window.customCards.push({ type: TAG, name: 'Raumklima', description: 'Temperatur und Luftfeuchte je Raum mit Skalen und Trendpfeilen' });
})();

// ---------- zeilen-karte-card (30.11.2026): einheitliche Zeilen wie Lampen/Rollos – Symbol antippen schaltet, Name oeffnet Details ----------
// Konfiguration: title, knopf: {text, icon, farbe, entity, state_not, action: {service, data}}, zeilen: [
//   {type: 'schalter', entity, name, icon, toggle (Standard entity), sub (Entitaet, deren Zustand darunter steht), puls (true)}
//   {type: 'befeuchter', entity (humidifier), schalter (zum Schalten, Standard entity), nebelstufe (select), display (switch), licht (light), name}
//   {type: 'geraet', entity (Status), name, icon, programm, phase, ende, fortschritt, rest, werte: [{entity, name}]}
//   {type: 'hinweis', entity, state (Wert oder Liste), text, sub, farbe ('rot'|'gruen'|'gelb'), icon}
//   {type: 'warmwasser', ...Konfiguration der warmwasser-row}
//   {type: 'trenner'}  -> neues Kaestchen ]
(() => {
  const TAG = 'zeilen-karte-card';
  if (customElements.get(TAG)) return;
  const G = '#30d158', R = '#ff453a', Y = '#ffd60a';
  const FARBE = { rot: [R, 'rgba(255,69,58,.14)'], gruen: [G, 'rgba(48,209,88,.14)'], gelb: [Y, 'rgba(255,214,10,.14)'] };
  const OFF = ['off', 'unavailable', 'unknown', '', 'idle', 'standby', 'not_running', 'no_program'];
  const CSS = `
    :host { display:block; }
    :host([leer]) { display:none; }
    ha-card { display:block; padding:4px 14px 12px; }
    .hd { display:flex; align-items:center; gap:10px; padding:6px 2px 0; }
    .hd .tt { flex:1; min-width:0; font-size:var(--ha-card-header-font-size, 24px); font-weight:400; letter-spacing:-.012em; line-height:48px; color:var(--ha-card-header-color, var(--primary-text-color)); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
    .kb { flex:none; display:flex; align-items:center; gap:6px; height:30px; padding:0 12px 0 10px; border:0; border-radius:15px; background:rgba(118,118,128,.24); color:var(--primary-text-color); font:inherit; font-size:13px; line-height:1; cursor:pointer; -webkit-tap-highlight-color:transparent; white-space:nowrap; }
    .kb ha-icon { --mdc-icon-size:16px; display:flex; }
    .w { display:flex; flex-direction:column; gap:6px; }
    .box { background:rgba(118,118,128,.12); border-radius:var(--kasten-rundung,18px); padding:2px 10px; }
    .r { display:flex; align-items:center; gap:12px; min-height:44px; }
    /* v3.42: Symbol und erste Zeile oben buendig wie Wetterstation (mehrzeilige Zeilen) */
    .r > .ic { align-self:flex-start; margin-top:4px; } .r > .ic.sm { margin-top:7px; } .r > .wi { align-self:flex-start; height:44px; align-items:center; } .r > .nm { align-self:flex-start; padding:13px 0 5px; }
    .ic { flex:0 0 36px; width:36px; height:36px; border-radius:50%; display:flex; align-items:center; justify-content:center; background:rgba(118,118,128,.24); cursor:pointer; -webkit-tap-highlight-color:transparent; transition:background .2s, transform .1s; }
    .ic:active { transform:scale(.92); }
    .ic ha-icon { --mdc-icon-size:20px; display:flex; color:var(--primary-text-color); }
    .ic.on { background:rgba(48,209,88,.2); } .ic.on ha-icon { color:${G}; }
    .ic.on.pu { } /* v3.76: kein Dauerpuls mehr (Gesamtkonzept) */
    @keyframes zkpu { 50% { box-shadow:0 0 0 5px rgba(48,209,88,.13); } }
    .ic.na { opacity:.4; cursor:default; }
    .ic.sm { flex-basis:30px; width:30px; height:30px; margin-left:3px; } .ic.sm ha-icon { --mdc-icon-size:17px; }
    .nm { flex:1; min-width:0; font-size:14px; line-height:1.3; color:var(--primary-text-color); cursor:pointer; }
    .nm small { display:block; font-size:12px; color:var(--secondary-text-color); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
    .st { flex:none; font-size:14px; white-space:nowrap; text-align:right; }
    .nm .l1 { display:flex; align-items:baseline; justify-content:space-between; gap:10px; } .nm .l1n { min-width:0; }
    .sub { margin-left:48px; }
    .seg { position:relative; isolation:isolate; touch-action:pan-y; display:flex; padding:2px; border-radius:var(--kasten-rundung,18px); background:rgba(118,118,128,.2); margin:2px 0 6px 48px; }
    .seg button { flex:1; border:0; background:none; font:inherit; font-size:12px; line-height:16px; padding:7px 0; border-radius:var(--kasten-rundung,18px); color:var(--secondary-text-color); cursor:pointer; -webkit-tap-highlight-color:transparent; }
    .seg button.on { background:var(--auswahl-pille,rgba(255,255,255,.2)); color:#fff; }
    .bar { height:6px; border-radius:3px; background:rgba(118,118,128,.3); overflow:hidden; margin:2px 0 6px 48px; }
    .bar i { display:block; height:100%; border-radius:3px; background:linear-gradient(90deg,${R} 0%,${Y} 50%,${G} 80%); transition:width .6s; }
    .kv { display:grid; grid-template-columns:1fr 1fr; gap:3px 14px; margin:0 0 8px 48px; font-size:12px; color:var(--secondary-text-color); }
    .kv span { display:flex; justify-content:space-between; gap:6px; white-space:nowrap; }
    .kv b { font-weight:400; color:var(--primary-text-color); }
    .h { display:flex; align-items:center; gap:8px; border-radius:10px; padding:6px 10px; font-size:12px; line-height:1.35; color:var(--secondary-text-color); }
    .h ha-icon { --mdc-icon-size:16px; display:flex; flex:none; color:var(--c); }
    .h span { flex:1; min-width:0; } .h b { font-weight:500; color:var(--c); } .h small { display:block; font-size:12px; color:var(--secondary-text-color); }
    .ww { display:block; }
    .wi { flex:0 0 36px; width:36px; display:flex; justify-content:center; } .wi ha-icon { --mdc-icon-size:22px; display:flex; color:var(--primary-text-color); }
    .r[data-more] { cursor:pointer; }
    .gb { height:4px; border-radius:2px; background:rgba(118,118,128,.3); overflow:hidden; margin:-4px 0 8px 48px; } .gb i { display:block; height:100%; border-radius:2px; background:linear-gradient(90deg,${R} 0%,${Y} 50%,${G} 100%); transition:width .6s; }
    .kb.gp { cursor:default; } .kb .dot { width:9px; height:9px; border-radius:50%; background:${G}; margin:0 2px; }
  `;
  const esc = (s) => String(s == null ? '' : s).replace(/[<>&"]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' }[c]));
  const NEBEL = { low: 'Niedrig', medium: 'Mittel', high: 'Hoch', sleep: 'Schlaf', auto: 'Auto' };
  class Z extends HTMLElement {
    setConfig(c) { if (!c || !Array.isArray(c.zeilen)) throw new Error('zeilen fehlt'); this._c = c; this._k = ''; }
    getCardSize() { return 3; }
    getGridOptions() { return { columns: 12, rows: 'auto' }; }
    set hass(h) { this._h = h; this._r(); }
    _s(e) { return e && this._h.states[e]; }
    _f(e) { const s = this._s(e); if (!s || ['unknown', 'unavailable', ''].includes(s.state)) return ''; return this._h.formatEntityState ? this._h.formatEntityState(s) : s.state; }
    _on(e) { const s = this._s(e); return !!s && !OFF.includes(s.state); }
    _gph(v) { return ['programmed', 'waiting_to_start', 'reserved'].includes(v) ? 'plan' : v === 'program_ended' ? 'end' : OFF.includes(v) || ['failure', 'not_connected', 'program_interrupted'].includes(v) ? '' : 'run'; }
    _ts(e) { const s = this._s(e); if (!s) return null; const d = new Date(s.state); return isNaN(d) ? null : d; }
    _hm(d) { return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); }
    _ic(icon, ent, on, opt = {}) { const s = this._s(ent), na = !s || ['unavailable', 'unknown'].includes(s.state);
      return `<span class="ic${on ? ' on' : ''}${on && opt.puls !== false ? ' pu' : ''}${na ? ' na' : ''}${opt.sm ? ' sm' : ''}" data-tg="${esc(ent)}"><ha-icon icon="${esc(icon)}"></ha-icon></span>`; }
    _row(z) {
      const H = this._h, t = z.type || 'schalter';
      if (t === 'schalter') {
        const s = this._s(z.entity); if (!s) return '';
        const tgE = z.toggle || z.entity, on = this._s(tgE) && this._s(tgE).state === 'on';
        const sub = z.sub ? this._f(z.sub) : '';
        return `<div class="r">${this._ic(z.icon || s.attributes.icon || 'mdi:power', tgE, on, z)}<span class="nm" data-more="${esc(z.entity)}">${esc(z.name || s.attributes.friendly_name)}${sub ? `<small>${esc(sub)}</small>` : ''}</span><span class="st" style="color:${on ? G : 'var(--secondary-text-color)'}">${on ? 'an' : 'aus'}</span></div>`;
      }
      if (t === 'befeuchter') {
        const s = this._s(z.entity); if (!s) return '';
        const a = s.attributes, on = s.state === 'on', tgE = z.schalter || z.entity;
        const ist = a.current_humidity, soll = a.humidity;
        const sub = [ist != null ? 'aktuell ' + Math.round(ist) + ' %' : '', soll != null ? 'Ziel ' + Math.round(soll) + ' %' : ''].filter(Boolean).join(' · ');
        let h = `<div class="r">${this._ic(z.icon || 'mdi:air-humidifier', tgE, on, z)}<span class="nm" data-more="${esc(z.entity)}">${esc(z.name || 'Luftbefeuchter')}${sub ? `<small>${esc(sub)}</small>` : ''}</span><span class="st" style="color:${on ? G : 'var(--secondary-text-color)'}">${on ? 'an' : 'aus'}</span></div>`;
        const ns = this._s(z.nebelstufe);
        if (ns && (ns.attributes.options || []).length) h += `<div class="seg">${ns.attributes.options.map((o) => `<button class="${o === ns.state ? 'on' : ''}" data-sel="${esc(z.nebelstufe)}" data-o="${esc(o)}">${esc(NEBEL[o] || o)}</button>`).join('')}</div>`;
        [[z.display, 'mdi:monitor', 'Display'], [z.licht, 'mdi:lightbulb-outline', 'Ambientlicht']].forEach(([e, ic, nm]) => { const x = this._s(e); if (!x) return; const o = x.state === 'on';
          h += `<div class="r sub" style="min-height:38px">${this._ic(ic, e, o, { sm: true, puls: false })}<span class="nm" data-more="${esc(e)}">${nm}</span><span class="st" style="color:${o ? G : 'var(--secondary-text-color)'}">${o ? 'an' : 'aus'}</span></div>`; });
        return h;
      }
      if (t === 'geraet') {
        // v3.36: Zeilen wie Wetterstation/Rollos – Geraet oben, jeder Wert als eigene Zeile (Symbol, Name, Wert rechts); geplant/fertig erkannt
        const s = this._s(z.entity); if (!s) return '';
        const ph = this._gph(s.state), run = ph === 'run', plan = ph === 'plan', end = ph === 'end';
        const rest = z.rest ? parseFloat((this._s(z.rest) || {}).state) : NaN, fp = z.fortschritt ? parseFloat((this._s(z.fortschritt) || {}).state) : NaN;
        const ende = z.ende_entity || ((z.werte || []).find((x) => /ende/i.test(x.name || '') || /_ende$/.test(x.entity)) || {}).entity, et = ende ? this._ts(ende) : null;
        const dauer = (m) => m >= 60 ? Math.floor(m / 60) + ' h ' + String(Math.round(m % 60)).padStart(2, '0') + ' min' : Math.round(m) + ' min';
        const ph2 = run ? this._f(z.phase) : '', sub = [this._f(z.programm), ph2, plan ? 'geplant' : end ? 'fertig' : ''].filter((x) => x && !/kein programm|no program|nicht aktiv|not running|außer betrieb/i.test(x)).join(' · ');
        let st;
        if (run && rest > 0) st = `<span class="st" style="color:${G}">noch ${dauer(rest)}</span>`;
        else if (plan) st = `<span class="st">${et && rest > 0 ? 'Start ' + this._hm(new Date(et.getTime() - rest * 60000)) : 'geplant'}</span>`;
        else if (end && et) st = `<span class="st">${this._hm(et)}</span>`;
        else st = `<span class="st" style="color:${run ? G : 'var(--secondary-text-color)'}">${esc(run ? this._f(z.entity) : (this._f(z.entity) || 'aus'))}</span>`;
        let h = `<div class="r"><span class="wi" data-more="${esc(z.entity)}"><ha-icon icon="${esc(z.icon || 'mdi:washing-machine')}" style="color:${run ? G : 'var(--primary-text-color)'}"></ha-icon></span><span class="nm" data-more="${esc(z.entity)}">${esc(z.name || s.attributes.friendly_name)}${sub ? `<small>${esc(sub)}</small>` : ''}</span>${st}</div>`;
        if (run && !isNaN(fp)) { const w = Math.max(2, Math.min(100, fp)); h += `<div class="gb"><i style="width:${w}%;background-size:${(10000 / w).toFixed(1)}% 100%"></i></div>`; }
        if (!(run || plan || end)) return h;
        const WI = [[/ende|fertig/i, 'mdi:clock-outline', 'Fertig um'], [/läuft|seit/i, 'mdi:timer-outline'], [/strom|energie/i, 'mdi:lightning-bolt'], [/wasser/i, 'mdi:water'], [/temp/i, 'mdi:thermometer'], [/schleuder/i, 'mdi:sync'], [/stufe/i, 'mdi:tune-variant']];
        (z.werte || []).forEach((x) => {
          const isE = x.entity === ende, isL = /läuft|seit/i.test(x.name || '');
          if (end && (isE || isL)) return; if (plan && isL) return;
          let v; if (isE) { if (!et) return; const hm = this._hm(et), heute = et.toDateString() === new Date().toDateString(); v = heute ? hm : ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'][et.getDay()] + ' ' + hm; }
          else if (isL) { const m = parseFloat((this._s(x.entity) || {}).state); if (isNaN(m)) return; v = dauer(m); }
          else { v = this._f(x.entity); if (!v) return; v = v.replace(/\brpm\b/, 'U/min'); }
          const w = WI.find(([re]) => re.test(x.name || '')) || [];
          h += `</div><div class="box"><div class="r" data-more="${esc(x.entity)}"><span class="wi"><ha-icon icon="${esc(x.icon || w[1] || 'mdi:information-outline')}"></ha-icon></span><span class="nm">${esc(isE ? (w[2] || x.name) : x.name)}</span><span class="st">${esc(v)}</span></div>`;
        });
        return h;
      }
      if (t === 'warmwasser') return '<span class="ww"></span>';
      return '';
    }
    _hint(z) {
      const s = this._s(z.entity); if (!s) return '';
      const ok = Array.isArray(z.state) ? z.state.includes(s.state) : z.state != null ? s.state === String(z.state) : s.state === 'on';
      if (!ok) return '';
      const [fc, bg] = FARBE[z.farbe || 'rot'] || FARBE.rot, d = new Date(window.__echtSeit(this._h, z.entity, () => { this._k = ''; this._r(); }));
      const seit = z.seit !== false && !isNaN(d) ? SEIT_TXT(d) : '';
      return `<div class="h" style="--c:${fc};background:${bg}"><ha-icon icon="${esc(z.icon || 'mdi:alert-circle-outline')}"></ha-icon><span><b>${esc(z.text)}</b><small>${esc([z.sub, seit].filter(Boolean).join(' · '))}</small></span></div>`;
    }
    _r() {
      if (!this._h || !this._c) return;
      if (!this.shadowRoot) { const r = this.attachShadow({ mode: 'open' }); r.innerHTML = `<style>${CSS}</style><ha-card><div class="hd"></div><div class="w"></div></ha-card>`; r.addEventListener('click', (e) => this._click(e)); }
      const C = this._c, r = this.shadowRoot;
      // Kopf mit optionalem Knopf (z. B. 'Geleert')
      const kb = C.knopf, ks = kb && this._s(kb.entity), kOn = kb && (!kb.entity || (ks && (kb.state_not != null ? ks.state !== kb.state_not : ks.state === (kb.state || 'on'))));
      // v3.36: Status-Pille fuer Geraete (laeuft / geplant), wenn kein Knopf ansteht
      let gp = ''; if (!kOn && C.status_pille === true) { // v3.38: aus – Pillen nur fuer Aktionen (Zustand steht in der Geraetezeile) const gz = C.zeilen.find((q) => q.type === 'geraet'), gs = gz && this._s(gz.entity), ph = gs ? this._gph(gs.state) : '';
        if (ph === 'run') gp = `<span class="kb gp"><i class="dot"></i>läuft</span>`; else if (ph === 'plan') gp = `<span class="kb gp"><ha-icon icon="mdi:clock-outline"></ha-icon>geplant</span>`; }
      const hd = (C.title ? `<span class="tt">${esc(C.title)}</span>` : '') + gp + (kOn ? `<button class="kb" data-kb="1"><ha-icon icon="${esc(kb.icon || 'mdi:check')}" style="color:${esc(kb.farbe || G)}"></ha-icon>${esc(kb.text)}</button>` : '');
      const hde = r.querySelector('.hd'); if (hde.innerHTML !== hd) hde.innerHTML = hd; hde.style.display = hd ? '' : 'none';
      // Hinweise oben, Zeilen in Kaestchen (geraet/befeuchter/warmwasser/trenner beginnen ein neues Kaestchen)
      const hints = [], boxes = []; let cur = null;
      C.zeilen.forEach((z) => { const t = z.type || 'schalter';
        if (t === 'hinweis') { const x = this._hint(z); if (x) hints.push(x); return; }
        if (t === 'trenner') { cur = null; return; }
        const x = this._row(z); if (!x) return;
        if (!cur || ['geraet', 'befeuchter', 'warmwasser'].includes(t)) { cur = []; boxes.push(cur); }
        cur.push(x); if (['geraet', 'befeuchter', 'warmwasser'].includes(t)) cur = null; });
      // v3.40: Wert rechts immer auf Hoehe der ersten Zeile (Name), nicht mittig – Name und Wert teilen sich die erste Zeile, Untertext darunter
      const L1 = (x) => x.replace(/<span class="nm"([^>]*)>([^<]*)(<small>[\s\S]*?<\/small>)?<\/span>(<span class="st"[^>]*>[^<]*<\/span>)/g, '<span class="nm"$1><span class="l1"><span class="l1n">$2</span>$4</span>$3</span>');
      const html = hints.join('') + boxes.map((b) => `<div class="box">${L1(b.join(''))}</div>`).join('');
      // v3.15: ohne Titel und ohne Inhalt (z. B. nur Hinweise, keiner aktiv) ganz ausblenden
      this.toggleAttribute('leer', !html && !hd);
      const w = r.querySelector('.w');
      if (html !== this._k) {
        const keep = w.querySelector('warmwasser-row');
        w.innerHTML = html; this._k = html;
        const slot = w.querySelector('.ww');
        if (slot) { const z = C.zeilen.find((q) => q.type === 'warmwasser'); let el = keep || this._ww;
          if (!el) { el = document.createElement('warmwasser-row'); const cfg = Object.assign({}, z); delete cfg.type; el.setConfig(cfg); this._ww = el; }
          slot.appendChild(el); }
      }
      if (this._ww) this._ww.hass = this._h;
    }
    _click(e) {
      const H = this._h, C = this._c;
      const tg = e.target.closest('[data-tg]');
      if (tg) { const id = tg.dataset.tg, s = this._s(id); if (s && !['unavailable', 'unknown'].includes(s.state)) H.callService('homeassistant', 'toggle', { entity_id: id }); return; }
      const sel = e.target.closest('[data-sel]');
      if (sel) { H.callService('select', 'select_option', { entity_id: sel.dataset.sel, option: sel.dataset.o }); return; }
      if (e.target.closest('[data-kb]') && C.knopf && C.knopf.action) { const [d, s] = C.knopf.action.service.split('.'); H.callService(d, s, C.knopf.action.data || {}); return; }
      const m = e.target.closest('[data-more]');
      if (m) this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: m.dataset.more }, bubbles: true, composed: true }));
    }
  }
  customElements.define(TAG, Z);
  window.customCards = window.customCards || [];
  window.customCards.push({ type: TAG, name: 'Zeilen-Karte', description: 'Einheitliche Zeilen (Symbol antippen schaltet) fuer Geraete, Befeuchter, Haustechnik' });
})();

// ---------- rauchmelder-alarm-card (30.11.2026): Alarm-Kaestchen, solange ein Rauchmelder ausgeloest ist (quittiert wird am Geraet) ----------
// Konfiguration: melder: [{entity, name}], icon (Standard phu:smoke-detector), titel
(() => {
  const TAG = 'rauchmelder-alarm-card';
  if (customElements.get(TAG)) return;
  const R = '#ff453a';
  const CSS = `
    :host { display:block; }
    :host([leer]) { display:none; }
    ha-card { display:block; border-radius:var(--ha-card-border-radius, 12px); padding:12px; background:rgba(255,69,58,.2) !important; border:1px solid rgba(255,69,58,.55) !important; animation:rmpu 1.6s ease-in-out infinite; }
    ha-card::before, ha-card::after { content:none !important; }
    @keyframes rmpu { 50% { background:rgba(255,69,58,.34); box-shadow:0 0 18px rgba(255,69,58,.35); } }
    .w { display:flex; gap:12px; align-items:center; }
    .ai { flex:0 0 44px; height:44px; border-radius:12px; background:${R}; display:flex; align-items:center; justify-content:center; }
    .ai ha-icon { --mdc-icon-size:26px; color:#000; display:flex; }
    .tx { flex:1; min-width:0; }
    b { display:block; font-size:16px; font-weight:600; color:${R}; }
    small { display:block; font-size:12px; color:#ffd0cc; margin-top:2px; }
    .rm { display:flex; flex-wrap:wrap; gap:4px; margin-top:6px; }
    .rm span { font-size:11px; padding:2px 8px; border-radius:9px; background:rgba(255,69,58,.3); color:#fff; }
    @media (prefers-reduced-motion: reduce) { ha-card { animation:none; } }
  `;
  class K extends HTMLElement {
    setConfig(c) { if (!c || !Array.isArray(c.melder)) throw new Error('melder fehlt'); this._c = c; this._k = null; }
    getCardSize() { return 1; }
    getGridOptions() { return { columns: 12, rows: 'auto' }; }
    set hass(h) {
      this._h = h; const an = this._c.melder.filter((m) => h.states[m.entity] && h.states[m.entity].state === 'on');
      const k = an.map((m) => m.entity).join(',');
      if (k === this._k) return; this._k = k;
      if (!an.length) { this.setAttribute('leer', ''); if (this.shadowRoot) this.shadowRoot.innerHTML = ''; return; }
      this.removeAttribute('leer');
      const t0 = Math.min(...an.map((m) => window.__echtSeit(h, m.entity, () => { this._k = ''; this.hass = this._h; }))), d = new Date(t0);
      const seit = isNaN(d) ? '' : SEIT_TXT(d);
      const r = this.shadowRoot || this.attachShadow({ mode: 'open' });
      r.innerHTML = `<style>${CSS}</style><ha-card><div class="w"><div class="ai"><ha-icon icon="${this._c.icon || 'phu:smoke-detector'}"></ha-icon></div><div class="tx"><b>${this._c.titel || 'Rauchmelder ausgelöst!'}</b><small>${[seit, an.length === 1 ? '1 Melder' : an.length + ' Melder'].filter(Boolean).join(' · ')}</small>` +
        `<div class="rm">${an.map((m) => `<span>${String(m.name || h.states[m.entity].attributes.friendly_name).replace(/[<>&"]/g, '')}</span>`).join('')}</div></div></div></ha-card>`;
    }
  }
  customElements.define(TAG, K);
  window.customCards = window.customCards || [];
  window.customCards.push({ type: TAG, name: 'Rauchmelder-Alarm', description: 'Rotes Alarm-Kaestchen, solange ein Rauchmelder ausgeloest ist' });
})();

// ---------- personen-leiste-card (30.11.2026): Personen-Leiste nativ statt 3x button-card in horizontal-stack – Aussehen 1:1 wie bisher ----------
// v1.1 (30.11.2026): Bilder eng zusammen; ausrichtung ('rechts'|'mitte'|'links'), abstand_rechts (px) – rechts Platz fuer das Menue.
// Konfiguration: personen: [person.*], arbeit: { 'person.x': ['Zone-Name', ...] }  (Arbeits-Zonen zeigen das Zonen-Symbol)
// Antippen/Halten = Details, Doppeltippen = Leiste bis zum Neuladen ausblenden. Position kommt wie bisher von der umgebenden Kombi-Karte.
(() => {
  const TAG = 'personen-leiste-card';
  if (customElements.get(TAG)) return;
  // Layout wie bisher: horizontal-stack (gleich breite Spalten, 8 px Abstand), je Spalte Karte 45 px breit, oben 4 px, die ersten beiden -5,5 px rechts
  const CSS = `
    :host { display:block; width:100%; } :host([warte]) { visibility:hidden !important; }
    .row { display:flex; gap:4px; justify-content:center; } /* v1.1: eng zusammen (wie frueher), Ausrichtung per Option */
    .row.rechts { justify-content:flex-end; } .row.links { justify-content:flex-start; }
    .sl { flex:none; }
    .pc { width:45px; padding:4px 0 0 0; margin:0; position:relative; z-index:1; overflow:visible; cursor:pointer; -webkit-tap-highlight-color:transparent; box-sizing:border-box; }
    .sl:not(:last-child) .pc { margin-right:-5.5px; }
    .av { position:relative; width:39px; height:39px; line-height:0; }
    .rg { box-sizing:content-box; width:36px; height:36px; border-radius:25px; overflow:hidden; border:1.5px solid; display:flex; align-items:center; justify-content:center; }
    .rg img { display:block; flex:none; width:36px; height:36px; border-radius:50%; object-fit:cover; }
    .rg ha-icon { --mdc-icon-size:24px; }
    .bd { position:absolute; top:-3px; right:-3px; width:16px; height:16px; border-radius:50%; display:flex; align-items:center; justify-content:center; }
    .bd ha-icon { --mdc-icon-size:12px; color:black; display:flex; }
    /* v4.28: Glas-Kapsel (46 px, mittig in der 60-px-Kopfzeile), Bilder mit Abstand; stil: 'alt' = wie frueher */
    .gk { display:flex; align-items:center; gap:9px; height:46px; margin-top:5px; padding:0 13px 0 11px; box-sizing:border-box; border-radius:23px; background:rgba(70,60,110,.5); -webkit-backdrop-filter:blur(18px) saturate(1.5); backdrop-filter:blur(18px) saturate(1.5); box-shadow:inset 0 .5px 0 rgba(255,255,255,.35), 0 6px 20px rgba(0,0,0,.25); }
    .gk.innen { height:46px; margin:0; padding:0; background:none; -webkit-backdrop-filter:none; backdrop-filter:none; box-shadow:none; }
    .gk .pc { width:35px; padding:0; } .gk .sl:not(:last-child) .pc { margin-right:0; } .gk .av { width:35px; height:35px; }
    .gk .bd { top:-1px; }
    .gk .rg, .gk .rg img { width:32px; height:32px; }
  `;
  const esc = (s) => String(s == null ? '' : s).replace(/[<>&"]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' }[c]));
  const ARBEIT = { 'person.martin_alt': ['Arbeit', 'Arbeit Birstein', 'Arbeit Gelnhausen', 'Arbeit Gründau', 'Arbeit Bad Orb', 'Arbeit Freigericht'], 'person.ramona': ['Arbeit Schlüchtern'] };
  class P extends HTMLElement {
    setConfig(c) { if (!c || !Array.isArray(c.personen)) throw new Error('personen fehlt'); this._c = Object.assign({ arbeit: ARBEIT }, c); this._k = ''; }
    getCardSize() { return 1; }
    set hass(h) { this._h = h; this._r(); }
    _zoneIcon(st) { const H = this._h; for (const id in H.states) { if (id.startsWith('zone.') && H.states[id].attributes.friendly_name === st) return H.states[id].attributes.icon || 'mdi:home'; } return 'mdi:home'; }
    _av(id) {
      const s = this._h.states[id], st = s ? s.state : '', home = st === 'home', c = home ? '#30d158' : '#ff453a';
      let icon = 'mdi:home-export-outline';
      if (home) icon = 'mdi:home'; else if ((this._c.arbeit[id] || []).includes(st)) icon = this._zoneIcon(st);
      const pic = s && s.attributes.entity_picture;
      const img = pic ? `<img src="${esc(this._pic(pic))}" alt="" decoding="sync">` : '<ha-icon icon="mdi:account"></ha-icon>';
      const bd = st && st !== 'unavailable' ? `<div class="bd" style="background:${c}"><ha-icon icon="${esc(icon)}"></ha-icon></div>` : '';
      return `<div class="sl"><div class="pc" data-e="${esc(id)}"><div class="av"><div class="rg" style="border-color:${c}">${img}</div>${bd}</div></div></div>`;
    }
    _r() {
      if (!this._h || !this._c) return;
      if (!this.shadowRoot) { const r = this.attachShadow({ mode: 'open' }); r.innerHTML = `<style>${CSS}</style><div class="row ${this._c.ausrichtung || 'mitte'}" style="padding-right:${+this._c.abstand_rechts || 0}px"></div>`; this._ev(r); }
      const P = this._c.personen.map((id) => this._av(id)).join(''), html = this._c.stil === 'alt' ? P : `<div class="gk${this._c.stil === 'innen' ? ' innen' : ''}">${P}</div>`;
      if (html !== this._k) { this.shadowRoot.querySelector('.row').innerHTML = html; this._k = html; if (this._c.stil !== 'innen') window.dispatchEvent(new CustomEvent('personen-kapsel')); }
    }
    // v3.18: Personenbilder als kleine Kopie (108 px, JPEG) im Speicher des Geraets -> beim Neuladen sofort da statt leerer Rahmen;
    // das Original wird im Hintergrund geprueft und die Kopie bei Aenderung erneuert
    _pic(url) {
      let m = null; try { m = JSON.parse(localStorage.getItem('plc-pic') || '{}'); } catch (e) { m = {}; }
      const k = String(url).split('?')[0], hit = m[k];
      if (!(this._pq || (this._pq = new Set())).has(k)) { this._pq.add(k);
        (async () => { try { const bm = await createImageBitmap(await (await fetch(url, { credentials: 'same-origin' })).blob()), n = 108, cv = document.createElement('canvas'), q = Math.min(bm.width, bm.height);
          cv.width = n; cv.height = n; const x = cv.getContext('2d'); x.fillStyle = '#1c1c1e'; x.fillRect(0, 0, n, n); x.drawImage(bm, (bm.width - q) / 2, (bm.height - q) / 2, q, q, 0, 0, n, n);
          const d = cv.toDataURL('image/jpeg', 0.85); let m2 = {}; try { m2 = JSON.parse(localStorage.getItem('plc-pic') || '{}'); } catch (e) {}
          if (m2[k] !== d) { m2[k] = d; try { localStorage.setItem('plc-pic', JSON.stringify(m2)); } catch (e) {} if (!hit) { this._k = ''; this._r(); } } } catch (e) {} })(); }
      return hit || url;
    }
    // v3.44: solange die Warnkarte des Tickers offen ist, Leiste weich ausblenden (am iPhone ueberschneiden sie sich)
    connectedCallback() { if (this._c && this._c.stil === 'innen') return; if (/^\/(lovelace|dashboard-ipad)(\/|$)/.test(location.pathname)) { this.setAttribute('warte', ''); clearTimeout(this._wa); this._wa = setTimeout(() => this.removeAttribute('warte'), 4000); } window.__personenKarte = this; window.dispatchEvent(new CustomEvent('personen-kapsel')); window.__personenKapsel = () => { const g = this.isConnected && this.shadowRoot && this.shadowRoot.querySelector('.gk'); return g ? g.getBoundingClientRect() : null; }; if (!this._wkf) { this._wkf = (e) => { const o = !!(e.detail && e.detail.offen); this.style.transition = 'opacity .25s'; this.style.opacity = o ? '0' : ''; this.style.pointerEvents = o ? 'none' : ''; }; } window.addEventListener('warnkarte-fenster', this._wkf); }
    disconnectedCallback() { if (window.__personenKarte === this) { window.__personenKarte = null; window.dispatchEvent(new CustomEvent('personen-kapsel')); } if (this._wkf) window.removeEventListener('warnkarte-fenster', this._wkf); }
    _more(id) { this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: id }, bubbles: true, composed: true })); }
    _ev(r) {
      let ht = null, held = false;
      r.addEventListener('pointerdown', (e) => { const p = e.target.closest('[data-e]'); if (!p) return; held = false; clearTimeout(ht); ht = setTimeout(() => { held = true; this._more(p.dataset.e); }, 500); });
      ['pointerup', 'pointercancel', 'pointerleave'].forEach((n) => r.addEventListener(n, () => clearTimeout(ht)));
      r.addEventListener('click', (e) => {
        const p = e.target.closest('[data-e]'); if (!p || held) return;
        if (this._tt && this._c.stil !== 'innen') { clearTimeout(this._tt); this._tt = null; this.style.display = 'none'; return; } // Doppeltippen: Leiste ausblenden
        this._tt = setTimeout(() => { this._tt = null; this._more(p.dataset.e); }, 250);
      });
    }
  }
  customElements.define(TAG, P);
  window.customCards = window.customCards || [];
  window.customCards.push({ type: TAG, name: 'Personen-Leiste', description: 'Personen mit Zuhause/Arbeit/Unterwegs-Abzeichen (wie bisher)' });
})();

// ---------- karten-check-card v1.0 (30.11.2026): Selbsttest nach HA-Updates – prueft eigene Karten, interne HA-Bausteine, Fremdkarten, Ressourcen-Dateien und Datenquellen ----------
// Konfiguration (alles optional): title, dashboards ['lovelace','dashboard-ipad'], helfer (input_boolean, wird bei Problem eingeschaltet),
//   verlauf (Entitaet fuer die Verlaufsprobe), wetter (weather.*), sauger_karte (camera.*_map). Prueft beim Laden, alle 6 h und per Tipp auf 'Prüfen'.
(() => {
  const TAG = 'karten-check-card';
  if (customElements.get(TAG)) return;
  const G = '#30d158', Y = '#ffd60a', R = '#ff453a';
  const OWN = new Set('abfall-karte-card alarm-kompakt-card arbeitsweg-route-card beleuchtung-card energie-karte-card kamera-ki-training-card kamera-live-card kombi-karte-card luftqualitaet-card multimedia-card personen-leiste-card rauchmelder-alarm-card raumklima-karte-card rollo-karte-card rollo-kopf-card sauger-karte-card sauna-card schnellwahl-card toniebox-panel-card tuer-kopf-card tueren-karte-card warmwasser-row warnung-ticker-card waschmaschine-plan-card wetter-ago-badge wetter-karte-card wetterstation-card wetterstation-liste-card wind-kompass-card zeilen-karte-card karten-check-card zugriffe-admin-card wartung-card'.split(' '));
  const own = (t) => OWN.has(t) || t.startsWith('elmo-');
  // interne HA-Bausteine, die unsere Karten mitbenutzen, und wofuer
  const BAU = [
    ['ha-card', 'alle Karten'], ['ha-icon', 'alle Symbole'], ['ha-entity-toggle', 'Schalter Haustechnik, Warmwasser, Toniebox'], ['ha-switch', 'Schalter Raumkomfort'],
    ['ha-form', 'grafische Karten-Editoren'], ['hui-vertical-stack-card', 'Editor Kombi-Karte'], ['loadCardHelpers', 'eingebettete Karten (Multimedia, Beleuchtung, Kombi, Türen)'],
    ['formatEntityState', 'Zustandstexte (Sauger, Zeilen-Karte)'], ['callWS', 'Verlauf, Vorhersage, Dashboard-Daten'],
  ];
  const CSS = `
    :host { display:block; }
    ha-card { padding:4px 14px 12px; }
    .hd { display:flex; align-items:center; gap:10px; padding:6px 2px 4px; }
    .tt { flex:1; min-width:0; font-size:var(--ha-card-header-font-size, 24px); font-weight:400; letter-spacing:-.012em; line-height:48px; color:var(--ha-card-header-color, var(--primary-text-color)); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
    .kb { flex:none; display:flex; align-items:center; gap:6px; height:30px; padding:0 12px 0 10px; border:0; border-radius:15px; background:rgba(118,118,128,.24); color:var(--primary-text-color); font:inherit; font-size:13px; line-height:1; cursor:pointer; -webkit-tap-highlight-color:transparent; }
    .kb ha-icon { --mdc-icon-size:16px; display:flex; }
    .kb.run ha-icon { animation:kcr 1s linear infinite; } @keyframes kcr { to { transform:rotate(360deg); } }
    .r { display:flex; align-items:center; gap:12px; background:rgba(118,118,128,.12); border-radius:10px; padding:8px 10px; margin-bottom:4px; }
    .r > ha-icon { --mdc-icon-size:22px; flex:none; display:flex; }
    .n { flex:1; min-width:0; font-size:14px; line-height:1.3; color:var(--primary-text-color); }
    .n small { display:block; font-size:12px; color:var(--secondary-text-color); }
    .s { flex:none; font-size:13px; white-space:nowrap; }
    .h { border-radius:10px; padding:6px 10px; font-size:12px; line-height:1.35; margin:0 0 6px; color:var(--secondary-text-color); }
    .h b { font-weight:500; color:var(--c); }
    .ft { display:flex; justify-content:space-between; gap:8px; flex-wrap:wrap; font-size:11px; color:var(--secondary-text-color); margin-top:8px; }
  `;
  const esc = (s) => String(s == null ? '' : s).replace(/[<>&"]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' }[c]));
  const wait = (tag, ms) => Promise.race([customElements.whenDefined(tag).then(() => true), new Promise((r) => setTimeout(() => r(!!customElements.get(tag)), ms))]);
  const ls = { get: (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} } };
  class K extends HTMLElement {
    setConfig(c) { this._c = Object.assign({ title: 'Selbsttest Karten', dashboards: ['lovelace', 'dashboard-ipad'], helfer: 'input_boolean.karten_check_problem', verlauf: 'sun.sun', wetter: 'weather.weather_fusion_ai_elm', sauger_karte: 'camera.p70_pro_ultra_map' }, c || {}); }
    getCardSize() { return 5; }
    getGridOptions() { return { columns: 12, rows: 'auto' }; }
    set hass(h) { const first = !this._h; this._h = h; if (first) { this._draw(); setTimeout(() => this._run(), 4000); } }
    connectedCallback() { this._iv = setInterval(() => this._run(), 6 * 3600000); }
    disconnectedCallback() { clearInterval(this._iv); }
    async _run() {
      if (this._busy || !this._h) return; this._busy = true; this._draw();
      const H = this._h, C = this._c, res = {};
      try {
        // 1) Dashboards lesen: alle custom:-Typen (auch Zeilen, Popups, verschachtelt)
        const used = new Map(); let dbErr = '';
        for (const up of C.dashboards) {
          try { const cfg = await H.callWS({ type: 'lovelace/config', url_path: up === 'lovelace' ? null : up });
            const walk = (o) => { if (Array.isArray(o)) { o.forEach(walk); return; } if (!o || typeof o !== 'object') return;
              Object.entries(o).forEach(([k, v]) => { if (k === 'type' && typeof v === 'string' && v.startsWith('custom:')) { const t = v.slice(7); if (!used.has(t)) used.set(t, new Set()); used.get(t).add(up); } else walk(v); }); };
            walk(cfg); } catch (e) { dbErr += (dbErr ? ', ' : '') + up; } }
        // einbettbare Elemente brauchen etwas Zeit (werden erst beim ersten Zeichnen definiert)
        const miss = async (tags) => { const out = []; for (const t of tags) if (!(await wait(t, 3000))) out.push(t); return out; };
        const ownT = [...used.keys()].filter(own), extT = [...used.keys()].filter((t) => !own(t));
        res.own = { n: ownT.length, miss: await miss(ownT), err: dbErr };
        res.ext = { n: extT.length, miss: await miss(extT) };
        res.used = used;
        // 2) interne HA-Bausteine (verzoegert geladene vorher anstossen)
        let helpers = null; try { helpers = await window.loadCardHelpers(); } catch (e) {}
        if (helpers) { try { helpers.createRowElement({ entity: 'input_boolean.karten_check_problem' }); helpers.createCardElement({ type: 'vertical-stack', cards: [] }); helpers.createCardElement({ type: 'tile', entity: 'sun.sun' }); } catch (e) {}
          try { if (await wait('hui-tile-card', 5000)) await customElements.get('hui-tile-card').getConfigElement(); } catch (e) {} }
        const bm = [];
        for (const [b, wo] of BAU) {
          let ok;
          if (b === 'loadCardHelpers') ok = !!helpers && typeof helpers.createCardElement === 'function';
          else if (b === 'formatEntityState') ok = typeof H.formatEntityState === 'function';
          else if (b === 'callWS') ok = typeof H.callWS === 'function';
          else if (b === 'hui-vertical-stack-card') ok = (await wait(b, 5000)) && typeof customElements.get(b).getConfigElement === 'function';
          else ok = await wait(b, 5000);
          if (!ok) bm.push([b, wo]);
        }
        res.bau = { n: BAU.length, miss: bm };
        // 3) Ressourcen-Dateien erreichbar (nur fuer Admins lesbar)
        try { const rs = await H.callWS({ type: 'lovelace/resources' }), bad = [];
          const urls = rs.map((r) => r.url).filter((u) => u && !u.startsWith('data:') && !/^https?:/.test(u));
          await Promise.all(urls.map(async (u) => { try { const r = await H.fetchWithAuth(u.split('?')[0], { method: 'HEAD', cache: 'no-store' }); if (!r.ok && r.status !== 405) bad.push(u.split('?')[0] + ' (' + r.status + ')'); } catch (e) { bad.push(u.split('?')[0]); } }));
          res.res = { n: urls.length, miss: bad };
        } catch (e) { res.res = null; }
        // 4) Datenquellen
        const ds = [];
        try { const r = await H.callWS({ type: 'history/history_during_period', start_time: new Date(Date.now() - 3600000).toISOString(), entity_ids: [C.verlauf], minimal_response: true, no_attributes: true });
          if (!r || typeof r !== 'object') ds.push(['Verlauf', 'keine Antwort']); } catch (e) { ds.push(['Verlauf', (e && e.message) || 'Fehler']); }
        if (C.wetter && H.states[C.wetter]) {
          const ok = await new Promise((done) => { let un = null, fin = false; const end = (v) => { if (fin) return; fin = true; clearTimeout(t); if (un) un.then((u) => u && u()).catch(() => {}); done(v); };
            const t = setTimeout(() => end(false), 10000);
            try { un = H.connection.subscribeMessage((m) => end(!!(m && Array.isArray(m.forecast))), { type: 'weather/subscribe_forecast', forecast_type: 'daily', entity_id: C.wetter }); un.catch(() => end(false)); } catch (e) { end(false); } });
          if (!ok) ds.push(['Wetter-Vorhersage', 'keine Daten']);
        }
        const sk = C.sauger_karte && H.states[C.sauger_karte];
        if (C.sauger_karte && (!sk || !sk.attributes || !sk.attributes.rooms)) ds.push(['Sauger-Karte', sk ? 'keine Raumdaten' : 'Entität fehlt']);
        res.ds = { n: 2 + (C.sauger_karte ? 1 : 0), miss: ds };
      } catch (e) { res.fatal = (e && e.message) || String(e); }
      res.t = new Date(); res.ver = (H.config && H.config.version) || '?';
      const prob = !!res.fatal || res.own.miss.length || res.ext.miss.length || res.bau.miss.length || (res.res && res.res.miss.length) || res.ds.miss.length;
      if (!prob) ls.set('kcc-ok', res.ver); else if (!ls.get('kcc-seit-' + res.ver)) ls.set('kcc-seit-' + res.ver, '1');
      res.prob = !!prob; this._res = res; this._busy = false; this._draw();
      // Helfer fuer das Badge in der Ueberschrift (nur bei Aenderung)
      const hs = C.helfer && H.states[C.helfer];
      if (hs && (hs.state === 'on') !== res.prob) H.callService('input_boolean', res.prob ? 'turn_on' : 'turn_off', { entity_id: C.helfer });
    }
    _draw() {
      if (!this._c) return;
      const r = this.shadowRoot || this.attachShadow({ mode: 'open' });
      if (!r.querySelector('ha-card')) { r.innerHTML = `<style>${CSS}</style><ha-card><div class="hd"><span class="tt"></span><button class="kb" data-run="1"><ha-icon icon="mdi:refresh"></ha-icon><span>Prüfen</span></button></div><div class="b"></div></ha-card>`;
        r.querySelector('[data-run]').addEventListener('click', () => this._run()); }
      r.querySelector('.tt').textContent = this._c.title || '';
      const kb = r.querySelector('.kb'); kb.classList.toggle('run', !!this._busy); kb.querySelector('span').textContent = this._busy ? 'prüft …' : 'Prüfen';
      const s = this._res, b = r.querySelector('.b');
      if (!s) { b.innerHTML = `<div class="r"><ha-icon icon="mdi:timer-sand" style="color:var(--secondary-text-color)"></ha-icon><span class="n">Prüfung startet …</span></div>`; return; }
      const where = (t) => { const u = s.used && s.used.get(t); return u ? [...u].map((x) => (x === 'lovelace' ? 'Desktop' : x === 'dashboard-ipad' ? 'iPad' : x)).join(' + ') : ''; };
      const row = (ic, name, sub, n, miss, rot, hint) => {
        const bad = miss.length, col = !bad ? G : rot ? R : Y, st = !bad ? 'ok' : `${bad} ${bad === 1 ? 'Fehler' : 'Fehler'}`;
        return `<div class="r"><ha-icon icon="${bad ? (rot ? 'mdi:close-circle' : 'mdi:alert') : 'mdi:check-circle'}" style="color:${col}"></ha-icon><span class="n">${esc(name)}<small>${esc(sub)}</small></span><span class="s" style="color:${col}">${st}</span></div>` +
          (bad ? `<div class="h" style="--c:${col};background:${rot ? 'rgba(255,69,58,.14)' : 'rgba(255,214,10,.14)'}">${hint}</div>` : '');
      };
      let h = '';
      if (s.fatal) h += `<div class="h" style="--c:${R};background:rgba(255,69,58,.14)"><b>Prüfung abgebrochen:</b> ${esc(s.fatal)}</div>`;
      else {
        h += row('', 'Eigene Karten', `${s.own.n - s.own.miss.length} von ${s.own.n} geladen${s.own.err ? ' · ' + s.own.err + ' nicht lesbar' : ''}`, s.own.n, s.own.miss, true,
          s.own.miss.map((t) => `<b>${esc(t)}</b> fehlt (${esc(where(t))})`).join('<br>'));
        h += row('', 'HA-Bausteine', `${s.bau.n - s.bau.miss.length} von ${s.bau.n} vorhanden`, s.bau.n, s.bau.miss, false,
          s.bau.miss.map(([t, w]) => `<b>${esc(t)}</b> fehlt – betrifft ${esc(w)}`).join('<br>'));
        h += row('', 'Fremdkarten', `${s.ext.n - s.ext.miss.length} von ${s.ext.n} geladen`, s.ext.n, s.ext.miss, false,
          s.ext.miss.map((t) => `<b>${esc(t)}</b> fehlt (${esc(where(t))})`).join('<br>'));
        if (s.res) h += row('', 'Ressourcen-Dateien', `${s.res.n - s.res.miss.length} von ${s.res.n} erreichbar`, s.res.n, s.res.miss, true,
          s.res.miss.slice(0, 6).map((u) => `<b>${esc(u)}</b> nicht erreichbar`).join('<br>') + (s.res.miss.length > 6 ? `<br>… und ${s.res.miss.length - 6} weitere` : ''));
        h += row('', 'Datenquellen', 'Verlauf, Wetter-Vorhersage, Sauger-Karte', s.ds.n, s.ds.miss, false,
          s.ds.miss.map(([n, w]) => `<b>${esc(n)}</b>: ${esc(w)}`).join('<br>'));
      }
      const ok = ls.get('kcc-ok'), hm = String(s.t.getHours()).padStart(2, '0') + ':' + String(s.t.getMinutes()).padStart(2, '0');
      h += `<div class="ft"><span>HA ${esc(s.ver)} · geprüft ${hm}</span>${s.prob && ok && ok !== s.ver ? `<span>zuletzt alles ok: HA ${esc(ok)}</span>` : ''}</div>`;
      b.innerHTML = h;
    }
  }
  customElements.define(TAG, K);
  window.customCards = window.customCards || [];
  window.customCards.push({ type: TAG, name: 'Selbsttest Karten', description: 'Prüft nach HA-Updates, ob eigene Karten, HA-Bausteine, Fremdkarten und Datenquellen noch funktionieren' });
})();

// ---------- wartung-card v1.0 (01.12.2026): Wartung & Aufraeumen – Funde mit Tasten zum direkten Erledigen ----------
// Bereiche: Batterien, Updates, Geraete-Gesundheit, Automationen, tote Entitaeten, ungenutzte Helfer, Log, Wartungsplan, Ressourcen & Datenbank.
// Nur fuer Admins. Merkliste (Ausgeblendet/Behalten, Batterie gewechselt, Wartung erledigt) liegt in HA (frontend user data 'wartung_karte').
// Konfiguration (optional): title, batterie_grenze (20), tot_tage (7), auto_tage (180), sauger ('p70_pro_ultra'), wartung: [{ name, icon, tage }]
(() => {
  const TAG = 'wartung-card';
  if (customElements.get(TAG)) return;
  const G = '#30d158', Y = '#ffd60a', R = '#ff453a', B = '#0a84ff';
  const CSS = `
    :host { display:block; }
    ha-card { padding:4px 14px 12px; }
    .hd { display:flex; align-items:center; gap:10px; padding:6px 2px 4px; }
    .tt { flex:1; min-width:0; font-size:var(--ha-card-header-font-size, 24px); font-weight:400; letter-spacing:-.012em; line-height:48px; color:var(--ha-card-header-color, var(--primary-text-color)); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
    .kb { flex:none; display:flex; align-items:center; gap:6px; height:30px; padding:0 12px 0 10px; border:0; border-radius:15px; background:rgba(118,118,128,.24); color:var(--primary-text-color); font:inherit; font-size:13px; line-height:1; cursor:pointer; -webkit-tap-highlight-color:transparent; }
    .kb ha-icon { --mdc-icon-size:16px; display:flex; }
    .kb.run ha-icon { animation:wkr 1s linear infinite; } @keyframes wkr { to { transform:rotate(360deg); } }
    .sum { display:flex; gap:6px; margin-bottom:8px; }
    .sum div { flex:1; min-width:0; background:rgba(118,118,128,.14); border-radius:10px; padding:6px 9px; font-size:11px; color:var(--secondary-text-color); }
    .sum b { display:block; font-size:17px; font-weight:500; color:var(--primary-text-color); }
    .g { background:rgba(118,118,128,.12); border-radius:var(--kasten-rundung,18px); padding:0 10px; margin-bottom:6px; }
    .gh { display:flex; align-items:center; gap:10px; min-height:40px; font-size:14px; cursor:pointer; user-select:none; -webkit-tap-highlight-color:transparent; }
    .gh > ha-icon { --mdc-icon-size:20px; display:flex; flex:none; }
    .gh .k { flex:1; min-width:0; color:var(--primary-text-color); }
    .gh .k small { display:block; font-size:11px; color:var(--secondary-text-color); }
    .z { flex:none; box-sizing:border-box; height:22px; display:inline-flex; align-items:center; font-size:12px; line-height:1; padding:0 9px; border-radius:11px; background:rgba(118,118,128,.3); color:var(--primary-text-color); white-space:nowrap; }
    .z.r { background:rgba(255,69,58,.2); color:${R}; } .z.y { background:rgba(255,214,10,.18); color:${Y}; } .z.g { background:rgba(48,209,88,.18); color:${G}; }
    .pm { --mdc-icon-size:16px; color:var(--secondary-text-color); display:flex; }
    .bd { display:none; padding-bottom:4px; } .g.open .bd { display:block; }
    .it { display:flex; flex-wrap:wrap; align-items:center; gap:6px 8px; padding:7px 0; border-top:.5px solid rgba(255,255,255,.08); font-size:13px; line-height:1.3; color:var(--primary-text-color); }
    .it .n { flex:1 1 170px; min-width:0; overflow-wrap:anywhere; }
    .it .bs { margin-left:auto; }
    .it .n small { display:block; font-size:11px; color:var(--secondary-text-color); }
    .it .bs { flex:none; display:flex; gap:5px; flex-wrap:wrap; justify-content:flex-end; }
    .b { flex:none; margin:0; box-sizing:border-box; height:28px; min-width:28px; display:inline-flex; align-items:center; justify-content:center; border:0; font:inherit; font-size:12px; line-height:1; padding:0 11px; border-radius:14px; background:rgba(118,118,128,.28); color:var(--primary-text-color); cursor:pointer; white-space:nowrap; -webkit-tap-highlight-color:transparent; }
    .b.r { background:rgba(255,69,58,.2); color:${R}; } .b.g { background:rgba(48,209,88,.2); color:${G}; }
    .b.ask { background:${R}; color:#fff; } .b.busy { opacity:.5; pointer-events:none; }
    .mehr { display:block; width:100%; text-align:center; border:0; background:none; font:inherit; font-size:12px; color:var(--secondary-text-color); padding:6px 0 2px; cursor:pointer; }
    .leer { display:flex; align-items:center; gap:6px; font-size:12px; color:var(--secondary-text-color); padding:6px 0 8px; border-top:.5px solid rgba(255,255,255,.08); }
    .leer ha-icon, .okh { --mdc-icon-size:18px; color:${G}; display:flex; flex:none; } .leer ha-icon { --mdc-icon-size:15px; }
    .bar { height:5px; border-radius:3px; background:rgba(118,118,128,.3); overflow:hidden; margin-top:4px; max-width:160px; }
    .bar i { display:block; height:100%; border-radius:3px; }
    .ft { display:flex; justify-content:space-between; gap:8px; flex-wrap:wrap; font-size:11px; color:var(--secondary-text-color); margin-top:6px; }
    .pop { position:fixed; inset:0; z-index:20; background:rgba(0,0,0,.55); display:flex; align-items:center; justify-content:center; padding:20px; }
    .pop > div { width:100%; max-width:380px; background:#2c2c2e; border-radius:16px; padding:16px; box-shadow:0 10px 30px rgba(0,0,0,.5); }
    .pop b { display:flex; align-items:center; gap:8px; font-size:15px; font-weight:500; color:${R}; }
    .pop b ha-icon { --mdc-icon-size:20px; display:flex; }
    .pop p { font-size:13px; line-height:1.45; color:#f2f2f7; margin:10px 0 14px; overflow-wrap:anywhere; }
    .pop .pb { display:flex; justify-content:flex-end; align-items:center; gap:8px; }
    .fm { display:flex; flex-direction:column; }
    .fm label { font-size:11px; color:#aeaeb2; margin:10px 0 4px; }
    .fm input { font:inherit; font-size:14px; color:#f2f2f7; background:rgba(118,118,128,.24); border:0; border-radius:8px; padding:9px 10px; outline:none; color-scheme:dark; width:100%; box-sizing:border-box; }
    .fm input:focus { box-shadow:0 0 0 1.5px #0a84ff; }
    .fm .sg { display:flex; padding:2px; border-radius:9px; background:rgba(118,118,128,.24); }
    .fm .sg button { flex:1; border:0; background:none; font:inherit; font-size:12px; padding:6px 0; border-radius:7px; color:#aeaeb2; cursor:pointer; }
    .fm .sg button.on { background:var(--auswahl-pille,rgba(255,255,255,.2)); color:#fff; }
    .fm #ft { margin-top:6px; }
    .fm .fe { font-size:12px; color:${R}; min-height:16px; margin:8px 0 6px; }
    .msg { font-size:12px; color:var(--secondary-text-color); padding:8px 2px; }
  `;
  const esc = (s) => String(s == null ? '' : s).replace(/[<>&"]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' }[c]));
  const hm = (d) => String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
  const tage = (ms) => Math.floor(ms / 86400000);
  const seit = (t) => { if (!t) return ''; const m = Math.round((Date.now() - t) / 60000); return m < 60 ? `seit ${m} Min.` : m < 1440 ? `seit ${Math.round(m / 60)} Std.` : `seit ${Math.round(m / 1440)} Tagen`; };
  const datum = (t) => { const d = new Date(t); return `${d.getDate()}.${d.getMonth() + 1}.${String(d.getFullYear()).slice(2)}`; };
  const hash = (s) => { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); };
  const KEY = 'wartung_karte';
  // v1.2: Akkus, die nur geladen und nie gewechselt werden (Solarbank, Auto, Handys/Tablets/Uhren, USV, Sauger, Toniebox, Lautsprecher), zaehlen nicht
  const DEF = { title: 'Wartung & Aufräumen', batterie_ohne: 'solarbank|_sb_|enyaq|iphone|ipad|watch|ups_|p70_|toniebox|sonos', batterie_grenze: 20, tot_tage: 7, auto_tage: 180, sauger: 'p70_pro_ultra',
    wartung: [{ name: 'Sauna-Ofen reinigen und vorbereiten', icon: 'mdi:fireplace', nach: 'binary_sensor.sauna_heizt', ruhe_min: 120 },
      { name: 'Rauchmelder testen', icon: 'phu:smoke-detector', tage: 182 },
      { name: 'Luftbefeuchter Wohnen entkalken', icon: 'mdi:air-humidifier', tage: 91 },
      { name: 'Luftbefeuchter Schlafen entkalken', icon: 'mdi:air-humidifier', tage: 91 }] };
  const SAUGER = [['main_brush', 'Hauptbürste', 'mdi:brush'], ['side_brush', 'Seitenbürste', 'mdi:fan'], ['filter', 'Filter', 'mdi:air-filter'], ['sensor_dirty', 'Sensoren reinigen', 'mdi:leak', 'sensor'], ['wheel_dirty', 'Räder reinigen', 'mdi:tire', 'wheel']];
  class W extends HTMLElement {
    setConfig(c) { this._c = Object.assign({}, DEF, c || {}); this._open = this._open || {}; this._more = this._more || {}; this._ask = {}; }
    getCardSize() { return 8; }
    getGridOptions() { return { columns: 12, rows: 'auto' }; }
    set hass(h) { const first = !this._h; this._h = h; if (first) { this._draw(); setTimeout(() => this._scan(), 1500); } else if (this._d) this._live(); }
    // v1.6: beim Oeffnen der Ansicht neu suchen, wenn die letzte Suche aelter als 2 Min. ist (Aenderungen ausserhalb der Karte sofort sichtbar)
    connectedCallback() { clearInterval(this._iv); this._iv = setInterval(() => this._scan(), 30 * 60000); if (this._h && this._t && Date.now() - this._t > 120000) this._scan(); }
    disconnectedCallback() { clearInterval(this._iv); }
    // ---- Merkliste in HA (pro Benutzer) ----
    async _ld() { try { const r = await this._h.callWS({ type: 'frontend/get_user_data', key: KEY }); this._m = (r && r.value) || {}; } catch (e) { this._m = this._m || {}; } ['ign', 'bat', 'wart'].forEach((k) => { this._m[k] = this._m[k] || {}; }); if (!Array.isArray(this._m.auf)) this._m.auf = []; }
    async _sv() { try { await this._h.callWS({ type: 'frontend/set_user_data', key: KEY, value: this._m }); } catch (e) {} }
    _ign(k) { return !!(this._m && this._m.ign[k]); }
    // ---- Suche ----
    async _scan() {
      const H = this._h; if (!H || this._busy) return;
      if (!(H.user && H.user.is_admin)) { this._d = null; this._err = 'Nur für Admins'; this._draw(); return; }
      this._busy = true; this._draw();
      try {
        await this._ld();
        const ws = (m) => H.callWS(m).catch(() => null);
        const [ER, DR, CE, TR, LOG, RES, DBL] = await Promise.all([ws({ type: 'config/entity_registry/list' }), ws({ type: 'config/device_registry/list' }), ws({ type: 'config_entries/get' }),
          ws({ type: 'trace/list', domain: 'automation' }), ws({ type: 'system_log/list' }), ws({ type: 'lovelace/resources' }), ws({ type: 'lovelace/dashboards/list' })]);
        // Dashboards (Text fuer Helfer-/Ressourcen-Pruefung)
        const ups = [null].concat((DBL || []).map((d) => d.url_path));
        const cfgs = await Promise.all(ups.map((u) => ws({ type: 'lovelace/config', url_path: u })));
        this._dash = cfgs.filter(Boolean).map((c) => JSON.stringify(c)).join('\n');
        this._d = { ER: ER || [], DR: DR || [], CE: CE || [], TR: TR || [], LOG: LOG || [], RES: RES || [] };
        await this._helfer();
        this._t = Date.now(); this._err = '';
      } catch (e) { this._err = (e && e.message) || String(e); }
      this._busy = false; this._draw();
    }
    // ungenutzte Helfer: nicht in Automation/Skript/Szene (search/related), nicht in einem Dashboard, seit 30 Tagen unveraendert
    async _helfer() {
      const H = this._h, D = this._d, out = [], DOM = ['input_boolean', 'input_number', 'input_text', 'input_select', 'input_datetime', 'input_button', 'counter', 'timer'];
      const cand = D.ER.filter((e) => DOM.includes(e.entity_id.split('.')[0]) && e.platform === e.entity_id.split('.')[0] && !e.disabled_by)
        .filter((e) => { const s = H.states[e.entity_id]; return s && Date.now() - Date.parse(s.last_changed) > 30 * 86400000 && !this._dash.includes(e.entity_id) && !this._ign('h:' + e.entity_id); });
      for (let i = 0; i < cand.length; i += 15) {
        const part = cand.slice(i, i + 15);
        const rs = await Promise.all(part.map((e) => H.callWS({ type: 'search/related', item_type: 'entity', item_id: e.entity_id }).catch(() => ({ fehler: 1 }))));
        rs.forEach((r, k) => { if (r && !r.fehler && !['automation', 'script', 'scene', 'group'].some((x) => (r[x] || []).length)) out.push(part[k]); });
      }
      D.HELF = out;
    }
    // ---- Auswertung ----
    // v3.33: echtes Ende eines Ereignisses (letzter Wechsel on -> off der letzten 30 Tage); undefined = wird noch geladen, null = keins gefunden
    _ende(id, e) {
      const c = this._endC || (this._endC = {}), k = e.state + '|' + e.last_changed;
      if (c[id] && c[id].k === k) return c[id].v;
      if (!(this._endB || (this._endB = {}))[id]) { this._endB[id] = true;
        this._h.callWS({ type: 'history/history_during_period', start_time: new Date(Date.now() - 30 * 864e5).toISOString(), entity_ids: [id], minimal_response: true, no_attributes: true, significant_changes_only: false })
          .then((r) => { const L = ((r && r[id]) || []).map((x) => [x.s != null ? x.s : x.state, x.lc != null ? x.lc * 1000 : x.lu != null ? x.lu * 1000 : Date.parse(x.last_changed || x.last_updated)]).filter((x) => x[0] === 'on' || x[0] === 'off');
            let v = null; for (let i = 1; i < L.length; i++) if (L[i - 1][0] === 'on' && L[i][0] === 'off') v = L[i][1];
            c[id] = { k, v }; })
          .catch(() => { c[id] = { k, v: null }; })
          .finally(() => { this._endB[id] = false; this._draw(); });
      }
      return c[id] ? c[id].v : undefined;
    }
    _eval() {
      const H = this._h, C = this._c, D = this._d, S = H.states, now = Date.now(), Gr = [];
      const st = (id) => S[id];
      const nm = (id) => { const s = st(id); return (s && s.attributes.friendly_name) || id; };
      const ERi = {}; D.ER.forEach((e) => { ERi[e.entity_id] = e; });
      const CEi = {}; D.CE.forEach((c) => { CEi[c.entry_id] = c; });
      const DRi = {}; D.DR.forEach((d) => { DRi[d.id] = d; });
      // 1 Batterien
      { const gr = +C.batterie_grenze, it = [];
        Object.values(S).forEach((s) => { const a = s.attributes || {}, dom = s.entity_id.split('.')[0];
          let low = false, v = NaN;
          if (dom === 'sensor' && a.device_class === 'battery' && a.unit_of_measurement === '%') { v = parseFloat(s.state); low = !isNaN(v) && v < gr; }
          if (dom === 'binary_sensor' && a.device_class === 'battery') low = s.state === 'on';
          if (!low) return; if (C.batterie_ohne && new RegExp(C.batterie_ohne, 'i').test(s.entity_id)) return; const k = 'b:' + s.entity_id, w = this._m.bat[s.entity_id];
          if (w && now - w.t < 3 * 86400000) return;
          const dv = ERi[s.entity_id] && DRi[ERi[s.entity_id].device_id], name = (dv && (dv.name_by_user || dv.name)) || nm(s.entity_id).replace(/ ?(Batterie|Battery|Akku)( level)?$/i, '');
          it.push({ k, v, rot: isNaN(v) || v < 10, n: name, sub: (isNaN(v) ? 'Batterie schwach' : `${Math.round(v)} %`) + (w ? ` · zuletzt gewechselt ${datum(w.t)}` : ''), bar: isNaN(v) ? null : v,
            bs: [['Gewechselt', 'bat', s.entity_id, '']] }); });
        it.sort((a, b) => (isNaN(a.v) ? -1 : a.v) - (isNaN(b.v) ? -1 : b.v));
        Gr.push({ id: 'bat', ic: 'mdi:battery-alert-variant-outline', t: 'Batterien', sub: `unter ${gr} %`, it, z: it.length ? `${it.length} schwach` : '', zc: it.some((x) => x.rot) ? 'r' : 'y' }); }
      // 2 Updates
      { const it = [];
        Object.values(S).filter((s) => s.entity_id.startsWith('update.') && s.state === 'on').forEach((s) => { const a = s.attributes, k = 'u:' + s.entity_id + ':' + a.latest_version;
          if (this._ign(k)) return; const sys = /home_assistant_core|home_assistant_operating_system|operating_system|supervisor/.test(s.entity_id);
          const prog = a.in_progress ? (typeof a.update_percentage === 'number' ? ` · läuft ${a.update_percentage} %` : ' · läuft …') : '';
          it.push({ k, n: (a.title || nm(s.entity_id)).replace(/ (Firmware|Update)$/i, '') + ` ${a.latest_version || ''}`, sub: `installiert ${a.installed_version || '–'}${prog}`,
            bs: a.in_progress ? [] : (sys ? [['Mit Sicherung', 'upd_b', s.entity_id, 'g'], ['Ohne', 'upd', s.entity_id, '']] : [['Installieren', 'upd', s.entity_id, 'g']]).concat([['Überspringen', 'skip', s.entity_id, '']]) }); });
        Gr.push({ id: 'upd', ic: 'mdi:download-circle-outline', t: 'Updates', sub: 'Sicherung nur bei Home Assistant selbst (auf Nachfrage)', it, z: it.length ? String(it.length) : '', zc: 'y' }); }
      // 3 Geraete-Gesundheit: Geraete, deren Entitaeten alle nicht erreichbar sind; Integrationen mit Fehler
      const offDev = new Set();
      { const it = [], per = {};
        D.ER.forEach((e) => { if (!e.device_id || e.disabled_by || e.hidden_by) return; const s = st(e.entity_id); if (!s) return; (per[e.device_id] = per[e.device_id] || []).push(s); });
        Object.entries(per).forEach(([did, L]) => { const dv = DRi[did]; if (!dv || dv.disabled_by) return; if (!L.every((s) => s.state === 'unavailable')) return;
          offDev.add(did); const t = Math.max(...L.map((s) => Date.parse(s.last_changed))), k = 'd:' + did; if (this._ign(k)) return;
          const ce = CEi[(dv.config_entries || [])[0]]; it.push({ k, o: t, n: dv.name_by_user || dv.name || 'Gerät', sub: `${ce ? ce.title || ce.domain : ''} · nicht erreichbar ${seit(t)}`, rot: now - t < 2 * 86400000,
            bs: (ce ? [['Integration öffnen', 'nav', `/config/integrations/integration/${ce.domain}`, '']] : [['Gerät öffnen', 'nav', `/config/devices/device/${did}`, '']]).concat([['Ausblenden', 'ign', k, '']]) }); });
        it.sort((a, b) => b.o - a.o);
        const ie = D.CE.filter((c) => !c.disabled_by && ['setup_error', 'setup_retry', 'failed_unload', 'migration_error'].includes(c.state)).filter((c) => !this._ign('c:' + c.entry_id))
          .map((c) => ({ k: 'c:' + c.entry_id, rot: true, n: `Integration ${c.title || c.domain}`, sub: { setup_error: 'Start fehlgeschlagen', setup_retry: 'versucht es erneut', failed_unload: 'hängt', migration_error: 'Umstellung fehlgeschlagen' }[c.state] + (c.reason ? ` · ${c.reason}` : ''),
            bs: [['Neu laden', 'reload', c.entry_id, 'g'], ['Ansehen', 'nav', `/config/integrations/integration/${c.domain}`, ''], ['Ausblenden', 'ign', 'c:' + c.entry_id, '']] }));
        const all = ie.concat(it);
        Gr.push({ id: 'dev', ic: 'mdi:access-point-network-off', t: 'Geräte-Gesundheit', sub: 'Geräte offline, Integrationen mit Fehler', it: all, z: all.length ? `${all.length}` : '', zc: ie.length || it.some((x) => x.rot) ? 'r' : 'y' }); }
      // 4 Automationen: Fehler (48 h) und alte ausgeschaltete
      { const it = [], byId = {}; Object.values(S).filter((s) => s.entity_id.startsWith('automation.')).forEach((s) => { if (s.attributes.id) byId[s.attributes.id] = s; });
        const last = {}; (D.TR || []).forEach((t) => { const ts = Date.parse((t.timestamp && t.timestamp.start) || 0); if (!last[t.item_id] || ts > last[t.item_id].ts) last[t.item_id] = { ts, t }; });
        Object.entries(last).forEach(([id, { ts, t }]) => { if (t.script_execution !== 'error' && t.state !== 'error' && !t.error) return; if (now - ts > 48 * 3600000) return;
          const s = byId[id], k = 'ae:' + id + ':' + ts; if (this._ign(k)) return;
          it.push({ k, rot: true, n: s ? nm(s.entity_id) : id, sub: `letzter Lauf mit Fehler · ${new Date(ts).toDateString() === new Date().toDateString() ? 'heute' : datum(ts)} ${hm(new Date(ts))}${t.error ? ' · ' + String(t.error).slice(0, 80) : ''}`,
            bs: [['Ansehen', 'nav', `/config/automation/trace/${id}`, ''], ['Ausblenden', 'ign', k, '']] }); });
        const alt = +C.auto_tage * 86400000;
        Object.values(S).filter((s) => s.entity_id.startsWith('automation.') && s.state === 'off').forEach((s) => { const lt = s.attributes.last_triggered ? Date.parse(s.attributes.last_triggered) : 0, k = 'ao:' + s.entity_id;
          if (lt && now - lt < alt) return; if (this._ign(k)) return;
          it.push({ k, n: nm(s.entity_id), sub: `aus · ${lt ? 'zuletzt gelaufen ' + datum(lt) + ` (vor ${tage(now - lt)} Tagen)` : 'nie gelaufen'}`,
            bs: [['Behalten', 'ign', k, ''], ['Löschen', 'del_auto', s.attributes.id || '', 'r']].filter((b) => b[2]) }); });
        const fe = it.filter((x) => x.rot).length;
        Gr.push({ id: 'auto', ic: 'mdi:robot-outline', t: 'Automationen', sub: `Fehler der letzten 48 Std. · aus und älter als ${C.auto_tage} Tage`, it, z: fe ? `${fe} Fehler` : it.length ? String(it.length) : '', zc: fe ? 'r' : '' }); }
      // 5 Tote Entitaeten
      { const it = [], gr = +C.tot_tage * 86400000;
        D.ER.forEach((e) => { if (e.disabled_by) return; const s = st(e.entity_id); if (!s) return;
          if (s.attributes.restored) { const k = 't:' + e.entity_id; if (this._ign(k)) return;
            it.push({ k, o: 1e15, n: nm(e.entity_id), sub: `${e.entity_id} · wird von keiner Integration mehr geliefert`, bs: [['Ausblenden', 'ign', k, ''], ['Löschen', 'del_ent', e.entity_id, 'r']] }); return; }
          if (s.state !== 'unavailable' || e.hidden_by || (e.device_id && offDev.has(e.device_id))) return;
          const t = Date.parse(s.last_changed); if (now - t < gr) return; const k = 't:' + e.entity_id; if (this._ign(k)) return;
          it.push({ k, o: now - t, n: nm(e.entity_id), sub: `${e.entity_id} · nicht verfügbar ${seit(t)}`, bs: [['Verstecken', 'hide', e.entity_id, ''], ['Ausblenden', 'ign', k, '']] }); });
        it.sort((a, b) => b.o - a.o);
        Gr.push({ id: 'tot', ic: 'mdi:ghost-outline', t: 'Tote Entitäten', sub: `verwaist oder länger als ${C.tot_tage} Tage nicht verfügbar`, it, z: it.length ? String(it.length) : '', zc: '' }); }
      // 6 Ungenutzte Helfer
      { const it = (D.HELF || []).filter((e) => !this._ign('h:' + e.entity_id)).map((e) => { const s = st(e.entity_id);
          return { k: 'h:' + e.entity_id, n: nm(e.entity_id), sub: `${e.entity_id} · nirgends verwendet · unverändert ${seit(s && Date.parse(s.last_changed))}`, bs: [['Behalten', 'ign', 'h:' + e.entity_id, ''], ['Löschen', 'del_helf', e.entity_id, 'r']] }; });
        Gr.push({ id: 'helf', ic: 'mdi:toggle-switch-off-outline', t: 'Ungenutzte Helfer', sub: 'nicht in Automationen, Skripten, Szenen, Dashboards (Vorlagen nicht geprüft)', it, z: it.length ? String(it.length) : '', zc: '' }); }
      // 7 Log – v1.7: jede Meldung eingestuft (Handeln / Prüfen / Harmlos) mit Erklärung in Klartext; harmlose zusammengefasst
      { const L = (D.LOG || []).filter((x) => ['ERROR', 'CRITICAL', 'WARNING'].includes(x.level)), it = [];
        const KL = [
          [/cannot be converted to the unit of previously compiled|developer_statistics/i, 'h', 'Langzeit-Statistik wird nicht mehr aufgezeichnet – dem Sensor fehlt die Einheit (z. B. kWh). Betrifft Energie-Auswertungen.'],
          [/hass-fontawesome/i, 'h', 'fontawesome wird nicht mehr gebraucht (Sauna-Symbol und Pollen-Symbole seit 03.12.2026 ohne) – kann deinstalliert werden.'],
          [/taking over 10 seconds|is too large .* skipping/i, 'o', 'Nur ein Hinweis (Start dauerte etwas länger bzw. Datei zu groß für ein Prüf-Tool) – kein Fehler.'],
          [/repository has been removed|no longer maintained|deprecated by the owner/i, 'h', 'Erweiterung wird nicht mehr gepflegt – im Marketplace deinstallieren (vorher prüfen, ob eine Karte sie noch nutzt).'],
          [/Referenced entities .* missing|not currently available/i, 'p', 'Eine Automation oder ein Skript nutzt eine Entität, die es nicht (mehr) gibt.'],
          [/Units of measurement do not match/i, 'p', 'Summen-Sensor mischt verschiedene Einheiten (z. B. W und kW) – Ergebnis kann falsch sein.'],
          [/not a valid unit for the device class|impossible considering device class/i, 'p', 'Helfer falsch eingestellt (Geräteklasse passt nicht zur Einheit) – läuft, aber Statistik/Anzeige kann falsch sein.'],
          [/MAX_TOKENS/i, 'p', 'KI-Antwort wurde abgeschnitten – maximale Antwortlänge in der Automation erhöhen.'],
          [/Integration '[^']+' not found|Unable to get manifest/i, 'p', 'Etwas (meist eine Karte) verweist noch auf eine entfernte Integration.'],
          [/Please report it to the author|custom integration|does not generate unique IDs|blocking call|create a bug report|please consider/i, 'o', 'Fehler in der Integration selbst – Sache des Entwicklers, kein Handlungsbedarf.'],
          [/deprecated|will be removed|will stop working/i, 'p', 'Funktioniert noch, muss aber vor einem späteren HA-Update angepasst werden.'],
          [/high demand|\b503\b|UNAVAILABLE|overloaded/i, 'o', 'Dienst war kurz überlastet (z. B. KI) – erledigt sich von selbst.'],
          [/Already running/i, 'o', 'Automation wurde ausgelöst, während sie noch lief – normal.'],
          [/not strictly increasing/i, 'o', 'Zähler ist minimal zurückgesprungen – harmlos.'],
          [/Template variable warning/i, 'o', 'Vorlage bekam unvollständige Daten (oft weil ein Gerät offline war).'],
          [/does not support device removal/i, 'o', 'Löschversuch eines Geräts, den die Integration nicht erlaubt.'],
          [/Connect call failed|Failed to connect|Can't connect|Cannot connect|Connection lost|re-established|No transport|timed out|Timeout|not online|is unavailable|Server disconnected|Could not fetch|TimeoutError/i, 'o', 'Gerät oder Dienst war kurz nicht erreichbar – erledigt sich meist selbst (bei sehr vielen Meldungen Gerät prüfen).'],
          [/demuxing|Timestamp discontinuity|ufrag|stream worker/i, 'o', 'Kamera-Stream kurz gestört – harmlos.'],
          [/closing transport|closed by peer|sendfile|Unhandled exception|invalid state|Error handling request/i, 'o', 'Verbindung vom Browser/Gerät beendet (z. B. Seite gewechselt) – harmlos.'],
          [/Waiting for integrations to complete setup|transaction (is active|held)|redirected to HTTPS|Detected unregistered entity/i, 'o', 'Nur ein Hinweis, kein Fehler.'],
        ];
        const STU = { h: ['Handeln', R], p: ['Prüfen', Y], o: ['Harmlos', 'var(--secondary-text-color)'] };
        L.forEach((x) => { const msgs = Array.isArray(x.message) ? x.message : [x.message || ''], msg = msgs[0] || '', k = 'l:' + hash((x.name || '') + msg.slice(0, 120)); if (this._ign(k)) return;
          const m = /(?:homeassistant\.components|custom_components)\.([a-z0-9_]+)/.exec(x.name || '') || /(?:components|custom_components)\/([a-z0-9_]+)\//.exec((x.source || [''])[0] || '');
          const ALLG = ['system_log', 'logger', 'frontend', 'websocket_api', 'http', 'homeassistant', 'api', 'auth', 'onboarding', 'lovelace', 'template', 'automation', 'script'];
          const dom = m && !ALLG.includes(m[1]) && D.CE.some((c) => c.domain === m[1]) ? m[1] : '';
          const txt = msgs.join(' ') + ' ' + (x.exception || '').slice(-400), browser = /^frontend\./.test(x.name || '') || (m && m[1] === 'system_log');
          let [, stufe, erk] = KL.find(([re]) => re.test(txt)) || [null, browser ? 'o' : 'p', browser ? 'Fehler im Browser (Karte/Kamera) – nur relevant, wenn etwas sichtbar nicht funktioniert.' : 'Unbekannte Meldung – einmal ansehen.'];
          // v3.29: Einheiten-Meldung nur beim Start (Sensor hat inzwischen wieder seine Einheit) -> harmlos
          if (/cannot be converted to the unit of previously compiled/i.test(txt)) { const ids = [...new Set((txt.match(/sensor\.[a-z0-9_]+/g) || []))];
            if (ids.length && ids.every((e) => st(e) && st(e).attributes.unit_of_measurement)) { stufe = 'o'; erk = 'Trat nur beim Start auf – die Einheit ist inzwischen wieder da, die Statistik läuft weiter.'; } }
          if (stufe === 'o' && (x.count || 1) >= 100) { stufe = 'p'; erk += ` Hier aber sehr häufig (${x.count}×).`; }
          const bs = [['Ignorieren', 'ign', k, '']];
          if (dom) bs.unshift(['Ursache', 'nav', `/config/integrations/integration/${dom}`, '']); else bs.unshift(['Im Log', 'nav', `/config/logs?filter=${encodeURIComponent(msg.slice(0, 40) || x.name || '')}`, '']);
          const herk = browser ? 'Browser / Karten' : (m && m[1]) || x.name || '';
          it.push({ k, st: stufe, o: ({ h: 2e6, p: 1e6, o: 0 })[stufe] + (x.count || 1), rot: stufe === 'h', gelb: stufe === 'p', n: msg.slice(0, 140) || x.name,
            sub: `${STU[stufe][0]} · ${erk} · ${x.count || 1}× · ${herk} · zuletzt ${hm(new Date((x.timestamp || 0) * 1000))}`, bs }); });
        it.sort((a, b) => b.o - a.o);
        // harmlose standardmaessig zusammengefasst (Taste zeigt sie)
        const harm = it.filter((x) => x.st === 'o'), rest = it.filter((x) => x.st !== 'o'), zeig = this._more['log_o'] ? it : rest;
        if (harm.length && !this._more['log_o']) zeig.push({ k: 'log_o', n: `${harm.length} harmlose Meldungen`, sub: 'Verbindungsabbrüche, Hinweise, Entwickler-Sachen – kein Handlungsbedarf', bs: [['Anzeigen', 'zeig', 'log_o', '']] });
        const nh = it.filter((x) => x.st === 'h').length, np = it.filter((x) => x.st === 'p').length;
        Gr.push({ id: 'log', ic: 'mdi:text-box-search-outline', t: 'Log', sub: 'Fehler und Warnungen seit dem letzten Neustart', it: zeig, z: nh ? `${nh} handeln` : np ? `${np} prüfen` : harm.length ? 'nur harmlos' : '', zc: nh ? 'r' : np ? 'y' : 'g', kopf: it.length ? [['Log leeren', 'log_clear', '', '']] : [] }); }
      // 8 Wartungsplan
      { const it = [], p = C.sauger;
        if (p) SAUGER.forEach(([k0, n, ic, rk]) => { const l = st(`sensor.${p}_${k0}_left`), tl = st(`sensor.${p}_${k0}_time_left`); if (!l) return; const v = parseFloat(l.state); if (isNaN(v)) return;
          const h = tl ? parseFloat(tl.state) : NaN, btn = `button.${p}_reset_${rk || k0}`;
          it.push({ k: 'w:' + k0, o: v, rot: v < 5, gelb: v < 15, n: `Saugroboter · ${n}`, sub: `${Math.round(v)} % übrig${!isNaN(h) ? ` · ca. ${h >= 48 ? Math.round(h / 24) + ' Tage' : Math.round(h) + ' Std.'}` : ''}`, bar: v,
            bs: st(btn) ? [['Erneuert', 'press', btn, v < 15 ? 'g' : '']] : [] }); });
        // v1.1: Aufgaben nach einem Ereignis (z. B. nach jeder Sauna): faellig, sobald das Ereignis vorbei ist (Entitaet seit ruhe_min aus) und danach noch nicht erledigt
        (C.wartung || []).filter((w) => w.nach).forEach((w) => { const e = st(w.nach); if (!e) return; const last = this._m.wart[w.name], ende0 = e.state === 'off' ? this._ende(w.nach, e) : null, ende = ende0 || 0;
          const vorbei = e.state === 'off' && !!ende0 && now - ende >= (+w.ruhe_min || 60) * 60000, faellig = vorbei && (!last || last.t < ende);
          const D0 = new Date(ende), wann = (D0.toDateString() === new Date().toDateString() ? 'heute' : D0.toDateString() === new Date(now - 864e5).toDateString() ? 'gestern' : datum(ende)) + ' ' + hm(D0);
          it.push({ k: 'w:' + w.name, o: faellig ? -2 : 1000, rot: false, gelb: faellig, n: w.name,
            sub: e.state === 'on' ? 'Sauna läuft gerade' : faellig ? `fällig · Sauna beendet ${wann}` : last ? `erledigt ${datum(last.t)} ${hm(new Date(last.t))}` : ende0 === undefined ? 'letzte Sauna wird gesucht …' : 'nach der nächsten Sauna',
            bs: faellig ? [['Erledigt', 'wart', w.name, 'g']] : [] }); });
        // v3.31: eigene Aufgaben aus dem Formular (in HA gespeichert) – Schluessel 'a:<id>', mit Stift zum Bearbeiten
        (C.wartung || []).filter((w) => !w.nach).concat((this._m.auf || []).map((a) => ({ name: a.name, tage: a.tage, eigen: a.id }))).forEach((w) => { const wk = w.eigen ? 'a:' + w.eigen : w.name, last = this._m.wart[wk], due = last ? last.t + (+w.tage || 365) * 86400000 : 0, d = tage(due - now);
          it.push({ k: 'w:' + wk, o: last ? (d / (+w.tage || 365)) * 100 : -1, rot: !last || d < 0, gelb: d < 14, n: w.name,
            sub: last ? `${w.eigen ? 'eigene Aufgabe · ' : ''}zuletzt ${datum(last.t)} · ${d < 0 ? `seit ${-d} Tagen fällig` : d === 0 ? 'heute fällig' : `fällig in ${d} Tagen`}` : `${w.eigen ? 'eigene Aufgabe · ' : ''}noch nie erledigt · alle ${w.tage} Tage`, bs: [['Erledigt', 'wart', wk, d < 14 ? 'g' : '']].concat(w.eigen ? [['✎', 'form', w.eigen, '']] : []) }); });
        it.sort((a, b) => a.o - b.o); const fa = it.filter((x) => x.gelb || x.rot).length;
        Gr.push({ id: 'wart', ic: 'mdi:wrench-clock', t: 'Wartungsplan', sub: 'Verschleißteile und regelmäßige Aufgaben', it, z: fa ? `${fa} fällig` : 'ok', zc: it.some((x) => x.rot) ? 'r' : fa ? 'y' : 'g', immer: true, kopf: [['+ Aufgabe', 'form', '', 'g']] }); }
      // 9 Ressourcen & Datenbank
      { const it = [], used = new Set((this._dash.match(/custom:[a-z0-9-]+/g) || []).map((x) => x.slice(7)));
        (D.RES || []).forEach((r) => { const u = String(r.url || ''); if (u.startsWith('data:') || !/\/(community|hacsfiles)\//.test(u)) return;
          const f = u.split('?')[0].split('/').pop().replace(/\.js$/, '').toLowerCase(), base = f.replace(/^(lovelace-|ha-)/, '').replace(/-card$/, '');
          const tok = base.split(/[-_.]/).filter((x) => x.length > 2 && !['card', 'lovelace', 'custom', 'entity', 'row'].includes(x));
          const hit = [...used].some((t) => t === f || t.includes(base) || tok.some((x) => t.includes(x))); if (hit) return;
          const k = 'r:' + r.id; if (this._ign(k)) return;
          it.push({ k, n: f + '.js', sub: 'wird geladen, aber in keinem Dashboard gefunden · danach im Marketplace deinstallieren', bs: [['Behalten', 'ign', k, ''], ['Entfernen', 'del_res', r.id, 'r']] }); });
        Gr.push({ id: 'res', ic: 'mdi:package-variant', t: 'Ressourcen & Datenbank', sub: 'ungenutzte Karten-Dateien · Datenbank verdichten', it, z: it.length ? String(it.length) : '', zc: '', kopf: [['Datenbank verdichten', 'repack', '', '']] }); }
      return Gr;
    }
    // ---- Darstellung ----
    _draw() {
      if (!this._c) return;
      const r = this.shadowRoot || this.attachShadow({ mode: 'open' });
      if (!r.querySelector('ha-card')) { r.innerHTML = `<style>${CSS}</style><ha-card><div class="hd"><span class="tt"></span><button class="kb" data-scan="1"><ha-icon icon="mdi:magnify"></ha-icon><span>Suchen</span></button></div><div class="bo"></div></ha-card>`;
        r.addEventListener('click', (e) => this._click(e)); }
      r.querySelector('.tt').textContent = this._c.title || '';
      const kb = r.querySelector('.kb'); kb.classList.toggle('run', !!this._busy); kb.querySelector('span').textContent = this._busy ? 'sucht …' : 'Suchen'; kb.querySelector('ha-icon').setAttribute('icon', this._busy ? 'mdi:loading' : 'mdi:magnify');
      const bo = r.querySelector('.bo');
      if (this._err && !this._d) { bo.innerHTML = `<div class="msg">${esc(this._err)}</div>`; return; }
      if (!this._d) { bo.innerHTML = '<div class="msg">Suche läuft …</div>'; return; }
      let Gr; try { Gr = this._eval(); } catch (e) { bo.innerHTML = `<div class="msg">Auswertung fehlgeschlagen: ${esc(e && e.message)}</div>`; return; }
      const dr = Gr.reduce((s, g) => s + g.it.filter((x) => x.rot).length, 0), au = Gr.filter((g) => !['wart'].includes(g.id)).reduce((s, g) => s + g.it.filter((x) => !x.rot).length, 0);
      const wf = (Gr.find((g) => g.id === 'wart') || { it: [] }).it.filter((x) => x.rot || x.gelb).length;
      const btn = (b, it) => { const [txt, act, arg, cls] = b, id = act + '|' + arg, ask = this._ask[id];
        return `<button class="b ${ask ? 'ask' : cls}${this._run && this._run[id] ? ' busy' : ''}" data-a="${esc(act)}" data-v="${esc(arg)}" data-k="${esc(it ? it.k : '')}">${ask ? (act.startsWith('del') ? 'Wirklich löschen?' : 'Sicher?') : esc(txt)}</button>`; };
      const row = (x) => `<div class="it"><span class="n">${esc(x.n)}<small style="${x.rot ? `color:${R}` : x.gelb ? `color:${Y}` : ''}">${esc(x.sub)}</small>${this._note && this._note[x.k] ? `<small style="color:${R}">${esc(this._note[x.k])}</small>` : ''}${x.bar != null ? `<div class="bar"><i style="width:${Math.max(2, Math.min(100, x.bar))}%;background:${x.bar < 10 ? R : x.bar < 30 ? Y : G}"></i></div>` : ''}</span><span class="bs">${x.bs.map((b) => btn(b, x)).join('')}</span></div>`;
      const grp = (g) => { const open = !!this._open[g.id]; /* v3.30: nach dem Laden immer alles zugeklappt */ const mx = this._more[g.id] ? 999 : 5;
        const body = (g.kopf && g.kopf.length ? `<div class="it"><span class="n"><small>${esc(g.sub)}</small></span><span class="bs">${g.kopf.map((b) => btn(b)).join('')}</span></div>` : '') +
          (g.it.length ? g.it.slice(0, mx).map(row).join('') + (g.it.length > mx ? `<button class="mehr" data-mehr="${g.id}">+ ${g.it.length - mx} weitere</button>` : '') : `<div class="leer"><ha-icon icon="mdi:check-circle"></ha-icon>Nichts zu tun</div>`);
        return `<div class="g${open ? ' open' : ''}" data-g="${g.id}"><div class="gh" data-tg="${g.id}"><ha-icon icon="${g.ic}" style="color:${!g.it.length || g.z === 'ok' ? G : g.zc === 'r' ? R : g.zc === 'y' ? Y : g.zc === 'g' ? G : 'var(--secondary-text-color)'}"></ha-icon><span class="k">${esc(g.t)}${g.kopf && g.kopf.length ? '' : `<small>${esc(g.sub)}</small>`}</span>${!g.it.length || g.z === 'ok' ? `<ha-icon class="okh" icon="mdi:check-circle"></ha-icon>` : g.z ? `<span class="z ${g.zc}">${esc(g.z)}</span>` : ''}<ha-icon class="pm" icon="${open ? 'mdi:minus-circle-outline' : 'mdi:plus-circle-outline'}"></ha-icon></div><div class="bd">${body}</div></div>`; };
      const html = `<div class="sum"><div><b style="color:${dr ? R : G}">${dr}</b>dringend</div><div><b style="color:${au ? Y : G}">${au}</b>aufräumen</div><div><b style="color:${wf ? Y : G}">${wf}</b>Wartung fällig</div></div>` +
        Gr.map(grp).join('') + `<div class="ft"><span>${this._t ? 'gesucht ' + hm(new Date(this._t)) : ''}${this._err ? ' · ' + esc(this._err) : ''}</span><span>Löschen fragt immer nach</span></div>`;
      if (html !== this._last) { bo.innerHTML = html; this._last = html; }
    }
    // v1.5: Fehlermeldungen als Fenster statt schmaler Zeile
    // v3.31: Formular fuer eigene Wartungsaufgaben (neu / bearbeiten / loeschen)
    _form(id) {
      const r = this.shadowRoot, A = this._m.auf || [], a = id ? A.find((x) => x.id === id) : null; let p = r.querySelector('.pop'); if (p) p.remove();
      const last = a && this._m.wart['a:' + a.id], dt = (t) => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
      const IV = [[30, 'Monat'], [91, 'Quartal'], [182, 'Halbjahr'], [365, 'Jahr'], [0, 'Tage']], t0 = a ? +a.tage : 91, fix = IV.some(([n]) => n && n === t0);
      p = document.createElement('div'); p.className = 'pop';
      p.innerHTML = `<div class="fm"><b style="color:var(--primary-text-color)">${a ? 'Aufgabe bearbeiten' : 'Neue Aufgabe'}</b>
        <label>Name</label><input id="fn" type="text" maxlength="60" placeholder="Filter Dunstabzug wechseln" value="${esc(a ? a.name : '')}">
        <label>Wie oft</label><div class="sg">${IV.map(([n, l]) => `<button data-iv="${n}" class="${(fix ? n === t0 : !n) ? 'on' : ''}">${l}</button>`).join('')}</div>
        <input id="ft" type="number" min="1" max="3650" inputmode="numeric" placeholder="Tage" value="${fix ? '' : t0}" style="${fix ? 'display:none' : ''}">
        <label>Zuletzt erledigt <span style="opacity:.7">(leer = noch nie)</span></label><input id="fd" type="date" value="${a ? (last ? dt(last.t) : '') : dt(Date.now())}">
        <div class="fe"></div>
        <div class="pb">${a ? '<button class="b r" data-fx="del" style="margin-right:auto">Löschen</button>' : ''}<button class="b" data-fx="no">Abbrechen</button><button class="b g" data-fx="ok">Speichern</button></div></div>`;
      let iv = fix ? t0 : 0;
      const q = (s) => p.querySelector(s), err = (t) => { q('.fe').textContent = t; };
      p.addEventListener('input', () => err(''));
      p.addEventListener('click', async (e) => { e.stopPropagation();
        if (e.target === p) { p.remove(); return; }
        const b = e.target.closest('[data-iv]'); if (b) { iv = +b.dataset.iv; p.querySelectorAll('[data-iv]').forEach((x) => x.classList.toggle('on', x === b)); q('#ft').style.display = iv ? 'none' : ''; if (!iv) q('#ft').focus(); err(''); return; }
        const f = e.target.closest('[data-fx]'); if (!f) return; const fx = f.dataset.fx;
        if (fx === 'no') { p.remove(); return; }
        if (fx === 'del') { if (!f.dataset.sure) { f.dataset.sure = '1'; f.textContent = 'Wirklich löschen?'; f.className = 'b ask'; return; }
          this._m.auf = A.filter((x) => x.id !== a.id); delete this._m.wart['a:' + a.id]; }
        if (fx === 'ok') { const name = q('#fn').value.trim(), tg = iv || parseInt(q('#ft').value, 10), dv = q('#fd').value;
          if (!name) { err('Bitte einen Namen eingeben.'); q('#fn').focus(); return; }
          if (!(tg > 0 && tg <= 3650)) { err('Bitte die Anzahl Tage eingeben (1 bis 3650).'); q('#ft').focus(); return; }
          const nid = a ? a.id : Date.now().toString(36), x = { id: nid, name, tage: tg };
          this._m.auf = a ? A.map((y) => (y.id === nid ? x : y)) : A.concat([x]);
          if (dv) { const [Y, M, D] = dv.split('-').map(Number); this._m.wart['a:' + nid] = { t: new Date(Y, M - 1, D, 12).getTime() }; } else delete this._m.wart['a:' + nid]; }
        await this._sv(); p.remove(); this._open.wart = true; this._last = ''; this._draw(); });
      r.appendChild(p); if (!a) setTimeout(() => q('#fn').focus(), 50);
    }
    _pop(titel, text) { const r = this.shadowRoot; let p = r.querySelector('.pop'); if (p) p.remove(); p = document.createElement('div'); p.className = 'pop';
      p.innerHTML = `<div><b><ha-icon icon="mdi:alert-circle-outline"></ha-icon>Hat nicht geklappt</b><p>${esc(text)}</p><div class="pb"><button class="b" data-pz="1">OK</button></div></div>`;
      p.addEventListener('click', (e) => { if (e.target === p || e.target.closest('[data-pz]')) { e.stopPropagation(); p.remove(); } }); r.appendChild(p); void titel; }
    _live() { if (this._lt) return; this._lt = setTimeout(() => { this._lt = null; this._draw(); }, 3000); } // Zustaende aendern sich laufend -> hoechstens alle 3 s neu zeichnen
    _nav(p) { history.pushState(null, '', p); window.dispatchEvent(new CustomEvent('location-changed', { detail: { replace: false } })); }
    async _click(e) {
      if (e.target.closest('[data-scan]')) { this._scan(); return; }
      const m = e.target.closest('[data-mehr]'); if (m) { this._more[m.dataset.mehr] = true; this._draw(); return; }
      const b = e.target.closest('[data-a]');
      if (!b) { const t = e.target.closest('[data-tg]'); if (t) { const g = t.parentElement; this._open[t.dataset.tg] = !g.classList.contains('open'); this._draw(); } return; }
      const H = this._h, a = b.dataset.a, v = b.dataset.v, k = b.dataset.k, id = a + '|' + v;
      // Rueckfrage fuer alles, was etwas veraendert (ausser Ausblenden/Behalten/Ansehen)
      const frei = ['ign', 'nav', 'mehr', 'zeig', 'form'].includes(a);
      if (a === 'form') { this._form(v); return; }
      if (!frei && !this._ask[id]) { this._ask = { [id]: true }; this._draw(); clearTimeout(this._at); this._at = setTimeout(() => { this._ask = {}; this._draw(); }, 5000); return; }
      this._ask = {}; clearTimeout(this._at); (this._run = this._run || {})[id] = true; this._draw();
      const done = async (rescan) => { delete this._run[id]; if (rescan) await this._scan(); else this._draw(); };
      try {
        if (a === 'nav') { delete this._run[id]; this._nav(v); return; }
        if (a === 'zeig') { delete this._run[id]; this._more[v] = true; this._more.log = true; this._last = ''; this._draw(); return; }
        if (a === 'ign') { this._m.ign[v || k] = Date.now(); await this._sv(); return done(false); }
        if (a === 'bat') { this._m.bat[v] = { t: Date.now() }; await this._sv(); return done(false); }
        if (a === 'wart') { this._m.wart[v] = { t: Date.now() }; await this._sv(); return done(false); }
        if (a === 'press') { await H.callService('button', 'press', { entity_id: v }); return done(false); }
        if (a === 'upd' || a === 'upd_b') { await H.callService('update', 'install', Object.assign({ entity_id: v }, a === 'upd_b' ? { backup: true } : {})); return done(false); }
        if (a === 'skip') { await H.callService('update', 'skip', { entity_id: v }); return done(true); }
        if (a === 'reload') { await H.callApi('POST', `config/config_entries/entry/${v}/reload`); return setTimeout(() => done(true), 4000); }
        if (a === 'hide') { await H.callWS({ type: 'config/entity_registry/update', entity_id: v, hidden_by: 'user' }); return done(true); }
        // v1.3: Geraet loeschen – bei jeder Integration austragen; manche Integrationen erlauben das nicht (dann Hinweis)
        if (a === 'del_dev') { const dv = this._d.DR.find((x) => x.id === v); if (!dv) throw new Error('nicht gefunden'); const ent = dv.config_entries || [];
          if (!ent.length) await H.callWS({ type: 'config/device_registry/remove_config_entry', device_id: v, config_entry_id: null });
          let fehl = 0; for (const ce of ent) { try { await H.callWS({ type: 'config/device_registry/remove_config_entry', device_id: v, config_entry_id: ce }); } catch (e) { fehl++; } }
          if (fehl && fehl === ent.length) { const ce = this._d.CE.find((x) => x.entry_id === ent[0]); throw new Error(`${ce ? ce.title || ce.domain : 'Die Integration'} lässt das Gerät nicht löschen, solange es dort noch eingetragen ist – „Gerät öffnen“ und dort entfernen bzw. in der Integration löschen`); }
          return done(true); }
        if (a === 'del_ent') { await H.callWS({ type: 'config/entity_registry/remove', entity_id: v }); return done(true); }
        if (a === 'del_auto') { await H.callApi('DELETE', `config/automation/config/${v}`); return done(true); }
        if (a === 'del_helf') { const e = this._d.ER.find((x) => x.entity_id === v), dom = v.split('.')[0]; if (!e) throw new Error('nicht gefunden');
          await H.callWS({ type: `${dom}/delete`, [`${dom}_id`]: e.unique_id }); return done(true); }
        if (a === 'del_res') { const r = (this._d.RES || []).find((x) => x.id === v); if (!r) throw new Error('nicht gefunden');
          const d = new Date(), txt = `// entfernt ${d.getDate()}.${d.getMonth() + 1}.${d.getFullYear()} (Aufräumen-Karte): ${r.url}\nexport {};`;
          await H.callWS({ type: 'lovelace/resources/update', resource_id: v, res_type: 'module', url: 'data:text/javascript;charset=utf-8,' + encodeURIComponent(txt) }); return done(true); }
        if (a === 'log_clear') { await H.callService('system_log', 'clear', {}); return done(true); }
        if (a === 'repack') { await H.callService('recorder', 'purge', { repack: true }); return done(false); }
        delete this._run[id];
      } catch (err) { delete this._run[id]; const t = (err && (err.message || err.body && err.body.message)) || String(err);
        this._last = ''; this._draw(); this._pop(b.textContent.replace(/Sicher\?|Wirklich löschen\?/, '') || 'Aktion', t); }
    }
  }
  customElements.define(TAG, W);
  window.customCards = window.customCards || [];
  window.customCards.push({ type: TAG, name: 'Wartung & Aufräumen', description: 'Batterien, Updates, Geräte, Automationen, tote Entitäten, Helfer, Log, Wartungsplan – mit Tasten zum Erledigen' });
})();

/* ---------- hinweis-muster-card: Musterkarte fuer den Test-Bereich – alle Hinweisarten im einheitlichen Stil (01.12.2026) ---------- */
(() => {
  const TAG = 'hinweis-muster-card';
  if (customElements.get(TAG)) return;
  const C = { green: '#30d158', yellow: '#ffd60a', orange: '#f56300', red: '#ff453a', purple: '#bf5af2', blue: '#0a84ff' };
  const NAM = { yellow: 'Gelb', orange: 'Orange', red: 'Rot', purple: 'Lila', blue: 'Blau', green: 'Grün' };
  const CSS = `
    :host { display:block; }
    ha-card { padding:4px 16px 14px; }
    .hd { font-size:var(--ha-card-header-font-size, 24px); font-weight:400; letter-spacing:-.012em; line-height:48px; padding:8px 0 0; color:var(--ha-card-header-color, var(--primary-text-color)); }
    .tst { display:flex; flex-wrap:wrap; gap:6px; margin-bottom:6px; } .tst .lb { font-size:11px; color:var(--secondary-text-color); width:100%; margin-top:2px; }
    .tst button { font:inherit; font-size:12px; padding:4px 10px; border-radius:14px; border:0; background:rgba(118,118,128,.24); color:var(--primary-text-color); cursor:pointer; } .tst button.on { background:${C.orange}; color:#fff; }
    .k { font-size:11px; font-weight:500; letter-spacing:.05em; text-transform:uppercase; color:var(--secondary-text-color); margin:14px 0 6px; }
    .r { display:flex; align-items:center; gap:16px; min-height:40px; }
    .bd { flex:0 0 28px; width:28px; height:28px; border-radius:7px; background:rgba(118,118,128,.28); display:flex; align-items:center; justify-content:center; } .bd ha-icon { --mdc-icon-size:18px; display:flex; }
    .nm { flex:1; font-size:14px; } .st { font-size:14px; color:var(--secondary-text-color); }
    .h { display:flex; align-items:center; gap:8px; border-radius:10px; padding:6px 10px; font-size:12px; line-height:1.35; color:var(--secondary-text-color); margin-bottom:6px; }
    .h ha-icon { --mdc-icon-size:16px; flex:0 0 16px; display:flex; color:var(--c); } .h span { flex:1; min-width:0; }
    .h b { font-weight:500; color:var(--c); } .h small { display:block; font-size:12px; }
    .h button { flex:none; border:0; border-radius:14px; padding:4px 10px; font:inherit; font-size:12px; font-weight:500; background:var(--c); color:#fff; } .h button.dk { color:#1c1c1e; }
    .in { margin-left:44px; }
    .z { border-radius:var(--kasten-rundung,18px); padding:0 8px; margin:0 -8px 4px; }
    .p { display:inline-flex; align-items:center; gap:4px; font-size:11px; font-weight:500; line-height:18px; padding:0 8px; border-radius:9px; margin:0 6px 6px 0; } .p ha-icon { --mdc-icon-size:13px; display:flex; }
  `;
  class M extends HTMLElement {
    setConfig(c) { this._c = Object.assign({ title: 'Hinweis-Muster' }, c || {}); this._f = 'red'; this._r(); }
    set hass(h) { this._h = h; }
    getCardSize() { return 8; }
    getGridOptions() { return { columns: 12, rows: 'auto' }; }
    _r() {
      if (!this.shadowRoot) { this.attachShadow({ mode: 'open' }); this.shadowRoot.addEventListener('click', (e) => { const b = e.target.closest('[data-f]'); if (b) { this._f = b.dataset.f; this._r(); } }); }
      const c = C[this._f], dk = this._f === 'yellow' ? ' dk' : '', bg = c + '24';
      const h = (icon, t, sub, btn, cls) => `<div class="h${cls ? ' ' + cls : ''}" style="--c:${c};background:${bg}"><ha-icon icon="${icon}"></ha-icon><span><b>${t}</b>${sub}</span>${btn ? `<button class="${dk.trim()}">${btn}</button>` : ''}</div>`;
      const row = (icon, n, v, z) => `<div class="r${z ? ' z' : ''}"${z ? ` style="background:${c}29"` : ''}><span class="bd"><ha-icon icon="${icon}"></ha-icon></span><span class="nm">${n}</span><span class="st"${z ? ` style="color:${c}"` : ''}>${v}</span></div>`;
      this.shadowRoot.innerHTML = `<style>${CSS}</style><ha-card>${this._c.title ? `<div class="hd">${this._c.title}</div>` : ''}
        <div class="tst"><span class="lb">Farbe</span>${Object.keys(C).map((k) => `<button data-f="${k}" class="${k === this._f ? 'on' : ''}">${NAM[k]}</button>`).join('')}</div>
        <div class="k">1 · Hinweis zu einer Zeile (eingerückt)</div>
        ${row('mdi:weather-pouring', 'Regen pro Stunde', '9 mm/h')}<div class="in">${h('mdi:weather-pouring', 'Kräftiger Regen', ' · 9 mm in der letzten Stunde')}</div>
        ${row('mdi:water-boiler', 'Warmwasser', '41 °C')}<div class="in">${h('mdi:weather-sunny-off', 'Solar schafft heute keine 50 °C', '<small>Puffer 41 °C – Warmwasser zuschalten?</small>', 'Einschalten')}</div>
        <div class="k">2 · Hinweis zur ganzen Karte (volle Breite, oben)</div>
        ${h('mdi:access-point-network-off', 'Präsenzmelder offline', ' · Gänge werden nicht erkannt')}
        ${h('mdi:walk', 'Heute Abend rausstellen', '<small>Restmüll wird morgen abgeholt</small>', 'Erledigt')}
        ${h('mdi:record-rec', 'Aufzeichnen aus', ' · Garten – die KI wertet dort nichts aus')}
        <div class="k">3 · Zustand (ganze Zeile eingefärbt)</div>
        ${row('mdi:door-open', 'Haustür', 'Offen', true)}${row('mdi:calendar-clock', 'Geplant 06:30', 'bereit', true)}
        <div class="k">Pillen / Etiketten</div>
        <span class="p" style="color:${c};background:${bg}"><ha-icon icon="mdi:thermometer-chevron-up"></ha-icon>Hitze</span><span class="p" style="color:${c};background:${bg}">DWD · Stufe 2</span>
      </ha-card>`;
    }
  }
  customElements.define(TAG, M);
  window.customCards = window.customCards || [];
  window.customCards.push({ type: TAG, name: 'Hinweis-Muster', description: 'Alle Hinweisarten im einheitlichen Stil (Test-Bereich)' });
})();

/* ---------- aktion-kopf-card (02.12.2026): Kartentitel mit Aktions-Pillen, die nur erscheinen, wenn die Aktion gerade sinnvoll ist ----------
   Aussehen wie 'Alle schließen' (Rollos) / 'Haustür öffnen': graue Pille, farbiges Symbol – kein Hinweis-Kasten.
   Konfiguration: title, pillen: [{ text, icon, farbe, wenn: [Bedingung], aktion: {service, data} | aktionen: [...] }]
   Bedingung: { entity, attribute?, state | state_not | below | above } · { zeit_ab: 20, zeit_bis: 6 } · { oder: [Bedingungen] } */
(() => {
  const TAG = 'aktion-kopf-card';
  if (customElements.get(TAG)) return;
  const CSS = `
    :host { display:block; }
    ha-card { background:none; box-shadow:none; border:none; }
    .hd { font-size:var(--ha-card-header-font-size, 24px); font-weight:400; letter-spacing:-.012em; line-height:48px; padding:12px 16px 4px; color:var(--ha-card-header-color, var(--primary-text-color));
      display:flex; align-items:center; justify-content:space-between; gap:12px; min-height:48px; }
    .hd > span { min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
    .bt { display:flex; gap:8px; flex:0 0 auto; }
    .off { flex:0 0 auto; display:flex; align-items:center; gap:6px; height:30px; padding:0 12px 0 10px; border:0; border-radius:15px; background:rgba(118,118,128,.24);
      color:var(--primary-text-color); font:inherit; font-size:13px; line-height:1; cursor:pointer; -webkit-tap-highlight-color:transparent; transition:opacity .2s; white-space:nowrap; }
    .off ha-icon { --mdc-icon-size:16px; display:flex; }
    .off:active { opacity:.6; } .off.busy { opacity:.45; pointer-events:none; }
  `;
  const esc = (s) => String(s == null ? '' : s).replace(/[<>&"]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' }[c]));
  class K extends HTMLElement {
    setConfig(c) { this._c = Object.assign({ title: '', pillen: [] }, c || {}); this._last = ''; }
    getCardSize() { return 1; }
    getGridOptions() { return { columns: 12, rows: 'auto' }; }
    set hass(h) { this._h = h; this._r(); }
    connectedCallback() { clearInterval(this._iv); this._iv = setInterval(() => this._r(), 60000); }
    disconnectedCallback() { clearInterval(this._iv); }
    _ok(b) {
      if (!b) return true;
      if (Array.isArray(b.oder)) return b.oder.some((x) => this._ok(x));
      if (b.zeit_ab != null || b.zeit_bis != null) { const h = new Date().getHours() + new Date().getMinutes() / 60, a = b.zeit_ab != null ? +b.zeit_ab : 0, e = b.zeit_bis != null ? +b.zeit_bis : 24;
        return a <= e ? h >= a && h < e : h >= a || h < e; }
      const s = this._h.states[b.entity]; if (!s) return false;
      const v = b.attribute ? s.attributes[b.attribute] : s.state;
      if (b.state != null) return [].concat(b.state).map(String).includes(String(v));
      if (b.state_not != null) return ![].concat(b.state_not).map(String).includes(String(v));
      const n = parseFloat(v); if (isNaN(n)) return false;
      if (b.below != null && !(n < +b.below)) return false;
      if (b.above != null && !(n > +b.above)) return false;
      return true;
    }
    _r() {
      if (!this._h || !this._c) return;
      const r = this.shadowRoot || this.attachShadow({ mode: 'open' });
      if (!r.querySelector('ha-card')) { r.innerHTML = `<style>${CSS}</style><ha-card></ha-card>`; r.querySelector('ha-card').addEventListener('click', (e) => this._click(e)); }
      const P = (this._c.pillen || []).map((p, i) => [p, i]).filter(([p]) => (p.wenn || []).every((b) => this._ok(b)));
      const bt = P.map(([p, i]) => `<button class="off${this._busy === i ? ' busy' : ''}" data-i="${i}" aria-label="${esc(p.text)}"><ha-icon icon="${esc(p.icon || 'mdi:gesture-tap')}" style="color:${esc(p.farbe || '#30d158')}"></ha-icon>${esc(p.text)}</button>`).join('');
      const html = `<div class="hd"><span>${esc(this._c.title)}</span><div class="bt">${bt}</div></div>`;
      if (html !== this._last) { r.querySelector('ha-card').innerHTML = html; this._last = html; }
    }
    async _click(e) {
      const b = e.target.closest('[data-i]'); if (!b) return; const p = this._c.pillen[+b.dataset.i]; if (!p) return;
      this._busy = +b.dataset.i; this._r();
      try { for (const a of [].concat(p.aktionen || p.aktion || [])) { const [d, sv] = String(a.service).split('.'); await this._h.callService(d, sv, a.data || {}); } } catch (er) {}
      setTimeout(() => { this._busy = null; this._last = ''; this._r(); }, 1500);
    }
  }
  customElements.define(TAG, K);
  window.customCards = window.customCards || [];
  window.customCards.push({ type: TAG, name: 'Kopf mit Aktions-Pillen', description: 'Kartentitel mit Pillen, die nur bei passender Lage erscheinen' });
})();

/* ---------- zeitplan-row (03.12.2026): Zeile fuer Entitaeten-Karten – Schalter nach Zeitplan (z. B. Zirkulation) mit Tagesleiste ----------
   Zeigt unter dem Namen, wann der Zeitplan als Naechstes startet bzw. bis wann er laeuft, darunter eine Leiste 0–24 Uhr (geplante Zeiten gruen, weisser Strich = jetzt).
   Ist niemand zu Hause (anwesenheit, Standard zone.home = 0), sind die Zeiten grau schraffiert und am Symbol steht ein Pause-Zeichen.
   Konfiguration: type: custom:zeitplan-row, entity (switch), zeitplan (schedule.*), name, icon_an, icon_aus, anwesenheit */
(() => {
  const TAG = 'zeitplan-row';
  if (customElements.get(TAG)) return;
  const G = '#30d158';
  const CSS = `
    :host { display:block; }
    .t { display:flex; align-items:center; gap:16px; min-height:44px; }
    .ic { position:relative; flex:0 0 40px; height:40px; display:flex; align-items:center; justify-content:center; cursor:pointer; }
    .ic ha-icon { --mdc-icon-size:24px; display:flex; }
    /* v3.55: laeuft -> Symbol zittert wie beim Mischer (Pumpe arbeitet) */
    @keyframes zr { 0%,10%,20%,30%,40%,50%,60%,70%,80%,90%,100% { transform:translate(0,0); } 5% { transform:translate(.3px,-.4px); } 15% { transform:translate(-.4px,.2px); } 25% { transform:translate(.2px,.4px); } 35% { transform:translate(-.3px,-.3px); } 45% { transform:translate(.4px,.1px); } 55% { transform:translate(-.2px,.4px); } 65% { transform:translate(.3px,-.2px); } 75% { transform:translate(-.4px,-.1px); } 85% { transform:translate(.1px,.3px); } 95% { transform:translate(-.3px,.3px); } }
    .ic ha-icon.an { } /* v3.76: kein Zittern mehr (Gesamtkonzept) */
    @media (prefers-reduced-motion: reduce) { .ic ha-icon.an { animation:none; } }
    .pb { position:absolute; left:26px; top:24px; width:13px; height:13px; border-radius:50%; background:#1c1c1e; display:flex; align-items:center; justify-content:center; }
    .pb ha-icon { --mdc-icon-size:13px; color:#8e8e93; }
    .nm { flex:1; min-width:0; font-size:14px; line-height:1.3; color:var(--primary-text-color); cursor:pointer; }
    .nm small { display:block; font-size:12px; color:var(--secondary-text-color); }
    ha-entity-toggle { flex:none; }
    .tl { margin:0 0 9px 56px; }
    .bar { position:relative; height:6px; border-radius:3px; background:rgba(118,118,128,.28); }
    .bar i { position:absolute; top:0; bottom:0; border-radius:3px; background:#30d158; } .bar i.v { opacity:.35; } /* v3.53: einfarbig, Vergangenes gedaempft */
    .bar.p i.f { background:repeating-linear-gradient(135deg, rgba(142,142,147,.55) 0 3px, rgba(142,142,147,.15) 3px 6px); }
    .bar b { position:absolute; top:-3px; width:2px; height:12px; margin-left:-1px; border-radius:1px; background:#fff; }
    /* v3.57: rueckwirkend – im Zeitplan, aber aus, weil niemand zu Hause: grau schraffiert */
    .bar s { position:absolute; top:0; bottom:0; border-radius:3px; background:repeating-linear-gradient(135deg, #aeaeb2 0 2px, #3a3a3c 2px 4px); }
    .rt { margin-top:4px; font-size:11px; line-height:14px; color:var(--secondary-text-color); }
    .rt b { font-weight:600; color:var(--primary-text-color); }
    .rt.lg { display:flex; align-items:center; gap:6px; margin-top:2px; }
    .rt.lg i { flex:none; width:16px; height:6px; border-radius:3px; background:repeating-linear-gradient(135deg, #aeaeb2 0 2px, #3a3a3c 2px 4px); }
    .ax { position:relative; height:12px; margin-top:4px; font-size:10px; line-height:12px; color:var(--secondary-text-color); }
    .ax span { position:absolute; transform:translateX(-50%); white-space:nowrap; } .ax span:first-child { transform:none; } .ax span:last-child { transform:translateX(-100%); }

    /* v3.69 Lernplan */
    .bar i.tz { background:repeating-linear-gradient(90deg, #30d158 0 2px, rgba(48,209,88,.28) 2px 6px); }
    .rw { display:flex; align-items:center; justify-content:space-between; gap:8px; }
    .lx { flex:none; font-size:11px; line-height:14px; color:var(--secondary-text-color); cursor:pointer; display:flex; align-items:center; gap:2px; margin-top:4px; -webkit-tap-highlight-color:transparent; }
    .lx ha-icon { --mdc-icon-size:15px; transition:transform .2s; }
    .lx.o ha-icon { transform:rotate(90deg); }
    .lp { margin:6px 0 10px; padding:10px 12px; border-radius:12px; background:rgba(118,118,128,.12); font-size:13px; line-height:1.4; color:var(--primary-text-color); }
    .lp .sv { display:flex; align-items:baseline; gap:8px; }
    .lp .sv b.p { font-size:20px; font-weight:600; color:#30d158; white-space:nowrap; font-family:'Space Grotesk Variable','Space Grotesk',system-ui,sans-serif; }
    .lp .sv span { font-size:12px; color:var(--secondary-text-color); } .lp .sv span b { color:var(--primary-text-color); font-weight:600; }
    .lp .wk { margin-top:10px; }
    .lp .wr { display:flex; align-items:center; height:26px; cursor:pointer; -webkit-tap-highlight-color:transparent; } .lp .wr > span { flex:none; width:38px; font-size:12px; font-weight:600; color:var(--secondary-text-color); } .lp .wr.h > span { color:#30d158; }
    .lp .wr .bar { flex:1; height:10px; border-radius:5px; } .lp .wr .bar i { border-radius:4px; } .lp .wr .bar b { height:auto; bottom:-3px; }
    .lp .wr .bar u { position:absolute; top:-3px; bottom:-3px; border:1.5px solid #fff; border-radius:6px; pointer-events:none; box-sizing:border-box; }
    .lp .wr > span { display:flex; align-items:center; } .lp .wr em { flex:none; width:20px; font-style:normal; } .lp .wr > span ha-icon, .lp .lg ha-icon { --mdc-icon-size:13px; width:13px; height:13px; display:flex; color:#30d158; }
    .lp .wk .ax { margin:0 0 0 38px; }
    .lp .ex { margin-top:8px; padding:8px 10px; border-radius:10px; background:rgba(118,118,128,.16); font-size:12px; color:var(--secondary-text-color); min-height:51px; box-sizing:border-box; } .lp .ex b { display:block; font-size:13px; font-weight:600; color:var(--primary-text-color); }
    .lp .mo { display:flex; align-items:center; justify-content:space-between; gap:8px; height:40px; border-top:1px solid rgba(255,255,255,.08); cursor:pointer; -webkit-tap-highlight-color:transparent; } .lp .lg + .mo { margin-top:10px; }
    .lp .mo small { margin-left:6px; font-size:12px; color:var(--secondary-text-color); } .lp .mo ha-icon { --mdc-icon-size:18px; color:var(--secondary-text-color); transition:transform .2s; } .lp .mo.o ha-icon { transform:rotate(90deg); }
    .lp .mi { padding-bottom:10px; font-size:12px; color:var(--secondary-text-color); } .lp .mi p { margin:0 0 4px; } .lp .mi p[data-d] { cursor:pointer; } .lp .mi b { font-weight:600; color:var(--primary-text-color); }
    .lp .lg { display:flex; gap:12px; font-size:11px; color:var(--secondary-text-color); margin-top:6px; }
    .lp .lg span { display:flex; align-items:center; gap:5px; } .lp .lg i { width:14px; height:6px; border-radius:3px; background:#30d158; } .lp .lg i.tz { background:repeating-linear-gradient(90deg, #30d158 0 2px, rgba(48,209,88,.28) 2px 6px); } .lp .lg i.o { background:rgba(118,118,128,.28); }
    /* v3.82 Urlaub */
    .lp .ur { display:flex; align-items:center; gap:8px; margin-top:8px; min-height:30px; }
    .lp .ur > ha-icon { --mdc-icon-size:18px; color:#8e8e93; flex:none; } .lp .ur.on > ha-icon { color:#30d158; }
    .lp .ur .tx { flex:1; min-width:0; font-size:12px; color:var(--secondary-text-color); } .lp .ur .tx b { display:block; font-size:13px; font-weight:600; color:var(--primary-text-color); }
    .lp .pl { flex:none; height:30px; padding:0 12px; border-radius:15px; background:rgba(118,118,128,.3); display:inline-flex; align-items:center; gap:5px; font-size:13px; color:var(--primary-text-color); cursor:pointer; -webkit-tap-highlight-color:transparent; }
    .lp .pl ha-icon { --mdc-icon-size:16px; display:flex; }
    .lp .pl.y { background:rgba(255,214,10,.2); color:#ffd60a; } .lp .pl.r { background:rgba(255,69,58,.2); color:#ff453a; } .lp .pl.f { background:#30d158; color:#000; font-weight:600; }
    .lp .ue { margin:10px 0; padding:10px; border-radius:10px; background:rgba(118,118,128,.16); }
    .lp .uh { display:flex; align-items:center; gap:8px; font-size:13px; font-weight:600; } .lp .uh ha-icon { --mdc-icon-size:18px; }
    .lp .sg { position:relative; isolation:isolate; touch-action:pan-y; display:flex; margin-top:10px; padding:2px; border-radius:var(--kasten-rundung,18px); background:rgba(118,118,128,.24); } .lp .sg span { flex:1; text-align:center; font-size:12px; font-weight:600; padding:6px 0; border-radius:var(--kasten-rundung,18px); cursor:pointer; -webkit-tap-highlight-color:transparent; } .lp .sg span.a { background:var(--auswahl-pille,rgba(255,255,255,.2)); color:#fff; }
    .lp .ud { display:flex; gap:8px; margin-top:8px; } .lp .ud label { flex:1; min-width:0; font-size:11px; color:var(--secondary-text-color); }
    .lp .ud input { display:block; box-sizing:border-box; width:100%; margin-top:3px; height:32px; border:0; border-radius:8px; background:rgba(118,118,128,.28); color:var(--primary-text-color); font:14px -apple-system,BlinkMacSystemFont,system-ui,sans-serif; padding:0 8px; color-scheme:dark; -webkit-appearance:none; }
    .lp .un { font-size:11.5px; color:var(--secondary-text-color); margin-top:8px; }
    .lp .ub { display:flex; gap:8px; justify-content:flex-end; flex-wrap:wrap; margin-top:10px; }
  `;
  const DAYS = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'], WD = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
  const mi = (t) => { const [a, b] = String(t).split(':').map(Number); return a * 60 + (b || 0); };
  const hm = (x) => String(Math.floor(x / 60) % 24).padStart(2, '0') + ':' + String(x % 60).padStart(2, '0');
  const dauer = (x) => (x < 60 ? x + ' Min.' : Math.floor(x / 60) + ' Std.' + (x % 60 ? ' ' + (x % 60) + ' Min.' : ''));
  const cache = {};
  // v3.69 Lernplan: 168 Zeichen (Mo 0 Uhr … So 23 Uhr) a = an, t = ab und zu, 0 = aus
  const LD = ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag', 'Sonntag'], LK = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'];
  const LT = ['Montagen', 'Dienstagen', 'Mittwochen', 'Donnerstagen', 'Freitagen', 'Samstagen', 'Sonntagen'];
  const hh = (h) => String(h).padStart(2, '0') + ':00';
  // v3.82 Urlaub
  const ymd = (d) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const dm = (x) => x.slice(8, 10) + '.' + x.slice(5, 7) + '.';
  const DT = /^\d{4}-\d\d-\d\d$/;
  const lvl = (L, md, h) => L.p[md * 24 + h];
  const luecke = (L, i) => { const k = +L.t[i] || 0, n = +L.n[i] || 0; return L.p[i] === 't' && n >= 2 && !(k >= 2 && k / n >= 0.2); };
  const zuWenig = (L, i) => (+L.n[i] || 0) < 2;
  // Bloecke eines Tages (md: 0 = Mo): gleiche Stufe zusammenfassen
  const bloecke = (L, md) => { const o = []; let a = 0;
    const key = (h) => lvl(L, md, h) + (luecke(L, md * 24 + h) ? 'g' : '') + (zuWenig(L, md * 24 + h) ? 'w' : '');
    for (let h = 1; h <= 24; h++) if (h === 24 || key(h) !== key(a)) { const r = []; for (let x = a; x < h; x++) r.push(md * 24 + x);
      o.push({ a, b: h, l: lvl(L, md, a), g: luecke(L, md * 24 + a), w: zuWenig(L, md * 24 + a), k: r.reduce((t, i) => t + (+L.t[i] || 0), 0), n: r.reduce((t, i) => t + (+L.n[i] || 0), 0) }); a = h; }
    return o; };
  const grund = (b, md) => {
    if (b.w) return 'Noch zu wenig Messdaten – hier gilt der feste Zeitplan.';
    if (b.g) return 'Kurze Pause zwischen zwei Zeiten mit Bedarf – läuft ab und zu, damit das Wasser warm bleibt.';
    if (b.l === 'a') return b.b - b.a === 1 ? `An ${b.k} von ${b.n} ${LT[md]} Wasser gebraucht – läuft durch.` : 'Fast immer Wasser gebraucht – läuft durch.';
    if (b.l === 't') return 'Manchmal Wasser gebraucht – läuft alle 30 Min. für 5 Min.';
    return 'Kaum Wasser gebraucht – Pumpe bleibt aus.';
  };
  class Z extends HTMLElement {
    setConfig(c) { if (!c || !c.entity || !c.zeitplan) throw new Error('entity und zeitplan noetig'); this._c = Object.assign({ anwesenheit: 'zone.home', icon_an: 'mdi:pipe', icon_aus: 'mdi:pipe-disconnected', lern_treffer: 'input_text.zirkulation_lern_treffer', lern_tage: 'input_text.zirkulation_lern_tage', festplan: 'input_text.zirkulation_festplan', lernmodus: 'input_boolean.zirkulation_lernmodus', gelernt: 'input_datetime.zirkulation_zuletzt_gelernt', fixzeiten: 'schedule.zirkulation_fixzeiten', leistung: 'sensor.zirkulation_power', urlaub: 'input_select.zirkulation_urlaub', urlaub_von: 'input_datetime.zirkulation_urlaub_von', urlaub_bis: 'input_datetime.zirkulation_urlaub_bis', urlaubstage: 'input_text.zirkulation_urlaubstage', arbeitstag: 'binary_sensor.workday_sensor_de_he' }, c); this._k = ''; this._auf = false; this._tag = null; this._std = null; this._mo = {}; }
    set hass(h) { this._h = h; this._load(); this._loadFx(); this._hist(); this._r(); const t = this.shadowRoot && this.shadowRoot.querySelector('ha-entity-toggle'); if (t) { t.hass = h; t.stateObj = h.states[this._c.entity]; } }
    connectedCallback() { clearInterval(this._iv); this._iv = setInterval(() => { if (this._ed) return; this._k = ''; this._r(); }, 60000); }
    disconnectedCallback() { clearInterval(this._iv); }
    // Wochenplan aus der Zeitplan-Liste (einmal laden, alle 30 Min. neu)
    async _load() {
      const id = this._c.zeitplan, c = cache[id]; if (!this._h || (c && (c.busy || Date.now() - c.t < 1800000))) { if (c && c.d) this._w = c.d; return; }
      cache[id] = Object.assign(c || {}, { busy: true });
      try { const L = await this._h.callWS({ type: 'schedule/list' }), e = (L || []).find((x) => 'schedule.' + x.id === id || x.entity_id === id || (x.name && this._h.states[id] && this._h.states[id].attributes.friendly_name === x.name));
        cache[id] = { t: Date.now(), d: e || null }; this._w = e || null; this._k = ''; this._r(); }
      catch (er) { cache[id] = { t: Date.now(), d: null }; }
    }
    // v3.57: heutiger Verlauf von Schalter + Anwesenheit (alle 5 Min. bzw. bei Schaltwechsel neu)
    async _hist() {
      const H = this._h, C = this._c; if (!H || this._hb) return;
      const s = H.states[C.entity], sk = s ? s.last_changed : '';
      if (this._hv && this._hv.sk === sk && Date.now() - this._hv.t < 300000) return;
      this._hb = true;
      const d0 = new Date(); d0.setHours(0, 0, 0, 0);
      const ents = [C.entity, C.anwesenheit];
      try {
        const r = await H.callWS({ type: 'history/history_during_period', start_time: d0.toISOString(), end_time: new Date().toISOString(), entity_ids: ents, minimal_response: true, no_attributes: true, include_start_time_state: true });
        const iv = (L, f) => { const out = [], end = (Date.now() - d0.getTime()) / 60000;
          (L || []).forEach((x, i) => { const ts = (x.lu !== undefined ? x.lu * 1000 : new Date(x.last_updated || x.last_changed).getTime());
            const n = L[i + 1], te = n ? (n.lu !== undefined ? n.lu * 1000 : new Date(n.last_updated || n.last_changed).getTime()) : null;
            if (!f(x.s !== undefined ? x.s : x.state)) return;
            const a = Math.max(0, (ts - d0.getTime()) / 60000), e = te ? (te - d0.getTime()) / 60000 : end;
            if (e > a) out.push([a, Math.min(1440, e)]); });
          return out; };
        this._hv = { t: Date.now(), sk, end: (Date.now() - d0.getTime()) / 60000, on: iv(r[C.entity], (v) => v === 'on'), weg: iv(r[C.anwesenheit], (v) => v === '0' || v === 'off' || v === 'not_home') };
      } catch (e) { this._hv = { t: Date.now(), sk, end: (Date.now() - d0.getTime()) / 60000, on: [], weg: [] }; }
      this._hb = false; this._k = ''; this._r();
    }
    // v3.69: gelernter Plan, wenn Lernmodus an und Plan gueltig
    _L() { const H = this._h, C = this._c; if (!H || !C.lernplan) return null; const m = H.states[C.lernmodus]; if (!m || m.state !== 'on') return null;
      const g = (e) => { const x = H.states[e]; return x ? String(x.state) : ''; }, p = g(C.lernplan); if (p.length !== 168) return null;
      const t = g(C.lern_treffer), n = g(C.lern_tage); return { p, t: t.length === 168 ? t : '0'.repeat(168), n: n.length === 168 ? n : '0'.repeat(168), f: g(C.festplan), z: H.states[C.gelernt] }; }
    // v3.74: Fixzeiten aus der Zeitplan-Liste (wie _load)
    async _loadFx() {
      const id = this._c.fixzeiten; if (!id || !this._h) return; const key = 'fx:' + id, c = cache[key];
      if (c && (c.busy || Date.now() - c.t < 1800000)) { if (c && c.d) this._fx = c.d; return; }
      cache[key] = Object.assign(c || {}, { busy: true });
      try { const Lst = await this._h.callWS({ type: 'schedule/list' }), e = (Lst || []).find((x) => 'schedule.' + x.id === id || x.entity_id === id);
        cache[key] = { t: Date.now(), d: e || null }; this._fx = e || null; this._k = ''; this._r(); }
      catch (er) { cache[key] = { t: Date.now(), d: null }; }
    }
    _fxSeg(day) { return ((this._fx && this._fx[DAYS[day]]) || []).map((x) => [mi(x.from), x.to === '24:00:00' || x.to === '24:00' ? 1440 : mi(x.to)]); }
    // Minuten-Raster eines JS-Wochentags (0 = So): '0' aus, 't' ab und zu, 'a' an (mit 10 Min. Vorlauf), 'f' Fixzeit (mit 10 Min. Vorlauf)
    // v3.82: roh = gelernter Plan ohne Urlaub (Aufklapper); sonst mit Urlaub des naechsten Termins dieses Wochentags
    _tagArr(L, day, roh) { const md = (day + 6) % 7, A = new Array(1440).fill('0');
      let u = ''; if (!roh) { const d = new Date(); d.setDate(d.getDate() + ((day - d.getDay() + 7) % 7)); u = this._uAm(d); }
      const lv = (h) => { let c = lvl(L, md, h);
        if (u === 'zu Hause') { const w = [lvl(L, 5, h), lvl(L, 6, h)]; c = w.includes('a') ? 'a' : w.includes('t') ? 't' : '0'; }
        else if (u === 'weg' && c === 'a') c = 't';
        return c; };
      for (let h = 0; h < 24; h++) { const l = lv(h); if (l !== '0') A.fill(l, h * 60, h * 60 + 60); }
      for (let h = 1; h < 24; h++) if (lv(h) === 'a' && lv(h - 1) !== 'a') A.fill('a', h * 60 - 10, h * 60);
      if (!u) this._fxSeg(day).forEach(([a, b]) => A.fill('f', Math.max(0, a - 10), b));
      return A; }
    _U() { const H = this._h, C = this._c; if (!H) return null; const g = (e) => (H.states[e] ? String(H.states[e].state) : '');
      const art = g(C.urlaub), von = g(C.urlaub_von), bis = g(C.urlaub_bis), heute = ymd(new Date());
      if (!['weg', 'zu Hause'].includes(art) || !DT.test(von) || !DT.test(bis) || bis < heute || bis < von) return null;
      // v3.84: Home Office = nur heute 'zu Hause' und heute schon in der Urlaubstage-Liste (traegt nur die Home-Office-Automation tagsueber ein)
      const hk = heute.slice(2).replace(/-/g, ''), ho = art === 'zu Hause' && von === heute && bis === heute && g(C.urlaubstage).split(',').some((x) => { const q = x.split('-'); return q.length === 2 && q[0] <= hk && hk <= q[1]; });
      // v4.39: frei = Feiertag, 24.12. oder 31.12. (Workday-Sensor aus) statt Home Office
      const frei = ho && g(C.arbeitstag) === 'off';
      return { art, von, bis, aktiv: von <= heute, ho, frei, wort: frei ? 'Freier Tag' : ho ? 'Home Office' : 'Urlaub', ic: frei ? 'mdi:sofa' : ho ? 'mdi:laptop' : 'mdi:airplane' }; }
    _uAm(d) { const u = this._U(); if (!u) return ''; const x = ymd(d); return u.von <= x && x <= u.bis ? u.art : ''; }
    _rf() { this._k = ''; this._force = true; this._r(); this._force = false; }
    _urlaub() {
      const H = this._h, U = this._U(), adm = !!(H.user && H.user.is_admin), E = this._ed, fl = '<ha-icon icon="mdi:airplane"></ha-icon>';
      if (E) return `<div class="ue">
          <div class="uh">${fl}Urlaub ${U ? 'ändern' : 'eintragen'}</div>
          <div class="sg"><span data-ua="weg" class="${E.art === 'weg' ? 'a' : ''}">weg</span><span data-ua="zu Hause" class="${E.art === 'zu Hause' ? 'a' : ''}">zu Hause</span></div>
          <div class="ud"><label>von<input type="date" data-uv="von" value="${E.von}"></label><label>bis (einschließlich)<input type="date" data-uv="bis" value="${E.bis}"></label></div>
          <div class="un">${E.art === 'weg' ? 'Die Pumpe läuft sparsamer: statt „an“ nur ab und zu – auch wenn von euch niemand zu Hause ist (anderer Haushalt).' : 'Ihr seid zu Hause: jeder Tag läuft gleich, nach den Zeiten vom Wochenende.'} Die Fixzeit fällt weg, die Tage zählen nicht zum Lernen.</div>
          ${E.err ? `<div class="un" style="color:#ff453a">${E.err}</div>` : ''}
          <div class="ub">${U ? '<span class="pl r" data-uk="del">Löschen</span>' : ''}<span class="pl" data-uk="cancel">Abbrechen</span><span class="pl f" data-uk="save">Speichern</span></div>
        </div>`;
      const pill = adm ? `<span class="pl y" data-uk="edit">${U ? 'ändern' : 'eintragen'}</span>` : '';
      if (!U) return `<div class="ur">${fl}<div class="tx">Kein Urlaub eingetragen</div>${pill}</div>`;
      if (U.ho) return `<div class="ur on"><ha-icon icon="${U.ic}"></ha-icon><div class="tx"><b>${U.frei ? 'Freier Tag heute' : 'Home Office heute'}</b></div>${pill}</div>`;
      if (!U.aktiv) return `<div class="ur">${fl}<div class="tx"><b>Urlaub ${dm(U.von)}–${dm(U.bis)} · ${U.art}</b></div>${pill}</div>`;
      return `<div class="ur on">${fl}<div class="tx"><b>Urlaub bis ${dm(U.bis)} · ${U.art}</b></div>${pill}</div>`;
    }
    async _uAkt(k) {
      const H = this._h, C = this._c, U = this._U(), heute = ymd(new Date());
      if (k === 'edit') { const m = new Date(); m.setDate(m.getDate() + 7); this._ed = U ? { art: U.art, von: U.von, bis: U.bis } : { art: 'weg', von: heute, bis: ymd(m) }; return this._rf(); }
      if (k === 'cancel') { this._ed = null; return this._rf(); }
      if (k === 'del') { try { await H.callService('input_select', 'select_option', { entity_id: C.urlaub, option: 'kein' }); this._ed = null; } catch (er) { this._ed.err = 'Löschen hat nicht geklappt.'; } return this._rf(); }
      if (k !== 'save' || !this._ed) return;
      const E = this._ed; this.shadowRoot.querySelectorAll('[data-uv]').forEach((i) => { E[i.dataset.uv] = i.value; }); E.err = '';
      if (!DT.test(E.von) || !DT.test(E.bis)) E.err = 'Bitte beide Daten wählen.';
      else if (E.bis < E.von) E.err = '„bis“ liegt vor „von“.';
      else if (E.bis < heute) E.err = 'Der Urlaub liegt schon in der Vergangenheit.';
      if (E.err) return this._rf();
      try { await H.callService('input_datetime', 'set_datetime', { entity_id: C.urlaub_von, date: E.von });
        await H.callService('input_datetime', 'set_datetime', { entity_id: C.urlaub_bis, date: E.bis });
        await H.callService('input_select', 'select_option', { entity_id: C.urlaub, option: E.art }); this._ed = null; }
      catch (er) { E.err = 'Speichern hat nicht geklappt.'; }
      this._rf();
    }
    // Abschnitte [von, bis, Stufe] in Minuten
    _segL(L, day, roh) { const A = this._tagArr(L, day, roh), o = []; let a = 0;
      for (let m = 1; m <= 1440; m++) if (m === 1440 || A[m] !== A[a]) { if (A[a] !== '0') o.push([a, m, A[a]]); a = m; }
      return o; }
    _seg(day) { const L = this._L(); if (L) return this._segL(L, day).map(([a, b]) => [a, b]);
      return ((this._w && this._w[DAYS[day]]) || []).map((x) => [mi(x.from), x.to === '24:00:00' || x.to === '24:00' ? 1440 : mi(x.to)]); }
    // v3.70: echte Laufzeit – letzte 7 Tage bzw. seit der Lernmodus an ist (alle 10 Min. neu)
    async _woche() {
      const H = this._h, C = this._c; if (!H || this._wb || (this._wo && Date.now() - this._wo.t < 600000)) return;
      this._wb = true; const t1 = Date.now(), t0 = t1 - 7 * 864e5;
      try {
        const r = await H.callWS({ type: 'history/history_during_period', start_time: new Date(t0).toISOString(), end_time: new Date(t1).toISOString(), entity_ids: [C.entity, C.lernmodus], minimal_response: true, no_attributes: true, include_start_time_state: true });
        const ts = (x) => (x.lu !== undefined ? x.lu * 1000 : new Date(x.last_updated || x.last_changed).getTime()), st = (x) => (x.s !== undefined ? x.s : x.state);
        // v4.07: Start des Lernmodus = Ende der letzten 'aus'-Phase im Verlauf; ohne 'aus' laeuft er laenger, als der Verlauf reicht
        let von = t0, aus = false; (r[C.lernmodus] || []).forEach((x) => { const v = st(x); if (v === 'off') aus = true; else if (v === 'on' && aus) { von = Math.max(t0, ts(x)); aus = false; } });
        if (aus) von = t1;
        const L = r[C.entity] || [], lauf = (a0, b0) => { let ms = 0; L.forEach((x, i) => { if (st(x) !== 'on') return; const a = Math.max(a0, ts(x)), e = Math.min(b0, L[i + 1] ? ts(L[i + 1]) : t1); if (e > a) ms += e - a; }); return ms; };
        // v4.07: der Recorder haelt keine 7 Tage -> Stunden vor dem ersten Eintrag aus der Leistungs-Statistik, am Verlauf geeicht
        const h1 = L.length ? Math.max(t0, ts(L[0])) : t1; let ab = von, ms = 0;
        if (h1 - von > 36e5) {
          const sp = Math.ceil(h1 / 36e5) * 36e5, q = await H.callWS({ type: 'recorder/statistics_during_period', start_time: new Date(Math.floor(von / 36e5) * 36e5).toISOString(), end_time: new Date(t1).toISOString(), statistic_ids: [C.leistung], period: 'hour', types: ['mean'] }).catch(() => ({}));
          const S = ((q || {})[C.leistung] || []).map((x) => ({ a: new Date(x.start).getTime(), m: +x.mean || 0 })), alt = S.filter((x) => x.a < sp), neu = S.filter((x) => x.a >= sp), sum = (A) => A.reduce((k, x) => k + x.m, 0);
          if (alt.length) { const ns = sum(neu), nl = neu.length ? lauf(sp, neu[neu.length - 1].a + 36e5) : 0, f = ns > 20 && nl > 0 ? nl / ns : 36e5 / 5;
            ms = Math.min(sum(alt) * f, alt.length * 36e5); von = Math.max(von, alt[0].a); ab = sp; }
          else von = ab = h1;
        }
        ms += lauf(ab, t1);
        this._wo = { t: Date.now(), von, std: ms / 36e5, tage: (t1 - von) / 864e5 };
      } catch (e) { this._wo = { t: Date.now(), fehler: true }; }
      this._wb = false; this._k = ''; this._r();
    }
    // v4.08: eine Zeile – echte Woche, sonst Hochrechnung, sonst laut Plan
    _echt(ow, nw) {
      const w = this._wo && !this._wo.fehler ? this._wo : null, z = (h, vor, nach) => { const p = ow > 0 ? Math.round((1 - h / ow) * 100) : 0;
        return `<div class="sv"><b class="p">${p >= 0 ? '−' + p : '+' + -p} %</b><span>${vor} <b>${Math.round(h)}</b> statt ${Math.round(ow)} Std. ${nach}</span></div>`; };
      if (w && w.tage >= 6.95) return z(w.std, 'letzte 7 Tage', 'gelaufen');
      if (w && w.tage >= 1) return z(w.std / w.tage * 7, 'hochgerechnet', 'pro Woche');
      return z(nw, 'laut Plan', 'pro Woche');
    }
    // v3.81: vorherigen Plan aus dem Verlauf holen (letzter abweichender Wert vor dem aktuellen)
    async _vorher() {
      const H = this._h, C = this._c; if (!H || this._vb) return;
      const s = H.states[C.lernplan], g = H.states[C.gelernt], sk = (s ? s.last_changed : '') + '|' + (g ? g.state : '');
      if (this._vo && this._vo.sk === sk && Date.now() - this._vo.t < 1800000) return;
      this._vb = true; const t1 = Date.now(), t0 = t1 - 30 * 864e5;
      try {
        const r = await H.callWS({ type: 'history/history_during_period', start_time: new Date(t0).toISOString(), end_time: new Date(t1).toISOString(), entity_ids: [C.lernplan], minimal_response: true, no_attributes: true, include_start_time_state: true, significant_changes_only: false });
        const ts = (x) => (x.lu !== undefined ? x.lu * 1000 : new Date(x.last_updated || x.last_changed).getTime()), st = (x) => String(x.s !== undefined ? x.s : x.state);
        const V = (r[C.lernplan] || []).map((x) => ({ p: st(x), t: ts(x) })).filter((x) => x.p.length === 168);
        let akt = null, alt = null;
        for (let i = V.length - 1; i >= 0; i--) { if (!akt) { akt = V[i]; continue; } if (V[i].p !== akt.p) { alt = V[i]; break; } akt = V[i]; }
        this._vo = { t: Date.now(), sk, alt: alt ? alt.p : null, seit: akt ? akt.t : null };
      } catch (e) { this._vo = { t: Date.now(), sk, fehler: true }; }
      this._vb = false; this._k = ''; this._r();
    }
    // v4.08: { sm: Kurztext fuer die Zeile, html: Inhalt }
    _zuletzt(L, zl) {
      const v = this._vo, UA = this._U(), P = (t) => `<p>${t}</p>`; if (!v) return { sm: '', html: P('wird geladen …') };
      if (v.fehler) return { sm: '', html: P('Verlauf gerade nicht verfügbar.') };
      const tg = (t) => { const z = new Date(t), t0 = new Date(); t0.setHours(0, 0, 0, 0); const dt = Math.round((t0 - new Date(z.getFullYear(), z.getMonth(), z.getDate())) / 864e5);
        return dt <= 0 ? 'heute' : dt === 1 ? 'gestern' : 'am ' + z.toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit' }); };
      const kopf = (zl ? P(`Zuletzt nachgeschaut: ${zl}`) : '') + (UA && UA.aktiv ? P(UA.ho ? UA.wort + ' – heute zählt nicht, der Plan bleibt.' : 'Urlaub – diese Tage zählen nicht, der Plan bleibt.') : '');
      if (!v.alt) return { sm: 'keine Änderung', html: kopf + P('Noch nichts zum Vergleichen.') };
      const nm = { a: 'an', t: 'ab und zu', 0: 'aus' }, o = [];
      for (let md = 0; md < 7; md++) { let a = null;
        for (let h = 0; h <= 24; h++) { const i = md * 24 + h, k = h < 24 && v.alt[i] !== L.p[i] ? v.alt[i] + L.p[i] : null;
          if (a && k !== a.k) { o.push({ md, a: a.h, b: h, alt: a.k[0], neu: a.k[1] }); a = null; }
          if (k && !a) a = { h, k }; } }
      const li = o.slice(0, 8).map((x) => `<p data-d="${x.md}" data-h="${x.a}"><b>${LK[x.md]} ${x.a}–${x.b} Uhr</b> jetzt ${nm[x.neu]} (vorher ${nm[x.alt]})</p>`).join('');
      return { sm: o.length ? [...new Set(o.map((x) => LK[x.md]))].join(', ') + ' angepasst' : 'keine Änderung', html: kopf + (o.length ? P(`Geändert${v.seit ? ' ' + tg(v.seit) : ''}:`) + li + (o.length > 8 ? P(`… und ${o.length - 8} weitere.`) : '') : P('Keine Änderung – der Plan passt.')) };
    }
    // v4.09: Bloecke eines Urlaubstags nach dem Plan, der dann wirklich laeuft; anders = weicht vom gelernten Plan ab
    _uBl(L, md) { const A = this._tagArr(L, (md + 1) % 7), e = (h) => A[h * 60], o = []; let a = 0;
      for (let h = 1; h <= 24; h++) if (h === 24 || e(h) !== e(a)) { const I = []; for (let x = a; x < h; x++) I.push(md * 24 + x);
        o.push({ a, b: h, l: e(a), g: I.every((i) => luecke(L, i)), w: I.every((i) => zuWenig(L, i)), k: I.reduce((t, i) => t + (+L.t[i] || 0), 0), n: I.reduce((t, i) => t + (+L.n[i] || 0), 0), anders: I.some((i) => L.p[i] !== e(a)) }); a = h; }
      return o; }
    // aufklappbarer Bereich
    _panel(L, jd) {
      this._woche(); this._vorher();
      const heute = (jd + 6) % 7, d = new Date(), nh = d.getHours(), md = this._tag === null ? heute : this._tag, std = this._std === null ? nh : this._std;
      let nw = 0, ow = 0; for (let i = 0; i < 168; i++) { const f = L.f[i]; ow += f === '1' ? 1 : f === 'h' ? 0.5 : 0; }
      for (let j = 0; j < 7; j++) this._tagArr(L, j, true).forEach((c) => { nw += c === 'a' || c === 'f' ? 1 / 60 : c === 't' ? 1 / 360 : 0; });
      let zl = ''; if (L.z && L.z.state && L.z.state !== 'unknown') { const z = new Date(String(L.z.state).replace(' ', 'T')); if (!isNaN(z)) { const t0 = new Date(); t0.setHours(0, 0, 0, 0); const dt = Math.round((t0 - new Date(z.getFullYear(), z.getMonth(), z.getDate())) / 864e5);
        zl = (dt <= 0 ? 'heute' : dt === 1 ? 'gestern' : 'am ' + z.toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit' })) + ' ' + z.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' }) + ' Uhr'; } }
      // v4.09: Woche als 7 Balken – je Wochentag der naechste Termin, an Urlaubstagen mit dem Urlaubsplan
      const dat = (m) => { const x = new Date(); x.setDate(x.getDate() + ((m - heute + 7) % 7)); return x; }, url = (m) => this._uAm(dat(m)), U = this._U();
      const pc = (m) => (m / 14.4).toFixed(2), u = url(md), sel = (u ? this._uBl(L, md) : bloecke(L, md)).find((b) => std >= b.a && std < b.b), nm = { a: 'an', t: 'ab und zu', 0: 'aus' };
      const ui = `<ha-icon icon="${U ? U.ic : 'mdi:airplane'}"></ha-icon>`;
      const woche = LK.map((x, m) => `<div class="wr${m === heute ? ' h' : ''}" data-w="${m}"><span><em>${x}</em>${url(m) ? ui : ''}</span><div class="bar">${this._segL(L, (m + 1) % 7).map(([a, b, l]) => `<i class="${l === 't' ? 'tz' : ''}" style="left:${pc(a)}%;width:${pc(b - a)}%"></i>`).join('')}${m === md ? `<u style="left:calc(${pc(sel.a * 60)}% - 2px);width:calc(${pc((sel.b - sel.a) * 60)}% + 4px)"></u>` : ''}${m === heute ? `<b style="left:${pc(nh * 60 + d.getMinutes())}%"></b>` : ''}</div></div>`).join('');
      const fx = u ? [] : this._fxSeg((md + 1) % 7).filter(([x, y]) => x < sel.b * 60 && y > sel.a * 60);
      const zu = fx.length ? ` Fixzeit ${fx.map(([x, y]) => hm(x) + '–' + (y >= 1440 ? '24:00' : hm(y))).join(', ')} Uhr läuft immer.` : '';
      const wo = U ? U.wort : 'Urlaub', gr = u === 'zu Hause' ? `${wo}: jeder Tag wie am Wochenende – ${sel.l === 'a' ? 'läuft durch.' : sel.l === 't' ? 'läuft alle 30 Min. für 5 Min.' : 'Pumpe bleibt aus.'}` : u === 'weg' && sel.anders ? 'Urlaub: sparsamer – läuft nur alle 30 Min. für 5 Min.' : grund(sel, md);
      const Z = this._zuletzt(L, zl), mo = (k, t, sm, c) => `<div class="mo${this._mo[k] ? ' o' : ''}" data-o="${k}"><span>${t}${sm ? `<small>${sm}</small>` : ''}</span><ha-icon icon="mdi:chevron-right"></ha-icon></div>${this._mo[k] ? `<div class="mi">${c}</div>` : ''}`;
      return `<div class="lp">
        ${this._echt(ow, nw)}
        ${this._urlaub()}
        <div class="wk">${woche}<div class="ax"><span>0</span><span style="left:25%">6</span><span style="left:50%">12</span><span style="left:75%">18</span><span style="left:100%">24 Uhr</span></div></div>
        <div class="ex"><b>${U ? LK[md] + ' ' + dm(ymd(dat(md))) : LD[md]} · ${sel.a}–${sel.b} Uhr · ${nm[sel.l]}</b>${gr}${zu}</div>
        <div class="lg"><span><i></i>an</span><span><i class="tz"></i>ab und zu</span><span><i class="o"></i>aus</span>${LK.some((x, m) => url(m)) ? `<span>${ui}${wo}</span>` : ''}</div>
        ${mo('g', 'Zuletzt gelernt', Z.sm, Z.html)}
        ${mo('s', 'So funktioniert’s', '', '<p>Jede Nacht um 3 Uhr schaut der Plan, wann ihr an den letzten 4 gleichen Wochentagen Wasser gebraucht habt, und stellt die Pumpe danach ein. Ist niemand zu Hause, bleibt sie aus.</p><p>Die Fixzeit (Helfer „Zirkulation Fixzeiten“) läuft immer, außer im Urlaub, im Home Office und an freien Tagen.</p><p>Urlaub zu Hause, Home Office und freie Tage (Feiertage, 24.12., 31.12.): jeder Tag gleich, nach den Zeiten von Samstag und Sonntag zusammen. Urlaub weg: statt „an“ nur ab und zu. Diese Tage zählen nicht zum Lernen.</p>')}
      </div>`;
    }
    _r() {
      const H = this._h, C = this._c; if (!H || !C) return; if (this._ed && !this._force && this.shadowRoot) return;
      const s = H.states[C.entity], sp = H.states[C.zeitplan], an = H.states[C.anwesenheit];
      const d = new Date(), now = d.getHours() * 60 + d.getMinutes(), day = d.getDay();
      const UR = this._U(), uw = !!(UR && UR.aktiv && UR.art === 'weg'); // v3.82: Urlaub weg -> laeuft auch ohne Anwesenheit
      const on = s && s.state === 'on', home = uw || !an || !(an.state === '0' || an.state === 'off' || an.state === 'not_home'), plan = sp && sp.state === 'on';
      const S = this._seg(day), cur = S.find(([a, b]) => now >= a && now < b);
      // naechster Start (bis 7 Tage voraus); Start um 0:00 direkt nach 24:00 des Vortags zaehlt nicht als neuer Start
      let nx = null;
      for (let k = 0; k < 8 && !nx; k++) { const dd = (day + k) % 7, L = this._seg(dd), prev = this._seg((dd + 6) % 7);
        for (const [a] of L) { const t = a + k * 1440; if (t > now && !(a === 0 && prev.some(([, b]) => b === 1440))) { nx = { t, k, dd }; break; } } }
      let sub;
      if (!home) sub = 'pausiert · niemand zu Hause';
      else if (on && cur) sub = `<span style="color:${G}">an</span> · Zeitplan bis ${hm(cur[1] === 1440 ? 1440 : cur[1]).replace(/^00:00$/, '24:00')} Uhr`;
      else if (on) sub = `<span style="color:${G}">an</span> · außerhalb des Zeitplans`;
      else if (nx) sub = `nächster Start ${nx.k === 0 ? '' : nx.k === 1 ? 'morgen ' : WD[nx.dd] + ' '}${hm(nx.t % 1440)} Uhr${nx.k === 0 ? ' · in ' + dauer(nx.t - now) : ''}`;
      else sub = plan ? 'Zeitplan aktiv' : 'aus';
      // v3.69: Untertitel nach Lernplan
      const L = this._L();
      if (L && home) {
        const A = this._tagArr(L, day), cur = A[now], bis = (x) => (x >= 1440 ? '24:00' : hm(x));
        if (cur === 'a' || cur === 'f') { let e = now; while (e < 1440 && (A[e] === 'a' || A[e] === 'f')) e++;
          const fest = A.slice(now, e).includes('f');
          sub = `<span style="color:${G}">läuft bis ${bis(e)} Uhr</span>${fest ? ' · Fixzeit' : ''}${e < 1440 && A[e] === 't' ? ' · danach ab und zu' : ''}`; }
        else if (cur === 't') { const p = now % 30 < 5; const n30 = (Math.floor(now / 30) + 1) * 30;
          const pe = Math.floor(now / 30) * 30 + 5;
          sub = p || on ? `<span style="color:${G}">läuft bis ${bis(pe)} Uhr</span> · ab und zu` : `ab und zu · läuft ab ${bis(n30)} Uhr · in ${dauer(n30 - now)}`; }
        else if (on) sub = `<span style="color:${G}">läuft</span> · geht gleich aus`;
        else if (nx) sub = `läuft ab ${nx.k === 0 ? '' : nx.k === 1 ? 'morgen ' : WD[nx.dd] + ' '}${hm(nx.t % 1440)} Uhr${nx.k === 0 ? ' · in ' + dauer(nx.t - now) : ''}`;
        else sub = 'aus';
        if (UR && UR.aktiv) sub = UR.wort + ' · ' + sub;
      }
      const icon = on ? C.icon_an : C.icon_aus, col = on ? G : !home ? '#8e8e93' : 'var(--primary-text-color)';
      // v3.57: Zeitplan-Stuecke, in denen niemand zu Hause und die Pumpe aus war (nur Vergangenes)
      const hv = this._hv || { on: [], weg: [] }, cut = (A, B) => { const o = []; A.forEach(([a, b]) => B.forEach(([c, e]) => { const x = Math.max(a, c), y = Math.min(b, e); if (y > x) o.push([x, y]); })); return o; };
      const aus = (L) => { const o = []; let p = 0; L.slice().sort((x, y) => x[0] - y[0]).forEach(([a, b]) => { if (a > p) o.push([p, a]); p = Math.max(p, b); }); if (p < now) o.push([p, now]); return o; };
      const pz = cut(cut(S.map(([a, b]) => [a, Math.min(b, now)]).filter(([a, b]) => b > a), hv.weg), aus(hv.on)).filter(([a, b]) => b - a >= 1);
      const lauf = Math.round(hv.on.reduce((t, [a, b]) => t + (b - a), 0) + (on && hv.end ? Math.max(0, now - hv.end) : 0));
      const sch = pz.map(([a, b]) => `<s style="left:${(a / 14.4).toFixed(2)}%;width:${((b - a) / 14.4).toFixed(2)}%"></s>`).join('');
      const bar = S.length ? `<div class="tl"><div class="bar${!home ? ' p' : ''}">${(L ? this._segL(L, day) : S.map(([a, b]) => [a, b, 'a'])).flatMap(([a, b, l]) => (!home && a < now && b > now) ? [[a, now, l], [now, b, l]] : [[a, b, l]]).map(([a, b, l]) => `<i class="${b <= now ? 'v' : (!home ? 'f' : '')}${l === 't' && home ? ' tz' : ''}" style="left:${(a / 14.4).toFixed(2)}%;width:${((b - a) / 14.4).toFixed(2)}%"></i>`).join('')}${sch}<b style="left:${(now / 14.4).toFixed(2)}%"></b></div><div class="ax"><span>0 Uhr</span><span style="left:25%">6 Uhr</span><span style="left:50%">12 Uhr</span><span style="left:75%">18 Uhr</span><span style="left:100%">24 Uhr</span></div>${this._hv ? `${pz.length ? '<div class="rt lg"><i></i>aus, niemand zu Hause</div>' : ''}<div class="rw"><div class="rt">heute gelaufen: <b>${lauf ? dauer(lauf) : '–'}</b></div>${L ? `<div class="lx${this._auf ? ' o' : ''}" data-x="1">Lernplan<ha-icon icon="mdi:chevron-right"></ha-icon></div>` : ''}</div>` : (L ? `<div class="rw"><span></span><div class="lx${this._auf ? ' o' : ''}" data-x="1">Lernplan<ha-icon icon="mdi:chevron-right"></ha-icon></div></div>` : '')}</div>${L && this._auf ? this._panel(L, day) : ''}` : '';
      const k = [icon, col, !home, C.name, sub, bar].join('|'); if (k === this._k) return; this._k = k;
      if (!this.shadowRoot) { const r = this.attachShadow({ mode: 'open' }); r.innerHTML = `<style>${CSS}</style><div class="t"><span class="ic" data-m="1"></span><span class="nm" data-m="1"></span><ha-entity-toggle></ha-entity-toggle></div><div id="tl"></div>`;
        r.addEventListener('change', (e) => { const i = e.target.closest && e.target.closest('[data-uv]'); if (i && this._ed) this._ed[i.dataset.uv] = i.value; });
        r.addEventListener('click', (e) => { const x = e.target.closest('[data-x]'), dd = e.target.closest('[data-d]');
          const ua = e.target.closest('[data-ua]'), uk = e.target.closest('[data-uk]');
          if (ua) { e.stopPropagation(); this.shadowRoot.querySelectorAll('[data-uv]').forEach((i) => { this._ed[i.dataset.uv] = i.value; }); this._ed.art = ua.dataset.ua; this._rf(); return; }
          if (uk) { e.stopPropagation(); this._uAkt(uk.dataset.uk); return; }
          if (x) { e.stopPropagation(); this._auf = !this._auf; if (!this._auf) { this._tag = null; this._std = null; this._mo = {}; this._ed = null; } this._rf(); return; }
          const wr = e.target.closest('[data-w]'), mo = e.target.closest('[data-o]');
          if (wr) { e.stopPropagation(); const q = wr.querySelector('.bar').getBoundingClientRect(); this._tag = +wr.dataset.w; this._std = Math.max(0, Math.min(23, Math.floor((e.clientX - q.left) / q.width * 24))); this._rf(); return; }
          if (mo) { e.stopPropagation(); this._mo[mo.dataset.o] = !this._mo[mo.dataset.o]; this._rf(); return; }
          if (dd) { e.stopPropagation(); this._tag = +dd.dataset.d; this._std = +dd.dataset.h; this._rf(); return; }
          if (e.target.closest('[data-m]')) this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: this._c.entity }, bubbles: true, composed: true })); }); }
      const r = this.shadowRoot;
      r.querySelector('.ic').innerHTML = `<ha-icon${on ? ' class="an"' : ''} icon="${icon}" style="color:${col}"></ha-icon>${!home ? '<span class="pb"><ha-icon icon="mdi:pause-circle"></ha-icon></span>' : ''}`;
      r.querySelector('.nm').innerHTML = `${C.name || (s && s.attributes.friendly_name) || ''}<small>${sub}</small>`;
      r.getElementById('tl').innerHTML = bar;
      const t = r.querySelector('ha-entity-toggle'); if (t) { t.hass = H; t.stateObj = s; }
    }
  }
  customElements.define(TAG, Z);
})();
