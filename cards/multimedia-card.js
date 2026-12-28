// multimedia-card v1.62 (28.12.2026): Umschalter Altersmodus wie die anderen (Glas, Rundung 18, gleitet, ziehbar)
// multimedia-card v1.61 (28.12.2026): Rundung der Kaesten 18 statt 10 (gemeinsame Variable --kasten-rundung aus bewegung.js)
// multimedia-card v1.60 (13.12.2026): Radio-Favoriten – Logos fuellen das Kaestchen ganz, gewaehlter Sender mit kleinen Spielt-Balken darunter (bewegen sich nur bei Wiedergabe) statt orangem Ring.
// multimedia-card v1.59 (08.12.2026): Sendungsbild erscheint ohne Seiten-Neuladen – fehlt es, schaut die Karte alle 4 s nach; bei neuer Sendung sofort das bisherige Danach-Bild.
// multimedia-card v1.58 (08.12.2026): Laeuft-Pille kleiner ('Läuft' statt Grossbuchstaben), Punkt pulsiert; Danach-Bild 62x40 passend zu den zwei Zeilen.
// multimedia-card v1.57 (08.12.2026): 'Laeuft gerade' als kleine Pille auf dem Sendungsbild, Titel oben buendig mit dem Bild; Danach-Titel bricht um (Danach + Uhrzeit klein darueber).
// multimedia-card v1.56 (08.12.2026): Sendungsbilder aus /local/tv (tools/tv-epg.py, eigene XMLTV-Quelle) statt Bild-Entitaeten der Integration - die liessen die Verbindung abbrechen.
// multimedia-card v1.55 (08.12.2026): Sendungsbilder nur noch klein von HA (/local/tv, 448x288 via shell_command.tv_bild) statt Originalbild - Originale brachten Safari zum Absturz.
// multimedia-card v1.54 (08.12.2026): Sendungsbilder wieder (wie v1.52) - nur bei laufendem Live-TV und aufgeklapptem Block; XMLTV-Bildentitaeten nur fuer 15 Hauptsender aktiv.
// multimedia-card v1.53 (08.12.2026): Sendungsbilder (v1.52) wieder entfernt - Bildentitaeten der XMLTV-Integration abgeschaltet (Verdacht: Verbindungsabbrueche seit Einschalten).
// multimedia-card v1.51 (06.12.2026): Soundbar – Favoriten/Lautstaerke nur aufgeklappt, Option auto_open klappt bei Wiedergabe automatisch auf.
// multimedia-card v1.50 (06.12.2026): EPG-Balken einfarbig Orange, Deckkraft von schwach zu kraeftig.
// multimedia-card v1.49 (05.12.2026): Sendungsname bricht eingerueckt unter dem Text um (haengender Einzug neben dem Senderlogo).
// multimedia-card v1.48 (05.12.2026): Live-TV-Sendung zugeklappt ueber die volle Kartenbreite statt schmaler Spalte.
// multimedia-card v1.47 (05.12.2026): EPG-Balken als Verlauf hellorange -> Martins Orange, 'Läuft gerade' gruen.
// multimedia-card v1.46 (05.12.2026): EPG-Fortschrittsbalken weiss (wie Toniebox) statt blauem Verlauf.
// multimedia-card v1.45 (05.12.2026): Live TV mit Sendung aus dem XMLTV-EPG (Option epg: true) – zugeklappt Senderlogo + Sendungsname, aufgeklappt Block 'Läuft gerade' mit Zeiten, Fortschritt und 'Danach'.
// multimedia-card v1.44 (03.12.2026): Toniebox ohne Tonie-Bild mit mdi:music-box-outline.
// multimedia-card v1.43 (03.12.2026): Live-TV mit mdi:television, Toniebox ohne Tonie-Bild mit mdi:music-box.
// multimedia-card v1.42 (03.12.2026): Geraete-Symbol auch als eigene SVG (icon: svg:NAME aus /local/icons/).
// multimedia-card v1.41 (02.12.2026): Zeilenhoehe einheitlich 44 px
// multimedia-card v1.40 (02.12.2026): Aktions-Pillen im Kopf – 'Radio ausschalten' (Soundbar spielt Radio) und 'TV ausschalten' (Fernseher an), nur wenn etwas laeuft
// multimedia-card v1.29 (30.11.2026): Geraete starten nach dem Neuladen immer zugeklappt.
// multimedia-card v1.28 (30.11.2026): Toniebox-Popup – Balken im Farbverlauf wie Soundbar-Lautstaerke, Schalter passen wieder in die Karte.
// multimedia-card (30.11.2026): Kartentitel-Groesse aus dem Theme (--ha-card-header-font-size, wie native Karten z. B. Raumklima)
// multimedia-card v1.27 (30.11.2026): Groessen/Rundungen vereinheitlicht – Toniebox-Popup Kaestchen Rundung 10, Umschalter 9/7.
// multimedia-card v1.26 (30.11.2026): runde Knoepfe eckig mit abgerundeten Ecken (Radiosender, Lautstaerke, Toniebox-Popup, eingebettete Mushroom-Steuerung) - wie die Symbol-Rahmen der Ueberschriften.
// multimedia-card v1.25 (30.11.2026): Toniebox-Popup mit Kapitel zurueck/vor.
// multimedia-card v1.24 (30.11.2026): aufgeklappte Steuer-Karten ohne eigenen Rahmen/Hintergrund (wie Beleuchtung).
// multimedia-card v1.23 (30.11.2026): neues Element toniebox-panel-card (Toniebox-Popup im Multimedia-Stil) am Dateiende.
// multimedia-card v1.22 (29.11.2026): visueller Editor (wichtigste Felder + Weitere Optionen).
// multimedia-card v1.21 (29.11.2026: gewaehlter Radiosender mit orangem statt gruenem Ring; Sender wird jetzt auch gemerkt, wenn eine Automation ihn startet (automation.multimedia_radiosender_merken); v1.20 (25.11.2026: Radiosender-Knoepfe 30 px, passen ins Kaestchen; v1.19: jede Zeile als Kaestchen im Apple-Grau (118,118,128 / 12 %) wie Wetterstation, Plus/Minus im Kreis statt Pfeil; v1.18 (23.11.2026): YouTube-Rot blieb faelschlich als 'dunkel' erkannt – jetzt nur Grau/Schwarz wird weiss; v1.17: YouTube-Schriftzug mit rotem Logo (SVG wird hell umgefaerbt statt invertiert), bei Live TV keine Zeile 'Live TV' mehr – Senderlogo + Sendername reichen, 'Default Media Receiver' heisst 'Webradio', Status 'buffering' heisst 'lädt', Lautstaerke in der Skala des Geraets (Option volume_max, Soundbar 40); v1.16: Akku-/Sleeptimer-Zeile noch 4 px hoeher; v1.15: Akku-/Sleeptimer-Zeile naeher am Tonie-Block; v1.14: Tonie-/Cover-Bild ohne Kreis-Hintergrund, Figur buendig links unter dem Namen; v1.13: Tonie-/Cover-Bild linksbuendig unter dem Geraetenamen, Texte rechts daneben ueber die volle Kartenbreite; v1.12: Bild in der Icon-Spalte (verworfen); v1.11: Tonie-/Cover-Bild gross (34 px) links neben Titel und Folge/Interpret; v1.10: Sleeptimer als Mond-Symbol + 'noch x min' in derselben Zeile wie der Akku, App-Schriftzug 13 px; v1.9: Untertext zeilenweise (Titel/Sender oben mit Logo, darunter Folge/Interpret, darunter App), Sleeptimer 'noch x min' ohne Farbe, Schriftzug-Logos fuer Netflix/Prime Video/YouTube/Disney+ aus /local/applogos/; v1.8: Senderlogos mit Namens-Zuordnung (ProSieben, RTL Zwei, hr-fernsehen, Sat.1 ...), Live-TV auch per app_id erkannt; v1.7: links immer Geraete-Icon; Cover, Tonie-Bild, Senderlogo, Radiosender und App-Icon klein (18 px) vor dem Text darunter; v1.6: kleines App-Icon vor dem Text; v1.4: App-Name aus app_id, wenn der TV keine Quelle meldet; v1.3: Toniebox-Akku nur bei laufender Box, beim Laden oder kritisch; v1.2: Radiosender auch bei ausgeschalteter Soundbar im aufgeklappten Bereich; v1.1: Senderlogos bei Live TV aus /local/senderlogos/, automatische Dateinamen-Suche; v1.0) – Multimedia als Liste im Stil der wetterstation-liste-card:
// Status rechts (gruen bei an/Wiedergabe), darunter was laeuft, Bild der aktuellen Wiedergabe (App-Icon/Cover/Tonie) statt Geraete-Icon,
// Radiosender + Lautstaerke (1er-Schritte) bei der Soundbar, Akku/Sleeptimer bei der Toniebox, jede Zeile aufklappbar mit der bisherigen Steuer-Karte.
(() => {
  const TAG = 'multimedia-card';
  if (customElements.get(TAG)) return;

  const C = { green: '#30d158', yellow: '#ffd60a', orange: '#ff9f0a', red: '#ff453a', gray3: '#aeaeb2' };
  const STATE = { off: 'ausgeschaltet', on: 'eingeschaltet', playing: 'Wiedergabe', paused: 'pausiert', buffering: 'lädt', idle: 'Ruhezustand', standby: 'standby', unavailable: 'ausgeschaltet', unknown: 'ausgeschaltet' };
  const ACTIVE = ['on', 'playing', 'paused', 'buffering', 'idle'];

  const CSS = `
    :host { display:block; container-type:inline-size; }
    ha-card { padding:4px 0 8px; overflow:hidden; }
    .hd { font-size:var(--ha-card-header-font-size, 24px); font-weight:400; letter-spacing:-.012em; line-height:48px; padding:12px 16px 4px; color:var(--ha-card-header-color, var(--primary-text-color)); }
    .hdp { display:flex; align-items:center; justify-content:space-between; gap:12px; min-height:48px; } .hdp > span:first-child { min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
    .akb { display:flex; gap:8px; flex:0 0 auto; }
    .akp { flex:0 0 auto; display:flex; align-items:center; gap:6px; height:30px; padding:0 12px 0 10px; border:0; border-radius:15px; background:rgba(118,118,128,.24); color:var(--primary-text-color); font:inherit; font-size:13px; line-height:1; letter-spacing:0; cursor:pointer; -webkit-tap-highlight-color:transparent; white-space:nowrap; }
    .akp ha-icon { --mdc-icon-size:16px; display:flex; } .akp:active { opacity:.6; }
    .body { padding:0 16px; }
    .nw { white-space:nowrap; }
    .r { display:flex; align-items:flex-start; min-height:40px; column-gap:16px; cursor:pointer; -webkit-tap-highlight-color:transparent; }
    .bd { flex:0 0 40px; width:40px; height:40px; display:flex; align-items:center; justify-content:center; }
    .bd ha-icon { --mdc-icon-size:24px; color:var(--state-icon-color, var(--paper-item-icon-color, #44739e)); display:inline-flex; }
    .bd img { width:34px; height:34px; object-fit:cover; border-radius:8px; background:rgba(255,255,255,.06); }
    .bd img.rnd { border-radius:50%; }
    .bd img.logo { object-fit:contain; background:none; border-radius:0; width:38px; }
    .nm { flex:1; min-width:0; font-size:14px; line-height:1.3; padding:10px 0 4px; color:var(--primary-text-color); }
    .nm .sec { display:block; font-size:12px; color:var(--secondary-text-color); line-height:1.35; }
    .nm .sec b { font-weight:500; }
    .th { width:18px; height:18px; object-fit:cover; border-radius:4px; vertical-align:-4px; margin-right:5px; background:rgba(255,255,255,.06); }
    .th.rnd { border-radius:50%; }
    .th.logo { width:auto; max-width:30px; object-fit:contain; background:none; border-radius:0; }
    .th.wm { width:auto; height:13px; max-width:76px; object-fit:contain; background:none; border-radius:0; vertical-align:-1px; }
    .th.inv { filter:invert(1) hue-rotate(180deg); }
    .r.wide { flex-wrap:wrap; }
    .hg { display:flex; align-items:flex-start; } .hg > .th { flex:none; margin-top:-1px; } .hg > span { min-width:0; }
    .sub { flex:0 0 calc(100% - 56px); min-width:0; margin:-8px 0 6px 56px; font-size:12px; line-height:1.35; color:var(--secondary-text-color); }
    .sub .sec { display:block; }
    .sub .sec b { font-weight:500; }
    .sub .sec.blk { display:flex; align-items:center; gap:10px; margin:4px 0 -4px; }
    .tb { flex:0 0 38px; width:38px; height:38px; object-fit:cover; border-radius:6px; }
    .tb.rnd { flex:0 0 24px; width:24px; height:40px; object-fit:cover; object-position:center; border-radius:0; }
    .bt { display:flex; flex-direction:column; min-width:0; }
    .st { padding-top:10px; font-size:14px; line-height:1.3; text-align:right; white-space:nowrap; color:var(--primary-text-color); }
    .chev { flex:0 0 14px; padding-top:13px; color:var(--secondary-text-color); opacity:.7; display:flex; justify-content:flex-end; }
    .chev ha-icon { --mdc-icon-size:13px; display:flex; }
    .chev .m, .dev.open .chev .p { display:none !important; }
    .dev.open .chev .m { display:flex !important; }
    .body > .dev { padding:2px 8px 2px; margin:0 -8px 4px; border-radius:var(--kasten-rundung,18px); background:rgba(118,118,128,.12); }
    .ex { margin:2px 0 10px 56px; display:flex; flex-direction:column; gap:10px; }
    .rad { display:flex; justify-content:space-between; align-items:center; gap:4px; padding-bottom:8px; }
    .rad button { position:relative; width:30px; height:30px; border-radius:8px; border:0; padding:0; background:rgba(255,255,255,.1); cursor:pointer; display:flex; align-items:center; justify-content:center; flex:0 0 30px; -webkit-tap-highlight-color:transparent; }
    .rad button img { width:30px; height:30px; object-fit:cover; border-radius:8px; display:block; } /* v1.60: Logo fuellt das ganze Kaestchen */
    .rad button.on::after { content:''; position:absolute; left:50%; bottom:-9px; width:13px; height:5px; transform:translateX(-50%); --b:var(--primary-text-color);
      background:linear-gradient(var(--b),var(--b)) 0 100%/3px 100% no-repeat, linear-gradient(var(--b),var(--b)) 5px 100%/3px 60% no-repeat, linear-gradient(var(--b),var(--b)) 10px 100%/3px 80% no-repeat; } /* v1.60: Spielt-Balken statt orangem Ring */
    .rad button.on.pl::after { animation:mmeq 1s ease-in-out infinite alternate; }
    @keyframes mmeq { 0% { background-size:3px 40%,3px 100%,3px 55%; } 50% { background-size:3px 100%,3px 45%,3px 90%; } 100% { background-size:3px 65%,3px 80%,3px 35%; } }
    .rad button.off { background:rgba(255,69,58,.18); }
    .rad button.off ha-icon { --mdc-icon-size:16px; color:${C.red}; }
    .vh { display:flex; justify-content:space-between; align-items:baseline; font-size:12px; color:var(--secondary-text-color); }
    .vh b { font-size:14px; font-weight:400; color:var(--primary-text-color); font-variant-numeric:tabular-nums; }
    .vol { display:flex; align-items:center; gap:10px; margin-top:6px; }
    .vol button { width:32px; height:32px; border-radius:9px; border:0; background:rgba(255,255,255,.1); color:var(--primary-text-color); font-size:18px; line-height:1; cursor:pointer; padding:0; flex:0 0 32px; }
    .vb { flex:1; min-width:0; }
    .seg { position:relative; width:100%; height:4px; display:flex; gap:2px; }
    .seg > div { height:100%; border-radius:2px; opacity:.25; }
    .seg > div.on { opacity:1; }
    .seg > .tri { position:absolute; top:5px; width:0; height:0; border-left:4px solid transparent; border-right:4px solid transparent; border-bottom:6px solid #fff; transform:translateX(-50%); filter:drop-shadow(0 0 1px #000); }
    .tk { position:relative; height:12px; margin-top:10px; font-size:10px; line-height:12px; color:var(--secondary-text-color); }
    .tk span { position:absolute; top:0; white-space:nowrap; }
    .fb { display:grid; grid-template-rows:0fr; transition:grid-template-rows .3s ease; }
    .dev.open .fb { grid-template-rows:1fr; }
    .fi { overflow:hidden; min-height:0; }
    .fi > * { display:block; margin:0; --ha-card-background:transparent; --card-background-color:transparent; --ha-card-box-shadow:none; --ha-card-border-width:0; --ha-card-border-color:transparent; --ha-card-backdrop-filter:none; --control-border-radius:9px; --icon-border-radius:9px; }
    .epg { margin:4px 0 8px; padding:12px 14px; border-radius:10px; background:rgba(118,118,128,.12); }
    .epg .el { display:inline-flex; align-items:center; gap:6px; font-size:10px; font-weight:700; letter-spacing:.08em; text-transform:uppercase; color:${C.green}; }
    .epg .el i { width:6px; height:6px; border-radius:50%; background:${C.green}; animation:epgp 1.6s infinite; }
    @keyframes epgp { 50% { opacity:.25; } }
    .epg .et { font-family:'Space Grotesk Variable','Space Grotesk',-apple-system,sans-serif; font-size:18px; font-weight:600; line-height:1.25; margin-top:5px; color:var(--primary-text-color); }
    .epg .eg { font-size:12px; color:var(--secondary-text-color); margin-top:2px; }
    .epg .ep { height:4px; border-radius:2px; background:rgba(255,255,255,.15); margin-top:10px; overflow:hidden; }
    .epg .ep b { display:block; height:100%; border-radius:2px; background:linear-gradient(90deg,rgba(245,99,0,.2),#f56300); } /* v1.50: Martins Orange, von schwach zu kraeftig */
    .epg .ez { display:flex; justify-content:space-between; font-size:11px; color:var(--secondary-text-color); margin-top:5px; font-variant-numeric:tabular-nums; }
    .epg .ez .rs { color:var(--primary-text-color); font-weight:600; }
    .epg .en { display:flex; gap:10px; align-items:flex-start; margin-top:10px; padding-top:10px; border-top:1px solid rgba(255,255,255,.07); font-size:13px; color:var(--primary-text-color); min-width:0; }
    .epg .en .tm { font-size:12px; color:var(--secondary-text-color); font-variant-numeric:tabular-nums; flex:none; }
    .epg .en .nt { min-width:0; line-height:1.3; margin-top:2px; } /* v1.57: Danach-Titel bricht um statt '...' */
    .epg .en .nb { min-width:0; flex:1; } .epg .en .nh { display:flex; gap:6px; align-items:baseline; }
    .epg .ew { position:relative; flex:none; line-height:0; } .epg .eh .et { margin-top:0; } /* v1.57: Titel oben buendig mit dem Bild */
    .epg .lv { position:absolute; left:5px; bottom:5px; display:inline-flex; align-items:center; gap:4px; padding:2px 5px 2px 4px; border-radius:99px; background:rgba(0,0,0,.45); font-size:9px; font-weight:500; letter-spacing:.02em; line-height:1; color:rgba(255,255,255,.88); -webkit-backdrop-filter:blur(4px); backdrop-filter:blur(4px); }
    .epg .lv i { width:4px; height:4px; border-radius:50%; background:${C.green}; animation:epgp 1.6s infinite; } /* v1.58: Punkt pulsiert wie vorher */
    .epg .eh { display:flex; gap:12px; align-items:flex-start; } .epg .eb { min-width:0; flex:1; } /* v1.52: Sendungsbild wie Fernsehzeitung */
    .epg .ei { width:112px; height:72px; flex:none; border-radius:8px; object-fit:cover; background:rgba(118,118,128,.2); }
    .epg .ni { width:62px; height:40px; /* v1.58: so hoch wie die zwei Zeilen daneben */ flex:none; border-radius:6px; object-fit:cover; background:rgba(118,118,128,.2); }
    .epg .en .l { font-size:10px; font-weight:700; letter-spacing:.06em; color:var(--secondary-text-color); opacity:.7; text-transform:uppercase; margin-right:6px; }
    @container (max-width: 400px) { .nm .sec { font-size:11px; } .tk { font-size:9px; } }
  `;

  const morph = (a, b) => {
    const an = Array.from(a.childNodes), bn = Array.from(b.childNodes);
    bn.forEach((y, i) => {
      const x = an[i];
      if (!x) { a.appendChild(y); return; }
      if (x.nodeType !== y.nodeType || x.nodeName !== y.nodeName) { a.replaceChild(y, x); return; }
      if (x.nodeType !== 1) { if (x.nodeValue !== y.nodeValue) x.nodeValue = y.nodeValue; return; }
      if (!x.localName.includes('-')) Array.from(x.attributes).forEach((at) => { if (!y.hasAttribute(at.name)) x.removeAttribute(at.name); });
      Array.from(y.attributes).forEach((at) => { if (x.getAttribute(at.name) !== at.value) x.setAttribute(at.name, at.value); });
      if (!x.hasAttribute('data-keep')) morph(x, y);
    });
    for (let i = an.length - 1; i >= bn.length; i--) a.removeChild(an[i]);
  };
  // v1.24: eingebettete Steuer-Karten ohne eigenen Rahmen/Hintergrund (wie Beleuchtung)
  const FLAT = (el, d = 0) => { if (!el || d > 8) return false; const sr = el.shadowRoot; const hc = sr && sr.querySelector('ha-card');
    if (hc) { [['background', 'transparent'], ['box-shadow', 'none'], ['border', 'none'], ['border-radius', '0'], ['backdrop-filter', 'none'], ['-webkit-backdrop-filter', 'none']].forEach(([k, v]) => hc.style.setProperty(k, v, 'important'));
      if (!sr.querySelector('style[data-flach]')) { const st = document.createElement('style'); st.dataset.flach = '1'; st.textContent = 'ha-card::before,ha-card::after{content:none!important}'; sr.appendChild(st); } return true; }
    let ok = false; [...(sr ? sr.children : []), ...el.children].forEach((x) => { if (x.nodeType === 1 && x.localName !== 'style') ok = FLAT(x, d + 1) || ok; }); return ok; };
  const esc = (s) => String(s == null ? '' : s).replace(/[<>&"]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' }[c]));
  // v1.42: svg:NAME = eigenes Symbol aus /local/icons/NAME.svg (als Maske, folgt der Textfarbe; auch Strich-Icons)
  const ico = (icon, col = '') => { if (String(icon).startsWith('svg:')) { const u = `url(/local/icons/${esc(String(icon).slice(4))}.svg) center/contain no-repeat`;
    return `<ha-icon style="display:inline-block;flex:none;width:var(--mdc-icon-size,24px);height:var(--mdc-icon-size,24px);background:currentColor;-webkit-mask:${u};mask:${u};${col ? `color:${col};` : ''}"></ha-icon>`; }
    return `<ha-icon icon="${esc(icon)}"${col ? ` style="color:${col}"` : ''}></ha-icon>`; };
  // Senderlogo-Kandidaten aus dem Sendernamen (Dateinamen wie im Paket tv-logo/tv-logos: klein, Bindestriche, -de)
  const slug = (n) => String(n || '').toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
    .replace(/\+/g, ' plus ').replace(/&/g, ' and ').replace(/\(.*?\)/g, ' ').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  // Sendernamen, die anders heissen als die Logo-Datei (Schluessel: Name klein ohne Bindestriche/HD)
  const ALIAS = { pro7: 'pro-sieben', prosieben: 'pro-sieben', pro7maxx: 'pro-sieben-maxx', prosiebenmaxx: 'pro-sieben-maxx', prosiebenfun: 'pro-sieben-fun',
    rtl2: 'rtl-zwei', rtlzwei: 'rtl-zwei', rtltelevision: 'rtl', superrtl: 'rtl-super', rtlsuper: 'rtl-super', rtlup: 'rtl-up', rtlnitro: 'nitro', nitro: 'nitro',
    sat1: 'sat-1', sat1gold: 'sat-1-gold', sat1emotions: 'sat-1-emotions', kabel1: 'kabel-eins', kabeleins: 'kabel-eins', kabel1doku: 'kabel-eins-doku', kabeleinsdoku: 'kabel-eins-doku',
    hr: 'hr', hrfernsehen: 'hr', hessischerrundfunk: 'hr', br: 'br-fernsehen', brfernsehen: 'br-fernsehen', ard: 'das-erste', daserste: 'das-erste', erste: 'das-erste',
    zdfneo: 'zdf-neo', zdfinfo: 'zdf-info', ntv: 'ntv', tele5: 'tele-5', servustv: 'servus-tv-deutchland', swrfernsehen: 'swr', swr: 'swr', swrbw: 'swr-bw',
    ndrfernsehen: 'ndr', wdrfernsehen: 'wdr', mdrfernsehen: 'mdr', rbbfernsehen: 'rbb-fernsehen', srfernsehen: 'sr-fernsehen', eurosport: 'eurosport-1', eurosport1: 'eurosport-1',
    eurosport2: 'eurosport-2', sport1: 'sport1', '3sat': '3sat', kika: 'kika', arte: 'arte', phoenix: 'phoenix', welt: 'welt', n24doku: 'n24-doku', weltdoku: 'n24-doku',
    tagesschau24: 'tagesschau24', ardalpha: 'ard-alpha', one: 'one', dmax: 'dmax', sixx: 'sixx', vox: 'vox', voxup: 'vox-up', tlc: 'tlc', comedycentral: 'comedy-central', disneychannel: 'disney-channel', toggoplus: 'toggo-plus' };
  const logoCands = (name, base) => {
    const full = slug(name), nohd = slug(String(name).replace(/\b(u?hd|sd)\b/ig, ' ')), nodot = slug(String(name).replace(/\b(u?hd|sd)\b/ig, ' ').replace(/[.\s]+(?=\d)/g, ''));
    const out = [];
    const key = nohd.replace(/-/g, '').replace(/de$/, ''), first = nohd.split('-')[0];
    [ALIAS[key], nohd, nodot, full, nohd.replace(/-/g, ''), ALIAS[first], first].forEach((x) => { if (x && !out.includes(x)) out.push(x); });
    return out.map((x) => `${base}${x}-de.png`);
  };
  // App-Namen, wenn der TV weder source noch app_name liefert (nur app_id)
  const APPS = { 'com.webos.app.recordings': 'Aufnahmen ansehen', 'com.webos.app.livetv': 'Live TV', 'com.webos.app.tvguide': 'TV-Programm', 'com.webos.app.home': 'Startseite',
    'com.webos.app.hdmi1': 'HDMI 1', 'com.webos.app.hdmi2': 'HDMI 2', 'com.webos.app.hdmi3': 'HDMI 3', 'com.webos.app.hdmi4': 'HDMI 4', 'com.webos.app.mediadiscovery': 'Media Player',
    'com.webos.app.photovideo': 'Media Player', 'com.webos.app.music': 'Musik', 'com.webos.app.browser': 'Browser', 'com.webos.app.screensaver': 'Bildschirmschoner',
    'netflix': 'Netflix', 'youtube.leanback.v4': 'YouTube', 'amazon': 'Prime Video', 'com.disney.disneyplus-prod': 'Disney+', 'de.ard.mediathek': 'ARD Mediathek' };
  // Kleines Icon vor dem App-Text, wenn der TV nur app_id meldet
  const APPICON = { 'com.webos.app.recordings': ['mdi:record-circle-outline', '#ff453a'], 'com.webos.app.livetv': ['mdi:television', ''], 'com.webos.app.tvguide': ['mdi:television-guide', ''],
    'com.webos.app.hdmi1': ['mdi:hdmi-port', ''], 'com.webos.app.hdmi2': ['mdi:hdmi-port', ''], 'com.webos.app.hdmi3': ['mdi:hdmi-port', ''], 'com.webos.app.hdmi4': ['mdi:hdmi-port', ''],
    'com.webos.app.mediadiscovery': ['mdi:folder-play-outline', ''], 'com.webos.app.photovideo': ['mdi:folder-play-outline', ''], 'com.webos.app.music': ['mdi:music', ''], 'com.webos.app.browser': ['mdi:web', ''] };
  const appName = (id) => { if (!id) return ''; if (APPS[id]) return APPS[id]; const t = String(id).split('.').pop().replace(/[-_]+/g, ' '); return t.charAt(0).toUpperCase() + t.slice(1); };
  // Schriftzug-Logos der Apps (Dateien in /local/applogos/, .svg oder .png)
  const WORDMARK = { netflix: 'netflix', amazon: 'prime-video', 'prime video': 'prime-video', 'youtube.leanback.v4': 'youtube', youtube: 'youtube', 'com.disney.disneyplus-prod': 'disney-plus', 'disney+': 'disney-plus' };
  const hhmm = (d) => String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
  // v1.45: EPG (Integration XMLTV EPG, Sensoren sensor.<sender>_de_program_current / _upcoming)
  const enorm = (n) => String(n || '').toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
    .replace(/\(.*?\)/g, ' ').replace(/\+/g, 'plus').replace(/\b(u?hd|sd)\b/g, ' ').replace(/[^a-z0-9]+/g, '');
  // LG-Sendernamen, die anders heissen als im EPG (Ziel = Sensor-Kuerzel)
  const EPGALIAS = { pro7: 'prosieben', pro7maxx: 'prosieben_maxx', rtl2: 'rtlzwei', rtlii: 'rtlzwei', kabel1: 'kabel_eins', kabel1doku: 'kabel_eins_doku', ard: 'das_erste', erste: 'das_erste',
    rtlnitro: 'nitro', eurosport: 'eurosport_1', weltdoku: 'n24_doku', nickelodeon: 'nick', servustv: 'servus_tv_oesterreich', servustvdeutschland: 'servus_tv_oesterreich', rtltelevision: 'rtl',
    nitv: 'ntv', euronews: 'euronews_ger', france24: 'france_24_engl', aljazeeraenglish: 'al_jazeera', cnn: 'cnn_international', bbcworld: 'bbc_world_news', nhkworld: 'nhk_world_tv', weltderwunder: 'welt_der_wunder_tv' };
  // Regionale Dritte (WDR Koeln, SWR BW, NDR FS NDS, BR Sued, hr-fernsehen, MDR Sachsen, rbb Berlin ...)
  const EPGREG = [['swr', 'swrsr'], ['sr', 'swrsr'], ['wdr', 'wdr'], ['ndr', 'ndr'], ['mdr', 'mdr'], ['rbb', 'rbb'], ['br', 'br'], ['hr', 'hr']];
  const epgFind = (H, name, map) => {
    const ok = (e) => H.states[e] && !['unavailable', 'unknown'].includes(H.states[e].state);
    if (map && map[name]) { const e = String(map[name]).includes('.') ? map[name] : `sensor.${map[name]}_de_program_current`; return ok(e) ? e : null; }
    const k = enorm(name), id = (sl) => `sensor.${sl}_de_program_current`;
    if (!k) return null;
    if (EPGALIAS[k] && ok(id(EPGALIAS[k]))) return id(EPGALIAS[k]);
    const idx = {};
    Object.keys(H.states).forEach((e) => { const m = /^sensor\.(.+)_de_program_current$/.exec(e); if (!m || !ok(e)) return;
      idx[m[1].replace(/_/g, '')] = e; const fn = enorm(String(H.states[e].attributes.friendly_name || '').replace(/ aktuelles Programm$/i, '')); if (fn && !idx[fn]) idx[fn] = e; });
    if (idx[k]) return idx[k];
    for (const [p, sl] of EPGREG) if (k.startsWith(p) && ok(id(sl))) return id(sl);
    let best = ''; Object.keys(idx).forEach((x) => { if (x.length >= 3 && k.startsWith(x) && x.length > best.length) best = x; });
    return best ? idx[best] : null;
  };
  const epgGet = (H, name, map) => {
    const ce = epgFind(H, name, map); if (!ce) return null;
    const rd = (e) => { const s = H.states[e]; if (!s || ['unavailable', 'unknown'].includes(s.state)) return null; const a = s.attributes;
      const st = new Date(a.start), en = new Date(a.end); return { title: a.title || s.state, sub: a.subtitle || '', cat: Array.isArray(a.category) ? a.category[0] : (a.category || ''), st, en }; };
    let cur = rd(ce), nxt = rd(ce.replace(/_current$/, '_upcoming'));
    const now = Date.now();
    if (cur && cur.en.getTime() <= now && nxt && nxt.st.getTime() <= now) { cur = nxt; nxt = null; }
    if (!cur || isNaN(cur.st) || isNaN(cur.en)) return null;
    if (nxt && (isNaN(nxt.st) || nxt.st.getTime() < cur.en.getTime() - 60000)) nxt = null;
    return { cur, nxt };
  };

  class MultimediaCard extends HTMLElement {
    /* v1.56: Sendungsbilder ohne Bild-Entitaeten (die liessen die Verbindung abbrechen). HA (tools/tv-epg.py) legt nur das laufende
       und naechste Bild klein ab: /local/tv/jetzt.jpg, danach.jpg + aktuell.json. Geladen erst, wenn der Block aufgeklappt ist. */
    _tvi(kind, sender) {
      // v1.59: Bild ohne Neuladen – fehlt es (Umschalten, neue Sendung), alle 4 s nachsehen (max. 6 Min.), sonst alle 30 s
      const now = Date.now(), j = this._tvJ && this._tvJ.sender === sender ? this._tvJ : null;
      if (kind === 'jetzt') {
        const need = !(j && j.jetzt && j.jetzt.e * 1000 > now);
        if (!need) this._tvW = 0; else if (!this._tvW || this._tvWs !== sender) { this._tvW = now; this._tvWs = sender; }
        const fast = need && now - this._tvW < 360000;
        if (!this._tvF || now - this._tvF > (fast ? 4000 : 30000)) { this._tvF = now;
          fetch('/local/tv/aktuell.json?t=' + now, { cache: 'no-store' }).then((r) => r.ok ? r.json() : null).then((d) => {
            if (d && JSON.stringify(d) !== JSON.stringify(this._tvJ)) { this._tvJ = d; this._last = ''; this._render(); } }).catch(() => {}); }
        if (fast && !this._tvT) this._tvT = setTimeout(() => { this._tvT = 0; this._last = ''; this._render(); }, 4000);
      }
      let o = j && j[kind], f = kind;
      // neue Sendung hat begonnen, Datei noch nicht nachgezogen: das bisherige Danach-Bild ist jetzt das laufende
      if (kind === 'jetzt' && !(o && o.e * 1000 > now) && j && j.danach && j.danach.s * 1000 <= now) { o = j.danach; f = 'danach'; }
      if (kind === 'danach' && o && o.s * 1000 <= now) o = null;
      const bad = this._tvBad && o && this._tvBad[o.v];
      if (!o || o.e * 1000 <= now || (bad && now - bad < 20000)) return '';
      return `/local/tv/${f}.jpg?v=${o.v}`;
    }
    _tvErr(src) { const m = /[?&]v=([^&]+)/.exec(src || ''); if (!m) return; (this._tvBad = this._tvBad || {})[m[1]] = Date.now(); this._tvF = 0; this._last = ''; this._render(); }
    setConfig(c) {
      if (!c || !Array.isArray(c.devices)) throw new Error('devices fehlt');
      this._c = c; this._cards = {}; this._last = ''; this._badWm = this._badWm || new Set();
      this._open = this._open || {}; // v1.29: startet nach Neuladen immer zugeklappt (nicht mehr gemerkt)
    }
    getCardSize() { return 6; }
    connectedCallback() { this._iv = setInterval(() => { this._last = ''; this._render(); }, 60000); }
    disconnectedCallback() { clearInterval(this._iv); clearTimeout(this._tvT); this._tvT = 0; }
    getGridOptions() { return { columns: 12, rows: 'auto' }; }
    set hass(h) {
      this._hass = h; this._render();
      Object.values(this._cards).forEach((el) => { if (el) el.hass = h; });
    }

    // Schriftzug mit dunkler Schrift (YouTube) hell machen: SVG laden, dunkle Fuellfarben -> weiss, Rot bleibt rot
    _wmLight(url) {
      const m = this._wmL || (this._wmL = {});
      if (url in m) return m[url];
      m[url] = '';
      fetch(url).then((r) => (r.ok ? r.text() : Promise.reject())).then((t) => {
        const dark = (c) => { if (/^black$/i.test(c)) return true; let h = c.slice(1); if (h.length === 3) h = h.split('').map((x) => x + x).join(''); const n = parseInt(h, 16); return Math.max(n >> 16, (n >> 8) & 255, n & 255) < 90; };
        t = t.replace(/(fill\s*[=:]\s*["']?)(#[0-9a-f]{6}\b|#[0-9a-f]{3}\b|black)/gi, (x, pre, c) => (dark(c) ? pre + '#fff' : x)).replace(/<svg\b(?![^>]*\sfill=)/i, '<svg fill="#fff"');
        m[url] = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(t); this._last = ''; this._render();
      }).catch(() => { m[url] = null; this._last = ''; this._render(); });
      return '';
    }
    _render() {
      const H = this._hass; if (!H || !this._c) return;
      const root = this.shadowRoot || this.attachShadow({ mode: 'open' });
      if (!root.querySelector('ha-card')) {
        root.innerHTML = `<style>${CSS}</style><ha-card></ha-card>`;
        root.querySelector('ha-card').addEventListener('click', (ev) => this._click(ev));
        // Senderlogo nicht gefunden -> naechsten Kandidaten probieren
        root.addEventListener('error', (ev) => { const im = ev.target; if (!im || im.tagName !== 'IMG' || !im.dataset.alt) return;
          const alt = im.dataset.alt.split('|').filter(Boolean); if (!alt.length) { if (im.dataset.wm) { this._badWm.add(im.dataset.wm); this._last = ''; this._render(); return; } im.style.visibility = 'hidden'; return; } im.dataset.alt = alt.slice(1).join('|'); im.src = alt[0]; }, true);
      }
      let html;
      try { html = this._html(); } catch (e) { console.error(TAG, e); html = `<div style="padding:12px;color:${C.red}">${TAG} Fehler: ${esc(e && e.message || e)}</div>`; }
      if (html !== this._last) { const t = document.createElement('template'); t.innerHTML = html; morph(root.querySelector('ha-card'), t.content); this._last = html; }
      this._mountCards(root);
    }

    async _mountCards(root) {
      for (const [i, d] of this._c.devices.entries()) {
        if (!d.card || !this._open[i] || this._cards[i]) continue;
        this._cards[i] = null;
        const helpers = await window.loadCardHelpers();
        const el = helpers.createCardElement(d.card);
        el.hass = this._hass;
        this._cards[i] = el;
      }
      Object.entries(this._cards).forEach(([i, el]) => {
        const slot = root.querySelector(`[data-slot="${i}"]`);
        if (el && slot && el.parentNode !== slot) { slot.appendChild(el); [0, 100, 400, 1200, 3000].forEach((t) => setTimeout(() => FLAT(el), t)); }
      });
    }

    _click(ev) {
      const H = this._hass, t = ev.target;
      const radio = t.closest('[data-radio]');
      if (radio) {
        ev.stopPropagation();
        const d = this._c.devices[+radio.dataset.dev], r = d.radio[+radio.dataset.radio];
        if (r.automation) H.callService('automation', 'trigger', { entity_id: r.automation });
        if (this._c.radio_helper) H.callService('input_text', 'set_value', { entity_id: this._c.radio_helper, value: r.station === false ? '' : r.name });
        return;
      }
      const ak = t.closest('[data-akp]');
      if (ak) { ev.stopPropagation(); H.callService('media_player', 'turn_off', { entity_id: ak.dataset.e });
        if (ak.dataset.akp === 'radio' && this._c.radio_helper) H.callService('input_text', 'set_value', { entity_id: this._c.radio_helper, value: '' }); return; }
      const off = t.closest('[data-off]');
      if (off) {
        ev.stopPropagation();
        H.callService('media_player', 'turn_off', { entity_id: off.dataset.off });
        if (this._c.radio_helper) H.callService('input_text', 'set_value', { entity_id: this._c.radio_helper, value: '' });
        return;
      }
      const vol = t.closest('[data-vol]');
      if (vol) {
        ev.stopPropagation();
        const id = vol.dataset.ent, s = H.states[id], cur = s && s.attributes.volume_level != null ? +s.attributes.volume_level : 0;
        const vm = +vol.dataset.max || 100, nv = Math.max(0, Math.min(1, (Math.round(cur * vm) + (+vol.dataset.vol)) / vm));
        H.callService('media_player', 'volume_set', { entity_id: id, volume_level: nv });
        return;
      }
      const row = t.closest('.r'); if (!row) return;
      const i = +row.dataset.i, d = this._c.devices[i];
      const ht = d.head_tap === 'card' ? d.card && d.card.tap_action : d.head_tap;
      if (ht && !t.closest('.chev')) { this._action(ht, d.entity); return; }
      this._open[i] = !this._open[i];
      
      row.parentElement.classList.toggle('open', !!this._open[i]);
      this._last = ''; this._render();
    }
    _action(a, ent) {
      const H = this._hass;
      if (a.action === 'fire-dom-event' && a.browser_mod) { H.callService('browser_mod', a.browser_mod.service.split('.')[1] || 'popup', a.browser_mod.data || {}); return; }
      if (a.action === 'perform-action' || a.action === 'call-service') { const [dm, sv] = (a.perform_action || a.service).split('.'); H.callService(dm, sv, a.data || a.service_data || {}, a.target); return; }
      this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: a.entity || ent }, bubbles: true, composed: true }));
    }

    _html() {
      const H = this._hass, out = [];
      const sender = this._c.radio_helper && H.states[this._c.radio_helper] ? H.states[this._c.radio_helper].state : '';
      // v1.40: Aktions-Pillen im Kopf – nur wenn etwas laeuft (Radio ausschalten, TV ausschalten)
      const on = (e) => { const x = H.states[e]; return !!x && ['on', 'playing', 'paused', 'buffering'].includes(x.state); };
      const TVRE = /_tv\b|_tv_|television|webos/i, tvs = this._c.devices.filter((d) => TVRE.test(d.entity) && on(d.entity)), tvOn = tvs.length > 0;
      const pills = [];
      if (this._c.pillen !== false) {
        this._c.devices.filter((d) => Array.isArray(d.radio) && d.radio.length && on(d.entity) && (sender || !tvOn)).forEach((d) => pills.push(`<button class="akp" data-akp="radio" data-e="${esc(d.entity)}"><ha-icon icon="mdi:radio-off" style="color:${C.red}"></ha-icon>Radio ausschalten</button>`));
        tvs.forEach((d) => pills.push(`<button class="akp" data-akp="tv" data-e="${esc(d.entity)}"><ha-icon icon="mdi:television-off" style="color:${C.red}"></ha-icon>${tvs.length > 1 ? esc(d.name || 'TV') + ' ausschalten' : 'TV ausschalten'}</button>`));
      }
      if (this._c.title !== false || pills.length) out.push(`<div class="hd hdp"><span>${this._c.title !== false ? esc(this._c.title || 'Multimedia') : ''}</span><span class="akb">${pills.join('')}</span></div>`);
      const rows = this._c.devices.map((d, i) => {
        const s = H.states[d.entity], st = s ? s.state : 'unavailable', a = (s && s.attributes) || {};
        const act = ACTIVE.includes(st), green = st === 'on' || st === 'playing';
        // v1.51: auto_open – bei Start der Wiedergabe aufklappen, beim Ausschalten zuklappen (von Hand zuklappen bleibt bis zum naechsten Start)
        if (d.auto_open) { this._prevAct = this._prevAct || {}; const was = this._prevAct[i]; if (act !== was) { if (act) this._open[i] = true; else if (was) this._open[i] = false; } this._prevAct[i] = act; }
        // Bild der aktuellen Wiedergabe
        const pic = act && a.entity_picture ? a.entity_picture : '';
        const live = act && d.channel_logos && (/live\s*tv/i.test(String(a.source || a.app_name || '')) || a.app_id === 'com.webos.app.livetv') && a.media_title && a.media_title !== a.source;
        const ai = act && !(a.app_name || a.source) && APPICON[a.app_id];
        const ep = live && d.epg ? epgGet(H, a.media_title, d.epg_map) : null;
        // Links immer das Geraete-Icon; was laeuft, kommt klein vor den Text darunter
        const badge = ico(d.icon || a.icon || 'mdi:speaker');
        let th = pic ? `<img class="th${d.round_picture ? ' rnd' : ''}" src="${esc(pic)}" alt="">` : '';
        if (live) {
          const cands = (d.logo_map && d.logo_map[a.media_title] ? [d.channel_logos + d.logo_map[a.media_title]] : []).concat(logoCands(a.media_title, d.channel_logos));
          th = `<img class="th logo" src="${esc(cands[0])}" data-alt="${esc(cands.slice(1).concat(pic ? [pic] : []).join('|'))}" alt="">`;
        }
        if (!th && ai) th = `<ha-icon icon="${ai[0]}" style="--mdc-icon-size:13px;vertical-align:1px;margin-right:4px;color:${ai[1] || 'var(--secondary-text-color)'}"></ha-icon>`;
        // Was laeuft
        const lines = [];
        if (act) {
          if (d.radio && sender && sender !== 'unknown') { const rs = d.radio.find((r) => r.name === sender); lines.push((rs && rs.image ? `<img class="th" src="${esc(rs.image)}" alt="">` : th) + `Radio · ${esc(sender)}`); }
          else {
            // Zeile 1: Logo + Titel/Sender, darunter Interpret bzw. Folge, darunter App/Quelle
            const app0 = a.app_name || a.source || appName(a.app_id), app = /^default media receiver$/i.test(app0) ? 'Webradio' : app0;
            const wk = !live && (WORDMARK[a.app_id] || WORDMARK[String(app).toLowerCase()]);
            let t1 = th;
            if (wk && !this._badWm.has(wk)) { const base = d.app_logos || '/local/applogos/';
              const lt = wk === 'youtube' ? this._wmLight(base + wk + '.svg') : undefined;
              t1 = `<img class="th wm${lt === null ? ' inv' : ''}" src="${esc(lt || base + wk + '.svg')}"${lt === '' ? ' style="opacity:0"' : ''} data-alt="${esc(base + wk)}.png" data-wm="${wk}" alt="${esc(app)}">`; }
            const title = ep ? ep.cur.title : (a.media_title && a.media_title !== app ? a.media_title : '');
            const artist = a.media_artist && a.media_artist !== title && a.media_artist !== app ? a.media_artist : '';
            const hasWm = wk && !this._badWm.has(wk);
            // Bild (Tonie/Cover) gross links neben Titel + Folge/Interpret
            if (title && pic && !live && !hasWm && th.startsWith('<img')) { lines.push({ blk: `<img class="tb${d.round_picture ? ' rnd' : ''}" src="${esc(pic)}" alt=""><span class="bt"><span>${esc(title)}</span>${artist ? `<span>${esc(artist)}</span>` : ''}${app ? `<span>${esc(app)}</span>` : ''}</span>` }); }
            else if (title) { lines.push(ep ? `<span class="hg">${t1}<span>${esc(title)}</span></span>` : t1 + esc(title)); /* v1.49: Umbruch eingerueckt unter dem Text */ if (artist) lines.push(esc(artist)); if (app && !hasWm && !live) lines.push(esc(app)); }
            else if (hasWm) { lines.push(t1); if (artist) lines.push(esc(artist)); }
            else if (app || t1) { lines.push(t1 + esc(app)); if (artist) lines.push(esc(artist)); }
          }
        }
        // Akku nur bei laufender Box, beim Laden oder wenn kritisch (≤ 20 %)
        const bv = d.battery && H.states[d.battery] ? parseFloat(H.states[d.battery].state) : NaN;
        const bShow = act || bv <= 20 || (d.charging && H.states[d.charging] && H.states[d.charging].state === 'on');
        if (d.battery && H.states[d.battery] && bShow) {
          const b = Math.round(parseFloat(H.states[d.battery].state)), ch = d.charging && H.states[d.charging] && H.states[d.charging].state === 'on';
          const bc = b <= 20 ? C.red : b <= 50 ? C.yellow : C.green;
          let ln = isNaN(b) ? '' : `<span class="nw"><b style="color:${bc}">Akku ${b} %</b>${ch ? ` <ha-icon icon="mdi:lightning-bolt" style="--mdc-icon-size:11px;vertical-align:-1px;color:${bc}"></ha-icon>` : ''}</span>`;
          const sl = d.sleeptimer && H.states[d.sleeptimer];
          if (sl && sl.state === 'on') { const u = sl.attributes.sleep_until ? new Date(sl.attributes.sleep_until) : null, m = u && !isNaN(u) ? Math.max(0, Math.ceil((u - Date.now()) / 60000)) : null;
            ln += `${ln ? ' · ' : ''}<ha-icon icon="mdi:sleep" style="--mdc-icon-size:12px;vertical-align:-1px;margin-right:2px"></ha-icon>${m != null ? `noch ${m} min` : 'aktiv'}`; }
          if (ln) lines.push(`<span class="nw">${ln}</span>`);
        }
        const sec = lines.map((l) => (l && l.blk ? `<span class="sec blk">${l.blk}</span>` : `<span class="sec">${l}</span>`)).join('');
        // Mit grossem Bild (Tonie/Cover): Untertext ueber die volle Breite unter Name + Status
        const wide = lines.some((l) => l && l.blk) || !!ep; // v1.48: Sendung ueber die volle Breite (unter dem Status), wie Saugroboter
        const row = `<div class="r${wide ? ' wide' : ''}" data-i="${i}"><div class="bd">${badge}</div><div class="nm">${esc(d.name || a.friendly_name || d.entity)}${wide ? '' : sec}</div>
          <div class="st" style="${green ? `color:${C.green}` : ''}">${esc(STATE[st] || st)}</div><div class="chev"><ha-icon class="p" icon="mdi:plus-circle-outline"></ha-icon><ha-icon class="m" icon="mdi:minus-circle-outline"></ha-icon></div>${wide ? `<div class="sub">${sec}</div>` : ''}</div>`;
        // Radio + Lautstaerke (nur wenn an)
        let ex = '';
        if (this._open[i] && (d.radio || (act && d.volume))) { // v1.51: Favoriten + Lautstaerke nur noch im aufgeklappten Bereich
          let rad = '';
          if (d.radio) rad = `<div class="rad">${d.radio.map((r, k) => `<button data-dev="${i}" data-radio="${k}" class="${act && (sender === r.name || (r.station === false && (!sender || sender === 'unknown') && new RegExp(r.name, 'i').test(String(a.media_title || '') + ' ' + String(a.app_name || '')))) ? 'on' : ''}${st === 'playing' ? ' pl' : ''}" aria-label="${esc(r.name)}"><img src="${esc(r.image)}" alt=""></button>`).join('')}
${act ? `<button class="off" data-off="${esc(d.entity)}" aria-label="Aus">${ico('mdi:power')}</button>` : ''}</div>`;
          let vol = '';
          if (act && d.volume && a.volume_level != null) {
            // Lautstaerke in der Skala des Geraets (z. B. LG-Soundbar 0–40), Balken weiter in Prozent
            const vm = d.volume_max || 100, v = Math.round(a.volume_level * 100), vv = Math.round(a.volume_level * vm);
            const zones = [[0, 30, C.green], [30, 60, C.yellow], [60, 100, C.red]];
            const G = `linear-gradient(90deg,${C.green} 15%,${C.yellow} 45%,${C.orange} 70%,${C.red} 90%)`;
            const segs = zones.map(([f, to], k) => { const w = to - f; return `<div class="${k === 0 || v > f ? 'on' : ''}" style="flex:0 0 calc(${w}% - 2px);background-image:${G};background-size:${(10000 / w).toFixed(1)}% 100%;background-position:${w >= 99.9 ? 0 : (f / (100 - w) * 100).toFixed(2)}% 0"></div>`; }).join('');
            vol = `<div><div class="vh"><span>Lautstärke</span><b>${vv}</b></div><div class="vol"><button data-vol="-1" data-max="${vm}" data-ent="${esc(d.entity)}" aria-label="Leiser">−</button>
              <div class="vb"><div class="seg">${segs}<i class="tri" style="left:${Math.max(1, Math.min(99, v))}%"></i></div>
              <div class="tk"><span style="left:0">0</span><span style="left:30%">${Math.round(vm * 0.3)}</span><span style="left:60%">${Math.round(vm * 0.6)}</span><span style="right:0">${vm}</span></div></div>
              <button data-vol="1" data-max="${vm}" data-ent="${esc(d.entity)}" aria-label="Lauter">+</button></div></div>`;
          }
          ex = `<div class="ex">${rad}${vol}</div>`;
        }
        if (ep && this._open[i]) {
          const c = ep.cur, cImg = this._tvi('jetzt', a.media_title), nImg = ep.nxt ? this._tvi('danach', a.media_title) : '', now = Date.now(), tot = c.en - c.st, pct = tot > 0 ? Math.max(0, Math.min(100, (now - c.st) / tot * 100)) : 0, rest = Math.max(0, Math.ceil((c.en - now) / 60000));
          const g = [c.sub, c.cat].filter(Boolean).join(' · ');
          const lbl = `<span class="el"><i></i>Läuft gerade</span>`, head = `<div class="et">${esc(c.title)}</div>${g ? `<div class="eg">${esc(g)}</div>` : ''}`;
          ex += `<div class="epg">${cImg ? `<div class="eh"><div class="ew"><img class="ei" src="${esc(cImg)}" alt="" loading="lazy" onerror="this.getRootNode().host._tvErr(this.src)"><span class="lv"><i></i>Läuft</span></div><div class="eb">${head}</div></div>` : lbl + head}
            <div class="ep"><b style="width:${pct.toFixed(1)}%"></b></div><div class="ez"><span>${hhmm(c.st)}</span><span class="rs">${rest >= 60 ? `noch ${Math.floor(rest / 60)} Std. ${rest % 60} Min.` : `noch ${rest} Min.`}</span><span>${hhmm(c.en)}</span></div>
            ${ep.nxt ? `<div class="en">${nImg ? `<img class="ni" src="${esc(nImg)}" alt="" loading="lazy" onerror="this.getRootNode().host._tvErr(this.src)">` : ''}<div class="nb"><div class="nh"><span class="l">Danach</span><span class="tm">${hhmm(ep.nxt.st)}</span></div><div class="nt">${esc(ep.nxt.title)}</div></div></div>` : ''}</div>`;
        }
        const fold = d.card ? `<div class="fb"><div class="fi" data-slot="${i}" data-keep></div></div>` : '';
        return `<div class="dev${this._open[i] ? ' open' : ''}">${row}${ex}${fold}</div>`;
      });
      out.push(`<div class="body">${rows.join('')}</div>`);
      return out.join('');
    }
  }

  customElements.define(TAG, MultimediaCard);
  window.customCards = window.customCards || [];
  window.customCards.push({ type: TAG, name: 'Multimedia', description: 'Mediengeraete mit Status, aktueller Wiedergabe, Radio und Lautstaerke' });
})();

// ---------- visueller Editor (29.11.2026): Felder fuer die wichtigsten Optionen, alle uebrigen unter 'Weitere Optionen' ----------
(() => {
  const TAG = "multimedia-card", SCHEMA = [{"name": "title", "selector": {"text": {}}}, {"name": "radio_helper", "selector": {"entity": {}}}, {"name": "devices", "selector": {"object": {}}}], LBL = {"title": "Titel", "radio_helper": "Radio-Helfer", "devices": "Geräte"};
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

// toniebox-panel-card v1.1 (30.11.2026): Kapitel zurueck/vor statt Stopp (Box kann kein Stopp und kein Spulen). v1.0 (30.11.2026): Toniebox-Popup im Multimedia-Stil (graue Kaestchen, -/+ im Kreis, Segment-Balken).
// Ersetzt die Mushroom-/Tile-Popup-Karten. Config: entity (media_player), prefix (z. B. martins_graue_toniebox) - die uebrigen Entitaeten
// werden daraus gebildet, einzeln ueberschreibbar (battery, charging, online, headphones, sleeptimer).
(() => {
  const TAG = 'toniebox-panel-card';
  if (customElements.get(TAG)) return;
  const G = '#30d158', R = '#ff453a', Y = '#ffd60a';
  const CSS = `
    :host{display:block}
    .w{display:flex;flex-direction:column;gap:10px;color:var(--primary-text-color)}
    .box{background:rgba(118,118,128,.12);border-radius:var(--kasten-rundung,18px);padding:10px 12px}
    .np{display:flex;gap:12px;align-items:center}
    .np img{width:64px;height:64px;object-fit:contain;flex:0 0 64px}
    .np .ph{width:64px;height:64px;flex:0 0 64px;display:flex;align-items:center;justify-content:center;border-radius:12px;background:rgba(255,255,255,.06)}
    .np .ph ha-icon{--mdc-icon-size:30px;color:var(--secondary-text-color)}
    .t{flex:1;min-width:0}
    .t b{display:block;font-size:15px;font-weight:600;line-height:1.25}
    .t span{display:block;font-size:12px;color:var(--secondary-text-color);margin-top:2px}
    .ctl{display:flex;gap:6px}
    button{border:0;padding:0;cursor:pointer;color:var(--primary-text-color);font:inherit;-webkit-tap-highlight-color:transparent}
    .cb{width:34px;height:34px;border-radius:9px;background:rgba(255,255,255,.1);display:flex;align-items:center;justify-content:center}
    .cb ha-icon{--mdc-icon-size:20px}
    .pr{margin-top:10px;height:4px;border-radius:2px;background:rgba(255,255,255,.15);overflow:hidden}
    .pr div{height:100%;width:0;background:#fff}
    .tm{display:flex;justify-content:space-between;font-size:10px;color:var(--secondary-text-color);margin-top:4px;font-variant-numeric:tabular-nums}
    .chips{display:flex;gap:6px}
    .chip{flex:1;min-width:0;display:flex;align-items:center;justify-content:center;gap:5px;font-size:12px;padding:7px 0;border-radius:10px;background:rgba(118,118,128,.12);white-space:nowrap}
    .chip ha-icon{--mdc-icon-size:16px}
    .row{display:flex;align-items:center;gap:10px;min-height:30px}
    .row .lb{font-size:13px;flex:1;min-width:0;display:flex;align-items:center;gap:6px}
    .row .lb ha-icon{--mdc-icon-size:18px}
    .v{font-size:14px;font-variant-numeric:tabular-nums;min-width:44px;text-align:right}
    .pm{width:30px;height:30px;border-radius:8px;background:rgba(255,255,255,.1);font-size:18px;line-height:1;flex:0 0 30px}
    .seg{display:flex;gap:2px;height:4px;margin:8px 0 2px}
    .seg div{flex:1;border-radius:2px;opacity:.25}
    .seg div.on{opacity:1}
    .sep{height:1px;background:rgba(255,255,255,.08);margin:10px 0}
    .pills{display:flex;gap:6px}
    .pill{flex:1;text-align:center;font-size:12px;padding:7px 0;border-radius:9px;background:rgba(255,255,255,.1)}
    .pill.on{box-shadow:inset 0 0 0 2px ${G};color:${G}}
    .pill.off{background:rgba(255,69,58,.18);color:${R}}
    .ti{display:flex;align-items:center;gap:8px;font-size:13px;margin-bottom:8px}
    .ti ha-icon{--mdc-icon-size:18px}
    .ti .rt{margin-left:auto;font-size:13px}
    h4{margin:0 0 6px;font-size:12px;color:var(--secondary-text-color);font-weight:500;letter-spacing:.02em}
    .sg{position:relative;isolation:isolate;touch-action:pan-y;display:flex;background:rgba(118,118,128,.24);border-radius:var(--kasten-rundung,18px);padding:2px}
    .sg button{background:none;padding:4px 12px;font-size:12px;border-radius:var(--kasten-rundung,18px)}
    .sg button.on{background:var(--auswahl-pille,rgba(255,255,255,.2));color:#fff}
    .kv{display:flex;justify-content:space-between;font-size:13px;padding:3px 0}
    .kv span:last-child{color:var(--secondary-text-color)}
    .fold{display:flex;align-items:center;gap:6px;font-size:13px;width:100%;background:none;text-align:left}
    .fold ha-icon{--mdc-icon-size:18px}
    .fold .ch{margin-left:auto;color:var(--secondary-text-color);transition:transform .25s}
    .fb{display:grid;grid-template-rows:0fr;transition:grid-template-rows .3s ease}
    .open .fb{grid-template-rows:1fr}
    .open .fold .ch{transform:rotate(90deg)}
    .fi{overflow:hidden;min-height:0}
    .fi > :first-child{margin-top:10px}
    .lbl{font-size:13px;margin:0 0 6px}
    ha-entity-toggle{flex:none;margin-right:0}
  `;
  // v1.28: Segmente im Farbverlauf wie die Lautstaerke der Soundbar (gruen - gelb - orange - rot), aus = blass
  const SGR = 'linear-gradient(90deg,#30d158 15%,#ffd60a 45%,#ff9f0a 70%,#ff453a 90%)';
  const SEG = (pct) => '<div class="seg">' + Array.from({ length: 10 }, (_, i) => `<div class="${pct > i * 10 + 0.5 ? 'on' : ''}" style="background-image:${SGR};background-size:1000% 100%;background-position:${(i / 9 * 100).toFixed(1)}% 0"></div>`).join('') + '</div>';
  const fmt = (s) => { s = Math.max(0, Math.round(s || 0)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };

  class ToniePanel extends HTMLElement {
    setConfig(c) {
      if (!c.entity) throw new Error('entity fehlt');
      const p = c.prefix || c.entity.split('.')[1];
      this._c = Object.assign({
        battery: `sensor.${p}_letzte_batterie`, charging: `binary_sensor.${p}_wird_geladen`, online: `binary_sensor.${p}_online`,
        headphones: `binary_sensor.${p}_headphones_verbunden`, sleeptimer: `binary_sensor.${p}_schlaftimer_aktiv`,
        n_ring_night: `number.${p}_schlafenszeit_helligkeit_ring`, n_vol_night: `number.${p}_schlafenszeit_max_lautstarke_box`,
        n_hp_night: `number.${p}_schlafenszeit_max_kopfhorerlautstarke`, n_vol_max: `number.${p}_max_lautstarke_box`,
        n_hp_max: `number.${p}_max_kopfhorerlautstarke`, n_ring: `number.${p}_helligkeit_ring`, age: `select.${p}_altersmodus`,
        sw_klaps: `switch.${p}_klappsen_zum_uberspringen`, sw_tilt: `switch.${p}_neigen_zum_zuruck_und_vorspulen`,
        firmware: `sensor.${p}_firmware`, last_online: `sensor.${p}_zuletzt_online`
      }, c);
      this._pend = {};
    }
    getCardSize() { return 9; }
    set hass(h) { this._h = h; this._r(); }
    connectedCallback() { this._tick = setInterval(() => this._prog(), 1000); }
    disconnectedCallback() { clearInterval(this._tick); }
    _s(e) { return this._h && this._h.states[e]; }
    _num(e) { const p = this._pend[e]; if (p && Date.now() - p.t < 4000) return p.v; const s = this._s(e); return s ? parseFloat(s.state) : NaN; }
    _call(d, s, data) { this._h.callService(d, s, data); }
    _setNum(e, v) {
      const s = this._s(e); if (!s) return;
      const a = s.attributes, mn = a.min ?? 0, mx = a.max ?? 100;
      v = Math.max(mn, Math.min(mx, v)); this._pend[e] = { v, t: Date.now() };
      this._call('number', 'set_value', { entity_id: e, value: v }); this._r();
    }
    _build() {
      const r = this.attachShadow({ mode: 'open' });
      r.innerHTML = `<style>${CSS}</style><div class="w">
        <div class="box"><div class="np"><span id="pic"></span><div class="t"><b id="ti"></b><span id="ch"></span><span id="stx"></span></div>
          <div class="ctl"><button class="cb" data-a="prev" aria-label="Kapitel zurück"><ha-icon icon="mdi:skip-previous"></ha-icon></button><button class="cb" data-a="pp"><ha-icon id="ppi" icon="mdi:play"></ha-icon></button><button class="cb" data-a="next" aria-label="Kapitel vor"><ha-icon icon="mdi:skip-next"></ha-icon></button></div></div>
          <div id="prw"><div class="pr"><div id="prb"></div></div><div class="tm"><span id="pos"></span><span id="dur"></span></div></div></div>
        <div class="chips"><div class="chip" id="c1"></div><div class="chip" id="c2"></div><div class="chip" id="c3"></div></div>
        <div class="box"><div class="row"><span class="lb"><ha-icon icon="mdi:volume-high"></ha-icon>Lautstärke</span><button class="pm" data-a="vol-">−</button><span class="v" id="vol"></span><button class="pm" data-a="vol+">+</button></div><span id="vseg"></span></div>
        <div class="box"><div class="ti"><ha-icon icon="mdi:power-sleep"></ha-icon>Sleeptimer<span class="rt" id="slt"></span></div>
          <div class="pills">${[15, 30, 45, 60].map((m) => `<button class="pill" data-a="sl" data-m="${m}">${m} min</button>`).join('')}<button class="pill off" data-a="sl" data-m="0">Aus</button></div></div>
        <div class="box"><h4>SCHLAFENSZEIT</h4>
          ${this._numRow('n_ring_night', 'Ring-Helligkeit')}<div class="sep"></div>${this._numRow('n_vol_night', 'Max. Lautstärke Box')}<div class="sep"></div>${this._numRow('n_hp_night', 'Max. Lautstärke Kopfhörer')}</div>
        <div class="box" id="set"><button class="fold" data-a="fold"><ha-icon icon="mdi:cog-outline"></ha-icon>Einstellungen<ha-icon class="ch" icon="mdi:chevron-right"></ha-icon></button>
          <div class="fb"><div class="fi"><div>
            <div class="lbl">Max. Lautstärke Box</div><div class="pills" id="pv"></div><div style="height:10px"></div>
            <div class="lbl">Max. Lautstärke Kopfhörer</div><div class="pills" id="ph"></div><div class="sep"></div>
            ${this._numRow('n_ring', 'Ring-Helligkeit')}<div class="sep"></div>
            <div class="row"><span class="lb">Altersmodus</span><div class="sg" id="age"></div></div><div class="sep"></div>
            <div class="row"><span class="lb">Klapsen zum Überspringen</span><ha-entity-toggle id="tg1"></ha-entity-toggle></div>
            <div class="row"><span class="lb">Neigen zum Spulen</span><ha-entity-toggle id="tg2"></ha-entity-toggle></div><div class="sep"></div>
            <div class="kv"><span>Firmware</span><span id="fw"></span></div><div class="kv"><span>Zuletzt online</span><span id="lo"></span></div>
          </div></div></div></div>
      </div>`;
      r.addEventListener('click', (ev) => this._click(ev));
      this._q = (id) => r.getElementById(id);
    }
    _numRow(k, lbl) { return `<div class="row"><span class="lb">${lbl}</span><button class="pm" data-a="n-" data-k="${k}">−</button><span class="v" id="v_${k}"></span><button class="pm" data-a="n+" data-k="${k}">+</button></div><span id="s_${k}"></span>`; }
    _click(ev) {
      const b = ev.target.closest('[data-a]'); if (!b || !this._h) return;
      const c = this._c, a = b.dataset.a, mp = this._s(c.entity);
      if (a === 'pp') this._call('media_player', 'media_play_pause', { entity_id: c.entity });
      else if (a === 'prev') this._call('media_player', 'media_previous_track', { entity_id: c.entity });
      else if (a === 'next') this._call('media_player', 'media_next_track', { entity_id: c.entity });
      else if (a === 'vol+' || a === 'vol-') {
        const cur = this._num('__vol'), base = Number.isFinite(cur) ? cur : Math.round((mp && mp.attributes.volume_level || 0) * 100);
        const v = Math.max(0, Math.min(100, base + (a === 'vol+' ? 1 : -1))); this._pend.__vol = { v, t: Date.now() };
        this._call('media_player', 'volume_set', { entity_id: c.entity, volume_level: v / 100 }); this._r();
      } else if (a === 'sl') this._call('toniebox', 'sleeptimer', { entity_id: c.entity, minutes: Number(b.dataset.m) });
      else if (a === 'n+' || a === 'n-') {
        const e = c[b.dataset.k], s = this._s(e); if (!s) return;
        const st = s.attributes.step || 1, cur = this._num(e);
        this._setNum(e, Math.round((cur + (a === 'n+' ? st : -st)) / st) * st);
      } else if (a === 'pv' || a === 'ph') this._setNum(c[a === 'pv' ? 'n_vol_max' : 'n_hp_max'], Number(b.dataset.v));
      else if (a === 'age') this._call('select', 'select_option', { entity_id: c.age, option: b.dataset.v });
      else if (a === 'fold') this._q('set').classList.toggle('open');
    }
    _prog() {
      if (!this._q || !this._h) return;
      const s = this._s(this._c.entity); if (!s) return;
      const a = s.attributes, d = Number(a.media_duration) || 0;
      let p = Number(a.media_position) || 0;
      if (s.state === 'playing' && a.media_position_updated_at) p += (Date.now() - Date.parse(a.media_position_updated_at)) / 1000;
      p = Math.min(p, d || p);
      this._q('prw').style.display = d > 0 ? '' : 'none';
      this._q('prb').style.width = d > 0 ? (100 * p / d).toFixed(1) + '%' : '0';
      this._q('pos').textContent = fmt(p); this._q('dur').textContent = fmt(d);
    }
    _r() {
      if (!this._h || !this._c) return;
      if (!this.shadowRoot) this._build();
      const c = this._c, q = this._q, s = this._s(c.entity), a = (s && s.attributes) || {};
      const play = s && s.state === 'playing', paused = s && (s.state === 'paused' || a.paused);
      const img = (a.placement && a.placement.tonie && a.placement.tonie.imageUrl) || a.entity_picture || '';
      const pic = q('pic');
      if (pic.dataset.src !== img) { pic.dataset.src = img; pic.innerHTML = img ? `<img src="${img}" alt="">` : '<div class="ph"><ha-icon icon="mdi:music-box-outline"></ha-icon></div>'; }
      q('ti').textContent = a.media_artist || (a.placement && a.placement.tonie && a.placement.tonie.name) || (play || paused ? 'Toniebox' : 'Kein Tonie aufgelegt');
      q('ch').textContent = a.media_title || '';
      const stx = q('stx');
      stx.textContent = !s || s.state === 'unavailable' ? 'nicht erreichbar' : play ? 'Wiedergabe' : paused ? 'pausiert' : 'Ruhezustand';
      stx.style.color = play ? G : '';
      q('ppi').setAttribute('icon', play ? 'mdi:pause' : 'mdi:play');
      this._prog();
      // Chips
      const on = this._s(c.online), onl = on && on.state === 'on';
      q('c1').innerHTML = `<ha-icon icon="${onl ? 'mdi:wifi' : 'mdi:wifi-off'}" style="color:${onl ? G : R}"></ha-icon>${onl ? 'Online' : 'Offline'}`;
      const bs = this._s(c.battery), b = bs ? Math.round(parseFloat(bs.state)) : NaN, ch = (this._s(c.charging) || {}).state === 'on';
      const bi = ch ? 'mdi:battery-charging' : !Number.isFinite(b) ? 'mdi:battery-unknown' : b >= 95 ? 'mdi:battery' : `mdi:battery-${Math.max(10, Math.round(b / 10) * 10)}`;
      q('c2').innerHTML = `<ha-icon icon="${bi}" style="color:${ch ? G : b < 20 ? R : ''}"></ha-icon>${Number.isFinite(b) ? b + ' %' : '–'}`;
      const hp = (this._s(c.headphones) || {}).state === 'on';
      q('c3').innerHTML = `<ha-icon icon="${hp ? 'mdi:headphones' : 'mdi:speaker'}"></ha-icon>${hp ? 'Kopfhörer' : 'Lautsprecher'}`;
      // Lautstaerke
      const pv = this._pend.__vol && Date.now() - this._pend.__vol.t < 4000 ? this._pend.__vol.v : Math.round((a.volume_level || 0) * 100);
      q('vol').textContent = pv + ' %'; q('vseg').innerHTML = SEG(pv);
      // Sleeptimer
      const sl = this._s(c.sleeptimer), slOn = sl && sl.state === 'on', dur = slOn ? Number(sl.attributes.duration_seconds) || 0 : -1;
      const until = slOn && sl.attributes.sleep_until ? new Date(sl.attributes.sleep_until) : null;
      const slt = q('slt'); slt.textContent = slOn ? 'aktiv' + (until ? ' · bis ' + String(until.getHours()).padStart(2, '0') + ':' + String(until.getMinutes()).padStart(2, '0') : '') : 'aus';
      slt.style.color = slOn ? G : 'var(--secondary-text-color)';
      this.shadowRoot.querySelectorAll('.pill[data-a="sl"]').forEach((p) => { const m = Number(p.dataset.m); if (m) p.classList.toggle('on', slOn && dur === m * 60); });
      // Zahlen-Zeilen
      ['n_ring_night', 'n_vol_night', 'n_hp_night', 'n_ring'].forEach((k) => {
        const v = this._num(c[k]); q('v_' + k).textContent = Number.isFinite(v) ? Math.round(v) + ' %' : '–'; q('s_' + k).innerHTML = SEG(Number.isFinite(v) ? v : 0);
      });
      // Max-Lautstaerke in 25er-Schritten
      [['pv', 'n_vol_max'], ['ph', 'n_hp_max']].forEach(([id, k]) => {
        const v = this._num(c[k]), near = Number.isFinite(v) ? Math.min(100, Math.max(25, Math.round(v / 25) * 25)) : -1;
        q(id).innerHTML = [25, 50, 75, 100].map((x) => `<button class="pill${x === near ? ' on' : ''}" data-a="${id}" data-v="${x}">${x}</button>`).join('');
      });
      const ag = this._s(c.age);
      q('age').innerHTML = ag ? (ag.attributes.options || []).map((o) => `<button class="${o === ag.state ? 'on' : ''}" data-a="age" data-v="${o}">${o}</button>`).join('') : '–';
      [['tg1', c.sw_klaps], ['tg2', c.sw_tilt]].forEach(([id, e]) => { const t = q(id); t.hass = this._h; t.stateObj = this._s(e); });
      const fw = this._s(c.firmware); q('fw').textContent = fw ? fw.state : '–';
      const lo = this._s(c.last_online), lt = lo ? Date.parse(lo.state) : NaN;
      let lt2 = '–';
      if (Number.isFinite(lt)) { const m = Math.round((Date.now() - lt) / 60000); lt2 = m < 1 ? 'gerade eben' : m < 60 ? `vor ${m} Min.` : m < 1440 ? `vor ${Math.round(m / 60)} Std.` : new Date(lt).toLocaleDateString('de-DE'); }
      q('lo').textContent = lt2;
    }
  }
  customElements.define(TAG, ToniePanel);
  window.customCards = window.customCards || [];
  window.customCards.push({ type: TAG, name: 'Toniebox-Panel', description: 'Toniebox-Steuerung im Multimedia-Stil (fuer das Popup)' });
})();
