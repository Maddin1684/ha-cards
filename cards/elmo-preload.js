// elmo-preload v1.1 (29.11.2026): Hausbilder als WebP (ca. 85 % kleiner).
// elmo-preload v1.0 (28.11.2026): laedt die Hausbilder der ELMO-Wetterkarte (und der Energie-Karte) gleich beim Start
// des Frontends vor und dekodiert sie, damit das Haus beim Oeffnen des Dashboards sofort da ist.
// Zuerst die Bilder zur aktuellen Tageszeit (Tag/Nacht nach sun.sun, sonst Uhrzeit), danach der Rest mit niedriger Prioritaet.
// Die Bild-Objekte bleiben im Speicher (window.__elmoPre), damit der Browser sie nicht wieder verwirft.
(() => {
  if (window.__elmoPre) return;
  const V = '20261103b'; // muss zu hfImgVersion in der ELMO-Karte passen
  const B = '/local/elmo/';
  const TAG = ['haus-tag', 'haus-bewoelkt-tag', 'haus-regen-tag', 'haus-sonnig-frost-tag', 'haus-bewoelkt-frost-tag', 'haus-sonnig-schnee-tag', 'haus-bewoelkt-schnee-tag'];
  const NACHT = ['haus-nacht', 'haus-regen-nacht', 'haus-frost-nacht', 'haus-schnee-nacht'];
  const EXTRA = ['hof-tag.png', 'hof-nacht.png?v=5'];
  const keep = (window.__elmoPre = []);
  const load = (url, hi) => {
    const img = new Image();
    img.decoding = 'async';
    try { img.fetchPriority = hi ? 'high' : 'low'; } catch (e) {}
    img.src = url;
    keep.push(img);
    if (img.decode) img.decode().catch(() => {});
  };
  const night = () => {
    try { const s = document.querySelector('home-assistant').hass.states['sun.sun']; if (s) return s.state === 'below_horizon'; } catch (e) {}
    const h = new Date().getHours(); return h < 7 || h >= 17;
  };
  const go = () => {
    const n = night(), first = n ? NACHT : TAG, rest = n ? TAG : NACHT;
    first.forEach((f) => load(`${B}${f}.webp?v=${V}`, true));
    load(B + (n ? EXTRA[1] : EXTRA[0]), true);
    const later = () => { rest.forEach((f) => load(`${B}${f}.webp?v=${V}`, false)); load(B + (n ? EXTRA[0] : EXTRA[1]), false); };
    (window.requestIdleCallback || ((cb) => setTimeout(cb, 3000)))(later, { timeout: 6000 });
  };
  // kurz auf hass warten (fuer sun.sun), spaetestens nach 400 ms mit Uhrzeit starten
  let t = 0; const iv = setInterval(() => { t += 50; const ok = (() => { try { return !!document.querySelector('home-assistant').hass; } catch (e) { return false; } })(); if (ok || t >= 400) { clearInterval(iv); go(); } }, 50);
})();
