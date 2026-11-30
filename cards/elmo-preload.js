// elmo-preload v1.2 (01.12.2026): Hintergrundbild als WebP mit Sofort-Vorschau (siehe Ende der Datei).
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

// ---------- v1.2 (01.12.2026): Hintergrundbild schneller – WebP (19 KB statt ca. 2 MB PNG) plus winzige unscharfe Vorschau als Sofort-Ebene ----------
// Greift nur, solange das Theme den Hintergrund bgneu2.png nutzt (Theme bleibt unveraendert; anderes Hintergrundbild im Theme -> keine Wirkung).
(() => {
  if (window.__bgFast) return; window.__bgFast = true;
  const WEBP = '/local/bg/bgneu2.webp?v=1';
  const PH = 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAoHBwgHBgoICAgLCgoLDhgQDg0NDh0VFhEYIx8lJCIfIiEmKzcvJik0KSEiMEExNDk7Pj4+JS5ESUM8SDc9Pjv/2wBDAQoLCw4NDhwQEBw7KCIoOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozv/wAARCAAjABADASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwDyNVRuCdp9+lPMBUZPSnlY3GACDQLd8Z6CvpVRXa5m6cuheSCGMZbLN6CnMjn5iNo7etdDb6RCoG4qW9M8Cor3TZEXO0bf9npXDHOMO/dTPp/qFolSOaTP3zVyK4l243nB7UUV8tUiux002z//2Q==';
  try { const im = new Image(); im.decoding = 'async'; try { im.fetchPriority = 'high'; } catch (e) {} im.src = WEBP; (window.__elmoPre = window.__elmoPre || []).push(im); } catch (e) {}
  const css = `html { --background-image: center center / cover no-repeat fixed url('${WEBP}'), center center / cover no-repeat fixed url('${PH}') #480d67 !important; }`;
  let n = 0; const chk = () => {
    const v = getComputedStyle(document.documentElement).getPropertyValue('--background-image');
    if (/bgneu2\.png/.test(v) && !document.getElementById('bg-fast')) { const st = document.createElement('style'); st.id = 'bg-fast'; st.textContent = css; document.head.appendChild(st); return; }
    if (document.getElementById('bg-fast') || ++n > 100) return; setTimeout(chk, 100);
  };
  chk();
})();
