#!/usr/bin/env python3
"""Baut die iPad-Variante (cards/elmo-wetter-ipad.js) in cards/elmo-wetter-card.js ein (zwischen den Markern),
damit das iPad sie sofort hat und nichts nachladen muss. Nach jeder Aenderung an elmo-wetter-ipad.js ausfuehren."""
import re, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
main = root / 'cards/elmo-wetter-card.js'
ipad = (root / 'cards/elmo-wetter-ipad.js').read_text()
s = main.read_text()
A, B = '/* === IPAD-VARIANTE (eingebaut aus elmo-wetter-ipad.js, tools/bundle-elmo.py) === */\n', '/* === IPAD-VARIANTE ENDE === */\n'
block = A + ipad.rstrip() + '\n' + B
if A in s:
    i = s.index(A); j = s.index(B) + len(B); s = s[:i] + block + s[j:]
else:
    k = s.index('(() => {\n'); s = s[:k] + block + s[k:]
main.write_text(s)
print('ok', len(s))
