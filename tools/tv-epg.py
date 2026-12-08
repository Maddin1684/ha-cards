# tv-epg v1.0 (08.12.2026): Sendungsbilder fuer die multimedia-card ohne Bild-Entitaeten.
#   index        - laedt deutsche XMLTV-Quellen (im Hintergrund, max. alle 12 h) und merkt sich je Sender
#                  Zeiten, Titel und Bild-Link der naechsten 36 h in /config/.tv_epg/index.json
#   bild <name>  - sucht fuer den TV-Sendernamen (z. B. "ZDF HD") die laufende und naechste Sendung,
#                  laedt nur deren Bilder, rechnet sie auf 448x288 und ueberschreibt
#                  /config/www/tv/jetzt.jpg, danach.jpg, aktuell.json (nichts sammelt sich an)
#   bild _status - gibt den Stand des Index aus (zur Fehlersuche)
import gzip, hashlib, io, json, lzma, os, re, subprocess, sys, time, urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime

SRC = [  # oeffentliche Quellen; der Sender mit den meisten Bildern gewinnt
    'https://epgshare01.online/epgshare01/epg_ripper_DE1.xml.gz',
    'https://iptv-epg.org/files/epg-de.xml.gz',
    'https://raw.githubusercontent.com/globetvapp/epg/main/Germany/germany1.xml',
    'https://raw.githubusercontent.com/globetvapp/epg/main/Germany/germany2.xml',
]
CACHE = '/config/.tv_epg'
OUT = '/config/www/tv'
IDX = os.path.join(CACHE, 'index.json')
LOG = os.path.join(CACHE, 'index.log')
UA = {'User-Agent': 'Mozilla/5.0 (HomeAssistant tv-epg)'}


def norm(n):
    n = n.lower().replace('&', 'und').replace('+', 'plus')
    n = re.sub(r'\b(u?hd|sd|de|deutschland|germany)\b', ' ', n)
    return re.sub(r'[^a-z0-9]', '', n)


def ts(s):
    try:
        return int(datetime.strptime(s.strip()[:20], '%Y%m%d%H%M%S %z').timestamp())
    except Exception:
        return 0


def fetch(url, timeout=60):
    return urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=timeout).read()


def unpack(b):
    if b[:2] == b'\x1f\x8b':
        return gzip.decompress(b)
    if b[:6] == b'\xfd7zXZ\x00':
        return lzma.decompress(b)
    return b


def build():
    os.makedirs(CACHE, exist_ok=True)
    now = time.time()
    lo, hi = now - 4 * 3600, now + 36 * 3600
    best, log = {}, []
    for url in SRC:
        try:
            data = unpack(fetch(url, 120))
        except Exception as e:
            log.append(f'{url}: Fehler {e}')
            continue
        names, progs = {}, {}
        for _, el in ET.iterparse(io.BytesIO(data), events=('end',)):
            if el.tag == 'channel':
                names[el.get('id')] = [d.text or '' for d in el.findall('display-name')] + [el.get('id') or '']
                el.clear()
            elif el.tag == 'programme':
                s, e = ts(el.get('start', '')), ts(el.get('stop', ''))
                if e > lo and s < hi:
                    ic = el.find('icon')
                    t = el.find('title')
                    progs.setdefault(el.get('channel'), []).append(
                        [s, e, (t.text or '') if t is not None else '', ic.get('src') if ic is not None else ''])
                el.clear()
        del data
        nimg = 0
        for cid, pl in progs.items():
            pl.sort()
            n = sum(1 for p in pl if p[3])
            nimg += n
            for nm in names.get(cid, [cid or '']):
                k = norm(nm)
                if k and (k not in best or n > best[k][0]):
                    best[k] = (n, pl)
        log.append(f'{url}: {len(progs)} Sender, {nimg} Sendungen mit Bild')
    if best:
        tmp = IDX + '.tmp'
        with open(tmp, 'w') as f:
            json.dump({'made': int(now), 'ch': {k: v[1] for k, v in best.items()}}, f)
        os.replace(tmp, IDX)
    with open(LOG, 'w') as f:
        f.write(datetime.now().isoformat(timespec='seconds') + '\n' + '\n'.join(log) + f'\n{len(best)} Sendernamen im Index\n')


def bg_index():
    """Index im Hintergrund bauen - shell_command bricht nach 60 s ab."""
    os.makedirs(CACHE, exist_ok=True)
    lock = os.path.join(CACHE, 'lock')
    if os.path.exists(lock) and time.time() - os.path.getmtime(lock) < 900:
        return
    open(lock, 'w').close()
    subprocess.Popen([sys.executable, __file__, '_build'], start_new_session=True,
                     stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)


def shrink(url, path):
    from PIL import Image, ImageOps
    im = ImageOps.fit(Image.open(io.BytesIO(fetch(url, 20))).convert('RGB'), (448, 288), Image.LANCZOS)
    tmp = path + '.tmp'
    im.save(tmp, 'JPEG', quality=72, optimize=True, progressive=True)
    os.replace(tmp, path)


def bild(sender):
    if sender == '_status':
        print(open(LOG).read() if os.path.exists(LOG) else 'noch kein Index')
        return
    if not os.path.exists(IDX) or time.time() - os.path.getmtime(IDX) > 12 * 3600:
        bg_index()
        if not os.path.exists(IDX):
            print('Index wird gebaut')
            return
    ch = json.load(open(IDX))['ch']
    k = norm(sender)
    pl = ch.get(k) or next((v for kk, v in ch.items() if kk and (kk.startswith(k) or k.startswith(kk))), None)
    os.makedirs(OUT, exist_ok=True)
    aj = os.path.join(OUT, 'aktuell.json')
    old = json.load(open(aj)) if os.path.exists(aj) else {}
    now = time.time()
    res = {'sender': sender}
    if pl:
        i = next((i for i, p in enumerate(pl) if p[0] <= now < p[1]), None)
        for name, j in (('jetzt', i), ('danach', None if i is None else i + 1)):
            if j is None or j >= len(pl) or not pl[j][3]:
                continue
            s, e, t, ic = pl[j]
            v = hashlib.md5(ic.encode()).hexdigest()[:10]
            path = os.path.join(OUT, name + '.jpg')
            if (old.get(name) or {}).get('v') != v or not os.path.exists(path):
                try:
                    shrink(ic, path)
                except Exception as ex:
                    print(f'{name}: Bild nicht ladbar ({ex})')
                    continue
            res[name] = {'t': t, 's': s, 'e': e, 'v': v}
    tmp = aj + '.tmp'
    with open(tmp, 'w') as f:
        json.dump(res, f, ensure_ascii=False)
    os.replace(tmp, aj)
    print(json.dumps(res, ensure_ascii=False) if pl else f'kein Sender gefunden fuer "{sender}" ({k})')


if __name__ == '__main__':
    m = sys.argv[1] if len(sys.argv) > 1 else ''
    if m == '_build':
        try:
            build()
        finally:
            try:
                os.remove(os.path.join(CACHE, 'lock'))
            except OSError:
                pass
    elif m == 'index':
        bg_index()
    elif m == 'bild':
        bild(' '.join(sys.argv[2:]))
