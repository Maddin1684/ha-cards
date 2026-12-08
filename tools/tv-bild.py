# tv-bild v1.0 (08.12.2026): Sendungsbild der XMLTV-Integration klein rechnen (448x288, ~25 KB) fuer die multimedia-card.
# Aufruf (shell_command.tv_bild): python3 /config/www/tools/tv-bild.py <entity_picture> <name>
# Schreibt /config/www/tv/<name>.jpg. Volle Bilder (oft mehrere tausend Pixel) brachten Safari auf dem iPhone zum Absturz.
import io, os, re, ssl, sys, urllib.request
from PIL import Image, ImageOps

pic, name = sys.argv[1], sys.argv[2]
if not pic.startswith('/api/image_proxy/image.') or not re.fullmatch(r'[a-z0-9_]{1,80}', name):
    sys.exit(2)
data = None
for base in ('http://127.0.0.1:8123', 'https://127.0.0.1:8123'):
    try:
        ctx = ssl._create_unverified_context() if base.startswith('https') else None
        data = urllib.request.urlopen(base + pic, timeout=15, context=ctx).read()
        break
    except Exception:
        pass
if not data:
    sys.exit(1)
im = ImageOps.fit(Image.open(io.BytesIO(data)).convert('RGB'), (448, 288), Image.LANCZOS)
d = '/config/www/tv'
os.makedirs(d, exist_ok=True)
tmp = os.path.join(d, '.' + name + '.tmp')
im.save(tmp, 'JPEG', quality=72, optimize=True, progressive=True)
os.replace(tmp, os.path.join(d, name + '.jpg'))
