// schnellwahl-card v4.50 (29.12.2026): Bereich „Wetter“ zeigt das Symbol des aktuellen Wetters (gleiche Quelle wie die Wetterkarte, nachts Mond) – in der Kopf-Kapsel und im Raster; wetter_symbol: fest = wie frueher
// schnellwahl-card v4.49 (29.12.2026): Kopf-Kapsel kann zu einem Bereich springen (geh)
// schnellwahl-card v4.48 (29.12.2026): Ueberschriften gehen in die Kopf-Kapsel ueber – unter der Kopfzeile blenden sie kleiner werdend aus (nur Umschalten, keine Rechnung je Scrollschritt)
// schnellwahl-card v4.47 (29.12.2026): eigene Kopf-Pille blitzt beim Oeffnen nicht mehr auf, bevor die Kopf-Kapsel sie ersetzt
// schnellwahl-card v4.46 (28.12.2026): Raster in der Kopf-Kapsel wird passend zur Kapsel aufgedeckt (kein Ruckeln); Leuchten aktiver Kacheln startet erst danach
// schnellwahl-card v4.45 (28.12.2026): auch auf dem iPhone in der Kopf-Kapsel (modus: pille, pille_pos: kopf; Raster dort 4 Spalten). Daumen-Kapsel archiviert: modus: knopf holt sie unveraendert zurueck
// schnellwahl-card v4.44 (28.12.2026): „Ganz nach oben“ im breiten Raster so hoch wie die anderen Kacheln
// schnellwahl-card v4.43 (28.12.2026): Kopf-Pille (pille_pos: kopf) sitzt in der Kopf-Kapsel (kopf-leiste.js), das Raster waechst aus der Kapsel heraus; ohne Kapsel wie bisher eigene Pille
// schnellwahl-card v4.42 (28.12.2026): Live-Werte wieder raus (live, laeuft, nutzer) – die Kopfleiste zeigt stattdessen Akuthinweise
// schnellwahl-card v4.41 (28.12.2026): Live-Werte je Bereich (live), Laufendes (laeuft) und Zugriff (nutzer) fuer die Kopfleiste (kopf-leiste.js)
// schnellwahl-card v4.40 (28.12.2026): meldet den aktuellen Bereich an die Glas-Kopfleiste (kopf-leiste.js), iPad-Pille sitzt hinter deren Kapsel
// schnellwahl-card v4.39 (19.12.2026): Sprung zur Karte, wenn ein Bereich aktiv ist – je Bereich Option ziel: '<karten-tag>' (z. B. sauger-karte-card), Template kann sie mit '|@<karten-tag>' am Ende ueberschreiben; Karte landet direkt unter der Kopfzeile. Nicht aktiv oder Karte nicht da = wie bisher zur Ueberschrift.
// schnellwahl-card v4.38 (17.12.2026): iPad-Kopf-Pille springt nach dem Neuladen nicht mehr – bleibt unsichtbar, bis ihre Lage 3 Bilder lang steht, und merkt sich die Lage fuers naechste Laden.
// schnellwahl-card v4.37 (16.12.2026): Performance – Mattglas der Daumen-Kapsel blur 18 statt 34 px (optisch gleich, weniger GPU-Last auf dem iPad).
// schnellwahl-card v4.36 (14.12.2026): Option sprung_effekt: aus – kein Unterstrich/Faerben nach dem Sprung (iPhone-Dashboard).
// schnellwahl-card v4.35 (13.12.2026): Kopf-Pille sitzt fest wie die Personen-Badges – Position wird einmal gemessen und gemerkt (nur bei Groessen-/Drehwechsel neu), springt beim Scrollen nicht mehr.
// schnellwahl-card v4.34 (13.12.2026): Unterstrich faehrt nach dem Halten nach links wieder ein (statt ausblenden); Strich, Text- und Symbolfaerbung laufen gleich lang (~3,2 s).
// schnellwahl-card v4.33 (13.12.2026): Fix – Ueberschrift wurde nicht orange (Theme setzt Farbe fest); jetzt per Inline-Stil !important mit weichem Uebergang.
// schnellwahl-card v4.32 (13.12.2026): Sprung-Effekt jetzt A + D: Ueberschrift kurz orange, Symbol springt kurz gross auf und wird orange (keine Buchstaben-Welle mehr), dazu der Unterstrich.
// schnellwahl-card v4.31 (13.12.2026): Kopf-Pille deutlich deckender (lesbar beim Scrollen, ohne Kante); nach dem Sprung: Buchstaben-Welle + Schrift/Symbol kurz orange (Effekt A+C), dazu weiter der Unterstrich.
// schnellwahl-card v4.30 (13.12.2026): oranger Schein hinter der Ueberschrift wieder entfernt – nach dem Sprung nur der orange Unterstrich.
// schnellwahl-card v4.29 (13.12.2026): oranger Schein nur von Symbol bis Ende der Ueberschrift (gleiche Breite wie der Unterstrich).
// schnellwahl-card v4.28 (13.12.2026): oranger Schein reicht ueber die komplette Ueberschriftenzeile bis rechts (inkl. Infos), weich auslaufend.
// schnellwahl-card v4.27 (13.12.2026): Auswahl-Strich ueberschneidet die Statuszeile nicht mehr (bei leuchtenden Kacheln tiefer, breite Kacheln etwas hoeher).
// schnellwahl-card v4.26 (13.12.2026): aktueller Bereich = die zuletzt unter die Kopfzeile geschobene Ueberschrift (groesster top <= Grenze) statt hoechster Index – wichtig bei mehreren Spalten (iPad: Energie, Licht, Rollos rechts).
// schnellwahl-card v4.25 (13.12.2026): Fix – Glow-Timer ueberschrieb die Sperre nach dem Sprung, Bereichsanzeige blieb haengen (jetzt eigener Timer); Kopf-Pille sitzt links direkt hinter den Ansichts-Symbolen (automatisch gemessen, sonst pille_left), matt ohne Glaskante und ohne Trennstrich.
// schnellwahl-card v4.24 (13.12.2026): Glow nach dem Sprung nicht mehr auf der Schrift (bleibt weiss), sondern als weicher, unscharfer oranger Schein hinter Symbol+Ueberschrift.
// schnellwahl-card v4.23 (13.12.2026): Option pille_pos: kopf (iPad) – Pille sitzt fest in der HA-Kopfzeile rechts neben den Personen (pille_x = Abstand zur Mitte, Standard 70 px) mit feinem Trennstrich, immer sichtbar; Raster klappt direkt unter der Kopfzeile in 2 Reihen x 7 auf.
// schnellwahl-card v4.22 (13.12.2026): Unterstrich naeher an der Ueberschrift; dezenter oranger Glow auf Symbol+Text wieder drin; beides steht ca. 5 s.
// schnellwahl-card v4.21 (13.12.2026): nach dem Sprung nur noch der orange Unterstrich (kein Glow mehr); Strich reicht ueber Symbol UND Ueberschrift (Breite aus allen sichtbaren Teilen der Titelzeile).
// schnellwahl-card v4.20 (13.12.2026): nach dem Sprung zusaetzlich ein Unterstrich in Glow-Farbe, der sich unter Symbol+Ueberschrift aufzieht und wieder ausblendet.
// schnellwahl-card v4.19 (13.12.2026): Option scrollleiste: aus – blendet die Scrollleiste der Seite aus (Fenster + Scroll-Container); Glow nach dem Sprung laenger (3 s) und farbig (Option glow_farbe, Standard Martins Orange).
// schnellwahl-card v4.18 (13.12.2026): Schiene scrollt nicht mehr (Kacheln passen sich der Hoehe an, keine Scrollanzeige); Glow nach dem Sprung kraeftiger, Ziel = Ueberschrift+Symbol (.content), Start erst wenn Seite UND Scroller stehen.
// schnellwahl-card v4.17 (13.12.2026): nach dem Sprung leuchten Ueberschrift und Symbol des Ziels einmal kurz hell auf (weisser Glow, nur Text+Icon); Raster/Schiene ohne sichtbare Scrollleiste.
// schnellwahl-card v4.16 (13.12.2026): neue Option raster: schiene (iPad) – Tipp auf die Daumen-Kapsel laesst eine senkrechte Schiene mit allen Bereichen vom rechten Rand einfahren; Kapsel blendet waehrenddessen aus.
// schnellwahl-card v4.15 (13.12.2026): eigene Symbole svg:NAME (/local/icons/NAME.svg, wie multimedia-card); Template kann das Symbol mitliefern ('farbe|Text|svg:oled-tv-3'); '&' im Namen wird nicht mehr verschluckt.
// schnellwahl-card v4.14 (13.12.2026): aktueller Bereich im Raster nur noch als kleiner Strich unten (nicht mehr grau unterlegt); weitere Farben (cyan, mint, grau, eis, violett).
// schnellwahl-card v4.13 (13.12.2026): aktive Kacheln ruhiger – Symbol bewegt sich nicht mehr, dafuer feiner Rahmen mit sanft atmendem Glow (3 s); Template kann die Farbe mitliefern ('rot|Text').
// schnellwahl-card v4.12 (13.12.2026): laufende Bereiche im Raster hervorgehoben – Option je Bereich aktiv (Template, Text = Status, leer = aus), farbe, animation (flamme/trommel/puls); Kachel mit Farbschein, nur das Symbol bewegt sich (laeuft nur bei offenem Raster).
// schnellwahl-card v4.11 (03.12.2026): Kapsel etwas aufgehellt.
// schnellwahl-card v4.10 (03.12.2026): Kapsel hebt sich etwas mehr ab – dichteres Mattglas, tieferer Schatten.
// schnellwahl-card v4.9 (03.12.2026): Kapsel und Raster in Matt – Milchglas ohne Rand und Lichtkante, nur weicher Schatten.
// schnellwahl-card v4.8 (03.12.2026): Ziehen auf der Kapsel wieder entfernt (nur Tippen).
// schnellwahl-card v4.7 (03.12.2026): Kapsel faded weich aus (1,1 s) und gleitet dabei in den Rand; Ausblenden beginnt erst, wenn das Dashboard steht.
// schnellwahl-card v4.6 (03.12.2026): Daumen auf der Rand-Kapsel hoch/runter ziehen springt live durch die Bereiche (wie A–Z-Index in Kontakten), mit Namensblase und Vibrations-Tick; Tippen oeffnet weiter das Raster.
// schnellwahl-card v4.5 (03.12.2026): Knopf als Rand-Kapsel (Liquid Glass, halb im rechten Rand), blendet zuegig aus und ist danach nicht mehr tippbar.
// schnellwahl-card v4.4 (03.12.2026): Knopf als Kachel – Symbol oben, Bereichsname darunter; Breite richtet sich nach dem laengsten Namen (nichts abgeschnitten).
// schnellwahl-card v4.3 (03.12.2026): Bereichsname klein mittig unter dem Knopf (lange Namen etwas kleiner).
// schnellwahl-card v4.2 (03.12.2026): Bereichsname am Knopf dezenter – 10,5 px, halbtransparent, ohne Hintergrund.
// schnellwahl-card v4.1 (03.12.2026): Knopf rechts mittig mit Bereichsname daneben und Bereichssymbol im Knopf; neuer Modus pille (Pille oben zeigt Bereich, Tipp oeffnet Raster); modus 'knopf pille' zeigt beides zum Testen.
// schnellwahl-card v4.0 (03.12.2026): neuer Modus 'knopf' (modus: knopf) – dezenter runder Knopf unten rechts, gleiche Ein-/Ausblend-Regeln wie die Leiste; Tipp oeffnet Raster aller Bereiche (nur Tippen, kein Wischen). Ohne modus bleibt die Pille oben.
// schnellwahl-card v3.8 (03.12.2026): Auswahl-Pille gleitet fluessig – Position per GPU-transform statt left, weichere iOS-Kurve ohne Ueberschwingen.
// schnellwahl-card v3.7 (03.12.2026): noch fluessiger – Randverlauf-Maske entfernt (iOS maskierte die laufende Spur jedes Bild neu), Finger wird ohne Bild-Verzoegerung verfolgt.
// schnellwahl-card v3.6 (03.12.2026): smootherer Lauf – Reiter-Positionen nur einmal pro Geste gemessen (kein Layout pro Bild), laengerer iOS-Auslauf.
// schnellwahl-card v3.5 (03.12.2026): Diagnose entfernt; wird das Nachlaufen der Seite per Finger gestoppt, bleibt die Leiste sofort voll sichtbar und greifbar (iOS gibt diese erste Beruehrung nicht an das Dashboard weiter).
// schnellwahl-card v3.3 (03.12.2026): fluessiges Wischen (Reiter laufen per GPU-transform statt scrollLeft, Bewegung pro Bild, iOS-Schwung mit Gummiband) und kurze Vibration je Bereich beim Wischen.
// schnellwahl-card v3.2 (03.12.2026): Daumen-Tipps zaehlen bis 22 px Bewegung (vorher 8 px), senkrechtes Wischen auf der Leiste scrollt wieder die Seite; Diagnose entfernt.
// schnellwahl-card v3.0 (02.12.2026): reagiert sofort, auch waehrend das Dashboard noch nachlaeuft – Tippen/Wischen werden selbst ausgewertet; Wischflaeche oben wieder 40 px.
// schnellwahl-card v2.9 (02.12.2026): Wischflaeche oben bis ganz an den Bildschirmrand (ueber die ganze Kopfzeile), solange die Leiste sichtbar ist.
// schnellwahl-card v2.8 (02.12.2026): Wischflaeche oben weiter vergroessert – 64 px ueber der Pille (reicht bis in die Kopfzeile).
// schnellwahl-card v2.7 (02.12.2026): Wischflaeche nach oben vergroessert – bei sichtbarer Leiste reagiert sie 40 px ueber der Pille (vorher 14 px).
// schnellwahl-card v2.6 (30.11.2026): Wischen klappt beim ersten Mal – Wischflaeche unten 30 px unter die Pille, Leiste bleibt nach dem Ausfaden noch 4 s greifbar (vorher nach 1,7 s nicht mehr beruehrbar).
// schnellwahl-card v2.5 (30.11.2026): groessere Wisch- und Tippflaeche – Reiterleiste reagiert 14 px ueber und unter der Pille.
// schnellwahl-card v2.4 (30.11.2026): Wischen links/rechts zuverlaessig – Leiste bleibt offen solange/3 s nachdem der Finger darauf ist, ist waehrend des Ausfadens noch tippbar, Reiter-Leiste springt nicht mehr gegen den Finger zurueck.
// schnellwahl-card v2.3 (29.11.2026): visueller Editor (wichtigste Felder + Weitere Optionen).
// schnellwahl-card v2.2 (29.11.2026): Pille im Stil der Theme-Karten (Kartenhintergrund, Rand, Milchglas) mit feiner Lichtkante oben; Linse dezent grau statt Glas.
// v2.1 (29.11.2026): Liquid Glass wie iOS 26 – klares Glas mit Lichtkante und Glanz, aktiver Reiter mit gleitender Glas-Linse (weisser Text), Home orange wenn oben.
// v2.0 (29.11.2026): Tipp auf Home blendet die Leiste sofort aus (bleibt weg, bis oben erreicht ist).
// v1.9 (29.11.2026): nur fuer den Benutzer sichtbare Bereiche als Reiter; Sichtbarkeit wird bei jedem Einblenden neu geprueft.
// v1.8 (29.11.2026): Option kopf_abstand (Abstand Szenen-Chips -> erste Ueberschrift).
// v1.7 (29.11.2026): blendet schon nach 1 s ohne Scrollen aus, dafuer weich ausgefadet (0,7 s, ohne Bewegung).
// v1.6 (29.11.2026): groessere Tippflaechen (Reiter 34 px hoch mit Rueckmeldung), Pille rund, 42 px; nach 1,5 s weg, schneller ausgeblendet.
// v1.5 (29.11.2026): Leiste im eigenen Element (kein Abstand mehr zwischen Szenen-Chips und Aktuell), Ein-/Ausblenden wie Kamera-Menue, nach 2 s ohne Scrollen weg.
// v1.4 (29.11.2026): Pille grauer (Apple-Grau 62 %), blendet nach 3 s ohne Scrollen aus (Option ausblenden: Sekunden).
// v1.3 (29.11.2026): Leiste nimmt oben keinen Platz mehr ein; erscheint erst, wenn beim Scrollen die Szenen-Chips weg sind,
//   als schwebende Pille mittig unter der Kopfzeile (blendet sanft ein/aus).
// v1.2 (29.11.2026): angedockt direkt am oberen Rand (nur Sicherheitsabstand iPhone/iPad), nicht mehr unter der Kopfzeile.
// v1.1 (29.11.2026): angedockt transparenter (42 % statt 72 % Hintergrund, weniger Unschaerfe).
// v1.0 (29.11.2026): Schnellwahl als Textreiter (Konzept: Mockup "Schnellwahl", Variante B).
// Home-Symbol links springt ganz nach oben, Reiter springen zur jeweiligen Ueberschrift; der aktuelle Bereich
// bekommt eine orange Linie. Die Leiste dockt beim Scrollen unter der Kopfzeile an und bleibt immer sichtbar.
// Gedacht fuer den Kopfbereich der Ansicht (view header card), funktioniert aber auch als normale Karte.
// Konfiguration:
//   bereiche: [{ name: 'Energie', heading: 'Energie' | icon: 'mdi:home-lightning-bolt' }, ...]
//             ohne Angabe: alle Ueberschriften der Ansicht mit Text
//   kopf_abstand: Abstand unter den Szenen-Chips in px (z. B. -28 holt die erste Ueberschrift naeher heran)
//   je Bereich optional: aktiv: '{{ Template }}' (Ergebnis = Statuszeile, leer/false/off = nicht aktiv; 'rot|Text' setzt die Farbe), farbe: orange|blau|lila|gruen|rot|gelb|tuerkis|braun|weiss|cyan|mint|grau|eis|violett
//   je Bereich optional: ziel: 'sauger-karte-card' (Karten-Tag ohne custom:) – bei aktivem Bereich Sprung direkt zu dieser Karte; Template-Ende '|@tag' ueberschreibt
//   abstand:  zusaetzlicher Abstand in px unter der Leiste beim Springen (Standard 8)
(() => {
  const TAG = 'schnellwahl-card';
  if (customElements.get(TAG)) return;

  const CSS = `
    :host { display:block; }
    /* v2.2: Stil wie die Karten im Theme (Kartenhintergrund, Rand, Milchglas) plus feine Lichtkante oben */
    .bar { position:fixed; top:0; left:50%; height:44px; display:flex; align-items:center; gap:2px; box-sizing:border-box; padding:0 5px; z-index:9; touch-action:pan-y;
      border-radius:999px; background:var(--ha-card-background, var(--card-background-color, rgba(28,28,40,.72)));
      border:var(--ha-card-border-width, 1px) solid var(--ha-card-border-color, rgba(255,255,255,.12));
      -webkit-backdrop-filter:var(--ha-card-backdrop-filter, blur(20px) saturate(1.3)); backdrop-filter:var(--ha-card-backdrop-filter, blur(20px) saturate(1.3));
      box-shadow:inset 0 1px 0 rgba(255,255,255,.26), 0 8px 24px rgba(0,0,0,.28);
      opacity:0; pointer-events:none; transform:translate(-50%,-6px); transition:opacity .3s, transform .3s; will-change:opacity, transform; }
    .bar.show.idle.weg { transition:opacity .15s, visibility 0s linear .15s; }
    .bar.show.idle { transform:translate(-50%,0); transition:opacity .7s ease-out, visibility 0s linear 4.7s; /* v2.6: nach dem Ausfaden noch 4 s greifbar (Wischen holt sie zurueck) */ visibility:hidden; pointer-events:auto; } /* v2.4: waehrend des Ausfadens noch tippbar */ /* v1.7: nach kurzer Pause sanft ausfaden, ohne Bewegung */
    .bar.show:not(.idle) { opacity:1; pointer-events:auto; transform:translate(-50%,0); visibility:visible; }
    @media (prefers-reduced-motion: reduce) { .bar { transition:opacity .2s; } .lens { transition:none !important; } }
    .home { flex:none; position:relative; z-index:2; width:34px; height:34px; border:0; border-radius:50%; background:none; color:rgba(255,255,255,.75); display:flex; align-items:center; justify-content:center; cursor:pointer; padding:0; transition:color .3s, transform .15s; }
    .home ha-icon { --mdc-icon-size:19px; display:flex; }
    .home.on { color:#f56300; }
    .row { position:relative; flex:0 1 auto; touch-action:pan-y; /* v3.2: senkrecht scrollt die Seite weiter, waagrecht + Tippen wertet die Karte selbst aus */ min-width:0; display:flex; overflow:hidden; align-items:center; /* v3.3: kein natives Scrollen mehr, Reiter laufen auf einer GPU-Spur (transform) */
      --pt:14px; padding:var(--pt) 2px 30px; margin:calc(-1 * var(--pt)) 0 -30px; height:calc(100% + var(--pt) + 30px); box-sizing:border-box; /* v2.7: obere Wischflaeche ueber --pt */ /* v2.6: unten 30 px statt 14 px */ /* v2.5: Wisch-/Tippflaeche 14 px ueber und unter die Pille hinaus */ /* v3.7: Randverlauf (mask) entfernt – bremste den Lauf auf iOS */ }
    .bar.show:not(.idle) .row { --pt:40px; } /* v3.0: wieder 40 px */ /* v2.7: sichtbar -> Wischflaeche 40 px nach oben (Daumen landet oft ueber der Pille); unsichtbar bleibt 14 px, damit die Kopfzeile bedienbar bleibt */
    .trk { position:relative; display:flex; align-items:center; height:100%; flex:none; will-change:transform; transform:translate3d(0,0,0); -webkit-backface-visibility:hidden; backface-visibility:hidden; contain:layout style; }
    .lens { position:absolute; z-index:1; top:5px; left:0; width:0; height:34px; border-radius:17px; opacity:0; pointer-events:none;
      will-change:transform, width; transition:transform .42s cubic-bezier(.32,.72,0,1), width .42s cubic-bezier(.32,.72,0,1), opacity .25s; /* v3.8: Position per GPU-transform statt left, iOS-Kurve ohne Ueberschwingen */
      background:rgba(118,118,128,.28); box-shadow:inset 0 1px 0 rgba(255,255,255,.18); }
    .row button { position:relative; z-index:2; flex:none; height:34px; font:inherit; font-size:13.5px; font-weight:500; border:0; background:none; padding:0 13px; border-radius:17px; cursor:pointer; color:rgba(255,255,255,.78);
      transition:color .3s, transform .15s; white-space:nowrap; }
    .row button:active, .home:active { transform:scale(.94); }
    .row button[hidden] { display:none; }
    .row button.on { color:#fff; }
    button { -webkit-tap-highlight-color:transparent; }
    /* v4.1: Modus knopf / pille – Knopf rechts mittig (Daumen), Pille oben mittig; beide oeffnen ein Raster aller Bereiche (nur Tippen) */
    .bar.aus { display:none !important; }
    .glas { background:var(--ha-card-background, var(--card-background-color, rgba(28,28,40,.72))); border:var(--ha-card-border-width, 1px) solid var(--ha-card-border-color, rgba(255,255,255,.12));
      -webkit-backdrop-filter:var(--ha-card-backdrop-filter, blur(20px) saturate(1.3)); backdrop-filter:var(--ha-card-backdrop-filter, blur(20px) saturate(1.3));
      box-shadow:inset 0 1px 0 rgba(255,255,255,.22), 0 8px 24px rgba(0,0,0,.32); }
    .fx { opacity:0; pointer-events:none; transition:opacity .3s, transform .3s cubic-bezier(.32,.72,0,1); }
    .fx.show:not(.idle), .fx.offen { opacity:1; pointer-events:auto; visibility:visible; }
    .fx.show.idle:not(.offen) { transition:opacity .7s ease-out, transform .3s, visibility 0s linear 4.7s; visibility:hidden; pointer-events:auto; }
    .fx.show.idle.weg { transition:opacity .15s, visibility 0s linear .15s; }
    /* v4.5: Rand-Kapsel – schmal, halb in den rechten Rand geschoben, Liquid Glass; Name bricht um statt abgeschnitten */
    .knopf { position:fixed; right:-16px; top:calc(50% - 38px); z-index:9; width:64px; min-height:76px; padding:8px 16px 8px 4px; border-radius:24px; box-sizing:border-box; cursor:pointer;
      display:flex; flex-direction:column; align-items:center; justify-content:center; gap:3px; font:inherit; color:rgba(255,255,255,.88); transform:translateX(14px);
      background:rgba(48,46,66,.58); border:0; /* v4.11: etwas heller */ /* v4.10: Matt, etwas dichter und mit tieferem Schatten – hebt sich ab, Werte darunter scheinen nicht mehr durch */
      -webkit-backdrop-filter:blur(18px) saturate(1.5); backdrop-filter:blur(18px) saturate(1.5); box-shadow:0 12px 34px rgba(0,0,0,.45), 0 2px 8px rgba(0,0,0,.25); }
    .knopf.show { transform:none; }
    .knopf ha-icon { --mdc-icon-size:19px; display:flex; }
    .knopf .kt { width:42px; font-size:9px; font-weight:600; line-height:10.5px; text-align:center; color:rgba(255,255,255,.7); -webkit-hyphens:auto; hyphens:auto; overflow-wrap:break-word; transition:color .6s; }
    .knopf.neu .kt { color:#fff; }
    .knopf::before { content:''; position:absolute; inset:-14px 0 -14px -16px; border-radius:28px; } /* groessere Tippflaeche */
    .knopf:active { transform:translateX(-2px) scale(.97); }
    /* zuegig weg und dann wirklich nicht mehr im Weg (keine unsichtbare Nachlaufzeit) */
    .knopf.fx.show.idle:not(.offen) { opacity:0; transform:translateX(14px); transition:opacity 1.1s cubic-bezier(.4,0,.6,1), transform 1.1s cubic-bezier(.4,0,.6,1), visibility 0s linear 1.1s; visibility:hidden; pointer-events:auto; } /* v4.7: weiches Ausfaden, gleitet dabei sanft in den Rand; waehrend des Fadens noch tippbar */
    .pa { position:fixed; top:0; left:50%; z-index:9; height:38px; display:flex; align-items:center; gap:6px; padding:0 10px 0 5px; border-radius:999px; cursor:pointer; box-sizing:border-box;
      font:inherit; font-size:14px; font-weight:600; color:rgba(255,255,255,.9); transform:translate(-50%,-6px); }
    .pa.show { transform:translate(-50%,0); }
    /* v4.23: Pille in der Kopfzeile (pille_pos: kopf) */
    .pa.kopf, .pa.kopf.show, .pa.kopf.fx { opacity:1 !important; visibility:visible !important; pointer-events:auto !important; transform:none !important; height:34px; font-size:13px; z-index:11; }
    .pa.kopf:active { transform:scale(.96) !important; }
    .pa.kopf { border:0 !important; background:rgba(30,30,46,.9) !important; -webkit-backdrop-filter:blur(18px) saturate(1.3) !important; backdrop-filter:blur(18px) saturate(1.3) !important; box-shadow:0 4px 16px rgba(0,0,0,.35) !important; }
    .pa.kopf .pi { background:transparent; }
    .pa.kopf.warte { opacity:0 !important; pointer-events:none !important; transition:none !important; } /* v4.38: erst zeigen, wenn die Lage steht */
    .pa.inkl { display:none !important; } .dim.inkl { background:none; } /* v4.43 */
    .raster.inkl.glas { background:none; -webkit-backdrop-filter:none; backdrop-filter:none; box-shadow:none; border-radius:0 0 28px 28px; padding:4px 10px 12px; width:min(660px, calc(100vw - 24px)); transition:opacity .15s; } .raster.inkl.oben, .raster.inkl.oben.offen { transform:translateX(-50%); }  .raster.inkl.offen { transition:opacity .2s; } .raster.inkl:not(.steht) button.akt { animation-play-state:paused; } .raster.inkl { will-change:clip-path, opacity; }
    @media (max-width:639px) { .raster.inkl.breit { grid-template-columns:repeat(4, minmax(0,1fr)); gap:6px; } .raster.inkl.breit button, .raster.inkl.breit .ob { height:62px; } }
    .raster.breit { grid-template-columns:repeat(7, minmax(0,1fr)); width:min(780px, calc(100vw - 24px)); }
    .raster.breit button { height:68px; font-size:10.5px; }
    .raster button.akt.on::after { bottom:3px; height:2px; } /* v4.27: Strich unter der Statuszeile */
    .raster button.akt.on { padding-bottom:9px; }
    .raster.breit .ob { grid-column:auto; height:68px; flex-direction:column; gap:5px; }
    .pa .pi { width:28px; height:28px; border-radius:50%; display:flex; align-items:center; justify-content:center; background:rgba(118,118,128,.26); }
    .pa .pi ha-icon { --mdc-icon-size:17px; display:flex; color:rgba(255,255,255,.85); }
    .pa .pv ha-icon { --mdc-icon-size:18px; display:flex; color:rgba(255,255,255,.55); transition:transform .25s; }
    .pa.offen .pv ha-icon { transform:rotate(180deg); }
    .pa::before { content:''; position:absolute; inset:-24px -34px -20px; } /* grosse Tippflaeche */
    .pa:active { transform:translate(-50%,0) scale(.96); }
    .dim { position:fixed; inset:0; z-index:9; background:rgba(0,0,0,.32); opacity:0; pointer-events:none; transition:opacity .25s; }
    .dim.offen { opacity:1; pointer-events:auto; }
    .raster { position:fixed; z-index:10; width:min(360px, calc(100vw - 24px)); max-height:78vh; overflow-y:auto; box-sizing:border-box; padding:10px; border-radius:26px;
      display:grid; grid-template-columns:repeat(3, minmax(0,1fr)); gap:8px; -webkit-backdrop-filter:blur(28px) saturate(1.4); backdrop-filter:blur(28px) saturate(1.4);
      box-shadow:inset 0 1px 0 rgba(255,255,255,.2), 0 20px 50px rgba(0,0,0,.5); opacity:0; pointer-events:none; transition:opacity .2s, transform .32s cubic-bezier(.32,.72,0,1); }
    .raster.rechts { right:60px; top:50%; transform:translate(10px,-50%) scale(.96); transform-origin:right center; }
    .raster.rechts.offen { transform:translate(0,-50%); }
    .raster.oben { left:50%; transform:translate(-50%,-10px) scale(.96); transform-origin:top center; }
    .raster.oben.offen { transform:translate(-50%,0); }
    .raster.offen { opacity:1; pointer-events:auto; }
    .raster.glas { background:rgba(30,30,44,.62); border:0; -webkit-backdrop-filter:blur(30px) saturate(1.6); backdrop-filter:blur(30px) saturate(1.6); box-shadow:0 18px 44px rgba(0,0,0,.42); }
    .raster.rechts { width:min(360px, calc(100vw - 72px)); } /* neben dem Knopf, auch auf dem iPhone */
    /* v4.16: raster: schiene – senkrechte Schiene am rechten Rand (iPad), faehrt ein */
    .raster.schiene, .raster.schiene.rechts { right:8px; left:auto; top:calc(var(--sw-top, 70px)) !important; bottom:14px; width:84px; max-height:none; padding:6px; gap:5px; border-radius:22px;
      grid-template-columns:1fr; grid-auto-rows:minmax(0,1fr); transform:translateX(110px); transform-origin:right center; overflow:hidden; }
    .raster.schiene.offen { transform:none; }
    .raster.schiene button { height:auto; min-height:0; font-size:9px; gap:2px; padding:3px 2px; border-radius:14px; }
    .raster.schiene button ha-icon { --mdc-icon-size:20px; }
    .raster.schiene button .st { font-size:7.5px; }
    .raster.schiene .ob { grid-column:auto; height:auto; flex-direction:column; font-size:0; gap:0; }
    .raster.schiene .ob ha-icon { --mdc-icon-size:18px; }
    .raster.schiene button.on::after { bottom:3px; }
    .knopf.sch.offen { opacity:0; pointer-events:none; transform:translateX(20px); }
    .raster { scrollbar-width:none; } .raster::-webkit-scrollbar { display:none; } /* v4.17 */
    .raster button { border:0; font:inherit; font-size:11px; /* v4.4: lange Namen passen auch neben der Kachel */ font-weight:500; color:rgba(255,255,255,.85); background:rgba(118,118,128,.16); border-radius:16px; height:66px; padding:4px;
      display:flex; flex-direction:column; align-items:center; justify-content:center; gap:5px; cursor:pointer; transition:transform .12s, background .2s; text-align:center; line-height:1.15; }
    .raster button ha-icon { --mdc-icon-size:22px; color:rgba(255,255,255,.72); display:flex; }
    .raster button:active { transform:scale(.94); }
    .raster button { position:relative; }
    .raster button.on::after { content:''; position:absolute; bottom:6px; left:38%; right:38%; height:2px; border-radius:2px; background:rgba(255,255,255,.75); } /* v4.14: aktueller Bereich = kleiner Strich */
    .raster button.ob.on::after { display:none; }
    .raster button[hidden] { display:none; }
    /* v4.13: aktive Bereiche – Farbschein, farbiges Symbol, Statuszeile, Rahmen mit atmendem Glow (Symbol bleibt ruhig) */
    .raster button.akt { background:linear-gradient(135deg, rgba(var(--c),.26), rgba(var(--c),.08)); color:#fff; gap:3px; box-shadow:inset 0 0 0 1px rgba(var(--c),.6), 0 0 12px rgba(var(--c),.35); animation:sw-glow 3s ease-in-out infinite; }
    .raster button.akt ha-icon { color:rgb(var(--c)); }
    .raster button .st { display:none; font-size:9px; font-weight:600; line-height:1; color:rgb(var(--c)); white-space:nowrap; max-width:100%; overflow:hidden; text-overflow:ellipsis; }
    .raster button.akt .st:not(:empty) { display:block; }
    .raster:not(.offen) button.akt { animation-play-state:paused; }
    @keyframes sw-glow { 0%,100% { box-shadow:inset 0 0 0 1px rgba(var(--c),.45), 0 0 6px rgba(var(--c),.18); } 50% { box-shadow:inset 0 0 0 1px rgba(var(--c),.75), 0 0 16px rgba(var(--c),.45); } }
    .raster .ob { grid-column:1/-1; height:42px; flex-direction:row; gap:8px; background:rgba(118,118,128,.1); }
  `;

  // Elemente auch durch Shadow-DOMs hindurch finden
  const deepAll = (root, tag, out = []) => {
    const walk = (n) => {
      if (!n) return;
      if (n.nodeType === 1 && n.tagName === tag) out.push(n);
      if (n.shadowRoot) walk(n.shadowRoot);
      for (const c of n.children || []) walk(c);
    };
    walk(root); return out;
  };
  // v4.15: Symbol setzen – mdi:/phu:/mein: ueber ha-icon, svg:NAME als Maske aus /local/icons/NAME.svg (folgt der Textfarbe)
  const setIco = (el, icon) => { if (!el) return; icon = String(icon || ''); if (el.dataset.ico === icon) return; el.dataset.ico = icon;
    if (icon.startsWith('svg:')) { const u = `url(/local/icons/${icon.slice(4).replace(/[^\w-]/g, '')}.svg) center/contain no-repeat`; el.removeAttribute('icon');
      el.style.cssText = `display:inline-block;flex:none;width:var(--mdc-icon-size,24px);height:var(--mdc-icon-size,24px);background:currentColor;-webkit-mask:${u};mask:${u};`; }
    else { el.style.cssText = ''; el.setAttribute('icon', icon); } };
  // v4.50: Symbol zum aktuellen Wetter (MDI-Zuordnung wie wetter-karte-card), null = unbekannt -> festes Symbol
  const WX = { 'clear-night': 'night', cloudy: 'cloudy', fog: 'fog', hail: 'hail', lightning: 'lightning', 'lightning-rainy': 'lightning-rainy', partlycloudy: 'partly-cloudy', pouring: 'pouring', rainy: 'rainy', snowy: 'snowy', 'snowy-rainy': 'snowy-rainy', sunny: 'sunny', windy: 'windy', 'windy-variant': 'windy-variant' };
  const wxSymbol = (h) => { const w = h && h.states && h.states['weather.weather_fusion_ai_elm'], c = w && WX[w.state]; if (!c) return null; const s = h.states['sun.sun'], n = !!s && s.state === 'below_horizon'; return 'mdi:weather-' + (n && c === 'sunny' ? 'night' : n && c === 'partly-cloudy' ? 'night-partly-cloudy' : c); };
  const up = (n) => n.parentNode || (n.getRootNode && n.getRootNode().host) || null;
  const ancestor = (n, tags) => { for (let p = up(n); p; p = up(p)) if (p.tagName && tags.includes(p.tagName)) return p; return null; };

  class SchnellwahlCard extends HTMLElement {
    setConfig(c) { this._c = Object.assign({ abstand: 8 }, c || {}); this._built = false; if (this._P) this._build(); if (this._subd) this._abo(); }
    getCardSize() { return 1; }
    getGridOptions() { return { columns: 'full', rows: 'auto' }; }
    set hass(h) { this._hass = h; const wx = this._c.wetter_symbol === 'fest' ? null : wxSymbol(h), neuWx = wx !== (this._wx || null); this._wx = wx; if (neuWx && this._built) this._wxNeu(); if (window.__kopfLeiste && window.__kopfLeiste.hass) window.__kopfLeiste.hass(h); if (!this._built) this._build(); if (!this._inK) this._anK(); if (!this._subd && this.isConnected) this._abo(); }
    _wxNeu() { const r = this._P && this._P.shadowRoot, ra = r && r.getElementById('raster'), I = this._items() || []; if (ra) { I.forEach((x, i) => { const e = ra.querySelector(`button[data-i="${i}"] ha-icon`); if (e && e.dataset.base && x.icon && x.icon !== e.dataset.base) { if (e.dataset.ico === e.dataset.base) setIco(e, x.icon); e.dataset.base = x.icon; } }); } if (I[this._act]) this._mark(this._act); }
    // v4.12: Templates der Bereiche (aktiv) live abonnieren
    _abo() {
      const I = this._items() || [], c = this._hass && this._hass.connection; if (!c) return;
      this._aus(); this._subd = true; this._st = {};
      I.forEach((x, i) => { if (!x.aktiv) return; const t = String(x.aktiv);
        // reine Entitaet statt Template: aktiv, solange sie nicht aus ist
        const tpl = /{[{%]/.test(t) ? t : `{{ 'on' if states('${t.replace(/'/g, '')}') not in ['off','unavailable','unknown','idle','standby'] else '' }}`;
        this._uns.push(c.subscribeMessage((m) => { if (m && 'result' in m) { this._st[i] = String(m.result == null ? '' : m.result).trim(); this._zeigAktiv(); } }, { type: 'render_template', template: tpl })); });
      this._zeigAktiv();
    }
    _aus() { (this._uns || []).forEach((p) => p.then((u) => u && u()).catch(() => {})); this._uns = []; this._subd = false; }
    _zeigAktiv() {
      const r = this._P && this._P.shadowRoot, ra = r && r.getElementById('raster'); if (!ra) return;
      const I = this._items() || [], F = { orange: '255,149,0', blau: '10,132,255', lila: '191,90,242', gruen: '48,209,88', rot: '255,69,58', gelb: '255,214,10', tuerkis: '100,210,255', braun: '172,142,104', weiss: '235,235,245', cyan: '50,215,235', mint: '0,199,190', grau: '152,152,160', eis: '170,220,255', violett: '175,82,222' };
      I.forEach((x, i) => { const b = ra.querySelector(`button[data-i="${i}"]`); if (!b) return;
        let v = (this._st && this._st[i]) || '', fa = x.farbe; let zt = ''; const mz = /^(.*)\|@([\w-]+)$/.exec(v); if (mz) { v = mz[1].trim(); zt = mz[2]; } const m = /^([a-z]+|\d+,\d+,\d+)\|(.*)$/i.exec(v); if (m) { fa = m[1].toLowerCase(); v = m[2].trim() || 'on'; }
        let sy = ''; const m2 = /^(.*)\|((?:svg|mdi|phu|mein):[\w-]+)$/.exec(v); if (m2) { v = m2[1].trim() || 'on'; sy = m2[2]; }
        const an = !!v && !['false', 'off', 'none', '0'].includes(v.toLowerCase());
        const txt = an && !['true', 'on'].includes(v.toLowerCase()) ? v : '';
        this._zk = this._zk || {}; this._zk[i] = an ? String(zt || x.ziel || '').replace(/^custom:/, '').toLowerCase() : ''; // v4.39
        b.classList.toggle('akt', an); const hi = b.querySelector('ha-icon'); if (hi && hi.dataset.base) setIco(hi, an && sy ? sy : hi.dataset.base);
        if (an) b.style.setProperty('--c', F[fa] || (/^\d+,\d+,\d+$/.test(String(fa)) ? fa : F.orange));
        let st = b.querySelector('.st'); if (!st) { st = document.createElement('span'); st.className = 'st'; b.appendChild(st); }
        if (st.textContent !== txt) st.textContent = txt; });
    }

    connectedCallback() {
      this._onScroll = this._onScroll || (() => { if (this._raf) return; this._raf = requestAnimationFrame(() => { this._raf = 0; this._update(); }); });
      window.addEventListener('scroll', this._onScroll, { passive: true, capture: true }); this._kb = this._kb || (() => this._anK()); window.addEventListener('kopf-bereit', this._kb);
      window.addEventListener('resize', this._onScroll, { passive: true });
      if (this._P && !this._P.isConnected) document.body.appendChild(this._P);
      if (String(this._c && this._c.scrollleiste || '').toLowerCase() === 'aus') setTimeout(() => this._ohneLeiste(), 400);
      if (this._hass && !this._subd) this._abo();
      this._act = -2; this._tg = null; setTimeout(() => { this._hide(); this._update(); }, 300); setTimeout(() => { this._hide(); this._update(); }, 1500);
    }
    disconnectedCallback() {
      this._aus(); if (this._zu) this._zu(); if (window.__kopfLeiste && window.__kopfLeiste.auswahl) window.__kopfLeiste.auswahl(this, null); this._inK = false;
      if (this._P) this._P.remove();
      window.removeEventListener('scroll', this._onScroll, { capture: true });
      window.removeEventListener('resize', this._onScroll); window.removeEventListener('kopf-bereit', this._kb);
    }

    // v1.5: eigene Huelle im Kopfbereich ausblenden (nur Elemente, die ausschliesslich diese Karte enthalten) -> kein Abstand zwischen Chips und Aktuell
    _hide() {
      let n = this;
      for (let k = 0; k < 6; k++) {
        let p = n.parentNode; if (!p) break;
        if (p.nodeType === 11) p = p.host; if (!p || p.nodeType !== 1 || p.tagName === 'HUI-VIEW-HEADER' || p.tagName === 'HUI-ROOT') break;
        const kids = [...(p.shadowRoot ? p.shadowRoot.children : p.children)].filter((c) => !['STYLE', 'SLOT', 'TEMPLATE'].includes(c.tagName));
        if (kids.length !== 1 && !(p.shadowRoot && [...p.children].length === 1 && p.children[0] === n)) break;
        n = p;
      }
      if (n.style.display !== 'none') n.style.display = 'none';
      // v1.8: Abstand unter dem Kopfbereich (Szenen-Chips) anpassen, Option kopf_abstand in px (negativ = naeher)
      const vh = ancestor(this, ['HUI-VIEW-HEADER']), ka = Number(this._c.kopf_abstand);
      if (vh && !isNaN(ka) && this._c.kopf_abstand != null) { const m = ka + 'px'; if (vh.style.marginBottom !== m) vh.style.marginBottom = m; }
    }
    _items() {
      const B = this._c.bereiche;
      if (Array.isArray(B) && B.length) return B.map((b) => ({ name: b.name || b.heading || '', heading: b.heading, icon: (this._wx && /^wetter$/i.test(b.name || b.heading || '') && this._wx) || b.icon, fest: b.icon, aktiv: b.aktiv, farbe: b.farbe, ziel: b.ziel, live: b.live }));
      return null; // automatisch aus den Ueberschriften
    }
    _build() {
      if (!this._c) return;
      // v1.5: Leiste liegt in einem eigenen Element direkt im Body (kein Platz und kein Abstand im Kopfbereich)
      if (!this._P) { this._P = document.createElement('div'); this._P.className = 'schnellwahl-portal'; this._P.attachShadow({ mode: 'open' }); }
      if (this.isConnected && !this._P.isConnected) document.body.appendChild(this._P);
      const r = this._P.shadowRoot;
      r.innerHTML = `<style>${CSS}</style><div class="bar" id="bar"><button class="home on" id="home" aria-label="Nach oben"><ha-icon icon="mdi:home"></ha-icon></button><div class="row" id="row"><span class="lens" id="lens"></span></div></div>` + (this._neu() ? `<div class="dim" id="dim"></div><div class="raster glas${this._schiene() ? ' schiene' : ''}${this._kopf() ? ' breit' : ''}" id="raster"></div>` : '')
        + (this._knopf() ? `<button class="knopf fx${this._schiene() ? ' sch' : ''}" id="knopf" lang="de" aria-label="Bereich waehlen"><ha-icon id="kicon" icon="mdi:view-grid-outline"></ha-icon><span class="kt" id="kt">Start</span></button>` : '')
        + (this._pille() ? `<button class="pa glas fx${this._kopf() ? ' kopf warte' : ''}" id="pa" aria-label="Bereich waehlen"><span class="pi"><ha-icon id="pico" icon="mdi:home"></ha-icon></span><span id="ptxt">Start</span><span class="pv"><ha-icon icon="mdi:chevron-down"></ha-icon></span></button>` : '');
      // v2.0: Home -> Leiste sofort weg und bis oben (Szenen-Chips sichtbar) nicht wieder einblenden
      const homeGo = () => { this._homeAus = true; this._hov = false; r.getElementById('bar').classList.add('idle', 'weg'); this._go(-1); };
      r.getElementById('home').addEventListener('click', homeGo);
      const bar = r.getElementById('bar');
      bar.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') { this._hov = true; bar.classList.remove('idle'); } });
      bar.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') { this._hov = false; this._update(); } });
      // v2.4: Finger auf der Leiste / waagrecht wischen haelt sie offen (vorher blendete sie beim Wischen nach 1 s aus und Tipps gingen ins Leere)
      const halt = () => { this._ut = Date.now(); this._hov = true; bar.classList.remove('idle'); clearTimeout(this._ht); this._ht = setTimeout(() => { this._hov = false; this._update(); }, 3000); };
      bar.addEventListener('touchstart', halt, { passive: true }); bar.addEventListener('touchmove', halt, { passive: true }); bar.addEventListener('touchend', halt, { passive: true });
      r.getElementById('row').addEventListener('click', (e) => { const b = e.target.closest('[data-i]'); if (b) this._go(+b.dataset.i); });
      // v3.0: Tippen und Wischen selbst auswerten -> reagiert sofort, auch waehrend das Dashboard noch nachlaeuft
      // (iOS verschluckt sonst den ersten Tipp/Wisch, solange die Seite noch scrollt)
      const row = r.getElementById('row'); let T = null;
      const tap = (x) => { const b = [...row.querySelectorAll('button[data-i]')].filter((n) => !n.hidden).find((n) => { const q = n.getBoundingClientRect(); return x >= q.left - 2 && x <= q.right + 2; }); if (b) this._go(+b.dataset.i); };
      row.addEventListener('touchstart', (e) => { const t = e.touches[0]; cancelAnimationFrame(this._ir); cancelAnimationFrame(this._mr); this._geo(); this._sx(this._cx(), false, true); this._wisch = true; this._hk = null; this._tick(); T = { x: t.clientX, y: t.clientY, sl: this._x || 0, ax: '', lx: t.clientX, lt: performance.now(), t0: performance.now(), v: 0, nx: null }; }, { passive: true });
      row.addEventListener('touchmove', (e) => {
        if (!T) return; const t = e.touches[0], dx = t.clientX - T.x, now = performance.now();
        // v3.2: Richtung erst nach 12 px festlegen; senkrecht = Seite scrollen lassen (nicht blockieren)
        if (!T.ax && Math.hypot(dx, t.clientY - T.y) > 12) T.ax = Math.abs(dx) > Math.abs(t.clientY - T.y) ? 'x' : 'y';
        if (T.ax === 'x') {
          if (e.cancelable) e.preventDefault();
          const dt = now - T.lt; if (dt > 0) { const vn = (t.clientX - T.lx) / dt; T.v = T.v * 0.3 + vn * 0.7; } T.lx = t.clientX; T.lt = now;
          // Gummiband an den Enden, Bewegung gebuendelt pro Bild (fluessig)
          let x = T.sl - dx; const mx = this._G ? this._G.mx : this._max(); if (x < 0) x *= 0.35; else if (x > mx) x = mx + (x - mx) * 0.35; T.nx = x;
          this._sx(x, false, true); /* v3.7: direkt, ohne ein Bild Verzoegerung */
        }
      }, { passive: false });
      row.addEventListener('touchend', (e) => {
        if (!T) return; const S = T; T = null; const ct = e.changedTouches[0];
        // v3.2: Daumen-Tipp darf bis 22 px wandern (vorher 8 px -> Tipps wurden als Wischen gewertet)
        if (S.ax !== 'x' && Math.hypot(ct.clientX - S.x, ct.clientY - S.y) < 22 && performance.now() - S.t0 < 600) { if (e.cancelable) e.preventDefault(); tap(S.x); return; }
        if (S.ax !== 'x') { this._wisch = false; return; }
        if (e.cancelable) e.preventDefault(); cancelAnimationFrame(this._mr); this._mr = 0; if (S.nx != null) this._sx(S.nx, false, true);
        // Schwung nach dem Wischen (zeitbasiert, wie iOS), am Ende weich zurueckfedern
        let v = performance.now() - S.lt > 90 ? 0 : -S.v, last = performance.now();
        const step = (now) => {
          const dt = Math.min(32, now - last); last = now; const mx = this._G ? this._G.mx : this._max(); let x = this._x + v * dt;
          if (x < 0 || x > mx) v *= Math.pow(0.8, dt / 16); else v *= Math.pow(0.9975, dt); /* v3.6: iOS-Auslauf */
          this._sx(x, false, true);
          if (Math.abs(v) > 0.02 && x > -60 && x < mx + 60) { this._ir = requestAnimationFrame(step); return; }
          this._sx(x, true); setTimeout(() => { this._wisch = false; }, 460);
        };
        this._ir = requestAnimationFrame(step);
      }, { passive: false });
      row.addEventListener('touchcancel', () => { T = null; this._wisch = false; this._sx(this._x || 0, true); }, { passive: true });
      // Maus/Trackpad (Desktop): waagrechtes Scrollen
      row.addEventListener('wheel', (e) => { const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : (e.shiftKey ? e.deltaY : 0); if (!d) return; e.preventDefault(); halt(); this._sx((this._x || 0) + d, false); }, { passive: false });
      // v3.5: iOS schluckt die erste Beruehrung, solange die Seite nachlaeuft (sie stoppt nur das Scrollen).
      // Erkennen: Seite war schnell und steht ploetzlich -> Leiste bleibt sofort voll sichtbar, der naechste Wisch greift direkt.
      this._halt = halt;
      if (!this._stopW) { this._stopW = true; let ly = null, lt = 0, sp = 0, to = 0;
        window.addEventListener('scroll', () => { const y = window.scrollY, t = performance.now(); if (ly != null && t > lt) sp = Math.abs(y - ly) / (t - lt); ly = y; lt = t; clearTimeout(to);
          to = setTimeout(() => { const b = this._P && this._P.shadowRoot && this._P.shadowRoot.getElementById('bar'); if (sp > 0.6 && b && b.classList.contains('show') && !this._homeAus) this._halt(); sp = 0; }, 90); }, { passive: true });
      }
      const hm = r.getElementById('home'); let H = null;
      hm.addEventListener('touchstart', (e) => { const t = e.touches[0]; H = { x: t.clientX, y: t.clientY }; }, { passive: true });
      hm.addEventListener('touchend', (e) => { if (!H) return; const t = e.changedTouches[0], ok = Math.hypot(t.clientX - H.x, t.clientY - H.y) < 22; H = null; if (e.cancelable) e.preventDefault(); if (ok) homeGo(); }, { passive: false });
      if (this._neu()) {
        bar.classList.add('aus');
        const dim = r.getElementById('dim'), ra = r.getElementById('raster'), fx = [...r.querySelectorAll('.fx')];
        // Knopf/Pille folgen denselben Regeln wie die Leiste (einblenden beim Scrollen, ausfaden, Home blendet aus)
        const sync = () => { fx.forEach((e) => ['show', 'idle', 'weg'].forEach((c) => e.classList.toggle(c, bar.classList.contains(c)))); };
        new MutationObserver(sync).observe(bar, { attributes: true, attributeFilter: ['class'] }); sync();
        const auf = (wo) => { this._offen = true; this._hov = true; clearTimeout(this._ht); ra.classList.remove('oben', 'rechts'); ra.classList.add(wo);
          if (wo === 'oben') ra.style.top = (this._headerBottom() + (this._kopf() ? 8 : 52)) + 'px'; else ra.style.top = '';
          const inK = this._inK && wo === 'oben'; ra.classList.toggle('inkl', inK); dim.classList.toggle('inkl', inK); dim.style.top = inK ? this._headerBottom() + 'px' : ''; let g = null; if (inK) { g = window.__kopfLeiste.raster(ra.offsetHeight, ra.offsetWidth); if (g) { ra.style.top = g.oben + 'px'; ra.style.left = g.mitte + 'px'; } clearTimeout(this._rt); ra.classList.remove('steht'); this._rt = setTimeout(() => ra.classList.add('steht'), 520); if (!matchMedia('(prefers-reduced-motion:reduce)').matches) ra.animate([{ clipPath: `inset(0px ${(g && g.rand) || 0}px 100% ${(g && g.rand) || 0}px round 0px 0px 28px 28px)` }, { clipPath: 'inset(0px 0px 0% 0px round 0px 0px 28px 28px)' }], { duration: 420, easing: 'cubic-bezier(.32,.72,0,1)' }); } else ra.style.left = '';
          if (this._schiene()) ra.style.setProperty('--sw-top', (this._headerBottom() + 10) + 'px');
          this._mark(this._act); [dim, ra, ...fx].forEach((e) => e.classList.add('offen')); window.dispatchEvent(new CustomEvent('haptic', { detail: 'light' })); };
        this._zu = () => { if (!this._offen) return; this._offen = false; [dim, ra, ...fx].forEach((e) => e.classList.remove('offen')); if (this._inK) { const g = window.__kopfLeiste.raster(0), q = (g && g.rand) || 0; if (ra.classList.contains('inkl') && !matchMedia('(prefers-reduced-motion:reduce)').matches) ra.animate([{ clipPath: 'inset(0px 0px 0% 0px round 0px 0px 28px 28px)' }, { clipPath: `inset(0px ${q}px 100% ${q}px round 0px 0px 28px 28px)` }], { duration: 320, easing: 'cubic-bezier(.32,.72,0,1)' }); } this._hov = false; if (this._inK) { clearTimeout(this._ut2); this._ut2 = setTimeout(() => this._update(), 380); } else this._update(); };
        const kn = r.getElementById('knopf'), pa = r.getElementById('pa');
        if (kn) kn.addEventListener('click', () => (this._offen ? this._zu() : auf('rechts')));
        this._umK = () => (this._offen ? this._zu() : auf('oben')); if (pa) pa.addEventListener('click', this._umK);
        dim.addEventListener('click', () => this._zu());
        ra.addEventListener('click', (e) => { const b = e.target.closest('[data-i]'); if (!b) return; const i = +b.dataset.i; this._zu(); window.dispatchEvent(new CustomEvent('haptic', { detail: 'selection' })); if (i < 0) homeGo(); else this._go(i); });
        window.addEventListener('scroll', () => { if (this._offen && Date.now() - (this._sprung || 0) > 900) this._zu(); }, { passive: true, capture: true });
      }
      this._built = true; this._tg = null; this._act = -2; this._renderRow();
    }
    // v4.43: aktuellen Bereich an die Kopf-Kapsel geben; klappt das, entfaellt die eigene Pille
    _anK() { const K = window.__kopfLeiste, r = this._P && this._P.shadowRoot, pa = r && r.getElementById('pa'); if (!pa || !this._kopf() || !this.isConnected || !K || !K.auswahl || !K.gilt()) return;
      const I = this._items() || [], it = this._act >= 0 ? I[this._act] : null; this._inK = K.auswahl(this, { name: it ? it.name : 'Start', icon: (it && it.icon) || 'mdi:home', namen: ['Start', ...I.map((x) => x.name)], auf: () => this._umK && this._umK(), zu: () => this._zu && this._zu(), geh: (n) => { const i = (this._items() || []).findIndex((x) => x.name === n); if (i < 0) return false; this._go(i); return true; } }); pa.classList.toggle('inkl', this._inK); }
    _schiene() { return String(this._c.raster || '').toLowerCase() === 'schiene'; }
    _knopf() { return /knopf/.test(String(this._c.modus || '').toLowerCase()); }
    // v4.25: Kopf-Pille direkt rechts neben den Ansichts-Symbolen (Tabs) der HA-Kopfzeile
    // v4.35: Kopf-Pille fest – Lage einmal bestimmen (wenn Kopfzeile + Tabs messbar) und merken; nur bei Groessen-/Drehwechsel neu
    _kopfPos(hb) {
      const w = window.innerWidth + 'x' + window.innerHeight;
      if (this._kp && this._kp.w === w) { this._kpFrei(); return this._kp.s; }
      // v4.38: Lage erst festschreiben, wenn sie 3 Bilder lang gleich bleibt (Tabs bauen sich nach dem Laden noch auf); bis dahin unsichtbar oder gemerkte Lage vom letzten Mal
      const key = 'schnellwahl_kp2_' + w; let mem = null; try { mem = localStorage.getItem(key); } catch (e) { /* egal */ }
      const l = this._kopfLinks();
      if (hb > 20 && l > 0) {
        const s = `top:${Math.round(hb / 2 - 17)}px;left:${l}px;`;
        if (this._kpV === s) this._kpN = (this._kpN || 0) + 1; else { this._kpV = s; this._kpN = 1; }
        if (this._kpN >= 3) { this._kp = { w, s }; try { localStorage.setItem(key, s); } catch (e) { /* egal */ } this._kpFrei(); return s; }
      }
      this._kpNochmal();
      if (mem) { this._kpFrei(); return mem; }
      return this._kp ? this._kp.s : (this._kpV || `top:6px;left:${l || 180}px;`);
    }
    _kpFrei() { const t = Date.now() - (this._k0 = this._k0 || Date.now()); if (t < 4000 && /^\/(lovelace|dashboard-ipad)(\/|$)/.test(location.pathname)) { clearTimeout(this._kt4); this._kt4 = setTimeout(() => this._kpFrei(), 4050 - t); return; } const pa = this._P && this._P.shadowRoot && this._P.shadowRoot.getElementById('pa'); if (pa && pa.classList.contains('warte')) pa.classList.remove('warte'); }
    _kpNochmal() {
      if (this._kpRaf) return; this._kpT = this._kpT || Date.now();
      if (Date.now() - this._kpT > 3000) { this._kpFrei(); return; } // Notbremse: spaetestens nach 3 s zeigen
      this._kpRaf = requestAnimationFrame(() => { this._kpRaf = 0; if (this.isConnected) this._update(); });
    }
    _kopfLinks() {
      if (this._c.pille_left != null) return Number(this._c.pille_left) || 0;
      const kl = window.__kopfLeiste; if (kl && kl.gilt()) { const x = kl.rechts(); if (x) return x + 10; if (Date.now() - (this._klT = this._klT || Date.now()) < 2500) return 0; } // v4.40: hinter der Glas-Kapsel (kopf-leiste.js)
      const root = ancestor(this, ['HUI-ROOT']), sr = root && root.shadowRoot;
      const tb = sr && (sr.querySelector('ha-tab-group') || sr.querySelector('sl-tab-group') || sr.querySelector('paper-tabs') || sr.querySelector('ha-tabs'));
      const q = tb && tb.getBoundingClientRect(); if (q && q.width > 0) {
        const tabs = [...tb.querySelectorAll('ha-tab-group-tab, sl-tab, paper-tab, ha-tab')].map((t) => t.getBoundingClientRect()).filter((t) => t.width > 0);
        const re = tabs.length ? Math.max(...tabs.map((t) => t.right)) : q.right; return Math.round(re + 14); }
      return Math.round(window.innerWidth / 2 + (Number(this._c.pille_x) || 70));
    }
    _kopf() { return this._pille() && String(this._c.pille_pos || '').toLowerCase() === 'kopf'; }
    _pille() { return /pille/.test(String(this._c.modus || '').toLowerCase()); }
    _neu() { return this._knopf() || this._pille(); }
    _renderRow() {
      const r = this._P && this._P.shadowRoot; if (!r) return;
      const I = this._items() || (this._findTargets() || []).map((t) => ({ name: t.name }));
      const h = '<span class="lens" id="lens"></span>' + I.map((x, i) => `<button data-i="${i}">${String(x.name).replace(/[<>&"]/g, '')}</button>`).join('');
      const row = r.getElementById('row'), hh = `<div class="trk" id="trk">${h}</div>`; if (row.innerHTML !== hh) { row.innerHTML = hh; this._act = -2; this._x = 0; this._tr = null; }
      const ra = r.getElementById('raster');
      if (ra) { const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/[<>"]/g, '');
        const rh = `<button class="ob" data-i="-1"><ha-icon icon="mdi:home"></ha-icon>Ganz nach oben</button>` + I.map((x, i) => `<button data-i="${i}"><ha-icon class="ri"></ha-icon>${esc(x.name)}</button>`).join('');
        if (ra.dataset.h !== rh) { ra.innerHTML = rh; ra.dataset.h = rh; I.forEach((x, i) => { const e = ra.querySelector(`button[data-i="${i}"] ha-icon`); if (e) { e.dataset.base = x.icon || 'mdi:circle-small'; setIco(e, e.dataset.base); } }); }
        this._zeigAktiv(); }
    }
    // Ueberschriften in der Ansicht suchen und den Bereichen zuordnen
    _findTargets() {
      const view = ancestor(this, ['HUI-SECTIONS-VIEW', 'HUI-MASONRY-VIEW', 'HUI-VIEW']) || ancestor(this, ['HUI-ROOT']);
      if (!view) return null;
      const hs = deepAll(view, 'HUI-HEADING-CARD').filter((e) => e.isConnected && e.getClientRects().length).map((e) => {
        const c = e._config || e.config || {}; return { el: e, heading: String(c.heading || '').trim(), icon: c.icon || '' };
      });
      this._hsA = hs.map((h) => h.el); const I = this._items();
      if (!I) return hs.filter((h) => h.heading).map((h) => ({ el: h.el, name: h.heading }));
      return I.map((x) => {
        const m = hs.find((h) => (x.heading && h.heading.toLowerCase() === String(x.heading).toLowerCase()) || ((x.fest || x.icon) && h.icon === (x.fest || x.icon)))
          || hs.find((h) => x.name && h.heading.toLowerCase() === String(x.name).toLowerCase());
        return { el: m ? m.el : null, name: x.name };
      });
    }
    _targets() {
      if (!this._tg || this._tg.some((t) => t.el && !t.el.isConnected)) {
        this._tg = this._findTargets(); if (!this._items()) this._renderRow();
        // v1.9: nur Bereiche zeigen, die fuer den angemeldeten Benutzer sichtbar sind (ausgeblendete Abschnitte haben keine Ueberschrift auf der Seite)
        const r = this._P && this._P.shadowRoot, row = r && r.getElementById('row');
        if (row && this._tg) [...row.querySelectorAll('button')].forEach((b, k) => { const v = !!(this._tg[k] && this._tg[k].el); if (b.hidden === v) b.hidden = !v; });
        const ra = r && r.getElementById('raster'); if (ra && this._tg) [...ra.querySelectorAll('button[data-i]')].forEach((b) => { const k = +b.dataset.i; if (k < 0) return; const v = !!(this._tg[k] && this._tg[k].el); if (b.hidden === v) b.hidden = !v; });
      }
      return this._tg || [];
    }
    // v4.48: Ueberschrift ausblenden, sobald sie unter die Kapsel laeuft (deren Name rollt dann schon)
    _ueb(hb) { const K = window.__kopfLeiste, an = this._inK && !!K && K.nimmt(), L = (this._hsA || []).filter((e) => e.isConnected); if (!hb && an) return;
      L.map((e) => [e, an ? e.getBoundingClientRect().bottom : 1e9]).forEach(([e, u]) => { const z = u < hb + (e._ueb ? 20 : 14); if (z === !!e._ueb) return; e._ueb = z;
        if (!e._uebS) { e._uebS = true; e.style.transition = 'opacity .25s, transform .35s cubic-bezier(.32,.72,0,1)'; e.style.transformOrigin = 'left bottom'; } e.style.opacity = z ? '0' : ''; e.style.transform = z ? 'scale(.86)' : ''; }); }
    _headerBottom() {
      const root = ancestor(this, ['HUI-ROOT']); const hd = root && root.shadowRoot && (root.shadowRoot.querySelector('.header') || root.shadowRoot.querySelector('.toolbar'));
      if (!hd) return 0; const b = hd.getBoundingClientRect(); return b.height && b.bottom > 0 ? b.bottom : 0;
    }
    // v4.19: Scrollleiste der Seite ausblenden (Dokument und der Container, der die Ansicht scrollt)
    _ohneLeiste() {
      const css = (sel) => `${sel}{scrollbar-width:none !important;}${sel}::-webkit-scrollbar{display:none !important;width:0 !important;height:0 !important;}`;
      if (!document.getElementById('sw-ohne-leiste')) { const st = document.createElement('style'); st.id = 'sw-ohne-leiste'; st.textContent = css('html') + css('body'); document.head.appendChild(st); }
      const sc = this._scroller(this); if (!sc) return; sc.style.scrollbarWidth = 'none'; sc.setAttribute('data-sw-ohne-leiste', '');
      const root = sc.getRootNode(); if (root instanceof ShadowRoot && !root.getElementById('sw-ohne-leiste')) { const st = document.createElement('style'); st.id = 'sw-ohne-leiste'; st.textContent = css('[data-sw-ohne-leiste]'); root.appendChild(st); }
    }
    _scroller(el) {
      for (let p = up(el); p && p !== document; p = up(p)) {
        if (p.nodeType !== 1) continue; const s = getComputedStyle(p);
        if (/(auto|scroll)/.test(s.overflowY) && p.scrollHeight > p.clientHeight + 2) return p;
      }
      return null; // Fenster
    }
    _safe() { if (this._sa == null) { const d = document.createElement('div'); d.style.cssText = 'position:fixed;top:0;height:env(safe-area-inset-top,0px);visibility:hidden'; document.body.appendChild(d); this._sa = d.getBoundingClientRect().height || 0; d.remove(); } return this._sa; }
    _off() { return this._headerBottom() + (this._kopf() && window.innerWidth < 640 ? 4 : this._pille() ? 6 + 38 : this._knopf() ? 4 : 6 + 44) + (Number(this._c.abstand) || 0); }
    _go(i, sofort) {
      const T = this._targets(), t = T[i];
      const sc = this._scroller(t && t.el ? t.el : this);
      let y = 0;
      const kz = i >= 0 && t && t.el ? this._karte(i, t.el) : null; // v4.39: aktiver Bereich -> direkt zur Karte
      if (i >= 0) { if (!t || !t.el) return; const top = (kz || t.el).getBoundingClientRect().top; y = (sc ? sc.scrollTop - sc.getBoundingClientRect().top : window.scrollY) + top - this._off(); }
      y = Math.max(0, Math.round(y));
      if (this._inK && window.__kopfLeiste.sprung) window.__kopfLeiste.sprung(i >= 0);
      this._sprung = Date.now(); const bh = sofort ? 'auto' : 'smooth'; if (sc) sc.scrollTo({ top: y, behavior: bh }); else window.scrollTo({ top: y, behavior: bh });
      this._mark(i, true);
      if (i >= 0 && !sofort && !kz && String(this._c.sprung_effekt || '').toLowerCase() !== 'aus') this._leuchten(t.el, sc); // v4.36: per Option abschaltbar
    }
    // v4.39: Zielkarte des aktiven Bereichs suchen – sichtbare Karte mit dem Tag, bevorzugt unterhalb der Ueberschrift in derselben Spalte
    _karte(i, hEl) {
      const tag = this._zk && this._zk[i]; if (!tag) return null;
      const view = ancestor(this, ['HUI-SECTIONS-VIEW', 'HUI-MASONRY-VIEW', 'HUI-VIEW']) || ancestor(this, ['HUI-ROOT']); if (!view) return null;
      const h = hEl.getBoundingClientRect();
      const L = deepAll(view, tag.toUpperCase()).filter((e) => e.isConnected && e.getClientRects().length).map((e) => ({ e, q: e.getBoundingClientRect() })).filter((o) => o.q.height > 0);
      if (!L.length) return null;
      const wert = (o) => { const dy = o.q.top - h.top, sp = o.q.right > h.left && o.q.left < h.right; return (dy >= -4 ? dy : 1e6 - dy) + (sp ? 0 : 5e5); };
      L.sort((a, b) => wert(a) - wert(b)); return L[0].e;
    }
    // v4.17: wartet, bis das Scrollen steht, dann leuchten Ueberschrift + Symbol kurz hell auf
    _leuchten(el, sc) {
      clearTimeout(this._glt); const pos = () => (sc ? sc.scrollTop : 0) + window.scrollY + Math.round(el.getBoundingClientRect().top); let last = NaN, ruhig = 0; const t0 = Date.now();
      const tick = () => { const p = pos(); ruhig = Math.abs(p - last) < 1 ? ruhig + 1 : 0; last = p;
        if ((ruhig >= 3 && Date.now() - t0 > 350) || Date.now() - t0 > 2000) {
          const sr = el.shadowRoot, ziel = (sr && (sr.querySelector('.content') || sr.querySelector('.title') || sr.querySelector('.container'))) || el;
          const gf = String(this._c.glow_farbe || '255,149,0');
          // v4.20: Unterstrich unter Symbol + Text (Breite = beide zusammen), als kurzes Overlay
          const zr = ziel.getBoundingClientRect(), tl = ziel === el ? [] : [...ziel.querySelectorAll('*')].filter((e) => !e.closest('.badges, hui-heading-badge, hui-heading-entity'));
          const rs = tl.map((e) => e.getBoundingClientRect()).filter((q) => q.width > 0 && q.height > 0 && q.width < zr.width * .9 && q.top < zr.bottom && q.bottom > zr.top);
          const R = rs.length ? rs.reduce((a, q) => ({ left: Math.min(a.left, q.left), right: Math.max(a.right, q.right), bottom: Math.max(a.bottom, q.bottom) }), { left: 1e9, right: -1e9, bottom: -1e9 }) : ziel.getBoundingClientRect();
          // v4.32: Effekt A + D – Ueberschrift kurz orange, Symbol springt dabei kurz gross auf und wird orange
          const pEl = sr && sr.querySelector('.content p, .title p, p'), ico = sr && sr.querySelector('.content ha-icon, .content ha-state-icon, .title ha-icon, ha-icon'), O = `rgb(${gf})`;
          // v4.33: Farbe per Inline-Stil mit !important (Theme/UIX setzt die Schriftfarbe der Ueberschrift fest), weich ueber transition
          const tEls = pEl ? [pEl, ...pEl.querySelectorAll('*')] : (ziel !== el ? [ziel] : []);
          tEls.forEach((e) => { e.style.setProperty('transition', 'color .4s ease-in-out', 'important'); e.style.setProperty('color', O, 'important'); });
          setTimeout(() => tEls.forEach((e) => e.style.setProperty('color', '#fff', 'important')), 2600);
          setTimeout(() => tEls.forEach((e) => { e.style.removeProperty('color'); e.style.removeProperty('transition'); }), 3200);
          if (ico && ico.animate) ico.animate([{ transform: 'scale(1)', color: '#fff' }, { transform: 'scale(1.35) rotate(-8deg)', color: O, offset: .09 }, { transform: 'scale(.95)', color: O, offset: .17 }, { transform: 'scale(1)', color: O, offset: .24 }, { transform: 'scale(1)', color: O, offset: .8 }, { transform: 'scale(1)', color: '#fff', offset: .94 }, { transform: 'scale(1)', color: '#fff' }], { duration: 3200, easing: 'ease-out' });
          const u = document.createElement('div');
          u.style.cssText = `position:fixed;left:${R.left}px;top:${R.bottom}px;width:${Math.max(20, R.right - R.left)}px;height:3px;border-radius:3px;background:rgb(${gf});box-shadow:0 0 8px rgba(${gf},.8);transform-origin:left center;transform:scaleX(0);pointer-events:none;z-index:8;`;
          document.body.appendChild(u);
          const ua = u.animate ? u.animate([{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)', offset: .125 }, { transform: 'scaleX(1)', offset: .8 }, { transform: 'scaleX(0)' }], { duration: 3200, easing: 'ease-in-out' }) : null;
          const weg = () => u.remove(); if (ua) ua.onfinish = weg; setTimeout(weg, 3400);
          const sw = () => { weg(); window.removeEventListener('scroll', sw, true); }; setTimeout(() => window.addEventListener('scroll', sw, { passive: true, capture: true, once: true }), 50);
        } else this._glt = setTimeout(tick, 80); };
      this._glt = setTimeout(tick, 150);
    }
    _update() {
      const r = this._P && this._P.shadowRoot; if (!r) return;
      const bar = r.getElementById('bar'); if (!bar) return;
      if (this._kopf()) this._anK();
      const hb = this._headerBottom(); this._ueb(hb); const vh = ancestor(this, ['HUI-VIEW-HEADER']), vw = ancestor(this, ['HUI-SECTIONS-VIEW', 'HUI-MASONRY-VIEW', 'HUI-VIEW']);
      const p = (vh || vw || document.body).getBoundingClientRect();
      // v1.3: einblenden, sobald die Szenen-Chips (Kopfbereich der Ansicht) unter der Kopfzeile verschwunden sind; mittig unter der Kopfzeile
      const show = (vh ? p.bottom < hb + 2 : window.scrollY > 80) && p.width > 0 && !!(this._tg || this._targets()).length && this.isConnected;
      if (p.width > 0) { const s = `top:${hb + 6}px;left:${Math.round(p.left + p.width / 2)}px;max-width:${Math.max(120, Math.round(p.width - 24))}px;`; if (bar.getAttribute('style') !== s) bar.setAttribute('style', s);
        const pa = r.getElementById('pa'); if (pa) { const ps = this._kopf() ? this._kopfPos(hb) : `top:${hb + 6}px;left:${Math.round(p.left + p.width / 2)}px;`; if (pa.getAttribute('style') !== ps) pa.setAttribute('style', ps); } }
      if (show && !bar.classList.contains('show')) this._tg = null; // beim Einblenden Sichtbarkeit der Bereiche neu pruefen
      bar.classList.toggle('show', show);
      // v1.4: nach ein paar Sekunden ohne Scrollen ausblenden (nicht solange Finger/Maus auf der Leiste)
      if (this._homeAus) { if (!show) { this._homeAus = false; bar.classList.remove('weg'); } else { bar.classList.add('idle'); return; } }
      if (show) { bar.classList.remove('idle'); clearTimeout(this._it); this._it = setTimeout(() => { if (!this._hov) bar.classList.add('idle'); }, (Number(this._c.ausblenden) || 1) * 1000); }
      // aktuellen Bereich bestimmen
      const lim = this._off() + 6; let a = -1;
      let bt = -1e9; this._targets().forEach((t, k) => { if (!t.el) return; const tp = t.el.getBoundingClientRect().top; if (tp <= lim && tp > bt) { bt = tp; a = k; } });
      const sc = this._scroller(this); const atEnd = sc ? sc.scrollTop + sc.clientHeight >= sc.scrollHeight - 4 : window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atEnd && this._tg && this._tg.length && (window.scrollY > 0 || (sc && sc.scrollTop > 0))) { let mt = -1e9; this._tg.forEach((t, k) => { if (!t.el) return; const tp = t.el.getBoundingClientRect().top; if (tp > mt) { mt = tp; a = k; } }); } // v4.26: am Seitenende der unterste Bereich
      if (a !== this._act && !this._lock) this._mark(a);
    }
    // v3.3: Spur verschieben (x = Versatz nach links, wie scrollLeft); anim = weich gleiten
    _cx() { const r = this._P && this._P.shadowRoot, t = r && r.getElementById('trk'); if (!t) return 0; const m = getComputedStyle(t).transform; const p = m && m !== 'none' ? m.match(/-?[\d.]+/g) : null; return p ? -parseFloat(p[4]) : (this._x || 0); }
    // v3.6: Mitte jedes Reiters und Maximalversatz einmal pro Geste messen
    _geo() { const r = this._P && this._P.shadowRoot, row = r && r.getElementById('row'); if (!row) return; this._G = { mx: this._max(), m: row.clientWidth / 2, b: [...row.querySelectorAll('button[data-i]')].map((b, j) => ({ j, l: b.offsetLeft, r: b.offsetLeft + b.offsetWidth, h: b.hidden })) }; }
    _max() { const r = this._P && this._P.shadowRoot, row = r && r.getElementById('row'), t = r && r.getElementById('trk'); return row && t ? Math.max(0, t.scrollWidth - row.clientWidth) : 0; }
    _sx(x, anim, roh) {
      const r = this._P && this._P.shadowRoot, t = r && r.getElementById('trk'); if (!t) return;
      if (!roh) x = Math.min(this._max(), Math.max(0, x));
      this._x = x; const tr = anim ? 'transform .45s cubic-bezier(.25,1,.35,1)' : 'none'; if (this._tr !== tr) { t.style.transition = tr; this._tr = tr; } t.style.transform = `translate3d(${(-x).toFixed(1)}px,0,0)`;
      if (!anim) this._tick();
    }
    // v3.3: kurze Vibration, wenn beim Wischen ein Bereich die Mitte ueberschreitet (HA-App: haptic, sonst navigator.vibrate)
    _tick() {
      if (!this._wisch || !this._G) return; const m = (this._x || 0) + this._G.m; let k = -1;
      for (const b of this._G.b) if (!b.h && m >= b.l && m < b.r) { k = b.j; break; }
      if (k >= 0 && k !== this._hk) { if (this._hk != null) { window.dispatchEvent(new CustomEvent('haptic', { detail: 'selection' })); try { navigator.vibrate && navigator.vibrate(8); } catch (x) {} } this._hk = k; }
    }
    _mark(i, lock) {
      const r = this._P && this._P.shadowRoot; if (!r) return; this._act = i;
      r.getElementById('home').classList.toggle('on', i < 0);
      const ra = r.getElementById('raster'); if (ra) [...ra.querySelectorAll('button[data-i]')].forEach((b) => b.classList.toggle('on', +b.dataset.i === i));
      if (this._neu()) { const I = this._items() || [], it = i >= 0 ? I[i] : null, nm = it ? it.name : 'Start', ic = it && it.icon ? it.icon : 'mdi:home';
        const kt = r.getElementById('kt'), kb = r.getElementById('knopf'), ki = r.getElementById('kicon'), pt = r.getElementById('ptxt'), pi = r.getElementById('pico');
        if (kt && kt.textContent !== nm) { kt.textContent = nm; kb.classList.add('neu'); clearTimeout(this._nt); this._nt = setTimeout(() => kb.classList.remove('neu'), 900); }
        if (ki && this._c.knopf_symbol !== 'fest') { const k = it && it.icon ? it.icon : 'mdi:view-grid-outline'; setIco(ki, k); }
        if (pt && pt.textContent !== nm) pt.textContent = nm; if (pi) setIco(pi, ic); this._anK(); }
      const row = r.getElementById('row'), bs = [...row.querySelectorAll('button')]; bs.forEach((b, k) => b.classList.toggle('on', k === i));
      const b = bs[i], ln = r.getElementById('lens');
      // v2.1: Glas-Linse gleitet unter den aktiven Reiter
      if (ln) { if (b && !b.hidden) { ln.style.transform = `translate3d(${b.offsetLeft}px,0,0)`; ln.style.width = b.offsetWidth + 'px'; ln.style.opacity = '1'; } else ln.style.opacity = '0'; }
      const fing = !lock && Date.now() - (this._ut || 0) < 3000; // v2.4: nicht wegscrollen, waehrend/kurz nachdem der Finger die Leiste bewegt
      if (fing) {} else if (b) this._sx(b.offsetLeft - row.clientWidth / 2 + b.offsetWidth / 2, true);
      else if (i < 0) this._sx(0, true);
      // beim Springen kurz sperren, damit die Markierung nicht ueber die Zwischen-Bereiche flackert
      if (!lock) return; clearTimeout(this._lt); this._lock = true; this._lt = setTimeout(() => { this._lock = false; this._update(); }, 700);
    }
  }
  customElements.define(TAG, SchnellwahlCard);
  window.customCards = window.customCards || [];
  window.customCards.push({ type: TAG, name: 'Schnellwahl', description: 'Textreiter mit Home-Knopf zum Springen zwischen den Bereichen' });
})();

// ---------- visueller Editor (29.11.2026): Felder fuer die wichtigsten Optionen, alle uebrigen unter 'Weitere Optionen' ----------
(() => {
  const TAG = "schnellwahl-card", SCHEMA = [{"type": "grid", "name": "", "schema": [{"name": "ausblenden", "selector": {"number": {"mode": "box", "step": "any", "unit_of_measurement": "s"}}}, {"name": "kopf_abstand", "selector": {"number": {"mode": "box", "step": "any", "unit_of_measurement": "px"}}}]}, {"name": "abstand", "selector": {"number": {"mode": "box", "step": "any", "unit_of_measurement": "px"}}}, {"name": "bereiche", "selector": {"object": {}}}], LBL = {"ausblenden": "Ausblenden nach", "kopf_abstand": "Abstand zum Kopf", "abstand": "Abstand", "bereiche": "Bereiche", "title": "Titel"};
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
