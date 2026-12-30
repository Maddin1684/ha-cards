// sauger-karte-card v3.75 (30.12.2026): Pflege (Wischpad reinigen, Wasser, Staub) gelb statt rot „Fehler“
// sauger-karte-card v3.74 (28.12.2026): Auswahl-Pille in Glas statt festem Grau (--auswahl-pille aus bewegung.js)
// sauger-karte-card v3.73 (28.12.2026): Umschalter wie beim Alarm – gewaehlter Teil gleitet (bewegung.js), auch ziehbar (Geschoss)
// sauger-karte-card v3.72 (28.12.2026): Rundung der Kaesten 18 statt 10 (gemeinsame Variable --kasten-rundung aus bewegung.js)
// sauger-karte-card v3.71 (23.12.2026): Hindernisse des kompletten Durchgangs – die gesammelte Liste (sensor.sauger_hindernisse_liste_<etage>) hat Vorrang vor der Liste des Saugers, der nach einer Stoerung alles davor verwirft; Neues kommt sofort dazu, bis die Automation es gesichert hat.
// sauger-karte-card v3.70 (18.12.2026): Hindernisfotos auch nach dem Ende der Reinigung – gesicherte Fotos aus /local/sauger/hindernisse/<etage>_<id>.jpg, wenn die Dreame-Karte sie nicht mehr liefert (z. B. nach Fehler/Abbruch).
// sauger-karte-card v3.69 (14.12.2026): echtes 'seit' (__echtSeit v2) fragt nach einem HA-Neustart erneut nach, statt die Neustart-Zeit zu merken.
// sauger-karte-card v3.68 (14.12.2026): gesicherte Hindernisse zuerst aus sensor.sauger_hindernisse_liste_<etage> (Paket, unbegrenzt), Textfelder als Rueckfall.
// sauger-karte-card v3.67 (14.12.2026): gesicherte Hindernisse aus 4 Textfeldern je Etage (_2, _3, _4) – vorher nach 7 Hindernissen abgeschnitten.
// sauger-karte-card v3.65 (06.12.2026): Warn-Kacheln (z. B. Wassertank leer) blinken nicht mehr – bleiben rot.
// sauger-karte-card v3.66 (07.12.2026): Hindernisfotos laden sofort – Vorschaubilder werden schon beim Oeffnen des Dashboards im Hintergrund geholt (4 parallel statt einzeln nacheinander), bleiben gemerkt und laden nicht mehr bei jedem Token-Wechsel neu; Grossbild erst im Vollbild.
// sauger-karte-card v3.64 (05.12.2026): gemerkte Fahrspur und Hindernisse je Etage getrennt (gleiche map_id bei OG/DG legte die OG-Spur auf die DG-Karte).
// sauger-karte-card v3.63 (05.12.2026): Mopp-Waesche nach Ende (Sauger zurueck in die Station gestellt, meldet 'cleaning') gilt nicht mehr als neue Reinigung – Karte, Fahrspur und Hindernisse des Tages bleiben stehen; neue Reinigung erst bei task_status 'cleaning'.
// sauger-karte-card v3.62 (05.12.2026): 'seit' im Fehler-Hinweis aus dem Verlauf – ein HA-Neustart setzt die Zeit nicht mehr zurueck.
// sauger-karte-card v3.61 (05.12.2026): Wassertank 'Gefüllt' als Pille oben rechts (wie 'Geleert' bei der Waschmaschine) statt Knopf im Hinweis.
// sauger-karte-card v3.60 (05.12.2026): Hinweis 'Wassertank füllen' – Zeile 'Nächste Reinigung' gelb mit Knopf 'Gefüllt', wenn seit dem Füllen so viele Reinigungen liefen wie die Grenze (Standard 2).
// sauger-karte-card v3.59 (05.12.2026): Naechste Reinigung als 'Morgen 05:30 Uhr'; heute/morgen Zeile gruen hervorgehoben.
// sauger-karte-card v3.58 (04.12.2026): Fehler-Hinweis mit Tag ('seit gestern 22:30 Uhr').
// sauger-karte-card v3.57 (04.12.2026): Hindernisse – kurzer Halt in der Station mitten in der Reinigung setzte die Zaehlung zurueck (nur noch die Hindernisse danach, z. B. Bad); Ausgangsstand gilt jetzt fuer die ganze Reinigung.
// sauger-karte-card v3.57 (04.12.2026): Hindernisse – kurzer Halt in der Station mitten in der Reinigung setzte die Zaehlung zurueck (nur noch Bad); Ausgangsstand jetzt fest am Beginn der Reinigung.
// sauger-karte-card v3.56 (02.12.2026): Zeilen-Symbole sitzen auf Hoehe der ersten Zeile (wie Wetterstation), Text oben buendig.
// sauger-karte-card v3.55 (02.12.2026): Zeilen-Layout – Fehler als kleiner roter Kasten eingerueckt unter der Sauger-Zeile (wie Hindernisse)
// sauger-karte-card v3.54 (02.12.2026): Zeilen-Layout – Fehler steht in der Zeile Saugroboter (rot), Wassertank als eingerueckter Hinweis darunter
// sauger-karte-card v3.53 (02.12.2026): Zeilen-Layout – 'xx % geschafft' bzw. 'noch xx min' direkt ueber dem Balken
// sauger-karte-card v3.52 (02.12.2026): Zeilen-Layout – Akku immer oben rechts, Fortschritt als gruenes 'xx % geschafft' im Untertext, keine eigene Akku-Zeile
// sauger-karte-card v3.51 (02.12.2026): Zeilen-Layout – Akku-Zeile mit Balken
// sauger-karte-card v3.50 (02.12.2026): Zeilen-Layout – keine doppelten Zustandstexte
// sauger-karte-card v3.49 (02.12.2026): Zeilen-Layout – beim Laden Ladebalken unter der Sauger-Zeile
// sauger-karte-card v3.48 (02.12.2026): Werte (Akku, Datum, Zustand) immer auf Hoehe der ersten Zeile statt mittig
// sauger-karte-card v3.47 (02.12.2026): Zeilen-Layout – Akku-Symbol am Prozentwert, Hindernisse eingerueckt an der zugehoerigen Zeile, Test-Tasten (test: true) zum Durchspielen der Zustaende
// sauger-karte-card v3.46 (02.12.2026): Option layout: zeilen – Darstellung wie Waschmaschine/Trockner (Zeilen statt Kacheln), zuerst im Test-Bereich
// sauger-karte-card v3.45 (02.12.2026): kein Akku-Balken bei 100 %; Hindernis-Hinweis bricht in schmalen Kacheln (iPad) sauber um statt '23 Hin…'
// sauger-karte-card v3.44 (02.12.2026): Restzeit bzw. Fortschritt unter dem Balken statt in der Zeile darueber
// sauger-karte-card v3.43 (02.12.2026): Balken im Zustand zeigt, was gerade passiert (Reinigungs-/Trocknungsfortschritt, sonst Akku); eigene Kacheln Reinigungsfortschritt/Trocknung entfallen
// sauger-karte-card v3.42 (02.12.2026): Akku klein rechts in der Kopfzeile 'Zustand'; Zusatzzeile bricht um; Hindernisse direkt unter der letzten Reinigung, naechste Reinigung darunter
// sauger-karte-card v3.41 (02.12.2026): Akku klein rechtsbuendig ueber dem Akku-Balken (neben der Zusatzzeile) statt hinter dem Zustand
// sauger-karte-card v3.40 (02.12.2026): Zwischenwaesche des Mopps (Sauger meldet dabei 'returning') wird als 'Mopp wird zwischendurch gewaschen' angezeigt
// sauger-karte-card v3.39 (02.12.2026): Hindernisse vor einem Fehler bleiben sichtbar – ein Fehler beendet die Reinigung nicht, der Ausgangsstand wird erst in der Station verworfen
// sauger-karte-card v3.38 (02.12.2026): Zustand mit Zusatzzeile (unterwegs: aktueller Raum, in der Station: lädt / wäscht Mopp / entleert); naechste Reinigung nur, wenn der Sauger in der Station steht; Fehler ohne Hinweis auf den roten Ring
// sauger-karte-card v3.37 (01.12.2026): Hindernis-Hinweis im einheitlichen Stil (Ecken 10, Abstand 6/10, Icon 16, Hintergrund 14 %)
// sauger-karte-card v3.36 (01.12.2026): Modus-Symbol wieder blau (Wasser/Wischen).
// sauger-karte-card v3.35 (01.12.2026): naechster Termin wieder mit Kalender-Symbol (grau, unterscheidet sich von 'Letzte Reinigung'); Modus-Symbol grau statt blau.
// sauger-karte-card v3.34 (01.12.2026): naechster Termin mit Symbol mdi:update (Gegenstueck zu 'Letzte Reinigung' mdi:history) in Grau statt blauem Kalender.
// sauger-karte-card v3.33 (01.12.2026): Schriften einheitlich – Nebenzeilen 12 px in Sekundaerfarbe (wie Untertexte der anderen Karten), naechster Termin nicht mehr fett.
// sauger-karte-card v3.32 (01.12.2026): naechste Reinigung nur mit Kalender-Symbol statt Wort 'naechste' (passt aufs iPad).
// sauger-karte-card v3.31 (01.12.2026): Zeile 'naechste' einzeilig (Wert wurde auf dem iPad als eigener Block umgebrochen).
// sauger-karte-card v3.30 (01.12.2026): Kachel 'Letzte Reinigung' zeigt darunter die naechste geplante Reinigung aus der Automation 'Saugroboter Zeitplan' (Uhrzeit + Wochentage der Ausloeser; 'Zeitplan aus', wenn die Automation aus ist).
// sauger-karte-card v3.29 (01.12.2026): Akku in der Zustands-Kachel mit kleinem Batterie-Symbol statt Trennpunkt.
// sauger-karte-card v3.28 (01.12.2026): Hindernisse als rot getoenter Hinweis-Kasten in der Kachel 'Letzte Reinigung' (antippen = Fotogalerie) statt Pille.
// sauger-karte-card v3.27 (01.12.2026): Modus-Auswahl schliesst auf dem iPad nicht mehr von selbst (Feld wurde bei jedem Update neu gezeichnet).
// sauger-karte-card v3.26 (01.12.2026): Modus als schlichtes Auswahlfeld (eine Zeile, natives Menue) statt Umschalter – ueberlappte auf dem iPad.
// sauger-karte-card v3.25 (01.12.2026): Akku in die Zustands-Kachel (farbiger Wert + Verlaufsbalken), Reinigungsmodus als Umschalter ueber der Karte (Saugen/Wischen/Beides/Nacheinander) statt Pillen.
// sauger-karte-card (30.11.2026): Kartentitel-Groesse aus dem Theme (--ha-card-header-font-size, wie native Karten z. B. Raumklima)
// sauger-karte-card v3.23 (30.11.2026): Groessen/Rundungen vereinheitlicht – Symbol-Kachel 28 px / Rundung 7 wie Alarm, Energie, Sauna.
// sauger-karte-card v3.22 (30.11.2026): Karte bleibt bei Fehler/offline nicht leer – letzte gute Karte je Etage (Raeume, Kalibrierung, Station) wird gemerkt und genutzt; Position notfalls ueber die Etagen-Auswahl; Fehler-Markierung als doppelter roter Puls-Ring.
// sauger-karte-card v3.21 (30.11.2026): Flur wurde faelschlich als gewischt (blau) markiert – Grundfarbe eines Raums zaehlt nicht mehr als gereinigt.
// sauger-karte-card v3.20 (30.11.2026): Fahrspur und Hindernisse der heutigen Reinigung fehlten – der Verlauf kennt die Etage nicht; jetzt wird die heute gereinigte Etage aus den Sicherungen (input_text.sauger_hindernisse_/sauger_position_<etage>) erkannt.
// sauger-karte-card v3.19 (30.11.2026): Position wird jede Minute gesichert (input_text.sauger_position_<etage>); bei Fehler roter pulsierender Punkt und im Fehler-Kasten 'steht in <Raum> · ca. x m von der Station · seit hh:mm' – auch wenn der Sauger offline ist.
// sauger-karte-card v3.18 (29.11.2026): visueller Editor (wichtigste Felder + Weitere Optionen).
// sauger-karte-card v3.17 (29.11.2026): Fallback auf gesichertes Kartenbild (/local/sauger/<etage>.png) und gesicherte Hindernisse (input_text.sauger_hindernisse_<etage>) aus der Automation 'Sauger Karte – Reinigung sichern'.
// v3.16 (29.11.2026): 'Letzte Reinigung' zeigt die heutige Reinigung der gewaehlten Etage aus dem Verlauf (Beginn, Flaeche, Dauer), wenn die Integration sie nicht eingetragen hat.
// v3.15 (29.11.2026): Fahrspur/Hindernisse je Etage, wenn diese Etage heute gereinigt wurde (aus dem Verlauf des Saugers) – Dachgeschoss ohne Station fehlte.
// v3.14 (29.11.2026): waehrend einer Reinigung nur Hindernisse dieser Reinigung (alte der Etage ausgeblendet); sonst nur, wenn die Hindernisse dieser Etage heute zuerst gesehen wurden.
// v3.13 (29.11.2026): Hindernisse und Fahrspuren nur noch am Tag der Reinigung (und waehrend sie laeuft).
// v3.12 (27.11.2026): Konfig 'bild_ohne_symbole: true' – wenn in der Dreame-Integration Raumnamen/Nummern/Hindernisse/Roboter/Basis im Kartenbild ausgeblendet sind, wird nichts mehr ausgespart (vollstaendige Spuren).
// v3.11 (27.11.2026): Fahrspuren unter Raumnummer/Namenspille/Nadeln werden ergaenzt (Bahnen, die beidseits weiterlaufen, werden durchgezogen).
// v3.10 (27.11.2026): Raumnummer als Kreis und Namenspille als Kapsel ausgespart statt als Rechteck – kein Viereck mehr in der Spur.
// v3.9 (27.11.2026): Fahrspuren wieder wie vorher (zart); Raumbeschriftung nur noch eng um Nummernkreis und Namenspille ausgespart – vorher fiel ein grosser Kasten weg, auf dem Wohnen-Teppich fehlten dadurch Bahnen und die unteren Kreise.
// v3.8: Fahrspuren kraeftiger (rueckgaengig).
// v3.7 (27.11.2026): Luecken in gereinigten Flaechen (z. B. Wohnen) werden geschlossen (Konfig 'luecken' in px, Standard 30).
// v3.6 (27.11.2026): Trocknungsbalken mit Verlauf rot -> gruen wie Fortschritt.
// v3.5 (27.11.2026): gereinigte Flaeche zusaetzlich als Band um die Saugbahnen (halbe Saugerbreite) – unabhaengig von Farben, damit iPhone/iPad und Teppiche wie in der Dreame-App aussehen.
// v3.4 (27.11.2026): Kartenbild ohne Farbraum-Umrechnung lesen (iPhone/iPad lieferte leicht andere Farben); Teppichmuster toleranter erkannt.
// v3.3 (27.11.2026): Luecken unter Raumnamen (Nummer + Name) vollstaendig aus der Umgebung gefuellt.
// v3.2 (27.11.2026): Teppichflaechen (Schachbrettmuster ohne helles Band) gelten als gereinigt, wo Saugbahnen liegen – z. B. Teppich in Wohnen unter den Kreisen.
// v3.1 (27.11.2026): Ausblenden per Raumname und Etage (map_id der Integration wechselt); Loecher unter Raumnamen/Nadeln werden aus der Umgebung gefuellt; leicht abgedunkelte Flaechen (Fugen, Teppich) zaehlen als gereinigt.
// v3.0 (27.11.2026, Wunsch Martin): Reinigungsspur genauer – gereinigte Flaeche je Raum ueber dessen Grundfarbe erkannt (auch gelbe Raeume wie Esszimmer/Spielzimmer), Beschriftungen und Nadeln exakt ausmaskiert statt grosser Kaesten; Bereiche per Konfig 'ausblenden' entfernbar (Terrasse); Hindernis-Pille oeffnet scrollbare Galerie (Foto, was erkannt wurde, Raum, Trefferquote); grosse Partikel mit Staub-Symbol in Apple-Gelb.
// v2.9 (27.11.2026, Wunsch Martin): am Tag einer erfolgreichen Reinigung gruener Kasten mit Zusammenfassung (Uhrzeit von–bis, Flaeche, Dauer, CleanGenius, nicht erreichte Raeume mit Grund).
// v2.8 (26.11.2026, Wunsch Martin): Pillen Modus/Akku/Hindernisse gleich gross wie die Kopf-Pillen (13 px, 30 px hoch, Symbol 16 px).
// v2.7 (26.11.2026, Wunsch Martin): Steuerung als Pille oben rechts wie Beleuchtung/Rollos – Alle reinigen (gruenes Sauger-Symbol), waehrend der Reinigung Pausieren (gelb) und Zur Station (rot), pausiert Fortsetzen (gruen); Akku als Pille neben dem Reinigungsmodus.
// v2.6 (26.11.2026): Karte erscheint auch, wenn die Integration die Kalibrierung verworfen hat (wird je Karte gemerkt; sonst Bild abrufen, damit sie neu gemeldet wird).
// v2.5 (25.11.2026): Kachelwerte in normaler Schrift statt fett (passend zu den anderen Karten).
// v2.4 (25.11.2026): Wischflaeche in tieferem Blau (#0058e6, dunkler als Apple-Blau) statt Hellblau.
// v2.3 (25.11.2026): Wischflaeche etwas kraeftiger in hellem Apple-Wasserblau (#64d2ff).
// v2.2 (25.11.2026): ausgewaehlte Raeume dezent in Orange #f56300 statt Blau.
// v2.1 (25.11.2026): Wischband nur noch ein Hauch Blau; Etagenschalter dezent (zarte Spur, ausgewaehlte Etage leicht grau, andere in Sekundaerfarbe).
// v2.0 (25.11.2026): Hindernisse als dezente rot getoente Mini-Kapsel mit kleinem Symbol (groessere unsichtbare Tippflaeche).
// v1.9 (25.11.2026): Reinigungsspur dezenter (Saugspur zartgrau, Wischband nur ein Hauch blau).
// v1.8 (25.11.2026): Raumnamen ohne Schatten, in leicht transparenter grauer Kapsel.
// v1.7 (25.11.2026): Raumnamen kleiner und dezent (ohne Kapsel, gedaempftes Grau).
// v1.6 (25.11.2026): kompakter – Karte hoechstens 280 px hoch (mittig), engere Abstaende, flachere Kacheln/Knoepfe.
// v1.5 (25.11.2026): Kachelwerte (z. B. Zustand) brechen um statt abgeschnitten zu werden.
// v1.4 (25.11.2026): Kopf wie die anderen Karten (z. B. Luftqualitaet): Titel 'Saugroboter' 24 px ohne Symbol, Akku rechts; Untertitel entfaellt (Zustand steht in den Kacheln).
// v1.3 (25.11.2026): letzte Hindernisse (mit Fotos) und letzte Reinigungsspur werden je Etage gemerkt und weiter gezeigt, wenn die Integration die Karte neu laedt und sie dabei verwirft.
// v1.2 (25.11.2026): Raeume einfarbig dezent (ausgewaehlt blau, aktueller Raum pulsiert), Reinigungsspur aus dem Kartenbild (gesaugt feine weisse Linie, gewischt zartblaues Band), Hindernisse in Apple-Rot, Fortschritt als Farbverlauf-Balken, Modus-Kapsel antippen = Modus waehlen (nur einstellen, startet nicht).
// v1.1 (25.11.2026): alles auf einen Blick statt 3 Tabs – Status-Kacheln (Zustand, letzte Reinigung, Fortschritt/Trocknung als Balken, Wassertank/Fehler nur bei Bedarf), Etagenwahl (input_select.karte) als Segmentschalter; Teppiche und 'Ignorieren' entfernt.
// v1.0 (25.11.2026): Saugroboter-Karte im Apple-Stil – Raumformen aus der Dreame-Karte (camera.*_map)
// neu gezeichnet (runde Ecken, Apple-Farben halbtransparent, feiner weisser Rand), Teppiche gepunktet, Basis und Roboter,
// Hindernisse als orange Symbole: Antippen oeffnet direkt das Foto des Saugers (Art, Trefferquote, Raum) mit 'Ignorieren';
// Raeume antippen = auswaehlen, Knopf startet nur diese Raeume (dreame_vacuum.vacuum_clean_segment), sonst 'Alle reinigen'.
// Konfiguration: entity (vacuum.*), map (camera.*_map), optional title.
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
  const TAG = 'sauger-karte-card';
  if (customElements.get(TAG)) return;
  // Pflege statt Stoerung – gleiche Liste wie in akuthinweis-card.js
  const saugerPflege = (c) => { if (/pump|block|leak|fault|fail|motor|stuck|not_working/.test(c)) return ''; const L = [[/^clean_mop_pad$/, 'Wischpad reinigen'], [/^box_full$/, 'Staubbehälter leeren'], [/^dust_bag_full$/, 'Staubbeutel wechseln'], [/^dirty_(water_)?tank/, 'Schmutzwasser leeren'], [/^(waterbox_empty|water_tank|clean_(water_)?tank)/, 'Frischwasser füllen'], [/^washboard/, 'Waschbrett reinigen']]; const x = L.find(([r]) => r.test(c)); return x ? x[1] : ''; };
  const C = { green: '#30d158', yellow: '#ffd60a', orange: '#ff9f0a', red: '#ff453a', purple: '#bf5af2', blue: '#0a84ff', teal: '#64d2ff', pink: '#ff375f' };
  const SELC = '#f56300'; // ausgewaehlte Raeume (Martins Orange)
  const ROOMC = [C.green, C.blue, C.yellow, C.teal, C.orange, C.purple, C.pink, C.red]; // nach Reinigungsreihenfolge (order)
  const OBST = [[/partikel|particle|dust|krümel/i, 'mdi:grain'], [/stecker|kabel|cable|wire/i, 'mdi:power-socket-eu'], [/textil|socke|sock|kleid|cloth/i, 'mdi:tshirt-crew-outline'], [/schuh|shoe/i, 'mdi:shoe-sneaker'],
    [/basis|möbel|fuß|base|furniture/i, 'mdi:table-furniture'], [/kot|poop|exkrement/i, 'mdi:emoticon-poop-outline'], [/haustier|pet|hund|katze/i, 'mdi:paw'], [/waage|scale/i, 'mdi:scale-bathroom'], [/.*/, 'mdi:alert-outline']];
  const STATE = { docked: 'Angedockt', cleaning: 'Reinigt', returning: 'Fährt zur Basis', paused: 'Pausiert', idle: 'Bereit', error: 'Fehler' };
  const MODE = { 'Sweeping': 'Saugen', 'Mopping': 'Wischen', 'Sweeping and mopping': 'Saugen + Wischen', 'Mopping after sweeping': 'Erst saugen, dann wischen' };
  const esc = (s) => String(s == null ? '' : s).replace(/[<>&"]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' }[c]));
  const slug = (t) => String(t || '').toLowerCase().replace(/ä/g, 'a').replace(/ö/g, 'o').replace(/ü/g, 'u').replace(/ß/g, 'ss').replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '');
  // v3.65: Hindernis-Vorschaubilder (480 px) im Speicher, Schluessel id@x,y (unabhaengig vom wechselnden Zugriffs-Token)
  const TH = new Map(), TP = new Map(), TF = new Map(), OK = (o) => String(o.id) + '@' + o.x + ',' + o.y;
  const Q = { n: 0, w: [] }, LIM = (fn) => new Promise((res) => { const go = () => { Q.n++; fn().finally(() => { Q.n--; res(); const nx = Q.w.shift(); if (nx) nx(); }); }; Q.n < 4 ? go() : Q.w.push(go); });
  const f1 = (v) => (Math.round(v * 10) / 10).toString();

  const CSS = `
    :host { display:block; }
    ha-card { padding:2px 14px 12px; overflow:hidden; }
    .hd { display:flex; align-items:center; gap:12px; padding:6px 0 0; margin-bottom:4px; }
    .ttl { flex:1; min-width:0; font-size:var(--ha-card-header-font-size, 24px); font-weight:400; letter-spacing:-.012em; line-height:48px; color:var(--ha-card-header-color, var(--primary-text-color)); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
    .tl { flex:0 0 28px; height:28px; border-radius:7px; background:rgba(118,118,128,.28); display:flex; align-items:center; justify-content:center; }
    .tl ha-icon { --mdc-icon-size:18px; color:#fff; display:flex; }
    .nm { flex:1; min-width:0; }
    .nm b { display:block; font-size:15px; font-weight:500; color:var(--primary-text-color); }
    .nm span { display:block; font-size:12px; color:var(--secondary-text-color); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
    .fl { position:relative; isolation:isolate; touch-action:pan-y; display:flex; padding:2px; border-radius:var(--kasten-rundung,18px); background:rgba(118,118,128,.2); margin-bottom:8px; }
    .fl:empty { display:none; }
    .fl button { flex:1; border:0; background:none; color:var(--primary-text-color); font:inherit; font-size:13px; line-height:18px; padding:7px 8px; border-radius:var(--kasten-rundung,18px); cursor:pointer; -webkit-tap-highlight-color:transparent; }
    .fl button { color:var(--secondary-text-color); }
    .fl button.on { background:var(--auswahl-pille,rgba(255,255,255,.2)); color:#fff; }
    .md { position:relative; display:flex; align-items:center; gap:8px; height:32px; padding:0 10px; border-radius:9px; background:rgba(118,118,128,.12); margin-bottom:8px; font-size:13px; color:var(--secondary-text-color); }
    .md:empty { display:none; }
    .md ha-icon { --mdc-icon-size:16px; display:flex; flex:none; }
    .md .mi { color:${C.blue}; }
    .md b { flex:1; min-width:0; text-align:right; font-weight:400; color:var(--primary-text-color); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
    .md select { position:absolute; inset:0; width:100%; height:100%; opacity:0; cursor:pointer; font-size:16px; border:0; -webkit-appearance:none; appearance:none; }
    .tile .hw { display:flex; align-items:center; gap:8px; width:100%; box-sizing:border-box; margin-top:6px; border:0; border-radius:10px; background:rgba(255,69,58,.14); color:${C.red}; font:inherit; font-size:12px; font-weight:500; line-height:1.35; padding:6px 10px; cursor:pointer; text-align:left; -webkit-tap-highlight-color:transparent; }
    .tile .hw span { flex:1; min-width:0; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
    /* v3.45: Hindernis-Hinweis als Raster – breit: Symbol · Zahl · Hindernisse · Pfeil; schmal (iPad): Zahl oben, 'Hindernisse' darunter, nichts abgeschnitten */
    .tile { container-type:inline-size; }
    .tile .hw { display:grid; grid-template-columns:auto auto 1fr auto; grid-template-areas:'i n t c'; column-gap:6px; row-gap:1px; }
    .tile .hw .hi { grid-area:i; } .tile .hw .hn { grid-area:n; display:inline; margin:0; font-size:12px; font-weight:500; color:inherit; } .tile .hw .ht { grid-area:t; } .tile .hw .hc { grid-area:c; justify-self:end; }
    @container (max-width: 170px) { .tile .hw { grid-template-columns:auto 1fr auto; grid-template-areas:'i n c' 't t t'; padding:6px 8px; } .tile .hw .ht { font-size:11px; font-weight:400; overflow:visible; } }
    .tile .hw ha-icon { --mdc-icon-size:16px; display:flex; flex:none; color:${C.red}; animation:none; }
    .tile small .ak { margin-left:auto; flex:none; display:inline-flex; align-items:center; gap:2px; white-space:nowrap; font-size:11px; }
    .tile small .ak ha-icon { --mdc-icon-size:14px; display:flex; transform:rotate(90deg); }
    /* v3.46: Layout 'zeilen' */
    .tiles.zl { display:flex; flex-direction:column; gap:4px; }
    .zr { background:rgba(118,118,128,.12); border-radius:var(--kasten-rundung,18px); padding:0 8px; }
    .zr[data-zm] { cursor:pointer; }
    .zi { display:flex; align-items:center; gap:16px; min-height:44px; }
    .zi > ha-icon { flex:0 0 40px; --mdc-icon-size:22px; display:flex; justify-content:center; align-items:center; height:44px; align-self:flex-start; } /* v3.56: Symbol auf Hoehe der ersten Zeile wie Wetterstation */
    .zn { flex:1; min-width:0; font-size:14px; line-height:1.3; padding:13px 0 5px; align-self:flex-start; color:var(--primary-text-color); }
    .zn small { display:block; font-size:12px; color:var(--secondary-text-color); }
    .zv { flex:none; font-size:14px; white-space:nowrap; text-align:right; color:var(--primary-text-color); }
    .z1 { display:flex; align-items:baseline; justify-content:space-between; gap:10px; } .z1n { min-width:0; }
    .zbt { font-size:12px; font-weight:500; line-height:1.3; margin:-4px 0 4px 56px; color:var(--primary-text-color); }
    .zbt + .zb { margin-top:0; }
    .zb { height:4px; border-radius:2px; background:rgba(118,118,128,.3); overflow:hidden; margin:-4px 0 8px 56px; }
    .zb i { display:block; height:100%; border-radius:2px; background:linear-gradient(90deg,${C.red} 0%,${C.yellow} 50%,${C.green} 100%); transition:width .6s; }
    .zh { display:flex; align-items:center; gap:8px; width:100%; box-sizing:border-box; border:0; border-radius:10px; padding:6px 10px; font:inherit; font-size:12px; line-height:1.35; color:var(--secondary-text-color); text-align:left; -webkit-tap-highlight-color:transparent; }
    button.zh { cursor:pointer; }
    .zh ha-icon { --mdc-icon-size:16px; flex:none; display:flex; color:var(--c); } .zh span { flex:1; min-width:0; } .zh b { font-weight:500; color:var(--c); }
    .zv .zak { --mdc-icon-size:15px; display:inline-flex; vertical-align:-2px; margin-right:3px; transform:rotate(90deg); }
    .zh.zin { width:calc(100% - 56px); margin:0 0 8px 56px; }
    .zh .zfb { flex:none; border:0; border-radius:14px; padding:4px 10px; font:inherit; font-size:12px; font-weight:500; color:#1c1c1e; background:#ffd60a; cursor:pointer; -webkit-tap-highlight-color:transparent; }
    .zt { display:flex; flex-wrap:wrap; gap:4px; margin-bottom:4px; align-items:center; } .zt span { font-size:11px; color:var(--secondary-text-color); margin-right:2px; }
    .zt button { border:0; border-radius:12px; padding:4px 9px; font:inherit; font-size:11px; background:rgba(118,118,128,.24); color:var(--primary-text-color); cursor:pointer; } .zt button.on { background:#f56300; color:#fff; }
    :host([zl]) .md { height:44px; gap:16px; padding:0 8px; border-radius:var(--kasten-rundung,18px); font-size:14px; color:var(--primary-text-color); }
    :host([zl]) .md .mi { flex:0 0 40px; --mdc-icon-size:22px; justify-content:center; }
    :host([zl]) .md b { font-size:14px; }
    .tiles { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:6px; margin-bottom:8px; }
    .tile { background:rgba(118,118,128,.12); border-radius:var(--kasten-rundung,18px); padding:6px 9px; min-width:0; }
    .tile.w { grid-column:1 / -1; }
    .tile small { display:flex; align-items:center; gap:5px; font-size:11px; color:var(--secondary-text-color); }
    .tile small ha-icon { --mdc-icon-size:14px; display:flex; }
    .tile b { display:block; font-size:14px; font-weight:400; line-height:1.3; color:var(--primary-text-color); margin-top:2px; overflow-wrap:anywhere; }
    .tile .nx { display:block; margin-top:6px; padding-top:6px; border-top:.5px solid rgba(235,235,245,.12); font-size:12px; line-height:1.3; color:var(--secondary-text-color); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
    .tile .nx ha-icon { --mdc-icon-size:14px; display:inline-flex; vertical-align:-2px; margin-right:4px; color:var(--secondary-text-color); } .tile .nx b { display:inline; font-size:12px; margin:0; font-weight:400; color:var(--secondary-text-color); }
    .tile .sx { display:block; font-size:12px; color:var(--secondary-text-color); margin-top:1px; }
    .tile .bar { height:6px; border-radius:3px; background:rgba(118,118,128,.3); margin-top:6px; overflow:hidden; }
    .tile .bar i { display:block; height:100%; border-radius:3px; transition:width .6s; }
    .tile.al { background:rgba(255,69,58,.16); }
    .tile.ok { background:rgba(48,209,88,.16); }
    .tile.ok small, .tile.ok small ha-icon { color:${C.green}; }
    .tile.ok .sx { color:var(--secondary-text-color); }
    .tile.al b, .tile.al small { color:${C.red}; }
    .tile.al.pf { background:rgba(255,214,10,.14); } .tile.al.pf b, .tile.al.pf small { color:${C.yellow}; }
    .tile.al ha-icon { } /* v3.65: kein Blinken mehr bei Warnung (Gesamtkonzept: rot statt Dauerblinken) */
    @keyframes skbl { 50% { opacity:0; } }
    .mm { position:relative; display:inline-flex; }
    .menu { position:absolute; top:calc(100% + 6px); left:0; z-index:6; min-width:210px; background:#2c2c2e; border-radius:12px; padding:4px; box-shadow:0 8px 24px rgba(0,0,0,.45); display:none; }
    .menu.on { display:block; }
    .menu button { display:flex; align-items:center; gap:8px; width:100%; border:0; background:none; color:#f2f2f7; font:inherit; font-size:13px; padding:8px 10px; border-radius:8px; cursor:pointer; text-align:left; }
    .menu button:hover { background:rgba(118,118,128,.24); }
    .menu button ha-icon { --mdc-icon-size:16px; display:flex; }
    .menu button .ck { margin-left:auto; color:${C.blue}; }
    .menu small { display:block; font-size:11px; color:#8e8e93; padding:6px 10px 4px; }
    .chips { display:flex; gap:6px; flex-wrap:wrap; margin-bottom:6px; }
    .chips:empty { display:none; }
    .chip.btnc { border:0; font:inherit; font-size:13px; line-height:1; cursor:pointer; -webkit-tap-highlight-color:transparent; }
    .chip { display:inline-flex; align-items:center; gap:6px; height:30px; box-sizing:border-box; padding:0 12px 0 10px; border-radius:15px; background:rgba(118,118,128,.24); font-size:13px; line-height:1; color:var(--primary-text-color); white-space:nowrap; }
    .chip ha-icon { --mdc-icon-size:16px; display:flex; }
    .mw { position:relative; width:100%; margin:0 auto; }
    .mw svg { position:absolute; inset:0; width:100%; height:100%; display:block; }
    .mw path.rm { cursor:pointer; transition:fill-opacity .25s, stroke-width .25s; -webkit-tap-highlight-color:transparent; }
    .mw path.cur { animation:skrm 2.4s ease-in-out infinite; }
    @keyframes skpz { 0% { transform:scale(1); opacity:.9; } 100% { transform:scale(3.2); opacity:0; } }
    .ov .pz { transform-box:fill-box; transform-origin:center; animation:skpz 1.6s ease-out infinite; }
    .ov .pz2 { animation-delay:.8s; }
    @keyframes skrm { 0%,100% { fill-opacity:.07; } 50% { fill-opacity:.2; } }
    .lbl { position:absolute; transform:translate(-50%,-50%); font-size:9.5px; font-weight:500; line-height:12px; letter-spacing:.02em; color:rgba(235,235,245,.7); padding:1px 6px; border-radius:999px; background:rgba(118,118,128,.28); white-space:nowrap; pointer-events:none; }
    .lbl i { width:6px; height:6px; border-radius:50%; }
    .pin { position:absolute; transform:translate(-50%,-50%); height:16px; padding:0 5px; border-radius:999px; background:rgba(255,69,58,.2); color:${C.red}; border:0; display:flex; align-items:center; justify-content:center; cursor:pointer; -webkit-tap-highlight-color:transparent; }
    .pin::before { content:''; position:absolute; inset:-8px -6px; }
    .pin ha-icon { --mdc-icon-size:11px; display:flex; }
    .pin.gy { background:rgba(255,214,10,.22); color:${C.yellow}; }
    .og { display:grid; grid-template-rows:0fr; transition:grid-template-rows .3s ease; margin:-4px 0 0; }
    .og.on { grid-template-rows:1fr; margin-bottom:10px; }
    .og > div { overflow:hidden; min-height:0; }
    .ogs { display:flex; gap:8px; overflow-x:auto; scrollbar-width:none; -webkit-overflow-scrolling:touch; padding:2px 0; }
    .ogs::-webkit-scrollbar { display:none; }
    .ogt { flex:0 0 132px; border:0; padding:0; background:rgba(118,118,128,.12); border-radius:12px; overflow:hidden; text-align:left; font:inherit; color:var(--primary-text-color); cursor:pointer; -webkit-tap-highlight-color:transparent; }
    .ogt .im { height:88px; background:rgba(118,118,128,.3) center/cover no-repeat; display:flex; align-items:center; justify-content:center; color:#8e8e93; }
    .ogt .im ha-icon { --mdc-icon-size:30px; }
    .ogt .tx { padding:6px 8px 8px; }
    .ogt b { display:flex; align-items:center; gap:4px; font-size:12px; font-weight:400; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
    .ogt b ha-icon { --mdc-icon-size:13px; flex:0 0 13px; display:flex; }
    .ogt span { display:block; font-size:11px; color:var(--secondary-text-color); margin-top:1px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
    .msg { font-size:12px; color:var(--secondary-text-color); padding:24px 0; text-align:center; }
    .lb { position:absolute; inset:0; background:rgba(0,0,0,.62); border-radius:12px; display:flex; align-items:center; justify-content:center; opacity:0; pointer-events:none; transition:opacity .2s; z-index:5; }
    .lb.on { opacity:1; pointer-events:auto; }
    .lbx { width:90%; max-width:420px; background:#2c2c2e; border-radius:16px; overflow:hidden; }
    .lbp { position:relative; aspect-ratio:4/3; background:rgba(118,118,128,.3); display:flex; align-items:center; justify-content:center; color:#8e8e93; }
    .lbp img { width:100%; height:100%; object-fit:cover; display:block; }
    .lbp .x { position:absolute; top:8px; right:8px; width:28px; height:28px; border-radius:50%; border:0; background:rgba(0,0,0,.55); color:#fff; padding:0; cursor:pointer; display:flex; align-items:center; justify-content:center; }
    .lbp .x ha-icon { --mdc-icon-size:16px; display:flex; }
    .lbi { padding:10px 12px; display:flex; align-items:center; gap:8px; }
    .lbi div { flex:1; min-width:0; }
    .lbi b { display:block; font-size:15px; font-weight:500; color:#f2f2f7; }
    .lbi span { display:block; font-size:12px; color:#8e8e93; }
    .btn { border:0; border-radius:10px; padding:7px 12px; font-size:13px; cursor:pointer; display:inline-flex; align-items:center; gap:6px; -webkit-tap-highlight-color:transparent; font-family:inherit; }
    .btn ha-icon { --mdc-icon-size:16px; display:flex; }
    .g { background:rgba(118,118,128,.24); color:var(--primary-text-color); }
    .ft { display:flex; gap:8px; margin-top:8px; align-items:center; }
    .ft .sel { flex:1; min-width:0; font-size:12px; color:var(--secondary-text-color); }
    .ft .sel:empty { display:none; }
    .ft:has(.sel:empty) { display:none; }
    .hb { flex:0 0 auto; display:flex; gap:8px; }
    .off { flex:0 0 auto; display:flex; align-items:center; gap:6px; height:30px; padding:0 12px 0 10px; border:0; border-radius:15px; background:rgba(118,118,128,.24); color:var(--primary-text-color); font:inherit; font-size:13px; line-height:1; cursor:pointer; -webkit-tap-highlight-color:transparent; transition:opacity .2s; white-space:nowrap; }
    .off ha-icon { --mdc-icon-size:16px; display:flex; }
    .off:active { opacity:.6; }
  `;

  class SaugerKarteCard extends HTMLElement {
    setConfig(c) { this._c = Object.assign({ entity: 'vacuum.p70_pro_ultra', map: 'camera.p70_pro_ultra_map', zeitplan: 'automation.saugen_montags' }, c || {}); this._sel = new Set(); }
    getCardSize() { return 10; }
    getGridOptions() { return { columns: 12, rows: 'auto' }; }
    set hass(h) { this._hass = h; this._render(); }

    _render() {
      const H = this._hass; if (!H || !this._c) return;
      const v = H.states[this._c.entity], m = H.states[this._c.map];
      if (!this.shadowRoot) {
        const r = this.attachShadow({ mode: 'open' });
        r.innerHTML = `<style>${CSS}</style><ha-card><div class="hd"><div class="ttl"></div><span class="hb"></span></div>
          <div class="fl"></div><div class="tiles"></div><div class="md"></div><div class="chips"></div><div class="og"><div><div class="ogs"></div></div></div><div class="mw"><div class="msg">Karte wird geladen …</div></div><div class="ft"><span class="sel"></span><span class="acts"></span></div></ha-card>`;
        r.querySelector('ha-card').addEventListener('click', (e) => this._click(e));
        r.querySelector('ha-card').addEventListener('change', (e) => { if (e.target.matches && e.target.matches('select[data-msel]')) { this._setMode(e.target.value); this._render(); } });
      }
      if (!v || !m) { this.shadowRoot.querySelector('.mw').innerHTML = '<div class="msg">Sauger oder Karte nicht gefunden</div>'; return; }
      let A = m.attributes || {}; const V = v.attributes || {};
      // v3.22: Sauger offline/festgesteckt -> Kamera liefert kein Bild/keine Kalibrierung: letzte gute Karte dieser Etage aus dem Speicher
      const flr = (H.states[this._c.floor || 'input_select.karte'] || {}).state || '';
      if ((!A.entity_picture || !this._tf(A)) && !this._busy) { const sn = this._snap(flr);
        if (sn) { A = Object.assign({}, sn.A, { entity_picture: '' }); const fk = 'fb|' + flr + '|' + sn.key;
          if (this._mapKey !== fk) { this._geo = sn.geo; this._mapKey = fk; this._sig = ''; this._build(); }
          this._head(v, V, A); this._overlay(v, V, A); return; } }
      const mapKey = JSON.stringify(this._c.ausblenden || []) + '|' + ((H.states[this._c.floor || 'input_select.karte'] || {}).state || '') + '|' + (A.map_id || '') + '|' + JSON.stringify(A.rooms || {}) + '|' + (A.calibration_points ? JSON.stringify(A.calibration_points) : (this._calKey(A) || ''));
      if (mapKey !== this._mapKey && !this._busy) this._loadMap(A, mapKey);
      this._head(v, V, A);
      if (this._geo) { this._overlay(v, V, A); if (m.state + A.entity_picture !== this._trKey && !this._trBusy && !this._busy) this._loadTrail(A, m.state + A.entity_picture); }
    }

    _head(v, V, A) {
      const r = this.shadowRoot, st = v.state, run = st === 'cleaning' || st === 'returning';
      const hist = Object.keys(A.cleaning_history_picture || {})[0] || '';
      const hm = /^\d+:\s*(\d+)\/(\d+)\s+(\d+:\d+)/.exec(hist), last = hm ? `zuletzt ${+hm[2]}.${+hm[1]}. ${hm[3]}` : '';
      const sub = run || v.state === 'paused' ? [V.cleaning_progress != null ? V.cleaning_progress + ' %' : '', V.cleaned_area != null ? V.cleaned_area + ' m²' : '', this._roomName(V.current_segment, A)].filter(Boolean).join(' · ') : '';
      const set = (sel, html) => { const e = r.querySelector(sel); if (e.innerHTML !== html) e.innerHTML = html; };
      set('.ttl', esc(this._c.title || 'Saugroboter')); void sub;
      const OL = this._obstacles(A), obs = OL.length; this._obsN = obs;
      this._tiles(v, V);
      set('.chips', ''); // v3.28: Hindernisse als Hinweis-Kasten in der Kachel 'Letzte Reinigung' statt Pille
      // v3.27: Auswahlfeld nur neu zeichnen, wenn sich der Modus wirklich aendert und das Menue nicht offen ist (sonst schliesst es auf dem iPad sofort wieder)
      { const mh = this._modeSeg(V), md = r.querySelector('.md'), sl = md && md.querySelector('select');
        if (md && mh !== this._mdLast && !(sl && r.activeElement === sl)) { md.innerHTML = mh; this._mdLast = mh; } }
      // Galerie aller Hindernisse (nach Raum sortiert): Foto, was erkannt wurde, wo, Trefferquote
      const ogEl = r.querySelector('.og'); if (ogEl) { ogEl.classList.toggle('on', !!this._og && obs > 0);
        set('.ogs', obs && this._og ? OL.slice().sort((a, b) => String(a.room).localeCompare(String(b.room)) || (+a.id - +b.id)).map((o) => `<button class="ogt" data-obs="${o.id}"><div class="im"${o.pic ? ` style="background-image:url('${esc(o.pic)}')"` : ''}>${o.pic ? '' : `<ha-icon icon="${o.icon}"></ha-icon>`}</div>
          <div class="tx"><b><ha-icon icon="${o.icon}" style="color:${o.gelb ? C.yellow : C.red}"></ha-icon>${esc(o.type)}</b><span>${esc([o.room, o.p != null ? o.p + ' %' : ''].filter(Boolean).join(' · '))}</span></div></button>`).join('') : ''); }
      const n = this._sel.size;
      set('.sel', n ? esc([...this._sel].map((id) => this._roomName(id, A)).join(', ')) : (run ? '' : 'Räume antippen zum Auswählen'));
      // v2.7: Steuerung als Pillen oben rechts wie Beleuchtung/Rollos (Sauger-Symbol gruen = reinigen, gelb = pausieren, rot = zur Station)
      const pill = (act, txt, icon, col) => `<button class="off" data-act="${act}" aria-label="${txt}"><ha-icon icon="${icon}" style="color:${col}"></ha-icon>${txt}</button>`;
      let acts;
      if (st === 'cleaning') acts = pill('pause', 'Pausieren', 'mdi:robot-vacuum', C.yellow) + pill('home', 'Zur Station', 'mdi:robot-vacuum', C.red);
      else if (st === 'paused') acts = pill('start', 'Fortsetzen', 'mdi:robot-vacuum', C.green) + pill('home', 'Zur Station', 'mdi:robot-vacuum', C.red);
      else if (st === 'returning') acts = pill('pause', 'Anhalten', 'mdi:robot-vacuum', C.yellow);
      else acts = pill(n ? 'rooms' : 'start', n ? (n === 1 ? 'Raum' : n + ' Räume') + ' reinigen' : 'Alle reinigen', 'mdi:robot-vacuum', C.green);
      { const fw = this._fuell(v); if (fw != null) acts = pill('fill', 'Gefüllt', 'mdi:check', C.green) + acts; } // v3.61: Wassertank-Bestaetigung als Pille oben rechts wie 'Geleert' bei der Waschmaschine
      set('.hb', acts);
      set('.acts', '');
    }

    _st(k) { if (this._sim && this._sim.st && k in this._sim.st) { const x = this._sim.st[k]; return x == null ? undefined : { state: String(x), attributes: {}, sim: true }; } return this._hass.states[this._c.entity.replace('vacuum.', 'sensor.') + '_' + k]; }
    // v3.22: letzte gute Karte je Etage (Raumformen + Kalibrierung + Station), damit die Karte bei Fehler/offline nicht leer bleibt
    _flr() { return (this._hass.states[this._c.floor || 'input_select.karte'] || {}).state || ''; }
    _saveSnap(A, key) { const f = this._flr(), cp = A.calibration_points && A.calibration_points.length ? A.calibration_points : (() => { try { return JSON.parse(this._calKey(A) || 'null'); } catch (e) { return null; } })();
      if (!f || !this._geo || !cp) return; try { localStorage.setItem('skc-last-' + f, JSON.stringify({ key, geo: this._geo, A: { calibration_points: cp, charger_position: A.charger_position, rooms: A.rooms, map_id: A.map_id } })); } catch (e) {} }
    _snap(f) { try { return f ? JSON.parse(localStorage.getItem('skc-last-' + f) || 'null') : null; } catch (e) { return null; } }
    // v3.19: zuletzt gesicherte Position (Automation 'Sauger Karte – Reinigung sichern' schreibt jede Minute input_text.sauger_position_<etage>: Zeit|x|y|Winkel|Raum|Zustand)
    _savedPos(V) { const slug = String(V.selected_map || this._flr() || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '');
      const st = slug && this._hass.states['input_text.sauger_position_' + slug]; if (!st || !st.state || st.state.indexOf('|') < 0) return null;
      const q = st.state.split('|'); if (q.length < 3 || isNaN(+q[1]) || isNaN(+q[2])) return null; return { t: +q[0] * 1000, x: +q[1], y: +q[2], a: +q[3] || 0, room: q[4] || '', state: q[5] || '' }; }
    _pos(A, V) { const live = A.vacuum_position; if (live && live.x != null) return live; const s = this._savedPos(V); return s ? { x: s.x, y: s.y, a: s.a, saved: s.t } : null; }
    _wo(v, V) { const A = (this._hass.states[this._c.map] || {}).attributes || {}, p = this._pos(A, V), c = A.charger_position || ((this._snap(this._flr()) || { A: {} }).A.charger_position), sp = this._savedPos(V);
      const rs = this._st('current_room'), room = (rs && !['unavailable', 'unknown', ''].includes(rs.state) && rs.state) || (sp && sp.room) || '';
      const d = p && c ? Math.hypot(p.x - c.x, p.y - c.y) / 1000 : null, t = new Date(v.attributes === (this._hass.states[this._c.entity] || {}).attributes ? window.__echtSeit(this._hass, this._c.entity, () => this._render()) : v.last_changed);
      return [room ? 'steht in ' + room : '', d != null ? (d < 0.4 ? 'an der Station' : 'ca. ' + d.toFixed(1).replace('.', ',') + ' m von der Station') : '', !isNaN(t) ? SEIT_TXT(t) : ''].filter(Boolean).join(' · '); }
    // v3.30: naechster Termin aus der Zeitplan-Automation (Zeit-Ausloeser mit Wochentagen); Konfiguration alle 30 min neu lesen
    // v3.61: Wassertank fuellen faellig? (naechste Reinigung heute/morgen und Zaehler >= Grenze) – fuer Pille oben und Hinweis
    _fuell(v) {
      const H = this._hass, nx = v && v.state === 'docked' ? this._next() : null; if (!nx || nx.aus) return null;
      const t = new Date(), ds = nx.d.toDateString(); if (ds !== t.toDateString() && ds !== new Date(+t + 864e5).toDateString()) return null;
      const wz = H.states[this._c.wasser_zaehler || 'counter.sauger_reinigungen_seit_fullen'], wg = H.states[this._c.wasser_grenze || 'input_number.sauger_wassertank_grenze'];
      const wn = wz ? parseInt(wz.state, 10) : NaN, wgn = wg ? parseFloat(wg.state) : NaN;
      return !isNaN(wn) && !isNaN(wgn) && wn >= wgn ? wn : null;
    }
    // v3.63: laeuft wirklich eine Reinigung? Steht der Sauger nach dem Ende wieder in der Station und waescht den Mopp, meldet er 'cleaning',
    // die Aufgabe (task_status) bleibt aber 'completed' – das ist keine neue Reinigung (Karte und Hindernisse des Tages bleiben stehen)
    // v3.64: Speicher-Schluessel je Etage + Karte – beide Etagen haben teils dieselbe map_id, sonst lag die Fahrspur vom Obergeschoss auf dem Dachgeschoss
    _mk(A) { const v = this._hass.states[this._c.entity]; return slug((v && v.attributes.selected_map) || this._flr()) + '-' + (A.map_id || ''); }
    _rn(v) { if (!v || !['cleaning', 'paused', 'returning'].includes(v.state)) return false; if (this._sim) return true; const t = this._st('task_status'); return !(t && t.state === 'completed'); }
    _next() {
      const H = this._hass, id = this._c.zeitplan; if (!id || !H.states[id]) return null;
      if ((!this._zp || Date.now() - this._zp.t > 1800000) && !this._zpB) { this._zpB = true;
        H.callWS({ type: 'automation/config', entity_id: id }).then((r) => { this._zp = { t: Date.now(), cfg: (r && r.config) || null }; })
          .catch(() => { this._zp = { t: Date.now(), cfg: null }; }).finally(() => { this._zpB = false; this._render(); }); }
      if (H.states[id].state !== 'on') return { aus: true };
      const cfg = this._zp && this._zp.cfg; if (!cfg) return null;
      const WD = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'], now = new Date(); let best = null;
      [].concat(cfg.triggers || cfg.trigger || []).forEach((t) => { if ((t.trigger || t.platform) !== 'time' || t.enabled === false) return;
        const wd = t.weekday ? [].concat(t.weekday) : WD;
        [].concat(t.at || []).forEach((at) => { const m = /^(\d{1,2}):(\d{2})/.exec(String(at)); if (!m) return;
          for (let i = 0; i < 8; i++) { const d = new Date(now); d.setDate(now.getDate() + i); d.setHours(+m[1], +m[2], 0, 0);
            if (d > now && wd.includes(WD[d.getDay()])) { if (!best || d < best) best = d; break; } } }); });
      return best ? { d: best } : null;
    }
    // v3.38: Zusatzzeile im Zustand – unterwegs der aktuelle Raum, in der Station was die Station gerade tut
    _zx(v) { const g = (k) => { const o = this._st(k); return o && !['unavailable', 'unknown', ''].includes(o.state) ? o.state : ''; };
      if (['cleaning', 'paused'].includes(v.state) && this._rn(v)) { const r = g('current_room'); return r ? 'in ' + r : ''; }
      const w = g('self_wash_base_status'), e = g('auto_empty_status'), c = g('charging_status');
      if (v.state === 'returning') return w && w !== 'idle' ? (/dry/i.test(w) ? 'Station trocknet den Mopp' : 'Mopp wird zwischendurch gewaschen') : 'fährt zur Station'; // v3.40: Zwischenwaesche laeuft als 'returning'
      if (v.state !== 'docked' && !(v.state === 'cleaning' && !this._rn(v))) return ''; // v3.63: 'cleaning' nach Ende = Station waescht den Mopp
      if (w && w !== 'idle') return /dry/i.test(w) ? 'Station trocknet den Mopp' : /wash/i.test(w) ? 'Station wäscht den Mopp' : 'Station arbeitet';
      if (e && e !== 'idle') return 'Station entleert den Staubbehälter';
      return c === 'charging' ? 'in der Station · lädt' : 'in der Station'; }
    _tiles(v, V) {
      if (this._c.layout === 'zeilen') return this._zeilen(v, V);
      const H = this._hass, r = this.shadowRoot, ok = (o) => o && !['unavailable', 'unknown', ''].includes(o.state), fmt = (o) => (H.formatEntityState ? H.formatEntityState(o) : o.state);
      const tile = (ic, lbl, val, x = '', cls = '') => `<div class="tile ${cls}"><small><ha-icon icon="${ic}"></ha-icon>${esc(lbl)}</small><b>${esc(val)}</b>${x}</div>`;
      const bar = (p, c) => { const w = Math.max(0.5, Math.min(100, p)); return `<div class="bar"><i style="width:${w}%;background:${c === 'grad' ? `linear-gradient(90deg,${C.red} 0%,${C.yellow} 50%,${C.green} 80%);background-size:${(10000 / w).toFixed(1)}% 100%` : c}"></i></div>`; };
      const zs = this._st('state'), hi = this._st('cleaning_history'), ar = this._st('cleaned_area'), ct = this._st('cleaning_time');
      const pr = this._st('cleaning_progress'), dp = this._st('drying_progress'), dl = this._st('drying_left'), lw = this._st('low_water_warning'), er = this._st('error');
      // v3.25: Akku in der Zustands-Kachel (Wert farbig + Verlaufsbalken) statt eigener Pille
      const ba = V.battery_level != null ? V.battery_level : V.battery, bcol = ba > 50 ? C.green : ba > 20 ? C.yellow : C.red;
      const ak = ba != null ? `<span class="ak" style="color:${bcol}"><ha-icon icon="${V.charging ? 'mdi:battery-charging' : ba > 90 ? 'mdi:battery' : 'mdi:battery-' + Math.max(10, Math.round(ba / 10) * 10)}"></ha-icon>${ba} %</span>` : '';
      let h = `<div class="tile"><small><ha-icon icon="mdi:information-outline"></ha-icon>Zustand${ak}</small><b>${esc(ok(zs) ? fmt(zs) : (STATE[v.state] || v.state))}</b>${(() => {
        // v3.43: Balken zeigt, was gerade passiert – Reinigung (Fortschritt), Trocknung (Fortschritt), sonst Akku
        const zx = this._zx(v), rn = this._rn(v), tr = ok(dp) && +dp.state < 100;
        let z2 = '', zb = ba != null && ba < 100 ? bar(ba, 'grad') : ''; // v3.45: voll geladen -> kein Akku-Balken
        if (rn && ok(pr)) { z2 = [pr.state + ' %', ok(ar) ? ar.state + ' m²' : ''].filter(Boolean).join(' · '); zb = bar(+pr.state, 'grad'); }
        else if (tr) { z2 = ok(dl) ? 'noch ' + dl.state + ' min' : dp.state + ' %'; zb = bar(+dp.state, 'grad'); }
        return (zx ? `<span class="sx">${esc(zx)}</span>` : '') + zb + (z2 ? `<span class="sx" style="margin-top:4px">${esc(z2)}</span>` : ''); })()}</div>`; // v3.44: Restzeit/Fortschritt unter dem Balken
      let last = '–'; if (ok(hi)) { const d = new Date(hi.state); if (!isNaN(d)) { const t = new Date(); last = (d.toDateString() === t.toDateString() ? 'heute' : d.toDateString() === new Date(t - 864e5).toDateString() ? 'gestern' : `${d.getDate()}.${d.getMonth() + 1}.`) + ' ' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); } }
      let extra = [ok(ar) ? ar.state + ' m²' : '', ok(ct) ? ct.state + ' min' : ''].filter(Boolean).join(' · ');
      // v3.16: heutige Reinigung dieser Etage aus dem Verlauf, wenn sie neuer ist als der Eintrag der Integration (z. B. Dachgeschoss ohne Station)
      { const map = V.selected_map, R = (this._ct && this._ct.runs || []).filter((u) => u.map === map && u.end && (u.area > 0 || u.time > 0)).pop(), hd = ok(hi) ? new Date(hi.state) : null;
        if (R && !this._rn(v) && (!hd || isNaN(hd) || R.start > +hd + 60000)) { const d = new Date(R.start);
          last = 'heute ' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); extra = [R.area ? R.area + ' m²' : '', R.time ? R.time + ' min' : ''].filter(Boolean).join(' · '); } }
      { const on = this._obsN || 0;
        const nx = v.state === 'docked' ? this._next() : null; // v3.38: naechster Termin nur, wenn der Sauger in der Station steht
        const nxt = nx && (nx.aus ? 'Zeitplan aus' : (() => { const d = nx.d, t0 = new Date(), hm2 = String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
          return (d.toDateString() === t0.toDateString() ? 'heute ' : d.toDateString() === new Date(+t0 + 864e5).toDateString() ? 'morgen ' : ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'][d.getDay()] + ' ' + d.getDate() + '.' + (d.getMonth() + 1) + '. ') + hm2; })());
        h += tile('mdi:history', 'Letzte Reinigung', last, (extra ? `<span class="sx">${esc(extra)}</span>` : '') +
          (on ? `<button class="hw" data-og="1"><ha-icon class="hi" icon="mdi:alert-outline"></ha-icon><b class="hn">${on}</b><span class="ht">Hindernis${on === 1 ? '' : 'se'}</span><ha-icon class="hc" icon="mdi:chevron-${this._og ? 'down' : 'right'}"></ha-icon></button>` : '') +
          (nxt ? `<span class="nx"><ha-icon icon="mdi:calendar-clock" title="nächste Reinigung"></ha-icon><b>${esc(nxt)}</b></span>` : '')); }
      if (ok(lw) && lw.state !== 'no_warning') h += tile('mdi:water-alert', 'Wassertank', fmt(lw), '', 'al w');
      if (ok(er) && er.state !== 'no_error') { const wo = this._wo(v, V); const pf = saugerPflege(er.state); h += pf ? tile('mdi:robot-vacuum-alert', 'Pflege', pf, '', 'al pf w') : tile('mdi:alert-circle-outline', 'Fehler', fmt(er), wo ? `<span class="sx">${esc(wo)}</span>` : '', 'al w'); }
      // v2.9: am Tag einer erfolgreichen Reinigung gruener Kasten mit kurzer Zusammenfassung (aus dem Reinigungsverlauf)
      if (ok(hi) && !this._rn(v)) {
        const L = Object.values(hi.attributes || {}).filter((x) => x && typeof x === 'object' && x.timestamp).sort((a, b) => b.timestamp - a.timestamp)[0];
        const d0 = L && new Date(L.timestamp * 1000), td = new Date();
        if (L && L.completed && d0.toDateString() === td.toDateString() && parseFloat(L.cleaned_area) > 0) {
          const hm = (d) => String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
          const d1 = L.multiple_cleaning_time && L.multiple_cleaning_time > L.timestamp ? new Date(L.multiple_cleaning_time * 1000) : null;
          const MA = (H.states[this._c.map] || {}).attributes || {};
          const WHY = (t) => /carpet/i.test(t) ? 'Teppich' : /door/i.test(t) ? 'Tür zu' : /threshold/i.test(t) ? 'Schwelle' : /obstacle/i.test(t) ? 'Hindernis' : 'nicht erreichbar';
          const bl = Object.entries(L.blocked_rooms || {}).map(([id, t]) => (this._roomName(id, MA) || 'Raum ' + id) + ' (' + WHY(t) + ')');
          const sub = [L.cleaned_area, L.cleaning_time, /clean ?genius/i.test(L.cleanup_method || '') ? 'CleanGenius' : ''].filter(Boolean).join(' · ');
          h += tile('mdi:check-circle-outline', 'Reinigung erfolgreich', 'heute ' + hm(d0) + (d1 ? '–' + hm(d1) : '') + ' · ' + sub,
            bl.length ? `<span class="sx">nicht gereinigt: ${esc(bl.join(', '))}</span>` : '', 'ok w');
        }
      }
      if (r.querySelector('.tiles').innerHTML !== h) r.querySelector('.tiles').innerHTML = h;
      const ks = H.states[this._c.floor || 'input_select.karte'];
      const fl = ks && (ks.attributes.options || []).length > 1 ? ks.attributes.options.map((o) => `<button class="${o === ks.state ? 'on' : ''}" data-floor="${esc(o)}">${esc(o)}</button>`).join('') : '';
      if (r.querySelector('.fl').innerHTML !== fl) r.querySelector('.fl').innerHTML = fl;
    }
    // v3.46: Layout 'zeilen' – wie Waschmaschine/Trockner/Wetterstation: jede Angabe eine Zeile (Symbol | Name + grau | Wert rechts), Hinweise volle Breite
    _zeilen(v, V) {
      // v3.47: Test-Tasten (Option test: true) – Zustaende durchspielen, ohne den Sauger zu bewegen
      const SIM = { station: ['docked', { battery_level: 100, charging: false }, { state: 'Aufladen abgeschlossen', charging_status: 'charged' }],
        laedt: ['docked', { battery_level: 46, charging: true }, { state: 'Lädt', charging_status: 'charging' }],
        reinigt: ['cleaning', { battery_level: 72 }, { state: 'Reinigt', cleaning_progress: 45, cleaned_area: 20, current_room: 'Wohnen' }],
        waesche: ['returning', { battery_level: 60 }, { state: 'Mopp waschen', cleaning_progress: 60, cleaned_area: 31, self_wash_base_status: 'washing' }],
        pausiert: ['paused', { battery_level: 55 }, { state: 'Pausiert', cleaning_progress: 30, cleaned_area: 14, current_room: 'Küche' }],
        trocknet: ['docked', { battery_level: 100 }, { state: 'Trocknen', drying_progress: 8, drying_left: 118, self_wash_base_status: 'drying' }],
        fehler: ['error', { battery_level: 38 }, { state: 'Fehler', error: 'Hauptbürste blockiert' }],
        wasser: ['docked', { battery_level: 100 }, { state: 'Aufladen abgeschlossen', low_water_warning: 'Frischwassertank leer' }],
        hindernisse: ['docked', { battery_level: 100 }, { state: 'Aufladen abgeschlossen' }, 5] };
      const NAM = { echt: 'Echt', station: 'Station', laedt: 'Lädt', reinigt: 'Reinigt', waesche: 'Mopp waschen', pausiert: 'Pause', trocknet: 'Trocknet', fehler: 'Fehler', wasser: 'Wasser leer', hindernisse: 'Hindernisse' };
      const sm = this._c.test && this._simK && SIM[this._simK];
      if (sm) { const base = { cleaning_progress: null, drying_progress: null, drying_left: null, error: 'no_error', low_water_warning: 'no_warning', self_wash_base_status: 'idle', auto_empty_status: 'idle', current_room: null };
        this._sim = { st: Object.assign(base, sm[2]), obs: sm[3] || 0 }; V = Object.assign({}, V, sm[1]); v = Object.assign({}, v, { state: sm[0], last_changed: new Date().toISOString(), attributes: V }); }
      else this._sim = null;
      const H = this._hass, r = this.shadowRoot, ok = (o) => o && !['unavailable', 'unknown', ''].includes(o.state), fmt = (o) => (o.sim || !H.formatEntityState ? o.state : H.formatEntityState(o));
      this.setAttribute('zl', '');
      const hm = (d) => String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
      const tag = (d) => { const t = new Date(); return d.toDateString() === t.toDateString() ? 'heute' : d.toDateString() === new Date(t - 864e5).toDateString() ? 'gestern' : d.toDateString() === new Date(+t + 864e5).toDateString() ? 'morgen' : ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'][d.getDay()] + ' ' + d.getDate() + '.' + (d.getMonth() + 1) + '.'; };
      const gbar = (p) => { const w = Math.max(2, Math.min(100, p)); return `<div class="zb"><i style="width:${w}%;background-size:${(10000 / w).toFixed(1)}% 100%"></i></div>`; };
      const row = (ic, col, name, sec, val, vcol, extra = '', more = '') => `<div class="zr"${more ? ` data-zm="${esc(more)}"` : ''}><div class="zi"><ha-icon icon="${ic}" style="color:${col || 'var(--primary-text-color)'}"></ha-icon><span class="zn"><span class="z1"><span class="z1n">${esc(name)}</span><span class="zv"${vcol ? ` style="color:${vcol}"` : ''}>${val}</span></span>${sec ? `<small>${sec}</small>` : ''}</span></div>${extra}</div>`; // v3.48: Wert immer in der ersten Zeile
      const hint = (ic, col, b, t, og) => `<${og ? 'button data-og="1"' : 'div'} class="zh" style="--c:${col};background:${col}24"><ha-icon icon="${ic}"></ha-icon><span><b>${esc(b)}</b>${t ? ' · ' + esc(t) : ''}</span>${og ? `<ha-icon icon="mdi:chevron-${this._og ? 'down' : 'right'}"></ha-icon>` : ''}</${og ? 'button' : 'div'}>`;
      const zs = this._st('state'), hi = this._st('cleaning_history'), ar = this._st('cleaned_area'), ct = this._st('cleaning_time');
      const pr = this._st('cleaning_progress'), dp = this._st('drying_progress'), dl = this._st('drying_left'), lw = this._st('low_water_warning'), er = this._st('error');
      const ba = V.battery_level != null ? V.battery_level : V.battery, bcol = ba > 50 ? C.green : ba > 20 ? C.yellow : C.red;
      const rn = this._rn(v), tr = ok(dp) && +dp.state < 100, pf = ok(er) ? saugerPflege(er.state) : '', fe = ok(er) && er.state !== 'no_error' && !pf;
      let h = '';
      // Fehler und Wassertank als Hinweis ganz oben
      // v3.54: Fehler gehoert zum Zustand (Zeile Saugroboter), Wassertank als eingerueckter Hinweis darunter
      const lwH = ok(lw) && lw.state !== 'no_warning' ? `<div class="zh zin" style="--c:${C.yellow};background:${C.yellow}24"><ha-icon icon="mdi:water-alert"></ha-icon><span><b>Wassertank</b> · ${esc(fmt(lw))}</span></div>` : '';
      // v3.47: Hindernisse als eingerueckter Hinweis an der Zeile, zu der sie gehoeren (laufende bzw. letzte Reinigung) – wie bei der Wetterstation
      const onN = this._sim ? this._sim.obs : (this._obsN || 0);
      const obsH = onN ? `<button class="zh zin" data-og="1" style="--c:${C.red};background:${C.red}24"><ha-icon icon="mdi:alert-outline"></ha-icon><span><b>${onN} Hindernis${onN === 1 ? '' : 'se'}</b></span><ha-icon icon="mdi:chevron-${this._og ? 'down' : 'right'}"></ha-icon></button>` : '';
      // Saugroboter: was er tut, rechts Fortschritt (laeuft) oder Akku
      { const zt = ok(zs) ? fmt(zs) : (STATE[v.state] || v.state), zx = this._zx(v);
        // v3.50: doppelte Angaben weglassen (z. B. 'Lädt · in der Station · lädt')
        const zx2 = String(zx || '').split(' · ').filter((x) => x && !String(zt).toLowerCase().includes(x.toLowerCase()) && !x.toLowerCase().includes(String(zt).toLowerCase())).join(' · ');
        // v3.52: Akku immer oben rechts (Symbol + %), Fortschritt als gruenes Wort im Untertext, Balken zeigt was gerade passiert
        let sec = esc([zt, zx2].filter(Boolean).join(' · ')), ex = '';
        // v3.55: Fehler als kleiner eingerueckter Kasten unter der Zeile (wie Hindernisse)
        const erH = pf ? `<div class="zh zin" style="--c:${C.yellow};background:${C.yellow}24"><ha-icon icon="mdi:robot-vacuum-alert"></ha-icon><span><b>${esc(pf)}</b></span></div>` : fe ? (() => { const wo = this._wo(v, V); return `<div class="zh zin" style="--c:${C.red};background:${C.red}24"><ha-icon icon="mdi:alert-circle-outline"></ha-icon><span><b>${esc(fmt(er))}</b>${wo ? ' · ' + esc(wo) : ''}</span></div>`; })() : '';
        // v3.53: Fortschritt-Text direkt ueber dem Balken
        if (rn && ok(pr)) { if (ok(ar)) sec += ' · ' + esc(ar.state) + ' m²'; ex = `<div class="zbt" style="color:${C.green}">${esc(pr.state)} % geschafft</div>` + gbar(+pr.state); }
        else if (tr) { ex = `<div class="zbt">${ok(dl) ? 'noch ' + esc(dl.state) + ' min' : esc(dp.state) + ' %'}</div>` + gbar(+dp.state); }
        else { const cs = this._st('charging_status'); if (ba != null && ba < 100 && (V.charging || (cs && cs.state === 'charging'))) ex = gbar(ba); }
        const bic = ba == null ? '' : `<ha-icon class="zak" icon="${V.charging ? 'mdi:battery-charging' : ba >= 95 ? 'mdi:battery' : 'mdi:battery-' + Math.max(10, Math.round(ba / 10) * 10)}"></ha-icon>`;
        h += row('mdi:robot-vacuum', rn ? C.green : fe ? C.red : pf ? C.yellow : '', this._c.title || 'Saugroboter', sec, ba != null ? bic + ba + ' %' : '', ba != null ? bcol : '', ex + erH + lwH + (rn ? obsH : ''), this._c.entity); }
      // Letzte Reinigung (mit Erfolg: gruenes Symbol, Zeitraum, CleanGenius, nicht gereinigte Raeume)
      if (!rn) {
        let last = '–', sub = [ok(ar) ? ar.state + ' m²' : '', ok(ct) ? ct.state + ' min' : ''].filter(Boolean).join(' · '), okc = '', d0 = ok(hi) ? new Date(hi.state) : null;
        if (d0 && !isNaN(d0)) last = tag(d0) + ' ' + hm(d0);
        { const map = V.selected_map, R = (this._ct && this._ct.runs || []).filter((u) => u.map === map && u.end && (u.area > 0 || u.time > 0)).pop();
          if (R && (!d0 || isNaN(d0) || R.start > +d0 + 60000)) { const d = new Date(R.start); last = 'heute ' + hm(d); sub = [R.area ? R.area + ' m²' : '', R.time ? R.time + ' min' : ''].filter(Boolean).join(' · '); } }
        if (ok(hi)) { const L = Object.values(hi.attributes || {}).filter((x) => x && typeof x === 'object' && x.timestamp).sort((a, b) => b.timestamp - a.timestamp)[0], ld = L && new Date(L.timestamp * 1000);
          if (L && L.completed && ld.toDateString() === new Date().toDateString() && parseFloat(L.cleaned_area) > 0) { okc = C.green;
            const d1 = L.multiple_cleaning_time && L.multiple_cleaning_time > L.timestamp ? new Date(L.multiple_cleaning_time * 1000) : null, MA = (H.states[this._c.map] || {}).attributes || {};
            const WHY = (t) => /carpet/i.test(t) ? 'Teppich' : /door/i.test(t) ? 'Tür zu' : /threshold/i.test(t) ? 'Schwelle' : /obstacle/i.test(t) ? 'Hindernis' : 'nicht erreichbar';
            const bl = Object.entries(L.blocked_rooms || {}).map(([id, t]) => (this._roomName(id, MA) || 'Raum ' + id) + ' (' + WHY(t) + ')');
            sub = [hm(ld) + (d1 ? '–' + hm(d1) : ''), L.cleaned_area, L.cleaning_time, /clean ?genius/i.test(L.cleanup_method || '') ? 'CleanGenius' : ''].filter(Boolean).join(' · ') + (bl.length ? ' · nicht gereinigt: ' + bl.join(', ') : ''); } }
        h += row(okc ? 'mdi:check-circle-outline' : 'mdi:history', okc, 'Letzte Reinigung', esc(sub), esc(last), '', obsH);
      }
      // Hindernisse (gehoeren zur letzten bzw. laufenden Reinigung)
      // Naechste Reinigung (nur in der Station)
      { const nx = v.state === 'docked' ? this._next() : null;
        // v3.59: 'Morgen 05:30 Uhr'; heute oder morgen Zeile gruen hervorgehoben (bereit, laeuft von selbst)
        if (nx) { const t0 = tag(nx.d), bald = !nx.aus && (t0 === 'heute' || t0 === 'morgen'), tx = nx.aus ? 'Zeitplan aus' : t0.charAt(0).toUpperCase() + t0.slice(1) + ' ' + hm(nx.d) + ' Uhr';
          // v3.60: Wassertank fuellen – vor der Reinigung, wenn seit dem letzten Fuellen so viele Reinigungen gelaufen sind wie die Grenze (Zaehler + Grenze aus der Automation)
          const wz = H.states[this._c.wasser_zaehler || 'counter.sauger_reinigungen_seit_fullen'], wg = H.states[this._c.wasser_grenze || 'input_number.sauger_wassertank_grenze'];
          const wn = wz ? parseInt(wz.state, 10) : NaN, wgn = wg ? parseFloat(wg.state) : NaN, fuell = bald && !isNaN(wn) && !isNaN(wgn) && wn >= wgn;
          const fc = fuell ? C.yellow : C.green, fx = fuell ? `<div class="zh zin" style="--c:${C.yellow};background:${C.yellow}29"><ha-icon icon="mdi:water-plus-outline"></ha-icon><span><b>Wassertank füllen</b> · ${wn} Reinigung${wn === 1 ? '' : 'en'} seit dem letzten Füllen</span></div>` : '';
          let rr = row('mdi:calendar-clock', bald ? fc : '', 'Nächste Reinigung', '', esc(tx), nx.aus ? 'var(--secondary-text-color)' : bald ? fc : '', fx);
          if (bald) rr = rr.replace('<div class="zr"', `<div class="zr" style="background:${fuell ? 'rgba(255,214,10,.14)' : 'rgba(48,209,88,.14)'}"`); h += rr; } }
      if (this._c.test) h = `<div class="zt"><span>Test</span>${Object.keys(NAM).map((k) => `<button data-sim="${k}" class="${(this._simK || 'echt') === k ? 'on' : ''}">${NAM[k]}</button>`).join('')}</div>` + h;
      const t = r.querySelector('.tiles'); t.classList.add('zl'); if (t.innerHTML !== h) t.innerHTML = h;
      const ks = H.states[this._c.floor || 'input_select.karte'];
      const fl = ks && (ks.attributes.options || []).length > 1 ? ks.attributes.options.map((o) => `<button class="${o === ks.state ? 'on' : ''}" data-floor="${esc(o)}">${esc(o)}</button>`).join('') : '';
      if (r.querySelector('.fl').innerHTML !== fl) r.querySelector('.fl').innerHTML = fl;
    }
    // Reinigungsmodus: mit CleanGenius ueber dessen Modus, sonst ueber select.*_cleaning_mode; 'Saugen'/'Wischen' schalten CleanGenius aus
    _sel2(k) { return this._hass.states[this._c.entity.replace('vacuum.', 'select.') + '_' + k]; }
    _modeNow(V) { const cg = this._sel2('cleangenius'), on = cg && cg.state !== 'off' && cg.state !== 'unavailable', cm = this._sel2('cleangenius_mode');
      if (on && cm) return cm.state === 'mop_after_vacuum' ? 'after' : 'both';
      return { 'Sweeping': 'vac', 'Mopping': 'mop', 'Sweeping and mopping': 'both', 'Mopping after sweeping': 'after' }[V.cleaning_mode] || 'both'; }
    _modeChip(V) {
      const M = [['vac', 'Saugen', 'mdi:broom'], ['mop', 'Wischen', 'mdi:water-outline'], ['both', 'Saugen + Wischen', 'mdi:water-plus-outline'], ['after', 'Erst saugen, dann wischen', 'mdi:debug-step-over']];
      const now = this._modeNow(V), cur = M.find((m) => m[0] === now), cg = this._sel2('cleangenius'), gen = cg && cg.state !== 'off' && cg.state !== 'unavailable';
      return `<span class="mm"><button class="chip btnc" data-menu="1"><ha-icon icon="${cur[2]}" style="color:${C.blue}"></ha-icon>${esc(cur[1])}<ha-icon icon="mdi:chevron-down" style="--mdc-icon-size:14px;opacity:.6"></ha-icon></button>
        <span class="menu${this._menu ? ' on' : ''}"><small>Modus für die nächste Reinigung${gen ? ' · CleanGenius an' : ''}</small>${M.map((m) => `<button data-mode="${m[0]}"><ha-icon icon="${m[2]}"></ha-icon>${m[1]}${m[0] === now ? '<ha-icon class="ck" icon="mdi:check"></ha-icon>' : ''}</button>`).join('')}</span></span>`;
    }
    // v3.25: Modus als Umschalter ueber der Karte (wie Etagen-Auswahl) statt Pille mit Menue
    _modeSeg(V) {
      // v3.26: als schlichtes Auswahlfeld (natives Menue auf iPad/iPhone) statt Umschalter – wird selten gebraucht
      const M = [['vac', 'Saugen', 'mdi:broom'], ['mop', 'Wischen', 'mdi:water-outline'], ['both', 'Saugen + Wischen', 'mdi:water-plus-outline'], ['after', 'Erst saugen, dann wischen', 'mdi:debug-step-over']];
      const o = this._modeOpt, now = o && Date.now() - o.t < 8000 ? o.m : this._modeNow(V), cur = M.find((m) => m[0] === now) || M[2];
      return `<ha-icon class="mi" icon="${cur[2]}"></ha-icon><span>Modus</span><b>${esc(cur[1])}</b><ha-icon icon="mdi:chevron-down" style="--mdc-icon-size:14px;opacity:.6"></ha-icon>` +
        `<select data-msel="1" aria-label="Reinigungsmodus">${M.map((m) => `<option value="${m[0]}"${m[0] === now ? ' selected' : ''}>${m[1]}</option>`).join('')}</select>`;
    }
    _setMode(m) {
      this._modeOpt = { m, t: Date.now() };
      const H = this._hass, base = this._c.entity.replace('vacuum.', 'select.') + '_', cg = this._sel2('cleangenius'), gen = cg && cg.state !== 'off' && cg.state !== 'unavailable';
      const sel = (k, o) => H.callService('select', 'select_option', { entity_id: base + k, option: o });
      const plain = () => { const opts = ((this._sel2('cleaning_mode') || {}).attributes || {}).options || [], want = { vac: 'sweeping', mop: 'mopping', both: 'sweeping_and_mopping', after: 'mopping_after_sweeping' }[m];
        sel('cleaning_mode', opts.find((o) => o.toLowerCase().replace(/ /g, '_') === want) || want); };
      if ((m === 'both' || m === 'after') && gen) sel('cleangenius_mode', m === 'both' ? 'vacuum_and_mop' : 'mop_after_vacuum');
      else if (gen) { sel('cleangenius', 'off'); setTimeout(plain, 2500); }
      else plain();
    }
    _roomName(id, A) { const r = (A.rooms || {})[id]; return r ? (r.custom_name || r.name) : ''; }
    // v3.13: Hindernisse und Fahrspuren nur am Tag der Reinigung (oder waehrend sie laeuft)
    // v3.15: "heute gereinigt" je Etage aus dem Verlauf des Saugers (cleaning_history wird nur bei Rueckkehr zur Station gesetzt –
    // im Dachgeschoss ohne Station blieb die Reinigung von heute unsichtbar)
    _heute() { const v = this._hass.states[this._c.entity], day = new Date().toDateString(); if (!v) return false;
      const run = this._rn(v), map = v.attributes.selected_map || '';
      if (!this._ct || this._ct.day !== day) { this._ct = { day, maps: new Set(), ok: false, t: 0 }; }
      if (run) { if (map) this._ct.maps.add(map); this._ctRun = true; return true; }
      // v3.20: Verlauf enthaelt 'selected_map' nicht (wird von der Integration nicht aufgezeichnet) -> heute gereinigte Etage aus den Sicherungen der Automation erkennen
      { const sl = slug(map), d0 = new Date(), ds = d0.getFullYear() + '-' + String(d0.getMonth() + 1).padStart(2, '0') + '-' + String(d0.getDate()).padStart(2, '0');
        const hx = this._hass.states['input_text.sauger_hindernisse_' + sl], px = this._hass.states['input_text.sauger_position_' + sl], pt = px ? +String(px.state).split('|')[0] * 1000 : 0;
        if ((hx && String(hx.state).startsWith(ds + '#')) || (pt && new Date(pt).toDateString() === day)) { this._ct.maps.add(map); return true; } }
      if (this._ctRun) { this._ctRun = false; this._ct.t = 0; } // Reinigung gerade beendet -> Verlauf neu lesen
      if (!this._ct.ok && Date.now() - this._ct.t > 60000) this._loadCleanedToday();
      if (this._ct.ok || this._ct.maps.size) return this._ct.maps.has(map);
      const hi = this._st('cleaning_history'), d = hi ? new Date(hi.state) : null; return !!d && !isNaN(d) && d.toDateString() === day; }
    async _loadCleanedToday() {
      const ct = this._ct; ct.t = Date.now();
      try { const m0 = new Date(); m0.setHours(0, 0, 0, 0);
        const sa = this._c.entity.replace('vacuum.', 'sensor.') + '_cleaned_area', stt = this._c.entity.replace('vacuum.', 'sensor.') + '_cleaning_time';
        const r = await this._hass.callWS({ type: 'history/history_during_period', start_time: m0.toISOString(), entity_ids: [this._c.entity], minimal_response: false, no_attributes: false, significant_changes_only: false });
        const r2 = await this._hass.callWS({ type: 'history/history_during_period', start_time: m0.toISOString(), entity_ids: [sa, stt], minimal_response: true, no_attributes: true, significant_changes_only: false }).catch(() => ({}));
        // v3.16: Laeufe von heute je Etage (Beginn, Ende, Flaeche, Dauer) – fuer 'Letzte Reinigung', wenn die Integration sie nicht eintraegt
        const runs = []; let map = '', cur = null; const tsx = (x) => ((x.lu || x.lc || 0) * 1000) || Date.parse(x.last_updated || x.last_changed || 0);
        ((r && r[this._c.entity]) || []).forEach((x) => { const a = x.a || x.attributes; if (a && a.selected_map) map = a.selected_map; const st = x.s || x.state, t = tsx(x), act = ['cleaning', 'paused', 'returning'].includes(st);
          if (act && map) ct.maps.add(map);
          if (act && !cur) { cur = { map, start: t, end: 0 }; runs.push(cur); } else if (act && cur && map) cur.map = map; else if (!act && cur) { cur.end = t; cur = null; } });
        const mx = (id, a, b) => Math.max(0, ...((r2 && r2[id]) || []).filter((x) => { const t = tsx(x); return t >= a && t <= b + 120000; }).map((x) => parseFloat(x.s)).filter((v) => !isNaN(v)));
        runs.forEach((u) => { const e = u.end || Date.now(); u.area = mx(sa, u.start, e); u.time = mx(stt, u.start, e); });
        ct.runs = runs;
        ct.ok = true; if (this._ct === ct) { this._sig = ''; this._trKey = ''; this._render(); }
      } catch (e) {}
    }
    _obstacles(A) {
      if (!this._heute()) return [];
      const O = A.obstacles || {}, P = A.obstacle_picture || {};
      { const g = this._gesamt(A, O, P); if (g) return g; }
      const live = Object.keys(O).filter((k) => O[k].possibility != null && O[k].ignore_status !== 'Ignored').map((k) => {
        const o = O[k], pk = Object.keys(P).find((p) => p.split(':')[0].trim() === k);
        return { id: k, x: o.x, y: o.y, type: o.type || 'Hindernis', p: o.possibility, room: o.room || '', pic: pk ? P[pk] : '', icon: OBST.find(([re]) => re.test(o.type || ''))[1], gelb: /partikel|particle|dust|krümel/i.test(o.type || '') };
      });
      { const ck0 = 'skc-obs-' + this._mk(A);
        if (this._thK !== ck0) { this._thK = ck0; try { const c0 = JSON.parse(localStorage.getItem(ck0) || 'null'); ((c0 && c0.list) || []).forEach((o) => { if (o.pic && /^data:/.test(o.pic) && !TH.has(OK(o))) TH.set(OK(o), o.pic); }); } catch (e) {} }
        live.forEach((o) => { o.big = o.pic; o.pic = TH.get(OK(o)) || ''; });
        live.slice().sort((a, b) => String(a.room).localeCompare(String(b.room)) || (+a.id - +b.id)).forEach((o) => this._thumb(o)); }
      const v0d = this._hass.states[this._c.entity];
      if (v0d && v0d.state === 'docked' && Date.now() - Date.parse(v0d.last_changed) > 600000) try { localStorage.removeItem('skc-obs-base-' + this._mk(A)); } catch (e) {} // v3.57: erst nach 10 Min. in der Station
      const ck = 'skc-obs-' + this._mk(A), bk = 'skc-obs-base-' + this._mk(A), ids = (L) => L.map((o) => String(o.id) + '@' + o.x + ',' + o.y);
      const v = this._hass.states[this._c.entity], run = v && (this._rn(v) || v.state === 'error'); // v3.39: Fehler unterbricht die Reinigung nur – Hindernisse davor gehoeren zur selben Reinigung
      const today = (t) => !!t && new Date(t).toDateString() === new Date().toDateString();
      // v3.14: laeuft eine Reinigung, nur Hindernisse zeigen, die in DIESER Reinigung neu dazugekommen sind
      // (die Karte liefert sonst noch die alten Hindernisse der letzten Reinigung dieser Etage, z. B. vom 27.11.)
      // v3.57: Ausgangsstand gehoert zum BEGINN der Reinigung. Ein kurzer Halt in der Station (Mopp waschen, Wasser) hat ihn verworfen und neu gesetzt –
      // danach zaehlten nur noch die Hindernisse nach dem Halt (z. B. nur Bad). Verworfen wird er jetzt erst, wenn der Sauger 10 Min. in der Station steht.
      if (run) { let base = null; try { base = JSON.parse(localStorage.getItem(bk) || 'null'); } catch (e) {}
        const ctS = this._hass.states[this._c.entity.replace('vacuum.', 'sensor.') + '_cleaning_time'], ctm = ctS ? parseFloat(ctS.state) : NaN;
        // gueltig nur fuer diese Reinigung: von heute, neue Fassung, und nicht aelter als Reinigungsdauer + 30 Min. Pausen (sonst eine fruehere Reinigung)
        if (!base || base.v !== 2 || !today(base.t) || (!isNaN(ctm) && (Date.now() - base.t) / 60000 > ctm + 30)) {
          // Karte erst waehrend der Reinigung geoeffnet: Ausgangsstand = zuletzt gemerkte Hindernisse von VOR dieser Reinigung
          let c0 = null; try { c0 = JSON.parse(localStorage.getItem(ck) || 'null'); } catch (e) {}
          const vor = !isNaN(ctm) && ctm >= 5, alt = vor && c0 && Array.isArray(c0.list) && c0.t < Date.now() - ctm * 60000 ? ids(c0.list) : [];
          base = { v: 2, t: vor ? Date.now() - ctm * 60000 : Date.now(), ids: vor ? alt : ids(live) }; try { localStorage.setItem(bk, JSON.stringify(base)); } catch (e) {} }
        const B = new Set(base.ids); return live.filter((o) => !B.has(ids([o])[0])); }
      // nicht am Laufen: nur zeigen, wenn diese Hindernisse (dieser Etage) heute zum ersten Mal gesehen wurden
      let c = null; try { c = JSON.parse(localStorage.getItem(ck) || 'null'); } catch (e) {}
      if (c && !c.sig && Array.isArray(c.list)) { c.sig = JSON.stringify(ids(c.list)); try { localStorage.setItem(ck, JSON.stringify(c)); } catch (e) {} } // alte Speicherstaende ohne Kennung uebernehmen
      if (live.length) { this._cacheObs(ck, live, c); const sig = JSON.stringify(ids(live)); return c && c.sig === sig && !today(c.t) ? [] : live; }
      if (c && today(c.t) && (c.list || []).length) return c.list;
      // v3.17: gesicherte Hindernisse dieser Etage aus input_text.sauger_hindernisse_<etage> (ohne Fotos)
      // v3.67: verteilt auf input_text.sauger_hindernisse_<etage>, _2, _3, _4 (je 255 Zeichen) – vorher war nach 7 Hindernissen Schluss
      { const hb = 'input_text.sauger_hindernisse_' + slug(v && v.attributes.selected_map), d0 = new Date(), ds = d0.getFullYear() + '-' + String(d0.getMonth() + 1).padStart(2, '0') + '-' + String(d0.getDate()).padStart(2, '0');
        // v3.70: gesicherte Hindernisfotos (Automation 'Sauger Karte – Reinigung sichern' -> /local/sauger/hindernisse/<etage>_<id>.jpg)
        const et = slug(v && v.attributes.selected_map), fb = (o) => { o.big = '/local/sauger/hindernisse/' + et + '_' + String(o.id).replace(/[^0-9a-z]/gi, '') + '.jpg?d=' + ds; o.pic = TH.get(OK(o)) || ''; this._thumb(o); return o; };
        // v3.68: vollstaendige Liste aus sensor.sauger_hindernisse_liste_<etage> (Paket sauger_hindernisse, ohne 255-Zeichen-Grenze) – Textfelder nur noch Rueckfall
        { const ls = this._hass.states['sensor.sauger_hindernisse_liste_' + slug(v && v.attributes.selected_map)], la = ls && ls.attributes;
          if (la && la.datum === ds && Array.isArray(la.liste)) return la.liste.map((o) => { const type = String(o.type || '');
            return fb({ id: String(o.id), x: +o.x, y: +o.y, p: +o.p, type: type || 'Hindernis', room: o.room || '', pic: '', icon: OBST.find(([re]) => re.test(type))[1], gelb: /partikel|particle|dust|krümel/i.test(type) }); }); }
        const tx = this._hass.states[hb], raw = tx ? tx.state : '';
        const all = ['', '_2', '_3', '_4'].map((sf) => { const s0 = this._hass.states[hb + sf]; return s0 && String(s0.state).startsWith(ds + '#') ? String(s0.state).slice(ds.length + 1) : ''; }).join('');
        if (raw.startsWith(ds + '#')) return all.split(';').filter(Boolean).map((e) => { const [id, x, y, p, type, room] = e.split('|');
          return fb({ id, x: +x, y: +y, p: +p, type: type || 'Hindernis', room: room || '', pic: '', icon: OBST.find(([re]) => re.test(type || ''))[1], gelb: /partikel|particle|dust|krümel/i.test(type || '') }); }); }
      return [];
    }
    // v3.71: alle Hindernisse des heutigen Durchgangs aus der gesammelten Liste, ergaenzt um gerade erst erkannte (noch nicht gesichert).
    // null = keine Liste von heute -> bisheriger Weg ueber die Liste des Saugers
    _gesamt(A, O, P) {
      const v = this._hass.states[this._c.entity], et = slug(v && v.attributes.selected_map), ls = this._hass.states['sensor.sauger_hindernisse_liste_' + et], la = ls && ls.attributes;
      const d0 = new Date(), ds = d0.getFullYear() + '-' + String(d0.getMonth() + 1).padStart(2, '0') + '-' + String(d0.getDate()).padStart(2, '0');
      if (!la || la.datum !== ds || !Array.isArray(la.liste)) return null;
      const mk = (id, o, big) => { const type = String(o.type || ''); return { id, x: +o.x, y: +o.y, p: o.p, type: type || 'Hindernis', room: o.room || '', pic: '', big, icon: OBST.find(([re]) => re.test(type))[1], gelb: /partikel|particle|dust|krümel/i.test(type) }; };
      const alt = new Set(Array.isArray(la.alt) ? la.alt : []), used = new Set(), out = la.liste.map((o) => Object.assign(mk(String(o.id), o, '/local/sauger/hindernisse/' + et + '_' + String(o.id).replace(/[^0-9a-z]/gi, '') + '.jpg?d=' + ds), { ign: !!o.ign }));
      const n = out.length;
      Object.keys(O).forEach((k) => { const o = O[k]; if (o.possibility == null || alt.has(Math.trunc(o.x) + '|' + Math.trunc(o.y) + '|' + (o.type || ''))) return;
        let bi = -1, bd = 350 * 350; for (let i = 0; i < n; i++) { const d = (out[i].x - o.x) ** 2 + (out[i].y - o.y) ** 2; if (!used.has(i) && d < bd) { bi = i; bd = d; } }
        const pk = Object.keys(P).find((p) => p.split(':')[0].trim() === k), ign = o.ignore_status === 'Ignored';
        if (bi >= 0) { used.add(bi); out[bi].ign = ign; if (pk) out[bi].big = P[pk]; }
        else if (!ign) out.push(mk('n' + k, { x: o.x, y: o.y, p: o.possibility, type: o.type, room: o.room }, pk ? P[pk] : '')); });
      const L = out.filter((o) => !o.ign), ck = 'skc-obs-' + this._mk(A) + '-ges';
      if (this._thG !== ck) { this._thG = ck; try { const c0 = JSON.parse(localStorage.getItem(ck) || 'null'); ((c0 && c0.list) || []).forEach((o) => { if (o.pic && /^data:/.test(o.pic) && !TH.has(OK(o))) TH.set(OK(o), o.pic); }); } catch (e) {} }
      L.forEach((o) => { o.pic = TH.get(OK(o)) || ''; });
      L.slice().sort((a, b) => String(a.room).localeCompare(String(b.room))).forEach((o) => this._thumb(o));
      if (L.length && !this._rn(v) && v.state !== 'error') { let c = null; try { localStorage.removeItem('skc-obs-' + this._mk(A)); c = JSON.parse(localStorage.getItem(ck) || 'null'); } catch (e) {} this._cacheObs(ck, L, c); }
      return L;
    }
    async _cacheObs(ck, live, prev) {
      const sig = JSON.stringify(live.map((o) => String(o.id) + '@' + o.x + ',' + o.y));
      if (prev && prev.sig === sig) return; // gleiche Hindernisse wie gemerkt -> Zeitpunkt des ersten Sehens behalten
      if (ck + sig === this._obsSig || this._obsBusy) return; this._obsSig = ck + sig; this._obsBusy = true;
      await Promise.all(live.map((o) => this._thumb(o)));
      const list = live.map((o) => Object.assign({}, o, { pic: TH.get(OK(o)) || '', big: undefined }));
      try { localStorage.setItem(ck, JSON.stringify({ t: Date.now(), sig, list })); } catch (e) {}
      this._obsC = { k: ck, list }; this._obsBusy = false;
    }
    // v3.65: Vorschaubild eines Hindernisses holen (max. 4 gleichzeitig), danach Karte einmal neu zeichnen
    _thumb(o) { const k = OK(o); if (TH.has(k) || !o.big) return Promise.resolve(); if (TP.has(k)) return TP.get(k); if (Date.now() - (TF.get(k) || 0) < 30000) return Promise.resolve();
      const p = LIM(async () => { try { const rs = await fetch(o.big); if (!rs.ok) throw 0; const bm = await createImageBitmap(await rs.blob()), q = Math.min(1, 480 / bm.width), c = document.createElement('canvas');
          c.width = Math.round(bm.width * q); c.height = Math.round(bm.height * q); c.getContext('2d').drawImage(bm, 0, 0, c.width, c.height); TH.set(k, c.toDataURL('image/jpeg', 0.72)); this._kick(); } catch (e) { TF.set(k, Date.now() + (/^\/local\//.test(o.big) ? 570000 : 0)); } finally { TP.delete(k); } });
      TP.set(k, p); return p; }
    _kick() { if (!this._rq) this._rq = requestAnimationFrame(() => { this._rq = 0; this._render(); }); }
    // Saugerkoordinaten (mm) -> Kartenbild-Pixel ueber die drei Kalibrierpunkte
    _calKey(A) { try { return localStorage.getItem('skc-cal-' + (A.map_id || '')) || ''; } catch (e) { return ''; } }
    // Umkehrung: Kartenbild-Pixel -> Saugerkoordinaten (mm)
    _itf(A) {
      const cp = (A.calibration_points && A.calibration_points.length ? A.calibration_points : (() => { try { return JSON.parse(this._calKey(A) || 'null'); } catch (e) { return null; } })()) || [];
      const g = (vx, vy) => cp.find((p) => p.vacuum.x === vx && p.vacuum.y === vy), a = g(0, 0), b = g(1000, 0), c = g(0, 1000); if (!a || !b || !c) return null;
      const m11 = (b.map.x - a.map.x) / 1000, m12 = (c.map.x - a.map.x) / 1000, m21 = (b.map.y - a.map.y) / 1000, m22 = (c.map.y - a.map.y) / 1000, det = m11 * m22 - m12 * m21;
      return (px, py) => { const dx = px - a.map.x, dy = py - a.map.y; return [(m22 * dx - m12 * dy) / det, (-m21 * dx + m11 * dy) / det]; };
    }
    _tf(A) {
      // Kalibrierung je Karte merken: die Integration liefert sie erst, nachdem das Kartenbild einmal gezeichnet wurde
      const ck = 'skc-cal-' + (A.map_id || '');
      let cp = A.calibration_points;
      if (cp && cp.length) { if (this._calSig !== ck + JSON.stringify(cp)) { this._calSig = ck + JSON.stringify(cp); try { localStorage.setItem(ck, JSON.stringify(cp)); } catch (e) {} } }
      else { try { cp = JSON.parse(localStorage.getItem(ck) || 'null'); } catch (e) { cp = null; } cp = cp || []; }
      const g = (vx, vy) => cp.find((p) => p.vacuum.x === vx && p.vacuum.y === vy);
      const a = g(0, 0), b = g(1000, 0), c = g(0, 1000);
      if (!a || !b || !c) return null;
      return (x, y) => [a.map.x + (b.map.x - a.map.x) * x / 1000 + (c.map.x - a.map.x) * y / 1000, a.map.y + (b.map.y - a.map.y) * x / 1000 + (c.map.y - a.map.y) * y / 1000];
    }

    async _loadMap(A, key) {
      const tf = this._tf(A), url = A.entity_picture;
      if (!tf || !url) {
        // Bild einmal abrufen: dadurch zeichnet die Integration die Karte und meldet danach die Kalibrierung
        if (url && this._kick !== url) { this._kick = url; fetch(url).catch(() => {}); }
        this.shadowRoot.querySelector('.mw').innerHTML = `<div class="msg">${url ? 'Karte wird geladen …' : 'Keine Karte vorhanden'}</div>`; return; }
      let cache = null; try { cache = JSON.parse(localStorage.getItem('skc-geo2') || 'null'); } catch (e) {}
      if (cache && cache.key === key) { this._geo = cache.geo; this._mapKey = key; this._sig = ''; this._saveSnap(A, key); this._build(); this._render(); return; }
      this._busy = true;
      try {
        const bmp = await createImageBitmap(await (await fetch(url)).blob());
        const W = bmp.width, Hh = bmp.height, cv = document.createElement('canvas'); cv.width = W; cv.height = Hh;
        const cx = cv.getContext('2d'); cx.drawImage(bmp, 0, 0);
        const px = cx.getImageData(0, 0, W, Hh).data, S = 2, gw = Math.floor(W / S), gh = Math.floor(Hh / S), N = gw * gh;
        // Boden: alles Nicht-Transparente (Halbauflösung)
        let fl = new Uint8Array(N);
        for (let y = 0; y < gh; y++) for (let x = 0; x < gw; x++) { let on = 0; for (let dy = 0; dy < S; dy++) for (let dx = 0; dx < S; dx++) if (px[((y * S + dy) * W + x * S + dx) * 4 + 3] > 0) on = 1; fl[y * gw + x] = on; }
        // Luecken schliessen (Bahnen, Symbole) und Kanten glaetten
        const morph = (src, r, max) => { const t = new Uint8Array(N), o = new Uint8Array(N);
          for (let y = 0; y < gh; y++) for (let x = 0; x < gw; x++) { let v = max ? 0 : 1; for (let d = -r; d <= r; d++) { const xx = x + d; const s = xx < 0 || xx >= gw ? 0 : src[y * gw + xx]; if (max ? s : !s) { v = max ? 1 : 0; break; } } t[y * gw + x] = v; }
          for (let y = 0; y < gh; y++) for (let x = 0; x < gw; x++) { let v = max ? 0 : 1; for (let d = -r; d <= r; d++) { const yy = y + d; const s = yy < 0 || yy >= gh ? 0 : t[yy * gw + x]; if (max ? s : !s) { v = max ? 1 : 0; break; } } o[y * gw + x] = v; } return o; };
        const smooth = (src, r, th) => { const t = new Float32Array(N), o = new Uint8Array(N);
          for (let y = 0; y < gh; y++) { let s = 0; for (let x = -r; x < gw + r; x++) { const a = x + r < gw && x + r >= 0 ? src[y * gw + x + r] : 0, b = x - r - 1 >= 0 && x - r - 1 < gw ? src[y * gw + x - r - 1] : 0; s += a - b; if (x >= 0 && x < gw) t[y * gw + x] = s / (2 * r + 1); } }
          for (let x = 0; x < gw; x++) { let s = 0; for (let y = -r; y < gh + r; y++) { const a = y + r < gh && y + r >= 0 ? t[(y + r) * gw + x] : 0, b = y - r - 1 >= 0 && y - r - 1 < gh ? t[(y - r - 1) * gw + x] : 0; s += a - b; if (y >= 0 && y < gh) o[y * gw + x] = s / (2 * r + 1) > th ? 1 : 0; } } return o; };
        fl = smooth(morph(morph(fl, 2, true), 2, false), 2, 0.5);
        // Raumzuordnung ueber die Raumrechtecke (kleinstes passendes gewinnt), dann in Luecken hinein ausbreiten
        const rooms = A.rooms || {}, ids = Object.keys(rooms).filter((k) => rooms[k].visibility !== 'Hidden').sort((a, b) => (rooms[a].order || 99) - (rooms[b].order || 99));
        const lab = new Uint8Array(N), best = new Float32Array(N).fill(1e18);
        ids.forEach((k, i) => { const r = rooms[k], pts = [tf(r.x0, r.y0), tf(r.x1, r.y0), tf(r.x0, r.y1), tf(r.x1, r.y1)];
          const X0 = Math.min(...pts.map((p) => p[0])) / S - 3, X1 = Math.max(...pts.map((p) => p[0])) / S + 3, Y0 = Math.min(...pts.map((p) => p[1])) / S - 3, Y1 = Math.max(...pts.map((p) => p[1])) / S + 3, ar = (X1 - X0) * (Y1 - Y0);
          for (let y = Math.max(0, Math.floor(Y0)); y <= Math.min(gh - 1, Math.ceil(Y1)); y++) for (let x = Math.max(0, Math.floor(X0)); x <= Math.min(gw - 1, Math.ceil(X1)); x++) { const q = y * gw + x; if (fl[q] && ar < best[q]) { best[q] = ar; lab[q] = i + 1; } } });
        for (let it = 0; it < 10; it++) { const L2 = lab.slice(); for (let q = 0; q < N; q++) if (!lab[q] && fl[q]) { const x = q % gw; const n = (x > 0 && lab[q - 1]) || (x < gw - 1 && lab[q + 1]) || (q >= gw && lab[q - gw]) || (q + gw < N && lab[q + gw]); if (n) L2[q] = n; } lab.set(L2); }
        // Bereiche ausblenden (z. B. Terrasse, die durch grosse Fenster als Raum erkannt wurde): Konfig 'ausblenden' = [{karte, raum, x0, x1, y0, y1}] in mm
        { const itf = this._itf(A), ks = this._hass.states[this._c.floor || 'input_select.karte'], AUS = (this._c.ausblenden || []).filter((z) => z.etage == null || (ks && ks.state === z.etage));
          if (itf && AUS.length) for (let q = 0; q < N; q++) { if (!lab[q]) continue; const rid = ids[lab[q] - 1], x = q % gw, y = (q - x) / gw, [vx, vy] = itf((x + 0.5) * S, (y + 0.5) * S);
            const rn = (rooms[rid] || {}).custom_name || (rooms[rid] || {}).name;
            if (AUS.some((z) => (z.raum == null || String(z.raum) === rid || z.raum === rn) && vx >= (z.x0 ?? -1e9) && vx <= (z.x1 ?? 1e9) && vy >= (z.y0 ?? -1e9) && vy <= (z.y1 ?? 1e9))) lab[q] = 0; } }
        // je Raum: glaetten, 1 px Abstand zum Nachbarraum, Umriss verfolgen, vereinfachen
        const trace = (mk) => { const seen = new Uint8Array(N), out = [], D = [[-1, 0], [-1, -1], [0, -1], [1, -1], [1, 0], [1, 1], [0, 1], [-1, 1]];
          const on = (x, y) => x >= 0 && y >= 0 && x < gw && y < gh && mk[y * gw + x];
          for (let q = 0; q < N; q++) { if (!mk[q] || seen[q]) continue; const sx = q % gw, sy = (q - sx) / gw;
            const st = [q]; seen[q] = 1; let area = 0; while (st.length) { const p = st.pop(); area++; const x = p % gw; for (const n of [p - 1, p + 1, p - gw, p + gw]) { if (n < 0 || n >= N || seen[n] || !mk[n]) continue; if ((n === p - 1 && x === 0) || (n === p + 1 && x === gw - 1)) continue; seen[n] = 1; st.push(n); } }
            if (area < 120) continue;
            const pts = [[sx, sy]]; let cxp = sx, cyp = sy, b = 0;
            for (let s = 0; s < 40000; s++) { let moved = false; for (let i = 1; i <= 8; i++) { const k = (b + i) % 8, nx = cxp + D[k][0], ny = cyp + D[k][1]; if (on(nx, ny)) { cxp = nx; cyp = ny; b = (k + 4) % 8; moved = true; break; } }
              if (!moved || (cxp === sx && cyp === sy)) break; pts.push([cxp, cyp]); }
            out.push(pts); }
          return out; };
        const rdp = (p, e) => { if (p.length < 3) return p; let dm = 0, idx = 0; const [ax, ay] = p[0], [bx, by] = p[p.length - 1], L = Math.hypot(bx - ax, by - ay) || 1;
          for (let i = 1; i < p.length - 1; i++) { const d = Math.abs((bx - ax) * (ay - p[i][1]) - (ax - p[i][0]) * (by - ay)) / L; if (d > dm) { dm = d; idx = i; } }
          return dm > e ? rdp(p.slice(0, idx + 1), e).slice(0, -1).concat(rdp(p.slice(idx), e)) : [p[0], p[p.length - 1]]; };
        const geo = { w: gw, h: gh, rooms: [] };
        ids.forEach((k, i) => { let mk = new Uint8Array(N); for (let q = 0; q < N; q++) mk[q] = lab[q] === i + 1 ? 1 : 0;
          mk = morph(smooth(mk, 2, 0.55), 1, false);
          const d = trace(mk).map((pts) => { const h = Math.floor(pts.length / 2), s = rdp(pts.slice(0, h + 1), 1.1).concat(rdp(pts.slice(h), 1.1).slice(1)); return 'M' + s.map(([x, y]) => (x + 0.5) + ',' + (y + 0.5)).join('L') + 'Z'; }).join('');
          if (d) geo.rooms.push({ id: k, d, c: ROOMC[i % ROOMC.length] }); });
        let x0 = gw, y0 = gh, x1 = 0, y1 = 0; for (let q = 0; q < N; q++) if (lab[q]) { const x = q % gw, y = (q - x) / gw; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
        geo.vb = [x0 - 8, y0 - 8, x1 - x0 + 16, y1 - y0 + 16]; geo.S = S;
        this._geo = geo; this._mapKey = key;
        try { localStorage.setItem('skc-geo2', JSON.stringify({ key, geo })); } catch (e) {}
        this._saveSnap(A, key);
        this._sig = ''; this._build();
      } catch (e) { this.shadowRoot.querySelector('.mw').innerHTML = `<div class="msg">Karte nicht ladbar (${esc(e && e.message || e)})</div>`; }
      this._busy = false; this._render();
    }

    // Reinigungsspur aus dem Kartenbild: weisse Linie = gesaugt, aufgehellter Saum = gewischt (Beschriftungen/Symbole der Vorlage ausgespart)
    async _loadTrail(A, key, bild) {
      const tf = this._tf(A), G = this._geo; if (!tf || !A.entity_picture) return;
      this._trBusy = true;
      try {
        const bmp = await createImageBitmap(await (await fetch(bild || A.entity_picture, bild ? { cache: 'no-cache' } : undefined)).blob(), { colorSpaceConversion: 'none', premultiplyAlpha: 'none' });
        const W = bmp.width, Hh = bmp.height, cv = document.createElement('canvas'); cv.width = W; cv.height = Hh;
        const cx = cv.getContext('2d', { willReadFrequently: true, colorSpace: 'srgb' }); cx.drawImage(bmp, 0, 0); const id = cx.getImageData(0, 0, W, Hh, { colorSpace: 'srgb' }), d = id.data;
        const NP = W * Hh, skip = new Uint8Array(NP), box = (x0, y0, x1, y1, m = skip) => { for (let y = Math.max(0, y0 | 0); y < Math.min(Hh, y1); y++) for (let x = Math.max(0, x0 | 0); x < Math.min(W, x1); x++) m[y * W + x] = 1; };
        const dil = (m, r) => { const t = new Uint8Array(NP), o = new Uint8Array(NP);
          for (let y = 0; y < Hh; y++) { let c = 0; for (let x = -r; x < W + r; x++) { if (x + r < W && m[y * W + x + r]) c++; if (x - r - 1 >= 0 && m[y * W + x - r - 1]) c--; if (x >= 0 && x < W && c) t[y * W + x] = 1; } }
          for (let x = 0; x < W; x++) { let c = 0; for (let y = -r; y < Hh + r; y++) { if (y + r < Hh && t[(y + r) * W + x]) c++; if (y - r - 1 >= 0 && t[(y - r - 1) * W + x]) c--; if (y >= 0 && y < Hh && c) o[y * W + x] = 1; } } return o; };
        // Grundfarbe je Raum (ungereinigt): kraeftigste haeufige Farbe im Raumrechteck, ohne Beschriftung
        const rooms = Object.values(A.rooms || {}).filter((r) => r.visibility !== 'Hidden'), bases = [], lbx = [];
        rooms.forEach((r) => { const pts = [tf(r.x0, r.y0), tf(r.x1, r.y1)], X0 = Math.max(0, Math.min(pts[0][0], pts[1][0]) | 0), X1 = Math.min(W, Math.max(pts[0][0], pts[1][0]) | 0), Y0 = Math.max(0, Math.min(pts[0][1], pts[1][1]) | 0), Y1 = Math.min(Hh, Math.max(pts[0][1], pts[1][1]) | 0);
          const L = r.x != null ? tf(r.x, r.y) : null, hw = String(r.custom_name || r.name || '').length * 6.5 + 18;
          if (L && !this._c.bild_ohne_symbole) { lbx.push([L[0] - hw, L[1] - 20, L[0] + hw, L[1] + 20, 20]); lbx.push([L[0] - 19, L[1] - 75, L[0] + 19, L[1] - 37, 19]); }
          const cnt = new Map(); let tot = 0;
          for (let y = Y0; y < Y1; y += 1) for (let x = X0; x < X1; x += 1) { if (L && x > L[0] - 95 && x < L[0] + 95 && y > L[1] - 80 && y < L[1] + 22) continue; const i = (y * W + x) * 4; if (d[i + 3] < 250) continue;
            const rr = d[i], gg = d[i + 1], bb = d[i + 2], mn = Math.min(rr, gg, bb), mx = Math.max(rr, gg, bb); if (mn >= 240 || mx - mn < 12 || (mx - mn) / mx >= 0.7) continue; const k = (rr << 16) | (gg << 8) | bb; cnt.set(k, (cnt.get(k) || 0) + 1); tot++; }
          const sat = (k) => { const c = [k >> 16 & 255, k >> 8 & 255, k & 255]; return (Math.max(...c) - Math.min(...c)) / Math.max(...c); };
          const cand = [...cnt].filter(([, n]) => n >= tot * 0.015); if (!cand.length) return; const ms = Math.max(...cand.map(([k]) => sat(k)));
          const b = cand.filter(([k]) => sat(k) >= ms - 0.04).sort((a, c) => c[1] - a[1])[0][0]; if (!bases.includes(b)) bases.push(b); });
        const BS = bases.map((k) => [k >> 16 & 255, k >> 8 & 255, k & 255]);
        // gereinigt = Grundfarbe mit Weiss aufgehellt (in allen Farbkanaelen gleich stark, 18-85 %)
        const clean0 = (rr, gg, bb) => { for (const b of BS) { let lo = 9, hi = -9; const c = [rr, gg, bb]; for (let k = 0; k < 3; k++) { const den = 255 - b[k]; if (den <= 25) { if (c[k] < b[k] - 8) { lo = -9; break; } continue; } const f = (c[k] - b[k]) / den; if (f < lo) lo = f; if (f > hi) hi = f; } if (lo >= 0.18 && hi <= 0.85 && hi - lo < 0.2) return true; } return false; };
        // auch leicht abgedunkelt (Fliesenfugen, Teppichmuster) als gereinigt werten
        // v3.21: die ungereinigte Grundfarbe selbst ist nie 'gereinigt' (Flur-Blau galt durch die Abdunkel-Pruefung als aufgehelltes Flur-Blau)
        const clean = (rr, gg, bb) => !BS.some((b) => (rr - b[0]) ** 2 + (gg - b[1]) ** 2 + (bb - b[2]) ** 2 < 400) && (clean0(rr, gg, bb) || [0.955, 0.915].some((f) => clean0(Math.min(255, rr / f), Math.min(255, gg / f), Math.min(255, bb / f))));
        const near = (rr, gg, bb) => BS.some((b) => (rr - b[0]) ** 2 + (gg - b[1]) ** 2 + (bb - b[2]) ** 2 < 900);
        // Beschriftungen (Nummer + Name) und kraeftig farbige Symbole/Nadeln genau ausmaskieren statt grosser Kaesten
        const seedL = new Uint8Array(NP), seedP = new Uint8Array(NP), inL = new Uint8Array(NP); lbx.forEach(([a, b, c, e, rad]) => { const cy = (b + e) / 2;
          for (let y = Math.max(0, b | 0); y < Math.min(Hh, e); y++) for (let x = Math.max(0, a | 0); x < Math.min(W, c); x++) {
            const ex = x < a + rad ? a + rad - x : x > c - rad ? x - (c - rad) : 0, ey = Math.abs(y - cy) - ((e - b) / 2 - rad);
            if (ex * ex + Math.max(0, ey) * Math.max(0, ey) <= rad * rad) inL[y * W + x] = 1; } });
        for (let q = 0; q < NP; q++) { const i = q * 4; if (d[i + 3] < 250) continue; const rr = d[i], gg = d[i + 1], bb = d[i + 2], mn = Math.min(rr, gg, bb), mx = Math.max(rr, gg, bb);
          if (mx > 0 && (mx - mn) / mx > 0.62) seedP[q] = 1; else if (inL[q] && mn < 240 && mx - mn >= 12 && !near(rr, gg, bb) && !clean(rr, gg, bb)) seedL[q] = 1; }
        const mP = dil(seedP, 3); for (let q = 0; q < NP; q++) if (inL[q] || mP[q]) skip[q] = 1; void seedL;
        if (!this._c.bild_ohne_symbole) Object.values(A.obstacles || {}).forEach((o) => { const [x, y] = tf(o.x, o.y); box(x - 17, y - 46, x + 17, y + 3); });
        if (!this._c.bild_ohne_symbole) [A.vacuum_position, A.charger_position].forEach((q) => { if (q) { const [x, y] = tf(q.x, q.y); box(x - 24, y - 24, x + 24, y + 24); } });
        const pth = cx.createImageData(W, Hh), mop = cx.createImageData(W, Hh), o = pth.data, mo = mop.data; let n = 0;
        for (let q = 0; q < NP; q++) { const i = q * 4; if (d[i + 3] < 200 || skip[q]) continue; const r = d[i], g = d[i + 1], b = d[i + 2], mn = Math.min(r, g, b);
          if (mn >= 246) { o[i] = 235; o[i + 1] = 235; o[i + 2] = 245; o[i + 3] = 95; n++; }
          else if (d[i + 3] > 250 && clean(r, g, b)) { mo[i] = 0; mo[i + 1] = 88; mo[i + 2] = 230; mo[i + 3] = 255; n++; } }
        // Fahrspuren unter ausgesparten Stellen (Raumnummer, Namenspille, Hindernis-Nadeln, Basis) ergaenzen:
        // eine Bahn, die links und rechts (bzw. oben und unten) einer verdeckten Stelle weiterlaeuft, wird hindurch verbunden.
        { const P = (q) => o[q * 4 + 3] > 0, MAX = 90, put = (q) => { const i = q * 4; if (d[i + 3] > 200 && !o[i + 3]) { o[i] = 235; o[i + 1] = 235; o[i + 2] = 245; o[i + 3] = 95; } };
          const near = (q, step, lim) => { for (let k = 1; k <= 2; k++) { const r = q + step * k; if (r >= 0 && r < lim && P(r)) return true; } return false; };
          for (let pass = 0; pass < 2; pass++) {
            const out = [], along = pass === 0 ? 1 : W, L1 = pass === 0 ? Hh : W, L2 = pass === 0 ? W : Hh;
            for (let a = 0; a < L1; a++) { let b = 0;
              while (b < L2) { const q0 = pass === 0 ? a * W + b : b * W + a; if (!skip[q0]) { b++; continue; }
                let e = b; while (e < L2 && skip[pass === 0 ? a * W + e : e * W + a]) e++;
                const qs = pass === 0 ? a * W + b : b * W + a, qe = pass === 0 ? a * W + (e - 1) : (e - 1) * W + a;
                if (e - b <= MAX && near(qs, -along, NP) && near(qe, along, NP)) for (let k = b; k < e; k++) out.push(pass === 0 ? a * W + k : k * W + a);
                b = e; } }
            out.forEach(put); } }
        // Hauptregel (geraeteunabhaengig): das gereinigte Band ist die Flaeche, die der Sauger mit seiner Breite ueberfahren hat –
        // also alles Boden im Umkreis von ~13 px (≈ halbe Saugerbreite) um die weissen Bahnen. Unabhaengig von Farbtoenen (Teppich, iPhone-Farben).
        { const wp = new Uint8Array(NP); for (let q = 0; q < NP; q++) { const i = q * 4; if (!skip[q] && d[i + 3] > 200 && Math.min(d[i], d[i + 1], d[i + 2]) >= 240) wp[q] = 1; }
          const band = dil(wp, 13); for (let q = 0; q < NP; q++) { const i = q * 4; if (band[q] && d[i + 3] > 200 && !mo[i + 3]) { mo[i] = 0; mo[i + 1] = 88; mo[i + 2] = 230; mo[i + 3] = 255; n++; } } }
        // Teppiche: im Kartenbild ein Schachbrett aus Grundfarbe und abgedunkelter Grundfarbe, ohne helles Reinigungsband.
        // Teppichflaeche gilt als gereinigt, wo Saugbahnen in der Naehe liegen.
        { const cd = new Uint8Array(NP), pm = new Uint8Array(NP);
          for (let q = 0; q < NP; q++) { const i = q * 4; if (o[i + 3]) pm[q] = 1; if (d[i + 3] < 250) continue; const rr = d[i], gg = d[i + 1], bb = d[i + 2];
            if (BS.some((b) => { const f = [rr / b[0], gg / b[1], bb / b[2]], lo = Math.min(...f), hi = Math.max(...f); return hi - lo < 0.045 && lo > 0.72 && hi < 0.93; })) cd[q] = 1; }
          const cr = dil(cd, 2), np = dil(pm, 10);
          for (let q = 0; q < NP; q++) if (cr[q] && np[q] && !mo[q * 4 + 3] && d[q * 4 + 3] > 250 && !o[q * 4 + 3]) { const i = q * 4; mo[i] = 0; mo[i + 1] = 88; mo[i + 2] = 230; mo[i + 3] = 255; } }
        // ausmaskierte Stellen (Beschriftung, Nadeln) mit der umliegenden gereinigten Flaeche fuellen, damit keine Loecher bleiben
        { const mm = new Uint8Array(NP); for (let q = 0; q < NP; q++) if (mo[q * 4 + 3]) mm[q] = 1; const fill = dil(mm, 34);
          for (let q = 0; q < NP; q++) if (skip[q] && fill[q] && d[q * 4 + 3] > 200 && !mm[q]) { const i = q * 4; mo[i] = 0; mo[i + 1] = 88; mo[i + 2] = 230; mo[i + 3] = 255; } }
        // Luecken innerhalb gereinigter Flaechen schliessen (dunklere Bodenstellen, Moebelkanten, Teppichraender): Schliessen mit ~30 px –
        // kleinere Loecher werden gefuellt, grosse nicht befahrene Bereiche bleiben frei
        { const mm = new Uint8Array(NP); for (let q = 0; q < NP; q++) if (mo[q * 4 + 3]) mm[q] = 1;
          const R = this._c.luecken != null ? +this._c.luecken : 30, dd = dil(mm, R), inv = new Uint8Array(NP); for (let q = 0; q < NP; q++) inv[q] = dd[q] ? 0 : 1;
          const ero = dil(inv, R); for (let q = 0; q < NP; q++) if (!ero[q] && !mm[q] && d[q * 4 + 3] > 200) { const i = q * 4; mo[i] = 0; mo[i + 1] = 88; mo[i + 2] = 230; mo[i + 3] = 255; } }
        // Wischband weich (Kachelfugen verschwinden), Saugspur scharf darueber
        const c2 = document.createElement('canvas'); c2.width = W; c2.height = Hh; c2.getContext('2d').putImageData(mop, 0, 0);
        const c3 = document.createElement('canvas'); c3.width = W; c3.height = Hh; c3.getContext('2d').putImageData(pth, 0, 0);
        cx.clearRect(0, 0, W, Hh); cx.filter = 'blur(3px)'; cx.globalAlpha = 0.26; cx.drawImage(c2, 0, 0); cx.filter = 'none'; cx.globalAlpha = 1; cx.drawImage(c3, 0, 0);
        const tk = 'skc-tr-' + this._mk(A), v = this._hass.states[this._c.entity], running = v && this._rn(v);
        if (n > 50) { this._trail = cv.toDataURL(); try { const h = document.createElement('canvas'); h.width = W / 2; h.height = Hh / 2; h.getContext('2d').drawImage(cv, 0, 0, W / 2, Hh / 2); localStorage.setItem(tk, h.toDataURL()); } catch (e) {} }
        // v3.17: keine Spur im Kartenbild -> gesichertes Kartenbild dieser Etage (Automation 'Sauger Karte – Reinigung sichern'), wenn die Etage heute gereinigt wurde
        else if (!running && !bild && this._heute() && v && v.attributes.selected_map) { this._trBusy = false; return this._loadTrail(A, key, '/local/sauger/' + slug(v.attributes.selected_map) + '.png?d=' + new Date().toDateString().replace(/ /g, '')); }
        else if (!running) { try { this._trail = localStorage.getItem(tk) || ''; } catch (e) { this._trail = ''; } } // Spur der letzten Reinigung
        else this._trail = '';
        this._trKey = key;
        const g = this.shadowRoot.querySelector('.tr');
        if (g) g.innerHTML = this._trail ? `<image href="${this._trail}" x="0" y="0" width="${W / G.S}" height="${Hh / G.S}" preserveAspectRatio="none"/>` : '';
      } catch (e) { this._trKey = key; }
      this._trBusy = false;
    }

    // feste Ebene: Raeume (nur bei neuer Karte), Rest in _overlay
    _build() {
      this._trKey = '';
      const G = this._geo, mw = this.shadowRoot.querySelector('.mw');
      mw.style.aspectRatio = `${G.vb[2]} / ${G.vb[3]}`; mw.style.width = `min(100%, ${Math.round(280 * G.vb[2] / G.vb[3])}px)`; // Karte hoechstens 280 px hoch
      mw.innerHTML = `<svg viewBox="${G.vb.join(' ')}"><defs><pattern id="skp" width="5" height="5" patternUnits="userSpaceOnUse"><circle cx="2.5" cy="2.5" r=".8" fill="#fff" fill-opacity=".28"/></pattern></defs>` +
        G.rooms.map((r) => `<path class="rm" data-room="${r.id}" d="${r.d}" fill="#ffffff" fill-opacity=".07" stroke="rgba(235,235,245,.35)" stroke-width="1" stroke-linejoin="round"/>`).join('') +
        `<g class="tr" style="pointer-events:none${this._heute() ? '' : ';display:none'}"></g><g class="ov" style="pointer-events:none"></g></svg><div class="hl"></div><div class="lb"></div>`;
    }

    _overlay(v, V, A) {
      const G = this._geo, tf = this._tf(A); if (!tf) return;
      const P = (x, y) => { const p = tf(x, y); return [p[0] / G.S, p[1] / G.S]; };
      const pct = (p) => `left:${f1((p[0] - G.vb[0]) / G.vb[2] * 100)}%;top:${f1((p[1] - G.vb[1]) / G.vb[3] * 100)}%`;
      const obs = this._obstacles(A), vp = this._pos(A, V), cpos = A.charger_position, run = v.state === 'cleaning' && this._rn(v), fe = v.state === 'error' || v.state === 'unavailable';
      const heute = this._heute();
      const sig = JSON.stringify([obs.map((o) => [o.id, o.x, o.y, o.pic]), vp, cpos, [...this._sel], run && V.current_segment, A.rooms && Object.keys(A.rooms), heute, fe]);
      if (sig === this._sig) return; this._sig = sig;
      const r = this.shadowRoot;
      { const tr = r.querySelector('.tr'); if (tr) tr.style.display = heute ? '' : 'none'; }
      r.querySelectorAll('path.rm').forEach((p) => { const id = p.dataset.room, s = this._sel.has(id), cur = run && String(V.current_segment) === id;
        p.setAttribute('fill', s ? SELC : '#ffffff'); p.setAttribute('fill-opacity', s ? '.18' : '.07'); p.setAttribute('stroke', s ? 'rgba(245,99,0,.6)' : 'rgba(235,235,245,.35)'); p.classList.toggle('cur', cur && !s); });
      let s = '';
      if (cpos && !(vp && Math.hypot(vp.x - cpos.x, vp.y - cpos.y) < 150)) { const [x, y] = P(cpos.x, cpos.y); s += `<rect x="${f1(x - 4)}" y="${f1(y - 4)}" width="8" height="8" rx="2.5" fill="#f2f2f7" stroke="#1c1c1e" stroke-width="1.2"/><path d="M${f1(x - 2)},${f1(y + .6)}L${f1(x)},${f1(y - 1.6)}L${f1(x + 2)},${f1(y + .6)}" fill="none" stroke="#1c1c1e" stroke-width=".9"/>`; }
      if (vp) { const [x, y] = P(vp.x, vp.y), pa = P(vp.x + 300 * Math.cos(((vp.a || 0)) * Math.PI / 180), vp.y + 300 * Math.sin(((vp.a || 0)) * Math.PI / 180)), dx = pa[0] - x, dy = pa[1] - y, dl = Math.hypot(dx, dy) || 1;
        const rc = fe ? C.red : C.green; // v3.19: bei Fehler roter, pulsierender Punkt (auch aus der gesicherten Position)
        s += (fe ? `<circle class="pz" cx="${f1(x)}" cy="${f1(y)}" r="7" fill="none" stroke="${C.red}" stroke-width="2.5"/><circle class="pz pz2" cx="${f1(x)}" cy="${f1(y)}" r="7" fill="none" stroke="${C.red}" stroke-width="2.5"/>` : '') + `<circle cx="${f1(x)}" cy="${f1(y)}" r="9" fill="${rc}" fill-opacity=".25"/><circle cx="${f1(x)}" cy="${f1(y)}" r="5.5" fill="${fe ? C.red : '#f2f2f7'}" stroke="#1c1c1e" stroke-width="1.5"/><circle cx="${f1(x + dx / dl * 3)}" cy="${f1(y + dy / dl * 3)}" r="1.4" fill="${fe ? '#fff' : C.green}"/>`; }
      r.querySelector('.ov').innerHTML = s;
      const rooms = A.rooms || {}, col = {}; G.rooms.forEach((q) => { col[q.id] = q.c; });
      r.querySelector('.hl').innerHTML = Object.keys(rooms).filter((k) => col[k] && rooms[k].x != null).map((k) => `<span class="lbl" style="${pct(P(rooms[k].x, rooms[k].y))}">${esc(rooms[k].custom_name || rooms[k].name)}</span>`).join('') +
        obs.map((o) => `<button class="pin${o.gelb ? ' gy' : ''}" data-obs="${o.id}" style="${pct(P(o.x, o.y))}" aria-label="${esc(o.type)}"><ha-icon icon="${o.icon}"></ha-icon></button>`).join('');
    }

    _call(d, s, data) { this._hass.callService(d, s, Object.assign({ entity_id: this._c.entity }, data || {})); }
    _click(e) {
      const A = (this._hass.states[this._c.map] || {}).attributes || {}, r = this.shadowRoot, lb = r.querySelector('.lb');
      { const sb = e.target.closest('[data-sim]'); if (sb) { this._simK = sb.dataset.sim === 'echt' ? null : sb.dataset.sim; this._render(); return; } }
      if (e.target.closest('[data-fill]')) { this._hass.callService('counter', 'reset', { entity_id: this._c.wasser_zaehler || 'counter.sauger_reinigungen_seit_fullen' }); return; } // v3.60: Wassertank gefuellt
      if (e.target.closest('[data-og]')) { this._og = !this._og; this._render(); return; }
      { const zm = e.target.closest('[data-zm]'); if (zm) { this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: zm.dataset.zm }, bubbles: true, composed: true })); return; } }
      const pin = e.target.closest('.pin, .ogt');
      if (pin) { const o = this._obstacles(A).find((q) => q.id === pin.dataset.obs); if (!o) return;
        lb.innerHTML = `<div class="lbx"><div class="lbp">${o.pic ? `<img src="${esc(o.pic)}" alt="">` : `<ha-icon icon="${o.icon}" style="--mdc-icon-size:44px"></ha-icon>`}<button class="x" data-close="1" aria-label="Schließen"><ha-icon icon="mdi:close"></ha-icon></button></div>
          <div class="lbi"><div><b>${esc(o.type)}</b><span>${esc([o.room, o.p != null ? o.p + ' %' : ''].filter(Boolean).join(' · '))}</span></div></div></div>`;
        lb.classList.add('on');
        if (o.big) { const im = new Image(); im.onload = () => { const t = lb.querySelector('.lbp img'); if (t && lb.classList.contains('on')) t.src = o.big; else if (!t) { const bx = lb.querySelector('.lbp'); const ic = bx && bx.querySelector('ha-icon'); if (ic) { const n = document.createElement('img'); n.src = o.big; n.alt = ''; ic.replaceWith(n); } } }; im.src = o.big; }
        return; }
      if (e.target.closest('[data-close]') || e.target === lb) { lb.classList.remove('on'); return; }
      const mb = e.target.closest('[data-mode]');
      if (mb) { this._menu = false; this._setMode(mb.dataset.mode); this._render(); return; }
      if (e.target.closest('[data-menu]')) { this._menu = !this._menu; r.querySelector('.menu').classList.toggle('on', this._menu); return; }
      if (this._menu) { this._menu = false; const mn = r.querySelector('.menu'); if (mn) mn.classList.remove('on'); }
      const fb = e.target.closest('[data-floor]');
      if (fb) { this._hass.callService('input_select', 'select_option', { entity_id: this._c.floor || 'input_select.karte', option: fb.dataset.floor }); this._sel.clear(); return; }
      const rm = e.target.closest('path.rm');
      if (rm) { const id = rm.dataset.room; if (this._sel.has(id)) this._sel.delete(id); else this._sel.add(id); this._sig = ''; this._render(); return; }
      const act = e.target.closest('[data-act]');
      if (act) { const a = act.dataset.act;
        if (a === 'start') this._call('vacuum', 'start');
        else if (a === 'pause') this._call('vacuum', 'pause');
        else if (a === 'home') this._call('vacuum', 'return_to_base');
        else if (a === 'fill') this._hass.callService('counter', 'reset', { entity_id: this._c.wasser_zaehler || 'counter.sauger_reinigungen_seit_fullen' });
        else if (a === 'rooms') { this._call('dreame_vacuum', 'vacuum_clean_segment', { segments: [...this._sel].map(Number) }); this._sel.clear(); this._sig = ''; this._render(); } }
    }
  }
  customElements.define(TAG, SaugerKarteCard);
  window.customCards = window.customCards || [];
  window.customCards.push({ type: TAG, name: 'Sauger-Karte', description: 'Saugroboter-Karte im Apple-Stil mit antippbaren Räumen und Hindernisfotos' });
})();

// ---------- visueller Editor (29.11.2026): Felder fuer die wichtigsten Optionen, alle uebrigen unter 'Weitere Optionen' ----------
(() => {
  const TAG = "sauger-karte-card", SCHEMA = [{"name": "title", "selector": {"text": {}}}, {"type": "grid", "name": "", "schema": [{"name": "entity", "selector": {"entity": {"domain": "vacuum"}}}, {"name": "map", "selector": {"entity": {"domain": "camera"}}}]}, {"type": "grid", "name": "", "schema": [{"name": "floor", "selector": {"entity": {"domain": "input_select"}}}, {"name": "luecken", "selector": {"number": {"mode": "box", "step": "any"}}}]}, {"name": "bild_ohne_symbole", "selector": {"boolean": {}}}, {"name": "ausblenden", "selector": {"object": {}}}], LBL = {"title": "Titel", "entity": "Saugroboter", "map": "Karten-Kamera", "floor": "Etagen-Auswahl", "luecken": "Lücken", "bild_ohne_symbole": "Kartenbild ohne Symbole", "ausblenden": "Ausblenden"};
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
