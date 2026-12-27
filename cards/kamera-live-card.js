// kamera-live-card v3.99 (27.12.2026): Wetter-Check - Symbol nach Lage (sonnig, teilweise, bewoelkt, Nebel; Daemmerung morgens Sonnenaufgang, abends Sonnenuntergang).
// kamera-live-card v3.98 (27.12.2026): 'Wetter-Check' mit Wetter-Symbol; Pille bleibt ausgefahren, bis die Kameras zurueck sind (Rueckfahr-Befehl + 12 s), rollt dann ein; wartet die Runde auf eine Person, erscheint sie erst beim Schwenk.
// kamera-live-card v3.97 (27.12.2026): Pille waehrend der Himmel-Runde heisst 'Wetter-Check' statt 'KI-Kamerafahrt' (auf einen Blick verstaendlich); Symbol und Farbverlauf unveraendert.
// kamera-live-card v3.96 (21.12.2026): Home-Mitte bestaetigt in vollem Apple-Gruen (#30d158).
// kamera-live-card v3.95 (21.12.2026): Steuerkreuz – Mitte zeigt Home (ptz.home), 0,6 s halten faehrt die Standardposition an (Ring laeuft voll, dann gruen); Pfeile weiter nach aussen.
// kamera-live-card v3.94 (21.12.2026): HA-Kamerafenster – Platzhalter (letztes Livebild der Karte bzw. HD-Standbild) bis der Stream laeuft, dann weich ausgeblendet.
// kamera-live-card v3.93 (21.12.2026): Wisch-Regler-Text „Wischen: Haustür öffnen“ (passt; wird auf schmalen Karten bis 12 px kleiner).
// kamera-live-card v3.92 (21.12.2026): Wisch-Regler – weichere Glaskanten (Rand und Lichtkante zarter, Schatten leichter).
// kamera-live-card v3.91 (21.12.2026): Wisch-Regler – Knopf wieder rot mit weissem Tuer-Icon (K1); Glanz-Lauf deutlicher (Grundtext gedimmt, breiter heller Streifen, leichter Schatten).
// kamera-live-card v3.90 (21.12.2026): Wisch-Regler als Rauchglas (G2) – leicht dunkel getoent, stark weichgezeichnet, Lichtkante; weisser Knopf mit rotem Tuer-Icon, weisser Glanz-Text.
// kamera-live-card v3.89 (21.12.2026): Wisch-Regler dunkles Glas (war zu durchsichtig auf hellem Bild); Tuer-Schimmern nur noch das Icon (rot mit Leuchten), kein roter Kreis.
// kamera-live-card v3.88 (21.12.2026): Haustuer-Knopf weiss ohne eigenen Trennstrich, atmet rot bei erkannter Person (Test: tuer_schimmer_test); „Wischen zum Oeffnen“ mit Glanz-Lauf wie bei Apple.
// kamera-live-card v3.87 (21.12.2026): Hof-Menue – Haustuer-Knopf (rot, rechts) mit Bestaetigung per Wischen (Schieberegler unten im Bild, X bricht ab, nach 6 s zu).
// kamera-live-card v3.86 (21.12.2026): Pillen-Test (pillen_stil v1, v3.83–3.85) wieder entfernt – Zaehl-Pillen bleiben wie bisher.
// kamera-live-card v3.85 (21.12.2026): pillen_stil v1 ohne Pfeil (Tippen auf die Pillen reicht).
// kamera-live-card v3.84 (21.12.2026): pillen_stil v1 – Pillen behalten exakt ihre bisherige Groesse (auch kompakt: 11 px, Icons 12 px), Pfeil kompakt 15 px.
// kamera-live-card v3.83 (21.12.2026): Option pillen_stil: v1 – Zaehl-Pillen unter dem Bild mit mehr Kontrast (hellere Pille, Nullen blasser, Icons 14 px), Kamera mit Treffern heute zart rot getoent mit feinem Rand (nur Tier: gelb), Pfeil rechts zeigt Aufklappen. (Kacheln-Test v3.82 wieder entfernt.)
// kamera-live-card v3.81 (21.12.2026): iPad – HAs Lautsprecher-Knopf unter dem Haustuer-Knopf wird nach Lage ausgeblendet (v3.80 fand ihn ueber die Beschriftung nicht).
// kamera-live-card v3.80 (21.12.2026): iPad – liegt der Haustuer-Knopf im Bild, wird HAs Ton-Knopf (lautlos) dort ausgeblendet.
// kamera-live-card v3.79 (21.12.2026): iPad – Kreuz/Haustuer waren unsichtbar (lagen ausserhalb des HA-Fensters); Platz jetzt am echten Fensterrand gemessen (auch ueber Slots), ohne Platz unten ins Bild: Kreuz rechts, Haustuer links.
// kamera-live-card v3.78 (21.12.2026): Zoom +/- gedrueckt halten im HA-Fenster klappt (iOS brach das lange Druecken ab: Textauswahl/Callout aus, pointercancel beim Zoom ignoriert).
// kamera-live-card v3.78 (21.12.2026): Im HA-Kamerafenster Steuerkreuz direkt unter dem Bild, Haustuer-Knopf direkt ueber dem Bild.
// kamera-live-card v3.77 (21.12.2026): Fix v3.76 – Kreuz/Haustuer verschwanden (wurden umgehaengt und verloren die Steuerung); Platz jetzt bis zur Unterkante des HA-Fensters gemessen, ohne Platz unten im Bild.
// kamera-live-card v3.76 (21.12.2026): Kreuz/Haustuer im HA-Fenster – Platz unter dem Bild bis zur Unterkante des Kamerabereichs gemessen (lag auf dem iPhone noch oben), etwas kompakter; ohne Platz hinter die Bild-Huelle gesetzt.
// kamera-live-card v3.75 (21.12.2026): PTZ-Kreuz/Haustuer im HA-Fenster wieder sicher unter dem Bild (groesstes sichtbares Video als Bezug – auf dem iPhone lag es oben, weil ein verstecktes Element gemessen wurde).
// kamera-live-card v3.74 (21.12.2026): PTZ langsamer (reolink.ptz_move, Geschwindigkeit ptz.speed, Standard 8); je Kamera tuer: script.* setzt den Haustuer-Regler (akut-tuer) unter das Kreuz; window.kameraPtz.ins(hass, entity) auch fuer die akuthinweis-card.
// kamera-live-card v3.73 (21.12.2026): PTZ-Steuerkreuz im HA-Kamerafenster immer unter dem Bild (Kreuz mittig, Zoom − links / + rechts, Prozent darunter) – auf dem iPhone im schwarzen Rand, auf iPad/Desktop wird das Fenster dafuer laenger.
// kamera-live-card v3.72 (21.12.2026): Vollbild-Knopf oeffnet wieder das HA-Kamerafenster (mit Gegensprechen, Ton, Echtzeit) – mit vollbild: true sitzt darin das runde PTZ-Steuerkreuz (rechts mittig im Bild, Zoom links; iPhone hochkant mit schwarzem Rand: unter dem Bild), gesetzt wie der Haustuer-Regler der akuthinweis-card. Das eigene Vollbild gibt es nur noch mit vollbild: 'eigen'.
// kamera-live-card v3.71 (21.12.2026): Vollbild – Mikro-Knopf oeffnet das HA-Fenster (Gegensprechen ueber go2rtc ging mit den Reolinks nicht, Bild blieb stehen); Hinweis beim Ton: mit Ton leicht verzoegert, ohne Ton Echtzeit.
// kamera-live-card v3.70 (21.12.2026): Vollbild-Ton – mit Ton an laeuft der Stream ueber MSE (WebRTC kann den AAC-Ton der Reolinks nicht), sonst weiter WebRTC; blockt iOS den Ton, Hinweis 'Fuer Ton aufs Bild tippen'.
// kamera-live-card v3.69 (21.12.2026): Vollbild startet sofort (Autoplay, stumm bis Ton an), iOS-Play-Knopf ausgeblendet.
// kamera-live-card v3.68 (21.12.2026): Vollbild in HD – je Kamera hd_entity (Reolink-Hauptstream, RTSP) ueber reines WebRTC; Standbild (snapshot_hd) steht sofort, bis der Stream laeuft; liefert WebRTC nach 8 s kein Bild, einmal Automatik.
// kamera-live-card v3.67 (21.12.2026): Vollbild in Echtzeit – nimmt jetzt denselben go2rtc-Restream wie die Karte (live_entity bzw. restream) nur ueber WebRTC statt der HA-Kamera-Entitaet (die baute jedes Mal neu auf und puffert mehrere Sekunden); HD nur noch per hd_restream/hd_entity.
// kamera-live-card v3.66 (21.12.2026): Option vollbild: true – der Vollbild-Knopf oeffnet ein eigenes Vollbild statt des HA-Fensters: HD-Live (WebRTC), rundes PTZ-Steuerkreuz wie in der Reolink-App (halten = fahren, loslassen = Stopp; je Kamera ptz: auf/ab/links/rechts/stopp/zoom), Zoom +/- halten, Leiste mit Positionen/Scheinwerfer, Ton und Gegensprechen (Mikrofon ueber WebRTC Camera); Knopf oben rechts oeffnet weiter das HA-Fenster. Optional je Kamera hd_restream (go2rtc-Stream mit Gegensprech-Rueckkanal) bzw. hd_entity.
// kamera-live-card v3.65 (19.12.2026): Clip, den Reolink nur als Tier markiert und die KI als Person beschreibt, verschwand komplett (Tier entfernt, keine Person übrig) – jetzt wird er als Person gezeigt (KI hat Vorrang) und lässt sich im KI-Training korrigieren.
// kamera-live-card v3.64 (19.12.2026): Knopf „Nachtbericht“ ohne Lila – grau wie Alle/Hof/Garten, nur der Mond hell.
// kamera-live-card v3.63 (19.12.2026): Chip „Nacht“ in der Kopfzeile wieder entfernt – stattdessen in der aufgeklappten Aufnahmen-Liste hinter Alle/Hof/Garten der lila Knopf „Nachtbericht“ mit Mond (drei z steigen auf); bricht auf dem iPhone in eine eigene Zeile um. Roter Punkt, solange ungesehen. Immer sichtbar.
// kamera-live-card v3.62 (19.12.2026): Mit Chip „Nacht“ wird das Wort „Aufnahmen“ ausgeblendet, sobald die Hof/Garten-Chips sonst abgeschnitten würden (Symbol bleibt) – gemessen, auch bei Größenänderung.
// kamera-live-card v3.61 (19.12.2026): Chip „Nacht“ immer sichtbar (auch ohne Zeitraffer zeigt das Fenster die letzte Nacht).
// kamera-live-card v3.60 (19.12.2026): Chip „Nacht“ nur noch als Text (ohne Symbol, schmaler, Hof/Garten werden nicht mehr abgeschnitten) und wirklich ausgeblendet, solange kein Zeitraffer da ist ([hidden] wurde vom Chip-Stil überschrieben).
// kamera-live-card v3.59 (19.12.2026): Chip „Nacht“ in der Aufnahmen-Zeile öffnet das Nachtbericht-Fenster (nachtbericht-card.js, window.nachtbericht); roter Punkt, solange der Bericht der letzten Nacht nicht gesehen ist; erscheint nur, wenn ein Zeitraffer da ist. Option nachtbericht: false blendet ihn aus.
// kamera-live-card v3.58 (17.12.2026): Kachel-Zeitangabe auf schmalen Kacheln (iPad) ohne 'vor' (z. B. '42 Min') statt abgeschnitten 'vor 42 ...'.
// kamera-live-card v3.57 (09.12.2026): Option admin_restream: false – auch Admins nehmen den Live-Stream ueber live_entity (zum Testen).
// kamera-live-card v3.56 (09.12.2026): Fuer WebRTC Camera 3.7 – Nicht-Admins bekommen den Live-Stream ueber live_entity (Generic-Kamera auf den Restream), Admins weiter direkt ueber restream.
// kamera-live-card v3.55 (07.12.2026): Live-Bilder pausieren, solange eine Aufnahme abgespielt wird, und starten beim Schliessen neu (Option clip_pause_live: false schaltet ab) – Ticker ruckelt auf dem iPad sonst.
// kamera-live-card v3.54 (07.12.2026): Dynamic Island 'KI-Kamerafahrt' im ELMO-Farbverlauf (fliesst einmal beim Einblenden durch), blendet sich wie die Erkennungs-Pillen ein, solange die Sonnen-Kamera-Runde die Kameras schwenkt (Person/Tier haben Vorrang).
// kamera-live-card v3.53 (06.12.2026): Speicher schonen gegen iOS-Neuladen – Streams parken nach 20 s im Hintergrund bzw. 15 s nach Entfernen aus dem Dashboard (Standbild bleibt, Neustart sofort beim Zurueckkommen); HD-Vollbild-Vorwaermen erst nach Tippen aufs Bild statt dauerhaft; Kacheln zeigen den Sub-Stream direkt als Video (fluessig, ohne 30x/s Canvas-Kopie); Standbild-Cache alle 2 min statt 30 s.
// kamera-live-card v3.52 (05.12.2026): Erkennungs-Rahmen duenner (1 px, leicht transparent) wie beim Ticker; Glow bleibt.
// kamera-live-card v3.51 (04.12.2026): KI-Text auch an SD-Dateien, die bis 75 s nach der Erkennung beginnen (KI-Clip deckt 15 s Vorlauf + 75 s ab).
// kamera-live-card v3.50 (04.12.2026): Ring nur bei Aufnahme nach Zeitplan; bei Abwesenheit oder manuell nur rotes Symbol ohne Ring.
// kamera-live-card v3.49 (04.12.2026): voller Aufnahme-Ring ohne Naht bei 12 Uhr (bei 100 % durchgehender Kreis statt Bogen mit runden Enden).
// kamera-live-card v3.48 (04.12.2026): Aufnahme-Untermenue mit den normalen HA-Schaltern (ha-switch) statt eigener, groesserer Schalter.
// kamera-live-card v3.47 (03.12.2026): heller Strich am oberen Bildrand weg – Rahmen/Glanzkante des Themes an der Video-Karte (ha-card) unterdrueckt.
// kamera-live-card v3.46 (03.12.2026): Fortschrittsring dezenter – Linie 2 statt 3, Spur blasser, Rot leicht gedaempft.
// kamera-live-card v3.45 (03.12.2026): Aufnahme-Ring als Fortschrittskreis (Variante A, Apple-Aktivitaetsring): dunkle Spur, roter Bogen mit runden Enden ab 12 Uhr, nur bei laufender Aufnahme.
// kamera-live-card v3.44 (03.12.2026): Aufnahme-Knopf ohne roten Hintergrund – nur rotes Symbol + roter Ring.
// kamera-live-card v3.43 (03.12.2026): WebRTC-only jetzt auch unterwegs (nicht nur im Heimnetz) – beseitigt InvalidStateError video-rtc.js:452 auch bei Zugriff ueber Mobilfunk; liefert WebRTC kein Bild, nimmt der naechste Versuch wieder die Automatik. Optionen: webrtc_only: false (aus) / 'local' (nur Heimnetz wie v3.37).
// kamera-live-card v3.42 (03.12.2026): Ring am Aufnahme-Knopf nur noch bei laufender Aufnahme (kein grauer Ring mehr im Wartezustand).
// kamera-live-card v3.41 (03.12.2026): Aufnahme wegen Abwesenheit (niemand zu Hause, aus dem Verlauf von zone.home) rot schraffiert in der Aufnahmen-Zeitleiste und im Untermenue (Heute); Legende unter der Zeitleiste.
// kamera-live-card v3.40 (03.12.2026): Aufnahme-Untermenue nur fuer aufnahme_nutzer (andere sehen Symbol + Ring, Knopf ohne Funktion); Schliessen-X rund; keine Erkennungs-Punkte mehr im Untermenue.
// kamera-live-card v3.39 (03.12.2026): Tagesleiste unter dem Bild entfernt; stattdessen in der Aufnahmen-Zeitleiste je Kamera-Spur die geplante Aufnahmezeit rot schattiert. Ring und Untermenue (Tippen auf Aufnahme-Knopf) bleiben.
// kamera-live-card v3.38 (03.12.2026): Aufnahme-Zeitplan – Steuer-Knopf mit zeitplan: (schedule.*) bekommt einen Ring (rot = Anteil des laufenden Zeitfensters, voll = manuell/niemand zu Hause, grau = wartet); unter dem Bild Tagesleiste 0–24 Uhr (geplante Aufnahme rot, Vergangenes gedaempft, weisser Strich = jetzt, Punkte = Person/Tier heute); Tippen auf den Knopf oder die Leiste oeffnet ein Untermenue mit Status, Schaltern Aufnahme/Automatik (automatik: automation.*), Zeitstrahl Heute/Morgen und 'Zeitplan bearbeiten'.
// kamera-live-card v3.37 (02.12.2026): Ersetzte WebRTC-Camera-Player werden sauber beendet (vorher liefen sie wegen background:true unsichtbar weiter); im Heimnetz startet der Player direkt nur WebRTC statt WebRTC+MSE parallel (beseitigt InvalidStateError video-rtc.js:452 auf iOS) – liefert WebRTC kein Bild, nimmt der naechste Versuch wieder die Automatik. Abschaltbar mit webrtc_only_local: false.
// kamera-live-card v3.36 (02.12.2026): Alarm-Chip ohne dunkle Start-Pille – erscheint direkt gelb (Tier) bzw. rot (Person), Text klappt gleich mit auf.
// kamera-live-card v3.35 (02.12.2026): Tier-Erkennung gelb statt rot – Alarm-Chip (gelb mit dunkler Schrift, wird rot sobald eine Person dazukommt, zurueck gelb wenn nur noch Tier), Kachel-Symbol/-Text und Leuchtrand.
// kamera-live-card (30.11.2026): Groessen/Rundungen vereinheitlicht – Chips wie Pillen (30 px, 13 px, Rundung 15).
// kamera-live-card v3.34 (02.12.2026): Tier-Symbol/-Zaehler entfallen, wenn der KI-Text eine Person, aber kein Tier nennt (Reolink hielt z. B. ein Kind fuer ein Tier).
// kamera-live-card v3.33 (02.12.2026): zusammengefasste Abläufe (mehrere SD-Dateien) haben eine durchgehende Zeitleiste über alle Teile (Gesamtdauer, Spulen springt in den richtigen Teil), Titel zeigt Teil x/y.
// kamera-live-card v3.31 (30.11.2026): Erkennungs-Chips (Bewegungsmeldung) wieder wie vor v3.29 (dunkel, ohne Glas/Lichtkante); Steuerleiste bleibt im Glas-Design.
// kamera-live-card v3.30 (29.11.2026): Steuerleiste und Erkennungs-Chips durchsichtiger (Glas wie Schnellwahl); roter Alarm-Chip bleibt deckend, mit Lichtkante.
// kamera-live-card v3.29 (29.11.2026): Steuerleiste und Erkennungs-Chips im Glas-Design der Schnellwahl (Milchglas, Apple-Lichtkante oben, weicher Schatten).
// kamera-live-card v3.28 (29.11.2026): visueller Editor (wichtigste Felder + Weitere Optionen).
// kamera-live-card v3.27 (25.11.2026: reine Tier-Clips (ohne Person/Fahrzeug) einer Kamera mit Luecke <= merge_gap_tier_s (Standard 300 s) gelten als ein Ablauf - Katze, die dauerhaft da sitzt, ist ein Eintrag statt vieler; v3.26 (23.11.2026: Tiere wieder Gelb in Liste, Zeitleiste und Zaehler-Pillen, Personen Rot; v3.24: Aufnahmen-Symbol mdi:motion-play-outline, Erkennungs-Chip hoeher (direkt unter Kamera-Uhr), Tier-Zaehler Apple-Rot; v3.23: Aufnahmen-Zaehler erscheinen sofort aus dem Geraete-Speicher und werden nach 1,5 s aufgefrischt (statt erst nach 4 s); v3.22: Erkennungs-Chip tiefer (unter Kamera-Zeitstempel), deckendes Apple-Rot; v3.21: Hauptbild loest das Standbild ab, sobald das erste helle Live-Bild da ist (wie die Kacheln), reveal_after Standard 0,3 s, Ueberblendung 0,25 s; v3.20: SD-Dateien einer Kamera mit Luecke <= merge_gap_s (Standard 30 s) gelten als ein Ablauf; v3.19: zusammengefasst werden zu einer Zeile zusammengefasst und nacheinander abgespielt; korrigierte KI-Texte ohne Haken; v3.18: Fehlalarme aus todo.kamera_ki (Text beginnt mit 'Fehlalarm') werden in Aufnahmen-Liste und Zaehlern ausgeblendet; v3.17: Haptik) – Hof/Garten-Kamerakarte: beide Streams (HA-WebRTC) laufen im Hintergrund,
// Kachelbilder = Einzelbilder aus den laufenden Streams (1x/s), Wechsel ohne Ladezeit.
(() => {
  const TAG = 'kamera-live-card';
  if (customElements.get(TAG)) return;

  // v3.66: Stil fuer das eigene Vollbild (liegt in eigenem Shadow-Root direkt unter <body>)
  const FS_CSS = `
    :host{all:initial}
    .fs{position:absolute;inset:0;background:#000;color:#fff;font:13px/1.3 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;overflow:hidden;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent}
    .vid{position:absolute;left:0;right:0;background:#000}
    .land .vid{top:0;bottom:0}
    .port .vid{top:calc(env(safe-area-inset-top,0px) + 64px);aspect-ratio:16/9}
    .cw,.cw>*{position:absolute;inset:0;display:block;width:100%;height:100%}
    .gl{background:rgba(28,28,40,.35);-webkit-backdrop-filter:blur(20px) saturate(1.3);backdrop-filter:blur(20px) saturate(1.3);border:1px solid rgba(255,255,255,.12);box-shadow:inset 0 1px 0 rgba(255,255,255,.22),0 6px 18px rgba(0,0,0,.3)}
    .top{position:absolute;left:0;right:0;top:0;display:flex;align-items:center;gap:8px;padding:calc(env(safe-area-inset-top,0px) + 12px) calc(env(safe-area-inset-right,0px) + 14px) 12px calc(env(safe-area-inset-left,0px) + 14px);pointer-events:none}
    .name{height:30px;border-radius:15px;padding:0 12px;display:flex;align-items:center;gap:7px;font-size:13px;font-weight:600}
    .name .dot{width:7px;height:7px;border-radius:50%;background:#ff453a}
    .name small{font-weight:400;color:rgba(255,255,255,.65);font-size:12px}
    .sp{flex:1}
    button{all:unset;cursor:pointer;-webkit-tap-highlight-color:transparent}
    .rb{pointer-events:auto;width:34px;height:34px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;--mdc-icon-size:20px}
    .rb:active{background:rgba(255,255,255,.2)}
    .det{position:absolute;left:50%;top:calc(env(safe-area-inset-top,0px) + 12px);transform:translate(-50%,-30px);opacity:0;height:28px;border-radius:14px;padding:0 12px;display:flex;align-items:center;gap:6px;font-size:13px;font-weight:600;transition:transform .35s,opacity .35s;pointer-events:none;--mdc-icon-size:16px;z-index:2}
    .port .det{top:-50px}
    .det.on{transform:translate(-50%,0);opacity:1}
    .det.p{background:#ff453a;color:#fff} .det.t{background:#ffd60a;color:#1c1c1e}
    .port .det.on{top:12px}
    .talk{position:absolute;left:50%;top:calc(env(safe-area-inset-top,0px) + 52px);transform:translate(-50%,-8px);opacity:0;height:30px;border-radius:15px;padding:0 12px;display:flex;align-items:center;gap:8px;transition:opacity .3s,transform .3s;pointer-events:none;--mdc-icon-size:16px}
    .talk ha-icon{color:#ff453a}
    .talk.on{opacity:1;transform:translate(-50%,0)}
    .lv{display:flex;gap:2px;align-items:center;height:14px}
    .lv i{width:3px;border-radius:2px;background:#ff453a;height:14px;transform:scaleY(.3);animation:fslv .5s ease-in-out infinite alternate}
    .lv i:nth-child(2){animation-delay:.15s}.lv i:nth-child(3){animation-delay:.3s}.lv i:nth-child(4){animation-delay:.05s}
    @keyframes fslv{from{transform:scaleY(.3)}to{transform:scaleY(1)}}
    .tt{font-variant-numeric:tabular-nums;color:rgba(255,255,255,.75)}
    .bar{position:absolute;left:50%;transform:translate(-50%,8px);max-width:calc(100% - 20px);box-sizing:border-box;display:flex;align-items:center;gap:2px;padding:5px 8px;border-radius:999px;opacity:0;pointer-events:none;transition:opacity .3s,transform .3s}
    .land .bar{bottom:calc(env(safe-area-inset-bottom,0px) + 12px)}
    .port .bar{top:var(--bt)}
    .bar.open{opacity:1;transform:translate(-50%,0);pointer-events:auto}
    .bar button{flex:0 0 auto;width:var(--kb,40px);height:var(--kb,40px);border-radius:50%;display:inline-flex;align-items:center;justify-content:center;--mdc-icon-size:calc(var(--kb,40px) * .55);transition:background-color .2s}
    .bar button:active{background-color:rgba(255,255,255,.18)!important}
    .bar .mic.on{background:#ff453a!important}
    .bar .sep{flex:0 0 1px;height:22px;background:rgba(255,255,255,.22);margin:0 4px}
    .pad{position:absolute;width:var(--ps,124px);height:var(--ps,124px);border-radius:50%;opacity:0;pointer-events:none;transition:opacity .3s;touch-action:none}
    .land .pad{right:calc(env(safe-area-inset-right,0px) + 18px);top:50%;margin-top:calc(var(--ps,124px) / -2)}
    .port .pad{left:50%;margin-left:calc(var(--ps,124px) / -2);top:calc(var(--bt) + var(--kb,40px) + 34px)}
    .pad.open,.zm.open{opacity:1;pointer-events:auto}
    .port .zm.open{pointer-events:none}
    .port .zm.open button{pointer-events:auto}
    .pad .w{position:absolute;width:42%;height:42%;display:flex;align-items:center;justify-content:center;--mdc-icon-size:26px;color:rgba(255,255,255,.85);cursor:pointer;border-radius:50%;transition:background-color .15s;touch-action:none}
    .pad .w[data-d=u]{left:29%;top:2%}.pad .w[data-d=d]{left:29%;bottom:2%}.pad .w[data-d=l]{left:2%;top:29%}.pad .w[data-d=r]{right:2%;top:29%}
    .pad .w.act{background:rgba(255,255,255,.2);color:#fff}
    .pad .c{position:absolute;left:33%;top:33%;width:34%;height:34%;border-radius:50%;background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.18);box-sizing:border-box;display:flex;align-items:center;justify-content:center;font-size:11px;color:rgba(255,255,255,.7);transition:transform .15s;pointer-events:none}
    .pad .ring{position:absolute;inset:0;border-radius:50%;pointer-events:none;background:conic-gradient(from var(--a,0deg),transparent 0 315deg,rgba(255,255,255,.35) 335deg,transparent 355deg);opacity:0;transition:opacity .2s}
    .pad.moving .ring{opacity:1}
    .zm{position:absolute;display:flex;align-items:center;border-radius:999px;opacity:0;pointer-events:none;transition:opacity .3s;padding:4px;touch-action:none}
    .land .zm{left:calc(env(safe-area-inset-left,0px) + 18px);top:50%;transform:translateY(-50%);flex-direction:column}
    .port .zm{left:50%;transform:translateX(-50%);top:calc(var(--bt) + var(--kb,40px) + 34px + var(--ps,124px) / 2 - 26px);width:calc(var(--ps,124px) + 150px);justify-content:space-between;background:none;border:0;box-shadow:none;-webkit-backdrop-filter:none;backdrop-filter:none}
    .zm button{width:44px;height:44px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;--mdc-icon-size:24px;touch-action:none}
    .port .zm button{background:rgba(28,28,40,.35);border:1px solid rgba(255,255,255,.12);-webkit-backdrop-filter:blur(20px);backdrop-filter:blur(20px)}
    .zm button:active{background:rgba(255,255,255,.18)}
    .zv{font-size:11px;color:rgba(255,255,255,.75);padding:4px 0;font-variant-numeric:tabular-nums}
    .port .zv{position:absolute;left:50%;transform:translateX(-50%);top:calc(var(--ps,124px) / 2 + 34px)}
    .port .zi{order:3}.port .zo{order:1}
    .tip{position:absolute;left:50%;transform:translateX(-50%);font-size:12px;background:rgba(0,0,0,.55);padding:3px 9px;border-radius:9px;opacity:0;transition:opacity .25s;pointer-events:none;white-space:nowrap}
    .land .tip{bottom:calc(env(safe-area-inset-bottom,0px) + 70px)}
    .port .tip{top:calc(var(--bt) - 46px)}
    .tip.on{opacity:1}
    .hint{position:absolute;left:50%;transform:translateX(-50%);font-size:12px;color:rgba(255,255,255,.55);pointer-events:none;transition:opacity .3s}
    .land .hint{bottom:calc(env(safe-area-inset-bottom,0px) + 16px)}
    .port .hint{top:calc(var(--bt) + 12px)}
    .hint.off{opacity:0}
    @media (prefers-reduced-motion:reduce){.lv i{animation:none}}
  `;
  const CSS = `
    :host { display:block; }
    ha-card { padding:4px; overflow:hidden; }
    .tiles { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:6px; }
    .tile { all:unset; box-sizing:border-box; cursor:pointer; display:grid; grid-template-columns:var(--kl-pw) minmax(0,1fr);
      grid-template-areas:"pic n" "pic st" "pic l"; column-gap:10px; row-gap:2px; align-content:center; align-items:center;
      padding:7px 10px; border-radius:12px; -webkit-tap-highlight-color:transparent; }
    .pic { grid-area:pic; position:relative; width:var(--kl-pw); height:var(--kl-ph); border-radius:6px; overflow:hidden;
      background:#1c1c1e center/cover no-repeat; }
    .pic canvas { position:absolute; inset:0; width:100%; height:100%; opacity:0; transition:opacity .3s; }
    .pic canvas.on { opacity:1; }
    .pic video { position:absolute; inset:0; width:100%; height:100%; object-fit:cover; opacity:0; transition:opacity .3s; pointer-events:none; }
    .pic video.on { opacity:1; }
    .pic.det { animation:kl-ring 1.4s ease-in-out infinite; }
    .pic.det::after { content:""; position:absolute; inset:0; border-radius:6px; box-shadow:inset 0 0 0 1px rgba(255,69,58,.85); }
    .pic.det.ani { animation-name:kl-ring-y; }
    .pic.det.ani::after { box-shadow:inset 0 0 0 1px rgba(255,214,10,.85); }
    @keyframes kl-ring-y { 0%,100% { box-shadow:0 0 7px 1px rgba(255,214,10,.75); } 50% { box-shadow:0 0 2px 0 rgba(255,214,10,.2); } }
    @keyframes kl-ring { 0%,100% { box-shadow:0 0 7px 1px rgba(255,69,58,.75); } 50% { box-shadow:0 0 2px 0 rgba(255,69,58,.2); } }
    .n { grid-area:n; font-size:var(--kl-fn); line-height:1; color:#fff; white-space:nowrap; align-self:end; }
    .st { grid-area:st; display:inline-flex; align-items:center; gap:4px; font-size:var(--kl-fs); line-height:1; white-space:nowrap; overflow:hidden; min-width:0; }
    .l { grid-area:l; font-size:var(--kl-fs); line-height:1; color:rgba(255,255,255,.6); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; align-self:start; }
    .tile { container-type:inline-size; }
    @container (max-width: 190px) { .l .vr { display:none; } }
    .l ha-icon { --mdc-icon-size:calc(var(--kl-fs) + 3px); color:rgba(255,255,255,.6); margin-right:4px; vertical-align:-1px; }
    .st ha-icon { display:inline-flex; }
    .main { position:relative; margin-top:6px; border-radius:var(--kl-main-radius, var(--ha-card-border-radius, 12px)); -webkit-mask-image:-webkit-radial-gradient(white, black); overflow:hidden; background:#1c1c1e center/cover no-repeat; }
    .layer { position:absolute; inset:0; opacity:0; pointer-events:none; transition:opacity .15s; }
    .layer.sel { opacity:1; }
    .layer > .cardwrap { position:absolute; inset:0; }
    .layer > .cardwrap > * { display:block; height:100%; --ha-card-border-radius:0; --ha-card-box-shadow:none; --ha-card-border-width:0; --ha-card-border-color:transparent; border:0 !important; box-shadow:none !important; }
    .poster { position:absolute; inset:0; background:#1c1c1e center/cover no-repeat; pointer-events:none; transition:opacity .25s; }
    .poster.off { opacity:0; }
    .ov { position:absolute; inset:0; pointer-events:auto; -webkit-tap-highlight-color:transparent; }
    .layer:not(.sel) .ov, .layer:not(.sel) .ov * { pointer-events:none !important; }
    .snd { all:unset; position:absolute; top:6px; left:6px; cursor:pointer; padding:6px; border-radius:50%; background:rgba(0,0,0,.35); display:inline-flex; -webkit-tap-highlight-color:transparent; }
    .snd ha-icon { --mdc-icon-size:18px; color:#fff; }
    .detic { position:absolute; top:max(24px, 9%); right:10px; z-index:2; display:flex; flex-direction:column; align-items:flex-end; gap:6px; pointer-events:none; }
    .kc { display:inline-flex; align-items:center; height:26px; box-sizing:border-box; padding:0 4px; border-radius:999px; overflow:hidden; white-space:nowrap;
      color:#fff; font-size:12px; font-weight:600; background:rgba(0,0,0,.75); border:1px solid rgba(255,255,255,.18);
      -webkit-backdrop-filter:blur(10px) saturate(1.4); backdrop-filter:blur(10px) saturate(1.4); opacity:0; transform:scale(.6);
      transition:background-color .5s, color .5s, box-shadow .5s, opacity .3s, transform .4s cubic-bezier(.3,1.4,.5,1); }
    .kc.show { opacity:1; transform:none; }
    .kc.cyan { background:linear-gradient(90deg,#2196f3,#1565c0,#30d158,#00e5ff,#30d158,#2196f3); background-size:300% 100%; background-position:100% 50%; border-color:transparent; -webkit-backdrop-filter:none; backdrop-filter:none; box-shadow:0 3px 10px rgba(0,0,0,.35); animation:kc-elmo 3s ease-in-out 1 both; }
    @keyframes kc-elmo { from { background-position:0% 50%; } to { background-position:100% 50%; } }
    .kc.yel { background:#ffd60a; color:#1c1c1e; border-color:transparent; -webkit-backdrop-filter:none; backdrop-filter:none; box-shadow:0 3px 10px rgba(0,0,0,.35); }
    .kc.yel .sg ha-icon { color:#1c1c1e; }
    .kc.red { background:#ff453a; border-color:transparent; -webkit-backdrop-filter:none; backdrop-filter:none; box-shadow:0 3px 10px rgba(0,0,0,.35); }
    .kc .sg { display:inline-flex; align-items:center; max-width:0; opacity:0; overflow:hidden; margin-left:0; transition:max-width .45s cubic-bezier(.4,0,.2,1), opacity .3s, margin-left .45s; }
    .kc .sg.in { max-width:200px; opacity:1; }
    .kc .sg.in ~ .sg.in { margin-left:6px; }
    .kc .sg ha-icon { --mdc-icon-size:15px; flex:0 0 16px; width:16px; display:inline-flex; justify-content:center; color:#fff; transition:color .5s; }
    .kc .sg span { max-width:0; padding:0; opacity:0; overflow:hidden; transition:max-width .55s cubic-bezier(.4,0,.2,1), padding .55s, opacity .2s; }
    .kc .sg.open span { max-width:130px; padding:0 4px 0 6px; opacity:1; transition:max-width .55s cubic-bezier(.4,0,.2,1), padding .55s, opacity .3s .2s; }
    .bar { position:absolute; left:50%; bottom:8px; transform:translate(-50%,6px); max-width:calc(100% - 16px); box-sizing:border-box; display:flex; align-items:center; gap:2px;
      padding:4px 6px; border-radius:999px; background:rgba(28,28,40,.18); -webkit-backdrop-filter:blur(20px) saturate(1.3); backdrop-filter:blur(20px) saturate(1.3);
      border:1px solid rgba(255,255,255,.12); box-shadow:inset 0 1px 0 rgba(255,255,255,.26), 0 8px 24px rgba(0,0,0,.28); overflow:hidden; opacity:0; pointer-events:none; transition:opacity .3s, transform .3s; }
    .bar.open { opacity:1; transform:translate(-50%,0); pointer-events:auto; }
    .bar button { all:unset; cursor:pointer; flex:0 0 auto; width:var(--kb,32px); height:var(--kb,32px); border-radius:50%; display:inline-flex; align-items:center; justify-content:center;
      transition:background-color .2s; -webkit-tap-highlight-color:transparent; }
    .bar button:active { background-color:rgba(255,255,255,.18) !important; }
    .bar ha-icon { --mdc-icon-size:var(--ki,18px); display:inline-flex; }
    .bar button.tuerb.per ha-icon { animation:klcTuerIc 1.8s ease-in-out infinite; }
    @keyframes klcTuerIc { 0%,100% { color:#fff; filter:none; } 50% { color:#ff453a; filter:drop-shadow(0 0 4px rgba(255,69,58,.85)); } }
    .tsl { container-type:inline-size; position:absolute; left:50%; bottom:8px; transform:translate(-50%,6px); width:min(320px, calc(100% - 16px)); height:44px; border-radius:22px; box-sizing:border-box;
      background:rgba(40,40,52,.38); border:1px solid rgba(255,255,255,.1); box-shadow:inset 0 1px 0 rgba(255,255,255,.16),inset 0 0 0 .5px rgba(255,255,255,.06),0 6px 20px rgba(0,0,0,.25); -webkit-backdrop-filter:blur(30px) saturate(1.6); backdrop-filter:blur(30px) saturate(1.6);
      opacity:0; pointer-events:none; transition:opacity .25s, transform .25s; touch-action:none; -webkit-user-select:none; user-select:none; z-index:6; }
    .tsl.on { opacity:1; transform:translate(-50%,0); pointer-events:auto; }
    .tsl span { position:absolute; left:46px; right:40px; top:0; bottom:0; display:flex; align-items:center; justify-content:center; font:600 clamp(12px, 4.6cqw, 14px) -apple-system,BlinkMacSystemFont,sans-serif; white-space:nowrap; pointer-events:none;
      color:#fff; background:linear-gradient(100deg, rgba(255,255,255,.45) 0%, rgba(255,255,255,.45) 32%, #fff 46%, #fff 54%, rgba(255,255,255,.45) 68%, rgba(255,255,255,.45) 100%); filter:drop-shadow(0 1px 2px rgba(0,0,0,.45)); background-size:250% 100%; -webkit-background-clip:text; background-clip:text; -webkit-text-fill-color:transparent; animation:klcGlanz 2.4s linear infinite; }
    .tsl.ok span { -webkit-text-fill-color:#30d158; animation:none; background:none; }
    @keyframes klcGlanz { from { background-position:100% 0; } to { background-position:-150% 0; } }
    @media (prefers-reduced-motion: reduce) { .tsl span, .bar button.tuerb.per ha-icon { animation:none; } }
    .tsl .kn { position:absolute; left:4px; top:3px; width:36px; height:36px; border-radius:50%; background:#ff453a; color:#fff; box-shadow:0 2px 8px rgba(0,0,0,.3); display:flex; align-items:center; justify-content:center; --mdc-icon-size:20px; cursor:grab; touch-action:none; transition:background-color .2s; }
    .tsl .tx { all:unset; position:absolute; right:4px; top:3px; width:36px; height:36px; border-radius:50%; display:flex; align-items:center; justify-content:center; color:rgba(255,255,255,.7); --mdc-icon-size:18px; cursor:pointer; }
    .tsl.ok { border-color:rgba(48,209,88,.6); }
    .tsl.ok span { color:#30d158; }
    .tsl.ok .kn { background:#30d158; color:#fff; }
    .bar .sep { flex:0 0 1px; width:1px; height:calc(var(--kb,32px) * .55); background:rgba(255,255,255,.22); margin:0 3px; }
    .bar .prog { position:absolute; left:16px; right:16px; bottom:2px; height:2px; border-radius:1px; background:rgba(255,255,255,.5); transform-origin:left; transform:scaleX(0); }
    .bar .prog { display:none; }
    @keyframes kl-prog { from { transform:scaleX(1); } to { transform:scaleX(0); } }
    /* v3.38: Aufnahme-Zeitplan – Ring am Aufnahme-Knopf, Tagesleiste unter dem Bild, Untermenue mit Schaltern */
    .bar button.zr { position:relative; }
    /* v3.45: Fortschrittsring wie Apple-Aktivitaetsring – dunkle Spur, roter Bogen mit runden Enden ab 12 Uhr */
    .bar button.zr > svg { position:absolute; inset:0; width:100%; height:100%; transform:rotate(-90deg); pointer-events:none; overflow:visible; display:none; }
    .bar button.zr.rr > svg { display:block; }
    .bar button.zr > svg .tr { fill:none; stroke:rgba(255,255,255,.1); stroke-width:2; }
    .bar button.zr > svg .pg { fill:none; stroke:rgba(255,69,58,.85); stroke-width:2; stroke-linecap:round; stroke-dasharray:100 100; transition:stroke-dashoffset .6s ease; }
    .zp { margin:10px 6px 0; }
    .zp:empty { display:none; }
    .zbw { cursor:pointer; padding:2px 0; -webkit-tap-highlight-color:transparent; }
    .zb { position:relative; height:6px; border-radius:3px; background:rgba(118,118,128,.28); }
    .zb i { position:absolute; top:0; bottom:0; border-radius:3px; background:#ff453a; }
    .zb i.v { opacity:.35; }
    .zb.p i { background:rgba(142,142,147,.5); }
    .zb b { position:absolute; top:-3px; width:2px; height:12px; margin-left:-1px; border-radius:1px; background:#fff; z-index:2; }
    .zb u { position:absolute; top:50%; width:7px; height:7px; margin:-3.5px 0 0 -3.5px; border-radius:50%; background:var(--c); box-shadow:0 0 0 1.5px rgba(0,0,0,.6); z-index:1; }
    .zax { position:relative; height:12px; margin-top:4px; font-size:10px; line-height:12px; color:rgba(255,255,255,.5); }
    .zax span { position:absolute; transform:translateX(-50%); white-space:nowrap; } .zax span:first-child { transform:none; } .zax span:last-child { transform:translateX(-100%); }
    .zs { display:none; margin-top:10px; padding:10px; border-radius:14px; background:rgba(118,118,128,.14); }
    .zp.open .zs { display:block; }
    .zs .hd { display:flex; align-items:center; gap:10px; }
    .zs .hd > ha-icon { --mdc-icon-size:22px; flex:0 0 28px; display:flex; justify-content:center; }
    .zs .tx { flex:1; min-width:0; font-size:14px; line-height:1.3; color:#fff; }
    .zs .tx small { display:block; font-size:12px; color:rgba(255,255,255,.6); }
    .zs .x { all:unset; box-sizing:border-box; cursor:pointer; flex:0 0 28px; width:28px; height:28px; display:inline-flex; align-items:center; justify-content:center; padding:0; border-radius:50%; background:rgba(255,255,255,.1); -webkit-tap-highlight-color:transparent; }
    .zs .x ha-icon { --mdc-icon-size:16px; color:#fff; }
    .zs .sw { display:flex; align-items:center; gap:10px; margin-top:8px; padding:7px 8px; border-radius:10px; background:rgba(118,118,128,.14); }
    .zs .sw > ha-icon { --mdc-icon-size:20px; flex:0 0 28px; display:flex; justify-content:center; color:rgba(255,255,255,.8); }
    .zs .sw .tx { font-size:13px; } .zs .sw .tx small { font-size:11px; color:rgba(255,255,255,.55); }
    .zs .tg { all:unset; cursor:pointer; position:relative; flex:0 0 46px; width:46px; height:28px; border-radius:14px; background:rgba(120,120,128,.36); transition:background .25s; -webkit-tap-highlight-color:transparent; }
    .zs .tg::after { content:""; position:absolute; top:2px; left:2px; width:24px; height:24px; border-radius:50%; background:#fff; box-shadow:0 2px 5px rgba(0,0,0,.3); transition:transform .25s; }
    .zs .tg.on { background:var(--tc,#30d158); } .zs .tg.on::after { transform:translateX(18px); }
    .zs .dl { display:grid; grid-template-columns:44px minmax(0,1fr); align-items:center; gap:10px 8px; margin:14px 2px 0; font-size:11px; color:rgba(255,255,255,.6); }
    .zs .ft { all:unset; box-sizing:border-box; cursor:pointer; width:100%; display:flex; align-items:center; justify-content:center; gap:6px; margin-top:12px; padding:8px; border-radius:10px; background:rgba(118,118,128,.14); font-size:13px; color:#0a84ff; -webkit-tap-highlight-color:transparent; }
    .zs .ft ha-icon { --mdc-icon-size:16px; }
    .tl { margin-top:6px; }
    .tlt { all:unset; box-sizing:border-box; cursor:pointer; width:100%; display:flex; align-items:center; gap:8px; padding:8px 10px; border-radius:10px; font-size:13px; color:#fff; -webkit-tap-highlight-color:transparent; }
    .tlt ha-icon { --mdc-icon-size:18px; color:rgba(255,255,255,.8); }
    .tlt .cnt { display:inline-flex; align-items:center; gap:6px; margin-left:2px; min-width:0; overflow:hidden; }
    .tlt .cap { display:inline-flex; align-items:center; gap:4px; padding:4px 9px; border-radius:999px; background:rgba(255,255,255,.08); font-size:12px; color:rgba(255,255,255,.75); white-space:nowrap; }
    .tlt .cap b { font-weight:600; color:#fff; margin-right:2px; }
    .tlt .cap b.z { color:rgba(255,255,255,.35); }
    .tlt .cap ha-icon { --mdc-icon-size:13px; }
    .tlt .cap ha-icon.z { opacity:.35; }
    .chip.nbk { position:relative; gap:5px; }
    .chip.nbk svg { width:15px; height:15px; overflow:visible; }
    .chip.nbk i { position:absolute; top:-2px; right:-2px; width:8px; height:8px; border-radius:50%; background:#ff453a; box-shadow:0 0 0 1.5px rgba(0,0,0,.35); }
    .chip.nbk .z1 { animation:klcZ 3.5s ease-in-out infinite; } .chip.nbk .z2 { animation:klcZ 3.5s ease-in-out 1.2s infinite; } .chip.nbk .z3 { animation:klcZ 3.5s ease-in-out 2.4s infinite; }
    @keyframes klcZ { 0%, 100% { opacity:0; transform:translateY(2px); } 40%, 60% { opacity:1; transform:translateY(0); } }
    ha-card.compact .tlt { gap:6px; padding:8px 6px; }
    ha-card.compact .tlt .lbl, ha-card.compact .tlt > ha-icon { display:none; }
    ha-card.compact .tlt .cnt { gap:5px; }
    ha-card.compact .tlt .cap { padding:3px 7px; gap:3px; font-size:11px; }
    ha-card.compact .tlt .cap ha-icon { --mdc-icon-size:12px; }
    .tlt .chev { margin-left:auto; transition:transform .2s; }
    .tl.open .tlt .chev { transform:rotate(180deg); }
    .tlb { display:none; padding:0 6px 6px; }
    .tl.open .tlb { display:block; }
    .tlnav { display:flex; align-items:center; gap:6px; flex-wrap:wrap; margin:2px 0 8px; }
    .chip { all:unset; box-sizing:border-box; cursor:pointer; display:inline-flex; align-items:center; height:30px; padding:0 12px; border-radius:15px; font-size:13px; line-height:1; color:rgba(255,255,255,.75); background:rgba(255,255,255,.08); -webkit-tap-highlight-color:transparent; }
    .chip.on { color:#fff; background:#f56300; }
    .chip.nav { padding:0 11px; }
    .day { font-size:13px; color:#fff; min-width:74px; text-align:center; }
    .tlg { display:grid; grid-template-columns:44px minmax(0,1fr); align-items:stretch; margin:22px 4px 4px 0; }
    .lanes { display:flex; flex-direction:column; justify-content:space-around; font-size:10px; color:rgba(255,255,255,.6); padding-right:4px; text-align:right; }
    .lanes span { display:flex; align-items:center; justify-content:flex-end; gap:4px; height:16px; }
    .lanes i { flex:0 0 5px; width:5px; height:5px; border-radius:50%; display:inline-block; }
    .bar24 { position:relative; border-radius:6px; background:rgba(255,255,255,.06); }
    .bar24 .lane { position:absolute; left:0; right:0; height:1px; background:rgba(255,255,255,.07); }
    .bar24 .tick { position:absolute; top:0; bottom:0; width:1px; background:rgba(255,255,255,.12); }
    .bar24 .tick span { position:absolute; top:calc(100% + 3px); left:0; transform:translateX(-50%); font-size:9px; color:rgba(255,255,255,.45); white-space:nowrap; }
    .bar24 .tick.first span { transform:none; }
    .bar24 .tick.last span { left:auto; right:0; transform:none; }
    .bar24 .zab { position:absolute; background:repeating-linear-gradient(135deg, rgba(255,69,58,.75) 0 2px, rgba(255,69,58,.12) 2px 5px); pointer-events:none; }
    .zb s { position:absolute; top:0; bottom:0; border-radius:3px; background:repeating-linear-gradient(135deg, rgba(255,69,58,.75) 0 2px, rgba(255,69,58,.12) 2px 5px); }
    .zlg { display:flex; gap:14px; margin:20px 0 0 48px; font-size:10px; color:rgba(255,255,255,.6); }
    .zlg span { display:inline-flex; align-items:center; gap:5px; }
    .zlg i { width:14px; height:8px; border-radius:2px; display:inline-block; }
    .zlg i.a { background:rgba(255,69,58,.24); } .zlg i.b { background:repeating-linear-gradient(135deg, rgba(255,69,58,.75) 0 2px, rgba(255,69,58,.12) 2px 5px); }
    .zlg + .list { margin-top:10px; }
    .bar24 .zsh { position:absolute; background:rgba(255,69,58,.24); pointer-events:none; }
    .bar24 .dot { all:unset; cursor:pointer; position:absolute; height:16px; width:14px; margin-left:-7px; }
    .bar24 .dot::after { content:""; position:absolute; left:6px; top:2px; bottom:2px; width:2px; border-radius:1px; background:var(--c); }
    .bar24 .now { position:absolute; bottom:calc(100% - 4px); transform:translateX(-50%); display:flex; flex-direction:column; align-items:center; line-height:1; color:#f56300; pointer-events:none; }
    .bar24 .now span { font-size:10px; font-weight:600; }
    .bar24 .now ha-icon { --mdc-icon-size:16px; margin-top:-3px; }
    .bar24 .now.r { transform:translateX(calc(-100% + 8px)); align-items:flex-end; }
    .bar24 .now.l { transform:translateX(-8px); align-items:flex-start; }
    .list { margin-top:18px; max-height:280px; overflow-y:auto; -webkit-overflow-scrolling:touch; display:flex; flex-direction:column; gap:2px; }
    .row { all:unset; box-sizing:border-box; cursor:pointer; display:grid; grid-template-columns:44px minmax(0,1fr) auto; grid-template-areas:"t ty du" "c ty du"; align-items:center; column-gap:8px; row-gap:2px; padding:6px 8px; border-radius:8px; font-size:12px; color:#fff; -webkit-tap-highlight-color:transparent; }
    .row > span:first-child { grid-area:t; font-variant-numeric:tabular-nums; line-height:1.1; }
    .row:nth-child(odd) { background:rgba(255,255,255,.04); }
    .row.play { background:rgba(245,99,0,.32); }
    .row .cam { grid-area:c; display:inline-flex; align-items:center; gap:4px; font-size:10px; line-height:1.1; color:rgba(255,255,255,.6); }
    .row .cam i { flex:0 0 5px; width:5px; height:5px; border-radius:50%; display:inline-block; }
    .row .ty { grid-area:ty; display:flex; align-items:center; gap:3px; min-width:0; }
    .row .ics { flex:0 0 33px; width:33px; display:inline-flex; gap:3px; }
    .row .ty ha-icon { flex:0 0 auto; }
    .row .ki { margin-left:6px; font-size:11px; line-height:1.3; color:rgba(255,255,255,.82); white-space:normal; overflow:hidden; display:-webkit-box; -webkit-box-orient:vertical; -webkit-line-clamp:2; min-width:0; overflow-wrap:anywhere; }
    .row .ty ha-icon { --mdc-icon-size:15px; }
    .row .du { grid-area:du; font-size:11px; color:rgba(255,255,255,.5); font-variant-numeric:tabular-nums; }
    .empty { padding:12px 8px; font-size:12px; color:rgba(255,255,255,.55); }
    .player { position:absolute; inset:0; z-index:5; background:#000; display:none; }
    .player.on { display:block; }
    .player video { width:100%; height:100%; object-fit:contain; background:#000; }
    .player .pt { position:absolute; top:0; left:0; right:0; display:flex; align-items:center; gap:8px; padding:8px 44px 8px 8px; font-size:12px; color:#fff; background:linear-gradient(rgba(0,0,0,.6),transparent); pointer-events:none; }
    .player .px { all:unset; position:absolute; top:4px; right:4px; cursor:pointer; padding:6px; border-radius:50%; background:rgba(0,0,0,.45); display:inline-flex; }
    .player .px ha-icon { --mdc-icon-size:18px; color:#fff; }
    .player .pc { position:absolute; left:0; right:0; bottom:0; height:13%; min-height:38px; box-sizing:border-box; display:flex; align-items:center; gap:6px; padding:0 8px;
      background:rgba(60,60,60,.45); -webkit-backdrop-filter:blur(4px); backdrop-filter:blur(4px); }
    .player .pc button { all:unset; cursor:pointer; padding:6px; display:inline-flex; -webkit-tap-highlight-color:transparent; }
    .player .pc ha-icon { --mdc-icon-size:20px; color:#fff; }
    .player .pc .tm { font-size:11px; color:rgba(255,255,255,.85); font-variant-numeric:tabular-nums; min-width:28px; text-align:center; }
    .player .pc .sk { flex:1; min-width:0; margin:0 4px; accent-color:#f56300; height:4px; }
    .player .pl { position:absolute; inset:0; display:flex; align-items:center; justify-content:center; color:rgba(255,255,255,.8); font-size:13px; pointer-events:none; }
  `;

  const deepFind = (root, sel, depth = 0) => {
    if (!root || depth > 12) return null;
    if (root.shadowRoot) { const r0 = deepFind(root.shadowRoot, sel, depth + 1); if (r0) return r0; }
    const hit = root.querySelector ? root.querySelector(sel) : null;
    if (hit) return hit;
    const kids = root.querySelectorAll ? root.querySelectorAll('*') : [];
    for (const k of kids) {
      if (k.shadowRoot) { const r = deepFind(k.shadowRoot, sel, depth + 1); if (r) return r; }
    }
    return null;
  };

  // v3.38: Zeitplan-Hilfen
  const ZD = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'], ZW = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
  const zmi = (t) => { const [a, b] = String(t).split(':').map(Number); return a * 60 + (b || 0); };
  const zhm = (x) => String(Math.floor(x / 60) % 24).padStart(2, '0') + ':' + String(Math.floor(x % 60)).padStart(2, '0');
  const zdauer = (x) => (x < 60 ? x + ' Min.' : Math.floor(x / 60) + ' Std.' + (x % 60 ? ' ' + (x % 60) + ' Min.' : ''));

  class KameraLiveCard extends HTMLElement {
    setConfig(c) {
      if (!c || !Array.isArray(c.cameras) || !c.cameras.length) throw new Error('cameras fehlt');
      if (!c.select_entity) throw new Error('select_entity fehlt');
      this._c = c;
      this._built = false;
      // v3.74: PTZ-/Tuer-Einstellungen je Kamera-Entitaet merken (fuer das HA-Kamerafenster, auch aus der akuthinweis-card)
      if (c.vollbild && window.kameraPtz) c.cameras.forEach((cam) => { if (!cam.ptz && !cam.tuer) return; const v = { ptz: cam.ptz, tuer: cam.tuer, snap: cam.snapshot_hd || cam.snapshot, ck: 'klc:' + cam.camera };
        [cam.camera, cam.hd_entity, ...(cam.controls || []).filter((x) => x.more_info).map((x) => x.more_info)].forEach((e) => { if (e) window.kameraPtz.cfg[e] = v; }); });
      // v3.37: alte Player beenden, bevor die Karte neu aufgebaut wird
      (this._cams || []).forEach((m) => { this._kill(m.card); m.card = null; });
      if (this.shadowRoot) this.shadowRoot.innerHTML = '';
    }

    // v3.37: WebRTC-Camera-Player mit background:true beenden ihre Verbindung beim Entfernen nicht selbst –
    // deshalb vor dem Wegwerfen ausdruecklich trennen (WebSocket + PeerConnection), sonst laufen sie unsichtbar weiter.
    _kill(card) {
      if (!card) return;
      try { if (card.tagName === 'WEBRTC-CAMERA' && typeof card.ondisconnect === 'function') card.ondisconnect(); } catch (e) {}
      try { card.remove(); } catch (e) {}
    }

    // v3.37: Dashboard ueber lokale Adresse geoeffnet (Heimnetz)?
    _isLocal() {
      const h = (location.hostname || '').toLowerCase();
      return /^(localhost|127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|\[?fe80:|\[?fd[0-9a-f]{2}:)/.test(h) || h.endsWith('.local') || h === 'homeassistant';
    }
    getCardSize() { return 6; }
    getGridOptions() { return { columns: 'full', rows: 'auto' }; }

    // v3.53: Speicher schonen (iOS beendet sonst den Web-Prozess -> Dashboard laedt neu und springt nach oben).
    // Streams werden geparkt, wenn die App im Hintergrund ist oder die Karte nicht mehr im Dashboard haengt,
    // und beim Zurueckkommen sofort neu gestartet; bis dahin steht das zuletzt gespeicherte Standbild.
    connectedCallback() {
      clearTimeout(this._parkT);
      this._vis = () => {
        clearTimeout(this._hidT);
        if (!document.hidden) { (this._cams || []).forEach((m) => { m.lastAdv = Date.now(); }); this._unpark(); return; }
        this._hidT = setTimeout(() => { if (document.hidden) this._park(); }, (Number(this._c && this._c.park_hidden_s) || 20) * 1000);
      };
      document.addEventListener('visibilitychange', this._vis);
      const fps = Math.min(30, Math.max(1, Number(this._c && this._c.thumb_fps) || 5));
      this._iv = setInterval(() => this._grab(), Math.round(1000 / fps));
      this._iv2 = setInterval(() => { this._update(); this._tlBg(); }, 30000);
      this._unpark();
    }
    disconnectedCallback() {
      clearInterval(this._iv); clearInterval(this._iv2); clearTimeout(this._hidT);
      document.removeEventListener('visibilitychange', this._vis);
      clearTimeout(this._parkT);
      this._parkT = setTimeout(() => { if (!this.isConnected) this._park(); }, 15000);
    }

    _park() {
      if (this._parked || !this._cams) return;
      if (this._fs) this._fsClose(false);
      this._parked = true;
      this._cams.forEach((m) => {
        if (m.warm) { this._kill(m.warmCard); m.warm.remove(); m.warm = null; m.warmCard = null; }
        if (m.susp) return;
        this._tvOff(m);
        this._kill(m.card); m.card = null; m.video = null;
        m.ready = false; m.kind = null; m.rtcAt = 0;
        m.poster.classList.remove('off'); m.canvas.classList.remove('on');
      });
    }

    _tvOff(m) {
      if (!m.tv) return;
      m.tv.classList.remove('on');
      try { m.tv.pause(); } catch (e) {}
      m.tv.srcObject = null;
    }

    _unpark() {
      if (!this._parked || !this._cams || this._clipPark) return; // v3.55: waehrend eine Aufnahme laeuft bleibt Live pausiert
      this._parked = false;
      this._cams.forEach((m) => { if (!m.susp && !m.card) { m.restarts = 0; this._makeStream(m); } });
    }

    set hass(h) {
      this._hass = h;
      if (!this._c) return;
      if (this._nbWant) this._nbChip();
      try {
        if (!this._built) this._build();
        (this._cams || []).forEach((m) => { if (m.card) m.card.hass = h; if (m.warmCard) m.warmCard.hass = h; });
        this._update();
        if (this._fs) this._fsUpd();
        const kp = window.kameraPtz; if (kp && kp.el) { if (kp.el.isConnected) kp.el.hass = h; else kp.el = null; }
      } catch (e) {
        console.error('kamera-live-card', e);
        const r = this.shadowRoot || this.attachShadow({ mode: 'open' });
        r.innerHTML = `<ha-card style="padding:12px;color:#ff6961;font-size:13px">kamera-live-card Fehler: ${String(e && e.message || e)}</ha-card>`;
        this._built = true; this._cams = null;
      }
    }

    _sel() {
      const s = this._hass && this._hass.states[this._c.select_entity];
      const real = s ? s.state : this._c.cameras[0].name;
      if (this._pending && this._pending !== real && Date.now() - this._pendingAt < 4000) return this._pending;
      this._pending = null;
      return real;
    }

    _ts(e) {
      const s = this._hass.states[e];
      return s && s.attributes && s.attributes.timestamp ? s.attributes.timestamp * 1000 : 0;
    }
    _on(e) { const s = e && this._hass.states[e]; return !!s && s.state === 'on'; }

    _build() {
      this._built = true;
      const c = this._c;
      const compact = !!c.compact;
      const root = this.shadowRoot || this.attachShadow({ mode: 'open' });
      root.innerHTML = `<style>${CSS}</style><ha-card><div class="tiles"></div><div class="main"><div class="player"><video playsinline></video><div class="pl"></div><div class="pt"></div><button class="px" aria-label="Clip schliessen"><ha-icon icon="mdi:close"></ha-icon></button><div class="pc"><button class="pp" aria-label="Wiedergabe/Pause"><ha-icon icon="mdi:play"></ha-icon></button><span class="tm t1">0:00</span><input class="sk" type="range" min="0" max="1000" value="0" aria-label="Position"><span class="tm t2">0:00</span><button class="fs" aria-label="Vollbild"><ha-icon icon="mdi:fullscreen"></ha-icon></button></div></div></div><div class="zp"></div><div class="tl"></div><div class="dbg" style="font-size:10px;color:rgba(255,255,255,.55);padding:4px 6px 2px"></div></ha-card>`;
      this._dbgEl = c.debug ? root.querySelector('.dbg') : null;
      this._bornAt = Date.now();
      const card = root.querySelector('ha-card');
      if (compact) card.classList.add('compact');
      if (c.main_radius) card.style.setProperty('--kl-main-radius', c.main_radius);
      card.style.setProperty('--kl-pw', compact ? '54px' : '66px');
      card.style.setProperty('--kl-ph', compact ? '38px' : '46px');
      card.style.setProperty('--kl-fn', compact ? '12px' : '13px');
      card.style.setProperty('--kl-fs', compact ? '10px' : '11px');
      if (c.transparent) {
        [['background', 'none'], ['box-shadow', 'none'], ['border', 'none'], ['backdrop-filter', 'none'], ['-webkit-backdrop-filter', 'none']]
          .forEach(([k, v]) => card.style.setProperty(k, v, 'important'));
      }
      const main = root.querySelector('.main');
      main.style.aspectRatio = (c.aspect_ratio || '14/8').replace(':', '/');
      const tiles = root.querySelector('.tiles');

      this._cams = c.cameras.map((cam) => {
        const m = { cam };
        const t = document.createElement('button');
        t.className = 'tile';
        t.setAttribute('aria-label', cam.name + ' anzeigen');
        t.innerHTML = `<div class="pic"><canvas width="${compact ? 108 : 132}" height="${compact ? 76 : 92}"></canvas><video muted playsinline autoplay disablepictureinpicture></video></div><span class="n"></span><span class="st"></span><span class="l"></span>`;
        t.querySelector('.n').textContent = cam.name;
        t.addEventListener('click', () => { this._haptic(); this._select(cam.name); });
        tiles.appendChild(t);
        m.tile = t; m.pic = t.querySelector('.pic'); m.canvas = t.querySelector('canvas');
        m.ctx = m.canvas.getContext('2d');
        m.tv = t.querySelector('video'); m.tv.muted = true;

        const layer = document.createElement('div');
        layer.className = 'layer';
        layer.innerHTML = `<div class="cardwrap"></div><div class="poster"></div><div class="ov">${c.audio ? '<button class="snd" aria-label="Ton ein/aus"><ha-icon icon="mdi:volume-off"></ha-icon></button>' : ''}<div class="detic"></div><div class="bar"></div></div>`;
        main.appendChild(layer);
        m.poster = layer.querySelector('.poster');
        if (!cam.snapshot_hd && !cam.snapshot) m.poster.classList.add('off');
        m.layer = layer; m.detic = layer.querySelector('.detic'); m.bar = layer.querySelector('.bar');
        m.snd = layer.querySelector('.snd');
        if (m.snd) m.snd.addEventListener('click', (ev) => { ev.stopPropagation(); this._toggleAudio(); });
        layer.querySelector('.ov').addEventListener('click', (ev) => {
          if (ev.target.closest('button')) return;
          if (this._resumeNow) { this._resumeNow(); return; }
          if (m.bar.classList.contains('open')) this._barHide(m); else this._barShow(m);
        });
        m.btns = [];
        const grp = (ctl) => (ctl.url || ctl.more_info ? 0 : ctl.state_entity ? 2 : 1);
        const ctls = (cam.controls || []).map((ctl, i) => ({ ctl, i })).sort((a, b) => grp(a.ctl) - grp(b.ctl) || a.i - b.i).map((x) => x.ctl);
        let lastG = null;
        m.nSep = 0;
        ctls.forEach((ctl) => {
          if (lastG !== null && grp(ctl) !== lastG) { const sp = document.createElement('span'); sp.className = 'sep'; m.bar.appendChild(sp); m.nSep++; }
          lastG = grp(ctl);
          const b = document.createElement('button');
          b.setAttribute('aria-label', ctl.name || ctl.icon);
          b.innerHTML = '<ha-icon></ha-icon>';
          if (ctl.zeitplan) { b.classList.add('zr'); b.insertAdjacentHTML('afterbegin', '<svg viewBox="0 0 34 34" aria-hidden="true"><circle class="tr" cx="17" cy="17" r="14.5"/><circle class="pg" cx="17" cy="17" r="14.5" pathLength="100" stroke-dashoffset="100"/></svg>'); }
          b.addEventListener('click', (ev) => { ev.stopPropagation(); this._haptic(); if (ctl.zeitplan) { this._barKick(m); if (!this._zDarf()) return; this._zpOpen = !this._zpOpen; this._zk = ''; this._zRender(); return; } if (ctl.more_info) this._barHide(m); else this._barKick(m); this._run(ctl); });
          m.bar.appendChild(b);
          m.btns.push({ ctl, b });
        });
        // v3.87: Haustuer im Menue (nur Kamera mit tuer:) – Tippen oeffnet den Schieberegler, Wischen bis zum Ende oeffnet die Tuer
        if (cam.tuer) {
          // v3.88: ohne eigenen Trennstrich – gehoert zu den Steuer-Knoepfen
          const b = document.createElement('button'); b.className = 'tuerb'; b.setAttribute('aria-label', 'Haustür öffnen');
          b.innerHTML = '<ha-icon icon="phu:panel-glass-door-4-locked"></ha-icon>';
          b.addEventListener('click', (ev) => { ev.stopPropagation(); this._haptic(); this._tslOpen(m); });
          m.bar.appendChild(b); m.tuerB = b;
          const sl = document.createElement('div'); sl.className = 'tsl';
          sl.innerHTML = '<span>Wischen: Haustür öffnen</span><div class="kn"><ha-icon icon="mdi:door-open"></ha-icon></div><button class="tx" aria-label="Abbrechen"><ha-icon icon="mdi:close"></ha-icon></button>';
          ['click', 'pointerdown'].forEach((t) => sl.addEventListener(t, (ev) => ev.stopPropagation()));
          sl.querySelector('.tx').addEventListener('click', (ev) => { ev.stopPropagation(); this._tslZu(m); });
          const kn = sl.querySelector('.kn'); let dr = null;
          const max = () => sl.clientWidth - kn.offsetWidth - 4 - 40;
          kn.addEventListener('pointerdown', (ev) => { ev.preventDefault(); dr = { x: ev.clientX, l: kn.offsetLeft }; try { kn.setPointerCapture(ev.pointerId); } catch (e) {} clearTimeout(m.tslT); });
          kn.addEventListener('pointermove', (ev) => { if (!dr) return; kn.style.left = Math.max(4, Math.min(max(), dr.l + ev.clientX - dr.x)) + 'px'; });
          const los = () => {
            if (!dr) return; dr = null;
            if (kn.offsetLeft >= max() * 0.92) {
              kn.style.left = max() + 'px'; sl.classList.add('ok'); sl.querySelector('span').textContent = 'Haustür geöffnet';
              kn.innerHTML = '<ha-icon icon="mdi:check"></ha-icon>';
              this._hass.callService('script', 'turn_on', { entity_id: cam.tuer });
              try { window.dispatchEvent(new CustomEvent('haptic', { detail: 'success' })); } catch (e) {}
              m.tslT = setTimeout(() => this._tslZu(m), 1800);
            } else { kn.style.left = '4px'; m.tslT = setTimeout(() => this._tslZu(m), 6000); }
          };
          kn.addEventListener('pointerup', los); kn.addEventListener('pointercancel', los);
          m.layer.querySelector('.ov').appendChild(sl); m.tsl = sl;
        }
        m.prog = document.createElement('i'); m.prog.className = 'prog'; m.bar.appendChild(m.prog);
        if (cam.snapshot) main.style.backgroundImage = main.style.backgroundImage || `url(${cam.snapshot})`;
        m.ck = 'klc:' + cam.camera;
        try { m.cache = JSON.parse(localStorage.getItem(m.ck) || 'null'); } catch (e) { m.cache = null; }
        if (m.cache && m.cache.p) {
          m.poster.classList.remove('off');
          m.poster.style.backgroundImage = `url(${m.cache.p})`;
          if (!main.dataset.cached) { main.style.backgroundImage = `url(${m.cache.p})`; main.dataset.cached = '1'; }
        }
        if (m.cache && m.cache.t) m.pic.style.backgroundImage = `url(${m.cache.t})`;
        this._makeStream(m);
        return m;
      });
      this._player = root.querySelector('.player');
      this._player.querySelector('.px').addEventListener('click', (ev) => { ev.stopPropagation(); this._closeClip(); });
      main.appendChild(this._player);
      this._pcInit(this._player);
      if (c.timeline) this._tlInit(root.querySelector('.tl'));
      this._zp = root.querySelector('.zp');
      this._zp.addEventListener('click', (ev) => this._zClick(ev));
      this._zp.addEventListener('change', (ev) => this._zChange(ev));
    }

    async _makeStream(m) {
      const cam = m.cam;
      m.t0 = Date.now();
      this._tvOff(m);
      try {
      const useW = this._c.live_source === 'webrtc_camera' && !m.forceHa;
      let wOk = false;
      if (useW) {
        if (!customElements.get('webrtc-camera')) {
          try { await Promise.race([customElements.whenDefined('webrtc-camera'), new Promise((r) => setTimeout(r, 4000))]); } catch (e) {}
        }
        wOk = !!customElements.get('webrtc-camera');
      }
      m.mode = wOk ? 'go2rtc' : 'ha';
      const cfg = { type: 'picture-entity', entity: cam.camera, camera_image: cam.camera, camera_view: 'live',
        show_name: false, show_state: false, fit_mode: 'cover', aspect_ratio: (this._c.aspect_ratio || '14:8').replace('/', ':'),
        tap_action: { action: 'none' }, hold_action: { action: 'none' }, double_tap_action: { action: 'none' } };
      if (wOk) {
        m.card = document.createElement('webrtc-camera');
        // v3.56: WebRTC Camera 3.7 erlaubt url/Stream-Namen nur noch Admins – alle anderen ueber live_entity
        // (Generic-Kamera auf denselben Restream: gleiche Verbindung zur Kamera, nur mit HA-Rechtepruefung)
        const isAdm = this._c.admin_restream !== false && !!(this._hass && this._hass.user && this._hass.user.is_admin); // v3.57: admin_restream: false = auch Admins ueber live_entity
        const src = cam.restream && (isAdm || !cam.live_entity) ? { url: 'rtsp://127.0.0.1:18554/' + cam.restream + '?video' } : { entity: cam.live_entity || cam.camera };
        // v3.37: im Heimnetz nur WebRTC (gewinnt ohnehin, spart die parallele MSE-Verbindung und deren Fehler);
        // hat WebRTC-only schon einmal kein Bild geliefert, wieder Automatik (WebRTC+MSE+HLS+MJPEG)
        // v3.43: auch unterwegs (Mobilfunk/extern) zuerst nur WebRTC – Ausweichen auf Automatik bleibt wie gehabt
        const wo = this._c.webrtc_only !== undefined ? this._c.webrtc_only : (this._c.webrtc_only_local === false ? false : true);
        m.wonly = wo !== false && !m.wonlyFail && (wo === 'local' ? this._isLocal() : true);
        if (m.wonly) src.mode = 'webrtc';
        m.card.setConfig({ ...src, media: 'video', muted: true, ui: false, background: true, intersection: 0, digital_ptz: false,
          style: ':host,ha-card,video-rtc{display:block;height:100%;background:#1c1c1e} ha-card{border:0!important;box-shadow:none!important;outline:0!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;background:#1c1c1e!important} ha-card::before,ha-card::after{display:none!important} video{width:100%!important;height:100%!important;object-fit:cover!important}' +
            ' .header,.mode,.screenshot,.fullscreen,.pictureinpicture,.ptz,.shortcuts,.controls{display:none!important}' +
            ' video::-webkit-media-controls,video::-webkit-media-controls-panel,video::-webkit-media-controls-start-playback-button,video::-webkit-media-controls-overlay-play-button{display:none!important;-webkit-appearance:none;opacity:0!important}' });
      } else {
        try {
          const helpers = await window.loadCardHelpers();
          m.card = helpers.createCardElement(cfg);
        } catch (e) {
          m.card = document.createElement('hui-picture-entity-card');
          m.card.setConfig(cfg);
        }
      }
      // v3.53: waehrend des Aufbaus geparkt (App in den Hintergrund) -> nicht mehr anhaengen
      if (this._parked) { this._kill(m.card); m.card = null; return; }
      if (this._hass) m.card.hass = this._hass;
      const wrap = m.layer.querySelector('.cardwrap');
      Array.from(wrap.children).forEach((el) => { if (el !== m.card) this._kill(el); });
      wrap.innerHTML = '';
      wrap.appendChild(m.card);
      m.video = null; m.lastT = -1; m.lastAdv = Date.now(); m.startedAt = Date.now();
      const lb = (m.cache && m.cache.p) || cam.snapshot;
      if (lb) m.layer.style.background = `#1c1c1e url(${lb}) center/cover no-repeat`;
      } catch (e) { console.error('kamera-live-card stream', e); }
    }

    _grab() {
      const now = Date.now();
      // v3.53: laufen alle Kacheln als Video, reicht die Kontrollschleife 5x/s
      if ((this._audio || this._allTv) && now - (this._lastGrab || 0) < 200) return;
      this._lastGrab = now;
      this._allTv = !!(this._cams && this._cams.length && this._cams.every((m) => m.tv && m.tv.classList.contains('on')));
      (this._cams || []).forEach((m) => {
        if (!m.card) { m.dbg = m.susp ? 'pausiert (Vollbild offen)' : 'Karte fehlt'; return this._dbgShow(); }
        if (!m.video || !m.video.isConnected || (m.kind !== 'webrtc' && !m.rtcAt && now - (m.pickAt || 0) > 500)) this._pick(m, now);
        const v = m.video;
        if (v && m.mode === 'go2rtc' && v.tagName === 'VIDEO' && (v.controls || v.hasAttribute('controls'))) { v.controls = false; v.removeAttribute('controls'); v.setAttribute('playsinline', ''); }
        this._watch(m, v);
        if (!v) { m.dbg = 'kein Video gefunden'; return this._dbgShow(); }
        const isImg = v.tagName === 'IMG';
        const vw = isImg ? v.naturalWidth : v.videoWidth, vh = isImg ? v.naturalHeight : v.videoHeight;
        if (!vw || (!isImg && v.readyState < 2)) { m.dbg = (isImg ? 'Bild' : 'Video') + ' wartet (rs=' + (isImg ? '-' : v.readyState) + ')'; return this._dbgShow(); }
        try {
          const cw = m.canvas.width, ch = m.canvas.height;
          const s = Math.max(cw / vw, ch / vh);
          const w = vw * s, h = vh * s;
          // v3.53: Kachel zeigt den laufenden Sub-Stream direkt als Video (gleicher MediaStream, kein Kopieren) –
          // fluessig mit voller Bildrate; das Canvas wird dann nur noch 1x/s fuer Helligkeitspruefung und Cache gezeichnet
          const ms = !isImg && v.srcObject;
          if (ms && m.tv && m.tv.srcObject !== ms) { m.tv.srcObject = ms; const p = m.tv.play(); if (p && p.catch) p.catch(() => {}); }
          if (!ms && m.tv && m.tv.srcObject) this._tvOff(m);
          const tvLive = !!(ms && m.tv && m.tv.classList.contains('on') && m.tv.readyState >= 2);
          if (!tvLive || now - (m.drawAt || 0) >= 1000) { m.drawAt = now; m.ctx.drawImage(v, (cw - w) / 2, (ch - h) / 2, w, h); }
          if (!m.canvas.classList.contains('on') && this._dark(m) && now - (m.t0 || 0) < 10000) { m.dbg = 'Bild noch dunkel'; return this._dbgShow(); }
          m.canvas.classList.add('on');
          if (ms && m.tv && m.tv.readyState >= 2 && !m.tv.classList.contains('on')) m.tv.classList.add('on');
          const waitRtc = m.hasRtc && m.kind !== 'webrtc' && now - (m.startedAt || now) < (this._c.webrtc_wait || 20) * 1000;
          if (!m.ready && !waitRtc && (isImg || (v.readyState >= 2 && v.currentTime >= (this._c.reveal_after != null ? Number(this._c.reveal_after) : 0.3)))) {
            m.ready = true; m.poster.classList.add('off');
          }
          if (m.ready && now - (m.savedAt || 0) > 120000) { m.savedAt = now; this._save(m, v, vw, vh); }
          const so = !isImg && v.srcObject;
          const at = so && so.getAudioTracks ? so.getAudioTracks().length : '?';
          m.dbg = (m.mode === 'go2rtc' ? 'go2rtc ' : '') + ({ webrtc: 'WebRTC', hls: 'HLS', img: 'MJPEG-Bild' }[m.kind] || 'Video') + (m.rtcAt ? ' (nach ' + (m.rtcAt / 1000).toFixed(1) + ' s)' : waitRtc ? ' · warte auf WebRTC' : '') + ' ' + vw + 'x' + vh + (isImg ? '' : ' · Audio-Spuren ' + at + ' · ' + (v.muted ? 'stumm' : 'Ton an') + (m.audErr ? ' (' + m.audErr + ')' : ''));
        } catch (e) { m.dbg = 'Fehler: ' + (e && e.name || e); }
        this._dbgShow();
      });
    }

    _dark(m) {
      try {
        const d = m.ctx.getImageData(0, 0, m.canvas.width, m.canvas.height).data;
        let s = 0, n = 0;
        for (let i = 0; i < d.length; i += 64) { s += d[i] + d[i + 1] + d[i + 2]; n++; }
        return s / (n * 3) < 12;
      } catch (e) { return false; }
    }

    _save(m, v, vw, vh) {
      try {
        if (this._dark(m)) return;
        const c = document.createElement('canvas');
        c.width = 640; c.height = Math.round(640 * vh / vw);
        c.getContext('2d').drawImage(v, 0, 0, c.width, c.height);
        m.cache = { ts: Date.now(), p: c.toDataURL('image/jpeg', 0.7), t: m.canvas.toDataURL('image/jpeg', 0.75) };
        localStorage.setItem(m.ck, JSON.stringify(m.cache));
      } catch (e) { /* Speicher nicht verfuegbar */ }
    }

    _pick(m, now) {
      m.pickAt = now;
      const w = deepFind(m.card, 'ha-web-rtc-player');
      const wv = w && deepFind(w, 'video');
      m.hasRtc = !!w;
      let v = null, kind = null;
      if (wv && wv.readyState >= 2 && wv.videoWidth) { v = wv; kind = 'webrtc'; }
      if (!v) { const h = deepFind(m.card, 'ha-hls-player'); const hv = h && deepFind(h, 'video'); if (hv) { v = hv; kind = 'hls'; } }
      if (!v && wv) { v = wv; kind = 'webrtc'; }
      if (!v) { v = deepFind(m.card, 'video') || deepFind(m.card, 'img'); kind = v ? (v.tagName === 'IMG' ? 'img' : 'video') : null; }
      if ((kind === 'webrtc' || (m.mode === 'go2rtc' && kind === 'video')) && v.videoWidth && v.readyState >= 2 && !m.rtcAt) m.rtcAt = now - (m.t0 || m.startedAt || now);
      if (v !== m.video) m.lastT = -1;
      m.video = v; m.kind = kind;
    }

    _watch(m, v) {
      const now = Date.now();
      if (document.hidden) { m.lastAdv = now; return; }
      if (m.hasRtc && m.kind !== 'webrtc' && now - (m.startedAt || now) < (this._c.webrtc_wait || 20) * 1000) { m.lastAdv = now; return; }
      if (v && v.tagName === 'VIDEO') {
        if (v.currentTime !== m.lastT) { m.lastT = v.currentTime; m.lastAdv = now; return; }
        if (v.paused && v.readyState >= 2) { try { v.play(); } catch (e) {} }
      }
      const limit = (v ? (this._c.freeze_after || 8) : (this._c.missing_after || 15)) * 1000;
      if (now - Math.max(m.lastAdv || 0, m.startedAt || 0) < limit) return;
      // v3.37: hat der WebRTC-only-Versuch nie ein Bild geliefert, naechster Versuch mit Automatik –
      // dieser Fehlversuch zaehlt nicht fuer den Wechsel auf den HA-Stream (gleiche Ausweichfolge wie vorher)
      if (m.mode === 'go2rtc' && m.wonly && !m.rtcAt) m.wonlyFail = true;
      else m.restarts = (m.restarts || 0) + 1;
      m.ready = false; m.poster.classList.remove('off');
      m.canvas.classList.remove('on');
      m.kind = null; m.rtcAt = 0; m.hasRtc = false;
      if (m.mode === 'go2rtc' && m.restarts >= 2) m.forceHa = true;
      this._kill(m.card);
      m.card = null;
      this._makeStream(m);
    }

    _toggleAudio() {
      this._audio = !this._audio;
      this._applyAudio(true);
    }

    _applyAudio(fromTap) {
      const sel = this._sel();
      (this._cams || []).forEach((m) => {
        const on = !!this._audio && m.cam.name === sel;
        if (m.snd) m.snd.querySelector('ha-icon').setAttribute('icon', this._audio ? 'mdi:volume-high' : 'mdi:volume-off');
        if (!m.card) return;
        const key = on + '|' + (m.video ? m.video.currentSrc || 'v' : '-') + '|' + (m.restarts || 0);
        if (!fromTap && m.audKey === key) return;
        m.audKey = key;
        ['ha-camera-stream', 'ha-web-rtc-player', 'ha-hls-player'].forEach((tag) => {
          const el = deepFind(m.card, tag);
          if (el && el.muted !== !on) el.muted = !on;
        });
        const v = m.video;
        if (v && v.tagName === 'VIDEO') {
          if (v.muted === on) v.muted = !on;
          if (on && fromTap) { try { v.volume = 1; const pr = v.play(); if (pr && pr.catch) pr.catch((e) => { m.audErr = e && e.name; }); } catch (e) { m.audErr = e && e.name; } }
        }
      });
    }

    _dbgShow() {
      if (!this._c.debug || !this._dbgEl) return;
      if (Date.now() - (this._lastDbg || 0) < 1000) return;
      this._lastDbg = Date.now();
      this._dbgEl.textContent = (this._cams || []).map((m) => m.cam.name + ': ' + (m.dbg || '–') + (m.restarts ? ' (Neustarts: ' + m.restarts + ')' : '')).join('  ·  ');
    }

    _select(name) {
      this._pending = name; this._pendingAt = Date.now();
      this._update();
      this._hass.callService('input_select', 'select_option', { entity_id: this._c.select_entity, option: name });
    }

    async _warm(m) {
      const box = document.createElement('div');
      box.style.cssText = 'position:absolute;left:0;top:0;width:4px;height:4px;overflow:hidden;opacity:0;pointer-events:none;';
      m.warm = box;
      m.layer.appendChild(box);
      const cfg = { type: 'picture-entity', entity: m.cam.camera, camera_image: m.cam.camera, camera_view: 'live', show_name: false, show_state: false,
        tap_action: { action: 'none' }, hold_action: { action: 'none' }, double_tap_action: { action: 'none' } };
      try {
        const helpers = await window.loadCardHelpers();
        if (m.warm !== box) return;
        const card = helpers.createCardElement(cfg);
        if (this._hass) card.hass = this._hass;
        box.appendChild(card);
        m.warmCard = card;
      } catch (e) { console.error('kamera-live-card warm', e); }
    }

    _haptic(type) {
      const t = type || this._c.haptic || 'light';
      if (t === 'none') return;
      try { window.dispatchEvent(new CustomEvent('haptic', { detail: t })); } catch (e) {}
      try { if (navigator.vibrate) navigator.vibrate(12); } catch (e) {}
    }

    _tint(hex, a) {
      const h = String(hex).replace('#', '');
      if (!/^[0-9a-f]{6}$/i.test(h)) return '';
      return `rgba(${parseInt(h.slice(0, 2), 16)}, ${parseInt(h.slice(2, 4), 16)}, ${parseInt(h.slice(4, 6), 16)}, ${a})`;
    }

    _barShow(m) {
      const n = (m.btns.length + (m.tuerB ? 1 : 0)) || 1;
      const avail = (m.layer.clientWidth || 360) - 16 - 14 - m.nSep * 9 - (n - 1) * 2;
      const kb = Math.max(20, Math.min(34, Math.floor(avail / n)));
      m.bar.style.setProperty('--kb', kb + 'px');
      m.bar.style.setProperty('--ki', Math.max(14, Math.round(kb * 0.58)) + 'px');
      m.bar.classList.add('open');
      this._barKick(m);
      // v3.53: jetzt das Vollbild vorwaermen (bleibt 60 s nach dem letzten Tippen bestehen)
      m.warmUntil = Date.now() + 60000;
      if (this._c.live_source === 'webrtc_camera' && this._c.warm_fullscreen !== false && !m.warm && !this._parked) this._warm(m);
    }

    _tslOpen(m) {
      const sl = m.tsl; if (!sl) return;
      this._barHide(m);
      sl.classList.remove('ok'); sl.querySelector('span').textContent = 'Wischen: Haustür öffnen';
      const kn = sl.querySelector('.kn'); kn.style.left = '4px'; kn.innerHTML = '<ha-icon icon="mdi:door-open"></ha-icon>';
      sl.classList.add('on');
      clearTimeout(m.tslT); m.tslT = setTimeout(() => this._tslZu(m), 6000);
    }

    _tslZu(m) { clearTimeout(m.tslT); if (m.tsl) m.tsl.classList.remove('on', 'ok'); }

    _barKick(m) {
      clearTimeout(m.barT);
      const sec = Number(this._c.bar_hide_s) || 4;
      m.bar.style.setProperty('--kh', sec + 's');
      m.prog.classList.remove('run'); void m.prog.offsetWidth; m.prog.classList.add('run');
      m.barT = setTimeout(() => this._barHide(m), sec * 1000);
    }

    _barHide(m) {
      clearTimeout(m.barT);
      m.bar.classList.remove('open');
      if (m.prog) m.prog.classList.remove('run');
    }

    _suspend() {
      const hit = (this._cams || []).filter((m) => m.mode === 'go2rtc' && m.card);
      if (!hit.length) return;
      hit.forEach((m) => { this._tvOff(m); this._kill(m.card); m.card = null; m.video = null; m.susp = true; });
      const done = () => {
        window.removeEventListener('dialog-closed', onClose);
        clearTimeout(this._suspT);
        this._resume();
      };
      const onClose = (e) => { const d = e && e.detail && e.detail.dialog; if (!d || /more-info/.test(String(d))) done(); };
      window.addEventListener('dialog-closed', onClose);
      clearTimeout(this._suspT);
      this._suspT = setTimeout(done, 15 * 60000);
      this._resumeNow = done;
    }

    _resume() {
      this._resumeNow = null;
      (this._cams || []).forEach((m) => {
        if (!m.susp) return;
        m.susp = false; m.ready = false; m.kind = null; m.rtcAt = 0;
        m.poster.classList.remove('off');
        this._makeStream(m);
      });
    }

    // ---------- v3.66: eigenes Vollbild mit PTZ-Steuerkreuz, Zoom und Gegensprechen (Option vollbild: true) ----------
    _fsOpen(m) {
      if (this._fs) this._fsClose(true);
      const cam = m.cam, ptz = cam.ptz || {};
      const host = document.createElement('div');
      host.style.cssText = 'position:fixed;inset:0;z-index:2147483000;';
      const sr = host.attachShadow({ mode: 'open' });
      sr.innerHTML = `<style>${FS_CSS}</style><div class="fs"><div class="vid"><div class="cw"></div><div class="det"></div></div>
        <div class="top"><div class="name gl"><span class="dot"></span><span class="nm"></span><small>Live</small></div><span class="sp"></span>
        <button class="rb gl ha" aria-label="HA-Ansicht"><ha-icon icon="mdi:open-in-app"></ha-icon></button>
        <button class="rb gl x" aria-label="Schliessen"><ha-icon icon="mdi:close"></ha-icon></button></div>
        <div class="talk gl"><ha-icon icon="mdi:microphone"></ha-icon><span>Du sprichst</span><span class="lv"><i></i><i></i><i></i><i></i></span><span class="tt">0:00</span></div>
        <div class="bar gl"></div>
        <div class="pad gl"><div class="ring"></div>${['u', 'd', 'l', 'r'].map((d) => `<div class="w" data-d="${d}"><ha-icon icon="mdi:chevron-${{ u: 'up', d: 'down', l: 'left', r: 'right' }[d]}"></ha-icon></div>`).join('')}<div class="c">PTZ</div></div>
        <div class="zm gl"><button class="zi" data-z="1" aria-label="Zoom +"><ha-icon icon="mdi:plus"></ha-icon></button><span class="zv"></span><button class="zo" data-z="-1" aria-label="Zoom -"><ha-icon icon="mdi:minus"></ha-icon></button></div>
        <div class="tip"></div><div class="hint">Tippen fürs Steuern</div></div>`;
      const q = (s) => sr.querySelector(s);
      const F = { m, host, sr, q, talking: false, sound: false, mv: null, btns: [] };
      this._fs = F;
      q('.nm').textContent = cam.name;
      if (!(ptz.auf || ptz.ab || ptz.links || ptz.rechts)) q('.pad').remove();
      if (!ptz.zoom) q('.zm').remove();
      // Leiste: feste Positionen, Schalter, dann Ton + Mikro (ohne Link-, Vollbild- und Zeitplan-Knoepfe)
      const bar = q('.bar');
      const ctls = (cam.controls || []).filter((c) => !c.url && !c.more_info && !c.zeitplan);
      let lastG = null;
      ctls.forEach((ctl) => {
        const g = ctl.state_entity ? 2 : 1;
        if (lastG !== null && g !== lastG) bar.insertAdjacentHTML('beforeend', '<span class="sep"></span>');
        lastG = g;
        const b = document.createElement('button');
        b.setAttribute('aria-label', ctl.name || ctl.icon);
        b.innerHTML = '<ha-icon></ha-icon>';
        b.addEventListener('click', (ev) => { ev.stopPropagation(); this._haptic(); this._fsShow(); this._fsTip(ctl.name || ''); this._run(ctl); });
        bar.appendChild(b);
        F.btns.push({ ctl, b });
      });
      bar.insertAdjacentHTML('beforeend', '<span class="sep"></span><button class="snd" aria-label="Ton"><ha-icon icon="mdi:volume-off"></ha-icon></button><button class="mic" aria-label="Gegensprechen"><ha-icon icon="mdi:microphone"></ha-icon></button>');
      q('.snd').addEventListener('click', (ev) => { ev.stopPropagation(); this._haptic(); F.sound = !F.sound; this._fsUnlock(); this._fsStream(); this._fsTip(F.sound ? 'Ton an · Bild leicht verzögert' : 'Ton aus · Echtzeit'); this._fsShow(); });
      // v3.71: Gegensprechen ueber go2rtc klappt mit den Reolinks nicht (Bild stand) – Mikro oeffnet das HA-Fenster, dort geht es
      q('.mic').addEventListener('click', (ev) => { ev.stopPropagation(); q('.ha').click(); });
      q('.x').addEventListener('click', (ev) => { ev.stopPropagation(); this._haptic(); this._fsClose(true); });
      q('.ha').addEventListener('click', (ev) => {
        ev.stopPropagation(); this._haptic();
        const mi = (cam.controls || []).find((c) => c.more_info);
        this._fsClose(false); // Live-Bilder bleiben pausiert, bis das HA-Fenster zu ist
        this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: (mi && mi.more_info) || cam.camera }, bubbles: true, composed: true }));
      });
      q('.vid').addEventListener('click', () => { if (F.needTap) { F.needTap = false; this._fsUnlock(true); this._fsTip('Ton an'); return; } if (q('.bar').classList.contains('open') && !F.talking) this._fsHide(); else this._fsShow(); });
      // Steuerkreuz: gedrueckt halten = fahren, loslassen = Stopp
      sr.querySelectorAll('.pad .w').forEach((w) => w.addEventListener('pointerdown', (ev) => {
        ev.preventDefault(); ev.stopPropagation();
        const d = w.dataset.d, e = ptz[{ u: 'auf', d: 'ab', l: 'links', r: 'rechts' }[d]];
        if (!e) return;
        this._fsStart({ d, w });
        this._hass.callService('button', 'press', { entity_id: e });
      }));
      sr.querySelectorAll('.zm button').forEach((b) => b.addEventListener('pointerdown', (ev) => {
        ev.preventDefault(); ev.stopPropagation();
        this._fsStart({ z: Number(b.dataset.z) });
      }));
      F.up = () => this._fsStop();
      ['pointerup', 'pointercancel', 'blur'].forEach((t) => window.addEventListener(t, F.up));
      sr.querySelectorAll('.pad, .zm').forEach((el) => { el.addEventListener('click', (ev) => ev.stopPropagation()); el.addEventListener('contextmenu', (ev) => ev.preventDefault()); });
      F.ro = new ResizeObserver(() => this._fsLayout());
      F.ro.observe(host);
      F.esc = (ev) => { if (ev.key === 'Escape') this._fsClose(true); };
      window.addEventListener('keydown', F.esc);
      document.body.appendChild(host);
      this._suspend(); // Karten-Streams pausieren, solange das Vollbild offen ist
      this._fsStream();
      this._fsUpd();
      this._fsLayout();
      this._fsShow();
    }

    _fsStream() {
      const F = this._fs; if (!F) return;
      const cam = F.m.cam, cw = F.q('.cw');
      const bg = cam.snapshot_hd || cam.snapshot; // Standbild sofort, bis der Stream laeuft
      if (bg) F.q('.vid').style.background = `#000 url(${bg}) center/contain no-repeat`;
      F.q('.name small').textContent = cam.hd_entity || cam.hd_restream ? 'Live · HD' : 'Live';
      if (F.card) { this._kill(F.card); F.card = null; }
      cw.innerHTML = '';
      const useW = this._c.live_source === 'webrtc_camera' && customElements.get('webrtc-camera');
      F.w = !!useW;
      if (useW) {
        const isAdm = this._c.admin_restream !== false && !!(this._hass && this._hass.user && this._hass.user.is_admin);
        // v3.67: Echtzeit – standardmaessig derselbe go2rtc-Restream wie die Karte (laeuft schon, kein Kaltstart, kein Puffer), nur WebRTC
        const src = cam.hd_restream && isAdm ? { url: 'rtsp://127.0.0.1:18554/' + cam.hd_restream } : cam.hd_entity ? { entity: cam.hd_entity }
          : cam.restream && isAdm ? { url: 'rtsp://127.0.0.1:18554/' + cam.restream } : { entity: cam.live_entity || cam.camera };
        // v3.70: WebRTC kann den AAC-Ton der Reolinks nicht – mit Ton ueber MSE (kann AAC), Gegensprechen braucht WebRTC
        if (F.sound && !F.talking) src.mode = 'mse';
        else if (this._c.webrtc_only !== false && !F.wFail) src.mode = 'webrtc';
        F.card = document.createElement('webrtc-camera');
        F.card.setConfig({ ...src, media: F.talking ? 'video,audio,microphone' : 'video,audio', muted: !F.sound, ui: false, background: true, intersection: 0, digital_ptz: false,
          style: ':host,ha-card,video-rtc{display:block;height:100%;background:transparent} ha-card{border:0!important;box-shadow:none!important;background:transparent!important;border-radius:0!important} ha-card::before,ha-card::after{display:none!important} video{width:100%!important;height:100%!important;object-fit:contain!important}' +
            ' .header,.mode,.screenshot,.fullscreen,.pictureinpicture,.ptz,.shortcuts,.controls{display:none!important}' +
            ' video::-webkit-media-controls,video::-webkit-media-controls-panel,video::-webkit-media-controls-start-playback-button,video::-webkit-media-controls-overlay-play-button{display:none!important;-webkit-appearance:none;opacity:0!important}' });
      } else {
        const cfg = { type: 'picture-entity', entity: cam.camera, camera_image: cam.camera, camera_view: 'live', show_name: false, show_state: false, fit_mode: 'contain',
          tap_action: { action: 'none' }, hold_action: { action: 'none' }, double_tap_action: { action: 'none' } };
        (window.loadCardHelpers ? window.loadCardHelpers() : Promise.reject()).then((h) => {
          if (this._fs !== F || F.card) return;
          F.card = h.createCardElement(cfg);
          if (this._hass) F.card.hass = this._hass;
          cw.appendChild(F.card);
        }).catch(() => {});
        return;
      }
      if (this._hass) F.card.hass = this._hass;
      cw.appendChild(F.card);
      this._fsPlay(F);
      // v3.68: liefert reines WebRTC nach 8 s kein Bild, einmal mit Automatik neu verbinden
      clearTimeout(F.chkT);
      if (useW && !F.wFail) F.chkT = setTimeout(() => {
        if (this._fs !== F) return;
        const v = deepFind(F.card, 'video');
        if (!v || !(v.currentTime > 0)) { F.wFail = true; this._fsStream(); }
      }, 8000);
    }

    // v3.69: Autoplay – Video sobald da stumm/inline starten (Ton erst auf Wunsch), kein Play-Knopf von iOS
    _fsPlay(F) {
      clearInterval(F.playT);
      let n = 0;
      F.playT = setInterval(() => {
        if (this._fs !== F || ++n > 40) { clearInterval(F.playT); return; }
        const v = F.card && deepFind(F.card, 'video');
        if (!v) return;
        v.playsInline = true; v.setAttribute('playsinline', ''); v.autoplay = true; v.controls = false; v.removeAttribute('controls');
        if (!F.sound) v.muted = true;
        else if (v.muted && !F.needTap) v.muted = false;
        if (v.paused) { try { const p = v.play(); if (p && p.catch) p.catch(() => { if (F.sound) { F.needTap = true; this._fsTip('Für Ton aufs Bild tippen'); } v.muted = true; v.play().catch(() => {}); }); } catch (e) {} }
        else if (v.currentTime > 0) { clearInterval(F.playT); this._fsAudio(); }
      }, 250);
    }

    // v3.70: iOS spielt Ton nur nach einem Tippen – beim Tippen sofort entsperren
    _fsUnlock(now) {
      const F = this._fs; if (!F) return;
      try { const AC = window.AudioContext || window.webkitAudioContext; if (AC) { F.ac = F.ac || new AC(); F.ac.resume(); } } catch (e) {}
      if (now && F.card) { const v = deepFind(F.card, 'video'); if (v) { v.muted = false; v.volume = 1; const p = v.play(); if (p && p.catch) p.catch(() => {}); } }
      this._fsAudio();
    }

    _fsAudio() {
      const F = this._fs; if (!F) return;
      F.q('.snd ha-icon').setAttribute('icon', F.sound ? 'mdi:volume-high' : 'mdi:volume-off');
      F.q('.snd').classList.toggle('on', F.sound);
      if (!F.card) return;
      const v = deepFind(F.card, 'video');
      if (v) { v.muted = !F.sound; if (F.sound) { try { v.volume = 1; const p = v.play(); if (p && p.catch) p.catch(() => {}); } catch (e) {} } }
      ['ha-camera-stream', 'ha-web-rtc-player', 'ha-hls-player'].forEach((t) => { const el = deepFind(F.card, t); if (el) el.muted = !F.sound; });
    }

    _fsTalk(on) {
      const F = this._fs; if (!F || !F.w) return;
      F.talking = on;
      if (on) F.sound = true;
      F.q('.mic').classList.toggle('on', on);
      F.q('.talk').classList.toggle('on', on);
      clearInterval(F.talkT);
      if (on) {
        const t0 = Date.now(), tt = F.q('.tt');
        tt.textContent = '0:00';
        F.talkT = setInterval(() => { const s = Math.floor((Date.now() - t0) / 1000); tt.textContent = Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }, 1000);
        clearTimeout(F.hideT);
      } else this._fsShow();
      this._fsTip(on ? 'Gegensprechen an' : 'Gegensprechen aus');
      this._fsStream(); // Player mit bzw. ohne Mikrofon neu verbinden
      this._fsAudio();
    }

    _fsStart(o) {
      const F = this._fs; if (!F) return;
      this._fsStop(true);
      F.mv = o;
      clearTimeout(F.hideT);
      this._haptic();
      const pad = F.q('.pad');
      if (o.d) {
        pad.classList.add('moving');
        pad.style.setProperty('--a', ({ u: 0, r: 90, d: 180, l: 270 }[o.d] - 25) + 'deg');
        o.w.classList.add('act');
        F.q('.pad .c').style.transform = { u: 'translateY(-6px)', d: 'translateY(6px)', l: 'translateX(-6px)', r: 'translateX(6px)' }[o.d];
        this._fsTip({ u: 'aufwärts', d: 'abwärts', l: 'links', r: 'rechts' }[o.d]);
        F.mvT = setTimeout(() => this._fsStop(), 20000); // Sicherheit: nie endlos fahren
      } else {
        const e = F.m.cam.ptz.zoom, s = this._hass.states[e];
        if (!s) return;
        const a = s.attributes || {}, mn = Number(a.min) || 0, mx = Number(a.max) || 100;
        F.zval = Number(s.state); if (isNaN(F.zval)) F.zval = mn;
        const step = Math.max(Number(a.step) || 1, Math.round((mx - mn) / 25));
        const tick = () => {
          F.zval = Math.min(mx, Math.max(mn, F.zval + o.z * step));
          this._hass.callService('number', 'set_value', { entity_id: e, value: F.zval });
          this._fsZoomTxt(F.zval, mn, mx);
        };
        tick();
        F.zT = setInterval(tick, 350);
        this._fsTip(o.z > 0 ? 'Zoom +' : 'Zoom −');
      }
    }

    _fsStop(silent) {
      const F = this._fs; if (!F || !F.mv) return;
      const o = F.mv; F.mv = null;
      clearTimeout(F.mvT); clearInterval(F.zT);
      if (o.d) {
        const st = F.m.cam.ptz.stopp;
        if (st) this._hass.callService('button', 'press', { entity_id: st });
        F.q('.pad').classList.remove('moving');
        o.w.classList.remove('act');
        F.q('.pad .c').style.transform = '';
        if (!silent) this._fsTip('Stopp');
      }
      this._fsShow();
    }

    _fsZoomTxt(v, mn, mx) {
      const F = this._fs; if (!F) return;
      const el = F.q('.zv'); if (!el) return;
      el.textContent = Math.round((v - mn) / ((mx - mn) || 1) * 100) + ' %';
    }

    _fsShow() {
      const F = this._fs; if (!F) return;
      F.sr.querySelectorAll('.bar, .pad, .zm').forEach((el) => el.classList.add('open'));
      F.q('.hint').classList.add('off');
      clearTimeout(F.hideT);
      if (!F.talking && !F.mv) F.hideT = setTimeout(() => this._fsHide(), (Number(this._c.bar_hide_s) || 4) * 1000);
    }

    _fsHide() {
      const F = this._fs; if (!F || F.mv) return;
      F.sr.querySelectorAll('.bar, .pad, .zm').forEach((el) => el.classList.remove('open'));
      F.q('.hint').classList.remove('off');
    }

    _fsTip(t) {
      const F = this._fs; if (!F || !t) return;
      const el = F.q('.tip'); el.textContent = t; el.classList.add('on');
      clearTimeout(F.tipT); F.tipT = setTimeout(() => el.classList.remove('on'), 1400);
    }

    _fsLayout() {
      const F = this._fs; if (!F) return;
      const W = F.host.clientWidth, H = F.host.clientHeight, land = W > H;
      const fs = F.q('.fs');
      fs.classList.toggle('land', land); fs.classList.toggle('port', !land);
      const vid = F.q('.vid');
      const n = F.q('.bar').querySelectorAll('button').length;
      const kb = Math.max(30, Math.min(44, Math.floor((Math.min(W, 640) - 40 - n * 2) / Math.max(1, n))));
      fs.style.setProperty('--kb', kb + 'px');
      const bt = vid.offsetTop + vid.offsetHeight + 16;
      fs.style.setProperty('--bt', bt + 'px');
      const ps = land ? Math.min(132, Math.max(96, vid.offsetHeight * 0.38)) : Math.min(150, Math.max(104, H - (bt + kb + 30) - 60));
      fs.style.setProperty('--ps', ps + 'px');
    }

    _fsUpd() {
      const F = this._fs; if (!F || !this._hass) return;
      if (F.card) F.card.hass = this._hass;
      F.btns.forEach(({ ctl, b }) => {
        const on = ctl.state_entity ? this._on(ctl.state_entity) : false;
        const el = b.querySelector('ha-icon');
        const icon = on || !ctl.icon_off ? ctl.icon : ctl.icon_off;
        if (el.getAttribute('icon') !== icon) el.setAttribute('icon', icon);
        el.style.color = on && ctl.color_on ? ctl.color_on : '#fff';
        b.style.backgroundColor = on && ctl.color_on ? this._tint(ctl.color_on, 0.24) : '';
      });
      const act = (F.m.cam.detections || []).filter((d) => this._on(d.entity));
      const per = act.find((d) => /person/i.test(d.label || d.entity)), d = per || act[0];
      const det = F.q('.det');
      if (d) {
        det.className = 'det on ' + (per ? 'p' : 't');
        det.innerHTML = `<ha-icon icon="${d.icon || 'mdi:motion-sensor'}"></ha-icon><span></span>`;
        det.querySelector('span').textContent = (d.label || '') + ' · ' + F.m.cam.name;
      } else det.className = 'det';
      const z = F.m.cam.ptz && F.m.cam.ptz.zoom, zs = z && this._hass.states[z];
      if (zs && !F.mv) this._fsZoomTxt(Number(zs.state), Number(zs.attributes.min) || 0, Number(zs.attributes.max) || 100);
    }

    _fsClose(resume) {
      const F = this._fs; if (!F) return;
      this._fsStop(true);
      clearTimeout(F.hideT); clearTimeout(F.tipT); clearInterval(F.talkT); clearTimeout(F.chkT); clearInterval(F.playT);
      try { if (F.ac) F.ac.close(); } catch (e) {}
      ['pointerup', 'pointercancel', 'blur'].forEach((t) => window.removeEventListener(t, F.up));
      window.removeEventListener('keydown', F.esc);
      try { F.ro.disconnect(); } catch (e) {}
      this._kill(F.card);
      F.host.remove();
      this._fs = null;
      if (resume && this._resumeNow) this._resumeNow();
    }

    // v3.74: Steuerkreuz (und bei Hof die Haustuer) ins HA-Kamerafenster – ueber window.kameraPtz, das nutzt auch die akuthinweis-card
    _ptzIns(cam, ent) { if (window.kameraPtz) window.kameraPtz.ins(this._hass, ent, { ptz: cam.ptz, tuer: cam.tuer, snap: cam.snapshot_hd || cam.snapshot, ck: 'klc:' + cam.camera }); }

    _run(ctl) {
      if (ctl.url) { window.open(ctl.url, '_blank'); return; }
      const fm = ctl.more_info && (this._cams || []).find((x) => (x.cam.controls || []).includes(ctl));
      if (fm && this._c.vollbild === 'eigen') { this._fsOpen(fm); return; }
      if (ctl.more_info) {
        this._suspend();
        this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: ctl.more_info }, bubbles: true, composed: true }));
        if (this._c.vollbild && fm && (fm.cam.ptz || fm.cam.tuer)) this._ptzIns(fm.cam, ctl.more_info);
        return;
      }
      if (ctl.service) {
        const [d, s] = ctl.service.split('.');
        this._hass.callService(d, s, { entity_id: ctl.entity });
      }
    }

    async _nbChip() {
      if (!this._hass || !window.nachtbericht || !window.nachtbericht.status) return;
      if (this._nbAt && Date.now() - this._nbAt < 60e3) return; this._nbAt = Date.now();
      try { const st = await window.nachtbericht.status(this._hass); const ok = true, neu = !!st.neu;   // immer zeigen – das Fenster zeigt auch ohne Video die letzte Nacht
        if (ok !== this._nbOk || neu !== this._nbNeu) { this._nbOk = ok; this._nbNeu = neu; if (this._tl && this._tl.open) this._tlRender(); } } catch (e) {}
    }

    _tlInit(el) {
      this._tl = { el, open: false, day: 0, cam: 'alle', all: false, clips: [], cache: {} };
      el.innerHTML = `<button class="tlt"><ha-icon icon="mdi:motion-play-outline"></ha-icon><span class="lbl">Aufnahmen</span><span class="cnt"></span></button><div class="tlb"></div>`;
      el.querySelector('.tlt').addEventListener('click', () => {
        this._tl.open = !this._tl.open;
        el.classList.toggle('open', this._tl.open);
        if (this._tl.open) this._tlLoad();
      });
      el.querySelector('.tlb').addEventListener('click', (ev) => this._tlClick(ev));
      // v3.63: Knopf „Nachtbericht“ in der Aufnahmen-Liste (Status von window.nachtbericht)
      if (this._c.nachtbericht !== false) { this._nbWant = true;
        window.addEventListener('nachtbericht-gesehen', () => { this._nbNeu = false; if (this._tl && this._tl.open) this._tlRender(); }); }
      try {
        const sv = JSON.parse(localStorage.getItem('klc:tl:' + (this._c.title || 'k')) || 'null');
        const k = this._tlDate().toDateString();
        if (sv && sv.key === k && Array.isArray(sv.clips)) { this._tl.cache[k] = { at: 0, clips: sv.clips }; this._tl.clips = sv.clips; this._tlRender(); }
      } catch (e) {}
      setTimeout(() => this._tlBg(), 1500);
    }

    _tlBg() {
      const T = this._tl; if (!T || T.open || T.day !== 0) return;
      if (!this._hass) { setTimeout(() => this._tlBg(), 1000); return; }
      const k = this._tlDate().toDateString();
      if (T.cache[k] && Date.now() - T.cache[k].at < 300000) return;
      this._tlLoad();
    }

    _tlDate() { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - this._tl.day); return d; }

    async _tlLoad(force) {
      const T = this._tl; const d = this._tlDate();
      const key = d.toDateString();
      const fresh = T.cache[key] && (Date.now() - T.cache[key].at < (T.day === 0 ? 60000 : 3600000));
      if (!fresh || force) {
        T.loading = true; this._tlRender();
        const res = this._c.clip_resolution || 'sub';
        const all = [];
        await Promise.all(this._cams.map(async (m, ci) => {
          const md = m.cam.media; if (!md) return;
          const id = `media-source://reolink/DAY|${md.entry}|${md.channel || 0}|${res}|${d.getFullYear()}|${d.getMonth() + 1}|${d.getDate()}`;
          try {
            const r = await this._hass.callWS({ type: 'media_source/browse_media', media_content_id: id });
            (r.children || []).forEach((ch) => {
              const mt = /^(\d\d):(\d\d):(\d\d)\s+(\d+):(\d\d):(\d\d)\s*(.*)$/.exec(ch.title || '');
              if (!mt) return;
              const start = (+mt[1]) * 3600 + (+mt[2]) * 60 + (+mt[3]);
              const dur = (+mt[4]) * 3600 + (+mt[5]) * 60 + (+mt[6]);
              const types = (mt[7] || '').split(/\s+/).filter(Boolean);
              all.push({ id: ch.media_content_id, ci, cam: m.cam.name, start, dur, time: mt[1] + ':' + mt[2], types });
            });
          } catch (e) { /* kein Tag oder keine Aufnahmen */ }
        }));
        const asc = all.slice().sort((a, b) => a.ci - b.ci || a.start - b.start);
        const merged = [];
        asc.forEach((c) => {
          const p = merged[merged.length - 1];
          const tierNur = (x) => x.types.includes('Animal') && !x.types.includes('Person') && !x.types.includes('Vehicle');
          const gap = p ? c.start - (p.start + p.dur) : 0;
          if (p && p.ci === c.ci && (gap <= (this._c.merge_gap_s != null ? Number(this._c.merge_gap_s) : 30) || (tierNur(p) && tierNur(c) && gap <= (this._c.merge_gap_tier_s != null ? Number(this._c.merge_gap_tier_s) : 300)))) {
            p.parts.push(c.id); p.po.push(c.start - p.start); p.pd.push(c.dur);
            p.dur = Math.max(p.dur, c.start + c.dur - p.start);
            c.types.forEach((t) => { if (!p.types.includes(t)) p.types.push(t); });
          } else { c.parts = [c.id]; c.po = [0]; c.pd = [c.dur]; merged.push(c); }
        });
        all.length = 0;
        merged.sort((a, b) => b.start - a.start).forEach((c) => all.push(c));
        if (this._c.ki_todo) {
          try {
            const r = await this._hass.callWS({ type: 'todo/item/list', entity_id: this._c.ki_todo });
            const ki = (r.items || []).map((i) => { const p = String(i.summary || '').split('|'); return { cam: p[0], ts: Number(p[1]) || 0, text: i.description || '' }; }).filter((k) => k.ts && k.text);
            const base = d.getTime() / 1000;
            all.forEach((c) => {
              const t0 = base + c.start;
              let best = null, bd = 1e9;
              ki.forEach((k) => {
                if (k.cam !== c.cam) return;
                const dd = k.ts - t0;
                // v3.51: der KI-Clip (15 s Vorlauf + 75 s) deckt auch SD-Dateien ab, die bis 75 s nach der Erkennung beginnen
                if ((dd < -20 || dd > c.dur + 60) && (dd < -75 || dd > 20)) return;
                const ad = Math.abs(dd); if (ad < bd) { bd = ad; best = k; }
              });
              if (best) { c.fa = /^(✓\s*)?Fehlalarm/i.test(best.text); c.ki = String(best.text).replace(/^✓\s*/, ''); }
              // v3.34: KI-Text hat Vorrang vor der Reolink-Markierung. Nennt die KI eine Person, aber kein Tier,
              // war 'Animal' eine Fehlerkennung (z. B. kleines Kind) -> Tier-Symbol und -Zaehler ausblenden.
              if (best && c.types.includes('Animal') && /Person|Kind/i.test(c.ki || '') && !/Katze|Hund|Tier|Fuchs|Igel|Vogel|V\u00f6gel|Marder|Waschb\u00e4r|Reh|Hase|Maus|Eichh\u00f6rnchen/i.test(c.ki || '')) {
                c.types = c.types.filter((t) => t !== 'Animal'); if (!c.types.includes('Person')) c.types.push('Person');   // v3.65: sonst verschwand der Clip ganz
              }
            });
          } catch (e) { /* keine KI-Liste */ }
        }
        T.cache[key] = { at: Date.now(), clips: all };
        T.loading = false;
        if (T.day === 0) { try { localStorage.setItem('klc:tl:' + (this._c.title || 'k'), JSON.stringify({ key, clips: all })); } catch (e) {} }
      }
      T.clips = T.cache[key].clips;
      this._tlRender();
    }

    _tlColor(ci) { const cols = ['#64d2ff', '#30d158', '#ffd60a', '#bf5af2']; return (this._cams[ci].cam.color) || cols[ci % cols.length]; }

    _tlVisible() {
      const T = this._tl;
      return T.clips.filter((c) => !c.fa && (T.cam === 'alle' || c.cam === T.cam) &&
        c.types.some((t) => t === 'Person' || t === 'Animal'));
    }

    _tlRender() {
      const T = this._tl; if (!T) return;
      const vis = this._tlVisible();
      const det = T.clips.filter((c) => !c.fa && c.types.some((t) => t === 'Person' || t === 'Animal'));
      const nP = det.filter((c) => c.types.includes('Person')).length;
      const nT = det.filter((c) => c.types.includes('Animal')).length;
      const ic = (i, col, n) => `<ha-icon icon="${i}" class="${n ? '' : 'z'}" style="color:${col}"></ha-icon><b class="${n ? '' : 'z'}">${n}</b>`;
      T.el.querySelector('.cnt').innerHTML = T.clips.length || T.cache[this._tlDate().toDateString()] ?
        this._cams.map((m, ci) => {
          const own = det.filter((c) => c.ci === ci);
          return `<span class="cap">${m.cam.name} ${ic('phu:camera-person', '#ff453a', own.filter((c) => c.types.includes('Person')).length)}${ic('phu:camera-pet', '#ffd60a', own.filter((c) => c.types.includes('Animal')).length)}</span>`;
        }).join('') : '';
      const b = T.el.querySelector('.tlb');
      if (!T.open) return;
      const d = this._tlDate();
      const dayLbl = T.day === 0 ? 'Heute' : T.day === 1 ? 'Gestern' : d.toLocaleDateString('de-DE', { weekday: 'short', day: '2-digit', month: '2-digit' });
      const tyIcon = { Person: ['phu:camera-person', '#ff6961'], Animal: ['phu:camera-pet', '#ffd60a'], Vehicle: ['mdi:car', '#64d2ff'], Motion: ['mdi:motion-sensor', 'rgba(255,255,255,.55)'] };
      const camChips = ['alle'].concat(this._cams.map((m) => m.cam.name))
        .map((n) => `<button class="chip${T.cam === n ? ' on' : ''}" data-cam="${n}">${n === 'alle' ? 'Alle' : n}</button>`).join('')
        + (this._nbOk ? `<button class="chip nbk" data-nb="1"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4A8.5 8.5 0 1 0 20 16 6.6 6.6 0 0 1 14 4z" fill="#c9d2ff"/><text class="z1" x="16" y="8" font-size="6" fill="#fff" font-weight="700">z</text><text class="z2" x="19" y="5" font-size="5" fill="#fff" font-weight="700">z</text><text class="z3" x="21.5" y="2.5" font-size="4" fill="#fff" font-weight="700">z</text></svg>Nachtbericht${this._nbNeu ? '<i></i>' : ''}</button>` : '');
      const ticks = [0, 6, 12, 18, 24].map((h) => `<div class="tick${h === 0 ? ' first' : h === 24 ? ' last' : ''}" style="left:${h / 24 * 100}%"><span>${String(h).padStart(2, '0')}:00</span></div>`).join('');
      const nd = new Date();
      const nowPos = T.day === 0 ? (nd.getHours() * 3600 + nd.getMinutes() * 60) / 864 : null;
      const nowLbl = String(nd.getHours()).padStart(2, '0') + ':' + String(nd.getMinutes()).padStart(2, '0');
      const lanes = this._cams.map((m, ci) => ci).filter((ci) => T.cam === 'alle' || this._cams[ci].cam.name === T.cam);
      const laneH = 18;
      const tcol = (c) => (c.types.includes('Person') ? '#ff6961' : '#ffd60a');
      const dots = vis.map((c) => `<button class="dot" data-id="${encodeURIComponent(c.id)}" aria-label="${c.cam} ${c.time}" style="left:${c.start / 864}%;top:${lanes.indexOf(c.ci) * laneH + 3}px;--c:${tcol(c)}"></button>`).join('');
      // v3.39: geplante Aufnahmezeit je Kamera rot schattiert (aktueller Zeitplan, Wochentag des angezeigten Tags)
      const zsh = lanes.map((ci, li) => {
        const zc = this._zCtl(this._cams[ci]); if (!zc) return '';
        return this._zSeg(zc.zeitplan, d.getDay()).map(([a, e]) => `<div class="zsh" style="top:${li * laneH + 3}px;height:${laneH - 2}px;left:${(a / 14.4).toFixed(2)}%;width:${((e - a) / 14.4).toFixed(2)}%"></div>`).join('');
      }).join('');
      const zab = this._zAbs(d);
      const zabH = lanes.map((ci, li) => (this._zCtl(this._cams[ci]) ? zab.map(([a, e]) => `<div class="zab" style="top:${li * laneH + 3}px;height:${laneH - 2}px;left:${(a / 14.4).toFixed(2)}%;width:${((e - a) / 14.4).toFixed(2)}%"></div>`).join('') : '')).join('');
      const zlg = lanes.some((ci) => this._zCtl(this._cams[ci])) ? '<div class="zlg"><span><i class="a"></i>Aufnahme nach Zeitplan</span><span><i class="b"></i>Aufnahme, niemand zu Hause</span></div>' : '';
      const laneLines = lanes.slice(1).map((ci, i) => `<div class="lane" style="top:${(i + 1) * laneH + 2}px"></div>`).join('');
      const laneLbl = lanes.map((ci) => `<span><i style="background:${this._tlColor(ci)}"></i>${this._cams[ci].cam.name}</span>`).join('');
      const fmt = (s) => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
      const rows = vis.map((c) => `<button class="row${T.playing === c.id ? ' play' : ''}" data-id="${encodeURIComponent(c.id)}"><span>${c.time}</span><span class="cam"><i style="background:${this._tlColor(c.ci)}"></i>${c.cam}</span><span class="ty"><span class="ics">${['Person', 'Animal'].filter((t) => c.types.includes(t)).map((t) => `<ha-icon icon="${tyIcon[t][0]}" style="color:${tyIcon[t][1]}"></ha-icon>`).join('')}</span>${c.ki ? `<span class="ki">${String(c.ki).replace(/[<>&]/g, '')}</span>` : ''}</span><span class="du">${fmt(c.dur)}</span></button>`).join('');
      b.innerHTML = `<div class="tlnav"><button class="chip nav" data-nav="1" aria-label="Tag zurueck">‹</button><span class="day">${dayLbl}</span><button class="chip nav" data-nav="-1" aria-label="Tag vor"${T.day === 0 ? ' disabled style="opacity:.3"' : ''}>›</button>${camChips}</div>
        <div class="tlg"><div class="lanes">${laneLbl}</div><div class="bar24" style="height:${lanes.length * laneH + 4}px">${zsh}${zabH}${ticks}${laneLines}${nowPos !== null ? `<div class="now${nowPos > 93 ? ' r' : nowPos < 7 ? ' l' : ''}" style="left:${nowPos}%"><span>jetzt</span><ha-icon icon="mdi:chevron-down"></ha-icon></div>` : ''}${dots}</div></div>${zlg}
        <div class="list">${T.loading ? '<div class="empty">Lade Aufnahmen …</div>' : (rows || '<div class="empty">Keine Aufnahmen an diesem Tag.</div>')}</div>`;
    }

    _tlClick(ev) {
      const T = this._tl;
      const t = ev.target.closest('button'); if (!t) return;
      if (t.dataset.nav) { const n = T.day + Number(t.dataset.nav); if (n < 0) return; T.day = n; this._tlLoad(); return; }
      if (t.dataset.nb) { if (window.nachtbericht) window.nachtbericht.oeffnen(this._hass); return; }
      if (t.dataset.cam) { T.cam = t.dataset.cam; this._tlRender(); return; }
      if (t.dataset.all) { T.all = !T.all; this._tlRender(); return; }
      if (t.dataset.id) {
        const id = decodeURIComponent(t.dataset.id);
        const clip = T.clips.find((c) => c.id === id);
        if (clip) this._playClip(clip);
      }
    }

    async _playClip(clip) {
      const P = this._player; const v = P.querySelector('video');
      if (this._pcReset) this._pcReset();
      const tyDe = { Person: 'Person', Animal: 'Tier', Vehicle: 'Fahrzeug', Motion: 'Bewegung' };
      P.querySelector('.pt').textContent = clip.cam + ' · ' + clip.time + ' · ' + (clip.ki || clip.types.filter((t) => t !== 'Motion').map((t) => tyDe[t] || t).join(', ') || 'Bewegung');
      P.querySelector('.pl').textContent = 'Clip wird von der Kamera geladen …';
      P.classList.add('on');
      // v3.55: Live-Bilder pausieren, solange eine Aufnahme laeuft (entlastet iPad: sonst laufen Aufnahme + Live + Vorschaubilder gleichzeitig)
      if (this._c.clip_pause_live !== false && !this._clipPark) { this._park(); this._clipPark = true; }
      this._tl.playing = clip.id; this._tlRender();
      const ids = clip.parts && clip.parts.length ? clip.parts : [clip.id];
      const multi = ids.length > 1 && Array.isArray(clip.po) && clip.po.length === ids.length;
      const titel = P.querySelector('.pt').textContent;
      const q = this._pq = { ids, i: 0, po: multi ? clip.po : null, pd: multi ? clip.pd : null, total: multi ? Math.max(clip.dur, clip.po[ids.length - 1] + clip.pd[ids.length - 1]) : 0, titel, seek: 0 };
      v.onended = () => { if (this._pq === q && q.i < q.ids.length - 1) { q.i++; q.seek = 0; this._playPart(q); } };
      this._playPart(q);
    }

    async _playPart(q) {
      const P = this._player; const v = P.querySelector('video');
      try {
        const r = await this._hass.callWS({ type: 'media_source/resolve_media', media_content_id: q.ids[q.i], expires: 3600 });
        if (this._pq !== q) return;
        const url = this._hass.hassUrl ? this._hass.hassUrl(r.url) : r.url;
        if (q.ids.length > 1) P.querySelector('.pt').textContent = q.titel + ' · Teil ' + (q.i + 1) + '/' + q.ids.length;
        const sk0 = q.seek || 0; q.seek = 0;
        if (sk0 > 0) v.addEventListener('loadedmetadata', () => { try { v.currentTime = Math.min(sk0, Math.max(0, (v.duration || sk0) - 0.2)); } catch (e) {} }, { once: true });
        v.src = url;
        v.onplaying = () => { P.querySelector('.pl').textContent = ''; };
        v.onerror = () => { P.querySelector('.pl').textContent = 'Clip konnte nicht geladen werden.'; };
        const pr = v.play(); if (pr && pr.catch) pr.catch(() => {});
      } catch (e) {
        P.querySelector('.pl').textContent = 'Clip nicht verfuegbar: ' + (e && e.message || e);
      }
    }

    _pcInit(P) {
      const v = P.querySelector('video'), pp = P.querySelector('.pp ha-icon'), sk = P.querySelector('.sk');
      const t1 = P.querySelector('.t1'), t2 = P.querySelector('.t2');
      const f = (x) => { x = Math.max(0, Math.floor(x || 0)); return Math.floor(x / 60) + ':' + String(x % 60).padStart(2, '0'); };
      let drag = false;
      // Gesamtzeit ueber alle Teile eines zusammengefassten Ablaufs (v3.33)
      const gq = () => (this._pq && this._pq.po ? this._pq : null);
      const gpos = () => { const q = gq(); return q ? q.po[q.i] + (v.currentTime || 0) : v.currentTime; };
      const gdur = () => { const q = gq(); return q ? q.total : v.duration; };
      const tog = () => {
        const q = gq();
        if (v.ended && q && q.i === q.ids.length - 1) { q.i = 0; q.seek = 0; this._playPart(q); return; }
        if (v.paused || v.ended) { const pr = v.play(); if (pr && pr.catch) pr.catch(() => {}); } else v.pause();
      };
      P.querySelector('.pp').addEventListener('click', (ev) => { ev.stopPropagation(); tog(); });
      v.addEventListener('click', tog);
      P.querySelector('.fs').addEventListener('click', (ev) => {
        ev.stopPropagation();
        try { if (v.webkitEnterFullscreen) v.webkitEnterFullscreen(); else if (v.requestFullscreen) v.requestFullscreen(); } catch (e) {}
      });
      v.addEventListener('play', () => pp.setAttribute('icon', 'mdi:pause'));
      v.addEventListener('pause', () => pp.setAttribute('icon', 'mdi:play'));
      v.addEventListener('ended', () => { const q = gq(); if (!q || q.i === q.ids.length - 1) pp.setAttribute('icon', 'mdi:replay'); });
      v.addEventListener('loadedmetadata', () => { t2.textContent = f(gdur()); });
      v.addEventListener('timeupdate', () => {
        const d = gdur(), g = gpos();
        t1.textContent = f(g);
        if (!drag && d) sk.value = String(Math.round(g / d * 1000));
      });
      sk.addEventListener('input', () => {
        drag = true;
        const q = gq(), d = gdur(); if (!d) return;
        const g = sk.value / 1000 * d;
        t1.textContent = f(g);
        if (!q) { v.currentTime = g; return; }
        let j = 0; q.po.forEach((o, n) => { if (g >= o) j = n; });
        if (j === q.i) v.currentTime = Math.max(0, g - q.po[j]);
        else { clearTimeout(this._skT); this._skT = setTimeout(() => { if (this._pq !== q) return; q.i = j; q.seek = Math.max(0, g - q.po[j]); this._playPart(q); }, 250); }
      });
      sk.addEventListener('change', () => { drag = false; });
      sk.addEventListener('click', (ev) => ev.stopPropagation());
      this._pcReset = () => { pp.setAttribute('icon', 'mdi:play'); sk.value = '0'; t1.textContent = '0:00'; t2.textContent = '0:00'; };
    }

    _closeClip() {
      const P = this._player; const v = P.querySelector('video');
      try { v.pause(); } catch (e) {}
      v.removeAttribute('src'); try { v.load(); } catch (e) {}
      this._pq = null; v.onended = null;
      P.classList.remove('on');
      if (this._clipPark) { this._clipPark = false; if (!document.hidden) this._unpark(); }
      if (this._tl) { this._tl.playing = null; this._tlRender(); }
    }

    _chips(m, act) {
      if (!m.kchip) { m.kchip = document.createElement('div'); m.kchip.className = 'kc'; m.detic.appendChild(m.kchip); m.kseg = {}; }
      const C = m.kchip, S = m.kseg;
      const keys = act.map((d) => d.entity);
      const order = (m.cam.detections || []).map((x) => x.entity);
      const raf2 = (f) => requestAnimationFrame(() => requestAnimationFrame(f));
      // v3.35: nur Tiere -> gelb, sobald eine Person (o. a.) dabei ist -> rot
      // v3.54: reine KI-Kamerafahrt -> ELMO-Verlauf (Klasse cyan); Person rot, Tier gelb haben Vorrang
      const tone = () => { const v = Object.values(S); if (!v.length) return; const ki = v.every((o) => o.ki), red = !ki && v.some((o) => !o.ani && !o.ki); C.classList.toggle('cyan', ki); C.classList.toggle('red', red); C.classList.toggle('yel', !ki && !red); };
      (m.cam.detections || []).concat(act.filter((d) => d.ki)).forEach((d) => {
        if (!keys.includes(d.entity) || S[d.entity]) return;
        const el = document.createElement('span');
        el.className = 'sg';
        el.innerHTML = `<ha-icon icon="${d.icon}"></ha-icon><span>${d.ki ? d.label : String(d.label || 'Bewegung').replace(/[<>&]/g, '') + ' erkannt'}</span>`;
        const next = order.slice(order.indexOf(d.entity) + 1).map((e) => S[e]).find(Boolean);
        C.insertBefore(el, next ? next.el : null);
        const k = { el, t: [], ani: !d.ki && this._ani(d), ki: !!d.ki };
        S[d.entity] = k;
        const first = !m.kOn; m.kOn = true;
        // v3.36: Pille erscheint direkt in ihrer Farbe (gelb Tier / rot Person) – kein dunkler Zwischenschritt
        if (first) { clearTimeout(m.kHide); C.style.transition = 'none'; tone(); void C.offsetWidth; C.style.transition = ''; raf2(() => C.classList.add('show')); }
        raf2(() => el.classList.add('in'));
        const now = Date.now();
        const at = Math.max(now + (first ? 120 : 50), m.kBusy || 0);
        m.kBusy = at + 1500;
        k.t.push(setTimeout(() => {
          tone();
          Object.values(S).forEach((o) => { if (o !== k) o.el.classList.remove('open'); });
          el.classList.add('open');
        }, at - now));
        // v3.98: 'Wetter-Check' bleibt ausgefahren, bis die Kamera zurueck ist; Person/Tier klappt den Text kurz weg, danach kommt er wieder
        if (!k.ki) k.t.push(setTimeout(() => { el.classList.remove('open'); Object.values(S).forEach((o) => { if (o.ki) o.el.classList.add('open'); }); }, at - now + (Number(this._c.chip_text_s) || 4) * 1000));
      });
      const gone = Object.keys(S).filter((e) => !keys.includes(e));
      if (!gone.length) return;
      const last = gone.length === Object.keys(S).length;
      const roll = last && gone.some((e) => S[e].ki); // v3.98: erst Text einrollen, dann ausblenden
      gone.forEach((e) => {
        const k = S[e]; delete S[e];
        k.t.forEach(clearTimeout);
        if (!last) k.el.classList.remove('open', 'in'); else if (roll) k.el.classList.remove('open');
        setTimeout(() => k.el.remove(), roll ? 1000 : last ? 400 : 550);
      });
      if (!last) Object.values(S).forEach((o) => { if (o.ki) o.el.classList.add('open'); });
      if (last) {
        m.kOn = false; m.kBusy = 0;
        if (roll) { clearTimeout(m.kHide); m.kHide = setTimeout(() => C.classList.remove('show'), 600); } else C.classList.remove('show');
      } else if (C.classList.contains('red') || C.classList.contains('yel') || C.classList.contains('cyan')) tone();
    }

    // v3.99: Symbol des Wetter-Checks nach Lage VOR dem Check (Sonnenklassifikation wie ELMO), wird nur beim Einblenden gesetzt.
    // Daemmerung (Sonne unter 1 Grad, gleiche Grenze wie die Daemmerungsrunden der Wetter-Kamera): morgens Auf-, abends Untergang.
    _kiIcon() {
      const H = this._hass.states, sun = H['sun.sun'], el = sun ? parseFloat(sun.attributes.elevation) : NaN;
      if (el < 1) return sun.attributes.rising ? 'mdi:weather-sunset-up' : 'mdi:weather-sunset-down';
      const k = (H['sensor.sonnenklassifikation_heute'] || {}).state || '';
      return k === 'Sonnig' ? 'mdi:weather-sunny' : k === 'Bewölkt' ? 'mdi:weather-cloudy' : k === 'Nebel' ? 'mdi:weather-fog' : 'mdi:weather-partly-cloudy';
    }
    // Wetter-Check (v3.54, neu v3.98): solange die Himmel-Runde die Kameras schwenkt (Hof -> Giebel/Himmel, Garten -> Himmel) und zurueck.
    // Start: Ausloesung der Automation; war da jemand im Bild, wartet sie - dann erst 20 s, nachdem das Bild frei ist.
    // Ende: Rueckfahr-Befehl (Zeitstempel von button.garten_gehe_zu_startposition, gilt fuer beide Kameras) + ki_rueck_s (Std. 12 s) Fahrzeit;
    // ohne diesen Befehl (Garten im Infrarot) ki_fahrt_s (Std. 40 s) nach dem Start. Option ki_fahrt: false schaltet ab.
    _kiFahrt() {
      if (this._c.ki_fahrt === false) return false;
      const H = this._hass && this._hass.states, st = H && H[this._c.ki_fahrt_entity || 'automation.sonnen_cam_abgleich'];
      const lt = st ? Date.parse(st.attributes.last_triggered) : NaN;
      if (isNaN(lt)) return false;
      const jetzt = Date.now(), an = st.attributes.current > 0;
      const wieder = (ms) => { clearTimeout(this._kiT); this._kiT = setTimeout(() => { try { if (this._hass && this._built) this._update(); } catch (e) { /* naechstes Update */ } }, ms); };
      const pers = ['binary_sensor.reolink_trackmix_poe_person', 'binary_sensor.garten_person_2'].map((e) => H[e]).filter(Boolean);
      if (!this._kiW || this._kiW.lt !== lt) this._kiW = { lt, wartet: false, t0: lt };
      const W = this._kiW;
      if (an && pers.some((x) => x.state === 'on' && Date.parse(x.last_changed) <= lt)) { W.wartet = true; wieder(2000); return false; }
      if (W.wartet) {
        if (an && pers.some((x) => x.state === 'on') && W.t0 === lt) { wieder(2000); return false; }
        if (W.t0 === lt) W.t0 = Math.max(lt, ...pers.map((x) => Date.parse(x.last_changed))) + 20000;
      }
      if (jetzt < W.t0 - 1500 && W.wartet) { wieder(W.t0 - jetzt); return false; }
      const zb = H[this._c.ki_rueck_entity || 'button.garten_gehe_zu_startposition'], z = zb ? Date.parse(zb.state) : NaN;
      const zurueck = !isNaN(z) && z >= W.t0;
      const rest = (zurueck ? z + (Number(this._c.ki_rueck_s) || 12) * 1000 : W.t0 + (Number(this._c.ki_fahrt_s) || 40) * 1000) - jetzt;
      if (rest <= 0 || (!an && !zurueck)) return false;
      wieder(rest + 200);
      return true;
    }
    _ani(d) { return /pet|tier|animal/i.test(String(d.icon || '') + ' ' + String(d.label || '')); }

    _rel(t) {
      const m = Math.round((Date.now() - t) / 60000);
      if (m < 1) return 'gerade';
      if (m < 60) return '<span class="vr">vor </span>' + m + ' Min';
      const h = Math.round(m / 60);
      if (h < 24) return '<span class="vr">vor </span>' + h + ' Std';
      const d = Math.round(h / 24);
      return '<span class="vr">vor </span>' + d + (d === 1 ? ' Tag' : ' Tagen');
    }

    _update() {
      if (!this._hass || !this._cams) return;
      const H = this._hass;
      const sel = this._sel();
      const fs = this._c.compact ? 10 : 11;
      const ic = (i, col, s) => `<ha-icon icon="${i}" style="--mdc-icon-size:${s}px;color:${col}"></ha-icon>`;
      const lt = (H.states[this._c.snapshot_version_entity] || { attributes: {} }).attributes.last_triggered;
      const ver = lt ? new Date(lt).getTime() : 0;

      this._applyAudio(false);
      this._cams.forEach((m) => {
        const cam = m.cam;
        const isSel = cam.name === sel;
        m.layer.classList.toggle('sel', isSel);
        if (!isSel && m.bar.classList.contains('open')) this._barHide(m);
        if (this._c.live_source === 'webrtc_camera' && this._c.warm_fullscreen !== false) {
          // v3.53: HD-Vorwaermen fuers Vollbild erst nach Tippen aufs Bild (Leiste offen) und nur fuer die gewaehlte Kamera –
          // vorher lief dauerhaft ein zusaetzlicher HD-Stream (beim Start sogar fuer beide Kameras)
          const keep = isSel && !this._parked && Date.now() < (m.warmUntil || 0);
          if (keep && !m.warm) this._warm(m);
          if (!keep && m.warm) { m.warm.remove(); m.warm = null; m.warmCard = null; }
        }
        m.tile.querySelector('.n').style.fontWeight = isSel ? '600' : '400';
        const cTs = (m.cache && m.cache.ts) || 0;
        if (cam.snapshot && m.thumbVer !== ver && !m.canvas.classList.contains('on') && (!cTs || ver > cTs)) {
          m.thumbVer = ver;
          const u = `${cam.snapshot}?v=${ver}`;
          if (!cTs) m.pic.style.backgroundImage = `url(${u})`;
          else { const im = new Image(); im.onload = () => { if (!m.canvas.classList.contains('on')) m.pic.style.backgroundImage = `url(${u})`; }; im.src = u; }
        }
        if (!m.ready && m.posterVer !== ver && (cam.snapshot_hd || cam.snapshot) && (!cTs || ver > cTs)) {
          m.posterVer = ver;
          const u = `${cam.snapshot_hd || cam.snapshot}?v=${ver}`;
          if (!cTs) m.poster.style.backgroundImage = `url(${u})`;
          else { const im = new Image(); im.onload = () => { if (!m.ready) m.poster.style.backgroundImage = `url(${u})`; }; im.src = u; }
        }

        const dets = cam.detections || [];
        const hold = (d) => this._on(d.entity) || (Date.now() - this._ts(d.ts)) < 60000;
        const act = dets.filter(hold);
        m.pic.classList.toggle('det', act.length > 0);
        m.pic.classList.toggle('ani', act.length > 0 && act.every((d) => this._ani(d)));

        const st = m.tile.querySelector('.st');
        if (act.length) {
          st.innerHTML = act.map((d) => ic(d.icon, this._ani(d) ? '#ffd60a' : '#ff453a', fs + 2)).join('') +
            (act.length === 1 ? `<span style="color:${this._ani(act[0]) ? '#ffd60a' : '#ff6961'}">${act[0].label}</span>` : '');
        } else {
          const s = cam.status || {};
          const off = !H.states[cam.camera] || H.states[cam.camera].state === 'unavailable';
          st.innerHTML = ic('mdi:shield-check-outline', '#30d158', fs) +
            '<span style="color:rgba(255,255,255,.7);margin-left:-3px">ruhig</span>' +
            (this._on(s.rec) ? ic('mdi:cctv', '#ff453a', fs + 1) : '') +
            (this._on(s.patrol) ? ic('mdi:map-marker-path', '#ff453a', fs + 1) : '') +
            (this._on(s.light) ? ic('mdi:track-light', '#ffd60a', fs + 1) : '') +
            (off ? ic('mdi:wifi-off', '#8e8e93', fs + 1) : '');
        }

        const last = dets.map((d) => [d, this._ts(d.ts)]).filter((x) => x[1] > 0).sort((a, b) => b[1] - a[1])[0];
        m.tile.querySelector('.l').innerHTML = last ? `<ha-icon icon="${last[0].icon}"></ha-icon>${this._rel(last[1])}` : '';

        this._chips(m, this._kiFahrt() ? act.concat([{ entity: '__ki_fahrt', icon: this._kiIcon(), label: 'Wetter-Check', ki: true }]) : act);

        // v3.88: Haustuer-Knopf atmet rot, solange im Bild eine Person erkannt ist (Test: tuer_schimmer_test: true)
        if (m.tuerB) m.tuerB.classList.toggle('per', this._c.tuer_schimmer_test === true || act.some((d) => !this._ani(d)));
        m.btns.forEach(({ ctl, b }) => {
          const on = ctl.state_entity ? this._on(ctl.state_entity) : false;
          const icon = on || !ctl.icon_off ? ctl.icon : ctl.icon_off;
          const el = b.querySelector('ha-icon');
          if (el.getAttribute('icon') !== icon) el.setAttribute('icon', icon);
          el.style.color = on && ctl.color_on ? ctl.color_on : '#fff';
          const bg = on && ctl.color_on && !ctl.zeitplan ? this._tint(ctl.color_on, 0.24) : '';
          if (b.style.backgroundColor !== bg) b.style.backgroundColor = bg;
        });
      });
      this._zRender();
    }

    // ---------- v3.38: Aufnahme-Zeitplan (Steuer-Knopf mit zeitplan: schedule.*, optional automatik: automation.*, anwesenheit: zone.home) ----------
    // v3.40: Untermenue nur fuer berechtigte Nutzer (aufnahme_nutzer: [user_id, ...]); andere sehen nur Symbol + Ring
    _zDarf() { const L = this._c.aufnahme_nutzer; return !Array.isArray(L) || !L.length || !!(this._hass && this._hass.user && L.includes(this._hass.user.id)); }
    _zCtl(m) { return m ? (m.cam.controls || []).find((x) => x.zeitplan) : null; }
    async _zLoad(id) {
      this._zw = this._zw || {};
      const c = this._zw[id];
      if (c && (c.busy || Date.now() - c.t < 1800000)) return;
      this._zw[id] = Object.assign({}, c || {}, { busy: true });
      try {
        const L = await this._hass.callWS({ type: 'schedule/list' });
        const fn = (this._hass.states[id] || { attributes: {} }).attributes.friendly_name;
        const e = (L || []).find((x) => 'schedule.' + x.id === id || (x.name && x.name === fn));
        this._zw[id] = { t: Date.now(), d: e || null };
      } catch (er) { this._zw[id] = { t: Date.now(), d: null }; }
      this._zk = ''; this._zRender();
      if (this._tl && this._tl.open) this._tlRender();
    }
    // v3.41: Zeiten 'niemand zu Hause' (Anwesenheit = 0) eines Tages aus dem Verlauf, Minuten ab 0 Uhr
    _zAbs(d) {
      const day = new Date(d); day.setHours(0, 0, 0, 0);
      const key = day.toDateString(), today = key === new Date().toDateString();
      this._za = this._za || {};
      const c = this._za[key];
      if (c && (c.busy || Date.now() - c.t < (today ? 300000 : 86400000))) return c.iv || [];
      this._za[key] = Object.assign({}, c || {}, { busy: true });
      const ctl = (this._cams || []).map((m) => this._zCtl(m)).find(Boolean);
      const ent = (ctl && ctl.anwesenheit) || 'zone.home';
      const end = today ? new Date() : new Date(day.getTime() + 86400000);
      const weg = (v) => v === '0' || v === 'off' || v === 'not_home';
      this._hass.callWS({ type: 'history/history_during_period', start_time: day.toISOString(), end_time: end.toISOString(), entity_ids: [ent], minimal_response: true, no_attributes: true, include_start_time_state: true })
        .then((r) => {
          const L = (r && r[ent]) || [], iv = [];
          const t0 = day.getTime(), tEnd = (end.getTime() - t0) / 60000;
          L.forEach((x, i) => {
            const st = x.s !== undefined ? x.s : x.state;
            const ts = x.lu !== undefined ? x.lu * 1000 : new Date(x.last_updated || x.last_changed).getTime();
            const nx = L[i + 1], te = nx ? (nx.lu !== undefined ? nx.lu * 1000 : new Date(nx.last_updated || nx.last_changed).getTime()) : null;
            if (!weg(st)) return;
            const a = Math.max(0, (ts - t0) / 60000), e = te ? Math.min(1440, (te - t0) / 60000) : Math.min(1440, tEnd);
            if (e > a) iv.push([a, e]);
          });
          this._za[key] = { t: Date.now(), iv };
        })
        .catch(() => { this._za[key] = { t: Date.now(), iv: [] }; })
        .then(() => { this._zk = ''; this._zRender(); if (this._tl && this._tl.open) this._tlRender(); });
      return (c && c.iv) || [];
    }
    _zSeg(id, day) {
      const w = this._zw && this._zw[id] && this._zw[id].d;
      return ((w && w[ZD[day]]) || []).map((x) => [zmi(x.from), /^24/.test(x.to) ? 1440 : zmi(x.to)]);
    }
    // Zeitfenster gestern bis +7 Tage als Minuten ab heute 0 Uhr, ueber Mitternacht zusammengefasst
    _zIv(id) {
      const d = new Date().getDay(), a = [];
      for (let k = -1; k < 8; k++) this._zSeg(id, (d + k + 7) % 7).forEach(([s, e]) => a.push([s + k * 1440, e + k * 1440]));
      a.sort((x, y) => x[0] - y[0]);
      const r = [];
      a.forEach((v) => { const l = r[r.length - 1]; if (l && v[0] <= l[1]) l[1] = Math.max(l[1], v[1]); else r.push(v.slice()); });
      return r;
    }
    _zWhen(t) {
      let k = Math.floor(t / 1440), s = zhm(t - k * 1440);
      if (t > 0 && t % 1440 === 0) { k -= 1; s = '24:00'; }
      const day = (new Date().getDay() + k) % 7;
      return (k <= 0 ? '' : k === 1 ? 'morgen ' : ZW[day] + ' ') + s + ' Uhr';
    }
    _zState(ctl) {
      const H = this._hass, id = ctl.zeitplan;
      this._zLoad(id);
      const recE = ctl.state_entity || ctl.entity, rec = this._on(recE), plan = this._on(id);
      const an = H.states[ctl.anwesenheit || 'zone.home'];
      const home = !an || !(an.state === '0' || an.state === 'off' || an.state === 'not_home');
      const auto = ctl.automatik ? this._on(ctl.automatik) : true;
      const d = new Date(), now = d.getHours() * 60 + d.getMinutes() + d.getSeconds() / 60;
      const iv = this._zIv(id), cur = iv.find(([a, b]) => now >= a && now < b), nx = iv.find(([a]) => a > now);
      const ne = H.states[id] && H.states[id].attributes.next_event;
      const neT = ne ? (new Date(ne).getTime() - new Date(d).setHours(0, 0, 0, 0)) / 60000 : null;
      let sub, rp = 0;
      if (rec) rp = plan && cur ? Math.max(3, Math.min(100, (now - cur[0]) / (cur[1] - cur[0]) * 100)) : 100;
      if (rec && plan) sub = cur || neT != null ? 'läuft · Zeitplan bis ' + this._zWhen(cur ? cur[1] : Math.round(neT)) : 'läuft · Zeitplan aktiv';
      else if (rec && !home) sub = 'läuft · niemand zu Hause';
      else if (rec) sub = 'läuft · manuell eingeschaltet';
      else if (!auto) sub = 'aus · Automatik ist aus';
      else if (nx || neT != null) { const t = nx ? nx[0] : Math.round(neT), m = Math.round(t - now); sub = 'Start ' + this._zWhen(t) + (m < 1440 ? ' · in ' + zdauer(m) : ''); }
      else sub = 'aus';
      return { rec, recE, plan, home, auto, now, rp, sub };
    }
    _zBar(id, k, now, dots) {
      const S = this._zSeg(id, (new Date().getDay() + k) % 7);
      const ab = k === 0 ? this._zAbs(new Date()).map(([a, e]) => `<s style="left:${(a / 14.4).toFixed(2)}%;width:${((e - a) / 14.4).toFixed(2)}%"></s>`).join('') : '';
      return `<div class="zb">${ab}${S.map(([a, b]) => `<i${k === 0 && b <= now ? ' class="v"' : ''} style="left:${(a / 14.4).toFixed(2)}%;width:${((b - a) / 14.4).toFixed(2)}%"></i>`).join('')}${dots || ''}${k === 0 ? `<b style="left:${(now / 14.4).toFixed(2)}%"></b>` : ''}</div>`;
    }
    _zRender() {
      if (!this._hass || !this._cams || !this._zp) return;
      // Ring an allen Aufnahme-Knoepfen
      this._cams.forEach((mm) => mm.btns.forEach(({ ctl, b }) => {
        if (!ctl.zeitplan) return;
        const z = this._zState(ctl), rp = String(Math.round(z.rp));
        const pg = b.querySelector('svg .pg'), off = String(100 - Number(rp));
        if (pg && pg.getAttribute('stroke-dashoffset') !== off) pg.setAttribute('stroke-dashoffset', off);
        if (pg) { const voll = Number(rp) >= 100, da = voll ? 'none' : ''; if (pg.style.strokeDasharray !== da) pg.style.strokeDasharray = da; }
        b.classList.toggle('rr', z.rec && z.plan);
      }));
      const sel = this._sel(), ci = this._cams.findIndex((x) => x.cam.name === sel), m = this._cams[ci], ctl = this._zCtl(m);
      if (!ctl) { if (this._zk !== '-') { this._zk = '-'; this._zp.innerHTML = ''; this._zp.classList.remove('open'); } return; }
      const z = this._zState(ctl), now = z.now;
      const ax = '<div class="zax"><span>0 Uhr</span><span style="left:25%">6</span><span style="left:50%">12</span><span style="left:75%">18</span><span style="left:100%">24 Uhr</span></div>';
      const has = this._zSeg(ctl.zeitplan, new Date().getDay()).length || this._zSeg(ctl.zeitplan, (new Date().getDay() + 1) % 7).length;
      const open = !!this._zpOpen && this._zDarf();
      const key = [sel, open, z.rec, z.plan, z.home, z.auto, z.sub, Math.floor(now / 5), has].join('|');
      if (key === this._zk) return;
      this._zk = key;
      const nm = m.cam.name;
      const tg = (a) => `<ha-switch data-s="${a}" aria-label="umschalten"></ha-switch>`;
      this._zp.classList.toggle('open', open);
      if (!open) { this._zp.innerHTML = ''; return; }
      this._zp.innerHTML =
        
        `<div class="zs">
          <div class="hd"><ha-icon icon="${z.rec ? 'mdi:cctv' : 'mdi:cctv-off'}" style="color:${z.rec ? '#ff453a' : 'rgba(255,255,255,.7)'}"></ha-icon>
            <span class="tx">Aufnahme ${nm}<small>${z.sub}</small></span><button class="x" data-a="x" aria-label="schliessen"><ha-icon icon="mdi:close"></ha-icon></button></div>
          <div class="sw"><ha-icon icon="mdi:record-rec"></ha-icon><span class="tx">Aufnahme<small>${z.rec ? 'läuft' : 'aus'}</small></span>${tg('rec')}</div>
          ${ctl.automatik ? `<div class="sw"><ha-icon icon="mdi:calendar-clock"></ha-icon><span class="tx">Automatik<small>Zeitplan oder niemand zu Hause</small></span>${tg('auto')}</div>` : ''}
          ${has ? `<div class="dl"><span>Heute</span>${this._zBar(ctl.zeitplan, 0, now, '')}<span>Morgen</span>${this._zBar(ctl.zeitplan, 1, now, '')}<span></span>${ax}</div>` : ''}
          <button class="ft" data-a="e"><ha-icon icon="mdi:pencil"></ha-icon>Zeitplan bearbeiten</button>
        </div>`;
      // v3.48: Standard-Schalter von HA (ha-switch) statt eigener groesserer Schalter
      this._zp.querySelectorAll('ha-switch').forEach((w) => { w.checked = w.dataset.s === 'rec' ? z.rec : z.auto; });
    }
    _zChange(ev) {
      const w = ev.target && ev.target.closest && ev.target.closest('ha-switch[data-s]'); if (!w || !this._zDarf()) return;
      const m = this._cams.find((x) => x.cam.name === this._sel()), ctl = this._zCtl(m); if (!ctl) return;
      const e = w.dataset.s === 'rec' ? (ctl.entity || ctl.state_entity) : ctl.automatik; if (!e) return;
      this._haptic();
      this._hass.callService(e.split('.')[0] === 'automation' ? 'automation' : 'homeassistant', w.checked ? 'turn_on' : 'turn_off', { entity_id: e });
    }
    _zClick(ev) {
      const el = ev.target.closest('[data-a]'); if (!el || !this._zDarf()) return;
      const m = this._cams.find((x) => x.cam.name === this._sel()), ctl = this._zCtl(m); if (!ctl) return;
      const a = el.dataset.a;
      this._haptic();
      if (a === 't') { this._zpOpen = !this._zpOpen; this._zk = ''; this._zRender(); return; }
      if (a === 'x') { this._zpOpen = false; this._zk = ''; this._zRender(); return; }
      if (a === 'e') { this._run({ more_info: ctl.zeitplan }); return; }
      if (a === 'rec' || a === 'auto') {
        el.classList.toggle('on');
        const e = a === 'rec' ? (ctl.entity || ctl.state_entity) : ctl.automatik;
        const [dm] = e.split('.');
        this._hass.callService(dm === 'automation' ? 'automation' : 'homeassistant', 'toggle', { entity_id: e });
      }
    }
  }

  // ---------- v3.72: PTZ-Steuerkreuz im HA-Kamerafenster (Option vollbild: true; eigenes Vollbild nur noch mit vollbild: 'eigen') ----------
  // Wird wie der Haustuer-Regler der akuthinweis-card direkt hinter das Kamerabild (ha-camera-stream) im more-info-Fenster gesetzt.
  class KlcPtz extends HTMLElement {
    static findeCam(r, t) { if (!r || t > 8) return null; const f = r.querySelector && r.querySelector('ha-camera-stream'); if (f) return f; for (const e of r.querySelectorAll('*')) if (e.shadowRoot) { const x = KlcPtz.findeCam(e.shadowRoot, t + 1); if (x) return x; } return null; }
    static alle(r, t, out) { if (!r || t > 8) return out; r.querySelectorAll('klc-ptz').forEach((x) => out.push(x)); for (const e of r.querySelectorAll('*')) if (e.shadowRoot) KlcPtz.alle(e.shadowRoot, t + 1, out); return out; }
    connectedCallback() {
      if (this._r) return;
      const r = this._r = this.attachShadow({ mode: 'open' });
      r.innerHTML = `<style>
:host{display:block;position:relative;height:0;z-index:5;flex:none}
.ly{position:absolute;left:0;top:0;pointer-events:none}
.gl{background:rgba(28,28,40,.38);-webkit-backdrop-filter:blur(18px) saturate(1.3);backdrop-filter:blur(18px) saturate(1.3);border:1px solid rgba(255,255,255,.14);box-shadow:inset 0 1px 0 rgba(255,255,255,.22),0 6px 18px rgba(0,0,0,.3)}
.pad{position:absolute;width:var(--ps,120px);height:var(--ps,120px);border-radius:50%;pointer-events:auto;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
.zm button ha-icon,.zv{pointer-events:none}
.w{position:absolute;width:30%;height:30%;display:flex;align-items:center;justify-content:center;--mdc-icon-size:calc(var(--ps,120px) * .2);color:rgba(255,255,255,.9);border-radius:50%;transition:background-color .15s;pointer-events:none}
.w[data-d=u]{left:35%;top:1%}.w[data-d=d]{left:35%;bottom:1%}.w[data-d=l]{left:1%;top:35%}.w[data-d=r]{right:1%;top:35%}
.w.act{background:rgba(255,255,255,.22);color:#fff}
.c{position:absolute;left:33%;top:33%;width:34%;height:34%;border-radius:50%;background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.18);box-sizing:border-box;display:flex;align-items:center;justify-content:center;font:600 11px -apple-system,BlinkMacSystemFont,sans-serif;color:rgba(255,255,255,.75);--mdc-icon-size:calc(var(--ps,120px) * .17);transition:transform .15s,background-color .2s;pointer-events:none}
.c svg{position:absolute;inset:-3px;width:calc(100% + 6px);height:calc(100% + 6px);transform:rotate(-90deg);pointer-events:none}
.c svg circle{fill:none;stroke:#fff;stroke-width:2.5;stroke-linecap:round;stroke-dasharray:100 100;stroke-dashoffset:100}
.c.halt svg circle{transition:stroke-dashoffset .6s linear;stroke-dashoffset:0}
.c.halt{background:rgba(255,255,255,.22);color:#fff}
.c.ok{background:#30d158;border-color:#30d158;color:#fff}
.c.ok svg circle{stroke:#30d158}
.ring{position:absolute;inset:0;border-radius:50%;pointer-events:none;background:conic-gradient(from var(--a,0deg),transparent 0 315deg,rgba(255,255,255,.38) 335deg,transparent 355deg);opacity:0;transition:opacity .2s}
.pad.moving .ring{opacity:1}
.zm{position:absolute;display:flex;align-items:center;justify-content:space-between;padding:4px;pointer-events:none;background:none!important;border:0!important;box-shadow:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
.zm button{all:unset;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;pointer-events:auto;background:rgba(28,28,40,.38);-webkit-backdrop-filter:blur(18px);backdrop-filter:blur(18px);border:1px solid rgba(255,255,255,.14);opacity:.85;cursor:pointer;width:var(--zb,40px);height:var(--zb,40px);border-radius:50%;display:flex;align-items:center;justify-content:center;--mdc-icon-size:calc(var(--zb,40px) * .55);color:#fff;touch-action:none}
.zm button:active{background:rgba(255,255,255,.2)}
.tu{position:absolute;pointer-events:auto}
.zv{position:absolute;left:50%;transform:translateX(-50%);top:calc(var(--ps,120px) / 2 + var(--zb,44px) / 2 + 14px);font:11px -apple-system,BlinkMacSystemFont,sans-serif;color:rgba(255,255,255,.8);font-variant-numeric:tabular-nums;white-space:nowrap}
.pz{position:absolute;left:0;top:0;width:100%;height:100%;background:#000 center/contain no-repeat;transition:opacity .45s;pointer-events:none}
.pz.weg{opacity:0}
</style><div class="ly"><div class="pz"></div><div class="pad gl"><div class="ring"></div>${['u', 'd', 'l', 'r'].map((d) => `<div class="w" data-d="${d}"><ha-icon icon="mdi:chevron-${{ u: 'up', d: 'down', l: 'left', r: 'right' }[d]}"></ha-icon></div>`).join('')}<div class="c">${(this.ptz || {}).home ? '<ha-icon icon="mdi:home"></ha-icon><svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="16" pathLength="100"/></svg>' : 'PTZ'}</div></div>
<div class="zm"><button data-z="-1" aria-label="Zoom -"><ha-icon icon="mdi:minus"></ha-icon></button><span class="zv"></span><button data-z="1" aria-label="Zoom +"><ha-icon icon="mdi:plus"></ha-icon></button></div></div>`;
      const ptz = this.ptz || {};
      if (!ptz.zoom) r.querySelector('.zm').remove();
      if (!(ptz.auf || ptz.ab || ptz.links || ptz.rechts)) r.querySelector('.pad').remove();
      // v3.74: Haustuer-Regler der akuthinweis-card (akut-tuer) unter dem Kreuz
      if (this.tuer && customElements.get('akut-tuer')) {
        const t = document.createElement('akut-tuer'); t.hass = this.hass; t.skript = this.tuer; t.dialog = this.dialog; t.entity = this.entity;
        const box = document.createElement('div'); box.className = 'tu'; box.appendChild(t); r.querySelector('.ly').appendChild(box); this._tu = t;
      }
      // Richtung aus der Lage des Fingers zur Mitte (ganze Viertel statt kleiner Kreise – trifft immer)
      r.querySelector('.pad').addEventListener('pointerdown', (ev) => {
        ev.preventDefault(); ev.stopPropagation();
        const pr = ev.currentTarget.getBoundingClientRect(), x = ev.clientX - pr.left - pr.width / 2, y = ev.clientY - pr.top - pr.height / 2;
        // v3.95: Mitte = Home (Standardposition) – nur nach 0,6 s Halten (Ring laeuft voll), damit beim Steuern nichts ausloest
        if (Math.hypot(x, y) < pr.width * 0.19) {
          const c = r.querySelector('.c'); if (!ptz.home || !c) return;
          this._stop(true); this._haptic(); c.classList.remove('ok'); c.classList.add('halt');
          clearTimeout(this._homeT);
          const ab = () => { clearTimeout(this._homeT); c.classList.remove('halt'); window.removeEventListener('pointerup', ab); window.removeEventListener('pointercancel', ab); };
          window.addEventListener('pointerup', ab); window.addEventListener('pointercancel', ab);
          this._homeT = setTimeout(() => {
            window.removeEventListener('pointerup', ab); window.removeEventListener('pointercancel', ab);
            c.classList.remove('halt'); c.classList.add('ok');
            const dom = String(ptz.home).split('.')[0];
            this.hass.callService(dom === 'script' ? 'script' : dom, dom === 'script' ? 'turn_on' : 'press', { entity_id: ptz.home });
            try { window.dispatchEvent(new CustomEvent('haptic', { detail: 'success' })); } catch (e) {}
            setTimeout(() => c.classList.remove('ok'), 1200);
          }, 600);
          return;
        }
        const d = Math.abs(x) > Math.abs(y) ? (x > 0 ? 'r' : 'l') : (y > 0 ? 'd' : 'u');
        const e = ptz[{ u: 'auf', d: 'ab', l: 'links', r: 'rechts' }[d]]; if (!e) return;
        this._start({ d, w: r.querySelector(`.w[data-d=${d}]`) });
        // v3.74: langsamer schwenken – reolink.ptz_move mit Geschwindigkeit (ptz.speed, Standard 8 von 64), sonst normaler Knopf
        if (this.hass.services && this.hass.services.reolink && this.hass.services.reolink.ptz_move) this.hass.callService('reolink', 'ptz_move', { entity_id: e, speed: Number(this.ptz.speed) || 8 });
        else this.hass.callService('button', 'press', { entity_id: e });
      });
      r.querySelectorAll('.zm button').forEach((b) => b.addEventListener('pointerdown', (ev) => { ev.preventDefault(); ev.stopPropagation(); this._start({ z: Number(b.dataset.z) }); }));
      r.querySelectorAll('.pad,.zm').forEach((el) => { el.addEventListener('click', (ev) => ev.stopPropagation()); el.addEventListener('contextmenu', (ev) => ev.preventDefault()); });
      this._up = (ev) => { if (ev && ev.type === 'pointercancel' && this._mv && this._mv.z) return; this._stop(); }; // iOS bricht langes Druecken auf Knoepfen gern ab – beim Zoom nur Loslassen zaehlt
      ['pointerup', 'pointercancel', 'blur', 'touchend'].forEach((t) => window.addEventListener(t, this._up));
      // weg, sobald das Fenster zu ist oder eine andere Entitaet zeigt; baut HA das Bild neu, an das neue haengen
      this._chk = setInterval(() => {
        const d = this.dialog, id = d && (d.entityId ?? d._entityId);
        if (d && d.isConnected && this.cam && !this.cam.isConnected && (!id || id === this.entity)) { const nc = KlcPtz.findeCam(d.shadowRoot, 0); if (nc) { this.cam = nc; nc.after(this); return; } }
        if (!d || !d.isConnected || (this.cam && !this.cam.isConnected) || id === null || id === '' || (id && this.entity && id !== this.entity)) { this.remove(); return; }
        this._lage(); this._zTxt(); if (this._stumm) this._tonWeg(); this._pzChk();
      }, 300);
      // v3.94: Platzhalter – letztes Livebild der Karte (bzw. HD-Standbild), bis der Stream laeuft
      { const pz = r.querySelector('.pz'); let u = null; try { const ca = JSON.parse(localStorage.getItem(this.ck) || 'null'); u = ca && ca.p; } catch (e) {} u = u || this.snap;
        if (u) { pz.style.backgroundImage = `url("${u}")`; this._pzT0 = Date.now(); } else pz.remove(); }
      this._lage(); this._zTxt(); this._pzChk();
    }
    disconnectedCallback() { this._stop(true); clearInterval(this._chk); ['pointerup', 'pointercancel', 'blur', 'touchend'].forEach((t) => window.removeEventListener(t, this._up)); }
    // v3.81: HA-Knoepfe (Lautsprecher/Ton) verstecken, die unter dem Haustuer-Knopf im Bild liegen – nach Lage statt Beschriftung
    _tonWeg() {
      const tu = this._r && this._r.querySelector('.tu'); if (!tu || !this.dialog) return;
      const a = tu.getBoundingClientRect(); if (!a.width) return;
      const sel = 'ha-icon-button, ha-outlined-icon-button, ha-filled-icon-button, ha-button, mwc-icon-button, button, [role=button]';
      const geh = (r, t) => { if (!r || t > 10) return; r.querySelectorAll(sel).forEach((b) => {
          if (b.closest && b.closest('klc-ptz')) return;
          const q = b.getBoundingClientRect(); if (!q.width || q.width > 140 || q.height > 140) return;
          if (q.right > a.left - 8 && q.left < a.right + 8 && q.bottom > a.top - 8 && q.top < a.bottom + 8 && b.style.visibility !== 'hidden') b.style.visibility = 'hidden';
        });
        r.querySelectorAll('*').forEach((e) => { if (e.shadowRoot && e.localName !== 'klc-ptz') geh(e.shadowRoot, t + 1); }); };
      geh(this.dialog.shadowRoot, 0);
    }
    _pzChk() {
      const pz = this._r && this._r.querySelector('.pz'); if (!pz || pz.classList.contains('weg')) return;
      const alle = (r, t, out) => { if (!r || t > 6) return out; if (r.querySelectorAll) r.querySelectorAll('video').forEach((x) => out.push(x)); for (const e of r.querySelectorAll('*')) if (e.shadowRoot) alle(e.shadowRoot, t + 1, out); return out; };
      const laeuft = this.cam && alle(this.cam.shadowRoot, 0, alle(this.cam, 0, [])).some((v) => v.readyState >= 2 && v.currentTime > 0.2);
      const img = this.cam && alle(this.cam.shadowRoot, 0, []).length === 0; // MJPEG/Standbild statt Video: nicht ewig verdecken
      if (laeuft || Date.now() - (this._pzT0 || 0) > (img ? 4000 : 15000)) { pz.classList.add('weg'); setTimeout(() => pz.remove(), 600); }
    }
    _haptic() { try { window.dispatchEvent(new CustomEvent('haptic', { detail: 'light' })); } catch (e) {} try { if (navigator.vibrate) navigator.vibrate(12); } catch (e) {} }
    _start(o) {
      this._stop(true); this._mv = o; this._haptic();
      const pad = this._r.querySelector('.pad');
      if (o.d) {
        pad.classList.add('moving'); pad.style.setProperty('--a', ({ u: 0, r: 90, d: 180, l: 270 }[o.d] - 25) + 'deg'); o.w.classList.add('act');
        this._r.querySelector('.c').style.transform = { u: 'translateY(-5px)', d: 'translateY(5px)', l: 'translateX(-5px)', r: 'translateX(5px)' }[o.d];
        this._mvT = setTimeout(() => this._stop(), 20000); // nie endlos fahren
      } else {
        const e = this.ptz.zoom, s = this.hass.states[e]; if (!s) return;
        const a = s.attributes || {}, mn = Number(a.min) || 0, mx = Number(a.max) || 100;
        let v = Number(s.state); if (isNaN(v)) v = mn;
        const step = Math.max(Number(a.step) || 1, Math.round((mx - mn) / 25));
        const tick = () => { v = Math.min(mx, Math.max(mn, v + o.z * step)); this._zv = v; this.hass.callService('number', 'set_value', { entity_id: e, value: v }); this._zTxt(); };
        tick(); this._zT = setInterval(tick, 350); this._mvT = setTimeout(() => this._stop(), 8000); // Sicherheit
      }
    }
    _stop(silent) {
      const o = this._mv; if (!o) return; this._mv = null;
      clearTimeout(this._mvT); clearInterval(this._zT);
      if (o.d) {
        if (this.ptz.stopp) this.hass.callService('button', 'press', { entity_id: this.ptz.stopp });
        this._r.querySelector('.pad').classList.remove('moving'); o.w.classList.remove('act'); this._r.querySelector('.c').style.transform = '';
      } else setTimeout(() => { this._zv = null; }, 3000);
    }
    _zTxt() {
      const el = this._r && this._r.querySelector('.zv'); const e = this.ptz && this.ptz.zoom, s = e && this.hass && this.hass.states[e]; if (!el || !s) return;
      const mn = Number(s.attributes.min) || 0, mx = Number(s.attributes.max) || 100, v = this._zv != null ? this._zv : Number(s.state);
      el.textContent = Math.round((v - mn) / ((mx - mn) || 1) * 100) + ' %';
    }
    // v3.73: immer UNTER dem Bild – Kreuz mittig, Zoom − links / + rechts daneben, Prozent darunter.
    // Fuellt das Kamerabild die ganze Fensterhoehe (iPhone: Video mittig mit schwarzem Rand), liegt es im Rand unter dem Bild,
    // sonst (iPad/Desktop) verlaengert es das Fenster um seine Hoehe.
    _lage() {
      const cam = this.cam; if (!cam || !cam.isConnected) return;
      // v3.75: alle Videos/Bilder im Kamerabild sammeln und das groesste sichtbare nehmen (HA hat mehrere Player, teils versteckt)
      const alle = (r, t, out) => { if (!r || t > 6) return out; if (r.querySelectorAll) r.querySelectorAll('video, img').forEach((x) => out.push(x)); for (const e of r.querySelectorAll('*')) if (e.shadowRoot) alle(e.shadowRoot, t + 1, out); return out; };
      let v = null, best = 0;
      alle(cam.shadowRoot, 0, alle(cam, 0, [])).forEach((x) => { const q = x.getBoundingClientRect(); if (q.width * q.height > best) { best = q.width * q.height; v = x; } });
      const vw = v && (v.videoWidth || v.naturalWidth), vh = v && (v.videoHeight || v.naturalHeight);
      const r = (v || cam).getBoundingClientRect(); if (!r.height) return;
      const ar = vw && vh ? vw / vh : r.width / r.height, h = Math.min(r.width / ar, r.height);
      const bottom = r.top + (r.height - h) / 2 + h;
      // v3.79: Kreuz UNTER dem Bild, Haustuer UEBER dem Bild – nur wenn dort im Fenster Platz ist (iPhone, schwarzer Rand).
      // Sonst (iPad-Fenster, Bild fuellt alles) unten ins Bild: Kreuz rechts, Haustuer links. Grenze = abschneidender Behaelter
      // im zusammengesetzten Baum (auch ueber Slots – die Dialog-Flaeche liegt im Shadow von ha-dialog).
      let ct = 0, cb = window.innerHeight;
      for (let el = cam, k = 0; el && k < 40; k++) {
        el = el.assignedSlot || el.parentElement || (el.parentNode && el.parentNode.host) || null; if (!el || el === document.body || el === document.documentElement) break;
        const cs = getComputedStyle(el), q = el.getBoundingClientRect();
        if (q.height > 0 && /(hidden|auto|scroll|clip)/.test(cs.overflowY + ' ' + cs.overflow)) { ct = Math.max(ct, q.top); cb = Math.min(cb, q.bottom); }
      }
      const hatPad = !!this._r.querySelector('.pad'), ps = hatPad ? 108 : 0, zb = 44, tuH = this._tu ? 78 : 0, need = hatPad ? ps + (this.ptz.zoom ? 34 : 8) : 0;
      const oben = bottom - h, W = Math.round(r.width);
      const padUnten = !hatPad || cb - bottom - 60 >= need, tuOben = !this._tu || oben - ct - 70 >= tuH;
      this.style.height = '0px';
      const me = this.getBoundingClientRect();
      const top = Math.round(oben - me.top);
      const sig = [top, Math.round(h), W, Math.round(r.left - me.left), padUnten, tuOben].join('|'); if (sig === this._sig) return; this._sig = sig;
      const ly = this._r.querySelector('.ly'), pad = this._r.querySelector('.pad'), zm = this._r.querySelector('.zm');
      Object.assign(ly.style, { top: top + 'px', left: Math.round(r.left - me.left) + 'px', width: W + 'px', height: Math.round(h) + 'px' });
      ly.style.setProperty('--ps', ps + 'px'); ly.style.setProperty('--zb', zb + 'px');
      const pcx = padUnten ? Math.round(W / 2) : Math.round(W - ps / 2 - (zm ? zb + 40 : 14));
      const pTop = padUnten ? Math.round(h + 10) : Math.round(h - ps - (zm ? 30 : 14));
      if (pad) Object.assign(pad.style, { left: (pcx - ps / 2) + 'px', top: pTop + 'px' });
      if (zm) Object.assign(zm.style, { left: (pcx - ps / 2 - zb - 28) + 'px', top: (pTop + ps / 2 - zb / 2 - 4) + 'px', width: (ps + 2 * zb + 56) + 'px' });
      const tu = this._r.querySelector('.tu');
      if (tu) {
        const tw = tuOben ? Math.min(440, W) : Math.min(380, Math.round(W * 0.45));
        this._tu.classList.toggle('ueber', !tuOben); // dunkles Glas, wenn er im Bild liegt
        this._stumm = !tuOben; // v3.80: dann den Ton-Knopf von HA im Bild ausblenden (lag unter dem Haustuer-Knopf)
        Object.assign(tu.style, { left: (tuOben ? Math.round(W / 2 - tw / 2) : 4) + 'px', width: tw + 'px', top: (tuOben ? -tuH - 6 : Math.round(h - tuH - 6)) + 'px' });
      }
    }
  }
  if (!customElements.get('klc-ptz')) customElements.define('klc-ptz', KlcPtz);
  // v3.74: gemeinsamer Einstieg – ins(hass, entity[, cfg]) setzt Kreuz/Tuer ins gerade geoeffnete HA-Kamerafenster; true = erledigt
  window.kameraPtz = window.kameraPtz || { cfg: {}, el: null, t: null };
  window.kameraPtz.ins = function (hass, ent, cfg) {
    const c = cfg || this.cfg[ent]; if (!c || !(c.ptz || c.tuer || c.snap)) return false;
    const ha = document.querySelector('home-assistant'); let n = 0;
    clearInterval(this.t);
    this.t = setInterval(() => {
      if (++n > 50) { clearInterval(this.t); return; }
      const d = ha && ha.shadowRoot && ha.shadowRoot.querySelector('ha-more-info-dialog'), sr = d && d.shadowRoot; if (!sr) return;
      const id = d.entityId ?? d._entityId; if (id && id !== ent) return;
      const cam = KlcPtz.findeCam(sr, 0); if (!cam || !cam.isConnected) return;
      clearInterval(this.t);
      KlcPtz.alle(sr, 0, []).forEach((x) => x.remove());
      const w = document.createElement('klc-ptz');
      w.hass = hass; w.ptz = c.ptz || {}; w.tuer = c.tuer; w.snap = c.snap; w.ck = c.ck; w.dialog = d; w.entity = ent; w.cam = cam;
      this.el = w; cam.after(w);
    }, 100);
    return true;
  };

  customElements.define(TAG, KameraLiveCard);
  window.customCards = window.customCards || [];
  window.customCards.push({ type: TAG, name: 'Kamera Live Card', description: 'Hof/Garten mit Live-Kacheln aus den laufenden Streams' });
})();

// ---------- visueller Editor (29.11.2026): Felder fuer die wichtigsten Optionen, alle uebrigen unter 'Weitere Optionen' ----------
(() => {
  const TAG = "kamera-live-card", SCHEMA = [{"name": "title", "selector": {"text": {}}}, {"name": "select_entity", "selector": {"entity": {}}}, {"name": "cameras", "selector": {"object": {}}}], LBL = {"title": "Titel", "select_entity": "Auswahl-Helfer", "cameras": "Kameras"};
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
